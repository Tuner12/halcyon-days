// 把德州引擎接到公共牌桌（net/table.js、places/run.js）上：座位排紧、村民自动补码、不让外人乱动桌子。规则仍全在引擎里。
import * as E from '../../../games/holdem/engine.js';
import { think } from './bots.js';
export const MIN_P = 2, MAX_P = 6;
const OPEN = new Set(['fold', 'check', 'call', 'raise', 'allin', 'rebuy', 'sitout', 'timeout']);
export function newGame(room, hostId) { const s = E.newGame(room, hostId); s.players = []; return s; }
export function act(st, pid, a) {
  const i = st.players.findIndex((p) => p.id === pid);
  if (a.type === 'join') { if (i < 0 && st.players.length >= MAX_P) return '座位满了'; const r = E.act(st, pid, { ...a, seat: st.players.length }); if (!r && i < 0) st.players.at(-1).bot = pid.startsWith('bot_'); return r; }
  if (a.type === 'kick') { if (pid !== st.hostId || st.phase !== 'lobby') return '只有房主能在开局前移人'; const k = st.players.findIndex((p) => p.id === a.id); if (k <= 0) return '找不到这个人'; st.players.splice(k, 1); return null; }
  if (a.type === 'start') { if (pid === st.hostId && st.phase !== 'hand') for (const p of st.players) if (p.bot) { p.sitout = false; if (p.chips < st.bb * 4) E.act(st, p.id, { type: 'rebuy' }); } return E.act(st, pid, a); }
  return OPEN.has(a.type) ? E.act(st, pid, a) : '看不懂的操作';
}
export function viewFor(st, pid) { const v = E.viewFor(st, pid); v.gameNo = 0; v.humans = st.players.filter((p) => !p.bot).length; delete v.log; return v; }
export const botMove = (v) => { const p = v.players[v.me]; try { return think(v); } catch (e) { console.error(e); return { type: p.bet >= v.currentBet ? 'check' : 'fold' }; } };
export const spec = {
  place: 'holdem', prefix: 'H', engine: { MIN_P, MAX_P, newGame, act, viewFor, botMove },
  actor: (s) => (s.phase === 'hand' ? s.turn : -1),
  // 一手打完歇一下接着发；真人都没筹码了就等他补
  after: (s) => (s.phase === 'done' && s.players.some((p) => !p.bot && p.chips > 0 && !p.sitout && p.online !== false) ? { act: { type: 'start' }, wait: 700 } : null),
};
export { best, handName } from '../../../games/holdem/engine.js';
export const RANKS = ['高牌', '一对', '两对', '三条', '顺子', '同花', '葫芦', '四条', '同花顺'];
export const rankOf = (hole, board) => { const s = E.best([...hole, ...board]).score; return s[0] === 8 && s[1] === 14 ? '皇家同花顺' : RANKS[s[0]]; };
