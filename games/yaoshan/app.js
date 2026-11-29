import { genCode, myId, hostRoom, joinRoom } from '../../shared/net.js?v=20261128231812';
import { SPELLS, HAND, MAX_HP, WIN, MIN_P, MAX_P, newGame, act, viewFor } from './engine.js?v=20261128231812';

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
  try { await navigator.clipboard.writeText(url); toast('邀请链接已复制，发给朋友吧'); }
  catch { prompt('复制这个链接发给朋友：', url); }
};

// ---------- 首页：创建 / 加入 ----------
function renderHome() {
  app.innerHTML = `
  <section class="home card">
    <img class="hero" src="../../assets/icon-yaoshan.png" alt="">
    <h1>魔法药膳师</h1>
    <p class="tagline">看得见别人的食材，看不见自己的。靠推理做出拿手好菜，把对手呛晕！<br>推荐 3 人，支持 ${MIN_P}–${MAX_P} 人。</p>
    <label class="field"><span>你的名字</span><input id="nm" maxlength="10" placeholder="比如：阿岚" value="${esc(getName())}"></label>
    <button id="create" class="big">创建房间</button>
    <div class="or"><span>或者输入房间号加入</span></div>
    <div class="row"><input id="code" maxlength="5" placeholder="房间号" style="text-transform:uppercase"><button id="join" class="green">加入</button></div>
  </section>`;
  const nm = $('#nm');
  const need = () => { const v = nm.value.trim(); if (!v) { nm.focus(); toast('先起个名字'); return null; } localStorage.setItem('sanren-name', v); return v; };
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
    <label class="field"><span>你的名字</span><input id="nm" maxlength="10" placeholder="比如：阿岚"></label>
    <button id="go" class="big">进入厨房</button>
  </section>`;
  $('#go').onclick = () => {
    const v = $('#nm').value.trim();
    if (!v) return toast('先起个名字');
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
function hostDo(pid, a) {
  const err = act(st, pid, a);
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
        if (!st.players.find((x) => x.id === from)) net.sendTo(from, { t: 'err', text: st.phase === 'lobby' ? '房间已满' : '游戏已开始，无法加入', fatal: true });
        return;
      }
      if (m.t === 'act') hostDo(from, m.a);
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
      else if (m.t === 'err') {
        toast(m.text);
        if (m.fatal) { app.innerHTML = `<section class="home card"><h1>进不去 😢</h1><p>${esc(m.text)}</p><a href="./"><button>回首页</button></a></section>`; }
      }
    },
  });
  app.innerHTML = `<section class="home card"><h1>正在敲门…</h1><p class="muted">等待房主（房间 ${esc(ROOM)}）回应。如果一直没反应，确认房主的页面还开着。</p></section>`;
  const hello = () => net.send({ t: 'hello', name: getName() });
  hello();
  setInterval(() => {
    if (!view) hello(); else net.send({ t: 'ping' });
    const gone = view && Date.now() - lastHostMsg > 13000;
    setStatus(gone ? '房主好像掉线了，等待重连…' : '');
  }, 3000);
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

let prevHp = null, prevRound = 0;

function renderLobby(v) {
  const n = v.players.length;
  app.innerHTML = `
  <section class="lobby card">
    <h2>厨房已开张</h2>
    <p class="muted">把房间号 <b class="code">${esc(v.room)}</b> 或邀请链接发给朋友<br>推荐 3 人（${MIN_P}–${MAX_P} 人都能玩）</p>
    <div class="invite"><input readonly value="${esc(inviteUrl(v.room))}"><button id="cp" class="green">复制</button></div>
    <ul class="plist">${v.players.map((p, i) => `<li class="${p.online ? '' : 'off'}">${avatar(p, i)}<span>${esc(p.name)}${i === v.me ? '（你）' : ''}${i === 0 ? ' 👑' : ''}${p.online ? '' : ' · 掉线'}</span></li>`).join('')}
      ${Array.from({ length: Math.max(0, 3 - n) }, () => '<li class="empty"><span class="av"></span>等待加入…</li>').join('')}</ul>
    ${v.isHost
      ? `<button id="go" class="big gold" ${n < MIN_P ? 'disabled' : ''}>开火！开始游戏（${n} 人）</button>`
      : '<p class="muted center">等房主开火…</p>'}
  </section>`;
  $('#cp').onclick = () => $('#btnInvite').click();
  $('#go')?.addEventListener('click', () => send({ type: 'start' }));
}

function seat(v, p, i, mine) {
  const turn = v.phase === 'play' && v.turn === i;
  const hand = p.hand
    ? p.hand.map((n) => tile(n)).join('')
    : Array.from({ length: p.count }, back).join('');
  return `
  <div class="seat ${turn ? 'turn' : ''} ${mine ? 'mine' : ''} ${p.hp <= 0 ? 'ko' : ''} ${p.online ? '' : 'off'}" data-i="${i}">
    ${turn ? '<span class="turnflag">掌勺中</span>' : ''}
    <div class="who">${avatar(p, i)}<span class="nm">${esc(p.name)}${mine ? '<small>（你）</small>' : ''}${p.online ? '' : '<small>掉线</small>'}</span><span class="sc">${p.score}<small>分</small></span></div>
    <div class="hp" title="${p.hp}/${MAX_HP}">${hearts(p.hp)}</div>
    <div class="hand">${hand || '<span class="muted">空</span>'}</div>
    ${mine && v.phase === 'play' ? '<div class="hint">你的食材是扣着的——只有别人看得见。靠推理猜吧！</div>' : ''}
  </div>`;
}

function renderGame(v) {
  const me = v.me;
  const myTurn = v.phase === 'play' && v.turn === me;
  const seen = Array(9).fill(0);
  v.players.forEach((p, i) => { if (i !== me && p.hand) p.hand.forEach((n) => seen[n]++); });
  v.peek.forEach((n) => seen[n]++);
  const order = v.players.map((_, i) => (me + i) % v.players.length);
  const opp = order.slice(1);
  const cur = v.players[v.turn];

  const dishes = SPELLS.slice(1).map((s) => {
    const unknown = Math.max(0, s.n - v.used[s.n] - seen[s.n]);
    const can = myTurn && s.n >= v.lastCast;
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
      <span class="cnt" title="共 ${s.n} 块 · 已用 ${v.used[s.n]} · 你看到 ${seen[s.n]} · 下落不明 ${unknown}">${pips}</span>
    </button>`;
  }).join('');

  const target = pendingDish === 4 && myTurn ? `
    <div class="target"><span>🫐 夜鸣果砸向谁？</span>${opp.filter((i) => v.players[i].hp > 0).map((i) => `<button class="tg" data-t="${i}">${esc(v.players[i].name)}</button>`).join('')}<button class="ghost" id="cancelT">取消</button></div>` : '';

  const banner = v.phase === 'play'
    ? (myTurn
      ? `<b>轮到你掌勺！</b>${v.lastCast ? `已做到 <b>${v.lastCast}</b> 号，下一道编号要 ≥ ${v.lastCast}，或者收手。` : '选一道菜——猜一样你手里有的食材。'}`
      : `等待 <b>${esc(cur.name)}</b> 掌勺${v.lastCast ? `（已做到 ${v.lastCast} 号）` : ''}…`)
    : '';

  const dealt = v.round !== prevRound;
  app.innerHTML = `
  <div class="game ${dealt ? 'deal' : ''}">
    <div class="opps">${opp.map((i) => seat(v, v.players[i], i, false)).join('')}</div>
    <div class="table card">
      <div class="meta"><span>第 ${v.round} 轮</span><span>锅底补给 ${v.poolCount}</span><span>秘境 ${v.secretCount}</span><span>先到 ${WIN} 分获胜</span></div>
      <div class="banner ${myTurn ? 'go' : ''}">${banner}</div>
      ${v.peek.length ? `<div class="peek">🔮 你偷看到的秘境食材（不在你手里）：${v.peek.map((n) => tile(n, 'sm')).join('')}</div>` : ''}
      <div class="dishes">${dishes}</div>
      ${target}
      <div class="actions">
        <div class="legend"><span><i class="pip"></i>下落不明</span><span><i class="pip seen"></i>你看到在别处</span><span><i class="pip used"></i>已用掉</span></div>
        <button id="endT" class="green" ${myTurn && v.casted ? '' : 'disabled'}>收手，结束回合</button>
      </div>
    </div>
    ${seat(v, v.players[me], me, true)}
    <div class="log card"><h3>厨房日志</h3><ol>${v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text)}</li>`).join('')}</ol></div>
  </div>
  ${v.phase === 'roundEnd' || v.phase === 'over' ? overlay(v) : ''}`;

  app.querySelectorAll('.dish').forEach((b) => b.onclick = () => {
    const n = +b.dataset.n;
    if (SPELLS[n].target) {
      const alive = opp.filter((i) => v.players[i].hp > 0);
      if (alive.length === 1) { send({ type: 'cast', n, target: alive[0] }); return; }
      pendingDish = n; render(); return;
    }
    pendingDish = 0;
    send({ type: 'cast', n });
  });
  app.querySelectorAll('.tg').forEach((b) => b.onclick = () => { send({ type: 'cast', n: pendingDish, target: +b.dataset.t }); pendingDish = 0; });
  $('#cancelT')?.addEventListener('click', () => { pendingDish = 0; render(); });
  $('#endT').onclick = () => send({ type: 'end' });
  $('#nextR')?.addEventListener('click', () => send({ type: 'start' }));

  // ---- 动画：出菜特写 + 掉血/回血 ----
  const fresh = lastLogK ? v.log.filter((l) => l.k > lastLogK) : [];
  const castLine = [...fresh].reverse().find((l) => l.kind === 'ok' || l.kind === 'fail');
  if (castLine && !dealt) {
    const n = SPELLS.slice(1).find((s) => castLine.text.includes(s.name))?.n;
    if (n) castPop(n, castLine.kind === 'fail', castLine.kind === 'fail' ? '翻车了！' : `${SPELLS[n].name}，上菜！`);
  }
  if (prevHp && !dealt && prevHp.length === v.players.length) {
    v.players.forEach((p, i) => {
      const d = p.hp - prevHp[i];
      if (!d) return;
      const el = app.querySelector(`.seat[data-i="${i}"]`);
      if (!el) return;
      if (d < 0) el.classList.add('hit');
      el.insertAdjacentHTML('beforeend', `<span class="float ${d < 0 ? 'dmg' : 'heal'}">${d > 0 ? '+' : ''}${d}❤</span>`);
    });
  }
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

function overlay(v) {
  const r = v.result || { lines: [], gain: [] };
  const over = v.phase === 'over';
  return `
  <div class="overlay"><div class="card res">
    ${over ? '<div class="trophy">🏆</div>' : ''}
    <h2>${over ? `${esc((v.winners || []).join('、'))} 成为最强药膳师！` : `第 ${v.round} 轮结束`}</h2>
    <ul>${r.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
    <table>${v.players.map((p, i) => `<tr><td>${avatar(p, i)}</td><td>${esc(p.name)}${i === v.me ? '（你）' : ''}<div class="hands">${p.hand.map((n) => tile(n, 'sm')).join('') || '—'}</div></td><td class="g">+${r.gain[i] || 0}</td><td class="tot"><b>${p.score}</b> 分</td></tr>`).join('')}
    <tr><td></td><td>秘境食材<div class="hands">${(v.secret || []).map((n) => tile(n, 'sm')).join('')}</div></td><td></td><td></td></tr></table>
    ${v.isHost ? `<button id="nextR" class="big gold">${over ? '再来一局' : '开始下一轮'}</button>` : `<p class="muted center">等房主开始${over ? '新一局' : '下一轮'}…</p>`}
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

if (!ROOM) renderHome();
else if (!getName()) renderNameGate();
else start();
