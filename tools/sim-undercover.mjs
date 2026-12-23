// 谁是卧底 · 随机对局自测：node tools/sim-undercover.mjs [局数]
// 检查：词库（每类至少 30 对、两词不同、不重复、删掉的没混回来）、发词（人数/卧底/白板/词对）、
// 描述顺序、投票合法性、平票加赛、掉线跳过和房主收票、胜负判定、视图不泄露别人的词和身份、同房间词对不重复
import { newGame, act, viewFor, botMove, effective, maxSpies, alive, voters as whoVotes, MIN_P, MAX_P, SAY_MAX, WHY_MAX } from '../games/undercover/engine.js';
import { CLUES } from '../games/undercover/clues.js';
import { linesFor, FILL } from '../games/undercover/mind.js';
import { CATS, RANDOM } from '../games/undercover/words.js?v=20261204170214';

const GAMES = +process.argv[2] || 3000;
let errs = 0, line = 0;
const fail = (g, ...m) => { errs++; if (errs < 40) console.log(`#${g}`, ...m); };
const stat = { civ: 0, spy: 0, ties: 0, tieOut: 0, tieNone: 0, none: 0, skips: 0, closes: 0, rounds: 0, blanks: 0, spies: {}, players: {}, maxRounds: 0 };

// ---- 词库 ----
// 自查时删掉的：同一样东西换个叫法、包含关系、差太远、太冷门
export const DROPPED = [
  '樱桃/车厘子', '菠萝/凤梨', '猕猴桃/奇异果', '豆腐脑/豆花', '煎蛋/荷包蛋', '雪梨/鸭梨', '豆奶/豆浆', '米酒/醪糟',
  '热巧克力/可可', '红包/压岁钱', '酒窝/梨涡', '砧板/案板', '网名/昵称', '打工人/社畜', '保安/门卫', '果脯/蜜饯',
  '马拉松/长跑', '蛋炒饭/扬州炒饭', '橘子/砂糖橘', '缆车/摩天轮', '苹果/汽车', '梳子/篦子', '蓝莓/黑加仑',
  '松鼠/花栗鼠', '孔雀/锦鸡', '哈密瓜/白兰瓜', '串串/冒菜', '年夜饭/团圆饭', '抹茶拿铁/绿茶拿铁', '生日派对/毕业典礼',
  '心脏/大脑', '下巴/脖子', '奶盖茶/奶茶', '冰咖啡/冰美式', '学霸/学渣', '马甲/坎肩',
];
const key = (a, b) => [a, b].sort().join('/');
const all = new Map();
for (const c of CATS) {
  if (c.pairs.length < 30) fail('词库', `${c.name} 只有 ${c.pairs.length} 对`);
  const inCat = new Set();
  for (const p of c.pairs) {
    if (p.length !== 2 || !p[0] || !p[1]) fail('词库', c.name, '格式不对', p);
    if (p[0] === p[1]) fail('词库', c.name, '两个词一样', p[0]);
    if (p.some((w) => [...w].length > 6)) fail('词库', c.name, '词太长', p.join('/'));
    const k = key(p[0], p[1]);
    if (inCat.has(k)) fail('词库', c.name, '重复', k);
    inCat.add(k);
    if (all.has(k) && all.get(k) !== c.id) fail('词库', '跨类重复', k);
    all.set(k, c.id);
  }
}
for (const d of DROPPED) { const [a, b] = d.split('/'); if (all.has(key(a, b))) fail('词库', '删掉的又混回来了', d); }

// ---- 村民的描述 ----
for (const c of CATS) {
  const W = new Set(c.pairs.flat());
  for (const [t, ws] of CLUES[c.id] || []) {
    if ([...t].length > SAY_MAX - 2) fail('描述', '太长', t);
    if (ws[0] !== '*' && !ws.some((w) => W.has(w))) fail('描述', c.name, '没有词用得上', t);
    for (const x of ws[0] === '*' ? [...W].filter((q) => !ws.includes('-' + q)) : ws) if (W.has(x) && t.includes(x)) fail('描述', c.name, '把词说出来了', t, x);
  }
  for (const w of W) if (linesFor(c.id, w).length < 9) fail('描述', c.name, w, '不够 9 句', linesFor(c.id, w).length);
  for (const [a, b] of c.pairs) if (!linesFor(c.id, a).some((e) => e.w.has(b))) fail('描述', c.name, `${a}/${b}`, '没有一句两边都说得通');
}

// ---- 对局 ----
const leak = (v, me) => v.players.some((p, i) => i !== me && v.phase !== 'over' && ((p.word != null) || (p.role && p.alive))) || (v.players[me].alive && v.phase !== 'over' && v.players[me].role && v.players[me].role !== 'blank');
for (let g = 0; g < GAMES; g++) {
  const n = MIN_P + (g % (MAX_P - MIN_P + 1));
  const ids = Array.from({ length: n }, (_, i) => (i === 0 ? 'h' : `p${i}`));
  const st = newGame('U' + g, 'h');
  ids.forEach((id) => act(st, id, { type: 'join', name: id }));
  if (st.players.length !== n) { fail(g, '入座人数不对'); continue; }
  const cats = [RANDOM, ...CATS.map((c) => c.id)];
  const cfg = { cat: cats[g % cats.length], spies: 1 + (g % 3), blank: g % 2 === 0 };
  if (!act(st, 'p1', { type: 'cfg', ...cfg })) fail(g, '非房主能改设置');
  if (act(st, 'h', { type: 'cfg', ...cfg })) fail(g, '房主改不了设置');
  if (!act(st, 'p1', { type: 'start' })) fail(g, '非房主能开局');
  // 同一个房间连开几局：词对不重复
  const seen = new Set();
  for (let rep = 0; rep < 3; rep++) {
    if (act(st, 'h', { type: 'start' })) { fail(g, '开不了局'); break; }
    const eff = effective(st.cfg, n);
    if (eff.spies > maxSpies(n) || eff.spies < 1) fail(g, '卧底人数超上限', eff, n);
    const roles = st.players.map((p) => p.role);
    const ns = roles.filter((r) => r === 'spy').length, nb = roles.filter((r) => r === 'blank').length;
    if (ns !== eff.spies || nb !== (eff.blank ? 1 : 0)) fail(g, '身份数不对', ns, nb, eff);
    if (2 * (ns + nb) >= n) fail(g, '开局时卧底方不比平民少', n, ns, nb);
    stat.spies[ns] = (stat.spies[ns] || 0) + 1; stat.blanks += nb; stat.players[n] = (stat.players[n] || 0) + 1;
    const cat = CATS.find((c) => c.id === st.cat);
    if (!cat) { fail(g, '类别不对', st.cat); break; }
    if (st.cfg.cat !== RANDOM && st.cat !== st.cfg.cat) fail(g, '没按房主选的类别发词', st.cat, st.cfg.cat);
    const pk = key(st.words.civ, st.words.spy);
    if (!cat.pairs.some((p) => key(p[0], p[1]) === pk)) fail(g, '词对不在这一类里', pk);
    if (seen.has(pk)) fail(g, '同一房间词对重复', pk);
    seen.add(pk);
    for (const p of st.players) {
      const want = p.role === 'civ' ? st.words.civ : p.role === 'spy' ? st.words.spy : '';
      if (p.word !== want) fail(g, '词发错了', p.role, p.word, want);
    }
    if (st.phase !== 'speak' || st.round !== 1) fail(g, '开局没进第一轮描述');
    if (st.players[st.order[0]].role === 'blank') fail(g, '第一轮白板第一个说');
    // 玩法：0 全按机器人；1 有人掉线，房主跳过、收票；2 故意制造平票
    const mode = (g + rep) % 3;
    const off = mode === 1 ? new Set(ids.filter((_, i) => i > 0 && Math.random() < .3)) : new Set();
    let guard = 0;
    while (st.phase !== 'over' && guard++ < 4000) {
      if (guard === 200) off.clear(); // 在场的全掉线就没人投票了：真打的时候村民会代打
      for (const id of ids) { const me = ids.indexOf(id); if (leak(viewFor(st, id), me)) { fail(g, '视图泄露', st.phase); break; } }
      if (st.phase === 'speak') {
        const j = st.order[st.pos];
        if (!st.players[j].alive) fail(g, '轮到出局的人说');
        if (st.tie && !st.tie.includes(j)) fail(g, '加赛轮到不该说的人');
        const other = ids.find((_, i) => i !== j);
        if (!act(st, other, { type: 'say', text: 'x' })) fail(g, '没轮到也能说');
        if (off.has(ids[j])) { if (act(st, 'h', { type: 'skip' })) fail(g, '房主跳不过'); stat.skips++; }
        else { const e = act(st, ids[j], { type: 'say', text: Math.random() < .15 ? `第${++line}句，这是一句超过二十个字的描述，应该被截短到二十个字以内才对` : '' }); if (e) fail(g, '说不了', e); }
        const p = st.players[j];
        if (p.said != null && [...p.said].length > 20) fail(g, '描述没截短');
      } else if (st.phase === 'vote') {
        const cands = st.cands.slice();
        if (st.tie && cands.some((c) => !st.tie.includes(c))) fail(g, '加赛候选不对');
        const voters = whoVotes(st), out = alive(st).filter((i) => !voters.includes(i));
        if (out.length && (!st.tie || out.some((i) => !st.tie.includes(i)))) fail(g, '不该少人投票');
        if (out.length && !act(st, ids[out[0]], { type: 'vote', target: cands.find((t) => t !== out[0]) })) fail(g, '平票的人也投了');
        // 非法票
        const v0 = voters[0];
        if (!act(st, ids[v0], { type: 'vote', target: v0 })) fail(g, '能投自己');
        const dead = st.players.findIndex((p) => !p.alive);
        if (dead >= 0 && !act(st, ids[dead], { type: 'vote', target: cands[0] })) fail(g, '出局的人能投票');
        if (dead >= 0 && !act(st, ids[voters[0]], { type: 'vote', target: dead })) fail(g, '能投出局的人');
        if (mode === 1 && Math.random() < .1) { if (act(st, 'h', { type: 'close' })) fail(g, '房主收不了空票'); stat.closes++; }
        else if (mode === 2 && !st.tie && voters.length >= 4) {
          // 两人各拿一半票：平票
          const [a, b] = cands;
          voters.forEach((v, k) => { if (st.phase !== 'vote') return; const t = v === a ? b : v === b ? a : (k % 2 ? a : b); act(st, ids[v], { type: 'vote', target: t }); });
        } else {
          for (const v of voters) {
            if (st.phase !== 'vote') break;
            if (off.has(ids[v])) continue;
            const m = botMove(st, ids[v]);
            if (m) { if (act(st, ids[v], m)) fail(g, '机器人投不了'); }
            // 改票
            if (st.phase === 'vote' && Math.random() < .2) { const m2 = botMove({ ...st, players: st.players.map((p, i) => (i === v ? { ...p, vote: -1 } : p)) }, ids[v]); if (m2) act(st, ids[v], m2); }
          }
          if (st.phase === 'vote') { if (act(st, 'h', { type: 'close' })) fail(g, '房主收不了票'); stat.closes++; }
        }
        if (st.phase === 'vote') fail(g, '投完票没进结算');
        const r = st.result;
        if (r) {
          if (r.tie) stat.ties++;
          if (r.again && r.out >= 0) stat.tieOut++;
          if (r.again && r.none) stat.tieNone++;
          if (!r.again && r.none) stat.none++;
          if (r.tie && r.again) fail(g, '加赛后又加赛');
          if (r.out >= 0 && st.players[r.out].alive) fail(g, '出局的人还活着');
          // 票数核对：出局的人票最多且唯一
          const cnt = Object.fromEntries(Object.entries(r.votes).map(([t, a]) => [t, a.length]));
          const top = Math.max(0, ...Object.values(cnt));
          if (r.out >= 0 && (cnt[r.out] !== top || Object.values(cnt).filter((c) => c === top).length !== 1)) fail(g, '出局的人不是唯一最高票');
          if (r.tie && r.tie.length < 2) fail(g, '平票少于两人');
        }
      } else if (st.phase === 'reveal') {
        if (!act(st, 'p1', { type: 'next' })) fail(g, '非房主能继续');
        const tie = st.result?.tie;
        act(st, 'h', { type: 'next' });
        stat.rounds++;
        if (tie && JSON.stringify(st.tie) !== JSON.stringify(tie.filter((j) => st.players[j].alive))) fail(g, '平票没进加赛');
      }
      // 胜负
      const a = alive(st).map((i) => st.players[i]);
      const sp = a.filter((p) => p.role !== 'civ').length, cv = a.length - sp;
      if (st.phase !== 'over' && (sp === 0 || sp >= cv)) fail(g, '该结束没结束', sp, cv);
      if (st.phase === 'over') {
        const w = sp === 0 ? 'civ' : 'spy';
        if (st.winner !== w) fail(g, '胜负判错', st.winner, w);
        if (sp && sp < cv) fail(g, '不该结束却结束了');
      }
    }
    if (st.phase !== 'over') { fail(g, '卡住了', st.phase); break; }
    stat[st.winner]++;
    stat.maxRounds = Math.max(stat.maxRounds, st.round);
    const v = viewFor(st, 'p1');
    if (!v.words || v.players.some((p) => !p.role)) fail(g, '结束时没亮出全部身份和词');
    if (!act(st, 'h', { type: 'say', text: 'x' })) fail(g, '结束后还能说');
    // 结束后可以改设置再开
    if (act(st, 'h', { type: 'cfg', cat: CATS[(g + rep) % CATS.length].id })) fail(g, '结束后改不了类别');
  }
}

// 同一房间一类用完以后重新开始：连开 40 局同一类
{
  const st = newGame('UX', 'h');
  ['h', 'a', 'b', 'c'].forEach((id) => act(st, id, { type: 'join', name: id }));
  act(st, 'h', { type: 'cfg', cat: 'fruit' });
  const got = [];
  for (let k = 0; k < 40; k++) {
    act(st, 'h', { type: 'start' });
    got.push(key(st.words.civ, st.words.spy));
    st.phase = 'over';
  }
  const n = CATS.find((c) => c.id === 'fruit').pairs.length;
  if (new Set(got.slice(0, n)).size !== n) fail('重复', '一类没用完就重复了');
}
// 3 人局：只 1 个卧底、没有白板；10 人局最多 3 个
for (const [n, sp, bl, want] of [[3, 3, true, [1, false]], [4, 2, true, [1, false]], [5, 1, true, [1, true]], [6, 2, true, [2, false]], [9, 3, true, [3, true]], [8, 3, true, [2, true]], [7, 2, true, [2, true]], [10, 3, true, [3, true]]]) {
  const e = effective({ spies: sp, blank: bl }, n);
  if (e.spies !== want[0] || e.blank !== want[1]) fail('上限', n, e, want);
}

// 全是村民的局：说的话不露词、不重复、不超长；看两边胜率和话够不够用
const bots = {};
for (const n of [4, 6, 8, 10]) for (const blank of n > 5 ? [false, true] : [false]) {
  const b = bots[n + (blank ? '白' : '')] = { civ: 0, spy: 0, r: 0, first: 0, fill: 0, say: 0 };
  for (let g = 0; g < Math.min(400, GAMES); g++) {
    const st = newGame('UB', 'h'), ids = Array.from({ length: n }, (_, i) => (i ? 'bot_' + i : 'h')); ids.forEach((id) => act(st, id, { type: 'join', name: id })); st.cfg.spies = 0; st.cfg.blank = blank; act(st, 'h', { type: 'start' }); let guard = 0, voted = 0;
    while (st.phase !== 'over' && guard++ < 900) {
      if (st.phase === 'reveal') { if (st.result.out >= 0 && !voted++ && st.result.role !== 'civ') b.first++; act(st, 'h', { type: 'next' }); continue; }
      const i = st.phase === 'speak' ? st.order[st.pos] : whoVotes(st).find((k) => st.players[k].vote < 0), v = JSON.parse(JSON.stringify(viewFor(st, ids[i]))), m = botMove(v), e = m ? act(st, ids[i], m) : '没动';
      if (e) { fail('村民', st.phase, m, e); break; }
      if (m.type === 'say') { b.say++; if (FILL.includes(m.text) || !m.text) b.fill++; if ([...m.text].length > SAY_MAX) fail('村民', '太长', m.text); } else if (!m.why || [...m.why].length > WHY_MAX) fail('村民', '理由不对', m.why);
    }
    if (st.phase !== 'over') fail('村民', '没打完'); else { if (!voted && st.result.role !== 'civ') b.first++; b[st.winner]++; b.r += st.round; }
  }
}
const total = stat.civ + stat.spy;
console.log(`对局 ${total}（每个房间连开 3 局）  平民胜 ${stat.civ}  卧底胜 ${stat.spy}  轮数 ${stat.rounds}  最多 ${stat.maxRounds} 轮`);
console.log(`平票 ${stat.ties} → 加赛出局 ${stat.tieOut} / 加赛还平 ${stat.tieNone}；无人投票 ${stat.none}；跳过 ${stat.skips}；房主收票 ${stat.closes}`);
console.log(`卧底人数分布 ${JSON.stringify(stat.spies)}  白板 ${stat.blanks}  人数分布 ${JSON.stringify(stat.players)}`);
console.log(`词库 ${CATS.length} 类：${CATS.map((c) => `${c.name}${c.pairs.length}`).join(' ')}  共 ${CATS.reduce((s, c) => s + c.pairs.length, 0)} 对`);
for (const [k, b] of Object.entries(bots)) console.log(`全村民 ${k} 人：平民胜 ${Math.round(b.civ / (b.civ + b.spy) * 100)}%  第一票投中 ${Math.round(b.first / (b.civ + b.spy) * 100)}%  平均 ${(b.r / (b.civ + b.spy)).toFixed(1)} 轮  没词可说 ${(b.fill / b.say * 100).toFixed(1)}%`);
console.log(errs ? `错误 ${errs}` : '零错误');
process.exit(errs ? 1 : 0);
