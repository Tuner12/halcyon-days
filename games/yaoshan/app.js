import { genCode, myId, hostRoom, joinRoom, rememberRoom } from '../../shared/net.js?v=20261129024425';
import { SPELLS, HAND, MAX_HP, WIN, MIN_P, MAX_P, newGame, act, viewFor } from './engine.js?v=20261129024425';
import { openPropMenu, playProp } from '../../shared/fx.js?v=20261129024425';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as'); // 调试：同一浏览器里扮演不同玩家
const ME = AS ? 'dbg_' + AS : myId();
const ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const HOST_KEY = (c) => `yaoshan-host-${c}`;
const STATE_KEY = (c) => `yaoshan-state-${c}`;

let view = null;
let net = null;
let isHost = false;
let pendingDish = 0;
let lastLogK = 0;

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

// 规则表
$('#btnRules').onclick = () => {
  $('.rt').innerHTML = SPELLS.slice(1).map((s) =>
    `<tr><td>${tile(s.n)}</td><td><b>${s.name}</b></td><td>×${s.n}</td><td>${s.desc}</td></tr>`).join('');
  $('#rules').showModal();
};
$('#btnInvite').onclick = async () => {
  const url = inviteUrl(ROOM);
  try { await navigator.clipboard.writeText(url); toast('链接已复制'); }
  catch { prompt('复制这个链接发给朋友：', url); }
};

// ---------- 首页：创建 / 加入 ----------
function renderHome() {
  app.innerHTML = `
  <section class="home chalk">
    <img class="hero" src="../../assets/icon-yaoshan.png?v=2" alt="">
    <h1>魔法药膳师</h1>
    <p class="tagline">别人的食材你都看得见，自己的看不见。<br>${MIN_P}–${MAX_P} 人，3 人最好玩。</p>
    <label class="field"><span>名字</span><input id="nm" maxlength="10" value="${esc(getName())}"></label>
    <button id="create" class="ticket">开个房间</button>
    <div class="or"><span>或者输入房间号</span></div>
    <div class="row"><input id="code" maxlength="5" placeholder="房间号" style="text-transform:uppercase"><button id="join" class="ticket sm">加入</button></div>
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
  <section class="home chalk">
    <img class="hero" src="../../assets/icon-yaoshan.png?v=2" alt="">
    <h1>加入房间 ${esc(ROOM)}</h1>
    <label class="field"><span>名字</span><input id="nm" maxlength="10"></label>
    <button id="go" class="ticket">进去</button>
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
        if (!p) hostDo(from, { type: 'join', name: m.name });
        else { if (m.name && m.name !== p.name) p.name = m.name; broadcast(); }
        if (!kicked.has(from) && !st.players.find((x) => x.id === from)) net.sendTo(from, { t: 'err', text: st.phase === 'lobby' ? '房间已满' : '游戏已开始，无法加入', fatal: true });
        return;
      }
      if (m.t === 'act') hostDo(from, m.a);
      if (m.t === 'fx') relayFx(from, m.to | 0, String(m.kind));
    },
  });
  if (!st.players.find((p) => p.id === ME)) act(st, ME, { type: 'join', name: getName() });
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
        if (m.fatal) { app.innerHTML = `<section class="home chalk"><h1>进不去</h1><p>${esc(m.text)}</p><a href="./"><button>回首页</button></a></section>`; }
      }
    },
  });
  app.innerHTML = `<section class="home chalk"><h1>正在连接…</h1><p class="muted">房间 ${esc(ROOM)}。如果一直进不去，确认房主的页面还开着。</p></section>`;
  const hello = () => net.send({ t: 'hello', name: getName() });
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
const AV_COLORS = ['#b5432e', '#2d7659', '#4b5bb5', '#a5761f'];
const avatar = (p, i) => `<span class="av" style="background:${AV_COLORS[i % 4]}">${esc([...p.name][0] || '?')}</span>`;
// 血量：冒热气的饭碗，空了就是空碗
const bowl = (on) => `<svg class="bowl ${on ? '' : 'e'}" viewBox="0 0 22 18" aria-hidden="true">${on ? '<path class="st" d="M8 6c-1.4-1.4 1.4-2.2 0-4M14 6c-1.4-1.4 1.4-2.2 0-4"/>' : ''}<path class="bw" d="M1.5 8.5h19c0 5-4.2 8.5-9.5 8.5S1.5 13.5 1.5 8.5z"/>${on ? '<path class="rim" d="M3 8.5c2-2.6 14-2.6 16 0"/>' : ''}</svg>`;
const hearts = (hp) => `<span class="bowls" title="体力 ${hp}/${MAX_HP}">${Array.from({ length: MAX_HP }, (_, k) => bowl(k < hp)).join('')}<span class="hpn">${hp}/${MAX_HP}</span></span>`;
const art = (n) => `<img src="../../assets/ing/${n}.png" alt="" onerror="this.remove()"><em>${SPELLS[n].emoji}</em>`;
const tile = (n, extra = '') => {
  const s = SPELLS[n];
  return `<span class="tile ${extra}" style="--c:${s.color}" title="${s.n} ${s.name}"><b>${n}</b>${art(n)}</span>`;
};
const back = () => `<span class="tile back"></span>`;
// 画「正」字计数
const TALLY = ['', '一', '丅', '下', '止'];
const tally = (n) => (n ? '正'.repeat(Math.floor(n / 5)) + TALLY[n % 5] : '');
document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG' && e.target.nextElementSibling?.tagName === 'EM') e.target.nextElementSibling.style.visibility = 'hidden'; }, true);

let prevHp = null, prevRound = 0, wasMyTurn = false, prevPhase = '';
const baseTitle = document.title;

function renderLobby(v) {
  const n = v.players.length;
  app.innerHTML = `
  <section class="chalk lobby">
    <div class="ch-title">今晚的厨房</div>
    <div class="ch-code">房间 ${esc(v.room)}</div>
    <div class="invite"><input readonly value="${esc(inviteUrl(v.room))}"><button id="cp" class="ticket sm">复制链接</button></div>
    <ol class="crew">${v.players.map((p, i) => `<li class="${p.online ? '' : 'off'}">${avatar(p, i)}<span>${esc(p.name)}${i === v.me ? '（你）' : ''}${i === 0 ? ' · 房主' : ''}${p.online ? '' : ' · 掉线'}</span>${v.isHost && i > 0 ? `<button class="kick linkish" data-k="${i}">移出</button>` : ''}</li>`).join('')}
      ${Array.from({ length: Math.max(0, 3 - n) }, () => '<li class="empty"><span class="av"></span>空位</li>').join('')}</ol>
    <div class="ch-note">${MIN_P}–${MAX_P} 人都能开，3 人最好玩</div>
    ${v.isHost
      ? `<button id="go" class="ticket" ${n < MIN_P ? 'disabled' : ''}>开火（${n} 人）</button>`
      : '<div class="ch-note">等房主开火</div>'}
  </section>`;
  $('#cp').onclick = () => $('#btnInvite').click();
  $('#go')?.addEventListener('click', () => send({ type: 'start' }));
  app.querySelectorAll('.kick').forEach((b) => b.onclick = () => send({ type: 'kick', id: v.ids?.[+b.dataset.k] }));
}

const owlCount = (p) => (Array.isArray(p.owl) ? p.owl.length : p.owl) || 0;
const owlLine = (p) => (owlCount(p) ? `<div class="owl">拿了秘境食材 ${Array.isArray(p.owl) ? p.owl.map((n) => tile(n, 'sm')).join('') : `${p.owl} 块`}</div>` : '');

function relTag(v, i) {
  const N = v.players.length;
  const nx = (v.me + 1) % N, pv = (v.me - 1 + N) % N;
  const t = nx === pv ? '上家·下家' : i === nx ? '下家' : i === pv ? '上家' : '';
  return t ? `<span class="rel">${t}</span>` : '';
}

function mySeat(v, p, i) {
  const turn = v.phase === 'play' && v.turn === i;
  return `
  <div class="seat mine ${turn ? 'turn' : ''} ${p.hp <= 0 ? 'ko' : ''}" data-i="${i}">
    <div class="who">${avatar(p, i)}<span class="nm">${esc(p.name)}</span><small class="you">你</small>${hearts(p.hp)}<span class="sc"><b>${p.score}</b>分</span></div>
    <div class="rack mini"><div class="tiles">${Array.from({ length: p.count }, back).join('')}</div><span class="rk-note">这 ${p.count} 块背对着你</span></div>
    ${owlLine(p)}
  </div>`;
}

function seat(v, p, i) {
  const turn = v.phase === 'play' && v.turn === i;
  const hand = p.hand ? p.hand.map((n) => tile(n)).join('') : Array.from({ length: p.count }, back).join('');
  return `
  <div class="seat ${turn ? 'turn' : ''} ${p.hp <= 0 ? 'ko' : ''} ${p.online ? '' : 'off'}" data-i="${i}">
    ${turn ? '<span class="turnflag">在出牌</span>' : ''}
    <div class="who">${avatar(p, i)}<span class="nm">${esc(p.name)}</span>${p.online ? '' : '<small class="off-t">掉线</small>'}${relTag(v, i)}<span class="sc"><b>${p.score}</b>分</span></div>
    <div class="plate2">${hearts(p.hp)}</div>
    <div class="rack"><div class="tiles">${hand || '<span class="rk-note">空了</span>'}</div></div>
    ${owlLine(p)}
  </div>`;
}

function renderGame(v) {
  const me = v.me;
  const myTurn = v.phase === 'play' && v.turn === me;
  const seen = Array(9).fill(0);
  v.players.forEach((p, i) => { if (i !== me && p.hand) p.hand.forEach((n) => seen[n]++); });
  v.peek.forEach((n) => seen[n]++);
  (v.open || []).forEach((n) => seen[n]++);
  const order = v.players.map((_, i) => (me + i) % v.players.length);
  const opp = order.slice(1);
  const cur = v.players[v.turn];
  if (!myTurn) pendingDish = 0;

  const dishes = SPELLS.slice(1).map((s) => {
    const unknown = Math.max(0, s.n - v.used[s.n] - seen[s.n]);
    const can = myTurn && s.n >= v.lastCast;
    if (!can && pendingDish === s.n) pendingDish = 0;
    return `
    <button class="dish ${pendingDish === s.n ? 'sel' : ''} ${myTurn ? '' : 'wait'} ${unknown ? '' : 'none'}" data-n="${s.n}" ${can ? '' : 'disabled'} style="--c:${s.color}">
      <span class="no">${s.n}</span>
      <span class="plate">${art(s.n)}</span>
      <span class="txt"><span class="dn">${s.name}</span><span class="dd">${s.desc}</span></span>
      <span class="cnt"><span class="tl">${tally(unknown) || '无'}</span><small><span class="uj">用 ${v.used[s.n]} · 见 ${seen[s.n]} · </span>${unknown ? `可能 ${unknown}` : '你没有'}</small></span>
    </button>`;
  }).join('');

  const say = v.phase === 'play'
    ? (myTurn
      ? (pendingDish
        ? `喊 <b>${pendingDish} 号${SPELLS[pendingDish].name}</b>：${SPELLS[pendingDish].desc}${pendingDish === 1 ? '' : '。没有就扣 1 点体力'}<span class="odds">共 ${pendingDish} 块 · 用掉 ${v.used[pendingDish]} · 见到 ${seen[pendingDish]} · 可能在你手里 ${Math.max(0, pendingDish - v.used[pendingDish] - seen[pendingDish])}</span>`
        : `<b>轮到你了。</b>${v.lastCast ? `刚喊过 ${v.lastCast} 号，再喊只能 ${v.lastCast} 号往上，或者收工。` : '挑一道你觉得自己做得出的菜。'}`)
      : `<b>${esc(cur.name)}</b> 在出牌${v.lastCast ? `，刚喊了 ${v.lastCast} 号` : ''}…`)
    : '';

  const dealt = v.round !== prevRound;
  const ps = pendingDish ? SPELLS[pendingDish] : null;
  const endLabel = !myTurn ? `等 ${esc(cur?.name || '')}` : '结束回合';
  const castBtn = myTurn ? `<button id="castT" class="ticket" ${ps ? '' : 'disabled'}>${ps ? `喊 ${ps.n} 号 · ${ps.name}` : '先在黑板上挑一道'}</button>` : '';

  app.innerHTML = `
  <div class="kitchen ${dealt ? 'deal' : ''}">
    <div class="opps">${opp.map((i) => seat(v, v.players[i], i)).join('')}</div>
    ${mySeat(v, v.players[me], me)}
    <section class="chalk board">
      <header class="bhead"><span class="bt">今日菜单</span><span class="bmeta">第 ${v.round} 轮 · 牌堆 ${v.poolCount} · 秘境 ${v.secretCount} · ${WIN} 分赢</span></header>
      <div class="say ${myTurn ? 'go' : ''}">${say}</div>
      ${v.open?.length ? `<div class="strip"><span>明牌</span>${v.open.map((n) => tile(n, 'sm')).join('')}</div>` : ''}
      ${v.peek.length ? `<div class="strip"><span>你拿走的秘境食材</span>${v.peek.map((n) => tile(n, 'sm')).join('')}</div>` : ''}
      <div class="menu">${dishes}</div>
      <div class="actions">
        <span class="legend">用 = 已打出　见 = 在别人手里或明牌　正字 = 还可能在你手里</span>
        ${v.isHost && !myTurn && cur && !cur.online ? '<button id="skipT" class="ticket ghostly">替掉线的人收工</button>' : ''}
        <div class="abtn">${myTurn && !v.casted ? '' : `<button id="endT" class="ticket ghostly" ${myTurn && v.casted ? '' : 'disabled'}>${endLabel}</button>`}${castBtn}</div>
      </div>
    </section>
    <aside class="receipt log"><div class="rc-h">后厨小票</div><ol>${v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('')}</ol></aside>
  </div>
  ${v.phase === 'roundEnd' || v.phase === 'over' ? overlay(v) : ''}`;

  // 两步：先选，再按下方按钮确认；再点同一道是取消
  app.querySelectorAll('.dish').forEach((b) => b.onclick = () => {
    const n = +b.dataset.n;
    pendingDish = pendingDish === n ? 0 : n;
    render();
  });
  $('#castT')?.addEventListener('click', () => { const n = pendingDish; pendingDish = 0; if (n) send({ type: 'cast', n }); });
  app.querySelectorAll('.seat').forEach((el) => {
    const i = +el.dataset.i;
    if (i === me) return;
    const av = el.querySelector('.av');
    av.classList.add('clickable');
    av.title = '扔个道具';
    av.onclick = (e) => { e.stopPropagation(); openPropMenu(av, (k) => sendFx(i, k)); };
  });
  $('#endT')?.addEventListener('click', () => send({ type: 'end' }));
  $('#skipT')?.addEventListener('click', () => send({ type: 'skip' }));
  $('#nextR')?.addEventListener('click', () => send({ type: 'start' }));

  // ---- 动画：出菜特写 + 扣血/回血 ----
  const fresh = lastLogK ? v.log.filter((l) => l.k > lastLogK) : [];
  const castLine = [...fresh].reverse().find((l) => l.kind === 'ok' || l.kind === 'fail');
  if (castLine && !dealt) {
    const n = SPELLS.slice(1).find((s) => castLine.text.includes(s.name))?.n;
    const dice = castLine.text.match(/掷出 (\d)/);
    if (n) castPop(n, castLine.kind === 'fail', (castLine.kind === 'fail' ? '做不出来' : `${SPELLS[n].name}，上菜`) + (dice ? ` · 骰子 ${dice[1]}` : ''));
  }
  if (prevHp && !dealt && prevHp.length === v.players.length) {
    v.players.forEach((p, i) => {
      const d = p.hp - prevHp[i];
      if (!d) return;
      const el = app.querySelector(`.seat[data-i="${i}"]`);
      if (!el) return;
      if (d < 0) {
        el.classList.add('hit');
        const bowls = el.querySelectorAll('.bowl');
        for (let k = p.hp; k < prevHp[i]; k++) { const b = bowls[k]; if (b) { b.classList.add('drop'); b.addEventListener('animationend', () => b.classList.remove('drop'), { once: true }); } }
      } else {
        const bowls = el.querySelectorAll('.bowl');
        for (let k = prevHp[i]; k < p.hp; k++) bowls[k]?.classList.add('fill');
      }
      el.insertAdjacentHTML('beforeend', `<span class="float ${d < 0 ? 'dmg' : 'heal'}">${d > 0 ? '+' : '−'}${Math.abs(d)} 体力</span>`);
    });
  }
  if (myTurn && !wasMyTurn) { document.title = '轮到你 · 魔法药膳师'; navigator.vibrate?.(80); }
  if (!myTurn && wasMyTurn) document.title = baseTitle;
  wasMyTurn = myTurn;
  prevPhase = v.phase;
  prevHp = v.players.map((p) => p.hp);
  prevRound = v.round;
  const newest = v.log.at(-1);
  if (newest) lastLogK = newest.k;
}

function castPop(n, fail, cap) {
  document.querySelector('.cast-pop')?.remove();
  const d = document.createElement('div');
  d.className = `cast-pop ${fail ? 'fail' : ''}`;
  d.innerHTML = `${tile(n)}<span class="cap">${esc(cap)}</span>`;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 1700);
}

let resultShownAt = 0, resultKey = '';
function overlay(v) {
  const r = v.result || { lines: [], gain: [] };
  const over = v.phase === 'over';
  const key = `${v.round}-${v.phase}`;
  if (key !== resultKey) { resultKey = key; resultShownAt = prevPhase === 'play' ? Date.now() + 1300 : Date.now(); }
  const wait = Math.max(0, resultShownAt - Date.now());
  const anim = wait ? `animation: fade .3s ${wait}ms backwards` : 'animation: none';
  return `
  <div class="overlay" style="${anim}"><div class="receipt bill" style="${wait ? '' : 'animation: none'}">
    <div class="rc-h">${over ? '今晚结账' : `第 ${v.round} 轮 · 结账`}</div>
    ${over ? `<div class="champ">${esc((v.winners || []).join('、'))} 赢了</div>` : ''}
    <ul class="why">${r.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
    <table><tr class="th"><td></td><td>本轮</td><td>总分</td></tr>${v.players.map((p, i) => `<tr><td class="who2">${esc(p.name)}${i === v.me ? '（你）' : ''}<small class="left">剩 ${p.hp} 体力</small><div class="hands">${p.hand.map((n) => tile(n, 'sm')).join('') || '—'}</div></td><td class="g">+${r.gain[i] || 0}</td><td class="tot">${p.score} 分</td></tr>`).join('')}
    <tr class="sec"><td class="who2">秘境食材<div class="hands">${(v.secret || []).map((n) => tile(n, 'sm')).join('')}</div></td><td></td><td></td></tr></table>
    <div class="rc-f">${over ? '谢谢光临' : `先到 ${WIN} 分的人赢`}</div>
    ${v.isHost ? `<button id="nextR" class="ticket">${over ? '再开一桌' : '下一轮'}</button>` : `<p class="rc-wait">等房主开${over ? '新一局' : '下一轮'}</p>`}
  </div></div>`;
}

function render() {
  if (!view) return;
  $('#roomTag').textContent = `房间 ${view.room}`;
  $('#roomTag').classList.remove('hidden');
  $('#btnInvite').classList.remove('hidden');
  if (view.me < 0) { app.innerHTML = '<section class="home chalk"><h1>你不在这局里</h1><a href="./"><button>回首页</button></a></section>'; return; }
  if (view.phase === 'lobby') renderLobby(view); else renderGame(view);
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

if (!localStorage.getItem('yaoshan-rules-seen')) { localStorage.setItem('yaoshan-rules-seen', '1'); setTimeout(() => $('#btnRules').click(), 300); }
if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
