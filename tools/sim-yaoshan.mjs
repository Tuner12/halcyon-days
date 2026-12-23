// 出包魔法师规则自测：node tools/sim-yaoshan.mjs。先把每条规则单独摆局面验一遍，再随机打 600 局，最后看村民打得像不像人。
import assert from 'node:assert/strict';
import { newGame, act, viewFor, botMove, count, SPELLS, MAX_HP, WIN, MAX_P, MIN_P } from '../games/yaoshan/engine.js';
const IDS = ['a', 'b', 'c', 'd', 'e'], real = Math.random, roll = (d) => { Math.random = () => (d - .5) / 3; };
const table = (n) => { const s = newGame('X', 'a'); IDS.slice(0, n).forEach((id) => assert.equal(act(s, id, { type: 'join', name: id }), null)); assert.equal(act(s, 'a', { type: 'start' }), null); return s; };
// 摆局面：第 0 位先手，每人 5 块由 hands 给，生命由 hp 给
const set = (n, hands, hp = []) => { const s = table(n); s.turn = 0; s.players.forEach((p, i) => { p.hand = [...(hands[i] || [8, 8, 8, 8, 8])]; p.hp = hp[i] ?? 6; }); return s; };
const HP = (s) => s.players.map((p) => p.hp), say = (s, n) => act(s, s.players[s.turn].id, { type: 'cast', n });
let done = 0; const it = (name, f) => { try { f(); done++; } catch (e) { console.log('✗', name, e.message); process.exitCode = 1; } finally { Math.random = real; } };

it('牌名一字不差', () => assert.deepEqual(SPELLS.slice(1).map((s) => s.name), ['古代巨龙', '黑暗幽灵', '甜蜜的梦', '猫头鹰', '闪电暴风雨', '暴风雪', '火球', '魔法药水']));
it('2 到 5 人', () => { assert.deepEqual([MIN_P, MAX_P], [2, 5]); const s = newGame('X', 'a'); act(s, 'a', { type: 'join' }); assert.ok(act(s, 'a', { type: 'start' })); for (const id of ['b', 'c', 'd', 'e']) assert.equal(act(s, id, { type: 'join' }), null); assert.ok(act(s, 'f', { type: 'join' })); assert.ok(act(s, 'b', { type: 'start' })); });
it('发石头', () => { for (let n = 2; n <= 5; n++) { const s = table(n), all = [...s.pool, ...s.secret, ...s.open, ...s.players.flatMap((p) => p.hand)]; assert.equal(all.length, 36); for (let k = 1; k <= 8; k++) assert.equal(all.filter((x) => x === k).length, k); assert.equal(s.secret.length, 4); assert.equal(s.open.length, { 2: 12, 3: 6 }[n] || 0); for (const p of s.players) assert.deepEqual([p.hand.length, p.hp], [5, 6]); } });
it('看得到什么', () => { const s = table(3), v = viewFor(s, 'b'); assert.equal(v.players[1].hand, null); assert.deepEqual(v.players[0].hand, s.players[0].hand); assert.equal(typeof v.secret, 'number'); assert.equal(typeof v.pool, 'number'); s.players[0].owl = [5]; assert.deepEqual(viewFor(s, 'a').peek, [5]); assert.equal(viewFor(s, 'b').players[0].owl, 1); assert.ok(!JSON.stringify(viewFor(s, 'b')).includes('"peek":[5]')); });
it('念错掉 1、换人、补石头', () => { const s = set(4, [[2, 3, 4, 5, 6]]); assert.equal(say(s, 7), null); assert.deepEqual(HP(s), [5, 6, 6, 6]); assert.deepEqual([s.turn, s.ev.ok, s.players[0].hand.length, s.lastCast], [1, false, 5, 0]); });
it('1 号念错掷骰', () => { for (const d of [1, 2, 3]) { const s = set(4, [[2, 3, 4, 5, 6]]); roll(d); say(s, 1); assert.deepEqual([HP(s), s.ev.dice], [[6 - d, 6, 6, 6], d]); } });
it('1 古代巨龙', () => { for (const d of [1, 2, 3]) { const s = set(4, [[1, 3, 4, 5, 6]]); roll(d); say(s, 1); assert.deepEqual(HP(s), [6, 6 - d, 6 - d, 6 - d]); assert.equal(s.turn, 0); assert.equal(s.used[1], 1); } });
it('2 黑暗幽灵', () => { const s = set(4, [[2, 3, 4, 5, 6]], [4]); say(s, 2); assert.deepEqual(HP(s), [5, 5, 5, 5]); });
it('3 甜蜜的梦', () => { const s = set(4, [[3, 3, 4, 5, 6]], [2]); roll(3); say(s, 3); assert.deepEqual(HP(s), [5, 6, 6, 6]); say(s, 3); assert.equal(s.players[0].hp, MAX_HP); });
it('4 猫头鹰', () => { const s = set(4, [[4, 4, 4, 5, 6]]); s.secret = [7]; say(s, 4); assert.deepEqual([s.players[0].owl, s.secret, s.players[0].hand.includes(7)], [[7], [], false]); say(s, 4); assert.equal(s.players[0].owl.length, 1); assert.equal(s.ev.took, -1); say(s, 7); assert.equal(s.ev.ok, false); });
it('5 闪电暴风雨', () => { let s = set(5, [[5, 5, 6, 7, 8]]); say(s, 5); assert.deepEqual(HP(s), [6, 5, 6, 6, 5]); s = set(2, [[5, 5, 6, 7, 8]]); say(s, 5); assert.deepEqual(HP(s), [6, 5]); });
it('6 暴风雪打下家', () => { const s = set(4, [[6, 6, 7, 7, 8]]); say(s, 6); assert.deepEqual(HP(s), [6, 5, 6, 6]); });
it('7 火球打上家', () => { const s = set(4, [[6, 6, 7, 7, 8]]); say(s, 7); assert.deepEqual(HP(s), [6, 6, 6, 5]); });
it('8 魔法药水', () => { const s = set(4, [[8, 8, 7, 7, 8]], [5]); say(s, 8); say(s, 8); assert.equal(s.players[0].hp, 6); });
it('只能念同号或更大、至少念一次', () => { const s = set(4, [[5, 5, 6, 7, 8]]); assert.ok(act(s, 'a', { type: 'end' })); assert.ok(act(s, 'b', { type: 'cast', n: 5 })); say(s, 5); assert.ok(say(s, 4)); assert.equal(say(s, 5), null); assert.equal(act(s, 'a', { type: 'end' }), null); assert.deepEqual([s.turn, s.lastCast, s.casted, s.players[0].hand.length, s.ev.drew], [1, 0, false, 5, 2]); });
it('牌堆空了不补', () => { const s = set(4, [[5, 5, 6, 7, 8]]); s.pool = []; say(s, 5); act(s, 'a', { type: 'end' }); assert.equal(s.players[0].hand.length, 4); });
it('打倒别人：3 分，活着的 1 分，倒下的 0 分', () => { const s = set(4, [[7, 7, 7, 7, 8]], [3, 2, 6, 1]); s.players[2].owl = [4]; s.players[3].owl = [5]; say(s, 7); assert.equal(s.phase, 'roundEnd'); assert.deepEqual(s.result.gain, [3, 1, 2, 0]); assert.deepEqual(s.result.ko, [3]); assert.equal(s.result.emptied, false); });
it('把自己念倒：没有赢家', () => { const s = set(4, [[2, 3, 4, 5, 6]], [1]); s.players[0].owl = [1]; say(s, 8); assert.deepEqual([s.phase, s.result.gain], ['roundEnd', [0, 1, 1, 1]]); });
it('用完石头：3 分加秘密石，其他人 0 分、生命归零', () => { const s = set(4, [[4]]); s.players[1].owl = [6, 7]; s.secret = [8]; say(s, 4); assert.deepEqual([s.phase, s.result.emptied, s.result.gain, HP(s)], ['roundEnd', true, [4, 0, 0, 0], [6, 0, 0, 0]]); });
it('一回合念完 5 块也算用完', () => { const s = set(4, [[8, 8, 8, 8, 8]]); for (let i = 0; i < 5; i++) say(s, 8); assert.deepEqual([s.phase, s.result.emptied], ['roundEnd', true]); });
it('下一轮由最后行动的人的下家先来，谁都能点', () => { const s = set(4, [[7, 7, 7, 7, 8]], [3, 2, 6, 1]); say(s, 7); assert.equal(act(s, 'c', { type: 'next' }), null); assert.deepEqual([s.phase, s.turn, s.round, HP(s)], ['play', 1, 2, [6, 6, 6, 6]]); });
it('先到 8 分赢', () => { const s = set(3, [[7, 7, 7, 7, 8]], [3, 6, 1]); s.players[0].score = 5; s.players[1].score = 6; say(s, 7); assert.deepEqual([s.phase, s.winners], ['over', [0]]); });
it('同分先比这一轮得分', () => { const s = set(3, [[7, 7, 7, 7, 8]], [1, 6, 1]); s.players[0].score = 5; s.players[1].score = 7; say(s, 7); assert.deepEqual([s.phase, s.winners], ['over', [0]]); });
it('再比剩余生命，还平就并列', () => { let s = set(4, [[1, 7, 7, 7, 8]], [1, 6, 3, 3]); s.players[1].score = 7; s.players[2].score = 7; roll(1); say(s, 2); assert.deepEqual(s.winners, [1]); s = set(4, [[1, 7, 7, 7, 8]], [1, 3, 3, 3]); s.players[1].score = 7; s.players[2].score = 7; say(s, 2); assert.deepEqual(s.winners, [1, 2]); });
it('没有天赋、连击、进阶', () => { const s = set(4, [[8, 8, 8, 8, 7]]); for (let i = 0; i < 3; i++) say(s, 8); assert.equal(s.players[0].score, 0); assert.ok(act(s, 'a', { type: 'config', adv: true })); assert.ok(!/talent|combo|adv/.test(JSON.stringify(viewFor(s, 'a')))); });
it('数石头', () => { const s = set(2, [[1, 2, 3, 4, 5], [8, 8, 7, 7, 6]]); s.used = [0, 0, 1, 0, 0, 0, 0, 0, 0]; s.open = [8, 7]; s.players[0].owl = [3]; const c = count(viewFor(s, 'a')); assert.deepEqual([c.gone[2], c.gone[8], c.seen[8], c.seen[3], c.left[8], c.left[7]], [1, 1, 2, 1, 5, 4]); });

// 随机乱打：石头总数、生命范围、事件里的变化都对得上，而且总能打完
let rounds = 0, casts = 0; const errs = []; for (let g = 0; g < 600; g++) {
  const s = table(2 + g % 4); let guard = 0, k = s.ev.k; while (s.phase !== 'over' && guard++ < 4000) {
    if (s.phase === 'roundEnd') { rounds++; const r = s.result; if (r.emptied && s.players.some((p, i) => i !== r.by && (p.hp || r.gain[i]))) errs.push('用完石头算错'); act(s, 'b', { type: 'next' }); k = s.ev.k; continue; }
    const p = s.players[s.turn], v = viewFor(s, p.id), hp = HP(s); if (v.players[v.me].hand) errs.push('看到自己的石头');
    const e = s.casted && real() < .3 ? act(s, p.id, { type: 'end' }) : act(s, p.id, { type: 'cast', n: Math.max(1, s.lastCast) + Math.floor(real() * (9 - Math.max(1, s.lastCast))) }); if (e) errs.push(e);
    if (s.ev.k !== k + 1) errs.push('事件编号'); k = s.ev.k; if (s.ev.type === 'cast') { casts++; if (!s.result?.emptied && s.ev.d.some((d, j) => d !== s.players[j].hp - hp[j])) errs.push('生命变化'); }
    if (s.pool.length + s.secret.length + s.open.length + s.used.reduce((a, b) => a + b) + s.players.reduce((a, q) => a + q.hand.length + q.owl.length, 0) !== 36) errs.push('石头数'); if (HP(s).some((h) => h < 0 || h > MAX_HP)) errs.push('生命范围');
  } if (s.phase !== 'over' || Math.max(...s.players.map((p) => p.score)) < WIN) errs.push('没打完');
}
// 村民对打：念对几成、一轮几回合、一局几轮
let hit = 0, all = 0, turns = 0, rds = 0, G = 400, big = 0, empt = 0; const wins = {}, CAST = ['maggie', 'tom', 'jorn', 'bard', 'karl', 'monk', 'knight', 'scholar'];
for (let g = 0; g < G; g++) { const s = newGame('X', 'a'), c = [...CAST].sort(() => real() - .5); IDS.slice(0, 4).forEach((id, i) => act(s, id, { type: 'join', name: c[i], av: c[i] })); act(s, 'a', { type: 'start' }); let guard = 0; while (s.phase !== 'over' && guard++ < 3000) { if (s.phase === 'roundEnd') { rds++; empt += s.result.emptied; act(s, 'a', { type: 'next' }); continue; } const p = s.players[s.turn], v = viewFor(s, p.id), was = JSON.stringify(v), m = botMove(v); if (JSON.stringify(v) !== was || JSON.stringify(botMove(v)) !== JSON.stringify(m)) errs.push('botMove 不是纯函数'); const e = act(s, p.id, m); if (e) errs.push('村民 ' + e); if (s.ev.type === 'cast') { all++; hit += s.ev.ok; big = Math.max(big, s.ev.chain); } if (s.ev.type === 'end' || !s.ev.ok) turns++; } for (const w of s.winners) wins[s.players[w].name] = (wins[s.players[w].name] || 0) + 1; }
console.log(`规则 ${done} 条过；乱打 ${rounds} 轮 ${casts} 次；村民念对 ${(hit / all * 100).toFixed(0)}%，每轮 ${(turns / rds).toFixed(1)} 回合，每局 ${(rds / G + 1).toFixed(1)} 轮，最长连念 ${big}，用完石头 ${(empt / rds * 100).toFixed(0)}%，胜场`, wins);
if (errs.length) { console.log('出错', errs.length, [...new Set(errs)]); process.exitCode = 1; }
