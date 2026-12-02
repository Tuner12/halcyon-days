// 大话酒馆 · 特效层：飞牌、翻牌、印章、闪白、震屏、横幅
function layer() {
  let l = document.getElementById('vfx');
  if (!l) { l = document.createElement('div'); l.id = 'vfx'; document.body.appendChild(l); }
  return l;
}
export const mid = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
};
export const rand = (a, b) => a + Math.random() * (b - a);
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function node(cls, at, html = '', style = '') {
  const d = document.createElement('div');
  d.className = cls;
  d.innerHTML = html;
  d.style.cssText = `left:${at.x}px;top:${at.y}px;${style}`;
  layer().appendChild(d);
  return d;
}
const T = (x, y, r = 0, s = 1) => `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;

// 一张牌从 a 飞到 b；w 是牌宽。face：飞行中先正面再翻成背面
export function flyCard(a, b, { w = 90, delay = 0, dur = 520, face = '', rot = rand(-14, 14), onEnd } = {}) {
  const el = node('fx-card', a, `<i class="b"></i>${face ? `<i class="f" style="background-image:url(${face})"></i>` : ''}`, `width:${w}px`);
  const s0 = (a.w || w) / w, s1 = (b.w || w) / w;
  const anim = el.animate([
    { transform: T(0, 0, 0, s0), opacity: 1 },
    { transform: T((b.x - a.x) * .55, (b.y - a.y) * .55 - 40, rot * .6, (s0 + s1) / 2 * 1.08), offset: .55 },
    { transform: T(b.x - a.x, b.y - a.y, rot, s1) },
  ], { duration: dur, delay, easing: 'cubic-bezier(.3,.6,.25,1)', fill: 'both' });
  if (face) el.querySelector('.f').animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0, offset: .55 }, { opacity: 0 }], { duration: dur, delay, fill: 'both' });
  anim.onfinish = () => { onEnd?.(); el.remove(); };
  return el;
}

// 铜币飞到座位
export function flyCoin(a, b, src, delay = 0) {
  const el = node('fx-coin', a, `<img src="${src}" alt="">`);
  // 往上抛的弧顶不越过顶栏（上方座位离顶栏很近）
  const lift = Math.max(-50, 72 - a.y);
  el.animate([
    { transform: T(0, 0, 0, .4), opacity: 0 },
    { transform: T(0, lift, 180, 1.3), opacity: 1, offset: .35 },
    { transform: T(b.x - a.x, b.y - a.y, 720, .7), opacity: 1 },
  ], { duration: 900, delay, easing: 'cubic-bezier(.3,.6,.3,1)', fill: 'both' }).onfinish = () => { burst(b, '#f4cf6a', 10, .7); el.remove(); };
}

export function burst(at, color, n = 14, power = 1) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), r = rand(30, 90) * power, s = rand(3, 8);
    const sp = node('fx-spark', at, '', `--c:${color};width:${s}px;height:${s}px`);
    sp.animate([{ transform: T(0, 0), opacity: 1 }, { transform: T(Math.cos(a) * r, Math.sin(a) * r + 20, 0, .2), opacity: 0 }],
      { duration: rand(380, 640), easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => sp.remove();
  }
}

// 印章：盖在某处
export function stamp(at, text, cls = '') {
  const el = node(`fx-stamp ${cls}`, at, `<b>${text}</b>`);
  el.animate([
    { transform: T(0, 0, -18, 2.6), opacity: 0 },
    { transform: T(0, 0, -8, .92), opacity: 1, offset: .55 },
    { transform: T(0, 0, -9, 1), opacity: 1 },
  ], { duration: 360, easing: 'cubic-bezier(.5,0,.6,1.4)', fill: 'both' });
  setTimeout(() => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' }).onfinish = () => el.remove(), 1700);
  return el;
}

export function flash(color = '#fff', dur = 420, peak = 1) {
  const el = node('fx-blank', { x: 0, y: 0 }, '', `background:${color}`);
  el.animate([{ opacity: peak }, { opacity: 0 }], { duration: dur, easing: 'ease-out' }).onfinish = () => el.remove();
}
export function vignette(color = 'rgba(160,10,0,.65)', dur = 1600) {
  const el = node('fx-vig', { x: 0, y: 0 }, '', `--c:${color}`);
  el.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 0 }], { duration: dur, easing: 'ease-out' }).onfinish = () => el.remove();
}
export function shake(el, power = 14, dur = 520) {
  if (!el || reduced()) return;
  const k = [];
  for (let i = 0; i <= 10; i++) { const f = 1 - i / 10; k.push({ transform: `translate(${rand(-power, power) * f}px, ${rand(-power, power) * f}px) rotate(${rand(-1, 1) * f}deg)` }); }
  k.push({ transform: 'none' });
  el.animate(k, { duration: dur, easing: 'linear' });
}
// 火药烟：几团灰色往上散
export function smoke(at, n = 7) {
  for (let i = 0; i < n; i++) {
    const s = rand(40, 90);
    const el = node('fx-smoke', at, '', `width:${s}px;height:${s}px`);
    el.animate([
      { transform: T(0, 0, 0, .3), opacity: .8 },
      { transform: T(rand(-60, 60), rand(-140, -60), rand(-40, 40), rand(1.6, 2.6)), opacity: 0 },
    ], { duration: rand(1200, 2000), delay: i * 40, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'both' }).onfinish = () => el.remove();
  }
}

export function banner(text, cls = '') {
  document.querySelectorAll('.fx-banner').forEach((b) => b.remove());
  const el = node(`fx-banner ${cls}`, { x: innerWidth / 2, y: innerHeight * .42 }, `<b>${text}</b>`);
  el.animate([
    { transform: 'translate(-50%, -50%) scaleX(.2)', opacity: 0 },
    { transform: 'translate(-50%, -50%) scaleX(1.04)', opacity: 1, offset: .12 },
    { transform: 'translate(-50%, -50%) scaleX(1)', opacity: 1, offset: .8 },
    { transform: 'translate(-50%, -50%) scaleX(1)', opacity: 0 },
  ], { duration: 1300, easing: 'ease-out', fill: 'both' }).onfinish = () => el.remove();
}
