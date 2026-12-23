// 德州扑克（无限注）· 规则引擎，只在房主浏览器里运行
// 桌子固定 9 个座位：players[座位号] 为玩家或 null，座位号就是下标，有人进出也不会错位。

export const SEATS = 9, MIN_P = 2;
export const STACKS = [500, 1000, 2000, 5000];
export const BLINDS = [[5, 10], [10, 20], [25, 50], [50, 100]];
export const TIMERS = [0, 20, 30, 60];
const RANKS = '23456789TJQKA';
const SUITS = 'shdc';
export const STREETS = ['翻牌前', '翻牌', '转牌', '河牌'];

function shuffle(a) {
  const r = new Uint32Array(a.length);
  crypto.getRandomValues(r);
  for (let i = a.length - 1; i > 0; i--) {
    const j = r[i] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const newDeck = () => shuffle([...RANKS].flatMap((r) => [...SUITS].map((s) => r + s)));
const rv = (c) => RANKS.indexOf(c[0]) + 2;
const RN = { 14: 'A', 13: 'K', 12: 'Q', 11: 'J', 10: '10' };
const rn = (v) => RN[v] || String(v);
const SYM = { s: '♠', h: '♥', d: '♦', c: '♣' };
export const pretty = (c) => (c[0] === 'T' ? '10' : c[0]) + SYM[c[1]];

// ---------- 牌型 ----------
function eval5(cs) {
  const rs = cs.map(rv).sort((a, b) => b - a);
  const flush = cs.every((c) => c[1] === cs[0][1]);
  const cnt = new Map();
  rs.forEach((r) => cnt.set(r, (cnt.get(r) || 0) + 1));
  const g = [...cnt].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const u = [...new Set(rs)];
  let sh = 0;
  if (u.length === 5) {
    if (u[0] - u[4] === 4) sh = u[0];
    else if (u[0] === 14 && u[1] === 5) sh = 5;
  }
  if (sh && flush) return [8, sh];
  if (g[0][1] === 4) return [7, g[0][0], g[1][0]];
  if (g[0][1] === 3 && g[1][1] === 2) return [6, g[0][0], g[1][0]];
  if (flush) return [5, ...rs];
  if (sh) return [4, sh];
  if (g[0][1] === 3) return [3, ...g.map((x) => x[0])];
  if (g[0][1] === 2 && g[1][1] === 2) return [2, ...g.map((x) => x[0])];
  if (g[0][1] === 2) return [1, ...g.map((x) => x[0])];
  return [0, ...rs];
}
export function cmp(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] || 0) - (b[i] || 0);
    if (d) return d;
  }
  return 0;
}
function combos(arr, k, from = 0, cur = [], out = []) {
  if (cur.length === k) { out.push(cur.slice()); return out; }
  for (let i = from; i < arr.length; i++) { cur.push(arr[i]); combos(arr, k, i + 1, cur, out); cur.pop(); }
  return out;
}
export function best(cards) {
  let top = null, five = null;
  for (const c of combos(cards, Math.min(5, cards.length))) {
    const s = c.length === 5 ? eval5(c) : partial(c);
    if (!top || cmp(s, top) > 0) { top = s; five = c; }
  }
  return { score: top, cards: five };
}
// 不足 5 张（翻牌前）只看对子 / 高牌
function partial(cs) {
  const rs = cs.map(rv).sort((a, b) => b - a);
  return rs[0] === rs[1] ? [1, rs[0]] : [0, ...rs];
}
export function handName(s) {
  switch (s[0]) {
    case 8: return s[1] === 14 ? '皇家同花顺' : `同花顺（${rn(s[1])} 高）`;
    case 7: return `四条 ${rn(s[1])}`;
    case 6: return `葫芦（${rn(s[1])} 带 ${rn(s[2])}）`;
    case 5: return `同花（${rn(s[1])} 高）`;
    case 4: return `顺子（${rn(s[1])} 高）`;
    case 3: return `三条 ${rn(s[1])}`;
    case 2: return `两对 ${rn(s[1])} 和 ${rn(s[2])}`;
    case 1: return `一对 ${rn(s[1])}`;
    default: return `高牌 ${rn(s[1])}`;
  }
}

// ---------- 状态 ----------
export function newGame(room, hostId) {
  return {
    room, hostId, phase: 'lobby', stack: 1000, sb: 10, bb: 20, timer: 30,
    players: Array(SEATS).fill(null), button: -1, deck: [], board: [], street: 0,
    turn: -1, currentBet: 0, minRaise: 0, handNo: 0, runout: false, actSeq: 0,
    result: null, log: [], seq: 0, ev: null, evk: 0,
  };
}
const seats = (st) => st.players.filter(Boolean);
const idx = (st, pid) => st.players.findIndex((p) => p && p.id === pid);
const log = (st, text, kind = '') => {
  st.log.push({ text, kind, k: ++st.seq });
  if (st.log.length > 150) st.log.splice(0, st.log.length - 150);
};
// 最近一步发生了什么，给前端演动画用：hand 开局 / act 有人行动 / rebuy 补码 / sit 暂离。back = 当场退回的那截
const evt = (st, type, extra = {}) => { st.ev = { k: st.evk = (st.evk || 0) + 1, type, ...extra }; };
const live = (p) => !!p && p.inHand && !p.folded;
const canAct = (p) => live(p) && !p.allin;
function nextFrom(st, i, ok) {
  for (let k = 1; k <= SEATS; k++) {
    const j = (i + k + SEATS) % SEATS;
    const p = st.players[j];
    if (p && ok(p)) return j;
  }
  return -1;
}
function put(st, p, amt) {
  amt = Math.min(amt, p.chips);
  p.chips -= amt; p.bet += amt; p.total += amt;
  if (p.chips === 0) p.allin = true;
  return amt;
}
function setTurn(st, i) { st.turn = i; st.actSeq += 1; }

const ready = (p) => p.chips > 0 && p.online !== false && !p.sitout;

function startHand(st) {
  const sitting = seats(st).filter(ready);
  if (sitting.length < MIN_P) return '至少要 2 个有筹码、在座的玩家';
  for (const p of seats(st)) {
    p.inHand = ready(p);
    p.hole = []; p.bet = 0; p.total = 0; p.folded = false; p.allin = false; p.acted = false; p.last = '';
  }
  st.handNo += 1;
  st.button = st.button < 0
    ? st.players.indexOf(sitting[Math.floor(Math.random() * sitting.length)])
    : nextFrom(st, st.button, (p) => p.inHand);
  st.deck = newDeck();
  st.board = []; st.street = 0; st.runout = false; st.result = null;
  for (let r = 0; r < 2; r++) {
    let j = st.button;
    for (let k = 0; k < sitting.length; k++) { j = nextFrom(st, j, (p) => p.inHand); st.players[j].hole.push(st.deck.pop()); }
  }
  const heads = sitting.length === 2;
  const sbI = heads ? st.button : nextFrom(st, st.button, (p) => p.inHand);
  const bbI = nextFrom(st, sbI, (p) => p.inHand);
  put(st, st.players[sbI], st.sb); st.players[sbI].last = '小盲';
  put(st, st.players[bbI], st.bb); st.players[bbI].last = '大盲';
  st.sbI = sbI; st.bbI = bbI;
  st.currentBet = st.bb; st.minRaise = st.bb;
  st.phase = 'hand';
  log(st, `第 ${st.handNo} 手 · 庄位 ${st.players[st.button].name} · 盲注 ${st.sb}/${st.bb}`, 'sys');
  evt(st, 'hand');
  st.turn = bbI;
  advance(st);
  return null;
}

// 一轮下注结束：下得最多的人比第二多的多出来的那截没人跟，当场退回
function returnUncalled(st) {
  const ps = seats(st).filter((p) => p.inHand);
  if (ps.length < 2) return;
  const bets = ps.map((p) => p.bet).sort((a, b) => b - a);
  const x = bets[0] - bets[1];
  if (x <= 0) return;
  const p = ps.find((q) => q.bet === bets[0]);
  p.bet -= x; p.total -= x; p.chips += x;
  if (p.chips > 0) p.allin = false;
  if (st.ev) st.ev.back = { who: st.players.indexOf(p), x };
  log(st, `退回 ${x} 给 ${p.name}`, 'sys');
}

function endUncontested(st) {
  const w = st.players.findIndex(live);
  const p = st.players[w];
  returnUncalled(st);
  const pot = seats(st).reduce((s, q) => s + (q.inHand ? q.total : 0), 0);
  p.chips += pot;
  st.result = { pots: [{ amount: pot, winners: [w], hand: '' }], shown: [], uncontested: true };
  log(st, `${p.name} 收下底池 ${pot}`, 'win');
  finish(st);
}

function showdown(st) {
  const ps = st.players;
  const shown = ps.map((p, i) => (live(p) ? i : -1)).filter((i) => i >= 0);
  const score = {};
  for (const i of shown) score[i] = best([...ps[i].hole, ...st.board]);
  const levels = [...new Set(seats(st).filter((p) => p.inHand && p.total > 0).map((p) => p.total))].sort((a, b) => a - b);
  const pots = [];
  let prev = 0;
  for (const lv of levels) {
    const part = (p) => (p.inHand ? Math.max(0, Math.min(p.total, lv) - prev) : 0);
    const amount = seats(st).reduce((s, p) => s + part(p), 0);
    const elig = shown.filter((i) => ps[i].total >= lv);
    // 这一层里不是参与者（弃了牌的人）投进来的钱
    const others = seats(st).reduce((s, p) => s + (elig.includes(ps.indexOf(p)) ? 0 : part(p)), 0);
    prev = lv;
    if (!amount) continue;
    if (!elig.length) { if (pots.length) { pots.at(-1).amount += amount; pots.at(-1).others += amount; } continue; }
    const last = pots.at(-1);
    // 同一批人争的钱并成一个池；只剩一个人时，赢来的和退回的分开
    if (last && last.elig.join() === elig.join() && (elig.length > 1 || (last.others > 0) === (others > 0))) { last.amount += amount; last.others += others; continue; }
    pots.push({ amount, elig, others });
  }
  const out = [];
  let k = 0;
  const sides = pots.filter((pt) => pt.elig.length > 1 || pt.others > 0).length - 1;
  const NUM = '一二三四五六七八';
  for (const pt of pots) {
    // 只有自己下、没人跟得起的那一截：原样退回
    if (pt.elig.length === 1 && pt.others === 0) {
      ps[pt.elig[0]].chips += pt.amount;
      out.push({ amount: pt.amount, winners: pt.elig, hand: '', refund: true });
      continue;
    }
    let top = null, win = [];
    for (const i of pt.elig) {
      const c = top ? cmp(score[i].score, top) : 1;
      if (c > 0) { top = score[i].score; win = [i]; } else if (c === 0) win.push(i);
    }
    // 平分；零头给庄位左手边第一位赢家
    const share = Math.floor(pt.amount / win.length);
    let odd = pt.amount - share * win.length;
    const order = [];
    for (let n = 1; n <= SEATS; n++) { const j = (st.button + n) % SEATS; if (win.includes(j)) order.push(j); }
    for (const i of order) { ps[i].chips += share + (odd > 0 ? 1 : 0); odd--; }
    const name = handName(top);
    out.push({ amount: pt.amount, winners: win, hand: name, side: k > 0 });
    const label = k === 0 ? (sides > 0 ? '主池' : '底池') : sides > 1 ? `边池${NUM[k - 1] || k}` : '边池';
    log(st, `${win.map((i) => ps[i].name).join('、')} ${win.length > 1 ? '平分' : '赢下'}${label} ${pt.amount}（${name}）`, 'win');
    k++;
  }
  st.result = {
    pots: out, shown,
    hands: Object.fromEntries(shown.map((i) => [i, { name: handName(score[i].score), cards: score[i].cards }])),
  };
  finish(st);
}

function finish(st) {
  st.phase = 'done';
  st.turn = -1;
  st.actSeq += 1;
  for (const p of seats(st)) if (p.inHand && p.chips === 0) log(st, `${p.name} 出局`, 'sys');
}

function dealStreet(st) {
  st.deck.pop(); // 烧一张
  const n = st.street === 1 ? 3 : 1;
  for (let k = 0; k < n; k++) st.board.push(st.deck.pop());
  log(st, `${STREETS[st.street]} ${st.board.slice(-n).map(pretty).join(' ')}`, 'board');
}

// 一个动作之后推进：轮到谁 / 进入下一条街 / 摊牌
function advance(st) {
  const ps = st.players;
  if (ps.filter(live).length === 1) return endUncontested(st);
  let from = st.turn;
  for (;;) {
    const actors = ps.filter(canAct);
    const pending = actors.filter((p) => !p.acted || p.bet < st.currentBet);
    const done = !pending.length || (actors.length <= 1 && actors.every((p) => p.bet >= st.currentBet));
    if (!done) {
      setTurn(st, nextFrom(st, from, (p) => canAct(p) && (!p.acted || p.bet < st.currentBet)));
      return;
    }
    returnUncalled(st);
    for (const p of seats(st)) { p.bet = 0; p.acted = false; }
    st.currentBet = 0; st.minRaise = st.bb;
    if (st.street === 3) return showdown(st);
    st.street += 1;
    if (actors.length <= 1) st.runout = true;
    dealStreet(st);
    for (const p of seats(st)) if (live(p) && !p.allin) p.last = '';
    from = st.button; // 翻牌后从庄位左手边开始
  }
}

function freeSeat(st, want) {
  if (want >= 0 && want < SEATS && !st.players[want]) return want;
  // 默认坐得分散一点：选离最近的人最远的空位
  let bestSeat = -1, bestGap = -1;
  for (let s = 0; s < SEATS; s++) {
    if (st.players[s]) continue;
    let gap = SEATS;
    for (let d = 1; d < SEATS; d++) if (st.players[(s + d) % SEATS] || st.players[(s - d + SEATS) % SEATS]) { gap = d; break; }
    if (gap > bestGap) { bestGap = gap; bestSeat = s; }
  }
  return bestSeat;
}

// ---------- 动作 ----------
export function act(st, pid, a) {
  const i = idx(st, pid);
  const me = st.players[i];
  switch (a.type) {
    case 'join': {
      const av = /^(\d{6}|[a-z]{2,12})$/.test(a.av || '') ? a.av : ''; // 数字是旧头像，字母是岛上居民
      if (me) { me.name = (a.name || me.name).slice(0, 10); if (av) me.av = av; return null; }
      const s = freeSeat(st, a.seat ?? -1);
      if (s < 0) return '座位满了';
      st.players[s] = {
        id: pid, name: (a.name || '玩家').slice(0, 10), av, chips: st.stack, buyin: st.stack,
        hole: [], bet: 0, total: 0, inHand: false, folded: false, allin: false, acted: false, last: '',
        sitout: false, timeouts: 0,
      };
      log(st, `${st.players[s].name} 入座`, 'sys');
      return null;
    }
    case 'addbot': {
      // 房主往空座上请一位机器人
      if (pid !== st.hostId) return '只有房主能加机器人';
      if (!/^bot_/.test(a.id || '') || idx(st, a.id) >= 0) return null;
      const s = freeSeat(st, a.seat ?? -1);
      if (s < 0) return '座位满了';
      const r = act(st, a.id, { type: 'join', name: a.name, av: a.av, seat: s });
      if (!r) st.players[s].bot = true;
      return r;
    }
    case 'kickbot': {
      if (pid !== st.hostId) return '只有房主能请机器人离席';
      const j = idx(st, a.id);
      const b = st.players[j];
      if (!b || !b.bot) return null;
      if (st.phase === 'hand' && b.inHand) return '这手打完再请它离席';
      st.players[j] = null;
      log(st, `${b.name} 离席`, 'sys');
      return null;
    }
    case 'move': {
      if (!me) return null;
      if (st.phase === 'hand' && me.inHand) return '这手打完再换座';
      const s = a.seat | 0;
      if (s < 0 || s >= SEATS || st.players[s]) return '这个座位有人了';
      st.players[s] = me; st.players[i] = null;
      if (st.button === i) st.button = s;
      return null;
    }
    case 'leave': {
      if (!me || st.phase !== 'lobby') return null;
      st.players[i] = null;
      return null;
    }
    case 'sitout': {
      if (!me) return null;
      me.sitout = !!a.on; me.timeouts = 0;
      evt(st, 'sit', { who: i });
      log(st, `${me.name} ${me.sitout ? '暂离' : '回来了'}`, 'sys');
      return null;
    }
    case 'config': {
      if (pid !== st.hostId) return '只有房主能改';
      if (STACKS.includes(a.stack) && st.phase === 'lobby') {
        st.stack = a.stack;
        for (const p of seats(st)) { p.chips = st.stack; p.buyin = st.stack; }
      }
      const b = BLINDS.find((x) => x[1] === a.bb);
      if (b && st.phase !== 'hand') [st.sb, st.bb] = b;
      if (TIMERS.includes(a.timer)) st.timer = a.timer;
      return null;
    }
    case 'start': {
      if (pid !== st.hostId) return '只有房主能发牌';
      if (st.phase === 'hand') return '这手还没打完';
      return startHand(st);
    }
    case 'reset': {
      // 终局后房主重开：所有人筹码回到起始数，回大厅
      if (pid !== st.hostId) return '只有房主能重开';
      if (st.phase === 'hand') return '这手还没打完';
      for (const p of seats(st)) {
        p.chips = st.stack; p.buyin = st.stack;
        p.inHand = false; p.hole = []; p.bet = 0; p.total = 0; p.folded = false; p.allin = false; p.acted = false; p.last = ''; p.timeouts = 0;
      }
      Object.assign(st, { phase: 'lobby', button: -1, board: [], street: 0, turn: -1, currentBet: 0, minRaise: 0, runout: false, result: null });
      st.actSeq += 1;
      log(st, '重新开局', 'sys');
      return null;
    }
    case 'rebuy': {
      if (!me) return null;
      if (me.chips >= st.stack) return '筹码还多，不用补';
      if (st.phase === 'hand' && me.inHand) return '这手结束后再补';
      const add = st.stack - me.chips;
      me.chips += add; me.buyin += add;
      evt(st, 'rebuy', { who: i, put: add });
      log(st, `${me.name} 补码到 ${st.stack}`, 'sys');
      return null;
    }
    case 'timeout': {
      // 房主页面计时到点时发出：替当前玩家过牌或弃牌
      if (pid !== st.hostId) return null;
      if (st.phase !== 'hand' || a.seq !== st.actSeq) return null;
      const t = st.players[st.turn];
      t.timeouts = (t.timeouts || 0) + 1;
      const r = act(st, t.id, { type: t.bet >= st.currentBet ? 'check' : 'fold', auto: true });
      if (t.timeouts >= 2 && !t.sitout) { t.sitout = true; log(st, `${t.name} 连续超时，下一手起暂离`, 'sys'); }
      return r;
    }
    case 'fold': case 'check': case 'call': case 'raise': case 'allin': {
      if (st.phase !== 'hand') return '现在不能操作';
      if (i !== st.turn) return '还没轮到你';
      if (!a.auto) me.timeouts = 0;
      const toCall = st.currentBet - me.bet, before = me.chips;
      const tail = a.auto ? '（超时）' : '';
      if (a.type === 'fold') {
        me.folded = true; me.last = '弃牌';
        log(st, `${me.name} 弃牌${tail}`);
      } else if (a.type === 'check') {
        if (toCall > 0) return `需要跟注 ${toCall}`;
        me.last = '过牌';
        log(st, `${me.name} 过牌${tail}`);
      } else if (a.type === 'call' || (a.type === 'allin' && (me.chips <= toCall || me.acted))) {
        if (toCall <= 0) { me.last = '过牌'; log(st, `${me.name} 过牌`); }
        else {
          const x = put(st, me, toCall);
          me.last = me.allin ? '全下' : '跟注';
          log(st, `${me.name} ${me.allin ? '全下跟注' : '跟注'} ${x}`);
        }
      } else {
        if (me.acted) return '前面只是不足额的全下，你只能跟注或弃牌';
        const cap = me.bet + me.chips;
        const to = a.type === 'allin' ? cap : Math.floor(+a.to || 0);
        if (to > cap) return '筹码不够';
        if (to <= st.currentBet) return '加注额要比当前下注高';
        const minTo = st.currentBet + st.minRaise;
        if (to < minTo && to < cap) return `最少加到 ${minTo}`;
        const inc = to - st.currentBet;
        const word = st.currentBet === 0 ? '下注' : '加注到';
        put(st, me, to - me.bet);
        if (inc >= st.minRaise) {
          st.minRaise = inc;
          for (const p of seats(st)) if (p !== me) p.acted = false;
        }
        st.currentBet = to;
        me.last = me.allin ? '全下' : (word === '下注' ? '下注' : '加注');
        log(st, `${me.name} ${me.allin ? '全下' : word} ${to}`);
      }
      me.acted = true;
      evt(st, 'act', { who: i, what: me.last, put: before - me.chips, auto: !!a.auto });
      advance(st);
      return null;
    }
    default:
      return '未知动作';
  }
}

// 每个人能看到的：自己的底牌；摊牌 / 全下后亮出的牌
export function viewFor(st, pid) {
  const me = idx(st, pid);
  const shown = new Set(st.result?.shown || []);
  const reveal = (j) => j === me || shown.has(j) || (st.runout && st.phase === 'hand' && live(st.players[j]));
  return {
    room: st.room, phase: st.phase, me, isHost: pid === st.hostId,
    stack: st.stack, sb: st.sb, bb: st.bb, timer: st.timer, handNo: st.handNo,
    button: st.button, sbI: st.sbI, bbI: st.bbI, turn: st.turn, street: st.street, actSeq: st.actSeq,
    board: st.board, currentBet: st.currentBet, minRaise: st.minRaise, runout: st.runout,
    pot: seats(st).reduce((s, p) => s + (p.inHand ? p.total : 0), 0),
    players: st.players.map((p, j) => p && ({
      name: p.name, av: p.av || '', bot: !!p.bot, chips: p.chips, bet: p.bet, total: p.total, buyin: p.buyin,
      inHand: p.inHand, folded: p.folded, allin: p.allin, acted: p.acted, last: p.last,
      online: p.online !== false, sitout: !!p.sitout, host: p.id === st.hostId,
      hole: p.inHand && p.hole.length ? (reveal(j) ? p.hole : null) : [],
    })),
    result: st.result, ev: st.ev ? { ...st.ev } : null, log: st.log.slice(-80),
  };
}

// 旧版存档（座位数组不满 9）补齐
export function fix(st) {
  if (st.players.length < SEATS) st.players = [...st.players, ...Array(SEATS - st.players.length).fill(null)];
  st.timer ??= 30; st.actSeq ??= 0;
  return st;
}
