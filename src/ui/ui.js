// 全站只有这几种界面零件：按钮、图标、名牌、提示、木牌对话框。
import { assetUrl } from '../core/assets.js';
import { snd } from '../core/sound.js';
export const root = document.querySelector('#ui');
export const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of kids) if (k != null) e.append(k); return e; };
export const img = (n, alt = '') => { const i = el('img'); i.src = assetUrl(n + '.webp'); i.alt = alt; i.draggable = false; return i; };
export function button(text, fn, kind = 'yellow') { const b = el('button', `btn ${kind}`, el('span', '', text)); b.type = 'button'; b.onclick = (e) => { e.stopPropagation(); snd.tap(); fn(e); }; b.label = (t) => { b.firstChild.textContent = t; }; return b; }
export function icon(name, label, fn) { const b = el('button', 'icon', img('i-' + name)); b.type = 'button'; b.setAttribute('aria-label', label); b.dataset.tip = label; b.onclick = (e) => { e.stopPropagation(); snd.tap(); fn(e); }; return b; }
// 出现、消失都带动作；hide 之后元素自己离场
export const show = (e, parent = root) => { if (e.parentNode !== parent) parent.append(e); e.offsetWidth; e.classList.add('on'); return e; };
export const hide = (e, ms = 260) => { if (!e) return; e.classList.remove('on'); clearTimeout(e.t); e.t = setTimeout(() => e.remove(), ms); };
let note; export function toast(t) { if (note) hide(note, 200); note = show(el('div', 'toast', t)); note.setAttribute('role', 'status'); const n = note; setTimeout(() => hide(n), 1900); }
export async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch {} const a = el('textarea'); a.value = t; a.style.cssText = 'position:fixed;left:-999px'; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok; }
export function board(...rows) { // 木牌：点外面就收起
  const b = el('div', 'board', ...rows), v = el('div', 'veil', b); v.onclick = (e) => { if (e.target === v) v.close(); }; const key = (e) => { if (e.key === 'Escape') v.close(); }; addEventListener('keydown', key);
  v.close = () => { removeEventListener('keydown', key); hide(v, 300); v.onclose?.(); }; return show(v);
}
export function slider(name, value, on) { const r = el('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = value * 100; r.setAttribute('aria-label', name); const f = () => r.style.setProperty('--p', r.value + '%'); f(); r.oninput = () => { f(); on(r.value / 100); }; return el('label', 'row', el('span', '', name), r); }
export const bubble = (html, cls = '') => el('div', `tag ${cls}`, html);
