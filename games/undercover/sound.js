// 谁是卧底 · 音效：全部用 WebAudio 现场合成
// 阁楼里的声音：木地板、羊皮纸、蜡封按下去的闷响、烛火边一声低沉的钟
let ctx = null, master = null, room = null, noiseBuf = null;
let on = localStorage.getItem('undercover-sound') !== '0';
let vol = Math.min(1, Math.max(0, +(localStorage.getItem('undercover-vol') ?? .8)));
export const soundOn = () => on;
export const getVolume = () => vol;
export function setVolume(v) { vol = Math.min(1, Math.max(0, v)); localStorage.setItem('undercover-vol', String(vol)); if (master) master.gain.value = vol; }
export function toggleSound() { on = !on; localStorage.setItem('undercover-sound', on ? '1' : '0'); return on; }

function ac() {
  if (!on) return null;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -12; comp.knee.value = 8; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .2;
      master = ctx.createGain(); master.gain.value = vol;
      master.connect(comp).connect(ctx.destination);
      // 木头阁楼：混响短、偏暗
      room = ctx.createConvolver();
      room.buffer = impulse(ctx, 1.6, 3.6);
      const wet = ctx.createGain(); wet.gain.value = .3;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      room.connect(lp).connect(wet).connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
  } catch { return null; }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
addEventListener('pointerdown', () => { if (on) ac(); }, { once: true });
addEventListener('keydown', () => { if (on) ac(); }, { once: true });
export const warm = () => { if (on) ac(); };

function impulse(c, dur, decay) {
  const len = Math.floor(c.sampleRate * dur);
  const b = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return b;
}
function out(c, node, send = .25) {
  node.connect(master);
  if (send) { const s = c.createGain(); s.gain.value = send; node.connect(s).connect(room); }
}
function env(g, t, a, peak, d, hold = 0) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  if (hold) g.gain.setValueAtTime(peak, t + a + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + d);
}
function tone(c, t, f, { type = 'sine', a = .005, d = .3, gain = .3, hold = 0, send = .25, to = 0 } = {}) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + a + hold + d);
  env(g, t, a, gain, d, hold);
  o.connect(g); out(c, g, send);
  o.start(t); o.stop(t + a + hold + d + .05);
}
function hiss(c, t, { dur = .1, type = 'bandpass', f = 2000, q = 1, gain = .3, send = .15, to = 0 } = {}) {
  const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf; s.playbackRate.value = .8 + Math.random() * .4;
  fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
  if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur);
  env(g, t, .004, gain, dur);
  s.connect(fl).connect(g); out(c, g, send);
  s.start(t, Math.random()); s.stop(t + dur + .05);
}
function thump(c, t, f0, f1, d, gain, send = .15) {
  const o = c.createOscillator(), g = c.createGain();
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d);
  env(g, t, .003, gain, d);
  o.connect(g); out(c, g, send);
  o.start(t); o.stop(t + d + .05);
}
// 一口低沉的钟：基音和几条不成谐波的泛音
function bell(c, t, f, k = 1, len = 2.4) {
  [[1, .5], [2.01, .22], [2.76, .14], [4.1, .08], [.5, .25]].forEach(([r, g]) => tone(c, t, f * r, { a: .004, d: len * (r < 1 ? 1.2 : 1 / Math.sqrt(r)), gain: g * k, send: .45 }));
}
const play = (fn) => { const c = ac(); if (!c) return; try { fn(c, c.currentTime + .01); } catch {} };

export const sfx = {
  // 翻页：一下羊皮纸的沙沙声
  page: (k = 1) => play((c, t) => { hiss(c, t, { dur: .16, f: 2600, to: 1200, q: .7, gain: .22 * k }); hiss(c, t + .05, { dur: .1, type: 'highpass', f: 4000, gain: .1 * k }); }),
  tick: () => play((c, t) => { thump(c, t, 900, 500, .04, .18); hiss(c, t, { dur: .02, type: 'highpass', f: 5000, gain: .12 }); }),
  pick: () => play((c, t) => { thump(c, t, 420, 180, .07, .3); hiss(c, t, { dur: .03, f: 1800, gain: .15 }); }),
  coin: () => play((c, t) => { tone(c, t, 1568, { d: .25, gain: .12 }); tone(c, t + .06, 2093, { d: .35, gain: .1 }); }),
  // 发牌：一张张滑过天鹅绒
  deal: (n = 6) => play((c, t) => { for (let i = 0; i < n; i++) hiss(c, t + i * .07, { dur: .09, f: 1500 + Math.random() * 600, to: 700, q: .8, gain: .16 }); }),
  // 翻开自己的词卡：纸翻过来，轻轻一声
  flip: (open = true) => play((c, t) => { hiss(c, t, { dur: .12, f: open ? 2200 : 1600, to: open ? 3600 : 900, q: .9, gain: .2 }); if (open) tone(c, t + .06, 880, { d: .5, gain: .06, type: 'triangle' }); }),
  // 轮到你：烛台边一声小铃
  turn: () => play((c, t) => { bell(c, t, 659, .35, 1.2); bell(c, t + .16, 988, .25, 1.4); }),
  // 有人说完：鹅毛笔划两下
  say: () => play((c, t) => { for (let i = 0; i < 3; i++) hiss(c, t + i * .07, { dur: .06, f: 3000 + i * 400, q: 2, gain: .1 }); }),
  // 投票：蜡封按下去的一声闷响
  stamp: () => play((c, t) => { thump(c, t, 160, 60, .16, .55); hiss(c, t, { dur: .05, type: 'lowpass', f: 900, gain: .25 }); tone(c, t + .01, 320, { d: .12, gain: .08, type: 'triangle' }); }),
  unstamp: () => play((c, t) => { hiss(c, t, { dur: .08, f: 1200, to: 2400, gain: .15 }); }),
  // 开票前的鼓点
  drum: (n = 6) => play((c, t) => { for (let i = 0; i < n; i++) thump(c, t + i * .11, 110, 55, .12, .22 + i * .04, .2); }),
  // 出局：一记低钟
  out: () => play((c, t) => { bell(c, t, 98, .9, 3.2); thump(c, t, 90, 40, .4, .5, .4); }),
  // 亮出卧底：低钟上叠一串上行的亮音
  caught: () => play((c, t) => { bell(c, t, 131, .8, 2.6); [523, 659, 784, 1047].forEach((f, i) => tone(c, t + .12 + i * .08, f, { d: .6, gain: .1, type: 'triangle', send: .5 })); }),
  // 平票：两声不确定的钟
  tie: () => play((c, t) => { bell(c, t, 220, .45, 1.4); bell(c, t + .28, 233, .45, 1.6); }),
  bad: () => play((c, t) => { tone(c, t, 220, { type: 'sawtooth', d: .18, gain: .08, to: 150, send: .1 }); thump(c, t, 200, 90, .1, .25); }),
  win: () => play((c, t) => { [523, 659, 784, 1047, 1319].forEach((f, i) => { tone(c, t + i * .1, f, { d: 1.1, gain: .14, type: 'triangle', send: .5 }); }); bell(c, t + .5, 523, .5, 2.6); }),
  lose: () => play((c, t) => { [392, 349, 311, 262].forEach((f, i) => tone(c, t + i * .18, f, { d: .9, gain: .13, type: 'triangle', send: .5 })); }),
  join: () => play((c, t) => { thump(c, t, 300, 120, .1, .3); tone(c, t + .04, 784, { d: .3, gain: .07 }); }),
};
