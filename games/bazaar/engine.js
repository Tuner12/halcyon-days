// 德国心脏病 · 规则引擎（纯逻辑，只在房主浏览器里跑，也能在 node 里跑）
//
// 一副 56 张：草莓、香蕉、青柠、李子四种水果，每种 14 张，牌面上画 1–5 个（1 个的 5 张、2 个 3 张、3 个 3 张、4 个 2 张、5 个 1 张）。
// 开局把 56 张全部发完，扣成一叠；分不匀的，前面几位多一张。轮到你：翻开自己那叠最上面一张，盖在自己面前的明牌上。
// 桌上所有人最上面那张明牌里，只要某一种水果加起来正好 5 个，就抢着拍铃：
//   拍对的人收走桌上所有明牌，塞到自己那叠底下，下一张由他翻；
//   拍错的人从自己那叠里给每位对手一张；给不够的有几张给几张，然后出局。
// 轮到你翻牌时那叠已经空了，出局；他的明牌留在桌上照样算数，等人收走。
// 只剩两个人时打“最后一铃”：拍对的收走所有明牌，拍错的话明牌全归对手；然后谁牌多谁赢。
// （一开始就只有两个人的话没有最后一铃，打到一方没牌为止。）
//
// 公平：谁先拍不看房主先收到谁，而看各家自己量的反应时间（从这一张牌在自己屏幕上翻开，到按下去）。
// 房主收到第一声后等一小会儿（由房主页面计时，到点发 resolve），取反应最快的。
// 每次拍铃都带着拍铃人眼前那张桌面的版本号 ver，按他看到的那张桌面判对错：牌还没翻到眼前就抢着拍，按的是旧桌面，多半是错。

export const GOODS = ['berry', 'banana', 'lime', 'plum'];
export const GOOD_NAME = { berry: '草莓', banana: '香蕉', lime: '青柠', plum: '李子' };
export const COUNTS = [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5];
export const MIN_P = 2, MAX_P = 6;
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
    out: [], winner: -1, final: false, ev: null, k: 0, log: [], seq: 0, uid: 0,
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

// 桌面上每种水果一共几个（只算每人最上面那张明牌）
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
  st.hist.push({ ver: st.ver, five: fiveOf(st.players), tops: st.players.map((p) => { const c = top(p); return c ? [c.g, c.n] : null; }), at: clock.now() });
  if (st.hist.length > 12) st.hist.shift();
}
// 凑满 5 个以后又翻了一张、那 5 个还在：反应时间从它们第一次凑满算起，看着哪张桌面拍的都能放在一起比
function sinceFive(st, ver) {
  let k = st.hist.findIndex((h) => h.ver === ver); const h = st.hist[k]; if (!h?.five) return 0;
  while (k > 0 && st.hist[k - 1].five === h.five) k--;
  return Math.max(0, h.at - st.hist[k].at);
}
export const clock = { now: () => Date.now() };
const fiveAt = (st, ver) => st.hist.find((h) => h.ver === ver)?.five ?? '';

function eliminate(st, j, why) {
  const p = st.players[j];
  if (!p.alive) return false;
  p.alive = false;
  st.out.push(j);
  log(st, why === 'pay' ? `${p.name} 赔不起，出局` : `${p.name} 没牌可翻，出局`, 'out');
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
function checkOver(st, end = -1) {
  const left = aliveIdx(st);
  if (left.length === 2 && st.players.length > 2 && !st.final) { st.final = true; st.ev.final = true; log(st, '只剩两个人，最后一铃', 'round'); }
  if (left.length > 1 && st.flips < MAX_FLIPS && end < 0) return false;
  if (left.length === 1) st.winner = left[0];
  else {
    // 最后一铃拍完，或者翻到上限：手里加桌上牌最多的人赢；一样多就看最后一铃归谁
    const cand = left.length ? left : st.players.map((_, i) => i), edge = (i) => cards(st.players[i]) + (i === end ? .5 : 0);
    st.winner = cand.reduce((b, i) => (edge(i) > edge(b) ? i : b), cand[0]);
    // 其余的人按牌数排名次：牌少的先记出局（结算从后往前列，牌多的排在前面）
    const rest = left.filter((i) => i !== st.winner).sort((a, b) => cards(st.players[a]) - cards(st.players[b]) || b - a);
    for (const i of rest) { st.players[i].alive = false; st.out.push(i); }
  }
  st.phase = 'over';
  st.ring = null;
  st.closed = left.length > 1;
  if (st.closed && !st.final) log(st, '收摊，按牌数排名', 'round');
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
      const per = Math.floor(deck.length / N), more = deck.length % N;
      for (const [k, p] of st.players.entries()) {
        Object.assign(p, { alive: true, deck: deck.splice(0, per + (k < more ? 1 : 0)), up: [], stat: { good: 0, bad: 0, taken: 0, best: 0 } });
      }
      Object.assign(st, { phase: 'play', gameNo: st.gameNo + 1, out: [], winner: -1, ring: null, flips: 0, hist: [], log: [], closed: false, final: false });
      st.turn = rnd(N);
      bump(st); st.reset = st.ver;
      evt(st, 'deal', { per, first: st.turn });
      log(st, `开张，每人 ${per} 张`, 'round');
      return null;
    }
    case 'flip': {
      if (st.phase !== 'play') return '现在不能翻牌';
      if (i !== st.turn) return '还没轮到你';
      if (st.ring) return '等铃声落了再翻';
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
    // 拍铃：ver 是拍铃人眼前那张桌面的版本，rt 是他自己量的反应毫秒数
    case 'ring': {
      if (st.phase !== 'play') return null;
      if (i < 0 || !st.players[i].alive) return null;
      const ver = a.ver | 0;
      if (ver > st.ver || ver < st.reset || ver < st.ver - 2) return null; // 拍铃那一刻桌面已经被收走了：作废，不罚
      if (st.ring?.cands.some((c) => c.i === i)) return null;
      let rt = Math.max(0, Math.min(60000, +a.rt || 0));
      const five = fiveAt(st, ver);
      const early = rt < MIN_RT;
      if (!st.ring) st.ring = { cands: [], ver: st.ver };
      st.ring.cands.push({ i, ver, raw: rt, rt: rt + sinceFive(st, ver), ok: !!five && !early, five, early });
      evt(st, 'press', { by: i });
      return null;
    }
    // 房主页面在第一声铃响后等一会儿发这个：从所有拍铃的人里定输赢
    case 'resolve': {
      if (pid !== st.hostId) return '只有房主能判';
      if (st.phase !== 'play' || !st.ring) return null;
      const cands = st.ring.cands;
      st.ring = null;
      const good = cands.filter((c) => c.ok).sort((a, b) => a.rt - b.rt);
      const bad = cands.filter((c) => !c.ok);
      const win = good[0] || null;
      const res = { win: win ? win.i : -1, five: win?.five || '', cards: win ? (st.hist.find((h) => h.ver === win.ver)?.tops || []).flatMap((c, i) => (c && c[0] === win.five ? [[i, c[1]]] : [])) : [], rt: win ? Math.round(win.rt) : 0, to: -1, take: [], pay: [], bad: bad.map((c) => ({ i: c.i, early: c.early })), slow: good.slice(1).map((c) => ({ i: c.i, rt: Math.round(c.rt) })), out: [] };
      const collect = (j) => { // 桌上所有明牌都归 j
        const got = [];
        st.players.forEach((p, k) => { if (p.up.length) { res.take.push({ i: k, n: p.up.length }); got.push(...p.up); p.up = []; } });
        st.players[j].deck.push(...got); res.to = j; return got.length;
      };
      // 1. 拍对的收走桌上所有明牌
      if (win) {
        const w = st.players[win.i], n = collect(win.i);
        w.stat.good += 1; w.stat.taken += n;
        if (!w.stat.best || win.rt < w.stat.best) w.stat.best = Math.round(win.rt);
        log(st, `${w.name} 拍中${GOOD_NAME[win.five]}，收走 ${n} 张`, 'good');
      }
      // 2. 拍错的给每位对手一张；最后一铃拍错，明牌全归对手
      const loser = st.final && !win ? bad.slice().sort((a, b) => a.rt - b.rt)[0] : null;
      if (loser) {
        const j = aliveIdx(st).find((k) => k !== loser.i), n = collect(j);
        st.players[loser.i].stat.bad += 1; log(st, `${st.players[loser.i].name} 拍错了，${n} 张明牌归 ${st.players[j].name}`, 'bad');
      } else for (const c of bad) {
        const p = st.players[c.i];
        if (!p.alive) continue;
        p.stat.bad += 1;
        const to = aliveIdx(st).filter((j) => j !== c.i); let n = 0;
        for (const j of to) {
          if (!p.deck.length) break;
          st.players[j].deck.push(p.deck.shift());
          res.pay.push({ from: c.i, to: j });
          n += 1;
        }
        log(st, `${p.name} ${c.early ? '抢跑' : '拍错了'}，罚出 ${n} 张`, 'bad');
        if (n < to.length && eliminate(st, c.i, 'pay')) res.out.push(c.i);
      }
      if (res.to >= 0) { bump(st); st.reset = st.ver; } // 桌面收空了，之前按下的铃都作废
      // 3. 轮到谁翻：拍对的人；否则还是原来的人（他要是罚光了就往下找）
      if (aliveIdx(st).length > 1) {
        if (win && st.players[win.i].alive) st.turn = win.i;
        if (!st.players[st.turn].alive || !st.players[st.turn].deck.length) advance(st, st.turn, res.out, true);
      }
      const last = st.final; evt(st, 'ring', { ...res, last });
      if (checkOver(st, last ? res.to : -1)) st.ev.over = true;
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
    out: [...st.out], winner: st.winner, closed: !!st.closed, final: !!st.final,
    ev: st.ev ? JSON.parse(JSON.stringify(st.ev)) : null,
    log: st.log.slice(-40),
  };
}

// ---------- 村民 ----------
// 每位村民有自己的眼力：mean 看出单独一张 5 要多久，每多一张牌一起凑就多想 STEP 毫秒；slip 是差一个、多一个时手快拍错的机会，miss 是没看见的机会。
export const SKILL = { tom: [1070, 220, .012, .09], maggie: [930, 190, .030, .07], jorn: [1210, 270, .010, .11], bard: [890, 220, .050, .11], karl: [1130, 240, .018, .09], monk: [1300, 270, .006, .13], knight: [1000, 230, .036, .11], scholar: [970, 150, .008, .07] };
const STEP = 130;
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
// 眼前这张桌面，这位村民拍不拍、多少毫秒后拍；不拍返回 null
export function botReact(players, who) {
  const t = tally(players), five = GOODS.find((g) => t[g] === 5), [mean, sd, slip, miss] = SKILL[who] || SKILL.tom;
  const parts = (g) => players.filter((p) => (p.top !== undefined ? p.top : top(p))?.g === g).length;
  if (five) return Math.random() < miss ? null : Math.round(Math.max(430, Math.min(2200, mean + (parts(five) - 1) * STEP + gauss() * sd)));
  const near = GOODS.some((g) => (t[g] === 4 || t[g] === 6) && parts(g) > 1);
  return Math.random() < (near ? slip : slip * .08) ? Math.round(Math.max(480, mean + gauss() * sd)) : null;
}
