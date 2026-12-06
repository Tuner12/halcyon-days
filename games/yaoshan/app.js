import { genCode, myId, hostRoom, joinRoom, rememberRoom, roomName, codeFromInput, warmNet } from '../../shared/net.js?v=20261205202718';
import { SPELLS, TALENTS, COMBO, HAND, MAX_HP, WIN, MIN_P, MAX_P, newGame, act, viewFor } from './engine.js?v=20261205202718';
import { openPropMenu, playProp } from './props.js?v=20261205202718';
import { sfx, soundOn, toggleSound, getVolume, setVolume } from './sound.js?v=20261205202718';
import { myAvatar, saveAvatar, randomAvatar, COUNT as AV_COUNT } from '../../shared/avatar.js?v=20261205202718';
import { gateHtml, bindGate } from '../../shared/gate.js?v=20261205202718';
import { joinParty } from '../../shared/party.js?v=20261205202718';
import { startMusic, playSting, musicOn, setMusicOn, musicVolume, setMusicVolume, nowPlaying, onMusicChange, MUSIC_CREDIT } from '../../shared/music.js?v=20261205202718';
import { scoped } from '../../shared/account.js?v=20261205202718';
import { playCast, turnBanner, mid, node as fxNode, T as fxT } from './vfx.js?v=20261205202718';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as'); // 调试：同一浏览器里扮演不同玩家
const ME = AS ? 'dbg_' + AS : myId();
let ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const HOST_KEY = (c) => `yaoshan-host-${c}`;
const STATE_KEY = (c) => `yaoshan-state-${c}`;
const GAME = '盲咒';

let view = null;
let net = null;
let isHost = false;

// ---------- 小工具 ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(t) {
  document.querySelector('.toast')?.remove();
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d);
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 250); }, 2000);
}
// 联机状态：顶栏下面挂一块小木牌，字后面三个点慢慢闪；出错的那种（连不上）不闪
function setStatus(t, bad = false) {
  const s = $('#status');
  if (!t) { s.classList.add('hidden'); s.textContent = ''; return; }
  s.innerHTML = `<span>${esc(t)}</span>${bad ? '' : '<i></i><i></i><i></i>'}`;
  s.classList.toggle('bad', bad);
  s.classList.remove('hidden');
}
// 悬停提示：小木牌，代替浏览器自带的 title 黄框。只给鼠标，触屏不弹
const tipEl = document.createElement('div');
tipEl.className = 'tip hidden';
document.body.appendChild(tipEl);
let tipTimer = 0, tipFor = null;
const hideTip = () => { clearTimeout(tipTimer); tipFor = null; tipEl.classList.add('hidden'); };
addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  const t = e.target.closest?.('[data-tip]');
  if (t === tipFor) return;
  hideTip();
  if (!t || !t.dataset.tip) return;
  tipFor = t;
  tipTimer = setTimeout(() => {
    if (!tipFor?.isConnected) return;
    tipEl.textContent = t.dataset.tip;
    tipEl.classList.remove('hidden');
    const r = t.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    let y = r.bottom + 8;
    if (y + h > innerHeight - 6) y = r.top - h - 8;
    tipEl.style.left = `${Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2))}px`;
    tipEl.style.top = `${y}px`;
  }, 380);
});
addEventListener('pointerdown', hideTip, true);
// 按下的即时反馈：手指一碰就加 .down（样式表里和 :active 同样处理），不等浏览器判断是不是在滚动；松手、取消就去掉
const PRESSABLE = 'button, .dbtn, .av.clickable, .setrow, .h-crystal';
let pressedEl = null, lastPointer = 'mouse';
const unpress = () => { pressedEl?.classList.remove('down'); pressedEl = null; };
addEventListener('pointerdown', (e) => {
  lastPointer = e.pointerType;
  if (e.button) return;
  const t = e.target.closest?.(PRESSABLE);
  unpress();
  if (!t || t.disabled || t.querySelector?.(':scope > input:disabled')) return;
  pressedEl = t; t.classList.add('down');
}, true);
addEventListener('pointerup', unpress, true);
addEventListener('pointercancel', unpress, true);
addEventListener('blur', unpress);
// iOS Safari 要页面上有 touchstart 监听才给 :active；手指长按桌面不弹系统菜单
addEventListener('touchstart', () => {}, { passive: true });
addEventListener('contextmenu', (e) => { if (lastPointer !== 'mouse' && e.target.closest?.('#app, .topbar, .pm')) e.preventDefault(); });
addEventListener('scroll', hideTip, true);
// shared/net.js 报的联机状态换成游戏里的说法（省略号去掉，木牌上自己会闪三个点）
const NET_WORDS = { '连接中…': '连接中', '断线，重连中…': '断线，重连中' };
const netStatus = (t) => setStatus(NET_WORDS[t] ?? String(t || '').replace(/…$/, ''));
const inviteUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;
function getName() { return AS || localStorage.getItem('sanren-name') || ''; }

// ---------- 段位：记在自己的浏览器里 ----------
const RANK_KEY = scoped('yaoshan-rank') + (AS ? '-' + AS : '');
const TIERS = ['一年级新生', '级长', '学生会主席', '傲罗', '教授', '校长'];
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
  return `<span class="tier">${t.name}<i>${t.top ? `★${t.sub}` : '★'.repeat(t.sub) + '☆'.repeat(3 - t.sub)}</i></span>`;
};
let rankDelta = null; // 本局结算后的变化，给结算面板显示
function settleRank(v) {
  const key = `${v.room}-${v.gameNo}`;
  const r = myRank();
  if (r.last === key) return;
  const me = v.players[v.me];
  const won = (v.winners || []).includes(me.name);
  const low = Math.min(...v.players.map((p) => p.score));
  const lost = !won && v.players.length >= 3 && me.score === low;
  const before = r.stars;
  r.games += 1; if (won) r.wins += 1;
  r.stars = Math.max(0, r.stars + (won ? 1 : lost ? -1 : 0));
  r.last = key;
  localStorage.setItem(RANK_KEY, JSON.stringify(r));
  rankDelta = { key, before, after: r.stars };
  // 告诉房主新的段位
  pushIdent();
}

const ident = () => ({ name: getName(), stars: myRank().stars, av: myAvatar(getName()) });
function pushIdent() { if (isHost) hostDo(ME, { type: 'join', ...ident() }); else net?.send({ t: 'hello', ...ident() }); }

const HP = '../../assets/hp/';
const ART = (n) => `${HP}c${n}.webp`; // 牌面插画：360px 就够
const THUMB = (n) => `${HP}t${n}.jpg`; // 符石只有几十像素大，用小图
// 肖像：盲咒用自己的一套（霍格沃茨的十六个人），头像码的规则和 shared/avatar.js 一样：6 位数字对 16 取余
const avHash = (s) => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h; };
const avIndex = (code) => (/^\d{6}$/.test(code || '') ? +code % AV_COUNT : avHash(code || '') % AV_COUNT);
const avCode = (i) => String(i).padStart(6, '0');
const avatarUrl = (code) => `${HP}portraits/${String(avIndex(String(code || '')) + 1).padStart(2, '0')}.jpg`;
const editorHtml = (code) => `
  <div class="aved">
    <div class="aved-pre"><img src="${avatarUrl(code)}" alt=""></div>
    <div class="aved-grid">${Array.from({ length: AV_COUNT }, (_, i) => `<button type="button" data-i="${i}" class="${i === avIndex(code) ? 'on' : ''}" aria-label="肖像 ${i + 1}"><img src="${avatarUrl(avCode(i))}" alt="" loading="lazy"></button>`).join('')}</div>
  </div>`;
function bindEditor(root, code, onChange) {
  const el = root.querySelector('.aved');
  if (el) el.onclick = (e) => { const b = e.target.closest('button[data-i]'); if (b && avCode(+b.dataset.i) !== code) onChange(avCode(+b.dataset.i)); };
}
const stone = (n, cls = '') => `<span class="stone ${cls}" style="--c:${SPELLS[n].color}"><span class="rock"></span><i style="background-image:url(${THUMB(n)})"></i><b>${n}</b></span>`;
const stoneBack = (cls = '') => `<span class="stone back ${cls}"><span class="rock"></span></span>`;

$('#btnRules').onclick = () => {
  $('.rt').innerHTML = SPELLS.slice(1).map((s) =>
    `<tr><td>${stone(s.n, 'sm')}</td><td><b>${s.name}</b><i class="en">${s.en}</i></td><td>×${s.n}</td><td>${s.desc}</td></tr>`).join('');
  openDlg($('#rules'));
};
// 弹窗打开时停在最上面（浏览器默认会把焦点给最底下的按钮，整页滚到底）
function openDlg(d) {
  sfx.tick();
  d.showModal();
  d.scrollTop = 0;
  d.querySelector('ol')?.scrollTo?.(0, 0);
}
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('close', () => sfx.tick()));
// 复制邀请链接；剪贴板用不了（非 https 的局域网地址）就报房间号，让对方在入口填
async function copyInvite(code) {
  try { await navigator.clipboard.writeText(inviteUrl(code)); toast('邀请链接已复制'); return true; }
  catch { toast(`房间号 ${code}`); return false; }
}
$('#btnInvite').onclick = () => { sfx.stone(); copyInvite(ROOM); };
// 设置：音效开关、音量、回小镇
$('#btnSet').onclick = () => {
  const d = $('#setd'), snd = $('#setSnd'), vol = $('#setVol');
  // 滑条走过的那段点亮：--v 给样式表画填充
  const fill = (r) => r.style.setProperty('--v', `${r.value}%`);
  snd.checked = soundOn(); vol.value = Math.round(getVolume() * 100); vol.disabled = !soundOn(); fill(vol);
  snd.onchange = () => { if (snd.checked !== soundOn()) toggleSound(); vol.disabled = !soundOn(); sfx.tick(); };
  vol.oninput = () => { setVolume(vol.value / 100); fill(vol); };
  vol.onchange = () => sfx.stone();
  const mus = $('#setMus'), mvol = $('#setMusVol'), now = $('#setNow');
  const paintMusic = () => { mus.checked = musicOn(); mvol.disabled = !musicOn(); now.textContent = musicOn() && nowPlaying() ? nowPlaying() : ''; };
  mvol.value = Math.round(musicVolume() * 100); fill(mvol);
  mus.onchange = () => { setMusicOn(mus.checked); sfx.tick(); paintMusic(); };
  mvol.oninput = () => { setMusicVolume(mvol.value / 100); fill(mvol); };
  $('#setCredit').textContent = MUSIC_CREDIT;
  const off = onMusicChange(paintMusic);
  d.addEventListener('close', off, { once: true });
  paintMusic();
  openDlg(d);
};
startMusic('tower');
$('#btnLog').onclick = () => openDlg($('#logd'));

// ---------- 进门 ----------
// 入口（结构和样式是三个游戏共用的 shared/gate）；两侧飘着几块能点的符石是盲咒自己加的
const drift = () => [[1, 'a'], [6, 'b'], [4, 'c'], [8, 'd'], [3, 'e']].map(([n, k]) => `<button type="button" class="g-drift ${k}" data-n="${n}" aria-hidden="true" tabindex="-1">${stone(n)}</button>`).join('');
function bindDrift() {
  // 点一下转一圈，换成下一种法术
  app.querySelectorAll('.g-drift').forEach((d) => {
    d.onpointerenter = (e) => { if (e.pointerType === 'mouse') sfx.tick(); };
    d.onclick = () => {
      if (d._busy) return;
      d._busy = true;
      const n = (+d.dataset.n % 8) + 1;
      sfx.stone();
      d.firstElementChild.animate([{ transform: 'rotateY(0) scale(1)' }, { transform: 'rotateY(90deg) scale(1.25)' }], { duration: 140, easing: 'ease-in' }).onfinish = () => {
        d.dataset.n = n; d.innerHTML = stone(n);
        d.firstElementChild.animate([{ transform: 'rotateY(-90deg) scale(1.25)' }, { transform: 'rotateY(0) scale(1)' }], { duration: 220, easing: 'cubic-bezier(.2,1.5,.4,1)' }).onfinish = () => { d._busy = false; };
      };
    };
  });
}
const GATE = { theme: 'tower', title: 'Blind Spell' };
const keepName = (n) => localStorage.setItem('sanren-name', n);
function renderHome() {
  app.innerHTML = gateHtml({ ...GATE, extra: drift(), name: getName() });
  bindDrift();
  bindGate(app, {
    onFail: () => sfx.fail(),
    normalize: (v) => { let c = codeFromInput(v); if (c.length === 4) c = 'Y' + c; return c.length === 5 ? c : ''; },
    onAction: (n) => { keepName(n); const code = 'Y' + genCode(4); (AS ? sessionStorage : localStorage).setItem(HOST_KEY(code), '1'); enterRoom(code); },
    onJoin: (c, n) => { keepName(n); enterRoom(c); },
  });
}

function renderNameGate() {
  app.innerHTML = gateHtml({ ...GATE, extra: drift(), action: 'Enter', lock: false });
  bindDrift();
  bindGate(app, { onFail: () => sfx.fail(), onAction: (n) => { keepName(n); sceneSwap(() => { start(); }); } });
}

// ---------- 房主 ----------
let st = null;
const lastSeen = new Map();
function saveState() { try { localStorage.setItem(STATE_KEY(ROOM), JSON.stringify(st)); } catch {} }
function broadcast() {
  saveState();
  for (const p of st.players) {
    if (p.id === ME || p.bot) continue;
    net?.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }
  view = viewFor(st, ME);
  render();
  botStep();
}

// ---------- 机器人（只在房主页面里跑，只用它自己座位能看到的信息） ----------
const BOT_NAMES = ['多比', '皮皮鬼', '胖修士', '费尔奇', '灰衣女士', '血人巴罗'];
function addBot() {
  const used = new Set(st.players.map((p) => p.name));
  const name = BOT_NAMES.find((n) => !used.has(n)) || `机器人${st.players.length}`;
  // 机器人挑一张桌上还没人用的肖像
  const faces = new Set(st.players.map((p) => avatarUrl(p.av || p.name)));
  let av = randomAvatar();
  for (let k = 0; k < 30 && faces.has(avatarUrl(av)); k++) av = randomAvatar();
  hostDo('bot_' + genCode(5), { type: 'join', name, stars: 0, av });
}
let botTimer = null;
function botStep() {
  if (!isHost || !st || botTimer) return;
  let job = null;
  if (st.phase === 'draft') {
    const b = st.players.find((p) => p.bot && !p.talent);
    if (b) job = () => hostDo(b.id, { type: 'pick', id: b.offer[Math.floor(Math.random() * b.offer.length)] });
  } else if (st.phase === 'play') {
    const b = st.players[st.turn];
    if (b?.bot) job = () => hostDo(b.id, botMove(viewFor(st, b.id)));
  }
  if (!job) return;
  const wait = Math.max(0, fxUntil - Date.now()) + (st.phase === 'draft' ? 500 : 1100 + Math.random() * 800);
  botTimer = setTimeout(() => { botTimer = null; try { job(); } catch (e) { console.error(e); } botStep(); }, wait);
}
// 估算每个编号在自己手里的概率，挑把握最大的；把握不够就收手
function botMove(v) {
  const me = v.players[v.me];
  const seen = Array(9).fill(0);
  v.players.forEach((p, i) => { if (i !== v.me && p.hand) p.hand.forEach((n) => seen[n]++); });
  v.peek.forEach((n) => seen[n]++);
  (v.open || []).forEach((n) => seen[n]++);
  const unk = Array(9).fill(0);
  for (let n = 1; n <= 8; n++) unk[n] = Math.max(0, n - v.used[n] - seen[n]);
  const U = unk.reduce((a, b) => a + b, 0), h = me.count;
  const hurtMe = me.hp < me.maxHp;
  const W = [0, 1.25, 1.15, hurtMe ? 1.1 : .8, 1.1, 1.1, 1.05, 1.05, hurtMe ? 1 : .85];
  let best = null;
  for (let n = Math.max(1, v.lastCast); n <= 8; n++) {
    let miss = 1;
    for (let k = 0; k < h; k++) miss *= Math.max(0, U - unk[n] - k) / Math.max(1, U - k);
    let p = unk[n] ? 1 - miss : 0;
    if ((v.known || []).includes(n)) p = 1;
    if (n === 1 && p < .9) p *= .7; // 1 号失败要掷骰，谨慎点
    if (!best || p * W[n] > best.s) best = { n, p, s: p * W[n] };
  }
  if (!v.casted) return { type: 'cast', n: best ? best.n : 8 };
  const need = me.hp <= 1 ? .86 : me.hp <= 3 ? .68 : .58;
  return best && best.p >= need ? { type: 'cast', n: best.n } : { type: 'end' };
}
const KICK_KEY = () => `yaoshan-kicked-${ROOM}`;
const kicked = new Set(JSON.parse(localStorage.getItem(KICK_KEY()) || '[]'));
function hostDo(pid, a) {
  if (a.type === 'join' && kicked.has(pid)) { net.sendTo(pid, { t: 'err', text: '你被房主移出了房间', fatal: true }); return; }
  const err = act(st, pid, a);
  if (!err && a.type === 'kick' && a.id) { kicked.add(a.id); localStorage.setItem(KICK_KEY(), JSON.stringify([...kicked])); net.sendTo(a.id, { t: 'err', text: '你被房主移出了房间', fatal: true }); }
  if (err) {
    if (pid === ME) toast(err); else net.sendTo(pid, { t: 'err', text: err });
    if (a.type === 'join') return;
  }
  broadcast();
}
async function startHost() {
  isHost = true;
  const saved = localStorage.getItem(STATE_KEY(ROOM));
  st = saved ? JSON.parse(saved) : newGame(ROOM, ME);
  // 大厅用本机的状态立刻画出来，联机在后台连；连上以后再把视图发给别人
  act(st, ME, { type: 'join', ...ident() });
  view = viewFor(st, ME);
  render();
  net = await hostRoom(ROOM, {
    onStatus: netStatus,
    onMessage(from, m) {
      lastSeen.set(from, Date.now());
      const p = st.players.find((x) => x.id === from);
      if (p && p.online === false) { p.online = true; broadcast(); }
      if (m.t === 'ping') { if (!p && st.phase !== 'lobby') net.sendTo(from, { t: 'err', text: '牌局已经开始', fatal: true }); return; }
      if (m.t === 'hello') {
        hostDo(from, { type: 'join', name: m.name, stars: m.stars, av: m.av });
        if (!kicked.has(from) && !st.players.find((x) => x.id === from)) net.sendTo(from, { t: 'err', text: st.phase === 'lobby' ? '房间满了' : '牌局已经开始', fatal: true });
        return;
      }
      if (m.t === 'act') hostDo(from, m.a);
      if (m.t === 'fx') relayFx(from, m.to | 0, String(m.kind));
    },
  });
  broadcast();
  // 心跳：定期重发视图，顺便检测掉线
  setInterval(() => {
    let changed = false;
    for (const p of st.players) {
      if (p.id === ME || p.bot) continue;
      const on = Date.now() - (lastSeen.get(p.id) || 0) < 15000;
      if ((p.online !== false) !== on) { p.online = on; changed = true; }
    }
    if (changed) broadcast();
    else for (const p of st.players) if (p.id !== ME && !p.bot) net.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
    botStep();
  }, 4000);
}

// ---------- 加入者 ----------
let lastHostMsg = 0;
let lastViewJson = '';
async function startGuest() {
  // 先摆出大厅场景（空画框和房间号），等房主的数据到了再填人
  renderLobby({ room: ROOM, players: [], me: -1, isHost: false, adv: false, ids: [], waiting: true });
  net = await joinRoom(ROOM, ME, {
    onStatus: netStatus,
    onMessage(m) {
      lastHostMsg = Date.now();
      if (m.t === 'view') { const j = JSON.stringify(m.v); if (j === lastViewJson) return; if (!view) setStatus(''); lastViewJson = j; view = m.v; render(); }
      else if (m.t === 'fx') showFx(m);
      else if (m.t === 'err') {
        toast(m.text);
        if (m.fatal) { setStatus(''); app.innerHTML = notice('进不去', m.text); }
      }
    },
  });
  setStatus('连接房主');
  setTimeout(() => { if (!view) setStatus('房主不在线', true); }, 9000);
  const hello = () => net.send({ t: 'hello', ...ident() });
  hello();
  setInterval(() => {
    if (!view) hello(); else net.send({ t: 'ping' });
    const gone = view && Date.now() - lastHostMsg > 13000;
    if (view) setStatus(gone ? '房主掉线，等待重连' : '');
  }, 3000);
}

function relayFx(from, to, kind) {
  const fi = st.players.findIndex((p) => p.id === from);
  if (fi < 0 || (to !== -1 && !st.players[to])) return;
  const msg = { t: 'fx', from: fi, to, kind };
  for (const p of st.players) if (p.id !== ME && !p.bot) net.sendTo(p.id, msg);
  showFx(msg);
}
function showFx(m) {
  const plate = (i) => app.querySelector(`.seat[data-i="${i}"] .plate`);
  const toEls = (m.to === -1 ? (view?.players || []).map((_, i) => i).filter((i) => i !== m.from) : [m.to]).map(plate).filter(Boolean);
  playProp({ kind: m.kind, fromEl: plate(m.from), toEls, sceneEl: $('.scene'), fromName: view?.players[m.from]?.name || '' });
}
let lastFx = 0;
function sendFx(i, k) {
  if (Date.now() - lastFx < 1500) return;
  lastFx = Date.now();
  if (isHost) relayFx(ME, i, k); else net.send({ t: 'fx', to: i, kind: k });
}

function send(a) {
  if (isHost) hostDo(ME, a); else net.send({ t: 'act', a });
}

// ---------- 渲染 ----------
const AV_COLORS = ['#a8432f', '#2f7a5c', '#4759a8', '#a37a22'];
const avatar = (p, i) => `<span class="av" style="--c:${AV_COLORS[i % 4]}"><img src="${avatarUrl(p.av || p.name)}" alt=""></span>`;
const hpbar = (hp, max = MAX_HP) => `<div class="hpbar" data-hp="${hp}" data-max="${max}"><i style="width:${hp / max * 100}%"></i>${'<u></u>'.repeat(max - 1)}<em>${hp}/${max}</em></div>`;

let sel = 0;               // 当前选中的法术牌
let dragging = false, pendingRender = false;
// 自己出的牌：记下松手（或点施放）时这张牌在屏幕上的位置，飞向桌心的牌从这里接着走；演出期间手牌里的原位先空着
let castFrom = null, awayN = 0, awayTimer = null;
let lastEvK = -1, fxUntil = 0, wasMyTurn = false, prevRound = 0, prevPhase = '';
const baseTitle = document.title;

// 大厅：城堡塔楼阳台上的一面肖像墙。四个画框是四个座位，铜牌上是房间号，
// 雪鸮叼着的信是邀请链接，水晶球是进阶规则的开关，桌子正面的徽记是开始。
// 牌桌要用的图片：在大厅、选天赋时趁空闲先下载并解码，开局那一刻就不用现解码（会掉帧）
let warmed = false;
function warmTable() {
  if (warmed) return;
  warmed = true;
  const A = '../../assets/magic/';
  const list = [HP + 'draft.webp', ...Array.from({ length: 8 }, (_, k) => ART(k + 1)), ...Array.from({ length: 8 }, (_, k) => THUMB(k + 1)),
    A + 'stone-f.webp', A + 'stone-b.webp', A + 'slate.jpg', HP + 'bg.webp', A + 'fx-x.png', A + 'fx-slash.png', A + 'fx-splat.png', A + 'fx-crack.png',
    HP + 'fx-wand.webp', HP + 'fx-serpent.webp', HP + 'fx-stag.webp', HP + 'fx-cut.webp', ...Object.keys(TALENTS).map((t) => `${HP}tal-${t}.webp`)];
  const go = (i) => { if (i >= list.length) return; const im = new Image(); im.src = list[i]; im.decode().catch(() => {}).finally(() => (window.requestIdleCallback || setTimeout)(() => go(i + 1))); };
  (window.requestIdleCallback || setTimeout)(() => go(0), { timeout: 1500 });
}

// 画框里的人只在刚坐下（或换了肖像）时浮现一次，别的重画不再闪
const seenFaces = new Set();
function renderLobby(v) {
  warmTable();
  const n = v.players.length;
  const seats = Array.from({ length: MAX_P }, (_, k) => {
    const p = v.players[k];
    if (!p) {
      return `<div class="h-seat s${k} empty">${v.isHost && k === n
        ? '<button type="button" class="h-face addbot"><span>加机器人</span></button>'
        : '<span class="h-face"></span>'}<span class="h-name"></span></div>`;
    }
    const mine = k === v.me, t = tierOf(p.stars);
    return `<div class="h-seat s${k} ${mine ? 'mine' : ''} ${p.online ? '' : 'off'}">
      <button type="button" class="h-face" ${mine ? 'id="myFace" data-tip="换肖像"' : 'tabindex="-1"'}>
        <img src="${avatarUrl(p.av || p.name)}" alt="" class="${seenFaces.has(`${k}|${p.name}|${avatarUrl(p.av || p.name)}`) ? '' : 'fresh'}">
        ${k === 0 ? '<em class="tl">房主</em>' : p.bot ? '<em class="tl">机器人</em>' : ''}
        <span class="h-tier">${t.name}<i>${t.top ? `★${t.sub}` : '★'.repeat(t.sub) + '☆'.repeat(3 - t.sub)}</i></span>
      </button>
      ${v.isHost && k > 0 ? `<button type="button" class="h-kick" data-k="${k}" aria-label="移出 ${esc(p.name)}"></button>` : ''}
      <span class="h-name">${esc(p.name)}</span>
    </div>`;
  }).join('');
  seenFaces.clear();
  v.players.forEach((p, k) => seenFaces.add(`${k}|${p.name}|${avatarUrl(p.av || p.name)}`));
  const canGo = v.isHost && n >= MIN_P;
  app.innerHTML = `
  <section class="gate hall"><div class="g-scene">
    ${Array.from({ length: 12 }, (_, i) => `<i class="g-mote day" style="left:${8 + (i * 37) % 84}%;top:${30 + (i * 23) % 60}%;--d:${8 + (i % 5) * 1.6}s;--delay:${-i * 1.3}s;--dx:${(i % 2 ? 1 : -1) * (1 + i % 3)}em"></i>`).join('')}
    <span class="h-code" data-tip="房间号">${esc(v.room)}</span>
    ${seats}
    <button type="button" class="h-raven" id="cp"><span>邀请</span></button>
    <label class="h-crystal ${v.adv ? 'on' : ''} ${v.isHost ? '' : 'ro'}"><input type="checkbox" id="adv" ${v.adv ? 'checked' : ''} ${v.isHost ? '' : 'disabled'}><span>进阶</span></label>
    <button type="button" class="g-go ${canGo ? '' : 'idle'}" id="go" ${canGo ? '' : 'disabled'}><b>${v.isHost ? 'Wands' : 'Soon'}</b></button>
  </div></section>`;
  $('#cp').onclick = async () => {
    if (!await copyInvite(v.room)) return;
    sfx.stone();
    // 雪鸮叼着信飞走
    const r = $('#cp')?.getBoundingClientRect();
    if (r) {
      const o = fxNode('fx-owl', { x: r.left + r.width / 2, y: r.top + r.height * .45 });
      o.animate([
        { transform: fxT(0, 0, 'scale(.55)'), opacity: 0 },
        { transform: fxT(0, -30, 'scale(.8)'), opacity: 1, offset: .15 },
        { transform: fxT(innerWidth * .18, -innerHeight * .35, 'scale(.7) rotate(-6deg)'), opacity: 1, offset: .6 },
        { transform: fxT(innerWidth * .4, -innerHeight * .8, 'scale(.35) rotate(-10deg)'), opacity: 0 },
      ], { duration: 1300, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = () => o.remove();
    }
  };
  if (canGo) $('#go').onclick = () => { sfx.pick(); send({ type: 'start' }); };
  if (v.isHost) $('#adv').onchange = (e) => { sfx.tick(); send({ type: 'config', adv: e.target.checked }); };
  // 移出：画框先缩走，再真的发出去；按钮立刻失效，连点只算一次
  app.querySelectorAll('.h-kick').forEach((b) => b.onclick = () => {
    if (b.disabled) return;
    b.disabled = true; sfx.fail();
    b.closest('.h-seat')?.classList.add('leaving');
    setTimeout(() => send({ type: 'kick', id: v.ids?.[+b.dataset.k] }), 160);
  });
  app.querySelectorAll('.addbot').forEach((b) => b.onclick = () => { sfx.pick(); addBot(); });
  // 点自己的画框，换一张肖像
  const face = $('#myFace');
  if (face) face.onclick = () => {
    const d = $('#facesd');
    const paint = (c) => { d.querySelector('.faces').innerHTML = editorHtml(c); bindEditor(d, c, (nc) => { saveAvatar(nc); sfx.tick(); pushIdent(); paint(nc); if (view) render(); }); };
    paint(myAvatar(getName()));
    openDlg(d);
  };
}

let flagKey = '', comboShown = 0, logKey = '', castShownFor = 0;
// 密藏：飞来咒取走的符石放在取走的人面前。牌局中只有本人看得见正面（view.peek），别人只看得到背面和块数；轮末全亮出来
const owlHtml = (v, p, mine) => {
  const arr = Array.isArray(p.owl) ? p.owl : mine ? v.peek || [] : null;
  const k = arr ? arr.length : p.owl || 0;
  if (!k) return '';
  return `<div class="owl ${arr ? 'face' : ''}"><span class="olab">密藏<b>${k}</b></span><span class="ost">${arr ? arr.map((n) => stone(n, 'sec')).join('') : stoneBack('sec').repeat(k)}</span></div>`;
};

function relOf(v, i) {
  const N = v.players.length;
  const nx = (v.me + 1) % N, pv = (v.me - 1 + N) % N;
  return nx === pv ? '上家·下家' : i === nx ? '下家' : i === pv ? '上家' : '';
}

// 得分：8 颗宝石，得一分点亮一颗；刚得的那几颗弹一下
const shownScore = new Map();
function gemsHtml(p) {
  const prev = shownScore.has(p.name) ? shownScore.get(p.name) : p.score;
  shownScore.set(p.name, p.score);
  return `<div class="gems">${Array.from({ length: WIN }, (_, k) => `<i class="${k < p.score ? 'on' : ''}${k >= prev && k < p.score ? ' new' : ''}" style="--d:${(k - prev) * 90}ms"></i>`).join('')}</div>`;
}
const shownCount = new Map();
let drawOk = false;
function seatHtml(v, i, hp) {
  const p = v.players[i];
  const mine = i === v.me;
  const turn = v.phase === 'play' && v.turn === i;
  const known = mine ? (v.known || []) : [];
  // 回合末补进来的符石（排在最后）标出来，一块块落下
  const cnt = p.hand ? p.hand.length : p.count, was = shownCount.get(p.name);
  const add = drawOk && was != null ? Math.max(0, cnt - was) : 0;
  shownCount.set(p.name, cnt);
  const mark = (html, k) => {
    if (k < cnt - add) return html;
    const kk = `--k:${k - (cnt - add)}`;
    html = html.replace('class="stone ', 'class="stone drawn ');
    return html.includes('style="') ? html.replace('style="', `style="${kk};`) : html.replace('<span ', `<span style="${kk}" `);
  };
  const tiles = p.hand ? p.hand.map((n, k) => mark(stone(n), k)).join('') : [...known.map((n) => stone(n, 'known')), ...Array(Math.max(0, p.count - known.length)).fill(stoneBack())].map(mark).join('');
  const r0 = mine ? '' : relOf(v, i);
  const rel = mine ? '你' : r0 + (p.bot ? `<i class="botm">${r0 ? ' · ' : ''}机器人</i>` : '');
  const tal = p.talent ? TALENTS[p.talent] : null;
  return `
  <div class="seat ${mine ? 'mine' : ''} ${turn ? 'turn' : ''} ${p.hp <= 0 ? 'ko' : ''} ${p.online ? '' : 'off'}" data-i="${i}">
    <div class="plate">
      ${avatar(p, i)}
      <div class="pinfo">
        <div class="pname"><b>${esc(p.name)}</b><small>${rel}${p.online ? '' : ' · 掉线'}</small>${tal ? `<span class="talent" data-tip="${tal.desc}" style="--ti:url(${HP}tal-${p.talent}.webp)">${tal.name}</span>` : ''}</div>
        ${hpbar(hp, p.maxHp)}
        <div class="score">${gemsHtml(p)}<b>${p.score}</b></div>
      </div>
      ${turn && !mine ? `<span class="flag ${flagKey === `${v.round}-${i}` ? 'still' : ''}">念咒中</span>` : ''}
    </div>
    <div class="rack"><span class="hcnt ${mine ? 'mine' : ''}">${cnt}</span><span class="tiles">${tiles}</span>${owlHtml(v, p, mine)}</div>
  </div>`;
}

// 明置：按编号分组，每组一块符石 + 块数
const openGroups = (open) => {
  const c = Array(9).fill(0);
  open.forEach((n) => c[n]++);
  return c.map((k, n) => (k ? `<span class="og1">${stone(n)}<b>${k}</b></span>` : '')).join('');
};
const KIND = { all: '黑魔法', drain: '黑魔法', heal: '守护咒', steal: '召唤咒', both: '爆破咒', next: '昏迷咒', prev: '石化咒', self: '治疗咒' };
const hl = (t) => t.replace(/([+\-−]?\d+(?:–\d+)?)/g, '<em>$1</em>');
function cardInner(s, info) {
  const pips = info ? [
    ...Array(info.used).fill('used'),
    ...Array(info.seen).fill('seen'),
    ...Array(info.unknown).fill(''),
  ].map((c) => `<i class="${c}"></i>`).join('') : '';
  return `
    <span class="halo"></span>
    <span class="frame"></span>
    <span class="artf"></span>
    <span class="art" style="background-image:url(${ART(s.n)})"></span>
    <span class="ribbon"><span class="cn">${s.name}</span></span>
    <span class="type">${KIND[s.kind]}</span>
    <span class="no"><span>${s.n}</span></span>
    ${info ? `<span class="may ${info.sure ? 'sure' : info.unknown ? '' : 'zero'}"><i></i><b>${info.used + info.seen}</b><s>/${s.n}</s></span>` : ''}
    <span class="cd"><span>${hl(s.desc)}</span></span>
    ${info ? `<span class="pips">${pips}</span>` : ''}`;
}

function layoutHand() {
  const hand = $('.hand');
  if (!hand) return;
  const vw = hand.clientWidth;
  // 手机上牌叠得更紧、但每张更大，牌名和编号看得清
  const cw = Math.max(vw < 500 ? 86 : 74, Math.min(138, (vw - 16) / 8 * 1.32));
  const step = Math.min(cw - 10, (vw - 16 - cw) / 7);
  hand.style.setProperty('--cw', cw + 'px');
  hand.style.setProperty('--s', (cw / 168).toFixed(4));
  hand.style.setProperty('--step', step + 'px');
  // 选中的牌放大后别跑出屏幕
  const slot = hand.querySelector('.slot.sel');
  if (slot) {
    const r = slot.getBoundingClientRect();
    const c = r.left + r.width / 2, half = 168 * 1.02 / 2 + 8;
    // 右边给「结束回合」按钮留出位置
    const eb = $('#endT')?.getBoundingClientRect();
    const rightEdge = eb && eb.left - 4 > half * 2 ? eb.left - 4 : innerWidth;
    slot.style.setProperty('--dx', Math.max(half - c, Math.min(0, rightEdge - half - c)) + 'px');
  }
}
addEventListener('resize', layoutHand);

function renderGame(v) {
  const me = v.me, N = v.players.length;
  const myTurn = v.phase === 'play' && v.turn === me;
  const seen = Array(9).fill(0);
  v.players.forEach((p, i) => { if (i !== me && p.hand) p.hand.forEach((n) => seen[n]++); });
  v.peek.forEach((n) => seen[n]++);
  (v.open || []).forEach((n) => seen[n]++);
  const opp = Array.from({ length: N - 1 }, (_, k) => (me + 1 + k) % N);
  const cur = v.players[v.turn];
  if (wasMyTurn && !myTurn) sel = 0;

  // 新的施法事件：先按施法前的生命值画，命中时再变
  const ev = v.ev;
  const first = lastEvK < 0;
  const fresh = !!ev && !first && ev.k > lastEvK;
  lastEvK = ev ? ev.k : 0;
  const shown = v.players.map((p, i) => (fresh ? Math.max(0, Math.min(p.maxHp, p.hp - ev.d[i])) : p.hp));

  const info = (n) => {
    const used = v.used[n], sn = Math.min(seen[n], n - used);
    return { used, seen: sn, unknown: Math.max(0, n - used - sn), sure: (v.known || []).filter((x) => x === n).length };
  };
  const playable = (n) => myTurn && n >= v.lastCast;
  const cards = SPELLS.slice(1).map((s, k) => `
    <div class="slot ${playable(s.n) ? 'playable' : ''} ${sel === s.n ? 'sel' : ''} ${awayN === s.n ? 'away' : ''}" data-n="${s.n}" style="--i:${k};--c:${s.color}">
      <div class="card">${cardInner(s, info(s.n))}</div>
    </div>`).join('');

  const sp = sel ? SPELLS[sel] : null;
  // 桌面中间只说牌面上没有的事：能接几号。其余信息牌上、铭牌上都有了
  let prompt = '';
  if (v.phase === 'play' && myTurn && !sp) {
    if (v.lastCast > 1) prompt = `<small>只能接 <em>${v.lastCast}</em> 号及以上</small>`;
  }

  const dealt = v.round !== prevRound;
  drawOk = !dealt && !first;
  const lk = `${v.log.length}|${v.log[v.log.length - 1]?.text || ''}`, logFresh = !first && lk !== logKey;
  logKey = lk;
  // 手牌这一排在重画时一直留在页面上（只换类名和牌面），选中、取消、轮到谁时牌才能顺着过渡过去，不是瞬间跳。
  // 节点一旦离开过文档就没有“变化前的样式”，过渡不会发生，所以别的部分换掉、手牌不动
  const oldScene = app.querySelector(':scope > .scene');
  const oldHand = oldScene?.querySelector(':scope > .hand');
  const oldOv = app.querySelector(':scope > .overlay');
  const html = `
  <div class="scene n${N} ${dealt && !first ? 'deal' : ''}">
    <div class="opps" style="--n:${opp.length}">${opp.map((i) => seatHtml(v, i, shown[i])).join('')}</div>
    <div class="stage">
      <div class="piles">
        <div class="pile pool"><div class="stk" style="--k:${Math.min(5, Math.ceil(v.poolCount / 4))}">${stoneBack().repeat(Math.min(5, Math.ceil(v.poolCount / 4)))}</div><div class="pn ${v.poolCount ? '' : 'nil'}"><small>牌堆</small><b>${v.poolCount}</b></div></div>
        <div class="pile secret"><div class="stk" style="--k:${v.secretCount}">${stoneBack().repeat(v.secretCount)}</div><div class="pn ${v.secretCount ? '' : 'nil'}"><small>密藏</small><b>${v.secretCount}</b></div></div>
        ${v.open?.length ? `<div class="pile open"><small>明置</small><div class="og">${openGroups(v.open)}</div></div>` : ''}
      </div>
      ${v.adv && v.phase === 'play' && v.combo ? `<div class="combo c${Math.min(v.combo, COMBO)}">连击 ${Array.from({ length: COMBO }, (_, k) => `<i class="${k < v.combo ? 'on' : ''}${k < v.combo && k >= comboShown ? ' new' : ''}"></i>`).join('')}${v.combo >= COMBO ? '<b>+1 分</b>' : ''}</div>` : ''}
      <div class="ctrl">
        ${v.isHost && !myTurn && cur && !cur.online ? '<button id="skipT" class="btn">跳过掉线者</button>' : ''}
      </div>
    </div>
    <div class="merow">
      ${seatHtml(v, me, shown[me])}
      <div class="prompt ${myTurn ? 'go' : ''}">${prompt}</div>
      ${myTurn && sp && playable(sel) ? `<button id="castT" class="btn primary cast ${castShownFor === sel ? 'still' : ''}">施放</button>` : ''}
      <button id="endT" class="btn endturn ${myTurn && v.casted ? 'ready' : ''}" ${myTurn && v.casted ? '' : 'disabled'}>结束回合</button>
    </div>
    <aside class="logside"><h3>咒语记录</h3><ol>${logHtml(v, logFresh)}</ol></aside>
    <div class="hand ${myTurn ? 'live' : ''}">${cards}</div>
  </div>
  ${v.phase === 'roundEnd' || v.phase === 'over' ? overlay(v) : ''}`;
  if (oldHand && oldHand.children.length === 8) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const nScene = tpl.content.querySelector('.scene'), nHand = nScene.querySelector(':scope > .hand');
    [...oldScene.children].forEach((c) => { if (c !== oldHand) c.remove(); });
    [...nScene.children].forEach((c) => { if (c !== nHand) oldScene.insertBefore(c, oldHand); });
    oldScene.className = nScene.className;
    [...app.children].forEach((c) => { if (c !== oldScene) c.remove(); });
    nScene.remove();
    app.append(tpl.content);
    syncHand(oldHand, nHand);
  } else app.innerHTML = html;
  $('#logd ol').innerHTML = logHtml(v);
  // 结算面板被收起：旧的那张挪到 body 上播完卷走再删
  if (oldOv && !app.querySelector('.overlay')) {
    document.body.appendChild(oldOv);
    [oldOv, oldOv.firstElementChild].forEach((el) => { el.style.removeProperty('animation'); el.style.removeProperty('animation-delay'); });
    oldOv.classList.add('out');
    setTimeout(() => oldOv.remove(), 260);
  }
  comboShown = v.adv && v.phase === 'play' ? v.combo || 0 : 0;
  flagKey = v.phase === 'play' && v.turn !== me ? `${v.round}-${v.turn}` : '';
  castShownFor = $('#castT') ? sel : 0;

  layoutHand();
  handCtx = { playable };
  bindHand();
  // 施放按钮贴在选中的那张牌头顶上。牌还在升起的过渡里，按它升到位以后的位置算：
  // 牌宽 168、高 240，以底边中点为原点放大到 1.02，再上移 --ty
  const castBtn = $('#castT'), pickedSlot = app.querySelector('.slot.sel');
  if (castBtn && pickedSlot) {
    const r = pickedSlot.getBoundingClientRect(), cs = getComputedStyle(pickedSlot);
    const dx = parseFloat(pickedSlot.style.getPropertyValue('--dx')) || 0, ty = parseFloat(cs.getPropertyValue('--ty')) || -30;
    castBtn.style.left = `${Math.min(innerWidth - 90, Math.max(90, r.left + r.width / 2 + dx))}px`;
    castBtn.style.top = `${r.bottom + ty - 240 * 1.02 - 10}px`;
  }
  $('#castT')?.addEventListener('click', (e) => {
    const b = e.currentTarget;
    if (b.disabled) return;
    b.disabled = true; b.classList.add('gone');
    const c = app.querySelector(`.slot[data-n="${sel}"] .card`);
    if (c) { grabFrom(c, 0); c.parentElement.classList.add('away'); }
    cast(sel);
  });
  $('#endT')?.addEventListener('click', (e) => { e.currentTarget.disabled = true; e.currentTarget.classList.remove('ready'); sfx.tick(); send({ type: 'end' }); });
  $('#skipT')?.addEventListener('click', () => { sfx.tick(); send({ type: 'skip' }); });
  $('#nextR')?.addEventListener('click', (e) => { e.currentTarget.disabled = true; sfx.pick(); send({ type: 'start' }); });
  app.querySelectorAll('.seat').forEach((el) => {
    const i = +el.dataset.i;
    const av = el.querySelector('.av');
    av.classList.add('clickable');
    av.onclick = (e) => { e.stopPropagation(); sfx.tick(); openPropMenu(av, (k) => sendFx(k === 'coffee' ? -1 : i, k), i === me ? 'all' : ''); };
  });

  if (dealt && !first) sfx.deal(HAND);
  if (fresh) runCast(v, ev);
  // 这一下施法直接结束了本轮：结算面板等这段演出播完再落下（面板的 HTML 是在知道演出多长之前拼好的）
  const ovEl = app.querySelector(':scope > .overlay:not(.still)');
  if (ovEl && fresh) {
    resultShownAt = Math.max(resultShownAt, fxUntil + 300);
    const w = Math.max(0, resultShownAt - Date.now());
    [ovEl, ovEl.firstElementChild].forEach((el) => { el.style.animationDelay = `${w}ms`; });
    ovEl.style.setProperty('--w', `${w}ms`);
  }
  // 新补的符石等施法演出播完再落
  const dd = Math.max(0, fxUntil - Date.now() - 300);
  if (dd) app.querySelectorAll('.rack .stone.drawn').forEach((el) => el.style.setProperty('--dd', `${dd}ms`));
  if (fresh && ev.comboHit) setTimeout(() => turnBanner(`${v.players[ev.by].name} 三连击 +1 分`), Math.max(0, fxUntil - Date.now() - 300));
  if (v.phase === 'over') settleRank(v);
  if (v.phase === 'over' && prevPhase !== 'over' && !first) setTimeout(() => sfx.win(), Math.max(0, fxUntil - Date.now()));
  if (myTurn && !wasMyTurn) {
    document.title = `轮到你 · ${GAME}`;
    navigator.vibrate?.(80);
    if (!first) setTimeout(() => { if (view?.turn === view?.me && view?.phase === 'play') turnBanner('你的回合'); }, Math.max(0, fxUntil - Date.now()));
  }
  if (!myTurn && wasMyTurn) document.title = baseTitle;
  wasMyTurn = myTurn;
  prevPhase = v.phase;
  prevRound = v.round;
}

// 记录：把「3 号「月神的祷言」」换成带颜色的编号徽记，读起来短
function logHtml(v, fresh = false) {
  return v.log.slice().reverse().map((l, k) => {
    const t = esc(l.text).replace(/(\d) 号「([^」]+)」(失败)?/g, (_, n, name, fail) => `<b class="ln" style="--c:${SPELLS[+n].color}">${n}</b>${name}${fail ? ' 失败' : ''}`);
    return `<li class="${l.kind}${fresh && !k ? ' new' : ''}">${t}</li>`;
  }).join('');
}

function grabFrom(card, rot) {
  const r = card.getBoundingClientRect();
  // 旋转后的外接框比牌本身大一点：按角度把宽度还原回去
  const a = Math.abs(rot) * Math.PI / 180, ratio = 240 / 168;
  const w = r.width / (Math.cos(a) + ratio * Math.sin(a));
  castFrom = { x: r.left + r.width / 2, y: r.top + r.height / 2, w, rot, n: +card.parentElement.dataset.n };
  awayN = castFrom.n;
}
// 松手后不等结果：牌先自己飞到桌心悬着；房主的结果一到，演出从这里接着播
let pendingFx = null;
function flyPending() {
  const f = castFrom, stage = $('.stage');
  if (!f || !stage) return;
  const s = SPELLS[f.n], center = mid(stage);
  const el = fxNode('fx-card pending', center, `<div class="card big" style="--c:${s.color}">${cardInner(s, null)}</div>`);
  const w0 = el.getBoundingClientRect().width || 1;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, fill: 'forwards' });
  else el.animate([
    { transform: fxT(f.x - center.x, f.y - center.y, `scale(${f.w / w0}) rotate(${f.rot}deg)`) },
    { transform: fxT(0, 0, 'scale(1.04) rotate(-1deg)'), offset: .8 },
    { transform: fxT(0, 0, 'scale(1) rotate(0)') },
  ], { duration: 420, easing: 'cubic-bezier(.25,.75,.3,1)', fill: 'forwards' });
  pendingFx = { el, n: f.n, t: Date.now() };
  // 万一结果迟迟不来（掉线、被拒），牌淡出，手牌原位回来
  setTimeout(() => { if (pendingFx && pendingFx.el === el) { el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => el.remove(); pendingFx = null; awayN = 0; app.querySelector('.slot.away')?.classList.remove('away'); } }, 5000);
}
function cast(n) {
  if (!n) return;
  sel = 0;
  flyPending();
  send({ type: 'cast', n });
}

// 施法演出
function runCast(v, ev) {
  const s = SPELLS[ev.n];
  let from = ev.by === v.me && castFrom && castFrom.n === ev.n ? castFrom : null;
  castFrom = null;
  if (pendingFx) {
    // 已经先飞出去的那张：从它此刻的位置接着播
    if (ev.by === v.me && pendingFx.n === ev.n) {
      const r = pendingFx.el.getBoundingClientRect();
      from = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width / (1 + 0), rot: 0, n: ev.n };
      const done = pendingFx.el.getAnimations().every((a) => a.playState === 'finished');
      if (!done) { const k = pendingFx.el.querySelector('.card').getBoundingClientRect(); from.w = k.width; }
    }
    pendingFx.el.remove();
    pendingFx = null;
  }
  const dur = playCast({
    ev, spell: s, N: v.players.length, me: v.me, fromRect: from,
    cardHtml: `<div class="card big" style="--c:${s.color}">${cardInner(s, null)}</div>`,
    seatEl: (i) => app.querySelector(`.seat[data-i="${i}"] .plate`),
    stageEl: $('.stage'), sceneEl: $('.scene'), secretEl: $('.pile.secret .stk'),
    onImpact(i, d) {
      const g = app.querySelector(`.seat[data-i="${i}"] .hpbar`);
      if (!g) return;
      const max = +g.dataset.max || MAX_HP;
      const from = +g.dataset.hp, to = Math.max(0, Math.min(max, from + d));
      g.dataset.hp = to;
      g.querySelector('i').style.width = `${to / max * 100}%`;
      g.querySelector('em').textContent = `${to}/${max}`;
      g.classList.remove('hit', 'heal'); void g.offsetWidth; g.classList.add(d < 0 ? 'hit' : 'heal');
      if (i === v.me) { const b = $('#tbHp b'); b.textContent = `${to}/${max}`; b.parentElement.classList.remove('bump'); void b.offsetWidth; b.parentElement.classList.add('bump'); }
    },
  });
  fxUntil = Date.now() + dur;
  if (from) {
    clearTimeout(awayTimer);
    awayTimer = setTimeout(() => { awayN = 0; app.querySelector('.slot.away')?.classList.remove('away'); }, Math.max(400, dur - 250));
  }
  if (ev.d[v.me]) { topHpLock = true; $('#tbHp b').textContent = `${Math.max(0, Math.min(v.players[v.me].maxHp, v.players[v.me].hp - ev.d[v.me]))}/${v.players[v.me].maxHp}`; setTimeout(() => { topHpLock = false; if (view) paintTop(view); }, dur); }
}

// 重画时手牌节点留着不动：类名和牌面换成新的，按下、弹回这些正在进行的状态留着
const TRANSIENT = ['press', 'peek', 'back', 'drag', 'armed'];
function syncHand(old, fresh) {
  const olds = [...old.children], news = [...fresh.children];
  news.forEach((s, k) => {
    const o = olds[k], keep = TRANSIENT.filter((c) => o.classList.contains(c));
    o.className = s.className; keep.forEach((c) => o.classList.add(c));
    if (!o.classList.contains('sel')) o.style.removeProperty('--dx');
    const oc = o.firstElementChild, nc = s.firstElementChild;
    if (oc.innerHTML !== nc.innerHTML) oc.innerHTML = nc.innerHTML;
  });
  old.className = fresh.className;
}

// 手牌：悬停抬起，点一下选中，往上拖出去直接施放。
// 事件只绑一次（节点会跨重画保留），用到的当前状态从 handCtx 里取
let handCtx = { playable: () => false };
const clamp = (a, x, b) => Math.max(a, Math.min(b, x));
function bindHand() {
  app.querySelectorAll('.slot').forEach((slot) => {
    if (slot._bound) return;
    slot._bound = true;
    const n = +slot.dataset.n;
    const card = slot.firstElementChild;
    let pid = null, sx = 0, sy = 0, moved = false, ptype = 'mouse';
    // 拖动时的位置在 pointermove 里只记下来，每帧画一次；松手前的横向速度让牌往甩的方向歪
    let px = 0, py = 0, lx = 0, vx = 0, raf = 0, rot = 0, mult = 1.28;
    const stage = () => $('.stage');
    const paintDrag = () => {
      raf = 0;
      if (!moved || pid == null) return;
      const dx = px - sx, dy = py - sy;
      vx *= .78;
      rot = clamp(-16, dx / 26 + vx * 1.1, 16);
      card.style.transform = `translate(${dx}px, ${dy - 16}px) rotate(${rot.toFixed(2)}deg) scale(calc(var(--s) * ${mult}))`;
      const armed = dy < -Math.max(70, slot.offsetHeight * .55);
      if (armed !== slot.classList.contains('armed')) { slot.classList.toggle('armed', armed); stage()?.classList.toggle('armed', armed); if (armed) sfx.tick(); }
      if (Math.abs(vx) > .05) raf = requestAnimationFrame(paintDrag);
    };
    const clearPose = () => slot.classList.remove('press', 'peek');
    const reset = () => {
      cancelAnimationFrame(raf); raf = 0;
      slot.classList.remove('drag', 'armed');
      stage()?.classList.remove('drop', 'armed');
      card.style.transform = '';
      // 弹回原位用稍长一点的过渡
      slot.classList.add('back');
      clearTimeout(slot._back); slot._back = setTimeout(() => slot.classList.remove('back'), 300);
    };
    slot.onpointerenter = (e) => { if (e.pointerType === 'mouse' && !dragging) sfx.tick(); };
    slot.onpointerdown = (e) => {
      if (e.button) return;
      pid = e.pointerId; sx = px = lx = e.clientX; sy = py = e.clientY; moved = false; vx = 0; ptype = e.pointerType;
      try { slot.setPointerCapture(pid); } catch {}
      // 鼠标按下牌往下一压；手指按住牌抬起放大（触屏没有悬停，靠这个看清牌面）
      slot.classList.add(ptype === 'mouse' ? 'press' : 'peek');
      if (ptype !== 'mouse') { slot.style.zIndex = 45; }
    };
    slot.onpointerleave = () => { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); };
    slot.onpointermove = (e) => {
      if (pid == null && e.pointerType === 'mouse') {
        // 悬停时牌跟着鼠标微微倾斜
        const r = card.getBoundingClientRect();
        card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg');
        card.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 12 + 'deg');
      }
      if (pid !== e.pointerId) return;
      px = e.clientX; py = e.clientY;
      if (!moved) {
        if (Math.hypot(px - sx, py - sy) < 9 || !handCtx.playable(n)) return;
        moved = true; dragging = true;
        mult = ptype === 'mouse' ? 1.28 : 1.42;
        clearPose();
        slot.style.zIndex = '';
        slot.classList.add('drag');
        stage()?.classList.add('drop');
        sfx.pick();
      }
      vx = vx * .5 + (px - lx) * .5; lx = px;
      if (!raf) raf = requestAnimationFrame(paintDrag);
    };
    const up = (e, cancel) => {
      if (pid !== e.pointerId) return;
      pid = null;
      slot.style.zIndex = '';
      clearPose();
      if (moved) {
        const armed = slot.classList.contains('armed') && !cancel;
        dragging = false;
        if (armed) {
          cancelAnimationFrame(raf); raf = 0;
          grabFrom(card, rot); slot.classList.add('away'); slot.classList.remove('drag', 'armed'); stage()?.classList.remove('drop', 'armed');
          card.style.transform = '';
          cast(n); return;
        }
        reset();
        if (pendingRender) { pendingRender = false; render(); }
      } else if (!cancel) {
        sel = sel === n ? 0 : n;
        sfx.pick();
        render();
      }
    };
    slot.onpointerup = (e) => up(e, false);
    slot.onpointercancel = (e) => up(e, true);
  });
}

// 进阶规则：开局二选一天赋
// 选天赋：两张天赋牌浮在塔里，各带一块刻着首字的符石；谁还在选，用一排肖像表示（还在选的会暗着呼吸）
let draftChose = ''; // 刚点中、还没等到结果的天赋
function renderDraft(v) {
  const mine = v.players[v.me];
  const card = (id, picked = false) => `<button type="button" class="t-card ${picked ? 'picked' : ''}" data-id="${id}" ${picked ? 'disabled' : ''}>
      <span class="t-rune" style="background-image:url(${HP}tal-${id}.webp)"></span><b>${TALENTS[id].name}</b><span class="t-desc">${TALENTS[id].desc}</span></button>`;
  const waitingN = v.players.filter((p) => !p.talent).length;
  // 发牌动画只在第一次进来时播；别人选好了重画时不再重发一遍
  const again = !!app.querySelector('.t-stage');
  const settle = !v.offer && !!draftChose;
  if (!v.offer) draftChose = '';
  app.innerHTML = `
  <section class="t-stage ${again ? 'still' : ''}">
    <h1 class="t-title">${v.offer ? '选一个天赋' : '你的天赋'}</h1>
    <div class="t-offers">${v.offer ? v.offer.map((id) => (draftChose ? card(id, false).replace('class="t-card ', `disabled class="t-card ${id === draftChose ? 'chosen' : 'dropped'} `) : card(id))).join('') : card(mine.talent, true).replace('class="t-card ', `class="t-card ${settle ? 'settle' : ''} `)}</div>
    <div class="t-who">${v.players.map((p, i) => `<span class="t-face ${p.talent ? 'done' : ''}" data-tip="${esc(p.name)}"><img src="${avatarUrl(p.av || p.name)}" alt=""></span>`).join('')}</div>
    ${v.isHost && !v.offer && waitingN ? '<button id="pickall" class="btn t-skip">替他人随机选</button>' : ''}
  </section>`;
  app.querySelectorAll('.t-card:not(.picked)').forEach((b) => {
    b.onpointerenter = (e) => { if (e.pointerType === 'mouse') sfx.tick(); };
    // 点中的那张抬起发光，另一张沉下去；两张都立刻失效，等动作做完再发出去
    b.onclick = () => {
      if (b.disabled) return;
      sfx.pick();
      app.querySelectorAll('.t-card').forEach((x) => { x.disabled = true; x.classList.add(x === b ? 'chosen' : 'dropped'); });
      draftChose = b.dataset.id;
      setTimeout(() => send({ type: 'pick', id: b.dataset.id }), 200);
    };
  });
  $('#pickall')?.addEventListener('click', () => { sfx.pick(); send({ type: 'pickall' }); });
}

// 进不去、不在局里：一张羊皮纸，一块回入口的木牌
const notice = (title, text = '') => `<div class="overlay"><div class="scroll notice"><h2>${esc(title)}</h2>${text ? `<p class="sub">${esc(text)}</p>` : ''}<a class="dbtn" href="./">回到入口</a></div></div>`;
let resultShownAt = 0, resultKey = '';
function overlay(v) {
  const r = v.result || { lines: [], gain: [] };
  const over = v.phase === 'over';
  // 结算等施法演出播完再出；中途重画只等剩下的时间
  const key = `${v.round}-${v.phase}`;
  if (key !== resultKey) { resultKey = key; resultShownAt = Math.max(Date.now(), fxUntil) + (prevPhase === 'play' ? 500 : 0); }
  const wait = Math.max(0, resultShownAt - Date.now());
  const anim = wait ? `animation-delay:${wait}ms` : 'animation:none';
  return `
  <div class="overlay ${wait ? '' : 'still'}" style="${anim};--w:${wait}ms;--n:${v.players.length + 1}"><div class="scroll" style="${anim}">
    <h2>${over ? `${esc((v.winners || []).join('、'))} 获胜` : `第 ${v.round} 轮结束`}</h2>
    <ul class="why">${r.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
    <table><tr class="th"><td></td><td>本轮</td><td>总分</td></tr>${v.players.map((p, i) => `<tr style="--k:${i}" class="${(v.winners || []).includes(p.name) && over ? 'champ' : ''} ${i === v.me ? 'me' : ''}"><td class="who2">${avatar(p, i)}<div><b>${esc(p.name)}${i === v.me ? '（你）' : ''}</b><small>${p.hp > 0 ? `剩 ${p.hp} 生命` : '倒下'}</small><div class="hands">${p.hand.map((n) => stone(n, 'xs')).join('') || '—'}${Array.isArray(p.owl) && p.owl.length ? `<span class="hsec">${p.owl.map((n) => stone(n, 'xs sec')).join('')}</span>` : ''}</div></div></td><td class="g ${r.gain[i] ? '' : 'zero'}" style="--k:${i}">+${r.gain[i] || 0}</td><td class="tot">${p.score}</td></tr>`).join('')}
    <tr class="sec" style="--k:${v.players.length}"><td class="who2"><div><small>密藏符石</small><div class="hands">${(v.secret || []).map((n) => stone(n, 'xs')).join('') || '—'}</div></div></td><td></td><td></td></tr></table>
    ${over && rankDelta && rankDelta.key === `${v.room}-${v.gameNo}` ? `<div class="rankline">段位 ${tierHtml(rankDelta.before)}${rankDelta.after !== rankDelta.before ? `<i class="arrow"></i>${tierHtml(rankDelta.after)}` : ''}</div>` : ''}
    ${v.isHost ? `<button id="nextR" class="btn primary big">${over ? '再来一局' : '下一轮'}</button>` : `<p class="sub">等房主开始${over ? '新一局' : '下一轮'}</p>`}
  </div></div>`;
}

function paintTop(v) {
  const p = v.players[v.me];
  const on = !!p && v.phase !== 'lobby' && v.phase !== 'draft';
  $('#tbHp').classList.toggle('hidden', !on);
  $('#tbPts').classList.toggle('hidden', !on);
  $('#tbMid').textContent = on ? `第 ${v.round} 轮` : '';
  if (on) { const g = $('#tbPts .gems'), sc = Math.min(WIN, p.score); if (+g.dataset.n !== sc) { const was = g.dataset.n === undefined ? sc : +g.dataset.n; g.dataset.n = sc; g.innerHTML = Array.from({ length: WIN }, (_, k) => `<i class="${k < sc ? 'on' : ''}${k >= was && k < sc ? ' new' : ''}" style="--d:${(k - was) * 90}ms"></i>`).join(''); } if (!topHpLock) $('#tbHp b').textContent = `${p.hp}/${p.maxHp || MAX_HP}`; }
}
let topHpLock = false;

function render() {
  if (!view) return;
  if (dragging) { pendingRender = true; return; }
  const scene = view.me < 0 ? 'out' : view.phase === 'roundEnd' ? 'play' : view.phase;
  if (lastScene && scene !== lastScene && !render.inSwap) {
    lastScene = scene;
    render.inSwap = true;
    sceneSwap(() => { try { paint(); } finally { render.inSwap = false; } });
    return;
  }
  lastScene = scene;
  paint();
}
// 配乐跟着场景走：大厅和选天赋是塔里的曲子，对局换战斗曲，有人到 6 分换更紧的一首，终局按自己赢没赢放一段尾声
let stingKey = '';
function musicFor(v) {
  if (v.me < 0 || v.phase === 'lobby' || v.phase === 'draft') { startMusic('tower'); return; }
  if (v.phase === 'over') {
    const key = `${v.room}-${v.gameNo}`;
    if (stingKey !== key) { stingKey = key; const won = (v.winners || []).includes(v.players[v.me]?.name); setTimeout(() => playSting(won ? 'victory' : 'defeat'), Math.max(0, fxUntil - Date.now())); }
    return;
  }
  startMusic(v.players.some((p) => p.score >= 6) ? 'tense' : 'battle');
}
function paint() {
  musicFor(view);
  $('#roomTag').textContent = view.room;
  paintTop(view);
  ['#roomTag', '#btnInvite'].forEach((s) => $(s).classList.remove('hidden'));
  document.body.classList.toggle('ingame', view.phase !== 'lobby' && view.phase !== 'draft' && view.me >= 0);
  document.body.classList.toggle('drafting', view.phase === 'draft' && view.me >= 0);
  const pre = view.phase === 'lobby' || view.phase === 'draft';
  $('#btnLog').classList.toggle('hidden', pre);
  $('#roomTag').classList.toggle('hidden', view.phase === 'lobby');
  $('#btnInvite').classList.toggle('hidden', view.phase === 'lobby');
  if (view.me < 0) { app.innerHTML = notice('牌局已经开始', '这一局没有你的座位'); return; }
  if (view.phase === 'lobby') renderLobby(view); else if (view.phase === 'draft') renderDraft(view); else renderGame(view);
}

// ---------- 启动 ----------
// 进房间不整页重载：只改地址栏，在页面里换场景（浏览器后退时再整页回去）
function enterRoom(code) {
  history.pushState(null, '', `?room=${encodeURIComponent(code)}${AS ? `&as=${encodeURIComponent(AS)}` : ''}`);
  ROOM = code;
  // 回调里不能等联机（视图过渡会一直冻在旧画面上）：start() 在第一次等待之前就已经把大厅画好了
  sceneSwap(() => { if (getName()) start(); else renderNameGate(); });
}
addEventListener('popstate', () => location.reload());

// 换场景时用浏览器原生的视图过渡：旧画面推远淡出，新画面迎上来（两张截图在合成层里动，不卡）
let lastScene = '';
function sceneSwap(update) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced || document.documentElement.classList.contains('door-shut')) { update(); return; }
  document.documentElement.classList.add('vt-scene');
  const t = document.startViewTransition(update);
  t.finished.finally(() => document.documentElement.classList.remove('vt-scene'));
}

async function start() {
  const hosting = AS ? !!sessionStorage.getItem(HOST_KEY(ROOM)) : !!localStorage.getItem(HOST_KEY(ROOM));
  rememberRoom('yaoshan', ROOM, !AS && hosting);
  joinParty({ game: 'yaoshan', room: ROOM, isHost: hosting });
  try {
    if (hosting) await startHost();
    else await startGuest();
  } catch (e) {
    console.error(e);
    setStatus('连不上联机服务器，刷新重试', true);
  }
}

if (!localStorage.getItem('yaoshan-rules-seen2')) { localStorage.setItem('yaoshan-rules-seen2', '1'); setTimeout(() => $('#btnRules').click(), 300); }
if (!ROOM) { renderHome(); setTimeout(warmNet, 2500); }
else if (!getName()) renderNameGate();
else start();
