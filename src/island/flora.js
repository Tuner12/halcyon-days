// 树、灌木、草：全在这里现长出来，不占下载量。一棵树 = 树干（带根、带枝）＋ 几团深色内芯 ＋ 一片片往外披的叶子。
import { InstancedMesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, Mesh, Matrix4, Sphere, Frustum, Vector3, Color, Quaternion, ShaderMaterial } from 'three';
import { kit, geo, place } from '../core/kit.js';
import { cartoon, U, VERT, FRAG } from '../core/look.js';
import { LAWN } from './ground.js';
export const rng = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hex = (h) => [h >> 16, (h >> 8) & 255, h & 255], mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const norm = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
class Shape {
  constructor(name, seed) { this.n = name; this.pos = []; this.nor = []; this.col = []; this.sway = []; this.uvm = []; this.idx = []; this.r = rng(seed); }
  v(p, n, c, sway = 0, u = [0, 0, 0]) { this.pos.push(...p); this.nor.push(n[0] * 127, n[1] * 127, n[2] * 127, 0); this.col.push(...c.map((q) => Math.min(255, Math.max(0, q))), 0); this.sway.push(sway); this.uvm.push(...u, 0); return this.pos.length / 3 - 1; }
  // 树干、树枝：沿折线的圆管，顺着长的树皮纹
  limb(pts, r0, r1, col, { n = 8, ridge = 0, flare = 0, sway = 0, layer = 7 } = {}) {
    const L = pts.length - 1, rings = []; let len = 0; for (let i = 0; i <= L; i++) {
      if (i) len += Math.hypot(...add(pts[i], pts[i - 1], -1)); const t = norm(add(pts[Math.min(L, i + 1)], pts[Math.max(0, i - 1)], -1)), a = norm(cross(t, Math.abs(t[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), b = cross(t, a), k = i / L, R = (r0 + (r1 - r0) * k) * (1 + ridge * (i % 2)); rings.push([]);
      for (let j = 0; j < n; j++) { const w = j / n * 6.283, q = R * (1 + flare * Math.max(0, 1 - k * 3) * (.5 + .5 * Math.cos(w * 3))), d = add(add([0, 0, 0], a, Math.cos(w)), b, Math.sin(w)), sh = (.62 + .38 * sm(0, .5, pts[i][1])) * (1 + ridge * 1.6 * (i % 2)) * (1 - .30 * sm(.55, 1, k) * (sway ? 0 : 1)); rings[i].push(this.v(add(pts[i], d, q), d, col.map((c) => c * sh), sway * k, [Math.round(len * 256), Math.round((Math.cos(w) + .62 * Math.sin(w)) * R * 256), layer])); }
    }
    for (let i = 0; i < L; i++) for (let j = 0; j < n; j++) { const a = rings[i][j], b = rings[i][(j + 1) % n], c = rings[i + 1][j], d = rings[i + 1][(j + 1) % n]; this.idx.push(a, b, c, b, d, c); } return this;
  }
  ball(c, r, col, sq = 1, sway = 0, rough = 0, seg = 7, moss = 0) { // 内芯、果子
    const rows = Math.max(3, seg - 2), g = []; for (let i = 0; i <= rows; i++) { g.push([]); for (let j = 0; j < seg; j++) { const a = i / rows * Math.PI, w = (j + (i % 2) * .5) / seg * 6.283, d = [Math.sin(a) * Math.cos(w), Math.cos(a), Math.sin(a) * Math.sin(w)], q = r * (1 + rough * (this.r() - .5)); g[i].push(this.v([c[0] + d[0] * q, c[1] + d[1] * q * sq, c[2] + d[2] * q], d, col.map((x) => x * (.78 + .30 * d[1])), sway, [0, 0, moss])); } }
    for (let i = 0; i < rows; i++) for (let j = 0; j < seg; j++) { const k = (j + 1) % seg, a = g[i][j], b = g[i][k], c2 = g[i + 1][j], d = g[i + 1][k]; if (i % 2) this.idx.push(a, b, d, a, d, c2); else this.idx.push(a, b, c2, b, d, c2); } return this;
  }
  // 一片叶：六边的圆叶，中脉一折成两面，一面亮一面暗
  leaf(q, dir, N, len, wid, c0, c1, sway, soft = .78, fold = .22) {
    const side = norm(cross(dir, N)), up = cross(side, dir), M = (k) => norm(add(N.map((x) => x * soft), add(up, side, k), 1 - soft + .12)), P = (k, w, u) => add(add(add(q, dir, len * k), side, wid * w), up, wid * u), mc = mixc(c0, c1, .5);
    const a = this.v(q, M(0), c0, sway), l1 = this.v(P(.30, -.46, fold), M(.9), mixc(c0, c1, .45), sway), l2 = this.v(P(.68, -.40, fold * .7), M(.9), mixc(c0, c1, .95), sway), t = this.v(P(1, 0, -.12), M(0), c1, sway * 1.15), r2 = this.v(P(.68, .40, fold * .7), M(-.9), mixc(c0, c1, .78), sway), r1 = this.v(P(.30, .46, fold), M(-.9), mixc(c0, c1, .30), sway), m = this.v(P(.5, 0, 0), M(0), mc.map((x) => x * .93), sway);
    this.leaves ||= []; this.leaves.push(m, a, l1, m, l1, l2, m, l2, t, m, t, r2, m, r2, r1, m, r1, a); return this;
  }
  // 一团团叶簇：叶子像瓦一样从顶上往四周披下来
  crown(list, pal, { size = .25, dens = 1, y0, y1, flowers, wid = .66, squash = .76, core = .80, down = 1.42 } = {}) {
    const [deep, mid, hi, tip] = pal.map(hex), r = this.r; y0 ??= Math.min(...list.map((b) => b[1] - b[3] * .7)); y1 ??= Math.max(...list.map((b) => b[1] + b[3] * .7));
    for (const [x, y, z, R] of list) this.ball([x, y - R * .06, z], R * core, mixc(deep, mid, .45).map((c) => c * .92), squash * .94, .2 + y * .08, .16, 7, 8);
    for (const [k, [x, y, z, R]] of list.entries()) {
      const n = Math.round(R * R * 11 / (size * size) * .86 * dens); for (let i = 0; i < n; i++) {
        const h = 1 - Math.pow((i + r() * .9) / n, .9) * down, w = i * 2.39996 + r() * .5, s = Math.sqrt(Math.max(0, 1 - h * h)), N = norm([s * Math.cos(w), h / squash * .92, s * Math.sin(w)]), q = [x + s * Math.cos(w) * R, y + h * R * squash, z + s * Math.sin(w) * R]; let hid = 0, occ = 0;
        for (const [m, [a, b, c, S]] of list.entries()) { if (m === k) continue; const d = Math.hypot(q[0] - a, (q[1] - b) / squash, q[2] - c) / S; if (d < .86) { hid = 1; break; } occ = Math.max(occ, sm(1.45, .86, d) * (b > y - .1 ? 1 : .45)); } if (hid) continue;
        const spin = (r() - .5) * 1.5, D = h > .93 ? norm([Math.cos(w + spin), .1, Math.sin(w + spin)]) : norm(add([0, -1, 0], N, N[1])), T = cross(N, D), d2 = norm(add(D, T, Math.tan(spin * .55))), tilt = .30 + r() * .38, dir = norm(add(d2.map((v) => v * Math.cos(tilt)), N, Math.sin(tilt)));
        const lit = sm(-.55, .95, h) * .58 + sm(y0, y1, q[1]) * .42, sh = (1 - .40 * occ) * (.80 + .28 * lit), vary = r(), base = mixc(deep, mid, .35 + lit * .65).map((c) => c * sh * .92), end = mixc(mixc(mid, hi, sm(.25, .85, lit) * (.65 + .5 * vary)), tip, vary > .86 ? .55 * lit : 0).map((c) => c * sh * 1.10), l = size * (.82 + r() * .42); this.leaf(add(q, dir, -l * .42), dir, N, l, l * wid, base, end, .22 + q[1] * .09);
        if (flowers && h > -.25 && r() < flowers.p) this.bloom(add(q, N, size * .22), N, flowers.s * (.8 + r() * .4), hex(flowers.c[Math.floor(r() * flowers.c.length)]).map((c) => c * (.82 + .2 * lit) * (1 - .3 * occ)), .22 + q[1] * .09);
      }
    } return this;
  }
  // 五瓣小花
  bloom(q, N, s, c, sway) { const a = norm(cross(N, [.3, .2, 1])), b = cross(N, a), t0 = this.r() * 6, mid = this.v(add(q, N, s * .02), N, [250, 205, 70], sway); this.leaves ||= []; for (let i = 0; i < 5; i++) { const P = (t, k, u) => add(add(add(q, a, Math.cos(t) * s * k), b, Math.sin(t) * s * k), N, s * u), t = t0 + i * 1.2566, x = this.v(P(t - .52, .72, .20), N, c, sway), y = this.v(P(t, 1.05, .12), N, c.map((v) => v * 1.05), sway), z = this.v(P(t + .52, .72, .20), N, c.map((v) => v * .90), sway), w = this.v(P(t, .22, .02), N, c.map((v) => v * .72), sway); this.leaves.push(w, x, y, w, y, z); } const e = [0, 1, 2, 3, 4].map((i) => this.v(add(add(add(q, a, Math.cos(i * 1.2566) * s * .28), b, Math.sin(i * 1.2566) * s * .28), N, s * .16), N, [246, 178, 48], sway)); this.pos[mid * 3] += N[0] * s * .2; this.pos[mid * 3 + 1] += N[1] * s * .2; this.pos[mid * 3 + 2] += N[2] * s * .2; for (let i = 0; i < 5; i++) this.leaves.push(mid, e[i], e[(i + 1) % 5]); for (let i = 0; i < 9; i++) this.leaves.push(mid); return this; }
  done(extra = {}) {
    // 叶子打乱次序：低画质只画前面一部分，剩下的仍然均匀
    const q = this.leaves || [], T = q.length / 18 | 0; this.solidI = this.idx.length; if (this.shuffle !== false && T) { const o = Array.from({ length: T }, (_, i) => i); for (let i = T - 1; i > 0; i--) { const j = Math.floor(this.r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } for (const k of o) for (let a = 0; a < 18; a++) this.idx.push(q[k * 18 + a]); for (let a = T * 18; a < q.length; a++) this.idx.push(q[a]); } else this.idx.push(...q);
    const lo = [9, 9, 9], hi = [-9, -9, -9]; this.pos.forEach((p, i) => { lo[i % 3] = Math.min(lo[i % 3], p); hi[i % 3] = Math.max(hi[i % 3], p); }); const v = this.pos.length / 3;
    kit.set(this.n, { n: this.n, v, i: this.idx.length, solidI: this.solidI, lo, hi, pos: new Float32Array(this.pos), nor: Int8Array.from(this.nor), col: Uint8Array.from(this.col), sway: new Float32Array(this.sway), idx: v > 65535 ? new Uint32Array(this.idx) : new Uint16Array(this.idx), uvm: new Int16Array(this.uvm), ...extra }); return this;
  }
}
const BARK = [122, 84, 56], GREEN = [0x2c7038, 0x58a83a, 0x98d648, 0xd4f06c], OLIVE = [0x3f7a2c, 0x7ab838, 0xbce04e, 0xecf47c], DEEP = [0x2c7250, 0x4fa658, 0x86cc5e, 0xbce874], PINK = [0xc05a8a, 0xf08fb8, 0xffc6da, 0xfff4f6];
// 阔叶树：干、三四根枝、七八团叶
function broad(n, seed, { h = 1.25, R = .62, k = 6, pal = GREEN, spread = .62, size, flowers, fruit, wid, lean = .1, top = .62, low = 1 }) {
  const s = new Shape(n, seed), r = s.r, a0 = r() * 6, bx = Math.cos(a0) * lean, bz = Math.sin(a0) * lean; s.limb([[0, -.1, 0], [bx * .1, .10, bz * .1], [bx * .5, h * .4, bz * .5], [bx, h * .8, bz], [bx * 1.2, h * 1.25, bz * 1.2]], .235, .12, BARK, { n: 9, flare: .55 });
  for (let i = 0; i < 5; i++) { const a = a0 + i * 1.257 + r() * .4, l = .34 + r() * .16; s.limb([[Math.cos(a) * .08, .22, Math.sin(a) * .08], [Math.cos(a) * l * .62, .07, Math.sin(a) * l * .62], [Math.cos(a) * l, -.05, Math.sin(a) * l]], .10, .035, BARK, { n: 6 }); }
  const list = [[bx * 1.3, h + top, bz * 1.3, R * 1.12]]; for (let i = 0; i < k; i++) { const a = a0 + i / k * 6.283 + (r() - .5) * .5, q = spread * (.85 + r() * .35), y = h + (i % 2 ? .08 : .30) + (r() - .5) * .14, S = R * (.72 + r() * .28); list.push([bx + Math.cos(a) * q, y * low, bz + Math.sin(a) * q, S]); if (i % 2) s.limb([[bx * .7, h * .62, bz * .7], [bx + Math.cos(a) * q * .5, h * .86, bz + Math.sin(a) * q * .5], [bx + Math.cos(a) * q * .8, y, bz + Math.sin(a) * q * .8]], .085, .04, BARK, { n: 6 }); }
  s.crown(list, pal, { size: size || .25, flowers, wid }); if (fruit) for (let i = 0; i < fruit.n; i++) { const b = list[1 + i % (list.length - 1)], a = Math.atan2(b[2] - bz, b[0] - bx) + (r() - .5) * 1.5, u = (r() - .65) * .8, q = b[3] * 1.02 * Math.sqrt(1 - u * u); s.ball([b[0] + Math.cos(a) * q, b[1] + u * b[3] * .76, b[2] + Math.sin(a) * q], .095, hex(fruit.c), .95, .3, 0, 7); } return s.done();
}
function pine(n, seed, h, R) {
  const s = new Shape(n, seed), r = s.r; s.limb([[0, -.1, 0], [0, .12, 0], [.02, .7, 0], [0, h * .7, 0]], .17, .06, BARK, { n: 8, flare: .5 }); const T = 6;
  for (let t = 0; t < T; t++) { const k = t / (T - 1), y = .62 + (h - .85) * Math.pow(k, .92), q = R * (1 - k * .80), N = Math.round(15 - 7 * k), [d, m, i, e] = DEEP.map(hex); s.ball([0, y + .10, 0], q * .56, d.map((c) => c * .95), .9, .2, .1, 7);
    for (let L = 0; L < 2; L++) for (let j = 0; j < N; j++) { const a = (j + L * .5 + r() * .3) / N * 6.283, o = [Math.cos(a), 0, Math.sin(a)], dip = L ? -.34 : -.62, dir = norm([o[0], dip + r() * .14, o[2]]), len = q * (L ? .66 : .84) * (.88 + r() * .26), sh = (L ? 1.0 : .74) * (.76 + .3 * k) * (.9 + r() * .2), at = [o[0] * q * .20, y + (L ? .26 : .10) * (1.1 - k * .5), o[2] * q * .20]; s.leaf(at, dir, norm([o[0] * .8, .75, o[2] * .8]), len, len * .52 + .04, m.map((c) => c * sh * .80), mixc(i, e, r() * .5).map((c) => c * sh), .15 + y * .1, .62, -.20); } }
  for (let j = 0; j < 6; j++) { const a = j * 1.05; s.leaf([0, h - .28, 0], norm([Math.cos(a) * .42, 1, Math.sin(a) * .42]), norm([Math.cos(a), .4, Math.sin(a)]), .34, .13, hex(DEEP[1]), hex(DEEP[3]), .4); } return s.done();
}
// 棕榈：环纹树干，羽状叶一条条裂开、往下弯
function palm(n, seed, h, lean, fr = 10) {
  const s = new Shape(n, seed), r = s.r, P = [], K = 15; s.shuffle = false; for (let i = 0; i <= K; i++) { const k = i / K; P.push([lean * k * k, -.08 + (h + .08) * k, .10 * Math.sin(k * 3)]); } s.limb(P, .175, .105, [176, 134, 92], { n: 8, ridge: .15, flare: .3 }); const top = P[K];
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + .4; s.ball([top[0] + Math.cos(a) * .15, top[1] - .06 - .05 * (i % 2), top[2] + Math.sin(a) * .15], .105, i % 2 ? [128, 84, 48] : [150, 168, 72], 1.12, .1, 0, 7); }
  for (let f = 0; f < fr; f++) { const a = f / fr * 6.283 + (r() - .5) * .35, up = f % 3 === 0 ? .95 : f % 3 === 1 ? .55 : .22, len = 1.18 + r() * .22, o = [Math.cos(a), 0, Math.sin(a)], N = 13, at = (k) => { const x = len * k * (1 - .16 * k * k * (1.3 - up)); return [top[0] + o[0] * x, top[1] + .06 + up * .62 * k - (1.12 - up * .22) * k * k * .86, top[2] + o[2] * x]; }, tone = f % 3 === 0 ? 1.06 : f % 3 === 1 ? .94 : .78;
    s.limb([0, .25, .5, .75, 1].map(at), .032, .008, [150, 170, 76].map((c) => c * tone), { n: 4, sway: .7, layer: 0 });
    for (let j = 1; j <= N; j++) { const k = j / N, p = at(k), t = norm(add(at(Math.min(1.02, k + .05)), at(k - .05), -1)), side = norm(cross(t, [0, 1, 0])), nn = cross(side, t), w = Math.sin(Math.min(1, k * .92 + .16) * Math.PI) ** .7 * .40 + .06; for (const e of [-1, 1]) { const d = norm(add(add(add([0, 0, 0], side, e), t, .55 + k * .9), nn, -.32 - r() * .16)), lit = tone * (.90 + r() * .18); s.leaf(p, d, norm(add(nn, side, e * .28)), w * (.9 + r() * .2), .088, hex(0x4a9c3e).map((c) => c * lit * .95), mixc(hex(0x92d24a), hex(0xdcec70), k * .5 * r() + .1).map((c) => c * lit), .7 * k + .08, .70, .10); } } }
  return s.done();
}
function bush(n, seed, list, pal, flowers, size = .19) { const s = new Shape(n, seed); return s.crown(list, pal, { size, flowers, y0: -.1, squash: .84 }).done(); }
const cap = (n, seed, list, pal, o) => new Shape(n, seed).crown(list, pal, o).done();
function hedge(n, seed) { const s = new Shape(n, seed), r = s.r, [d, m, h, t] = DEEP.map(hex), X = .62, Y = .50, Z = .21; s.ball([0, .22, 0], .2, d.map((c) => c * .7), 1, 0, 0, 5); s.ball([-.34, .22, 0], .24, d.map((c) => c * .62), 1, 0, 0, 6); s.ball([.34, .22, 0], .24, d.map((c) => c * .62), 1, 0, 0, 6); s.ball([0, .22, 0], .24, d.map((c) => c * .62), 1, 0, 0, 6);
  for (let i = 0; i < 330; i++) { const f = r(), u = r() * 2 - 1, w = r(), top = f < .42, end = f > .84, sg = r() < .5 ? -1 : 1, N = top ? [0, 1, 0] : end ? [sg, .15, 0] : [0, .15, sg], q = top ? [u * X, Y, (w * 2 - 1) * Z] : end ? [sg * X, w * Y, u * Z] : [u * X, w * Y, sg * Z], e = Math.max(Math.abs(q[0]) / X, 0) ** 8 * .3, D = top ? norm([r() - .5, .1, r() - .5]) : norm([(r() - .5) * .9, -1, 0]), dir = norm(add(D, N, .42)), lit = top ? 1 : w * .6, sh = .62 + .42 * lit; s.leaf(add(q, dir, -.06), dir, norm(add(N, [q[0] / X * .5, .3, q[2] / Z * .5], .5)), .15 + r() * .04, .105, mixc(d, m, .3 + lit * .6).map((c) => c * sh * .8), mixc(m, h, lit * (.4 + r() * .6)).map((c) => c * sh * (1 + e)), .03); } return s.done(); }
export function growAll() {
  if (kit.has('treeA1')) return; const F = (c, p, s = .075) => ({ c, p, s });
  broad('treeA1', 3, { h: 1.6, R: .66, k: 6 }); broad('treeA2', 14, { h: 1.9, R: .60, k: 7, spread: .60, top: .78, pal: OLIVE, lean: .22 }); broad('treeA3', 27, { h: 1.35, R: .56, k: 5, spread: .50, top: .48, pal: DEEP, size: .23 }); broad('treeA4', 31, { h: 1.65, R: .74, k: 8, spread: .84, top: .60, lean: .16, size: .28 });
  pine('treeB1', 5, 2.9, .84); pine('treeB2', 6, 2.25, .74); pine('treeB3', 7, 3.5, .92);
  broad('treeC', 40, { h: 1.2, R: .52, k: 6, spread: .52, top: .46, pal: OLIVE, size: .22, fruit: { n: 13, c: 0xe8412f } });
  broad('blossom1', 50, { h: 1.45, R: .58, k: 6, spread: .60, top: .52, pal: PINK, size: .19, wid: .86, lean: .26, flowers: F([0xffe3ec, 0xffc2d8, 0xffffff], .20, .085) }); broad('blossom2', 57, { h: 1.15, R: .48, k: 5, spread: .50, top: .40, pal: [0xa65c9e, 0xdc98da, 0xf6cbf0, 0xfff0fc], size: .18, wid: .86, lean: .2, flowers: F([0xfde3ff, 0xf3b8ee], .18, .08) });
  palm('palm1', 60, 1.95, .62); palm('palm2', 61, 1.55, .30, 9); palm('palm3', 62, 2.35, .95, 11);
  bush('bush1', 70, [[0, .20, 0, .40], [-.34, .13, .05, .28], [.33, .14, .03, .30]], GREEN); bush('bush2', 71, [[0, .19, 0, .36], [.26, .13, .12, .26], [-.2, .12, -.14, .25]], DEEP, F([0xff9fc0, 0xffd3e0], .30, .085)); bush('bush3', 72, [[0, .17, 0, .32], [-.27, .12, .08, .24]], OLIVE, F([0xffffff, 0xfff2c4], .28, .08)); bush('bush4', 73, [[0, .20, 0, .37], [.30, .15, -.04, .27], [-.25, .14, .1, .26]], DEEP, F([0x86a8ff, 0xb9c8ff, 0xe4e4ff], .42, .07)); hedge('hedge', 80);
  // 广场老树和树屋只长叶子，树干在零件库里
  cap('bigcrown', 90, [[0, 4.55, -.2, 1.45], [-1.45, 3.85, .1, 1.18], [1.5, 3.95, 0, 1.22], [-.75, 3.75, 1.05, .98], [.85, 3.8, 1.0, 1.02], [.05, 3.9, -1.35, 1.15], [-2.25, 3.35, -.35, .78], [2.3, 3.45, -.3, .80], [-1.3, 4.5, -.7, .85], [1.2, 4.75, .4, .82], [-.2, 4.7, .9, .80]], GREEN, { size: .31, dens: 1.35, down: 1.78, flowers: F([0xfff6dc, 0xffe9a8], .05, .10) });
  cap('housecrown', 91, [[-.95, 3.0, -.55, .82], [.85, 3.2, -.62, .90], [0, 3.85, -.45, .92], [-1.25, 2.45, -.35, .52], [1.35, 2.7, -.2, .55], [-.5, 3.6, .15, .52], [.62, 3.65, .1, .5]], OLIVE, { size: .27, dens: 1.2, down: 1.7 });
}
export const VARY = { treeA: ['treeA1', 'treeA2', 'treeA3', 'treeA4'], treeB: ['treeB1', 'treeB2', 'treeB3'], blossom: ['blossom1', 'blossom2'], palm: ['palm1', 'palm2', 'palm3'], bush: ['bush1', 'bush2', 'bush3', 'bush4'] };
let lm, lf; const FL = 'hdW.y += sin(uTime * 3.1 + dot(hdW, vec3(5., 3., 4.))) * .014 * sway;';
export const leafMat = () => (lm ||= cartoon({ key: 'leaf', leaf: true, grain: false, wind: FL, params: { side: 2 } })), leafVeil = () => (lf ||= cartoon({ key: 'leaf', leaf: true, fade: true, grain: false, wind: FL, params: { side: 2 } }));
// 同一种树只画一次；每帧只把看得见的几棵排到前面。挡住小人的那棵换成会化开的材质。
const M4 = new Matrix4(), SP = new Sphere(), FR = new Frustum(), A = new Vector3(), B = new Vector3();
export class Crowd {
  constructor(name, list, scene, tone) {
    const g = geo(name), p = kit.get(name); this.p = p; this.h = p.hi[1]; this.list = list.map((o) => { const s = o.s || 1, m = place(o); return { m, c: new Vector3(o.x, (o.y || 0) + this.h * s * .5, o.z), r: this.h * s * .5 + 1.1, R: (p.hi[0] - p.lo[0]) * .5 * s, y: (o.y || 0) + this.h * s * .66, tone: tone?.(o) }; });
    const mk = (mat) => { const m = new InstancedMesh(g, mat, list.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.setColorAt(0, new Color(1, 1, 1)); scene.add(m); return m; }; this.m = mk(leafMat()); this.v = mk(leafVeil()); this.v.castShadow = false; this.sig = ''; this.all();
  }
  put(m, l) { l.forEach((o, i) => { m.setMatrixAt(i, o.m); m.setColorAt(i, o.tone || W1); }); m.count = l.length; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.visible = l.length > 0; }
  all() { this.put(this.m, this.list); this.put(this.v, this.list.slice(0, 1)); this.sig = 'all'; }   // 画影子的那一帧要全部
  cull(fr, bend, cam, hero) {
    let sig = ''; const see = [], veil = []; this.list.forEach((o, i) => { SP.center.copy(o.c); SP.center.y += bend(o.c.x, o.c.z); SP.radius = o.r; if (!fr.intersectsSphere(SP)) return; let near = 0; if (hero) { A.copy(hero).sub(cam); const t = B.copy(SP.center).setY(o.y + bend(o.c.x, o.c.z)).sub(cam).dot(A) / A.lengthSq(); near = t < 1.0 && t > 0 && B.addScaledVector(A, -t).length() < o.R + .9; } (near ? veil : see).push(o); sig += (near ? '!' : '') + i + ','; });
    if (sig === this.sig) return; this.sig = sig; this.put(this.m, see); this.put(this.v, veil);
  }
  low(k) { const g = this.m.geometry, p = this.p; g.setDrawRange(0, k >= 1 ? Infinity : p.solidI + Math.floor((p.i - p.solidI) * k / 18) * 18); }
}
const W1 = new Color(1, 1, 1);
export const frustumOf = (cam) => FR.setFromProjectionMatrix(M4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
// 草叶又细又密，逐像素打光太贵：光、影、云都在顶点上算好，算法和地面同一套
let tm; export const tuftMat = () => (tm ||= new ShaderMaterial({ uniforms: U, side: 2, vertexShader: `#include <common>\n${VERT}\nattribute vec4 at; attribute vec2 k; uniform sampler2D uNoise, uMap; uniform vec2 uMapRect; uniform vec3 uHero, uSun, uSunC, uSkyC, uGrdC; uniform float uNight, uIsle; uniform mat4 uShadeMat; uniform highp sampler2DShadow uShade; varying vec3 vC; ${LAWN}
    void main(){ float an = at.w * 37.7, sc = .72 + .62 * fract(at.w * 91.7); mat2 ro = mat2(cos(an), sin(an), -sin(an), cos(an)); vec3 v = position; v.xz = ro * v.xz * sc; v.y *= sc * (.85 + .4 * fract(at.w * 17.3));
      float h = max(position.y, 0.); vec2 dh = at.xz + v.xz - uHero.xz; float l = length(dh), g = smoothstep(.55, .1, l); v.xz += dh / (l + .01) * g * h * 1.6; v.y -= g * h * .55; float w = uTime * 1.6 + at.x * .55 + at.z * .4; v.x += (sin(w) * .6 + sin(w * 2.7 + at.z) * .3) * h * .22; v += at.xyz;
      vec3 base = hdLawn(at.xz), c = mix(base * .74, base * mix(vec3(1.12, 1.08, .9), vec3(1.55, 1.36, 1.0), k.y) + vec3(.02, .02, 0.), k.x), n = normalize(vec3(sin(an) * .22, 1., cos(an) * .22));
      vec3 s = (uShadeMat * vec4(v + n * .05, 1.)).xyz; float sh = max(texture(uShade, vec3(s.xy, s.z - .0006)), .62 * k.x), cl = 1. - .34 * (1. - uNight) * smoothstep(.50, .64, textureLod(uNoise, v.xz * .0125 + uTime * vec2(-.0042, .0014), 0.).r);
      vec3 dD = c * RECIPROCAL_PI * uSunC * max(dot(n, uSun), 0.) * sh * cl, iD = c * RECIPROCAL_PI * mix(uGrdC, uSkyC, .5 * n.y + .5); float lit = clamp(dot(dD, vec3(.333)) / (dot(c, vec3(.24)) + .002), 0., 1.);
      iD *= mix(vec3(1.), mix(vec3(.80, .92, 1.20), vec3(1.05, 1., .94), lit), 1. - .5 * uNight); vC = dD + iD; if (uNight > .004) vC += c * vec3(1., .60, .24) * textureLod(uMap, v.xz / uMapRect + .5, 0.).a * uNight * smoothstep(4.5, .0, v.y) * (.55 + .45 * n.y);
      vW = v; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(v), 1.); }`, fragmentShader: `#include <common>\n${FRAG}\nvarying vec3 vC; void main(){ gl_FragColor = vec4(hdFog(vC), 1.);\n#include <colorspace_fragment>\n}` }));
// 草：每丛七片，颜色取自脚下的草地，越往尖越亮；小人走过会让开
export function grassPatches(spots, scene) {
  const pos = [], ks = [], idx = [], r = rng(4); for (let i = 0; i < 7; i++) { const a = i * 2.4 + r(), q = .035 + r() * .05, l = .13 + r() * .09, w = .021 + r() * .008, o = .06 + r() * .07, bx = Math.cos(a) * q, bz = Math.sin(a) * q, sx = Math.cos(a + 1.57 + (r() - .5)) * w, sz = Math.sin(a + 1.57 + (r() - .5)) * w, b = pos.length / 3; pos.push(bx - sx, -.02, bz - sz, bx + sx, -.02, bz + sz, bx + Math.cos(a) * o * .35 + sx * .8, l * .55, bz + Math.sin(a) * o * .35 + sz * .8, bx + Math.cos(a) * o, l, bz + Math.sin(a) * o); const u = r(); ks.push(0, u, 0, u, .55, u, 1, u); idx.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  const m = tuftMat();
  const cells = new Map(), P = new BufferAttribute(new Float32Array(pos), 3), K2 = new BufferAttribute(new Float32Array(ks), 2), I = new BufferAttribute(new Uint16Array(idx), 1), out = []; for (const s of spots) { const k = `${Math.floor(s[0] / 9)},${Math.floor(s[2] / 9)}`; (cells.get(k) || cells.set(k, []).get(k)).push(s); }
  for (const l of cells.values()) { const g = new InstancedBufferGeometry(); g.setAttribute('position', P); g.setAttribute('k', K2); g.setIndex(I); g.setAttribute('at', new InstancedBufferAttribute(new Float32Array(l.flat()), 4)); g.instanceCount = l.length; let x = 0, y = 0, z = 0; for (const s of l) { x += s[0]; y += s[1]; z += s[2]; } g.boundingSphere = new Sphere(new Vector3(x / l.length, y / l.length, z / l.length), 9); const o = new Mesh(g, m); o.full = l.length; scene.add(o); out.push(o); } return out;
}
