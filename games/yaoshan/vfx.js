// 盲咒 · 施法特效：法术牌飞到桌子中央、掷骰、弹道、命中、回复
import { sfx } from './sound.js?v=20261204170214';

function layer() {
  let l = document.getElementById('vfx');
  if (!l) { l = document.createElement('div'); l.id = 'vfx'; document.body.appendChild(l); }
  return l;
}
export const mid = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
const rand = (a, b) => a + Math.random() * (b - a);
export const T = (x, y, extra = '') => `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) ${extra}`;

export function node(cls, at, html = '', style = '') {
  const d = document.createElement('div');
  d.className = cls;
  d.innerHTML = html;
  d.style.cssText = `left:${at.x}px;top:${at.y}px;${style}`;
  layer().appendChild(d);
  return d;
}
const later = (ms, fn) => setTimeout(fn, ms);
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- 基础效果 ----
export function burst(at, color, n = 14, power = 1) {
  const ring = node('fx-ring', at, '', `--c:${color}`);
  ring.animate([{ transform: T(0, 0, 'scale(.2)'), opacity: 1 }, { transform: T(0, 0, `scale(${2.4 * power})`), opacity: 0 }], { duration: 420, easing: 'ease-out' }).onfinish = () => ring.remove();
  const flash = node('fx-flash', at, '', `--c:${color}`);
  flash.animate([{ transform: T(0, 0, 'scale(.4)'), opacity: .9 }, { transform: T(0, 0, `scale(${1.6 * power})`), opacity: 0 }], { duration: 260, easing: 'ease-out' }).onfinish = () => flash.remove();
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), r = rand(36, 96) * power, s = rand(4, 10);
    const sp = node('fx-spark', at, '', `--c:${color};width:${s}px;height:${s}px`);
    sp.animate([
      { transform: T(0, 0), opacity: 1 },
      { transform: T(Math.cos(a) * r, Math.sin(a) * r + 24, 'scale(.2)'), opacity: 0 },
    ], { duration: rand(380, 620), easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => sp.remove();
  }
}
export function rise(at, color, n = 12) {
  for (let i = 0; i < n; i++) {
    const x = rand(-34, 34), s = rand(5, 11);
    const b = node('fx-mote', { x: at.x + x, y: at.y + rand(-6, 22) }, '', `--c:${color};width:${s}px;height:${s}px`);
    b.animate([
      { transform: T(0, 0, 'scale(.3)'), opacity: 0 },
      { transform: T(rand(-6, 6), -18, 'scale(1)'), opacity: 1, offset: .25 },
      { transform: T(rand(-14, 14), rand(-70, -110), 'scale(.4)'), opacity: 0 },
    ], { duration: rand(700, 1100), delay: i * 35, easing: 'ease-out' }).onfinish = () => b.remove();
  }
  const ring = node('fx-ring soft', at, '', `--c:${color}`);
  ring.animate([{ transform: T(0, 10, 'scale(.3)'), opacity: .9 }, { transform: T(0, -6, 'scale(1.9)'), opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => ring.remove();
}
// 一发弹道，带拖尾；到达时回调
export function bolt(from, to, color, shape = 'orb', dur = 360, onHit) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const ang = Math.atan2(dy, dx) * 180 / Math.PI;
  for (let k = 0; k < 5; k++) {
    const b = node(`fx-bolt ${shape} ${k ? 'tail' : ''}`, from, '', `--c:${color};--k:${k}`);
    const rot = `rotate(${ang}deg) scale(${1 - k * .14})`;
    const spin = shape === 'blade' ? [`rotate(${ang}deg)`, `rotate(${ang + 540}deg)`] : [rot, rot];
    b.animate([
      { transform: T(0, 0, spin[0]), opacity: k ? .5 - k * .08 : 1 },
      { transform: T(dx, dy, spin[1]), opacity: k ? .3 - k * .05 : 1 },
    ], { duration: dur, delay: k * 34, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'both' }).onfinish = () => { b.remove(); if (!k && onHit) onHit(); };
  }
}
// 施放失败的反噬：一刀红色斩击 + 溅血
export function slash(at, len = 260) {
  const ang = -32 + rand(-6, 6);
  const glow = node('fx-slash', at, '<i></i>', `width:${len}px;--a:${ang}deg`);
  glow.animate([
    { transform: `translate(-50%, -50%) rotate(${ang}deg) scaleX(0)`, opacity: 1 },
    { transform: `translate(-50%, -50%) rotate(${ang}deg) scaleX(1)`, opacity: 1, offset: .22 },
    { transform: `translate(-50%, -50%) rotate(${ang}deg) scaleX(1)`, opacity: 1, offset: .55 },
    { transform: `translate(-50%, -50%) rotate(${ang}deg) scaleX(1)`, opacity: 0 },
  ], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => glow.remove();
  // 血迹先炸开贴在原地，再慢慢淡掉
  const splat = node('fx-splat', at);
  const r0 = rand(0, 360);
  splat.animate([
    { transform: T(0, 0, `rotate(${r0}deg) scale(.25)`), opacity: 0 },
    { transform: T(0, 0, `rotate(${r0}deg) scale(1.12)`), opacity: 1, offset: .12 },
    { transform: T(0, 0, `rotate(${r0}deg) scale(1)`), opacity: .95, offset: .2 },
    { transform: T(0, 6, `rotate(${r0}deg) scale(1.03)`), opacity: .8, offset: .7 },
    { transform: T(0, 14, `rotate(${r0}deg) scale(1.05)`), opacity: 0 },
  ], { duration: 1150, delay: 90, easing: 'ease-out', fill: 'backwards' }).onfinish = () => splat.remove();
  const rad = ang * Math.PI / 180;
  for (let i = 0; i < 14; i++) {
    const t = rand(-.4, .45) * len, s = rand(5, 12);
    const ox = Math.cos(rad) * t, oy = Math.sin(rad) * t;
    const d = node('fx-blood', { x: at.x + ox, y: at.y + oy }, '', `width:${s}px;height:${s * rand(1, 1.6)}px`);
    const vx = Math.cos(rad) * rand(20, 90) + rand(-20, 20), vy = rand(-60, 0);
    d.animate([
      { transform: T(0, 0, 'scale(.4)'), opacity: 0 },
      { transform: T(vx * .5, vy, 'scale(1)'), opacity: 1, offset: .3 },
      { transform: T(vx, vy + rand(80, 150), 'scale(.7)'), opacity: 0 },
    ], { duration: rand(520, 820), delay: 90 + i * 8, easing: 'cubic-bezier(.3,0,.8,.6)' }).onfinish = () => d.remove();
  }
}
// 失败的牌：裂纹爬开 → 血色叉痕盖下来 → 沿叉痕碎成四片飞散
function breakCard(card) {
  const face = card.querySelector('.card');
  if (!face) return;
  const crack = document.createElement('i'); crack.className = 'crack';
  const mark = document.createElement('i'); mark.className = 'xmark';
  card.append(crack, mark);
  const C = 'translate(-50%, -50%)';
  crack.animate([{ transform: `${C} scale(.3)`, opacity: 0 }, { transform: `${C} scale(1)`, opacity: .9 }], { duration: 170, easing: 'ease-out', fill: 'both' });
  mark.animate([
    { transform: `${C} scale(2.3) rotate(-10deg)`, opacity: 0 },
    { transform: `${C} scale(.92) rotate(0deg)`, opacity: 1, offset: .6 },
    { transform: `${C} scale(1) rotate(0deg)`, opacity: 1 },
  ], { duration: 190, delay: 110, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'both' });
  later(110 + 120, () => {
    sfx.fail();
    const f = [];
    for (let i = 0; i < 6; i++) f.push({ transform: T(rand(-9, 9), rand(-7, 7)) });
    f.push({ transform: T(0, 0) });
    card.animate(f, { duration: 260, easing: 'ease-out' });
  });
  // 四片：上、右、下、左，各自朝外飞并带着重力落下
  later(520, () => {
    const parts = [
      ['polygon(0 0, 100% 0, 50% 50%)', 0, -1], ['polygon(100% 0, 100% 100%, 50% 50%)', 1, 0],
      ['polygon(0 100%, 100% 100%, 50% 50%)', 0, 1], ['polygon(0 0, 0 100%, 50% 50%)', -1, 0],
    ];
    for (const [clip, dx, dy] of parts) {
      const s = document.createElement('div');
      s.className = 'shard';
      s.style.clipPath = clip;
      s.appendChild(face.cloneNode(true));
      card.insertBefore(s, crack);
      const x = dx * rand(46, 70) + rand(-10, 10), y = dy * rand(30, 50), r = (dx || rand(-1, 1)) * rand(10, 24);
      s.animate([
        { transform: 'none', opacity: 1 },
        { transform: `translate(${x * .55}px, ${y * .6 - 14}px) rotate(${r * .5}deg)`, opacity: 1, offset: .3, easing: 'cubic-bezier(.4,0,.9,.5)' },
        { transform: `translate(${x}px, ${y + 150}px) rotate(${r * 1.6}deg)`, opacity: 0 },
      ], { duration: 760, easing: 'cubic-bezier(.1,.6,.3,1)', fill: 'forwards' });
    }
    card.classList.add('split');
    crack.remove();
    mark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' });
  });
}
// 自己挨刀时，屏幕边缘闪一下红
export function hurtFlash() {
  const v = node('fx-hurt', { x: 0, y: 0 });
  v.animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' }).onfinish = () => v.remove();
}

export function shake(el, power = 8, dur = 340) {
  if (!el || reduced()) return;
  const f = [];
  for (let i = 0; i < 7; i++) f.push({ transform: `translate(${rand(-power, power)}px, ${rand(-power, power)}px)` });
  f.push({ transform: 'none' });
  el.animate(f, { duration: dur, easing: 'ease-out' });
}
// 伤害数字：砸出来，弹向一侧，再带着重力掉下去；回复数字只是往上飘
export function number(at, d) {
  const el = node(`fx-num ${d < 0 ? 'dmg' : 'heal'}`, at, `<span data-t="${d > 0 ? '+' : '−'}${Math.abs(d)}">${d > 0 ? '+' : '−'}${Math.abs(d)}</span>`);
  if (d > 0) {
    el.animate([
      { transform: T(0, 6, 'scale(.4)'), opacity: 0 },
      { transform: T(0, -14, 'scale(1.15)'), opacity: 1, offset: .2 },
      { transform: T(0, -26, 'scale(1)'), opacity: 1, offset: .7 },
      { transform: T(0, -58, 'scale(.95)'), opacity: 0 },
    ], { duration: 1200, easing: 'ease-out' }).onfinish = () => el.remove();
    return;
  }
  const side = (Math.random() < .5 ? -1 : 1) * rand(34, 58), tilt = side > 0 ? 8 : -8;
  el.animate([
    { transform: T(0, 0, 'scale(2.6) rotate(0deg)'), opacity: 0 },
    { transform: T(0, 0, 'scale(.9) rotate(0deg)'), opacity: 1, offset: .09 },
    { transform: T(0, -4, 'scale(1.12) rotate(0deg)'), opacity: 1, offset: .16 },
    { transform: T(side * .35, -46, `scale(1.05) rotate(${tilt * .5}deg)`), opacity: 1, offset: .38, easing: 'cubic-bezier(.3,0,.7,.4)' },
    { transform: T(side * .7, -52, `scale(1) rotate(${tilt}deg)`), opacity: 1, offset: .55, easing: 'cubic-bezier(.5,0,.9,.5)' },
    { transform: T(side, 64, `scale(.86) rotate(${tilt * 1.8}deg)`), opacity: 0 },
  ], { duration: 1250, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => el.remove();
}
function die(at, value, dur = 800) {
  const face = (v) => `<i class="p${v}">${'<b></b>'.repeat(v)}</i>`;
  const el = node('fx-die', at, face(1 + Math.floor(Math.random() * 3)));
  sfx.dice();
  const iv = setInterval(() => { el.innerHTML = face(1 + Math.floor(Math.random() * 3)); }, 80);
  el.animate([
    { transform: T(-60, -80, 'rotate(-200deg) scale(.5)'), opacity: 0 },
    { transform: T(-20, 10, 'rotate(-60deg) scale(1.1)'), opacity: 1, offset: .45 },
    { transform: T(8, -14, 'rotate(20deg) scale(1)'), offset: .7 },
    { transform: T(0, 0, 'rotate(0deg) scale(1)'), opacity: 1 },
  ], { duration: dur, easing: 'ease-out', fill: 'forwards' });
  later(dur, () => {
    clearInterval(iv);
    el.innerHTML = face(value);
    el.classList.add('done');
    el.animate([{ transform: T(0, 0, 'scale(1.35)') }, { transform: T(0, 0, 'scale(1)') }], { duration: 220, easing: 'ease-out' });
  });
  return el;
}

// ---- 魔杖与咒语 ----
const ang = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const fade = (el, ms, delay = 0) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, delay, fill: 'forwards' }).onfinish = () => el.remove();

// 施法者铭牌旁边亮出一根魔杖，朝目标一挥；返回杖尖的位置
export function wand(at, toward, color, { sputter = false, life = 1300 } = {}) {
  const a = ang(at, toward), L = innerWidth < 600 ? 84 : 124;
  const base = { x: at.x + Math.cos(a) * 18, y: at.y + Math.sin(a) * 18 };
  const c = lerp(base, { x: base.x + Math.cos(a) * L, y: base.y + Math.sin(a) * L }, .5);
  const tip = { x: base.x + Math.cos(a) * L * .96, y: base.y + Math.sin(a) * L * .96 };
  const d = a * 180 / Math.PI;
  const el = node('fx-wand', c, '', `width:${L}px`);
  const back = d + (Math.cos(a) >= 0 ? -55 : 55);
  el.animate([
    { transform: T(0, 0, `rotate(${back}deg) scale(.6)`), opacity: 0 },
    { transform: T(0, 0, `rotate(${back}deg) scale(1)`), opacity: 1, offset: .25 },
    { transform: T(0, 0, `rotate(${d + (back - d) * -.12}deg)`), opacity: 1, offset: .42, easing: 'cubic-bezier(.3,0,.2,1)' },
    { transform: T(0, 0, `rotate(${d}deg)`), opacity: 1, offset: .55 },
    { transform: T(0, 0, `rotate(${d}deg)`), opacity: 1, offset: .82 },
    { transform: T(0, 0, `rotate(${d}deg) scale(.9)`), opacity: 0 },
  ], { duration: life, easing: 'ease-out', fill: 'both' }).onfinish = () => el.remove();
  // 杖尖一亮
  later(life * .42, () => {
    const g = node('fx-tip', tip, '', `--c:${color}`);
    g.animate([{ transform: T(0, 0, 'scale(.2)'), opacity: 0 }, { transform: T(0, 0, 'scale(1.2)'), opacity: 1, offset: .3 }, { transform: T(0, 0, 'scale(.8)'), opacity: 0 }], { duration: 520, easing: 'ease-out' }).onfinish = () => g.remove();
    if (sputter) {
      // 咒语没念成：杖尖冒几股烟、哆嗦两下
      el.animate([{ translate: '0 0' }, { translate: '3px -2px' }, { translate: '-3px 2px' }, { translate: '2px 1px' }, { translate: '0 0' }], { duration: 260, composite: 'add' });
      for (let i = 0; i < 6; i++) {
        const s = rand(18, 34);
        const p = node('fx-smoke', tip, '', `width:${s}px;height:${s}px`);
        p.animate([{ transform: T(0, 0, 'scale(.3)'), opacity: 0 }, { transform: T(rand(-8, 8), -10, 'scale(1)'), opacity: .75, offset: .25 }, { transform: T(rand(-26, 26), rand(-50, -80), 'scale(1.8)'), opacity: 0 }], { duration: rand(700, 1000), delay: i * 50, easing: 'ease-out', fill: 'backwards' }).onfinish = () => p.remove();
      }
    }
  });
  return { tip, at: life * .42 };
}
// 一道直的咒语光：从杖尖射出、光头在前面跑，到了回调
export function beam(a, b, color, { w = 10, dur = 240, hold = 160, onHit } = {}) {
  const len = Math.hypot(b.x - a.x, b.y - a.y), d = ang(a, b) * 180 / Math.PI;
  const ray = node('fx-beam', a, '<i></i>', `--c:${color};width:${len}px;height:${w}px;transform:rotate(${d}deg) scaleX(0)`);
  ray.animate([
    { transform: `translateY(-50%) rotate(${d}deg) scaleX(0)`, opacity: 1 },
    { transform: `translateY(-50%) rotate(${d}deg) scaleX(1)`, opacity: 1, offset: dur / (dur + hold + 220) },
    { transform: `translateY(-50%) rotate(${d}deg) scaleX(1)`, opacity: .9, offset: (dur + hold) / (dur + hold + 220) },
    { transform: `translateY(-50%) rotate(${d}deg) scale(1, .2)`, opacity: 0 },
  ], { duration: dur + hold + 220, easing: 'linear', fill: 'both' }).onfinish = () => ray.remove();
  const head = node('fx-head', a, '', `--c:${color}`);
  head.animate([{ transform: T(0, 0, 'scale(.6)') }, { transform: T(b.x - a.x, b.y - a.y, 'scale(1.1)') }], { duration: dur, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }).onfinish = () => { fade(head, 180); onHit?.(); };
}
// 沿着一条弧线飞的东西（火蛇的头、守护神、取回的符石），身后掉一串光点
function arc(el, a, b, { bend = .25, dur = 600, turn = true, trail = null, every = 34, easing = 'cubic-bezier(.35,0,.6,1)', scale = [1, 1], onEnd } = {}) {
  const nx = -(b.y - a.y), ny = b.x - a.x;
  const ctl = { x: (a.x + b.x) / 2 + nx * bend, y: (a.y + b.y) / 2 + ny * bend };
  const pt = (t) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * ctl.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * ctl.y + t * t * b.y });
  const N = 12, kf = [];
  for (let k = 0; k <= N; k++) {
    const t = k / N, p = pt(t), q = pt(Math.min(1, t + .02)), r = pt(Math.max(0, t - .02));
    const rot = turn ? Math.atan2(q.y - r.y, q.x - r.x) * 180 / Math.PI : 0;
    kf.push({ transform: T(p.x - a.x, p.y - a.y, `rotate(${rot}deg) scale(${scale[0] + (scale[1] - scale[0]) * t})`), offset: t });
  }
  el.animate(kf, { duration: dur, easing, fill: 'forwards' }).onfinish = () => onEnd?.();
  if (trail) {
    // 光点按时间均匀撒在弧线上（缓动不同会稍有偏差，看不出来）
    for (let t0 = 0; t0 < dur; t0 += every) later(t0, () => trail(pt(t0 / dur)));
  }
}
function ember(at, color, big = 1) {
  const s = rand(10, 20) * big;
  const e = node('fx-ember', at, '', `--c:${color};width:${s}px;height:${s}px`);
  e.animate([{ transform: T(0, 0, 'scale(1)'), opacity: .95 }, { transform: T(rand(-14, 14), rand(-30, -6), 'scale(.2)'), opacity: 0 }], { duration: rand(380, 620), easing: 'ease-out' }).onfinish = () => e.remove();
}
// 厉火：一条火蛇从杖尖窜出去，扑到每个人身上
function serpent(a, b, onHit, delay = 0) {
  later(delay, () => {
    const el = node('fx-serpent', a);
    sfx.roar();
    arc(el, a, b, { bend: rand(.18, .32) * (Math.random() < .5 ? -1 : 1), dur: 620, trail: (p) => { ember(p, '#ff9a2a', 1.2); ember(p, '#ffd36a', .7); }, every: 26, scale: [.6, 1.1], onEnd: () => { fade(el, 160); onHit(); } });
  });
}
// 守护神：银白色的牡鹿从屏幕一侧跑进来，穿过施法者
function patronus(to, onArrive) {
  const fromLeft = to.x > innerWidth / 2;
  const a = { x: fromLeft ? -80 : innerWidth + 80, y: to.y - 70 };
  const el = node('fx-stag' + (fromLeft ? '' : ' flip'), a, '<i></i>');
  sfx.chime();
  arc(el, a, to, { bend: fromLeft ? .12 : -.12, dur: 900, turn: false, easing: 'cubic-bezier(.3,.1,.5,1)', scale: [.8, 1.05],
    trail: (p) => { const m = node('fx-mote', { x: p.x + rand(-30, 30), y: p.y + rand(-10, 40) }, '', `--c:#cfe2ff;width:8px;height:8px`); m.animate([{ transform: T(0, 0), opacity: .9 }, { transform: T(rand(-10, 10), rand(-40, -20), 'scale(.3)'), opacity: 0 }], { duration: 700 }).onfinish = () => m.remove(); },
    every: 40, onEnd: () => { el.animate([{ opacity: 1, transform: getComputedStyle(el).transform }, { opacity: 0, transform: getComputedStyle(el).transform + ' scale(1.3)' }], { duration: 420, fill: 'forwards' }).onfinish = () => el.remove(); onArrive(); } });
}
// 神锋无影：三道看不见的刀口，从左往右划开
function cuts(at) {
  for (let k = 0; k < 3; k++) {
    const d = -28 + k * 22 + rand(-6, 6), len = rand(150, 200);
    const el = node('fx-cut', { x: at.x + rand(-14, 14), y: at.y + (k - 1) * 16 }, '<i></i>', `width:${len}px;--a:${d}deg`);
    el.animate([
      { transform: `translate(-50%, -50%) rotate(${d}deg) scaleX(0)`, opacity: 1 },
      { transform: `translate(-50%, -50%) rotate(${d}deg) scaleX(1)`, opacity: 1, offset: .25 },
      { transform: `translate(-50%, -50%) rotate(${d}deg) scaleX(1)`, opacity: .9, offset: .6 },
      { transform: `translate(-50%, -50%) rotate(${d}deg) scale(1, .3)`, opacity: 0 },
    ], { duration: 560, delay: k * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }).onfinish = () => el.remove();
  }
}
// 统统石化：铭牌上盖一层石头，青光的绳圈收紧
function petrify(el, color) {
  const r = el.getBoundingClientRect();
  const st = node('fx-petra', { x: r.left + r.width / 2, y: r.top + r.height / 2 }, '', `width:${r.width}px;height:${r.height}px`);
  st.animate([{ opacity: 0 }, { opacity: .82, offset: .18 }, { opacity: .82, offset: .7 }, { opacity: 0 }], { duration: 1300, easing: 'ease-out' }).onfinish = () => st.remove();
  const ring = node('fx-ring', mid(el), '', `--c:${color}`);
  ring.animate([{ transform: T(0, 0, 'scale(3)'), opacity: 0 }, { transform: T(0, 0, 'scale(1.1)'), opacity: 1, offset: .55 }, { transform: T(0, 0, 'scale(.9)'), opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => ring.remove();
}
// 霹雳爆炸：一团琥珀色的爆光 + 飞溅的碎石
function blast(at) {
  burst(at, '#ffb347', 18, 1.5);
  for (let i = 0; i < 10; i++) {
    const a = rand(0, Math.PI * 2), r = rand(50, 120), s = rand(8, 16);
    const k = node('fx-rock', at, '', `width:${s}px;height:${s * rand(.7, 1)}px`);
    k.animate([{ transform: T(0, 0, 'rotate(0)'), opacity: 1 }, { transform: T(Math.cos(a) * r, Math.sin(a) * r * .6 - 30, `rotate(${rand(-200, 200)}deg)`), opacity: 1, offset: .5 }, { transform: T(Math.cos(a) * r * 1.3, Math.sin(a) * r * .6 + 60, `rotate(${rand(-360, 360)}deg)`), opacity: 0 }], { duration: rand(600, 850), easing: 'cubic-bezier(.2,.6,.5,1)' }).onfinish = () => k.remove();
  }
}
// 嘴里念出来的咒语：杖尖上方浮出一行字
function say(at, text, color) {
  const el = node('fx-say', { x: at.x, y: at.y }, `<span style="--c:${color}">${text}</span>`);
  // 别让长咒语出屏
  const half = el.firstElementChild.offsetWidth * 1.06 / 2 + 24; // 出场时会放大到 1.06 倍，再留一点光晕的位置
  el.style.left = `${Math.max(half, Math.min(innerWidth - half, at.x))}px`;
  el.animate([
    { transform: T(0, 6, 'scale(.7)'), opacity: 0 },
    { transform: T(0, 0, 'scale(1.06)'), opacity: 1, offset: .14 },
    { transform: T(0, -4, 'scale(1)'), opacity: 1, offset: .7 },
    { transform: T(0, -22, 'scale(1)'), opacity: 0 },
  ], { duration: 1400, easing: 'ease-out' }).onfinish = () => el.remove();
}

// ---- 一次施法的完整演出 ----
// o: { ev, spell, cardHtml, seatEl(i), stageEl, sceneEl, secretEl, onImpact(i, d), N }
// 返回演出总时长（毫秒）
export function playCast(o) {
  const { ev, spell } = o;
  const center = mid(o.stageEl);
  const fromEl = o.seatEl(ev.by);
  const from = fromEl ? mid(fromEl) : center;
  const color = spell.color;
  const fast = reduced();
  const narrow = innerWidth < 600;
  // 魔杖握在施法者的肖像上
  const avEl = fromEl?.querySelector('.av');
  const hand = avEl ? mid(avEl) : from;

  // 法术牌飞到舞台中央
  const card = node(`fx-card ${ev.ok ? '' : 'miss'}`, center, o.cardHtml);
  if (o.fromRect) {
    // 自己出的牌：从松手时那张牌的位置、大小、角度接着飞，画面上不断开
    const f = o.fromRect, w0 = card.getBoundingClientRect().width || 1, k = f.w / w0;
    card.animate([
      { transform: T(f.x - center.x, f.y - center.y, `scale(${k}) rotate(${f.rot}deg)`), opacity: 1 },
      { transform: T((f.x - center.x) * .12, (f.y - center.y) * .12, `scale(${(k + 1.1) / 2 + .02}) rotate(${f.rot * .2 + 1.5}deg)`), opacity: 1, offset: .6 },
      { transform: T(0, 0, 'scale(1.06) rotate(-1deg)'), opacity: 1, offset: .82 },
      { transform: T(0, 0, 'scale(1) rotate(0)'), opacity: 1 },
    ], { duration: 420, easing: 'cubic-bezier(.25,.75,.3,1)', fill: 'both' });
  } else {
    card.animate([
      { transform: T(from.x - center.x, from.y - center.y, 'scale(.25) rotate(-14deg)'), opacity: 0 },
      { transform: T(0, 0, 'scale(1.08) rotate(2deg)'), opacity: 1, offset: .75 },
      { transform: T(0, 0, 'scale(1) rotate(0)'), opacity: 1 },
    ], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' });
  }
  sfx.cast();

  const hits = ev.d.map((d, i) => ({ i, d })).filter((h) => h.d < 0);
  const heals = ev.d.map((d, i) => ({ i, d })).filter((h) => h.d > 0);
  const seat = (i) => { const el = o.seatEl(i); return el ? mid(el) : center; };
  // 魔杖朝哪儿挥：单体咒指向目标，其余指向桌心
  const kind = spell.kind;
  const aim = !ev.ok ? center : (kind === 'next' || kind === 'prev') && hits[0] ? seat(hits[0].i) : kind === 'steal' && o.secretEl ? mid(o.secretEl) : center;
  let tFx = ev.ok ? 640 : 1040;
  let dieEl = null;
  if (ev.dice) {
    later(430, () => { dieEl = die({ x: center.x + (narrow ? 0 : 150), y: center.y + (narrow ? 150 : 10) }, ev.dice); });
    tFx = 1500;
  }
  // 魔杖在念咒前亮出来，杖尖在 tFx 那一刻正好亮
  const w = wand(hand, aim, color, { sputter: !ev.ok, life: Math.max(1300, tFx / .42 + 200) });
  const tip = w.tip;
  later(Math.max(120, w.at - 380), () => say({ x: tip.x, y: tip.y - (from.y > innerHeight * .6 ? 54 : -44) }, ev.ok ? `${spell.en}!` : `${spell.en}…`, color));
  const tCast = Math.max(tFx, w.at);

  const impact = (h, power = 1, bloody = false) => {
    const el = o.seatEl(h.i);
    if (!el) return;
    const at = mid(el);
    if (h.d < 0) { if (!bloody) burst(at, color, 16, power); shake(el, 9); (power > 1 ? sfx.big : sfx.hit)(); if (h.i === o.me && !bloody) hurtFlash(); } else { rise(at, kind === 'heal' ? '#cfe2ff' : kind === 'self' ? '#ff9cc2' : '#8fd18a'); sfx.heal(); }
    number(at, h.d);
    o.onImpact(h.i, h.d);
  };

  if (!ev.ok) {
    // 念错了：牌裂开，咒语从牌上弹回来打中施法者自己
    later(400, () => breakCard(card));
    if (ev.ward) later(tCast, () => { rise(from, '#dfe6f2', 10); sfx.chime(); });
    later(tCast - 260, () => hits.forEach((h) => {
      const at = seat(h.i);
      const b = node('fx-head', center, '', `--c:${color}`);
      arc(b, center, at, { bend: .35, dur: 260, turn: false, trail: (p) => ember(p, color, .8), every: 30, onEnd: () => {
        b.remove();
        slash(at, Math.min(320, innerWidth * .7));
        sfx.slash();
        later(110, () => { shake(o.sceneEl, 9, 300); if (h.i === o.me) hurtFlash(); impact(h, 1.2, true); });
      } });
    }));
  } else {
    later(tCast, () => {
      card.animate([{ transform: T(0, 0, 'scale(1)') }, { transform: T(0, 0, 'scale(1.12)') }, { transform: T(0, 0, 'scale(1)') }], { duration: 260 });
      if (kind === 'all') {
        // 厉火：每个人一条火蛇
        hits.forEach((h, k) => serpent(tip, seat(h.i), () => { impact(h, 1.5); blast2(seat(h.i)); shake(o.sceneEl, 10, 380); }, k * 140));
      } else if (kind === 'drain') {
        // 神锋无影：一道紫光射到每个人身上划开三刀，血珠飞回施法者
        sfx.zap();
        hits.forEach((h, k) => later(k * 90, () => beam(tip, seat(h.i), color, { w: 8, dur: 200, hold: 80, onHit: () => {
          const at = seat(h.i);
          cuts(at); sfx.slash(); impact(h, 1, false);
          for (let j = 0; j < 4; j++) later(220 + j * 60, () => { const dr = node('fx-blood', at, '', 'width:9px;height:11px'); arc(dr, at, from, { bend: rand(-.3, .3), dur: 520, turn: false, onEnd: () => dr.remove() }); });
        } })));
        later(1050, () => heals.forEach((h) => impact(h)));
      } else if (kind === 'heal') {
        // 呼神护卫：银色牡鹿跑来
        patronus(from, () => heals.forEach((h) => impact(h)));
        if (!heals.length) later(900, () => rise(from, '#cfe2ff', 6));
      } else if (kind === 'self') {
        // 愈合如初：粉色的光从杖尖散开、落回施法者身上
        sfx.chime();
        for (let j = 0; j < 14; j++) { const m = node('fx-mote', tip, '', `--c:#ffb0cf;width:9px;height:9px`); arc(m, tip, { x: from.x + rand(-30, 30), y: from.y + rand(-14, 14) }, { bend: rand(-.6, .6), dur: rand(420, 620), turn: false, onEnd: () => m.remove() }); }
        later(560, () => { heals.forEach((h) => impact(h)); if (!heals.length) rise(from, '#ff9cc2', 6); });
      } else if (kind === 'both') {
        // 霹雳爆炸：两边各一发，炸开
        sfx.zap();
        hits.forEach((h) => beam(tip, seat(h.i), color, { w: 12, dur: 260, hold: 60, onHit: () => { blast(seat(h.i)); sfx.boom(); impact(h, 1.3); shake(o.sceneEl, 12, 420); } }));
      } else if (kind === 'next') {
        // 昏昏倒地：一道红光
        sfx.zap();
        hits.forEach((h) => beam(tip, seat(h.i), color, { w: 11, dur: 200, hold: 200, onHit: () => impact(h, 1.1) }));
      } else if (kind === 'prev') {
        // 统统石化：青光打中，人变成石头
        sfx.zap();
        hits.forEach((h) => beam(tip, seat(h.i), color, { w: 9, dur: 240, hold: 160, onHit: () => { petrify(o.seatEl(h.i), color); sfx.freeze(); impact(h, 1); } }));
      } else if (kind === 'steal') {
        // 飞来咒：金线勾住一块密藏符石，拽回施法者手里
        if (ev.took && o.secretEl) {
          const sec = mid(o.secretEl);
          sfx.steal();
          beam(tip, sec, color, { w: 6, dur: 220, hold: 420, onHit: () => {
            burst(sec, color, 8, .7);
            const st = node('fx-stone', sec, '');
            arc(st, sec, from, { bend: .3, dur: 560, turn: false, trail: (p) => ember(p, '#ffd36a', .6), every: 30, onEnd: () => { st.remove(); sfx.stone(); burst(from, color, 8, .6); } });
          } });
        } else rise(tip, color, 5);
      }
    });
  }
  const total = tCast + (ev.ok ? (kind === 'heal' ? 1500 : kind === 'drain' ? 1350 : 1250) : 1000);
  later(total - 380, () => {
    card.animate([{ opacity: 1, transform: T(0, 0, 'scale(1)') }, { opacity: 0, transform: T(0, -24, 'scale(.9)') }], { duration: 360, easing: 'ease-in', fill: 'forwards' }).onfinish = () => card.remove();
    if (dieEl) dieEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => dieEl.remove();
  });
  return fast ? Math.min(total, 900) : total;
}
// 火蛇扑上来时的一圈火焰
function blast2(at) { for (let i = 0; i < 10; i++) ember({ x: at.x + rand(-30, 30), y: at.y + rand(-16, 16) }, i % 2 ? '#ff7a2a' : '#ffd36a', 1.4); }

// 「你的回合」横幅
export function turnBanner(text) {
  const el = node('fx-banner', { x: innerWidth / 2, y: innerHeight * .42 }, `<span>${text}</span>`);
  sfx.turn();
  el.animate([
    { transform: T(-innerWidth * .5, 0, 'skewX(-12deg)'), opacity: 0 },
    { transform: T(0, 0, 'skewX(-12deg)'), opacity: 1, offset: .22 },
    { transform: T(18, 0, 'skewX(-12deg)'), opacity: 1, offset: .75 },
    { transform: T(innerWidth * .5, 0, 'skewX(-12deg)'), opacity: 0 },
  ], { duration: 1300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => el.remove();
}
