// 石板路：在路面范围里撒点、切成一块块大小不一的石板，倒角、略歪、颜色各异；土路上只放零星的踏脚石。
import { BufferGeometry, BufferAttribute } from 'three';
import * as L from './layout.js';
import { height, landAt, pathAt, paveAt, curve } from './ground.js';
const TONE = [[232, 206, 164], [220, 190, 146], [238, 216, 180], [204, 178, 144], [228, 192, 156], [210, 194, 170], [214, 170, 134]];
export function paveStones(r, sprigs) {
  const pts = [], G = new Map(), key = (x, z) => Math.floor(x) * 1000 + Math.floor(z), put = (x, z, gap) => {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of G.get(key(x + i, z + j)) || []) if (Math.hypot(q[0] - x, q[1] - z) < gap) return false;
    const q = [x, z]; pts.push(q); const k = key(x, z); (G.get(k) || G.set(k, []).get(k)).push(q); return true; };
  // 圆广场：一圈圈砌；其余地方随手铺
  for (const [cx, cz, R] of L.plazas) { if (R < 1.8) continue; for (let a = .34, k = 0; a < R + .7; a += .60 + .08 * (k % 2), k++) { const n = Math.max(4, Math.round(a * 6.28 / (.62 + .22 * ((k * 7) % 3) / 2))); for (let i = 0; i < n; i++) { const t = (i + k * .37 + (r() - .5) * .22) / n * 6.283, q = a + (r() - .5) * .07; put(cx + Math.cos(t) * q, cz + Math.sin(t) * q, .36); } } }
  for (let i = 0; i < 52000; i++) { const x = (r() - .5) * 54, z = (r() - .5) * 42; if (paveAt(x, z) < .75) put(x, z, .44 + .24 * r()); }
  const out = { pos: [], nor: [], col: [], uvm: [], idx: [] }, chunks = new Map();
  const slab = (x, z, poly, h = .05) => {        // poly：相对中心的多边形，逆时针
    const ck = `${Math.floor(x / 12)},${Math.floor(z / 12)}`, o = chunks.get(ck) || chunks.set(ck, { pos: [], nor: [], col: [], uvm: [], idx: [] }).get(ck), n = poly.length, b = o.pos.length / 3, y0 = height(x, z), sx = (r() - .5) * .05, sz = (r() - .5) * .05, t = TONE[Math.floor(r() * TONE.length)], v = .90 + r() * .16, ou = Math.floor(r() * 900), ov = Math.floor(r() * 900);
    const ring = (k, up, tone, ny) => poly.forEach(([a, c], i) => { const l = Math.hypot(a, c) || 1, q = Math.max(0, l - k) / l, X = a * q, Z = c * q, gy = height(x + X, z + Z); o.pos.push(x + X, gy * .6 + y0 * .4 + up + X * sx + Z * sz, z + Z); const s = Math.hypot(1 - ny, ny); o.nor.push(a / l * (1 - ny) / s * 127, ny / s * 127, c / l * (1 - ny) / s * 127, 0); o.col.push(t[0] * v * tone, t[1] * v * tone * (tone < .7 ? .94 : 1), t[2] * v * tone * (tone < .7 ? .86 : 1), 0); o.uvm.push(X * 256 + ou, Z * 256 + ov, 2, 0); });
    ring(-.012, -.05, .42, .15); ring(.004, h * .62, .84, .35); ring(.030, h, 1.10, .80); ring(.085, h + .004, 1.0, 1);
    for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = b + k * n + i, B = b + k * n + j; o.idx.push(A, B, A + n, B, B + n, A + n); } for (let i = 1; i < n - 1; i++) o.idx.push(b + 3 * n, b + 3 * n + i, b + 3 * n + i + 1);
  };
  const round = (P) => { const q = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .05) { q.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); continue; } const k = Math.min(.3, .10 / l); q.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], [b[0] - (b[0] - a[0]) * k, b[1] - (b[1] - a[1]) * k]); } return q; };
  for (const [x, z] of pts) {
    if (paveAt(x, z) > -.06 + (r() - .5) * .16 || landAt(x, z) < .28) continue; let P = [[-.7, -.7], [-.7, .7], [.7, .7], [.7, -.7]];
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (const q of G.get(key(x + i, z + j)) || []) { const dx = q[0] - x, dz = q[1] - z, d = Math.hypot(dx, dz); if (d < 1e-6 || d > 1.5) continue; const nx = dx / d, nz = dz / d, m = d / 2 - .026, C = []; for (let a = 0; a < P.length; a++) { const A = P[a], B = P[(a + 1) % P.length], da = A[0] * nx + A[1] * nz - m, db = B[0] * nx + B[1] * nz - m; if (da <= 0) C.push(A); if (da * db < 0) { const t = da / (da - db); C.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); } } P = C; if (P.length < 3) break; }
    if (P.length < 3) continue; let S = 0; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; S += a[0] * b[1] - a[1] * b[0]; }); if (Math.abs(S) < .06) continue; slab(x, z, round(P), .042 + r() * .022); for (const [a, b] of P) if (r() < .13) { const X = x + a * 1.04, Z = z + b * 1.04; sprigs.push([X, height(X, Z) - .02, Z, r()]); }
  }
  for (const p of L.paths) if (p.dirt) { const c = curve(p.pts, false, .1); let next = .4, run = 0; for (let i = 1; i < c.length; i++) { run += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]); if (run < next) continue; next = run + .62 + r() * .16; const x = c[i][0] + (r() - .5) * .34, z = c[i][1] + (r() - .5) * .34; if (paveAt(x, z) < .3 || landAt(x, z) < .4) continue; const n = 9, R = .2 + r() * .09, s = r() * 6, P = Array.from({ length: n }, (_, k) => { const a = -k / n * 6.283 + s, q = R * (1 + .16 * Math.sin(a * 2 + s) + .07 * (r() - .5)); return [Math.cos(a) * q * 1.15, Math.sin(a) * q]; }); slab(x, z, P, .055); } }
  return [...chunks.values()].map((o) => { const g = new BufferGeometry(), v = o.pos.length / 3; g.setAttribute('position', new BufferAttribute(new Float32Array(o.pos), 3)); g.setAttribute('normal', new BufferAttribute(new Int8Array(o.nor), 4, true)); g.setAttribute('tint', new BufferAttribute(Uint8Array.from(o.col, (q) => Math.min(255, q)), 4, true)); g.setAttribute('uvm', new BufferAttribute(new Int16Array(o.uvm), 4)); g.setAttribute('sway', new BufferAttribute(new Float32Array(v), 1)); g.setIndex(v > 65535 ? new BufferAttribute(new Uint32Array(o.idx), 1) : new BufferAttribute(new Uint16Array(o.idx), 1)); g.computeBoundingSphere(); g.boundingSphere.radius += 1; return g; });
}
