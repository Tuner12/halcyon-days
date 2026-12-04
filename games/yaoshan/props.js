// 盲咒 · 互动道具：朝别人丢元素、行礼、请全桌喝咖啡。只是好玩，不影响对局。
import { sfx } from './sound.js?v=20261204170214';
import { mid, T, node, burst, rise, bolt, shake } from './vfx.js?v=20261204170214';

// 图标：单色发光剪影 + 白色内芯
const core = '<path d="M20 20l3.500 5-3.500 5-3.500-5z" fill="#fff"/>';
const ICON = {
  fire: `<path d="M20 3c4 7 12 11 11 21-.500 8-6 13-11 13S9.500 32 9 24c-.500-7 4-9 5-15 2 3 3 4 4 4 0-4 1-7 2-10z" fill="var(--pc)"/><path d="M20 16c3 4 5.500 7 5 11-.500 3.500-2.500 6-5 6s-4.500-2.500-5-6c-.500-4 2-7 5-11z" fill="#fff" opacity=".55"/>${core}`,
  wind: `<path d="M6 15c7-8 21-8 24 0 2 6-4 9-7.500 6.500M4 24c9-4 22-2 30 3M11 32c6-2.500 12-1.500 16 1.500" fill="none" stroke="var(--pc)" stroke-width="4" stroke-linecap="round"/><path d="M8.500 14.500c6-5 15-5 19 0M8 24c8-2 17-1 23 2" fill="none" stroke="#fff" stroke-width="1.400" stroke-linecap="round" opacity=".7"/>`,
  thunder: `<path d="M24 2L9 22h9l-3.500 16L31 16h-9z" fill="var(--pc)"/><path d="M22.500 8L14 20h7l-2 10 8-11h-7z" fill="#fff" opacity=".7"/>`,
  ice: `<path d="M20 2l8 12-3 20-5 4-5-4-3-20z" fill="var(--pc)"/><path d="M20 6l4.500 8.500-2 16-2.500 2.500-2.500-2.500-2-16z" fill="#fff" opacity=".5"/><path d="M6 12l5 3M34 12l-5 3M5 26l6-1M35 26l-6-1" stroke="var(--pc)" stroke-width="2.500" stroke-linecap="round"/>${core}`,
  kiss: `<path d="M20 35C8 26 4 19 7.500 12.500 10.500 7 17 8 20 13c3-5 9.500-6 12.500-.500C36 19 32 26 20 35z" fill="var(--pc)"/><path d="M20 30c-7-5.500-9.500-10-7.500-14 1.500-3 5-2.500 7.500 1 2.500-3.500 6-4 7.500-1 2 4-.500 8.500-7.500 14z" fill="#fff" opacity=".45"/>`,
  bow: `<path d="M4 27c8 4.500 24 4.500 32 0-1-3-5-4.500-8.500-4.500L25.500 12c-3-3.500-8-3.500-11 0l-2 10.500C9 22.500 5 24 4 27z" fill="var(--pc)"/><path d="M12.500 21.500c5 1.500 10 1.500 15 0" fill="none" stroke="#5a3a1a" stroke-width="2.500"/><path d="M25 12c4-6.500 9-8 12-7-1 5-5.500 8-11 9z" fill="#e2463a"/>`,
  coffee: `<path d="M8 15h20v13c0 5-3.500 8-8 8h-4c-4.500 0-8-3-8-8z" fill="var(--pc)"/><path d="M28 18h2.500c4 0 4 9 0 9H28" fill="none" stroke="var(--pc)" stroke-width="3"/><path d="M11 18h14v4H11z" fill="#3a2414" opacity=".8"/><path d="M14 11c-2-3 2-4 0-7M21 11c-2-3 2-4 0-7" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" opacity=".85"/>`,
};
export const PROPS = [
  { k: 'fire', label: '火球', c: '#ff7a3a' },
  { k: 'wind', label: '旋风', c: '#cfe6f0' },
  { k: 'thunder', label: '落雷', c: '#f6dc5a' },
  { k: 'ice', label: '冰霜', c: '#7fd4ff' },
  { k: 'kiss', label: '吻手礼', c: '#ff8fb0' },
  { k: 'bow', label: '脱帽致意', c: '#e0c79a' },
  { k: 'rose', label: '献花', c: '#e2463a' },
  { k: 'coffee', label: '请全桌喝咖啡', c: '#d9a86a', all: true },
];
ICON.rose = ICON.kiss;
// 图标优先用手绘的圆形徽章（assets/magic/p-*.jpg）；图还没到位时退回线条图标
let painted = false;
{ const t = new Image(); t.onload = () => { painted = true; }; t.src = '../../assets/magic/p-fire.jpg'; }
const svg = (p, size = 34) => (painted
  ? `<img class="pi" src="../../assets/magic/p-${p.k}.jpg" width="${size}" height="${size}" alt="" style="--pc:${p.c}">`
  : `<svg viewBox="0 0 40 40" width="${size}" height="${size}" style="--pc:${p.c};filter:drop-shadow(0 0 5px ${p.c})">${ICON[p.k]}</svg>`);

const css = `
.pi { display: block; border-radius: 50%; box-shadow: 0 4px 8px rgba(0,0,0,.6); transition: box-shadow .15s; }
@media (hover: hover) { .pm button:hover .pi { box-shadow: 0 0 0 2px #f6cf5a, 0 0 18px 2px var(--pc), 0 4px 8px rgba(0,0,0,.6); } }
.fx-ico .pi { box-shadow: 0 0 16px 2px var(--pc), 0 4px 8px rgba(0,0,0,.6); }
.pm { position: fixed; z-index: 80; padding: 18px 20px 14px; display: grid; grid-template-columns: repeat(4, 84px); gap: 8px 4px; color: #f3e6cf;
  border: 0; border-style: solid; border-image: url(../../assets/hp/ui-plank.webp) 44 74 50 74 fill / 16px 26px 18px 26px / 2px 4px stretch;
  filter: drop-shadow(0 14px 18px rgba(0,0,0,.55)); user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;
  animation: pm-in .18s cubic-bezier(.2,1.4,.4,1); transform-origin: var(--ox, 50%) var(--oy, 0); }
@keyframes pm-in { from { opacity: 0; transform: scale(.8); } }
/* 收起：缩回头像那边、淡出 */
.pm.out { animation: pm-out .12s cubic-bezier(.4,0,1,1) forwards; pointer-events: none; }
@keyframes pm-out { to { opacity: 0; transform: scale(.88); } }
/* 图标跟着面板一个个弹出来 */
@keyframes pm-btn { from { opacity: 0; transform: translateY(8px) scale(.85); } }
@media (prefers-reduced-motion: reduce) {
  .pm, .pm button { animation: pm-fade .12s ease-out both !important; }
  .pm.out { animation: pm-fade-out .1s ease-in forwards !important; }
}
@keyframes pm-fade { from { opacity: 0; } }
@keyframes pm-fade-out { to { opacity: 0; } }
.pm button { all: unset; cursor: var(--cur-hot); display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 6px 0 4px; border-radius: 6px;
  font: 900 12px var(--title, serif); letter-spacing: .04em; color: #f6e3b4; text-shadow: 0 2px 0 rgba(0,0,0,.7); white-space: nowrap; transition: transform .16s cubic-bezier(.2,1.5,.4,1);
  touch-action: manipulation; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none;
  animation: pm-btn .22s cubic-bezier(.2,1.4,.4,1) both; animation-delay: calc(var(--k, 0) * 18ms + 40ms); }
@media (hover: hover) { .pm button:hover { transform: translateY(-3px) scale(1.06); color: #ffe9a8; } }
.pm button:active, .pm button.down { transform: scale(.9); transition-duration: .05s; }
.pm button:focus-visible { outline: 2px solid #f6cf5a; outline-offset: 2px; }
.pm.solo { grid-template-columns: 110px; }
@media (max-width: 420px) { .pm { grid-template-columns: repeat(4, 74px); padding: 14px 14px 10px; } .pm .pi { width: 50px; height: 50px; } }
/* 道具的一句话：一小片撕边羊皮纸（类名别和施咒时念出来的 .fx-say 撞上） */
.fx-quip { padding: 5px 16px 7px; color: #3a2210; font: 700 14px var(--hand, serif); letter-spacing: .03em; white-space: nowrap;
  background: url(../../assets/hp/ui-scrap.webp) center / 100% 100% no-repeat; filter: drop-shadow(0 4px 6px rgba(0,0,0,.55)); }
.fx-ico { width: 44px; height: 44px; }
.fx-zap { left: 0 !important; top: 0 !important; width: 100vw; height: 100vh; }
.fx-white { left: 0 !important; top: 0 !important; width: 100vw; height: 100vh; background: #fff; }
.pp-hero { position: absolute; border-radius: 6px; will-change: transform; }
.pp-hero .pp-face { position: absolute; inset: 0; overflow: hidden; border-radius: 6px; border: 3px solid #d6b46a; background: #12161a; box-shadow: 0 0 0 2px #1a0f06, 0 10px 18px rgba(0,0,0,.55); }
.pp-hero .pp-face img { display: block; width: 100%; height: 100%; object-fit: cover; }
.pp-hero .pp-halo { position: absolute; inset: -40%; border-radius: 50%; background: radial-gradient(closest-side, var(--hc, rgba(255, 220, 150, .75)), transparent 70%); opacity: 0; }
.pp-hero .pp-over { position: absolute; inset: 0; border-radius: 6px; background: center / cover no-repeat; opacity: 0; pointer-events: none; }
.pp-hero .pp-hold { position: absolute; background: center / contain no-repeat; }
.pp-spr { position: absolute; background: center / contain no-repeat; }
.pp-ember { position: absolute; border-radius: 50%; background: radial-gradient(closest-side, #fff8d8, var(--c, #ff8a2a) 55%, transparent); }
.pp-streak { position: absolute; height: 6px; border-radius: 99px; transform-origin: 0 50%; background: linear-gradient(90deg, transparent, rgba(225, 245, 255, .9) 40%, #fff 60%, transparent); }
.pp-dim { left: 0 !important; top: 0 !important; width: 100vw; height: 100vh; background: #0b0a1a; }
`;
let styled = false;
function style() {
  if (styled) return;
  styled = true;
  const s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);
}

let menu = null;
// 点着同一个头像收起菜单：按下时就关了，紧跟着的那次 click 不再重新打开
let shutBy = null, shutAt = 0;
export function closePropMenu() {
  const m = menu;
  menu = null;
  if (!m) return;
  m.classList.add('out');
  setTimeout(() => m.remove(), 130);
}
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu) closePropMenu(); });
// only = 'all' 时只列出对全桌的道具（点自己的头像）
export function openPropMenu(anchor, onPick, only) {
  style();
  if (shutBy === anchor && Date.now() - shutAt < 600) { shutBy = null; return; }
  closePropMenu();
  const list = PROPS.filter((p) => (only === 'all' ? p.all : true));
  menu = document.createElement('div');
  menu.className = 'pm';
  if (only === 'all') menu.classList.add('solo');
  menu.innerHTML = list.map((p, k) => `<button data-k="${p.k}" style="--k:${k}">${svg(p, 58)}<span>${p.label}</span></button>`).join('');
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  const w = menu.offsetWidth, h = menu.offsetHeight;
  let y = r.bottom + 8;
  if (y + h > innerHeight - 8) y = r.top - h - 8;
  menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
  menu.style.top = Math.max(8, y) + 'px';
  // 从头像那一侧展开
  menu.style.setProperty('--ox', `${Math.max(0, Math.min(w, r.left + r.width / 2 - parseFloat(menu.style.left)))}px`);
  menu.style.setProperty('--oy', y < r.top ? '100%' : '0');
  menu.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    closePropMenu();
    onPick(b.dataset.k);
  };
  const mine = menu;
  const outside = (e) => {
    if (menu !== mine) { document.removeEventListener('pointerdown', outside); return; }
    if (mine.contains(e.target)) return;
    document.removeEventListener('pointerdown', outside);
    if (anchor.contains(e.target)) { shutBy = anchor; shutAt = Date.now(); }
    closePropMenu();
  };
  setTimeout(() => document.addEventListener('pointerdown', outside), 0);
}

const rand = (a, b) => a + Math.random() * (b - a);
const later = (ms, fn) => setTimeout(fn, ms);
const flag = (el, cls, ms) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); later(ms, () => el.classList.remove(cls)); };

function say(at, text, hold = 1500) {
  const el = node('fx-quip', { x: at.x, y: at.y - 46 }, text);
  el.animate([
    { transform: T(0, 10, 'scale(.5)'), opacity: 0 },
    { transform: T(0, 0, 'scale(1.08)'), opacity: 1, offset: .12 },
    { transform: T(0, 0, 'scale(1)'), opacity: 1, offset: .2 },
    { transform: T(0, -4), opacity: 1, offset: .85 },
    { transform: T(0, -18), opacity: 0 },
  ], { duration: hold, easing: 'ease-out' }).onfinish = () => el.remove();
}
function flyIcon(p, from, to, dur, onEnd, arc = 70) {
  const el = node('fx-ico', from, svg(p, 44));
  const dx = to.x - from.x, dy = to.y - from.y;
  el.animate([
    { transform: T(0, 0, 'scale(.5)'), opacity: 0 },
    { transform: T(dx * .5, dy * .5 - arc, 'scale(1.15)'), opacity: 1, offset: .5 },
    { transform: T(dx, dy, 'scale(1)'), opacity: 1 },
  ], { duration: dur, easing: 'cubic-bezier(.3,.1,.5,1)', fill: 'forwards' }).onfinish = () => { el.remove(); onEnd?.(); };
}
const PF = (n) => `url(../../assets/hp/pf-${n}.webp)`;
let warmed = false;
function warmProps() {
  if (warmed) return; warmed = true;
  for (const n of ['fireball', 'bolt', 'wind', 'heart', 'shard', 'boom', 'mug', 'rose', 'hat', 'ice', 'soot', 'lips']) { const im = new Image(); im.src = `../../assets/hp/pf-${n}.webp`; im.decode?.().catch(() => {}); }
}
const spr = (name, at, w, extra = '') => node('pp-spr', at, '', `width:${w}px;height:${w}px;background-image:${PF(name)};${extra}`);
const ember = (at, c, big = 1) => {
  const s = rand(8, 16) * big;
  const e = node('pp-ember', at, '', `--c:${c};width:${s}px;height:${s}px`);
  e.animate([{ transform: T(0, 0, 'scale(1)'), opacity: .95 }, { transform: T(rand(-30, 30), rand(-40, 10), 'scale(.2)'), opacity: 0 }], { duration: rand(420, 700), easing: 'ease-out' }).onfinish = () => e.remove();
};

// 人物从自己的画框里跳出来：复制一份肖像浮在特效层上，原来那张先藏起来，演完放回去
function hero(el) {
  const img = el?.querySelector('.av img') || el?.querySelector('img');
  if (!img || !img.getBoundingClientRect().width) return null;
  const box = (img.closest('.av') || img).getBoundingClientRect();
  const at = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  const s = Math.max(box.width, 40);
  const h = node('pp-hero', at, `<i class="pp-halo"></i><span class="pp-face"><img src="${img.currentSrc || img.src}" alt=""></span><i class="pp-over"></i>`, `width:${s}px;height:${s}px`);
  h.style.transform = T(0, 0);
  img.style.visibility = 'hidden';
  let pos = { x: 0, y: 0, k: 1, r: 0 };
  // 靠屏幕上沿的座位：跳出来时往下落一点，整个人留在画面里
  const cy = (q) => Math.max(q.y, s * q.k / 2 + 46 - at.y);
  const tf = (q) => T(q.x, cy(q), `scale(${q.k}) rotate(${q.r}deg)`);
  return {
    el: h, at, s,
    // 依次走过几个姿势：{x, y, k, r, t(毫秒), arc(弧高), e(缓动)}
    go(steps) {
      const kf = [{ transform: tf(pos), offset: 0 }];
      const total = steps.reduce((a, q) => a + q.t, 0);
      let acc = 0;
      for (const q of steps) {
        const nx = { x: q.x ?? pos.x, y: q.y ?? pos.y, k: q.k ?? pos.k, r: q.r ?? pos.r };
        if (q.arc) kf.push({ transform: tf({ x: (pos.x + nx.x) / 2, y: (pos.y + nx.y) / 2 - q.arc, k: (pos.k + nx.k) / 2 + .1, r: (pos.r + nx.r) / 2 }), offset: (acc + q.t / 2) / total });
        acc += q.t;
        kf.push({ transform: tf(nx), offset: acc / total, easing: q.e || 'cubic-bezier(.3,.7,.3,1)' });
        pos = nx;
      }
      return h.animate(kf, { duration: total, fill: 'forwards' }).finished.catch(() => {});
    },
    glow(c, on = 1, ms = 300) { const g = h.querySelector('.pp-halo'); g.style.setProperty('--hc', c); g.animate([{ opacity: +getComputedStyle(g).opacity }, { opacity: on }], { duration: ms, fill: 'forwards' }); },
    over(bg, kf, ms) { const o = h.querySelector('.pp-over'); o.style.background = bg; return o.animate(kf, { duration: ms, fill: 'forwards' }); },
    hold(name, w, x, y, r = 0) { const k = document.createElement('i'); k.className = 'pp-hold'; k.style.cssText = `width:${w}px;height:${w}px;left:${x}px;top:${y}px;background-image:${PF(name)};transform:rotate(${r}deg)`; h.appendChild(k); return k; },
    // 演完回到画框
    home(ms = 420) { return this.go([{ x: 0, y: 0, k: 1, r: 0, t: ms, arc: Math.hypot(pos.x, pos.y) > 30 ? 40 : 0 }]).then(() => this.done()); },
    done() { img.style.visibility = ''; h.remove(); },
    get pos() { return { x: at.x + pos.x, y: at.y + cy(pos) }; },
    get k() { return pos.k; },
  };
}
// 落雷：屏幕一暗，一道闪电从天上劈到这个人头上，连闪两下
function strike(to) {
  const dim = node('pp-dim', { x: 0, y: 0 });
  dim.animate([{ opacity: 0 }, { opacity: .5, offset: .15 }, { opacity: .5, offset: .6 }, { opacity: 0 }], { duration: 900 }).onfinish = () => dim.remove();
  const h = Math.max(160, to.y);
  const b = node('pp-spr', { x: to.x, y: to.y - h / 2 }, '', `width:${h * .45}px;height:${h}px;background-image:${PF('bolt')};background-size:100% 100%;transform-origin:50% 0`);
  b.animate([
    { transform: T(0, 0, 'scaleY(0)'), opacity: 1 },
    { transform: T(0, 0, 'scaleY(1)'), opacity: 1, offset: .12 },
    { opacity: .15, offset: .26 }, { opacity: 1, offset: .38 }, { opacity: .2, offset: .55 }, { opacity: .9, offset: .66 },
    { transform: T(0, 0, 'scaleY(1)'), opacity: 0 },
  ], { duration: 620, easing: 'linear' }).onfinish = () => b.remove();
  const w = node('fx-white', { x: 0, y: 0 });
  w.animate([{ opacity: .5 }, { opacity: 0 }], { duration: 240 }).onfinish = () => w.remove();
}
function hearts(at, n = 7, spread = 40) {
  for (let i = 0; i < n; i++) {
    const s = rand(18, 34);
    const e = spr('heart', { x: at.x + rand(-spread, spread) * .5, y: at.y }, s);
    e.animate([{ transform: T(0, 0, 'scale(.2)'), opacity: 0 }, { transform: T(rand(-spread, spread) * .6, -24, 'scale(1.1)'), opacity: 1, offset: .25 }, { transform: T(rand(-spread, spread), rand(-90, -130), `scale(.7) rotate(${rand(-30, 30)}deg)`), opacity: 0 }], { duration: rand(900, 1300), delay: i * 60, easing: 'ease-out', fill: 'backwards' }).onfinish = () => e.remove();
  }
}
function steam(at) {
  for (let i = 0; i < 4; i++) {
    const s = rand(14, 22);
    const e = node('pp-ember', at, '', `--c:rgba(255,255,255,.55);width:${s}px;height:${s}px`);
    e.animate([{ transform: T(0, 0, 'scale(.4)'), opacity: 0 }, { transform: T(rand(-6, 6), -20, 'scale(1)'), opacity: .8, offset: .3 }, { transform: T(rand(-14, 14), -60, 'scale(1.6)'), opacity: 0 }], { duration: 900, delay: i * 140, easing: 'ease-out', fill: 'backwards' }).onfinish = () => e.remove();
  }
}
// 有肖像可跳的场景用新演出；找不到肖像就用旧的简单版本
function fancy(p, o, name, from) {
  const A = hero(o.fromEl);
  if (!A) return false;
  const big = innerWidth < 600 ? 1.9 : 2.4;
  // 站在目标靠屏幕中间的一侧，免得跑出屏幕
  const side = (to) => (to.x < innerWidth / 2 ? 1 : -1);
  switch (p.k) {
    case 'kiss': case 'rose': {
      const el = o.toEls[0], B = hero(el);
      if (!B) { A.done(); return false; }
      const sd = side(B.at), dx = B.at.x - A.at.x + sd * B.s * 1.25, dy = B.at.y - A.at.y;
      if (p.k === 'rose') A.hold('rose', A.s * .9, A.s * (sd < 0 ? .55 : -.45), A.s * .1, sd < 0 ? 20 : -20);
      sfx.pick();
      A.go([{ k: big * .9, y: -14, t: 260 }, { x: dx, y: dy, k: big * .8, r: -sd * 8, t: 620, arc: 70 }, { x: dx - sd * 10, r: -sd * 16, t: 220 }]).then(() => {
        B.glow('rgba(255, 140, 180, .8)', 1);
        B.go([{ k: big * .85, r: sd * 6, t: 260 }, { r: -sd * 4, t: 200 }, { r: 0, t: 200 }]);
        sfx.heal();
        hearts({ x: (A.pos.x + B.pos.x) / 2, y: B.pos.y - 10 }, p.k === 'rose' ? 9 : 7);
        if (p.k === 'kiss') { const l = spr('lips', { x: B.at.x + sd * B.s * .25, y: B.at.y + B.s * .05 }, B.s * .7); l.animate([{ transform: T(0, 0, 'scale(1.8)'), opacity: 0 }, { transform: T(0, 0, 'scale(1)'), opacity: 1, offset: .15 }, { transform: T(0, 0, 'scale(1)'), opacity: 1, offset: .75 }, { transform: T(0, -10, 'scale(1)'), opacity: 0 }], { duration: 1500 }).onfinish = () => l.remove(); }
        else { A.el.querySelector('.pp-hold')?.remove(); B.hold('rose', B.s * .9, B.s * (sd < 0 ? -.45 : .55), B.s * .1, sd < 0 ? -20 : 20); }
        say(B.at, p.k === 'kiss' ? `${name} 行了个吻手礼` : `${name} 献上一朵玫瑰`, 1900);
        later(950, () => { A.home(520); B.glow('rgba(255, 140, 180, .8)', 0); B.home(380); });
      });
      return true;
    }
    case 'bow': {
      sfx.pick();
      const hat = A.hold('hat', A.s * 1.05, -A.s * .02, -A.s * .72);
      A.go([{ k: big * .9, y: -20, t: 260 }, { k: big * .9, y: -8, r: 0, t: 160 }]).then(() => {
        // 鞠躬：往前一低头，帽子抛起来转一圈再落回头上
        A.el.animate([{ translate: '0 0', scale: '1 1' }, { translate: '0 12px', scale: '1 .86', offset: .4 }, { translate: '0 12px', scale: '1 .86', offset: .6 }, { translate: '0 0', scale: '1 1' }], { duration: 700, easing: 'ease-in-out' });
        hat.animate([{ transform: 'translate(0, 0) rotate(0)' }, { transform: `translate(0, ${-A.s * 1.2}px) rotate(200deg)`, offset: .5 }, { transform: 'translate(0, 0) rotate(360deg)' }], { duration: 800, easing: 'ease-in-out' });
        o.toEls.forEach((el) => { rise(mid(el), p.c, 8); say(mid(el), `${name} 向你脱帽致意`, 1900); });
        later(1050, () => A.home());
      });
      return true;
    }
    case 'coffee': {
      // 请客的人端着咖啡跳到桌子中间举杯，每个人从画框里探出来接一杯、喝一口
      const c = o.sceneEl ? mid(o.sceneEl) : { x: innerWidth / 2, y: innerHeight / 2 };
      const mug = A.hold('mug', A.s * .85, A.s * .7, A.s * .3);
      sfx.pick(); say(from, `${name} 请全桌喝咖啡`, 2200);
      A.go([{ k: big, y: -16, t: 260 }, { x: c.x - A.at.x, y: c.y - A.at.y, k: big * 1.05, t: 620, arc: 80 }]).then(() => {
        mug.animate([{ transform: 'rotate(0)' }, { transform: 'translate(0, -10px) rotate(-18deg)', offset: .4 }, { transform: 'rotate(0)' }], { duration: 520 });
        sfx.stone();
        o.toEls.forEach((el, n) => later(120 + n * 160, () => {
          const B = hero(el);
          const to = B ? B.at : mid(el);
          const m = spr('mug', A.pos, 46);
          m.animate([{ transform: T(0, 0, 'scale(.6)') }, { transform: T((to.x - A.pos.x) / 2, (to.y - A.pos.y) / 2 - 60, 'scale(1) rotate(-200deg)'), offset: .5 }, { transform: T(to.x - A.pos.x, to.y - A.pos.y, 'scale(.8) rotate(-360deg)') }], { duration: 520, easing: 'cubic-bezier(.3,.1,.5,1)', fill: 'forwards' }).onfinish = () => {
            m.remove();
            if (!B) { rise(to, '#f3e6cf', 6); say(to, '咖啡 +1', 1500); return; }
            const cup = B.hold('mug', B.s * .8, B.s * .72, B.s * .32);
            B.go([{ k: big * .85, y: -10, t: 240 }]).then(() => {
              // 举到嘴边喝一口，人往后一仰
              cup.animate([{ transform: 'rotate(0)' }, { transform: `translate(${-B.s * .38}px, ${-B.s * .12}px) rotate(-42deg)`, offset: .35 }, { transform: `translate(${-B.s * .38}px, ${-B.s * .12}px) rotate(-42deg)`, offset: .7 }, { transform: 'rotate(0)' }], { duration: 1000, easing: 'ease-in-out' });
              B.go([{ r: -6, y: -14, t: 350 }, { t: 300 }, { r: 0, y: -10, t: 350 }]);
              steam({ x: B.pos.x + B.s * .4, y: B.pos.y - B.s * .3 });
              sfx.heal(); say(B.at, '咖啡 +1', 1500);
              later(1150, () => B.home());
            });
          };
        }));
        later(400, () => steam({ x: A.pos.x + A.s * .6, y: A.pos.y - A.s * .2 }));
        later(1500 + o.toEls.length * 160, () => A.home(600));
      });
      return true;
    }
    case 'fire': case 'wind': case 'thunder': case 'ice': {
      // 元素：出手的人从画框里探出来一甩手，打中的人被炸出画框、晃两下再缩回去
      A.go([{ k: big * .8, y: -12, t: 220 }, { r: -10, t: 140 }, { r: 8, t: 120 }]).then(() => later(260, () => A.home(360)));
      o.toEls.forEach((el, n) => later(320 + n * 140, () => {
        const to = mid(el);
        const hitB = (fn) => { const B = hero(el); if (B) fn(B); };
        if (p.k === 'fire') {
          sfx.roar();
          const f = spr('fireball', A.pos, 76);
          const dx = to.x - A.pos.x, dy = to.y - A.pos.y, ang = Math.atan2(dy, dx) * 180 / Math.PI;
          const tr = setInterval(() => { const r = f.getBoundingClientRect(); ember({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, '#ff8a2a', 1.1); }, 30);
          f.animate([{ transform: T(0, 0, `rotate(${ang}deg) scale(.5)`) }, { transform: T(dx / 2, dy / 2 - 70, `rotate(${ang}deg) scale(1.1)`), offset: .5 }, { transform: T(dx, dy, `rotate(${ang}deg) scale(1.2)`) }], { duration: 520, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }).onfinish = () => {
            clearInterval(tr); f.remove();
            const bm = spr('boom', to, 150);
            bm.animate([{ transform: T(0, 0, 'scale(.3)'), opacity: 1 }, { transform: T(0, 0, 'scale(1.3)'), opacity: 1, offset: .35 }, { transform: T(0, -10, 'scale(1.6)'), opacity: 0 }], { duration: 600, easing: 'ease-out' }).onfinish = () => bm.remove();
            for (let i = 0; i < 14; i++) ember(to, i % 2 ? '#ff7a2a' : '#ffd36a', 1.4);
            sfx.big(); shake(o.sceneEl, 6, 260);
            hitB((B) => { B.over('radial-gradient(ellipse at 50% 60%, rgba(40, 24, 14, .75), rgba(20, 12, 8, .35) 70%)', [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], 1500);
              later(200, () => { const sm = spr('soot', { x: B.pos.x, y: B.pos.y - B.s * B.k * .45 }, B.s * B.k * .6); sm.animate([{ transform: T(0, 10, 'scale(.5)'), opacity: 0 }, { transform: T(0, -10, 'scale(1)'), opacity: .9, offset: .3 }, { transform: T(6, -50, 'scale(1.3)'), opacity: 0 }], { duration: 1200, easing: 'ease-out' }).onfinish = () => sm.remove(); }); B.go([{ k: big * .8, y: -26, r: 10, t: 200, e: 'cubic-bezier(.2,1.4,.4,1)' }, { r: -8, t: 140 }, { r: 5, t: 140 }, { r: 0, t: 400 }]).then(() => B.home(380)); });
            say(to, `${name} 丢来一个火球`);
          };
        } else if (p.k === 'wind') {
          sfx.cast();
          for (let k = 0; k < 4; k++) later(k * 70, () => {
            const a0 = { x: A.pos.x, y: A.pos.y + rand(-20, 20) }, len = Math.hypot(to.x - a0.x, to.y - a0.y), ang = Math.atan2(to.y - a0.y, to.x - a0.x) * 180 / Math.PI;
            const st = node('pp-streak', a0, '', `width:${len}px`);
            st.animate([{ transform: `translateY(-50%) rotate(${ang}deg) scaleX(0)`, opacity: 1 }, { transform: `translateY(-50%) rotate(${ang}deg) scaleX(1)`, opacity: .9, offset: .5 }, { transform: `translateY(-50%) rotate(${ang}deg) translateX(${len * .4}px) scaleX(.4)`, opacity: 0 }], { duration: 480, easing: 'ease-out' }).onfinish = () => st.remove();
          });
          later(300, () => {
            const tw = spr('wind', { x: to.x, y: to.y - 30 }, 150);
            tw.animate([{ transform: T(0, 30, 'scale(.3, .2)'), opacity: 0 }, { transform: T(-8, 0, 'scale(1, 1)'), opacity: .95, offset: .2 }, { transform: T(8, -4, 'scale(-1, 1.05)'), opacity: .95, offset: .45 }, { transform: T(-6, -8, 'scale(1, 1.08)'), opacity: .9, offset: .7 }, { transform: T(0, -40, 'scale(-.8, 1.2)'), opacity: 0 }], { duration: 1200, easing: 'linear' }).onfinish = () => tw.remove();
            for (let i = 0; i < 8; i++) { const lf = node('pp-ember', to, '', '--c:#8fd070;width:9px;height:9px'); const a = rand(0, 6.28); lf.animate([{ transform: T(Math.cos(a) * 30, 20, 'scale(.6)'), opacity: 0 }, { transform: T(Math.cos(a + 2) * 50, -20, 'scale(1)'), opacity: 1, offset: .4 }, { transform: T(Math.cos(a + 4) * 30, -80, 'scale(.5)'), opacity: 0 }], { duration: 1000, delay: i * 60, fill: 'backwards' }).onfinish = () => lf.remove(); }
            sfx.hit();
            hitB((B) => B.go([{ k: big * .75, y: -40, r: 360, t: 520, e: 'ease-in-out' }, { r: 720, y: -50, t: 420, e: 'ease-in-out' }, { r: 720, y: 0, t: 260, e: 'cubic-bezier(.5,0,.7,1.4)' }]).then(() => { B.el.style.transform = T(0, 0, `scale(${big * .75}) rotate(0deg)`); B.home(300); }));
            say(to, `${name} 刮来一阵旋风`);
          });
        } else if (p.k === 'thunder') {
          strike(to); later(230, () => strike({ x: to.x + rand(-10, 10), y: to.y }));
          sfx.big(); sfx.zap(); shake(o.sceneEl, 8, 320);
          for (let i = 0; i < 12; i++) ember(to, '#ffe56a', .9);
          hitB((B) => { B.glow('rgba(255, 236, 120, .9)', 1, 80); const j = []; for (let i = 0; i < 10; i++) j.push({ x: rand(-7, 7), y: -20 + rand(-6, 6), t: 50 }); B.go([{ k: big * .8, y: -20, t: 140 }, ...j, { x: 0, y: -16, t: 120 }]).then(() => { B.glow('rgba(255, 236, 120, .9)', 0, 200); B.home(380); }); });
          say(to, `${name} 召来一道落雷`);
        } else {
          sfx.cast();
          for (let k = 0; k < 3; k++) later(k * 90, () => {
            const t2 = { x: to.x + rand(-14, 14), y: to.y + rand(-10, 10) }, dx = t2.x - A.pos.x, dy = t2.y - A.pos.y, ang = Math.atan2(dy, dx) * 180 / Math.PI;
            const sh = spr('shard', A.pos, 64);
            sh.animate([{ transform: T(0, 0, `rotate(${ang}deg) scale(.6)`) }, { transform: T(dx, dy, `rotate(${ang}deg) scale(1)`) }], { duration: 340, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' }).onfinish = () => sh.remove();
          });
          later(360, () => {
            sfx.freeze();
            hitB((B) => {
              B.go([{ k: big * .8, y: -16, t: 160, e: 'cubic-bezier(.2,1.4,.4,1)' }]);
              const ice = spr('ice', B.pos, B.s * B.k * 1.18);
              ice.animate([{ transform: T(0, 0, 'scale(1.4)'), opacity: 0 }, { transform: T(0, 0, 'scale(1)'), opacity: .88, offset: .12 }, { transform: T(0, 0, 'scale(1)'), opacity: .88, offset: .75 }, { transform: T(3, 0, 'scale(1.02)'), opacity: .88, offset: .8 }, { transform: T(-3, 0, 'scale(1.02)'), opacity: .88, offset: .85 }, { transform: T(0, 0, 'scale(1.15)'), opacity: 0 }], { duration: 1600 }).onfinish = () => ice.remove();
              later(1350, () => {
                sfx.stone();
                for (let i = 0; i < 8; i++) { const a = rand(0, 6.28), d = rand(50, 100); const pc = spr('shard', B.pos, 30); pc.animate([{ transform: T(0, 0, `rotate(${a * 57}deg)`), opacity: 1 }, { transform: T(Math.cos(a) * d, Math.sin(a) * d + 40, `rotate(${a * 57 + 180}deg)`), opacity: 0 }], { duration: 600, easing: 'cubic-bezier(.2,.6,.5,1)' }).onfinish = () => pc.remove(); }
                B.home(380);
              });
            });
            say(to, `${name} 把你冻住了`);
          });
        }
      }));
      return true;
    }
  }
  A.done();
  return false;
}

// o: { kind, fromEl, toEls: [el...], sceneEl, fromName }
export function playProp(o) {
  style();
  warmProps();
  const p = PROPS.find((x) => x.k === o.kind);
  if (!p || !o.toEls.length) return;
  const from = o.fromEl ? mid(o.fromEl) : { x: innerWidth / 2, y: innerHeight };
  const name = o.fromName || '';
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches && fancy(p, o, name, from)) return;
  o.toEls.forEach((el, n) => later(n * 140, () => {
    const to = mid(el);
    switch (p.k) {
      case 'fire':
        sfx.cast();
        bolt(from, to, p.c, 'meteor', 420, () => { burst(to, p.c, 20, 1.4); shake(el, 9); sfx.big(); say(to, `${name} 丢来一个火球`); });
        break;
      case 'wind':
        sfx.cast();
        for (let k = 0; k < 3; k++) later(k * 110, () => bolt(from, { x: to.x + rand(-18, 18), y: to.y + rand(-12, 12) }, p.c, 'blade', 380, k === 2 ? () => { burst(to, p.c, 12, 1); shake(el, 6); sfx.hit(); say(to, `${name} 刮来一阵旋风`); } : null));
        break;
      case 'thunder':
        strike(to); sfx.big(); burst(to, p.c, 22, 1.5); shake(o.sceneEl, 8, 320); shake(el, 10);
        say(to, `${name} 召来一道落雷`);
        break;
      case 'ice':
        sfx.cast();
        for (let k = 0; k < 3; k++) later(k * 90, () => bolt(from, { x: to.x + rand(-14, 14), y: to.y + rand(-10, 10) }, p.c, 'shard', 340, k === 2 ? () => { burst(to, p.c, 16, 1.1); sfx.stone(); say(to, `${name} 把你冻住了`); } : null));
        break;
      case 'kiss':
        flyIcon(p, from, to, 700, () => { rise(to, p.c, 12); sfx.heal(); say(to, `${name} 行了个吻手礼`, 1900); });
        break;
      case 'rose':
        flyIcon(p, from, to, 700, () => { burst(to, '#ff8fb0', 14, .9); rise(to, p.c, 10); sfx.heal(); say(to, `${name} 献上一朵玫瑰`, 1900); });
        break;
      case 'bow': {
        const hat = node('fx-ico', from, svg(p, 44));
        hat.animate([{ transform: T(0, 0, 'rotate(0)') }, { transform: T(0, -70, 'rotate(200deg)'), offset: .5 }, { transform: T(0, 0, 'rotate(360deg)') }], { duration: 800, easing: 'ease-in-out' }).onfinish = () => hat.remove();
        sfx.pick();
        later(300, () => { rise(to, p.c, 8); say(to, `${name} 向你脱帽致意`, 1900); });
        break;
      }
      case 'coffee':
        flyIcon(p, from, to, 650, () => { rise({ x: to.x, y: to.y - 10 }, '#f3e6cf', 6); sfx.stone(); say(to, '咖啡 +1', 1500); }, 90);
        break;
    }
  }));
  if (p.k === 'coffee') { sfx.pick(); say(from, `${name} 请全桌喝咖啡`, 2200); }
}
