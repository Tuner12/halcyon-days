// 谁是卧底 · 特效层：飞牌、粒子、闪光、震屏、横幅、飘字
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

// 一张牌从 a 飞到 b；w 是牌宽。face 是正面的 html：飞行中先正面再翻成背面（keep 时一直是正面）
export function flyCard(a, b, { w = 90, delay = 0, dur = 520, face = '', keep = false, rot = rand(-14, 14), arc = 40, onEnd } = {}) {
  const s0 = (a.w || w) / w, s1 = (b.w || w) / w;
  // 减弱动效：不飞，在落点淡入淡出一下
  if (reduced()) {
    const el = node('fx-card', b, '<i class="b"></i>', `width:${w}px;transform:${T(0, 0, 0, s1)}`);
    el.animate([{ opacity: 0 }, { opacity: .9, offset: .4 }, { opacity: 0 }], { duration: Math.min(dur, 360), delay, fill: 'both' }).onfinish = () => { onEnd?.(); el.remove(); };
    return el;
  }
  const el = node('fx-card', a, `<i class="b"></i>${face ? `<i class="f">${face}</i>` : ''}`, `width:${w}px`);
  const anim = el.animate([
    { transform: T(0, 0, 0, s0), opacity: 1 },
    { transform: T((b.x - a.x) * .55, (b.y - a.y) * .55 - arc, rot * .6, (s0 + s1) / 2 * 1.08), offset: .55 },
    { transform: T(b.x - a.x, b.y - a.y, rot, s1) },
  ], { duration: dur, delay, easing: 'cubic-bezier(.3,.6,.25,1)', fill: 'both' });
  if (face && !keep) el.querySelector('.f').animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0, offset: .55 }, { opacity: 0 }], { duration: dur, delay, fill: 'both' });
  anim.onfinish = () => { onEnd?.(); el.remove(); };
  return el;
}

export function burst(at, color, n = 14, power = 1) {
  if (reduced()) return;
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), r = rand(30, 90) * power, s = rand(3, 8);
    const sp = node('fx-spark', at, '', `--c:${color};width:${s}px;height:${s}px`);
    sp.animate([{ transform: T(0, 0), opacity: 1 }, { transform: T(Math.cos(a) * r, Math.sin(a) * r + 20, 0, .2), opacity: 0 }],
      { duration: rand(380, 640), easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => sp.remove();
  }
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
export function banner(text, cls = '') {
  document.querySelectorAll('.fx-banner').forEach((b) => b.remove());
  const el = node(`fx-banner ${cls}`, { x: innerWidth / 2, y: innerHeight * .42 }, `<b>${text}</b>`);
  if (reduced()) {
    el.style.transform = 'translate(-50%, -50%)';
    el.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 1300, fill: 'both' }).onfinish = () => el.remove();
    return;
  }
  el.animate([
    { transform: 'translate(-50%, -50%) scaleX(.2)', opacity: 0 },
    { transform: 'translate(-50%, -50%) scaleX(1.04)', opacity: 1, offset: .12 },
    { transform: 'translate(-50%, -50%) scaleX(1)', opacity: 1, offset: .8 },
    { transform: 'translate(-50%, -50%) scaleX(1)', opacity: 0 },
  ], { duration: 1300, easing: 'ease-out', fill: 'both' }).onfinish = () => el.remove();
}

// 钟口的一团亮光：一瞬间涨开再散掉，外面一圈粗的冲击环
export function flare(at, k = 1) {
  if (reduced()) return;
  const f = node('fx-flash', at, '', '--c:#ffcf6a');
  f.animate([{ transform: T(0, 0, 0, .3 * k), opacity: 1 }, { transform: T(0, 0, 0, 1.6 * k), opacity: .85, offset: .25 }, { transform: T(0, 0, 0, 2.2 * k), opacity: 0 }],
    { duration: 320, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => f.remove();
  const r = node('fx-ring', at, '', '--c:#ffc95a');
  r.animate([{ transform: T(0, 0, 0, .4), opacity: 1, borderWidth: '9px' }, { transform: T(0, 0, 0, 2.6 * k), opacity: 0, borderWidth: '1px' }],
    { duration: 420, easing: 'cubic-bezier(.05,.7,.3,1)' }).onfinish = () => r.remove();
}
// 一圈声波从某处荡开（钟响时用）
export function ripple(at, color = 'rgba(255, 220, 140, .8)', n = 2) {
  if (reduced()) return;
  for (let i = 0; i < n; i++) {
    const el = node('fx-ripple', at, '', `--c:${color}`);
    el.animate([{ transform: T(0, 0, 0, .3), opacity: .9 }, { transform: T(0, 0, 0, 2.4), opacity: 0 }],
      { duration: 700, delay: i * 140, easing: 'cubic-bezier(.1,.6,.3,1)', fill: 'both' }).onfinish = () => el.remove();
  }
}
// 飘起来的字（反应时间、罚几张）
export function floatText(at, text, cls = '') {
  const el = node(`fx-float ${cls}`, at, `<b>${text}</b>`);
  if (reduced()) {
    el.style.transform = T(0, -10);
    el.animate([{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .75 }, { opacity: 0 }], { duration: 1500, fill: 'both' }).onfinish = () => el.remove();
    return;
  }
  el.animate([
    { transform: T(0, 10, 0, .6), opacity: 0 },
    { transform: T(0, -10, 0, 1.1), opacity: 1, offset: .2 },
    { transform: T(0, -26, 0, 1), opacity: 1, offset: .75 },
    { transform: T(0, -40, 0, 1), opacity: 0 },
  ], { duration: 1500, easing: 'ease-out', fill: 'both' }).onfinish = () => el.remove();
}
// 蜡封落下：从上方砸下来，压扁一下再弹回（投票时用）
export function stampDrop(el) {
  if (!el || reduced()) return;
  el.animate([{ transform: 'translate(-50%, -50%) translateY(-60px) scale(1.8) rotate(-30deg)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(.85, .7) rotate(-8deg)', opacity: 1, offset: .55 }, { transform: 'translate(-50%, -50%) scale(1.05) rotate(-12deg)', offset: .78 }, { transform: 'translate(-50%, -50%) rotate(-12deg)' }], { duration: 360, easing: 'cubic-bezier(.4, 0, .6, 1)' });
}
// 烛烟：出局的人头像上冒起一缕烟
export function smoke(at, n = 10) {
  if (reduced()) return;
  for (let i = 0; i < n; i++) {
    const s = rand(18, 34);
    const el = node('fx-smoke', at, '', `width:${s}px;height:${s}px`);
    el.animate([{ transform: T(rand(-14, 14), 0, 0, .4), opacity: .7 }, { transform: T(rand(-30, 30), rand(-90, -140), rand(-40, 40), 1.8), opacity: 0 }],
      { duration: rand(1100, 1700), delay: i * 60, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'both' }).onfinish = () => el.remove();
  }
}
