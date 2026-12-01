// 背景音乐：首页和三个游戏共用。每个场景一份小歌单，轮流放，换曲时交叉淡入淡出。
// 曲目都是 OpenGameArt 上的 CC0 作品（RandomMind，对局紧张时那首是 Spring Spring）（来源记在 art-src/music-src/SOURCES.txt）。
// 设置（开关、音量）存在 localStorage，所有页面共用一份。
//
// 用法：import { startMusic, musicOn, setMusicOn, musicVolume, setMusicVolume, nowPlaying, MUSIC_CREDIT } from '../../shared/music.js?v=20261201144827';
//       startMusic('tower')   // 'town' | 'tower' | 'council' | 'tavern' | 'battle'（对局） | 'tense'（有人快赢）
//       playSting('victory')  // 'victory' | 'defeat'：结算时放一段短尾声，之后安静，直到下一次 startMusic

export const MUSIC_CREDIT = '配乐：RandomMind、Spring Spring（OpenGameArt，CC0）';
const BASE = new URL('../assets/music/', import.meta.url).href;
const LISTS = {
  town: [['town-market', 'Market Day'], ['town-harvest', 'Harvest Season']],
  tower: [['tower-bard', "The Bard's Tale"], ['tower-explore', 'Exploration']],
  council: [['council-feast', "King's Feast"], ['council-rejoice', 'Rejoicing']],
  tavern: [['tavern-inn', 'The Old Tower Inn'], ['tavern-minstrel', 'Minstrel Dance']],
  battle: [['battle-march', 'Battle']],
  tense: [['tense-war', 'War Theme']],
};
const FADE = 2.5; // 交叉淡入淡出的秒数

const KEY_ON = 'hd-music', KEY_VOL = 'hd-music-vol';
let on = localStorage.getItem(KEY_ON) !== '0';
let vol = Math.min(1, Math.max(0, +(localStorage.getItem(KEY_VOL) ?? .35)));
export const musicOn = () => on;
export const musicVolume = () => vol;

let ac = null, master = null, scene = null, idx = 0, cur = null, title = '', timer = null;
const listeners = new Set();
export const onMusicChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const notify = () => listeners.forEach((fn) => { try { fn({ on, vol, title }); } catch {} });
export const nowPlaying = () => title;

function ctx() {
  if (ac) return ac;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = vol;
    master.connect(ac.destination);
  } catch { ac = null; }
  return ac;
}

// 文件整个取回来（经过离线缓存，第二次不再下载），交给 <audio> 边播边解码（整首解码成 PCM 一首就要几十 MB 内存）
const urls = new Map();
async function load(name) {
  if (urls.has(name)) return urls.get(name);
  const p = fetch(BASE + name + '.m4a').then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => URL.createObjectURL(b));
  urls.set(name, p);
  p.catch(() => urls.delete(name));
  return p;
}

async function playNext() {
  clearTimeout(timer);
  if (!on || !scene || sting || !ctx()) return;
  const list = LISTS[scene];
  const [name, t] = list[idx % list.length];
  idx++;
  let url;
  try { url = await load(name); } catch { timer = setTimeout(playNext, 8000); return; }
  if (!on || !scene || sting) return;
  const el = new Audio(url);
  el.preload = 'auto';
  const src = ac.createMediaElementSource(el), g = ac.createGain();
  src.connect(g).connect(master);
  const now = ac.currentTime;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(1, now + FADE);
  try { await el.play(); } catch { timer = setTimeout(playNext, 8000); return; }
  if (cur) fadeOut(cur);
  cur = { el, src, g };
  title = t;
  notify();
  // 下一首提前开始淡入，和这一首的结尾重叠
  const schedule = () => { timer = setTimeout(playNext, Math.max(5, (el.duration || 120) - el.currentTime - FADE) * 1000); };
  if (el.readyState >= 1) schedule(); else el.addEventListener('loadedmetadata', schedule, { once: true });
  // 顺手把下一首先取回来
  const [nextName] = list[idx % list.length];
  load(nextName).catch(() => {});
}

function fadeOut(node, sec = FADE) {
  const t = ac.currentTime;
  try {
    node.g.gain.cancelScheduledValues(t);
    node.g.gain.setValueAtTime(node.g.gain.value, t);
    node.g.gain.linearRampToValueAtTime(0, t + sec);
    setTimeout(() => { node.el.pause(); node.src.disconnect(); node.g.disconnect(); }, (sec + .1) * 1000);
  } catch {}
}

function stopAll() {
  clearTimeout(timer);
  if (cur && ac) fadeOut(cur, .6);
  cur = null;
  title = '';
  notify();
}

// 浏览器不让没有点击就出声：音频环境起不来时，等第一次点击或按键再开始
function whenAllowed(fn) {
  if (ac && ac.state === 'running') { fn(); return; }
  const go = () => {
    if (!ctx()) return;
    ac.resume().then(() => { if (ac.state === 'running') { off(); fn(); } }).catch(() => {});
  };
  const off = () => ['pointerdown', 'keydown', 'touchend'].forEach((e) => removeEventListener(e, go, true));
  ['pointerdown', 'keydown', 'touchend'].forEach((e) => addEventListener(e, go, true));
  if (ctx()) ac.resume().then(() => { if (ac.state === 'running') { off(); fn(); } }).catch(() => {});
}

// 第一次进页面时有门的动画和大量绘制，等一会儿再开始取音乐；之后在页面里换场景就马上交叉淡入
let started = false;
export function startMusic(name) {
  if (!LISTS[name]?.length) return;
  if (scene === name && cur && !sting) return;
  scene = name;
  sting = null;
  idx = Math.floor(Math.random() * LISTS[name].length);
  if (!on) return;
  clearTimeout(timer);
  if (started) whenAllowed(playNext);
  else { started = true; timer = setTimeout(() => whenAllowed(playNext), 1200); }
}

// 一段只放一次的短曲（结算的胜利/失败尾声）：当前曲子淡出，放完就安静，等下一次 startMusic
const STINGS = { victory: 'sting-victory', defeat: 'sting-defeat' };
let sting = null;
export async function playSting(name) {
  const file = STINGS[name];
  if (!file || !on || !ctx()) return;
  clearTimeout(timer);
  sting = name;
  let url;
  try { url = await load(file); } catch { return; }
  if (sting !== name || !on) return;
  whenAllowed(async () => {
    if (sting !== name || !on) return;
    const el = new Audio(url), src = ac.createMediaElementSource(el), g = ac.createGain();
    src.connect(g).connect(master);
    g.gain.value = 1;
    if (cur) fadeOut(cur, 1.2);
    try { await el.play(); } catch { return; }
    cur = { el, src, g };
    title = '';
    notify();
  });
}

export function setMusicOn(v) {
  on = !!v;
  localStorage.setItem(KEY_ON, on ? '1' : '0');
  if (on) whenAllowed(playNext); else stopAll();
  notify();
}

export function setMusicVolume(v) {
  vol = Math.min(1, Math.max(0, v));
  localStorage.setItem(KEY_VOL, String(vol));
  if (master && ac) master.gain.setTargetAtTime(vol, ac.currentTime, .05);
  notify();
}

// 切到别的标签页就暂停，回来接着放
document.addEventListener('visibilitychange', () => {
  if (!ac) return;
  if (document.hidden) ac.suspend().catch(() => {});
  else if (on && cur) ac.resume().catch(() => {});
});
