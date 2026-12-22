// 能不能走、怎么走：把摆放清单变成格子，A* 找路，再拉直。
import * as L from './layout.js';
import { kit } from '../core/kit.js';
import { height, landAt } from './ground.js';
import { clamp } from '../core/spring.js';
const R = 4, W = L.SIZE.w * R, H = L.SIZE.h * R, HW = L.SIZE.w / 2, HH = L.SIZE.h / 2;
const grid = new Uint8Array(W * H), decks = [];
const cell = (x, z) => [clamp(Math.floor((x + HW) * R), 0, W - 1), clamp(Math.floor((z + HH) * R), 0, H - 1)];
const center = (i, j) => [(i + .5) / R - HW, (j + .5) / R - HH];
const each = (x, z, r, fn) => { const [a, b] = cell(x - r, z - r), [c, d] = cell(x + r, z + r); for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) { const [cx, cz] = center(i, j); fn(j * W + i, cx - x, cz - z); } };
const BODY = .2;
export function buildWalk(items) {
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const [x, z] = center(i, j); grid[j * W + i] = landAt(x, z) > .3 ? 1 : 0; }
  decks.length = 0;
  for (const o of items) {                        // 桥和码头先铺，能走到水上
    const s = o.s || 1, box = { bridgeS: [1.85, .5, .55], bridgeW: [1.75, .48, .4], pier: [.62, 5.3, 0] }[o.n]; if (!box) continue;
    const c = Math.cos(o.r || 0), n = Math.sin(o.r || 0), D = { ...o, c, n, hx: box[0] * s, hz: box[1] * s, arc: box[2] * s, s }; decks.push(D);
    each(o.x, o.z, 7, (k, dx, dz) => { const [u, v] = local(D, dx, dz); if (D.n === 'pier' ? Math.abs(u) < D.hx && v > -1 && v < D.hz : Math.abs(u) < D.hx && Math.abs(v) < D.hz) grid[k] = 1; });
  }
  for (const o of items) {
    if (L.SOFT.has(o.n)) continue; const s = o.s || 1;
    if (L.POSTS[o.n]) { for (const px of L.POSTS[o.n]) { const x = o.x + Math.cos(o.r || 0) * px * s, z = o.z - Math.sin(o.r || 0) * px * s; each(x, z, .3, (k, dx, dz) => { if (Math.hypot(dx, dz) < .28) grid[k] = 0; }); } continue; }
    if (L.ROUND[o.n]) { const r = L.ROUND[o.n] * s + BODY; each(o.x, o.z, r, (k, dx, dz) => { if (Math.hypot(dx, dz) < r) grid[k] = 0; }); continue; }
    const p = kit.get(o.n), c = Math.cos(o.r || 0), n = Math.sin(o.r || 0), q = o.n === 'falls' ? .84 : ['tavern', 'bazaar', 'crooked'].includes(o.n) || o.n.startsWith('cottage') ? .88 : 1;
    const x0 = p.lo[0] * s * q - BODY, x1 = p.hi[0] * s * q + BODY, z0 = p.lo[2] * s * q - BODY, z1 = p.hi[2] * s * (q === .88 ? .86 : q) + BODY, r = Math.max(-x0, x1, -z0, z1) * 1.45;
    each(o.x, o.z, r, (k, dx, dz) => { const u = dx * c - dz * n, v = dx * n + dz * c; if (u > x0 && u < x1 && v > z0 && v < z1) grid[k] = 0; });
  }
  // 门口、出生点一定走得通；只留和出生点相连的一片
  const seen = new Uint8Array(W * H), [si, sj] = near(...L.spawn), st = [sj * W + si]; seen[st[0]] = 1;
  while (st.length) { const k = st.pop(); for (const d of [1, -1, W, -W]) { const m = k + d; if (m > 0 && m < grid.length && grid[m] && !seen[m]) { seen[m] = 1; st.push(m); } } }
  for (let k = 0; k < grid.length; k++) grid[k] = grid[k] && seen[k] ? 1 : 0;
}
function local(D, dx, dz) { return [dx * D.c - dz * D.n, dx * D.n + dz * D.c]; }
export function floorY(x, z) {
  let y = height(x, z);
  for (const D of decks) { const [u, v] = local(D, x - D.x, z - D.z); if (D.n === 'pier') { if (Math.abs(u) < .8 && v > -.7 && v < 5.6) y = Math.max(y, .14 + (D.y || 0)); } else if (Math.abs(u) < D.hx && Math.abs(v) < D.hz + .25) { const t = clamp(u / (D.hx * 2 / 1.05) + .5); y = Math.max(y, (D.y || 0) + D.arc * Math.sin(t * Math.PI) + .07); } }
  return y;
}
export const walkable = (x, z) => { const [i, j] = cell(x, z); return !!grid[j * W + i]; };
function near(x, z) {
  const [a, b] = cell(x, z); if (grid[b * W + a]) return [a, b];
  for (let r = 1; r < 40; r++) { let best = null, bd = 1e9; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const p = a + i, q = b + j; if (p < 0 || q < 0 || p >= W || q >= H || !grid[q * W + p]) continue; const d = i * i + j * j; if (d < bd) { bd = d; best = [p, q]; } } if (best) return best; }
  return [a, b];
}
export const nearest = (x, z) => (walkable(x, z) ? [x, z] : center(...near(x, z)));
const clear = (ax, az, bx, bz) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) * 6); for (let i = 1; i < n; i++) if (!walkable(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true; };
const G = new Float32Array(W * H), from = new Int32Array(W * H);
export function route(ax, az, bx, bz) {
  const [si, sj] = near(ax, az), [ti, tj] = near(bx, bz), s = sj * W + si, t = tj * W + ti; G.fill(1e9); G[s] = 0; from[s] = -1;
  const heap = [[0, s]], push = (e) => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } }, pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return r; };
  while (heap.length) {
    const [, k] = pop(); if (k === t) break; const x = k % W, y = (k / W) | 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      if (!i && !j) continue; const m = k + j * W + i; if (!grid[m] || (i && j && (!grid[k + i] || !grid[k + j * W]))) continue;
      const g = G[k] + (i && j ? 1.414 : 1); if (g < G[m]) { G[m] = g; from[m] = k; push([g + Math.hypot(x + i - ti, y + j - tj), m]); }
    }
  }
  if (G[t] > 9e8) return []; const raw = []; for (let k = t; k >= 0; k = from[k]) raw.push(center(k % W, (k / W) | 0)); raw.reverse(); raw[0] = [ax, az]; if (walkable(bx, bz)) raw[raw.length - 1] = [bx, bz];
  const out = []; let i = 0; while (i < raw.length - 1) { let j = Math.min(raw.length - 1, i + 60); while (j > i + 1 && !clear(...raw[i], ...raw[j])) j--; out.push(raw[j]); i = j; }
  return out;
}
export const debugGrid = () => ({ grid, W, H });
