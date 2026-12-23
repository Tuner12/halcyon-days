// 现场画的贴图：八张咒语牌、石头上的号码、台阶上的号码。牌面里的画是 spell-art.webp（4×2 格）。
import { CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter } from 'three';
import { assetUrl } from '../../core/assets.js';
import { SPELLS } from '../../../games/yaoshan/engine.js';
export const COL = ['#1d5a55', '#4fa336', '#8a55d6', '#3a63c9', '#b0682e', '#e2a010', '#2ba5cf', '#ea5423', '#e24f90'];
const W = 400, H = 560, AW = 400, AH = 467;
// 效果只用几个字和两个图标：h 爱心，d 骰子
const DOES = [, ['h', '别人', '-', 'd'], ['h', '别人', '-1', ' ', '自己', '+1'], ['h', '自己', '+', 'd'], ['拿一块秘密石'], ['h', '左右两家', '-1'], ['h', '左边', '-1'], ['h', '右边', '-1'], ['h', '自己', '+1']];
let pics; const load = (n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = assetUrl(n); });
export async function loadArt() { pics ||= Promise.all([load('spell-art.webp'), load('i-heart.webp'), document.fonts.load('700 80px Kreon', '12345678+–'), document.fonts.load('700 60px "LXGW WenKai"', SPELLS.slice(1).map((s) => s.name).join('') + '别人自己左右两家边拿一块秘密石')]); [art, heart] = await pics; }
let art, heart; const cache = new Map();
const canvas = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return [k, k.getContext('2d')]; };
const toTex = (k) => { const t = new CanvasTexture(k); t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = (s) => { const v = (n >> s) & 255; return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); }; return `rgb(${f(16)},${f(8)},${f(0)})`; };
function die(c, x, y, s) { c.save(); c.translate(x, y); c.rotate(-.12); box(c, 0, 0, s, s, s * .24); c.fillStyle = '#fffaf0'; c.fill(); c.lineWidth = s * .07; c.strokeStyle = '#7a4a28'; c.stroke(); c.fillStyle = '#e0452f'; for (const p of [.26, .5, .74]) { c.beginPath(); c.arc(s * p, s * p, s * .1, 0, 7); c.fill(); } c.restore(); }
// open：抬起来看的那一面，多一条效果
export function cardTex(n, open) {
  const key = n + (open ? 'o' : ''); if (cache.has(key)) return cache.get(key); const [k, c] = canvas(W, H), col = COL[n], g = c.createLinearGradient(0, 0, 0, H);
  box(c, 0, 0, W, H, 40); c.clip(); g.addColorStop(0, '#fffdf4'); g.addColorStop(1, '#f1dfba'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); box(c, 15, 15, W - 30, H - 30, 28); c.clip(); c.drawImage(art, ((n - 1) % 4) * AW, n > 4 ? AH : 0, AW, AH, 15, 8, W - 30, (W - 30) / AW * AH);
  // 名字
  const y0 = H - 124; const b = c.createLinearGradient(0, y0, 0, H); b.addColorStop(0, shade(col, .16)); b.addColorStop(1, shade(col, -.26)); c.beginPath(); c.moveTo(0, y0 + 14); c.quadraticCurveTo(W / 2, y0 - 16, W, y0 + 14); c.lineTo(W, H); c.lineTo(0, H); c.fillStyle = b; c.fill(); c.lineWidth = 7; c.strokeStyle = '#ffe9b0'; c.stroke();
  if (open) { c.fillStyle = '#fff6e0'; c.fillRect(0, y0 - 92, W, 98); c.fillStyle = shade(col, .1); c.fillRect(0, y0 - 98, W, 7); c.beginPath(); c.moveTo(0, y0 + 14); c.quadraticCurveTo(W / 2, y0 - 16, W, y0 + 14); c.lineTo(W, H); c.lineTo(0, H); c.fillStyle = b; c.fill(); c.stroke(); }
  c.restore(); c.save(); box(c, 15, 15, W - 30, H - 30, 28); c.lineWidth = 6; c.strokeStyle = shade(col, -.3); c.stroke(); c.restore();
  const name = SPELLS[n].name; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = `700 ${name.length > 4 ? 70 : 80}px "LXGW WenKai"`; c.lineWidth = 12; c.strokeStyle = shade(col, -.55); c.strokeText(name, W / 2, H - 68); c.fillStyle = '#fffaf0'; c.fillText(name, W / 2, H - 68);
  if (open) {
    const d = DOES[n], S = d.length > 5 ? 43 : 52, signed = (q) => '+-'.includes(q[0]), font = (q) => `700 ${signed(q) ? S * 1.22 : S}px ${signed(q) ? 'Kreon' : '"LXGW WenKai"'}`, w = d.map((q) => { if (q.length === 1 && 'hd '.includes(q)) return { h: S + 8, d: S + 6, ' ': 12 }[q]; c.font = font(q); return c.measureText(q.replace('-', '–')).width + (signed(q) ? 10 : 0); });
    let x = (W - w.reduce((a, q) => a + q)) / 2; const y = y0 - 42; c.textAlign = 'left'; d.forEach((q, i) => { if (q === 'h') c.drawImage(heart, x, y - S * .54, S * 1.08, S * 1.08); else if (q === 'd') die(c, x + 5, y - S * .43, S * .86); else if (q !== ' ') { c.font = font(q); c.fillStyle = q[0] === '-' ? '#d8301f' : q[0] === '+' ? '#2f8f3a' : '#4a2c17'; c.fillText(q.replace('-', '–'), x + (signed(q) ? 7 : 0), y + (signed(q) ? 5 : 2)); } x += w[i]; });
  }
  badge(c, 70, 72, 58, n); const t = toTex(k); cache.set(key, t); return t;
}
function badge(c, x, y, r, n) { const col = COL[n]; c.beginPath(); c.arc(x, y + 4, r + 4, 0, 7); c.fillStyle = '#0004'; c.fill(); c.beginPath(); c.arc(x, y, r, 0, 7); const g = c.createRadialGradient(x - r * .3, y - r * .4, r * .1, x, y, r * 1.1); g.addColorStop(0, shade(col, .35)); g.addColorStop(1, shade(col, -.18)); c.fillStyle = g; c.fill(); c.lineWidth = 9; c.strokeStyle = '#ffe9b0'; c.stroke(); num(c, n, x, y + 5, r * 1.75, shade(col, -.6)); }
function num(c, n, x, y, s, edge) { c.font = `700 ${s}px Kreon`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = s * .16; c.strokeStyle = edge; c.strokeText(n, x, y); c.fillStyle = '#fffdf4'; c.fillText(n, x, y); }
// 石头两面的图集：3×3 格，前 8 格是号码，最后一格是背面的星星
export function stoneTex() {
  if (cache.has('stone')) return cache.get('stone'); const S = 200, [k, c] = canvas(S * 3, S * 3);
  for (let i = 0; i < 9; i++) {
    const x = (i % 3) * S, y = Math.floor(i / 3) * S, col = i < 8 ? COL[i + 1] : COL[0], g = c.createLinearGradient(0, y, 0, y + S); g.addColorStop(0, shade(col, .22)); g.addColorStop(1, shade(col, -.2)); box(c, x + 10, y + 10, S - 20, S - 20, 42); c.fillStyle = shade(col, -.5); c.fill(); box(c, x + 15, y + 19, S - 30, S - 32, 36); c.fillStyle = g; c.fill();
    c.save(); box(c, x + 15, y + 19, S - 30, S - 32, 36); c.clip(); c.beginPath(); c.ellipse(x + S / 2, y + 10, S * .55, S * .3, 0, 0, 7); c.fillStyle = '#ffffff2e'; c.fill(); c.restore();
    if (i < 8) num(c, i + 1, x + S / 2, y + S / 2 + 9, 168, shade(col, -.62)); else { c.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 27 : 58; c.lineTo(x + S / 2 + Math.cos(a) * r, y + S / 2 + 4 + Math.sin(a) * r); } c.closePath(); c.lineJoin = 'round'; c.lineWidth = 14; c.strokeStyle = '#0f3330'; c.stroke(); c.fillStyle = '#ffcf4a'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#ffe9a8'; c.stroke(); }
  }
  const t = toTex(k); cache.set('stone', t); return t;
}
export function stepTex() { if (cache.has('step')) return cache.get('step'); const [k, c] = canvas(8 * 96, 96); for (let i = 0; i < 8; i++) num(c, i + 1, i * 96 + 48, 54, 84, '#6a3414'); const t = toTex(k); cache.set('step', t); return t; }
