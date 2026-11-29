// 牌桌音效：全部用 WebAudio 现场合成，不加载音频文件
let ctx = null;
let on = localStorage.getItem('holdem-sound') !== '0';
export const soundOn = () => on;
export function toggleSound() { on = !on; localStorage.setItem('holdem-sound', on ? '1' : '0'); return on; }
function ac() {
  if (!on) return null;
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// 浏览器要求先有一次用户点击才能出声
addEventListener('pointerdown', () => { if (on) ac(); }, { once: true });

function noise(c, t, dur, freq, q, gain) {
  const len = Math.ceil(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
}
function tone(c, t, freq, dur, gain) {
  const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur);
}
export const sfx = {
  chip(n = 2) { const c = ac(); if (!c) return; for (let i = 0; i < n; i++) { const t = c.currentTime + i * .045; noise(c, t, .05, 3800 + Math.random() * 900, 6, .55); tone(c, t, 2600 + Math.random() * 400, .04, .05); } },
  card() { const c = ac(); if (!c) return; noise(c, c.currentTime, .09, 1800, 1.2, .35); },
  deal(n) { const c = ac(); if (!c) return; for (let i = 0; i < n; i++) noise(c, c.currentTime + i * .07, .07, 2000, 1.2, .3); },
  check() { const c = ac(); if (!c) return; noise(c, c.currentTime, .04, 300, 1, .9); noise(c, c.currentTime + .11, .04, 300, 1, .9); },
  fold() { const c = ac(); if (!c) return; noise(c, c.currentTime, .16, 900, .8, .25); },
  turn() { const c = ac(); if (!c) return; const t = c.currentTime; tone(c, t, 880, .18, .12); tone(c, t + .14, 1320, .25, .1); },
  win() { const c = ac(); if (!c) return; for (let i = 0; i < 9; i++) { const t = c.currentTime + i * .06; noise(c, t, .05, 3500 + Math.random() * 1500, 6, .45); } },
  tick() { const c = ac(); if (!c) return; tone(c, c.currentTime, 1500, .05, .06); },
};
