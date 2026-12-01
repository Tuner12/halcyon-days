// 盲咒 · 音效：全部用 WebAudio 现场合成
let ctx = null;
let on = localStorage.getItem('yaoshan-sound') !== '0';
export const soundOn = () => on;
export function toggleSound() { on = !on; localStorage.setItem('yaoshan-sound', on ? '1' : '0'); return on; }
// 总音量：0–1，所有声音都先过这一个增益
let vol = Math.min(1, Math.max(0, +(localStorage.getItem('yaoshan-vol') ?? .8)));
let master = null;
export const getVolume = () => vol;
export function setVolume(v) { vol = Math.min(1, Math.max(0, v)); localStorage.setItem('yaoshan-vol', String(vol)); if (master) master.gain.value = vol; }
function ac() {
  if (!on) return null;
  try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  if (ctx.state === 'suspended') ctx.resume();
  if (!master) { master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination); }
  return ctx;
}
addEventListener('pointerdown', () => { if (on) ac(); }, { once: true });

function noise(c, t, dur, freq, q, gain, type = 'bandpass', sweep = 0) {
  const len = Math.ceil(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * sweep), t + dur);
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(master);
  src.start(t);
}
function tone(c, t, freq, dur, gain, type = 'sine', to = 0) {
  const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02);
}
const run = (fn) => { const c = ac(); if (c) fn(c, c.currentTime); };
export const sfx = {
  tick: () => run((c, t) => { noise(c, t, .03, 2600, 3, .25); }),
  pick: () => run((c, t) => { noise(c, t, .07, 1500, 1.2, .3); tone(c, t, 520, .08, .05); }),
  cast: () => run((c, t) => { noise(c, t, .45, 500, .8, .45, 'bandpass', 6); tone(c, t, 220, .4, .08, 'sine', 660); }),
  hit: () => run((c, t) => { tone(c, t, 150, .22, .5, 'sine', 50); noise(c, t, .12, 900, .7, .5, 'lowpass'); }),
  big: () => run((c, t) => { tone(c, t, 110, .5, .6, 'sine', 35); noise(c, t, .35, 500, .6, .7, 'lowpass', .3); }),
  heal: () => run((c, t) => { [660, 880, 1320].forEach((f, i) => tone(c, t + i * .08, f, .35, .09)); }),
  fail: () => run((c, t) => { tone(c, t, 180, .3, .18, 'sawtooth', 90); noise(c, t + .02, .2, 300, 1, .3, 'lowpass'); }),
  slash: () => run((c, t) => { noise(c, t, .16, 5200, 1.4, .6, 'bandpass', .25); noise(c, t + .09, .14, 700, .8, .55, 'lowpass'); tone(c, t + .09, 130, .2, .4, 'sine', 50); }),
  dice: () => run((c, t) => { for (let i = 0; i < 6; i++) noise(c, t + i * .1 + Math.random() * .03, .04, 1800 + Math.random() * 800, 4, .35); }),
  stone: () => run((c, t) => { noise(c, t, .05, 2200, 5, .4); tone(c, t, 1400, .04, .05); }),
  turn: () => run((c, t) => { tone(c, t, 587, .25, .12); tone(c, t + .16, 880, .4, .12); }),
  steal: () => run((c, t) => { noise(c, t, .25, 2000, 2, .25, 'bandpass', .3); tone(c, t + .1, 300, .15, .1, 'square', 200); }),
  win: () => run((c, t) => { [523, 659, 784, 1047].forEach((f, i) => tone(c, t + i * .13, f, .5, .12, 'triangle')); }),
  zap: () => run((c, t) => { tone(c, t, 1200, .18, .1, 'sawtooth', 300); noise(c, t, .2, 3000, 1.5, .3, 'bandpass', .3); }),
  roar: () => run((c, t) => { noise(c, t, .7, 400, .6, .55, 'lowpass', 2.5); tone(c, t, 90, .6, .25, 'sawtooth', 60); }),
  boom: () => run((c, t) => { tone(c, t, 80, .6, .7, 'sine', 30); noise(c, t, .5, 700, .5, .8, 'lowpass', .2); }),
  chime: () => run((c, t) => { [988, 1319, 1568, 1976].forEach((f, i) => tone(c, t + i * .07, f, .7, .07, 'sine')); }),
  freeze: () => run((c, t) => { for (let i = 0; i < 5; i++) noise(c, t + i * .05, .08, 4000 - i * 500, 6, .25); tone(c, t, 400, .4, .08, 'triangle', 200); }),
  deal: (n = 5) => run((c, t) => { for (let i = 0; i < n; i++) noise(c, t + i * .06, .05, 2000, 4, .3); }),
};
