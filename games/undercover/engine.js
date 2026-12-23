// 谁是卧底 · 规则引擎（纯逻辑，只在房主浏览器里跑，也能在 node 里跑）
//
// 发词：平民拿一个词，卧底拿相近的另一个词，白板拿空词。哪边是平民词随机。
// 每轮从一个人开始按座位轮流描述（可以打一句，也可以只点“说完了”），说完全员投票，最高票出局并亮身份。
// 平票：平票的人再各说一次，然后由其他人在他们之间再投（全场都平票时才自己也投）；还平，这轮没人出局。
// 自己是平民还是卧底不告诉本人；描述里不能直接说出自己的词，也不能重复说过的话。
// 胜负：卧底和白板都出局 → 平民胜；场上卧底加白板人数 ≥ 平民人数 → 卧底方胜。

import { CATS, RANDOM } from './words.js?v=20261205221844';
import { describe, accuse } from './mind.js';

export const MIN_P = 3, MAX_P = 10, SAY_MAX = 20, WHY_MAX = 24;
export const maxSpies = (n) => (n <= 5 ? 1 : n <= 8 ? 2 : 3);
export const autoSpies = (n) => (n <= 6 ? 1 : 2); // cfg.spies 为 0 时按人数定
// 开局时实际用的卧底人数和白板：人少时自动收紧，保证开局时平民比对面多
export function effective(cfg, n) {
  const spies = Math.max(1, Math.min(cfg.spies | 0 || autoSpies(n), maxSpies(n)));
  const blank = !!cfg.blank && 2 * (spies + 1) < n;
  return { spies, blank };
}
export const blankFits = (cfg, n) => 2 * (effective({ ...cfg, blank: false }, n).spies + 1) < n;

const rnd = (n) => Math.floor(Math.random() * n);
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export function newGame(room, hostId) {
  return {
    room, hostId, phase: 'lobby', gameNo: 0, players: [],
    cfg: { cat: RANDOM, spies: 1, blank: false },
    cat: '', words: null, used: [],
    round: 0, tie: null, order: [], pos: 0, cands: [], result: null,
    winner: '', ev: null, k: 0, log: [], seq: 0,
  };
}

const idx = (st, pid) => st.players.findIndex((p) => p.id === pid);
function log(st, text, kind = '') {
  st.log.push({ text, kind, k: ++st.seq });
  if (st.log.length > 120) st.log.splice(0, st.log.length - 120);
}
const evt = (st, type, extra = {}) => { st.ev = { k: ++st.k, type, ...extra }; };
export const alive = (st) => st.players.map((p, i) => (p.alive ? i : -1)).filter((i) => i >= 0);
const side = (p) => (p.role === 'civ' ? 'civ' : 'spy');
const roleName = { civ: '平民', spy: '卧底', blank: '白板' };
export const ROLE_NAME = roleName;

// 选一对词：同一房间用过的尽量不再出；这一类用完了就把这一类的记录清掉重来
function pickPair(st) {
  const cat = st.cfg.cat === RANDOM || !CATS.some((c) => c.id === st.cfg.cat) ? CATS[rnd(CATS.length)] : CATS.find((c) => c.id === st.cfg.cat);
  let free = cat.pairs.map((_, i) => i).filter((i) => !st.used.includes(`${cat.id}:${i}`));
  if (!free.length) { st.used = st.used.filter((u) => !u.startsWith(cat.id + ':')); free = cat.pairs.map((_, i) => i); }
  const i = free[rnd(free.length)];
  st.used.push(`${cat.id}:${i}`);
  if (st.used.length > 400) st.used.splice(0, st.used.length - 400);
  const pair = cat.pairs[i];
  const flip = Math.random() < .5;
  return { cat: cat.id, civ: pair[flip ? 1 : 0], spy: pair[flip ? 0 : 1] };
}

// 描述的顺序：从 first 开始按座位往后，只排 who 里的人
function orderFrom(st, who, first) {
  const N = st.players.length, out = [];
  for (let k = 0; k < N; k++) { const j = (first + k) % N; if (who.includes(j)) out.push(j); }
  return out;
}
function beginSpeak(st, who, tie) {
  st.phase = 'speak';
  st.tie = tie ? who.slice() : null;
  if (!tie) st.round += 1;
  let first = who[rnd(who.length)];
  // 第一轮不让白板第一个说：他手里什么都没有
  if (st.round === 1 && !tie && st.players[first].role === 'blank' && who.length > 1) first = who[(who.indexOf(first) + 1) % who.length];
  st.order = orderFrom(st, who, first);
  st.pos = 0;
  st.cands = [];
  for (const p of st.players) { p.said = null; p.vote = -1; p.why = ''; }
  log(st, tie ? `平票的人再说一次` : `第 ${st.round} 轮`, 'round');
  evt(st, tie ? 'tie' : 'round', { who: st.order[0] });
}
const speaker = (st) => (st.phase === 'speak' ? st.order[st.pos] : -1);
function nextSpeaker(st, by, skip = false) {
  st.pos += 1;
  // 说的过程中有人掉线不影响顺序；只跳过已经出局的（不会发生，保险起见）
  while (st.pos < st.order.length && !st.players[st.order[st.pos]].alive) st.pos += 1;
  if (st.pos >= st.order.length) {
    st.phase = 'vote';
    st.cands = st.tie ? st.tie.slice() : alive(st);
    for (const p of st.players) p.vote = -1;
    evt(st, 'vote', { by, skip });
  } else evt(st, 'turn', { who: st.order[st.pos], by, skip });
}

// 谁该投票：活着的人；平票加赛时，台上的人不投，除非台下没别人了。可投的人：候选里除了自己
export const voters = (st) => { const a = alive(st), off = st.tie ? a.filter((i) => !st.tie.includes(i)) : a; return off.length ? off : a; };
const canVote = (st, i) => voters(st).includes(i);
const legal = (st, i, t) => st.cands.includes(t) && t !== i && st.players[t]?.alive;
export const allVoted = (st) => voters(st).every((i) => st.players[i].vote >= 0 || !st.cands.some((t) => t !== i));

function tally(st) {
  const votes = {};
  for (const i of voters(st)) {
    const t = st.players[i].vote;
    if (t >= 0 && legal(st, i, t)) (votes[t] ||= []).push(i);
  }
  const counts = st.cands.map((t) => [t, (votes[t] || []).length]);
  const top = Math.max(0, ...counts.map(([, c]) => c));
  const lead = top ? counts.filter(([, c]) => c === top).map(([t]) => t) : [];
  const wasTie = !!st.tie;
  const res = { votes, out: -1, role: '', tie: null, none: false, again: wasTie, round: st.round };
  if (lead.length === 1) {
    const j = lead[0], p = st.players[j];
    p.alive = false;
    p.outRound = st.round;
    res.out = j; res.role = p.role;
    log(st, `${p.name} 出局，是${roleName[p.role]}`, p.role === 'civ' ? 'bad' : 'good');
  } else if (lead.length > 1 && !wasTie) {
    res.tie = lead;
    log(st, `${lead.map((j) => st.players[j].name).join('、')} 平票`, 'round');
  } else {
    res.none = true;
    log(st, lead.length ? '还是平票，这轮没人出局' : '没人投票，这轮没人出局', 'round');
  }
  st.result = res;
  st.phase = 'reveal';
  st.cands = [];
  evt(st, 'tally', { out: res.out, tie: res.tie, none: res.none });
  checkOver(st);
}

function checkOver(st) {
  const a = alive(st).map((i) => st.players[i]);
  const spies = a.filter((p) => side(p) === 'spy').length, civ = a.length - spies;
  if (spies && spies < civ) return false;
  st.winner = spies ? 'spy' : 'civ';
  st.phase = 'over';
  st.tie = null;
  log(st, st.winner === 'civ' ? '卧底都被找出来了，平民胜' : '卧底撑到了最后，卧底胜', 'win');
  return true;
}

function deal(st) {
  const n = st.players.length;
  const { spies, blank } = effective(st.cfg, n);
  const w = pickPair(st);
  st.cat = w.cat; st.words = { civ: w.civ, spy: w.spy };
  const seats = shuffle(st.players.map((_, i) => i));
  const roles = Array(n).fill('civ');
  seats.slice(0, spies).forEach((i) => { roles[i] = 'spy'; });
  if (blank) roles[seats[spies]] = 'blank';
  st.players.forEach((p, i) => {
    p.role = roles[i];
    p.word = roles[i] === 'civ' ? w.civ : roles[i] === 'spy' ? w.spy : '';
    p.alive = true; p.said = null; p.vote = -1; p.why = ''; p.outRound = 0; p.hist = [];
  });
  st.gameNo += 1; st.round = 0; st.winner = ''; st.result = null; st.tie = null;
  st.spies = spies; st.blank = blank;
  log(st, `第 ${st.gameNo} 局开始，${n} 人，${spies} 个卧底${blank ? '，1 个白板' : ''}`, 'round');
  evt(st, 'deal');
  beginSpeak(st, alive(st), false);
  st.ev = { ...st.ev, deal: true };
}

export function act(st, pid, a) {
  const i = idx(st, pid);
  const host = pid === st.hostId;
  switch (a.type) {
    case 'join': {
      const name = String(a.name || '').trim().slice(0, 10) || '客人';
      const av = typeof a.av === 'string' ? a.av : '';
      if (i >= 0) { Object.assign(st.players[i], { name, av, stars: a.stars | 0, online: true }); return null; }
      if (st.phase !== 'lobby' && st.phase !== 'over') return '这一局已经开始了';
      if (st.players.length >= MAX_P) return '座位满了';
      st.players.push({ id: pid, name, av, stars: a.stars | 0, bot: pid.startsWith('bot_'), online: true, alive: true, role: '', word: '', said: null, vote: -1, outRound: 0, hist: [] });
      if (st.phase === 'over') st.players[st.players.length - 1].late = true;
      return null;
    }
    case 'kick': {
      if (!host || (st.phase !== 'lobby' && st.phase !== 'over')) return '只有房主能在开局前请人离开';
      const k = idx(st, a.id);
      if (k <= 0) return '找不到这个人';
      st.players.splice(k, 1);
      return null;
    }
    case 'cfg': {
      if (!host) return '只有房主能改';
      if (st.phase !== 'lobby' && st.phase !== 'over') return '这一局已经开始了';
      const c = { ...st.cfg };
      if (a.cat !== undefined) { if (a.cat !== RANDOM && !CATS.some((x) => x.id === a.cat)) return '没有这一类'; c.cat = a.cat; }
      if (a.spies !== undefined) c.spies = Math.max(1, Math.min(3, a.spies | 0));
      if (a.blank !== undefined) c.blank = !!a.blank;
      st.cfg = c;
      return null;
    }
    case 'start': {
      if (!host) return '只有房主能开局';
      if (st.phase !== 'lobby' && st.phase !== 'over') return '这一局已经开始了';
      if (st.players.length < MIN_P) return `至少 ${MIN_P} 个人`;
      st.players.forEach((p) => { delete p.late; });
      deal(st);
      return null;
    }
    case 'say': {
      if (st.phase !== 'speak') return '现在不是描述的时候';
      if (i < 0 || speaker(st) !== i) return '还没轮到你';
      const text = String(a.text || '').replace(/\s+/g, ' ').trim().slice(0, SAY_MAX);
      const p = st.players[i];
      if (text && p.word && text.includes(p.word)) return '不能直接说出这个词';
      if (text && st.players.some((q) => q.hist.some((h) => h.text === text))) return '这句已经有人说过了';
      p.said = text;
      p.hist.push({ r: st.round, tie: !!st.tie, text });
      if (text) log(st, `${p.name}：${text}`, 'say');
      nextSpeaker(st, i);
      return null;
    }
    case 'skip': {
      if (!host) return '只有房主能跳过';
      if (st.phase !== 'speak') return '现在不是描述的时候';
      const j = speaker(st);
      if (j < 0) return '没有人在说';
      st.players[j].said = '';
      log(st, `跳过了 ${st.players[j].name}`, 'round');
      nextSpeaker(st, j, true);
      return null;
    }
    case 'vote': {
      if (st.phase !== 'vote') return '现在不是投票的时候';
      if (i < 0 || !st.players[i].alive) return '你已经出局了';
      if (!canVote(st, i)) return '这次由其他人投';
      const t = a.target | 0;
      if (t === i) return '不能投自己';
      if (!legal(st, i, t)) return '不能投这个人';
      st.players[i].vote = t;
      st.players[i].why = st.players[i].bot ? String(a.why || '').slice(0, WHY_MAX) : '';
      evt(st, 'voted', { by: i });
      if (allVoted(st)) tally(st);
      return null;
    }
    case 'unvote': {
      if (st.phase !== 'vote') return '现在不是投票的时候';
      if (i < 0 || !st.players[i].alive) return '你已经出局了';
      if (!canVote(st, i)) return '这次由其他人投';
      st.players[i].vote = -1;
      evt(st, 'voted', { by: i });
      return null;
    }
    case 'close': {
      if (!host) return '只有房主能收票';
      if (st.phase !== 'vote') return '现在不是投票的时候';
      tally(st);
      return null;
    }
    case 'next': {
      if (!host) return '只有房主能继续';
      if (st.phase !== 'reveal') return '现在不能继续';
      const r = st.result;
      if (r?.tie) beginSpeak(st, r.tie.filter((j) => st.players[j].alive), true);
      else beginSpeak(st, alive(st), false);
      return null;
    }
    default: return '不认识的操作';
  }
}

// 每个人能看到的那部分：自己的词；别人的身份只有出局时亮出来，结束时全部亮出
export function viewFor(st, pid) {
  const me = idx(st, pid);
  const over = st.phase === 'over';
  const showVotes = st.phase === 'reveal' || over;
  return {
    room: st.room, phase: st.phase, gameNo: st.gameNo, round: st.round, me, isHost: pid === st.hostId,
    cfg: st.cfg, cat: st.cat, spies: st.spies || 0, blank: !!st.blank,
    tie: st.tie, order: st.order, pos: st.pos, speaker: speaker(st), cands: st.cands,
    result: st.result && (st.phase === 'reveal' || over) ? st.result : null,
    winner: st.winner, words: over ? st.words : null, voters: st.phase === 'vote' ? voters(st) : [],
    ids: pid === st.hostId ? st.players.map((p) => p.id) : null,
    players: st.players.map((p, i) => ({
      name: p.name, av: p.av, stars: p.stars, bot: p.bot, online: p.online !== false, alive: p.alive, late: !!p.late,
      said: p.said, hist: p.hist || [],
      voted: p.vote >= 0, vote: showVotes || i === me ? p.vote : -1, why: showVotes ? p.why || '' : '',
      role: over || !p.alive || (i === me && p.role === 'blank') ? p.role : '',
      word: i === me || over ? p.word : null,
      outRound: p.outRound || 0,
    })),
    ev: st.ev, log: st.log.slice(-80),
  };
}

// 村民：只凭自己看得到的那份局面说话、投票。botMove(v) 或旧写法 botMove(st, pid)
export function botMove(s, pid) {
  const v = pid === undefined ? s : viewFor(s, pid);
  if (v.me < 0) return null;
  if (v.phase === 'speak' && v.speaker === v.me) return { type: 'say', text: describe(v) };
  if (v.phase === 'vote' && v.voters.includes(v.me) && !v.players[v.me].voted) return accuse(v);
  return null;
}
