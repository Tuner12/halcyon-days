// 德州的声音：筹码磕碰、推一摞、敲桌、掀牌。现场合成；开关和音量跟全站走。
import { soundOn, getVolume } from '../../../games/tavern/sound.js';
let c, out, nz;
const ac = () => {
  if (!soundOn()) return null; if (!c) { try { c = new AudioContext(); } catch { return null; } const k = c.createDynamicsCompressor(); k.threshold.value = -14; k.ratio.value = 5; out = c.createGain(); out.connect(k).connect(c.destination); nz = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  if (c.state === 'suspended') { if (!navigator.userActivation?.hasBeenActive) return null; c.resume(); } out.gain.value = getVolume(); return c;
};
const env = (g, t, a, p, d) => { g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(1e-4, t + a + d); };
function ping(x, t, f, p, d) { const o = x.createOscillator(), g = x.createGain(); o.frequency.value = f; env(g, t, .001, p, d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .03); }
function hiss(x, t, type, f, q, p, a, d) { const s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain(); s.buffer = nz; b.type = type; b.frequency.value = f; b.Q.value = q; env(g, t, a, p, d); s.connect(b).connect(g).connect(out); s.start(t, Math.random() * .5, a + d + .05); }
let last = 0;
// 一枚黏土筹码落在另一枚上：很短的一下，几个不成整数倍的泛音，每次略有不同
export function clack(k = 1, at = 0) { const x = ac(); if (!x) return; const t = x.currentTime + at; if (!at) { if (t - last < .012) return; last = t; } const v = .92 + Math.random() * .16, p = .085 * k; ping(x, t, 2650 * v, p, .030); ping(x, t, 4180 * v, p * .8, .022); ping(x, t, 6730 * v, p * .45, .014); hiss(x, t, 'bandpass', 3400 * v, 1.2, p * 1.3, .001, .016); ping(x, t, 420 * v, p * .5, .035); }
export const sfx = {
  clack, slide(d = .3) { const x = ac(); if (x) hiss(x, x.currentTime, 'bandpass', 900, .6, .05, d * .35, d * .65); },
  // 拖动加注时一格一响，越堆越高音越亮
  step(k) { const x = ac(); if (!x) return; const t = x.currentTime; ping(x, t, 2300 + 1500 * k, .06, .03); ping(x, t, 3900 + 1900 * k, .035, .02); hiss(x, t, 'bandpass', 3200, 1.2, .07, .001, .014); },
  rake(n = 10) { this.slide(.5); for (let i = 0; i < Math.min(14, n); i++) clack(.7, .08 + i * .035 + Math.random() * .02); },
  knock() { const x = ac(); if (!x) return; for (const [i, k] of [[0, 1], [.13, .8]]) { const t = x.currentTime + i; ping(x, t, 165, .22 * k, .07); hiss(x, t, 'lowpass', 700, .7, .16 * k, .001, .03); } },
  deal() { const x = ac(); if (x) hiss(x, x.currentTime, 'bandpass', 2600, .8, .06, .012, .07); }, flip() { const x = ac(); if (!x) return; const t = x.currentTime; hiss(x, t, 'bandpass', 1900, .8, .10, .01, .05); hiss(x, t + .09, 'highpass', 3000, .7, .06, .002, .03); },
  turn() { const x = ac(); if (!x) return; const t = x.currentTime; ping(x, t, 659, .05, .22); ping(x, t + .09, 880, .06, .32); },
  allin() { const x = ac(); if (!x) return; const t = x.currentTime; ping(x, t, 98, .22, .5); ping(x, t, 147, .12, .5); this.rake(14); },
  win() { const x = ac(); if (!x) return; const t = x.currentTime; [523, 659, 784, 1047].forEach((f, i) => { ping(x, t + i * .085, f, .07, .42); ping(x, t + i * .085, f * 2, .02, .25); }); }, tick() { const x = ac(); if (x) ping(x, x.currentTime, 1200, .05, .03); },
};
