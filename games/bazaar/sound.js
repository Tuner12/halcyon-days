// 德国心脏病 · 音效：全部用 WebAudio 现场合成
// 铜钟按真钟的分音来：低音、基音、小三度、五度、八度上方几条不成谐波的泛音，各自衰减速度不同
let ctx = null, master = null, room = null, noiseBuf = null;
let on = localStorage.getItem('bazaar-sound') !== '0';
let vol = Math.min(1, Math.max(0, +(localStorage.getItem('bazaar-vol') ?? .8)));
export const soundOn = () => on;
export const getVolume = () => vol;
export function setVolume(v) { vol = Math.min(1, Math.max(0, v)); localStorage.setItem('bazaar-vol', String(vol)); if (master) master.gain.value = vol * 1.05; }
export function toggleSound() { on = !on; localStorage.setItem('bazaar-sound', on ? '1' : '0'); return on; }

function ac() {
  if (!on) return null;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10; comp.knee.value = 8; comp.ratio.value = 5; comp.attack.value = .002; comp.release.value = .2;
      master = ctx.createGain(); master.gain.value = vol * 1.05;
      master.connect(comp).connect(ctx.destination);
      // 露天集市：混响短而亮，像石头墙之间的回声
      room = ctx.createConvolver();
      room.buffer = impulse(ctx, 1.8, 3.2);
      const wet = ctx.createGain(); wet.gain.value = .28;
      room.connect(wet).connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
  } catch { return null; }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// 第一次碰屏幕就把音频建好，敲钟的那一下不用再等
addEventListener('pointerdown', () => { if (on) ac(); }, { once: true });
addEventListener('keydown', () => { if (on) ac(); }, { once: true });
export const warm = () => { if (on) ac(); };

function impulse(c, dur, decay) {
  const len = Math.floor(c.sampleRate * dur);
  const b = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const x = i / len;
      const early = i < c.sampleRate * .06 && Math.random() < .01 ? 3 : 1;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - x, decay) * early;
    }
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
function hiss(c, t, { dur = .1, type = 'bandpass', f = 1000, q = 1, gain = .5, a = .001, sweep = 0, send = .2 }) {
  const src = c.createBufferSource(); src.buffer = noiseBuf;
  const flt = c.createBiquadFilter(); flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.value = q;
  if (sweep) flt.frequency.exponentialRampToValueAtTime(Math.max(30, sweep), t + a + dur);
  const g = c.createGain(); env(g, t, a, gain, dur);
  src.connect(flt).connect(g); out(c, g, send);
  src.start(t, Math.random() * 1.5); src.stop(t + a + dur + .05);
}
function thump(c, t, f0, f1, dur, gain, send = .2) {
  const o = c.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = c.createGain(); env(g, t, .002, gain, dur);
  o.connect(g); out(c, g, send); o.start(t); o.stop(t + dur + .05);
}
function tone(c, t, f, dur, gain, type = 'sine', send = .3, a = .01) {
  const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t);
  const g = c.createGain(); env(g, t, a, gain, dur);
  o.connect(g); out(c, g, send); o.start(t); o.stop(t + a + dur + .05);
}
function pluck(c, t, f, dur = 1.1, gain = .22) {
  const sr = c.sampleRate, len = Math.floor(sr * dur), b = c.createBuffer(1, len, sr), d = b.getChannelData(0);
  const P = Math.max(2, Math.round(sr / f));
  const line = new Float32Array(P);
  for (let i = 0; i < P; i++) line[i] = Math.random() * 2 - 1;
  let prev = 0;
  for (let i = 0; i < len; i++) { const k = i % P, v = line[k]; line[k] = .996 * .5 * (v + prev); prev = v; d[i] = v; }
  const src = c.createBufferSource(); src.buffer = b;
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
  const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  src.connect(lp).connect(g); out(c, g, .35); src.start(t);
}

// 铜钟：f 是基音。力度 k 越大越亮、越长
function bell(c, t, f = 660, k = 1) {
  const P = [[.5, .5, 3.2], [1, 1, 2.6], [1.19, .55, 1.9], [1.5, .38, 1.5], [2, .5, 1.3], [2.51, .22, .8], [2.97, .16, .6], [4.07, .09, .35], [5.2, .05, .22]];
  const g = c.createGain(); g.gain.value = .16 * k; out(c, g, .45);
  for (const [r, a, d] of P) {
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.value = f * r * (1 + (Math.random() - .5) * .002);
    const e = c.createGain(); env(e, t, .002, a, d * (.7 + .3 * k));
    // 轻轻的拍音：两条差几赫兹的正弦，钟声才会“嗡嗡”地起伏
    const o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * r + 1.6 + r;
    const e2 = c.createGain(); env(e2, t, .002, a * .35, d * .8);
    o.connect(e).connect(g); o2.connect(e2).connect(g);
    o.start(t); o.stop(t + d + .1); o2.start(t); o2.stop(t + d + .1);
  }
  // 钟舌撞上去的那一下
  hiss(c, t, { dur: .015, type: 'highpass', f: 3500, gain: .35 * k, send: .2 });
  thump(c, t, 300, 140, .05, .25 * k, .1);
  // 敲得重：钟架和木座跟着一沉
  if (k >= .8) thump(c, t, 170, 62, .16, .32 * k, .08);
}

const run = (fn) => { const c = ac(); if (c) fn(c, c.currentTime + .003); };

export const sfx = {
  // 自己按下去：立刻响，不等房主
  ring: (k = 1) => run((c, t) => bell(c, t, 640, k)),
  // 别人敲的：远一点、轻一点
  ringFar: () => run((c, t) => bell(c, t, 640, .55)),
  // 敲对：钟再荡两下，接一串收钱的叮当
  good: () => run((c, t) => {
    bell(c, t, 640, .7); bell(c, t + .32, 640, .45);
    [0, 4, 7, 12].forEach((s, i) => pluck(c, t + .1 + i * .07, 392 * 2 ** (s / 12), 1.2, .2));
  }),
  // 敲错：钟被手按住的闷响 + 木头一磕
  bad: () => run((c, t) => {
    const g = c.createGain(); g.gain.value = .5; out(c, g, .15);
    [320, 381, 482].forEach((f) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .94, t + .25); const e = c.createGain(); env(e, t, .003, .18, .22); o.connect(e).connect(g); o.start(t); o.stop(t + .3); });
    thump(c, t, 130, 60, .2, .7, .1);
    hiss(c, t, { dur: .06, type: 'bandpass', f: 700, q: 2, gain: .4 });
  }),
  // 翻一张：纸牌从指尖弹开
  flip: () => run((c, t) => {
    hiss(c, t, { dur: .05, type: 'bandpass', f: 2600, q: .9, gain: .45, sweep: 4200, send: .1 });
    hiss(c, t + .045, { dur: .03, type: 'highpass', f: 2200, gain: .35, send: .1 });
    thump(c, t + .05, 220, 120, .04, .18, .05);
  }),
  // 一张牌滑过桌布
  slide: (n = 1) => run((c, t) => {
    for (let k = 0; k < n; k++) hiss(c, t + k * .05, { dur: .14, type: 'bandpass', f: 1500 + Math.random() * 500, q: .8, gain: .22, a: .02, sweep: 700, send: .1 });
  }),
  // 收一桌牌：一阵哗啦
  sweep: (n = 8) => run((c, t) => {
    hiss(c, t, { dur: .45, type: 'bandpass', f: 1800, q: .6, gain: .3, a: .06, sweep: 600, send: .12 });
    for (let k = 0; k < Math.min(14, n); k++) hiss(c, t + .05 + k * .03, { dur: .03, type: 'highpass', f: 2600, gain: .18, send: .05 });
  }),
  deal: (n = 6) => run((c, t) => {
    for (let k = 0; k < n; k++) hiss(c, t + k * .07, { dur: .06, type: 'bandpass', f: 2400 + Math.random() * 600, q: 1, gain: .3, send: .08 });
  }),
  tick: () => run((c, t) => hiss(c, t, { dur: .02, type: 'highpass', f: 3000, gain: .18, send: .05 })),
  pick: () => run((c, t) => { thump(c, t, 420, 220, .05, .25, .1); hiss(c, t, { dur: .03, type: 'bandpass', f: 1800, q: 1.5, gain: .2 }); }),
  // 轮到你：一声小铃
  turn: () => run((c, t) => { tone(c, t, 1318, .5, .08, 'sine', .4, .004); tone(c, t + .09, 1760, .6, .06, 'sine', .4, .004); }),
  out: () => run((c, t) => { thump(c, t, 160, 55, .5, .7, .3); hiss(c, t, { dur: .5, type: 'lowpass', f: 800, gain: .3, a: .02, sweep: 120, send: .4 }); }),
  win: () => run((c, t) => {
    bell(c, t, 523, .8); bell(c, t + .45, 659, .7); bell(c, t + .9, 784, .9);
    [0, 4, 7, 12, 16].forEach((s, i) => pluck(c, t + .2 + i * .09, 262 * 2 ** (s / 12), 1.6, .2));
  }),
  lose: () => run((c, t) => { [0, -3, -7].forEach((s, i) => pluck(c, t + i * .22, 330 * 2 ** (s / 12), 1.4, .2)); }),
  // 翻开、合上告示：纸页一抖
  page: (k = 1) => run((c, t) => { hiss(c, t, { dur: .09, type: 'bandpass', f: 2200, q: .7, gain: .16 * k, a: .015, sweep: 3600, send: .06 }); hiss(c, t + .06, { dur: .05, type: 'bandpass', f: 1400, q: .9, gain: .1 * k, sweep: 900, send: .05 }); }),
  // 引信最后三秒：木头梆子，最后一下重一点
  clock: (last = false) => run((c, t) => { thump(c, t, last ? 900 : 1250, last ? 520 : 760, .045, last ? .32 : .22, .12); hiss(c, t, { dur: .018, type: 'bandpass', f: last ? 2400 : 3200, q: 2, gain: .2, send: .08 }); }),
  coin: () => run((c, t) => { tone(c, t, 2093, .25, .07, 'sine', .3, .002); tone(c, t + .05, 2637, .3, .05, 'sine', .3, .002); }),
};
