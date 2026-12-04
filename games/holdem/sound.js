// 议事厅牌桌音效：全部用 WebAudio 现场合成，不加载音频文件
let ctx = null, bus = null, verb = null;
let on = localStorage.getItem('holdem-sound') !== '0';
export const soundOn = () => on;
export function toggleSound() { on = !on; localStorage.setItem('holdem-sound', on ? '1' : '0'); return on; }
let vol = Math.min(1, Math.max(0, +(localStorage.getItem('holdem-vol') ?? 0.8)));
export const getVolume = () => vol;
export function setVolume(v) { vol = Math.min(1, Math.max(0, v)); localStorage.setItem('holdem-vol', String(vol)); if (bus) bus.gain.value = vol; }
function ac() {
  if (!on) return null;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      bus = ctx.createGain(); bus.gain.value = vol; bus.connect(ctx.destination);
      // 石厅里的一点混响：短噪声冲激
      verb = ctx.createConvolver();
      const len = ctx.sampleRate * 1.4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      verb.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = 0.16;
      verb.connect(wet).connect(bus);
    }
  } catch { return null; }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
addEventListener('pointerdown', () => { if (on) ac(); }, { once: true });
const out = (node, wet = true) => { node.connect(bus); if (wet) node.connect(verb); };

function noise(c, t, dur, freq, q, gain, type = 'bandpass', sweep = 0, wet = true) {
  const len = Math.ceil(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * sweep), t + dur);
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f).connect(g); out(g, wet);
  src.start(t);
}
function tone(c, t, freq, dur, gain, type = 'sine', to = 0, wet = true) {
  const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); out(g, wet); o.start(t); o.stop(t + dur + 0.02);
}
// 金属硬币相碰：几个不成谐波的高频分音 + 一下短促的撞击噪声
function clink(c, t, gain = 1) {
  const base = 2400 + Math.random() * 1400;
  [1, 1.47, 2.09, 2.76].forEach((k, i) => tone(c, t, base * k, 0.09 + Math.random() * 0.12, 0.05 * gain / (i + 1), 'sine'));
  noise(c, t, 0.025, 6000, 2, 0.25 * gain, 'bandpass');
}
const run = (fn) => { const c = ac(); if (c) fn(c, c.currentTime); };
export const sfx = {
  coins: (n = 3) => run((c, t) => { for (let i = 0; i < n; i++) clink(c, t + i * (0.05 + Math.random() * 0.03), 1 - i * 0.08); }),
  pour: (n = 10) => run((c, t) => { for (let i = 0; i < n; i++) clink(c, t + i * 0.045 + Math.random() * 0.03, 0.8); noise(c, t, 0.5, 3500, 0.7, 0.08, 'highpass'); }),
  // 纸牌在木头上滑过
  card: () => run((c, t) => { noise(c, t, 0.12, 2200, 0.9, 0.32, 'bandpass', 0.55); noise(c, t + 0.1, 0.03, 700, 1, 0.25, 'lowpass', 1, false); }),
  deal: (n) => run((c, t) => { for (let i = 0; i < n; i++) noise(c, t + i * 0.075, 0.07, 2500, 1, 0.22, 'bandpass', 0.6); }),
  flip: () => run((c, t) => { noise(c, t, 0.06, 3000, 1.5, 0.28, 'bandpass', 0.5); noise(c, t + 0.05, 0.04, 900, 1, 0.2, 'lowpass'); }),
  // 指节敲两下木桌
  knock: () => run((c, t) => { [0, 0.13].forEach((d) => { tone(c, t + d, 190, 0.11, 0.42, 'sine', 120); noise(c, t + d, 0.05, 450, 1.2, 0.55, 'lowpass'); }); }),
  fold: () => run((c, t) => { noise(c, t, 0.22, 1400, 0.7, 0.22, 'bandpass', 0.4); }),
  // 轮到自己：一记轻钟
  bell: () => run((c, t) => { [[880, 0.16], [880 * 2.4, 0.05], [880 * 3.01, 0.035], [880 * 0.5, 0.06]].forEach(([f, g]) => tone(c, t, f, 1.6, g, 'sine')); }),
  tick: () => run((c, t) => { tone(c, t, 1250, 0.05, 0.05, 'sine', 0, false); noise(c, t, 0.02, 3000, 3, 0.08, 'bandpass', 0, false); }),
  win: () => run((c, t) => { [523, 659, 784, 1047].forEach((f, i) => tone(c, t + i * 0.11, f, 0.7, 0.07, 'triangle')); for (let i = 0; i < 12; i++) clink(c, t + 0.3 + i * 0.05 + Math.random() * 0.03, 0.7); }),
  // 全下：一整摞拍在桌上，闷响压着一串硬币
  shove: () => run((c, t) => { tone(c, t, 95, 0.32, 0.5, 'sine', 48); noise(c, t, 0.12, 320, 0.9, 0.6, 'lowpass'); for (let i = 0; i < 8; i++) clink(c, t + 0.04 + i * 0.035 + Math.random() * 0.02, 0.9 - i * 0.06); }),
  // 终局：铜管似的三和弦往上走，最后落一把金币
  fanfare: () => run((c, t) => {
    [[392, 0], [523, 0.16], [659, 0.32], [784, 0.48]].forEach(([f, d]) => { tone(c, t + d, f, 0.9, 0.04, 'sawtooth'); tone(c, t + d, f * 2, 0.7, 0.03, 'triangle'); });
    [523, 659, 784, 1047].forEach((f) => tone(c, t + 0.7, f, 1.8, 0.05, 'triangle'));
    for (let i = 0; i < 16; i++) clink(c, t + 0.75 + i * 0.045 + Math.random() * 0.03, 0.7);
  }),
  seal: () => run((c, t) => { tone(c, t, 140, 0.2, 0.3, 'sine', 70); noise(c, t, 0.08, 600, 1, 0.4, 'lowpass'); }),
  hover: () => run((c, t) => { noise(c, t, 0.025, 2600, 3, 0.12, 'bandpass', 0, false); }),
  fail: () => run((c, t) => { tone(c, t, 120, 0.22, 0.4, 'sine', 70); noise(c, t, 0.1, 400, 1, 0.35, 'lowpass'); }),
  press: () => run((c, t) => { tone(c, t, 160, 0.09, 0.3, 'sine', 90, false); noise(c, t, 0.04, 800, 1, 0.3, 'lowpass', 0, false); }),
};
