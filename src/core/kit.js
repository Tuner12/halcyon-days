// 读零件库 kit.bin。零件是纯数据，谁要用谁拿：merge() 把很多静物拼成一块，mesh() 单独做一个会动的。
import { BufferGeometry, BufferAttribute, Mesh, Matrix4, Vector3, Euler, Quaternion } from 'three';
import { assetUrl } from './assets.js';
export const kit = new Map();
export async function loadKit() {
  if (kit.size) return kit;
  const r = await fetch(assetUrl('kit.bin')); if (!r.ok) throw new Error('kit ' + r.status);
  const buf = await r.arrayBuffer(), n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  for (const h of head) {
    const at = 4 + n + h.at, s = new Int16Array(buf, at, h.v * 8), b = new Int8Array(buf, at, h.v * 16), k = h.ext / 2 / 32767;
    const pos = new Float32Array(h.v * 3), nor = new Int8Array(h.v * 4), col = new Uint8Array(h.v * 4), sway = new Float32Array(h.v);
    for (let i = 0; i < h.v; i++) {
      for (let j = 0; j < 3; j++) { pos[i * 3 + j] = s[i * 8 + j] * k + h.mid[j]; nor[i * 4 + j] = b[i * 16 + 8 + j]; }
      sway[i] = s[i * 8 + 3] / 32767; for (let j = 0; j < 4; j++) col[i * 4 + j] = b[i * 16 + 12 + j];
    }
    const idx = h.b ? new Uint32Array(buf, at + h.v * 16, h.i) : new Uint16Array(buf, at + h.v * 16, h.i);
    kit.set(h.n, { ...h, pos, nor, col, sway, idx });
  }
  return kit;
}
function geometry(pos, nor, col, sway, idx) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 4, true));
  g.setAttribute('tint', new BufferAttribute(col, 4, true)); g.setAttribute('sway', new BufferAttribute(sway, 1)); g.setIndex(new BufferAttribute(idx, 1)); return g;
}
const geos = new Map();
export function geo(name) {
  if (!geos.has(name)) { const p = kit.get(name); if (!p) throw new Error('没有零件 ' + name); geos.set(name, geometry(p.pos, p.nor, p.col, p.sway, p.idx)); }
  return geos.get(name);
}
export const mesh = (name, mat) => { const m = new Mesh(geo(name), mat); m.name = name; return m; };
// items: [{ n, x, y, z, r, s }] → 一个几何体
const Q = new Quaternion(), E = new Euler(), P = new Vector3(), S = new Vector3();
export const place = (o) => new Matrix4().compose(P.set(o.x, o.y || 0, o.z), Q.setFromEuler(E.set(0, o.r || 0, 0)), S.setScalar(o.s || 1));
export function merge(items) {
  let nv = 0, ni = 0; for (const o of items) { const p = kit.get(o.n); nv += p.v; ni += p.i; }
  const pos = new Float32Array(nv * 3), nor = new Int8Array(nv * 4), col = new Uint8Array(nv * 4), sway = new Float32Array(nv), idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let v = 0, f = 0;
  for (const o of items) {
    const p = kit.get(o.n), c = Math.cos(o.r || 0), s = Math.sin(o.r || 0), k = o.s || 1, y0 = o.y || 0;
    for (let i = 0; i < p.v; i++) {
      const a = i * 3, b = i * 4, w = (v + i) * 3, u = (v + i) * 4, x = p.pos[a], z = p.pos[a + 2], nx = p.nor[b], nz = p.nor[b + 2];
      pos[w] = (x * c + z * s) * k + o.x; pos[w + 1] = p.pos[a + 1] * k + y0; pos[w + 2] = (-x * s + z * c) * k + o.z;
      nor[u] = nx * c + nz * s; nor[u + 1] = p.nor[b + 1]; nor[u + 2] = -nx * s + nz * c;
    }
    col.set(p.col, v * 4); sway.set(p.sway, v);
    for (let i = 0; i < p.i; i++) idx[f + i] = p.idx[i] + v;
    v += p.v; f += p.i;
  }
  return geometry(pos, nor, col, sway, idx);
}
