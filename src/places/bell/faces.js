// 水果牌：1–5 个水果按标准位置排，和扑克同尺寸、同一种白底。20 种牌面现场拼，四张水果图反复用。
import { CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter } from 'three';
import { assetUrl } from '../../core/assets.js';
import { GOODS } from '../../../games/bazaar/engine.js';
const W = 360, H = 504, pics = {}, cache = new Map();
export const loadFaces = () => Promise.all(GOODS.map((g) => new Promise((ok, no) => { if (pics[g]) return ok(); const i = new Image(); i.onload = () => { pics[g] = i; ok(); }; i.onerror = no; i.src = assetUrl(`bell-${g}.webp`); })));
// 每个位置：横、竖（−1…1）、大小、歪一点
const L = .46, T = .62;
export const SPOT = { 1: [[0, 0, 1.62, 0]], 2: [[0, -.46, 1.2, -7], [0, .46, 1.2, 6]], 3: [[-L * .98, -T * .98, 1.04, -8], [0, 0, 1.04, 4], [L * .98, T * .98, 1.04, 10]], 4: [[-L, -.5, 1.06, -7], [L, -.5, 1.06, 6], [-L, .5, 1.06, 5], [L, .5, 1.06, -6]], 5: [[-L, -T, .92, -8], [L, -T, .92, 7], [0, 0, .92, 0], [-L, T, .92, 6], [L, T, .92, -7]] };
export const PIC = 172;   // 大小为 1 时画多大（牌宽 360）
// gone：水果已经跳出去了，只留淡淡的印子
export function faceTex(g, n, gone = false) {
  const key = g + n + gone; if (cache.has(key)) return cache.get(key);
  const k = document.createElement('canvas'); k.width = W; k.height = H; const c = k.getContext('2d'); c.beginPath(); c.roundRect(0, 0, W, H, 30); c.clip();
  const d = c.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, 340); d.addColorStop(0, '#fffdf7'); d.addColorStop(1, '#f5e9d2'); c.fillStyle = d; c.fillRect(0, 0, W, H);
  for (const [x, y, s, r] of SPOT[n]) { c.save(); c.translate(W / 2 + x * W * .5, H / 2 + y * H * .5); c.rotate(r * Math.PI / 180); const q = PIC * s; if (gone) c.globalAlpha = .13; else { c.shadowColor = '#7a4a1e66'; c.shadowBlur = 12; c.shadowOffsetY = 7; } c.drawImage(pics[g], -q / 2, -q / 2, q, q); c.restore(); }
  const t = new CanvasTexture(k); t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8; cache.set(key, t); return t;
}
