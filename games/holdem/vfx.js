// 德州扑克 · 桌面特效：硬币堆、硬币飞行、飞牌、动作气泡、赢钱数字
const ART = '../../assets/council/';
export const mid = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
function layer() {
  let l = document.getElementById('vfx');
  if (!l) { l = document.createElement('div'); l.id = 'vfx'; document.body.appendChild(l); }
  return l;
}
export function node(cls, at, html = '') {
  const d = document.createElement('div');
  d.className = cls;
  d.innerHTML = html;
  d.style.left = at.x + 'px';
  d.style.top = at.y + 'px';
  layer().appendChild(d);
  return d;
}
const T = (x, y, extra = '') => `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) ${extra}`;
const rand = (a, b) => a + Math.random() * (b - a);
// 减少动态：飞行、弹跳都不做，只留淡入淡出
const RM = matchMedia('(prefers-reduced-motion: reduce)');
export const still = () => RM.matches;
// 落点反馈：元素轻轻弹一下（用 scale 属性，不碰元素自己的 transform）
export function bump(el, delay = 0, k = 1.14) {
  if (!el || still()) return;
  el.animate([{ scale: '1' }, { scale: String(k), offset: 0.4 }, { scale: '1' }], { duration: 240, delay: Math.max(0, delay), easing: 'cubic-bezier(.3,1.4,.5,1)' });
}
// 硬币落到才出现：飞行期间藏着，落地时弹出来
export function landIn(el, delay = 0) {
  if (!el) return;
  if (still()) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: Math.max(0, delay), fill: 'backwards' }); return; }
  el.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1.18', offset: 0.55 }, { opacity: 1, scale: '1' }], { duration: 240, delay: Math.max(0, delay), easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' });
}

// 面额：王室金币 500、金币 100、银币 25、铜币 5
const DEN = [[500, 'royal'], [100, 'gold'], [25, 'silver'], [5, 'copper']];
export function coinList(amount, max = 8) {
  const out = [];
  let a = Math.round(amount);
  for (const [v, k] of DEN) while (a >= v && out.length < max) { out.push(k); a -= v; }
  if (a > 0 && out.length < max) out.push('copper');
  return out.reverse();
}
// 一摞硬币：从下往上叠，每枚略微错开
export function coinsHtml(amount, max = 8) {
  return `<span class="coins">${coinList(amount, max).map((k, i) => `<img src="${ART}coin-${k}.webp" alt="" style="--i:${i};--r:${(i * 47) % 13 - 6}deg">`).join('')}</span>`;
}
// 底池：几摞并排
export function potHtml(amount) {
  const list = coinList(amount, 18);
  const piles = [[], [], []];
  list.forEach((k, i) => piles[[1, 0, 2][i % 3]].push(k));
  return `<span class="pile">${piles.filter((p) => p.length).map((p) => `<span class="coins">${p.map((k, i) => `<img src="${ART}coin-${k}.webp" alt="" style="--i:${i};--r:${(i * 53) % 15 - 7}deg">`).join('')}</span>`).join('')}</span>`;
}

// 硬币从 from 飞到 to，一枚一枚地出发
// 飞行时长随距离走：推到身前的短距离快，从底池飞到对面的长距离慢一点
export function flyCoins(from, to, amount, delay = 0, n = 0) {
  const list = coinList(amount, n || Math.min(7, 2 + Math.round(Math.log10(Math.max(10, amount)) * 1.5)));
  const dx = to.x - from.x, dy = to.y - from.y;
  const dur = Math.round(Math.max(300, Math.min(560, 240 + Math.hypot(dx, dy) * 0.7)));
  if (still()) {
    const el = node('fx-coin', to, `<img src="${ART}coin-${list.at(-1)}.webp" alt="">`);
    el.style.transform = T(0, 0);
    el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }], { duration: 360, delay }).onfinish = () => el.remove();
    return delay + 360;
  }
  list.forEach((k, i) => {
    const el = node('fx-coin', from, `<img src="${ART}coin-${k}.webp" alt="">`);
    const arc = Math.min(70, Math.hypot(dx, dy) * 0.22);
    const jx = rand(-8, 8), jy = rand(-6, 6);
    el.animate([
      { transform: T(0, 0, 'scale(.7) rotate(0deg)'), opacity: 0 },
      { transform: T(dx * 0.5 + jx, dy * 0.5 - arc + jy, `scale(1.05) rotate(${rand(-180, 180)}deg)`), opacity: 1, offset: 0.5 },
      { transform: T(dx + jx, dy + jy, `scale(.85) rotate(${rand(-30, 30)}deg)`), opacity: 1, offset: 0.92 },
      { transform: T(dx + jx, dy + jy, 'scale(.8)'), opacity: 0 },
    ], { duration: dur, delay: delay + i * 45, easing: 'cubic-bezier(.35,.1,.3,1)', fill: 'both' }).onfinish = () => el.remove();
  });
  return delay + list.length * 45 + dur;
}

// 一张牌背从 from 飞到 to（弃牌时扔回桌心）
export function flyBack(from, to, delay = 0, rot = 0, cw = 0) {
  if (still()) return;
  const el = node('fx-card', from, `<span class="pc back"${cw ? ` style="--cw:${cw}px"` : ''}></span>`);
  el.animate([
    { transform: T(0, 0, `rotate(${rot}deg)`), opacity: 1 },
    { transform: T(to.x - from.x, to.y - from.y, `rotate(${rot + rand(-200, 200)}deg) scale(.7)`), opacity: 0.9, offset: 0.85 },
    { transform: T(to.x - from.x, to.y - from.y, 'scale(.6)'), opacity: 0 },
  ], { duration: 520, delay, easing: 'cubic-bezier(.3,.6,.3,1)', fill: 'both' }).onfinish = () => el.remove();
}

// 座位旁的动作气泡
export function bubble(at, text, kind = '') {
  const el = node(`fx-act ${kind}`, at, `<span>${text}</span>`);
  if (still()) { el.style.transform = T(0, 0); el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 1700 }).onfinish = () => el.remove(); return; }
  el.animate([
    { transform: T(0, 8, 'scale(.4)'), opacity: 0 },
    { transform: T(0, 0, 'scale(1.1)'), opacity: 1, offset: 0.12 },
    { transform: T(0, 0, 'scale(1)'), opacity: 1, offset: 0.2 },
    { transform: T(0, -6), opacity: 1, offset: 0.8 },
    { transform: T(0, -20), opacity: 0 },
  ], { duration: 1700, easing: 'ease-out' }).onfinish = () => el.remove();
}

// 赢钱：金色数字从座位上浮起
export function gain(at, amount, delay = 0) {
  const el = node('fx-gain', at, `<span>+${Number(amount).toLocaleString('en-US')}</span>`);
  if (still()) { el.style.transform = T(0, -12); el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 2200, delay, fill: 'both' }).onfinish = () => el.remove(); return; }
  el.animate([
    { transform: T(0, 10, 'scale(.3)'), opacity: 0 },
    { transform: T(0, -6, 'scale(1.2)'), opacity: 1, offset: 0.15 },
    { transform: T(0, -12, 'scale(1)'), opacity: 1, offset: 0.3 },
    { transform: T(0, -22), opacity: 1, offset: 0.85 },
    { transform: T(0, -46), opacity: 0 },
  ], { duration: 2200, delay, easing: 'ease-out', fill: 'both' }).onfinish = () => el.remove();
}

// 金光一闪 + 火星
export function sparkle(at, n = 14, delay = 0) {
  if (still()) return;
  setTimeout(() => {
    const ring = node('fx-ring', at);
    ring.animate([{ transform: T(0, 0, 'scale(.3)'), opacity: 1 }, { transform: T(0, 0, 'scale(2.4)'), opacity: 0 }], { duration: 520, easing: 'ease-out' }).onfinish = () => ring.remove();
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), r = rand(30, 80), s = rand(3, 7);
      const sp = node('fx-spark', at);
      sp.style.width = sp.style.height = s + 'px';
      sp.animate([{ transform: T(0, 0), opacity: 1 }, { transform: T(Math.cos(a) * r, Math.sin(a) * r + 20, 'scale(.2)'), opacity: 0 }],
        { duration: rand(420, 700), easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => sp.remove();
    }
  }, delay);
}
