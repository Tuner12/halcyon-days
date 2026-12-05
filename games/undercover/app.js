import { genCode, myId, hostRoom, joinRoom, rememberRoom, codeFromInput, warmNet } from '../../shared/net.js?v=20261205175353';
import { MIN_P, MAX_P, SAY_MAX, newGame, act, viewFor, botMove, effective, maxSpies, blankFits, ROLE_NAME } from './engine.js?v=20261205175353';
import { CATS, RANDOM, catName } from './words.js?v=20261205175353';
import { sfx, soundOn, toggleSound, getVolume, setVolume, warm } from './sound.js?v=20261205175353';
import { avatarUrl, myAvatar, saveAvatar, editorHtml, bindEditor, randomAvatar } from '../../shared/avatar.js?v=20261205175353';
import { scoped } from '../../shared/account.js?v=20261205175353';
import { startMusic, playSting, musicOn, setMusicOn, musicVolume, setMusicVolume, nowPlaying, onMusicChange, MUSIC_CREDIT } from '../../shared/music.js?v=20261205175353';
import { gateHtml, bindGate } from '../../shared/gate.js?v=20261205175353';
import { joinParty } from '../../shared/party.js?v=20261205175353';
import { mid, flyCard, burst, flash, vignette, shake, banner, ripple, floatText, reduced, stampDrop, smoke } from './vfx.js?v=20261205175353';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as'); // 调试：同一浏览器里扮演不同玩家
const ME = AS ? 'dbg_' + AS : myId();
let ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const HOST_KEY = (c) => `undercover-host-${c}`;
const STATE_KEY = (c) => `undercover-state-${c}`;
const GAME = '谁是卧底';
const A = (f) => `../../assets/undercover/${f}`;

let view = null;
let net = null;
let isHost = false;

// ---------- 小工具 ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(t) {
  document.querySelectorAll('.toast').forEach((x) => x.remove());
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2200);
}
const STATUS_WORD = [[/重连/, '断线 · 重连中'], [/连接/, '连线中'], [/房主掉线/, '房主掉线'], [/连不上/, '连不上阁楼']];
const stat = { net: '', hostOff: false, fail: false };
const netStatus = (t) => { stat.net = t || ''; paintStatus(); };
function paintStatus() {
  if (stat.fail) setStatus('连不上', true);
  else setStatus(stat.net || (stat.hostOff ? '房主掉线' : ''));
}
function setStatus(t, retry = false) {
  const s = $('#status');
  const w = t ? (STATUS_WORD.find(([re]) => re.test(t))?.[1] || t) : '';
  if (s.dataset.w === w + retry) return;
  s.dataset.w = w + retry;
  s.innerHTML = w ? `<i class="sb"></i><b>${esc(w)}</b>${retry ? '<button class="btn sm" id="retry">再试</button>' : '<span class="dots"><i></i><i></i><i></i></span>'}` : '';
  s.classList.toggle('hidden', !w);
  s.classList.toggle('bad', retry);
  $('#retry')?.addEventListener('click', () => location.reload());
}
const inviteUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {}
  const ta = Object.assign(document.createElement('textarea'), { value: t, readOnly: true });
  ta.style.cssText = 'position:fixed;left:-9999px;opacity:0';
  document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {}
  ta.remove();
  return ok;
}
function getName() { return AS || localStorage.getItem('sanren-name') || ''; }

// ---------- 规则里的小插图 ----------
const miniWord = (w, cls = '') => `<span class="wmini ${cls}"><b>${esc(w)}</b></span>`;
const miniBack = '<span class="wmini bk"></span>';
const miniMask = `<img class="ib-mask" src="${A('mask.webp')}" alt="">`;
const ILL = {
  deal: `${miniWord('豆浆')}${miniWord('牛奶', 'odd')}${miniWord('', 'blank')}`,
  say: `<span class="bub">白的，早上喝</span>`,
  vote: `${miniBack}<i class="seal-ill"></i>`,
  tie: `${miniBack}${miniBack}<em class="eq">=</em>`,
  civ: `${miniWord('饺子')}${miniWord('饺子')}${miniWord('饺子')}`,
  spy: `${miniMask}`,
};
document.querySelectorAll('#ruleSteps .ill').forEach((el) => { el.innerHTML = ILL[el.dataset.ill] || ''; });

// ---------- 段位：记在自己的浏览器里 ----------
const RANK_KEY = scoped('undercover-rank') + (AS ? '-' + AS : '');
const TIERS = ['生面孔', '常客', '老面孔', '眼尖', '火眼', '读心人'];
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
  const pips = t.top ? `<i class="on"></i><em>${t.sub}</em>` : [0, 1, 2].map((k) => `<i class="${k < t.sub ? 'on' : ''}"></i>`).join('');
  return `<span class="tier">${t.name}<span class="stars">${pips}</span></span>`;
};
const sideOf = (role) => (role === 'civ' ? 'civ' : 'spy');
let rankDelta = null;
function settleRank(v) {
  const me = v.players[v.me];
  if (!me?.role) return;
  const key = `${v.room}-${v.gameNo}`;
  const r = myRank();
  if (r.last === key) return;
  const won = sideOf(me.role) === v.winner;
  const before = r.stars;
  r.games += 1; if (won) { r.wins += 1; r.stars += 1; }
  r.last = key;
  localStorage.setItem(RANK_KEY, JSON.stringify(r));
  rankDelta = { key, before, after: r.stars };
  setTimeout(pushIdent, 0);
}
const ident = () => ({ name: getName(), stars: myRank().stars, av: myAvatar(getName()) });
function pushIdent() { if (isHost) hostDo(ME, { type: 'join', ...ident() }); else net?.send({ t: 'hello', ...ident() }); }

// ---------- 顶栏按钮 ----------
$('#btnRules').onclick = () => $('#rules').showModal();
$('#btnInvite').onclick = async () => { if (await copyText(inviteUrl(ROOM))) { sfx.coin(); toast('已复制'); } else toast(ROOM); };
$('#btnSet').onclick = () => {
  const d = $('#setd'), snd = $('#setSnd'), vol = $('#setVol');
  const fill = (r) => r.style.setProperty('--v', `${r.value}%`);
  snd.checked = soundOn(); vol.value = Math.round(getVolume() * 100); vol.disabled = !soundOn(); fill(vol);
  snd.onchange = () => { if (snd.checked !== soundOn()) toggleSound(); vol.disabled = !soundOn(); sfx.coin(); };
  vol.oninput = () => { setVolume(vol.value / 100); fill(vol); };
  vol.onchange = () => sfx.coin();
  const mus = $('#setMus'), mvol = $('#setMusVol'), now = $('#setNow');
  const paintMusic = () => { mus.checked = musicOn(); mvol.disabled = !musicOn(); now.textContent = musicOn() && nowPlaying() ? nowPlaying() : ''; };
  mvol.value = Math.round(musicVolume() * 100); fill(mvol);
  mus.onchange = () => { setMusicOn(mus.checked); sfx.coin(); paintMusic(); };
  mvol.oninput = () => { setMusicVolume(mvol.value / 100); fill(mvol); };
  $('#setCredit').textContent = MUSIC_CREDIT;
  const off = onMusicChange(paintMusic);
  d.addEventListener('close', off, { once: true });
  paintMusic();
  d.showModal();
};
let musicScene = '';
const music = (s) => { if (s !== musicScene) { musicScene = s; startMusic(s); } };
music('council');
$('#btnLog').onclick = () => $('#logd').showModal();
document.querySelectorAll('dialog').forEach((d) => {
  d.addEventListener('click', (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  });
  d.addEventListener('close', () => sfx.page(.6));
});
for (const id of ['btnRules', 'btnSet', 'btnLog']) $('#' + id).addEventListener('click', () => sfx.page(1));
document.addEventListener('touchstart', () => {}, { passive: true });
const PRESSABLE = '.btn, .wcard, .seat .por, .chip, .step, .tog, .crate, .letter, .seat .act, .cats button, .aved-grid button, button.ib, .tb-name';
let downEl = null;
const lift = () => { downEl?.classList.remove('down'); downEl = null; };
addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') return;
  const el = e.target.closest?.(PRESSABLE);
  if (!el || el.disabled) return;
  lift(); downEl = el; el.classList.add('down');
}, { capture: true, passive: true });
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, lift, { capture: true, passive: true });
app.addEventListener('contextmenu', (e) => { if (e.target.closest('.scene') && !e.target.closest('input')) e.preventDefault(); });

// ---------- 进门：阁楼（共用的场景式入口；桌前挂着的面具是开一桌） ----------
const CANDLES = [[29.3, 45.5], [69.8, 45.5], [4, 51], [7, 56], [96.5, 52], [93, 56]];
const gateExtra = () => {
  let seed = 11;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const flames = CANDLES.map(([x, y], i) => `<i class="g-flame${i > 1 ? ' sm' : ''}" style="left:${x}%;top:${y}%;animation-delay:${-i * .6}s"></i>`).join('');
  const motes = Array.from({ length: 12 }, (_, i) => { const [x, y] = CANDLES[i % 2]; return `<i class="g-mote" style="left:${(x + (r() - .5) * 6).toFixed(1)}%;top:${(y + 4 + r() * 6).toFixed(1)}%;--d:${(6 + r() * 5).toFixed(1)}s;--delay:${(-r() * 10).toFixed(1)}s;--dx:${((r() - .5) * 4).toFixed(1)}em"></i>`; }).join('');
  return flames + motes + '<i class="g-moon"></i>';
};
const GATE = { theme: 'undercover', title: 'ODD ONE OUT', action: 'Join' };
const keepName = (n) => localStorage.setItem('sanren-name', n);
const normCode = (v) => { let c = codeFromInput(v); if (c.length === 4) c = 'U' + c; return c.length === 5 ? c : ''; };
function renderHome() {
  document.body.classList.add('gatepage');
  setTimeout(warmNet, 2500);
  app.innerHTML = gateHtml({ ...GATE, name: getName(), extra: gateExtra() });
  bindGate(app, {
    onFail: () => sfx.bad(),
    normalize: normCode,
    onAction: (n) => { keepName(n); sfx.stamp(); const code = 'U' + genCode(4); (AS ? sessionStorage : localStorage).setItem(HOST_KEY(code), '1'); enterRoom(code); },
    onJoin: (c, n) => { keepName(n); sfx.stamp(); enterRoom(c); },
  });
}
function renderNameGate() {
  document.body.classList.add('gatepage');
  setTimeout(warmNet, 2500);
  app.innerHTML = gateHtml({ ...GATE, action: 'Join', lock: false, extra: gateExtra() });
  bindGate(app, { onFail: () => sfx.bad(), onAction: (n) => { keepName(n); sfx.stamp(); sceneSwap(() => { start(); }); } });
}

// ---------- 房主 ----------
let st = null;
const lastSeen = new Map();
function saveState() { try { localStorage.setItem(STATE_KEY(ROOM), JSON.stringify(st)); } catch {} }
function broadcast() {
  saveState();
  if (net) for (const p of st.players) {
    if (p.id === ME || p.bot) continue;
    net.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }
  onView(viewFor(st, ME));
  hostTick();
}
const KICK_KEY = () => `undercover-kicked-${ROOM}`;
let kicked = new Set();
function hostDo(pid, a) {
  if (a.type === 'join' && kicked.has(pid)) { net?.sendTo(pid, { t: 'err', text: '你被房主请出了阁楼', fatal: true }); return; }
  const err = act(st, pid, a);
  if (!err && a.type === 'kick' && a.id) { kicked.add(a.id); localStorage.setItem(KICK_KEY(), JSON.stringify([...kicked])); net?.sendTo(a.id, { t: 'err', text: '你被房主请出了阁楼', fatal: true }); }
  if (err) {
    if (pid === ME) toast(err); else if (!pid.startsWith('bot_')) net?.sendTo(pid, { t: 'err', text: err });
    return;
  }
  broadcast();
}

// 机器人：只为凑人测试。描述时直接过，投票随机
const BOTS = [['烛台老汉', 3], ['面具匠', 7], ['守夜人', 11], ['抄写员', 1], ['裁缝婆婆', 9], ['小学徒', 5], ['卖花女', 13], ['钟楼看守', 15], ['邮差', 2]];
const avIdx = (code) => (/^\d{6}$/.test(code || '') ? +code % 16 : -1);
function addBot() {
  if (st.players.length >= MAX_P) return;
  const used = new Set(st.players.map((p) => p.name));
  const taken = new Set(st.players.map((p) => avIdx(p.av)));
  const [name, want] = BOTS.find(([n]) => !used.has(n)) || [`客人${st.players.length}`, -1];
  let av = want >= 0 && !taken.has(want) ? want : -1;
  if (av < 0) { const free = Array.from({ length: 16 }, (_, k) => k).filter((k) => !taken.has(k)); av = free.length ? free[Math.floor(Math.random() * free.length)] : avIdx(randomAvatar()); }
  hostDo('bot_' + genCode(5), { type: 'join', name, stars: 0, av: String(av).padStart(6, '0') });
}
let botTimer = null, botKey = '';
function hostTick() {
  if (!isHost || !st) return;
  const key = `${st.ev?.k}:${st.phase}:${st.pos}`;
  if (botTimer && botKey === key) return;
  clearTimeout(botTimer); botTimer = null; botKey = key;
  const movers = st.players.filter((p) => p.bot && botMove(st, p.id));
  if (!movers.length) return;
  const p = movers[Math.floor(Math.random() * movers.length)];
  botTimer = setTimeout(() => {
    botTimer = null;
    const m = botMove(st, p.id);
    if (m) hostDo(p.id, m); else hostTick();
  }, st.phase === 'speak' ? 1100 + Math.random() * 700 : 500 + Math.random() * 1200);
}

async function startHost() {
  isHost = true;
  try { kicked = new Set(JSON.parse(localStorage.getItem(KICK_KEY()) || '[]')); } catch { kicked = new Set(); }
  const saved = localStorage.getItem(STATE_KEY(ROOM));
  st = saved ? JSON.parse(saved) : newGame(ROOM, ME);
  act(st, ME, { type: 'join', ...ident() });
  broadcast();
  net = await hostRoom(ROOM, {
    onStatus: netStatus,
    onMessage(from, m) {
      lastSeen.set(from, Date.now());
      const p = st.players.find((x) => x.id === from);
      if (p && p.online === false) { p.online = true; broadcast(); }
      if (m.t === 'ping') {
        if (!p && st.phase !== 'lobby' && st.phase !== 'over') net?.sendTo(from, { t: 'err', text: '这一局已经开始了', fatal: true });
        return;
      }
      if (m.t === 'hello') {
        hostDo(from, { type: 'join', name: m.name, stars: m.stars, av: m.av });
        if (!kicked.has(from) && !st.players.find((x) => x.id === from)) net?.sendTo(from, { t: 'err', text: st.phase === 'lobby' || st.phase === 'over' ? '座位满了' : '这一局已经开始了', fatal: true });
        return;
      }
      if (m.t === 'act' && m.a) hostDo(from, m.a);
    },
  });
  act(st, ME, { type: 'join', ...ident() });
  broadcast();
  setInterval(() => {
    let changed = false;
    for (const p of st.players) {
      if (p.id === ME || p.bot) continue;
      const on = Date.now() - (lastSeen.get(p.id) || 0) < 15000;
      if ((p.online !== false) !== on) { p.online = on; changed = true; }
    }
    if (changed) broadcast();
    else for (const p of st.players) if (p.id !== ME && !p.bot) net?.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }, 4000);
}

// ---------- 加入者 ----------
let lastHostMsg = 0;
async function startGuest() {
  app.innerHTML = `<div class="scene wait"><div class="hub"><div class="deck idle"><span class="wcard"><span class="wb"></span></span></div><b class="plaque">${esc(ROOM)}<span class="dots"><i></i><i></i><i></i></span></b></div></div>`;
  net = await joinRoom(ROOM, ME, {
    onStatus: netStatus,
    onMessage(m) {
      lastHostMsg = Date.now();
      if (m.t === 'view') onView(m.v);
      else if (m.t === 'err') { if (m.fatal) fatal(m.text); else toast(m.text); }
    },
  });
  const hello = () => net.send({ t: 'hello', ...ident() });
  hello();
  setInterval(() => {
    if (!view) hello(); else net.send({ t: 'ping' });
    const off = !!view && Date.now() - lastHostMsg > 13000;
    if (off !== stat.hostOff) { stat.hostOff = off; paintStatus(); }
  }, 3000);
}
function fatal(text) {
  stat.net = ''; stat.hostOff = false; paintStatus();
  app.innerHTML = `<div class="scene"><div class="hub"><div class="notice"><b>${esc(text)}</b><a class="btn" href="./">回到入口</a></div></div></div>`;
}
function send(a) { if (isHost) hostDo(ME, a); else net?.send({ t: 'act', a }); }

// ---------- 视图 ----------
let lastJson = '';
function onView(v) {
  const j = JSON.stringify(v);
  if (j === lastJson) return;
  lastJson = j;
  apply(v);
}

// 自己的词卡翻开没有：换一局就盖上
let cardOpen = false, cardGame = -1;
// 输入框里打了一半的字：重画时留住
let draft = '';

const avImg = (p) => `<img src="${avatarUrl(p.av || p.name)}" alt="">`;
const roleTag = (r) => (r ? `<span class="role r-${r}">${ROLE_NAME[r]}</span>` : '');
// 座位绕着桌子排成一个椭圆，自己在正下方
function seatXY(N, rel) {
  const a = Math.PI / 2 + rel * 2 * Math.PI / N;
  return [Math.cos(a), Math.sin(a)];
}
const sideOfXY = (x, y) => (Math.abs(x) < .3 ? (y > 0 ? 'b' : 't') : x < 0 ? 'l' : 'r');
const wordHtml = (w) => (w ? `<b class="w l${Math.min(6, [...w].length)}">${esc(w)}</b>` : '<b class="w none">空白</b>');
function cardHtml(v, cls = '') {
  const me = v.players[v.me];
  return `<button class="wcard ${cardOpen ? 'open' : ''} ${cls}" id="wcard" aria-label="${cardOpen ? '盖上' : '看词'}"><span class="wb"></span><span class="wf">${wordHtml(me?.word)}</span></button>`;
}

function seatHtml(v, i) {
  const p = v.players[i];
  const N = v.players.length, rel = (i - v.me + N) % N;
  const [x, y] = seatXY(N, rel);
  const side = sideOfXY(x, y);
  const mine = i === v.me;
  const cls = [`side-${side}`, mine ? 'me' : '', p.alive ? '' : 'dead', p.online ? '' : 'off'];
  let extra = '';
  if (v.phase === 'speak') {
    if (v.speaker === i) cls.push('turn');
    if (p.said != null) extra += `<span class="say${p.said ? '' : ' quiet'}">${p.said ? esc(p.said) : '…'}</span>`;
    else if (v.speaker === i) extra += '<span class="say typing"><i></i><i></i><i></i></span>';
    if (v.tie && !v.tie.includes(i) && p.alive) cls.push('bench');
  }
  if (v.phase === 'vote' || v.phase === 'reveal' || v.phase === 'over') {
    if (p.said) extra += `<span class="say">${esc(p.said)}</span>`;
  }
  if (v.phase === 'vote') {
    const me = v.players[v.me];
    if (v.cands.includes(i) && i !== v.me && me?.alive) cls.push('cand');
    if (me?.vote === i) { cls.push('picked'); extra += '<i class="seal"></i>'; }
    if (p.voted && p.alive) cls.push('voted');
    if (v.tie && !v.tie.includes(i) && p.alive) cls.push('bench');
  }
  if ((v.phase === 'reveal' || v.phase === 'over') && v.result) {
    const n = (v.result.votes[i] || []).length;
    if (n) extra += `<em class="cnt" style="--n:${n}">${n}</em>`;
    if (v.result.out === i) cls.push('outnow');
    if (v.result.tie?.includes(i)) cls.push('tied');
  }
  if (v.phase === 'over') extra += `<span class="reveal">${roleTag(p.role)}<b>${p.word ? esc(p.word) : '空白'}</b></span>`;
  else if (!p.alive) extra += `<span class="reveal">${roleTag(p.role)}</span>`;
  const tag = p.online ? '' : '<span class="flag">掉线</span>';
  return `
  <div class="seat ${cls.filter(Boolean).join(' ')}" data-i="${i}" style="--x:${x.toFixed(3)};--y:${y.toFixed(3)}">
    <button class="por" ${v.phase === 'vote' ? '' : 'tabindex="-1"'} aria-label="${esc(p.name)}">${avImg(p)}</button>
    <b class="nm">${esc(p.name)}${mine ? '' : ''}</b>
    ${tag}${extra}
  </div>`;
}

// 牌桌中间：词卡，下面一块牌子写现在在干什么；轮到谁就是谁的输入框
function hubHtml(v) {
  const me = v.players[v.me];
  const sp = v.players[v.speaker];
  let act = '';
  if (v.phase === 'speak') {
    if (v.speaker === v.me) {
      act = `<form class="sayf" id="sayf"><input id="sayIn" maxlength="${SAY_MAX}" autocomplete="off" enterkeyhint="done" placeholder="描述" value="${esc(draft)}"><button class="btn">说完了</button></form>`;
    } else {
      act = `<b class="plaque">${sp ? `<span class="pav">${avImg(sp)}</span>${esc(sp.name)} 在说` : ''}</b>${v.isHost ? '<button class="btn sm plank" id="skip">跳过</button>' : ''}`;
    }
  } else if (v.phase === 'vote') {
    const voters = v.players.filter((p) => p.alive);
    const done = voters.filter((p) => p.voted).length;
    act = `<b class="plaque vote">投票<em>${done}/${voters.length}</em></b>${v.isHost ? '<button class="btn sm plank" id="close">收票</button>' : ''}`;
  } else if (v.phase === 'reveal') {
    const r = v.result;
    const o = v.players[r.out];
    const txt = o ? `<span class="pav">${avImg(o)}</span>${esc(o.name)} 出局` : r.tie ? '平票' : '没人出局';
    act = `<b class="plaque res">${txt}${o ? roleTag(o.role) : ''}</b>${v.isHost ? `<button class="btn" id="next">${r.tie ? '平票的人再说' : '下一轮'}</button>` : ''}`;
  }
  return `<div class="hub"><div class="cardslot">${cardHtml(v, me && !me.alive ? 'gone' : '')}</div><div class="hact">${act}</div></div>`;
}

const roundLabel = (v) => (v.phase === 'lobby' ? '' : v.phase === 'over' ? catName(v.cat) : `${catName(v.cat)}${v.round ? ` · 第 ${v.round} 轮` : ''}${v.tie ? ' · 加赛' : ''}`);

function renderGame(v) {
  const N = v.players.length;
  // 重画前留住输入框的状态
  const inp = $('#sayIn');
  const focused = inp && document.activeElement === inp;
  const sel = inp ? [inp.selectionStart, inp.selectionEnd] : null;
  if (inp) draft = inp.value;
  app.innerHTML = `
  <div class="scene game n${N} ph-${v.phase}" data-g="${v.gameNo}">
    <div class="table">
      ${hubHtml(v)}
      ${v.players.map((_, i) => seatHtml(v, i)).join('')}
    </div>
  </div>
  ${v.phase === 'over' ? overHtml(v) : ''}`;
  const ni = $('#sayIn');
  if (ni && focused) { ni.focus({ preventScroll: true }); try { ni.setSelectionRange(...sel); } catch {} }
  bindGame(v);
}

function bindGame(v) {
  $('#wcard')?.addEventListener('click', toggleCard);
  const f = $('#sayf');
  if (f) {
    const inp = $('#sayIn');
    inp.oninput = () => { draft = inp.value; };
    f.onsubmit = (e) => { e.preventDefault(); const t = inp.value.trim(); draft = ''; sfx.say(); send({ type: 'say', text: t }); inp.blur(); };
  }
  $('#skip')?.addEventListener('click', () => { sfx.pick(); send({ type: 'skip' }); });
  $('#close')?.addEventListener('click', () => { sfx.pick(); send({ type: 'close' }); });
  $('#next')?.addEventListener('click', () => { sfx.pick(); send({ type: 'next' }); });
  if (v.phase === 'vote') {
    app.querySelectorAll('.seat.cand .por').forEach((el) => {
      el.onclick = () => {
        const i = +el.closest('.seat').dataset.i;
        const me = v.players[v.me];
        if (me.vote === i) { sfx.unstamp(); send({ type: 'unvote' }); return; }
        sfx.stamp();
        // 先在本地盖上，不等房主回话
        app.querySelectorAll('.seat .seal').forEach((s) => s.remove());
        app.querySelectorAll('.seat.picked').forEach((s) => s.classList.remove('picked'));
        const seat = el.closest('.seat');
        seat.classList.add('picked');
        const s = document.createElement('i'); s.className = 'seal'; seat.appendChild(s); stampDrop(s);
        send({ type: 'vote', target: i });
      };
    });
  }
  bindOver(v);
  $('#logd ol').innerHTML = v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('');
}
function toggleCard() {
  const c = $('#wcard');
  if (!c) return;
  cardOpen = !cardOpen;
  c.classList.toggle('open', cardOpen);
  c.setAttribute('aria-label', cardOpen ? '盖上' : '看词');
  sfx.flip(cardOpen);
}

// ---------- 设置：这一局的词、卧底几个、白板 ----------
function cfgHtml(v) {
  const n = v.players.length;
  const eff = effective(v.cfg, Math.max(n, MIN_P));
  const top = maxSpies(Math.max(n, MIN_P));
  const bfit = blankFits(v.cfg, Math.max(n, MIN_P));
  const host = v.isHost;
  return `
  <div class="cfg ${host ? 'host' : ''}">
    <button class="chip" id="catBtn" ${host ? '' : 'disabled'}><small>词</small><b>${catName(v.cfg.cat)}</b></button>
    <div class="row"><span>卧底</span>${host ? `<button class="step" id="spyMinus" ${eff.spies <= 1 ? 'disabled' : ''} aria-label="少一个">−</button>` : ''}<b class="num">${eff.spies}</b>${host ? `<button class="step" id="spyPlus" ${eff.spies >= top ? 'disabled' : ''} aria-label="多一个">+</button>` : ''}</div>
    <label class="row tg ${bfit ? '' : 'na'}"><span>白板</span><input type="checkbox" id="blankTg" ${eff.blank ? 'checked' : ''} ${host && bfit ? '' : 'disabled'}><i class="sw"></i></label>
  </div>`;
}
function bindCfg(v) {
  if (!v.isHost) return;
  const n = Math.max(v.players.length, MIN_P);
  const eff = effective(v.cfg, n);
  $('#catBtn')?.addEventListener('click', () => openCats(v));
  $('#spyMinus')?.addEventListener('click', () => { sfx.tick(); send({ type: 'cfg', spies: eff.spies - 1 }); });
  $('#spyPlus')?.addEventListener('click', () => { sfx.tick(); send({ type: 'cfg', spies: eff.spies + 1 }); });
  $('#blankTg')?.addEventListener('change', (e) => { sfx.tick(); send({ type: 'cfg', blank: e.target.checked }); });
}
function openCats(v) {
  const d = $('#catd');
  const list = [{ id: RANDOM, name: '随机' }, ...CATS];
  $('#catList').innerHTML = list.map((c) => `<button type="button" data-c="${c.id}" class="${v.cfg.cat === c.id ? 'on' : ''} ${c.id === RANDOM ? 'rnd' : ''}">${esc(c.name)}</button>`).join('');
  $('#catList').onclick = (e) => {
    const b = e.target.closest('button[data-c]');
    if (!b) return;
    sfx.stamp();
    $('#catList').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    send({ type: 'cfg', cat: b.dataset.c });
    setTimeout(() => d.close(), 220);
  };
  sfx.page(1);
  d.showModal();
}

// ---------- 结算 ----------
function overHtml(v) {
  const me = v.players[v.me];
  const won = me?.role && sideOf(me.role) === v.winner;
  const mine = rankDelta && rankDelta.key === `${v.room}-${v.gameNo}`;
  const order = v.players.map((_, i) => i).sort((a, b) => (sideOf(v.players[a].role) === v.winner ? 0 : 1) - (sideOf(v.players[b].role) === v.winner ? 0 : 1));
  const n = v.players.length;
  return `
  <div class="overlay"><div class="finale ${v.winner}">
    <div class="ribbon"><b>${v.winner === 'civ' ? '平民胜' : '卧底胜'}</b></div>
    <p class="youline">${me?.role ? (won ? '你赢了' : '你输了') : ''}</p>
    <div class="pair">
      <div class="pc"><span class="wcard open mini"><span class="wf">${wordHtml(v.words?.civ)}</span></span><small>平民</small></div>
      <div class="pc odd"><span class="wcard open mini"><span class="wf">${wordHtml(v.words?.spy)}</span></span><small>卧底</small></div>
    </div>
    <div class="ranks">${order.map((i) => { const p = v.players[i]; return `
      <div class="rk ${sideOf(p.role) === v.winner ? 'win' : ''} ${p.alive ? '' : 'gone'}"><span class="av">${avImg(p)}</span><b>${esc(p.name)}${i === v.me ? '<small>你</small>' : ''}</b>${roleTag(p.role)}</div>`; }).join('')}
    </div>
    ${mine ? `<div class="rankline">${tierHtml(rankDelta.before)}${rankDelta.after !== rankDelta.before ? ` → ${tierHtml(rankDelta.after)}` : ''}</div>` : ''}
    ${v.isHost ? `<div class="nextset">${cfgHtml(v)}<button id="again" class="btn big" ${n < MIN_P ? 'disabled' : ''}>${n < MIN_P ? `至少 ${MIN_P} 人` : '再来一局'}</button></div>` : `<p class="waitline">等房主开下一局 · ${esc(catName(v.cfg.cat))}</p>`}
  </div></div>`;
}
function bindOver(v) {
  if (v.phase !== 'over') return;
  bindCfg(v);
  $('#again')?.addEventListener('click', () => { warm(); sfx.deal(8); send({ type: 'start' }); });
}

// ---------- 大厅：开局前的同一张桌子 ----------
let lobbySeen = null;
function renderLobby(v) {
  const n = v.players.length;
  const N = Math.min(MAX_P, n + (n < MAX_P ? 1 : 0));
  const seats = Array.from({ length: N }, (_, rel) => {
    const i = (v.me + rel) % N;
    return { rel, i, p: i < n ? v.players[i] : null };
  });
  const seatL = ({ rel, i, p }) => {
    const [x, y] = seatXY(N, rel);
    const side = sideOfXY(x, y);
    const pos = `style="--x:${x.toFixed(3)};--y:${y.toFixed(3)}"`;
    if (!p) {
      return `
      <div class="seat lob empty side-${side}" ${pos}>
        <button class="crate ${v.isHost ? 'addbot' : ''}" ${v.isHost ? '' : 'disabled'} aria-label="空位"></button>
        <b class="nm">空位</b>${v.isHost ? '<small class="act addbot">加机器人</small>' : ''}
      </div>`;
    }
    const tags = [i === 0 ? '房主' : '', p.bot ? '机器人' : '', p.online ? '' : '掉线'].filter(Boolean).join(' · ');
    return `
      <div class="seat lob side-${side} ${rel === 0 ? 'me' : ''} ${p.online ? '' : 'off'} ${lobbySeen && !lobbySeen.has(p.name) ? 'new' : ''}" data-i="${i}" ${pos}>
        <button class="por ${rel === 0 ? 'mine' : ''}" ${rel === 0 ? 'title="换形象"' : 'tabindex="-1"'}>${avImg(p)}</button>
        <b class="nm">${esc(p.name)}</b>
        <span class="meta">${tierHtml(p.stars)}${tags ? `<small>${tags}</small>` : ''}</span>
        ${rel === 0 ? '<small class="act" id="avBtn">换形象</small>' : ''}${v.isHost && rel > 0 ? `<small class="act kick" data-k="${i}">请走</small>` : ''}
      </div>`;
  };
  app.innerHTML = `
  <div class="scene lobby n${N}">
    <div class="table">
      <div class="hub">
        <div class="deck"><span class="wcard"><span class="wb"></span></span><span class="wcard"><span class="wb"></span></span><span class="wcard"><span class="wb"></span></span></div>
        ${cfgHtml(v)}
        ${v.isHost
          ? `<button id="go" class="btn big" ${n < MIN_P ? 'disabled' : ''}>${n < MIN_P ? `至少 ${MIN_P} 人` : `开局 · ${n} 人`}</button>`
          : '<b class="plaque">等房主开局</b>'}
        <button id="cp" class="letter"><img src="../../assets/tavern/letter.webp" alt=""><b>邀请</b><small>${esc(v.room)}</small></button>
      </div>
      ${seats.map(seatL).join('')}
    </div>
  </div>`;
  lobbySeen = new Set(v.players.map((p) => p.name));
  $('#cp').onclick = async () => {
    if (!(await copyText(inviteUrl(v.room)))) { toast(v.room); return; }
    const b = $('#cp'); if (!b) return;
    b.classList.add('done'); b.querySelector('b').textContent = '已复制'; sfx.coin();
    setTimeout(() => { const x = $('#cp'); if (x) { x.classList.remove('done'); x.querySelector('b').textContent = '邀请'; } }, 1800);
  };
  $('#go')?.addEventListener('click', () => { warm(); sfx.deal(8); send({ type: 'start' }); });
  bindCfg(v);
  app.querySelector('.por.mine')?.addEventListener('click', openAvatar);
  $('#avBtn')?.addEventListener('click', openAvatar);
  app.querySelectorAll('.kick').forEach((b) => b.onclick = () => {
    const s = b.closest('.seat');
    if (s.classList.contains('bye')) return;
    s.classList.add('bye');
    setTimeout(() => send({ type: 'kick', id: v.ids?.[+b.dataset.k] }), 140);
  });
  app.querySelectorAll('.addbot').forEach((b) => b.onclick = () => { sfx.join(); addBot(); });
  $('#logd ol').innerHTML = v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('');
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
  const on = v.me >= 0 && v.phase !== 'lobby';
  document.body.classList.toggle('ingame', on);
  $('#tbMid').textContent = roundLabel(v);
  $('#roomTag').textContent = v.room;
  $('#roomTag').classList.toggle('hidden', !on);
  $('#btnInvite').classList.toggle('hidden', !on);
  $('#btnLog').classList.toggle('hidden', v.me < 0);
}

// ---------- 套用一份新视图，按事件放演出 ----------
const baseTitle = document.title;
function apply(v) {
  const prev = view;
  view = v;
  paintTop(v);
  if (v.me < 0) { fatal('你不在这一局里'); return; }
  if (v.gameNo !== cardGame) { cardGame = v.gameNo; cardOpen = false; draft = ''; }
  if (v.phase === 'lobby') { music('council'); renderLobby(v); return; }
  if (v.phase === 'over') settleRank(v);
  if (v.phase === 'vote') music('tense');
  else if (v.phase !== 'over') music('tower');
  const ev = v.ev;
  const fresh = prev && prev.phase !== 'lobby' && ev && prev.ev && ev.k > prev.ev.k && prev.gameNo === v.gameNo;
  const newGameStarted = !prev || prev.gameNo !== v.gameNo || prev.phase === 'lobby';
  renderGame(v);
  if (newGameStarted && v.phase !== 'over') { introDeal(v, !prev); }
  else if (fresh) {
    if (ev.type === 'turn') { if (ev.who !== v.me) sfx.say(); }
    else if (ev.type === 'round') banner(`第 ${v.round} 轮`, 'round');
    else if (ev.type === 'tie') { sfx.tie(); banner('平票 · 再说一次', 'tie'); }
    else if (ev.type === 'vote') { sfx.drum(3); banner('投票', 'vote'); }
    else if (ev.type === 'voted') { if (ev.by !== v.me) { sfx.tick(); const s = app.querySelector(`.seat[data-i="${ev.by}"] .por`); if (s && v.players[ev.by].voted) ripple(mid(s), 'rgba(255, 210, 140, .7)', 1); } }
    else if (ev.type === 'tally') animTally(v);
  }
  myTurnCue(v, prev);
}

function myTurnCue(v, prev) {
  const mine = v.phase === 'speak' && v.speaker === v.me;
  const was = prev && prev.phase === 'speak' && prev.speaker === prev.me && prev.gameNo === v.gameNo;
  if (mine && !was) {
    document.title = `轮到你 · ${GAME}`;
    setTimeout(() => { if (view?.phase === 'speak' && view.speaker === view.me) { sfx.turn(); const s = app.querySelector('.seat.me .por'); if (s) ripple(mid(s), 'rgba(255, 214, 120, .9)', 2); } }, 300);
  }
  if (!mine) document.title = baseTitle;
}

// 发词：一张张词卡从桌子中间飞向各人，自己那张落回中间
function introDeal(v, first) {
  const slot = $('.cardslot');
  if (!slot) return;
  if (first) return;
  const at = { ...mid(slot), w: slot.offsetWidth * .5 };
  const seats = [...app.querySelectorAll('.seat .por')];
  sfx.deal(seats.length);
  seats.forEach((s, k) => flyCard(at, { ...mid(s), w: 34 }, { w: 60, delay: k * 70, dur: 420 }));
  const card = $('#wcard');
  if (card && !reduced()) card.animate([{ transform: 'translateY(-40px) scale(.6) rotate(-8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: seats.length * 70, easing: 'cubic-bezier(.2, 1.3, .4, 1)', fill: 'backwards' });
  setTimeout(() => banner(catName(v.cat), 'cat'), seats.length * 70 + 300);
}

// 开票：先一阵鼓点，各家的票数一个个砸下来，再亮出局的人
function animTally(v) {
  const r = v.result;
  const seats = [...app.querySelectorAll('.seat')];
  const cnts = [...app.querySelectorAll('.seat .cnt')];
  cnts.forEach((c) => { c.style.visibility = 'hidden'; });
  app.querySelectorAll('.seat.outnow, .seat.tied').forEach((s) => s.classList.add('hold'));
  const ov = $('.overlay');
  ov?.classList.add('later');
  sfx.drum(6);
  let t = 700;
  cnts.forEach((c, k) => {
    setTimeout(() => { c.style.visibility = ''; stampDrop(c); sfx.stamp(); burst(mid(c), '#e2463a', 6, .5); }, t + k * 260);
  });
  t += cnts.length * 260 + 300;
  setTimeout(() => {
    app.querySelectorAll('.seat.hold').forEach((s) => s.classList.remove('hold'));
    if (r.out >= 0) {
      const s = app.querySelector(`.seat[data-i="${r.out}"]`), por = s?.querySelector('.por');
      const p = v.players[r.out];
      if (por) { smoke(mid(por), 12); shake(s, 8, 400); }
      if (p.role === 'civ') { sfx.out(); banner(`${esc(p.name)} · 平民`, 'civ'); }
      else { sfx.caught(); if (por) burst(mid(por), '#ffd36a', 22, 1.2); flash('rgba(255, 220, 150, .25)', 400); banner(`${esc(p.name)} · ${ROLE_NAME[p.role]}`, 'spy'); }
      if (r.out === v.me) vignette('rgba(120, 10, 30, .55)', 1400);
    } else if (r.tie) { sfx.tie(); banner('平票', 'tie'); }
    else { sfx.tie(); banner('没人出局', 'tie'); }
  }, t);
  if (v.phase === 'over') {
    setTimeout(() => {
      $('.overlay')?.classList.remove('later');
      const me = v.players[v.me];
      const won = me?.role && sideOf(me.role) === v.winner;
      if (won) { sfx.win(); playSting('victory'); flash('rgba(255, 236, 180, .6)', 600); } else { sfx.lose(); playSting('defeat'); }
      musicScene = '';
    }, t + 1700);
  }
  void seats;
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
  rememberRoom('undercover', ROOM, !AS && hosting);
  joinParty({ game: 'undercover', room: ROOM, isHost: hosting });
  try {
    if (hosting) await startHost();
    else await startGuest();
  } catch {
    stat.fail = true; paintStatus();
  }
}

// 自测脚本用：只有网址带 debug 才挂出来
if (params.has('debug')) window.__uc = { view: () => view, state: () => st, send, addBot, toggleCard };
if (!localStorage.getItem('undercover-rules-seen')) {
  localStorage.setItem('undercover-rules-seen', '1');
  const root = document.documentElement;
  const show = () => (root.classList.contains('door-shut') || root.classList.contains('door-opening') ? setTimeout(show, 200) : setTimeout(() => $('#rules').open || $('#rules').showModal(), 300));
  setTimeout(show, 400);
}
if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
