// 像素头像：在大厅里自己捏，存在自己的浏览器里。
// 一个头像就是 6 位数字：肤色、发型、发色、眼睛、衣服、帽子。

import { scoped } from './account.js?v=20261130140927';

export const PARTS = [
  { key: 'skin', label: '肤色', colors: ['#f6d2b0', '#e8b98c', '#c98f62', '#9b6a44', '#6e4a2e', '#9fc98a'] },
  { key: 'hair', label: '发型', names: ['短发', '长发', '刺头', '光头', '发髻', '莫西干', '齐刘海'] },
  { key: 'hairColor', label: '发色', colors: ['#2b2018', '#6b3f1d', '#b5722a', '#e0c060', '#c9c9c9', '#b0342a', '#3f6fb5', '#7a4a9c'] },
  { key: 'eye', label: '眼睛', colors: ['#2b2018', '#2f6fb0', '#2f8a4a', '#8a4ab0', '#b0342a', '#c9962f'] },
  { key: 'shirt', label: '衣服', colors: ['#a8432f', '#2f7a5c', '#4759a8', '#a37a22', '#6a3f8c', '#2f7f95', '#444a52', '#d9d2c0'] },
  { key: 'hat', label: '头饰', names: ['无', '巫师帽', '兜帽', '王冠', '头带', '角盔'] },
];
const COUNT = PARTS.map((p) => (p.colors || p.names).length);

export const validAvatar = (s) => typeof s === 'string' && /^\d{6}$/.test(s) && [...s].every((c, i) => +c < COUNT[i]);
export const randomAvatar = () => COUNT.map((n) => Math.floor(Math.random() * n)).join('');
export function defaultAvatar(name = '') {
  let h = 7;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return COUNT.map((n, i) => { const v = (h >>> (i * 4)) % n; return i === 5 ? (v % 3 === 0 ? v : 0) : v; }).join('');
}
export function myAvatar(name) {
  const s = localStorage.getItem(scoped('sanren-avatar'));
  return validAvatar(s) ? s : defaultAvatar(name);
}
export const saveAvatar = (s) => localStorage.setItem(scoped('sanren-avatar'), s);

const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};
// 行程：[y, x0, x1]
const HAIR = [
  [[4, 5, 10], [5, 4, 11], [6, 4, 4], [6, 11, 11]],
  [[4, 5, 10], [5, 4, 11], [6, 3, 4], [6, 11, 12], [7, 3, 3], [7, 12, 12], [8, 3, 3], [8, 12, 12], [9, 3, 3], [9, 12, 12], [10, 3, 4], [10, 11, 12], [11, 3, 4], [11, 11, 12], [12, 3, 5], [12, 10, 12]],
  [[3, 5, 5], [3, 7, 7], [3, 9, 9], [3, 11, 11], [4, 4, 11], [5, 4, 11], [6, 4, 4], [6, 11, 11]],
  [],
  [[2, 7, 8], [3, 6, 9], [4, 5, 10], [5, 4, 11], [6, 4, 4], [6, 11, 11]],
  [[1, 7, 8], [2, 7, 8], [3, 7, 8], [4, 6, 9], [5, 6, 9]],
  [[4, 5, 10], [5, 4, 11], [6, 4, 11], [7, 3, 4], [7, 11, 12], [8, 3, 3], [8, 12, 12], [9, 3, 4], [9, 11, 12], [10, 3, 4], [10, 11, 12]],
];

const cache = new Map();
export function avatarUrl(code) {
  if (!validAvatar(code)) code = defaultAvatar(String(code || ''));
  if (cache.has(code)) return cache.get(code);
  const [sk, hs, hc, ey, sh, ht] = [...code].map(Number);
  const skin = PARTS[0].colors[sk], hair = PARTS[2].colors[hc], eye = PARTS[3].colors[ey], shirt = PARTS[4].colors[sh];
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const g = c.getContext('2d');
  const run = (col, y, x0, x1) => { g.fillStyle = col; g.fillRect(x0, y, x1 - x0 + 1, 1); };
  // 衣服和脖子
  run(shirt, 13, 4, 11); run(shirt, 14, 3, 12); run(shade(shirt, .8), 15, 3, 12);
  run(shade(shirt, .75), 14, 3, 3); run(shade(shirt, .75), 14, 12, 12);
  run(shade(shirt, 1.25), 13, 7, 8);
  run(shade(skin, .86), 12, 7, 8);
  // 头
  run(skin, 5, 5, 10);
  for (let y = 6; y <= 10; y++) run(skin, y, 4, 11);
  run(skin, 11, 5, 10);
  run(shade(skin, .86), 8, 3, 3); run(shade(skin, .86), 8, 12, 12);
  run(shade(skin, .9), 11, 5, 10);
  // 五官
  run('#fff', 8, 5, 6); run('#fff', 8, 9, 10);
  run(eye, 8, 6, 6); run(eye, 8, 9, 9);
  run(shade(skin, .72), 7, 5, 6); run(shade(skin, .72), 7, 9, 10);
  run(shade(skin, .62), 10, 7, 8);
  run(shade(skin, .9), 9, 7, 8);
  // 头发
  for (const [y, x0, x1] of HAIR[hs]) run(y <= 4 ? shade(hair, 1.18) : hair, y, x0, x1);
  // 头饰
  if (ht === 1) {
    const hat = '#3b4a8c';
    run(hat, 0, 8, 8); run(hat, 1, 7, 8); run(hat, 2, 6, 9); run(shade(hat, 1.2), 2, 7, 7);
    run('#d9a92c', 3, 5, 10); run(shade(hat, .8), 4, 2, 13);
  } else if (ht === 2) {
    const hood = shade(shirt, .7);
    run(hood, 3, 5, 10); run(hood, 4, 4, 11); run(hood, 5, 3, 4); run(hood, 5, 11, 12);
    for (let y = 6; y <= 11; y++) { run(hood, y, 3, 3); run(hood, y, 12, 12); }
    run(hood, 12, 3, 5); run(hood, 12, 10, 12);
  } else if (ht === 3) {
    run('#e9c04a', 3, 5, 5); run('#e9c04a', 3, 7, 8); run('#e9c04a', 3, 10, 10);
    run('#d9a92c', 4, 5, 10); run('#c0392b', 4, 7, 8);
  } else if (ht === 4) {
    run('#b0342a', 6, 4, 11); run(shade('#b0342a', .75), 6, 11, 11);
  } else if (ht === 5) {
    run('#8d949a', 4, 4, 11); run('#737a80', 5, 4, 11); run('#a7aeb3', 4, 6, 9);
    run('#efe4cc', 2, 3, 3); run('#efe4cc', 3, 3, 4); run('#efe4cc', 2, 12, 12); run('#efe4cc', 3, 11, 12);
  }
  const url = c.toDataURL();
  cache.set(code, url);
  return url;
}

// 捏脸面板：返回 HTML；bindEditor 负责事件，每次改动回调新的 6 位数字
export function editorHtml(code) {
  return `
  <div class="aved">
    <div class="aved-pre"><button type="button" class="aved-rand" title="点一下随机换一个"><img src="${avatarUrl(code)}" alt=""></button><span class="aved-base"></span><small>点头像随机</small></div>
    <div class="aved-rows">${PARTS.map((p, i) => `
      <div class="aved-row"><span>${p.label}</span>${p.colors
        ? `<div class="sw">${p.colors.map((c, k) => `<button type="button" data-i="${i}" data-v="${k}" class="${+code[i] === k ? 'on' : ''}" style="background:${c}" aria-label="${p.label} ${k + 1}"></button>`).join('')}</div>`
        : `<div class="pk"><button type="button" data-i="${i}" data-d="-1" aria-label="上一个">‹</button><b>${p.names[+code[i]]}</b><button type="button" data-i="${i}" data-d="1" aria-label="下一个">›</button></div>`}
      </div>`).join('')}
    </div>
  </div>`;
}
export function bindEditor(root, code, onChange) {
  const el = root.querySelector('.aved');
  if (!el) return;
  el.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    let next = code;
    if (b.classList.contains('aved-rand')) { do { next = randomAvatar(); } while (next === code); }
    else {
      const i = +b.dataset.i, arr = [...code];
      if (b.dataset.v != null) arr[i] = b.dataset.v;
      else arr[i] = String((+arr[i] + +b.dataset.d + COUNT[i]) % COUNT[i]);
      next = arr.join('');
    }
    if (next !== code) onChange(next);
  };
}
