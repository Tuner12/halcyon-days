// 大话酒馆 · 随机对局自测：node tools/sim-tavern.mjs [局数]
// 检查：牌数守恒、视图不泄露别人的手牌和子弹位置、每局恰好一个赢家、不会卡死、非法操作被拒绝
import { newGame, act, viewFor, botMove, PER_FACE, WILDS, FACES, CHAMBERS } from '../games/tavern/engine.js';

const GAMES = +process.argv[2] || 600;
const DECK = PER_FACE * FACES.length + WILDS;
let errs = 0, rounds = 0, plays = 0, calls = 0, deaths = 0, spins = 0, coins = 0, caught = 0, wrong = 0;
const fail = (g, ...m) => { errs++; if (errs < 30) console.log(`#${g}`, ...m); };
const winsBySeat = [0, 0, 0, 0];
const deathAt = Array(6).fill(0), pullAt = Array(6).fill(0);

for (let g = 0; g < GAMES; g++) {
  const n = 2 + (g % 3);
  const ids = ['a', 'b', 'c', 'd'].slice(0, n);
  const st = newGame('T', 'a');
  ids.forEach((id) => act(st, id, { type: 'join', name: id }));
  if (!act(st, 'b', { type: 'start' })) fail(g, '非房主能开局');
  if (act(st, 'a', { type: 'start' })) fail(g, '开不了局');
  if (!act(st, 'z', { type: 'join', name: 'z' })) fail(g, '开局后还能加入');
  const mode = g % 4; // 0 全机器人；1 全随机；2/3 混合
  let guard = 0, lastK = st.ev.k;
  while (st.phase !== 'over' && guard++ < 4000) {
    if (st.phase === 'shot') { act(st, 'a', { type: 'next' }); lastK = st.ev.k; rounds++; continue; }
    // 守恒：手牌 + 桌上 + 没发的 = 20
    if (st.phase === 'play') {
      const inHands = st.players.reduce((s, p) => s + p.hand.length, 0);
      const onTable = st.pile.reduce((s, x) => s + x.n, 0);
      if (inHands + onTable + st.rest !== DECK) fail(g, '牌数不守恒', inHands, onTable, st.rest);
      const all = st.players.flatMap((p) => p.hand.map((c) => c.id));
      if (new Set(all).size !== all.length) fail(g, '牌编号重复');
    }
    // 泄露检查
    for (const p of st.players) {
      const v = viewFor(st, p.id);
      const s = JSON.stringify(v);
      if (s.includes('"lie"') || s.includes('plays') || s.includes('"gun"')) fail(g, '视图泄露了谎话标记或枪的内部状态');
      if (v.phase === 'reveal' && v.shot) fail(g, '扣扳机前就有结果');
      v.players.forEach((q, j) => { if (j !== v.me && q.hand) fail(g, '看到了别人的手牌'); });
      if (v.phase === 'play' && v.reveal) fail(g, '出牌阶段带着翻牌结果');
      if (v.ev?.ids && v.ev.by !== v.me) fail(g, '看到了别人出的是哪几张');
    }
    // 谁该动
    let actor = -1;
    if (st.phase === 'play') actor = st.turn;
    else if (st.phase === 'reveal') actor = st.reveal.loser;
    if (actor < 0 || !st.players[actor].alive) { fail(g, '轮到了不该动的人', st.phase, actor); break; }
    const p = st.players[actor];
    const v = viewFor(st, p.id);
    // 别人乱动应被拒绝
    const other = st.players.find((q, j) => j !== actor);
    if (!act(st, other.id, { type: st.phase === 'play' ? 'call' : 'pull' })) fail(g, '没轮到的人也能动');
    let a;
    const useBot = mode === 0 || (mode >= 2 && actor % 2 === 0);
    if (useBot) a = botMove(v);
    else if (st.phase === 'reveal') a = Math.random() < .5 && p.coin ? { type: 'spin' } : { type: 'pull' };
    else if (st.last && st.last.by !== actor && (v.forced || Math.random() < .35)) a = { type: 'call' };
    else {
      const h = [...p.hand].sort(() => Math.random() - .5);
      a = { type: 'play', ids: h.slice(0, 1 + Math.floor(Math.random() * Math.min(3, h.length))).map((c) => c.id) };
    }
    if (!a) { fail(g, '机器人没给出动作', st.phase); break; }
    if (a.type === 'play' && v.forced) fail(g, '被要求翻牌时还出牌');
    // 非法出牌
    if (a.type === 'play' && !act(st, p.id, { type: 'play', ids: [] })) fail(g, '空出牌被接受');
    if (a.type === 'play' && !act(st, p.id, { type: 'play', ids: [-5] })) fail(g, '出了不存在的牌');
    const pulledBefore = p.gun.pulled, coinBefore = st.players.map((q) => q.coin);
    const e = act(st, p.id, a);
    if (e) { fail(g, '合法操作被拒', a.type, e); break; }
    if (st.ev.k !== lastK + 1) fail(g, '事件序号不连续'); lastK = st.ev.k;
    if (a.type === 'play') plays++;
    if (a.type === 'call') { calls++; if (st.reveal.truth) wrong++; else caught++; }
    if (a.type === 'spin') { spins++; if (p.gun.pulled !== 0) fail(g, '转轮后没重置'); }
    if (a.type === 'pull') {
      if (p.gun.pulled !== pulledBefore + 1) fail(g, '扣扳机计数不对');
      if (st.shot.dead) deaths++;
      if (st.shot.bullet < pulledBefore || st.shot.bullet >= CHAMBERS || st.shot.dead !== (st.shot.bullet === pulledBefore)) fail(g, '子弹位置不对');
      deathAt[pulledBefore] += st.shot.dead ? 1 : 0; pullAt[pulledBefore]++;
      if (pulledBefore >= CHAMBERS) fail(g, '扣了第七枪');
    }
    st.players.forEach((q, j) => { if (q.coin > 1 || q.coin < 0) fail(g, '铜币越界'); if (q.coin > coinBefore[j]) coins++; });
  }
  if (st.phase !== 'over') { fail(g, '卡死了', st.phase); continue; }
  const living = st.players.filter((p) => p.alive);
  if (living.length !== 1 || st.winner !== st.players.indexOf(living[0])) fail(g, '赢家不唯一', living.length, st.winner);
  if (st.out.length !== n - 1) fail(g, '出局名单不对');
  winsBySeat[st.winner]++;
  // 再来一局
  if (act(st, 'a', { type: 'start' }) || st.phase !== 'play' || st.players.some((p) => !p.alive || p.gun.pulled)) fail(g, '再来一局没重置');
}
console.log(`局 ${GAMES}  轮 ${rounds}  出牌 ${plays}  翻牌 ${calls}（拆穿 ${caught} / 冤枉 ${wrong}）  中弹 ${deaths}  转轮 ${spins}  铜币 ${coins}`);
console.log('各座位胜场', winsBySeat.join(' / '));
console.log('第 k 枪中弹率（理论 1/(6-k)）', pullAt.map((n, k) => n ? `${k + 1}:${(deathAt[k] / n).toFixed(2)}/${(1 / (6 - k)).toFixed(2)}` : '').join('  '));
console.log(errs ? `错误 ${errs}` : '零错误');
process.exit(errs ? 1 : 0);
