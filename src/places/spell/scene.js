// 魔法小屋这张桌子长什么样、东西摆哪儿、怎么动。不知道规则，只听 index.js 吩咐。
// 牌、木托、自己的石头按屏幕像素排（换算成桌面上的位置），别人的石头跟着人站在桌上。
import { InstancedMesh, InstancedBufferAttribute, PlaneGeometry, BufferGeometry, BufferAttribute, Mesh, Group, ShaderMaterial, MeshBasicMaterial, PerspectiveCamera, Vector3, Quaternion, Matrix4, Euler, Color, DynamicDrawUsage } from 'three';
import { stage, tween } from '../../core/stage.js';
import { loadKit, mesh, geo } from '../../core/kit.js';
import { solidMat } from '../../core/look.js';
import { Spring, Bounce, ease, clamp, lerp, hash } from '../../core/spring.js';
import { Card, CW, CH } from '../../cards/card.js';
import { Walker } from '../../island/walker.js';
import { Room, V } from '../room.js';
import { Sparks, Actor } from './fx.js';
import { loadArt, cardTex, stoneTex, stepTex, COL } from './look.js';
const NOWHERE = { add() {}, remove() {} }, M = new Matrix4(), P = new Vector3(), S1 = new Vector3(), E = new Euler(), Q = new Quaternion(), FLAT = new Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2), BACK = new Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI);
export const turnY = (q, a) => q.clone().multiply(new Quaternion().setFromAxisAngle(V(0, 1, 0), a));
// 石头借用牌的飞法，自己不画，由场景一次画完
class Stone extends Card { constructor(n) { super(NOWHERE, 0); this.n = n; this.glow = 0; } }
const HOPS = 3;

export class SpellScene extends Room {
  constructor() { super({ bg: 'spell-room.webp', top: 'spell-top.webp', rim: 0x76472a, candle: false }); this.cur = new PerspectiveCamera(); this.stones = new Set(); this.racks = []; this.owls = []; this.secret = []; this.actors = new Set(); this.away = new Spring(1, 5.5); this.jolt = 0; this.sel = 0; this.me = 0; this.bagPop = new Bounce(0, 14, .35); }
  async load() { await Promise.all([loadKit('spell.bin'), loadArt()]); await super.load(); const r = stage.renderer; for (let n = 1; n <= 8; n++) for (const o of [false, true]) r.initTexture(cardTex(n, o)); r.compile(this.scene, this.cam); }   // 先编好，第一次施法才不会顿
  build(S) {
    this.sparks = new Sparks(S); const inst = (g, m, n) => { const q = new InstancedMesh(g, m, n); q.instanceMatrix.setUsage(DynamicDrawUsage); q.frustumCulled = false; q.count = 0; S.add(q); return q; };
    this.bodies = inst(geo('tile'), solidMat(), 48);
    // 号码：正反两片贴在石头两面
    const w = .335, h = .43, g = new BufferGeometry(), z = .112; g.setAttribute('position', new BufferAttribute(new Float32Array([-w, -h, z, w, -h, z, w, h, z, -w, h, z, w, -h, -z, -w, -h, -z, -w, h, -z, w, h, -z]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setAttribute('side', new BufferAttribute(new Float32Array([0, 0, 0, 0, 1, 1, 1, 1]), 1)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
    this.faces = inst(g, new ShaderMaterial({ transparent: true, uniforms: { t: { value: stoneTex() } }, vertexShader: 'attribute float side; attribute vec2 aN; varying vec2 q; varying float l, w; void main(){ float i = side > .5 || aN.x < .5 ? 8. : aN.x - 1.; q = (vec2(mod(i, 3.), 2. - floor(i / 3.)) + uv) / 3.; vec3 n = normalize(mat3(instanceMatrix) * vec3(0., 0., side > .5 ? -1. : 1.)); l = .84 + .22 * max(0., dot(n, normalize(vec3(-.35, .6, .75)))); w = aN.y; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: '#include <common>\nuniform sampler2D t; varying vec2 q; varying float l, w; void main(){ vec4 c = texture2D(t, q); if (c.a < .03) discard; gl_FragColor = vec4(mix(c.rgb * l, vec3(1., .93, .7), w * .5), c.a);\n#include <colorspace_fragment>\n}' }), 48); this.aN = new InstancedBufferAttribute(new Float32Array(96), 2); g.setAttribute('aN', this.aN); this.faces.renderOrder = 3;
    // 牌下面的小槽：空着 = 下落不明，半亮 = 看得见，填实 = 用掉了
    const pg = new PlaneGeometry(2, 2); this.pipS = new InstancedBufferAttribute(new Float32Array(36 * 2), 2); this.pipC = new InstancedBufferAttribute(new Float32Array(36 * 3), 3); pg.setAttribute('aS', this.pipS); pg.setAttribute('aC', this.pipC);
    this.pipM = inst(pg, new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'attribute vec2 aS; attribute vec3 aC; varying vec2 q, s; varying vec3 c; void main(){ q = position.xy * 1.15; s = aS; c = aC; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: `#include <common>
      varying vec2 q, s; varying vec3 c; void main(){ float r = length(q), a = smoothstep(1.06, .98, r); if (a < .01) discard;
      vec3 hole = mix(vec3(.022, .010, .006), vec3(.10, .045, .022), smoothstep(-.6, .9, -q.y)), o = mix(hole, vec3(.34, .17, .08), smoothstep(.86, .95, r));
      float ring = smoothstep(.98, .90, r) * smoothstep(.66, .74, r); vec3 seen = mix(mix(hole, c, .46), mix(c, vec3(1.), .28), ring);
      vec3 gone = c * (.80 + .34 * q.y); gone = mix(gone, mix(c, vec3(1.), .62), smoothstep(.98, .92, r) * smoothstep(.74, .84, r)); gone += .75 * smoothstep(.34, .12, length((q - vec2(-.28, .38)) * vec2(1., 1.35)));
      o = mix(o, seen, s.x); o = mix(o, gone, s.y); gl_FragColor = vec4(o, a);
      #include <colorspace_fragment>
      }` }), 36); this.pipM.renderOrder = 4; this.pipM.count = 36; this.pips = []; for (let n = 1; n <= 8; n++) { const c = new Color(COL[n]).lerp(new Color(n === 3 ? '#5a8cff' : COL[n]), .5); for (let j = 0; j < n; j++) { const i = this.pips.length; this.pips.push({ n, j, seen: new Spring(0, 9), gone: new Spring(0, 12), pop: new Bounce(1, 16, .4) }); this.pipC.setXYZ(i, c.r, c.g, c.b); } }
    // 影子：一池椭圆
    this.shades = inst(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 q; void main(){ gl_FragColor = vec4(.05, .03, .16, .5 * smoothstep(1., .1, length(q))); }' }), 80); this.shades.renderOrder = 1;
    this.trays = []; this.deck = []; for (let n = 1; n <= 8; n++) { const t = mesh('rack', solidMat()); S.add(t); this.trays.push(t); const c = new Card(S, n); c.up = new Bounce(0, 13, .62); c.hov = new Spring(0, 13); c.dimS = new Spring(1, 9); c.wob = 0; c.at = () => this.cardAt(n); c.m.renderOrder = 5; c.m.material.uniforms.uF.value = cardTex(n); this.deck.push(c); }
    this.bag = mesh('bag', solidMat()); S.add(this.bag); this.die = mesh('die', solidMat()); this.die.visible = false; S.add(this.die);
    this.stairs = new Group(); this.stairs.visible = false; this.stairs.add(mesh('stairs', solidMat())); const sg = new BufferGeometry(), sp = [], su = [], si = []; for (let i = 0; i < 8; i++) { const x = i - 3.5, y = Math.max(.31, (i + 1) * .4 - .24), o = i * 4; sp.push(x - .3, y - .3, .85, x + .3, y - .3, .85, x + .3, y + .3, .85, x - .3, y + .3, .85); su.push(i / 8, 0, (i + 1) / 8, 0, (i + 1) / 8, 1, i / 8, 1); si.push(o, o + 1, o + 2, o, o + 2, o + 3); } sg.setAttribute('position', new BufferAttribute(new Float32Array(sp), 3)); sg.setAttribute('uv', new BufferAttribute(new Float32Array(su), 2)); sg.setIndex(si); this.nums = new Mesh(sg, new MeshBasicMaterial({ map: stepTex(), transparent: true })); this.stairs.add(this.nums); S.add(this.stairs); this.climb = []; this.rise = new Spring(0, 6);
  }
  // —— 镜头：人往上让，桌面多留一些 ——
  spot(i, n) { const nar = this.narrow(), u = i - (n - 1) / 2, gap = nar ? [0, 0, 1.5, 1.16, .9][n] : [0, 0, 2.2, 1.86, 1.5][n], x = u * (gap || 0); return { x, z: -1.62 + Math.abs(x) * (nar ? .05 : .16), k: nar ? [1, 1, .95, .78, .64][n] : (n > 3 ? .78 : stage.w > 1100 ? .84 : .91) * (stage.h < 480 ? .86 : 1) }; }
  framing(w, h) {
    const nar = this.narrow(), low = h < 480; this.base.set(0, nar ? 3.5 : 2.75, nar ? 6.9 : 5.6); this.aim.set(0, nar ? -.62 : low ? -.17 : .10, nar ? -.3 : -.7); const D = this.base.distanceTo(V(0, .6, -1.5)); this.cam.fov = clamp(2 * Math.atan((nar ? 1.82 : 3.15) / D / (w / h)) * 180 / Math.PI, 33, 62); if (low) this.cam.fov = 37;
    const L = this.lc ||= new PerspectiveCamera(); L.fov = this.cam.fov; L.aspect = w / h; L.position.copy(this.base); L.lookAt(this.aim); L.updateProjectionMatrix(); L.updateMatrixWorld(); this.up3 = V(0, 1, 0).applyQuaternion(L.quaternion); this.right3 = V(1, 0, 0).applyQuaternion(L.quaternion); this.fwd3 = V(0, 0, -1).applyQuaternion(L.quaternion); this.lay(w, h);
  }
  fitBg() { if (!this.bg) return; const d = 15, dir = this.aim.clone().sub(this.base).normalize(), H = 2 * d * Math.tan(this.cam.fov * Math.PI / 360) * 1.12, W = Math.max(H * this.cam.aspect, H * 1.598); this.bg.scale.set(W, W / 1.598, 1); this.bg.position.copy(this.base).addScaledVector(dir, d); this.bg.lookAt(this.base); this.bg.position.y -= H * (this.narrow() ? -.03 : W / 1.598 > H * 1.2 ? .1 : .02); }
  // 像素排版：牌、木托、自己的石头、秘密石、布袋
  lay(w, h) {
    const nar = this.narrow(), low = h < 480, L = this.L = { nar, low }, A = CW / CH; L.safe = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-b')) || 0; const b = h - L.safe;
    if (nar) { L.mh = 54; L.my = b - 92; L.th = 34; L.gap = 9; const top = h * .455, room = (L.my - L.mh - 12 - top) / 2 - L.th - 10; L.ch = Math.min((w - 20 - L.gap * 3) / 4 / A, room); L.cols = 4; L.cy = L.my - L.mh - 12 - L.th; L.row = L.ch + L.th + 10; L.cx = w / 2; L.mx = w / 2 - 6; L.sh = 27; L.big = 1.8; L.top = top - 4; L.bag = [w - 36, b - 22, 50]; }
    else { L.mh = low ? 42 : h * .098; L.my = b - (low ? 6 : h * .017); L.th = low ? 27 : h * .062; L.gap = low ? 7 : 13; L.ch = Math.min((w * (low ? .78 : .92) - L.gap * 7) / 8 / A, h * (low ? .25 : .2)); L.cols = 8; L.cy = L.my - L.mh - (low ? 6 : h * .02) - L.th; L.row = 0; L.cx = low ? w * .42 : w / 2; L.mx = low ? w * .42 : w / 2; L.sh = L.mh * (low ? .62 : .66); L.big = low ? 1.5 : 1.36; L.bag = low ? [w * .765, L.my - 2, 46] : [w * .685, L.my - 4, h * .088]; }
    L.cw = L.ch * A; L.mw = L.mh * .86;
  }
  ray(px, py) { return P.set(px / stage.w * 2 - 1, 1 - py / stage.h * 2, .5).unproject(this.lc).sub(this.base).normalize().clone(); }
  // 屏幕上 (px, py) 底边落在桌面的东西；hp 像素高、h0 原本多高 → 中心、朝向、大小
  stand(px, py, hp, h0 = 1, y = 0) { const d = this.ray(px, py), t = (this.base.y - y) / Math.max(.12, -d.y), p = this.base.clone().addScaledVector(d, t); return this.scaled(p, hp, h0, .5); }
  // 悬在镜头前的东西：f 是离镜头多远
  float(px, py, hp, h0 = 1, f = 3.6) { return this.scaled(this.base.clone().addScaledVector(this.ray(px, py), f), hp, h0, 0); }
  scaled(p, hp, h0, rise) { const z = -P.copy(p).applyMatrix4(this.lc.matrixWorldInverse).z, u = 2 * z * Math.tan(this.lc.fov * Math.PI / 360) / stage.h; return { p: p.addScaledVector(this.up3, hp * u * rise), q: this.lc.quaternion.clone(), k: hp * u / h0, u, air: true }; }
  cell(n) { const L = this.L, i = n - 1, c = i % L.cols, r = Math.floor(i / L.cols), rows = L.cols === 4; return [L.cx + (c - (L.cols - 1) / 2) * (L.cw + L.gap), L.cy - (rows ? (1 - r) * L.row : 0), r]; }
  slide(n) { const k = clamp(this.away.x * 1.5 - (n % 9) * .055); return k * k * stage.h * .75; }
  cardAt(n) { const L = this.L, c = this.deck[n - 1], [x, y] = this.cell(n), u = c.up.x, dy = this.slide(n), wob = Math.sin(stage.time * 34) * c.wob; if (u < .004) { const o = this.stand(x + wob * 6, y - c.hov.x * L.ch * .06 + dy, L.ch * (1 + c.hov.x * .035), CH); return o; } const h = L.ch * lerp(1, L.big, u), w = h * CW / CH, cx = clamp(x, w / 2 + 8, stage.w - w / 2 - 8), cy = L.nar ? Math.max(L.top + h / 2, y - h / 2 + 4) : y - h / 2 + (stage.h < 480 ? L.th + 2 : 5), a = this.stand(x, y + dy, L.ch, CH), b = this.float(lerp(x, cx, u) + wob * 6, lerp(y - L.ch / 2, cy, u) + dy, h, CH, 3.1); return { p: a.p.lerp(b.p, clamp(u * 3)), q: b.q, k: lerp(a.k, b.k, clamp(u * 3)), air: true }; }
  trayAt(n) { const L = this.L, [x, y] = this.cell(n); return this.stand(x, y + L.th + this.slide(n), L.th, .36); }
  pipAt(n, j) { const L = this.L, [x, y] = this.cell(n), up = Math.ceil(n / 2), one = n <= 4, cols = one ? n : j < up ? up : n - up, i = one || j < up ? j : j - up, rows = one ? 1 : 2, r = Math.min(L.th * .84 / rows / 2.1, L.cw * .88 / (one ? Math.max(n, 2.4) : 4) / 2.1), px = x + (i - (cols - 1) / 2) * r * 2.12, py = y + L.th / 2 + (one ? 0 : (j < up ? -1 : 1) * r * 1.04); return [px, py, r]; }
  hitCard(px, py) { const L = this.L; if (this.sel) { const c = this.deck[this.sel - 1], [x, y] = this.screen(c.pos.x, c.pos.y, c.pos.z), h = L.ch * L.big; if (Math.abs(px - x) < h * .357 && Math.abs(py - y) < h / 2) return this.sel; } for (let n = 1; n <= 8; n++) { const [x, y] = this.cell(n); if (Math.abs(px - x) < (L.cw + L.gap) / 2 && py < y + L.th + 4 && py > y - L.ch - 5) return n; } return 0; }
  liftedRect() { const c = this.deck.find((q) => q.up.x > .3); if (!c) return null; const [x, y] = this.screen(c.pos.x, c.pos.y, c.pos.z), h = this.L.ch * lerp(1, this.L.big, c.up.x); return [x - h * .357, y - h / 2, x + h * .357, y + h / 2]; }
  select(n) { this.sel = n; this.deck.forEach((c, i) => { const on = i + 1 === n; c.up.t = on ? 1 : 0; if (on) c.m.material.uniforms.uF.value = cardTex(i + 1, true); c.lit(0); }); }
  // 能念的亮着，念不了的暗下去
  allow(from) { this.deck.forEach((c, i) => { c.dimS.t = i + 1 < from ? .42 : 1; }); }
  wave(from) { this.deck.forEach((c, i) => { if (i + 1 >= from) setTimeout(() => { c.hov.v = 9; }, (i + 1 - from) * 55); }); }
  setPips({ gone, seen }) { for (const p of this.pips) { const g = p.j < gone[p.n] ? 1 : 0, s = !g && p.j < gone[p.n] + seen[p.n] ? 1 : 0; if (g && !p.gone.t) p.pop.v = 14; p.gone.t = g; p.seen.t = s; } }
  // —— 石头 ——
  stone(n) { const s = new Stone(n); this.cards.add(s); this.stones.add(s); return s; }
  toss(s) { this.stones.delete(s); this.rid(s); }
  // 座位 i（自己是 me）第 j 块、一共 n 块
  rackAt(i, s) { return () => {
    const R = this.racks[i], j = R.indexOf(s), n = R.length, L = this.L; if (i === this.me) { const w = L.mw + (L.nar ? 3 : 8), o = this.stand(L.mx + (j - (n - 1) / 2) * w + this.jig(j) * 9, L.my - this.hopS(j) * L.mh + this.slide(j), L.mh); o.q = turnY(o.q, s.open ? 0 : Math.PI); return o; }
    const f = this.figs[i < this.me ? i - this.me + this.racks.length - 1 : i - this.me - 1]; if (!f) return { p: V(0, -3, 0), q: new Quaternion(), k: .1 }; const two = L.nar && this.n > 2, k = (L.nar ? (two ? (this.n > 3 ? .29 : .34) : .30) : L.low ? (this.n > 3 ? .30 : .34) : this.n > 3 ? .25 : .275), top = two && j >= 3, m = two ? (top ? n - 3 : Math.min(3, n)) : n, u = (two ? (top ? j - 3 : j) : j) - (m - 1) / 2; return { p: V(f.x + u * k * .86, (top ? 1.5 : .5) * k + f.m.position.y * .4 + (f.s.hop.x || 0) * .05, f.z + .62 + f.s.lean.x * .1 + Math.abs(u) * .012), q: Q1(-.2, -u * .03, (hash(j * 7 + i) - .5) * .05), k, air: true }; }; }
  owlAt(i, s) { return () => { const L = this.L, list = this.owls[i], j = list.indexOf(s); if (i === this.me) return this.shelf(3 - j, true, s); const f = this.figs[(i - this.me - 1 + this.racks.length) % this.racks.length]; if (!f) return { p: V(0, -3, 0), q: new Quaternion(), k: .1 }; const k = L.nar ? .19 : .18; return { p: V(f.x + (L.nar ? .36 * f.k + j * .1 : .86 * f.k + j * .11), k * .5, f.z + (L.nar ? .95 : .78) + j * .06), q: turnY(Q1(-.25, 0, 0), Math.PI), k, air: true }; }; }
  shelf(j, mine, s) { const L = this.L, w = L.sh * .92, h = L.sh * (mine ? 1.12 : 1); let x, y; if (L.nar) { x = stage.w - 14 - w * 1.5 + (j % 2) * w; y = L.my - (j < 2 ? L.sh + 2 : 0); } else { x = (L.low ? stage.w * .185 : stage.w * .195) + j * w; y = L.my; } const o = this.stand(x + (mine && !L.nar ? w * .3 : 0), y + this.slide(j), h); o.q = turnY(o.q, mine ? 0 : Math.PI); return o; }
  secretAt(j) { return () => this.shelf(j); }
  bagAt() { const [x, y, h] = this.L.bag; return this.stand(x, y - h * .7 + this.slide(8), h * .3); }
  hopS(j) { return this.hopping ? Math.max(0, Math.sin(clamp((stage.time - this.hopping) * 3.4 - j * .28) * Math.PI)) * .28 : 0; }
  jig(j) { return this.jolt > .01 ? Math.sin(stage.time * 42 + j * 1.7) * this.jolt : 0; }
  resetStones() { for (const s of [...this.stones]) this.toss(s); this.racks = []; this.owls = []; this.secret = []; }
  clearCards() { this.resetStones?.(); super.clearCards(); }
  // —— 人和各种落点 ——
  figOf(i) { return i === this.me ? null : this.figs[(i - this.me - 1 + this.racks.length) % this.racks.length]; }
  head(i, y = 1.28) { const f = this.figOf(i); return f ? V(f.x, y * f.k, f.z + .5) : this.float(this.L.mx, this.L.my - this.L.mh * (y > 1 ? 1.9 : .6), 10, 1, 3.3).p; }
  cardP(n, f = 2.9) { const [x, y] = this.cell(n); return this.float(x, y - this.L.ch * .6, 10, 1, f).p; }
  mid(y = .42, f = 3.2) { return this.float(stage.w / 2, stage.h * y, 10, 1, f).p; }
  actor(name) { const a = new Actor(this.scene, name); this.actors.add(a); return a; }
  // 角色在离镜头不同远近时看起来差不多大
  size(p, px) { return this.scaled(p.clone(), px, 1, 0).k; }
  exit(a, to) { return Promise.all([a.along([to], .32, { ease: ease.in }), a.grow(0, .32)]).then(() => { a.free(); this.actors.delete(a); }); }
  // 骰子：从念的人那儿丢出来，在牌前面弹三下，停下时点数朝着你
  async roll(d, from, dur) {
    const D = this.die, L = this.L, s = L.low ? 66 : L.nar ? 84 : 104, [x1, y1] = [stage.w / 2, L.nar ? L.cy - L.row * .5 : L.cy - L.ch * .5], f0 = this.screen(from.x, from.y, from.z), end = this.float(x1, y1, s, .5, 3), q1 = end.q.clone().multiply(Q1(.30, -.34, .10)).multiply(d === 1 ? Q1(Math.PI / 2, 0, 0) : d === 2 ? Q1(0, -Math.PI / 2, 0) : new Quaternion()), ax = V(.8, .5, .3).normalize(); D.visible = true; const spin = new Quaternion();
    await tween(dur, (k) => { const o = this.float(lerp(f0[0], x1, k), lerp(f0[1], y1, k) - Math.abs(Math.cos(k * Math.PI * (HOPS - .5))) * (1 - k) ** 1.3 * stage.h * .16, s, .5, 3); D.position.copy(o.p); D.scale.setScalar(o.k * (1 + .18 * Math.sin(k * Math.PI))); D.quaternion.copy(q1).premultiply(spin.setFromAxisAngle(ax, (1 - k) ** 1.5 * 13)); }, { ease: (t) => 1 - (1 - t) ** 1.8 });
  }
  async dropDie(d = .2) { const k = this.die.scale.x; await tween(d, (t) => { this.die.scale.setScalar(k * (1 - t)); }, { ease: ease.in }); this.die.visible = false; }
  // —— 台阶 ——
  placeStairs() { const L = this.L, G = this.stairs, w = stage.w * (L.nar ? .95 : L.low ? .5 : .60), o = this.stand(stage.w / 2 + w * (L.nar ? .07 : .06), stage.h * (L.nar ? .665 : L.low ? .74 : .775), w / 10.6, 1); G.scale.setScalar(o.k); G.position.set(o.p.x, -.0, o.p.z); G.position.y = -(1 - this.rise.x) * 4.4 * o.k; G.visible = this.rise.x > .01; }
  stairsUp(list) { for (const c of this.climb) this.stairs.remove(c.w.root); this.climb = list.map((o) => { const w = new Walker(o.who, 0, 0); this.stairs.add(w.root); w.look.w = 5; return { ...o, w, x: new Spring(0, 12), z: new Spring(0, 12), y: 0, go: 0, face: 0 }; }); this.place(true); this.rise.t = 1; }
  stairsDown() { this.rise.t = 0; }
  stepX(s) { return s ? Math.min(s, 8) - 4.5 : -4.9; }
  place(now) { const at = new Map(); this.climb.forEach((c) => { const s = Math.min(c.step, 8), l = at.get(s) || []; l.push(c); at.set(s, l); }); for (const [s, l] of at) l.forEach((c, j) => { const m = l.length, w = s ? .27 : .5, x = this.stepX(s) + (m > 1 ? (j % 2 ? 1 : -1) * w * (m > 2 || !s ? 1 : .8) : 0), z = m > 1 ? -.38 + .95 * (j / (m - 1)) : .12; if (now) { c.x.set(x); c.z.set(z); } else { c.x.t = x; c.z.t = z; } }); if (now) for (const c of this.climb) c.y = this.stepY(c.step); }
  stepY(s) { return Math.min(s, 8) * .4 + .11; }
  // 跳上一级
  hopUp(c, d = .36) { const y0 = this.stepY(c.step), y1 = this.stepY(c.step + 1); c.step++; this.place(); c.go = 1; return tween(d, (k) => { c.y = lerp(y0, y1, ease.out(k)) + Math.sin(k * Math.PI) * .42; c.sq = Math.sin(k * Math.PI) * .12; }, { ease: ease.linear }).then(() => { c.go = 0; c.land = .16; }); }
  climber(i) { return this.rise.x > .6 ? this.climb.find((c) => c.i === i) : null; }
  climbAt(i) { const c = this.climber(i); if (!c) return null; P.set(c.x.x, c.y + 1.15 * WK, c.z.x).applyMatrix4(this.stairs.matrixWorld); return this.screen(P.x, P.y, P.z); }

  tick(dt, t) {
    this.dt = dt;
    this.away.step(dt); this.jolt *= Math.exp(-dt * 5); this.rise.step(dt); const L = this.L, nar = L.nar;
    this.deck.forEach((c, i) => { const was = c.up.x; c.up.step(dt); c.hov.step(dt); c.wob *= Math.exp(-dt * 9); c.dim(Math.min(1, c.dimS.step(dt) + (c.up.t ? .3 : 0))); c.m.renderOrder = c.up.x > .02 ? 9 : 5; if (!c.up.t && was > .05 && c.up.x <= .05) c.m.material.uniforms.uF.value = cardTex(i + 1); c.m.visible = this.away.x < .98; c.update(); });
    for (const a of this.actors) a.update(dt, t); this.sparks.update(dt); this.placeStairs(); for (const c of this.climb) { c.x.step(dt); c.z.step(dt); if (!this.stairs.visible) continue; const w = c.w; w.pose(dt, t, c.go ? 2.4 : 0); c.land = Math.max(0, (c.land || 0) - dt); const q = (c.sq || 0) - Math.sin(clamp(c.land / .16) * Math.PI) * .13; w.root.position.set(c.x.x, c.y, c.z.x); w.root.rotation.y = c.go ? .9 : c.face; w.root.scale.set(WK * (1 - q * .5), WK * (1 + q), WK * (1 - q * .5)); }
    const tr = this.away.x < .98; this.trays.forEach((m, i) => { m.visible = tr; if (!tr) return; const o = this.trayAt(i + 1); m.position.copy(o.p); m.quaternion.copy(o.q); m.scale.set((L.cw + L.gap * .35) * o.u, o.k, o.k * .8); });
    { const [x, y, h] = L.bag, o = this.stand(x, y + this.slide(8), h, .92); this.bag.visible = tr && !this.idle; this.bag.position.copy(o.p).addScaledVector(this.up3, -h * o.u / 2); this.bag.quaternion.copy(o.q); this.bag.scale.setScalar(o.k * (1 + this.bagPop.step(dt))); }
  }
  // 牌和石头都更新完再把一池子东西写进显卡
  render(r) { this.flush(); super.render(r); }
  flush() {
    let k = 0, n = 0; const sh = (x, y, z, a, b) => { if (n < 80) { M.compose(P.set(x, .006 + n * .00004, z), Q.identity(), S1.set(a, 1, b)); this.shades.setMatrixAt(n++, M); } };
    for (const s of this.stones) { M.compose(s.pos, s.q, S1.setScalar(s.k)); this.bodies.setMatrixAt(k, M); this.faces.setMatrixAt(k, M); this.aN.setXY(k, s.n || 0, s.glow); k++; const y = s.pos.y - s.k * .5; if (y < .5) { const q = s.k * (1 + Math.max(0, y)); sh(s.pos.x + q * .12, 0, s.pos.z + s.k * .12, q * 1.25, q * .8); } }
    for (const m of [this.bodies, this.faces]) { m.count = k; m.instanceMatrix.needsUpdate = true; } this.aN.needsUpdate = true;
    if (this.away.x < .98) for (const m of this.trays) sh(m.position.x, 0, m.position.z + .05, m.scale.x * 1.3, .5); if (this.bag.visible) sh(this.bag.position.x, 0, this.bag.position.z, this.bag.scale.x * 1.1, this.bag.scale.x * .8); for (const a of this.actors) if (a.p.y < 1.6 && a.k > .05) sh(a.p.x, 0, a.p.z, a.k * .9, a.k * .5); this.shades.count = n; this.shades.instanceMatrix.needsUpdate = true;
    this.pipM.visible = this.away.x < .98; if (!this.pipM.visible) return; const dt = this.dt; this.pips.forEach((p, i) => { p.seen.step(dt); p.gone.step(dt); p.pop.step(dt); p.pop.t = 1; const [x, y, r] = this.pipAt(p.n, p.j), t = this.trayAt(p.n), [cx, cy] = this.cell(p.n), q = Math.max(.5, p.pop.x); P.copy(t.p).addScaledVector(this.right3, (x - cx) * t.u).addScaledVector(this.up3, (cy + this.L.th / 2 - y) * t.u).addScaledVector(this.fwd3, -.085 * t.k - .012 - p.gone.x * .012); M.compose(P, t.q, S1.setScalar(t.u * r * q)); this.pipM.setMatrixAt(i, M); this.pipS.setXY(i, p.seen.x, p.gone.x); }); this.pipM.instanceMatrix.needsUpdate = true; this.pipS.needsUpdate = true;
  }
  done() { this.sparks.free(); for (const c of this.deck) c.free(); for (const a of this.actors) a.free(); for (const m of [this.bodies, this.faces, this.pipM, this.shades]) m.dispose(); this.nums.material.dispose(); }
}
const WK = .82, Q1 = (x, y, z) => new Quaternion().setFromEuler(E.set(x, y, z));
