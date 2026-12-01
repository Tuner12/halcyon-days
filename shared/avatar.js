// 头像：一套手绘的中世纪人物肖像，在大厅里挑一个，存在自己的浏览器里。
// 头像码仍是 6 位数字（各游戏的规则引擎按这个格式校验），数值对肖像数取余就是第几张；
// 以前像素头像留下的旧码照样有效，只是会落到某一张肖像上。

import { scoped } from './account.js?v=20261201001401';

export const COUNT = 16;
export const PARTS = []; // 旧的捏脸部件表，留个空的免得老代码引用出错
const hash = (s) => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h; };
const codeOf = (i) => String(((i % COUNT) + COUNT) % COUNT).padStart(6, '0');
const indexOf = (code) => (/^\d{6}$/.test(code || '') ? +code % COUNT : hash(code || '') % COUNT);

export const validAvatar = (s) => typeof s === 'string' && /^\d{6}$/.test(s);
export const randomAvatar = () => codeOf(Math.floor(Math.random() * COUNT));
export const defaultAvatar = (name = '') => codeOf(hash(name));
export function myAvatar(name) {
  const s = localStorage.getItem(scoped('sanren-avatar'));
  return validAvatar(s) ? s : defaultAvatar(name);
}
export const saveAvatar = (s) => localStorage.setItem(scoped('sanren-avatar'), s);
export const avatarUrl = (code) => new URL(`../assets/portraits/${String(indexOf(String(code || '')) + 1).padStart(2, '0')}.jpg?v=2`, import.meta.url).href;

// 选肖像的面板：返回 HTML；bindEditor 负责事件，每次改动回调新的头像码
export function editorHtml(code) {
  const cur = indexOf(code);
  return `
  <div class="aved">
    <div class="aved-pre"><img src="${avatarUrl(code)}" alt=""></div>
    <div class="aved-grid">${Array.from({ length: COUNT }, (_, i) => `<button type="button" data-i="${i}" class="${i === cur ? 'on' : ''}" aria-label="肖像 ${i + 1}"><img src="${avatarUrl(codeOf(i))}" alt="" loading="lazy"></button>`).join('')}</div>
  </div>`;
}
export function bindEditor(root, code, onChange) {
  const el = root.querySelector('.aved');
  if (!el) return;
  el.onclick = (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    const next = codeOf(+b.dataset.i);
    if (next !== code) onChange(next);
  };
}
