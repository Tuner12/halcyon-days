// 魔法药膳师 · 规则引擎（纯逻辑，只在房主浏览器里运行）

export const SPELLS = [
  null,
  { n: 1, name: '凤凰羽',   emoji: '🪶', desc: '掷骰 1–3，其他人各扣相应体力；喊错自己扣', color: '#d24f36' },
  { n: 2, name: '影月菇',   emoji: '🍄', desc: '其他人各 -1 体力，你 +1 体力', color: '#7d55b8' },
  { n: 3, name: '安眠莲',   emoji: '🪷', desc: '掷骰 1–3，你回相应体力',   color: '#d77fa3' },
  { n: 4, name: '窥梦露',   emoji: '🔮', desc: '拿走一块秘境食材，轮末活着每块 +1 分', color: '#4f8a63' },
  { n: 5, name: '雷鸣姜',   emoji: '⚡', desc: '上家和下家各 -1 体力',      color: '#c99312' },
  { n: 6, name: '霜晶薄荷', emoji: '❄️', desc: '下家 -1 体力',              color: '#3497bb' },
  { n: 7, name: '夜鸣果',   emoji: '🫐', desc: '上家 -1 体力',              color: '#3f56b0' },
  { n: 8, name: '回春蜜',   emoji: '🍯', desc: '你 +1 体力',                color: '#b9772a' },
];
const die = () => 1 + Math.floor(Math.random() * 3);

export const HAND = 5, MAX_HP = 6, WIN = 8, SECRET = 4;
export const MIN_P = 2, MAX_P = 4;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function newGame(room, hostId) {
  return {
    room, hostId, phase: 'lobby', round: 0, players: [], turn: 0, starter: -1,
    lastCast: 0, casted: false, pool: [], secret: [], used: Array(9).fill(0),
    log: [], seq: 0, result: null, winners: null,
  };
}

const idx = (st, pid) => st.players.findIndex((p) => p.id === pid);
const log = (st, text, kind = '') => {
  st.log.push({ text, kind, k: ++st.seq });
  if (st.log.length > 80) st.log.splice(0, st.log.length - 80);
};

function dealRound(st) {
  const bag = [];
  for (let n = 1; n <= 8; n++) for (let k = 0; k < n; k++) bag.push(n);
  shuffle(bag);
  st.secret = bag.splice(0, SECRET);
  // 人少时正面朝上移出一部分，所有人都看得到（2 人 12 块，3 人 6 块）
  st.open = bag.splice(0, { 2: 12, 3: 6 }[st.players.length] || 0).sort((a, b) => a - b);
  for (const p of st.players) {
    p.hand = bag.splice(0, HAND).sort((a, b) => a - b);
    p.hp = MAX_HP;
    p.owl = [];
  }
  st.pool = bag;
  st.used = Array(9).fill(0);
  st.round += 1;
  // 第一轮随机；之后由上一轮最后出手的人的下家先出
  st.starter = st.lastActor == null ? Math.floor(Math.random() * st.players.length) : (st.lastActor + 1) % st.players.length;
  st.turn = st.starter;
  st.lastCast = 0;
  st.casted = false;
  st.result = null;
  st.phase = 'play';
  log(st, `第 ${st.round} 轮，${st.players[st.turn].name} 先出`, 'sys');
}

function hurt(st, i, d) {
  const p = st.players[i];
  p.hp = Math.max(0, Math.min(MAX_HP, p.hp + d));
}

function endTurn(st) {
  const p = st.players[st.turn];
  while (p.hand.length < HAND && st.pool.length) p.hand.push(st.pool.pop());
  p.hand.sort((a, b) => a - b);
  st.turn = (st.turn + 1) % st.players.length;
  st.lastCast = 0;
  st.casted = false;
}

// 检查本轮是否结束；结束则结算。返回 true 表示已结束。
function checkRoundEnd(st, caster) {
  st.lastActor = caster;
  const ko = st.players.map((p, i) => (p.hp <= 0 ? i : -1)).filter((i) => i >= 0);
  const emptied = st.players[caster].hand.length === 0 && st.players[caster].hp > 0;
  if (!ko.length && !emptied) return false;

  const gain = st.players.map(() => 0);
  const lines = [];
  if (emptied) {
    gain[caster] += 3;
    lines.push(`${st.players[caster].name} 出完了手上的食材，拿 3 分`);
    st.players.forEach((p, i) => { if (i !== caster && p.hp > 0) gain[i] += 1; });
  } else {
    st.players.forEach((p, i) => { if (p.hp > 0) gain[i] += 1; });
    const cp = st.players[caster];
    if (cp.hp > 0 && ko.some((i) => i !== caster)) {
      gain[caster] += 2;
      lines.push(`${cp.name} 放倒了人，拿 3 分`);
    }
  }
  if (ko.length) lines.unshift(`${ko.map((i) => st.players[i].name).join('、')} 倒下了`);
  lines.push(emptied || gain[caster] >= 3 ? '其他活着的人各 1 分' : '活着的人各 1 分');
  st.players.forEach((p, i) => {
    if (p.hp > 0 && p.owl.length) { gain[i] += p.owl.length; lines.push(`${p.name} 拿了 ${p.owl.length} 块秘境食材，+${p.owl.length} 分`); }
  });
  st.players.forEach((p, i) => { p.score += gain[i]; });
  st.result = { lines, gain, secret: st.secret.slice() };
  lines.forEach((l) => log(st, l, 'sys'));

  const top = Math.max(...st.players.map((p) => p.score));
  if (top >= WIN) {
    // 平分时先比这一轮得分，再比剩余体力，还平就并列
    let cand = st.players.map((p, i) => i).filter((i) => st.players[i].score === top);
    for (const key of [(i) => gain[i], (i) => st.players[i].hp]) {
      const m = Math.max(...cand.map(key));
      cand = cand.filter((i) => key(i) === m);
    }
    st.winners = cand.map((i) => st.players[i].name);
    st.phase = 'over';
    log(st, `${st.winners.join('、')} 赢了，${top} 分${st.players.filter((p) => p.score === top).length > st.winners.length ? '（同分比本轮得分和剩余体力）' : ''}`, 'win');
  } else {
    st.phase = 'roundEnd';
  }
  return true;
}

// 执行动作。成功返回 null，失败返回错误文字。
export function act(st, pid, a) {
  for (const p of st.players) p.owl ||= []; // 兼容旧存档
  const i = idx(st, pid);
  switch (a.type) {
    case 'join': {
      if (i >= 0) { st.players[i].name = a.name || st.players[i].name; return null; }
      if (st.phase !== 'lobby') return '游戏已开始，无法加入';
      if (st.players.length >= MAX_P) return '房间已满';
      st.players.push({ id: pid, name: (a.name || '玩家').slice(0, 10), hp: MAX_HP, score: 0, hand: [], owl: [] });
      log(st, `${st.players.at(-1).name} 进来了`, 'sys');
      return null;
    }
    case 'leave': {
      if (st.phase !== 'lobby' || i < 0) return null;
      log(st, `${st.players[i].name} 离开了`, 'sys');
      st.players.splice(i, 1);
      return null;
    }
    case 'start': {
      if (pid !== st.hostId) return '只有房主能开始';
      if (st.phase === 'lobby') {
        if (st.players.length < MIN_P) return `至少 ${MIN_P} 人才能开始`;
        st.players.forEach((p) => { p.score = 0; });
        dealRound(st);
        return null;
      }
      if (st.phase === 'roundEnd') { dealRound(st); return null; }
      if (st.phase === 'over') {
        st.players.forEach((p) => { p.score = 0; });
        st.round = 0; st.winners = null; st.log = []; st.lastActor = null;
        dealRound(st);
        return null;
      }
      return '现在不能开始';
    }
    case 'cast': {
      if (st.phase !== 'play') return '现在不能出';
      if (i !== st.turn) return '还没轮到你';
      const n = a.n | 0;
      const sp = SPELLS[n];
      if (!sp) return '没有这个编号';
      if (n < st.lastCast) return `这回合只能喊 ${st.lastCast} 号或更大的`;
      const me = st.players[i];
      const N = st.players.length;
      st.casted = true;
      st.lastCast = n;
      const k = me.hand.indexOf(n);
      if (k < 0) {
        const d = n === 1 ? die() : 1;
        hurt(st, i, -d);
        log(st, `${me.name} 喊 ${n} 号${sp.name}，手里没有${n === 1 ? `，掷出 ${d}` : ''}，-${d} 体力`, 'fail');
        if (!checkRoundEnd(st, i)) endTurn(st);
        return null;
      }
      me.hand.splice(k, 1);
      st.used[n] += 1;
      const others = st.players.map((_, j) => j).filter((j) => j !== i);
      const nx = (i + 1) % N, pv = (i - 1 + N) % N;
      let extra = '';
      switch (n) {
        case 1: { const d = die(); others.forEach((j) => hurt(st, j, -d)); extra = `，掷出 ${d}，其他人各 -${d} 体力`; break; }
        case 2: others.forEach((j) => hurt(st, j, -1)); hurt(st, i, 1); extra = '，其他人各 -1 体力，自己 +1 体力'; break;
        case 3: { const d = die(); hurt(st, i, d); extra = `，掷出 ${d}，+${d} 体力`; break; }
        case 4:
          if (st.secret.length) { me.owl.push(st.secret.splice(Math.floor(Math.random() * st.secret.length), 1)[0]); extra = '，拿走一块秘境食材'; }
          else extra = '，可秘境已经空了';
          break;
        case 5: [...new Set([pv, nx])].forEach((j) => hurt(st, j, -1)); extra = `，${[...new Set([pv, nx])].map((j) => st.players[j].name).join('、')} -1 体力`; break;
        case 6: hurt(st, nx, -1); extra = `，${st.players[nx].name} -1 体力`; break;
        case 7: hurt(st, pv, -1); extra = `，${st.players[pv].name} -1 体力`; break;
        case 8: hurt(st, i, 1); extra = '，+1 体力'; break;
      }
      log(st, `${me.name} 出 ${n} 号${sp.name}${extra}`, 'ok');
      checkRoundEnd(st, i);
      return null;
    }
    case 'skip': {
      // 房主替掉线的人结束回合（不扣体力）
      if (pid !== st.hostId) return '只有房主能操作';
      const t = st.players[st.turn];
      if (st.phase !== 'play' || !t || t.online !== false) return '只能跳过掉线的人';
      log(st, `${t.name} 掉线，房主替他结束回合`, 'sys');
      st.lastActor = st.turn;
      endTurn(st);
      return null;
    }
    case 'kick': {
      if (pid !== st.hostId) return '只有房主能操作';
      if (st.phase !== 'lobby') return '开局后不能移除';
      const k = st.players.findIndex((p) => p.id === a.id);
      if (k <= 0) return null;
      log(st, `${st.players[k].name} 被移出房间`, 'sys');
      st.players.splice(k, 1);
      return null;
    }
    case 'end': {
      if (st.phase !== 'play') return '现在不能结束回合';
      if (i !== st.turn) return '还没轮到你';
      if (!st.casted) return '每回合至少要喊一次';
      log(st, `${st.players[i].name} 结束回合`, '');
      st.lastActor = i;
      endTurn(st);
      return null;
    }
    default:
      return '未知动作';
  }
}

// 每个玩家能看到的信息：别人的手牌可见、自己的不可见；牌堆与秘境不可见。
export function viewFor(st, pid) {
  for (const p of st.players) p.owl ||= [];
  const me = idx(st, pid);
  const reveal = st.phase !== 'play';
  return {
    room: st.room, phase: st.phase, round: st.round, turn: st.turn, me,
    ids: pid === st.hostId && st.phase === 'lobby' ? st.players.map((p) => p.id) : null,
    isHost: pid === st.hostId, lastCast: st.lastCast, casted: st.casted,
    used: st.used, open: st.open || [], poolCount: st.pool.length, secretCount: st.secret.length,
    players: st.players.map((p, j) => ({
      name: p.name, hp: p.hp, score: p.score, online: p.online !== false,
      count: p.hand.length, owl: reveal ? p.owl : p.owl.length,
      hand: j === me && !reveal ? null : p.hand,
    })),
    peek: me >= 0 ? st.players[me].owl : [],
    secret: reveal && st.round > 0 ? st.secret : null,
    result: st.result, winners: st.winners,
    log: st.log.slice(-40),
  };
}
