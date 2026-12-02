import { genCode, myId, hostRoom, joinRoom, rememberRoom, codeFromInput, warmNet } from '../../shared/net.js?v=20261202000428';
import { GOODS, GOOD_NAME, MIN_P, MAX_P, newGame, act, viewFor, botReact, BOT_SKILL } from './engine.js?v=20261202115224';
import { sfx, soundOn, toggleSound, getVolume, setVolume, warm } from './sound.js?v=20261202000428';
import { avatarUrl, myAvatar, saveAvatar, editorHtml, bindEditor, randomAvatar } from '../../shared/avatar.js?v=20261202000428';
import { scoped } from '../../shared/account.js?v=20261202000428';
import { startMusic, playSting, musicOn, setMusicOn, musicVolume, setMusicVolume, nowPlaying, onMusicChange, MUSIC_CREDIT } from '../../shared/music.js?v=20261202000428';
import { gateHtml, bindGate } from '../../shared/gate.js?v=20261202000428';
import { openPropMenu, playProp } from '../yaoshan/props.js?v=20261202000428';
import { mid, flyCard, burst, flash, vignette, shake, banner, ripple, floatText, reduced } from './vfx.js?v=20261202000428';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as'); // 调试：同一浏览器里扮演不同玩家
const ME = AS ? 'dbg_' + AS : myId();
let ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const HOST_KEY = (c) => `bazaar-host-${c}`;
const STATE_KEY = (c) => `bazaar-state-${c}`;
const GAME = '集市钟';
const A = (f) => `../../assets/bazaar/${f}`;
const GOOD_IMG = Object.fromEntries(GOODS.map((g) => [g, A(`g-${g}.webp`)]));
const FLIP_MS = 300;        // 翻牌动画；翻到一半牌面露出来，从那一刻开始算反应时间
const FLIP_GAP = 650;       // 两次翻牌之间至少隔这么久（房主计时）
const AFTER_RING = 1300;    // 钟声判完以后，等收牌/罚牌的演出

let view = null;
let net = null;
let isHost = false;

// ---------- 小工具 ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(t) {
  document.querySelectorAll('.toast').forEach((x) => x.remove());
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2200);
}
function setStatus(t) {
  const s = $('#status');
  s.textContent = t || '';
  s.classList.toggle('hidden', !t);
}
const inviteUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;
function getName() { return AS || localStorage.getItem('sanren-name') || ''; }

// ---------- 牌面：一张空白牌，按点数摆上货 ----------
const PIPS = {
  1: [[50, 50]],
  2: [[33, 30], [67, 70]],
  3: [[28, 25], [50, 50], [72, 75]],
  4: [[31, 28], [69, 28], [31, 72], [69, 72]],
  5: [[29, 24], [71, 24], [50, 50], [29, 76], [71, 76]],
};
const PIP_SIZE = { 1: 66, 2: 50, 3: 44, 4: 42, 5: 39 };
const faceHtml = (c) => `<span class="face" data-g="${c.g}" data-n="${c.n}">${PIPS[c.n].map(([x, y], k) =>
  `<img src="${GOOD_IMG[c.g]}" alt="" style="left:${x}%;top:${y}%;width:${PIP_SIZE[c.n]}%;--r:${((c.id || 0) * 37 + k * 53) % 30 - 15}deg">`).join('')}</span>`;
$('#ruleFaces').innerHTML = GOODS.map((g, k) => `<span class="card mini"><span class="cf">${faceHtml({ g, n: k + 2, id: k })}</span></span>`).join('');

// ---------- 段位：记在自己的浏览器里 ----------
const RANK_KEY = scoped('bazaar-rank') + (AS ? '-' + AS : '');
const TIERS = ['学徒', '小贩', '摊主', '掌柜', '商会理事', '集市传说'];
function myRank() {
  try { return { stars: 0, games: 0, wins: 0, last: '', best: 0, ...JSON.parse(localStorage.getItem(RANK_KEY) || '{}') }; } catch { return { stars: 0, games: 0, wins: 0, last: '', best: 0 }; }
}
function tierOf(stars) {
  const t = Math.min(TIERS.length - 1, Math.floor(stars / 3));
  const sub = t === TIERS.length - 1 ? stars - t * 3 : stars % 3;
  return { name: TIERS[t], sub, top: t === TIERS.length - 1 };
}
const tierHtml = (stars) => {
  const t = tierOf(stars);
  return `<span class="tier" title="赢一局 +1 星，第一个出局 -1 星，3 星升一级">${t.name}<i>${t.top ? `★${t.sub}` : '★'.repeat(t.sub) + '☆'.repeat(3 - t.sub)}</i></span>`;
};
let rankDelta = null;
function settleRank(v) {
  const key = `${v.room}-${v.gameNo}`;
  const r = myRank();
  if (r.last === key) return;
  const won = v.winner === v.me;
  const first = v.players.length >= 3 && v.out[0] === v.me;
  const before = r.stars;
  r.games += 1; if (won) r.wins += 1;
  r.stars = Math.max(0, r.stars + (won ? 1 : first ? -1 : 0));
  const best = v.players[v.me]?.stat?.best || 0;
  if (best && (!r.best || best < r.best)) r.best = best;
  r.last = key;
  localStorage.setItem(RANK_KEY, JSON.stringify(r));
  rankDelta = { key, before, after: r.stars };
  setTimeout(pushIdent, 0);
}
const ident = () => ({ name: getName(), stars: myRank().stars, av: myAvatar(getName()) });
function pushIdent() { if (isHost) hostDo(ME, { type: 'join', ...ident() }); else net?.send({ t: 'hello', ...ident() }); }

// ---------- 顶栏按钮 ----------
$('#btnRules').onclick = () => $('#rules').showModal();
$('#btnInvite').onclick = async () => {
  const url = inviteUrl(ROOM);
  try { await navigator.clipboard.writeText(url); toast('链接已复制'); }
  catch { prompt('复制这个链接发给朋友：', url); }
};
$('#btnSet').onclick = () => {
  const d = $('#setd'), snd = $('#setSnd'), vol = $('#setVol');
  snd.checked = soundOn(); vol.value = Math.round(getVolume() * 100); vol.disabled = !soundOn();
  snd.onchange = () => { if (snd.checked !== soundOn()) toggleSound(); vol.disabled = !soundOn(); sfx.coin(); };
  vol.oninput = () => setVolume(vol.value / 100);
  vol.onchange = () => sfx.coin();
  const mus = $('#setMus'), mvol = $('#setMusVol'), now = $('#setNow');
  const paintMusic = () => { mus.checked = musicOn(); mvol.disabled = !musicOn(); now.textContent = musicOn() && nowPlaying() ? nowPlaying() : ''; };
  mvol.value = Math.round(musicVolume() * 100);
  mus.onchange = () => { setMusicOn(mus.checked); sfx.coin(); paintMusic(); };
  mvol.oninput = () => setMusicVolume(mvol.value / 100);
  $('#setCredit').textContent = MUSIC_CREDIT;
  const off = onMusicChange(paintMusic);
  d.addEventListener('close', off, { once: true });
  paintMusic();
  d.showModal();
};
let musicScene = '';
const music = (s) => { if (s !== musicScene) { musicScene = s; startMusic(s); } };
music('town');
$('#btnLog').onclick = () => $('#logd').showModal();

// ---------- 进门：共用的场景式入口（集市主题，摊位上挂的小铜钟是开一桌） ----------
// 招牌字体 Uncial Antiqua 的 P 像 D、小写 t 像 c，按钮上的字挑认得出的
const GATE = { theme: 'bazaar', title: 'Bazaar Bell', action: 'Open' };
const keepName = (n) => localStorage.setItem('sanren-name', n);
const normCode = (v) => { let c = codeFromInput(v); if (c.length === 4) c = 'B' + c; return c.length === 5 ? c : ''; };
function renderHome() {
  document.body.classList.add('gatepage');
  setTimeout(warmNet, 2500);
  app.innerHTML = gateHtml({ ...GATE, name: getName() });
  bindGate(app, {
    onFail: () => sfx.bad(),
    normalize: normCode,
    onAction: (n) => { keepName(n); sfx.ring(.6); const code = 'B' + genCode(4); (AS ? sessionStorage : localStorage).setItem(HOST_KEY(code), '1'); enterRoom(code); },
    onJoin: (c, n) => { keepName(n); enterRoom(c); },
  });
}
function renderNameGate() {
  document.body.classList.add('gatepage');
  setTimeout(warmNet, 2500);
  app.innerHTML = gateHtml({ ...GATE, action: 'Join', lock: false });
  bindGate(app, { onFail: () => sfx.bad(), onAction: (n) => { keepName(n); sfx.ring(.6); sceneSwap(() => { start(); }); } });
}

// ---------- 房主 ----------
let st = null;
const lastSeen = new Map();
const offSince = new Map();
function saveState() { try { localStorage.setItem(STATE_KEY(ROOM), JSON.stringify(st)); } catch {} }
// 每张桌面是什么时候发出去的；各个加入者到房主的往返时间（加入者自己量了报上来）
const verSentAt = new Map(), rttOf = new Map();
function broadcast() {
  saveState();
  if (!verSentAt.has(st.ver)) { verSentAt.set(st.ver, Date.now()); if (verSentAt.size > 30) verSentAt.delete(verSentAt.keys().next().value); }
  if (net) for (const p of st.players) {
    if (p.id === ME || p.bot) continue;
    net.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }
  onView(viewFor(st, ME));
  hostTick();
}
const KICK_KEY = () => `bazaar-kicked-${ROOM}`;
let kicked = new Set();
let lastFlipAt = 0, lastRingAt = 0, ringTimer = null, ringFirst = 0;
const ringLog = [];
// 收钟声的窗口：不是固定等多久，而是等到“还没敲的远方玩家，就算反应比眼下最快的还快，钟声也该到了”的那一刻。
// 他的钟声最晚到达 = 这张桌面发出的时刻 + 他的往返时间 + 翻牌动画一半 + 眼下最快的反应时间 + 一点抖动余量。
// 第一声是错的（那张桌面上没有 5 个）就不用等，同一张桌面不可能有人敲对。最多等 3.5 秒。
function scheduleResolve() {
  clearTimeout(ringTimer); ringTimer = null;
  if (!st.ring) { ringFirst = 0; return; }
  if (!ringFirst) ringFirst = Date.now();
  const c = st.ring.cands, ok = c.filter((x) => x.ok);
  let due = ringFirst + 180;
  if (ok.length) {
    const lead = ok.reduce((a, b) => (b.rt < a.rt ? b : a));
    const sent = verSentAt.get(lead.ver) || ringFirst;
    st.players.forEach((p, i) => {
      if (p.bot || p.id === ME || !p.alive || p.online === false || c.some((x) => x.i === i)) return;
      due = Math.max(due, sent + (rttOf.get(p.id) || 1500) + FLIP_MS / 2 + lead.rt + 300);
    });
  }
  due = Math.min(due, ringFirst + 3500);
  ringTimer = setTimeout(() => {
    ringTimer = null;
    if (params.has('debug')) ringLog.push({ wait: Date.now() - ringFirst, cands: st.ring?.cands.map((x) => ({ who: st.players[x.i].name, rt: Math.round(x.rt), ok: x.ok })) });
    ringFirst = 0; hostDo(ME, { type: 'resolve' });
  }, Math.max(0, due - Date.now()));
}
function hostDo(pid, a) {
  if (a.type === 'join' && kicked.has(pid)) { net?.sendTo(pid, { t: 'err', text: '你被房主请出了集市', fatal: true }); return; }
  if (a.type === 'resolve' && pid !== ME) return;
  // 翻牌节奏由房主把关：上一张刚翻、钟声刚判完，都先等一下，免得桌面在别人眼前一闪就没了
  if (a.type === 'flip' && st.phase === 'play' && (Date.now() - lastFlipAt < FLIP_GAP || Date.now() - lastRingAt < AFTER_RING)) return;
  const err = act(st, pid, a);
  if (!err && a.type === 'kick' && a.id) { kicked.add(a.id); localStorage.setItem(KICK_KEY(), JSON.stringify([...kicked])); net?.sendTo(a.id, { t: 'err', text: '你被房主请出了集市', fatal: true }); }
  if (err) {
    if (pid === ME) toast(err); else if (!pid.startsWith('bot_')) net?.sendTo(pid, { t: 'err', text: err });
    if (a.type === 'join') return;
  }
  if (!err && a.type === 'flip') { lastFlipAt = Date.now(); botsWatch(); }
  if (!err && a.type === 'resolve') lastRingAt = Date.now();
  if (!err && a.type === 'start') { lastFlipAt = Date.now() + 1200; botFlipK = -1; }
  if (a.type === 'ring' || a.type === 'resolve') scheduleResolve();
  broadcast();
}

// 机器人：只在房主页面里跑。每翻一张，各自按自己的眼力决定敲不敲、多久以后敲
const BOTS = [['鱼贩老贝', 14], ['面包师玛塔', 5], ['菜农约恩', 8], ['织工艾达', 4], ['货郎卡尔', 3], ['税吏本笃', 6]];
const avIdx = (code) => (/^\d{6}$/.test(code || '') ? +code % 16 : -1);
function addBot() {
  const used = new Set(st.players.map((p) => p.name));
  const taken = new Set(st.players.map((p) => avIdx(p.av)));
  const [name, want] = BOTS.find(([n]) => !used.has(n)) || [`摊主${st.players.length}`, -1];
  let av = want >= 0 && !taken.has(want) ? want : -1;
  if (av < 0) { const free = Array.from({ length: 16 }, (_, k) => k).filter((k) => !taken.has(k)); av = free.length ? free[Math.floor(Math.random() * free.length)] : avIdx(randomAvatar()); }
  hostDo('bot_' + genCode(5), { type: 'join', name, stars: 0, av: String(av).padStart(6, '0') });
}
const skillOf = (p) => BOT_SKILL[[...p.id].reduce((s, c) => s + c.charCodeAt(0), 0) % BOT_SKILL.length];
function botsWatch() {
  const ver = st.ver, snap = st.players.map((p) => ({ top: p.up[p.up.length - 1] || null }));
  st.players.forEach((p) => {
    if (!p.bot || !p.alive) return;
    const rt = botReact(snap, skillOf(p));
    if (rt == null) return;
    // 机器人也是等牌在房主屏幕上翻开才开始看
    setTimeout(() => {
      if (st.phase !== 'play' || st.reset > ver || st.ver - ver > 1) return;
      hostDo(p.id, { type: 'ring', ver, rt });
    }, FLIP_MS / 2 + rt);
  });
}
// 轮到机器人（或者掉线、发呆太久的人）翻牌
let botFlipK = -1, flipTimer = null, flipKey = '', turnSince = 0, turnWho = -1;
const autoPlays = (p) => p.bot || (p.online === false && Date.now() - (offSince.get(p.id) || Date.now()) > 6000);
function hostTick() {
  if (!isHost || !st || st.phase !== 'play') return;
  if (st.turn !== turnWho) { turnWho = st.turn; turnSince = Date.now(); }
  // 桌上有了新动静（换人翻、有人敲钟、判完）就按新情况重新排，不被上一轮“等真人翻牌”的长计时挡住
  const key = `${st.ev.k}:${st.turn}`;
  if (flipTimer && flipKey === key) return;
  clearTimeout(flipTimer); flipTimer = null; flipKey = key;
  const p = st.players[st.turn];
  if (!p) return;
  const idle = !p.bot && Date.now() - turnSince > 9000;
  const wait = autoPlays(p) || idle ? 0 : 9000 - (Date.now() - turnSince);
  // 只剩机器人在桌上时翻快一点
  const fast = !st.players.some((q) => q.alive && !q.bot);
  const gap = Math.max(lastFlipAt + FLIP_GAP + (fast ? 0 : 350 + Math.random() * 650), lastRingAt + AFTER_RING + 300, busyUntil, Date.now() + wait) - Date.now();
  const k = st.ev.k;
  flipTimer = setTimeout(() => {
    flipTimer = null;
    if (st.phase !== 'play') return;
    if (st.ev.k !== k || st.ring) return hostTick();
    const q = st.players[st.turn];
    if (!autoPlays(q) && Date.now() - turnSince < 9000) return hostTick();
    hostDo(q.id, { type: 'flip' });
  }, Math.max(60, gap));
}

async function startHost() {
  isHost = true;
  try { kicked = new Set(JSON.parse(localStorage.getItem(KICK_KEY()) || '[]')); } catch { kicked = new Set(); }
  const saved = localStorage.getItem(STATE_KEY(ROOM));
  st = saved ? JSON.parse(saved) : newGame(ROOM, ME);
  st.ring = null;
  act(st, ME, { type: 'join', ...ident() });
  broadcast();
  net = await hostRoom(ROOM, {
    onStatus: setStatus,
    onMessage(from, m) {
      lastSeen.set(from, Date.now());
      const p = st.players.find((x) => x.id === from);
      if (p && p.online === false) { p.online = true; offSince.delete(from); broadcast(); }
      if (m.t === 'ping') {
        if (m.ts) net?.sendTo(from, { t: 'pong', ts: m.ts });
        if (m.rtt > 0) rttOf.set(from, Math.min(5000, +m.rtt));
        if (!p && st.phase !== 'lobby') net?.sendTo(from, { t: 'err', text: '这一局已经开始了', fatal: true }); return; }
      if (m.t === 'hello') {
        hostDo(from, { type: 'join', name: m.name, stars: m.stars, av: m.av });
        if (!kicked.has(from) && !st.players.find((x) => x.id === from)) net?.sendTo(from, { t: 'err', text: st.phase === 'lobby' ? '座位满了' : '这一局已经开始了', fatal: true });
        return;
      }
      if (m.t === 'act' && m.a && m.a.type !== 'resolve') hostDo(from, m.a);
      if (m.t === 'fx') relayFx(from, m.to | 0, String(m.kind));
    },
  });
  act(st, ME, { type: 'join', ...ident() });
  broadcast();
  setInterval(() => {
    let changed = false;
    for (const p of st.players) {
      if (p.id === ME || p.bot) continue;
      const on = Date.now() - (lastSeen.get(p.id) || 0) < 15000;
      if ((p.online !== false) !== on) { p.online = on; changed = true; if (!on) offSince.set(p.id, Date.now()); }
    }
    if (changed) broadcast();
    else for (const p of st.players) if (p.id !== ME && !p.bot) net?.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
    hostTick();
  }, 4000);
}

// ---------- 加入者 ----------
let lastHostMsg = 0, rtt = 0;
const rttS = []; // 最近几次往返时间，取中位数：偶尔一次中继卡顿不把估计拉高
async function startGuest() {
  app.innerHTML = `<div class="scene lobby-scene"><div class="table"><div class="hub"><div class="bell idle">${bellImg()}<b class="cap">${esc(ROOM)}</b></div></div></div></div>`;
  net = await joinRoom(ROOM, ME, {
    onStatus: setStatus,
    onMessage(m) {
      lastHostMsg = Date.now();
      if (m.t === 'view') onView(m.v);
      else if (m.t === 'fx') showFx(m);
      else if (m.t === 'pong') { const r = Date.now() - m.ts; if (r >= 0 && r < 15000) { rttS.push(r); if (rttS.length > 5) rttS.shift(); rtt = [...rttS].sort((a, b) => a - b)[rttS.length >> 1]; } }
      else if (m.t === 'err') {
        toast(m.text);
        if (m.fatal) { queue.length = 0; app.innerHTML = `<section class="panel"><h1>进不去</h1><p class="sub">${esc(m.text)}</p><a href="./"><button class="btn">回去</button></a></section>`; }
      }
    },
  });
  const hello = () => net.send({ t: 'hello', ...ident() });
  // 量往返时间报给房主：房主据此决定收钟声要等多久
  const ping = () => net.send({ t: 'ping', ts: Date.now(), rtt: Math.round(rtt) });
  hello(); ping();
  setInterval(() => {
    if (!view) hello(); else ping();
    setStatus(view && Date.now() - lastHostMsg > 13000 ? '房主掉线了' : '');
  }, 3000);
}

function relayFx(from, to, kind) {
  const fi = st.players.findIndex((p) => p.id === from);
  if (fi < 0 || (to !== -1 && !st.players[to])) return;
  const msg = { t: 'fx', from: fi, to, kind };
  for (const p of st.players) if (p.id !== ME && !p.bot) net?.sendTo(p.id, msg);
  showFx(msg);
}
function showFx(m) {
  const por = (i) => app.querySelector(`.stall[data-i="${i}"] .por`);
  const toEls = (m.to === -1 ? (view?.players || []).map((_, i) => i).filter((i) => i !== m.from) : [m.to]).map(por).filter(Boolean);
  playProp({ kind: m.kind, fromEl: por(m.from), toEls, sceneEl: $('.scene'), fromName: view?.players[m.from]?.name || '' });
}
let lastFx = 0;
function sendFx(i, k) {
  if (Date.now() - lastFx < 1500) return;
  lastFx = Date.now();
  if (isHost) relayFx(ME, i, k); else net.send({ t: 'fx', to: i, kind: k });
}
function send(a) { if (isHost) hostDo(ME, a); else net.send({ t: 'act', a }); }

// ---------- 视图队列：一个事件的演出播完再画下一个 ----------
const queue = [];
let busyUntil = 0, pumpTimer = null, lastJson = '';
function onView(v) {
  const j = JSON.stringify(v);
  if (j === lastJson) return;
  lastJson = j;
  queue.push(v);
  pump();
}
function pump() {
  if (pumpTimer) return;
  const w = busyUntil - Date.now();
  if (w > 0) { pumpTimer = setTimeout(() => { pumpTimer = null; pump(); }, Math.max(30, w)); return; }
  const v = queue.shift();
  if (!v) return;
  // 积压太多（比如切回前台）：直接跳到最新
  if (queue.length > 4) { const last = queue.pop(); queue.length = 0; apply(last, true); return; }
  apply(v, false);
  if (queue.length) pump();
}
const hold = (ms) => { busyUntil = Math.max(busyUntil, Date.now() + ms); };

// ---------- 反应时间：从这一张桌面在自己屏幕上露出来开始算 ----------
let shownVer = 0, shownAt = 0, pressedVer = -1, pressedAt = 0, mineTimer = null;
function showTable(ver, delay = 0) {
  const set = () => { if (ver >= shownVer) { shownVer = ver; shownAt = performance.now(); } };
  if (delay) setTimeout(set, delay); else set();
}
function press() {
  const v = view;
  if (!v || v.phase !== 'play' || v.me < 0 || !v.players[v.me].alive) return;
  // 同一张桌面只能敲一次；判完之前不能再敲
  if (pressedVer === shownVer || performance.now() - pressedAt < 400) return;
  const rt = Math.round(performance.now() - shownAt);
  pressedVer = shownVer; pressedAt = performance.now();
  sfx.ring(1);
  swingBell(1);
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(25);
  app.querySelector('.hub')?.classList.add('mine');
  // 房主没收下这一声（桌面已经换了）就不会有判钟事件：几秒后自己熄掉，不一直亮着
  clearTimeout(mineTimer);
  mineTimer = setTimeout(() => app.querySelector('.hub')?.classList.remove('mine'), 4500);
  send({ type: 'ring', ver: shownVer, rt });
}
function flipMine() {
  const v = view;
  if (!v || v.phase !== 'play' || v.turn !== v.me || v.ringing.length || busyUntil > Date.now()) return;
  const deck = app.querySelector('.stall.me .stack');
  if (!deck || deck.classList.contains('sent')) return;
  deck.classList.add('sent');
  setTimeout(() => deck.classList.remove('sent'), 1200);
  sfx.pick();
  send({ type: 'flip' });
}
addEventListener('keydown', (e) => {
  if (e.target.closest?.('input, textarea, dialog[open]') || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.code === 'Space') { if (view?.phase === 'play') { e.preventDefault(); press(); } }
  else if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.key === 'f' || e.key === 'F') { if (view?.phase === 'play') { e.preventDefault(); flipMine(); } }
});
// 空格松开时，浏览器会“点一下”当前有焦点的按钮：刚点过牌叠的话，敲钟的空格会顺手再翻一张
addEventListener('keyup', (e) => {
  if (e.code === 'Space' && view?.phase === 'play' && !e.target.closest?.('input, textarea, dialog[open]')) e.preventDefault();
});

// ---------- 渲染 ----------
const avImg = (p) => `<img src="${avatarUrl(p.av || p.name)}" alt="">`;
const bellImg = () => `<span class="bwrap"><img class="bimg" src="${A('bell.webp')}" alt=""></span>`;
const card = (c, cls = '') => `<span class="card ${cls}">${c ? `<span class="cf">${faceHtml(c)}</span>` : ''}</span>`;
// 座位绕着钟排成一个椭圆，自己在正下方，顺时针往下轮
function seatXY(N, rel) {
  const a = Math.PI / 2 + rel * 2 * Math.PI / N;
  return [Math.cos(a), Math.sin(a)];
}
function stackHtml(n, big) {
  const k = Math.min(n, big ? 5 : 4);
  return `${Array.from({ length: k }, (_, j) => `<i style="--j:${j}"></i>`).join('')}${n ? `<em>${n}</em>` : ''}`;
}
function stallHtml(v, i) {
  const p = v.players[i];
  const N = v.players.length, rel = (i - v.me + N) % N;
  const [x, y] = seatXY(N, rel);
  const mine = i === v.me;
  const turn = v.phase === 'play' && v.turn === i;
  const side = Math.abs(x) < .3 ? (y > 0 ? 'b' : 't') : x < 0 ? 'l' : 'r';
  const under = Math.min(3, Math.max(0, p.up - 1));
  return `
  <div class="stall ${mine ? 'me' : ''} side-${side} ${turn ? 'turn' : ''} ${p.alive || pendingOut.has(i) ? '' : 'dead'} ${p.online ? '' : 'off'} ${v.ringing.includes(i) ? 'rang' : ''}" data-i="${i}" style="--x:${x.toFixed(3)};--y:${y.toFixed(3)}">
    <div class="pile">${Array.from({ length: under }, (_, j) => `<i style="--j:${j}"></i>`).join('')}${card(p.top, p.top ? 'top' : 'empty')}</div>
    <button class="stack ${mine && turn ? 'live' : ''}" ${mine ? '' : 'disabled tabindex="-1"'} aria-label="翻牌">${stackHtml(p.deck, mine)}</button>
    <div class="who"><span class="por">${avImg(p)}</span><b>${esc(p.name)}</b></div>
    ${p.online ? '' : '<span class="flag">掉线</span>'}
  </div>`;
}

function renderGame(v) {
  const N = v.players.length;
  const scene = app.querySelector('.scene.game');
  // 钟一直留在原处（它正在晃、正在响），只换四周的摊位和结算层
  if (scene && +scene.dataset.n === N && +scene.dataset.g === v.gameNo) {
    scene.className = `scene game n${N} ph-${v.phase}`;
    scene.querySelectorAll('.stall').forEach((x) => x.remove());
    scene.querySelector('.table').insertAdjacentHTML('beforeend', v.players.map((_, i) => stallHtml(v, i)).join(''));
    app.querySelector('.overlay')?.remove();
    if (v.phase === 'over') app.insertAdjacentHTML('beforeend', overHtml(v));
  } else {
    app.innerHTML = `
    <div class="scene game n${N} ph-${v.phase}" data-n="${N}" data-g="${v.gameNo}">
      <div class="table">
        <div class="hub"><button class="bell" id="bell" aria-label="敲钟">${bellImg()}</button></div>
        ${v.players.map((_, i) => stallHtml(v, i)).join('')}
      </div>
    </div>
    ${v.phase === 'over' ? overHtml(v) : ''}`;
    const bell = $('#bell');
    bell.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); press(); });
  }
  $('#logd ol').innerHTML = v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('');
  bindGame(v);
}

function bindGame(v) {
  app.querySelector('.stall.me .stack')?.addEventListener('click', flipMine);
  app.querySelector('.stall.me .pile')?.addEventListener('click', flipMine);
  $('#again')?.addEventListener('click', () => { sfx.ring(.7); send({ type: 'start' }); });
  app.querySelectorAll('.stall .por').forEach((el) => {
    const i = +el.closest('.stall').dataset.i;
    el.classList.add('clickable');
    el.onclick = (e) => { e.stopPropagation(); openPropMenu(el, (k) => sendFx(k === 'coffee' ? -1 : i, k), i === v.me ? 'all' : ''); };
  });
}

// ---------- 结算 ----------
function overHtml(v) {
  const order = [v.winner, ...v.out.slice().reverse()].filter((i) => i >= 0);
  const w = v.players[v.winner];
  const mine = rankDelta && rankDelta.key === `${v.room}-${v.gameNo}`;
  // 收摊定输赢看的是牌数，那就把牌数排在最前面
  const stat = (p) => { const s = p.stat || {}; return `<span class="st">${v.closed ? `<i>牌 <em>${p.cards ?? p.deck + p.up}</em></i>` : ''}<i>敲对 <em>${s.good || 0}</em></i><i>敲错 <em>${s.bad || 0}</em></i><i>最快 <em>${s.best ? (s.best / 1000).toFixed(2) + 's' : '—'}</em></i></span>`; };
  return `
  <div class="overlay"><div class="finale">
    <div class="champ">${w ? avImg(w) : ''}</div>
    <div class="ribbon"><b>${w ? `${esc(w.name)} 赢了` : '收摊'}</b></div>
    ${v.closed ? '<p class="closed">收摊</p>' : ''}
    ${w ? stat(w) : ''}
    <div class="ranks">${order.slice(1).map((i, k) => { const p = v.players[i]; return `
      <div class="rk"><span class="no">${k + 2}</span><span class="av">${avImg(p)}</span><b>${esc(p.name)}${i === v.me ? '<small>你</small>' : ''}</b>${stat(p)}</div>`; }).join('')}
    </div>
    ${mine ? `<div class="rankline">${tierHtml(rankDelta.before)}${rankDelta.after !== rankDelta.before ? ` → ${tierHtml(rankDelta.after)}` : ''}</div>` : ''}
    ${v.isHost ? `<button id="again" class="bell again">${bellImg()}<b class="cap">再来一局</b></button>` : '<p class="waitline">等房主再开一局</p>'}
  </div></div>`;
}

// ---------- 大厅：开局前的同一张桌子，人就坐在牌局里的位置上 ----------
function renderLobby(v) {
  const n = v.players.length;
  const seats = Array.from({ length: MAX_P }, (_, rel) => {
    const i = (v.me + rel) % MAX_P;
    return { rel, i, p: i < n ? v.players[i] : null };
  });
  const firstEmpty = seats.find((s) => !s.p && s.rel);
  const seatL = ({ rel, i, p }) => {
    const [x, y] = seatXY(MAX_P, rel);
    const side = Math.abs(x) < .3 ? (y > 0 ? 'b' : 't') : x < 0 ? 'l' : 'r';
    const pos = `style="--x:${x.toFixed(3)};--y:${y.toFixed(3)}"`;
    if (!p) {
      const can = v.isHost && firstEmpty?.rel === rel;
      return `
      <div class="stall lob empty side-${side}" ${pos}>
        <button class="crate ${can ? 'addbot' : ''}" ${can ? '' : 'disabled'} aria-label="空位"></button>
        <div class="who"><b>空位</b>${can ? '<small class="act">加个机器人</small>' : ''}</div>
      </div>`;
    }
    const tags = [i === 0 ? '房主' : '', p.bot ? '机器人' : '', p.online ? '' : '掉线'].filter(Boolean).join(' · ');
    return `
      <div class="stall lob side-${side} ${rel === 0 ? 'me' : ''} ${p.online ? '' : 'off'}" data-i="${i}" ${pos}>
        <div class="por big ${rel === 0 ? 'mine' : ''}" ${rel === 0 ? 'title="换形象" role="button" tabindex="0"' : ''}>${avImg(p)}</div>
        <div class="who"><b>${esc(p.name)}</b><span class="meta">${tierHtml(p.stars)}${tags ? `<small>${tags}</small>` : ''}</span>${rel === 0 ? '<small class="act" id="avBtn">换形象</small>' : ''}${v.isHost && rel > 0 ? `<small class="act kick" data-k="${i}">请走</small>` : ''}</div>
      </div>`;
  };
  app.innerHTML = `
  <div class="scene lobby-scene">
    <div class="table">
      <div class="hub">
        ${v.isHost
          ? `<button id="go" class="bell" ${n < MIN_P ? 'disabled' : ''}>${bellImg()}<b class="cap">${n < MIN_P ? `至少 ${MIN_P} 人` : `开张 · ${n} 人`}</b></button>`
          : `<div class="bell idle">${bellImg()}<b class="cap">等房主开张</b></div>`}
        <button id="cp" class="letter"><img src="../../assets/tavern/letter.webp" alt=""><b>复制邀请链接</b><small>${esc(v.room)}</small></button>
      </div>
      ${seats.map(seatL).join('')}
    </div>
  </div>`;
  $('#cp').onclick = async () => {
    const url = inviteUrl(v.room);
    try { await navigator.clipboard.writeText(url); } catch { prompt('复制这个链接发给朋友：', url); return; }
    const b = $('#cp'); if (!b) return;
    b.classList.add('done'); b.querySelector('b').textContent = '已复制'; sfx.coin();
    setTimeout(() => { const x = $('#cp'); if (x) { x.classList.remove('done'); x.querySelector('b').textContent = '复制邀请链接'; } }, 1800);
  };
  $('#go')?.addEventListener('click', () => { warm(); sfx.ring(.8); send({ type: 'start' }); });
  const openAv = () => openAvatar();
  app.querySelector('.por.mine')?.addEventListener('click', openAv);
  $('#avBtn')?.addEventListener('click', openAv);
  app.querySelectorAll('.kick').forEach((b) => b.onclick = () => send({ type: 'kick', id: v.ids?.[+b.dataset.k] }));
  app.querySelectorAll('.addbot').forEach((b) => b.onclick = () => { sfx.pick(); addBot(); });
}
function openAvatar() {
  const d = $('#avd'), wrap = d.querySelector('.avwrap');
  const paint = () => {
    const code = myAvatar(getName());
    wrap.innerHTML = editorHtml(code);
    bindEditor(wrap, code, (c) => { saveAvatar(c); sfx.tick(); pushIdent(); paint(); });
  };
  paint();
  d.showModal();
}

// ---------- 顶栏 ----------
function paintTop(v) {
  document.body.classList.remove('gatepage');
  const p = v.players[v.me];
  const on = !!p && v.phase !== 'lobby';
  document.body.classList.toggle('ingame', on);
  $('#tbCards').classList.toggle('hidden', !on);
  if (on) $('#tbCards b').textContent = p.deck;
  // 快收摊时顶栏中间倒数还能翻几张：不然局面突然就结束了
  const left = (v.maxFlips || 240) - (v.flips || 0), tm = $('#tbMid');
  const near = v.phase === 'play' && left <= 40;
  tm.classList.toggle('left', near); tm.classList.toggle('hot', near && left <= 10);
  tm.innerHTML = near ? `收摊<em>${left}</em>` : '';
  $('#roomTag').textContent = v.room;
  $('#roomTag').classList.toggle('hidden', !on);
  $('#btnInvite').classList.toggle('hidden', !on);
  $('#btnLog').classList.toggle('hidden', !on);
}

const baseTitle = document.title;
function apply(v, quiet) {
  const prev = view;
  view = v;
  paintTop(v);
  if (v.me < 0) { app.innerHTML = '<section class="panel"><h1>你不在这一局里</h1><a href="./"><button class="btn">回去</button></a></section>'; return; }
  if (v.phase === 'lobby') { music('town'); renderLobby(v); return; }
  const ev = v.ev;
  const fresh = !quiet && prev && prev.phase !== 'lobby' && ev && prev.ev && ev.k > prev.ev.k;
  // 收牌前记下桌上每张明牌在哪，好让它们飞向赢家
  const from = fresh && ev.type === 'ring' && ev.win >= 0
    ? [...app.querySelectorAll('.stall')].map((s) => { const c = s.querySelector('.card.top'); return c ? { i: +s.dataset.i, at: mid(c), w: c.offsetWidth, html: c.querySelector('.cf')?.innerHTML || '', g: c.querySelector('.face')?.dataset.g } : null; }).filter(Boolean)
    : null;
  // 这一下刚出局的人，等罚牌/翻牌演完、outCue 那一刻再灰掉盖叉
  pendingOut = new Set(fresh && v.phase === 'play' ? ev.out || [] : []);
  if (v.phase === 'over') settleRank(v);
  if (v.phase !== 'over') music('battle');
  renderGame(v);
  if (!fresh) {
    showTable(v.ver);
    if (!prev || prev.phase === 'lobby' || (ev?.type === 'deal' && prev.gameNo !== v.gameNo)) introDeal(v, !prev);
    myTurnCue(v, prev);
    return;
  }
  if (ev.type === 'deal') { showTable(v.ver); introDeal(v); }
  else if (ev.type === 'flip') animFlip(v, ev);
  else if (ev.type === 'press') animPress(v, ev);
  else if (ev.type === 'ring') { showTable(v.ver); animRing(v, ev, from); }
  if (v.phase === 'over') finale(v);
  myTurnCue(v, prev);
}

function myTurnCue(v, prev) {
  const mine = v.phase === 'play' && v.turn === v.me && v.players[v.me].alive;
  const was = prev && prev.phase === 'play' && prev.turn === prev.me;
  if (mine && !was) {
    document.title = `轮到你 · ${GAME}`;
    setTimeout(() => { if (view?.phase === 'play' && view.turn === view.me) sfx.turn(); }, Math.max(0, busyUntil - Date.now()));
  }
  if (!mine) document.title = baseTitle;
}

// 发牌：牌从钟下飞向各家的牌叠
function introDeal(v, first) {
  if (first === true) return;
  // 牌从钟座上发出去：起点按一张普通牌的大小，不按整个钟的宽度（否则第一帧是一张盖住半张桌子的巨牌）
  const bw = $('.hub .bwrap');
  const hub = { ...mid(bw || $('.hub')), w: 0 };
  const stacks = [...app.querySelectorAll('.stall .stack')];
  stacks.forEach((s) => s.classList.add('hidden-in'));
  let k = 0;
  for (let r = 0; r < 4; r++) stacks.forEach((s) => { const last = r === 3; const w = s.offsetWidth; flyCard({ ...hub, w: w * .8 }, { ...mid(s), w }, { w, delay: k * 40, dur: 380, onEnd: last ? () => s.classList.remove('hidden-in') : null }); k++; });
  sfx.deal(Math.min(12, k));
  hold(k * 40 + 420);
}

// 翻牌：从自己那叠翻起来，落到面前的明牌上
function animFlip(v, ev) {
  const stall = app.querySelector(`.stall[data-i="${ev.by}"]`);
  const c = stall?.querySelector('.card.top');
  const s = stall?.querySelector('.stack');
  if (c && s && !reduced()) {
    const a = mid(s), b = mid(c);
    c.style.setProperty('--fx', `${a.x - b.x}px`);
    c.style.setProperty('--fy', `${a.y - b.y}px`);
    c.classList.add('flipin');
  }
  sfx.flip();
  showTable(v.ver, FLIP_MS / 2);
  for (const j of ev.out || []) outCue(j, FLIP_MS + 200);
  hold(FLIP_MS + 40);
}

// 有人按下去了（判之前）：钟晃一下，那个人的名牌亮一下
function animPress(v, ev) {
  if (ev.by !== v.me) { sfx.ringFar(); swingBell(.6); }
  const por = app.querySelector(`.stall[data-i="${ev.by}"] .por`);
  if (por) ripple(mid(por), 'rgba(255, 214, 120, .9)', 1);
}
function swingBell(k) {
  const b = app.querySelector('.bwrap');
  if (!b || reduced()) return;
  b.getAnimations().forEach((a) => a.cancel());
  b.animate([
    { transform: 'rotate(0)' }, { transform: `rotate(${-16 * k}deg)`, offset: .14 }, { transform: `rotate(${12 * k}deg)`, offset: .34 },
    { transform: `rotate(${-7 * k}deg)`, offset: .54 }, { transform: `rotate(${4 * k}deg)`, offset: .72 }, { transform: 'rotate(0)' },
  ], { duration: 760, easing: 'ease-out' });
  ripple(mid(b), 'rgba(255, 230, 160, .85)', 2);
}

// 判钟：敲对的收牌，敲错的往外罚牌
function animRing(v, ev, from) {
  const stallOf = (i) => app.querySelector(`.stall[data-i="${i}"]`);
  const stackAt = (i) => { const s = stallOf(i)?.querySelector('.stack'); return s ? { ...mid(s), w: s.offsetWidth } : null; };
  let t = 0;
  app.querySelector('.hub')?.classList.remove('mine');
  if (ev.win >= 0) {
    const w = stallOf(ev.win);
    const por = w?.querySelector('.por');
    sfx.good();
    swingBell(1);
    if (por) { burst(mid(por), '#ffd36a', 16, 1.1); floatText({ ...mid(por), y: mid(por).y - 30 }, `${(ev.rt / 1000).toFixed(2)}s`, 'good'); }
    // 横幅上先是敲到钟的人，再是凑满的那种货：别人那一桌也一眼看得出是谁抢到的
    const wp = v.players[ev.win];
    banner(`${wp ? `<span class="bav">${avImg(wp)}</span>` : ''}<img src="${GOOD_IMG[ev.five]}" alt="">×5`, `five${ev.win === v.me ? ' mine' : ''}`);
    // 先把凑成 5 的那几张亮出来，再一起飞向赢家
    const dst = stackAt(ev.win);
    const ws = w?.querySelector('.stack');
    ws?.classList.add('hidden-in');
    (from || []).forEach((f, k) => {
      if (!dst) return;
      const gl = f.g === ev.five ? `<i class="glow"></i>` : '';
      const n = Math.min(3, ev.take.find((x) => x.i === f.i)?.n || 1);
      for (let j = 0; j < n; j++) {
        const el = flyCard({ ...f.at, w: f.w }, dst, { w: f.w, delay: 420 + k * 70 + j * 40, dur: 620, face: j === n - 1 ? `<span class="cf">${f.html}</span>${gl}` : '', rot: (Math.random() - .5) * 30, arc: 70, onEnd: k === from.length - 1 && j === n - 1 ? () => { ws?.classList.remove('hidden-in'); burst(dst, '#ffe7a8', 10, .6); } : null });
        el.classList.add('collect');
      }
    });
    setTimeout(() => sfx.sweep(ev.take.reduce((s, x) => s + x.n, 0)), 450);
    t = 420 + (from?.length || 1) * 70 + 700;
    if (!from?.length) ws?.classList.remove('hidden-in');
  }
  // 敲错 / 抢跑
  ev.bad.forEach((b, k) => {
    const s = stallOf(b.i);
    const por = s?.querySelector('.por');
    const at = t ? t - 300 : 0;
    setTimeout(() => {
      sfx.bad();
      if (b.i === v.me) { vignette('rgba(170, 30, 10, .55)', 900); shake($('.table'), 8, 360); }
      if (por) { shake(s, 9, 380); s.classList.add('wrong'); setTimeout(() => s.classList.remove('wrong'), 900); floatText({ ...mid(por), y: mid(por).y - 30 }, b.early ? '抢跑' : '敲错', 'bad'); }
      const src = stackAt(b.i);
      const pays = ev.pay.filter((p) => p.from === b.i);
      pays.forEach((p, j) => {
        const dst = stackAt(p.to);
        if (src && dst) flyCard(src, dst, { w: Math.min(src.w, 60), delay: 160 + j * 110, dur: 520, arc: 50 });
      });
      if (pays.length) setTimeout(() => sfx.slide(pays.length), 160);
    }, at + k * 260);
  });
  if (ev.bad.length) t = Math.max(t, (t ? t - 300 : 0) + ev.bad.length * 260 + 900);
  for (const j of ev.out || []) outCue(j, t + 100);
  hold(Math.max(t, 600));
}

let pendingOut = new Set();
function outCue(j, delay) {
  setTimeout(() => {
    const s = app.querySelector(`.stall[data-i="${j}"]`);
    if (!s) return;
    pendingOut.delete(j);
    s.classList.add('dead', 'falling');
    sfx.out();
    if (j === view?.me) banner('出局', 'out');
  }, delay);
}

function finale(v) {
  const ov = $('.overlay');
  ov?.classList.add('later');
  const t = Math.max(0, busyUntil - Date.now()) + 500;
  hold(t);
  setTimeout(() => {
    ov?.classList.remove('later');
    if (v.winner === v.me) { sfx.win(); playSting('victory'); flash('rgba(255, 236, 180, .7)', 600); }
    else { sfx.lose(); playSting('defeat'); }
    musicScene = '';
  }, t);
}

// ---------- 启动 ----------
function enterRoom(code) {
  history.pushState(null, '', `?room=${encodeURIComponent(code)}${AS ? `&as=${encodeURIComponent(AS)}` : ''}${params.has('debug') ? '&debug=1' : ''}`);
  ROOM = code;
  sceneSwap(() => { if (getName()) start(); else renderNameGate(); });
}
addEventListener('popstate', () => location.reload());

function sceneSwap(update) {
  const reducedM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reducedM || document.documentElement.classList.contains('door-shut')) { update(); return; }
  document.documentElement.classList.add('vt-scene');
  const t = document.startViewTransition(update);
  t.finished.finally(() => document.documentElement.classList.remove('vt-scene'));
}

async function start() {
  document.body.classList.remove('gatepage');
  const hosting = !!(AS ? sessionStorage : localStorage).getItem(HOST_KEY(ROOM));
  rememberRoom('bazaar', ROOM, !AS && hosting);
  try {
    if (hosting) await startHost();
    else await startGuest();
  } catch (e) {
    setStatus('连不上联机中继：' + (e.message || e) + '。检查网络后刷新。');
  }
}

// 本地调试：网址带 debug 时可以在控制台里读当前视图、替自己敲钟
if (params.has('debug')) window.__bz = { view: () => view, busy: () => busyUntil - Date.now(), press, flip: flipMine, state: () => st, shown: () => ({ shownVer, shownAt }), host: (pid, a) => hostDo(pid, a), bcast: () => broadcast(), rings: () => ringLog, rtt: () => (isHost ? Object.fromEntries(rttOf) : rtt), rttS: () => rttS };
// 第一次来先看规则：等推门动画放完再摊开，别压在门板上
if (!localStorage.getItem('bazaar-rules-seen')) {
  localStorage.setItem('bazaar-rules-seen', '1');
  const root = document.documentElement;
  const show = () => (root.classList.contains('door-shut') || root.classList.contains('door-opening') ? setTimeout(show, 200) : setTimeout(() => $('#rules').open || $('#rules').showModal(), 300));
  setTimeout(show, 400);
}
if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
