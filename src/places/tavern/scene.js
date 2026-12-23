// 酒馆这张桌子长什么样、东西怎么动。不知道规则，只听 index.js 吩咐。
import { Scene, PerspectiveCamera, Mesh, PlaneGeometry, CircleGeometry, LatheGeometry, CylinderGeometry, Vector2, Vector3, Quaternion, Matrix4, Group, DirectionalLight, HemisphereLight, MeshBasicMaterial, ShaderMaterial, AdditiveBlending, Euler } from 'three';
import { stage, tween, wait } from '../../core/stage.js';
import { tex } from '../../core/assets.js';
import { loadKit, mesh } from '../../core/kit.js';
import { cartoon, solidMat, initLook, U } from '../../core/look.js';
import { Spring, Bounce, ease, lerp, clamp, hash } from '../../core/spring.js';
import { flame } from '../../island/island.js';
import { Card, flat, CW, CH } from '../../cards/card.js';
import { loadDeck } from '../../cards/deck.js';
import { Figure } from '../../cards/figure.js';
const V = (x, y, z) => new Vector3(x, y, z), R = 3.15, CZ = 1.32, HZ = -2.4;
const SUIT = 'shcd';
export class TableScene {
  constructor() { this.scene = new Scene(); this.cam = new PerspectiveCamera(36, 1, .1, 60); this.base = V(0, 2.3, 5.5); this.aim = V(0, .62, -.7); this.push = { x: new Spring(0, 4.5), y: new Spring(0, 4.5), z: new Spring(0, 4.5), ax: new Spring(0, 4.5), ay: new Spring(0, 4.5) }; this.figs = []; this.cards = new Set(); this.hand = []; this.pile = []; this.par = [new Spring(0, 3), new Spring(0, 3)]; this.cs = [1, 1]; }
  async load() {
    initLook(); const [, room, top, gun, drum] = await Promise.all([loadKit(), tex('room.webp'), tex('top.webp', { aniso: 8 }), tex('gun.webp'), tex('drum.webp'), loadDeck()]);
    const S = this.scene; this.bg = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ depthWrite: false, uniforms: { t: { value: room }, d: { value: 1 } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: '#include <common>\nuniform sampler2D t; uniform float d; varying vec2 q; void main(){ vec3 c = texture2D(t, q).rgb; float v = length((q - vec2(.5, .55)) * vec2(1.1, 1.2)); c *= (1.02 - .5 * v * v) * d; gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' })); this.bg.renderOrder = -5; S.add(this.bg);
    this.sun = new DirectionalLight(0xffe6bd, 2.1); this.sun.position.set(-4, 7, 4); this.sky = new HemisphereLight(0xffe9cf, 0xc98a55, 1.9); S.add(this.sun, this.sky);
    const board = new Mesh(new CircleGeometry(R, 72).rotateX(-Math.PI / 2), cartoon({ key: 'top', tint: false, rim: false, params: { map: top }, color: 'float tr = length(vW.xz - vec2(0., 1.32)) / 3.15; diffuseColor.rgb *= 1.06 - .16 * tr * tr;' })); const uv = board.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, .5 + (uv.getX(i) - .5) * .97, .5 + (uv.getY(i) - .5) * .97); board.position.z = CZ;
    const rim = new Mesh(new LatheGeometry([[R - .02, -.001], [R + .05, -.02], [R + .09, -.09], [R + .05, -.18], [R - .1, -.22]].map(([a, b]) => new Vector2(a, b)), 72), cartoon({ key: 'plain', tint: false, params: { color: 0xa9622c, side: 2 } })); rim.position.z = CZ; S.add(board, rim);
    // 左轮：平时躺在桌上，轮到谁扣就飘到面前；弹巢能转
    this.gun = new Group(); const plane = (t, w, h, o) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.renderOrder = o; return m; };
    this.barrel = new Mesh(new CylinderGeometry(.15, .15, .46, 32, 1), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 }, o: { value: 1 } }, vertexShader: 'varying vec3 n; varying vec2 q; void main(){ q = uv; n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: '#include <common>\nvarying vec3 n; varying vec2 q; uniform float a, o; void main(){ if (n.z < 0.) discard; float f = abs(fract(q.x * 6. + a) - .5) * 2.; float g = smoothstep(.62, .3, f) * smoothstep(.12, .3, q.y) * step(q.y, .97); vec3 c = mix(vec3(.30, .32, .38), vec3(.62, .65, .72), pow(max(n.z, 0.), 2.) * .8 + .2 * n.y); c *= 1. - .55 * g; gl_FragColor = vec4(c, o);\n#include <colorspace_fragment>\n}' })); this.barrel.rotation.z = Math.PI / 2; this.barrel.position.set(0, .178, -.01); this.barrel.renderOrder = 7;
    this.gunP = plane(gun, 1.6, 1.0, 8); this.drum = new Group(); this.drumP = plane(drum, .92, .92, 10); this.marks = Array.from({ length: 6 }, (_, i) => { const m = new Mesh(new CircleGeometry(.105, 24), new MeshBasicMaterial({ color: 0xe9b04a, transparent: true, opacity: 0, depthWrite: false })); const a = Math.PI / 2 - i * Math.PI / 3; m.position.set(Math.cos(a) * .285, Math.sin(a) * .285, .001); m.renderOrder = 11; return m; }); this.drumP.add(...this.marks); this.drum.add(this.drumP); this.gun.add(this.barrel, this.gunP); S.add(this.gun, this.drum); this.drum.visible = false; this.drumA = new Spring(0, 7); this.gunK = 0; this.kick = new Spring(0, 14);
    this.puffs = []; this.hands = new Group(); this.ready = true; stage.add(this);
  }
  // —— 座位：别人按顺时针排在对面 ——
  narrow() { return stage.w / stage.h < .8; }
  spot(i, n) { const gap = this.narrow() ? (n > 2 ? 1.12 : 1.4) : 1.86, x = (i - (n - 1) / 2) * gap * (n === 2 ? 1.12 : 1); return { x, z: CZ - Math.sqrt(R * R - x * x) + .34 + (this.narrow() ? .05 : 0), k: this.narrow() ? (n > 2 ? .8 : .98) : 1 }; }
  seat(list) { // list: [{who, key}|null]
    const old = this.figs; this.n = list.length; this.figs = list.map((p, i) => { const o = p && old.find((f) => f && f.key === p.key && f.who === p.who); if (o) { o.keep = true; return o; } return p ? this.newFig(p) : null; }); for (const f of old) if (f && !f.keep) this.dropFig(f); for (const f of this.figs) if (f) f.keep = false; this.arrange();
  }
  newFig(p) { const f = new Figure(p.who); f.key = p.key; f.s.y.set(-2.4); f.s.y.t = 0; this.scene.add(f.m); f.candle = mesh('candle', solidMat()); f.fire = flame(V(0, 0, 0), .16); f.fire.renderOrder = 5; f.lit = new Spring(1, 5); this.scene.add(f.candle, f.fire); f.cards = []; return f; }
  dropFig(f) { f.s.y.t = -2.8; f.leaving = true; (this.gone ||= new Set()).add(f); for (const c of f.cards) this.rid(c); f.cards = []; this.scene.remove(f.candle, f.fire); setTimeout(() => { f.free(); this.gone.delete(f); }, 900); }
  arrange() { this.figs.forEach((f, i) => { if (!f) return; const s = this.spot(i, this.n); f.x = s.x; f.z = s.z; f.k = s.k; const cx = s.x + (this.narrow() ? .42 : .82) , cz = s.z + (this.narrow() ? .3 : .32); f.candle.position.set(cx, 0, cz); f.candle.scale.setScalar(this.narrow() ? .7 : 1); f.fire.position.set(cx, (this.narrow() ? .26 : .37), cz); }); }
  // —— 牌的位置 ——
  fan(i, j, n) { return () => { const f = this.figs[i]; if (!f) return flat(0, -3, 0); const s = this.narrow() ? .56 : .66, a = (j - (n - 1) / 2) * .17; return { p: V(f.x + Math.sin(a) * .62 * s * 1.6 , f.m.position.y + .34 * s / .6 + Math.cos(a) * .06 - Math.abs(a) * .06, f.z + .14 + f.s.lean.x * .24 + j * .006), q: new Quaternion().setFromEuler(new Euler(-.12, Math.PI, a)), k: s, air: true }; }; }
  handAt(j) { return () => { // 手牌贴着镜头：永远在屏幕下沿
    const n = this.hand.length, H = 2 * -HZ * Math.tan(this.cam.fov * Math.PI / 360), W = H * this.cam.aspect, nar = this.narrow(), h = Math.min(H * (nar ? .20 : stage.h < 480 ? .32 : .23), W * .27 / CW * CH), k = h / CH, w = CW * k, gap = Math.min(w * (nar ? .86 : .9), (W * .95 - w) / Math.max(1, n - 1)), u = j - (n - 1) / 2, c = this.hand[j]; if (c) c.m.renderOrder = 4 + j * .1; const up = (c?.up?.x || 0) * h * .20 + (c?.hov?.x || 0) * h * .05, held = c?.up?.t || 0, low = c?.low?.x ?? this.drop.x;
    P1.set(u * gap + (c?.side?.x || 0) * w * .07 + held * this.pull[0].x * H, -H / 2 + h * (nar ? .54 : .45) - u * u * h * .012 + up - low * h * 1.2 + held * this.pull[1].x * H, HZ + j * .014 + up * .1); E1.set(-.10, 0, -u * .035 * (1 - .6 * (c?.up?.x || 0)) - held * clamp(this.pull[0].v * .12, -.25, .25)); const q = this.cam.quaternion.clone().multiply(Q1.setFromEuler(E1)); return { p: P1.clone().applyMatrix4(this.cam.matrixWorld), q, k, air: true, bow: .04 }; }; }
  drop = new Spring(0, 7); pull = [new Spring(0, 26), new Spring(0, 26)];
  // 拿到手里的牌：选中会弹、旁边的让一让、整排依次抬起落下
  hold(c, j = this.hand.length) { c.up = new Bounce(0, 17, .5); c.hov = new Spring(0, 14); c.side = new Spring(0, 12); c.low = new Spring(this.drop.x, 10 - j * .75); return c; }
  hitHand(px, py) { const H = 2 * -HZ * Math.tan(this.cam.fov * Math.PI / 360), x = (px / stage.w - .5) * H * this.cam.aspect, y = (.5 - py / stage.h) * H; for (let j = this.hand.length - 1; j >= 0; j--) { const c = this.hand[j]; P1.copy(c.pos).applyMatrix4(this.cam.matrixWorldInverse); if (Math.abs(x - P1.x) < CW * c.k / 2 && Math.abs(y - P1.y) < CH * c.k / 2 * 1.06) return j; } return -1; }
  hitFig(px, py) { for (let i = 0; i < this.n; i++) { const s = this.spot(i, this.n), a = this.screen(s.x, 1.05 * s.k, s.z), w = this.screen(s.x + .62 * s.k, 1.05 * s.k, s.z)[0] - a[0]; if (Math.abs(px - a[0]) < w && Math.abs(py - a[1]) < w * 1.5) return i; } return -1; }
  deckAt(i) { return { ...flat(this.narrow() ? -1.0 : -1.4, .008 + i * .0035, this.narrow() ? 1.05 : .55, .12 + hash(i) * .03), k: this.narrow() ? .7 : .84 }; }
  targetAt() { const n = this.narrow(); return { p: V(n ? -.12 : this.n === 2 ? 0 : -.5, n ? .33 : .3, n ? 1.5 : stage.h < 480 ? .3 : .34), q: new Quaternion().setFromEuler(new Euler(-.62, 0, 0)), k: n ? .86 : .7 }; }
  asideAt() { const n = this.narrow(); return { p: V(n ? 0 : -1.75, n ? .32 : .3, n ? 2.3 : .9), q: new Quaternion().setFromEuler(new Euler(-.7, 0, n ? 0 : .1)), k: n ? .7 : .7 }; }
  pileAt(i, k = 0) { const n = this.narrow(); return flat((n ? .72 : this.n === 2 ? .95 : .52) + (hash(i * 3.3) - .5) * .26, .008 + i * .004, (n ? 1.12 : .6) + (hash(i * 7.1) - .5) * .16, (hash(i * 5.7) - .5) * 1.1, false, n ? .8 : .86); }
  revealAt(j, n) { const w = this.narrow() ? .62 : .74; return { p: V((j - (n - 1) / 2) * w, .62, this.narrow() ? .75 : 1.0), q: new Quaternion().setFromEuler(new Euler(-.42, 0, -(j - (n - 1) / 2) * .03)), k: this.narrow() ? .92 : 1.05, air: true }; }
  // 打完了，桌面收干净留给结果
  sweep() { [this.target, ...this.pile].forEach((c, i) => c?.to(flat(4.2, .02, 1.2, 1 + i * .3), .6, { delay: i * .02, arc: .1 })); for (const c of this.cards) if (c.id <= -100) c.to(flat(-4.2, .02, 1.2, 1), .6, { arc: .1 }); }
  card(id) { const c = new Card(this.scene, id); this.cards.add(c); return c; }
  rid(c) { this.cards.delete(c); c.free(); }
  clearCards() { for (const c of [...this.cards]) this.rid(c); this.hand = []; this.pile = []; this.target = null; for (const f of this.figs) if (f) f.cards = []; }
  suit(id) { return SUIT[Math.abs(id * 7 + 3) % 4]; }
  // —— 镜头：往谁那儿凑一点 ——
  focus(x = 0, k = 0, dy = 0) { const p = this.push; p.x.t = x * .55 * k; p.z.t = -1.5 * k; p.y.t = -.35 * k + dy; p.ax.t = x * .8 * k; p.ay.t = .12 * k; }
  resize(w, h) { const n = w / h < .8; this.cam.aspect = w / h; const half = n ? 1.80 : 3.05; this.base.set(0, n ? 3.0 : 2.3, n ? 6.6 : 5.5); this.aim.set(0, n ? -.22 : h < 480 ? .36 : .56, n ? -.2 : -.7); const D = this.base.distanceTo(V(0, .6, -1.3)); this.cam.fov = clamp(2 * Math.atan(half / D / this.cam.aspect) * 180 / Math.PI, 33, 62); if (h < 480) this.cam.fov = 38; this.cam.updateProjectionMatrix(); this.arrange?.(); this.fitBg(); }
  fitBg() { if (!this.bg) return; const d = 15, dir = this.aim.clone().sub(this.base).normalize(), H = 2 * d * Math.tan(this.cam.fov * Math.PI / 360) * 1.34, W = Math.max(H * this.cam.aspect, H * 1.598); this.bg.scale.set(W, W / 1.598, 1); this.bg.position.copy(this.base).addScaledVector(dir, d); this.bg.lookAt(this.base); this.bg.position.y -= H * (this.narrow() ? .02 : .055); }
  update(dt, t) {
    U.uTime.value = t; U.uBend.value = 0; U.uNight.value = 0; U.uFogRange.value.set(90, 190); const p = this.push; for (const k in p) p[k].step(dt); this.par[0].step(dt); this.par[1].step(dt); this.drop.step(dt);
    const k = this.enterK ?? 0; this.cam.position.set(this.base.x + p.x.x + this.par[0].x * .16, this.base.y + p.y.x + this.par[1].x * .08 + k * .25, this.base.z + p.z.x + k * 1.7); this.cam.lookAt(this.aim.x + p.ax.x, this.aim.y + p.ay.x, this.aim.z); this.cam.updateMatrixWorld();
    for (const f of [...this.figs, ...(this.gone || [])]) if (f) { f.update(dt, t); const l = f.lit.step(dt); f.fire.visible = l > .03 && !f.leaving; const fs = (this.narrow() ? .115 : .16) * l; f.fire.scale.set(fs, fs * (1 + Math.sin(t * 9 + f.seed) * .06), fs); }
    for (const q of this.pull) q.step(dt); const over = this.hand.findIndex((c) => c.hov?.t); this.hand.forEach((c, j) => { if (!c.up) return; c.up.step(dt); c.hov.step(dt); c.side.t = over < 0 || j === over ? 0 : j < over ? -1 : 1; c.side.step(dt); c.low.t = this.drop.t; c.low.step(dt); }); for (const c of this.cards) c.update();
    // 枪
    const g = this.gunK, rest = V(this.narrow() ? .8 : 1.5, .02, this.narrow() ? 1.75 : .6), hold = this.gunHold || V(0, .9, 1.2), kick = this.kick.step(dt); this.gun.position.lerpVectors(rest, hold, g); this.gun.position.y += Math.sin(g * Math.PI) * .2; Q1.setFromEuler(E1.set(-Math.PI / 2, 0, -.25)); Q2.copy(this.cam.quaternion); if (this.flipGun) Q2.multiply(Q3.setFromAxisAngle(V(0, 1, 0), 0)); this.gun.quaternion.slerpQuaternions(Q1, Q2, g); this.gun.rotateZ(-kick * .5); this.gun.scale.setScalar(lerp(this.narrow() ? .5 : .66, this.narrow() ? .84 : .9, g));
    const a = this.drumA.step(dt); this.drumP.rotation.z = -a; this.barrel.material.uniforms.a.value = a / Math.PI * 3; if (this.drum.visible) { const dk = this.drumK || 0; this.drum.position.copy(this.gun.position).add(P1.set(.03, .12 + .66 * dk, .05).applyQuaternion(this.gun.quaternion)); this.drum.quaternion.copy(this.cam.quaternion); this.drum.scale.setScalar(lerp(.35, .86, dk)); const o = this.drumP.material.opacity = clamp(dk * 2.5); for (const m of this.marks) m.material.opacity = m.userData.on ? .92 * o : 0; }
    for (const q of this.puffs) { q.k += dt / q.d; q.m.position.addScaledVector(q.v, dt); q.v.multiplyScalar(Math.exp(-dt * 1.6)); q.m.scale.setScalar(q.s * (.4 + 1.3 * Math.sqrt(q.k))); q.m.material.uniforms.o.value = (1 - q.k) * q.o; if (q.k >= 1) { this.scene.remove(q.m); q.m.material.dispose(); } } this.puffs = this.puffs.filter((q) => q.k < 1);
  }
  render(r) { r.render(this.scene, this.cam); }
  screen(x, y, z) { const v = P2.set(x, y, z).project(this.cam); return [(v.x + 1) / 2 * stage.w, (1 - v.y) / 2 * stage.h]; }
  smoke(p, n = 6, hot = false) { for (let i = 0; i < n; i++) { const m = new Mesh(PG, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { o: { value: 1 }, h: { value: hot && i < 2 ? 1 : 0 } }, vertexShader: 'varying vec2 q; void main(){ q = uv * 2. - 1.; vec4 c = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); c.xy += position.xy * modelMatrix[0][0]; gl_Position = projectionMatrix * c; }', fragmentShader: 'varying vec2 q; uniform float o, h; void main(){ float d = 1. - length(q); if (d < 0.) discard; vec3 c = mix(vec3(.93, .90, .86), mix(vec3(1., .5, .1), vec3(1., .95, .7), d), h); gl_FragColor = vec4(c, smoothstep(0., .35, d) * o); }' })); m.position.copy(p); m.renderOrder = 12; this.scene.add(m); const a = i * 2.4, s = hot ? .8 : .25; this.puffs.push({ m, k: 0, d: hot && i < 2 ? .16 : .9 + Math.random() * .7, s: hot && i < 2 ? .55 : .22 + Math.random() * .2, o: .75, v: V(Math.cos(a) * s * Math.random(), .35 + Math.random() * .4, Math.sin(a) * .2) }); } }
  quiet = false;
  setDrum(pulled) { this.marks.forEach((m, i) => { m.material.opacity = 0; m.userData.on = i < pulled; }); this.drumA.set(0); this.marks.forEach((m, i) => { if (i < pulled) m.material.opacity = .92; }); }
  free() { this.clearCards(); for (const f of this.figs) if (f) f.free(); stage.remove(this); this.scene.traverse((o) => { if (o.material?.uniforms?.t || o === this.gunP) o.material.dispose(); }); }
}
const P1 = new Vector3(), P2 = new Vector3(), E1 = new Euler(), Q1 = new Quaternion(), Q2 = new Quaternion(), Q3 = new Quaternion(), PG = new PlaneGeometry(1, 1);
export { SUIT };
