// 盲咒 · 规则引擎（纯逻辑，只在房主浏览器里运行）

export const SPELLS = [
  null,
  { n: 1, name: '厉火咒', en: 'Fiendfyre', emoji: '🔥', desc: '掷骰 1–3，其他人各失去相应生命。反噬时自己承受', color: '#d9541e', kind: 'all' },
  { n: 2, name: '神锋无影', en: 'Sectumsempra', emoji: '🗡️', desc: '其他人各 -1 生命，你 +1 生命', color: '#7b3a9e', kind: 'drain' },
  { n: 3, name: '呼神护卫', en: 'Expecto Patronum', emoji: '🦌', desc: '掷骰 1–3，你回复相应生命', color: '#5f88bf', kind: 'heal' },
  { n: 4, name: '飞来咒', en: 'Accio', emoji: '🪄', desc: '取走一块密藏符石。轮末你还活着，每块 +1 分', color: '#b8901f', kind: 'steal' },
  { n: 5, name: '霹雳爆炸', en: 'Bombarda', emoji: '💥', desc: '上家和下家各 -1 生命', color: '#9a5f2e', kind: 'both' },
  { n: 6, name: '昏昏倒地', en: 'Stupefy', emoji: '⚡', desc: '下家 -1 生命', color: '#c42a2a', kind: 'next' },
  { n: 7, name: '统统石化', en: 'Petrificus Totalus', emoji: '🗿', desc: '上家 -1 生命', color: '#2a8f7c', kind: 'prev' },
  { n: 8, name: '愈合如初', en: 'Episkey', emoji: '✨', desc: '你 +1 生命', color: '#c4618a', kind: 'self' },
];
const die = () => 1 + Math.floor(Math.random() * 3);

// 进阶规则：开局每人二选一的天赋
export const TALENTS = {
  tough:  { name: '凤凰眼泪', desc: '生命上限 7' },
  ward:   { name: '隐形衣', desc: '每轮第一次反噬不掉生命（回合照样结束）' },
  seer:   { name: '预言球', desc: '每轮开始时，得知自己面前一块符石的编号' },
  lucky:  { name: '福灵剂', desc: '你施放成功时的掷骰结果 +1' },
  hunter: { name: '格兰芬多剑', desc: '你放倒别人时额外 +1 分' },
  greed:  { name: '活点地图', desc: '你取走的密藏符石，轮末每块算 2 分' },
};
export const COMBO = 3; // 一回合内成功施放这么多次，+1 分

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
    room, hostId, phase: 'lobby', adv: true, gameNo: 0, combo: 0, round: 0, players: [], turn: 0, starter: -1,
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
    p.maxHp = p.talent === 'tough' ? MAX_HP + 1 : MAX_HP;
    p.hp = p.maxHp;
    p.owl = [];
    p.wardUsed = false;
    p.known = p.talent === 'seer' && p.hand.length ? [p.hand[Math.floor(Math.random() * p.hand.length)]] : [];
  }
  st.combo = 0;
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
  log(st, `第 ${st.round} 轮，${st.players[st.turn].name} 先手`, 'sys');
}

function hurt(st, i, d) {
  const p = st.players[i];
  p.hp = Math.max(0, Math.min(p.maxHp || MAX_HP, p.hp + d));
}

function endTurn(st) {
  const p = st.players[st.turn];
  while (p.hand.length < HAND && st.pool.length) p.hand.push(st.pool.pop());
  p.hand.sort((a, b) => a - b);
  st.turn = (st.turn + 1) % st.players.length;
  st.lastCast = 0;
  st.casted = false;
  st.combo = 0;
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
    lines.push(`${st.players[caster].name} 用完了手上的符石，拿 3 分`);
    st.players.forEach((p, i) => { if (i !== caster && p.hp > 0) gain[i] += 1; });
  } else {
    st.players.forEach((p, i) => { if (p.hp > 0) gain[i] += 1; });
    const cp = st.players[caster];
    if (cp.hp > 0 && ko.some((i) => i !== caster)) {
      gain[caster] += 2;
      lines.push(`${cp.name} 放倒了人，拿 3 分`);
      if (cp.talent === 'hunter') { gain[caster] += 1; lines.push(`${cp.name} 的「${TALENTS.hunter.name}」再 +1 分`); }
    }
  }
  if (ko.length) lines.unshift(`${ko.map((i) => st.players[i].name).join('、')} 倒下了`);
  lines.push(emptied || gain[caster] >= 3 ? '其他活着的人各 1 分' : '活着的人各 1 分');
  st.players.forEach((p, i) => {
    const per = p.talent === 'greed' ? 2 : 1;
    if (p.hp > 0 && p.owl.length) { gain[i] += p.owl.length * per; lines.push(`${p.name} 藏着 ${p.owl.length} 块密藏符石，+${p.owl.length * per} 分`); }
  });
  st.players.forEach((p, i) => { p.score += gain[i]; });
  st.result = { lines, gain, secret: st.secret.slice() };
  lines.forEach((l) => log(st, l, 'sys'));

  const top = Math.max(...st.players.map((p) => p.score));
  if (top >= WIN) {
    // 平分时先比这一轮得分，再比剩余生命，还平就并列
    let cand = st.players.map((p, i) => i).filter((i) => st.players[i].score === top);
    for (const key of [(i) => gain[i], (i) => st.players[i].hp]) {
      const m = Math.max(...cand.map(key));
      cand = cand.filter((i) => key(i) === m);
    }
    st.winners = cand.map((i) => st.players[i].name);
    st.phase = 'over';
    log(st, `${st.winners.join('、')} 赢了，${top} 分${st.players.filter((p) => p.score === top).length > st.winners.length ? '（同分比本轮得分和剩余生命）' : ''}`, 'win');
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
      if (i >= 0) { st.players[i].name = a.name || st.players[i].name; if (a.stars != null) st.players[i].stars = Math.max(0, Math.min(99, a.stars | 0)); if (/^\d{6}$/.test(a.av || '')) st.players[i].av = a.av; return null; }
      if (st.phase !== 'lobby') return '游戏已开始，无法加入';
      if (st.players.length >= MAX_P) return '房间已满';
      st.players.push({ id: pid, name: (a.name || '玩家').slice(0, 10), hp: MAX_HP, score: 0, hand: [], owl: [], stars: Math.max(0, Math.min(99, a.stars | 0)), av: /^\d{6}$/.test(a.av || '') ? a.av : '', bot: String(pid).startsWith('bot_') });
      log(st, `${st.players.at(-1).name} 进来了`, 'sys');
      return null;
    }
    case 'leave': {
      if (st.phase !== 'lobby' || i < 0) return null;
      log(st, `${st.players[i].name} 离开了`, 'sys');
      st.players.splice(i, 1);
      return null;
    }
    case 'config': {
      if (pid !== st.hostId) return '只有房主能改';
      if (st.phase !== 'lobby') return '开局后不能改';
      st.adv = !!a.adv;
      return null;
    }
    case 'start': {
      if (pid !== st.hostId) return '只有房主能开始';
      if (st.phase === 'roundEnd') { dealRound(st); return null; }
      if (st.phase === 'lobby' || st.phase === 'over') {
        if (st.players.length < MIN_P) return `至少 ${MIN_P} 人才能开始`;
        st.players.forEach((p) => { p.score = 0; p.talent = null; p.offer = null; p.hand = []; p.owl = []; p.known = []; p.maxHp = MAX_HP; p.hp = MAX_HP; });
        st.round = 0; st.winners = null; st.log = []; st.lastActor = null; st.result = null;
        st.gameNo = (st.gameNo || 0) + 1;
        if (st.adv) {
          // 每人发两个不同的天赋备选
          const ids = Object.keys(TALENTS);
          st.players.forEach((p) => { p.offer = shuffle(ids.slice()).slice(0, 2); });
          st.phase = 'draft';
          return null;
        }
        dealRound(st);
        return null;
      }
      return '现在不能开始';
    }
    case 'pick': {
      if (st.phase !== 'draft' || i < 0) return null;
      const me = st.players[i];
      if (me.talent || !me.offer?.includes(a.id)) return null;
      me.talent = a.id;
      if (st.players.every((p) => p.talent)) dealRound(st);
      return null;
    }
    case 'pickall': {
      // 房主替还没选的人随机选，免得有人掉线卡住
      if (pid !== st.hostId || st.phase !== 'draft') return null;
      st.players.forEach((p) => { if (!p.talent) p.talent = p.offer[Math.floor(Math.random() * 2)]; });
      dealRound(st);
      return null;
    }
    case 'cast': {
      if (st.phase !== 'play') return '现在不能施法';
      if (i !== st.turn) return '还没轮到你';
      const n = a.n | 0;
      const sp = SPELLS[n];
      if (!sp) return '没有这个编号';
      if (n < st.lastCast) return `这回合只能施放 ${st.lastCast} 号或更大的`;
      const me = st.players[i];
      const N = st.players.length;
      st.casted = true;
      st.lastCast = n;
      const k = me.hand.indexOf(n);
      const hp0 = st.players.map((p) => p.hp);
      // 给界面播动画用的事件：谁、几号、成没成、骰子、每个人的生命变化
      const emit = (ok, dice, extra = {}) => {
        st.ev = { k: (st.ev?.k || 0) + 1, by: i, n, ok, dice, d: st.players.map((p, j) => p.hp - hp0[j]), ...extra };
      };
      if (k < 0) {
        const d = n === 1 ? die() : 1;
        const warded = me.talent === 'ward' && !me.wardUsed;
        if (warded) me.wardUsed = true; else hurt(st, i, -d);
        emit(false, n === 1 && !warded ? d : 0, { ward: warded });
        log(st, `${me.name} 施放 ${n} 号「${sp.name}」失败${warded ? `，${TALENTS.ward.name}挡下了反噬` : `${n === 1 ? `，掷出 ${d}` : ''}，-${d} 生命`}`, 'fail');
        if (!checkRoundEnd(st, i)) endTurn(st);
        return null;
      }
      me.hand.splice(k, 1);
      st.used[n] += 1;
      const kn = (me.known || []).indexOf(n);
      if (kn >= 0) me.known.splice(kn, 1);
      const lucky = me.talent === 'lucky' ? 1 : 0;
      const others = st.players.map((_, j) => j).filter((j) => j !== i);
      const nx = (i + 1) % N, pv = (i - 1 + N) % N;
      let extra = '', dice = 0, took = false;
      switch (n) {
        case 1: { const d = die() + lucky; dice = d; others.forEach((j) => hurt(st, j, -d)); extra = `，掷出 ${d}，其他人各 -${d} 生命`; break; }
        case 2: others.forEach((j) => hurt(st, j, -1)); hurt(st, i, 1); extra = '，其他人各 -1 生命，自己 +1 生命'; break;
        case 3: { const d = die() + lucky; dice = d; hurt(st, i, d); extra = `，掷出 ${d}，+${d} 生命`; break; }
        case 4:
          if (st.secret.length) { me.owl.push(st.secret.splice(Math.floor(Math.random() * st.secret.length), 1)[0]); took = true; extra = '，取走一块密藏符石'; }
          else extra = '，可密藏已经空了';
          break;
        case 5: [...new Set([pv, nx])].forEach((j) => hurt(st, j, -1)); extra = `，${[...new Set([pv, nx])].map((j) => st.players[j].name).join('、')} -1 生命`; break;
        case 6: hurt(st, nx, -1); extra = `，${st.players[nx].name} -1 生命`; break;
        case 7: hurt(st, pv, -1); extra = `，${st.players[pv].name} -1 生命`; break;
        case 8: hurt(st, i, 1); extra = '，+1 生命'; break;
      }
      st.combo = (st.combo || 0) + 1;
      const comboHit = st.adv && st.combo === COMBO;
      if (comboHit) me.score += 1;
      emit(true, dice, { took, pos: k, combo: st.combo, comboHit });
      log(st, `${me.name} 施放 ${n} 号「${sp.name}」${extra}`, 'ok');
      if (comboHit) log(st, `${me.name} 三连击，+1 分`, 'win');
      checkRoundEnd(st, i);
      return null;
    }
    case 'skip': {
      // 房主替掉线的人结束回合（不扣生命）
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
      if (!st.casted) return '每回合至少要施放一次';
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
    isHost: pid === st.hostId, lastCast: st.lastCast, casted: st.casted, adv: !!st.adv, gameNo: st.gameNo || 0, combo: st.combo || 0,
    offer: me >= 0 && st.phase === 'draft' && !st.players[me].talent ? st.players[me].offer : null,
    known: me >= 0 ? st.players[me].known || [] : [],
    used: st.used, open: st.open || [], poolCount: st.pool.length, secretCount: st.secret.length,
    players: st.players.map((p, j) => ({
      name: p.name, hp: p.hp, maxHp: p.maxHp || MAX_HP, score: p.score, online: p.online !== false, talent: p.talent || null, stars: p.stars || 0, av: p.av || '', bot: !!p.bot,
      count: p.hand.length, owl: reveal ? p.owl : p.owl.length,
      hand: st.phase === 'draft' ? [] : (j === me && !reveal ? null : p.hand),
    })),
    peek: me >= 0 ? st.players[me].owl : [],
    secret: reveal && st.round > 0 ? st.secret : null,
    result: st.result, winners: st.winners, ev: st.ev || null,
    log: st.log.slice(-40),
  };
}
