// 配乐：岛上白天黑夜各一首，每间屋一首，都出自 tools/music（原创，代码写谱、代码演奏）。
//   play('island') / play('tavern')   换曲交叉淡入；回到放过的曲子，从上次停下的地方接着放
//   sting('win' | 'lose')             结算短句，放完屋里的曲子自己回来
// 循环的首尾各多录了 PRE 秒，循环点落在里面，解码器差几毫秒也听不出接缝。
const BASE = new URL('../assets/music/', import.meta.url).href, V = typeof __BUILD__ === 'undefined' ? 'dev' : __BUILD__;
const LEN = { 'island-day': [40, 4, 102], 'island-night': [24, 4, 70], tavern: [64, 3, 134], bell: [40, 4, 124], spell: [32, 4, 86], holdem: [40, 4, 116], spy: [40, 4, 108] }; // 小节、拍、速度
const PRE = .3, FADE = 1.8, RATE = 32000, store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* 无痕模式 */ } } };
let ac = null, master = null, on = store.get('hd-music') !== '0', vol = Math.min(1, Math.max(0, +(store.get('hd-music-vol') ?? .35))), want = null, night = 0, cur = null, turn = 0;
const files = new Map(), spot = new Map();   // 曲子 → 停下时的位置
export const musicOn = () => on, musicVolume = () => vol;
const trackOf = (n) => (n === 'island' ? (night > .5 ? 'island-night' : 'island-day') : LEN[n] ? n : 'tavern');

// 解码成 32 kHz 省一半内存；只留最近两首
function load(name) {
  if (files.has(name)) { const p = files.get(name); files.delete(name); files.set(name, p); return p; }
  const p = fetch(`${BASE}${name}.m4a?v=${V}`).then((r) => { if (!r.ok) throw new Error(`${name} ${r.status}`); return r.arrayBuffer(); }).then((b) => new OfflineAudioContext(2, 1, RATE).decodeAudioData(b));
  files.set(name, p); p.catch(() => files.delete(name)); for (const k of files.keys()) { if (files.size <= 3) break; if (k !== 'win' && k !== 'lose') files.delete(k); } return p;
}
function ctx() {
  if (ac) return ac; try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; }
  master = ac.createGain(); master.gain.value = vol; master.connect(ac.destination); return ac;
}
// 等功率淡入淡出：中间不会凹下去
const curve = (from, to) => Float32Array.from({ length: 33 }, (_, i) => { const k = i / 32; return to > from ? Math.sin(k * Math.PI / 2) : Math.cos(k * Math.PI / 2) * from; });
const level = (n) => { const k = Math.min(1, (ac.currentTime - n.t0) / n.fade); return n.out ? 0 : Math.sin(k * Math.PI / 2); };
function drop(n, sec = FADE) {
  if (!n || n.out) return; const now = ac.currentTime, a = level(n); n.out = true; n.g.gain.cancelScheduledValues(0); n.g.gain.setValueCurveAtTime(curve(a, 0), now, sec); n.src.stop(now + sec + .05);
  if (n.len) spot.set(n.name, (n.at + now - n.t0) % n.len);
}
async function start(name, fade = FADE, delay = 0) {
  const my = ++turn; let buf; try { buf = await load(name); } catch (e) { console.warn('配乐没取到', e.message); return; } if (my !== turn || !on || !ctx()) return;
  if (cur && !cur.out && cur.name === name) return; drop(cur, fade);
  const L = LEN[name], len = L ? L[0] * L[1] * 60 / L[2] : 0, src = ac.createBufferSource(), g = ac.createGain(), t0 = ac.currentTime + delay, at = len ? spot.get(name) || 0 : 0; src.buffer = buf; src.connect(g).connect(master);
  if (len) { src.loop = true; src.loopStart = PRE / 2; src.loopEnd = PRE / 2 + len; }
  if (len) g.gain.setValueCurveAtTime(curve(0, 1), t0, fade); src.start(t0, len ? PRE + at : 0); cur = { name, src, g, t0, at, len, fade: len ? fade : .001 };
  if (!len) src.onended = () => { if (cur?.src === src && on && want) start(trackOf(want), 2.4); };
}
// 浏览器要等第一次点按才让出声
function awake(fn) {
  if (!ctx()) return; if (ac.state === 'running') return fn(); const evs = ['pointerdown', 'pointerup', 'keydown', 'touchend'], go = () => ac.resume().then(() => { if (ac.state !== 'running') return; for (const e of evs) removeEventListener(e, go, true); fn(); }).catch(() => {});
  for (const e of evs) addEventListener(e, go, true); go();
}
export function play(name) { want = name; if (on) awake(() => { if (want === name) start(trackOf(name)); }); }
export function sting(name) { if (on && ac?.state === 'running') start(name, .9, .05); }
export const preload = (name) => { if (on) load(trackOf(name)).catch(() => {}); };
export function setNight(k) { const was = trackOf('island'); night = k; if (want === 'island' && was !== trackOf('island') && cur) play('island'); }
export function setMusicOn(v) { v = !!v; if (v === on) return; on = v; store.set('hd-music', on ? '1' : '0'); if (on) want && play(want); else { turn++; drop(cur, .5); } }
export function setMusicVolume(v) { vol = Math.min(1, Math.max(0, v)); store.set('hd-music-vol', String(vol)); if (master) master.gain.setTargetAtTime(vol, ac.currentTime, .05); }
document.addEventListener('visibilitychange', () => { if (ac) (document.hidden ? ac.suspend() : ac.resume()).catch(() => {}); });
export const debug = () => ({ on, want, name: cur?.name, state: ac?.state, level: cur && ac ? level(cur) : 0, at: cur && ac ? cur.at + ac.currentTime - cur.t0 : 0, ac, master });
