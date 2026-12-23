// 村民怎么打德州：只看自己那份视图，按胜率、底池赔率和各自的脾气决定。不碰界面，模拟脚本也用。
const RK = '23456789TJQKA', DECK = [...RK].flatMap((r) => [...'shdc'].map((s) => r + s)), code = (c) => RK.indexOf(c[0]) * 4 + 'shdc'.indexOf(c[1]);

// 七张牌直接出分，比逐个试五张组合快上百倍：胜率要在手机上一两毫秒算完。分数大小和引擎的 best() 一致
const cnt = new Uint8Array(13), sc = new Uint8Array(4), sm = new Uint16Array(4);
const run = (m) => { for (let h = 12; h >= 4; h--) if (((m >> (h - 4)) & 31) === 31) return h + 1; return (m & 0x100f) === 0x100f ? 4 : 0; };
const tops = (m, n) => { let s = 0; for (let r = 12; r >= 0 && n; r--) if (m >> r & 1) { s = s * 14 + r + 1; n--; } while (n-- > 0) s *= 14; return s; };
export function score(cards) { // cards：0–51 的编号数组
  cnt.fill(0); sc.fill(0); sm.fill(0); let all = 0;
  for (const c of cards) { const r = c >> 2, s = c & 3; cnt[r]++; sc[s]++; sm[s] |= 1 << r; all |= 1 << r; }
  const B = 14 ** 5; let f = -1; for (let s = 0; s < 4; s++) if (sc[s] >= 5) f = s;
  if (f >= 0) { const h = run(sm[f]); if (h) return 8 * B + h; }
  let q = -1, t = -1, t2 = -1, p = -1, p2 = -1;
  for (let r = 12; r >= 0; r--) { const n = cnt[r]; if (n === 4) { if (q < 0) q = r; } else if (n === 3) { if (t < 0) t = r; else if (t2 < 0) t2 = r; } else if (n === 2) { if (p < 0) p = r; else if (p2 < 0) p2 = r; } }
  if (q >= 0) return 7 * B + (q + 1) * 14 + tops(all & ~(1 << q), 1);
  if (t >= 0 && (t2 >= 0 || p >= 0)) return 6 * B + (t + 1) * 14 + Math.max(t2, p) + 1;
  if (f >= 0) return 5 * B + tops(sm[f], 5);
  const h = run(all); if (h) return 4 * B + h;
  if (t >= 0) return 3 * B + (t + 1) * 196 + tops(all & ~(1 << t), 2);
  if (p2 >= 0) return 2 * B + (p + 1) * 196 + (p2 + 1) * 14 + tops(all & ~(1 << p) & ~(1 << p2), 1);
  if (p >= 0) return B + (p + 1) * 2744 + tops(all & ~(1 << p), 3);
  return tops(all, 5);
}
export function equity(hole, board, opp, iters = 500, rnd = Math.random) {
  if (opp <= 0) return 1; const used = [...hole, ...board], rest = DECK.filter((c) => !used.includes(c)).map(code), H = hole.map(code), B = board.map(code), miss = 5 - B.length, need = miss + opp * 2; let won = 0;
  for (let it = 0; it < iters; it++) {
    for (let k = 0; k < need; k++) { const j = k + Math.floor(rnd() * (rest.length - k)), x = rest[k]; rest[k] = rest[j]; rest[j] = x; }
    const b = B.concat(rest.slice(0, miss)), mine = score([...H, ...b]); let tie = 0, lost = false;
    for (let o = 0; o < opp && !lost; o++) { const s = score([rest[miss + o * 2], rest[miss + o * 2 + 1], ...b]); if (s > mine) lost = true; else if (s === mine) tie++; }
    if (!lost) won += 1 / (tie + 1);
  }
  return won / iters;
}

// 脾气：play 翻牌前要比平均强多少才进来，tight 越大越挑牌，bold 越大越爱加注，bluff 空手开火的机会，stick 越大越舍不得弃
const TEMPER = {
  tom: { play: 1.15, tight: 1.12, bold: .45, bluff: .03, stick: .02 },     // 老汤：稳，牌好才动
  maggie: { play: 1.05, tight: .92, bold: .75, bluff: .14, stick: .02 },   // 玛姬：爱加注，看人下菜
  jorn: { play: 0.88, tight: .8, bold: .35, bluff: .04, stick: .09 },      // 约恩：什么都想看一眼，难赶走
  bard: { play: 0.97, tight: .88, bold: .7, bluff: .24, stick: 0 },        // 阿提：诈唬大王
  karl: { play: 1.28, tight: 1.3, bold: .85, bluff: .06, stick: -.03 },    // 卡尔：很紧，一出手就重
  monk: { play: 1.04, tight: 1.05, bold: .2, bluff: .02, stick: .05 },     // 本笃：跟着看，很少加
  knight: { play: 0.99, tight: .9, bold: .95, bluff: .12, stick: .03 },    // 罗兰：横冲直撞
  scholar: { play: 1.14, tight: 1.05, bold: .6, bluff: .08, stick: -.02 }, // 小砚：照着赔率算
};
export function think(v, rnd = Math.random) {
  const me = v.players[v.me], T = TEMPER[me.av] || TEMPER.scholar, toCall = Math.max(0, v.currentBet - me.bet), opp = v.players.filter((p, i) => p && i !== v.me && p.inHand && !p.folded).length;
  const cap = me.bet + me.chips, minTo = Math.min(cap, v.currentBet ? v.currentBet + v.minRaise : v.bb), canRaise = !me.acted && me.chips > toCall, unit = v.sb || 1, pot = v.pot, r = rnd();
  let eq = equity(me.hole, v.board, opp, 500, rnd); const rel = eq * (opp + 1); // 比平均水平强多少
  const press = toCall / Math.max(1, pot); if (toCall > v.bb) eq -= Math.min(.1, press * .09); // 别人下得越重，他的牌多半越好
  const pay = () => (toCall > 0 ? { type: 'call' } : { type: 'check' });
  const raise = (to) => { to = Math.max(minTo, Math.min(cap, Math.round(to / unit) * unit)); if (to >= cap * .8) return eq > .64 || (rel > 2.7 && r < .5) ? { type: 'allin' } : pay(); return { type: 'raise', to }; };
  const bet = (k) => raise(v.currentBet + (pot + toCall) * k);
  if (!toCall) {
    if (canRaise) {
      if (v.street === 0 && rel > 1.25 * T.tight && r < .4 + T.bold * .6) return raise(v.bb * (2.5 + rnd()));
      if (v.street > 0 && rel > 1.6 * T.tight && r < .35 + T.bold * .5) return bet(.4 + rnd() * .45);
      if (v.street > 0 && opp <= 2 && r < T.bluff) return bet(.4 + rnd() * .3);
    }
    return { type: 'check' };
  }
  const odds = toCall / (pot + toCall), deep = toCall >= me.chips * .45, need = odds * (deep ? 1.1 : .92) * T.tight + (deep ? .05 : 0) - T.stick, cheap = toCall <= v.bb && v.street === 0, want = T.play * (toCall < v.bb ? .92 : 1);
  if (canRaise && rel > (cheap ? 1.27 * T.tight : 2.05 * T.tight) && r < .2 + T.bold * .5) return v.street === 0 ? raise(v.currentBet * (2.5 + rnd() * .8)) : bet(.55 + rnd() * .45);
  if (canRaise && !deep && opp <= 2 && toCall <= v.bb * 4 && r > 1 - T.bluff * .45) return v.street === 0 ? raise(v.currentBet * 3) : bet(.6);
  if (cheap ? rel < want : eq < need) return { type: 'fold' };
  return { type: 'call' };
}
