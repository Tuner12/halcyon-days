// 念咒的声音，现场合成；开关和音量跟全站走。
import { soundOn, getVolume } from '../../../games/tavern/sound.js';
let c, out, buf;
function ac() {
  if (!soundOn()) return null;
  if (!c) { try { c = new AudioContext(); } catch { return null; } out = c.createDynamicsCompressor(); c.gain = c.createGain(); out.connect(c.gain).connect(c.destination); buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (c.state === 'suspended') { if (!navigator.userActivation?.hasBeenActive) return null; c.resume(); }
  c.gain.gain.value = getVolume(); return c;
}
// 噪声：at 起点，dur 多长，f0→f1 滤波走向；音：f0→f1
function hiss(at, dur, f0, f1, p, q = 1, type = 'bandpass', a = .01) { const x = ac(); if (!x) return; const t = x.currentTime + at, s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain(); s.buffer = buf; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(1e-4, t + dur); s.connect(b).connect(g).connect(out); s.start(t, Math.random(), dur + .05); }
function tone(at, dur, f0, f1, p, type = 'sine', a = .006) { const x = ac(); if (!x) return; const t = x.currentTime + at, o = x.createOscillator(), g = x.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(1e-4, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur + .05); }
const stone = (at = 0, p = 1) => { hiss(at, .05, 2400, 1500, .22 * p, 4); tone(at, .06, 1250, 900, .06 * p); };
export const sfx = {
  stone, lift() { hiss(0, .12, 900, 2600, .07, .8); tone(0, .1, 420, 640, .06); }, no() { tone(0, .09, 220, 170, .09, 'triangle'); },
  turn() { tone(0, .22, 660, 660, .07); tone(.1, .34, 990, 990, .07); },
  chant(k = 1) { const up = 2 ** (Math.min(k - 1, 5) / 6); hiss(0, .4, 400, 3200, .16, .9); [392, 523, 659].forEach((f, i) => tone(i * .05, .4, f * up, f * up * 1.01, .05, 'triangle')); },
  flip() { hiss(0, .12, 700, 1900, .12, 1); }, land() { stone(); tone(.02, .3, 784, 784, .05, 'triangle'); },
  puff() { hiss(0, .38, 700, 160, .5, .6, 'lowpass'); tone(0, .24, 170, 60, .28); hiss(.05, .25, 2600, 900, .08, 2); },
  dice(d) { for (let i = 0; i < 5; i++) { const t = d * (1 - (1 - i / 5) ** 1.6); hiss(t, .05, 1900, 1100, .3 * (1 - i * .13), 3); tone(t, .05, 330 - i * 20, 200, .12); } },
  roar() { hiss(0, 1.1, 300, 900, .42, .5, 'lowpass', .12); hiss(.1, 1.0, 1200, 500, .16, .6); tone(0, .5, 120, 66, .16, 'sawtooth', .05); },
  ghost() { tone(0, .9, 320, 540, .07, 'sine', .2); tone(.05, .9, 480, 800, .04, 'sine', .3); }, pluck() { tone(0, .09, 520, 1100, .1); },
  dream() { [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(i * .11, .7, f, f, .05)); },
  hoot() { tone(0, .16, 420, 380, .12, 'sine', .03); tone(.22, .3, 440, 350, .12, 'sine', .04); }, wing() { hiss(0, .16, 500, 250, .16, .7); },
  zap() { hiss(0, .16, 6000, 1600, .4, .7, 'highpass'); tone(0, .1, 1500, 120, .12, 'sawtooth'); hiss(.05, .8, 220, 60, .7, .5, 'lowpass'); },
  snow() { hiss(0, .8, 900, 2600, .2, 1.4, 'bandpass', .2); [2093, 2637, 3136].forEach((f, i) => tone(.1 + i * .09, .35, f, f, .025)); }, hop() { tone(0, .1, 240, 130, .14); hiss(0, .06, 900, 500, .1); },
  throw() { hiss(0, .5, 500, 1700, .24, .8, 'bandpass', .1); }, boom() { tone(0, .4, 130, 40, .5); hiss(0, .5, 1400, 120, .55, .5, 'lowpass'); },
  gulp() { for (let i = 0; i < 5; i++) tone(i * .11, .09, 260 + i * 50, 480 + i * 70, .11); },
  ouch() { tone(0, .16, 420, 190, .14, 'triangle'); }, heal() { tone(0, .3, 880, 1320, .07); }, step(i) { const f = 440 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14][i] / 12); tone(0, .28, f, f, .12, 'triangle'); hiss(0, .04, 1500, 900, .1); }, deal(n) { for (let i = 0; i < n; i++) stone(i * .055, .6); },
};
