import { genCode, myId, hostRoom, joinRoom } from '../../shared/net.js?v=20261129013628';
import { SPELLS, HAND, MAX_HP, WIN, MIN_P, MAX_P, newGame, act, viewFor } from './engine.js?v=20261129013628';
import { openPropMenu, playProp } from '../../shared/fx.js?v=20261129013628';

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
  <section class="home card">
    <img class="hero" src="../../assets/icon-yaoshan.png" alt="">
    <h1>魔法药膳师</h1>
    <p class="tagline">别人的食材你都看得见，只有自己的看不见。喊中了就生效，喊错扣血。${MIN_P}–${MAX_P} 人，3 人最好玩。</p>
    <label class="field"><span>名字</span><input id="nm" maxlength="10" value="${esc(getName())}"></label>
    <button id="create" class="big green">开个房间</button>
    <div class="or"><span>或者输入房间号</span></div>
    <div class="row"><input id="code" maxlength="5" placeholder="房间号" style="text-transform:uppercase"><button id="join" class="green">加入</button></div>
  </section>`;
  const nm = $('#nm');
  const need = () => { const v = nm.value.trim(); if (!v) { nm.focus(); toast('先填个名字'); return null; } localStorage.setItem('sanren-name', v); return v; };
  $('#create').onclick = () => {
    if (!need()) return;
    const code = genCode();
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
  <section class="home card">
    <img class="hero" src="../../assets/icon-yaoshan.png" alt="">
    <h1>加入房间 ${esc(ROOM)}</h1>
    <label class="field"><span>名字</span><input id="nm" maxlength="10"></label>
    <button id="go" class="big green">进去</button>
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
        if (m.fatal) { app.innerHTML = `<section class="home card"><h1>进不去</h1><p>${esc(m.text)}</p><a href="./"><button>回首页</button></a></section>`; }
      }
    },
  });
  app.innerHTML = `<section class="home card"><h1>正在连接…</h1><p class="muted">房间 ${esc(ROOM)}。如果一直进不去，确认房主的页面还开着。</p></section>`;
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
const AV_COLORS = ['#d2543c', '#2f8a72', '#5b5fc7', '#c7832b'];
const avatar = (p, i) => `<span class="av" style="background:${AV_COLORS[i % 4]}">${esc([...p.name][0] || '?')}</span>`;
const hearts = (hp) => Array.from({ length: MAX_HP }, (_, k) => `<i class="${k < hp ? '' : 'e'}"></i>`).join('');
const art = (n) => `<img src="../../assets/ing/${n}.png" alt="" onerror="this.remove()"><em>${SPELLS[n].emoji}</em>`;
const tile = (n, extra = '') => {
  const s = SPELLS[n];
  return `<span class="tile ${extra}" style="--c:${s.color}" title="${s.n} ${s.name}"><b>${n}</b>${art(n)}</span>`;
};
const back = () => `<span class="tile back"></span>`;
// 有插画就把 emoji 藏起来
document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG' && e.target.nextElementSibling?.tagName === 'EM') e.target.nextElementSibling.style.visibility = 'hidden'; }, true);

let prevHp = null, prevRound = 0, wasMyTurn = false, prevPhase = '';
const baseTitle = document.title;

function renderLobby(v) {
  const n = v.players.length;
  app.innerHTML = `
  <section class="lobby card">
    <h2>房间 <span class="code">${esc(v.room)}</span></h2>
    <p class="muted">把链接发给朋友，${MIN_P}–${MAX_P} 人都能开。</p>
    <div class="invite"><input readonly value="${esc(inviteUrl(v.room))}"><button id="cp" class="green">复制</button></div>
    <ul class="plist">${v.players.map((p, i) => `<li class="${p.online ? '' : 'off'}">${avatar(p, i)}<span>${esc(p.name)}${i === v.me ? '（你）' : ''}${i === 0 ? ' · 房主' : ''}${p.online ? '' : ' · 掉线'}</span>${v.isHost && i > 0 ? `<button class="kick ghost" data-k="${i}">移出</button>` : ''}</li>`).join('')}
      ${Array.from({ length: Math.max(0, 3 - n) }, () => '<li class="empty"><span class="av"></span>空位</li>').join('')}</ul>
    ${v.isHost
      ? `<button id="go" class="big green" ${n < MIN_P ? 'disabled' : ''}>开始（${n} 人）</button>`
      : '<p class="muted center">等房主开始</p>'}
  </section>`;
  $('#cp').onclick = () => $('#btnInvite').click();
  $('#go')?.addEventListener('click', () => send({ type: 'start' }));
  app.querySelectorAll('.kick').forEach((b) => b.onclick = () => send({ type: 'kick', id: v.ids?.[+b.dataset.k] }));
}

function mySeat(v, p, i) {
  const turn = v.phase === 'play' && v.turn === i;
  return `
  <div class="seat mine ${turn ? 'turn' : ''} ${p.hp <= 0 ? 'ko' : ''}" data-i="${i}">
    <div class="who">${avatar(p, i)}<span class="nm">${esc(p.name)}<small>（你）</small></span>
      <div class="hp" title="${p.hp}/${MAX_HP}">${hearts(p.hp)}</div>
      <span class="mc">手上 ${p.count} 块，自己看不到</span>
      <span class="sc">${p.score}<small>分</small></span></div>
    ${p.owl && (Array.isArray(p.owl) ? p.owl.length : p.owl) ? `<div class="owl">拿了秘境食材 ${Array.isArray(p.owl) ? p.owl.map((n) => tile(n, 'sm')).join('') : `${p.owl} 块`}</div>` : ''}
  </div>`;
}

function relTag(v, i) {
  const N = v.players.length;
  const nx = (v.me + 1) % N, pv = (v.me - 1 + N) % N;
  const t = nx === pv ? '上家/下家' : i === nx ? '下家' : i === pv ? '上家' : '';
  return t ? `<span class="rel">${t}</span>` : '';
}

function seat(v, p, i, mine) {
  const turn = v.phase === 'play' && v.turn === i;
  const hand = p.hand
    ? p.hand.map((n) => tile(n)).join('')
    : Array.from({ length: p.count }, back).join('');
  return `
  <div class="seat ${turn ? 'turn' : ''} ${mine ? 'mine' : ''} ${p.hp <= 0 ? 'ko' : ''} ${p.online ? '' : 'off'}" data-i="${i}">
    ${turn ? '<span class="turnflag">出牌中</span>' : ''}
    <div class="who">${avatar(p, i)}<span class="nm">${esc(p.name)}${p.online ? '' : '<small>掉线</small>'}</span>${relTag(v, i)}<span class="sc">${p.score}<small>分</small></span></div>
    <div class="hp" title="${p.hp}/${MAX_HP}">${hearts(p.hp)}</div>
    <div class="hand">${hand || '<span class="muted">空</span>'}</div>
    ${(Array.isArray(p.owl) ? p.owl.length : p.owl) ? `<div class="owl">拿了秘境食材 ${Array.isArray(p.owl) ? p.owl.map((n) => tile(n, 'sm')).join('') : `${p.owl} 块`}</div>` : ''}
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

  const dishes = SPELLS.slice(1).map((s) => {
    const unknown = Math.max(0, s.n - v.used[s.n] - seen[s.n]);
    const can = myTurn && s.n >= v.lastCast;
    if (!can && pendingDish === s.n) pendingDish = 0;
    const pips = [
      ...Array(v.used[s.n]).fill('used'),
      ...Array(Math.min(seen[s.n], s.n - v.used[s.n])).fill('seen'),
      ...Array(unknown).fill(''),
    ].map((c) => `<i class="pip ${c}"></i>`).join('');
    return `
    <button class="dish ${pendingDish === s.n ? 'sel' : ''} ${myTurn ? '' : 'wait'}" data-n="${s.n}" ${can ? '' : 'disabled'} style="--c:${s.color}">
      <span class="num">${s.n}</span>
      <span class="art">${art(s.n)}</span>
      <span class="txt"><span class="dn">${s.name}</span><br><span class="dd">${s.desc}</span></span>
      <span class="cnt" title="共 ${s.n} 块 · 已用 ${v.used[s.n]} · 你看到 ${seen[s.n]} · 下落不明 ${unknown}">${pips}<em class="unk ${unknown ? '' : 'zero'}">${unknown ? `可能 ${unknown}` : '已知'}</em></span>
    </button>`;
  }).join('');


  const banner = v.phase === 'play'
    ? (myTurn
      ? (pendingDish
        ? `<b>喊 ${pendingDish} 号 ${SPELLS[pendingDish].name}：</b>${SPELLS[pendingDish].desc}${pendingDish === 1 ? '' : '。手里没有的话扣 1 血'}。`
        : `<b>轮到你。</b>${v.lastCast ? `刚喊了 ${v.lastCast} 号，接着喊要 ≥ ${v.lastCast}，也可以结束回合。` : '选一个你觉得自己手里有的编号，再点确认。'}`)
      : `等 <b>${esc(cur.name)}</b> 出牌${v.lastCast ? `（刚喊了 ${v.lastCast} 号）` : ''}`)
    : '';

  const dealt = v.round !== prevRound;
  if (!myTurn) pendingDish = 0;
  const ps = pendingDish ? SPELLS[pendingDish] : null;
  const endLabel = !myTurn ? `等 ${esc(cur?.name || '')}` : v.casted ? '结束回合' : '至少喊一次';
  const castBtn = myTurn ? `<button id="castT" class="green" ${ps ? '' : 'disabled'}>${ps ? `喊 ${ps.n} 号 ${ps.name}` : '先选一个编号'}</button>` : '';
  app.innerHTML = `
  <div class="game ${dealt ? 'deal' : ''}">
    <div class="opps">${opp.map((i) => seat(v, v.players[i], i, false)).join('')}</div>
    ${mySeat(v, v.players[me], me)}
    <div class="table card">
      <div class="meta">第 ${v.round} 轮 · 牌堆 ${v.poolCount} · 秘境 ${v.secretCount} · ${WIN} 分获胜</div>
      <div class="banner ${myTurn ? 'go' : ''}">${banner}</div>
      ${v.open?.length ? `<div class="peek openrow"><span class="ol">明牌<small>（人少时正面移出）</small></span>${v.open.map((n) => tile(n, 'sm')).join('')}</div>` : ''}
      ${v.peek.length ? `<div class="peek">你拿走的秘境食材（不在你手里）：${v.peek.map((n) => tile(n, 'sm')).join('')}</div>` : ''}
      <div class="dishes">${dishes}</div>
      <div class="actions">
        <div class="legend"><span><i class="pip"></i>下落不明</span><span><i class="pip seen"></i>在别人手里或明牌</span><span><i class="pip used"></i>已用掉</span><span>可能 n = 可能在你手里的块数</span></div>
        ${v.isHost && !myTurn && cur && !cur.online ? '<button id="skipT" class="ghost">替掉线的人结束回合</button>' : ''}
        <div class="abtn">${myTurn && !v.casted ? '' : `<button id="endT" class="ghost" ${myTurn && v.casted ? '' : 'disabled'}>${endLabel}</button>`}${castBtn}</div>
      </div>
    </div>
    <div class="log card"><h3>记录</h3><ol>${v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('')}</ol></div>
  </div>
  ${v.phase === 'roundEnd' || v.phase === 'over' ? overlay(v) : ''}`;

  // 两步：先选，再确认（再点同一张也算确认），防止误触扣血
  app.querySelectorAll('.dish').forEach((b) => b.onclick = () => {
    const n = +b.dataset.n;
    pendingDish = pendingDish === n ? 0 : n; // 再点一次取消选择；只有确认按钮会真的喊出去
    render();
  });
  $('#castT')?.addEventListener('click', () => { const n = pendingDish; pendingDish = 0; if (n) send({ type: 'cast', n }); });
  // 道具：点别人的头像
  app.querySelectorAll('.seat').forEach((el) => {
    const i = +el.dataset.i;
    if (i === me) return;
    const av = el.querySelector('.av');
    av.classList.add('clickable');
    av.onclick = (e) => { e.stopPropagation(); openPropMenu(av, (k) => sendFx(i, k)); };
  });
  $('#endT')?.addEventListener('click', () => send({ type: 'end' }));
  $('#skipT')?.addEventListener('click', () => send({ type: 'skip' }));
  $('#nextR')?.addEventListener('click', () => send({ type: 'start' }));

  // ---- 动画：出菜特写 + 掉血/回血 ----
  const fresh = lastLogK ? v.log.filter((l) => l.k > lastLogK) : [];
  const castLine = [...fresh].reverse().find((l) => l.kind === 'ok' || l.kind === 'fail');
  if (castLine && !dealt) {
    const n = SPELLS.slice(1).find((s) => castLine.text.includes(s.name))?.n;
    const dice = castLine.text.match(/掷出 (\d)/);
    if (n) castPop(n, castLine.kind === 'fail', (castLine.kind === 'fail' ? '没有' : SPELLS[n].name) + (dice ? ` · 掷出 ${dice[1]}` : ''));
  }
  if (prevHp && !dealt && prevHp.length === v.players.length) {
    v.players.forEach((p, i) => {
      const d = p.hp - prevHp[i];
      if (!d) return;
      const el = app.querySelector(`.seat[data-i="${i}"]`);
      if (!el) return;
      if (d < 0) el.classList.add('hit');
      el.insertAdjacentHTML('beforeend', `<span class="float ${d < 0 ? 'dmg' : 'heal'}">${d > 0 ? '+' : '−'}${Math.abs(d)} 血</span>`);
    });
  }
  // 轮到自己：改标签页标题 + 手机震一下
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
  // 结算弹窗等扣血动画播完再出；中途重画也只等剩下的时间，不重复播放
  const key = `${v.round}-${v.phase}`;
  if (key !== resultKey) { resultKey = key; resultShownAt = prevPhase === 'play' ? Date.now() + 1300 : Date.now(); }
  const wait = Math.max(0, resultShownAt - Date.now());
  const anim = wait ? `animation: fade .3s ${wait}ms backwards` : 'animation: none';
  return `
  <div class="overlay" style="${anim}"><div class="card res" style="${wait ? '' : 'animation: none'}">
    <h2>${over ? `${esc((v.winners || []).join('、'))} 赢了` : `第 ${v.round} 轮结束`}</h2>
    <ul>${r.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
    <table>${v.players.map((p, i) => `<tr><td>${avatar(p, i)}</td><td>${esc(p.name)}${i === v.me ? '（你）' : ''}<div class="hands">${p.hand.map((n) => tile(n, 'sm')).join('') || '—'}</div></td><td class="g">+${r.gain[i] || 0}</td><td class="tot"><b>${p.score}</b> 分</td></tr>`).join('')}
    <tr><td></td><td>秘境食材<div class="hands">${(v.secret || []).map((n) => tile(n, 'sm')).join('')}</div></td><td></td><td></td></tr></table>
    ${v.isHost ? `<button id="nextR" class="big green">${over ? '再来一局' : '下一轮'}</button>` : `<p class="muted center">等房主开始${over ? '新一局' : '下一轮'}</p>`}
  </div></div>`;
}

function render() {
  if (!view) return;
  $('#roomTag').textContent = `房间 ${view.room}`;
  $('#roomTag').classList.remove('hidden');
  $('#btnInvite').classList.remove('hidden');
  if (view.me < 0) { app.innerHTML = '<section class="home card"><h1>你不在这局里</h1><a href="./"><button>回首页</button></a></section>'; return; }
  if (view.phase === 'lobby') renderLobby(view); else renderGame(view);
}

// ---------- 启动 ----------
async function start() {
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
