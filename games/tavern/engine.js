// 大话酒馆 · 规则引擎（纯逻辑，只在房主浏览器里跑，也能在 node 里跑）
//
// 一副 20 张：麦酒、烤肉、奶酪各 6 张，弄臣 2 张（万能）。每轮给活着的人各发 5 张，翻出一种「本轮的牌」。
// 轮到你：扣着出 1–3 张，声称都是本轮的牌；或者不信上家，翻开他刚出的牌。
// 翻开后撒谎的人、或者冤枉了人的人，对自己扣一次左轮。六个弹巢一发子弹，扣过的空膛不重置。
// 说了实话却被翻牌的人，得一枚铜币（每人每局最多一枚）；铜币能在扣扳机前转一次转轮，扣过的空膛清零。
// 只剩你手里有牌时必须翻牌。最后活着的人赢。

export const FACES = ['ale', 'roast', 'cheese'];
export const WILD = 'jester';
export const FACE_NAME = { ale: '麦酒', roast: '烤肉', cheese: '奶酪', jester: '弄臣' };
export const PER_FACE = 6, WILDS = 2, HAND = 5, CHAMBERS = 6, MAX_PLAY = 3;
export const MIN_P = 2, MAX_P = 4;

const rnd = (n) => Math.floor(Math.random() * n);
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// 子弹不预先放：每次扣扳机时落在还没扣过的弹巢里随机一格，第 k 枪中弹的概率是 1/(6-k)，和整局固定一发完全一样，
// 但亮出来的位置只属于这一枪，不会泄露以后的信息
const freshGun = () => ({ pulled: 0 });

export function newGame(room, hostId) {
  return {
    room, hostId, phase: 'lobby', gameNo: 0, round: 0, players: [],
    target: null, turn: 0, pile: [], last: null,
    reveal: null, shot: null, out: [], winner: -1, ev: null, k: 0, log: [], seq: 0, uid: 0,
  };
}

const idx = (st, pid) => st.players.findIndex((p) => p.id === pid);
function log(st, text, kind = '') {
  st.log.push({ text, kind, k: ++st.seq });
  if (st.log.length > 60) st.log.splice(0, st.log.length - 60);
}
const evt = (st, type, extra = {}) => { st.ev = { k: ++st.k, type, ...extra }; };
const alive = (st) => st.players.map((p, i) => (p.alive ? i : -1)).filter((i) => i >= 0);
const isTrue = (f, target) => f === target || f === WILD;

// 从 i 往后找下一个活着、手里有牌的人（不含 i 自己）；找不到返回 -1
function nextWithCards(st, i) {
  const N = st.players.length;
  for (let k = 1; k < N; k++) {
    const j = (i + k) % N, p = st.players[j];
    if (p.alive && p.hand.length) return j;
  }
  return -1;
}
function nextAlive(st, i) {
  const N = st.players.length;
  for (let k = 1; k <= N; k++) { const j = (i + k) % N; if (st.players[j].alive) return j; }
  return -1;
}
// 别人手里都没牌了：轮到的人只能翻牌
export function mustCall(st) {
  return st.phase === 'play' && !!st.last && st.players.every((p, j) => j === st.turn || !p.alive || !p.hand.length);
}

function deal(st, starter) {
  st.round += 1;
  const deck = [];
  for (const f of FACES) for (let k = 0; k < PER_FACE; k++) deck.push(f);
  for (let k = 0; k < WILDS; k++) deck.push(WILD);
  shuffle(deck);
  for (const p of st.players) {
    p.hand = p.alive ? deck.splice(0, HAND).map((f) => ({ id: ++st.uid, f })) : [];
  }
  // 编号打乱，免得从编号看出牌面
  const ids = shuffle(st.players.flatMap((p) => p.hand.map((c) => c.id)));
  let q = 0;
  for (const p of st.players) for (const c of p.hand) c.id = ids[q++];
  st.rest = deck.length;
  st.target = FACES[rnd(FACES.length)];
  st.pile = []; st.plays = []; st.last = null; st.reveal = null; st.shot = null;
  st.turn = st.players[starter]?.alive ? starter : nextAlive(st, starter);
  st.phase = 'play';
  evt(st, 'deal', { target: st.target });
  log(st, `第 ${st.round} 轮，本轮出${FACE_NAME[st.target]}`, 'round');
}

function giveCoin(st, i) {
  const p = st.players[i];
  if (p.coin >= 1 || p.coinGot) return false;
  p.coin = 1; p.coinGot = true;
  log(st, `${p.name} 被冤枉，拿到一枚铜币`, 'coin');
  return true;
}

export function act(st, pid, a) {
  const i = idx(st, pid);
  switch (a.type) {
    case 'join': {
      const name = String(a.name || '').trim().slice(0, 10) || '酒客';
      const av = typeof a.av === 'string' ? a.av : '';
      if (i >= 0) {
        Object.assign(st.players[i], { name, av, stars: a.stars | 0, online: true });
        return null;
      }
      if (st.phase !== 'lobby') return '这一局已经开始了';
      if (st.players.length >= MAX_P) return '座位满了';
      st.players.push({ id: pid, name, av, stars: a.stars | 0, bot: pid.startsWith('bot_'), online: true, alive: true, hand: [], coin: 0, gun: freshGun(), stat: null });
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
      if (st.players.length < MIN_P) return `至少 ${MIN_P} 人`;
      st.gameNo += 1; st.round = 0; st.out = []; st.winner = -1; st.log = [];
      for (const p of st.players) {
        Object.assign(p, { alive: true, coin: 0, coinGot: false, gun: freshGun(), stat: { shots: 0, catches: 0, fooled: 0, wrong: 0 } });
      }
      deal(st, rnd(st.players.length));
      return null;
    }
    case 'play': {
      if (st.phase !== 'play') return '现在不能出牌';
      if (i !== st.turn) return '还没轮到你';
      if (mustCall(st)) return '只剩你有牌，只能翻牌';
      const p = st.players[i];
      const ids = [...new Set(Array.isArray(a.ids) ? a.ids : [])];
      if (ids.length < 1 || ids.length > MAX_PLAY) return `一次出 1–${MAX_PLAY} 张`;
      const cards = ids.map((id) => p.hand.find((c) => c.id === id));
      if (cards.some((c) => !c)) return '手里没有这张牌';
      p.hand = p.hand.filter((c) => !ids.includes(c.id));
      const lie = cards.some((c) => !isTrue(c.f, st.target));
      st.last = { by: i, cards, lie };
      st.pile.push({ by: i, n: cards.length });
      st.plays.push({ by: i, lie });
      log(st, `${p.name} 扣下 ${cards.length} 张${FACE_NAME[st.target]}`, 'play');
      st.turn = nextWithCards(st, i);
      if (st.turn < 0) st.turn = i; // 不会发生：只剩自己有牌时已经被要求翻牌
      evt(st, 'play', { by: i, n: cards.length, ids });
      return null;
    }
    case 'call': {
      if (st.phase !== 'play') return '现在不能翻牌';
      if (i !== st.turn) return '还没轮到你';
      if (!st.last || st.last.by === i) return '桌上没有可以翻的牌';
      const L = st.last, liar = st.players[L.by], me = st.players[i];
      const truth = !L.lie;
      const loser = truth ? i : L.by;
      if (me.stat) { if (truth) me.stat.wrong += 1; else me.stat.catches += 1; }
      st.reveal = { by: L.by, caller: i, cards: L.cards.map((c) => c.f), truth, loser, spun: false };
      st.phase = 'reveal';
      log(st, `${me.name} 翻开 ${liar.name} 的牌：${truth ? '没撒谎' : '撒谎了'}`, truth ? 'miss' : 'catch');
      // 被冤枉的人拿一枚铜币（记录排在翻牌之后）
      const coin = truth && giveCoin(st, L.by) ? L.by : -1;
      evt(st, 'call', { by: L.by, caller: i, truth, loser, coin });
      return null;
    }
    case 'spin': {
      if (st.phase !== 'reveal') return '现在不能转轮';
      if (i !== st.reveal.loser) return '不是你扣扳机';
      const p = st.players[i];
      if (p.coin < 1) return '没有铜币';
      if (st.reveal.spun) return '已经转过了';
      p.coin -= 1;
      p.gun = freshGun();
      st.reveal.spun = true;
      log(st, `${p.name} 花一枚铜币转了转轮`, 'spin');
      evt(st, 'spin', { who: i });
      return null;
    }
    case 'pull': {
      if (st.phase !== 'reveal') return '现在不能扣扳机';
      if (i !== st.reveal.loser) return '不是你扣扳机';
      const p = st.players[i];
      const chamber = p.gun.pulled;
      const bullet = chamber + rnd(CHAMBERS - chamber);
      const dead = bullet === chamber;
      p.gun.pulled += 1;
      if (p.stat) p.stat.shots += 1;
      // 结算这一轮桌上没被翻开的谎话
      tallyFooled(st);
      st.shot = { who: i, dead, chamber, bullet };
      if (dead) {
        p.alive = false; p.hand = [];
        st.out.push(i);
        log(st, `${p.name} 中弹`, 'dead');
      } else log(st, `${p.name} 扣下扳机，空膛`, 'click');
      const left = alive(st);
      if (left.length <= 1) {
        st.winner = left[0] ?? -1;
        st.phase = 'over';
        if (st.winner >= 0) log(st, `${st.players[st.winner].name} 活到了最后`, 'win');
      } else st.phase = 'shot';
      evt(st, 'pull', { who: i, dead, chamber, bullet });
      return null;
    }
    case 'next': {
      if (st.phase !== 'shot') return '还不能发牌';
      const who = st.shot.who;
      deal(st, st.players[who].alive ? who : nextAlive(st, who));
      return null;
    }
    default:
      return '看不懂的操作';
  }
}

// 每轮扣扳机时：桌上除了被翻开的那手，其余撒了谎又没人翻的，记一次「骗过」
function tallyFooled(st) {
  if (st.fooledRound === st.round) return;
  st.fooledRound = st.round;
  for (const x of st.plays.slice(0, -1)) if (x.lie && st.players[x.by].stat) st.players[x.by].stat.fooled += 1;
}

export function viewFor(st, pid) {
  const me = idx(st, pid);
  const show = st.phase === 'reveal' || st.phase === 'shot' || st.phase === 'over';
  return {
    room: st.room, gameNo: st.gameNo, phase: st.phase, me, isHost: pid === st.hostId,
    ids: pid === st.hostId ? st.players.map((p) => p.id) : null,
    round: st.round, target: st.target, turn: st.turn, forced: mustCall(st), rest: st.rest || 0,
    players: st.players.map((p, j) => ({
      name: p.name, av: p.av, stars: p.stars, bot: p.bot, online: p.online !== false, alive: p.alive,
      count: p.hand.length, coin: p.coin, pulled: p.gun.pulled,
      hand: j === me ? p.hand.map((c) => ({ ...c })) : null,
      stat: p.stat ? { ...p.stat } : null,
    })),
    pile: st.pile.map((x) => ({ ...x })),
    last: st.last ? { by: st.last.by, n: st.last.cards.length } : null,
    reveal: show && st.reveal ? { ...st.reveal, cards: [...st.reveal.cards] } : null,
    shot: st.shot ? { ...st.shot } : null,
    out: [...st.out], winner: st.winner,
    ev: st.ev ? { ...st.ev, ids: st.ev.type === 'play' && st.ev.by === me ? st.ev.ids : undefined } : null,
    log: st.log.slice(-40),
  };
}

// ---------- 机器人：只看自己座位的视图 ----------
export function botMove(v) {
  const me = v.players[v.me];
  if (v.phase === 'reveal') {
    if (v.reveal.loser !== v.me) return null;
    // 越往后越危险：有铜币又已经扣过 2 次以上就转一下
    if (!v.reveal.spun && me.coin > 0 && me.pulled >= 2) return { type: 'spin' };
    return { type: 'pull' };
  }
  if (v.phase !== 'play' || v.turn !== v.me) return null;
  const hand = me.hand || [];
  const good = hand.filter((c) => c.f === v.target || c.f === WILD);
  const bad = hand.filter((c) => !(c.f === v.target || c.f === WILD));
  if (v.last && v.last.by !== v.me) {
    if (v.forced) return { type: 'call' };
    // 估计上家撒谎的可能：本轮真牌一共 8 张，减去自己手里的、减去已经声称打出的
    const claimed = v.pile.reduce((s, x) => s + x.n, 0);
    const room = PER_FACE + WILDS - good.length;
    let p = .18 + .1 * (v.last.n - 1);
    if (claimed > room) p += .45;
    else if (claimed > room - 2) p += .15;
    if (v.players[v.last.by].count === 0) p += .15;        // 他出完了，多半要搏一把
    if (!good.length) p += .12;                             // 自己也只能骗，不如翻
    p -= .04 * me.pulled;                                   // 自己枪里越危险越不敢乱翻
    if (Math.random() < Math.max(.05, Math.min(.92, p))) return { type: 'call' };
  }
  // 出牌：有真牌先出真牌，偶尔夹带一张；没有就硬骗一两张
  let pick;
  if (good.length) {
    const n = Math.min(good.length, MAX_PLAY, 1 + rnd(Math.min(2, good.length) + (good.length >= 3 ? 1 : 0)));
    pick = good.slice(0, n);
    if (bad.length && pick.length < MAX_PLAY && Math.random() < .22) pick.push(bad[0]);
  } else {
    pick = bad.slice(0, Math.random() < .7 ? 1 : Math.min(2, bad.length));
  }
  return { type: 'play', ids: pick.map((c) => c.id) };
}
