import { genCode, myId } from '../../shared/net.js?v=20261129011013';
import { runRoom, markHost } from '../../shared/room.js?v=20261129011013';
import { openPropMenu, playProp } from '../../shared/fx.js?v=20261129011013';
import * as engine from './engine.js?v=20261129011013';

const { MAX_P, MIN_P, STACKS, BLINDS, STREETS } = engine;
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as');
const ME = AS ? 'dbg_' + AS : myId();
const ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const PREFIX = 'holdem';

let view = null;
let room = null;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(t) {
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2200);
}
function setStatus(t) { const s = $('#status'); s.textContent = t || ''; s.classList.toggle('hidden', !t); }
const inviteUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;
const getName = () => AS || localStorage.getItem('sanren-name') || '';

$('#btnRules').onclick = () => $('#rules').showModal();
$('#btnInvite').onclick = async () => {
  const url = inviteUrl(ROOM);
  try { await navigator.clipboard.writeText(url); toast('链接已复制'); } catch { prompt('复制这个链接发给朋友：', url); }
};

// ---------- 首页 ----------
function renderHome() {
  app.innerHTML = `
  <section class="home card">
    <img class="hero" src="../../assets/icon-holdem.svg" alt="">
    <h1>德州扑克</h1>
    <p class="muted">无限注，2–8 人。筹码只是记分，不涉及真钱。</p>
    <label class="field"><span>名字</span><input id="nm" maxlength="10" value="${esc(getName())}"></label>
    <button id="create" class="big">开个房间</button>
    <div class="or"><span>或者输入房间号</span></div>
    <div class="row"><input id="code" maxlength="5" placeholder="房间号" style="text-transform:uppercase"><button id="join" class="green">加入</button></div>
  </section>`;
  const need = () => { const v = $('#nm').value.trim(); if (!v) { $('#nm').focus(); toast('先填个名字'); return null; } localStorage.setItem('sanren-name', v); return v; };
  $('#create').onclick = () => { if (!need()) return; const c = genCode(); markHost(PREFIX, c); location.search = `?room=${c}`; };
  $('#join').onclick = () => {
    if (!need()) return;
    const c = $('#code').value.trim().toUpperCase();
    if (c.length < 4) return toast('房间号不对');
    location.search = `?room=${c}`;
  };
}
function renderNameGate() {
  app.innerHTML = `
  <section class="home card">
    <h1>加入房间 ${esc(ROOM)}</h1>
    <label class="field"><span>名字</span><input id="nm" maxlength="10"></label>
    <button id="go" class="big">进去</button>
  </section>`;
  $('#go').onclick = () => { const v = $('#nm').value.trim(); if (!v) return toast('先填个名字'); localStorage.setItem('sanren-name', v); start(); };
}

// ---------- 牌 ----------
const SUIT = { s: '♠', h: '♥', d: '♦', c: '♣' };
const card = (c, cls = '') => c
  ? `<span class="pc ${'hd'.includes(c[1]) ? 'red' : ''} ${cls}"><b>${c[0] === 'T' ? '10' : c[0]}</b><i>${SUIT[c[1]]}</i></span>`
  : `<span class="pc back ${cls}"></span>`;
const AV = ['#b5432e', '#2d7659', '#4b5bb5', '#a5761f', '#7a4e9c', '#2f7f95', '#a34a6c', '#5d6b2e'];
const avatar = (p, i) => `<span class="av" style="background:${AV[i % AV.length]}">${esc([...p.name][0] || '?')}</span>`;
const fmt = (n) => n.toLocaleString('zh-CN');

// ---------- 大厅 ----------
function renderLobby(v) {
  const n = v.players.length;
  app.innerHTML = `
  <section class="lobby card">
    <h2>房间 <span class="code">${esc(v.room)}</span></h2>
    <p class="muted">把链接发给朋友，${MIN_P}–${MAX_P} 人都能开。开局后也能中途坐进来。</p>
    <div class="invite"><input readonly value="${esc(inviteUrl(v.room))}"><button id="cp" class="green">复制</button></div>
    <div class="cfg">
      <label>起始筹码 <select id="stk" ${v.isHost ? '' : 'disabled'}>${STACKS.map((s) => `<option ${s === v.stack ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
      <label>盲注 <select id="bl" ${v.isHost ? '' : 'disabled'}>${BLINDS.map(([a, b]) => `<option value="${b}" ${b === v.bb ? 'selected' : ''}>${a}/${b}</option>`).join('')}</select></label>
    </div>
    <ul class="plist">${v.players.map((p, i) => `<li class="${p.online ? '' : 'off'}">${avatar(p, i)}<span>${esc(p.name)}${i === v.me ? '（你）' : ''}${i === 0 ? ' · 房主' : ''}${p.online ? '' : ' · 掉线'}</span></li>`).join('')}</ul>
    ${v.isHost ? `<button id="go" class="big" ${n < MIN_P ? 'disabled' : ''}>开始（${n} 人）</button>` : '<p class="muted center">等房主开始</p>'}
  </section>`;
  $('#cp').onclick = () => $('#btnInvite').click();
  const cfg = () => room.send({ type: 'config', stack: +$('#stk').value, bb: +$('#bl').value });
  if (v.isHost) { $('#stk').onchange = cfg; $('#bl').onchange = cfg; }
  $('#go')?.addEventListener('click', () => room.send({ type: 'start' }));
}

// ---------- 牌桌 ----------
let prevBoard = 0, prevHand = 0, doneAt = 0, autoTimer = null, raiseVal = null, tick = null;

function seatPos(k, n) {
  // k=0 是自己，在正下方；其余顺时针排开
  const ang = Math.PI / 2 + (k / n) * Math.PI * 2;
  return { x: 50 + 46 * Math.cos(ang), y: 50 + 44 * Math.sin(ang), bx: 50 + 30 * Math.cos(ang), by: 50 + 27 * Math.sin(ang) };
}

function renderTable(v) {
  const n = v.players.length;
  const me = v.me;
  const mp = v.players[me];
  const res = v.result;
  const winners = new Set(res ? res.pots.filter((p) => !p.refund).flatMap((p) => p.winners) : []);
  const newHand = v.handNo !== prevHand;
  if (newHand) { prevBoard = 0; raiseVal = null; }

  const seats = v.players.map((p, i) => {
    const k = (i - me + n) % n;
    const pos = seatPos(k, n);
    const turn = v.phase === 'hand' && v.turn === i;
    const hole = p.hole === null ? card(null, 'sm') + card(null, 'sm') : p.hole.map((c) => card(c, i === me ? '' : 'sm')).join('');
    const hn = res?.hands?.[i]?.name;
    const tag = p.inHand
      ? (p.folded ? '弃牌' : p.allin ? '全下' : turn ? '思考中' : p.last)
      : (p.chips === 0 ? '没筹码了' : v.phase === 'hand' ? '下一手加入' : '');
    return `
    <div class="pseat ${i === me ? 'me' : ''} ${turn ? 'turn' : ''} ${p.folded || !p.inHand ? 'out' : ''} ${winners.has(i) ? 'win' : ''} ${p.online ? '' : 'off'}"
         data-seat="${i}" style="left:${pos.x}%;top:${pos.y}%">
      <div class="cards ${newHand && p.inHand ? 'dealt' : ''}">${hole}</div>
      <div class="plate">
        ${avatar(p, i)}
        <div class="pinfo"><span class="pn">${esc(p.name)}${p.online ? '' : ' · 掉线'}</span><span class="pc-chips">${fmt(p.chips)}</span></div>
        ${i === v.button ? '<span class="dbtn">D</span>' : ''}
      </div>
      ${hn ? `<div class="hname">${esc(hn)}</div>` : tag ? `<div class="ptag">${esc(tag)}</div>` : ''}
    </div>
    ${p.bet ? `<div class="bet" style="left:${pos.bx}%;top:${pos.by}%">${fmt(p.bet)}</div>` : ''}`;
  }).join('');

  const board = Array.from({ length: 5 }, (_, k) => (v.board[k] ? card(v.board[k], k >= prevBoard ? 'flip' : '') : '<span class="pc slot"></span>')).join('');
  let center = `<div class="board">${board}</div><div class="pot">底池 ${fmt(v.pot)}</div>`;
  if (v.phase === 'done' && res) {
    const lines = res.pots.filter((p) => !p.refund).map((p) => `${p.winners.map((i) => esc(v.players[i].name)).join('、')} ${p.winners.length > 1 ? '平分' : '赢'} ${fmt(p.amount)}${p.hand ? `（${esc(p.hand)}）` : ''}`);
    center = `<div class="board">${board}</div><div class="won">${lines.join('<br>')}</div><div class="next" id="nextTxt"></div>`;
  } else if (v.phase === 'hand') {
    center += `<div class="street">${STREETS[v.street]} · 盲注 ${v.sb}/${v.bb}</div>`;
  }

  // 操作栏
  let bar = '';
  const myTurn = v.phase === 'hand' && v.turn === me;
  if (myTurn) {
    const toCall = v.currentBet - mp.bet;
    const cap = mp.bet + mp.chips;
    const canRaise = !mp.acted && mp.chips > toCall;
    const minTo = Math.min(cap, v.currentBet ? v.currentBet + v.minRaise : v.bb);
    if (raiseVal == null || raiseVal < minTo || raiseVal > cap) raiseVal = minTo;
    const word = v.currentBet ? '加注到' : '下注';
    const potAfter = v.pot + toCall;
    const q = (f) => Math.max(minTo, Math.min(cap, mp.bet + toCall + Math.round(potAfter * f)));
    bar = `
    <div class="acts">
      <button id="aFold" class="ghost">弃牌</button>
      ${toCall > 0
        ? `<button id="aCall" class="green">${mp.chips <= toCall ? `全下跟注 ${fmt(mp.chips)}` : `跟注 ${fmt(toCall)}`}</button>`
        : '<button id="aCheck" class="green">过牌</button>'}
      ${canRaise ? `
      <div class="raise">
        <div class="quick"><button class="ghost" data-to="${minTo}">最小</button><button class="ghost" data-to="${q(0.5)}">半池</button><button class="ghost" data-to="${q(1)}">一池</button><button class="ghost" data-to="${cap}">全下</button></div>
        <div class="rrow"><input type="range" id="rr" min="${minTo}" max="${cap}" step="1" value="${raiseVal}"><input type="number" id="rn" min="${minTo}" max="${cap}" value="${raiseVal}"></div>
        <button id="aRaise">${word} <span id="rv">${fmt(raiseVal)}</span></button>
      </div>` : ''}
    </div>`;
  } else if (v.phase === 'hand' && mp.inHand && !mp.folded) {
    bar = `<div class="acts wait">等 ${esc(v.players[v.turn]?.name || '')} 操作</div>`;
  }
  if (mp.chips === 0 && !(v.phase === 'hand' && mp.inHand)) bar += `<div class="acts"><button id="rebuy" class="green">补码 ${fmt(v.stack)}</button></div>`;
  const tp = v.players[v.turn];
  if (v.isHost && v.phase === 'hand' && tp && !tp.online) bar += `<div class="acts"><button id="force" class="ghost">${esc(tp.name)} 掉线了，替 TA ${tp.bet >= v.currentBet ? '过牌' : '弃牌'}</button></div>`;
  if (v.isHost && v.phase === 'done') bar += `<div class="acts"><button id="dealNow" class="gold">发下一手</button></div>`;

  const board2 = v.players.map((p, i) => ({ p, i, net: p.chips + (v.phase === 'hand' ? p.total : 0) - p.buyin }))
    .sort((a, b) => b.net - a.net)
    .map(({ p, i, net }) => `<tr><td>${avatar(p, i)}</td><td>${esc(p.name)}</td><td class="${net > 0 ? 'up' : net < 0 ? 'down' : ''}">${net > 0 ? '+' : ''}${fmt(net)}</td></tr>`).join('');

  app.innerHTML = `
  <div class="pgame">
    <div class="tablewrap">
      <div class="felt">
        <div class="mid">${center}</div>
        ${seats}
      </div>
      ${bar}
    </div>
    <aside class="side card">
      <h3>输赢</h3>
      <table class="score">${board2}</table>
      <h3>记录 <small class="muted">第 ${v.handNo} 手</small></h3>
      <ol class="plog">${v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('')}</ol>
    </aside>
  </div>`;

  // 事件
  const go = (a) => room.send(a);
  $('#aFold')?.addEventListener('click', () => go({ type: 'fold' }));
  $('#aCheck')?.addEventListener('click', () => go({ type: 'check' }));
  $('#aCall')?.addEventListener('click', () => go({ type: 'call' }));
  const setR = (x) => {
    raiseVal = Math.round(+x || 0);
    if ($('#rr')) { $('#rr').value = raiseVal; $('#rn').value = raiseVal; $('#rv').textContent = fmt(raiseVal); }
  };
  $('#rr')?.addEventListener('input', (e) => setR(e.target.value));
  $('#rn')?.addEventListener('input', (e) => setR(e.target.value));
  app.querySelectorAll('.quick button').forEach((b) => b.onclick = () => setR(b.dataset.to));
  $('#aRaise')?.addEventListener('click', () => {
    const cap = mp.bet + mp.chips;
    go(raiseVal >= cap ? { type: 'allin' } : { type: 'raise', to: raiseVal });
  });
  $('#rebuy')?.addEventListener('click', () => go({ type: 'rebuy' }));
  $('#force')?.addEventListener('click', () => go({ type: 'force' }));
  $('#dealNow')?.addEventListener('click', () => { clearTimeout(autoTimer); autoTimer = null; go({ type: 'start' }); });

  // 道具：点别人的头像
  app.querySelectorAll('.pseat').forEach((el) => {
    const i = +el.dataset.seat;
    if (i === me) return;
    el.querySelector('.av').onclick = (e) => { e.stopPropagation(); openPropMenu(e.currentTarget, (k) => sendFx(i, k)); };
    el.querySelector('.av').classList.add('clickable');
  });

  // 一手结束：倒计时自动发下一手（房主页面负责）
  clearInterval(tick);
  if (v.phase === 'done') {
    if (!doneAt || newHand) doneAt = Date.now();
    const left = () => Math.max(0, 8 - Math.floor((Date.now() - doneAt) / 1000));
    const upd = () => { const t = $('#nextTxt'); if (t) t.textContent = left() ? `${left()} 秒后发下一手` : '发牌中…'; };
    upd();
    tick = setInterval(upd, 500);
    if (room.isHost && !autoTimer) {
      autoTimer = setTimeout(() => {
        autoTimer = null;
        const st = room.state;
        if (st && st.phase === 'done' && st.players.filter((p) => p.chips > 0 && p.online !== false).length >= 2) room.hostAct({ type: 'start' });
      }, 8000);
    }
  } else {
    doneAt = 0;
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }
  prevBoard = v.board.length;
  prevHand = v.handNo;
}

let lastFx = 0;
function sendFx(i, k) {
  if (Date.now() - lastFx < 1500) return toast('慢点扔');
  lastFx = Date.now();
  room.fx(i, k);
}
function onFx(m) {
  const from = app.querySelector(`.pseat[data-seat="${m.from}"] .av`);
  const to = app.querySelector(`.pseat[data-seat="${m.to}"] .plate`);
  playProp(from, to, m.kind);
}

function render() {
  if (!view) return;
  $('#roomTag').textContent = `房间 ${view.room}`;
  $('#roomTag').classList.remove('hidden');
  $('#btnInvite').classList.remove('hidden');
  if (view.me < 0) { app.innerHTML = '<section class="home card"><h1>你不在这桌</h1><a href="./"><button>回首页</button></a></section>'; return; }
  if (view.phase === 'lobby') renderLobby(view); else renderTable(view);
}

function start() {
  app.innerHTML = '<section class="home card"><h1>正在连接…</h1><p class="muted">如果一直进不去，确认房主的页面还开着。</p></section>';
  room = runRoom({
    prefix: PREFIX, room: ROOM, me: ME, engine, name: getName(),
    onView(v) {
      // 正在拖加注条时别重画，免得手指下的控件被替换
      view = v;
      if (document.activeElement?.id === 'rr' || document.activeElement?.id === 'rn') { pending = true; return; }
      render();
    },
    onStatus: setStatus,
    onFx,
    onError: toast,
    onFatal(t) { app.innerHTML = `<section class="home card"><h1>进不去</h1><p>${esc(t)}</p><a href="./"><button>回首页</button></a></section>`; },
  });
}
let pending = false;
document.addEventListener('focusout', () => { if (pending) { pending = false; setTimeout(render, 0); } });

if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
