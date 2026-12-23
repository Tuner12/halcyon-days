// 出包魔法师 · 规则引擎（纯逻辑，只在房主浏览器里跑，也能在 node 里跑）
//
// 36 块咒语石，n 号有 n 块。每人 6 点生命、面前 5 块：别人看得到，自己看不到。4 块秘密石盖着。
// 轮到你就念一个号：自己有这块就生效、用掉，然后收手，或接着念同号或更大的号；没有就掉 1 点生命，回合结束。
// 有人生命归零、或有人用完自己的石头，一轮结束算分。先到 8 分赢。

export const SPELLS = [
  null,
  { n: 1, name: '古代巨龙', to: 'all', roll: true },
  { n: 2, name: '黑暗幽灵', to: 'all' },
  { n: 3, name: '甜蜜的梦', to: 'self', roll: true },
  { n: 4, name: '猫头鹰', to: 'secret' },
  { n: 5, name: '闪电暴风雨', to: 'both' },
  { n: 6, name: '暴风雪', to: 'next' },
  { n: 7, name: '火球', to: 'prev' },
  { n: 8, name: '魔法药水', to: 'self' },
];
export const HAND = 5, MAX_HP = 6, WIN = 8, SECRET = 4, MIN_P = 2, MAX_P = 5;
const OPEN = { 2: 12, 3: 6 };   // 人少时先公开移出几块

const rnd = (n) => Math.floor(Math.random() * n), die = () => 1 + rnd(3);
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const idx = (st, pid) => st.players.findIndex((p) => p.id === pid);
const evt = (st, type, extra = {}) => { st.ev = { k: ++st.k, type, ...extra }; };

export function newGame(room, hostId) {
  return {
    room, hostId, phase: 'lobby', gameNo: 0, round: 0, players: [], turn: 0, last: null,
    lastCast: 0, chain: 0, casted: false, pool: [], secret: [], open: [], used: Array(9).fill(0),
    result: null, winners: null, ev: null, k: 0,
  };
}

// 这个号会落到谁头上。下家坐在左手边，上家坐在右手边
export function targets(n, i, N) {
  const nx = (i + 1) % N, pv = (i - 1 + N) % N;
  return { all: Array.from({ length: N }, (_, j) => j).filter((j) => j !== i), both: [...new Set([nx, pv])], next: [nx], prev: [pv], self: [i], secret: [] }[SPELLS[n].to];
}

function dealRound(st) {
  const bag = []; for (let n = 1; n <= 8; n++) for (let k = 0; k < n; k++) bag.push(n); shuffle(bag);
  st.secret = bag.splice(0, SECRET); st.open = bag.splice(0, OPEN[st.players.length] || 0).sort((a, b) => a - b);
  for (const p of st.players) { p.hand = bag.splice(0, HAND); p.hp = MAX_HP; p.owl = []; }
  Object.assign(st, { pool: bag, used: Array(9).fill(0), round: st.round + 1, lastCast: 0, chain: 0, casted: false, result: null, phase: 'play' });
  // 第一轮随机；之后由上一轮最后行动的人的下家先来
  st.turn = st.last == null ? rnd(st.players.length) : (st.last + 1) % st.players.length; evt(st, 'deal');
}

const hurt = (p, d) => { p.hp = Math.max(0, Math.min(MAX_HP, p.hp + d)); };

// 回合结束：补到 5 块，轮到下家。石头不排序——自己那排的先后不能透露大小
function endTurn(st) {
  const p = st.players[st.turn]; let drew = 0; while (p.hand.length < HAND && st.pool.length) { p.hand.push(st.pool.pop()); drew++; }
  st.last = st.turn; st.turn = (st.turn + 1) % st.players.length; st.lastCast = 0; st.chain = 0; st.casted = false; return drew;
}

// 有人倒下、或 i 用完了石头，就结束这一轮并算分
function roundEnd(st, i) {
  const me = st.players[i], emptied = me.hp > 0 && !me.hand.length; if (!emptied && st.players.every((p) => p.hp > 0)) return false;
  if (emptied) st.players.forEach((p, j) => { if (j !== i) p.hp = 0; });
  const ko = st.players.map((p, j) => (p.hp > 0 ? -1 : j)).filter((j) => j >= 0), was = st.players.map((p) => p.score);
  const gain = st.players.map((p, j) => (p.hp <= 0 ? 0 : (j === i ? 3 : 1) + p.owl.length));
  st.players.forEach((p, j) => { p.score += gain[j]; }); st.last = i; st.result = { by: i, emptied, ko, gain, was }; st.phase = 'roundEnd';
  const top = Math.max(...st.players.map((p) => p.score)); if (top < WIN) return true;
  // 同分先比这一轮得分，再比剩余生命，还平就并列
  let c = st.players.map((_, j) => j).filter((j) => st.players[j].score === top);
  for (const key of [(j) => gain[j], (j) => st.players[j].hp]) { const m = Math.max(...c.map(key)); c = c.filter((j) => key(j) === m); }
  st.winners = c; st.phase = 'over'; return true;
}

function cast(st, i, n) {
  const p = st.players[i], N = st.players.length, hp = st.players.map((q) => q.hp), pos = p.hand.indexOf(n), ok = pos >= 0; let dice = 0, took = -1;
  st.casted = true; st.lastCast = n; const to = ok ? targets(n, i, N) : [i];
  if (!ok) { if (n === 1) dice = die(); hurt(p, -(dice || 1)); }
  else {
    p.hand.splice(pos, 1); st.used[n]++; st.chain++;
    if (SPELLS[n].roll) dice = die();
    if (n === 1) for (const j of to) hurt(st.players[j], -dice);
    else if (n === 3) hurt(p, dice);
    else if (n === 4) { if (st.secret.length) { took = rnd(st.secret.length); p.owl.push(...st.secret.splice(took, 1)); } }
    else if (n === 8) hurt(p, 1);
    else for (const j of to) hurt(st.players[j], -1);
    if (n === 2) hurt(p, 1);
  }
  const e = { by: i, n, ok, dice, to, pos, took, chain: st.chain, d: st.players.map((q, j) => q.hp - hp[j]), drew: 0 };   // d：每个人的生命变化，给界面演
  if (!roundEnd(st, i) && !ok) e.drew = endTurn(st); evt(st, 'cast', e);
}

// 执行动作。成功返回 null，失败返回错误文字。
export function act(st, pid, a) {
  const i = idx(st, pid);
  switch (a.type) {
    case 'join': {
      const av = String(a.av || '').slice(0, 12), name = String(a.name || '玩家').slice(0, 10); if (i >= 0) { Object.assign(st.players[i], { name, av: av || st.players[i].av }); return null; }
      if (st.phase !== 'lobby') return '已经开局了'; if (st.players.length >= MAX_P) return '坐满了';
      st.players.push({ id: pid, name, av, hp: MAX_HP, score: 0, hand: [], owl: [], bot: String(pid).startsWith('bot_') }); return null;
    }
    case 'leave': if (st.phase === 'lobby' && i >= 0) st.players.splice(i, 1); return null;
    case 'kick': {
      if (pid !== st.hostId) return '只有房主能请人离开'; if (st.phase !== 'lobby') return '已经开局了';
      const k = st.players.findIndex((p) => p.id === a.id); if (k > 0) st.players.splice(k, 1); return null;
    }
    case 'start': {
      if (pid !== st.hostId) return '等房主开始'; if (st.phase !== 'lobby' && st.phase !== 'over') return '已经开局了'; if (st.players.length < MIN_P) return '至少要两个人';
      for (const p of st.players) p.score = 0; Object.assign(st, { round: 0, winners: null, last: null, gameNo: st.gameNo + 1 }); dealRound(st); return null;
    }
    case 'next': if (st.phase !== 'roundEnd' || i < 0) return null; dealRound(st); return null;   // 谁先点都行
    case 'cast': {
      if (st.phase !== 'play' || i !== st.turn) return '还没轮到你'; const n = a.n | 0; if (!SPELLS[n]) return '没有这个号'; if (n < st.lastCast) return `只能念 ${st.lastCast} 或更大的`;
      cast(st, i, n); return null;
    }
    case 'end': {
      if (st.phase !== 'play' || i !== st.turn) return '还没轮到你'; if (!st.casted) return '至少念一次'; evt(st, 'end', { by: i, drew: 0 }); st.ev.drew = endTurn(st); return null;
    }
    default: return '未知动作';
  }
}

// 每个人看得到的：别人的石头、自己拿到的秘密石。自己面前那排、牌堆、别人的秘密石都看不到。
export function viewFor(st, pid) {
  const me = idx(st, pid), show = st.phase === 'roundEnd' || st.phase === 'over';
  return {
    room: st.room, phase: st.phase, round: st.round, turn: st.turn, me, isHost: pid === st.hostId, gameNo: st.gameNo, lastCast: st.lastCast, casted: st.casted, chain: st.chain,
    used: st.used, open: st.open, pool: st.pool.length, secret: st.secret.length, peek: me >= 0 ? st.players[me].owl : [], result: st.result, winners: st.winners, ev: st.ev,
    players: st.players.map((p, j) => ({ name: p.name, av: p.av, bot: !!p.bot, online: p.online !== false, hp: p.hp, alive: p.hp > 0, score: p.score, count: p.hand.length, owl: p.owl.length, hand: j === me && !show ? null : p.hand })),
  };
}

// 每个号：用掉几块、看得见几块、还有几块下落不明
export function count(v) {
  const gone = v.used.slice(), seen = Array(9).fill(0); for (const n of v.open) gone[n]++; for (const n of v.peek) seen[n]++;
  v.players.forEach((p, i) => { if (i !== v.me && p.hand) for (const n of p.hand) seen[n]++; }); return { gone, seen, left: gone.map((g, n) => n - g - seen[n]) };
}

// 村民怎么想：按“下落不明的石头里有几块”估每个号在自己手里的把握。性格：敢不敢接着念 dare、看得准不准 blur、偏爱哪几个号
const MIND = { maggie: [.03, .10, [3, 8]], tom: [.10, .20, [7]], jorn: [.12, .16, [1, 7]], bard: [.05, .14, [2, 5]], karl: [-.04, .05, [4]], monk: [-.08, .10, [8, 3]], knight: [.06, .12, [6, 7]], scholar: [-.03, .03, [4, 5]] };
const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
export function odds(v) { const { left } = count(v), U = left.reduce((a, b) => a + b, 0), h = v.players[v.me].count; return left.map((l, n) => { if (!n || l <= 0) return 0; let miss = 1; for (let k = 0; k < h; k++) miss *= Math.max(0, U - l - k) / Math.max(1, U - k); return 1 - miss; }); }
export function botMove(v) {
  const me = v.players[v.me], [dare, blur, like] = MIND[me.av] || [0, .1, []], P = odds(v), low = me.hp <= 2, full = me.hp >= MAX_HP, N = v.players.length;
  const near = (j) => (v.players[j].hp <= 2 ? .25 : 0), hit = (n) => Math.max(...targets(n, v.me, N).map(near)), W = [0, 1.2 + hit(1), 1.12 + hit(2), full ? .7 : low ? 1.3 : 1.05, v.secret ? 1.1 : .4, 1.08 + hit(5), 1 + hit(6), 1 + hit(7), full ? .72 : low ? 1.25 : .98];
  let best = null; for (let n = Math.max(1, v.lastCast); n <= 8; n++) { const p = P[n] <= 0 || P[n] >= 1 ? P[n] : Math.min(.98, Math.max(.02, P[n] + (hash(`${me.name}${v.gameNo}/${v.ev?.k}/${n}`) - .5) * 2 * blur)), s = p * W[n] * (like.includes(n) ? 1.08 : 1) * (n === 1 && p < .9 ? .75 : 1); if (!best || s > best.s) best = { n, p, s }; }
  if (!v.casted) return { type: 'cast', n: best.n };
  const need = (low ? .8 : me.hp <= 3 ? .66 : .56) - dare - (me.count === 1 ? .12 : 0); return best.p >= need ? { type: 'cast', n: best.n } : { type: 'end' };
}
