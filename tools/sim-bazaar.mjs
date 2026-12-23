// 德国心脏病 · 随机对局自测：node tools/sim-bazaar.mjs [局数]
// 检查：牌数守恒、牌编号不重复、拍对拍错判得对、抢跑和过期的铃声按规则处理、轮到的人一定活着且有牌、
// 56 张全部发完、剩两人时最后一铃收场、每局恰好一个赢家、不会卡死、非法操作被拒绝、视图不泄露没翻开的牌
import { newGame, act, viewFor, botReact, fiveOf, SKILL, clock, MIN_RT, MAX_FLIPS } from '../games/bazaar/engine.js';

clock.now = () => 0;
const WHO = Object.keys(SKILL);
const GAMES = +process.argv[2] || 800;
let errs = 0, flips = 0, goods = 0, bads = 0, earlies = 0, stale = 0, capped = 0, outs = 0, falseBot = 0, botRings = 0, finals = 0;
const lens = [];
const fail = (g, ...m) => { errs++; if (errs < 30) console.log(`#${g}`, ...m); };
const total = (st) => st.players.reduce((s, p) => s + p.deck.length + p.up.length, 0);

for (let g = 0; g < GAMES; g++) {
  const n = 2 + (g % 5);
  const ids = ['a', 'b', 'c', 'd', 'e', 'f'].slice(0, n);
  const st = newGame('B', 'a');
  ids.forEach((id) => act(st, id, { type: 'join', name: id }));
  if (!act(st, 'b', { type: 'start' })) fail(g, '非房主能开局');
  if (act(st, 'a', { type: 'start' })) fail(g, '开不了局');
  if (!act(st, 'z', { type: 'join', name: 'z' })) fail(g, '开局后还能加入');
  const CARDS = 56, sizes = st.players.map((p) => p.deck.length);
  if (Math.max(...sizes) - Math.min(...sizes) > 1) fail(g, '发得不匀', sizes);
  if (total(st) !== CARDS) fail(g, '发牌数不对', total(st), CARDS);
  const mode = g % 3; // 0 机器人眼力；1 乱拍；2 混合
  let guard = 0;
  while (st.phase !== 'over' && guard++ < 6000) {
    if (total(st) !== CARDS) { fail(g, '牌数不守恒', total(st), CARDS); break; }
    const all = st.players.flatMap((p) => [...p.deck, ...p.up].map((c) => c.id));
    if (new Set(all).size !== all.length) fail(g, '牌编号重复');
    const T = st.players[st.turn];
    if (!T.alive || !T.deck.length) { fail(g, '轮到的人出局了或没牌', st.turn, T.alive, T.deck.length); break; }
    for (const p of st.players) {
      const s = JSON.stringify(viewFor(st, p.id));
      if (s.includes('"deck":[') || s.includes('"cands"')) fail(g, '视图泄露了牌叠或铃声细节');
    }
    // 不是你翻
    const other = st.players.findIndex((p, j) => j !== st.turn);
    if (!act(st, st.players[other].id, { type: 'flip' })) fail(g, '别人能替你翻牌');
    if (act(st, 'b', { type: 'resolve' }) === null) fail(g, '非房主能判铃');
    // 翻一张
    const pre = st.players.filter((p) => p.alive).length;
    const e = act(st, T.id, { type: 'flip' });
    if (e) { fail(g, '翻不了牌', e); break; }
    flips++;
    if (st.phase === 'over') {
      // 收摊：没出局的人按牌数排名次（out 末尾是第二名），赢家牌最多
      if (st.closed) {
        const cnt = (i) => st.players[i].deck.length + st.players[i].up.length;
        const k = pre - st.ev.out.length - 1;
        const tail = k > 0 ? st.out.slice(-k) : [];
        for (let j = 1; j < tail.length; j++) if (cnt(tail[j]) < cnt(tail[j - 1])) fail(g, '收摊名次没按牌数排', tail.map(cnt));
        if (tail.some((i) => cnt(i) > cnt(st.winner))) fail(g, '收摊赢家牌不是最多');
      }
      break;
    }
    const five = fiveOf(st.players);
    const ver = st.ver;
    // 拍铃
    const rings = [];
    st.players.forEach((p, j) => {
      if (!p.alive) return;
      let rt = null;
      if (mode === 0 || (mode === 2 && j % 2)) {
        rt = botReact(st.players, WHO[(j + g) % 8]);
        if (rt != null) { botRings++; if (!five) falseBot++; }
      } else if (Math.random() < (five ? .5 : .04)) rt = Math.random() < .08 ? Math.random() * MIN_RT : 200 + Math.random() * 900;
      if (rt != null) rings.push({ j, rt, v: Math.random() < .05 && ver > st.reset ? ver - 1 : ver });
    });
    // 一个已经过期（上一次收牌之前）的铃声：应当作废
    if (st.reset > 1 && Math.random() < .1) {
      const before = JSON.stringify(st.players.map((p) => p.deck.length));
      act(st, st.players[st.turn].id, { type: 'ring', ver: st.reset - 1, rt: 300 });
      if (st.ring) fail(g, '过期的铃声被收下了');
      if (JSON.stringify(st.players.map((p) => p.deck.length)) !== before) fail(g, '过期的铃声改了牌');
      stale++;
    }
    if (!rings.length) continue;
    rings.sort(() => Math.random() - .5); // 到达顺序随机
    for (const r of rings) act(st, st.players[r.j].id, { type: 'ring', ver: r.v, rt: r.rt });
    // 重复拍不算两次
    act(st, st.players[rings[0].j].id, { type: 'ring', ver, rt: 1 });
    if (st.ring.cands.length !== rings.length) fail(g, '铃声个数不对', st.ring.cands.length, rings.length);
    if (!act(st, T.id, { type: 'flip' })) fail(g, '铃声没落就能翻牌');
    const fiveVer = (v) => st.hist.find((h) => h.ver === v)?.five || '';
    const okOnes = rings.filter((r) => fiveVer(r.v) && r.rt >= MIN_RT).sort((a, b) => a.rt - b.rt);
    const badOnes = rings.filter((r) => !(fiveVer(r.v) && r.rt >= MIN_RT));
    const decks = st.players.map((p) => p.deck.length);
    const ups = st.players.reduce((s, p) => s + p.up.length, 0);
    const alive0 = st.players.map((p) => p.alive), fin = st.final, nAlive = alive0.filter(Boolean).length;
    if (nAlive === 2 && n > 2 !== fin) fail(g, '最后一铃的标记不对', nAlive, fin);
    act(st, 'a', { type: 'resolve' });
    const ev = st.ev;
    if (ev.type !== 'ring') { fail(g, '判铃没有事件'); break; }
    if (okOnes.length) {
      goods++;
      if (ev.win !== okOnes[0].j) fail(g, '赢家不是反应最快的', ev.win, okOnes[0].j);
      if (st.players.some((p) => p.up.length)) fail(g, '收牌后桌上还有明牌');
      if (ev.cards.reduce((n, [, x]) => n + x, 0) !== 5) fail(g, '报出来的那几张加起来不是 5 个', JSON.stringify(ev.cards));
    } else if (ev.win !== -1) fail(g, '没人拍对却有赢家');
    if (fin) { finals++; if (st.phase !== 'over') fail(g, '最后一铃没有收场'); if (ev.to < 0 || (!okOnes.length && ev.to === badOnes.sort((a, b) => a.rt - b.rt)[0].j)) fail(g, '最后一铃明牌归错了人', ev.to); if (st.players.some((p) => p.deck.length + p.up.length > st.players[st.winner].deck.length + st.players[st.winner].up.length)) fail(g, '最后一铃赢家牌不是最多'); }
    else for (const r of badOnes) if (alive0[r.j] && ev.pay.filter((x) => x.from === r.j).length < nAlive - 1 - ev.out.length && st.players[r.j].alive) fail(g, '赔不起还没出局');
    badOnes.forEach((r) => { bads++; if (r.rt < MIN_RT && fiveVer(r.v)) earlies++; });
    for (const r of badOnes) {
      const paid = ev.pay.filter((x) => x.from === r.j).length;
      const got = ev.pay.filter((x) => x.to === r.j).length;
      const could = Math.min(decks[r.j] + got, alive0.filter((a, j) => a && j !== r.j).length);
      if (paid > could) fail(g, '罚得比手里还多');
      if (!ev.bad.some((b) => b.i === r.j)) fail(g, '拍错的人没被记下');
    }
    if (okOnes.length && ev.take.reduce((s, x) => s + x.n, 0) !== ups) fail(g, '收走的牌数不对');
    outs += ev.out.length;
  }
  if (st.phase !== 'over') { fail(g, '卡死了', guard, st.flips); continue; }
  if (st.flips >= MAX_FLIPS) capped++;
  lens.push(st.flips);
  const alive = st.players.filter((p) => p.alive);
  if (alive.length !== 1 || st.players[st.winner] !== alive[0]) fail(g, '赢家不唯一', alive.length, st.winner);
  if (new Set(st.out).size !== st.out.length || st.out.length !== n - 1) fail(g, '出局名单不对', st.out, n);
  // 再来一局
  if (act(st, 'a', { type: 'start' })) fail(g, '不能再开一局');
  if (st.players.some((p) => !p.alive || p.up.length)) fail(g, '再开一局没有重置');
}
lens.sort((a, b) => a - b);
console.log(`对局 ${GAMES}，翻牌 ${flips}，拍对 ${goods}，拍错 ${bads}（抢跑 ${earlies}），过期铃声 ${stale}，出局 ${outs}，翻到上限 ${capped} 局`);
console.log(`最后一铃 ${finals} 局；机器人拍铃 ${botRings} 次，其中拍错 ${falseBot}（${(falseBot / Math.max(1, botRings) * 100).toFixed(1)}%）；每局翻牌中位数 ${lens[lens.length >> 1]}，90% 分位 ${lens[Math.floor(lens.length * .9)]}`);
console.log(errs ? `错误 ${errs}` : '0 错误');
// 难度：一个反应平均 0.95 秒（多一张牌多想 0.12 秒）、偶尔走神的真人，和三位村民打
{ let win = 0, ring = 0, all = 0, N = 1500, fl = []; for (let g = 0; g < N; g++) { const st = newGame('B', 'a'), who = WHO.slice().sort(() => Math.random() - .5); ['a', 'b', 'c', 'd'].forEach((id) => act(st, id, { type: 'join', name: id })); act(st, 'a', { type: 'start' });
  while (st.phase === 'play') { act(st, st.players[st.turn].id, { type: 'flip' }); if (st.phase !== 'play') break; const five = fiveOf(st.players), parts = st.players.filter((p) => p.up.at(-1)?.g === five).length;
    st.players.forEach((p, j) => { if (!p.alive) return; const rt = j ? botReact(st.players, who[j]) : five && Math.random() < .93 ? Math.max(450, 950 + (parts - 1) * 120 + (Math.random() + Math.random() + Math.random() - 1.5) * 400) : Math.random() < .004 ? 700 : null; if (rt) act(st, p.id, { type: 'ring', ver: st.ver, rt }); }); if (st.ring) { act(st, 'a', { type: 'resolve' }); if (st.ev.win >= 0) { all++; if (!st.ev.win) ring++; } } }
  if (!st.winner) win++; fl.push(st.flips); } fl.sort((a, b) => a - b); console.log(`真人对三位村民：抢到 ${(ring / all * 100).toFixed(0)}% 的铃，赢 ${(win / N * 100).toFixed(0)}% 的局；每局翻 ${fl[N >> 1]} 张（10%–90%：${fl[N / 10]}–${fl[N * .9]}）`); }
process.exit(errs ? 1 : 0);
