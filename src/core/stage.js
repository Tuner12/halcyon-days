// 渲染器、主循环、补间。场景只管每帧 update(dt) 和 render()。
import { WebGLRenderer, SRGBColorSpace, NoToneMapping, PCFSoftShadowMap, Scene, Camera, Mesh, PlaneGeometry, ShaderMaterial, Vector2 } from 'three';
import { ease as E, clamp } from './spring.js';

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const saved = localStorage.getItem('hd-quality'); // auto | low | high
export const quality = { mode: saved || 'auto', level: saved === 'low' ? 0 : 2 }; // 0 低 1 中 2 高

export const stage = {
  renderer: null, w: 1, h: 1, dpr: 1, time: 0, scenes: new Set(), tweens: new Set(), fps: 60, frames: [],
  init(canvas) {
    const r = this.renderer = new WebGLRenderer({ canvas, antialias: !touch || devicePixelRatio < 2, powerPreference: 'high-performance', stencil: false });
    r.outputColorSpace = SRGBColorSpace; r.toneMapping = NoToneMapping; r.autoClear = false;
    r.shadowMap.enabled = true; r.shadowMap.type = PCFSoftShadowMap;
    r.setClearColor(0x19b9c4, 1);
    r.debug.checkShaderErrors = /[?&]check/.test(location.search);   // 平时不逐个查编译结果，查一次就要等显卡
    this.steps(); this.resize(); addEventListener('resize', () => { this.steps(); this.resize(); });
    let last = performance.now();
    const loop = (now) => {
      requestAnimationFrame(loop);
      const raw = (now - last) / 1000; last = now;
      this.frame(Math.min(raw, 1 / 20), raw);
    };
    requestAnimationFrame(loop);
    // 切到后台时画面不画，但补间照走：房主切出去，桌上别人不会卡住
    let back = null; document.addEventListener('visibilitychange', () => { last = performance.now(); clearInterval(back); if (document.hidden) { let b = performance.now(); back = setInterval(() => { const n = performance.now(), d = (n - b) / 1000; b = n; for (const t of [...this.tweens]) t.step(d); }, 250); } });
  },
  // 清晰度阶梯：先只降分辨率，再减叶子和草。[倍率, 画质档]
  steps() {
    const d = devicePixelRatio || 1, up = [2, 1.75, 1.5, 1.25].filter((x) => x <= d && (!touch || x > 1.3)), top = up.length ? up : [Math.min(d, 1)], low = top[top.length - 1];
    this.ladder = [...top.map((x) => [x, 2]), [low, 1], [Math.max(Math.min(low, 1), touch ? Math.min(d, 1.2) : 0), 0]]; if (quality.mode === 'auto') this.go(Math.min(this.step ?? +(sessionStorage.getItem('hd-step') || 0), this.ladder.length - 1), true); else this.step = quality.level ? 0 : this.ladder.length - 1;
  },
  go(i, now) { this.step = i; this.frames = []; this.calm = this.time + .3; try { sessionStorage.setItem('hd-step', i); } catch {} const was = quality.level; quality.level = this.ladder[i][1]; if (now) return; this.due = () => { this.resize(); if (was !== quality.level) for (const x of this.scenes) x.quality?.(quality.level); }; },
  resize() {
    this.w = innerWidth; this.h = innerHeight; this.dpr = this.ladder[this.step][0];
    this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(this.w, this.h, false);
    for (const s of this.scenes) s.resize?.(this.w, this.h);
  },
  frame(dt, raw) {
    this.due?.(); this.due = null; this.time += dt;   // 换分辨率会清空画布，放在画之前就不闪
    for (const t of [...this.tweens]) t.step(dt);
    for (const s of this.scenes) if (s.visible !== false) s.update?.(dt, this.time);
    const r = this.renderer; r.clear();
    for (const s of this.scenes) if (s.visible !== false) s.render(r);
    if (iris.k > 0) iris.draw(r);
    this.watch(raw);
  },
  // 二十几帧看一次：慢了就降分辨率（慢得多就跳两级）；降到底也没变快，说明不是显卡的事，还原并歇着；一直很稳再试着升回去
  watch(raw) {
    if (document.hidden || raw > .25) { this.frames = []; return; } if (this.time < (this.calm || 0)) return;
    this.frames.push(raw); if (this.frames.length < 24) return; const n = 24, avg = this.frames.reduce((a, b) => a + b) / n, late = this.frames.filter((x) => x > 1 / 48).length; this.fps = 1 / avg; this.frames = [];
    if (quality.mode !== 'auto' || this.time < (this.rest || 0)) return;
    if (avg > 1 / 54 && late > 4) {
      this.good = 0; this.first ||= [this.step, avg]; const end = this.ladder.length - 1; if (this.step < end) return this.go(Math.min(end, this.step + (avg > 1 / 34 ? 2 : 1)));
      if (avg > this.first[1] * .92 && this.first[0] < end) { this.rest = this.time + 45; this.go(this.first[0]); } this.first = null;
    } else { this.first = null; if (this.step && ++this.good > 24 && (this.tries || 0) < 2) { this.good = 0; this.tries = (this.tries || 0) + 1; this.go(this.step - 1); } }
  },
  add(s) { this.scenes.add(s); s.resize?.(this.w, this.h); },
  remove(s) { this.scenes.delete(s); },
};

// 圆形转场：黑圈收到一点（门口），再从另一点张开。减少动态时只淡入淡出。
export const iris = {
  k: 0, at: [.5, .5], m: null,
  draw(r) {
    if (!this.m) { this.scene = new Scene(); this.cam = new Camera(); this.m = new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { c: { value: new Vector2() }, s: { value: new Vector2() }, q: { value: 0 }, f: { value: 0 } }, vertexShader: 'varying vec2 p; void main(){ p = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 p; uniform vec2 c, s; uniform float q, f; void main(){ vec2 d = (p - c) * s; vec2 m = max(c, 1. - c) * s; float R = length(m) * (1. - q); float a = mix(smoothstep(R - 1.5, R + 1.5, length(d)), q, f); if (q > .999) a = 1.; gl_FragColor = vec4(.085, .040, .018, a); }' }); const q = new Mesh(new PlaneGeometry(2, 2), this.m); q.frustumCulled = false; this.scene.add(q); }
    const u = this.m.uniforms; u.c.value.set(this.at[0], 1 - this.at[1]); u.s.value.set(stage.w, stage.h); u.q.value = this.k; u.f.value = reduced() ? 1 : 0; r.render(this.scene, this.cam);
  },
  go(to, dur, x = stage.w / 2, y = stage.h / 2) { this.run?.stop(); this.at = [clamp(x / stage.w, .1, .9), clamp(y / stage.h, .1, .9)]; const a = this.k; const ui = document.querySelector('#ui'); return this.run = tween(dur, (k) => { this.k = a + (to - a) * k; if (to ? this.k > .4 : this.k < .55) ui.classList.toggle('shut', !!to); }, { ease: to ? E.irisIn : E.irisOut }); },
};

// 补间：返回可等待、可中途停下的对象。减少动态时直接到终点。
export function tween(dur, fn, { ease = E.inOut, delay = 0 } = {}) {
  let done; const p = new Promise((r) => { done = r; });
  const t = {
    at: -delay, over: false,
    step(dt) { t.at += dt; if (t.at < 0) return; const k = clamp(t.at / dur); fn(ease(k), k); if (k >= 1) t.finish(false); },
    finish(jump = true) { if (t.over) return; t.over = true; stage.tweens.delete(t); if (jump) fn(1, 1); done(true); },
    stop() { if (t.over) return; t.over = true; stage.tweens.delete(t); done(false); },
    then: (a, b) => p.then(a, b),
  };
  if (reduced()) dur = Math.min(dur, .18);
  stage.tweens.add(t); return t;
}
export const wait = (s) => tween(Math.max(s, .001), () => {}, { ease: E.linear });
