// 标准扑克：52 张加两张王，牌面现场画，人头牌用岛上居民的画像。所有牌类游戏共用。
import { CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter } from 'three';
import { assetUrl } from '../core/assets.js';
const W = 360, H = 504, RED = '#d8342b', BLACK = '#2a2a33', cache = new Map(); let pics = null;
const load = (n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = assetUrl(n + '.webp'); });
export async function loadDeck() { if (pics) return; await document.fonts.load('700 80px Kreon', 'AKQ').catch(() => {}); const [K, Q, J, X, B] = await Promise.all(['p-knight', 'p-maggie', 'p-karl', 'p-bard', 'card-back'].map(load)); pics = { K, Q, J, X, B }; }
const P = { // 单位花色路径，中心在原点，高约 2
  h: (c) => { c.moveTo(0, .95); c.bezierCurveTo(-.25, .55, -1, .15, -1, -.4); c.bezierCurveTo(-1, -.98, -.25, -1.05, 0, -.42); c.bezierCurveTo(.25, -1.05, 1, -.98, 1, -.4); c.bezierCurveTo(1, .15, .25, .55, 0, .95); },
  d: (c) => { c.moveTo(0, -1); c.quadraticCurveTo(.3, -.4, .76, 0); c.quadraticCurveTo(.3, .4, 0, 1); c.quadraticCurveTo(-.3, .4, -.76, 0); c.quadraticCurveTo(-.3, -.4, 0, -1); },
  s: (c) => { c.moveTo(0, -1); c.bezierCurveTo(.22, -.55, .98, -.2, .98, .34); c.bezierCurveTo(.98, .84, .3, .86, .1, .42); c.quadraticCurveTo(.12, .8, .36, .98); c.lineTo(-.36, .98); c.quadraticCurveTo(-.12, .8, -.1, .42); c.bezierCurveTo(-.3, .86, -.98, .84, -.98, .34); c.bezierCurveTo(-.98, -.2, -.22, -.55, 0, -1); },
  c: (c) => { c.arc(0, -.5, .44, 0, 7); c.moveTo(-.06, .2); c.arc(-.5, .2, .44, 0, 7); c.moveTo(.94, .2); c.arc(.5, .2, .44, 0, 7); c.moveTo(.2, 0); c.arc(0, 0, .2, 0, 7); c.moveTo(.09, .1); c.quadraticCurveTo(.1, .75, .36, .98); c.lineTo(-.36, .98); c.quadraticCurveTo(-.1, .75, -.09, .1); },
};
const pip = (c, s, x, y, k, flip) => { c.save(); c.translate(x, y); c.scale(k, flip ? -k : k); c.beginPath(); P[s](c); c.fillStyle = 'hd'.includes(s) ? RED : BLACK; c.fill(); c.restore(); };
const L = .3, R = .7, M = .5, SPOT = { 2: [[M, .2], [M, .8]], 3: [[M, .2], [M, .5], [M, .8]], 4: [[L, .2], [R, .2], [L, .8], [R, .8]], 5: [[L, .2], [R, .2], [M, .5], [L, .8], [R, .8]], 6: [[L, .2], [R, .2], [L, .5], [R, .5], [L, .8], [R, .8]], 7: [[L, .2], [R, .2], [M, .35], [L, .5], [R, .5], [L, .8], [R, .8]], 8: [[L, .2], [R, .2], [M, .35], [L, .5], [R, .5], [M, .65], [L, .8], [R, .8]], 9: [[L, .2], [R, .2], [L, .4], [R, .4], [M, .5], [L, .6], [R, .6], [L, .8], [R, .8]], T: [[L, .2], [R, .2], [M, .3], [L, .4], [R, .4], [L, .6], [R, .6], [M, .7], [L, .8], [R, .8]] };
const round = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
function crown(c, x, y, k, q) { c.save(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.moveTo(-1, .45); c.lineTo(-1.12, -.35); c.lineTo(-.55, .02); c.lineTo(0, -.72); c.lineTo(.55, .02); c.lineTo(1.12, -.35); c.lineTo(1, .45); c.quadraticCurveTo(0, .68, -1, .45); c.lineJoin = 'round'; c.lineWidth = .12; c.strokeStyle = '#a8650f'; c.stroke(); const g = c.createLinearGradient(0, -.7, 0, .6); g.addColorStop(0, '#ffe27a'); g.addColorStop(1, '#eda31f'); c.fillStyle = g; c.fill(); for (const [a, b, r] of [[-1.12, -.4, .13], [0, -.78, .15], [1.12, -.4, .13]]) { c.beginPath(); c.arc(a, b, r, 0, 7); c.fillStyle = q ? '#fff4d6' : '#ffd24a'; c.fill(); c.lineWidth = .06; c.stroke(); } c.beginPath(); c.arc(0, .2, .16, 0, 7); c.fillStyle = q ? '#2f8fd0' : RED; c.fill(); c.restore(); }
function face(c, r, s) {
  const red = s && 'hd'.includes(s), ink = r === 'X' ? '#7a3bb0' : red ? RED : BLACK; c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, 340); g.addColorStop(0, '#fffdf7'); g.addColorStop(1, '#f5e9d2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const court = 'JQKX'.includes(r);
  if (court) {
    const bx = 76, by = 42, bw = W - bx * 2, bh = H - by * 2, i = pics[r], src = { K: [180, 40, 520], Q: [195, 20, 500], J: [190, 60, 500], X: [165, 30, 550] }[r];
    round(c, bx, by, bw, bh, 14); c.fillStyle = r === 'X' ? '#efe0fb' : red ? '#fbe0cf' : '#dbe8ee'; c.fill(); c.save(); c.clip();
    for (const f of [0, 1]) { c.save(); if (f) { c.translate(W, H); c.rotate(Math.PI); } c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, H / 2 - 14); c.lineTo(0, H / 2 + 14); c.clip(); c.drawImage(i, src[0], src[1], src[2], src[2], W / 2 - 108, by + (r === 'X' ? 6 : 20), 216, 216); if (r === 'K' || r === 'Q') crown(c, W / 2 + (r === 'K' ? 4 : -2), by + (r === 'K' ? 27 : 25), r === 'K' ? 36 : 30, r === 'Q'); c.restore(); }
    c.beginPath(); c.moveTo(0, H / 2 + 14); c.lineTo(W, H / 2 - 14); c.lineWidth = 7; c.strokeStyle = '#fffaf0'; c.stroke(); c.restore(); round(c, bx, by, bw, bh, 14); c.lineWidth = 5; c.strokeStyle = ink; c.stroke();
  } else if (r === 'A') pip(c, s, W / 2, H / 2, 92); else for (const [x, y] of SPOT[r]) pip(c, s, W * (.5 + (x - .5) * 1.02), H * (.5 + (y - .5) * 1.12), 33, y > .5);
  for (const f of [0, 1]) { c.save(); if (f) { c.translate(W, H); c.rotate(Math.PI); } c.fillStyle = ink; c.textAlign = 'center';
    if (r === 'X') { c.font = '700 78px "LXGW WenKai"'; c.fillText('王', 39, 82); } else { c.font = `700 ${r === 'T' ? 66 : 86}px Kreon`; c.fillText(r === 'T' ? '10' : r, 40, 82); pip(c, s, 40, 122, 21); } c.restore(); }
}
function finish(draw) { const k = document.createElement('canvas'); k.width = W; k.height = H; const c = k.getContext('2d'); round(c, 0, 0, W, H, 30); c.clip(); draw(c); return k; }
export function cardCanvas(r, s) { return finish((c) => face(c, r, s)); }
const toTex = (k) => { const t = new CanvasTexture(k); t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
export function cardTex(r, s = '') { const key = r + s; if (!cache.has(key)) cache.set(key, toTex(cardCanvas(r, s))); return cache.get(key); }
export function backTex() { if (!cache.has('back')) cache.set('back', toTex(finish((c) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, H); c.save(); round(c, 13, 13, W - 26, H - 26, 20); c.clip(); c.drawImage(pics.B, 13, 13, W - 26, H - 26); c.restore(); }))); return cache.get('back'); }
