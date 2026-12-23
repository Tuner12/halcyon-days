// 读零件库 kit.bin。零件是纯数据，谁要用谁拿：merge() 把很多静物拼成一块，mesh() 单独做一个会动的。
import { BufferGeometry, BufferAttribute, Mesh, Matrix4, Vector3, Euler, Quaternion } from 'three';
import { assetUrl } from './assets.js';
import { rest } from './stage.js';
export const kit = new Map();
// 公共零件在 kit.bin；某一家自己用的放 <id>.bin，进屋时再 loadKit('spell.bin')
const files = new Map();
export const loadKit = (file = 'kit.bin') => { if (!files.has(file)) files.set(file, read(file).catch((e) => { files.delete(file); throw e; })); return files.get(file); };
async function read(file) {
  const r = await fetch(assetUrl(file)); if (!r.ok) throw new Error(file + ' ' + r.status);
  const u = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), n = new DataView(u.buffer).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))); let at = 4 + n;
  const d16 = (c, put) => { let a = 0; for (let i = 0; i < c; i++) put(i, a = (a + (u[at + i] | u[at + c + i] << 8)) << 16 >> 16); at += c * 2; }, d8 = (c, put) => { let a = 0; for (let i = 0; i < c; i++) put(i, a = (a + u[at + i]) & 255); at += c; };
  for (const h of head) {
    await rest();
    const v = h.v, k = h.ext / 2 / 32767, pos = new Float32Array(v * 3), nor = new Int8Array(v * 4), col = new Uint8Array(v * 4), sway = new Float32Array(v), idx = new Uint16Array(h.i);
    for (let j = 0; j < 3; j++) d16(v, (i, a) => { pos[i * 3 + j] = a * k + h.mid[j]; }); d16(v, (i, a) => { sway[i] = a / 32767; });
    if (h.u > 1) { // 法线两个数（八面体），颜色存绿和两个差：压得更小
      const s8 = (a) => a << 24 >> 24, X = new Int8Array(v), G = new Uint8Array(v); d8(v, (i, a) => { X[i] = a; }); d8(v, (i, a) => { let x = X[i] / 31, y = s8(a) / 31; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const q = x; x = (1 - Math.abs(y)) * (x < 0 ? -1 : 1); y = (1 - Math.abs(q)) * (y < 0 ? -1 : 1); } const l = 127 / Math.hypot(x, y, z); nor[i * 4] = x * l; nor[i * 4 + 1] = y * l; nor[i * 4 + 2] = z * l; });
      d8(v, (i, a) => { G[i] = a; col[i * 4 + 1] = a * 3; }); d8(v, (i, a) => { col[i * 4] = (G[i] + s8(a)) * 3; }); d8(v, (i, a) => { col[i * 4 + 2] = (G[i] + s8(a)) * 3; }); d8(v, (i, a) => { col[i * 4 + 3] = a; });
    } else { for (let j = 0; j < 3; j++) d8(v, (i, a) => { nor[i * 4 + j] = a; }); for (let j = 0; j < 4; j++) d8(v, (i, a) => { col[i * 4 + j] = a; }); }
    d16(h.i, (i, a) => { idx[i] = a; });
    const uvm = new Int16Array(v * 4); if (h.u) { d8(v, (i, a) => { uvm[i * 4 + 2] = a; }); for (let j = 0; j < 2; j++) d16(v, (i, a) => { uvm[i * 4 + j] = a; }); } // 材质号和顺纹理的坐标；旧文件没有就是 0（素面）
    kit.set(h.n, { ...h, pos, nor, col, sway, idx, uvm });
  }
  return kit;
}
function geometry(pos, nor, col, sway, idx, uvm) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 4, true));
  g.setAttribute('tint', new BufferAttribute(col, 4, true)); g.setAttribute('sway', new BufferAttribute(sway, 1)); g.setAttribute('uvm', new BufferAttribute(uvm, 4)); g.setIndex(new BufferAttribute(idx, 1)); return g;
}
const geos = new Map();
export function geo(name) {
  if (!geos.has(name)) { const p = kit.get(name); if (!p) throw new Error('没有零件 ' + name); geos.set(name, geometry(p.pos, p.nor, p.col, p.sway, p.idx, p.uvm)); }
  return geos.get(name);
}
export const mesh = (name, mat) => { const m = new Mesh(geo(name), mat); m.name = name; return m; };
// items: [{ n, x, y, z, r, s }] → 一个几何体
const Q = new Quaternion(), E = new Euler(), P = new Vector3(), S = new Vector3();
export const place = (o) => new Matrix4().compose(P.set(o.x, o.y || 0, o.z), Q.setFromEuler(E.set(0, o.r || 0, 0)), S.setScalar(o.s || 1));
// 远看用的简化索引：同一小格、朝向和颜色相近的点并成一个，碎边自然塌掉；顶点不动，只多一份索引
function coarse(p, s) {
  const key = Math.round(s * 8) || 1; p.far ||= new Map(); if (p.far.has(key)) return p.far.get(key); const cell = FAR / (key / 8), rep = new Uint32Array(p.v), M = new Map(), best = new Float32Array(p.v), P = p.pos, N = p.nor, T = p.col;
  for (let i = 0; i < p.v; i++) { const x = P[i * 3] / cell, y = P[i * 3 + 1] / cell, z = P[i * 3 + 2] / cell, X = Math.round(x), Y = Math.round(y), Z = Math.round(z), a = N[i * 4], b = N[i * 4 + 1], c = N[i * 4 + 2], A = Math.abs(a), B = Math.abs(b), C = Math.abs(c), f = A >= B && A >= C ? (a > 0 ? 0 : 1) : B >= C ? (b > 0 ? 2 : 3) : c > 0 ? 4 : 5, k = (((X + 512) * 1024 + Y + 512) * 1024 + Z + 512) * 384 + ((T[i * 4] - T[i * 4 + 1] + 256) >> 6) * 48 + ((T[i * 4 + 1] - T[i * 4 + 2] + 256) >> 6) * 6 + f, d = (x - X) ** 2 + (y - Y) ** 2 + (z - Z) ** 2, r = M.get(k); if (r === undefined) { M.set(k, i); best[i] = d; } else if (d < best[r]) { M.set(k, i); best[i] = d; } keys[i] = k; }
  for (let i = 0; i < p.v; i++) rep[i] = M.get(keys[i]); const out = []; for (let i = 0; i < p.i; i += 3) { const a = rep[p.idx[i]], b = rep[p.idx[i + 1]], c = rep[p.idx[i + 2]]; if (a !== b && b !== c && a !== c) out.push(a, b, c); } p.far.set(key, out); return out;
}
const FAR = .085, keys = new Float64Array(65536);
export function mergeFar(items) { let v = 0; const out = []; for (const o of items) { const p = kit.get(o.n), q = coarse(p, o.s || 1); for (let i = 0; i < q.length; i++) out.push(q[i] + v); v += p.v; } return new BufferAttribute(v > 65535 ? new Uint32Array(out) : new Uint16Array(out), 1); }
export const lighten = (name, cell) => { const g = geo(name); g.setIndex(new BufferAttribute(new Uint16Array(coarse(kit.get(name), FAR / cell)), 1)); };   // 从来只远看的零件，直接换成简化的
export function merge(items) {
  let nv = 0, ni = 0; for (const o of items) { const p = kit.get(o.n); nv += p.v; ni += p.i; }
  const pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), col = new Uint8Array(nv * 4), sway = new Float32Array(nv), uvm = new Int16Array(nv * 4), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let v = 0, f = 0;
  for (const o of items) {
    const p = kit.get(o.n), c = Math.cos(o.r || 0), s = Math.sin(o.r || 0), k = o.s || 1, y0 = o.y || 0;
    for (let i = 0; i < p.v; i++) {
      const a = i * 3, b = i * 4, w = (v + i) * 3, u = (v + i) * 4, x = p.pos[a], z = p.pos[a + 2], nx = p.nor[b], nz = p.nor[b + 2];
      pos[w] = (x * c + z * s) * k + o.x; pos[w + 1] = p.pos[a + 1] * k + y0; pos[w + 2] = (-x * s + z * c) * k + o.z;
      nor[u] = nx * c + nz * s; nor[u + 1] = p.nor[b + 1]; nor[u + 2] = -nx * s + nz * c;
    }
    col.set(p.col, v * 4); sway.set(p.sway, v); uvm.set(p.uvm, v * 4);
    for (let i = 0; i < p.i; i++) idx[f + i] = p.idx[i] + v;
    v += p.v; f += p.i;
  }
  return geometry(pos, nor, col, sway, idx, uvm);
}
