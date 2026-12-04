// 大话酒馆 · 音效：全部用 WebAudio 现场合成
// 左轮的几个声音各自独立：拿枪、转轮棘轮、扳击锤、扣扳机、击锤落空、枪响
let ctx = null, master = null, room = null, noiseBuf = null;
let on = localStorage.getItem('tavern-sound') !== '0';
let vol = Math.min(1, Math.max(0, +(localStorage.getItem('tavern-vol') ?? .8)));
export const soundOn = () => on;
export const getVolume = () => vol;
export function setVolume(v) { vol = Math.min(1, Math.max(0, v)); localStorage.setItem('tavern-vol', String(vol)); if (master) master.gain.value = vol * 1.1; }
export function toggleSound() { on = !on; localStorage.setItem('tavern-sound', on ? '1' : '0'); return on; }

function ac() {
  if (!on) return null;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10; comp.knee.value = 8; comp.ratio.value = 6; comp.attack.value = .002; comp.release.value = .18;
      master = ctx.createGain(); master.gain.value = vol * 1.1;
      master.connect(comp).connect(ctx.destination);
      // 房间混响：酒馆里木头和石墙，一秒多一点
      room = ctx.createConvolver();
      room.buffer = impulse(ctx, 1.4, 2.6);
      const wet = ctx.createGain(); wet.gain.value = .32;
      room.connect(wet).connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
  } catch { return null; }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
addEventListener('pointerdown', () => { if (on) ac(); }, { once: true });

function impulse(c, dur, decay) {
  const len = Math.floor(c.sampleRate * dur);
  const b = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const x = i / len;
      // 前 40ms 有几次稀疏的早期反射，后面是平滑的尾巴
      const early = i < c.sampleRate * .04 && Math.random() < .012 ? 3 : 1;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - x, decay) * early;
    }
  }
  return b;
}

// 输出：干声直通 + 按比例送进混响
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
// 噪声片段：带通/高通/低通，可扫频
function hiss(c, t, { dur = .1, type = 'bandpass', f = 1000, q = 1, gain = .5, a = .001, sweep = 0, send = .2 }) {
  const src = c.createBufferSource(); src.buffer = noiseBuf;
  const flt = c.createBiquadFilter(); flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.value = q;
  if (sweep) flt.frequency.exponentialRampToValueAtTime(Math.max(30, sweep), t + a + dur);
  const g = c.createGain(); env(g, t, a, gain, dur);
  src.connect(flt).connect(g); out(c, g, send);
  src.start(t, Math.random() * 1.5); src.stop(t + a + dur + .05);
}
// 金属共振：几条不成谐波的正弦，快速衰减
function ring(c, t, freqs, { dur = .08, gain = .12, send = .3 } = {}) {
  const g = c.createGain(); g.gain.value = 1; out(c, g, send);
  freqs.forEach((f, k) => {
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const e = c.createGain(); env(e, t, .0008, gain / (1 + k * .5), dur * (1 - k * .12));
    o.connect(e).connect(g); o.start(t); o.stop(t + dur + .05);
  });
}
function thump(c, t, f0, f1, dur, gain, send = .2) {
  const o = c.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = c.createGain(); env(g, t, .002, gain, dur);
  o.connect(g); out(c, g, send); o.start(t); o.stop(t + dur + .05);
}
function tone(c, t, f, dur, gain, type = 'sine', to = 0, send = .3) {
  const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain(); env(g, t, .01, gain, dur);
  o.connect(g); out(c, g, send); o.start(t); o.stop(t + dur + .05);
}
// 拨弦（Karplus-Strong），给鲁特琴似的小乐句用
function pluck(c, t, f, dur = 1.2, gain = .25) {
  const sr = c.sampleRate, len = Math.floor(sr * dur), b = c.createBuffer(1, len, sr), d = b.getChannelData(0);
  const P = Math.max(2, Math.round(sr / f));
  const line = new Float32Array(P);
  for (let i = 0; i < P; i++) line[i] = Math.random() * 2 - 1;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const k = i % P, v = line[k];
    const nv = .996 * .5 * (v + prev);
    prev = v; line[k] = nv; d[i] = v;
  }
  const src = c.createBufferSource(); src.buffer = b;
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
  const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  src.connect(lp).connect(g); out(c, g, .35); src.start(t);
}
// 失真：枪响的饱和感
let curve = null;
function drive(c) {
  const shaper = c.createWaveShaper();
  if (curve) { shaper.curve = curve; shaper.oversample = '4x'; return shaper; }
  const n = 2048; curve = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; curve[i] = Math.tanh(3.2 * x); }
  shaper.curve = curve; shaper.oversample = '4x';
  return shaper;
}

const run = (fn) => { const c = ac(); if (c) fn(c, c.currentTime + .005); };

// ---- 左轮 ----
// 一个棘轮齿：极短的高频咔哒 + 一点钢件的振铃
function tooth(c, t, k = 1) {
  hiss(c, t, { dur: .012, type: 'highpass', f: 3800, q: .7, gain: .55 * k, send: .12 });
  hiss(c, t, { dur: .02, type: 'bandpass', f: 2300 + Math.random() * 300, q: 6, gain: .35 * k, send: .12 });
  ring(c, t, [3150 + Math.random() * 120, 4870, 6420], { dur: .035, gain: .05 * k, send: .1 });
}
export const gun = {
  // 从桌上拿起：木柄碰桌面一声闷响，金属轻轻一磕
  pickup: () => run((c, t) => {
    thump(c, t, 180, 90, .09, .5, .15);
    hiss(c, t, { dur: .05, type: 'bandpass', f: 900, q: 1.2, gain: .35 });
    hiss(c, t + .03, { dur: .25, type: 'bandpass', f: 2600, q: .8, gain: .07, a: .05 });
    ring(c, t + .015, [1870, 2930, 4410], { dur: .12, gain: .05 });
  }),
  // 子弹亮出来：黄铜轻轻一磕
  load: () => run((c, t) => {
    ring(c, t, [2870, 4310, 6180], { dur: .18, gain: .08, send: .3 });
    hiss(c, t, { dur: .02, type: 'highpass', f: 3500, gain: .3, send: .1 });
  }),
  // 转轮：一串由快到慢的棘轮声，最后一声卡住
  spin: (dur = 1.5) => run((c, t) => {
    let at = 0, gap = .022, k = 0;
    hiss(c, t, { dur: dur * .8, type: 'bandpass', f: 1400, q: .9, gain: .05, a: .02, sweep: 500, send: .05 });
    while (at < dur) {
      tooth(c, t + at, Math.max(.45, 1 - at / dur * .5));
      at += gap * (1 + (Math.random() - .5) * .12);
      gap *= 1.085; k++;
    }
    // 卡位
    tooth(c, t + at + .02, 1.3);
    thump(c, t + at + .02, 260, 140, .05, .25, .1);
  }),
  // 扳起击锤：先是轻的一下（转轮转一格），再是清脆的「咔嗒」锁定
  cock: () => run((c, t) => {
    tooth(c, t, .7);
    hiss(c, t + .09, { dur: .025, type: 'highpass', f: 2500, q: .8, gain: .9, send: .25 });
    hiss(c, t + .09, { dur: .05, type: 'bandpass', f: 1750, q: 4, gain: .6, send: .25 });
    ring(c, t + .09, [2210, 3530, 5260, 7010], { dur: .09, gain: .09, send: .25 });
    thump(c, t + .09, 320, 160, .04, .3, .1);
  }),
  // 扣扳机：手指压下去的一点摩擦，扳机簧的轻响
  trigger: () => run((c, t) => {
    hiss(c, t, { dur: .06, type: 'bandpass', f: 1200, q: 2, gain: .12, a: .03, send: .05 });
    hiss(c, t + .085, { dur: .01, type: 'highpass', f: 4200, gain: .3, send: .05 });
  }),
  // 击锤落空：干脆的金属撞击，有点低频的枪身震动，没有爆炸
  click: () => run((c, t) => {
    hiss(c, t, { dur: .018, type: 'highpass', f: 3000, gain: 1, send: .4 });
    hiss(c, t, { dur: .06, type: 'bandpass', f: 1450, q: 3, gain: .75, send: .4 });
    ring(c, t, [1630, 2710, 4090, 5880], { dur: .14, gain: .12, send: .4 });
    thump(c, t, 210, 95, .07, .55, .2);
  }),
  // 枪响：裂响 + 饱和的爆裂噪声 + 低频冲击 + 房间里的长尾巴
  bang: () => run((c, t) => {
    const d = drive(c);
    const pre = c.createGain(); pre.gain.value = 1;
    const post = c.createGain(); post.gain.value = .7;
    pre.connect(d); d.connect(post); out(c, post, 0);
    const big = c.createGain(); big.gain.value = 1.3; post.connect(big).connect(room);
    // 1. 冲击波的裂响：几毫秒宽频脉冲
    const src = c.createBufferSource(); src.buffer = noiseBuf;
    const g1 = c.createGain(); env(g1, t, .0005, 2.2, .012);
    src.connect(g1).connect(pre); src.start(t, .3); src.stop(t + .05);
    // 2. 爆裂主体：低通噪声，滤波器往下扫
    const s2 = c.createBufferSource(); s2.buffer = noiseBuf;
    const f2 = c.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.setValueAtTime(6000, t); f2.frequency.exponentialRampToValueAtTime(380, t + .35); f2.Q.value = .5;
    const g2 = c.createGain(); g2.gain.setValueAtTime(1.6, t); g2.gain.exponentialRampToValueAtTime(.25, t + .07); g2.gain.exponentialRampToValueAtTime(.0001, t + .55);
    s2.connect(f2).connect(g2).connect(pre); s2.start(t, .8); s2.stop(t + .6);
    // 3. 胸口的低频冲击
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(32, t + .35);
    const g3 = c.createGain(); env(g3, t, .003, 1.4, .4);
    o.connect(g3).connect(pre); o.start(t); o.stop(t + .5);
    // 4. 远处的回声和尾巴
    hiss(c, t + .02, { dur: 1.6, type: 'lowpass', f: 900, q: .3, gain: .32, a: .03, sweep: 120, send: .6 });
    hiss(c, t + .16, { dur: .5, type: 'bandpass', f: 600, q: .6, gain: .12, a: .02, send: .8 });
    // 5. 耳鸣
    tone(c, t + .15, 3950, 2.4, .018, 'sine', 0, 0);
  }),
  // 心跳：扣扳机前的停顿里
  heart: (n = 2) => run((c, t) => {
    for (let i = 0; i < n; i++) {
      thump(c, t + i * .62, 62, 40, .14, .55, .02);
      thump(c, t + i * .62 + .17, 55, 38, .12, .38, .02);
    }
  }),
  // 松一口气
  phew: () => run((c, t) => {
    hiss(c, t, { dur: .7, type: 'bandpass', f: 900, q: .8, gain: .12, a: .12, sweep: 500, send: .15 });
    [392, 494, 587].forEach((f, i) => pluck(c, t + .1 + i * .07, f, 1.1, .16));
  }),
  // 人倒下：闷响
  fall: () => run((c, t) => {
    thump(c, t, 120, 45, .3, .8, .3);
    hiss(c, t, { dur: .25, type: 'lowpass', f: 500, q: .5, gain: .5, send: .3 });
    hiss(c, t + .12, { dur: .18, type: 'lowpass', f: 380, q: .5, gain: .3, send: .3 });
  }),
};

// ---- 牌和桌面 ----
export const sfx = {
  tick: () => run((c, t) => hiss(c, t, { dur: .02, type: 'bandpass', f: 3000, q: 3, gain: .15, send: .05 })),
  pick: () => run((c, t) => { hiss(c, t, { dur: .06, type: 'bandpass', f: 2200, q: 1, gain: .22, send: .05 }); }),
  // 牌在桌面上滑过去、落下
  slide: (n = 1) => run((c, t) => {
    for (let i = 0; i < n; i++) {
      const s = t + i * .09;
      hiss(c, s, { dur: .14, type: 'bandpass', f: 2600, q: .8, gain: .2, a: .03, sweep: 1500, send: .08 });
      hiss(c, s + .15, { dur: .03, type: 'bandpass', f: 1300, q: 1.2, gain: .3, send: .1 });
    }
  }),
  deal: (n = 5) => run((c, t) => {
    for (let i = 0; i < n; i++) {
      hiss(c, t + i * .07, { dur: .05, type: 'bandpass', f: 2800, q: 1.5, gain: .2, send: .05 });
      hiss(c, t + i * .07 + .05, { dur: .02, type: 'bandpass', f: 1400, q: 2, gain: .18, send: .05 });
    }
  }),
  // 翻牌：啪的一下
  flip: () => run((c, t) => {
    hiss(c, t, { dur: .05, type: 'bandpass', f: 1800, q: .8, gain: .35, a: .01, sweep: 3800, send: .1 });
    hiss(c, t + .055, { dur: .025, type: 'highpass', f: 2200, gain: .3, send: .15 });
  }),
  // 拍桌子：翻牌前
  slam: () => run((c, t) => {
    thump(c, t, 140, 55, .18, .9, .35);
    hiss(c, t, { dur: .12, type: 'lowpass', f: 900, q: .7, gain: .6, send: .35 });
    for (let i = 0; i < 4; i++) ring(c, t + .02 + i * .045, [1240 + i * 60, 2280], { dur: .05, gain: .03 });
  }),
  // 揭晓：撒谎被抓 / 冤枉人
  caught: () => run((c, t) => { [196, 247, 294].forEach((f, i) => pluck(c, t + i * .05, f, 1.4, .3)); thump(c, t, 90, 50, .3, .5); }),
  honest: () => run((c, t) => { [220, 208, 185].forEach((f, i) => pluck(c, t + i * .12, f, 1.3, .26)); }),
  // 铜币：落在木桌上转两圈
  coin: () => run((c, t) => {
    const hits = [0, .09, .15, .19, .22, .24];
    hits.forEach((h, i) => ring(c, t + h, [4180, 6230, 9020], { dur: .22 - i * .025, gain: .09 * (1 - i * .12), send: .2 }));
    thump(c, t, 400, 300, .03, .12);
  }),
  turn: () => run((c, t) => { pluck(c, t, 523, 1, .22); pluck(c, t + .1, 784, 1.2, .2); }),
  // 摊开羊皮纸：弹窗打开
  page: () => run((c, t) => {
    hiss(c, t, { dur: .16, type: 'bandpass', f: 1500, q: .6, gain: .14, a: .04, sweep: 3200, send: .1 });
    hiss(c, t + .12, { dur: .05, type: 'highpass', f: 2600, gain: .08, send: .1 });
  }),
  // 不行：指节敲一下桌面
  nope: () => run((c, t) => { thump(c, t, 180, 90, .09, .35, .15); thump(c, t + .1, 160, 80, .08, .25, .15); }),
  win: () => run((c, t) => { [392, 494, 587, 784, 988].forEach((f, i) => pluck(c, t + i * .11, f, 1.6, .26)); }),
  lose: () => run((c, t) => { [330, 294, 262, 196].forEach((f, i) => pluck(c, t + i * .18, f, 1.6, .24)); }),
};
