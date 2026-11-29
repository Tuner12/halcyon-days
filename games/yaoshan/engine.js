// 魔法药膳师 · 规则引擎（纯逻辑，只在房主浏览器里运行）

export const SPELLS = [
  null,
  { n: 1, name: '凤凰羽',   emoji: '🪶', desc: '其他所有人 -3❤',        color: '#e4573d' },
  { n: 2, name: '影月菇',   emoji: '🍄', desc: '其他所有人 -1❤，你 +1❤', color: '#8a5cc7' },
  { n: 3, name: '安眠莲',   emoji: '🪷', desc: '你 +2❤',                color: '#e88bb0' },
  { n: 4, name: '夜鸣果',   emoji: '🫐', desc: '指定一人 -2❤',          color: '#3f5bbf', target: true },
  { n: 5, name: '雷鸣姜',   emoji: '⚡', desc: '下家 -1❤',              color: '#d9a21b' },
  { n: 6, name: '霜晶薄荷', emoji: '❄️', desc: '上家 -1❤',              color: '#3aa6c9' },
  { n: 7, name: '窥梦露',   emoji: '🔮', desc: '偷看一块秘境食材',       color: '#5b8f6a' },
  { n: 8, name: '回春蜜',   emoji: '🍯', desc: '你 +1❤',                color: '#c7832b' },
];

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
  for (const p of st.players) {
    p.hand = bag.splice(0, HAND).sort((a, b) => a - b);
    p.hp = MAX_HP;
    p.peek = [];
  }
  st.pool = bag;
  st.used = Array(9).fill(0);
  st.round += 1;
  st.starter = st.starter < 0 ? Math.floor(Math.random() * st.players.length) : (st.starter + 1) % st.players.length;
  st.turn = st.starter;
  st.lastCast = 0;
  st.casted = false;
  st.result = null;
  st.phase = 'play';
  log(st, `—— 第 ${st.round} 轮开始，${st.players[st.turn].name} 先掌勺 ——`, 'sys');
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
  const ko = st.players.map((p, i) => (p.hp <= 0 ? i : -1)).filter((i) => i >= 0);
  const emptied = st.players[caster].hand.length === 0 && st.players[caster].hp > 0;
  if (!ko.length && !emptied) return false;

  const gain = st.players.map(() => 0);
  const lines = [];
  if (emptied) {
    gain[caster] += 3;
    lines.push(`${st.players[caster].name} 用光了全部食材，+3 分`);
    st.players.forEach((p, i) => { if (i !== caster && p.hp > 0) gain[i] += 1; });
  } else {
    st.players.forEach((p, i) => { if (p.hp > 0) gain[i] += 1; });
    const cp = st.players[caster];
    if (cp.hp > 0 && ko.some((i) => i !== caster)) {
      gain[caster] += 2;
      lines.push(`${cp.name} 放倒了对手，额外 +2 分`);
    }
  }
  if (ko.length) lines.unshift(`${ko.map((i) => st.players[i].name).join('、')} 被呛晕了！`);
  lines.push('存活者各 +1 分');
  st.players.forEach((p, i) => { p.score += gain[i]; });
  st.result = { lines, gain, secret: st.secret.slice() };
  lines.forEach((l) => log(st, l, 'sys'));

  const top = Math.max(...st.players.map((p) => p.score));
  if (top >= WIN) {
    st.winners = st.players.filter((p) => p.score === top).map((p) => p.name);
    st.phase = 'over';
    log(st, `🏆 ${st.winners.join('、')} 成为最强药膳师！`, 'win');
  } else {
    st.phase = 'roundEnd';
  }
  return true;
}

// 执行动作。成功返回 null，失败返回错误文字。
export function act(st, pid, a) {
  const i = idx(st, pid);
  switch (a.type) {
    case 'join': {
      if (i >= 0) { st.players[i].name = a.name || st.players[i].name; return null; }
      if (st.phase !== 'lobby') return '游戏已开始，无法加入';
      if (st.players.length >= MAX_P) return '房间已满';
      st.players.push({ id: pid, name: (a.name || '药膳师').slice(0, 10), hp: MAX_HP, score: 0, hand: [], peek: [] });
      log(st, `${st.players.at(-1).name} 进入了厨房`, 'sys');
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
        st.round = 0; st.winners = null; st.log = [];
        dealRound(st);
        return null;
      }
      return '现在不能开始';
    }
    case 'cast': {
      if (st.phase !== 'play') return '现在不是出招时间';
      if (i !== st.turn) return '还没轮到你';
      const n = a.n | 0;
      const sp = SPELLS[n];
      if (!sp) return '没有这道菜';
      if (n < st.lastCast) return `这一回合只能做编号 ≥ ${st.lastCast} 的菜`;
      let t = -1;
      if (sp.target) {
        t = a.target | 0;
        if (t === i || !st.players[t] || st.players[t].hp <= 0) return '请选择一位对手';
      }
      const me = st.players[i];
      st.casted = true;
      st.lastCast = n;
      const k = me.hand.indexOf(n);
      if (k < 0) {
        hurt(st, i, -1);
        log(st, `${me.name} 想做 ${sp.emoji}${sp.name}，可手里根本没有——翻车 -1❤`, 'fail');
        if (!checkRoundEnd(st, i)) endTurn(st);
        return null;
      }
      me.hand.splice(k, 1);
      st.used[n] += 1;
      const others = st.players.map((_, j) => j).filter((j) => j !== i);
      const N = st.players.length;
      let extra = '';
      switch (n) {
        case 1: others.forEach((j) => hurt(st, j, -3)); break;
        case 2: others.forEach((j) => hurt(st, j, -1)); hurt(st, i, 1); break;
        case 3: hurt(st, i, 2); break;
        case 4: hurt(st, t, -2); extra = ` → ${st.players[t].name}`; break;
        case 5: hurt(st, (i + 1) % N, -1); extra = ` → ${st.players[(i + 1) % N].name}`; break;
        case 6: hurt(st, (i - 1 + N) % N, -1); extra = ` → ${st.players[(i - 1 + N) % N].name}`; break;
        case 7: {
          const left = st.secret.map((_, j) => j).filter((j) => !me.peek.includes(j));
          if (left.length) { me.peek.push(left[Math.floor(Math.random() * left.length)]); extra = '，偷看了一块秘境食材'; }
          else extra = '，但秘境已经全看过了';
          break;
        }
        case 8: hurt(st, i, 1); break;
      }
      log(st, `${me.name} 端出 ${sp.emoji}${sp.name}（${sp.desc}）${extra}`, 'ok');
      checkRoundEnd(st, i);
      return null;
    }
    case 'end': {
      if (st.phase !== 'play') return '现在不能结束回合';
      if (i !== st.turn) return '还没轮到你';
      if (!st.casted) return '每回合至少要做一道菜';
      log(st, `${st.players[i].name} 收手了`, '');
      endTurn(st);
      return null;
    }
    default:
      return '未知动作';
  }
}

// 每个玩家能看到的信息：别人的手牌可见、自己的不可见；牌堆与秘境不可见。
export function viewFor(st, pid) {
  const me = idx(st, pid);
  const reveal = st.phase !== 'play';
  return {
    room: st.room, phase: st.phase, round: st.round, turn: st.turn, me,
    isHost: pid === st.hostId, lastCast: st.lastCast, casted: st.casted,
    used: st.used, poolCount: st.pool.length, secretCount: st.secret.length,
    players: st.players.map((p, j) => ({
      name: p.name, hp: p.hp, score: p.score, online: p.online !== false,
      count: p.hand.length,
      hand: j === me && !reveal ? null : p.hand,
    })),
    peek: me >= 0 ? st.players[me].peek.map((j) => st.secret[j]) : [],
    secret: reveal && st.round > 0 ? st.secret : null,
    result: st.result, winners: st.winners,
    log: st.log.slice(-40),
  };
}
