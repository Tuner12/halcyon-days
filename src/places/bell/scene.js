// 水果摊这张桌子长什么样、东西怎么动：铜铃、牌架、牌堆、拍下来的手、跳出来的水果。不知道规则，只听 index.js 吩咐。
import { Mesh, PlaneGeometry, ExtrudeGeometry, Shape, RingGeometry, Vector3, Quaternion, Matrix4, Group, MeshBasicMaterial, ShaderMaterial, Euler, Color } from 'three';
import { stage, tween } from '../../core/stage.js';
import { tex } from '../../core/assets.js';
import { loadKit, mesh } from '../../core/kit.js';
import { cartoon } from '../../core/look.js';
import { Spring, Bounce, lerp, clamp, hash, ease } from '../../core/spring.js';
import { CW, CH } from '../../cards/card.js';
import { backTex } from '../../cards/deck.js';
import { snd } from '../../core/sound.js';
import { Room, V, CZ, R } from '../room.js';
import { loadFaces, faceTex, SPOT, PIC } from './faces.js';
import { GOODS } from '../../../games/bazaar/engine.js';
const TILT = .46, LIFT = .281, THICK = .0062;   // 牌架斜度、架面中心离桌面多高、一张牌多厚
const M1 = new Matrix4(), P1 = new Vector3(), P2 = new Vector3(), UP = V(0, 1, 0), QC = (x, y = 0, z = 0) => new Quaternion().setFromEuler(new Euler(x, y, z));
const FACE = QC(-(Math.PI / 2 - TILT)), DOWN = QC(-Math.PI / 2).multiply(QC(0, Math.PI * .97));   // 架上牌面朝人；牌堆里背面朝上
// 每个人手和袖子的颜色，跟半身像一致
const LOOK = { maggie: ['#f6b795', '#efe2c6'], tom: ['#f3ab88', '#ecdcbc'], jorn: ['#f2a883', '#ead8b8'], bard: ['#b8754c', '#6f93b8'], karl: ['#f3b896', '#8c2f3c'], monk: ['#f4ae8c', '#e0a63c'], knight: ['#f0a988', '#4c5a7c'], scholar: ['#f5b897', '#7c9a68'] };
const grain = 'diffuseColor.rgb *= .80 + .34 * texture2D(uNoise, vec2(vW.x * 1.6, vW.z * .16 + vW.y * .2)).b + .12 * texture2D(uNoise, vec2(vW.x * .6, vW.z * .05)).r;';
const slabGeo = () => { const s = new Shape(), w = CW / 2, h = CH / 2, r = .055; s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h); return new ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, curveSegments: 5 }).rotateX(-Math.PI / 2); };
export class BellScene extends Room {
  constructor() { super({ bg: 'bell-room.webp', top: 'bell-top.webp', rim: 0xa87a50, candle: false }); this.press = new Bounce(0, 34, .32); this.hum = new Spring(0, 5); this.jolt = new Bounce(0, 26, .3); this.wake = new Spring(0, 7); this.piles = new Map(); this.arms = new Map(); this.pips = []; }
  async load() { const [b, k] = await Promise.all([tex('bell-body.webp'), tex('bell-knob.webp'), loadKit().then(() => loadKit('bell.bin')), loadFaces(), ...GOODS.map((g) => tex(`bell-${g}.webp`).then((t) => { (this.fruit ||= {})[g] = t; }))]); this.art = [b, k]; return super.load(); }
  build(S) {
    const plate = (map, o, clip = 0) => { const m = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: map }, c: { value: 0 }, g: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `#include <common>\nuniform sampler2D t; uniform float c, g; varying vec2 q; void main(){ vec4 k = texture2D(t, q); ${clip ? 'float e = (q.x - .5) / .055; if (q.y < c - .012 * sqrt(max(0., 1. - e * e))) discard;' : ''} if (k.a < .01) discard; k.rgb *= 1. + g; gl_FragColor = k;\n#include <colorspace_fragment>\n}` })); m.renderOrder = o; return m; };
    this.bell = new Group(); this.body = plate(this.art[0], 3); this.knob = plate(this.art[1], 3.1, 1); this.bell.add(this.body, this.knob); S.add(this.bell);
    this.shade = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 q; void main(){ float d = length(q); gl_FragColor = vec4(.16, .07, .03, .62 * smoothstep(1., .52, d)); }' })); this.shade.renderOrder = .5; S.add(this.shade);
    this.waves = [0, 1, 2].map(() => { const m = new Mesh(new RingGeometry(.86, 1, 72).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: 0xfff1c4, transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = 2.6; m.visible = false; S.add(m); return m; });
    this.wood = cartoon({ key: 'bell-tray', color: grain }); this.edge = cartoon({ key: 'bell-edge', tint: false, rim: false, color: 'float ln = abs(fract(vW.y * 88.) - .5) * 2.; diffuseColor.rgb *= vec3(1., .965, .90) * (.70 + .24 * smoothstep(.1, .55, ln));' }); this.slab = slabGeo(); this.cap = new MeshBasicMaterial({ map: backTex(), transparent: true });
  }
  // —— 镜头比酒馆高一些：牌在桌上，要看得清 ——
  framing(w, h) {
    const n = this.narrow(), low = h < 480; this.cam.fov = n ? clamp(2 * Math.atan(1.80 / 7.9 / this.cam.aspect) * 180 / Math.PI, 40, 54) : low ? 33 : clamp(2 * Math.atan(3.55 / 7.8 / this.cam.aspect) * 180 / Math.PI, 33, 50);
    if (n) { this.base.set(0, 5.6, 5.5); this.aim.set(0, .1, .25); } else { this.base.set(0, 5.1, 6.0); this.aim.set(0, .40, low ? .02 : .06); }
  }
  // 背景贴着画面上沿：布棚、海和水果摊正好露在桌子上面
  fitBg() { if (!this.bg) return; const d = 15, dir = this.aim.clone().sub(this.base).normalize(), H = 2 * d * Math.tan(this.cam.fov * Math.PI / 360), n = this.narrow(), W = n ? H * .80 * 1.598 : Math.max(H * this.cam.aspect * 1.10, H * .8 * 1.598), up = UP.clone().addScaledVector(dir, -dir.y).normalize(); this.bg.scale.set(W, W / 1.598, 1); this.bg.position.copy(this.base).addScaledVector(dir, d).addScaledVector(up, H / 2 - W / 1.598 / 2 + H * (n ? .02 : .05)); this.bg.quaternion.setFromRotationMatrix(M1.lookAt(this.base, P1.copy(this.base).add(dir), UP)); }
  spot(i, n) { const nar = this.narrow(), far = n > 3, gap = nar ? [0, 0, 1.55, 1.17, .92, .76][n] : [0, 0, 2.3, 1.95, 1.62, 1.32][n], x = n > 1 ? (i - (n - 1) / 2) * gap : 0, c = Math.min(R - .3, Math.abs(x)); const low = !nar && stage.h < 480;   // 横着拿手机：人往中间收一点，头别撞上右上角的图标
    return { x: low ? x * .86 : x, seat: x, z: CZ - Math.sqrt(R * R - c * c) + .30, k: nar ? (far ? .62 : n === 3 ? .80 : .96) : low ? (far ? .62 : .72) : far ? .74 : .85 }; }
  tagAt(f, s) { const a = this.seatAt(s); if (this.narrow()) { const [u, v] = this.screen(a.x, .06, a.z + .5 * a.k); return [u, v]; }   // 竖屏：名字就刻在牌架前沿上
    const [x, y] = this.screen(a.dx, 0, a.dz + CH * a.dk * .5); return [x, y + (this.narrow() ? 23 : stage.h < 480 ? 20 : 30)]; }
  // —— 每个人的位置：牌架在面前，牌堆在架子左边（窄屏放前面）。s = -1 是自己 ——
  seatAt(s) {
    const nar = this.narrow(), low = stage.h < 480, n = this.n;
    if (s < 0) return nar ? { x: .46, z: 2.86, k: 1.38, dx: -.86, dz: 2.92, dk: 1.14 } : { x: 1.52, z: 1.80, k: 1.04, dx: -1.52, dz: 1.80, dk: 1.0 };
    const p = this.spot(s, n), k = nar ? [0, 1.5, 1.4, 1.22, .96, .80][n] : low ? [0, 1.3, 1.3, 1.24, 1.05, .9][n] : [0, 1.2, 1.2, 1.12, .96, .82][n]; if (nar) return { x: p.seat, z: p.z + .62 + .45 * k, k, dx: p.seat * .97, dz: p.z + .62 + .98 * k + .24, dk: k * .56 };
    const q = .72 * k; return { x: p.seat + q * .42, z: p.z + .42 + .45 * k, k, dx: p.seat - q * .62, dz: p.z + .46 + .42 * k, dk: k * .80 };
  }
  trayAt(s, i = 0) { return () => { const a = this.seatAt(s), h = .030 + i * .006; return { p: V(a.x + (hash(i * 3.7 + s) - .5) * .02 * (i ? 1 : 0), LIFT * a.k + h * Math.cos(TILT) * a.k + this.hopOf(s), a.z + h * Math.sin(TILT) * a.k), q: FACE.clone().multiply(QC(0, 0, i ? (hash(i * 7.3 + s) - .5) * .07 : 0)), k: a.k * 1.04, air: true }; }; }
  deckAt(s, up = 0) { return () => { const a = this.seatAt(s), d = this.piles.get(s); return { p: V(a.dx, (d?.h || 0) + .006 + up + this.hopOf(s), a.dz), q: DOWN.clone(), k: a.dk, air: up > .4 }; }; }
  meAt() { const a = this.seatAt(-1); return this.screen(a.dx, .1, a.dz - CH * a.dk * .5); }
  hopOf(s) { return Math.abs(this.jolt.x) * .10 * (1 - Math.min(.7, Math.abs(s) * .1)); }
  bellAt() { const n = this.narrow(); return n ? { x: 0, z: 1.74, k: .70 } : { x: 0, z: 1.36, k: .70 }; }
  // —— 牌堆：厚度跟着张数走 ——
  pile(s) { let d = this.piles.get(s); if (!d) { const g = new Group(), box = new Mesh(this.slab, this.edge), top = new Mesh(new PlaneGeometry(CW, CH).rotateX(-Math.PI / 2), this.cap), tray = mesh('tray', this.wood), sh = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), this.shade.material); sh.renderOrder = .4; const sh2 = new Mesh(sh.geometry, sh.material); sh2.renderOrder = .4; top.renderOrder = .6; g.add(box, top); this.scene.add(g, tray, sh, sh2); d = { g, box, top, tray, sh, sh2, n: 0, h: 0, sp: new Spring(0, 14), full: new Spring(0, 14), show: new Bounce(0, 11, .6), lift: new Spring(0, 9), num: null }; this.piles.set(s, d); } return d; }
  setPile(s, n, now) { const d = this.pile(s); d.n = n; d.sp.t = n; if (now) d.sp.set(n); }
  dropPile(s) { const d = this.piles.get(s); if (d) { this.scene.remove(d.g, d.tray, d.sh, d.sh2); d.top.geometry.dispose(); this.piles.delete(s); } }
  setup(n) { for (const s of [...this.piles.keys()]) if (s >= n) this.dropPile(s); for (let s = -1; s < n; s++) this.pile(s).show.t = 1; }
  hitBell(px, py) { const b = this.bellAt(), [x, y] = this.screen(b.x, .30 * b.k, b.z), r = Math.max(56, (this.screen(b.x + b.k * 1.02, .3 * b.k, b.z)[0] - x) * 1.22); return Math.hypot(px - x, (py - y) * 1.12) < r; }
  hitMine(px, py) { const a = this.seatAt(-1), [x, y] = this.screen(a.dx, .1, a.dz), r = Math.max(48, (this.screen(a.dx + CW * a.dk / 2, .1, a.dz)[0] - x) * 1.35), [u, v] = this.screen(a.x, .28, a.z), q = (this.screen(a.x + CW * a.k / 2, .28, a.z)[0] - u) * 1.1; return Math.hypot(px - x, (py - y) * .8) < r || (Math.abs(px - u) < q && Math.abs(py - v) < q * 1.15); }
  // —— 手：从谁那边伸过来，拍在按钮上；后到的叠在上面 ——
  arm(s, who) {
    let a = this.arms.get(s); if (a && a.who === who) return a; if (a) this.scene.remove(a.g); const [skin, cloth] = LOOK[who] || LOOK.maggie, end = { value: new Vector3(0, 0, 99) }, dir = { value: new Vector3() }, mk = (n, c) => mesh(n, cartoon({ key: 'bell-hand', params: { color: new Color(c), transparent: true }, uniforms: { uEnd: end, uDir: dir }, fragmentHead: 'uniform vec3 uEnd, uDir;', color: 'diffuseColor.a *= smoothstep(-.001, .16, .0 - dot(vW - uEnd, uDir)) + step(dot(uDir, uDir), .01);' }));
    const g = new Group(), hand = mk('hand', skin), sleeve = mk('sleeve', cloth); g.add(sleeve, hand); g.visible = false; this.scene.add(g); a = { g, hand, sleeve, end, dir, who, k: 0, y: 0, lay: 0, roll: (hash(s + 5) - .5) * .5, shy: 0 }; hand.renderOrder = sleeve.renderOrder = 6; this.arms.set(s, a); return a;
  }
  slap(s, who, lay = 0) { const a = this.arm(s, who); a.lay = lay; a.leaving = false; a.k = Math.max(a.k, .35); a.g.visible = true; a.shy = 0; a.hand.renderOrder = a.sleeve.renderOrder = 6 + lay; a.anim?.stop(); const k0 = a.k; return a.anim = tween(.085, (_, t) => { a.k = k0 + (1 - k0) * t * t; }); }
  back(s, dur = .42, shy = 0) { const a = this.arms.get(s); if (!a?.g.visible || a.leaving) return; a.leaving = true; a.anim?.stop(); const k0 = a.k; a.shy = shy; return a.anim = tween(dur, (k) => { a.k = k0 * (1 - k); if (k >= 1) a.g.visible = false; }, { ease: ease.inOut }); }
  hands() { return [...this.arms].filter(([, a]) => a.g.visible).map(([s]) => s); }
  // 铃挨了一下：按钮到底，铃身嗡嗡震，桌上的东西一跳，声波荡开
  strike(k = 1) { this.press.x = 1; this.press.v = 6; this.hum.x = k; this.hum.v = 0; this.jolt.v = 22 * k; this.waves.forEach((w, i) => { w.visible = true; w.anim?.stop(); w.anim = tween(.62, (_, t) => { const e = ease.out(t); w.r = lerp(.7, 2.5 + i * .3, e); w.material.opacity = (1 - t) ** 1.6 * .62 * k; if (t >= 1) w.visible = false; }, { delay: i * .075 }); }); }
  // —— 水果从牌上跳起来 ——
  popOut(c, g, n, k0, total) {
    const r = SPOT[n].map(([x, y, s, rot], i) => {
      const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: this.fruit[g], transparent: true, depthTest: false, depthWrite: false })); m.renderOrder = 20 + k0 + i; const from = V(x * CW / 2, -y * CH / 2, .01).multiplyScalar(c.k).applyQuaternion(c.q).add(c.pos), size = PIC / 360 * CW * c.k * s, j = k0 + i; m.visible = false; this.scene.add(m);
      const p = { m, from, q: c.q.clone().multiply(QC(0, 0, -rot * Math.PI / 180)), size, j, total, t: 0, out: 0, sq: new Bounce(0, 22, .3) }; this.pips.push(p); return p;
    }); c.m.material.uniforms.uF.value = faceTex(g, n, true); return r;
  }
  hop(p, dur = .34) { p.m.visible = true; return tween(dur, (_, t) => { p.t = t; if (t >= 1 && !p.landed) { p.landed = 1; p.sq.v = -9; } }); }
  // 数过的果子落在哪：绕着铃顶一道拱；竖屏在铃前面的空桌上排一行。都不压着谁的牌
  rowAt(p) { const b = this.bellAt(), j = p.j - (p.total - 1) / 2, up = P1.set(0, 1, 0).applyQuaternion(this.cam.quaternion); if (this.narrow()) return P2.set(b.x + j * .53, .05, b.z).addScaledVector(up, .37); const a = j * .70; return P2.set(b.x + Math.sin(a) * .93, .05, b.z).addScaledVector(up, .12 + Math.cos(a) * .72); }
  clearPips() { for (const p of this.pips) { this.scene.remove(p.m); p.m.material.dispose(); p.m.geometry.dispose(); } this.pips = []; }
  setFace(c, g, n) { c.f = g; c.g = g; c.n = n; c.m.material.uniforms.uF.value = faceTex(g, n); c.dim(.945); return c; }
  tick(dt, t) {
    const pr = clamp(this.press.step(dt), -.15, 1.1), hum = this.hum.step(dt), b = this.bellAt(), D = P1.copy(this.cam.position).sub(P2.set(b.x, .42 * b.k, b.z)), d = D.length(), near = b.k * .9; this.jolt.step(dt);
    this.bell.position.copy(P2).addScaledVector(D.normalize(), near); this.bell.quaternion.copy(this.cam.quaternion); this.bell.scale.setScalar(2.66 * b.k * (1 - near / d));
    this.body.rotation.z = Math.sin(t * 92) * hum * .014; this.body.scale.set(1 + Math.sin(t * 120) * hum * .012, 1 - Math.max(0, pr) * .018, 1); this.knob.position.y = -.040 * pr; this.knob.position.x = Math.sin(t * 92) * hum * .004; this.knob.material.uniforms.c.value = .7065 + .040 * pr; this.body.material.uniforms.g.value = hum * .10;
    this.shade.position.set(b.x + .10 * b.k, .012, b.z + .06 * b.k); this.shade.scale.set(b.k * 3.0, 1, b.k * 2.7); for (const w of this.waves) if (w.visible) { w.position.set(b.x, .02, b.z); w.scale.setScalar((w.r || .1) * b.k); }
    for (const [s, q] of this.piles) {
      const a = this.seatAt(s), k = Math.max(.001, q.show.step(dt)), n = q.sp.step(dt), hop = this.hopOf(s); q.h = Math.max(0, n) * THICK * a.dk * 1.25; q.g.visible = n > .4; q.box.position.set(a.dx, hop, a.dz); q.box.scale.set(a.dk, Math.max(.001, q.h), a.dk); q.box.rotation.y = q.top.rotation.y = hash(s + 9) * .08 - .04; q.top.position.set(a.dx, q.h + hop + .004, a.dz); q.top.scale.setScalar(a.dk);
      q.tray.position.set(a.x, hop * .7 - (1 - k) * .6, a.z); q.tray.scale.setScalar(a.k * Math.min(1, k)); q.sh.position.set(a.x + .05 * a.k, .010, a.z + .05 * a.k); q.sh.visible = q.full.step(dt) > .02; q.sh.scale.set(1.45 * a.k * k * q.full.x, 1, 1.55 * a.k * k * q.full.x); q.sh2.visible = q.g.visible; q.sh2.position.set(a.dx + .05 * a.dk, .011, a.dz + .04 * a.dk); q.sh2.scale.set((1.0 + q.h) * a.dk, 1, (1.32 + q.h) * a.dk);
    }
    // 手：掌心落在按钮上；袖子指向主人
    const topY = (1.17 - .17 * clamp(pr)) * b.k;
    for (const [s, a] of this.arms) if (a.g.visible) {
      const f = this.figs[s], tx = s < 0 ? (this.narrow() ? .3 : .55) : f ? f.x + .34 * (f.x > .3 ? -1 : 1) : 0, tz = s < 0 ? 4.2 : f ? f.z + .16 : -1.5, dx = tx - b.x, dz = tz - b.z, L = Math.hypot(dx, dz), e = 1 - a.k, far = s < 0 ? 3.3 : 2, sz = (this.narrow() ? .92 : .84) * (s < 0 ? 1.0 : 1), pull = (s < 0 ? .30 : .06) * sz, th = Math.atan2(dx, dz);
      a.g.position.set(b.x + dx / L * (e * far + pull), topY + a.lay * .17 * sz + (s < 0 ? 1 : .3) * (e * (.75 - .5 * a.shy) + Math.sin(e * Math.PI) * .25 * (1 - a.shy)), b.z + dz / L * (e * far + pull)); a.g.rotation.set(0, th, 0, 'YXZ'); a.hand.rotation.y = a.roll * .3; a.g.rotation.x = e * .55; a.g.scale.setScalar(sz); a.sleeve.scale.set(s < 0 && this.narrow() ? .74 : .88, .88, s < 0 ? 1.35 : clamp((L + .1) / (2.9 * sz), .5, 1.2)); const ph = s < 0 ? -.10 : .46; a.sleeve.rotation.x = ph; if (s >= 0) { a.sleeve.position.set(0, .30 - .30 * Math.cos(ph) + .42 * Math.sin(ph), .42 - .30 * Math.sin(ph) - .42 * Math.cos(ph)); a.end.value.set(tx, 0, tz); a.dir.value.set(dx / L, 0, dz / L); }
    }
    for (const p of this.pips) { const to = this.rowAt(p), k = ease.out(p.t), y = Math.sin(Math.min(1, p.t) * Math.PI) * .55, s = p.sq.step(dt) * .12, big = this.narrow() ? .47 : .40; p.m.position.lerpVectors(p.from, to, k); p.m.position.y += y + (p.landed ? Math.sin(t * 5 + p.j) * .012 : 0); p.m.quaternion.slerpQuaternions(p.q, this.cam.quaternion, clamp(p.t * 1.6)); const z = lerp(p.size, big, k) * (1 - p.out); p.m.scale.set(z * (1 - s), z * (1 + s), 1); }
    for (const f of this.figs) if (f) f.m.rotation.x = this.narrow() ? -.42 : -.34;
  }
  clearCards() { super.clearCards(); this.clearPips?.(); }
  done() { for (const s of [...this.piles.keys()]) this.dropPile(s); for (const x of [this.body, this.knob, this.shade, ...this.waves]) { x.material.dispose(); x.geometry.dispose(); } for (const a of this.arms.values()) { a.hand.material.dispose(); a.sleeve.material.dispose(); } this.slab.dispose(); this.cap.dispose(); this.wood.dispose(); this.edge.dispose(); }
}
