// 德州扑克（无限注）· 规则引擎，只在房主浏览器里运行

export const MAX_P = 8, MIN_P = 2;
export const STACKS = [500, 1000, 2000];
export const BLINDS = [[5, 10], [10, 20], [25, 50]];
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
  for (const c of combos(cards, 5)) {
    const s = eval5(c);
    if (!top || cmp(s, top) > 0) { top = s; five = c; }
  }
  return { score: top, cards: five };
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
    room, hostId, phase: 'lobby', stack: 1000, sb: 10, bb: 20,
    players: [], button: -1, deck: [], board: [], street: 0,
    turn: -1, currentBet: 0, minRaise: 0, handNo: 0, runout: false,
    result: null, log: [], seq: 0,
  };
}
const idx = (st, pid) => st.players.findIndex((p) => p.id === pid);
const log = (st, text, kind = '') => {
  st.log.push({ text, kind, k: ++st.seq });
  if (st.log.length > 120) st.log.splice(0, st.log.length - 120);
};
const live = (p) => p.inHand && !p.folded;
const canAct = (p) => live(p) && !p.allin;
function nextFrom(st, i, ok) {
  const N = st.players.length;
  for (let k = 1; k <= N; k++) {
    const j = (i + k) % N;
    if (ok(st.players[j])) return j;
  }
  return -1;
}
function put(st, p, amt) {
  amt = Math.min(amt, p.chips);
  p.chips -= amt; p.bet += amt; p.total += amt;
  if (p.chips === 0) p.allin = true;
  return amt;
}

function startHand(st) {
  const seated = st.players.filter((p) => p.chips > 0 && p.online !== false);
  if (seated.length < 2) return '至少要 2 个有筹码、在线的玩家';
  for (const p of st.players) {
    p.inHand = p.chips > 0 && p.online !== false;
    p.hole = []; p.bet = 0; p.total = 0; p.folded = false; p.allin = false; p.acted = false; p.last = '';
  }
  st.handNo += 1;
  st.button = st.button < 0
    ? st.players.indexOf(seated[Math.floor(Math.random() * seated.length)])
    : nextFrom(st, st.button, (p) => p.inHand);
  st.deck = newDeck();
  st.board = []; st.street = 0; st.runout = false; st.result = null;
  for (let r = 0; r < 2; r++) {
    let j = st.button;
    for (let k = 0; k < seated.length; k++) { j = nextFrom(st, j, (p) => p.inHand); st.players[j].hole.push(st.deck.pop()); }
  }
  const heads = seated.length === 2;
  const sbI = heads ? st.button : nextFrom(st, st.button, (p) => p.inHand);
  const bbI = nextFrom(st, sbI, (p) => p.inHand);
  put(st, st.players[sbI], st.sb); st.players[sbI].last = '小盲';
  put(st, st.players[bbI], st.bb); st.players[bbI].last = '大盲';
  st.sbI = sbI; st.bbI = bbI;
  st.currentBet = st.bb; st.minRaise = st.bb;
  st.phase = 'hand';
  log(st, `第 ${st.handNo} 手，庄家 ${st.players[st.button].name}，盲注 ${st.sb}/${st.bb}`, 'sys');
  st.turn = bbI;
  advance(st, true);
  return null;
}

function award(st, i, amt) { st.players[i].chips += amt; }

function endUncontested(st) {
  const w = st.players.findIndex(live);
  const pot = st.players.reduce((s, p) => s + p.total, 0);
  award(st, w, pot);
  const p = st.players[w];
  st.result = { pots: [{ amount: pot, winners: [w], hand: '' }], shown: [], uncontested: true };
  log(st, `其他人都弃牌，${p.name} 收下 ${pot}`, 'win');
  finish(st);
}

function showdown(st) {
  const ps = st.players;
  const shown = ps.map((p, i) => (live(p) ? i : -1)).filter((i) => i >= 0);
  const score = {};
  for (const i of shown) score[i] = best([...ps[i].hole, ...st.board]);
  const levels = [...new Set(ps.filter((p) => p.inHand && p.total > 0).map((p) => p.total))].sort((a, b) => a - b);
  const pots = [];
  let prev = 0;
  for (const lv of levels) {
    const amount = ps.reduce((s, p) => s + Math.max(0, Math.min(p.total, lv) - prev), 0);
    const elig = shown.filter((i) => ps[i].total >= lv);
    prev = lv;
    if (!amount) continue;
    if (!elig.length) { if (pots.length) pots.at(-1).amount += amount; continue; }
    const last = pots.at(-1);
    if (last && last.elig.join() === elig.join()) { last.amount += amount; continue; }
    pots.push({ amount, elig });
  }
  const out = [];
  pots.forEach((pt, k) => {
    if (pt.elig.length === 1) {
      award(st, pt.elig[0], pt.amount);
      out.push({ amount: pt.amount, winners: pt.elig, hand: '', refund: true });
      return;
    }
    let top = null, win = [];
    for (const i of pt.elig) {
      const c = top ? cmp(score[i].score, top) : 1;
      if (c > 0) { top = score[i].score; win = [i]; } else if (c === 0) win.push(i);
    }
    // 平分；零头给庄家左手边第一位赢家
    const share = Math.floor(pt.amount / win.length);
    let odd = pt.amount - share * win.length;
    const order = [];
    let j = st.button;
    for (let n = 0; n < ps.length; n++) { j = (j + 1) % ps.length; if (win.includes(j)) order.push(j); }
    for (const i of order) { award(st, i, share + (odd > 0 ? 1 : 0)); odd--; }
    const name = handName(top);
    out.push({ amount: pt.amount, winners: win, hand: name, side: k > 0 });
    log(st, `${win.map((i) => ps[i].name).join('、')} ${win.length > 1 ? '平分' : '赢得'}${k > 0 ? '边池' : '底池'} ${pt.amount}（${name}）`, 'win');
  });
  st.result = {
    pots: out, shown,
    hands: Object.fromEntries(shown.map((i) => [i, { name: handName(score[i].score), cards: score[i].cards }])),
  };
  finish(st);
}

function finish(st) {
  st.phase = 'done';
  st.turn = -1;
  for (const p of st.players) {
    if (p.inHand && p.chips === 0) log(st, `${p.name} 输光了，可以补码再来`, 'sys');
  }
}

function dealStreet(st) {
  st.deck.pop(); // 烧一张
  const n = st.street === 1 ? 3 : 1;
  for (let k = 0; k < n; k++) st.board.push(st.deck.pop());
  log(st, `${STREETS[st.street]}：${st.board.slice(-n).map(pretty).join(' ')}`, 'board');
}

// 一个动作之后推进：轮到谁 / 进入下一条街 / 摊牌
function advance(st, fresh = false) {
  const ps = st.players;
  if (ps.filter(live).length === 1) return endUncontested(st);
  for (;;) {
    const actors = ps.filter(canAct);
    const pending = actors.filter((p) => !p.acted || p.bet < st.currentBet);
    const done = !pending.length || (actors.length <= 1 && actors.every((p) => p.bet >= st.currentBet));
    if (!done) {
      st.turn = nextFrom(st, fresh ? st.turn : st.turn, (p) => canAct(p) && (!p.acted || p.bet < st.currentBet));
      return;
    }
    // 本街结束
    for (const p of ps) { p.bet = 0; p.acted = false; }
    st.currentBet = 0; st.minRaise = st.bb;
    if (st.street === 3) return showdown(st);
    st.street += 1;
    if (actors.length <= 1) st.runout = true;
    dealStreet(st);
    for (const p of ps) if (live(p) && !p.allin) p.last = '';
    if (!st.runout) {
      st.turn = st.button; // 从庄家下一位开始
      const first = nextFrom(st, st.button, canAct);
      st.turn = (first - 1 + ps.length) % ps.length;
      fresh = true;
    }
  }
}

// ---------- 动作 ----------
export function act(st, pid, a) {
  const i = idx(st, pid);
  const me = st.players[i];
  switch (a.type) {
    case 'join': {
      if (me) { me.name = (a.name || me.name).slice(0, 10); return null; }
      if (st.players.length >= MAX_P) return '座位满了';
      st.players.push({
        id: pid, name: (a.name || '玩家').slice(0, 10), chips: st.stack, buyin: st.stack,
        hole: [], bet: 0, total: 0, inHand: false, folded: false, allin: false, acted: false, last: '',
      });
      log(st, `${st.players.at(-1).name} 坐下了`, 'sys');
      return null;
    }
    case 'leave': {
      if (st.phase !== 'lobby' || i < 0) return null;
      st.players.splice(i, 1);
      return null;
    }
    case 'config': {
      if (pid !== st.hostId) return '只有房主能改';
      if (st.phase !== 'lobby') return '开局后不能改';
      if (STACKS.includes(a.stack)) st.stack = a.stack;
      const b = BLINDS.find((x) => x[1] === a.bb);
      if (b) [st.sb, st.bb] = b;
      for (const p of st.players) { p.chips = st.stack; p.buyin = st.stack; }
      return null;
    }
    case 'start': {
      if (pid !== st.hostId) return '只有房主能发牌';
      if (st.phase === 'hand') return '这手还没打完';
      return startHand(st);
    }
    case 'rebuy': {
      if (!me) return null;
      if (me.chips > 0) return '还有筹码，不能补';
      if (st.phase === 'hand' && me.inHand) return '这手结束后再补';
      me.chips += st.stack; me.buyin += st.stack;
      log(st, `${me.name} 补码 ${st.stack}`, 'sys');
      return null;
    }
    case 'force': {
      // 房主替掉线玩家操作
      if (pid !== st.hostId) return '只有房主能代操作';
      const t = st.players[st.turn];
      if (st.phase !== 'hand' || !t || t.online !== false) return '只能替掉线的人操作';
      return act(st, t.id, { type: t.bet >= st.currentBet ? 'check' : 'fold' });
    }
    case 'fold': case 'check': case 'call': case 'raise': case 'allin': {
      if (st.phase !== 'hand') return '现在不能操作';
      if (i !== st.turn) return '还没轮到你';
      const toCall = st.currentBet - me.bet;
      if (a.type === 'fold') {
        me.folded = true; me.last = '弃牌';
        log(st, `${me.name} 弃牌`);
      } else if (a.type === 'check') {
        if (toCall > 0) return `需要跟注 ${toCall}`;
        me.last = '过牌';
        log(st, `${me.name} 过牌`);
      } else if (a.type === 'call' || (a.type === 'allin' && (me.chips <= toCall || me.acted))) {
        if (toCall <= 0) { me.last = '过牌'; log(st, `${me.name} 过牌`); }
        else {
          const x = put(st, me, toCall);
          me.last = me.allin ? '全下' : '跟注';
          log(st, `${me.name} ${me.allin ? '全下跟注' : '跟注'} ${x}`);
        }
      } else {
        // raise 到 a.to（本街总下注额）；allin = 全部推入
        if (me.acted) return '前面只有不足额的全下，你只能跟注或弃牌';
        const cap = me.bet + me.chips;
        const to = a.type === 'allin' ? cap : Math.floor(+a.to || 0);
        if (to > cap) return '筹码不够';
        if (to <= st.currentBet) return '加注额要比当前下注高';
        const minTo = st.currentBet + st.minRaise;
        if (to < minTo && to < cap) return `最少加到 ${minTo}`;
        const inc = to - st.currentBet;
        put(st, me, to - me.bet);
        if (inc >= st.minRaise) {
          st.minRaise = inc;
          for (const p of st.players) if (p !== me) p.acted = false;
        }
        const word = st.currentBet === 0 ? '下注' : '加注到';
        st.currentBet = to;
        me.last = me.allin ? '全下' : (word === '下注' ? '下注' : '加注');
        log(st, `${me.name} ${me.allin ? '全下' : word} ${to}`);
      }
      me.acted = true;
      advance(st);
      return null;
    }
    default:
      return '未知动作';
  }
}

// 每个人能看到的：自己的底牌；摊牌时亮出的牌
export function viewFor(st, pid) {
  const me = idx(st, pid);
  const shown = new Set(st.result?.shown || []);
  const reveal = (j) => j === me || shown.has(j) || (st.runout && st.phase === 'hand' && live(st.players[j]));
  return {
    room: st.room, phase: st.phase, me, isHost: pid === st.hostId,
    stack: st.stack, sb: st.sb, bb: st.bb, handNo: st.handNo,
    button: st.button, sbI: st.sbI, bbI: st.bbI, turn: st.turn, street: st.street,
    board: st.board, currentBet: st.currentBet, minRaise: st.minRaise,
    pot: st.players.reduce((s, p) => s + (p.total || 0), 0),
    players: st.players.map((p, j) => ({
      name: p.name, chips: p.chips, bet: p.bet, total: p.total, buyin: p.buyin,
      inHand: p.inHand, folded: p.folded, allin: p.allin, acted: p.acted, last: p.last,
      online: p.online !== false,
      hole: p.inHand && p.hole.length ? (reveal(j) ? p.hole : null) : [],
    })),
    result: st.result, log: st.log.slice(-60),
  };
}
