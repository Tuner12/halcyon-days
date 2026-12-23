// 德国心脏病的声音：服务铃、翻牌、数水果。全部现场合成；开关和音量跟全站一致。
import { soundOn, getVolume } from '../../../games/tavern/sound.js';
let ctx, master, room, nz;
function ac() {
  if (!soundOn()) return null;
  if (!ctx) {
    try { ctx = new AudioContext({ latencyHint: 'interactive' }); } catch { return null; }
    const c = ctx, comp = c.createDynamicsCompressor(); comp.threshold.value = -10; comp.knee.value = 8; comp.ratio.value = 5; comp.attack.value = .002; comp.release.value = .2; master = c.createGain(); master.connect(comp).connect(c.destination);
    nz = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = Math.floor(c.sampleRate * 1.1), b = c.createBuffer(2, n, c.sampleRate); for (let ch = 0; ch < 2; ch++) { const q = b.getChannelData(ch); for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.4); } room = c.createConvolver(); room.buffer = b; const wet = c.createGain(); wet.gain.value = .22; room.connect(wet).connect(master);
  }
  if (ctx.state === 'suspended') { if (!navigator.userActivation?.hasBeenActive) return null; ctx.resume(); } master.gain.value = getVolume(); return ctx;
}
// 第一次碰屏幕就把声音备好，拍下去不用再等
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => ac(), { once: true });
const run = (fn) => { const c = ac(); if (c) fn(c, c.currentTime + .002); };
const out = (c, n, wet = .2) => { n.connect(master); if (wet) { const s = c.createGain(); s.gain.value = wet; n.connect(s).connect(room); } };
const env = (g, t, a, p, d) => { g.gain.setValueAtTime(1e-4, t); g.gain.linearRampToValueAtTime(p, t + a); g.gain.exponentialRampToValueAtTime(1e-4, t + a + d); };
function hiss(c, t, dur, type, f, q, p, { a = .001, to = 0, wet = .1 } = {}) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = nz; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + a + dur); b.Q.value = q; env(g, t, a, p, dur); s.connect(b).connect(g); out(c, g, wet); s.start(t, Math.random() * 1.6); s.stop(t + a + dur + .05); }
function tone(c, t, f, dur, p, { type = 'sine', to = 0, a = .003, wet = .2 } = {}) { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); env(g, t, a, p, dur); o.connect(g); out(c, g, wet); o.start(t); o.stop(t + a + dur + .05); }
// 服务铃：小半球的分音不成整数倍，高的先散，低的拖着；两条差几赫兹的叠在一起才会“嗡”
function ding(c, t, k = 1) {
  const f = 1390; for (const [r, a, d] of [[1, .30, 2.3], [2.42, .17, 1.5], [4.05, .085, .7], [5.9, .045, .32], [8.1, .02, .14]]) { tone(c, t, f * r, d * (.6 + .4 * k), a * k, { a: .0015, wet: .4 }); tone(c, t, f * r + 2.2 + r, d * .8, a * .4 * k, { a: .0015, wet: .3 }); }
  hiss(c, t, .012, 'highpass', 4200, .7, .22 * k); tone(c, t, 420, .04, .22 * k, { to: 190, wet: .05 }); tone(c, t, 150, .12, .5 * k, { to: 58, wet: .05 });   // 小锤、按钮见底、巴掌落桌
}
const pluck = (c, t, f, p = .2, d = .5) => { tone(c, t, f, d, p, { type: 'triangle' }); tone(c, t, f * 2, d * .5, p * .3); tone(c, t, f * 3.01, d * .22, p * .16); };
export const sfx = {
  ring: (k = 1) => run((c, t) => ding(c, t, k)), dud: () => run((c, t) => { tone(c, t, 320, .05, .14, { to: 180 }); hiss(c, t, .02, 'bandpass', 1500, 1.5, .1); }),
  slap: () => run((c, t) => { hiss(c, t, .05, 'bandpass', 900, .8, .4); tone(c, t, 170, .09, .35, { to: 70 }); }),
  flip: () => run((c, t) => { hiss(c, t, .055, 'bandpass', 2300, .9, .34, { to: 4300 }); hiss(c, t + .075, .022, 'highpass', 2300, .7, .28); tone(c, t + .08, 210, .04, .16, { to: 115, wet: .05 }); }),
  count: (i) => run((c, t) => { pluck(c, t, 523.25 * 2 ** ([0, 2, 4, 7, 12][i] / 12), i === 4 ? .26 : .19, i === 4 ? 1 : .45); hiss(c, t, .03, 'bandpass', 1900, 1.4, .1); }),
  sweep: (n) => run((c, t) => { hiss(c, t, .42, 'bandpass', 1700, .6, .24, { a: .06, to: 620 }); for (let k = 0; k < Math.min(16, n); k++) hiss(c, t + .06 + k * .028, .026, 'highpass', 2700, .7, .13); }),
  slide: () => run((c, t) => hiss(c, t, .13, 'bandpass', 1500 + Math.random() * 500, .8, .2, { a: .02, to: 700 })), deal: (n) => run((c, t) => { for (let k = 0; k < n; k++) hiss(c, t + k * .05, .05, 'bandpass', 2300 + Math.random() * 700, 1, .2); }),
  // 拍错：铃被手捂住的闷响，再往下掉两个音
  bad: () => run((c, t) => { for (const f of [311, 370, 466]) tone(c, t, f, .24, .13, { type: 'triangle', to: f * .93 }); tone(c, t + .2, 233, .4, .16, { type: 'triangle', to: 205 }); tone(c, t, 120, .16, .4, { to: 58 }); }),
  out: () => run((c, t) => { [330, 277, 220].forEach((f, i) => pluck(c, t + i * .16, f, .16, .5)); }), last: () => run((c, t) => { ding(c, t, .45); ding(c, t + .22, .6); }), lift: () => run((c, t) => hiss(c, t, .04, 'bandpass', 2100, 1, .09)),
};
