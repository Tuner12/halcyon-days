import { genCode, myId, hostRoom, joinRoom, rememberRoom } from '../../shared/net.js?v=20261130122358';
import { SPELLS, TALENTS, COMBO, HAND, MAX_HP, WIN, MIN_P, MAX_P, newGame, act, viewFor } from './engine.js?v=20261130122358';
import { openPropMenu, playProp } from '../../shared/fx.js?v=20261130122358';
import { sfx, soundOn, toggleSound } from './sound.js?v=20261130122358';
import { avatarUrl, myAvatar, saveAvatar, editorHtml, bindEditor } from '../../shared/avatar.js?v=20261130122358';
import { playCast, turnBanner, mid } from './vfx.js?v=20261130122358';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as'); // 调试：同一浏览器里扮演不同玩家
const ME = AS ? 'dbg_' + AS : myId();
const ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const HOST_KEY = (c) => `yaoshan-host-${c}`;
const STATE_KEY = (c) => `yaoshan-state-${c}`;
const GAME = '盲咒';

let view = null;
let net = null;
let isHost = false;

// ---------- 小工具 ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(t) {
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

// ---------- 段位：记在自己的浏览器里 ----------
const RANK_KEY = 'yaoshan-rank' + (AS ? '-' + AS : '');
const TIERS = ['见习学徒', '符文术士', '咒法师', '大法师', '贤者', '传奇'];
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
  return `<span class="tier" title="段位：赢一局 +1 星，垫底 -1 星，3 星升一段">${t.name}<i>${t.top ? `★${t.sub}` : '★'.repeat(t.sub) + '☆'.repeat(3 - t.sub)}</i></span>`;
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

const ART = (n) => `../../assets/magic/s${n}.jpg`;
const stone = (n, cls = '') => `<span class="stone ${cls}" style="--c:${SPELLS[n].color}" title="${n} 号 ${SPELLS[n].name}"><i style="background-image:url(${ART(n)})"></i><b>${n}</b></span>`;
const stoneBack = (cls = '') => `<span class="stone back ${cls}"></span>`;

$('#btnRules').onclick = () => {
  $('.rt').innerHTML = SPELLS.slice(1).map((s) =>
    `<tr><td>${stone(s.n, 'sm')}</td><td><b>${s.name}</b></td><td>×${s.n}</td><td>${s.desc}</td></tr>`).join('');
  $('#rules').showModal();
};
$('#btnInvite').onclick = async () => {
  const url = inviteUrl(ROOM);
  try { await navigator.clipboard.writeText(url); toast('链接已复制'); }
  catch { prompt('复制这个链接发给朋友：', url); }
};
const sndBtn = $('#btnSound');
const paintSnd = () => { sndBtn.classList.toggle('off', !soundOn()); sndBtn.title = soundOn() ? '音效：开' : '音效：关'; };
paintSnd();
sndBtn.onclick = () => { toggleSound(); paintSnd(); };
$('#btnLog').onclick = () => $('#logd').showModal();

// ---------- 进门 ----------
function renderHome() {
  app.innerHTML = `
  <section class="panel">
    <img class="hero" src="../../assets/icon-yaoshan.png?v=3" alt="">
    <h1>${GAME}</h1>
    <p class="sub">别人的符石你都看得见，自己的看不见。<br>${MIN_P}–${MAX_P} 人，3 人最好玩。</p>
    <label class="field"><span>名字</span><input id="nm" maxlength="10" value="${esc(getName())}"></label>
    <button id="create" class="btn primary">开一桌</button>
    <div class="or"><span>或者输入房间号</span></div>
    <div class="row"><input id="code" maxlength="5" placeholder="房间号" style="text-transform:uppercase"><button id="join" class="btn">加入</button></div>
  </section>`;
  const nm = $('#nm');
  const need = () => { const v = nm.value.trim(); if (!v) { nm.focus(); toast('先填个名字'); return null; } localStorage.setItem('sanren-name', v); return v; };
  $('#create').onclick = () => {
    if (!need()) return;
    const code = 'Y' + genCode(4);
    localStorage.setItem(HOST_KEY(code), '1');
    location.search = `?room=${code}`;
  };
  $('#join').onclick = () => {
    if (!need()) return;
    const c = $('#code').value.trim().toUpperCase();
    if (c.length < 4) { toast('房间号不对'); return; }
    location.search = `?room=${c}`;
  };
}

function renderNameGate() {
  app.innerHTML = `
  <section class="panel">
    <img class="hero" src="../../assets/icon-yaoshan.png?v=3" alt="">
    <h1>加入房间 ${esc(ROOM)}</h1>
    <label class="field"><span>名字</span><input id="nm" maxlength="10"></label>
    <button id="go" class="btn primary">入座</button>
  </section>`;
  $('#go').onclick = () => {
    const v = $('#nm').value.trim();
    if (!v) return toast('先填个名字');
    localStorage.setItem('sanren-name', v);
    start();
  };
}

// ---------- 房主 ----------
let st = null;
const lastSeen = new Map();
function saveState() { try { localStorage.setItem(STATE_KEY(ROOM), JSON.stringify(st)); } catch {} }
function broadcast() {
  saveState();
  for (const p of st.players) {
    if (p.id === ME) continue;
    net.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }
  view = viewFor(st, ME);
  render();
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
  net = await hostRoom(ROOM, {
    onStatus: setStatus,
    onMessage(from, m) {
      lastSeen.set(from, Date.now());
      const p = st.players.find((x) => x.id === from);
      if (p && p.online === false) { p.online = true; broadcast(); }
      if (m.t === 'ping') { if (!p && st.phase !== 'lobby') net.sendTo(from, { t: 'err', text: '游戏已开始，无法加入', fatal: true }); return; }
      if (m.t === 'hello') {
        if (!p) hostDo(from, { type: 'join', name: m.name, stars: m.stars, av: m.av });
        else hostDo(from, { type: 'join', name: m.name, stars: m.stars, av: m.av });
        if (!kicked.has(from) && !st.players.find((x) => x.id === from)) net.sendTo(from, { t: 'err', text: st.phase === 'lobby' ? '房间已满' : '游戏已开始，无法加入', fatal: true });
        return;
      }
      if (m.t === 'act') hostDo(from, m.a);
      if (m.t === 'fx') relayFx(from, m.to | 0, String(m.kind));
    },
  });
  act(st, ME, { type: 'join', ...ident() });
  broadcast();
  // 心跳：定期重发视图，顺便检测掉线
  setInterval(() => {
    let changed = false;
    for (const p of st.players) {
      if (p.id === ME) continue;
      const on = Date.now() - (lastSeen.get(p.id) || 0) < 15000;
      if ((p.online !== false) !== on) { p.online = on; changed = true; }
    }
    if (changed) broadcast();
    else for (const p of st.players) if (p.id !== ME) net.sendTo(p.id, { t: 'view', v: viewFor(st, p.id) });
  }, 4000);
}

// ---------- 加入者 ----------
let lastHostMsg = 0;
let lastViewJson = '';
async function startGuest() {
  net = await joinRoom(ROOM, ME, {
    onStatus: setStatus,
    onMessage(m) {
      lastHostMsg = Date.now();
      if (m.t === 'view') { const j = JSON.stringify(m.v); if (j === lastViewJson) return; lastViewJson = j; view = m.v; render(); }
      else if (m.t === 'fx') showFx(m);
      else if (m.t === 'err') {
        toast(m.text);
        if (m.fatal) { app.innerHTML = `<section class="panel"><h1>进不去</h1><p>${esc(m.text)}</p><a href="./"><button>回首页</button></a></section>`; }
      }
    },
  });
  app.innerHTML = `<section class="panel"><h1>正在连接…</h1><p class="muted">房间 ${esc(ROOM)}。如果一直进不去，确认房主的页面还开着。</p></section>`;
  const hello = () => net.send({ t: 'hello', ...ident() });
  hello();
  setInterval(() => {
    if (!view) hello(); else net.send({ t: 'ping' });
    const gone = view && Date.now() - lastHostMsg > 13000;
    setStatus(gone ? '房主掉线了，等他回来…' : '');
  }, 3000);
}

function relayFx(from, to, kind) {
  const fi = st.players.findIndex((p) => p.id === from);
  if (fi < 0 || !st.players[to]) return;
  const msg = { t: 'fx', from: fi, to, kind };
  for (const p of st.players) if (p.id !== ME) net.sendTo(p.id, msg);
  showFx(msg);
}
function showFx(m) {
  playProp(app.querySelector(`.seat[data-i="${m.from}"] .av`), app.querySelector(`.seat[data-i="${m.to}"]`), m.kind);
}
let lastFx = 0;
function sendFx(i, k) {
  if (Date.now() - lastFx < 1500) return toast('慢点扔');
  lastFx = Date.now();
  if (isHost) relayFx(ME, i, k); else net.send({ t: 'fx', to: i, kind: k });
}

function send(a) {
  if (isHost) hostDo(ME, a); else net.send({ t: 'act', a });
}

// ---------- 渲染 ----------
const AV_COLORS = ['#a8432f', '#2f7a5c', '#4759a8', '#a37a22'];
const avatar = (p, i) => `<span class="av" style="--c:${AV_COLORS[i % 4]}"><img src="${avatarUrl(p.av || p.name)}" alt=""></span>`;
const hpbar = (hp, max = MAX_HP) => `<div class="hpbar" data-hp="${hp}" data-max="${max}" title="生命 ${hp}/${max}"><i style="width:${hp / max * 100}%"></i>${'<u></u>'.repeat(max - 1)}<em>${hp}/${max}</em></div>`;

let sel = 0;               // 当前选中的法术牌
let dragging = false, pendingRender = false;
let lastEvK = -1, fxUntil = 0, wasMyTurn = false, prevRound = 0, prevPhase = '';
const baseTitle = document.title;

function renderLobby(v) {
  const n = v.players.length;
  app.innerHTML = `
  <section class="panel lobby">
    <h1>${GAME}</h1>
    <div class="roomcode">房间 <b>${esc(v.room)}</b></div>
    <div class="row"><input readonly value="${esc(inviteUrl(v.room))}"><button id="cp" class="btn">复制链接</button></div>
    <ol class="crew">${v.players.map((p, i) => `<li class="${p.online ? '' : 'off'}">${avatar(p, i)}<span>${esc(p.name)}${i === v.me ? '（你）' : ''}${i === 0 ? ' · 房主' : ''}${p.online ? '' : ' · 掉线'}</span>${tierHtml(p.stars)}${v.isHost && i > 0 ? `<button class="kick" data-k="${i}">移出</button>` : ''}</li>`).join('')}
      ${Array.from({ length: Math.max(0, 3 - n) }, () => '<li class="empty"><span class="av"></span>空位</li>').join('')}</ol>
    <div class="mylook"><h3>我的形象</h3>${editorHtml(myAvatar(getName()))}</div>
    <label class="advrow"><input type="checkbox" id="adv" ${v.adv ? 'checked' : ''} ${v.isHost ? '' : 'disabled'}><span><b>进阶规则</b>开局每人二选一个天赋；一回合成功施放 ${COMBO} 次 +1 分</span></label>
    ${v.isHost
      ? `<button id="go" class="btn primary" ${n < MIN_P ? 'disabled' : ''}>开始（${n} 人）</button>`
      : '<p class="sub">等房主开始</p>'}
  </section>`;
  $('#cp').onclick = () => $('#btnInvite').click();
  $('#go')?.addEventListener('click', () => send({ type: 'start' }));
  if (v.isHost) $('#adv').onchange = (e) => send({ type: 'config', adv: e.target.checked });
  bindEditor(app, myAvatar(getName()), (code) => { saveAvatar(code); sfx.tick(); pushIdent(); if (view) render(); });
  app.querySelectorAll('.kick').forEach((b) => b.onclick = () => send({ type: 'kick', id: v.ids?.[+b.dataset.k] }));
}

const owlCount = (p) => (Array.isArray(p.owl) ? p.owl.length : p.owl) || 0;
const owlHtml = (p) => (owlCount(p) ? `<div class="owl" title="取走的密藏符石">${Array.isArray(p.owl) ? p.owl.map((n) => stone(n, 'xs')).join('') : stoneBack('xs').repeat(p.owl)}</div>` : '');

function relOf(v, i) {
  const N = v.players.length;
  const nx = (v.me + 1) % N, pv = (v.me - 1 + N) % N;
  return nx === pv ? '上家·下家' : i === nx ? '下家' : i === pv ? '上家' : '';
}

function seatHtml(v, i, hp) {
  const p = v.players[i];
  const mine = i === v.me;
  const turn = v.phase === 'play' && v.turn === i;
  const known = mine ? (v.known || []) : [];
  const tiles = p.hand ? p.hand.map((n) => stone(n)).join('') : known.map((n) => stone(n, 'known')).join('') + stoneBack().repeat(Math.max(0, p.count - known.length));
  const rel = mine ? `你 · 符石 ${p.count}` : relOf(v, i);
  const tal = p.talent ? TALENTS[p.talent] : null;
  return `
  <div class="seat ${mine ? 'mine' : ''} ${turn ? 'turn' : ''} ${p.hp <= 0 ? 'ko' : ''} ${p.online ? '' : 'off'}" data-i="${i}">
    <div class="plate">
      ${avatar(p, i)}
      <div class="pinfo">
        <div class="pname"><b>${esc(p.name)}</b><small>${rel}${p.online ? '' : ' · 掉线'}</small>${tal ? `<span class="talent" title="天赋「${tal.name}」：${tal.desc}">${tal.name}</span>` : ''}</div>
        ${hpbar(hp, p.maxHp)}
      </div>
      <div class="score" title="得分，先到 ${WIN} 分获胜 · 段位：${tierOf(p.stars).name}"><svg viewBox="0 0 32 32"><path d="M16 4l3.700 7.600 8.300 1.200-6 5.900 1.400 8.300L16 23.100 8.600 27l1.400-8.300-6-5.900 8.300-1.200z"/></svg><b>${p.score}</b><small>/${WIN}</small></div>
      ${turn ? `<span class="flag">${mine ? '你的回合' : '施法中'}</span>` : ''}
    </div>
    <div class="rack">${tiles || '<span class="none">符石用完了</span>'}${owlHtml(p)}</div>
  </div>`;
}

const KIND = { all: '群体伤害', drain: '汲取', heal: '回复', steal: '夺取', both: '伤害', next: '伤害', prev: '伤害', self: '回复' };
const hl = (t) => t.replace(/([+\-−]?\d+(?:–\d+)?)/g, '<em>$1</em>');
function cardInner(s, info) {
  const pips = info ? [
    ...Array(info.used).fill('used'),
    ...Array(info.seen).fill('seen'),
    ...Array(info.unknown).fill(''),
  ].map((c) => `<i class="${c}"></i>`).join('') : '';
  return `
    <span class="frame"></span>
    <span class="artf"></span>
    <span class="art" style="background-image:url(${ART(s.n)})"></span>
    <span class="ribbon"><span class="cn">${s.name}</span></span>
    <span class="type">${KIND[s.kind]}</span>
    <span class="no"><span>${s.n}</span></span>
    ${info ? `<span class="may ${info.sure ? 'sure' : info.unknown ? '' : 'zero'}">${info.sure ? `确定有 ${info.sure}` : info.unknown ? `可能 ${info.unknown}` : '没有'}</span>` : ''}
    <span class="cd"><span>${hl(s.desc)}</span></span>
    ${info ? `<span class="pips">${pips}</span>` : ''}`;
}

function layoutHand() {
  const hand = $('.hand');
  if (!hand) return;
  const vw = hand.clientWidth;
  const cw = Math.max(74, Math.min(138, (vw - 16) / 8 * 1.32));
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
    <div class="slot ${playable(s.n) ? 'playable' : ''} ${sel === s.n ? 'sel' : ''}" data-n="${s.n}" style="--i:${k};--c:${s.color}">
      <div class="card">${cardInner(s, info(s.n))}</div>
    </div>`).join('');

  const sp = sel ? SPELLS[sel] : null;
  let prompt;
  if (v.phase !== 'play') prompt = '';
  else if (sp) {
    const f = info(sel);
    prompt = `<b>${sel} 号 · ${sp.name}</b>${sp.desc}<small>共 ${sel} 块 · 已用 ${f.used} · 看得见 ${f.seen} · 可能在你手里 ${f.unknown}${f.sure ? ` · 先知：你确定有 ${f.sure} 块` : ''}${playable(sel) && sel !== 1 ? ' · 没有的话 -1 生命' : ''}</small>`;
  } else if (myTurn) {
    prompt = v.lastCast
      ? `<b>继续施法，或结束回合</b>刚施放了 ${v.lastCast} 号，接下来只能施放 ${v.lastCast} 号及以上`
      : '<b>你的回合</b>选一张法术点「施放」，或者直接把牌往上拖出去';
  } else prompt = `<b>${esc(cur.name)} 的回合</b>${v.lastCast ? `刚施放了 ${v.lastCast} 号` : '等他施法'}`;

  const dealt = v.round !== prevRound;
  app.innerHTML = `
  <div class="scene n${N} ${dealt && !first ? 'deal' : ''}">
    <div class="opps">${opp.map((i) => seatHtml(v, i, shown[i])).join('')}</div>
    <div class="stage">
      <div class="piles">
        <div class="pile" title="回合结束时从这里补满 ${HAND} 块"><div class="stk">${stoneBack('sm').repeat(Math.min(3, v.poolCount))}</div><span>符石堆 ${v.poolCount}</span></div>
        <div class="pile secret" title="谁也看不到的符石"><div class="row2">${stoneBack('sm').repeat(v.secretCount) || '<i class="nil">空</i>'}</div><span>密藏 ${v.secretCount}</span></div>
        ${v.open?.length ? `<div class="pile" title="人少时正面移出的符石，大家都看得到"><div class="row2">${v.open.map((n) => stone(n, 'sm')).join('')}</div><span>明置</span></div>` : ''}
      </div>
      <div class="prompt ${myTurn ? 'go' : ''}">${prompt}</div>
      ${v.adv && v.phase === 'play' && v.combo ? `<div class="combo c${Math.min(v.combo, COMBO)}">连击 ${Array.from({ length: COMBO }, (_, k) => `<i class="${k < v.combo ? 'on' : ''}"></i>`).join('')}${v.combo >= COMBO ? '<b>+1 分</b>' : ''}</div>` : ''}
      <div class="ctrl">
        ${myTurn && sp && playable(sel) ? `<button id="castT" class="btn primary big">施放 ${sel} 号 · ${sp.name}</button>` : ''}
        ${v.isHost && !myTurn && cur && !cur.online ? '<button id="skipT" class="btn">替掉线的人结束回合</button>' : ''}
      </div>
      <div class="dropzone">松手施放</div>
    </div>
    <div class="merow">
      ${seatHtml(v, me, shown[me])}
      <button id="endT" class="btn endturn ${myTurn && v.casted ? 'ready' : ''}" ${myTurn && v.casted ? '' : 'disabled'}>${myTurn ? '结束回合' : '对手回合'}</button>
    </div>
    <div class="hand ${myTurn ? 'live' : ''}">${cards}</div>
  </div>
  ${v.phase === 'roundEnd' || v.phase === 'over' ? overlay(v) : ''}`;
  $('#logd ol').innerHTML = v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('');

  layoutHand();
  bindHand(v, playable);
  $('#castT')?.addEventListener('click', () => cast(sel));
  $('#endT')?.addEventListener('click', () => { sfx.tick(); send({ type: 'end' }); });
  $('#skipT')?.addEventListener('click', () => send({ type: 'skip' }));
  $('#nextR')?.addEventListener('click', () => send({ type: 'start' }));
  app.querySelectorAll('.seat').forEach((el) => {
    const i = +el.dataset.i;
    if (i === me) return;
    const av = el.querySelector('.av');
    av.classList.add('clickable');
    av.title = '扔个道具';
    av.onclick = (e) => { e.stopPropagation(); openPropMenu(av, (k) => sendFx(i, k)); };
  });

  if (dealt && !first) sfx.deal(HAND);
  if (fresh) runCast(v, ev);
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

function cast(n) {
  if (!n) return;
  sel = 0;
  send({ type: 'cast', n });
}

// 施法演出
function runCast(v, ev) {
  const s = SPELLS[ev.n];
  const dur = playCast({
    ev, spell: s, N: v.players.length, me: v.me,
    cardHtml: `<div class="card big" style="--c:${s.color}">${cardInner(s, null)}</div>`,
    seatEl: (i) => app.querySelector(`.seat[data-i="${i}"] .plate`),
    stageEl: $('.stage'), sceneEl: $('.scene'), secretEl: $('.pile.secret .row2'),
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
  if (ev.d[v.me]) { topHpLock = true; $('#tbHp b').textContent = `${Math.max(0, Math.min(v.players[v.me].maxHp, v.players[v.me].hp - ev.d[v.me]))}/${v.players[v.me].maxHp}`; setTimeout(() => { topHpLock = false; if (view) paintTop(view); }, dur); }
}

// 手牌：悬停抬起，点一下选中，往上拖出去直接施放
function bindHand(v, playable) {
  const stage = $('.stage');
  app.querySelectorAll('.slot').forEach((slot) => {
    const n = +slot.dataset.n;
    const card = slot.firstElementChild;
    let pid = null, sx = 0, sy = 0, moved = false;
    const reset = () => {
      slot.classList.remove('drag', 'armed');
      stage.classList.remove('drop', 'armed');
      card.style.transform = '';
    };
    slot.onpointerenter = (e) => { if (e.pointerType === 'mouse' && !dragging) sfx.tick(); };
    slot.onpointerdown = (e) => {
      if (e.button) return;
      pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false;
      try { slot.setPointerCapture(pid); } catch {}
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
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved) {
        if (Math.hypot(dx, dy) < 9 || !playable(n)) return;
        moved = true; dragging = true;
        slot.classList.add('drag');
        stage.classList.add('drop');
        sfx.pick();
      }
      const armed = dy < -Math.max(70, slot.offsetHeight * .55);
      card.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-14, Math.min(14, dx / 18))}deg) scale(${armed ? .78 : .7})`;
      if (armed !== slot.classList.contains('armed')) { slot.classList.toggle('armed', armed); stage.classList.toggle('armed', armed); if (armed) sfx.tick(); }
    };
    const up = (e, cancel) => {
      if (pid !== e.pointerId) return;
      pid = null;
      if (moved) {
        const armed = slot.classList.contains('armed') && !cancel;
        dragging = false;
        reset();
        if (armed) cast(n);
        else if (pendingRender) { pendingRender = false; render(); }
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
function renderDraft(v) {
  const mine = v.players[v.me];
  const waiting = v.players.filter((p) => !p.talent).map((p) => esc(p.name));
  app.innerHTML = `
  <section class="panel draft">
    <h1>选一个天赋</h1>
    <p class="sub">这一整局都有效，其他人也看得到你选了什么</p>
    ${v.offer ? `<div class="offers">${v.offer.map((id) => `<button class="offer" data-id="${id}"><b>${TALENTS[id].name}</b><span>${TALENTS[id].desc}</span></button>`).join('')}</div>`
      : `<div class="picked">你选了「${TALENTS[mine.talent].name}」<small>${TALENTS[mine.talent].desc}</small></div>`}
    <p class="sub">${waiting.length ? `还在选：${waiting.join('、')}` : '发符石中…'}</p>
    ${v.isHost && !v.offer && waiting.length ? '<button id="pickall" class="btn">不等了，替他们随机选</button>' : ''}
  </section>`;
  app.querySelectorAll('.offer').forEach((b) => b.onclick = () => { sfx.pick(); send({ type: 'pick', id: b.dataset.id }); });
  $('#pickall')?.addEventListener('click', () => send({ type: 'pickall' }));
}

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
  <div class="overlay" style="${anim}"><div class="scroll" style="${anim}">
    <h2>${over ? `${esc((v.winners || []).join('、'))} 获胜` : `第 ${v.round} 轮结束`}</h2>
    <ul class="why">${r.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
    <table><tr class="th"><td></td><td>本轮</td><td>总分</td></tr>${v.players.map((p, i) => `<tr class="${(v.winners || []).includes(p.name) && over ? 'champ' : ''}"><td class="who2">${avatar(p, i)}<div><b>${esc(p.name)}${i === v.me ? '（你）' : ''}</b><small>剩 ${p.hp} 生命</small><div class="hands">${p.hand.map((n) => stone(n, 'xs')).join('') || '—'}</div></div></td><td class="g">+${r.gain[i] || 0}</td><td class="tot">${p.score}</td></tr>`).join('')}
    <tr class="sec"><td class="who2"><div><small>密藏符石</small><div class="hands">${(v.secret || []).map((n) => stone(n, 'xs')).join('') || '—'}</div></div></td><td></td><td></td></tr></table>
    ${over && rankDelta && rankDelta.key === `${v.room}-${v.gameNo}` ? `<div class="rankline">你的段位 ${tierHtml(rankDelta.before)}${rankDelta.after !== rankDelta.before ? ` → ${tierHtml(rankDelta.after)}` : '（不变）'}</div>` : ''}
    ${v.isHost ? `<button id="nextR" class="btn primary big">${over ? '再来一局' : '下一轮'}</button>` : `<p class="sub">等房主开始${over ? '新一局' : '下一轮'}</p>`}
  </div></div>`;
}

function paintTop(v) {
  const p = v.players[v.me];
  const on = !!p && v.phase !== 'lobby' && v.phase !== 'draft';
  $('#tbHp').classList.toggle('hidden', !on);
  $('#tbPts').classList.toggle('hidden', !on);
  $('#tbMid').textContent = on ? `第 ${v.round} 轮` : '';
  if (on) { $('#tbPts b').textContent = `${p.score}/${WIN}`; if (!topHpLock) $('#tbHp b').textContent = `${p.hp}/${p.maxHp || MAX_HP}`; }
}
let topHpLock = false;

function render() {
  if (!view) return;
  if (dragging) { pendingRender = true; return; }
  $('#roomTag').textContent = view.room;
  $('#roomTag').title = `房间号 ${view.room}`;
  paintTop(view);
  ['#roomTag', '#btnInvite'].forEach((s) => $(s).classList.remove('hidden'));
  document.body.classList.toggle('ingame', view.phase !== 'lobby' && view.phase !== 'draft' && view.me >= 0);
  $('#btnLog').classList.toggle('hidden', view.phase === 'lobby');
  if (view.me < 0) { app.innerHTML = '<section class="panel"><h1>你不在这局里</h1><a href="./"><button class="btn">回首页</button></a></section>'; return; }
  if (view.phase === 'lobby') renderLobby(view); else if (view.phase === 'draft') renderDraft(view); else renderGame(view);
}

// ---------- 启动 ----------
async function start() {
  rememberRoom('yaoshan', ROOM, !AS && !!localStorage.getItem(HOST_KEY(ROOM)));
  try {
    if (!AS && localStorage.getItem(HOST_KEY(ROOM))) await startHost();
    else await startGuest();
  } catch (e) {
    setStatus('连不上联机中继：' + (e.message || e) + '。请检查网络后刷新。');
  }
}

if (!localStorage.getItem('yaoshan-rules-seen2')) { localStorage.setItem('yaoshan-rules-seen2', '1'); setTimeout(() => $('#btnRules').click(), 300); }
if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
