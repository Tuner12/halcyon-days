import { genCode, myId, rememberRoom } from '../../shared/net.js?v=20261129020948';
import { runRoom, markHost } from '../../shared/room.js?v=20261129020948';
import { openPropMenu, playProp } from '../../shared/fx.js?v=20261129020948';
import * as engine from './engine.js?v=20261129020948';
import { sfx, soundOn, toggleSound } from './sound.js?v=20261129020948';

const { SEATS, MIN_P, STACKS, BLINDS, TIMERS, STREETS, best, handName } = engine;
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as');
const ME = AS ? 'dbg_' + AS : myId();
const ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const PREFIX = 'holdem';

let view = null, prev = null, room = null;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('en-US');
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
const sndBtn = $('#btnSound');
const paintSnd = () => { sndBtn.textContent = soundOn() ? '音效 开' : '音效 关'; };
paintSnd();
sndBtn.onclick = () => { toggleSound(); paintSnd(); };
$('#btnLog').onclick = () => document.body.classList.toggle('show-side');

// ---------- 首页 ----------
function renderHome() {
  app.innerHTML = `
  <section class="entry">
    <img src="../../assets/icon-holdem.png" alt="">
    <h1>德州扑克</h1>
    <p>无限注 · 9 人桌 · 筹码只记分，不涉及真钱</p>
    <label><span>昵称</span><input id="nm" maxlength="10" value="${esc(getName())}"></label>
    <button id="create" class="big">开一桌</button>
    <div class="or"><span>或者输入房间号</span></div>
    <div class="row"><input id="code" maxlength="5" placeholder="房间号" style="text-transform:uppercase"><button id="join" class="ghost">加入</button></div>
  </section>`;
  const need = () => { const v = $('#nm').value.trim(); if (!v) { $('#nm').focus(); toast('先填个昵称'); return null; } localStorage.setItem('sanren-name', v); return v; };
  $('#create').onclick = () => { if (!need()) return; const c = 'H' + genCode(4); markHost(PREFIX, c); location.search = `?room=${c}`; };
  $('#join').onclick = () => {
    if (!need()) return;
    const c = $('#code').value.trim().toUpperCase();
    if (c.length < 4) return toast('房间号不对');
    location.search = `?room=${c}`;
  };
}
function renderNameGate() {
  app.innerHTML = `
  <section class="entry">
    <h1>房间 ${esc(ROOM)}</h1>
    <label><span>昵称</span><input id="nm" maxlength="10"></label>
    <button id="go" class="big">入座</button>
  </section>`;
  $('#go').onclick = () => { const v = $('#nm').value.trim(); if (!v) return toast('先填个昵称'); localStorage.setItem('sanren-name', v); start(); };
}

// ---------- 小部件 ----------
const SUIT = { s: '♠', h: '♥', d: '♦', c: '♣' };
let fourColor = localStorage.getItem('holdem-4c') === '1';
const card = (c, cls = '', style = '') => {
  if (!c) return `<span class="pc back ${cls}"></span>`;
  const r = c[0] === 'T' ? '10' : c[0];
  return `<span class="pc s-${c[1]} ${fourColor ? 'four' : ''} ${cls}" style="${style}"><b>${r}</b><i>${SUIT[c[1]]}</i><u>${SUIT[c[1]]}</u></span>`;
};
const DEN = [[1000, '#d9a92c'], [500, '#7647ad'], [100, '#2a2a2a'], [25, '#2b8a57'], [5, '#c23630'], [1, '#e8e4da']];
function chips(amount, max = 7) {
  const out = [];
  let a = Math.round(amount);
  for (const [v, c] of DEN) while (a >= v && out.length < max) { out.push(c); a -= v; }
  return `<span class="stack">${out.reverse().map((c, k) => `<i class="chip" style="--c:${c};--k:${k}"></i>`).join('')}</span>`;
}
const AV = ['#b5432e', '#2d7659', '#4b5bb5', '#a5761f', '#7a4e9c', '#2f7f95', '#a34a6c', '#5d6b2e', '#8a5a3c'];

// 座位坐标（牌桌区域的百分比）。0 号位永远是自己，往左手边（顺时针）排
const POS_L = [[50, 89], [23, 85], [6, 61], [8, 25], [31, 8], [69, 8], [92, 25], [94, 61], [77, 85]];
const POS_P = [[50, 91], [13, 80], [7, 57], [7, 32], [24, 10], [76, 10], [93, 32], [93, 57], [87, 80]];
const MQ = matchMedia('(max-width: 720px)');
const portrait = () => MQ.matches;
MQ.addEventListener('change', () => render());
function posOf(s, v) {
  const anchor = v.me >= 0 ? v.me : 0;
  const d = (s - anchor + SEATS) % SEATS;
  const [x, y] = (portrait() ? POS_P : POS_L)[d];
  const k = portrait() ? 0.4 : 0.44;
  const dx = d === 0 ? x + (portrait() ? 22 : 11) : x + (50 - x) * 0.27 + (x <= 50 ? 5 : -5);
  const dy = d === 0 ? y - 3 : y + (50 - y) * 0.3;
  return { d, x, y, dx, dy, bx: x + (50 - x) * k, by: y + (50 - y) * (k + 0.06) };
}

// ---------- 牌桌 ----------
let raiseVal = null, preAct = null, preBet = 0, deadline = 0, seenSeq = -1, timeoutTimer = null, tickTimer = null, autoTimer = null, doneAt = 0, lastBeep = 0;

function renderTable(v) {
  const me = v.me;
  const mp = v.players[me];
  const res = v.phase === 'done' ? v.result : null;
  const winners = new Set(res ? res.pots.filter((p) => !p.refund).flatMap((p) => p.winners) : []);
  const winCards = new Set(res && !res.uncontested ? [...winners].flatMap((i) => res.hands?.[i]?.cards || []) : []);
  const newHand = !prev || v.handNo !== prev.handNo;
  if (newHand) { raiseVal = null; preAct = null; }

  // 新一轮行动：重新计时
  if (v.actSeq !== seenSeq) {
    seenSeq = v.actSeq;
    deadline = v.timer && v.phase === 'hand' ? Date.now() + v.timer * 1000 : 0;
    if (v.phase === 'hand' && v.turn === me && prev) sfx.turn();
    clearTimeout(timeoutTimer);
    if (room.isHost && deadline) {
      const seq = v.actSeq;
      timeoutTimer = setTimeout(() => room.hostAct({ type: 'timeout', seq }), v.timer * 1000 + 600);
    }
  }

  // 公共牌翻出的节奏：一次出好几条街（全下后）就一条一条翻
  const prevLen = newHand ? 0 : (prev?.board.length || 0);
  const grp = (k) => (k < 3 ? 0 : k - 2);
  const delayOf = (k) => (k >= prevLen ? (grp(k) - grp(prevLen)) * 900 : 0);
  const revealDelay = v.board.length > prevLen ? delayOf(v.board.length - 1) + 400 : 0;

  const boardHtml = Array.from({ length: 5 }, (_, k) => {
    const c = v.board[k];
    if (!c) return '<span class="pc slot"></span>';
    const cls = [k >= prevLen ? 'flip' : '', winCards.size ? (winCards.has(c) ? 'hi' : 'dim') : ''].join(' ');
    return card(c, cls, `animation-delay:${delayOf(k)}ms`);
  }).join('');

  // 座位
  const seatHtml = v.players.map((p, s) => {
    const pos = posOf(s, v);
    const style = `left:${pos.x}%;top:${pos.y}%`;
    if (!p) {
      const canMove = me >= 0 && !(v.phase === 'hand' && mp.inHand);
      return `<div class="seat empty" style="${style}"><button class="sit" data-s="${s}" ${canMove ? '' : 'disabled'}>${canMove ? '坐这里' : '空位'}</button></div>`;
    }
    const hero = s === me;
    const turn = v.phase === 'hand' && v.turn === s;
    const holeCards = p.hole === null ? card(null) + card(null) : p.hole.map((c) => card(c, winCards.size ? (winCards.has(c) ? 'hi' : 'dim') : '')).join('');
    const hn = res?.hands?.[s]?.name;
    let tag = '';
    if (hn) tag = hn;
    else if (p.sitout && !p.inHand) tag = '暂离';
    else if (!p.inHand && p.chips === 0) tag = '待补码';
    else if (!p.inHand && v.phase === 'hand') tag = '下手加入';
    else if (p.inHand) tag = p.folded ? '弃牌' : p.allin ? '全下' : turn ? '' : p.last;
    const cls = ['seat', `d${pos.d}`, hero && 'hero', turn && 'turn', p.folded && 'folded', !p.inHand && 'out', winners.has(s) && 'win', !p.online && 'off'].filter(Boolean).join(' ');
    return `
    <div class="${cls}" data-s="${s}" style="${style}">
      <div class="hole">${p.inHand ? holeCards : ''}</div>
      <div class="pod">
        <div class="ava" style="--c:${AV[s]}"><span>${esc([...p.name][0] || '?')}</span></div>
        <div class="plate"><div class="nm">${esc(p.name)}${p.online ? '' : ' · 掉线'}</div><div class="stk">${p.allin && v.phase === 'hand' ? '全下' : fmt(p.chips)}</div></div>
      </div>
      ${tag ? `<div class="tag ${winners.has(s) ? 'wtag' : ''}">${esc(tag)}</div>` : ''}
    </div>`;
  }).join('');

  const betHtml = v.players.map((p, s) => {
    if (!p || !p.bet) return '';
    const pos = posOf(s, v);
    const fresh = !newHand && prev?.players[s]?.bet !== p.bet;
    return `<div class="bet ${fresh ? 'fresh' : ''}" style="left:${pos.bx}%;top:${pos.by}%">${chips(p.bet)}<span>${fmt(p.bet)}</span></div>`;
  }).join('');
  const dpos = v.button >= 0 && v.players[v.button] ? posOf(v.button, v) : null;
  const dealerHtml = dpos && v.phase !== 'lobby' ? `<div class="dealer" style="left:${dpos.dx}%;top:${dpos.dy}%">D</div>` : '';

  // 桌子中间
  let mid = '';
  if (v.phase === 'lobby') {
    const n = v.players.filter(Boolean).length;
    mid = `<div class="lobbybox">
      <div class="lb-title">等待开局 · 已入座 ${n} 人</div>
      ${v.isHost ? `
      <div class="cfg">
        <label>起始筹码<select id="stk">${STACKS.map((x) => `<option ${x === v.stack ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
        <label>盲注<select id="bl">${BLINDS.map(([a, b]) => `<option value="${b}" ${b === v.bb ? 'selected' : ''}>${a}/${b}</option>`).join('')}</select></label>
        <label>行动时间<select id="tm">${TIMERS.map((t) => `<option value="${t}" ${t === v.timer ? 'selected' : ''}>${t ? t + ' 秒' : '不限'}</option>`).join('')}</select></label>
      </div>
      <button id="go" class="gold" ${n < MIN_P ? 'disabled' : ''}>开始发牌</button>` : '<div class="lb-wait">等房主开始</div>'}
      <button id="cp" class="linkish">复制邀请链接</button>
    </div>`;
  } else {
    let top = `<div class="pot">${v.pot ? `${chips(v.pot, 9)}<span>底池 ${fmt(v.pot)}</span>` : ''}</div>`;
    let below = '';
    if (res) {
      const lines = res.pots.filter((p) => !p.refund).map((p) => `${p.winners.map((i) => esc(v.players[i]?.name || '')).join('、')} ${p.winners.length > 1 ? '平分' : '赢得'} ${fmt(p.amount)}${p.hand ? ` · ${esc(p.hand)}` : ''}`);
      top = `<div class="winmsg" style="animation-delay:${revealDelay}ms">${lines.join('<br>')}</div>`;
      below = '<div class="nexthand" id="nextTxt"></div>';
    }
    mid = `${top}<div class="board">${boardHtml}</div>${below}`;
  }

  app.innerHTML = `
  <div class="casino">
    <div class="tablearea">
      <div class="tinfo"><span>无限注德州</span><span>盲注 ${v.sb}/${v.bb}</span>${v.handNo ? `<span>第 ${v.handNo} 手</span>` : ''}${v.phase === 'hand' ? `<span>${STREETS[v.street]}</span>` : ''}</div>
      <div class="stage ${portrait() ? 'portrait' : ''}">
        <div class="rail"><div class="felt"><div class="betline"></div><div class="logo">休闲时间</div></div></div>
        <div class="mid">${mid}</div>
        ${betHtml}${dealerHtml}${seatHtml}
      </div>
    </div>
    ${consoleHtml(v)}
    <aside class="side">${sideHtml(v)}</aside>
  </div>`;

  bind(v);
  animate(v, newHand, prevLen, revealDelay);
  runTimers(v);
  maybePreAct(v);
  prev = v;
}

function sizing(v, mp) {
  const toCall = v.currentBet - mp.bet;
  const cap = mp.bet + mp.chips;
  const minTo = Math.min(cap, v.currentBet ? v.currentBet + v.minRaise : v.bb);
  const clamp = (x) => Math.max(minTo, Math.min(cap, Math.round(x)));
  const potRaise = (f) => clamp(v.currentBet + (v.pot + toCall) * f);
  let presets;
  if (v.street === 0) {
    const open = v.currentBet <= v.bb;
    const base = open ? v.bb : v.currentBet;
    presets = open
      ? [['2.5BB', clamp(base * 2.5)], ['3BB', clamp(base * 3)], ['4BB', clamp(base * 4)], ['底池', potRaise(1)]]
      : [['2.5倍', clamp(base * 2.5)], ['3倍', clamp(base * 3)], ['底池', potRaise(1)]];
  } else {
    presets = [['⅓池', potRaise(1 / 3)], ['½池', potRaise(1 / 2)], ['⅔池', potRaise(2 / 3)], ['底池', potRaise(1)]];
  }
  presets.push(['全下', cap]);
  return { toCall, cap, minTo, presets };
}

function consoleHtml(v) {
  const me = v.me;
  const mp = v.players[me];
  if (!mp) return '<div class="console"></div>';
  const left = [];
  if (mp.hole && mp.hole.length && mp.inHand && !mp.folded) {
    let txt;
    if (v.board.length) txt = handName(best([...mp.hole, ...v.board]).score);
    else {
      const [a, b] = mp.hole;
      const r = (c) => (c[0] === 'T' ? '10' : c[0]);
      txt = a[0] === b[0] ? `口袋对 ${r(a)}` : `${r(a)}${r(b)} ${a[1] === b[1] ? '同花' : '杂色'}`;
    }
    left.push(`<div class="hs"><small>当前牌力</small>${esc(txt)}</div>`);
  }
  const right = [];
  const myTurn = v.phase === 'hand' && v.turn === me;
  if (myTurn) {
    const { toCall, cap, minTo, presets } = sizing(v, mp);
    const canRaise = !mp.acted && mp.chips > toCall;
    if (raiseVal == null || raiseVal < minTo || raiseVal > cap) raiseVal = minTo;
    const word = v.currentBet ? '加注到' : '下注';
    right.push(`
      ${canRaise ? `<div class="sizer">
        <div class="presets">${presets.map(([l, x]) => `<button class="pre" data-to="${x}">${l}</button>`).join('')}</div>
        <div class="slide"><button class="step" data-d="-1">−</button><input type="range" id="rr" min="${minTo}" max="${cap}" step="1" value="${raiseVal}"><button class="step" data-d="1">+</button><input type="number" id="rn" value="${raiseVal}"></div>
      </div>` : ''}
      <div class="abtns">
        <button id="aFold" class="act fold">弃牌</button>
        ${toCall > 0
          ? `<button id="aCall" class="act call">${mp.chips <= toCall ? '全下' : '跟注'}<small>${fmt(Math.min(toCall, mp.chips))}</small></button>`
          : '<button id="aCheck" class="act call">过牌</button>'}
        ${canRaise ? `<button id="aRaise" class="act raise"><span>${raiseVal >= cap ? '全下' : word}</span><small id="rv">${fmt(raiseVal)}</small></button>` : ''}
      </div>`);
  } else if (v.phase === 'hand' && mp.inHand && !mp.folded && !mp.allin) {
    const toCall = v.currentBet - mp.bet;
    const opts = toCall > 0
      ? [['checkfold', '弃牌'], ['call', `跟注 ${fmt(Math.min(toCall, mp.chips))}`], ['callany', '跟任何注']]
      : [['checkfold', '过牌/弃牌'], ['check', '过牌'], ['callany', '跟任何注']];
    right.push(`<div class="preacts"><small>预选</small>${opts.map(([k, l]) => `<label class="${preAct === k ? 'on' : ''}"><input type="checkbox" data-pre="${k}" ${preAct === k ? 'checked' : ''}>${l}</label>`).join('')}</div>`);
  }
  if (v.isHost && v.phase === 'done') right.push('<button id="dealNow" class="gold">发下一手</button>');
  const opts = [];
  if (mp.chips < v.stack && !(v.phase === 'hand' && mp.inHand)) opts.push(`<button id="rebuy" class="ghost2">补码到 ${fmt(v.stack)}</button>`);
  opts.push(`<label class="chk"><input type="checkbox" id="sitout" ${mp.sitout ? 'checked' : ''}>暂离</label>`);
  opts.push(`<label class="chk"><input type="checkbox" id="four" ${fourColor ? 'checked' : ''}>四色牌</label>`);
  return `<div class="console ${myTurn ? 'myturn' : ''}">
    <div class="c-left">${left.join('')}<div class="opts">${opts.join('')}</div></div>
    <div class="c-right">${right.join('')}</div>
  </div>`;
}

function sideHtml(v) {
  const rows = v.players.map((p, s) => p && { p, s, net: p.chips + (v.phase === 'hand' && p.inHand ? p.total : 0) - p.buyin })
    .filter(Boolean).sort((a, b) => b.net - a.net)
    .map(({ p, s, net }) => `<tr><td><i class="dot" style="background:${AV[s]}"></i>${esc(p.name)}</td><td>${fmt(p.chips)}</td><td class="${net > 0 ? 'up' : net < 0 ? 'down' : ''}">${net > 0 ? '+' : ''}${fmt(net)}</td></tr>`).join('');
  return `
    <h3>战绩</h3>
    <table class="score"><tr><th>玩家</th><th>筹码</th><th>输赢</th></tr>${rows}</table>
    <h3>牌局记录</h3>
    <ol class="plog">${v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('')}</ol>`;
}

function bind(v) {
  const me = v.me;
  const mp = v.players[me];
  const go = (a) => room.send(a);
  $('#go')?.addEventListener('click', () => go({ type: 'start' }));
  $('#cp')?.addEventListener('click', () => $('#btnInvite').click());
  const cfg = () => go({ type: 'config', stack: +$('#stk').value, bb: +$('#bl').value, timer: +$('#tm').value });
  ['#stk', '#bl', '#tm'].forEach((s) => { const el = $(s); if (el) el.onchange = cfg; });
  app.querySelectorAll('.sit').forEach((b) => b.onclick = () => go({ type: 'move', seat: +b.dataset.s }));
  $('#aFold')?.addEventListener('click', () => go({ type: 'fold' }));
  $('#aCheck')?.addEventListener('click', () => go({ type: 'check' }));
  $('#aCall')?.addEventListener('click', () => go({ type: 'call' }));
  if (mp && $('#aRaise')) {
    const { cap, minTo } = sizing(v, mp);
    const setR = (x) => {
      raiseVal = Math.max(minTo, Math.min(cap, Math.round(+x || 0)));
      $('#rr').value = raiseVal; $('#rn').value = raiseVal;
      $('#aRaise span').textContent = raiseVal >= cap ? '全下' : (v.currentBet ? '加注到' : '下注');
      $('#rv').textContent = fmt(raiseVal);
    };
    $('#rr').oninput = (e) => setR(e.target.value);
    $('#rn').onchange = (e) => setR(e.target.value);
    app.querySelectorAll('.pre').forEach((b) => b.onclick = () => setR(b.dataset.to));
    app.querySelectorAll('.step').forEach((b) => b.onclick = () => setR(raiseVal + (+b.dataset.d) * v.bb));
    $('#aRaise').onclick = () => go(raiseVal >= cap ? { type: 'allin' } : { type: 'raise', to: raiseVal });
  }
  app.querySelectorAll('[data-pre]').forEach((c) => c.onchange = () => {
    preAct = c.checked ? c.dataset.pre : null;
    preBet = v.currentBet;
    render();
  });
  $('#rebuy')?.addEventListener('click', () => go({ type: 'rebuy' }));
  $('#sitout')?.addEventListener('change', (e) => go({ type: 'sitout', on: e.target.checked }));
  $('#four')?.addEventListener('change', (e) => { fourColor = e.target.checked; localStorage.setItem('holdem-4c', fourColor ? '1' : '0'); render(); });
  $('#dealNow')?.addEventListener('click', () => { clearTimeout(autoTimer); autoTimer = null; go({ type: 'start' }); });
  // 道具：点别人的头像
  app.querySelectorAll('.seat[data-s]').forEach((el) => {
    const s = +el.dataset.s;
    if (s === me) return;
    const av = el.querySelector('.ava');
    av.classList.add('clickable');
    av.onclick = (e) => { e.stopPropagation(); openPropMenu(av, (k) => sendFx(s, k)); };
  });
}

// 预选动作：轮到自己时自动执行
function maybePreAct(v) {
  const mp = v.players[v.me];
  if (!preAct || !mp) return;
  if (v.phase !== 'hand' || mp.folded || !mp.inHand) { preAct = null; return; }
  if (v.turn !== v.me) {
    if ((preAct === 'check' || preAct === 'call') && v.currentBet !== preBet) { preAct = null; render(); }
    return;
  }
  const toCall = v.currentBet - mp.bet;
  const k = preAct;
  preAct = null;
  let a = null;
  if (k === 'checkfold') a = { type: toCall > 0 ? 'fold' : 'check' };
  else if (k === 'check') a = toCall > 0 ? null : { type: 'check' };
  else a = { type: toCall > 0 ? 'call' : 'check' };
  if (a) setTimeout(() => room.send(a), 250);
}

// ---------- 动画与音效 ----------
function ptOf(xPct, yPct) {
  const r = $('.stage').getBoundingClientRect();
  return { x: r.left + r.width * xPct / 100, y: r.top + r.height * yPct / 100 };
}
function flyChips(from, to, amount, delay = 0) {
  const d = document.createElement('div');
  d.className = 'flychips';
  d.innerHTML = chips(amount, 5);
  document.body.appendChild(d);
  d.animate([
    { transform: `translate(${from.x}px, ${from.y}px)` },
    { transform: `translate(${to.x}px, ${to.y}px)` },
  ], { duration: 480, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' }).onfinish = () => d.remove();
  setTimeout(() => d.remove(), delay + 1500);
}

function animate(v, newHand, prevLen, revealDelay) {
  const p0 = prev;
  if (newHand && v.phase === 'hand') {
    // 发牌：从桌子中央飞到各座位
    const c = ptOf(50, 46);
    const els = [...app.querySelectorAll('.seat .hole .pc')];
    els.forEach((el, k) => {
      const r = el.getBoundingClientRect();
      el.animate([
        { transform: `translate(${c.x - r.left - r.width / 2}px, ${c.y - r.top - r.height / 2}px) rotate(-25deg) scale(.5)`, opacity: 0 },
        { transform: 'none', opacity: 1 },
      ], { duration: 360, delay: k * 55, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' });
    });
    if (p0) sfx.deal(Math.min(els.length, 12));
  }
  if (p0 && v.handNo === p0.handNo) {
    // 一条街结束：下注收进底池
    const sumBets = (x) => x.players.reduce((s, p) => s + (p?.bet || 0), 0);
    if (sumBets(p0) > 0 && sumBets(v) === 0) {
      const pot = ptOf(50, 37);
      p0.players.forEach((p, s) => { if (p?.bet) { const q = posOf(s, v); flyChips(ptOf(q.bx, q.by), pot, p.bet); } });
      setTimeout(() => sfx.chip(3), 300);
    }
    // 公共牌
    if (v.board.length > prevLen) {
      const groups = new Set();
      for (let k = prevLen; k < v.board.length; k++) groups.add(k < 3 ? 0 : k - 2);
      [...groups].forEach((g, i) => setTimeout(() => sfx.card(), i * 900));
    }
    // 一手结束：底池飞向赢家
    if (v.phase === 'done' && p0.phase === 'hand' && v.result) {
      setTimeout(() => {
        const pot = ptOf(50, 37);
        v.result.pots.filter((p) => !p.refund).forEach((pt) => pt.winners.forEach((s) => {
          const q = posOf(s, v);
          flyChips(pot, ptOf(q.x, q.y), pt.amount / pt.winners.length);
        }));
        sfx.win();
      }, revealDelay + 300);
    }
  }
  playLogSounds(v);
}

let lastLogK = 0;
function playLogSounds(v) {
  const fresh = lastLogK ? v.log.filter((l) => l.k > lastLogK) : [];
  lastLogK = v.log.at(-1)?.k || lastLogK;
  for (const l of fresh) {
    if (/弃牌/.test(l.text)) sfx.fold();
    else if (/过牌/.test(l.text)) sfx.check();
    else if (/跟注|加注|下注|全下/.test(l.text)) sfx.chip(3);
  }
}

// 行动计时圈 + 自动发下一手
function runTimers(v) {
  clearInterval(tickTimer);
  const paint = () => {
    const el = app.querySelector('.seat.turn .ava');
    if (!el || !deadline) return;
    const left = Math.max(0, deadline - Date.now());
    el.style.setProperty('--p', (left / (v.timer * 1000)).toFixed(3));
    el.classList.toggle('hurry', left < 6000);
    if (v.turn === v.me && left < 6000 && left > 0) {
      const sec = Math.ceil(left / 1000);
      if (sec !== lastBeep) { lastBeep = sec; sfx.tick(); }
    }
  };
  if (v.phase === 'done') {
    if (!doneAt || prev?.phase !== 'done' || prev?.handNo !== v.handNo) doneAt = Date.now();
    if (room.isHost && !autoTimer) {
      autoTimer = setTimeout(() => {
        autoTimer = null;
        const st = room.state;
        if (st && st.phase === 'done' && st.players.filter((p) => p && p.chips > 0 && p.online !== false && !p.sitout).length >= MIN_P) room.hostAct({ type: 'start' });
      }, 9000);
    }
  } else {
    doneAt = 0;
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }
  const tick = () => {
    paint();
    const t = $('#nextTxt');
    if (t && doneAt) { const left = Math.max(0, 9 - Math.floor((Date.now() - doneAt) / 1000)); t.textContent = left ? `${left} 秒后下一手` : '发牌中…'; }
  };
  tick();
  tickTimer = setInterval(tick, 200);
}

let lastFx = 0;
function sendFx(s, k) {
  if (Date.now() - lastFx < 1500) return toast('慢点扔');
  lastFx = Date.now();
  room.fx(s, k);
}
function onFx(m) {
  playProp(app.querySelector(`.seat[data-s="${m.from}"] .ava`), app.querySelector(`.seat[data-s="${m.to}"] .pod`), m.kind);
}

function render() {
  if (!view) return;
  $('#roomTag').textContent = `房间 ${view.room}`;
  ['#roomTag', '#btnInvite'].forEach((s) => $(s).classList.remove('hidden'));
  if (view.me < 0) { app.innerHTML = '<section class="entry"><h1>你不在这桌</h1><a href="./"><button>回首页</button></a></section>'; return; }
  renderTable(view);
}

let pending = false;
function start() {
  rememberRoom('holdem', ROOM, !AS && !!localStorage.getItem(`${PREFIX}-host-${ROOM}`));
  app.innerHTML = '<section class="entry"><h1>正在入座…</h1><p>如果一直进不去，确认房主的页面还开着。</p></section>';
  room = runRoom({
    prefix: PREFIX, room: ROOM, me: ME, engine, name: getName(),
    onView(v) {
      view = v;
      // 正在拖加注条或输入金额时先不重画
      const a = document.activeElement?.id;
      if (a === 'rr' || a === 'rn') { pending = true; return; }
      render();
    },
    onStatus: setStatus,
    onFx,
    onError: toast,
    onFatal(t) { app.innerHTML = `<section class="entry"><h1>进不去</h1><p>${esc(t)}</p><a href="./"><button>回首页</button></a></section>`; },
  });
}
document.addEventListener('focusout', () => { if (pending) { pending = false; setTimeout(render, 0); } });

if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
