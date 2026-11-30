// 盲咒 · 施法特效：法术牌飞到桌子中央、掷骰、弹道、命中、回复
import { sfx } from './sound.js?v=20261130140424';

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
    { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
    { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: .28 },
    { clipPath: 'inset(0 0 0 0)', opacity: 1, offset: .5 },
    { clipPath: 'inset(0 0 0 60%)', opacity: 0 },
  ], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => glow.remove();
  const rad = ang * Math.PI / 180;
  for (let i = 0; i < 18; i++) {
    const t = rand(-.45, .5) * len, s = rand(5, 13);
    const ox = Math.cos(rad) * t, oy = Math.sin(rad) * t;
    const d = node('fx-blood', { x: at.x + ox, y: at.y + oy }, '', `width:${s}px;height:${s * rand(1, 1.6)}px`);
    const vx = Math.cos(rad) * rand(20, 90) + rand(-20, 20), vy = rand(-50, 10);
    d.animate([
      { transform: T(0, 0, 'scale(.4)'), opacity: 0 },
      { transform: T(vx * .5, vy, 'scale(1)'), opacity: 1, offset: .3 },
      { transform: T(vx, vy + rand(70, 140), 'scale(.7)'), opacity: 0 },
    ], { duration: rand(520, 820), delay: 90 + i * 8, easing: 'cubic-bezier(.3,0,.8,.6)' }).onfinish = () => d.remove();
  }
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
export function number(at, d) {
  const el = node(`fx-num ${d < 0 ? 'dmg' : 'heal'}`, at, `<span>${d > 0 ? '+' : '−'}${Math.abs(d)}</span>`);
  el.animate([
    { transform: T(0, 0, 'scale(.2) rotate(-12deg)'), opacity: 0 },
    { transform: T(0, -6, 'scale(1.25) rotate(4deg)'), opacity: 1, offset: .18 },
    { transform: T(0, -10, 'scale(1) rotate(0deg)'), opacity: 1, offset: .32 },
    { transform: T(0, -14, 'scale(1)'), opacity: 1, offset: .8 },
    { transform: T(0, -40, 'scale(.9)'), opacity: 0 },
  ], { duration: 1300, easing: 'ease-out' }).onfinish = () => el.remove();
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

// ---- 一次施法的完整演出 ----
// o: { ev, spell, cardHtml, seatEl(i), stageEl, sceneEl, secretEl, onImpact(i, d), N }
// 返回演出总时长（毫秒）
export function playCast(o) {
  const { ev, spell } = o;
  const N = o.N;
  const center = mid(o.stageEl);
  const fromEl = o.seatEl(ev.by);
  const from = fromEl ? mid(fromEl) : center;
  const color = spell.color;
  const fast = reduced();

  // 法术牌飞到舞台中央
  const card = node(`fx-card ${ev.ok ? '' : 'miss'}`, center, o.cardHtml);
  card.animate([
    { transform: T(from.x - center.x, from.y - center.y, 'scale(.25) rotate(-14deg)'), opacity: 0 },
    { transform: T(0, 0, 'scale(1.08) rotate(2deg)'), opacity: 1, offset: .75 },
    { transform: T(0, 0, 'scale(1) rotate(0)'), opacity: 1 },
  ], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'both' });
  sfx.cast();

  let tFx = ev.ok ? 620 : 760;
  let dieEl = null;
  if (ev.dice) {
    later(430, () => { dieEl = die({ x: center.x + (innerWidth < 600 ? 0 : 150), y: center.y + (innerWidth < 600 ? 150 : 10) }, ev.dice); });
    tFx = 1500;
  }
  const hits = ev.d.map((d, i) => ({ i, d })).filter((h) => h.d < 0);
  const heals = ev.d.map((d, i) => ({ i, d })).filter((h) => h.d > 0);
  const impact = (h, power = 1, bloody = false) => {
    const el = o.seatEl(h.i);
    if (!el) return;
    const at = mid(el);
    if (h.d < 0) { burst(at, bloody ? '#c8281e' : color, 16, power); shake(el, 9); (power > 1 ? sfx.big : sfx.hit)(); if (h.i === o.me && !bloody) hurtFlash(); } else { rise(at, '#8fd18a'); sfx.heal(); }
    number(at, h.d);
    o.onImpact(h.i, h.d);
  };

  if (!ev.ok) {
    // 施放失败：牌裂开，反噬自己
    later(400, () => {
      card.classList.add('broken'); sfx.fail();
      const f = [];
      for (let i = 0; i < 6; i++) f.push({ transform: T(rand(-8, 8), rand(-6, 6)) });
      f.push({ transform: T(0, 0) });
      card.animate(f, { duration: 320, easing: 'ease-out' });
    });
    later(tFx, () => hits.forEach((h) => {
      const el = o.seatEl(h.i);
      const at = mid(el);
      slash(at, Math.min(320, innerWidth * .7));
      sfx.slash();
      later(110, () => { shake(o.sceneEl, 9, 300); if (h.i === o.me) hurtFlash(); impact(h, 1.2, true); });
    }));
  } else {
    later(tFx, () => {
      card.animate([{ transform: T(0, 0, 'scale(1)') }, { transform: T(0, 0, 'scale(1.12)') }, { transform: T(0, 0, 'scale(1)') }], { duration: 260 });
      burst(center, color, 10, .9);
      const kind = spell.kind;
      if (kind === 'all') {
        // 流星从天上砸下来
        hits.forEach((h, k) => later(k * 130, () => {
          const to = mid(o.seatEl(h.i));
          bolt({ x: to.x - 260, y: to.y - 420 }, to, color, 'meteor', 420, () => { impact(h, 1.5); shake(o.sceneEl, 10, 380); });
        }));
      } else if (kind === 'drain') {
        hits.forEach((h, k) => later(k * 90, () => bolt(center, mid(o.seatEl(h.i)), color, 'orb', 320, () => {
          impact(h);
          bolt(mid(o.seatEl(h.i)), from, '#d8546a', 'orb', 420);
        })));
        later(900, () => heals.forEach((h) => impact(h)));
      } else if (kind === 'both' || kind === 'next' || kind === 'prev') {
        const shape = kind === 'next' ? 'shard' : kind === 'prev' ? 'blade' : 'rock';
        hits.forEach((h) => bolt(center, mid(o.seatEl(h.i)), color, shape, kind === 'both' ? 300 : 340, () => { impact(h, kind === 'both' ? 1.3 : 1); if (kind === 'both') shake(o.sceneEl, 12, 420); }));
      } else if (kind === 'steal') {
        if (ev.took && o.secretEl) {
          const sec = mid(o.secretEl);
          sfx.steal();
          bolt(center, sec, '#1f2430', 'raven', 380, () => {
            burst(sec, color, 8, .7);
            const st = node('fx-stone', sec, '');
            st.animate([{ transform: T(0, 0, 'scale(1)') }, { transform: T(from.x - sec.x, from.y - sec.y, 'scale(.7) rotate(200deg)') }], { duration: 520, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => { st.remove(); sfx.stone(); burst(from, color, 8, .6); };
          });
        }
      }
      if (kind === 'heal' || kind === 'self') heals.forEach((h) => impact(h));
      if ((kind === 'heal' || kind === 'self') && !heals.length) rise(from, '#8fd18a', 6);
    });
  }
  const total = tFx + (ev.ok ? 1250 : 1000);
  later(total - 380, () => {
    card.animate([{ opacity: 1, transform: T(0, 0, 'scale(1)') }, { opacity: 0, transform: T(0, -24, 'scale(.9)') }], { duration: 360, easing: 'ease-in', fill: 'forwards' }).onfinish = () => card.remove();
    if (dieEl) dieEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => dieEl.remove();
  });
  return fast ? Math.min(total, 900) : total;
}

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
