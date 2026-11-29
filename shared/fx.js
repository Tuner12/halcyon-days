// 互动道具：点别人的头像，选一个道具扔过去。所有人都能看到动画。

export const PROPS = [
  { k: 'tea', label: '倒茶', icon: '🫖' },
  { k: 'water', label: '泼水', icon: '🪣' },
  { k: 'flower', label: '送花', icon: '🌹' },
  { k: 'egg', label: '扔鸡蛋', icon: '🥚' },
  { k: 'like', label: '点赞', icon: '👍' },
  { k: 'bomb', label: '炸弹', icon: '💣' },
];

const css = `
.fx-menu { position: fixed; z-index: 60; background: #fff; border: 1px solid #d8d0c2; border-radius: 10px; padding: 6px; display: grid; grid-template-columns: repeat(3, 64px); gap: 4px; box-shadow: 0 6px 20px rgba(0,0,0,.18); }
.fx-menu button { all: unset; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 0; border-radius: 8px; font-size: 12px; color: #3a332b; }
.fx-menu button span { font-size: 24px; line-height: 1; }
.fx-menu button:hover { background: #f1ece3; }
.fx-fly { position: fixed; z-index: 61; font-size: 34px; line-height: 1; pointer-events: none; left: 0; top: 0; }
.fx-bit { position: fixed; z-index: 61; pointer-events: none; left: 0; top: 0; }
.fx-wet { animation: fx-wet 1.6s; }
@keyframes fx-wet { 0%, 60% { box-shadow: inset 0 0 0 999px rgba(80,150,230,.28); } }
.fx-shake { animation: fx-shake .5s; }
@keyframes fx-shake { 20% { transform: translate(-5px, 2px); } 40% { transform: translate(5px, -2px); } 60% { transform: translate(-3px, 1px); } 80% { transform: translate(2px, 0); } }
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
export function closePropMenu() { menu?.remove(); menu = null; }
export function openPropMenu(anchor, onPick) {
  style();
  closePropMenu();
  menu = document.createElement('div');
  menu.className = 'fx-menu';
  menu.innerHTML = PROPS.map((p) => `<button data-k="${p.k}"><span>${p.icon}</span>${p.label}</button>`).join('');
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  const w = menu.offsetWidth, h = menu.offsetHeight;
  let x = r.left + r.width / 2 - w / 2, y = r.bottom + 6;
  if (y + h > innerHeight - 8) y = r.top - h - 6;
  menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + 'px';
  menu.style.top = Math.max(8, y) + 'px';
  menu.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    closePropMenu();
    onPick(b.dataset.k);
  };
  setTimeout(() => document.addEventListener('pointerdown', (e) => { if (menu && !menu.contains(e.target)) closePropMenu(); }, { once: true }), 0);
}

const center = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, r };
};
function bit(html, x, y, extra = '') {
  const d = document.createElement('div');
  d.className = 'fx-bit';
  d.style.cssText = extra;
  d.innerHTML = html;
  d.style.transform = `translate(${x}px, ${y}px)`;
  document.body.appendChild(d);
  return d;
}
const rand = (a, b) => a + Math.random() * (b - a);

// 从 fromEl 飞到 toEl，然后播放命中效果
export function playProp(fromEl, toEl, kind) {
  style();
  if (!toEl) return;
  const p = PROPS.find((x) => x.k === kind);
  if (!p) return;
  const b = center(toEl);
  const a = fromEl ? center(fromEl) : { x: b.x, y: innerHeight + 40 };
  const fly = document.createElement('div');
  fly.className = 'fx-fly';
  fly.textContent = p.icon;
  document.body.appendChild(fly);
  const s = 17; // 半个图标
  const endY = kind === 'tea' ? b.r.top - 10 : b.y;
  const midX = (a.x + b.x) / 2, midY = Math.min(a.y, endY) - 90;
  const spin = kind === 'egg' || kind === 'bomb' ? 540 : 0;
  const anim = fly.animate([
    { transform: `translate(${a.x - s}px, ${a.y - s}px) rotate(0deg) scale(.7)` },
    { transform: `translate(${midX - s}px, ${midY - s}px) rotate(${spin / 2}deg) scale(1.1)`, offset: .5 },
    { transform: `translate(${b.x - s}px, ${endY - s}px) rotate(${spin}deg) scale(1)` },
  ], { duration: 650, easing: 'cubic-bezier(.3,.1,.4,1)', fill: 'forwards' });
  anim.onfinish = () => hit[kind](fly, b, toEl);
}

const fade = (el, delay = 600, dur = 400) => el.animate([{ opacity: 1 }, { opacity: 0 }], { delay, duration: dur, fill: 'forwards' }).onfinish = () => el.remove();
const shake = (el) => { el.classList.remove('fx-shake'); void el.offsetWidth; el.classList.add('fx-shake'); setTimeout(() => el.classList.remove('fx-shake'), 600); };

const hit = {
  water(fly, b, el) {
    fly.animate([{ transform: fly.style.transform || getComputedStyle(fly).transform }, { transform: `translate(${b.x - 17}px, ${b.y - 30}px) rotate(-120deg)` }], { duration: 180, fill: 'forwards' });
    fade(fly, 200, 300);
    for (let i = 0; i < 18; i++) {
      const d = bit('', b.x, b.y - 20, `width:${rand(6, 12)}px;height:${rand(8, 16)}px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#4b9be0;opacity:.85`);
      const dx = rand(-70, 70), dy = rand(10, 70);
      d.animate([{ transform: `translate(${b.x}px, ${b.y - 20}px)` }, { transform: `translate(${b.x + dx}px, ${b.y + dy}px)` }], { duration: 520, easing: 'cubic-bezier(.2,.6,.5,1)', fill: 'forwards' });
      fade(d, 450, 300);
    }
    el.classList.remove('fx-wet'); void el.offsetWidth; el.classList.add('fx-wet');
    setTimeout(() => el.classList.remove('fx-wet'), 1700);
  },
  tea(fly, b) {
    const x = b.x - 17, y = b.r.top - 27;
    fly.animate([{ transform: `translate(${x}px, ${y}px) rotate(0)` }, { transform: `translate(${x}px, ${y}px) rotate(-55deg)` }], { duration: 300, fill: 'forwards' });
    const cup = bit('🍵', b.x - 14, b.r.top + 22, 'font-size:28px');
    cup.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'forwards' });
    const stream = bit('', b.x - 22, b.r.top - 6, 'width:4px;height:0;background:#b5793a;border-radius:2px;transform-origin:top');
    stream.style.transform = `translate(${b.x - 22}px, ${b.r.top - 6}px)`;
    stream.animate([{ height: '0px' }, { height: '30px' }, { height: '30px' }, { height: '0px', marginTop: '30px' }], { delay: 280, duration: 1100, fill: 'forwards' });
    for (let i = 0; i < 3; i++) {
      const sm = bit('', b.x - 10 + i * 6, b.r.top + 18, 'width:4px;height:14px;border-radius:4px;background:rgba(150,150,150,.5)');
      sm.animate([{ opacity: 0, transform: `translate(${b.x - 10 + i * 6}px, ${b.r.top + 18}px)` }, { opacity: 1, offset: .3 }, { opacity: 0, transform: `translate(${b.x - 10 + i * 6}px, ${b.r.top - 6}px)` }], { delay: 900 + i * 150, duration: 900, fill: 'forwards' });
      setTimeout(() => sm.remove(), 2100);
    }
    fade(fly, 1300, 300);
    fade(cup, 1900, 400);
    setTimeout(() => stream.remove(), 1500);
  },
  flower(fly, b) {
    fly.animate([{ transform: `translate(${b.x - 17}px, ${b.y - 17}px) scale(1)` }, { transform: `translate(${b.x - 17}px, ${b.y - 17}px) scale(1.6)` }], { duration: 300, fill: 'forwards' });
    fade(fly, 700, 400);
    for (let i = 0; i < 14; i++) {
      const d = bit('', b.x, b.y, `width:9px;height:7px;border-radius:60% 0;background:${i % 2 ? '#e0566b' : '#f08aa0'}`);
      const ang = rand(0, Math.PI * 2), r = rand(30, 80);
      d.animate([{ transform: `translate(${b.x}px, ${b.y}px) rotate(0)` }, { transform: `translate(${b.x + Math.cos(ang) * r}px, ${b.y + Math.sin(ang) * r + 30}px) rotate(${rand(-300, 300)}deg)` }], { duration: 1000, easing: 'ease-out', fill: 'forwards' });
      fade(d, 700, 400);
    }
  },
  egg(fly, b, el) {
    fly.remove();
    const d = bit('🍳', b.x - 20, b.y - 20, 'font-size:40px');
    d.animate([{ transform: `translate(${b.x - 20}px, ${b.y - 20}px) scale(.3)` }, { transform: `translate(${b.x - 20}px, ${b.y - 20}px) scale(1.15)`, offset: .4 }, { transform: `translate(${b.x - 20}px, ${b.y - 10}px) scale(1)` }], { duration: 900, fill: 'forwards' });
    fade(d, 1000, 500);
    shake(el);
  },
  like(fly, b) {
    fly.animate([{ transform: `translate(${b.x - 17}px, ${b.y - 17}px) scale(1)` }, { transform: `translate(${b.x - 17}px, ${b.y - 40}px) scale(1.8)` }], { duration: 400, easing: 'cubic-bezier(.2,1.6,.4,1)', fill: 'forwards' });
    fade(fly, 600, 400);
  },
  bomb(fly, b, el) {
    fly.remove();
    const d = bit('💥', b.x - 30, b.y - 30, 'font-size:60px');
    d.animate([{ transform: `translate(${b.x - 30}px, ${b.y - 30}px) scale(.2)` }, { transform: `translate(${b.x - 30}px, ${b.y - 30}px) scale(1.4)` }], { duration: 350, easing: 'ease-out', fill: 'forwards' });
    fade(d, 350, 400);
    shake(el);
  },
};
