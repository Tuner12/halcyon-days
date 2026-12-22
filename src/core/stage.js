// 渲染器、主循环、补间。场景只管每帧 update(dt) 和 render()。
import { WebGLRenderer, SRGBColorSpace, NoToneMapping, PCFSoftShadowMap } from 'three';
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
    this.resize(); addEventListener('resize', () => this.resize());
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
  maxDpr() { return [1, 1.5, 2][quality.level]; },
  resize() {
    this.w = innerWidth; this.h = innerHeight; this.dpr = Math.min(devicePixelRatio || 1, this.maxDpr());
    this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(this.w, this.h, false);
    for (const s of this.scenes) s.resize?.(this.w, this.h);
  },
  frame(dt, raw) {
    this.time += dt;
    for (const t of [...this.tweens]) t.step(dt);
    for (const s of this.scenes) if (s.visible !== false) s.update?.(dt, this.time);
    const r = this.renderer; r.clear();
    for (const s of this.scenes) if (s.visible !== false) s.render(r);
    this.watch(raw);
  },
  // 连续偏慢就自动降一档清晰度，不反复跳
  watch(raw) {
    if (document.hidden || raw > .25) return;
    this.frames.push(raw); if (this.frames.length < 60) return;
    const s = this.frames.sort((a, b) => a - b), mid = s.reduce((a, b) => a + b) / 60; this.fps = 1 / mid; this.frames = [];
    if (quality.mode === 'auto' && mid > 1 / 45 && quality.level > 0) {
      this.slow = (this.slow || 0) + 1;
      if (this.slow >= 2) { this.slow = 0; quality.level -= 1; this.resize(); for (const x of this.scenes) x.quality?.(quality.level); }
    } else this.slow = 0;
  },
  add(s) { this.scenes.add(s); s.resize?.(this.w, this.h); },
  remove(s) { this.scenes.delete(s); },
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
