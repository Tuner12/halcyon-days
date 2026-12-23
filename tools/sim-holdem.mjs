// 德州扑克引擎 + 机器人的随机模拟：node tools/sim-holdem.mjs [手数]
// 检查：筹码总量守恒、边池分配（独立算一遍对账）、视图不泄露别人底牌、每手都能打完、机器人决策不极端。
import * as E from '../games/holdem/engine.js?v=20261130153552';
import { decide, BOT_NAMES } from '../games/holdem/bots.js?v=20261130153552';
import { spec } from '../src/places/holdem/rules.js';
import { score } from '../src/places/holdem/bots.js';

const HANDS = +process.argv[2] || 600;
const errors = [];
const fail = (msg) => { if (errors.length < 30) errors.push(msg); };
const rnd = Math.random;
const pick = (a) => a[Math.floor(rnd() * a.length)];

const stats = { hands: 0, showdowns: 0, sidepots: 0, splits: 0, uncontested: 0, runouts: 0, timeouts: 0, rejected: 0, botActs: {}, botHands: 0, botVpip: 0 };
const bump = (k) => { stats.botActs[k] = (stats.botActs[k] || 0) + 1; };

const seats = (st) => st.players.filter(Boolean);
const bank = (st) => seats(st).reduce((s, p) => s + p.buyin, 0) + removedBuyin;
const onTable = (st) => seats(st).reduce((s, p) => s + p.chips + (st.phase === 'hand' && p.inHand ? p.total : 0), 0) + removedChips;
let removedBuyin = 0, removedChips = 0;

function checkMoney(st, where) {
  const a = bank(st), b = onTable(st);
  if (a !== b) fail(`筹码不守恒 @${where}: 买入 ${a} / 桌上 ${b}`);
  for (const p of seats(st)) if (p.chips < 0 || !Number.isInteger(p.chips)) fail(`筹码异常 ${p.name}=${p.chips} @${where}`);
}

// 底牌泄露：每个人的视图里不能出现别人没亮的底牌
function checkLeak(st, where) {
  for (const viewer of seats(st)) {
    const v = E.viewFor(st, viewer.id);
    const json = JSON.stringify(v);
    const shown = new Set(st.result?.shown || []);
    st.players.forEach((p, j) => {
      if (!p || p === viewer || !p.inHand || !p.hole.length) return;
      const ok = (st.phase === 'done' && shown.has(j)) || (st.phase === 'hand' && st.runout && !p.folded);
      if (ok) return;
      for (const c of p.hole) if (json.includes(`"${c}"`)) fail(`泄露：${viewer.name} 看到了 ${p.name} 的 ${c} @${where}`);
      if (v.players[j].hole !== null) fail(`泄露：${viewer.name} 的视图里 ${p.name}.hole 不是 null @${where}`);
    });
  }
}

// 独立算一遍摊牌分钱，和引擎结果对账
function expectedPayout(st) {
  const ps = st.players;
  const inH = ps.map((p, i) => (p && p.inHand ? i : -1)).filter((i) => i >= 0);
  const live = inH.filter((i) => !ps[i].folded);
  const pay = {};
  if (live.length === 1) { pay[live[0]] = inH.reduce((s, i) => s + ps[i].total, 0); return pay; }
  const score = {};
  for (const i of live) score[i] = E.best([...ps[i].hole, ...st.board]).score;
  const lv = [...new Set(inH.map((i) => ps[i].total).filter((x) => x > 0))].sort((a, b) => a - b);
  const pots = [];
  let prev = 0;
  for (const L of lv) {
    const amt = inH.reduce((s, i) => s + Math.max(0, Math.min(ps[i].total, L) - prev), 0);
    const elig = live.filter((i) => ps[i].total >= L);
    prev = L;
    if (!amt) continue;
    if (!elig.length) { pots.at(-1).amt += amt; continue; }
    if (pots.length && pots.at(-1).elig.join() === elig.join()) pots.at(-1).amt += amt;
    else pots.push({ amt, elig });
  }
  for (const pt of pots) {
    let top = null, win = [];
    for (const i of pt.elig) {
      const c = top ? E.cmp(score[i], top) : 1;
      if (c > 0) { top = score[i]; win = [i]; } else if (c === 0) win.push(i);
    }
    if (win.length > 1) stats.splits++;
    const share = Math.floor(pt.amt / win.length);
    let odd = pt.amt - share * win.length;
    for (let n = 1; n <= 9; n++) {
      const j = (st.button + n) % 9;
      if (!win.includes(j)) continue;
      pay[j] = (pay[j] || 0) + share + (odd > 0 ? 1 : 0); odd--;
    }
  }
  if (pots.length > 1) stats.sidepots++;
  return pay;
}

let botSeq = 0;
function addBot(st) {
  const used = new Set(seats(st).map((p) => p.name));
  const name = BOT_NAMES.find((n) => !used.has(n)) || `机器人${++botSeq}`;
  return E.act(st, st.hostId, { type: 'addbot', id: `bot_${++botSeq}`, name, av: '012345' });
}

function randomAction(st, p) {
  const toCall = st.currentBet - p.bet;
  const r = rnd();
  if (r < 0.15) return { type: 'fold' };
  if (r < 0.3) return { type: 'check' };
  if (r < 0.55) return { type: 'call' };
  if (r < 0.62) return { type: 'allin' };
  if (r < 0.66) return { type: 'raise', to: st.currentBet + 1 }; // 多半不合法，测拒绝
  return { type: 'raise', to: st.currentBet + Math.max(st.minRaise, Math.floor(rnd() * (p.chips + 1))) + (toCall > 0 ? 0 : 0) };
}

function newTable() {
  const st = E.newGame('SIM', 'h0');
  removedBuyin = 0; removedChips = 0;
  E.act(st, 'h0', { type: 'config', stack: pick(E.STACKS), bb: pick(E.BLINDS)[1], timer: pick(E.TIMERS) });
  E.act(st, 'h0', { type: 'join', name: '房主' });
  const humans = 1 + Math.floor(rnd() * 3);
  for (let k = 1; k < humans; k++) E.act(st, `u${k}`, { type: 'join', name: `玩家${k}` });
  const bots = Math.max(0, Math.floor(rnd() * 9) - humans + 1);
  for (let k = 0; k < bots; k++) addBot(st);
  return st;
}

let st = newTable();
for (let h = 0; h < HANDS; h++) {
  if (h % 60 === 0 && h) st = newTable();
  // 两手之间的杂事：补码、暂离、换座、加减机器人
  if (st.phase !== 'hand') {
    for (const p of seats(st)) {
      if (p.chips === 0 || (p.chips < st.stack && rnd() < 0.05)) E.act(st, p.id, { type: 'rebuy' });
      if (!p.bot && rnd() < 0.04) E.act(st, p.id, { type: 'sitout', on: !p.sitout });
    }
    if (rnd() < 0.08 && seats(st).length < 9) addBot(st);
    if (rnd() < 0.05) {
      const b = seats(st).find((p) => p.bot);
      if (b) { removedBuyin += b.buyin; removedChips += b.chips; E.act(st, 'h0', { type: 'kickbot', id: b.id }); }
    }
    if (rnd() < 0.05) {
      const p = pick(seats(st)), free = st.players.map((x, i) => (x ? -1 : i)).filter((i) => i >= 0);
      if (free.length) E.act(st, p.id, { type: 'move', seat: pick(free) });
    }
    if (rnd() < 0.03) E.act(st, 'h0', { type: 'config', bb: pick(E.BLINDS)[1] });
    checkMoney(st, `第 ${h} 手前`);
  }
  const start = Object.fromEntries(seats(st).map((p) => [p.id, p.chips]));
  const err = E.act(st, 'h0', { type: 'start' });
  if (err) {
    for (const p of seats(st)) { p.sitout = false; if (p.chips === 0) E.act(st, p.id, { type: 'rebuy' }); }
    if (seats(st).length < 2) addBot(st);
    continue;
  }
  stats.hands++;
  checkMoney(st, `第 ${h} 手开局`);
  checkLeak(st, `第 ${h} 手开局`);
  const botsIn = seats(st).filter((p) => p.bot && p.inHand);
  stats.botHands += botsIn.length;
  const vpip = new Set();
  let steps = 0, sawRunout = false;
  // 中途有人加入、有人掉线暂离
  if (rnd() < 0.1 && seats(st).length < 9) E.act(st, `late${h}`, { type: 'join', name: `迟到${h}` });
  while (st.phase === 'hand') {
    if (++steps > 400) { fail(`第 ${h} 手卡住了：${steps} 步还没结束`); break; }
    const p = st.players[st.turn];
    if (!p) { fail(`第 ${h} 手轮到了空座 ${st.turn}`); break; }
    if (!p.inHand || p.folded || p.allin) { fail(`第 ${h} 手轮到了不该行动的人 ${p.name}`); break; }
    const before = st.actSeq;
    let a, r;
    if (rnd() < 0.03) { a = { type: 'timeout', seq: st.actSeq }; r = E.act(st, 'h0', a); stats.timeouts++; }
    else if (p.bot || rnd() < 0.5) {
      const v = E.viewFor(st, p.id);
      a = decide(v, rnd);
      if (p.bot) { bump(a.type); if (st.street === 0 && a.type !== 'fold' && a.type !== 'check') vpip.add(p.id); }
      r = E.act(st, p.id, a);
      if (r) fail(`机器人 ${p.name} 出了不合法的动作 ${JSON.stringify(a)}：${r}`);
    } else {
      a = randomAction(st, p);
      r = E.act(st, p.id, a);
    }
    if (r) { stats.rejected++; if (st.actSeq !== before) fail(`被拒绝的动作也推进了回合：${JSON.stringify(a)}`); }
    // 别人乱发动作必须被拒
    const other = seats(st).find((q) => q !== st.players[st.turn] && q.inHand);
    if (other && st.phase === 'hand' && rnd() < 0.05 && !E.act(st, other.id, { type: 'call' }) && other !== st.players[st.turn]) fail('没轮到的人也能行动');
    if (st.runout) sawRunout = true;
    checkMoney(st, `第 ${h} 手第 ${steps} 步`);
    if (rnd() < 0.25) checkLeak(st, `第 ${h} 手第 ${steps} 步`);
  }
  stats.botVpip += vpip.size;
  if (sawRunout) stats.runouts++;
  if (st.phase !== 'done') continue;
  checkLeak(st, `第 ${h} 手结束`);
  if (st.result.uncontested) stats.uncontested++; else stats.showdowns++;
  if (st.board.length !== 5 && !st.result.uncontested) fail(`第 ${h} 手摊牌时公共牌只有 ${st.board.length} 张`);
  const pay = expectedPayout(st);
  st.players.forEach((p, i) => {
    if (!p || !(p.id in start)) return;
    const want = start[p.id] - (p.inHand ? p.total : 0) + (pay[i] || 0);
    if (p.chips !== want) fail(`第 ${h} 手分钱不对：${p.name} 得到 ${p.chips}，应为 ${want}（投入 ${p.total}，底池分得 ${pay[i] || 0}）`);
  });
  checkMoney(st, `第 ${h} 手结算`);
}

const acts = Object.values(stats.botActs).reduce((a, b) => a + b, 0) || 1;
const pct = (k) => `${((stats.botActs[k] || 0) / acts * 100).toFixed(1)}%`;
console.log(`打了 ${stats.hands} 手：摊牌 ${stats.showdowns}（含边池 ${stats.sidepots}、平分 ${stats.splits}），无人跟 ${stats.uncontested}，全下发完 ${stats.runouts}，超时 ${stats.timeouts}，被拒动作 ${stats.rejected}`);
console.log(`机器人动作 ${acts} 次：弃牌 ${pct('fold')} 过牌 ${pct('check')} 跟注 ${pct('call')} 加注 ${pct('raise')} 全下 ${pct('allin')}；入池率 ${(stats.botVpip / Math.max(1, stats.botHands) * 100).toFixed(1)}%`);
const allinRate = (stats.botActs.allin || 0) / acts, foldRate = (stats.botActs.fold || 0) / acts;
if (allinRate > 0.12) fail(`机器人全下太多：${(allinRate * 100).toFixed(1)}%`);
if (foldRate > 0.7) fail(`机器人弃牌太多：${(foldRate * 100).toFixed(1)}%`);
if (!stats.sidepots) fail('没有跑到边池');
// —— 岛上那张桌子：六位村民各按脾气打，座位排紧、自动补码；快速算牌和引擎对账 ——
{
  const D = [...'23456789TJQKA'].flatMap((r) => [...'shdc'].map((s) => r + s)), code = (c) => '23456789TJQKA'.indexOf(c[0]) * 4 + 'shdc'.indexOf(c[1]), draw = () => { const d = [...D]; return Array.from({ length: 7 }, () => d.splice(Math.floor(rnd() * d.length), 1)[0]); };
  for (let i = 0; i < 3000; i++) { const a = draw(), b = draw(); if (Math.sign(E.cmp(E.best(a).score, E.best(b).score)) !== Math.sign(score(a.map(code)) - score(b.map(code)))) fail(`算牌不一致 ${a.join(' ')} / ${b.join(' ')}`); }
  const G = spec.engine, who = ['tom', 'maggie', 'jorn', 'bard', 'karl', 'knight'], tally = Object.fromEntries(who.map((w) => [w, { hands: 0, in: 0, up: 0, net: 0 }])); let k = 0, n = 0, flop = 0;
  const t = G.newGame('SIM', 'bot_0'); for (const w of who) G.act(t, `bot_${k++}`, { type: 'join', name: w, av: w }); if (G.act(t, 'x', { type: 'join', name: '多', av: 'monk' }) !== '座位满了') fail('第七个人也坐下了');
  for (let h = 0; h < Math.max(120, HANDS / 3); h++) {
    if (G.act(t, 'bot_0', { type: 'start' })) { fail('村民这桌开不了局'); break; } let guard = 0, lastK = t.ev.k; if (t.ev.type !== 'hand') fail('开局没有 hand 事件'); const before = t.players.map((p) => p.chips + p.total), vp = new Set();
    while (t.phase === 'hand' && ++guard < 300) { const i = t.turn, p = t.players[i], a = G.botMove(G.viewFor(t, p.id)), paid = p.chips; if (t.street === 0 && !/fold|check/.test(a.type)) vp.add(i); if (/raise|allin/.test(a.type)) tally[p.av].up++; const r = G.act(t, p.id, a); if (r) { fail(`村民 ${p.name} 出了不合法的动作 ${JSON.stringify(a)}：${r}`); break; } if (t.ev.type !== 'act' || t.ev.who !== i || t.ev.k <= lastK) fail('动作事件不对'); lastK = t.ev.k; if (t.phase === 'hand' && paid - p.chips !== t.ev.put - (t.ev.back?.who === i ? t.ev.back.x : 0)) fail('事件里的数和账对不上'); }
    if (t.phase !== 'done') { fail('村民这桌卡住了'); break; } n++; if (t.board.length) flop++; t.players.forEach((p, i) => { const q = tally[p.av]; q.hands++; if (vp.has(i)) q.in++; q.net += p.chips - before[i]; }); if (t.players.reduce((s, p) => s + p.chips - p.buyin, 0)) fail('村民这桌账不平');
  }
  console.log(`村民桌 ${n} 手，${(flop / n * 100).toFixed(0)}% 看到翻牌；入池率 / 每手加注：` + who.map((w) => `${w} ${(tally[w].in / tally[w].hands * 100).toFixed(0)}% ${(tally[w].up / tally[w].hands).toFixed(2)}`).join('，'));
}
if (errors.length) { console.log(`\n${errors.length} 个错误：`); errors.forEach((e) => console.log(' - ' + e)); process.exit(1); }
console.log('零错误');
