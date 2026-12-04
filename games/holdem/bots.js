// 德州扑克 · 机器人：只看自己座位的视图（viewFor 给它的那份），按胜率和底池赔率做决定。
// 浏览器（房主页面）和 tools/sim-holdem.mjs 共用，不碰 DOM。
import { best, cmp } from './engine.js?v=20261204161550';

const RANKS = '23456789TJQKA', SUITS = 'shdc';
const DECK = [...RANKS].flatMap((r) => [...SUITS].map((s) => r + s));

// 蒙特卡洛胜率：对 nOpp 个随机对手，平分按份数算
export function equity(hole, board, nOpp, iters = 240, rnd = Math.random) {
  if (nOpp <= 0) return 1;
  const used = new Set([...hole, ...board]);
  const rest = DECK.filter((c) => !used.has(c));
  const need = 5 - board.length + nOpp * 2;
  let won = 0;
  for (let it = 0; it < iters; it++) {
    for (let k = 0; k < need; k++) {
      const j = k + Math.floor(rnd() * (rest.length - k));
      [rest[k], rest[j]] = [rest[j], rest[k]];
    }
    const b = board.concat(rest.slice(0, 5 - board.length));
    const mine = best([...hole, ...b]).score;
    let ties = 0, lost = false;
    for (let o = 0; o < nOpp && !lost; o++) {
      const at = 5 - board.length + o * 2;
      const c = cmp(best([rest[at], rest[at + 1], ...b]).score, mine);
      if (c > 0) lost = true; else if (c === 0) ties++;
    }
    if (!lost) won += 1 / (ties + 1);
  }
  return won / iters;
}

// 每个机器人固定的脾气：0.8 偏松凶，1.2 偏紧
function temper(name = '') {
  let h = 17;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return 0.82 + (h % 40) / 100;
}

export function decide(v, rnd = Math.random) {
  const me = v.players[v.me];
  const toCall = Math.max(0, v.currentBet - me.bet);
  const opp = v.players.filter((p, i) => p && i !== v.me && p.inHand && !p.folded).length;
  const cap = me.bet + me.chips;
  const canRaise = !me.acted && me.chips > toCall;
  const minTo = Math.min(cap, v.currentBet ? v.currentBet + v.minRaise : v.bb);
  const tight = temper(me.name);
  const iters = opp > 4 ? 140 : 220;
  const eq = equity(me.hole, v.board, opp, iters, rnd);
  const share = 1 / (opp + 1);
  const rel = eq / share; // 比平均水平强多少
  const pot = v.pot;
  const r = rnd();

  // 下注额按小盲取整，桌上不出现 37、113 这种零碎数
  const unit = v.sb || 1;
  const round = (x) => Math.round(x / unit) * unit;
  const size = (frac) => Math.max(minTo, Math.min(cap, round(v.currentBet + (pot + toCall) * frac)));
  const raiseTo = (to) => {
    to = Math.max(minTo, Math.min(cap, round(to)));
    if (to >= cap * 0.85) {
      // 下注会占掉大半筹码：只有牌够硬才推，否则退回跟注 / 过牌
      if (eq > 0.62 || (rel > 2.6 && r < 0.6)) return { type: 'allin' };
      return toCall > 0 ? { type: 'call' } : { type: 'check' };
    }
    return { type: 'raise', to };
  };

  if (toCall === 0) {
    if (canRaise) {
      if (v.street === 0 && rel > 1.35 * tight) return raiseTo(v.bb * (2.5 + rnd()));
      if (rel > 1.55 * tight && r < 0.78) return raiseTo(size(0.45 + rnd() * 0.35));
      if (r < 0.06) return raiseTo(size(0.4)); // 偶尔诈一下
    }
    return { type: 'check' };
  }

  const odds = toCall / (pot + toCall);
  const deep = toCall >= me.chips * 0.45; // 这一跟占了自己大半筹码
  const need = odds * (deep ? 1.12 : 0.9) * tight + (deep ? 0.05 : 0);
  const cheap = toCall <= v.bb && v.street === 0;
  if (eq < need && !(cheap && eq > odds * 0.6) && !(r < 0.03 && toCall <= v.bb * 2)) return { type: 'fold' };
  if (canRaise && rel > 2.1 * tight && r < 0.55) {
    return raiseTo(v.street === 0 ? v.currentBet * (2.6 + rnd() * 0.8) : size(0.6 + rnd() * 0.4));
  }
  return { type: 'call' };
}

export const BOT_NAMES = ['灰堡伯爵', '北境公爵', '红鹰男爵', '铁炉领主', '白塔伯爵', '河湾子爵', '黑林侯爵', '金穗领主', '老港骑士', '石桥爵士'];
// 名号对应的肖像序号（assets/portraits 第 n+1 张）
export const BOT_FACES = { 灰堡伯爵: 12, 北境公爵: 14, 红鹰男爵: 4, 铁炉领主: 8, 白塔伯爵: 0, 河湾子爵: 15, 黑林侯爵: 3, 金穗领主: 13, 老港骑士: 2, 石桥爵士: 7 };
