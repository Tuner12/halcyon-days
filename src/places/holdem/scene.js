// 圆顶馆里的那张德州桌：绿呢、皮边、牌和筹码放在哪儿。不知道规则，只听 index.js 吩咐。
import { Mesh, BufferGeometry, BufferAttribute, ShaderMaterial, Vector2, Vector3, Vector4, Quaternion, Euler, RepeatWrapping, CatmullRomCurve3, Group } from 'three';
import { stage } from '../../core/stage.js';
import { tex } from '../../core/assets.js';
import { Spring, clamp, hash } from '../../core/spring.js';
import { U } from '../../core/look.js';
import { flat, CW, CH } from '../../cards/card.js';
import { Room, V, R, CZ } from '../room.js';
import { Chips, RC, TH } from './chips.js';
import { sfx } from './sound.js';
const A = new Vector2(3.4, 2.4), C = new Vector2(0, .95), SLOT = new Vector4(), E1 = new Euler(), rot = (x, y, z) => new Quaternion().setFromEuler(E1.set(x, y, z));
// 绿呢：短绒、被手推过的深浅、一圈绣线、头顶灯照出的亮心、靠边的暗
const FELT = `vec2 fp = vW.xz - uC, fa = uA; float ff = length(fp / fa), fd = (1. - ff) * ff / max(length(fp / (fa * fa)), .001);
  float nap = texture2D(map, vW.xz * .62).r * .6 + texture2D(map, vW.zx * 1.37 + .3).r * .4, big = texture2D(uNoise, vW.xz * .11 + .2).r, mid = texture2D(uNoise, vW.xz * vec2(.42, .26)).r;
  vec3 g = mix(vec3(.018, .150, .085), vec3(.045, .255, .135), smoothstep(.25, .75, big * .6 + mid * .4)); g *= .62 + .76 * nap;
  float an = atan(fp.y / fa.y, fp.x / fa.x), st = abs(fract(an * 58.) - .5) * 2., ln = smoothstep(.026, .018, abs(fd - .46)), l2 = smoothstep(.011, .006, abs(fd - .53));
  g = mix(g, vec3(.80, .56, .20) * (.62 + .5 * smoothstep(.95, .4, st)) * (.75 + .5 * nap), ln * .92); g *= 1. - .45 * smoothstep(.05, .0, abs(fd - .435)) * (1. - ln); g = mix(g, vec3(.80, .56, .20), l2 * .5);
  // 五张公牌的位置绣在绒上
  vec2 sl = vec2(vW.x - uS.w * clamp(floor(vW.x / uS.w + .5), -2., 2.), vW.z - uS.z), sq = abs(sl) - uS.xy + .05; float sd = abs(length(max(sq, 0.)) + min(max(sq.x, sq.y), 0.) - .05); g = mix(g, vec3(.80, .56, .20) * (.7 + .5 * nap), smoothstep(.013, .006, sd) * .62);
  g *= 1. - .62 * exp(-fd * 7.5); vec2 lp = (vW.xz - vec2(0., .15)) / vec2(2.7, 1.9); g *= .74 + .62 * exp(-dot(lp, lp)); g += vec3(.10, .065, .02) * exp(-dot(lp, lp) * 1.6) * .5; diffuseColor.rgb = g;`;
// 桌边：鼓鼓的皮垫、两道明线、铜钉、外面一圈木头
const PROF = [[0, -.02], [.012, .045], [.055, .105], [.14, .145], [.235, .142], [.315, .1], [.352, .035], [.36, .0], [.375, .012], [.40, .02], [.425, .008], [.432, -.02], [.45, -.028], [.49, -.04], [.505, -.09], [.49, -.2], [.44, -.34]];
const LEATHER = `#include <common>
uniform sampler2D uNoise; varying vec3 w, n; varying vec2 q; varying float r;
void main(){
  vec3 N = normalize(n), L = normalize(vec3(-.45, .8, .42)), V = normalize(cameraPosition - w); vec3 b; float gl, pw;
  if (r < .356) {
    vec2 g = vec2(q.x * 3.6, r * 3.6); vec4 a = texture2D(uNoise, g), a2 = texture2D(uNoise, g + vec2(.006, .0)), a3 = texture2D(uNoise, g + vec2(.0, .006)); N = normalize(N + vec3(a.g - a2.g, 0., a.g - a3.g) * .30);
    b = mix(vec3(.150, .034, .020), vec3(.255, .066, .034), texture2D(uNoise, q * vec2(.16, .9)).r); b *= .88 + .14 * smoothstep(.0, .3, a.g);
    float s1 = abs(r - .072), s2 = abs(r - .285), s = min(s1, s2), d = abs(fract(q.x * 9.) - .5) * 2.; b *= 1. - .5 * smoothstep(.016, .002, s); b = mix(b, vec3(.78, .55, .26), smoothstep(.0075, .004, s) * smoothstep(.86, .7, d)); b *= .45 + .55 * smoothstep(.0, .06, r); b *= .62 + .38 * smoothstep(.356, .30, r); gl = .30; pw = 22.;
  } else if (r < .431) { float d = length(vec2((fract(q.x * 6.) - .5) / 6., r - .394)); b = vec3(.80, .50, .13); N = normalize(N + vec3(0.)); b *= .7 + .5 * smoothstep(.034, .0, d); gl = .85; pw = 34.; }
  else { float g = texture2D(uNoise, vec2(q.x * .12, r * 2.6)).r * .6 + texture2D(uNoise, vec2(q.x * .5, r * 9.)).r * .4; b = mix(vec3(.17, .066, .024), vec3(.42, .19, .072), smoothstep(.3, .75, g)); b *= 1. - .6 * smoothstep(-.04, -.28, w.y); gl = .22; pw = 40.; }
  float d = max(dot(N, L), 0.), h = pow(max(dot(N, normalize(L + V)), 0.), pw), f = pow(1. - max(dot(N, V), 0.), 3.); vec3 c = b * (mix(vec3(.46, .36, .44), vec3(.80, .72, .66), N.y * .5 + .5) + vec3(1.15, .95, .68) * d) + vec3(1., .86, .62) * h * gl + b * f * vec3(1., .75, .6) * .5;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`;
export class HoldemRoom extends Room {
  board5 = []; bets = []; stacks = []; seats = []; pot = null; puckAt = null; mucked = [];
  constructor() { super({ bg: 'holdem-bg.webp', top: 'holdem-felt.webp', candle: false, rim: 0x2a120a, color: FELT }); this.held = new Spring(0, 9); }
  async load() { const [felt, chips] = await Promise.all([tex('holdem-felt.webp', { aniso: 8 }), tex('holdem-chips.webp', { aniso: 8 })]); felt.wrapS = felt.wrapT = RepeatWrapping; felt.needsUpdate = true; this.chipT = chips; return super.load(); }
  build(S) {
    const cloth = this.board.material, old = cloth.onBeforeCompile; cloth.onBeforeCompile = (s) => { old(s); s.uniforms.uA = { value: A }; s.uniforms.uC = { value: C }; s.uniforms.uS = { value: SLOT }; s.fragmentShader = 'uniform vec2 uA, uC; uniform vec4 uS;\n' + s.fragmentShader; }; cloth.customProgramCacheKey = () => 'holdem-felt';
    this.oldRim = S.children.find((m) => m.geometry?.type === 'LatheGeometry'); if (this.oldRim) this.oldRim.visible = false;
    this.edge = new Mesh(new BufferGeometry(), new ShaderMaterial({ uniforms: { uNoise: U.uNoise }, vertexShader: 'attribute float across; varying vec3 w, n; varying vec2 q; varying float r; void main(){ q = uv; r = across; vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; n = normal; gl_Position = projectionMatrix * viewMatrix * p; }', fragmentShader: LEATHER })); this.edge.frustumCulled = false; S.add(this.edge);
    this.chips = new Chips(S, this.chipT, 460, (j, n) => sfx.clack(n > 8 ? .7 : 1)); this.pot = this.chips.pile((i) => this.potAt(i)); this.puck = this.chips.pile(() => this.puckSpot()); this.puck.list.push(this.chips.make(5, V(0, -1, 0), this.puck));
    // 拿在手里准备加的那一摞，贴着屏幕
    this.hand3 = new Group(); S.add(this.hand3); this.lift = new Chips(this.hand3, this.chipT, 40); this.lift.s.visible = false; this.lift.m.renderOrder = 3; this.shape();
  }
  shape() { // 桌子的大小随横竖屏变，皮边跟着重做
    const nar = this.narrow(), key = nar ? 'n' : 'w'; if (!this.edge || this.shapeKey === key) return; this.shapeKey = key; A.set(...(nar ? [2.12, 2.85] : [3.4, 2.4])); C.set(0, nar ? 1.35 : .95); this.board.scale.set(A.x / R, 1, A.y / R); this.board.position.z = C.y;
    const cv = new CatmullRomCurve3(PROF.map(([x, y]) => V(x, y, 0)), false, 'centripetal'), K = 44, N = 160, pr = cv.getPoints(K), pos = [], nor = [], uv = [], ac = [], ix = []; let s = 0, px, pz;
    for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, x = Math.cos(a) * A.x, z = Math.sin(a) * A.y, nx = Math.cos(a) / A.x, nz = Math.sin(a) / A.y, l = Math.hypot(nx, nz), ux = nx / l, uz = nz / l; if (i) s += Math.hypot(x - px, z - pz); px = x; pz = z;
      for (let j = 0; j <= K; j++) { const p = pr[j], a0 = pr[Math.max(0, j - 1)], a1 = pr[Math.min(K, j + 1)], tx = a1.x - a0.x, ty = a1.y - a0.y, tl = Math.hypot(tx, ty) || 1; pos.push(x + ux * p.x, p.y, z + uz * p.x + C.y); nor.push(ux * -ty / tl, tx / tl, uz * -ty / tl); uv.push(s, j / K); ac.push(p.x < .432 || p.y > -.03 ? p.x : .45 + (1 - (p.y + .34) / .3) * .1); if (i && j) { const q = i * (K + 1) + j, o = q - K - 1; ix.push(o - 1, o, q - 1, o, q, q - 1); } } }
    const len = Math.round(s); for (let i = 0; i < uv.length; i += 2) uv[i] *= len / s; const g = this.edge.geometry; g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.setAttribute('across', new BufferAttribute(new Float32Array(ac), 1)); g.setIndex(ix); this.edge.material.side = 2;
  }
  // —— 镜头和背景 ——
  framing(w, h) {
    this.shape(); const n = this.narrow(), low = h < 480; this.base.set(0, n ? 4.5 : 3.35, n ? 7.1 : 6.0); this.aim.set(0, n ? -.1 : low ? .02 : .06, n ? .35 : -.25); const D = this.base.distanceTo(V(0, .5, n ? -.9 : -.6)), half = n ? 1.78 : 3.15; this.cam.fov = clamp(2 * Math.atan(half / D / this.cam.aspect) * 180 / Math.PI, 30, 60); if (low) this.cam.fov = 34;
    if (this.chips) { this.chips.size = n ? .84 : 1; this.chips.dirty = true; }
    if (this.laid !== `${w}x${h}`) { this.laid = `${w}x${h}`; const b = this.boardAt(1), k = b.k; SLOT.set(CW * k * .465, CH * k * .44, this.boardZ() - .02, -b.p.x); this.board5.forEach((c, j) => c.set(this.boardAt(j))); } // 转屏时公牌跟着换位置
  }
  fitBg() { // 背景是一条宽画，只露在桌子上沿以上；上边贴着屏幕上沿
    if (!this.bg) return; const n = this.narrow(), d = 15, H = 2 * d * Math.tan(this.cam.fov * Math.PI / 360), W = H * this.cam.aspect, dir = this.aim.clone().sub(this.base).normalize(), w = Math.max(W * 1.08, H * (n ? .50 : .66) * 2.5), h = w / 2.5, up = V(0, 1, 0).addScaledVector(dir, -dir.y).normalize(), y = H * (n ? .52 : .53) - h / 2; this.bg.scale.set(w, h, 1); this.bg.position.copy(this.base).addScaledVector(dir, d).addScaledVector(up, y); this.bg.lookAt(this.base.clone().addScaledVector(up, y));
  }
  newFig(p) { const f = super.newFig(p); f.s.y.t = .09; return f; }
  // —— 座位 ——
  spot(i, n) { const nar = this.narrow(), u = i - (n - 1) / 2, gap = nar ? [0, 0, 1.7, 1.24, .96, .76][n] || .76 : [0, 0, 2.5, 2.1, 1.66, 1.29][n] || 1.29, x = u * gap, ax = A.x + .16, az = A.y + .16; return { x, z: C.y - az * Math.sqrt(Math.max(.05, 1 - (x / ax) ** 2)) + (nar && n > 3 ? .085 * u * u : 0), k: nar ? [1, 1, .84, .76, .65, .56][n] || .56 : [1, 1, .88, .82, .74, .67][n] || .67 }; }
  arrange() { super.arrange(); this.relay(); }
  // 每个人面前：往桌心方向数，先是自己的筹码，再是这一轮下的
  toward(i, d, side = 0) { const s = this.spot(i, this.n), fx = -s.x * .92, fz = (this.narrow() ? .75 : .35) - s.z, l = Math.hypot(fx, fz) || 1; return { x: s.x + fx / l * d - fz / l * side, z: s.z + fz / l * d + fx / l * side }; }
  col(o, i, per, gap, dir = 1) { const c = Math.floor(i / per), r = i % per; return { x: o.x + dir * (c % 3) * gap, y: r * TH * this.chips.size, z: o.z + Math.floor(c / 3) * gap * .9 }; }
  // 按面额分列，四列聚成一团，大面额在后排
  rows(o, i, list, per) { const g = RC * 2.1 * this.chips.size, d = list[i].d ?? 0; let c = 0, r = 0, pd = -1; for (let j = 0; j <= i; j++) { if (list[j].d !== pd || r >= per - 1) { if (pd >= 0) c++; pd = list[j].d; r = 0; } else r++; } const p = HEAP[c % HEAP.length]; return { x: o.x + p[0] * g, y: r * TH * this.chips.size, z: o.z + p[1] * g, yaw: undefined, d }; }
  low() { return stage.h < 480; }
  mineO() { return this.narrow() ? V(-.92, 0, 2.3) : this.low() ? V(-1.75, 0, 1.68) : V(-1.72, 0, 1.52); }
  stackAt(slot, i, list) { const n = this.narrow(); if (slot < 0) return this.rows(this.mineO(), i, list, 7); return this.rows(this.toward(slot, n ? .46 : .56), i, list, 6); }
  betO(slot) { return slot < 0 ? (this.narrow() ? V(.60, 0, 1.97) : this.low() ? V(1.0, 0, 1.24) : V(1.52, 0, 1.06)) : this.toward(slot, this.narrow() ? .94 : this.low() ? 1.10 : 1.04); }
  betAt(slot, i) { const g = RC * 2.12 * this.chips.size; return this.col(this.betO(slot), i, slot < 0 ? 8 : 6, g, slot >= 0 && this.spot(slot, this.n).x > .1 ? -1 : 1); }
  // 底池：宽屏在桌子正中横着排开，数字接在右边；矮屏在公牌右边
  potAt(i) {
    const n = this.narrow(), wide = !n && !this.low(), k = wide ? 1.22 : 1, g = RC * 2.1 * this.chips.size * k, per = wide ? 7 : 9, c = Math.floor(i / per), o = this.potO(), P = wide ? [-(c % 4) - (c & 4 ? .5 : 0), c & 4 ? -.86 : 0] : [[0, 0], [1, .1], [-1, .06], [.5, .92], [-.5, .9], [0, -.85], [1, -.8], [-1, -.82]][c % 8];
    return { x: o.x + P[0] * g + (hash(c * 3.1) - .5) * .05, y: (i % per + Math.floor(c / 8) * per) * TH * this.chips.size * k, z: o.z + P[1] * g + (wide ? (hash(c * 5.3) - .5) * .08 : 0), k };
  }
  potO() { return this.narrow() ? V(0, 0, .16) : this.low() ? V(2.02, 0, .54) : V(-.30, 0, .04); }
  potMark() { const o = this.potO(); return this.narrow() ? V(o.x, 0, o.z + .34) : this.low() ? V(o.x, 0, o.z + .54) : V(.02, .14, o.z); }
  puckSpot() { const n = this.narrow(), s = this.puckAt ?? -2; if (s === -2) return { x: 0, y: -2, z: 0, yaw: 0 }; const p = s < 0 ? (n ? V(-.06, 0, 1.94) : this.low() ? V(-.98, 0, 1.36) : V(-1.02, 0, 1.62)) : this.toward(s, n ? .82 : this.spot(s, this.n).x > 2 ? 1.12 : .98, n ? -.30 : -.42); return { x: p.x, y: 0, z: p.z, yaw: 0 }; }
  relay() { if (!this.chips) return; for (const p of [...this.stacks, ...this.bets, this.pot, this.puck]) if (p) this.chips.lay(p); }
  // —— 牌的位置 ——
  boardAt(j, up = 0) { const n = this.narrow(), k = n ? .78 : this.low() ? .76 : .72, w = CW * k + (n ? .03 : .055); return { p: V((j - 2) * w, .17 + up * .16, this.boardZ() + up * .05), q: rot(n ? -.92 : -.98, 0, 0), k: k * (1 + up * .06) }; }
  boardZ() { return this.narrow() ? 1.55 : this.low() ? .52 : 1.08; }
  fan(slot, j) { return () => { const f = this.figs[slot]; if (!f) return flat(0, -3, 0); const s = f.k * (this.narrow() ? .72 : .66), a = (j - .5) * .24; return { p: V(f.x + Math.sin(a) * .8 * s, f.m.position.y + .44 * f.k + Math.cos(a) * .05, f.z + .2 + f.s.lean.x * .22 + j * .006), q: rot(-.14, Math.PI, a), k: s, air: true }; }; }
  showAt(slot, j, up = 0) { const n = this.narrow(), s = this.spot(slot, this.n), k = n ? .46 : .66, w = CW * k * (n ? .74 : .84); return { p: V(s.x * (n ? .96 : .945) + (j - .5) * w, .60 + up * .1 + s.k * .06, s.z + (n ? .40 : .46) + j * .012), q: rot(-.42, 0, (.5 - j) * .1), k, air: true }; }
  deckAt(slot) { if (slot < 0 || slot == null) return flat(this.narrow() ? .9 : 1.3, .05, this.narrow() ? 2.4 : 2.2, .3); const p = this.toward(slot, .5); return { ...flat(p.x, .06, p.z, .2), k: .6 }; }
  muckAt(i) { const n = this.narrow(); return { ...flat((n ? 1.0 : -2.05) + hash(i * 3.7) * .22, .008 + i * .004, (n ? 1.98 : stage.h < 480 ? .5 : .52) + hash(i * 5.1) * .2, hash(i * 9.1) * 2.6, false), k: n ? .5 : .62 }; }
  // 自己的两张：比公共的手牌大一点；轮到自己、下面要放按钮时让上来
  rise = new Spring(0, 8);
  handAt(j) { const base = super.handAt(j); return () => { const b = base(), n = this.narrow(), H = 4.8 * Math.tan(this.cam.fov * Math.PI / 360), W = H * this.cam.aspect, k = b.k; if (n) { const nk = W * .275 / CW, h = nk * CH; b.k = nk; OFF.set(-W * .5 + W * (.165 + j * .215), -H / 2 + h * .5 + H * (.012 + .088 * this.rise.x) - (this.hand[j]?.low?.x ?? 0) * h * 1.3 + (this.hand[j]?.up?.x || 0) * h * .1 - j * h * .012, -2.4 + j * .014); } else { const h = Math.min(H * (stage.h < 480 ? .34 : .255), W * .2), nk = h / CH; b.k = nk; OFF.set((j - .5) * CW * nk * .84, -H / 2 + h * (stage.h < 480 ? .36 : .40) + (this.hand[j]?.up?.x || 0) * h * .13 + (this.hand[j]?.hov?.x || 0) * h * .04 - (this.hand[j]?.low?.x ?? 0) * h * 1.2, -2.4 + j * .014); } b.p.copy(OFF).applyMatrix4(this.cam.matrixWorld); b.q.copy(this.cam.quaternion).multiply(rot(-.08 - .2 * (this.hand[j]?.up?.x || 0), 0, (.5 - j) * .13)); return b; }; }
  // 屏幕上某点 → 贴着镜头的那摞筹码放在哪、多大
  holdAt(px, py, dia) { const H = 4.8 * Math.tan(this.cam.fov * Math.PI / 360), u = H / stage.h; this.pinch = { x: (px - stage.w / 2) * u, y: (stage.h / 2 - py) * u, k: dia * u / 2 / RC }; }
  tick(dt, t) {
    this.rise.step(dt); const h = this.pinch; if (h) { this.hand3.visible = true; OFF.set(h.x, h.y, -2.4).applyMatrix4(this.cam.matrixWorld); this.hand3.position.copy(OFF); this.hand3.quaternion.copy(this.cam.quaternion).multiply(rot(.50, 0, 0)); this.hand3.scale.setScalar(h.k); this.hand3.updateMatrixWorld(); } else this.hand3.visible = false;
    this.lift.update(); this.chips.update(); this.onTick?.(dt, t);
  }
  clearCards() { super.clearCards(); this.board5 = []; this.mucked = []; }
  done() { this.chips.free(); this.lift.free(); this.edge.geometry.dispose(); this.edge.material.dispose(); }
}
const OFF = new Vector3(), HEAP = [[-.5, -.44], [.52, -.40], [-.44, .46], [.56, .48], [1.5, .06], [-1.5, .02], [0, 1.3], [1.1, 1.3]];
