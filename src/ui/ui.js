// 全站只有这几种界面零件：按钮、图标、名牌、提示、木牌对话框。动作也只在这里写一份。
import { assetUrl } from '../core/assets.js';
import { snd } from '../core/sound.js';
import { reduced } from '../core/stage.js';
export const root = document.querySelector('#ui');
export const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
export const img = (n, alt = '') => { const i = el('img'); i.src = assetUrl(n + '.webp'); i.alt = alt; i.draggable = false; return i; };

// —— 动作 ——
export const SPRING = CSS.supports('transition-timing-function', 'linear(0, 1)') ? getComputedStyle(document.documentElement).getPropertyValue('--spring') : 'cubic-bezier(.3, 1.5, .5, 1)';
const play = (e, frames, o) => { if (!e || reduced()) return null; return e.animate(frames, { duration: 520, easing: SPRING, ...o }); };
export const bump = (e, k = 1.16) => play(e, [{ scale: k }, { scale: 1 }], { duration: 620 });
// 图标被按下时各有各的反应：齿轮转、信跳起来、书翻一下、路牌晃、门推开
const REACT = {
  gear: [[{ rotate: '0deg' }, { rotate: '120deg' }], 700], letter: [[{ translate: '0 0' }, { translate: '0 -14px', rotate: '-9deg', offset: .3, easing: 'ease-in' }, { translate: '0 0' }], 560], sign: [[{ rotate: '-13deg' }, { rotate: '0deg' }], 900],
  book: [[{ rotate: 'y 0deg' }, { rotate: 'y -46deg', offset: .35 }, { rotate: 'y 0deg' }], 640], door: [[{ translate: '0 0' }, { translate: '7px 0', offset: .3 }, { translate: '0 0' }], 480],
};
// 一样东西从 a 飞到 b，中间抬高：金币、爱心、星星都用它
export function fly(name, a, b, { size = 36, dur = 620, delay = 0, lift = 90, from = .4, to = .7, spin = 0 } = {}) {
  const c = img(name); c.className = 'spark'; c.style.cssText = `width:${size}px;height:${size}px;left:${-size / 2}px;top:${-size / 2}px;opacity:0`; root.append(c); if (reduced()) dur = 180; const F = [];
  for (let i = 0; i <= 16; i++) { const t = i / 16, k = t * t * (3 - 2 * t); F.push({ transform: `translate(${a[0] + (b[0] - a[0]) * k}px,${a[1] + (b[1] - a[1]) * k - Math.sin(t * Math.PI) * lift}px) rotate(${spin * t}deg) scale(${from + (1 - from) * Math.min(1, t * 4) - (1 - to) * Math.max(0, t * 3 - 2)})`, opacity: t < .06 ? t * 16 : 1 }); }
  return c.animate(F, { duration: dur, delay, fill: 'both' }).finished.then(() => c.remove(), () => c.remove());
}
export const mid = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
let tapAt = null; addEventListener('pointerdown', (e) => { tapAt = [e.clientX, e.clientY]; }, true); addEventListener('keydown', () => { tapAt = null; }, true);

export function button(text, fn, kind = 'yellow') { const b = el('button', `btn ${kind}`, el('span', '', text)); b.type = 'button'; b.onclick = (e) => { e.stopPropagation(); snd.tap(); fn(e); }; b.label = (t) => { if (b.querySelector('span').textContent !== t) b.querySelector('span').textContent = t; }; return b; }
export function icon(name, label, fn) { const b = el('button', 'icon', img('i-' + name)); b.type = 'button'; b.setAttribute('aria-label', label); b.onclick = (e) => { e.stopPropagation(); snd.tap(); const r = REACT[name]; if (r) play(b.firstChild, r[0], { duration: r[1] }); fn(e); }; return b; }
export const sway = (b) => play(b?.firstChild, REACT.sign[0], { duration: REACT.sign[1] });
export const bar = (...icons) => { icons.forEach((b, i) => b.style.setProperty('--i', i)); return el('div', 'bar', ...icons); };
// 出现、消失都带动作；hide 之后元素自己离场
export const show = (e, parent = root) => { if (e.parentNode !== parent) parent.append(e); e.offsetWidth; e.classList.add('on'); return e; };
export const hide = (e, ms = 260) => { if (!e) return; e.classList.remove('on'); clearTimeout(e.t); e.t = setTimeout(() => e.remove(), ms); };
let note; export function toast(t) { if (note) hide(note, 200); note = show(el('div', 'toast', t)); note.setAttribute('role', 'status'); const n = note; setTimeout(() => hide(n), 1900); }
export async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch {} const a = el('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-999px'; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok; }
export function board(...rows) { // 木牌：从点的那个地方长出来，收回那个地方去
  rows.forEach((r, i) => r.style.setProperty('--i', i)); const b = el('div', 'board', ...rows), v = el('div', 'veil', b); v.onclick = (e) => { if (!e.target.closest('button, input, label')) v.close(); }; const key = (e) => { if (e.key === 'Escape') v.close(); }; addEventListener('keydown', key);
  if (tapAt) { b.style.setProperty('--ox', `${tapAt[0] - innerWidth / 2}px`); b.style.setProperty('--oy', `${tapAt[1] - innerHeight / 2}px`); }
  v.close = () => { removeEventListener('keydown', key); hide(v, 280); v.onclose?.(); }; return show(v);
}
export function slider(name, value, on) { const r = el('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = value * 100; r.setAttribute('aria-label', name); const f = () => r.style.setProperty('--p', r.value + '%'); f(); r.oninput = () => { f(); on(r.value / 100); }; return el('label', 'row', el('span', '', name), r); }
export const bubble = (html, cls = '') => el('div', `tag ${cls}`, html);
// 一组操作按钮：新来的依次弹出，留下的滑到新位置，点中的鼓一下再走，没点的往下落
export function actions() {
  const box = el('div', 'acts'); let hit = null; box.addEventListener('click', (e) => { hit = e.target.closest('.btn'); }, true);
  box.set = (...list) => {
    const was = new Map([...box.children].map((b) => [b, b.getBoundingClientRect()])); let k = 0;
    for (const [b, r] of was) if (!list.includes(b)) {
      const g = b.cloneNode(true); g.className += ' bye' + (b === hit ? ' hit' : ''); g.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; g.disabled = true; g.setAttribute('aria-hidden', 'true'); root.append(g); setTimeout(() => g.remove(), 300); b.remove(); b.classList.remove('in');
    }
    hit = null; for (const b of list) { b.disabled = false; box.append(b); if (!was.has(b)) { b.style.setProperty('--i', k++); b.offsetWidth; b.classList.add('in'); } }
    for (const b of list) { const r = was.get(b); if (!r) continue; const n = b.getBoundingClientRect(), dx = r.left - n.left, dy = r.top - n.top; if (Math.hypot(dx, dy) > 2) play(b, [{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }]); }
  };
  return box;
}
// 大字一个个落下来
export const title = (text, cls = 'won') => { const t = el('div', cls); [...text].forEach((c, i) => { const s = el('span', '', c); s.style.setProperty('--i', i); t.append(s); }); t.setAttribute('role', 'status'); t.setAttribute('aria-label', text); return t; };
