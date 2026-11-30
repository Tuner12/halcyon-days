// 盲咒 · 互动道具：朝别人丢元素、行礼、请全桌喝咖啡。只是好玩，不影响对局。
import { sfx } from './sound.js?v=20261130152318';
import { mid, T, node, burst, rise, bolt, shake } from './vfx.js?v=20261130152318';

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
.pm button:hover .pi { box-shadow: 0 0 0 2px #f6cf5a, 0 0 18px 2px var(--pc), 0 4px 8px rgba(0,0,0,.6); }
.fx-ico .pi { box-shadow: 0 0 16px 2px var(--pc), 0 4px 8px rgba(0,0,0,.6); }
.pm { position: fixed; z-index: 80; padding: 14px 12px 10px; display: grid; grid-template-columns: repeat(4, 88px); gap: 10px 4px; color: #f3e6cf;
  border: 3px solid; border-image: linear-gradient(160deg, #e3c47c, #8a6628 45%, #c9a55a 70%, #6b4d1c) 1;
  background: linear-gradient(rgba(44, 50, 54, .96), rgba(20, 24, 27, .98)); box-shadow: 0 0 0 2px #0b0e10, 0 14px 30px rgba(0,0,0,.65);
  animation: pm-in .16s cubic-bezier(.2,1.4,.4,1); }
@keyframes pm-in { from { opacity: 0; transform: scale(.8); } }
.pm button { all: unset; cursor: var(--cur-hot); display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 0 6px; border-radius: 6px;
  font: 900 12px var(--title, serif); letter-spacing: .04em; transition: transform .12s cubic-bezier(.2,1.6,.4,1), background .12s; }
.pm button:hover { background: rgba(255,255,255,.08); transform: translateY(-3px) scale(1.06); }
.pm button:active { transform: scale(.94); }
.pm button { gap: 8px; }
.pm.solo { grid-template-columns: 150px; }
.fx-say { padding: 3px 12px 4px; border-radius: 8px 10px 9px 7px; background: #f3e6cf; color: #2a1a08; font: 900 14px var(--title, serif); white-space: nowrap; box-shadow: 0 0 0 2px #17131a, 0 4px 8px rgba(0,0,0,.5); }
.fx-ico { width: 44px; height: 44px; }
.fx-zap { left: 0 !important; top: 0 !important; width: 100vw; height: 100vh; }
.fx-white { left: 0 !important; top: 0 !important; width: 100vw; height: 100vh; background: #fff; }
.st-burn { animation: st-burn 1.1s ease-out; }
@keyframes st-burn { 0%, 60% { filter: brightness(1.5) sepia(1) saturate(4) hue-rotate(-20deg); } }
.st-frozen { animation: st-frozen 1.5s ease-out; }
@keyframes st-frozen { 0%, 70% { filter: brightness(1.25) sepia(1) saturate(3.500) hue-rotate(160deg); } }
.st-spin { animation: st-spin .8s ease-in-out; }
@keyframes st-spin { 25% { transform: rotate(-5deg) translateX(-6px); } 50% { transform: rotate(4deg) translateX(6px); } 75% { transform: rotate(-3deg); } }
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
// only = 'all' 时只列出对全桌的道具（点自己的头像）
export function openPropMenu(anchor, onPick, only) {
  style();
  closePropMenu();
  const list = PROPS.filter((p) => (only === 'all' ? p.all : true));
  menu = document.createElement('div');
  menu.className = 'pm';
  if (only === 'all') menu.classList.add('solo');
  menu.innerHTML = list.map((p) => `<button data-k="${p.k}">${svg(p, 58)}<span>${p.all && only !== 'all' ? '请喝咖啡' : p.label}</span></button>`).join('');
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  const w = menu.offsetWidth, h = menu.offsetHeight;
  let y = r.bottom + 8;
  if (y + h > innerHeight - 8) y = r.top - h - 8;
  menu.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
  menu.style.top = Math.max(8, y) + 'px';
  menu.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    closePropMenu();
    onPick(b.dataset.k);
  };
  setTimeout(() => document.addEventListener('pointerdown', (e) => { if (menu && !menu.contains(e.target)) closePropMenu(); }, { once: true }), 0);
}

const rand = (a, b) => a + Math.random() * (b - a);
const later = (ms, fn) => setTimeout(fn, ms);
const flag = (el, cls, ms) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); later(ms, () => el.classList.remove(cls)); };

function say(at, text, hold = 1500) {
  const el = node('fx-say', { x: at.x, y: at.y - 46 }, text);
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
function lightning(to) {
  const pts = [];
  let x = to.x + rand(-60, 60);
  const steps = 7;
  for (let i = 0; i <= steps; i++) {
    const y = to.y * (i / steps);
    x += (to.x - x) * (i / steps) * .6 + (i < steps ? rand(-34, 34) : 0);
    pts.push(`${(i === steps ? to.x : x).toFixed(1)},${y.toFixed(1)}`);
  }
  const el = node('fx-zap', { x: 0, y: 0 }, `<svg width="100%" height="100%" style="overflow:visible"><polyline points="${pts.join(' ')}" fill="none" stroke="#f6dc5a" stroke-width="10" stroke-linejoin="round" opacity=".55" style="filter:blur(4px)"/><polyline points="${pts.join(' ')}" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/></svg>`);
  el.animate([{ opacity: 1 }, { opacity: .2, offset: .25 }, { opacity: 1, offset: .4 }, { opacity: .1, offset: .6 }, { opacity: .9, offset: .7 }, { opacity: 0 }], { duration: 480 }).onfinish = () => el.remove();
  const w = node('fx-white', { x: 0, y: 0 });
  w.animate([{ opacity: .35 }, { opacity: 0 }], { duration: 260 }).onfinish = () => w.remove();
}

// o: { kind, fromEl, toEls: [el...], sceneEl, fromName }
export function playProp(o) {
  style();
  const p = PROPS.find((x) => x.k === o.kind);
  if (!p || !o.toEls.length) return;
  const from = o.fromEl ? mid(o.fromEl) : { x: innerWidth / 2, y: innerHeight };
  const name = o.fromName || '';
  o.toEls.forEach((el, n) => later(n * 140, () => {
    const to = mid(el);
    switch (p.k) {
      case 'fire':
        sfx.cast();
        bolt(from, to, p.c, 'meteor', 420, () => { burst(to, p.c, 20, 1.4); shake(el, 9); sfx.big(); flag(el, 'st-burn', 1100); say(to, `${name} 丢来一个火球`); });
        break;
      case 'wind':
        sfx.cast();
        for (let k = 0; k < 3; k++) later(k * 110, () => bolt(from, { x: to.x + rand(-18, 18), y: to.y + rand(-12, 12) }, p.c, 'blade', 380, k === 2 ? () => { burst(to, p.c, 12, 1); flag(el, 'st-spin', 800); sfx.hit(); say(to, `${name} 刮来一阵旋风`); } : null));
        break;
      case 'thunder':
        lightning(to); sfx.big(); burst(to, p.c, 22, 1.5); shake(o.sceneEl, 8, 320); shake(el, 10);
        say(to, `${name} 召来一道落雷`);
        break;
      case 'ice':
        sfx.cast();
        for (let k = 0; k < 3; k++) later(k * 90, () => bolt(from, { x: to.x + rand(-14, 14), y: to.y + rand(-10, 10) }, p.c, 'shard', 340, k === 2 ? () => { burst(to, p.c, 16, 1.1); flag(el, 'st-frozen', 1500); sfx.stone(); say(to, `${name} 把你冻住了`); } : null));
        break;
      case 'kiss':
        flyIcon(p, from, to, 700, () => { rise(to, p.c, 12); sfx.heal(); say(to, `${name} 行了个吻手礼`, 1900); });
        break;
      case 'rose':
        flyIcon(p, from, to, 700, () => { burst(to, '#ff8fb0', 14, .9); rise(to, p.c, 10); sfx.heal(); say(to, `${name} 献上一朵玫瑰`, 1900); });
        break;
      case 'bow': {
        // 帽子从自己头上抛起来再落回去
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
