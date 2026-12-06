import { genCode, myId, rememberRoom, codeFromInput, warmNet } from '../../shared/net.js?v=20261205221844';
import { gateHtml, bindGate } from '../../shared/gate.js?v=20261205221844';
import { joinParty } from '../../shared/party.js?v=20261205221844';
import { avatarUrl, myAvatar, saveAvatar, editorHtml, bindEditor } from '../../shared/avatar.js?v=20261205221844';
import { openPropMenu, playProp, closePropMenu } from '../yaoshan/props.js?v=20261205221844';
import * as engine from './engine.js?v=20261205221844';
import { runTable } from './host.js?v=20261205221844';
import { sfx, soundOn, toggleSound, getVolume, setVolume } from './sound.js?v=20261205221844';
import { startMusic, musicOn, setMusicOn, musicVolume, setMusicVolume, nowPlaying, onMusicChange, MUSIC_CREDIT } from '../../shared/music.js?v=20261205221844';
import { coinsHtml, potHtml, flyCoins, flyBack, bubble, gain, sparkle, mid, bump, landIn, still } from './vfx.js?v=20261205221844';

const { SEATS, MIN_P, STACKS, BLINDS, TIMERS, best, handName } = engine;
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const params = new URLSearchParams(location.search);
const AS = params.get('as');
const ME = AS ? 'dbg_' + AS : myId();
let ROOM = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const PREFIX = 'holdem';
const ART = '../../assets/council/';

let view = null, prev = null, room = null;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('en-US');
function toast(t) {
  const d = document.createElement('div');
  d.className = 'toast'; d.textContent = t;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 2200);
}
// 联机状态：浮在顶栏下的一条饰带，连接中 / 重连中带一朵跳动的烛火；共用层发来的长句换成牌桌上的短句
const STATUS_WORDS = [[/^连接中/, '连接牌桌…'], [/^断线/, '断线，重连中…'], [/房主掉线/, '房主掉线，等待重连…'], [/连不上/, '连不上牌桌，刷新重试']];
function setStatus(t) {
  const s = $('#status');
  const w = t ? (STATUS_WORDS.find(([re]) => re.test(t))?.[1] || t) : '';
  s.innerHTML = w ? `<i></i><span>${esc(w)}</span>` : '';
  s.classList.toggle('bad', /连不上/.test(w));
  s.classList.toggle('hidden', !w);
}
const inviteUrl = (code) => `${location.origin}${location.pathname}?room=${code}`;
const getName = () => AS || localStorage.getItem('sanren-name') || '';
const ident = () => ({ name: getName(), av: myAvatar(getName()) });
// 复制邀请链接：剪贴板接口不可用时（非 https）退回到选中隐藏文本框再复制
async function copyInvite() {
  const url = inviteUrl(ROOM);
  let ok = false;
  try { await navigator.clipboard.writeText(url); ok = true; } catch {
    const t = document.createElement('textarea');
    t.value = url; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:-999px;opacity:0';
    document.body.appendChild(t); t.select();
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
  }
  if (!ok) { sfx.fail(); toast(url); return false; }
  sfx.seal(); toast('邀请链接已复制');
  return true;
}

$('#btnRules').onclick = () => $('#rules').showModal();
$('#btnInvite').onclick = () => copyInvite();
$('#btnSet').onclick = () => {
  const snd = $('#setSnd'), vol = $('#setVol');
  snd.checked = soundOn(); vol.value = Math.round(getVolume() * 100); vol.disabled = !soundOn();
  snd.onchange = () => { if (snd.checked !== soundOn()) toggleSound(); vol.disabled = !soundOn(); sfx.tick(); };
  vol.oninput = () => setVolume(vol.value / 100);
  vol.onchange = () => sfx.coins(2);
  const mus = $('#setMus'), mvol = $('#setMusVol'), now = $('#setNow');
  const paintMusic = () => { mus.checked = musicOn(); mvol.disabled = !musicOn(); now.textContent = musicOn() && nowPlaying() ? nowPlaying() : ''; };
  mvol.value = Math.round(musicVolume() * 100);
  mus.onchange = () => { setMusicOn(mus.checked); sfx.tick(); paintMusic(); };
  mvol.oninput = () => setMusicVolume(mvol.value / 100);
  $('#setCredit').textContent = MUSIC_CREDIT;
  const off = onMusicChange(paintMusic);
  $('#setd').addEventListener('close', off, { once: true });
  paintMusic();
  $('#setd').showModal();
};
startMusic('council');

// ---------- 手感：按下当下就沉（不等浏览器迟一拍的 :active），长按不弹系统菜单，弹窗点外面就收 ----------
const PRESS = '.act, .pre, .step, .pa, .dock .btn, .smenu button, .seg button, .score .kick, dialog form button, dialog form .setleave, button.ib, .seat .ava, .seat.empty .chair, .panel a.btn, .h-kick, .h-obj, .setrow, .tg';
let downEl = null;
const release = () => { downEl?.classList.remove('down'); downEl = null; document.querySelector('.mine.peek')?.classList.remove('peek'); peeking = false; };
let peeking = false;
document.addEventListener('pointerdown', (e) => {
  if (e.button) return;
  const b = e.target.closest?.(PRESS);
  if (b && !b.disabled && !b.classList.contains('ro')) { downEl?.classList.remove('down'); b.classList.add('down'); downEl = b; }
  // 按住自己的底牌：抬起来看
  const m = e.target.closest?.('.mine');
  if (m && e.pointerType !== 'mouse') { m.classList.add('peek'); peeking = true; }
}, { passive: true });
document.addEventListener('pointerup', release, { passive: true });
document.addEventListener('pointercancel', release, { passive: true });
addEventListener('blur', release);
document.addEventListener('contextmenu', (e) => { if (e.target.closest?.('.scene, .gate.chamber, .smenu, .dock')) e.preventDefault(); });
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => {
  if (e.target !== d) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
}));
// 数字从旧值滚到新值
function rollNum(el, from, to, d = 600) {
  if (!el || from === to) return;
  if (still()) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / d);
    el.textContent = fmt(Math.round(from + (to - from) * (1 - (1 - k) ** 3)));
    if (k < 1 && el.isConnected) requestAnimationFrame(step);
  };
  el.textContent = fmt(from);
  requestAnimationFrame(step);
}
$('#btnRoster').onclick = () => { paintRoster(); $('#roster').showModal(); };

// ---------- 进门：共用的场景式入口（议事厅讲台上的名册） ----------
const GATE = { theme: 'council', title: "Texas hold'em" };
const keepName = (n) => localStorage.setItem('sanren-name', n);
// 讲台角上和地毯边各一枚金币，点一下翻个面
const coinsExtra = () => [['gold', 'a'], ['royal', 'b']].map(([k, c]) => `<button type="button" class="g-coin ${c}" aria-hidden="true" tabindex="-1"><img src="${ART}coin-${k}.webp" alt=""></button>`).join('');
function bindCoins() {
  app.querySelectorAll('.g-coin').forEach((b) => {
    b.onpointerenter = (e) => { if (e.pointerType === 'mouse') sfx.hover(); };
    b.onclick = () => {
      sfx.coins(2);
      if (!still()) b.firstElementChild.animate([{ transform: 'translateY(0) rotateY(0)' }, { transform: 'translateY(-1.6em) rotateY(540deg)', offset: .5 }, { transform: 'translateY(0) rotateY(1080deg)' }], { duration: 620, easing: 'cubic-bezier(.3,.7,.3,1)' });
    };
  });
}
const normalizeCode = (v) => { let c = codeFromInput(v); if (c.length === 4) c = 'H' + c; return c.length === 5 ? c : ''; };
function renderHome() {
  app.innerHTML = gateHtml({ ...GATE, extra: coinsExtra(), name: getName() });
  bindCoins();
  bindGate(app, {
    onFail: () => sfx.fail(),
    normalize: normalizeCode,
    onAction: (n) => { keepName(n); const c = 'H' + genCode(4); (AS ? sessionStorage : localStorage).setItem(`${PREFIX}-host-${c}`, '1'); enterRoom(c); },
    onJoin: (c, n) => { keepName(n); enterRoom(c); },
  });
}
function renderNameGate() {
  app.innerHTML = gateHtml({ ...GATE, extra: coinsExtra(), action: '入座', lock: false });
  bindCoins();
  bindGate(app, { onFail: () => sfx.fail(), onAction: (n) => { keepName(n); swapIn(start); } });
}

// ---------- 大厅：议事厅后墙的九个画框是座位，桌上的金币、徽章、蜡烛是设置，桌前徽记是开局 ----------
const avImg = (p) => `<img src="${avatarUrl(p.av || p.name)}" alt="" onerror="this.style.visibility='hidden'">`;
const nextOf = (list, cur) => list[(list.indexOf(cur) + 1) % list.length];
// 画框（按行从左到右）对应的座位号：顺着画框往下点，人在桌边也是散开坐的
const FRAME_SEAT = [0, 4, 5, 2, 7, 3, 6, 1, 8];
let lobbySeen = null;
function renderLobby(v) {
  const n = v.players.filter(Boolean).length;
  const host = v.isHost;
  const frames = FRAME_SEAT.map((s, f) => {
    const p = v.players[s];
    if (!p) {
      const open = host || v.me >= 0;
      return `<div class="h-seat s${f} empty">${open ? `<button type="button" class="h-face" data-empty="${s}" aria-label="空座"></button>` : '<span class="h-face"></span>'}<span class="h-name"></span></div>`;
    }
    const mine = s === v.me;
    return `<div class="h-seat s${f} ${mine ? 'own' : ''} ${p.online ? '' : 'off'}">
      <button type="button" class="h-face" ${mine ? 'id="myFace" title="换一张肖像"' : 'tabindex="-1"'}>${avImg(p)}${p.host ? '<em class="tl">房主</em>' : p.bot ? '<em class="tl">机器人</em>' : ''}</button>
      ${host && p.bot ? `<button type="button" class="h-kick" data-s="${s}" aria-label="请 ${esc(p.name)} 离席"></button>` : ''}
      <span class="h-name">${esc(p.name)}</span>
    </div>`;
  }).join('');
  const canGo = host && n >= MIN_P;
  const ro = host ? '' : 'ro';
  const was = lobbySeen;
  lobbySeen = { faces: v.players.map((p) => (p ? avatarUrl(p.av || p.name) : '')), stack: v.stack, bb: v.bb, timer: v.timer };
  app.innerHTML = `
  <section class="gate chamber"><div class="g-scene">
    <span class="h-code" title="房间号">${esc(v.room)}</span>
    ${frames}
    <button type="button" class="h-obj h-stack ${ro}" id="oStack" title="起始筹码">${potHtml(v.stack)}<span class="h-val">${fmt(v.stack)}</span></button>
    <button type="button" class="h-obj h-blinds ${ro}" id="oBlinds" title="盲注"><span class="pair"><img src="${ART}blind-s.webp" alt=""><img src="${ART}blind-b.webp" alt=""></span><span class="h-val">${v.sb}/${v.bb}</span></button>
    <button type="button" class="h-obj h-timer ${ro} ${v.timer ? '' : 'out'}" id="oTimer" title="行动时间"><span class="candle"><span class="wax"></span><span class="flame"></span></span><span class="h-val">${v.timer ? `${v.timer} 秒` : '不限'}</span></button>
    <button type="button" class="h-obj h-scroll" id="cp" title="复制邀请链接"><span class="h-val">邀请</span></button>
    <button type="button" class="g-go ${canGo ? '' : 'idle'}" id="go" ${canGo ? '' : 'disabled'}><b>${host ? '开始' : '稍候'}</b></button>
  </div></section>`;
  FRAME_SEAT.forEach((s, f) => {
    const now = lobbySeen.faces[s], old = was?.faces[s];
    const fr = app.querySelector(`.h-seat.s${f} .h-face`);
    if (!fr || now === old) return;
    if (now) fr.querySelector('img')?.classList.add('fresh');
    else if (old) {
      const g = document.createElement('img');
      g.className = 'h-gone'; g.src = old; g.alt = '';
      fr.appendChild(g);
      setTimeout(() => g.remove(), 300);
    }
  });
  if (was) [['oStack', 'stack'], ['oBlinds', 'bb'], ['oTimer', 'timer']].forEach(([id, k]) => {
    if (was[k] !== v[k]) { bump(app.querySelector(`#${id} .h-val`), 0, 1.25); bump(app.querySelector(`#${id} > :first-child`), 40, 1.12); }
  });
  $('#cp').onclick = async () => {
    if (!await copyInvite() || still()) return;
    $('#cp')?.animate([{ translate: '-50% -50%' }, { translate: '-50% calc(-50% - .8em)' }, { translate: '-50% -50%' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)' });
  };
  if (canGo) $('#go').onclick = () => { sfx.press(); room.send({ type: 'start' }); };
  const cfg = (patch, snd) => { if (!host) return; snd(); room.send({ type: 'config', stack: v.stack, bb: v.bb, timer: v.timer, ...patch }); };
  $('#oStack').onclick = () => cfg({ stack: nextOf(STACKS, v.stack) }, () => sfx.pour(6));
  $('#oBlinds').onclick = () => cfg({ bb: nextOf(BLINDS.map((b) => b[1]), v.bb) }, () => sfx.coins(2));
  $('#oTimer').onclick = () => cfg({ timer: nextOf(TIMERS, v.timer) }, () => sfx.tick());
  app.querySelectorAll('.h-obj, .h-face, .g-go').forEach((b) => b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !b.classList.contains('ro')) sfx.hover(); }));
  app.querySelectorAll('.h-kick').forEach((b) => b.onclick = () => { sfx.seal(); room.kickBot(room.state.players[+b.dataset.s]?.id); });
  app.querySelectorAll('[data-empty]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); seatMenu(b, +b.dataset.empty, v); });
  // 点自己的画框，换一张肖像
  const face = $('#myFace');
  if (face) face.onclick = () => {
    const d = $('#facesd');
    const paint = (c) => { d.querySelector('.faces').innerHTML = editorHtml(c); bindEditor(d, c, (nc) => { saveAvatar(nc); sfx.tick(); room.reident(); paint(nc); }); };
    paint(myAvatar(getName()));
    sfx.tick();
    d.showModal();
  };
}

// ---------- 牌 ----------
const SUIT = { s: '♠', h: '♥', d: '♦', c: '♣' };
let fourColor = localStorage.getItem('holdem-4c') !== '0';
function card(c, cls = '', style = '') {
  if (!c) return `<span class="pc back ${cls}" style="${style}"></span>`;
  const r = c[0] === 'T' ? '10' : c[0];
  return `<span class="pc s-${c[1]} ${fourColor ? 'four' : ''} ${cls}" style="${style}"><span class="fc"><b>${r}</b><i>${SUIT[c[1]]}</i><u>${SUIT[c[1]]}</u></span><span class="bk"></span></span>`;
}

// ---------- 布局：跑道形扑克桌，9 个座位沿桌沿一圈，自己在正下方 ----------
const TOP = () => document.querySelector('.topbar').offsetHeight;
// 座位在椭圆上的参数角（度，0 = 右，90 = 正下），按“离自己第几位”排。
// 长边上的座位角度挤一点、两头松一点，弧长上就差不多均匀
const ANG_H = [90, 136, 172, 208, 251, 289, 332, 8, 44];
const ANG_V = [90, 133, 164, 198, 236, 304, 342, 16, 47];
function geo() {
  const W = innerWidth, H = innerHeight - TOP();
  const small = W < 600;
  const wide = W >= 900 && W / H >= 1.3;
  const half = small ? 40 : 48, meHalf = small ? 46 : 56;
  const dock = wide ? 0 : small ? 172 : 200;
  const A = H - dock;
  const hz = W / A >= 1.15; // 桌子横放还是竖放
  let sx, sy, rx, ry, top;
  if (hz) {
    top = 0.95;
    sx = W / 2 - (small ? 50 : 84);
    sy = Math.min((A - 14 - half - meHalf) / (1 + top), sx / (wide ? 2 : 1.7));
    // 宽屏右下角是行动区：右下那位的座位不能压进去
    if (wide) sy = Math.min(sy, (H - 178 - 7 - half * 2) / (top + 0.7));
    sx = Math.min(sx, sy * 2.3);
    rx = sx - (small ? 26 : 44); ry = sy - (small ? 34 : 50);
  } else {
    top = 0.83;
    sy = Math.min((A - 14 - half - meHalf) / (1 + top), 420);
    sx = Math.min(W / 2 - (small ? 48 : 84), sy * 0.62);
    rx = sx - (small ? 6 : 30); ry = sy - (small ? 30 : 46);
  }
  const cx = W / 2, cy = 7 + half + top * sy;
  return { W, H, small, wide, hz, dock, cx, cy, sx, sy, rx, ry, ang: hz ? ANG_H : ANG_V, short: wide && sy < 260, xs: W < 370 };
}
// 单挑：对手不按九人桌的角度坐，挪到桌子正上方，和自己隔桌相对
function tableGeo(v) {
  const g = geo();
  const seated = v.players.map((p, s) => (p ? s : -1)).filter((s) => s >= 0);
  if (seated.length === 2 && v.me >= 0) {
    const opp = seated.find((s) => s !== v.me);
    // 横向居中；高度和九人桌最上面那排一样（再往上会顶到顶栏）
    g.pin = { [relSeat(v, opp)]: { x: g.cx, y: g.cy + g.sy * Math.sin(g.ang[4] * Math.PI / 180) } };
  }
  return g;
}
function seatPos(g, d) {
  if (g.pin?.[d]) return { ...g.pin[d], t: -Math.PI / 2 };
  const t = g.ang[d] * Math.PI / 180;
  return { x: g.cx + g.sx * Math.cos(t), y: g.cy + g.sy * Math.sin(t), t };
}
const toward = (g, p, f) => ({ x: g.cx + (p.x - g.cx) * f, y: g.cy + (p.y - g.cy) * f });
// 下注摆在座位和桌心之间；自己的摆在自己的底牌上方
const mineY = (g) => seatPos(g, 0).y - (g.small ? (g.xs ? 82 : 88) : g.short ? 112 : g.wide ? 126 : 116);
const betPos = (g, v, s) => {
  const d = relSeat(v, s);
  if (d === 0) return g.small ? { x: g.cx, y: mineY(g) - 54 } : { x: g.cx + 112, y: mineY(g) + 14 };
  return toward(g, seatPos(g, d), g.small ? 0.6 : 0.56);
};
const relSeat = (v, s) => (s - (v.me >= 0 ? v.me : 0) + SEATS) % SEATS;

// ---------- 动画时间表：重画不会打断，只按“距今多少毫秒”续上 ----------
const tl = { hand: -1, deal: 0, board: [], result: 0, reveal: {}, hi: 0, pay: 0, paid: -1, busy: 0, lastBoard: 0 };
const ms = (t) => `${Math.round(t - Date.now())}ms`;
function plan(v) {
  const now = Date.now();
  const fresh = !!prev; // 第一次渲染（刷新进来）不补演
  if (v.handNo !== tl.hand) {
    tl.hand = v.handNo; tl.board = []; tl.reveal = {}; tl.result = 0; tl.hi = 0; tl.pay = 0;
    tl.deal = fresh && v.phase === 'hand' ? now + 120 : now - 60000;
    tl.lastBoard = tl.deal + 900;
  }
  // 公共牌：一条街一组，全下后连发几条街就一条一条翻
  const had = tl.board.length;
  if (v.board.length > had) {
    const collect = prev && prev.handNo === v.handNo && prev.players.some((p) => p?.bet) ? 520 : 160;
    let t = fresh ? Math.max(now + collect, tl.lastBoard + (had ? 950 : 0)) : now - 60000;
    let g = had < 3 ? -1 : had;
    for (let k = had; k < v.board.length; k++) {
      const gk = k < 3 ? 0 : k;
      if (g !== -1 && gk !== g) t += 1150;
      g = gk;
      tl.board[k] = t + (k < 3 ? k * 120 : 0);
    }
    tl.lastBoard = tl.board.at(-1) + 500;
  }
  // 摊牌：先停一下，挨个亮牌，再高亮赢家，再把钱推过去
  if (v.phase === 'done' && v.result && !tl.result) {
    tl.result = fresh ? Math.max(now + 450, tl.lastBoard + 650) : now - 60000;
    let t = tl.result;
    if (!v.result.uncontested) {
      const order = [];
      for (let k = 1; k <= SEATS; k++) { const s = (v.button + k) % SEATS; if (v.result.shown.includes(s)) order.push(s); }
      for (const s of order) {
        const was = prev?.players[s]?.hole;
        if (s === v.me || (Array.isArray(was) && was.length && prev?.handNo === v.handNo)) tl.reveal[s] = 0;
        else { tl.reveal[s] = t; t += 420; }
      }
      tl.hi = t + 380;
      tl.pay = tl.hi + 700;
    } else { tl.hi = t; tl.pay = t + 150; }
  }
  tl.busy = Math.max(tl.lastBoard, tl.pay ? tl.pay + 1100 : 0, tl.deal + 1400);
}
// 这手结算时每个座位分到多少（含退回的），和引擎的分法一致：平分的零头给庄位左手边第一位
function payout(v) {
  const res = v.result, pay = {};
  if (!res) return pay;
  for (const pt of res.pots) {
    const n = pt.winners.length, share = Math.floor(pt.amount / n);
    let odd = pt.amount - share * n;
    for (let k = 1; k <= SEATS; k++) { const s = (v.button + k) % SEATS; if (pt.winners.includes(s)) { pay[s] = (pay[s] || 0) + share + (odd > 0 ? 1 : 0); odd--; } }
  }
  return pay;
}
// 钱飞到座位上之前，筹码、补码按钮、终局都按结算前的样子显示，不提前剧透
const LAND = 700;
const settled = (v) => v.phase !== 'done' || Date.now() >= tl.pay + LAND;
const chipsOf = (v, s) => (settled(v) ? v.players[s].chips : v.players[s].chips - (payout(v)[s] || 0));
// 终局：除了还有筹码的人，输光的机器人会自己补码也算在内；凑不齐两个人才算完
const isOver = (v) => v.phase === 'done' && v.players.filter((p) => p && (p.chips > 0 || p.bot)).length < 2;

// ---------- 座位 ----------
function seatHtml(v, g, s) {
  const p = v.players[s];
  const d = relSeat(v, s);
  const pos = seatPos(g, d);
  const side = (d === 0 ? 'me' : pos.x < g.cx - 8 ? 'l' : pos.x > g.cx + 8 ? 'r' : 'c') + (pos.y < g.cy - g.sy * 0.6 ? ' up' : d !== 0 && pos.y > g.cy + g.sy * 0.5 ? ' low' : '');
  const style = `left:${pos.x.toFixed(1)}px;top:${pos.y.toFixed(1)}px`;
  const me = v.me;
  if (!p) {
    const mp = v.players[me];
    const canMove = me >= 0 && !(v.phase === 'hand' && mp?.inHand);
    if (!canMove && !v.isHost) return `<div class="seat empty ${side}" style="${style}"><span class="chair"></span></div>`;
    return `<div class="seat empty open ${side}" data-s="${s}" style="${style}"><button class="chair" data-empty="${s}" title="空座"></button></div>`;
  }
  const res = v.phase === 'done' ? v.result : null;
  const turn = v.phase === 'hand' && v.turn === s;
  const winners = res ? new Set(res.pots.filter((x) => !x.refund).flatMap((x) => x.winners)) : new Set();
  const cls = ['seat', side, `d${d}`,
    turn && 'turn', p.inHand && p.folded && 'folded', !p.inHand && 'out', v.phase === 'hand' && p.inHand && p.allin && 'allin',
    winners.has(s) && !res.uncontested && 'win', winners.has(s) && 'gets', !p.online && 'off', p.sitout && 'away'].filter(Boolean).join(' ');
  // 底牌：自己的另画在桌上；别人的贴在头像旁边，摊牌时翻开放大
  let hole = '';
  if (d !== 0 && p.inHand && !p.folded) {
    if (p.hole === null) hole = card(null) + card(null);
    else if (p.hole.length) {
      const rt = tl.reveal[s];
      const winCards = res && !res.uncontested ? new Set(res.hands?.[s] && winners.has(s) ? res.hands[s].cards : []) : null;
      hole = p.hole.map((c) => card(c, `${rt ? 'flip' : ''} ${winCards ? (winCards.has(c) ? 'hi' : 'dim') : ''}`, rt ? `--d:${ms(rt)}` : '')).join('');
    }
  }
  const shownHand = res?.hands?.[s] && d !== 0 ? `<span class="hname ${winners.has(s) ? 'w' : ''}" style="--d:${ms(tl.hi)}">${esc(res.hands[s].name)}</span>` : '';
  const showing = p.inHand && !p.folded && Array.isArray(p.hole) && p.hole.length && d !== 0;
  const blind = v.phase === 'hand' && p.inHand ? (s === v.bbI ? 'b' : s === v.sbI ? 's' : '') : '';
  return `
  <div class="${cls}" data-s="${s}" style="${style}">
    ${hole ? `<div class="hole ${showing ? 'open' : ''}">${hole}</div>` : ''}
    <button class="ava" title="${esc(p.name)}">${avImg(p)}${turn && v.timer ? '<span class="ring"></span>' : ''}</button>
    <div class="plate"><span class="nm">${esc(p.name)}</span>${g.small && d !== 0 ? '' : stackHtml(v, s)}</div>
    ${g.small && d !== 0 ? `<div class="stk2">${stackHtml(v, s)}</div>` : ''}
    ${blind ? `<img class="blind" src="${ART}blind-${blind}.webp" alt="">` : ''}
    ${s === v.button && v.phase !== 'lobby' ? `<img class="dseal" src="${ART}seal.webp" alt="">` : ''}
    ${turn && v.timer ? '<span class="candle"><span class="wax"></span><span class="flame"></span></span>' : ''}
    ${shownHand}
  </div>`;
}
// 筹码输光、这手又没在打的人：铭牌上写“出局”
// 这手里推光了的人写“全下”；不在这手里的暂离、掉线也直接写在铭牌上
function stackHtml(v, s) {
  const p = v.players[s], c = chipsOf(v, s);
  const playing = v.phase === 'hand' && p.inHand;
  const word = (w, k) => `<span class="chips gone ${k}"><b>${w}</b></span>`;
  if (!c && settled(v) && !playing) return word('出局', 'bust');
  // 推光了的人：打这手时、以及结算的钱还没落地时都写“全下”，不写 0
  if (!c && p.inHand && (playing ? p.allin : v.phase === 'done' && !settled(v))) return word('全下', 'shove');
  if (!playing && !p.online) return word('掉线', 'off');
  if (!playing && p.sitout) return word('暂离', 'away');
  return `<span class="chips"><img src="${ART}coin-gold.webp" alt=""><b data-n="${c}">${fmt(c)}</b></span>`;
}

// ---------- 行动区 ----------
let raiseVal = null, raiseSeq = -1, preAct = null, preBet = 0;
// 动作已经发出、房主还没回新状态：按钮压住不让连点（连点第二下会被拒成“还没轮到你”）
let sentSeq = -1;
function sizing(v, mp) {
  const toCall = v.currentBet - mp.bet;
  const cap = mp.bet + mp.chips;
  const minTo = Math.min(cap, v.currentBet ? v.currentBet + v.minRaise : v.bb);
  // 档位按小盲取整（不出现 37、603 这种零碎数），夹在最小加注和全下之间
  const clamp = (x) => Math.max(minTo, Math.min(cap, Math.round(x / (v.sb || 1)) * (v.sb || 1)));
  const potRaise = (f) => clamp(v.currentBet + (v.pot + toCall) * f);
  let presets;
  if (v.street === 0) {
    const open = v.currentBet <= v.bb;
    const base = open ? v.bb : v.currentBet;
    presets = open
      ? [['2.5×', clamp(base * 2.5)], ['3×', clamp(base * 3)], ['4×', clamp(base * 4)], ['底池', potRaise(1)]]
      : [['2.5×', clamp(base * 2.5)], ['3×', clamp(base * 3)], ['底池', potRaise(1)]];
  } else {
    presets = [['1/3', potRaise(1 / 3)], ['1/2', potRaise(1 / 2)], ['2/3', potRaise(2 / 3)], ['底池', potRaise(1)]];
  }
  presets.push(['全下', cap]);
  return { toCall, cap, minTo, presets };
}
function dockHtml(v) {
  const me = v.me, mp = v.players[me];
  if (!mp) return '';
  const myTurn = v.phase === 'hand' && v.turn === me;
  let body = '';
  if (myTurn) {
    const { toCall, cap, minTo, presets } = sizing(v, mp);
    // 别人都全下了（或只剩自己能动）就没有加注可言，只留跟注 / 弃牌
    const rival = v.players.some((p, s) => p && s !== me && p.inHand && !p.folded && !p.allin);
    const canRaise = !mp.acted && mp.chips > toCall && rival;
    // 每次轮到自己都从最小加注额起步，不沿用上一手 / 上一条街拖到的数
    if (raiseSeq !== v.actSeq) { raiseSeq = v.actSeq; raiseVal = minTo; }
    if (raiseVal == null || raiseVal < minTo || raiseVal > cap) raiseVal = minTo;
    const word = v.currentBet ? '加注到' : '下注';
    body = `
      ${canRaise ? `<div class="sizer">
        <div class="presets">${presets.map(([l, x]) => `<button class="pre ${x === raiseVal ? 'on' : ''}" data-to="${x}">${l}</button>`).join('')}</div>
        <div class="slide"><button class="step" data-d="-1" aria-label="少一点">−</button><span class="track"><input type="range" id="rr" min="${minTo}" max="${cap}" step="1" value="${raiseVal}"></span><button class="step" data-d="1" aria-label="多一点">+</button></div>
      </div>` : ''}
      <div class="abtns">
        <button id="aFold" class="act fold"><span>弃牌</span></button>
        ${toCall > 0
          ? `<button id="aCall" class="act call ${mp.chips <= toCall ? 'shove' : ''}"><span>${mp.chips <= toCall ? '全下' : '跟注'}</span><small>${fmt(Math.min(toCall, mp.chips))}</small></button>`
          : '<button id="aCheck" class="act call"><span>过牌</span></button>'}
        ${canRaise ? `<button id="aRaise" class="act raise ${raiseVal >= cap ? 'shove' : ''}"><span>${raiseVal >= cap ? '全下' : word}</span><small id="rv">${fmt(raiseVal)}</small></button>` : ''}
      </div>`;
  } else if (v.phase === 'hand' && mp.inHand && !mp.folded && !mp.allin) {
    const toCall = v.currentBet - mp.bet;
    const opts = toCall > 0
      ? [['checkfold', '弃牌'], ['call', `跟注 ${fmt(Math.min(toCall, mp.chips))}`], ['callany', '跟任何注']]
      : [['checkfold', '过牌/弃牌'], ['check', '过牌'], ['callany', '跟任何注']];
    body = `<div class="preacts">${opts.map(([k, l]) => `<button class="pa ${preAct === k ? 'on' : ''}" data-pre="${k}"><i></i>${l}</button>`).join('')}</div>`;
  }
  const extra = [];
  const calm = settled(v);
  // 结算演完（钱落到座位上）才出“发下一手”，免得还在亮牌就被一下跳过
  if (v.isHost && v.phase === 'done' && calm) {
    if (isOver(v)) extra.push('<button id="reset" class="btn primary">再来一局</button>');
    else extra.push(`<button id="dealNow" class="btn primary deal"><span>发下一手</span><i class="fill" style="--d:${ms(doneAt)}"></i></button>`);
  }
  if (calm && mp.chips < v.stack && !(v.phase === 'hand' && mp.inHand)) extra.push(`<button id="rebuy" class="btn">补码到 ${fmt(v.stack)}</button>`);
  if (mp.sitout) extra.push('<button id="back" class="btn">回到牌桌</button>');
  return `<div class="dock ${myTurn ? 'myturn' : ''} ${myTurn && sentSeq === v.actSeq ? 'sent' : ''}">${body}${extra.length ? `<div class="extra">${extra.join('')}</div>` : ''}</div>`;
}

// ---------- 牌桌 ----------
let seenSeq = -1, deadline = 0, timeoutTimer = null, tickTimer = null, autoTimer = null, doneAt = 0, lastBeep = 0;
const AUTO_NEXT = 9000;

function myCardsHtml(v, g) {
  const mp = v.players[v.me];
  if (!mp || !mp.inHand || !mp.hole?.length) return '';
  const res = v.phase === 'done' ? v.result : null;
  const won = res && !res.uncontested && res.pots.some((x) => !x.refund && x.winners.includes(v.me));
  const winCards = res && !res.uncontested ? new Set(won ? res.hands?.[v.me]?.cards || [] : []) : null;
  const p0 = seatPos(g, 0);
  const y = mineY(g);
  let txt = '';
  // 只按已经落到桌上的公共牌算（全下后一条条翻的时候，牌型跟着翻出来的牌走）
  const shownBoard = v.board.filter((_, k) => (tl.board[k] ?? 0) + FACE_UP <= Date.now() + 40);
  if (!mp.folded) {
    if (shownBoard.length) txt = handName(best([...mp.hole, ...shownBoard]).score);
    else {
      // 翻牌前只标口袋对子和同花，杂色两张牌面已经一目了然，不再重复写一遍
      const [a, b] = mp.hole;
      const r = (c) => (c[0] === 'T' ? '10' : c[0]);
      const [h, l] = '23456789TJQKA'.indexOf(a[0]) >= '23456789TJQKA'.indexOf(b[0]) ? [a, b] : [b, a];
      txt = a[0] === b[0] ? `一对 ${r(a)}` : a[1] === b[1] ? `${r(h)}${r(l)} 同花` : '';
    }
  }
  const dealT = (k) => tl.deal + (k * activeCount(v) + order(v, v.me)) * 70;
  return `<div class="mine ${mp.folded ? 'folded' : ''} ${won ? 'won' : ''}" style="left:${g.cx}px;top:${y}px;--fx:0px;--fy:${(g.cy - y).toFixed(0)}px">
    ${mp.hole.map((c, k) => card(c, `deal ${winCards ? (winCards.has(c) ? 'hi' : 'dim') : ''}`, `--d:${ms(dealT(k))};--k:${k}`)).join('')}
    ${txt ? `<span class="strength" style="--d:${ms(dealT(1) + 400)}">${esc(txt)}</span>` : ''}
  </div>`;
}
const activeCount = (v) => v.players.filter((p) => p?.inHand).length;
function order(v, s) {
  let n = 0;
  for (let k = 1; k <= SEATS; k++) { const j = (v.button + k) % SEATS; if (j === s) return n; if (v.players[j]?.inHand) n++; }
  return n;
}

function renderTable(v) {
  plan(v);
  const g = tableGeo(v);
  const me = v.me;
  const res = v.phase === 'done' ? v.result : null;
  const winners = res ? new Set(res.pots.filter((x) => !x.refund).flatMap((x) => x.winners)) : new Set();
  const winCards = res && !res.uncontested ? new Set([...winners].flatMap((i) => res.hands?.[i]?.cards || [])) : null;

  // 新一轮行动：重新计时
  if (v.actSeq !== seenSeq) {
    seenSeq = v.actSeq;
    deadline = v.timer && v.phase === 'hand' ? Date.now() + v.timer * 1000 : 0;
    clearTimeout(timeoutTimer);
    if (room.isHost && deadline) {
      const seq = v.actSeq;
      timeoutTimer = setTimeout(() => room.hostAct({ type: 'timeout', seq }), v.timer * 1000 + 600);
    }
  }

  const board = Array.from({ length: 5 }, (_, k) => {
    const c = v.board[k];
    if (!c) return '<span class="slot"></span>';
    return card(c, `land ${winCards ? (winCards.has(c) ? 'hi' : 'dim') : ''}`, `--d:${ms(tl.board[k] ?? 0)}`);
  }).join('');

  const bets = v.phase === 'hand' ? v.players.map((p, s) => {
    if (!p || !p.bet) return '';
    const b = betPos(g, v, s);
    return `<div class="bet" data-s="${s}" style="left:${b.x.toFixed(1)}px;top:${b.y.toFixed(1)}px">${coinsHtml(p.bet, 6)}<b>${fmt(p.bet)}</b></div>`;
  }).join('') : '';


  const potAmt = v.phase === 'hand' ? v.pot - v.players.reduce((a, p) => a + (p?.bet || 0), 0) : v.pot;
  // 桌心的硬币是已经收进来的；旁边的数是整个底池（含这一轮还摆在各家面前的注）
  const potShown = v.pot > 0 && !(res && res.uncontested);
  let banner = '';
  if (res && !res.uncontested) {
    // 主池一条，边池赢家不同再各加一条
    const rows = [];
    for (const pt of res.pots.filter((x) => !x.refund)) {
      const key = pt.winners.join() + pt.hand;
      if (!rows.some((r) => r.key === key)) rows.push({ key, pt });
    }
    const tag = (i) => (rows.length > 1 ? `<i>${i ? '边池' : '主池'}</i>` : '');
    if (rows.length) banner = `<div class="verdicts">${rows.slice(0, 3).map(({ pt }, i) => `<div class="verdict ${i ? 'side' : ''}" style="--d:${ms(tl.hi + i * 260)}">${tag(i)}<b>${pt.winners.map((w) => esc(v.players[w]?.name || '')).join('、')}</b><span>${esc(pt.hand)}</span></div>`).join('')}</div>`;
  }
  // 终局：只剩一个人有筹码
  let final = '';
  if (isOver(v)) {
    const ch = v.players.findIndex((p) => p && p.chips > 0);
    if (ch >= 0) final = `<div class="final" style="left:${g.cx}px;top:${g.cy}px;--d:${ms(tl.pay + LAND + 500)}"><img class="crown" src="${ART}coin-royal.webp" alt=""><div class="fplate"><b>${esc(v.players[ch].name)}</b><span class="chips"><img src="${ART}coin-gold.webp" alt=""><b>${fmt(v.players[ch].chips)}</b></span></div></div>`;
  }

  const oldDock = prev ? app.querySelector('.dock.myturn:not(.ghost)') : null;
  const sceneCls = ['scene', g.wide ? 'wide' : 'stack', g.small && 'small', g.short && 'short', g.xs && 'xs', v.phase, final && 'over'].filter(Boolean).join(' ');
  app.innerHTML = `
  <div class="${sceneCls}" style="--cx:${g.cx}px;--cy:${g.cy}px;--rx:${g.rx}px;--ry:${g.ry}px;--hi:${ms(tl.hi)};--pay:${ms(tl.pay)};--fin:${ms(tl.pay + LAND + 500)};--sd:${ms(tl.deal)}">
    <div class="table ${g.hz ? '' : 'vert'}"></div>
    <div class="center">
      <div class="pot ${potShown ? '' : 'none'} ${res ? 'paying' : ''}">${potAmt > 0 ? potHtml(potAmt) : ''}${v.pot > 0 ? `<span class="pv"><i>底池</i><b>${fmt(v.pot)}</b></span>` : ''}</div>
      <div class="board">${board}</div>
      ${g.wide ? banner : ''}
    </div>
    ${!g.wide && banner ? `<div class="vwrap" style="left:${g.cx}px;top:${(g.H - g.dock + (g.small ? 22 : 26)).toFixed(0)}px">${banner}</div>` : ''}
    ${bets}
    ${v.players.map((_, s) => seatHtml(v, g, s)).join('')}
    ${myCardsHtml(v, g)}
    ${final}
    ${dockHtml(v)}
  </div>`;

  // 发牌：别人的牌从桌心飞过去
  if (v.phase === 'hand') {
    app.querySelectorAll('.seat .hole').forEach((h) => {
      const seat = h.closest('.seat');
      const s = +seat.dataset.s;
      const fx = g.cx - parseFloat(seat.style.left), fy = g.cy - parseFloat(seat.style.top);
      h.style.setProperty('--fx', fx + 'px'); h.style.setProperty('--fy', fy + 'px');
      h.querySelectorAll('.pc.back').forEach((c, k) => { c.classList.add('deal'); c.style.setProperty('--d', ms(tl.deal + (k * activeCount(v) + order(v, s)) * 70)); });
    });
  }
  countUp();
  dockMotion(v, oldDock);
  if (peeking) app.querySelector('.mine')?.classList.add('peek');
  bind(v);
  if (room.isHost && v.phase === 'done' && settled(v) && v.players.some((p) => p?.bot && p.chips <= 0)) setTimeout(() => room.rebuyBots(), 0);
  effects(v, g);
  runTimers(v);
  maybePreAct(v);
  paintTop(v);
  prev = v;
  // 公共牌翻开、钱落到座位上的时刻再画一次：牌型标签、筹码数、补码 / 终局按钮跟着演出走
  clearTimeout(refreshT);
  const now = Date.now();
  const at = [...tl.board.map((t) => t + FACE_UP), res ? tl.pay + LAND : 0].filter((t) => t > now);
  if (at.length) refreshT = setTimeout(() => {
    if (view !== v || lastScene !== 'table') return;
    if (document.activeElement?.id === 'rr') pending = true; else render();
  }, Math.min(...at) - now + 30);
}
let refreshT = null;
const FACE_UP = 300;
// 行动区：内容换了一种（轮到自己 / 预选 / 发下一手）才做入场；轮到自己的那块点完后留个残影沉下去
let dockKey = '';
function dockMotion(v, oldDock) {
  const d = app.querySelector('.dock');
  if (!d) return;
  const turn = d.classList.contains('myturn');
  const key = turn ? `t${v.actSeq}` : [d.querySelector('.preacts') && `p${v.handNo}`, ...[...d.querySelectorAll('.extra button')].map((b) => b.id + v.handNo)].filter(Boolean).join('|');
  if (key && key !== dockKey && prev) d.classList.add('enter');
  dockKey = key;
  if (oldDock && !turn) {
    oldDock.classList.add('ghost');
    oldDock.classList.remove('enter');
    oldDock.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    $('.scene').appendChild(oldDock);
    const kf = still() ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 16px' }];
    oldDock.animate(kf, { duration: 200, delay: 60, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'both' }).onfinish = () => oldDock.remove();
  }
}
// 铭牌上的筹码数变多（赢钱落地、补码）时从旧数滚到新数，金色闪一下
const shownChips = {};
let shownPot = 0;
function countUp() {
  const pv = app.querySelector('.pot .pv b');
  const pot = view?.pot || 0;
  if (pv && prev && pot > shownPot && view.handNo === prev.handNo) rollNum(pv, shownPot, pot, 260);
  shownPot = pot;
  app.querySelectorAll('.seat[data-s] .chips b[data-n]').forEach((b) => {
    const s = +b.closest('.seat').dataset.s, n = +b.dataset.n, was = shownChips[s];
    shownChips[s] = n;
    if (!prev || was == null || n <= was) return;
    b.closest('.chips').classList.add('up');
    const t0 = performance.now(), d = 700;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / d);
      b.textContent = fmt(Math.round(was + (n - was) * (1 - (1 - k) ** 3)));
      if (k < 1 && b.isConnected) requestAnimationFrame(step);
    };
    b.textContent = fmt(was);
    requestAnimationFrame(step);
  });
} // 公共牌落下后大约这么久翻到正面

function bind(v) {
  const me = v.me, mp = v.players[me];
  const go = (a) => { sfx.press(); room.send(a); };
  const act = (a, btn) => {
    if (sentSeq === v.actSeq) return;
    const seq = sentSeq = v.actSeq;
    btn?.classList.add('picked');
    app.querySelector('.dock')?.classList.add('sent');
    go(a);
    // 消息丢了也别把人锁死：4 秒还没回音就放开
    setTimeout(() => { if (sentSeq === seq) { sentSeq = -1; app.querySelector('.dock')?.classList.remove('sent'); } }, 4000);
  };
  $('#aFold')?.addEventListener('click', (e) => act({ type: 'fold' }, e.currentTarget));
  $('#aCheck')?.addEventListener('click', (e) => act({ type: 'check' }, e.currentTarget));
  $('#aCall')?.addEventListener('click', (e) => act({ type: 'call' }, e.currentTarget));
  if (mp && $('#aRaise')) {
    const { cap, minTo } = sizing(v, mp);
    let rollA = null;
    const setR = (x, quiet) => {
      const was = raiseVal;
      raiseVal = Math.max(minTo, Math.min(cap, Math.round(+x || 0)));
      // 金额变了：数字从变化的方向滚进来（加往上、减往下）
      if (raiseVal !== was && $('#rv')) {
        rollA?.cancel();
        const up = raiseVal > was;
        rollA = $('#rv').animate(still() ? [{ opacity: .4 }, { opacity: 1 }] : [{ translate: `0 ${up ? 9 : -9}px`, opacity: .3 }, { translate: '0 0', opacity: 1 }], { duration: 140, easing: 'cubic-bezier(.2,.8,.3,1)' });
      }
      $('#rr').value = raiseVal;
      $('#rr').style.setProperty('--p', ((raiseVal - minTo) / Math.max(1, cap - minTo) * 100).toFixed(1) + '%');
      $('#aRaise span').textContent = raiseVal >= cap ? '全下' : (v.currentBet ? '加注到' : '下注');
      $('#aRaise').classList.toggle('shove', raiseVal >= cap);
      $('#rv').textContent = fmt(raiseVal);
      app.querySelectorAll('.pre').forEach((b) => b.classList.toggle('on', +b.dataset.to === raiseVal));
      if (!quiet) sfx.tick();
    };
    setR(raiseVal, true);
    // 拖滑杆按小盲的整数倍走，推到头就是全下；数变一次轻响一下（限频，不连成一串）
    const unit = v.sb || 1;
    let lastTick = 0;
    $('#rr').oninput = (e) => {
      const x = +e.target.value, was = raiseVal;
      setR(x >= cap ? cap : Math.round(x / unit) * unit, true);
      if (raiseVal !== was && performance.now() - lastTick > 55) { lastTick = performance.now(); sfx.tick(); }
    };
    $('#rr').onchange = () => sfx.coins(1);
    app.querySelectorAll('.pre').forEach((b) => b.onclick = () => setR(b.dataset.to));
    // 加减钮：按一下走一个大盲，按住不放连续走
    app.querySelectorAll('.step').forEach((b) => {
      const d = +b.dataset.d;
      let rep = null;
      const stop = () => { clearTimeout(rep); rep = null; };
      const once = () => { const was = raiseVal; setR(raiseVal + d * v.bb); return raiseVal !== was; };
      b.onpointerdown = (e) => {
        if (e.button) return;
        try { b.setPointerCapture(e.pointerId); } catch {}
        once();
        const loop = (t) => { rep = setTimeout(() => { if (b.isConnected && once()) loop(70); else stop(); }, t); };
        loop(380);
      };
      b.onpointerup = b.onpointercancel = b.onlostpointercapture = stop;
      b.onclick = (e) => { if (e.detail === 0) setR(raiseVal + d * v.bb); };
    });
    $('#aRaise').onclick = (e) => act(raiseVal >= cap ? { type: 'allin' } : { type: 'raise', to: raiseVal }, e.currentTarget);
  }
  app.querySelectorAll('[data-pre]').forEach((b) => b.onclick = () => {
    const k = b.dataset.pre;
    preAct = preAct === k ? null : k;
    preBet = v.currentBet;
    sfx.tick();
    render();
    app.querySelector(`[data-pre="${k}"]`)?.classList.add('pop');
  });
  $('#rebuy')?.addEventListener('click', () => go({ type: 'rebuy' }));
  $('#reset')?.addEventListener('click', () => go({ type: 'reset' }));
  $('#back')?.addEventListener('click', () => go({ type: 'sitout', on: false }));
  $('#dealNow')?.addEventListener('click', () => { clearTimeout(autoTimer); autoTimer = null; room.rebuyBots(); go({ type: 'start' }); });
  app.querySelectorAll('.act, .btn, .pre, .pa, .chair').forEach((b) => b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') sfx.hover(); }));
  // 空座：自己换过去，房主还能请机器人
  app.querySelectorAll('[data-empty]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); seatMenu(b, +b.dataset.empty, v); });
  // 道具：点别人的头像；点自己的请全桌喝咖啡
  app.querySelectorAll('.seat[data-s]:not(.empty)').forEach((el) => {
    const s = +el.dataset.s;
    const av = el.querySelector('.ava');
    av.onclick = (e) => { e.stopPropagation(); openPropMenu(av, (k) => sendFx(k === 'coffee' ? -1 : s, k), s === me ? 'all' : ''); };
  });
}

let menuEl = null;
// 收起空座菜单：缩回去再拿掉
function closeMenu() {
  const m = menuEl;
  if (!m) return;
  menuEl = null;
  m.style.pointerEvents = 'none';
  const kf = still() ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.9)' }];
  m.animate(kf, { duration: 120, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).onfinish = () => m.remove();
}
function seatMenu(anchor, s, v) {
  closePropMenu(); closeMenu();
  const mp = v.players[v.me];
  const items = [];
  if (!(v.phase === 'hand' && mp?.inHand)) items.push(['move', '坐这里']);
  if (v.isHost) items.push(['bot', '加机器人']);
  if (!items.length) return;
  menuEl = document.createElement('div');
  menuEl.className = 'smenu';
  menuEl.innerHTML = items.map(([k, l]) => `<button data-k="${k}">${l}</button>`).join('');
  document.body.appendChild(menuEl);
  const r = anchor.getBoundingClientRect();
  menuEl.style.left = Math.max(8, Math.min(innerWidth - menuEl.offsetWidth - 8, r.left + r.width / 2 - menuEl.offsetWidth / 2)) + 'px';
  const top = Math.min(innerHeight - menuEl.offsetHeight - 8, r.bottom + 6);
  menuEl.style.top = top + 'px';
  menuEl.classList.toggle('above', top < r.bottom);
  menuEl.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    closeMenu();
    sfx.seal();
    if (b.dataset.k === 'move') room.send({ type: 'move', seat: s }); else room.addBot(s);
  };
  const mine = menuEl;
  setTimeout(() => document.addEventListener('pointerdown', (e) => { if (menuEl === mine && !mine.contains(e.target)) closeMenu(); }, { once: true }), 0);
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
  if (a) setTimeout(() => room.send(a), 300);
}

// ---------- 状态变化 → 飞硬币、气泡、音效 ----------
const seatEl = (s) => app.querySelector(`.seat[data-s="${s}"] .ava`);
const potPt = () => mid($('.pot'));
function effects(v, g) {
  const p0 = prev;
  const now = Date.now();
  if (!p0) return;
  const same = p0.handNo === v.handNo;
  if (!same && v.phase === 'hand') {
    sfx.deal(Math.min(18, activeCount(v) * 2));
    if (v.me >= 0 && v.players[v.me]?.inHand) setTimeout(() => sfx.flip(), 500);
  }
  // 每个座位的动作
  v.players.forEach((p, s) => {
    const q = p0.players[s];
    if (!p || !q || !p.inHand) return;
    const at = seatEl(s) && mid(seatEl(s));
    if (!at) return;
    const up = seatEl(s).closest('.seat').classList.contains('up');
    // 自己的气泡放在头像右侧，不压自己的底牌和牌型
    const sayAt = s === v.me ? { x: at.x + (g.small ? 64 : 92), y: at.y - 8 } : { x: at.x, y: up ? at.y + (g.small ? 84 : 64) : at.y - (g.small ? 40 : 50) };
    if (!same) {
      if (p.bet && v.phase === 'hand') { const b = app.querySelector(`.bet[data-s="${s}"]`); if (b) landIn(b, flyCoins(at, mid(b), p.bet, 250) - 120); }
      return;
    }
    if (p.folded && !q.folded) {
      bubble(sayAt, '弃牌', 'fold'); sfx.fold();
      if (s !== v.me) { flyBack(at, { x: g.cx, y: g.cy }, 0, -10); flyBack(at, { x: g.cx, y: g.cy }, 60, 12); }
      else {
        // 自己弃牌：两张牌背从手上飞回桌心，原处的牌压暗沉下去
        const m = app.querySelector('.mine');
        m?.classList.add('fresh');
        m?.querySelectorAll('.pc').forEach((c, k) => flyBack(mid(c), { x: g.cx, y: g.cy }, k * 50, k ? 7 : -7, c.offsetWidth));
      }
    } else if (p.bet > q.bet) {
      const b = app.querySelector(`.bet[data-s="${s}"]`);
      if (b) { const end = flyCoins(at, mid(b), p.bet - q.bet); if (q.bet) bump(b, end - 160); else landIn(b, end - 140); }
      setTimeout(() => (p.allin ? sfx.shove() : sfx.coins(3)), 220);
      const word = p.allin ? '全下' : p.last === '加注' ? `加注 ${fmt(p.bet)}` : p.last === '下注' ? `下注 ${fmt(p.bet)}` : '跟注';
      bubble(sayAt, word, p.allin ? 'allin' : '');
    } else if (p.last === '过牌' && q.last !== '过牌' && v.phase === 'hand') {
      bubble(sayAt, '过牌', 'check'); sfx.knock();
    }
    // 别人全下后被动亮牌
    if (v.runout && s !== v.me && p.hole?.length && q.hole === null) tl.reveal[s] = now + 200;
  });
  // 一条街打完（或这手结束）：下注收进底池
  if (same) {
    // 没人跟的那截（引擎当场退回、从 total 里扣掉了）飞回自己座位，其余的收进底池
    const back = (s) => { const q = p0.players[s], p = v.players[s]; return q && p ? Math.max(0, q.total - p.total) : 0; };
    const moved = p0.players.map((q, s) => (q?.bet && (!v.players[s] || v.players[s].bet === 0 || v.phase === 'done') ? { s, amt: q.bet - Math.min(q.bet, back(s)), ret: Math.min(q.bet, back(s)) } : null)).filter(Boolean);
    if (moved.length && (p0.street !== v.street || v.phase === 'done')) {
      const to = potPt();
      const r = $('.scene').getBoundingClientRect();
      let first = Infinity;
      moved.forEach(({ s, amt, ret }) => {
        const b = betPos(g, v, s);
        const from = { x: r.left + b.x, y: r.top + b.y };
        if (amt > 0) first = Math.min(first, flyCoins(from, to, amt, 0, 3));
        if (ret > 0 && seatEl(s)) flyCoins(from, mid(seatEl(s)), ret, 120, 3);
      });
      // 硬币落进底池那一下，桌心的硬币堆弹一下
      if (first < Infinity) bump($('.pot .pile'), first - 140, 1.16);
      setTimeout(() => sfx.coins(4), 380);
    }
    // 新翻开的公共牌
    for (let k = p0.board.length; k < v.board.length; k++) setTimeout(() => sfx.card(), Math.max(0, tl.board[k] - now) + 60);
  }
  // 结算：亮牌声、赢家闪光、钱推过去
  if (v.phase === 'done' && p0.phase === 'hand' && v.result && tl.paid !== v.handNo) {
    tl.paid = v.handNo;
    Object.values(tl.reveal).forEach((t) => { if (t) setTimeout(() => sfx.flip(), Math.max(0, t - now)); });
    setTimeout(() => {
      const from = potPt();
      const landed = {};
      v.result.pots.forEach((pt) => pt.winners.forEach((s) => {
        const el = seatEl(s);
        if (!el) return;
        const to = mid(el);
        const end = flyCoins(from, to, pt.amount / pt.winners.length, 0);
        landed[s] = Math.max(landed[s] || 0, end);
        // 第一枚硬币落到头像上时，头像接住似的弹一下
        bump(el, Math.max(0, end - 420), 1.1);
        if (!pt.refund) sparkle(to, 14, end - 150);
      }));
      // 飘出来的数字是这手的净赢：分到的钱减去这手自己投进去的；没赚到的不飘
      const pay = payout(v);
      Object.keys(landed).forEach((k) => {
        const s = +k, el = seatEl(s), net = (pay[s] || 0) - (v.players[s]?.total || 0);
        if (!el || net <= 0) return;
        const to = mid(el);
        const up = el.closest('.seat')?.classList.contains('up');
        const at = s === v.me ? { x: to.x + (g.small ? 62 : 84), y: to.y - 4 } : { x: to.x, y: up ? to.y + 70 : to.y - 30 };
        gain(at, net, landed[s] - 200);
      });
      sfx.pour(12);
      if (!v.result.uncontested) setTimeout(() => sfx.win(), 200);
    }, Math.max(0, tl.pay - now));
    // 终局牌匾落下时一段号角
    if (isOver(v)) setTimeout(() => sfx.fanfare(), Math.max(0, tl.pay + LAND + 500 - now));
  }
}

// ---------- 行动计时（烧短的蜡烛）+ 自动发下一手 ----------
function runTimers(v) {
  clearInterval(tickTimer);
  if (v.phase === 'done') {
    if (!doneAt || prev?.phase !== 'done' || prev?.handNo !== v.handNo) doneAt = Math.max(Date.now(), tl.pay) + 600;
    if (room.isHost && !autoTimer) {
      autoTimer = setTimeout(() => {
        autoTimer = null;
        const st = room.state;
        room.rebuyBots();
        if (st && st.phase === 'done' && st.players.filter((p) => p && p.chips > 0 && p.online !== false && !p.sitout).length >= MIN_P) room.hostAct({ type: 'start' });
      }, Math.max(0, doneAt - Date.now()) + AUTO_NEXT);
    }
  } else {
    doneAt = 0;
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
  }
  const tick = () => {
    const c = app.querySelector('.seat.turn .candle'), ring = app.querySelector('.seat.turn .ring');
    if (!c || !deadline) return;
    const left = Math.max(0, deadline - Date.now());
    const p = (left / (v.timer * 1000)).toFixed(3);
    for (const el of [c, ring]) { if (!el) continue; el.style.setProperty('--p', p); el.classList.toggle('hurry', left < 6000); }
    if (v.turn === v.me && left < 6000 && left > 0) {
      const sec = Math.ceil(left / 1000);
      if (sec !== lastBeep) { lastBeep = sec; sfx.tick(); }
    }
  };
  tick();
  tickTimer = setInterval(tick, 150);
  if (v.phase === 'hand' && v.turn === v.me && (!prev || prev.turn !== v.me || prev.actSeq !== v.actSeq) && prev) {
    setTimeout(() => sfx.bell(), Math.max(0, tl.lastBoard - Date.now()));
    if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(60);
  }
}

// ---------- 道具 ----------
let lastFx = 0;
function sendFx(s, k) {
  if (Date.now() - lastFx < 1500) return toast('慢点扔');
  lastFx = Date.now();
  room.fx(s, k);
}
function onFx(m) {
  const av = (s) => app.querySelector(`.seat[data-s="${s}"] .ava`);
  const toEls = (m.to === -1 ? (view?.players || []).map((p, s) => (p && s !== m.from ? s : -1)).filter((s) => s >= 0) : [m.to]).map(av).filter(Boolean);
  playProp({ kind: m.kind, fromEl: av(m.from), toEls, sceneEl: $('.scene'), fromName: view?.players[m.from]?.name || '' });
}

// ---------- 顶栏、名册 ----------
function paintTop(v) {
  const mp = v.players[v.me];
  const on = !!mp && v.phase !== 'lobby';
  $('#tbChips').classList.toggle('hidden', !on);
  $('#tbBlinds').classList.toggle('hidden', !on);
  if (on) {
    $('#tbChips b').textContent = fmt(chipsOf(v, v.me));
    $('#tbBlinds b').textContent = `${v.sb}/${v.bb}`;
  }
  $('#tbMid').textContent = on && v.handNo ? `第 ${v.handNo} 手` : '';
}
let rosterPop = '';
function paintRoster() {
  const v = view;
  if (!v) return;
  const mp = v.players[v.me];
  const rows = v.players.map((p, s) => p && { p, s, c: chipsOf(v, s), net: chipsOf(v, s) + (v.phase === 'hand' && p.inHand ? p.total : 0) - p.buyin })
    .filter(Boolean).sort((a, b) => b.net - a.net)
    .map(({ p, s, c, net }) => `<tr class="${p.online ? '' : 'off'}"><td><div class="who"><span class="av">${avImg(p)}</span><span class="wn">${esc(p.name)}</span>${s === v.me ? '<small>你</small>' : ''}${p.bot ? '<small>机器人</small>' : ''}</div></td><td class="n">${fmt(c)}</td><td class="n ${net > 0 ? 'up' : net < 0 ? 'down' : ''}">${net > 0 ? '+' : ''}${fmt(net)}</td><td>${v.isHost && p.bot ? `<button class="kick" data-id="${s}">离席</button>` : ''}</td></tr>`).join('');
  $('#rosterBody').innerHTML = `
    <table class="score"><tr><th></th><th>筹码</th><th>输赢</th><th></th></tr>${rows}</table>
    ${mp ? `<div class="toggles">
      <label class="tg"><input type="checkbox" id="optAway" ${mp.sitout ? 'checked' : ''}><i></i>暂离</label>
      <label class="tg"><input type="checkbox" id="opt4c" ${fourColor ? 'checked' : ''}><i></i>四色牌</label>
    </div>` : ''}
    ${v.isHost ? `<div class="cfg">
      <div class="cfgrow"><span>盲注</span><div class="seg" data-k="bb">${BLINDS.map(([x, y]) => `<button class="${y === v.bb ? 'on' : ''}" data-v="${y}">${x}/${y}</button>`).join('')}</div></div>
      <div class="cfgrow"><span>行动时间</span><div class="seg" data-k="timer">${TIMERS.map((t) => `<button class="${t === v.timer ? 'on' : ''}" data-v="${t}">${t ? `${t} 秒` : '不限'}</button>`).join('')}</div></div>
    </div>` : ''}
    <h3>牌局记录</h3>
    <ol class="plog">${v.log.slice().reverse().map((l) => `<li class="${l.kind}">${esc(l.text).replace(/\d{4,}/g, (n) => fmt(+n))}</li>`).join('')}</ol>`;
  $('#rosterBody').querySelectorAll('.kick').forEach((b) => b.onclick = () => { sfx.seal(); room.kickBot(room.state.players[+b.dataset.id]?.id); setTimeout(paintRoster, 50); });
  $('#rosterBody').querySelectorAll('.seg button').forEach((b) => b.onclick = () => {
    sfx.tick();
    room.send({ type: 'config', stack: v.stack, bb: v.bb, timer: v.timer, [b.parentElement.dataset.k]: +b.dataset.v });
    setTimeout(paintRoster, 80);
  });
  if (rosterPop) { document.querySelector(`#${rosterPop} + i`)?.classList.add('pop'); rosterPop = ''; }
  $('#optAway')?.addEventListener('change', (e) => { rosterPop = 'optAway'; room.send({ type: 'sitout', on: e.target.checked }); });
  $('#opt4c')?.addEventListener('change', (e) => { rosterPop = 'opt4c'; fourColor = e.target.checked; localStorage.setItem('holdem-4c', fourColor ? '1' : '0'); render(); });
}

// 大厅 ↔ 牌桌、等待 → 大厅这类整屏换场景时走视图过渡；同一场景内的更新直接画
let lastScene = '';
function render() {
  if (!view) return;
  const scene = view.me < 0 ? 'out' : view.phase === 'lobby' ? 'lobby' : 'table';
  if (lastScene && scene !== lastScene && !render.inSwap) { lastScene = scene; swapIn(paint); return; }
  lastScene = scene;
  paint();
}
function paint() {
  $('#roomTag').textContent = view.room;
  const lobby = view.phase === 'lobby';
  $('#roomTag').classList.toggle('hidden', lobby);
  $('#btnInvite').classList.toggle('hidden', lobby);
  $('#btnRoster').classList.remove('hidden');
  document.body.classList.toggle('ingame', !lobby && view.me >= 0);
  if (view.me < 0) { app.innerHTML = '<section class="panel entry"><h1>你不在这桌</h1><a class="btn" href="./">换一桌</a></section>'; return; }
  if (lobby) { paintTop(view); renderLobby(view); prev = view; return; }
  renderTable(view);
  if ($('#roster').open) paintRoster();
}
let resizeT = null;
// 改窗口大小只重排，不补演动画（prev 置空 = 当成刷新进来）
addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { if (view && view.phase !== 'lobby' && view.me >= 0) { prev = null; renderTable(view); } }, 120); });

let pending = false;
// 进房间不整页重载：只改地址栏，在页面里换场景（浏览器后退时再整页回去）
function enterRoom(code) {
  history.pushState(null, '', `?room=${encodeURIComponent(code)}${AS ? `&as=${encodeURIComponent(AS)}` : ''}`);
  ROOM = code;
  // 回调里不能等联机（视图过渡会冻在旧画面上）：房主的大厅在 start() 第一次等待之前就画好了
  swapIn(() => { if (getName()) start(); else renderNameGate(); });
}
addEventListener('popstate', () => location.reload());
function sceneSwap(update) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduced || document.documentElement.classList.contains('door-shut')) { update(); return; }
  document.documentElement.classList.add('vt-scene');
  const t = document.startViewTransition(update);
  t.finished.finally(() => document.documentElement.classList.remove('vt-scene'));
}
const swapIn = (fn) => sceneSwap(() => { render.inSwap = true; try { fn(); } finally { render.inSwap = false; } });

function start() {
  lastScene = 'wait';
  rememberRoom('holdem', ROOM, !AS && !!localStorage.getItem(`${PREFIX}-host-${ROOM}`));
  joinParty({ game: 'holdem', room: ROOM, isHost: !!(AS ? sessionStorage : localStorage).getItem(`${PREFIX}-host-${ROOM}`) });
  app.innerHTML = '<div class="wait"><img src="../../assets/council/seal.webp" alt=""></div>';
  room = runTable({
    prefix: PREFIX, room: ROOM, me: ME, ident,
    onApi: (a) => { room = a; },
    busyUntil: () => tl.busy,
    onView(v) {
      view = v;
      if (document.activeElement?.id === 'rr' && v.turn === prev?.turn && v.actSeq === prev?.actSeq) { pending = true; return; }
      render();
    },
    onStatus: setStatus,
    onFx,
    onError(t) { toast(t); if (sentSeq >= 0) { sentSeq = -1; app.querySelector('.dock')?.classList.remove('sent'); } },
    onFatal(t) { app.innerHTML = `<section class="panel entry"><h1>进不去</h1><p class="sub">${esc(t)}</p><a class="btn" href="./">换一桌</a></section>`; },
  });
}
document.addEventListener('pointerup', () => { if (pending) { pending = false; setTimeout(render, 0); } });

if (!ROOM) { renderHome(); setTimeout(warmNet, 2500); }
else if (!getName()) renderNameGate();
else start();
