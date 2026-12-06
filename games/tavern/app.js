import { genCode, myId, hostRoom, joinRoom, rememberRoom, codeFromInput, warmNet } from '../../shared/net.js?v=20261205202718';
import { FACES, WILD, FACE_NAME, MAX_PLAY, MIN_P, MAX_P, CHAMBERS, newGame, act, viewFor, botMove } from './engine.js?v=20261205202718';
import { sfx, gun, soundOn, toggleSound, getVolume, setVolume } from './sound.js?v=20261205202718';
import { avatarUrl, myAvatar, saveAvatar, editorHtml, bindEditor, randomAvatar } from '../../shared/avatar.js?v=20261205202718';
import { scoped } from '../../shared/account.js?v=20261205202718';
import { startMusic, musicOn, setMusicOn, musicVolume, setMusicVolume, nowPlaying, onMusicChange, MUSIC_CREDIT } from '../../shared/music.js?v=20261205202718';
import { gateHtml, bindGate } from '../../shared/gate.js?v=20261205202718';
import { joinParty } from '../../shared/party.js?v=20261205202718';
import { openPropMenu, playProp } from '../yaoshan/props.js?v=20261205202718';
import { mid, flyCard, flyCoin, burst, flash, vignette, shake, smoke, banner, reduced } from './vfx.js?v=20261205202718';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as'); // 调试：同一浏览器里扮演不同玩家
const ME = AS ? 'dbg_' + AS : myId();
let ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const HOST_KEY = (c) => `tavern-host-${c}`;
const STATE_KEY = (c) => `tavern-state-${c}`;
const GAME = '大话酒馆';
const A = (f) => `../../assets/tavern/${f}`;
const FACE_IMG = { ale: A('card-ale.webp'), roast: A('card-roast.webp'), cheese: A('card-cheese.webp'), jester: A('card-jester.webp') };
const BACK = A('card-back.webp');
const COIN = A('coin.webp');

let view = null;      // 正在显示的视图
let net = null;
let isHost = false;

// ---------- 小工具 ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function toast(t, bad) {
  document.querySelectorAll('.toast').forEach((x) => x.remove());
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d);
  if (bad) sfx.nope();
  setTimeout(() => d.classList.add('out'), 1900);
  setTimeout(() => d.remove(), 2200);
}
// 复制邀请链接：剪贴板不让用（非 https）时退回 execCommand，再不行把链接放在提示里
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {}
  const ta = Object.assign(document.createElement('textarea'), { value: t, readOnly: true });
  ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
  document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {}
  ta.remove();
  if (!ok) toast(t);
  return ok;
}
// 悬停提示：替掉浏览器自带的 title 小黄框，用 data-tip
let tipEl = null, tipT = 0;
function hideTip() { clearTimeout(tipT); tipEl?.remove(); tipEl = null; }
addEventListener('pointerover', (e) => {
  const el = e.pointerType === 'mouse' && e.target.closest?.('[data-tip]');
  if (!el || tipEl?.owner === el) return;
  hideTip();
  tipT = setTimeout(() => {
    if (!el.isConnected || !el.matches(':hover')) return;
    tipEl = Object.assign(document.createElement('div'), { className: 'tip', textContent: el.dataset.tip, owner: el });
    document.body.appendChild(tipEl);
    const r = el.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    const below = r.bottom + h + 10 < innerHeight;
    tipEl.style.left = Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2)) + 'px';
    tipEl.style.top = (below ? r.bottom + 8 : r.top - h - 8) + 'px';
  }, 380);
});
addEventListener('pointerout', (e) => { const o = tipEl?.owner; if (o && !o.contains(e.relatedTarget)) hideTip(); });
addEventListener('pointerdown', hideTip, true);
// 触屏：iOS 上要有一个 touchstart 监听，按钮的 :active 按下效果才会出现；牌桌里长按不弹菜单、图片拖不走
addEventListener('touchstart', () => {}, { passive: true });
addEventListener('contextmenu', (e) => { if (e.target.closest?.('.scene, .topbar, #vfx')) e.preventDefault(); });
addEventListener('dragstart', (e) => { if (e.target.closest?.('.scene, .topbar')) e.preventDefault(); });
// 快速一点时 :active 往往一帧都画不出来：按下就挂 .press，至少留 90ms，保证手指能看到按下去的那一下
const PRESSABLE = '.btn, button.ib, .por.clickable, .por.mine, .stool.addbot, .plate button.act, .letter, .deckbtn:not(.idle), .aved-grid button';
addEventListener('pointerdown', (e) => {
  const el = !e.button && e.target.closest?.(PRESSABLE);
  if (!el || el.disabled) return;
  el.classList.add('press');
  const t0 = performance.now();
  const off = () => {
    removeEventListener('pointerup', off, true); removeEventListener('pointercancel', off, true);
    setTimeout(() => el.classList.remove('press'), Math.max(0, 90 - (performance.now() - t0)));
  };
  addEventListener('pointerup', off, true); addEventListener('pointercancel', off, true);
}, true);
function setStatus(t) {
  const s = $('#status');
  s.textContent = t || '';
  s.classList.toggle('hidden', !t);
}
const inviteUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;
function getName() { return AS || localStorage.getItem('sanren-name') || ''; }

// ---------- 段位：记在自己的浏览器里 ----------
const RANK_KEY = scoped('tavern-rank') + (AS ? '-' + AS : '');
const TIERS = ['生客', '熟客', '常客', '老酒鬼', '赌棍', '酒馆传说'];
function myRank() {
  try { return { stars: 0, games: 0, wins: 0, last: '', ...JSON.parse(localStorage.getItem(RANK_KEY) || '{}') }; } catch { return { stars: 0, games: 0, wins: 0, last: '' }; }
}
function tierOf(stars) {
  const t = Math.min(TIERS.length - 1, Math.floor(stars / 3));
  const sub = t === TIERS.length - 1 ? stars - t * 3 : stars % 3;
  return { name: TIERS[t], sub, top: t === TIERS.length - 1 };
}
const tierHtml = (stars) => {
  const t = tierOf(stars);
  return `<span class="tier" data-tip="赢一局 +1 星，第一个出局 -1 星，3 星升一级">${t.name}<i>${t.top ? `★${t.sub}` : '★'.repeat(t.sub) + '☆'.repeat(3 - t.sub)}</i></span>`;
};
// 段位变化跟段位一起存下来，终局页刷新后还能显示
let rankDelta = myRank().delta || null;
function settleRank(v) {
  const key = `${v.room}-${v.gameNo}`;
  const r = myRank();
  if (r.last === key) { if (r.delta?.key === key) rankDelta = r.delta; return; }
  const won = v.winner === v.me;
  const first = v.players.length >= 3 && v.out[0] === v.me;
  const before = r.stars;
  r.games += 1; if (won) r.wins += 1;
  r.stars = Math.max(0, r.stars + (won ? 1 : first ? -1 : 0));
  r.last = key;
  r.delta = rankDelta = { key, before, after: r.stars };
  localStorage.setItem(RANK_KEY, JSON.stringify(r));
  setTimeout(pushIdent, 0);
}
const ident = () => ({ name: getName(), stars: myRank().stars, av: myAvatar(getName()) });
function pushIdent() { if (isHost) hostDo(ME, { type: 'join', ...ident() }); else net?.send({ t: 'hello', ...ident() }); }

// ---------- 顶栏按钮 ----------
const openDlg = (d) => { hideTip(); if (navigator.userActivation?.hasBeenActive) sfx.page(); d.showModal(); };
$('#btnRules').onclick = () => openDlg($('#rules'));
$('#btnInvite').onclick = async () => {
  if (await copyText(inviteUrl(ROOM))) { sfx.coin(); toast('邀请链接已复制'); }
};
// 开关旁的铃：打开时晃两下，关上时轻轻一沉
const ring = (box) => {
  const bell = box.nextElementSibling;
  if (!bell || reduced()) return;
  bell.animate(box.checked
    ? [{ rotate: '0deg' }, { rotate: '-22deg' }, { rotate: '14deg' }, { rotate: '-8deg' }, { rotate: '0deg' }]
    : [{ translate: '0 0' }, { translate: '0 3px' }, { translate: '0 0' }], { duration: box.checked ? 420 : 200, easing: 'ease-out' });
};
// 设置：音效开关、音量、回小镇
$('#btnSet').onclick = () => {
  const d = $('#setd'), snd = $('#setSnd'), vol = $('#setVol');
  const fill = (r) => r.style.setProperty('--p', r.value + '%');
  snd.checked = soundOn(); vol.value = Math.round(getVolume() * 100); vol.disabled = !soundOn(); fill(vol);
  snd.onchange = () => { if (snd.checked !== soundOn()) toggleSound(); vol.disabled = !soundOn(); sfx.coin(); ring(snd); };
  vol.oninput = () => { setVolume(vol.value / 100); fill(vol); };
  vol.onchange = () => sfx.coin();
  const mus = $('#setMus'), mvol = $('#setMusVol'), now = $('#setNow');
  const paintMusic = () => { mus.checked = musicOn(); mvol.disabled = !musicOn(); now.textContent = musicOn() && nowPlaying() ? nowPlaying() : ''; };
  mvol.value = Math.round(musicVolume() * 100); fill(mvol);
  mus.onchange = () => { setMusicOn(mus.checked); sfx.coin(); paintMusic(); ring(mus); };
  mvol.oninput = () => { setMusicVolume(mvol.value / 100); fill(mvol); };
  $('#setCredit').textContent = MUSIC_CREDIT;
  const off = onMusicChange(paintMusic);
  d.addEventListener('close', off, { once: true });
  paintMusic();
  openDlg(d);
};
startMusic('tavern');
$('#btnLog').onclick = () => openDlg($('#logd'));

// ---------- 进门：三个游戏共用的场景式入口（shared/gate，酒馆主题，招牌写英文名） ----------
// 吧台上放一枚铜币，点一下抛起来转几圈
// 招牌字体 Uncial Antiqua 的大写 P 像 D、D 像 d、小写 t 像 c，所以按钮不用 Play / Enter，改用 Bluff / Join
const GATE = { theme: 'tavern', title: 'Tall Tales', action: 'Bluff' };
const coinToy = () => `<button type="button" class="g-coin" aria-hidden="true" tabindex="-1"><img src="${A('coin.webp')}" alt=""></button>`;
const keepName = (n) => localStorage.setItem('sanren-name', n);
const normCode = (v) => { let c = codeFromInput(v); if (c.length === 4) c = 'T' + c; return c.length === 5 ? c : ''; };
function bindToy() {
  const b = app.querySelector('.g-coin');
  if (!b) return;
  b.onclick = () => {
    const img = b.firstElementChild;
    if (img.getAnimations().length) return;
    gun.load();
    img.animate([
      { transform: 'translateY(0) rotateX(0)' },
      { transform: 'translateY(-3.2em) rotateX(900deg)', offset: .45, easing: 'cubic-bezier(.3,0,.7,1)' },
      { transform: 'translateY(0) rotateX(1800deg)', offset: .9 },
      { transform: 'translateY(-.3em) rotateX(1800deg)', offset: .95 },
      { transform: 'translateY(0) rotateX(1800deg)' },
    ], { duration: 900, easing: 'ease-in' }).onfinish = () => sfx.coin();
  };
}
function renderHome() {
  document.body.classList.add('gatepage');
  setTimeout(warmNet, 2500);
  app.innerHTML = gateHtml({ ...GATE, extra: coinToy(), name: getName() });
  bindToy();
  bindGate(app, {
    onFail: () => gun.click(),
    normalize: normCode,
    onAction: (n) => { keepName(n); const code = 'T' + genCode(4); (AS ? sessionStorage : localStorage).setItem(HOST_KEY(code), '1'); enterRoom(code); },
    onJoin: (c, n) => { keepName(n); enterRoom(c); },
  });
}
function renderNameGate() {
  document.body.classList.add('gatepage');
  setTimeout(warmNet, 2500);
  app.innerHTML = gateHtml({ ...GATE, extra: coinToy(), action: 'Join', lock: false });
  bindToy();
  bindGate(app, { onFail: () => gun.click(), onAction: (n) => { keepName(n); sceneSwap(() => { start(); }); } });
}

// ---------- 房主 ----------
let st = null;
const lastSeen = new Map();
const offSince = new Map();
function saveState() { try { localStorage.setItem(STATE_KEY(ROOM), JSON.stringify(st)); } catch {} }
function broadcast() {
  saveState();
  if (net) for (const p of st.players) {
    if (p.id === ME || p.bot) continue;
    net?.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }
  onView(viewFor(st, ME));
  botStep();
}
const KICK_KEY = () => `tavern-kicked-${ROOM}`;
let kicked = new Set();
function hostDo(pid, a) {
  if (a.type === 'join' && kicked.has(pid)) { net?.sendTo(pid, { t: 'err', text: '你被房主请出了酒馆', fatal: true }); return; }
  const err = act(st, pid, a);
  if (!err && a.type === 'kick' && a.id) { kicked.add(a.id); localStorage.setItem(KICK_KEY(), JSON.stringify([...kicked])); net?.sendTo(a.id, { t: 'err', text: '你被房主请出了酒馆', fatal: true }); }
  if (err) {
    if (pid === ME) toast(err, true); else if (!pid.startsWith('bot_')) net?.sendTo(pid, { t: 'err', text: err });
    if (a.type === 'join') return;
  }
  broadcast();
}

// 机器人：只在房主页面里跑，只看它自己座位的视图。掉线超过一会儿的人也由它代打
// 每个机器人配一张对得上名字的肖像（序号见 assets/portraits），撞了桌上已有的就换一张没人用的
const BOTS = [['独眼老汤', 14], ['酒保玛姬', 5], ['铁匠约恩', 8], ['吟游诗人', 4], ['赌徒卡尔', 3], ['修士本笃', 6]];
const avIdx = (code) => (/^\d{6}$/.test(code || '') ? +code % 16 : -1);
function addBot() {
  const used = new Set(st.players.map((p) => p.name));
  const taken = new Set(st.players.map((p) => avIdx(p.av)));
  const [name, want] = BOTS.find(([n]) => !used.has(n)) || [`酒客${st.players.length}`, -1];
  let av = want >= 0 && !taken.has(want) ? want : -1;
  if (av < 0) { const free = Array.from({ length: 16 }, (_, k) => k).filter((k) => !taken.has(k)); av = free.length ? free[Math.floor(Math.random() * free.length)] : avIdx(randomAvatar()); }
  hostDo('bot_' + genCode(5), { type: 'join', name, stars: 0, av: String(av).padStart(6, '0') });
}
let botTimer = null, nextTimer = null;
const autoPlays = (p) => p.bot || (p.online === false && Date.now() - (offSince.get(p.id) || Date.now()) > 8000);
function botStep() {
  if (!isHost || !st) return;
  // 扣完扳机，演出结束后自动发下一轮
  if (st.phase === 'shot' && !nextTimer) {
    const k = st.ev.k;
    nextTimer = setTimeout(() => { nextTimer = null; if (st.phase === 'shot' && st.ev.k === k) hostDo(ME, { type: 'next' }); }, Math.max(0, busyUntil - Date.now()) + 1600);
  }
  if (botTimer) return;
  let who = -1;
  if (st.phase === 'play') who = st.turn;
  else if (st.phase === 'reveal') who = st.reveal.loser;
  const p = st.players[who];
  if (!p || !autoPlays(p)) return;
  const k = st.ev.k;
  const think = st.phase === 'reveal' ? 900 + Math.random() * 700 : 1000 + Math.random() * 1300;
  botTimer = setTimeout(() => {
    botTimer = null;
    if (st.ev.k !== k) return botStep();
    if (busyUntil > Date.now()) return botStep();
    try { const a = botMove(viewFor(st, p.id)); if (a) hostDo(p.id, a); } catch (e) { console.error(e); }
  }, Math.max(0, busyUntil - Date.now()) + think);
}

async function startHost() {
  isHost = true;
  try { kicked = new Set(JSON.parse(localStorage.getItem(KICK_KEY()) || '[]')); } catch { kicked = new Set(); }
  const saved = localStorage.getItem(STATE_KEY(ROOM));
  st = saved ? JSON.parse(saved) : newGame(ROOM, ME);
  // 先用本地状态把牌桌画出来（门等的就是这一下），再去连联机中继
  act(st, ME, { type: 'join', ...ident() });
  broadcast();
  net = await hostRoom(ROOM, {
    onStatus: setStatus,
    onMessage(from, m) {
      lastSeen.set(from, Date.now());
      const p = st.players.find((x) => x.id === from);
      if (p && p.online === false) { p.online = true; offSince.delete(from); broadcast(); }
      if (m.t === 'ping') { if (!p && st.phase !== 'lobby') net?.sendTo(from, { t: 'err', text: '这一局已经开始了', fatal: true }); return; }
      if (m.t === 'hello') {
        hostDo(from, { type: 'join', name: m.name, stars: m.stars, av: m.av });
        if (!kicked.has(from) && !st.players.find((x) => x.id === from)) net?.sendTo(from, { t: 'err', text: st.phase === 'lobby' ? '座位满了' : '这一局已经开始了', fatal: true });
        return;
      }
      if (m.t === 'act') hostDo(from, m.a);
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
    botStep();
  }, 4000);
}

// ---------- 加入者 ----------
let lastHostMsg = 0;
async function startGuest() {
  app.innerHTML = `<div class="scene lobby-scene"><div class="table"><div class="center lobby-center"><div class="deckbtn idle knock">${deckPile()}<b>${esc(ROOM)}</b><span class="waitline" id="knock">敲门<i></i></span></div></div></div></div>`;
  const since = Date.now();
  net = await joinRoom(ROOM, ME, {
    onStatus: setStatus,
    onMessage(m) {
      lastHostMsg = Date.now();
      if (m.t === 'view') onView(m.v);
      else if (m.t === 'fx') showFx(m);
      else if (m.t === 'err') {
        toast(m.text, true);
        if (m.fatal) { queue.length = 0; app.innerHTML = `<section class="panel"><h1>进不去</h1><p class="sub">${esc(m.text)}</p><a class="btn" href="./">回去</a></section>`; }
      }
    },
  });
  const hello = () => net.send({ t: 'hello', ...ident() });
  hello();
  setInterval(() => {
    if (!view) hello(); else net.send({ t: 'ping' });
    setStatus(view && Date.now() - lastHostMsg > 13000 ? '房主掉线了，等他回来' : '');
    const k = !view && $('#knock');
    if (k && Date.now() - since > 15000 && !k.classList.contains('nobody')) { k.classList.add('nobody'); k.innerHTML = '没人应门 · <a href="./">回去</a>'; }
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
  const por = (i) => app.querySelector(`.seat[data-i="${i}"] .por`);
  const toEls = (m.to === -1 ? (view?.players || []).map((_, i) => i).filter((i) => i !== m.from) : [m.to]).map(por).filter(Boolean);
  playProp({ kind: m.kind, fromEl: por(m.from), toEls, sceneEl: $('.scene'), fromName: view?.players[m.from]?.name || '' });
}
let lastFx = 0;
function sendFx(i, k) {
  if (Date.now() - lastFx < 1500) return toast('慢点扔', true);
  lastFx = Date.now();
  if (isHost) relayFx(ME, i, k); else net.send({ t: 'fx', to: i, kind: k });
}
function send(a) { if (isHost) hostDo(ME, a); else net.send({ t: 'act', a }); }

// ---------- 视图队列：一个事件的演出播完再画下一个 ----------
const queue = [];
let busyUntil = 0, pumpTimer = null, lastJson = '', dragging = false;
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
  if (w > 0 || dragging) { pumpTimer = setTimeout(() => { pumpTimer = null; pump(); }, Math.max(60, w)); return; }
  const v = queue.shift();
  if (!v) return;
  // 积压太多（比如切回前台）：直接跳到最新
  const skip = queue.length > 3;
  if (skip) { queue.length = 0; apply(v, true); return; }
  apply(v, false);
  if (queue.length) pump();
}
const hold = (ms) => { busyUntil = Math.max(busyUntil, Date.now() + ms); };

// ---------- 渲染 ----------
const AV_COLORS = ['#b5562f', '#3f7a52', '#4a5fa8', '#a37a22'];
const avImg = (p) => `<img src="${avatarUrl(p.av || p.name)}" alt="">`;
const faceCard = (f, cls = '') => `<span class="pc face ${cls}" data-f="${f}" style="background-image:url(${FACE_IMG[f]})"></span>`;
const backCard = (cls = '', style = '') => `<span class="pc back ${cls}" style="${style}"></span>`;
const pips = (p) => `<span class="pips">${Array.from({ length: CHAMBERS }, (_, k) => `<i class="${k < p.pulled ? 'spent' : ''}"></i>`).join('')}</span>`;

// 座位方位：轮次按顺时针走，下家在左手边
function seatPos(N, rel) {
  if (N === 2) return 't';
  if (N === 3) return rel === 1 ? 'tl' : 'tr';
  return ['', 'l', 't', 'r'][rel];
}

let sel = new Set();
let lastRound = -1, lastGame = -1;
function seatHtml(v, i) {
  const p = v.players[i];
  const N = v.players.length, rel = (i - v.me + N) % N;
  const mine = i === v.me;
  const turn = (v.phase === 'play' && v.turn === i) || (v.phase === 'reveal' && v.reveal?.loser === i);
  const fan = mine ? '' : `<span class="fan">${Array.from({ length: Math.min(p.count, 5) }, (_, k) => backCard('', `--k:${k - (Math.min(p.count, 5) - 1) / 2}`)).join('')}</span>`;
  return `
  <div class="seat pos-${mine ? 'me' : seatPos(N, rel)} ${turn ? 'turn' : ''} ${p.alive ? '' : 'dead'} ${p.online ? '' : 'off'}" data-i="${i}" style="--c:${AV_COLORS[i % 4]}">
    <div class="por">${avImg(p)}${p.coin ? `<img class="coin" src="${COIN}" alt="">` : ''}</div>
    <div class="plate"><b>${esc(p.name)}</b>${pips(p)}</div>
    ${mine ? '' : `<div class="hold">${fan}${p.alive && p.count ? `<em>${p.count}</em>` : ''}</div>`}
    ${p.online ? '' : '<span class="flag">掉线</span>'}
  </div>`;
}

function pileHtml(v) {
  // 每手牌落在桌心附近，位置由序号决定，重画时不乱跳
  const out = [];
  v.pile.forEach((x, k) => {
    const last = k === v.pile.length - 1 && v.phase === 'play';
    for (let j = 0; j < x.n; j++) {
      const s = (k * 7 + j * 3) % 11;
      const dx = (s - 5) * 5 + j * 12, dy = ((k * 5 + j) % 7 - 3) * 4, r = ((k * 37 + j * 23) % 50) - 25;
      out.push(backCard(`pl ${last ? 'top' : ''}`, `--x:${dx}px;--y:${dy}px;--r:${r}deg;z-index:${k * 3 + j}`));
    }
  });
  return out.join('');
}

function claimHtml(v) {
  if (!v.last || v.phase !== 'play') return '';
  const p = v.players[v.last.by];
  return `<div class="claim"><span class="cav">${avImg(p)}</span><b>${v.last.n}</b><span class="x">×</span>${faceCard(v.target, 'mini')}</div>`;
}

function handHtml(v) {
  const me = v.players[v.me];
  const hand = me.hand || [];
  const live = v.phase === 'play' && v.turn === v.me && !v.forced && me.alive;
  return `<div class="hand ${live ? 'live' : ''}" style="--n:${hand.length}">${hand.map((c, k) => `
    <div class="slot ${sel.has(c.id) ? 'sel' : ''}" data-id="${c.id}" style="--k:${k - (hand.length - 1) / 2}">
      ${faceCard(c.f)}
    </div>`).join('')}</div>`;
}

function actionsHtml(v) {
  const me = v.players[v.me];
  if (v.phase !== 'play' || v.turn !== v.me || !me.alive) return '';
  const canCall = v.last && v.last.by !== v.me;
  const n = sel.size;
  return `<div class="acts">
    ${canCall ? `<button id="btnCall" class="btn call ${v.forced ? 'must' : ''}">翻牌</button>` : ''}
    ${v.forced ? '' : `<button id="btnPlay" class="btn primary" ${n ? '' : 'disabled'}>出牌${n ? ` ${n}` : ''}</button>`}
  </div>`;
}

// 翻牌、扣扳机的舞台
function stageHtml(v) {
  const R = v.reveal;
  if (!R || !(v.phase === 'reveal' || v.phase === 'shot' || (v.phase === 'over' && v.shot))) return '';
  const L = v.players[R.loser];
  const mineGun = R.loser === v.me && v.phase === 'reveal';
  const sh = v.phase !== 'reveal' ? v.shot : null;
  return `
  <div class="stage ${sh ? (sh.dead ? 'bang' : 'safe') : ''}">
    <div class="rv"><span class="rvby" style="--c:${AV_COLORS[R.by % 4]}">${avImg(v.players[R.by])}</span>${R.cards.map((f) => faceCard(f, `big ${f === v.target || f === WILD ? 'ok' : 'bad'}`)).join('')}</div>
    <div class="verdict ${R.truth ? 'honest' : 'liar'}"><b>${R.truth ? '实话' : '撒谎'}</b></div>
    <div class="gunbox">
      <div class="who">${avImg(L)}<b>${esc(L.name)}</b></div>
      <div class="gun"><img class="revolver" src="${A('revolver.webp')}" alt=""></div>
      <div class="cyl" style="--turn:${-(L.pulled - 1) * 60}deg">
        <div class="drum"><img src="${A('cylinder.webp')}" alt="">${Array.from({ length: CHAMBERS }, (_, k) => `<i class="ch ${k < L.pulled ? 'spent' : ''}" style="--a:${k * 60}deg"></i>`).join('')}</div>
      </div>
      ${sh ? `<div class="result">${sh.dead ? '中弹' : '空膛'}</div>` : ''}
      ${mineGun ? `<div class="gunacts">
          ${L.coin && !R.spun ? `<button id="btnSpin" class="btn spin"><img src="${COIN}" alt="">转轮</button>` : ''}
          <button id="btnPull" class="btn trigger">扣扳机</button></div>` : ''}
    </div>
  </div>`;
}

function renderGame(v) {
  const N = v.players.length;
  const opp = Array.from({ length: N - 1 }, (_, k) => (v.me + 1 + k) % N);
  const meP = v.players[v.me];
  // 新的一轮：清掉选中的牌
  if (v.round !== lastRound || v.gameNo !== lastGame) sel.clear();
  hideTip();
  if (meP.hand) for (const id of [...sel]) if (!meP.hand.some((c) => c.id === id)) sel.delete(id);
  app.innerHTML = `
  <div class="scene n${N} ph-${v.phase}">
    <div class="table">
      <div class="opps">${opp.map((i) => seatHtml(v, i)).join('')}</div>
      <div class="center">
        <div class="target" data-tip="本轮的牌：${FACE_NAME[v.target] || ''}">${v.target ? faceCard(v.target, 'tg') : ''}</div>
        <div class="pile">${pileHtml(v)}${claimHtml(v)}</div>
        <div class="deck" data-tip="没发的牌">${v.rest ? backCard('dk') : ''}${v.rest ? `<em>${v.rest}</em>` : ''}</div>
      </div>
    </div>
    <div class="mebar">${seatHtml(v, v.me)}${actionsHtml(v)}</div>
    ${handHtml(v)}
    ${stageHtml(v)}
  </div>
  ${v.phase === 'over' ? overHtml(v) : ''}`;
  $('#logd ol').innerHTML = v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('');
  bindGame(v);
  lastRound = v.round; lastGame = v.gameNo;
}

// 按钮按下去以后保持“压住”的样子、不再接受点击，直到新画面把它换掉（防连点重复发送）
const commit = (b) => { b.classList.add('sent'); b.blur(); };
function bindActs() {
  $('#btnPlay')?.addEventListener('click', (e) => { if (sel.size) commit(e.currentTarget); playSel(); });
  $('#btnCall')?.addEventListener('click', (e) => { commit(e.currentTarget); sfx.pick(); send({ type: 'call' }); });
}
// 扣扳机：按住时击锤先扳起来、转轮往前顶一下；手指滑走就放下，松手才算扣
function bindTrigger() {
  const b = $('#btnPull'), stage = $('.stage');
  if (!b || !stage) return;
  const aim = (on) => { if (stage.classList.contains('aim') === on) return; stage.classList.toggle('aim', on); if (on) sfx.tick(); };
  b.addEventListener('pointerdown', (e) => { if (!e.button) aim(true); });
  const drop = () => setTimeout(() => { if (!b.classList.contains('sent')) aim(false); }, 0);
  b.addEventListener('pointerup', drop);
  b.addEventListener('pointercancel', drop);
  b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') drop(); });
  b.addEventListener('click', () => { aim(true); commit(b); $('#btnSpin')?.classList.add('sent'); send({ type: 'pull' }); });
}
function bindGame(v) {
  bindHand(v);
  bindActs();
  bindTrigger();
  $('#btnSpin')?.addEventListener('click', (e) => { commit(e.currentTarget); $('#btnPull')?.classList.add('sent'); send({ type: 'spin' }); });
  $('#again')?.addEventListener('click', () => send({ type: 'start' }));
  app.querySelectorAll('.seat .por').forEach((el) => {
    const i = +el.closest('.seat').dataset.i;
    el.classList.add('clickable');
    el.onclick = (e) => { e.stopPropagation(); openPropMenu(el, (k) => sendFx(k === 'coffee' ? -1 : i, k), i === v.me ? 'all' : ''); };
  });
}

function playSel(extra) {
  const ids = [...sel];
  if (extra != null && !ids.includes(extra)) ids.push(extra);
  if (!ids.length) return;
  if (ids.length > MAX_PLAY) return toast(`一次最多 ${MAX_PLAY} 张`, true);
  sel.clear();
  send({ type: 'play', ids });
}

// 手牌：悬停放大，点一下选中，往上拖到桌面出牌（连同已选的）
// 按下就有反馈（.press 抬一点），松手才算点；拖起来以后牌跟着手指走，按移动速度左右倾斜
function syncPlayBtn() {
  const b = $('#btnPlay');
  if (!b) return;
  const n = sel.size, was = b.textContent;
  b.disabled = !n;
  b.textContent = n ? `出牌 ${n}` : '出牌';
  if (n && b.textContent !== was && !reduced()) b.animate([{ scale: 1.08 }, { scale: 1 }], { duration: 200, easing: 'cubic-bezier(.2,1.6,.4,1)' });
}
function deny(slot) {
  toast(`一次最多 ${MAX_PLAY} 张`, true);
  const card = slot.firstElementChild;
  slot.classList.add('deny');
  setTimeout(() => slot.classList.remove('deny'), 320);
  if (!reduced()) card.animate([{ translate: '0 0' }, { translate: '-8px 0' }, { translate: '7px 0' }, { translate: '-5px 0' }, { translate: '3px 0' }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' });
  navigator.vibrate?.(30);
}
function bindHand(v) {
  const hand = $('.hand');
  if (!hand) return;
  const live = hand.classList.contains('live');
  const table = $('.table');
  hand.querySelectorAll('.slot').forEach((slot) => {
    const id = +slot.dataset.id;
    const card = slot.firstElementChild;
    let pid = null, sx = 0, sy = 0, sy0 = 0, moved = false, armed = false;
    let dx = 0, dy = 0, lx = 0, lt = 0, vx = 0, tilt = 0, sc = 1, raf = 0;
    // 拖动中每帧画一次：倾斜和缩放都向目标值缓动，手停下来牌也会慢慢摆正
    const paint = () => {
      tilt += (Math.max(-16, Math.min(16, vx * 12)) - tilt) * .22;
      vx *= .82;
      sc += ((armed ? .85 : 1.1) - sc) * .3;
      card.style.transform = `translate(${dx}px, ${dy}px) rotate(${tilt.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      raf = requestAnimationFrame(paint);
    };
    slot.onpointerenter = (e) => { if (e.pointerType === 'mouse' && !dragging) sfx.tick(); };
    slot.onpointerdown = (e) => {
      if (e.button) return;
      pid = e.pointerId; sx = lx = e.clientX; sy = sy0 = e.clientY; lt = e.timeStamp; moved = false; armed = false;
      slot.classList.add('press');
      try { slot.setPointerCapture(pid); } catch {}
    };
    slot.onpointermove = (e) => {
      if (pid !== e.pointerId) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      if (!moved) {
        if (Math.hypot(dx, dy) < 9 || !live) return;
        moved = true; dragging = true;
        slot.classList.remove('press');
        slot.classList.add('drag');
        hand.classList.add('dragging');
        table.classList.add('drop');
        sfx.pick();
        // 从牌当前的样子（悬停放大或选中抬起）接着拖，不先跳回原位
        const m = new DOMMatrix(getComputedStyle(card).transform);
        sy -= m.f; sc = Math.hypot(m.a, m.b) || 1; dy = e.clientY - sy;
        raf = requestAnimationFrame(paint);
      }
      const dt = Math.max(1, e.timeStamp - lt);
      vx = vx * .5 + ((e.clientX - lx) / dt) * .5; lx = e.clientX; lt = e.timeStamp;
      // 判定看手指实际往上拖了多远，不算牌原本悬停/选中时抬起的那一截
      const a = e.clientY - sy0 < -Math.max(80, slot.offsetHeight * .6);
      if (a !== armed) { armed = a; slot.classList.toggle('armed', a); table.classList.toggle('armed', a); if (a) sfx.tick(); }
    };
    const up = (e, cancel) => {
      if (pid !== e.pointerId) return;
      pid = null;
      slot.classList.remove('press');
      if (moved) {
        cancelAnimationFrame(raf);
        const go = armed && !cancel;
        dragging = false;
        slot.classList.remove('drag', 'armed');
        hand.classList.remove('dragging');
        table.classList.remove('drop', 'armed');
        if (go) { playSel(id); return; }
        // 没拖到桌上：去掉内联位置，牌按自己的过渡弹回手里
        card.style.transform = '';
        pump();
      } else if (!cancel && live) {
        if (sel.has(id)) sel.delete(id);
        else if (sel.size >= MAX_PLAY) return deny(slot);
        else sel.add(id);
        sfx.pick();
        slot.classList.toggle('sel', sel.has(id));
        if (sel.has(id) && !reduced()) card.animate([{ scale: 1.08 }, { scale: 1 }], { duration: 220, easing: 'cubic-bezier(.2,1.6,.4,1)' });
        syncPlayBtn();
      }
    };
    slot.onpointerup = (e) => up(e, false);
    slot.onpointercancel = (e) => up(e, true);
    slot.onlostpointercapture = (e) => up(e, true);
  });
}

// ---------- 结算：还是这张桌子，赢家的肖像在烛光里，其余人按出局先后排在下面 ----------
function overHtml(v) {
  const order = [v.winner, ...v.out.slice().reverse()].filter((i) => i >= 0);
  const w = v.players[v.winner];
  const won = v.winner === v.me;
  const mine = rankDelta && rankDelta.key === `${v.room}-${v.gameNo}`;
  const stat = (p) => { const s = p.stat || {}; return `<span class="st"><i>扣扳机 <em>${s.shots || 0}</em></i><i>拆穿 <em>${s.catches || 0}</em></i><i>骗过 <em>${s.fooled || 0}</em></i></span>`; };
  return `
  <div class="overlay"><div class="finale">
    <div class="champ">${w ? avImg(w) : ''}</div>
    <div class="ribbon ${won ? 'won' : 'lost'}"><b>${won ? '你活到了最后' : w ? `${esc(w.name)} 活到了最后` : '没人活下来'}</b></div>
    ${w ? stat(w) : ''}
    <div class="ranks">${order.slice(1).map((i, k) => { const p = v.players[i]; return `
      <div class="rk"><span class="no">${k + 2}</span><span class="av">${avImg(p)}</span><b>${esc(p.name)}${i === v.me ? '<small>你</small>' : ''}</b>${stat(p)}</div>`; }).join('')}
    </div>
    ${mine ? `<div class="rankline">${tierHtml(rankDelta.before)}${rankDelta.after !== rankDelta.before ? ` → ${tierHtml(rankDelta.after)}` : ''}</div>` : ''}
    ${v.isHost ? `<button id="again" class="deckbtn">${deckPile()}<b>再来一局</b></button>` : '<p class="waitline">等房主再开一局</p>'}
  </div></div>`;
}
const deckPile = () => `<span class="dpile">${[0, 1, 2].map((k) => backCard('', `--k:${k}`)).join('')}</span>`;

// ---------- 大厅：开局前的同一张牌桌，人就坐在牌局里的座位上 ----------
const LOBBY_POS = ['me', 'l', 't', 'r'];
let lobbyWho = null; // 上一次大厅里坐着谁，新来的人弹一下
const whoKey = (p) => `${p.name}|${p.av}`;
// 被请走的人：留一个替身在原处缩下去淡掉，新画面同时换上空座
function ghostOut(el) {
  if (!el || reduced()) return;
  const r = el.getBoundingClientRect();
  const g = el.cloneNode(true);
  g.classList.remove('arrive');
  g.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;transform:none;z-index:60;pointer-events:none`;
  document.body.appendChild(g);
  g.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: .7, translate: '0 10px' }], { duration: 220, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).onfinish = () => g.remove();
}
function renderLobby(v) {
  const n = v.players.length;
  const prevWho = lobbyWho;
  lobbyWho = new Set(v.players.map(whoKey));
  const seats = Array.from({ length: MAX_P }, (_, rel) => {
    const i = (v.me + rel) % MAX_P;
    return { rel, i, p: i < n ? v.players[i] : null };
  });
  const firstEmpty = seats.find((s) => !s.p && s.rel);
  const seatHtmlL = ({ rel, i, p }) => {
    const pos = LOBBY_POS[rel];
    if (!p) return `
      <div class="seat lob empty pos-${pos}">
        <button class="stool ${v.isHost && firstEmpty?.rel === rel ? 'addbot' : ''}" ${v.isHost && firstEmpty?.rel === rel ? '' : 'disabled'}><span class="cand"></span></button>
        <div class="plate"><b>空座</b>${v.isHost && firstEmpty?.rel === rel ? '<button class="act addbot">加个机器人</button>' : ''}</div>
      </div>`;
    const tags = [i === 0 ? '房主' : '', p.bot ? '机器人' : '', p.online ? '' : '掉线'].filter(Boolean).join(' · ');
    return `
      <div class="seat lob pos-${pos} ${p.online ? '' : 'off'} ${prevWho && !prevWho.has(whoKey(p)) ? 'arrive' : ''}" data-i="${i}" style="--c:${AV_COLORS[i % 4]}">
        <div class="por ${rel === 0 ? 'mine' : ''}" ${rel === 0 ? 'data-tip="换形象" role="button" tabindex="0"' : ''}>${avImg(p)}</div>
        <div class="plate"><b>${esc(p.name)}</b><span class="meta">${tierHtml(p.stars)}${tags ? `<small>${tags}</small>` : ''}</span>${rel === 0 ? '<button class="act" id="avBtn">换形象</button>' : ''}${v.isHost && rel > 0 ? `<button class="act kick" data-k="${i}">请走</button>` : ''}</div>
      </div>`;
  };
  app.innerHTML = `
  <div class="scene lobby-scene">
    <div class="table">
      <div class="opps">${seats.slice(1).map(seatHtmlL).join('')}</div>
      <div class="center lobby-center">
        ${v.isHost
          ? `<button id="go" class="deckbtn" ${n < MIN_P ? 'disabled' : ''}>${deckPile()}<b>${n < MIN_P ? `至少 ${MIN_P} 人` : `开局 · ${n} 人`}</b></button>`
          : `<div class="deckbtn idle">${deckPile()}<b>等房主开局</b></div>`}
        <button id="cp" class="letter"><img src="${A('letter.webp')}" alt=""><b>邀请</b><small>${esc(v.room)}</small></button>
      </div>
    </div>
    <div class="mebar lobby-me">${seatHtmlL(seats[0])}</div>
  </div>`;
  $('#cp').onclick = async () => {
    if (!(await copyText(inviteUrl(v.room)))) return;
    const b = $('#cp'); if (!b) return;
    b.classList.add('done'); b.querySelector('b').textContent = '已复制'; sfx.coin();
    setTimeout(() => { const x = $('#cp'); if (x) { x.classList.remove('done'); x.querySelector('b').textContent = '邀请'; } }, 1800);
  };
  $('#go')?.addEventListener('click', () => { sfx.deal(5); send({ type: 'start' }); });
  const openAv = () => openAvatar();
  app.querySelector('.por.mine')?.addEventListener('click', openAv);
  $('#avBtn')?.addEventListener('click', openAv);
  app.querySelectorAll('.kick').forEach((b) => b.onclick = () => { sfx.pick(); ghostOut(b.closest('.seat')); send({ type: 'kick', id: v.ids?.[+b.dataset.k] }); });
  app.querySelectorAll('.addbot').forEach((b) => b.onclick = () => { sfx.pick(); addBot(); });
}
// 换形象：弹出肖像选择
function openAvatar() {
  const d = $('#avd'), wrap = d.querySelector('.avwrap');
  const paint = () => {
    const code = myAvatar(getName());
    wrap.innerHTML = editorHtml(code);
    bindEditor(wrap, code, (c) => { saveAvatar(c); sfx.tick(); pushIdent(); paint(); });
  };
  paint();
  openDlg(d);
}

// ---------- 顶栏 ----------
function paintTop(v) {
  document.body.classList.remove('gatepage');
  const p = v.players[v.me];
  const on = !!p && v.phase !== 'lobby';
  document.body.classList.toggle('ingame', on);
  $('#tbMid').innerHTML = on && v.round ? `第 <b>${v.round}</b> 轮` : '';
  $('#tbGun').classList.toggle('hidden', !on);
  $('#tbCoin').classList.toggle('hidden', !on || !p.coin);
  if (on) $('#tbGun b').textContent = `${p.pulled}/${CHAMBERS}`;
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
  if (v.me < 0) { app.innerHTML = '<section class="panel"><h1>你不在这一局里</h1><a class="btn" href="./">回去</a></section>'; return; }
  if (v.phase === 'lobby') { hideTip(); renderLobby(v); return; }
  lobbyWho = null;
  const ev = v.ev;
  const fresh = !quiet && prev && prev.phase !== 'lobby' && ev && prev.ev && ev.k > prev.ev.k;
  // 出牌前记下自己那几张牌的位置，好让它们从手里飞出去
  const from = fresh && ev.type === 'play' && ev.by === v.me && ev.ids
    ? ev.ids.map((id) => { const el = app.querySelector(`.slot[data-id="${id}"] .pc`); return el ? { ...mid(el), f: el.dataset.f } : null; })
    : null;
  if (v.phase === 'over') settleRank(v);
  const before = handRects(), hadStage = !!app.querySelector('.stage');
  renderGame(v);
  // 舞台已经在场时重画（比如扣下扳机），不再从黑里淡入一遍，免得整块闪一下
  if (hadStage) app.querySelector('.stage')?.classList.add('cont');
  slideHand(before);
  if (!fresh) { if (!prev || prev.phase === 'lobby') introDeal(v, !prev); return; }
  if (ev.type === 'deal') { introDeal(v); banner(`第 ${v.round} 轮 · ${FACE_NAME[v.target]}`, 'round'); }
  else if (ev.type === 'play') animPlay(v, ev, from);
  else if (ev.type === 'call') animCall(v, ev);
  else if (ev.type === 'spin') animSpin(v, ev);
  else if (ev.type === 'pull') animPull(v, ev);
  myTurnCue(v, prev);
}

// 手牌重画前后对一下位置：出掉几张后，剩下的牌滑过去合拢，而不是一下跳到新位置
function handRects() {
  const m = new Map();
  app.querySelectorAll('.hand .slot').forEach((s) => m.set(s.dataset.id, s.getBoundingClientRect()));
  return m;
}
function slideHand(before) {
  if (!before.size || reduced()) return;
  app.querySelectorAll('.hand .slot').forEach((s) => {
    const a = before.get(s.dataset.id);
    if (!a) return;
    const b = s.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) + Math.abs(dy) < 1) return;
    s.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.3,1)' });
  });
}

function myTurnCue(v, prev) {
  const mine = v.phase === 'play' && v.turn === v.me && v.players[v.me].alive;
  const was = prev && prev.phase === 'play' && prev.turn === prev.me;
  if (mine && !was) {
    document.title = `轮到你 · ${GAME}`;
    if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(60);
    setTimeout(() => { if (view?.phase === 'play' && view.turn === view.me) { sfx.turn(); banner('轮到你'); } }, Math.max(0, busyUntil - Date.now()));
  }
  if (!mine) document.title = baseTitle;
}

// 发牌：牌从牌堆飞到各家，本轮的牌翻开
function introDeal(v, first) {
  if (first === true) return;
  // 四人桌 20 张全发完，桌上没有余牌：从桌心发，牌按余牌那张的大小飞
  const deck = $('.deck .pc');
  const d = deck ? mid(deck) : { ...mid($('.pile') || $('.center')), w: 60 };
  const slots = [...app.querySelectorAll('.hand .slot')];
  slots.forEach((s) => s.classList.add('hidden-in'));
  const seats = [...app.querySelectorAll('.opps .seat:not(.dead) .hold')];
  let k = 0;
  for (let r = 0; r < 5; r++) {
    seats.forEach((s) => { flyCard(d, { ...mid(s), w: 30 }, { w: 60, delay: k * 45, dur: 420 }); k++; });
    const s = slots[r];
    if (s) { const el = s.firstElementChild; flyCard(d, mid(el), { w: el.offsetWidth, delay: k * 45, dur: 460, rot: 0, onEnd: () => s.classList.remove('hidden-in') }); k++; }
  }
  sfx.deal(Math.min(10, k));
  const tg = $('.target');
  tg?.classList.add('reveal');
  setTimeout(() => sfx.flip(), k * 45 + 300);
  hold(k * 45 + 700);
}

function animPlay(v, ev, from) {
  const tops = [...app.querySelectorAll('.pile .pl.top')];
  tops.forEach((c) => c.classList.add('incoming'));
  const claim = $('.claim');
  claim?.classList.add('incoming');
  const seat = app.querySelector(`.seat[data-i="${ev.by}"] ${ev.by === v.me ? '.por' : '.hold'}`);
  const src = seat ? mid(seat) : mid($('.center'));
  tops.forEach((c, j) => {
    const a = from?.[j] || { ...src, w: 40 };
    const b = mid(c);
    flyCard(a, { ...b, w: c.offsetWidth }, {
      w: c.offsetWidth, delay: j * 90, dur: 480, face: from?.[j] ? FACE_IMG[from[j].f] : '',
      rot: parseFloat(c.style.getPropertyValue('--r')) || 0,
      onEnd: () => {
        c.classList.remove('incoming');
        // 落桌：先压扁一点再弹回，像拍在木头上
        if (!reduced()) c.animate([{ scale: 1.12 }, { scale: .96, offset: .45 }, { scale: 1 }], { duration: 200, easing: 'ease-out' });
      },
    });
  });
  sfx.slide(ev.n);
  setTimeout(() => claim?.classList.remove('incoming'), 480 + ev.n * 90);
  hold(560 + ev.n * 90);
}

function coinTo(i, from, delay) {
  const to = app.querySelector(`.seat[data-i="${i}"] .por`);
  const src = app.querySelector(`.seat[data-i="${from}"] .por`) || $('.center');
  if (!to) return;
  setTimeout(() => { flyCoin(mid(src), mid(to), COIN); setTimeout(() => sfx.coin(), 850); }, delay);
}

// 翻牌：拍桌、一张张翻开、盖章，然后把枪递给输的人
function animCall(v, ev) {
  const stage = $('.stage');
  if (!stage) return;
  const caller = app.querySelector(`.seat[data-i="${ev.caller}"] .por`);
  stage.classList.add('intro');
  const cards = [...stage.querySelectorAll('.rv .pc')];
  cards.forEach((c) => c.classList.add('down'));
  sfx.slam();
  if (caller) { burst(mid(caller), '#f2c15a', 12); shake(caller.closest('.seat'), 6, 300); }
  shake($('.table'), 5, 260);
  banner(`${esc(v.players[ev.caller].name)} 翻牌`);
  let t = 1100;
  cards.forEach((c) => {
    setTimeout(() => { c.classList.remove('down'); c.classList.add('flip'); sfx.flip(); }, t);
    t += 520;
  });
  t += 250;
  setTimeout(() => {
    stage.classList.add('judged');
    // 印章就是牌上那枚静态印章，这一下砸下来（样式 .stage.intro.judged .verdict b）
    shake(stage.querySelector('.rv'), 7, 260);
    if (ev.truth) sfx.honest(); else sfx.caught();
    if (ev.coin >= 0) coinTo(ev.coin, ev.caller, 300);
  }, t);
  t += 1500;
  setTimeout(() => { stage.classList.add('armed'); gun.pickup(); }, t);
  t += 700;
  setTimeout(() => stage.classList.remove('intro'), t);
  hold(t);
}

function animSpin(v, ev) {
  const stage = $('.stage');
  if (!stage) return;
  stage.classList.add('armed', 'judged');
  const cyl = stage.querySelector('.cyl');
  cyl.classList.add('spinning');
  burst(mid(cyl), '#f4cf6a', 10, .8);
  gun.spin(1.6);
  setTimeout(() => cyl.classList.remove('spinning'), 2000);
  hold(2100);
}

// 扣扳机：扳起击锤、心跳、扣下；空膛或枪响
function animPull(v, ev) {
  const stage = $('.stage');
  if (!stage) return;
  stage.classList.add('armed', 'judged', 'pulling');
  // 自己扣的：击锤在按下时已经扳起，接着这个姿势往下演
  if (ev.who === v.me) stage.querySelector('.gun')?.classList.add('cocked');
  const verdict = ev.dead ? 'bang' : 'safe';
  stage.classList.remove(verdict);
  const res = stage.querySelector('.result');
  res?.classList.add('wait');
  const g = stage.querySelector('.gun');
  const cyl = stage.querySelector('.cyl');
  const drum = cyl?.querySelector('.drum');
  // 演出开始时，这一枪的弹巢还没标出来，转轮停在上一枪的位置
  const ch = cyl?.querySelectorAll('.ch')[ev.chamber];
  ch?.classList.remove('spent');
  const prev = -(ev.chamber - 1) * 60, target = -ev.chamber * 60;
  if (drum) { drum.style.transition = 'none'; cyl.style.setProperty('--turn', `${prev}deg`); void drum.offsetWidth; drum.style.transition = ''; }
  const seat = app.querySelector(`.seat[data-i="${ev.who}"]`);
  seat?.classList.remove('dead');
  const pip = seat?.querySelectorAll('.pips i')[ev.chamber];
  pip?.classList.remove('spent');
  if (ev.who === v.me) $('#tbGun b').textContent = `${ev.chamber}/${CHAMBERS}`;
  // 1. 子弹亮出来：它在哪一格
  let ball = null;
  if (drum) {
    ball = document.createElement('i');
    ball.className = 'ch ball';
    ball.style.setProperty('--a', `${ev.bullet * 60}deg`);
    drum.appendChild(ball);
    gun.load();
  }
  // 2. 转轮转起来，越转越慢，停在这一枪的弹巢上
  setTimeout(() => {
    if (!drum) return;
    drum.style.transition = 'none';
    drum.style.setProperty('--from', `${prev - target - 1080}deg`);
    cyl.style.setProperty('--turn', `${target}deg`);
    cyl.classList.add('spinning');
    void drum.offsetWidth; drum.style.transition = '';
    gun.spin(1.5);
  }, 700);
  // 3. 扳起击锤、心跳、扣下
  setTimeout(() => { cyl?.classList.remove('spinning'); cyl?.classList.add('locked'); g.classList.add('cocked'); gun.cock(); }, 2350);
  setTimeout(() => gun.heart(2), 2700);
  setTimeout(() => gun.trigger(), 3950);
  const T = 4050;
  setTimeout(() => {
    g.classList.remove('cocked');
    g.classList.add(ev.dead ? 'fired' : 'snap');
    cyl?.classList.remove('locked');
    pip?.classList.add('spent');
    if (ev.who === v.me) $('#tbGun b').textContent = `${ev.chamber + 1}/${CHAMBERS}`;
    res?.classList.remove('wait');
    stage.classList.add(verdict);
    if (ev.dead) {
      ball?.classList.add('fire');
      ch?.classList.add('spent');
      gun.bang();
      flash('#fff', 520);
      setTimeout(() => vignette(), 60);
      shake(document.body, 18, 650);
      smoke(mid(g));
      burst(mid(g), '#ffcf7a', 18, 1.3);
      setTimeout(() => { seat?.classList.add('dead', 'falling'); gun.fall(); }, 450);
    } else {
      gun.click();
      ch?.classList.add('spent', 'hit');
      shake(g, 4, 180);
      setTimeout(() => { gun.phew(); stage.classList.add('relief'); ball?.classList.add('gone'); }, 450);
    }
  }, T);
  const end = T + (ev.dead ? 2300 : 1700);
  if (v.phase === 'over') {
    const ov = $('.overlay');
    ov?.classList.add('later');
    setTimeout(() => { ov?.classList.remove('later'); if (v.winner === v.me) sfx.win(); else sfx.lose(); }, end + 300);
  }
  hold(end);
}

// ---------- 启动 ----------
// 进房间不整页重载：只改地址栏，在页面里换场景（浏览器后退时再整页回去）
function enterRoom(code) {
  history.pushState(null, '', `?room=${encodeURIComponent(code)}${AS ? `&as=${encodeURIComponent(AS)}` : ''}`);
  ROOM = code;
  // 视图过渡的回调里不能等联机：start() 在第一次等待之前就把大厅画好了
  sceneSwap(() => { if (getName()) start(); else renderNameGate(); });
}
addEventListener('popstate', () => location.reload());

// 换场景用浏览器原生的视图过渡：旧画面推远淡出，新画面迎上来（样式在 shared/base.css 的 html.vt-scene）
function sceneSwap(update) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced || document.documentElement.classList.contains('door-shut')) { update(); return; }
  document.documentElement.classList.add('vt-scene');
  const t = document.startViewTransition(update);
  t.finished.finally(() => document.documentElement.classList.remove('vt-scene'));
}

async function start() {
  document.body.classList.remove('gatepage');
  // 调试身份（?as=）开的房记在 sessionStorage，不进“最近的房间”
  const hosting = !!(AS ? sessionStorage : localStorage).getItem(HOST_KEY(ROOM));
  rememberRoom('tavern', ROOM, !AS && hosting);
  joinParty({ game: 'tavern', room: ROOM, isHost: hosting });
  try {
    if (hosting) await startHost();
    else await startGuest();
  } catch (e) {
    setStatus('连不上酒馆，刷新再试');
  }
}

if (!localStorage.getItem('tavern-rules-seen')) { localStorage.setItem('tavern-rules-seen', '1'); setTimeout(() => openDlg($('#rules')), 400); }
if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
