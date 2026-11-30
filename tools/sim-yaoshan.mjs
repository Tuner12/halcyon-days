// 随机对局自测：node tools/sim-yaoshan.mjs
import { newGame, act, viewFor } from '../games/yaoshan/engine.js';
let errs = 0, rounds = 0, evs = 0;
for (let g = 0; g < 300; g++) {
  const st = newGame('X', 'a'); const n = 2 + g % 3; const ids = ['a', 'b', 'c', 'd'].slice(0, n);
  ids.forEach((id) => act(st, id, { type: 'join', name: id })); if (g % 2) act(st, 'a', { type: 'config', adv: false }); act(st, 'a', { type: 'start' });
  if (st.phase === 'draft') { st.players.forEach((p, k) => { if (k) act(st, p.id, { type: 'pick', id: p.offer[0] }); }); act(st, 'a', { type: 'pickall' }); }
  if (st.phase !== 'play') { errs++; console.log('draft stuck', st.phase); }
  let guard = 0;
  while (st.phase !== 'over' && guard++ < 5000) {
    if (st.phase === 'roundEnd') { rounds++; act(st, 'a', { type: 'start' }); continue; }
    const p = st.players[st.turn];
    if (st.casted && Math.random() < .4) { const e = act(st, p.id, { type: 'end' }); if (e) { errs++; console.log(e); } continue; }
    const cands = [1, 2, 3, 4, 5, 6, 7, 8].filter((x) => x >= st.lastCast);
    const pick = Math.random() < .6 && p.hand.some((x) => x >= st.lastCast) ? p.hand.find((x) => x >= st.lastCast) : cands[Math.floor(Math.random() * cands.length)];
    const hp0 = st.players.map((q) => q.hp), k0 = st.ev?.k || 0;
    const e = act(st, p.id, { type: 'cast', n: pick }); if (e) { errs++; console.log(e); }
    if (st.ev.k !== k0 + 1 || st.ev.n !== pick || st.ev.d.some((d, j) => d !== st.players[j].hp - hp0[j])) { errs++; console.log('bad ev', st.ev); }
    evs++;
    const tot = st.pool.length + st.secret.length + (st.open || []).length + st.players.reduce((s, q) => s + q.hand.length + q.owl.length, 0) + st.used.reduce((a, b) => a + b, 0);
    if (tot !== 36) { errs++; console.log('tiles', tot); break; }
    if (st.phase === 'play') { const v = viewFor(st, p.id); if (v.players[v.me].hand !== null) { errs++; console.log('leak'); } }
    if (st.players.some((q) => q.hp > q.maxHp || q.hp < 0)) { errs++; console.log('hp range'); }
  }
  if (st.phase !== 'over') { errs++; console.log('stuck'); }
}
console.log('rounds', rounds, 'casts', evs, 'errs', errs);
