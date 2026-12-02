// 集市钟 · 规则引擎（纯逻辑，只在房主浏览器里跑，也能在 node 里跑）
//
// 一副 56 张：鱼、面包、卷心菜、线团四种货，每种 14 张，牌面上画 1–5 个（1 个的 5 张、2 个 3 张、3 个 3 张、4 个 2 张、5 个 1 张）。
// 开局把牌平分给每人扣成一叠。轮到你：翻开自己那叠最上面一张，压在自己面前的明牌上。
// 桌上所有人最上面那张明牌里，只要某一种货加起来正好 5 个，就抢着敲钟：
//   敲对的人收走桌上所有明牌，塞到自己那叠底下，下一张由他翻；
//   敲错的人给其他每人罚一张。
// 翻牌轮到你时你那叠已经空了，或者罚牌罚空了，就出局。最后剩下的人赢。
//
// 公平：谁先敲不看房主先收到谁，而看各家自己量的反应时间（从这一张牌在自己屏幕上翻开，到按下去）。
// 房主收到第一声后等一小会儿（由房主页面计时，到点发 resolve），取反应最快的。
// 每次敲钟都带着敲钟人眼前那张桌面的版本号 ver，按他看到的那张桌面判对错：牌还没翻到眼前就抢着敲，按的是旧桌面，多半是错。

export const GOODS = ['fish', 'bread', 'cabbage', 'yarn'];
export const GOOD_NAME = { fish: '鱼', bread: '面包', cabbage: '卷心菜', yarn: '线团' };
export const COUNTS = [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5];
export const MIN_P = 2, MAX_P = 6, MAX_HAND = 14;
export const MIN_RT = 120;          // 比这还快的反应不是人能做到的：算抢跑
export const MAX_FLIPS = 240;       // 收摊：翻了这么多张还没分出胜负，按手里加桌上的牌数定

const rnd = (n) => Math.floor(Math.random() * n);
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function newGame(room, hostId) {
  return {
    room, hostId, phase: 'lobby', gameNo: 0, players: [],
    turn: 0, ver: 0, reset: 0, hist: [], ring: null, flips: 0,
    out: [], winner: -1, ev: null, k: 0, log: [], seq: 0, uid: 0,
  };
}

const idx = (st, pid) => st.players.findIndex((p) => p.id === pid);
function log(st, text, kind = '') {
  st.log.push({ text, kind, k: ++st.seq });
  if (st.log.length > 60) st.log.splice(0, st.log.length - 60);
}
const evt = (st, type, extra = {}) => { st.ev = { k: ++st.k, type, ...extra }; };
export const aliveIdx = (st) => st.players.map((p, i) => (p.alive ? i : -1)).filter((i) => i >= 0);
const top = (p) => p.up[p.up.length - 1] || null;

// 桌面上每种货一共几个（只算每人最上面那张明牌）
export function tally(players) {
  const t = Object.fromEntries(GOODS.map((g) => [g, 0]));
  for (const p of players) { const c = p.top !== undefined ? p.top : top(p); if (c) t[c.g] += c.n; }
  return t;
}
// 哪一种正好 5 个；没有返回 ''
export function fiveOf(players) {
  const t = tally(players);
  return GOODS.find((g) => t[g] === 5) || '';
}

// 桌面版本：每翻一张、每收一次牌都换一个号，记下那时桌面上有没有凑满 5
function bump(st) {
  st.ver += 1;
  st.hist.push({ ver: st.ver, five: fiveOf(st.players) });
  if (st.hist.length > 8) st.hist.shift();
}
const fiveAt = (st, ver) => st.hist.find((h) => h.ver === ver)?.five ?? '';

function eliminate(st, j, why) {
  const p = st.players[j];
  if (!p.alive) return false;
  p.alive = false;
  st.out.push(j);
  log(st, why === 'pay' ? `${p.name} 罚光了牌，出局` : `${p.name} 没牌可翻，出局`, 'out');
  return true;
}
// 从 i 往后找下一个该翻牌的人；路上碰到手里没牌的就请出局
function advance(st, from, outs, self = false) {
  const N = st.players.length;
  for (let k = self ? 0 : 1; k <= N; k++) {
    const j = (from + k) % N, p = st.players[j];
    if (!p.alive) continue;
    if (p.deck.length) { st.turn = j; return; }
    if (eliminate(st, j, 'turn')) outs.push(j);
    if (aliveIdx(st).length <= 1) return;
  }
}
function checkOver(st) {
  const left = aliveIdx(st);
  if (left.length > 1 && st.flips < MAX_FLIPS) return false;
  if (left.length === 1) st.winner = left[0];
  else {
    // 翻到上限：手里加桌上牌最多的人赢
    const cand = left.length ? left : st.players.map((_, i) => i);
    st.winner = cand.reduce((b, i) => (cards(st.players[i]) > cards(st.players[b]) ? i : b), cand[0]);
    // 其余的人按牌数排名次：牌少的先记出局（结算从后往前列，牌多的排在前面）
    const rest = left.filter((i) => i !== st.winner).sort((a, b) => cards(st.players[a]) - cards(st.players[b]) || b - a);
    for (const i of rest) { st.players[i].alive = false; st.out.push(i); }
  }
  st.phase = 'over';
  st.ring = null;
  st.closed = left.length > 1 || st.flips >= MAX_FLIPS;
  if (st.closed) log(st, '收摊了，按牌数定输赢', 'round');
  log(st, `${st.players[st.winner].name} 赢了`, 'win');
  return true;
}
const cards = (p) => p.deck.length + p.up.length;

export function act(st, pid, a) {
  const i = idx(st, pid);
  switch (a.type) {
    case 'join': {
      const name = String(a.name || '').trim().slice(0, 10) || '摊主';
      const av = typeof a.av === 'string' ? a.av : '';
      if (i >= 0) { Object.assign(st.players[i], { name, av, stars: a.stars | 0, online: true }); return null; }
      if (st.phase !== 'lobby') return '这一局已经开始了';
      if (st.players.length >= MAX_P) return '座位满了';
      st.players.push({ id: pid, name, av, stars: a.stars | 0, bot: pid.startsWith('bot_'), online: true, alive: true, deck: [], up: [], stat: null });
      return null;
    }
    case 'kick': {
      if (pid !== st.hostId || st.phase !== 'lobby') return '只有房主能在开局前移人';
      const k = idx(st, a.id);
      if (k <= 0) return '找不到这个人';
      st.players.splice(k, 1);
      return null;
    }
    case 'start': {
      if (pid !== st.hostId) return '只有房主能开局';
      if (st.phase !== 'lobby' && st.phase !== 'over') return '还没打完';
      const N = st.players.length;
      if (N < MIN_P) return `至少 ${MIN_P} 人`;
      const deck = [];
      for (const g of GOODS) for (const n of COUNTS) deck.push({ id: 0, g, n });
      shuffle(deck);
      deck.forEach((c) => { c.id = ++st.uid; });
      const per = Math.min(MAX_HAND, Math.floor(deck.length / N));
      for (const p of st.players) {
        Object.assign(p, { alive: true, deck: deck.splice(0, per), up: [], stat: { good: 0, bad: 0, taken: 0, best: 0 } });
      }
      Object.assign(st, { phase: 'play', gameNo: st.gameNo + 1, out: [], winner: -1, ring: null, flips: 0, hist: [], log: [], closed: false });
      st.turn = rnd(N);
      bump(st); st.reset = st.ver;
      evt(st, 'deal', { per, first: st.turn });
      log(st, `开张，每人 ${per} 张`, 'round');
      return null;
    }
    case 'flip': {
      if (st.phase !== 'play') return '现在不能翻牌';
      if (i !== st.turn) return '还没轮到你';
      if (st.ring) return '等钟声落了再翻';
      const p = st.players[i];
      const c = p.deck.shift();
      if (!c) return '你没牌了';
      p.up.push(c);
      st.flips += 1;
      bump(st);
      const outs = [];
      advance(st, i, outs);
      evt(st, 'flip', { by: i, card: { ...c }, ver: st.ver, out: outs });
      if (checkOver(st)) st.ev.over = true;
      return null;
    }
    // 敲钟：ver 是敲钟人眼前那张桌面的版本，rt 是他自己量的反应毫秒数
    case 'ring': {
      if (st.phase !== 'play') return null;
      if (i < 0 || !st.players[i].alive) return null;
      const ver = a.ver | 0;
      if (ver > st.ver || ver < st.reset || ver < st.ver - 2) return null; // 敲钟那一刻桌面已经被收走了：作废，不罚
      if (st.ring?.cands.some((c) => c.i === i)) return null;
      let rt = Math.max(0, Math.min(60000, +a.rt || 0));
      const five = fiveAt(st, ver);
      const early = rt < MIN_RT;
      if (!st.ring) st.ring = { cands: [], ver: st.ver };
      st.ring.cands.push({ i, ver, rt, ok: !!five && !early, five, early });
      evt(st, 'press', { by: i });
      return null;
    }
    // 房主页面在第一声钟响后等一会儿发这个：从所有敲钟的人里定输赢
    case 'resolve': {
      if (pid !== st.hostId) return '只有房主能判';
      if (st.phase !== 'play' || !st.ring) return null;
      const cands = st.ring.cands;
      st.ring = null;
      const good = cands.filter((c) => c.ok).sort((a, b) => a.rt - b.rt);
      const bad = cands.filter((c) => !c.ok);
      const win = good[0] || null;
      const res = { win: win ? win.i : -1, five: win?.five || '', rt: win ? Math.round(win.rt) : 0, take: [], pay: [], bad: bad.map((c) => ({ i: c.i, early: c.early })), slow: good.slice(1).map((c) => ({ i: c.i, rt: Math.round(c.rt) })), out: [] };
      // 1. 敲对的收走桌上所有明牌
      if (win) {
        const w = st.players[win.i];
        const got = [];
        st.players.forEach((p, j) => { if (p.up.length) { res.take.push({ i: j, n: p.up.length }); got.push(...p.up); p.up = []; } });
        w.deck.push(...got);
        w.stat.good += 1; w.stat.taken += got.length;
        if (!w.stat.best || win.rt < w.stat.best) w.stat.best = Math.round(win.rt);
        log(st, `${w.name} 敲对了：${GOOD_NAME[win.five]}正好 5 个，收走 ${got.length} 张`, 'good');
      }
      // 2. 敲错的给每个人罚一张
      for (const c of bad) {
        const p = st.players[c.i];
        if (!p.alive) continue;
        p.stat.bad += 1;
        let n = 0;
        for (const j of aliveIdx(st)) {
          if (j === c.i || !p.deck.length) continue;
          st.players[j].deck.push(p.deck.shift());
          res.pay.push({ from: c.i, to: j });
          n += 1;
        }
        log(st, `${p.name} ${c.early ? '抢跑' : '敲错了'}，罚出 ${n} 张`, 'bad');
        if (!p.deck.length && !p.up.length && eliminate(st, c.i, 'pay')) res.out.push(c.i);
      }
      if (win) { bump(st); st.reset = st.ver; }
      // 3. 轮到谁翻：敲对的人；否则还是原来的人（他要是罚光了就往下找）
      if (aliveIdx(st).length > 1) {
        if (win && st.players[win.i].alive) st.turn = win.i;
        if (!st.players[st.turn].alive || !st.players[st.turn].deck.length) advance(st, st.turn, res.out, true);
      }
      evt(st, 'ring', res);
      if (checkOver(st)) st.ev.over = true;
      return null;
    }
    default:
      return '看不懂的操作';
  }
}

export function viewFor(st, pid) {
  const me = idx(st, pid);
  return {
    room: st.room, gameNo: st.gameNo, phase: st.phase, me, isHost: pid === st.hostId,
    ids: pid === st.hostId ? st.players.map((p) => p.id) : null,
    turn: st.turn, ver: st.ver, flips: st.flips,
    ringing: st.ring ? st.ring.cands.map((c) => c.i) : [],
    players: st.players.map((p) => ({
      name: p.name, av: p.av, stars: p.stars, bot: p.bot, online: p.online !== false, alive: p.alive,
      deck: p.deck.length, up: p.up.length, top: top(p) ? { ...top(p) } : null, cards: cards(p),
      stat: p.stat ? { ...p.stat } : null,
    })),
    out: [...st.out], winner: st.winner, closed: !!st.closed, maxFlips: MAX_FLIPS,
    ev: st.ev ? JSON.parse(JSON.stringify(st.ev)) : null,
    log: st.log.slice(-40),
  };
}

// ---------- 机器人 ----------
// 每个机器人有自己的眼力：看一眼要多久、多容易看花眼。房主页面在每次翻牌后按这里给的时间替它敲钟。
export const BOT_SKILL = [
  { mean: 820, sd: 170, slip: .016 },
  { mean: 700, sd: 150, slip: .024 },
  { mean: 960, sd: 220, slip: .01 },
  { mean: 620, sd: 120, slip: .035 },
  { mean: 1050, sd: 260, slip: .008 },
];
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
// 这一张桌面，机器人敲不敲、多少毫秒后敲；不敲返回 null
export function botReact(players, skill) {
  const t = tally(players);
  const five = GOODS.some((g) => t[g] === 5);
  const near = GOODS.some((g) => t[g] === 4 || t[g] === 6);
  const s = skill || BOT_SKILL[0];
  if (five) {
    if (Math.random() < .06) return null; // 偶尔没看见
    return Math.round(Math.max(380, Math.min(1900, s.mean + gauss() * s.sd)));
  }
  // 看花眼：差一个、多一个的时候最容易手快
  const slip = near ? s.slip : s.slip * .1;
  if (Math.random() < slip) return Math.round(Math.max(420, s.mean * .9 + gauss() * s.sd));
  return null;
}
