// 现场画的小贴图：写着词的牌、身份牌、贴着投票人脸的小旗。
import { CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter } from 'three';
import { assetUrl } from '../../core/assets.js';
const W = 360, H = 504, pics = {}, cache = new Map();
const load = (n) => (pics[n] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = assetUrl(n + '.webp'); }));
export async function loadArt() { document.fonts.load('700 80px "LXGW WenKai"', '平民卧底白板').catch(() => {}); [pics.mask, pics.flag, pics.cup, pics.pad] = await Promise.all([load('spy-mask'), load('spy-flag'), load('spy-cup'), load('spy-pad')]); }
const canvas = (w, h, draw) => { const k = document.createElement('canvas'); k.width = w; k.height = h; draw(k.getContext('2d')); return k; };
const toTex = (k) => { const t = new CanvasTexture(k); t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.anisotropy = 8; return t; };
const keep = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
// 牌底：奶油纸、一圈描边、四角小菱形
function paper(c, ink, tint) {
  c.beginPath(); c.roundRect(0, 0, W, H, 30); c.clip(); const g = c.createRadialGradient(W * .42, H * .36, 60, W / 2, H / 2, 360); g.addColorStop(0, '#fffdf6'); g.addColorStop(1, tint); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = ink; c.lineWidth = 7; c.beginPath(); c.roundRect(20, 20, W - 40, H - 40, 20); c.stroke(); c.lineWidth = 2.5; c.globalAlpha = .55; c.beginPath(); c.roundRect(33, 33, W - 66, H - 66, 12); c.stroke(); c.globalAlpha = 1;
  c.fillStyle = ink; for (const [x, y] of [[52, 52], [W - 52, 52], [52, H - 52], [W - 52, H - 52]]) { c.beginPath(); c.moveTo(x, y - 11); c.lineTo(x + 9, y); c.lineTo(x, y + 11); c.lineTo(x - 9, y); c.fill(); }
}
// 词写成一两行，尽量大
function words(c, text, x, y, w, max, col) {
  const a = [...text], ascii = /^[\x20-\x7e]+/.test(text) && a.length > 3, L = a.length <= 3 || ascii ? [text] : [a.slice(0, Math.ceil(a.length / 2)).join(''), a.slice(Math.ceil(a.length / 2)).join('')]; let s = max; c.textAlign = 'center'; c.textBaseline = 'middle'; const f = () => { c.font = `700 ${s}px "LXGW WenKai", "Kaiti SC", serif`; }; f(); while (Math.max(...L.map((t) => c.measureText(t).width)) > w && s > 30) { s -= 3; f(); }
  c.fillStyle = col; L.forEach((t, i) => c.fillText(t, x, y + (i - (L.length - 1) / 2) * s * 1.14));
}
const TEAL = '#2f7f78', RED = '#c9402f', PLUM = '#4a3b68';
export const wordTex = (word) => keep('w' + word, () => toTex(canvas(W, H, (c) => { if (word) { paper(c, TEAL, '#f1e6cb'); words(c, word, W / 2, H / 2 + 6, W - 84, 116, '#4a2c17'); } else { paper(c, '#a99c8c', '#ece5d8'); c.setLineDash([16, 13]); c.lineWidth = 6; c.strokeStyle = '#b6aa9a'; c.beginPath(); c.roundRect(76, 128, W - 152, 176, 22); c.stroke(); c.setLineDash([]); words(c, '白板', W / 2, 374, 230, 84, '#7c6f62'); } })));
function badge(c, role) {
  if (role === 'spy') { c.drawImage(pics.mask, 34, 128, W - 68, (W - 68) * pics.mask.height / pics.mask.width); words(c, '卧底', W / 2, 352, 260, 104, RED); }
  else if (role === 'civ') { c.drawImage(pics.cup, W / 2 - 112, 122, 224, 224 * pics.cup.height / pics.cup.width); words(c, '平民', W / 2, 352, 260, 104, TEAL); }
}
export const roleTex = (role) => (role === 'blank' ? wordTex('') : keep('r' + role, () => toTex(canvas(W, H, (c) => { paper(c, role === 'spy' ? RED : TEAL, role === 'spy' ? '#f6d9c6' : '#e3ecd6'); badge(c, role); }))));
// 结算：词是主角，卧底整张换成红底并压一枚面具
export const endTex = (word, role) => keep('e' + role + word, () => toTex(canvas(W, H, (c) => {
  if (role === 'spy') { c.beginPath(); c.roundRect(0, 0, W, H, 30); c.clip(); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e0604a'); g.addColorStop(1, '#b23627'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = '#ffd9a8'; c.lineWidth = 7; c.beginPath(); c.roundRect(20, 20, W - 40, H - 40, 20); c.stroke(); c.drawImage(pics.mask, 50, 52, W - 100, (W - 100) * pics.mask.height / pics.mask.width); words(c, word, W / 2, H * .62, W - 70, 124, '#fff6e2'); }
  else if (role === 'blank') { paper(c, '#8d8072', '#e6dfd2'); words(c, '白板', W / 2, H / 2, W - 84, 116, '#7c6f62'); } else { paper(c, TEAL, '#f1e6cb'); words(c, word, W / 2, H / 2 + 6, W - 70, 124, '#4a2c17'); }
})));
export const wordImg = (role) => { const t = role === 'blank' ? wordTex('') : roleTex(role); return t.image.toDataURL(); };
// 旗面上贴脸；坐标取自半身像里脸的位置
export const FACE = { tom: [.50, .30, .27], maggie: [.51, .37, .24], jorn: [.50, .26, .23], bard: [.51, .37, .25], karl: [.50, .33, .22], monk: [.50, .33, .26], knight: [.50, .28, .22], scholar: [.50, .35, .25] };
// 面具戴在哪：两眼中间和宽度；头顶在哪：纸帽和说话泡从这儿起
for (const [w, e] of Object.entries({ tom: [.535, .312, .44], maggie: [.51, .394, .32], jorn: [.498, .230, .31], bard: [.511, .397, .33], karl: [.499, .313, .31], monk: [.504, .279, .37], knight: [.50, .259, .31], scholar: [.502, .337, .38] })) FACE[w].eye = e;
export const HEAD = { tom: [.52, .02], maggie: [.50, .02], jorn: [.50, .03], bard: [.50, .10], karl: [.50, .03], monk: [.50, .05], knight: [.50, .03], scholar: [.50, .03] };
const CLOTH = { tom: '#e8b9a6', maggie: '#bfd3a2', jorn: '#e9c79a', bard: '#aac6de', karl: '#d9a9b0', monk: '#ecd08a', knight: '#c3cf9f', scholar: '#c4d6b4' };
export function flagTex(who) {
  const key = 'f' + who; if (cache.has(key)) return cache.get(key); const F = pics.flag, w = 256, h = Math.round(w * F.height / F.width), k = document.createElement('canvas'); k.width = w; k.height = h; const c = k.getContext('2d'), t = toTex(k); cache.set(key, t);
  load('p-' + who).then((p) => { c.drawImage(F, 0, 0, w, h); const x0 = w * .11, y0 = h * .085, fw = w * .87, fh = h * .46, img = c.getImageData(0, 0, w, h); c.save(); c.beginPath(); c.rect(x0, y0 - 8, fw + 8, fh + 24); c.clip(); c.globalCompositeOperation = 'multiply'; c.fillStyle = CLOTH[who]; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over'; const [fx, fy, fr] = FACE[who], R = Math.min(fw, fh) * .47, cx = x0 + fw * .5, cy = y0 + fh * .53, P = p.width; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.save(); c.clip(); c.fillStyle = '#fff3da'; c.fillRect(0, 0, w, h); c.drawImage(p, (fx - fr) * P, (fy - fr) * P, fr * 2 * P, fr * 2 * P, cx - R, cy - R, R * 2, R * 2); c.restore(); c.lineWidth = 5; c.strokeStyle = '#fff6e2'; c.stroke(); c.restore();
    const o = c.getImageData(0, 0, w, h); for (let i = 3; i < o.data.length; i += 4) o.data[i] = img.data[i]; c.putImageData(o, 0, 0); t.needsUpdate = true; }); return t;
}
// 翻页小本：第几轮；大厅里写着选了哪一类词
export const padTex = (n) => keep('p' + n, () => { const F = pics.pad, k = canvas(F.width, F.height, (c) => { c.drawImage(F, 0, 0); if (n !== '') words(c, String(n), F.width * .5, F.height * .56, F.width * .62, F.width * .56, '#4a2c17'); }); return { t: toTex(k), a: F.height / F.width }; });
