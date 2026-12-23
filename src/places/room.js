// 一间屋子的底子：背景、圆桌、坐在对面的人、蜡烛、镜头。各家在它上面加自己的东西。
//   opts: bg 背景图（1585×992 比例）, top 桌面图, color 桌面着色器片段, rim 桌沿颜色, candle 要不要蜡烛
//   子类可以改 spot()/framing()/tick(dt, t)/clearCards()
import { Scene, PerspectiveCamera, Mesh, PlaneGeometry, CircleGeometry, LatheGeometry, Vector2, Vector3, Euler, Quaternion, DirectionalLight, HemisphereLight, ShaderMaterial } from 'three';
import { stage, tween } from '../core/stage.js';
import { tex } from '../core/assets.js';
import { loadKit, mesh } from '../core/kit.js';
import { cartoon, solidMat, initLook, U } from '../core/look.js';
import { Spring, Bounce, ease, clamp } from '../core/spring.js';
import { flame } from '../island/island.js';
import { Card, CW, CH } from '../cards/card.js';
import { loadDeck } from '../cards/deck.js';
import { Figure } from '../cards/figure.js';
export const V = (x, y, z) => new Vector3(x, y, z); export const R = 3.15, CZ = 1.32; // 圆桌半径、圆心的 z
const HZ = -2.4, P1 = new Vector3(), P2 = new Vector3(), E1 = new Euler(), Q1 = new Quaternion(), PG = new PlaneGeometry(1, 1);
// 人往门口走的时候就先布置好（prep），进门时直接拿走（arrive）；没进去就留着下次用
const spare = new Map();
export const prep = (C) => { if (!spare.has(C)) { const s = new C(), p = s.load().then(() => s); p.catch(() => spare.delete(C)); spare.set(C, p); } return spare.get(C); };
export async function arrive(C) { const s = await prep(C); spare.delete(C); s.show(); return s; }
let keep; // 样品一直留着：材质一丢，编好的着色器也跟着没了
export class Room {
  constructor(opts = {}) {
    this.opts = { bg: 'room.webp', top: 'top.webp', rim: 0xa9622c, candle: true, ...opts }; this.scene = new Scene(); this.cam = new PerspectiveCamera(36, 1, .1, 60); this.base = V(0, 2.3, 5.5); this.aim = V(0, .62, -.7);
    this.push = { x: new Spring(0, 4.5), y: new Spring(0, 4.5), z: new Spring(0, 4.5), ax: new Spring(0, 4.5), ay: new Spring(0, 4.5) }; this.par = [new Spring(0, 3), new Spring(0, 3)]; this.figs = []; this.gone = new Set(); this.cards = new Set(); this.puffs = []; this.n = 0; this.enterK = 1;
  }
  async load() {
    initLook(); const o = this.opts, [, bg, top] = await Promise.all([loadKit(), tex(o.bg, { aniso: 1 }), tex(o.top, { aniso: 8 }), loadDeck()]), S = this.scene;
    this.bg = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ depthWrite: false, uniforms: { t: { value: bg }, d: { value: 1 } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: '#include <common>\nuniform sampler2D t; uniform float d; varying vec2 q; void main(){ vec3 c = texture2D(t, q).rgb; float v = length((q - vec2(.5, .55)) * vec2(1.1, 1.2)); c *= (1.02 - .5 * v * v) * d; gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' })); this.bg.renderOrder = 30; S.add(this.bg);   // 不透明的里最后画：被桌子挡住的部分不用算；透明的东西总在它之后
    this.sun = new DirectionalLight(0xffe6bd, 2.1); this.sun.position.set(-4, 7, 4); this.sky = new HemisphereLight(0xffe9cf, 0xc98a55, 1.9); S.add(this.sun, this.sky);
    const board = this.board = new Mesh(new CircleGeometry(R, 72).rotateX(-Math.PI / 2), cartoon({ key: 'top-' + o.top + (o.color ? '-c' + o.color.length : ''), tint: false, rim: false, params: { map: top }, color: `float tr = length(vW.xz - vec2(0., 1.32)) / 3.15; ${o.color || ''} diffuseColor.rgb *= 1.06 - .16 * tr * tr;` })), uv = board.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, .5 + (uv.getX(i) - .5) * .97, .5 + (uv.getY(i) - .5) * .97); board.position.z = CZ;
    const rim = new Mesh(new LatheGeometry([[R - .02, -.001], [R + .05, -.02], [R + .09, -.09], [R + .05, -.18], [R - .1, -.22]].map(([a, b]) => new Vector2(a, b)), 72), cartoon({ key: 'plain', tint: false, params: { color: o.rim, side: 2 } })); rim.position.z = CZ; S.add(board, rim);
    await this.build?.(S); await this.ready();
  }
  // 摆到台上，镜头往桌边凑
  show() { stage.add(this); tween(1.4, (k) => { this.enterK = 1 - k; }, { ease: ease.out }); }
  // 着色器先并行编好、贴图一帧传一张，幕布拉开时才不会顿。还没入座的人、牌、蜡烛也各拿一个样子来编
  async ready() {
    const r = stage.renderer, S = this.scene, w = (keep ||= [new Figure('tom').m, new Card(new Scene(), 0).m, mesh('candle', solidMat()), flame(V(0, 0, 0), .16)]); S.add(...w); this.resize(stage.w, stage.h);
    const T = new Set(); S.traverse((o) => { for (const m of o.material ? [o.material].flat() : []) { if (m.map) T.add(m.map); for (const k in m.uniforms || {}) if (m.uniforms[k].value?.isTexture) T.add(m.uniforms[k].value); } }); const done = r.compileAsync(S, this.cam).catch(() => {});
    for (const t of T) if (t.image && !t.isDepthTexture) { r.initTexture(t); await new Promise((ok) => setTimeout(ok)); } await done; S.remove(...w);
  }
  back() { return tween(.22, (k) => { this.enterK = k * .25; }, { ease: ease.in }); }
  // —— 座位：别人按顺时针排在对面 ——
  narrow() { return stage.w / stage.h < .8; }
  spot(i, n) { const gap = this.narrow() ? (n > 2 ? 1.12 : 1.4) : 1.86, x = (i - (n - 1) / 2) * gap * (n === 2 ? 1.12 : 1); return { x, z: CZ - Math.sqrt(R * R - x * x) + .34 + (this.narrow() ? .05 : 0), k: this.narrow() ? (n > 2 ? .8 : .98) : 1 }; }
  seat(list) { // list: [{who, key}|null]
    const old = this.figs; this.n = list.length; this.figs = list.map((p, i) => { const o = p && old.find((f) => f && f.key === p.key && f.who === p.who); if (o) { o.keep = true; return o; } return p ? this.newFig(p) : null; }); for (const f of old) if (f && !f.keep) this.dropFig(f); for (const f of this.figs) if (f) f.keep = false; this.arrange();
  }
  newFig(p) { const f = new Figure(p.who); f.key = p.key; f.s.y.set(-2.4); f.s.y.t = 0; this.scene.add(f.m); f.lit = new Spring(1, 5); f.cards = []; if (this.opts.candle) { f.candle = mesh('candle', solidMat()); f.fire = flame(V(0, 0, 0), .16); f.fire.renderOrder = 5; this.scene.add(f.candle, f.fire); } return f; }
  dropFig(f) { f.s.y.t = -2.8; f.leaving = true; this.gone.add(f); for (const c of f.cards) this.rid(c); f.cards = []; if (f.candle) this.scene.remove(f.candle, f.fire); setTimeout(() => { f.free(); this.gone.delete(f); }, 900); }
  arrange() { this.figs.forEach((f, i) => { if (!f) return; const s = this.spot(i, this.n); f.x = s.x; f.z = s.z; f.k = s.k; if (!f.candle) return; const cx = s.x + (this.narrow() ? .42 : .82) , cz = s.z + (this.narrow() ? .3 : .32); f.candle.position.set(cx, 0, cz); f.candle.scale.setScalar(this.narrow() ? .7 : 1); f.fire.position.set(cx, (this.narrow() ? .26 : .37), cz); }); }
  hitFig(px, py) { for (let i = 0; i < this.n; i++) { const s = this.spot(i, this.n), a = this.screen(s.x, 1.05 * s.k, s.z), w = this.screen(s.x + .62 * s.k, 1.05 * s.k, s.z)[0] - a[0]; if (Math.abs(px - a[0]) < w && Math.abs(py - a[1]) < w * 1.5) return i; } return -1; }
  card(id) { const c = new Card(this.scene, id); this.cards.add(c); return c; }
  rid(c) { this.cards.delete(c); c.free(); }
  clearCards() { for (const c of [...this.cards]) this.rid(c); for (const f of this.figs) if (f) f.cards = []; this.hand = []; }
  // —— 自己的手牌：贴着镜头，永远在屏幕下沿 ——
  hand = [];
  handAt(j) { return () => { // 手牌贴着镜头：永远在屏幕下沿
    const n = this.hand.length, H = 2 * -HZ * Math.tan(this.cam.fov * Math.PI / 360), W = H * this.cam.aspect, nar = this.narrow(), h = Math.min(H * (nar ? .20 : stage.h < 480 ? .32 : .23), W * .27 / CW * CH), k = h / CH, w = CW * k, gap = Math.min(w * (nar ? .86 : .9), (W * .95 - w) / Math.max(1, n - 1)), u = j - (n - 1) / 2, c = this.hand[j]; if (c) c.m.renderOrder = 4 + j * .1; const up = (c?.up?.x || 0) * h * .20 + (c?.hov?.x || 0) * h * .05, held = c?.up?.t || 0, low = c?.low?.x ?? this.drop.x;
    P1.set(u * gap + (c?.side?.x || 0) * w * .07 + held * this.pull[0].x * H, -H / 2 + h * (nar ? .54 : .45) - u * u * h * .012 + up - low * h * 1.2 + held * this.pull[1].x * H, HZ + j * .014 + up * .1); E1.set(-.10, 0, -u * .035 * (1 - .6 * (c?.up?.x || 0)) - held * clamp(this.pull[0].v * .12, -.25, .25)); const q = this.cam.quaternion.clone().multiply(Q1.setFromEuler(E1)); return { p: P1.clone().applyMatrix4(this.cam.matrixWorld), q, k, air: true, bow: .04 }; }; }
  drop = new Spring(0, 7); pull = [new Spring(0, 26), new Spring(0, 26)];
  // 拿到手里的牌：选中会弹、旁边的让一让、整排依次抬起落下
  hold(c, j = this.hand.length) { c.up = new Bounce(0, 17, .5); c.hov = new Spring(0, 14); c.side = new Spring(0, 12); c.low = new Spring(this.drop.x, 10 - j * .75); return c; }
  hitHand(px, py) { const H = 2 * -HZ * Math.tan(this.cam.fov * Math.PI / 360), x = (px / stage.w - .5) * H * this.cam.aspect, y = (.5 - py / stage.h) * H; for (let j = this.hand.length - 1; j >= 0; j--) { const c = this.hand[j]; P1.copy(c.pos).applyMatrix4(this.cam.matrixWorldInverse); if (Math.abs(x - P1.x) < CW * c.k / 2 && Math.abs(y - P1.y) < CH * c.k / 2 * 1.06) return j; } return -1; }
  // —— 镜头：往谁那儿凑一点 ——
  focus(x = 0, k = 0, dy = 0) { const p = this.push; p.x.t = x * .55 * k; p.z.t = -1.5 * k; p.y.t = -.35 * k + dy; p.ax.t = x * .8 * k; p.ay.t = .12 * k; }
  resize(w, h) { this.cam.aspect = w / h; this.framing(w, h); this.cam.updateProjectionMatrix(); this.arrange(); this.fitBg(); }
  framing(w, h) { const n = this.narrow(); const half = n ? 1.80 : 3.05; this.base.set(0, n ? 3.0 : 2.3, n ? 6.6 : 5.5); this.aim.set(0, n ? -.22 : h < 480 ? .36 : .56, n ? -.2 : -.7); const D = this.base.distanceTo(V(0, .6, -1.3)); this.cam.fov = clamp(2 * Math.atan(half / D / this.cam.aspect) * 180 / Math.PI, 33, 62); if (h < 480) this.cam.fov = 38; }
  fitBg() { if (!this.bg) return; const d = 15, dir = this.aim.clone().sub(this.base).normalize(), H = 2 * d * Math.tan(this.cam.fov * Math.PI / 360) * 1.34, W = Math.max(H * this.cam.aspect, H * 1.598); this.bg.scale.set(W, W / 1.598, 1); this.bg.position.copy(this.base).addScaledVector(dir, d); this.bg.lookAt(this.base); this.bg.position.y -= H * (this.narrow() ? .02 : .055); }
  update(dt, t) {
    U.uTime.value = t; U.uBend.value = 0; U.uNight.value = 0; U.uFogRange.value.set(90, 190); const p = this.push; for (const k in p) p[k].step(dt); this.par[0].step(dt); this.par[1].step(dt); 
    const k = this.enterK; this.cam.position.set(this.base.x + p.x.x + this.par[0].x * .16, this.base.y + p.y.x + this.par[1].x * .08 + k * .25, this.base.z + p.z.x + k * 1.7); this.cam.lookAt(this.aim.x + p.ax.x, this.aim.y + p.ay.x, this.aim.z); this.cam.updateMatrixWorld();
    for (const f of [...this.figs, ...this.gone]) if (f) { f.update(dt, t); const l = f.lit.step(dt); if (f.fire) { f.fire.visible = l > .03 && !f.leaving; const fs = (this.narrow() ? .115 : .16) * l; f.fire.scale.set(fs, fs * (1 + Math.sin(t * 9 + f.seed) * .06), fs); } }
    this.drop.step(dt); for (const q of this.pull) q.step(dt); const over = this.hand.findIndex((c) => c.hov?.t); this.hand.forEach((c, j) => { if (!c.up) return; c.up.step(dt); c.hov.step(dt); c.side.t = over < 0 || j === over ? 0 : j < over ? -1 : 1; c.side.step(dt); c.low.t = this.drop.t; c.low.step(dt); });
    this.tick?.(dt, t); for (const c of this.cards) c.update();
    for (const q of this.puffs) { q.k += dt / q.d; q.m.position.addScaledVector(q.v, dt); q.v.multiplyScalar(Math.exp(-dt * 1.6)); q.m.scale.setScalar(q.s * (.4 + 1.3 * Math.sqrt(q.k))); q.m.material.uniforms.o.value = (1 - q.k) * q.o; if (q.k >= 1) { this.scene.remove(q.m); q.m.material.dispose(); } } this.puffs = this.puffs.filter((q) => q.k < 1);
  }
  render(r) { r.render(this.scene, this.cam); }
  screen(x, y, z) { const v = P2.set(x, y, z).project(this.cam); return [(v.x + 1) / 2 * stage.w, (1 - v.y) / 2 * stage.h]; }
  smoke(p, n = 6, hot = false) { for (let i = 0; i < n; i++) { const m = new Mesh(PG, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: 1 }, h: { value: hot && i < 2 ? 1 : 0 } }, vertexShader: 'varying vec2 q; void main(){ q = uv * 2. - 1.; vec4 c = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); c.xy += position.xy * modelMatrix[0][0]; gl_Position = projectionMatrix * c; }', fragmentShader: 'varying vec2 q; uniform float o, h; void main(){ float d = 1. - length(q); if (d < 0.) discard; vec3 c = mix(vec3(.93, .90, .86), mix(vec3(1., .5, .1), vec3(1., .95, .7), d), h); gl_FragColor = vec4(c, smoothstep(0., .35, d) * o); }' })); m.position.copy(p); m.renderOrder = 12; this.scene.add(m); const a = i * 2.4, s = hot ? .8 : .25; this.puffs.push({ m, k: 0, d: hot && i < 2 ? .16 : .9 + Math.random() * .7, s: hot && i < 2 ? .55 : .22 + Math.random() * .2, o: .75, v: V(Math.cos(a) * s * Math.random(), .35 + Math.random() * .4, Math.sin(a) * .2) }); } }
  free() { this.clearCards(); for (const f of this.figs) if (f) f.free(); stage.remove(this); this.bg?.material.dispose(); this.done?.(); }
}
