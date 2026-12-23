// 德州扑克：标准 52 张。这里只有它自己的演出：发牌、推筹码、收池、翻公牌、亮牌。规则在引擎里，摆放在 scene.js。
import { stage, wait, tween } from '../../core/stage.js';
import { ease, clamp } from '../../core/spring.js';
import { button, bump, el, hide, root, show, title } from '../../ui/ui.js';
import { flat } from '../../cards/card.js';
import { runPlace } from '../run.js';
import { HoldemRoom } from './scene.js';
import { prep, arrive } from '../room.js';
import { Raise } from './raise.js';
import { change } from './chips.js';
import { spec, rankOf, RANKS } from './rules.js';
import { sfx } from './sound.js';
const RULES = ['每人两张底牌，桌上陆续翻五张公共牌，七张里挑最好的五张比大小。', '每手先由庄家后面两位垫上 10 和 20，庄家的圆牌一手挪一位。', '轮到你：弃牌、跟注，或者往上拖筹码加注。没人下注时可以过牌。', '从小到大：高牌、一对、两对、三条、顺子、同花、葫芦、四条、同花顺。', '别人都弃了，底池直接归你，不用亮牌。', '筹码是假的，输光了点一下就补满。'];
const fmt = (x) => Math.round(x).toLocaleString('en-US');

export const ready = () => prep(HoldemRoom);
export async function enter(ctx) {
  const S = await arrive(HoldemRoom); let P, sp = 1, seen = '', turnAt = 0, tick = null, rung = '';
  const led = [], word = [], bets = []; // 每人账面上的数、这一轮的动作、下在前面的数（都跟着动画走，不提前剧透）
  const w = (s) => wait(s * sp), hold = (s) => new Promise((ok) => setTimeout(ok, s * 1000 * sp)), /* 结果要看得清，减少动态时也停够 */ slot = (i) => (i === P.view.me ? -1 : P.slotOf(i)), CH = S.chips;

  // —— 按钮 ——
  const go = (a) => { sfx.slide(.15); P.act(a); };
  const bFold = button('弃牌', () => { rz.close(); go({ type: 'fold' }); }, 'wood'), bCall = button('过牌', () => { rz.close(); go({ type: need() ? 'call' : 'check' }); }), bRaise = button('加注', () => { const to = rz.value; if (to && !rz.sent) { rz.sent = true; go(to >= rz.o.cap ? { type: 'allin' } : { type: 'raise', to }); } });
  const bBuy = button('补筹码', () => P.act({ type: 'rebuy' })), bBack = button('回来', () => P.act({ type: 'sitout', on: false }));
  const need = () => { const v = P.view, m = v.players[v.me]; return Math.max(0, v.currentBet - m.bet); };
  const rz = new Raise(S, () => P.buttons().set(...hand()));
  const hand = () => { const v = rz.value; bCall.classList.toggle('yellow', !v); bCall.classList.toggle('wood', !!v); if (v) bRaise.label(v >= rz.o.cap ? '全下' : rz.o.word); return v ? [bFold, bCall, bRaise] : [bFold, bCall]; };

  // —— 桌上的数字：底池一个，每人前面下了多少，快到时间的倒数 ——
  const mark = (cls) => { const e = el('div', 'holdem mark ' + cls, el('b')); root.append(e); e.v = 0; return e; }, potEl = mark('pot'), betEls = [], clock = mark('clock'), rankEl = mark('rank');
  const put = (e, x, y, on) => { e.classList.toggle('on', !!on); if (on) e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; };
  const say = (e, v) => { if (e.v === v) return; const a = e.v; e.v = v; if (!v || !a) { if (v) e.firstChild.textContent = fmt(v); return; } tween(.35, (k) => { if (e.v === v) e.firstChild.textContent = fmt(a + (v - a) * k); }); };
  const money = (i, v) => { const a = led[i]; led[i] = v; const t = P.tagOf(i); if (!t?.num) return; if (a == null || a === v) { t.num.textContent = fmt(v); return; } const id = t.roll = {}; tween(.5, (k) => { if (t.roll === id) t.num.textContent = fmt(a + (v - a) * k); }); };
  const act = (i, s) => { word[i] = s; const t = P.tagOf(i); if (!t?.act) return; t.act.textContent = s || ''; t.classList.toggle('fold', s === '弃牌'); t.classList.toggle('hot', s === '全下'); if (s) bump(t.act, 1.4); };
  S.tagAt = (f, s) => { const n = S.narrow(), [x, y] = S.screen(f.x, .13, f.z + (n ? .02 : .04)); return [x, y + (n ? 22 : 27)]; };
  S.meAt = () => [stage.w / 2, stage.h * .72];
  S.onTick = (dt, t) => {
    const v = P?.view; if (!v) return; rz.update(dt, t); const n = S.narrow(), live = v.phase === 'hand' || v.phase === 'done';
    { const o = S.potMark(), [x, y] = S.screen(o.x, o.y, o.z); put(potEl, x, y, live && potEl.v > 0); }
    for (let i = 0; i < v.players.length; i++) { const e = betEls[i] ||= mark('bet'), s = slot(i), b = S.bets[i]; if (!b || !live) { put(e, 0, 0, false); continue; } const p = S.betO(s), cols = Math.min(3, Math.ceil(b.list.length / (s < 0 ? 8 : 6))) || 1, dir = s >= 0 && S.spot(s, S.n).x > .1 ? -1 : 1, [x, y] = S.screen(p.x + dir * (cols - 1) * .17, 0, p.z + (n ? .15 : .17)); n && s < 0 ? put(e, x - 44, y - 12, e.v > 0) : s >= 0 && !n && !S.low() ? put(e, x + dir * (52 + (cols - 1) * 36), y - 24, e.v > 0) : put(e, x, y + (n ? 9 : 12), e.v > 0); }
    { const m = P.tagOf(v.me), g = S.mineO(), [x, y] = S.screen(g.x + (n ? .88 : -.34), 0, g.z + (n ? -.1 : .50)); m.style.translate = `${Math.max(20, x).toFixed(1)}px ${Math.min(stage.h - (n ? 60 : stage.h < 480 ? 36 : 48), y).toFixed(1)}px`; }
    const T = v.timer, act = v.phase === 'hand' ? v.turn : -1, left = act >= 0 && v.humans > 1 && !v.players[act].bot && turnAt ? T - (Date.now() - turnAt) / 1000 : 99, on = left < 8.5 && left > -2;
    if (on) { const s = Math.max(0, Math.ceil(left)); if (clock.v !== s) { clock.v = s; clock.firstChild.textContent = s; if (act === v.me) sfx.tick(); bump(clock.firstChild, 1.3); } const f = P.figOf(act), [x, y] = f ? S.screen(f.x, 2.0 * f.k, f.z) : [stage.w / 2, stage.h * (n ? .70 : .66)]; put(clock, x, y, true); } else if (clock.v) { clock.v = 0; put(clock, 0, 0, false); }
  };
  tick = setInterval(() => { const v = P?.view, T = P?.T; if (!v || !T.host || v.phase !== 'hand' || v.humans < 2 || !turnAt || T.busy > Date.now()) return; const p = v.players[v.turn]; if (p && !p.bot && Date.now() - turnAt > v.timer * 1000 + 600) T.do(T.st.hostId, { type: 'timeout', seq: T.st.actSeq }); }, 500);

  // —— 摆成某个样子 ——
  const piles = (v) => { while (S.stacks.length < v.players.length) { const i = S.stacks.length; S.stacks.push(CH.pile((k, l) => S.stackAt(slot(i), k, l), true)); S.bets.push(CH.pile((k) => S.betAt(slot(i), k))); } while (S.stacks.length > v.players.length) { CH.clear(S.stacks.pop()); CH.clear(S.bets.pop()); betEls[S.stacks.length]?.classList.remove('on'); } };
  const cardOf = (c, x) => c.face(x[0], x[1]);
  const mineIn = (v) => { const m = v.players[v.me]; return m.inHand && !m.folded; };
  const calm = (v) => S.figs.forEach((f, s) => { if (!f) return; const p = v.players[P.idx(s)]; f.shut = 0; f.s.tilt.t = 0; f.s.lean.t = 0; f.s.dim.t = 1; f.s.grey.t = 0; f.mood(p.bot || p.online ? 'calm' : 'down'); f.look(0, -.3); });
  function snap(v) { // 中途进来：一下摆好
    S.clearCards(); piles(v); S.focus(0, 0); CH.clear(S.pot); S.puckAt = slot(v.button); CH.lay(S.puck); calm(v); let on = 0;
    v.players.forEach((p, i) => { const f = P.figOf(i), s = slot(i); led[i] = null; money(i, p.chips); word[i] = ''; act(i, tidy(p)); CH.set(S.stacks[i], p.chips); CH.set(S.bets[i], v.phase === 'hand' ? p.bet : 0); betEls[i] && (betEls[i].v = 0); if (betEls[i] ||= mark('bet')) say(betEls[i], v.phase === 'hand' ? p.bet : 0); on += p.bet;
      if (!p.inHand) return; if (p.folded) { fade(f, true); return; } for (let j = 0; j < 2; j++) { const c = S.card('h' + i + j), x = p.hole?.[j]; if (x) cardOf(c, x); if (f) { c.set(x && v.phase === 'done' ? S.showAt(s, j) : S.fan(s, j)); f.cards.push(c); } else { S.hold(c); S.hand.push(c); c.set(S.handAt(j)); } } });
    v.board.forEach((x, j) => { const c = S.card('b' + j); cardOf(c, x).set(S.boardAt(j)); S.board5.push(c); }); if (v.phase === 'hand') { CH.set(S.pot, v.pot - on); potEl.v = 0; say(potEl, v.pot); } else potEl.v = 0; hint(v);
  }
  const tidy = (p) => (p.last === '小盲' || p.last === '大盲' ? '' : p.last || '');
  function fade(f, now) { if (!f) return; f.s.dim.t = .63; f.s.lean.t = -.9; f.mood('calm'); if (now) { f.s.dim.set(.63); } }
  // 我现在是什么牌（公牌翻开以后才说）
  function hint(v) { const m = v.players[v.me], t = P.tagOf(v.me), s = m?.hole?.length && !m.folded && S.board5.length >= 3 ? rankOf(m.hole, v.board.slice(0, S.board5.length)).replace('高牌', '') : ''; if (t?.rank && t.rank.textContent !== s) { t.rank.textContent = s; if (s) bump(t.rank, 1.25); } }

  // —— 一步步演 ——
  async function onHand(v, e) {
    sp = 1; rz.close(); P.hushAll(); P.quiet(false); await sweep(); S.clearCards(); piles(v); S.focus(0, 0); calm(v); S.rise.t = 0; S.drop.set(0); potEl.v = 0; hint(v);
    v.players.forEach((p, i) => { const paid = v.board.length || v.phase === 'done' ? 0 : p.bet; CH.set(S.bets[i], 0); if (betEls[i]) betEls[i].v = 0; const full = p.chips + paid; if (S.stacks[i].value !== full) S.stacks[i].list.length ? CH.even(S.stacks[i], full) : CH.set(S.stacks[i], full); led[i] = null; money(i, full); act(i, ''); });
    const from = slot(v.button); if (S.puckAt == null) { S.puckAt = from; CH.lay(S.puck); } else { S.puckAt = from; CH.go(S.puck.list, { dur: .5, arc: .06, gap: 0 }); } sfx.clack(.8); await w(.2);
    for (const i of [v.sbI, v.bbI]) if (v.players[i]?.bet > 0 && S.bets[i].value === 0) { await bet(i, v.players[i].bet, v.pot, .34); }
    const order = []; for (let r = 0; r < 2; r++) for (let k = 1; k <= v.players.length; k++) { const i = (v.button + k) % v.players.length; if (v.players[i].inHand) order.push([i, r]); }
    const all = order.map(([i, j], n) => { const f = P.figOf(i), c = S.card('h' + i + j), d = n * .075; c.set(S.deckAt(from)); setTimeout(() => P.dead || sfx.deal(), d * 1000); if (f) { f.cards.push(c); return c.to(S.fan(slot(i), j), .42, { delay: d, arc: .35, spin: 2.4 }); } S.hold(c); cardOf(c, v.players[i].hole[j]); S.hand.push(c); const h = S.handAt(j), down = () => { const b = h(); return { ...b, q: b.q.clone().multiply(HALF) }; }; return c.to(down, .46, { delay: d, arc: .35, spin: 1.6 }).then(() => { if (P.dead) return; sfx.flip(); return c.to(h, .34, { arc: .06 }); }); });
    await Promise.all(all); await street(v, e);
  }
  // 从自己那摞推出去
  async function bet(i, x, pot, dur = .44) {
    if (x <= 0) return; const s = S.stacks[i], b = S.bets[i], n = change(x).length; sfx.slide(dur * .7); money(i, Math.max(0, led[i] - x)); say(betEls[i] ||= mark('bet'), b.value + x); say(potEl, pot);
    if (i === P.view.me && rz.on && rz.value) { const held = rz.throw(), keep = change(x), list = held.map((h, j) => { const c = CH.make(keep[j] ?? h.d, h.p, b); c.k = h.k; c.q.copy(S.hand3.quaternion); b.list.push(c); return c; }); b.value += x; CH.even(s, Math.max(0, s.value - x)); await CH.go(list, { dur: dur + .08, gap: .022, arc: .05, line: true }); const extra = b.value; CH.even(b, extra, .16); return; }
    await CH.move(s, b, x, { dur, gap: Math.min(.03, .24 / n), arc: .07 });
  }
  async function onAct(v, e) {
    const i = e.who, f = P.figOf(i), p = v.players[i]; if (i === v.me && e.put <= 0) rz.close(); P.eyes(i);
    if (e.what === '弃牌') {
      act(i, '弃牌'); sfx.slide(.2); const cs = f ? f.cards.splice(0) : S.hand.splice(0); cs.forEach((c, j) => { c.up = c.low = null; const n = S.mucked.length; S.mucked.push(c); c.to(S.muckAt(n), .5 * sp, { delay: j * .05, arc: .2 }).then(() => { if (!f) c.face(null); }); if (!f) turnDown(c); }); fade(f); if (i === v.me) hint(v); await w(.28);
    } else if (!e.put) { act(i, '过牌'); if (f) { f.s.hop.v = -3; f.s.lean.t = .5; } sfx.knock(); await w(.34); }
    else {
      act(i, e.what); const up = e.what !== '跟注', all = e.what === '全下'; if (f) { f.s.lean.t = 1.3; f.s.hop.v = up ? 5 : 2; f.mood(all ? 'smug' : up ? 'smug' : 'calm'); }
      if (all) { sfx.allin(); if (f) P.say(i, '全下', 1.4); S.figs.forEach((g) => { if (g && g !== f && g.cards.length) { g.mood('shock'); g.s.hop.v = 4; } }); S.focus(f ? f.x : 0, .22); }
      await bet(i, e.put, (potEl.v || 0) + e.put, all ? .6 * sp : .44 * sp); if (all) { await w(.45); S.focus(0, 0); }
    }
    if (f && e.what !== '弃牌') f.s.lean.t = 0; await street(v, e);
  }
  // 自己弃的牌：半路翻成背面
  const turnDown = (c) => { setTimeout(() => c.m.parent && c.face(null), 160); };
  // 这一轮下注完了：退回没人跟的，拢进底池，再翻牌；都打完就分钱
  async function street(v, e) {
    const more = v.board.length > S.board5.length, done = v.phase === 'done'; if (!more && !done) return; await w(.22);
    if (e.back) { const { who, x } = e.back; say(betEls[who], S.bets[who].value - x); say(potEl, potEl.v - x); money(who, led[who] + x); sfx.slide(.2); await back(who, x); }
    const n = S.bets.reduce((a, b) => a + b.list.length, 0); if (n) { sfx.rake(n); await Promise.all(S.bets.map((b, i) => { say(betEls[i], 0); return b.list.length ? CH.move(b, S.pot, b.value, { all: true, dur: .46 * sp, gap: .012, arc: .05, quiet: true }) : null; })); }
    v.players.forEach((p, i) => { if (p.inHand && !p.folded && !p.allin && word[i] !== '全下') act(i, ''); });
    const face = done && !v.result.uncontested; if (more && face) { await reveal(v); await w(.5); }   // 有人全下：先亮牌，再慢慢翻
    while (S.board5.length < v.board.length) await turn(v, face);
    if (done) { if (face && !more) await reveal(v); await settle(v); }
  }
  const back = (i, x) => { const b = S.bets[i], st = S.stacks[i]; return CH.move(b, st, x, { dur: .4 * sp, gap: .01, arc: .08 }).then(() => CH.even(st, st.value)); };
  async function turn(v, slow) {
    const at = S.board5.length, n = at ? 1 : 3, last = at === 4, from = S.deckAt(slot(v.button)), cs = []; S.figs.forEach((f) => { if (f && !f.out) f.look(0, -.6); });
    for (let j = 0; j < n; j++) { const c = S.card('b' + (at + j)), b = S.boardAt(at + j); c.set(from); sfx.deal(); cs.push(c); S.board5.push(c); const lay = { ...b, q: b.q.clone().multiply(HALF) }; c.to(lay, .42 * sp, { arc: .3, spin: 1.4 }); if (n > 1) await w(.09); }
    await w(at ? .42 : .34); if (at) { S.focus(0, last ? .16 : .08); await w((last ? .42 : .16) * (slow ? 1.9 : 1)); }
    for (let j = 0; j < n; j++) { cardOf(cs[j], v.board[at + j]); sfx.flip(); const b = S.boardAt(at + j), p = cs[j].to(b, (last ? .5 : .36) * sp, { arc: .16 + (at ? .08 : 0) }); await (n > 1 && j < n - 1 ? w(.17) : p); }
    if (at) S.focus(0, 0); hint(v); if (slow || last) S.figs.forEach((f) => { if (f?.cards.length) f.mood(Math.random() < .5 ? 'think' : 'worry'); }); await w(slow ? .5 : .12);
  }
  async function reveal(v) {
    const all = []; let k = 0; for (const i of v.result.shown) { const f = P.figOf(i), p = v.players[i]; if (!f || f.shown) continue; f.shown = true; f.cards.forEach((c, j) => { const to = S.showAt(slot(i), j); cardOf(c, p.hole[j]); setTimeout(() => P.dead || j || sfx.flip(), k * 120 * sp); all.push(c.to(to, .46 * sp, { delay: k * .12 * sp + j * .05, arc: .14 })); }); k++; } await Promise.all(all); await w(.2);
  }
  async function settle(v) {
    const r = v.result, pots = r.pots, best = pots.find((p) => !p.refund) || pots[0], win = [...new Set(pots.filter((p) => !p.refund).flatMap((p) => p.winners))], gain = {}, me = v.me; S.focus(0, 0); P.eyes(best.winners[0]); v.players.forEach((p, i) => { if (word[i] !== '弃牌') act(i, ''); });
    let t = null; if (!r.uncontested) { const h = r.hands[best.winners[0]], five = new Set(h.cards); // 赢的五张抬起来，其余暗下去
      S.board5.forEach((c, j) => { const on = five.has(v.board[j]); c.lit(on ? .9 : 0); c.dim(on ? 1 : .55); if (on) c.to(S.boardAt(j, 1), .4, { arc: 0, ease: ease.outBack }); });
      for (const i of r.shown) { const p = v.players[i], f = P.figOf(i), w0 = win.includes(i), five2 = new Set(r.hands[i].cards); (f ? f.cards : S.hand).forEach((c, j) => { const on = w0 && five2.has(p.hole[j]) && best.winners.includes(i); c.lit(on ? .9 : 0); c.dim(w0 ? 1 : .55); if (on) f ? c.to(S.showAt(slot(i), j, 1), .4, { arc: 0, ease: ease.outBack }) : c.up && (c.up.t = 1); }); }
      t = show(title(rankOf(v.players[best.winners[0]].hole, v.board), 'won small holdem-rank')); potEl.v = 0; { const o = S.potO(), [x, y] = S.screen(S.narrow() || S.low() ? o.x : 0, 0, o.z); t.style.left = `${x}px`; t.style.top = `${y - stage.h * (S.narrow() ? 0 : S.low() ? .03 : .045)}px`; } sfx.knock(); await hold(.8);
    }
    S.figs.forEach((f, s) => { if (!f) return; const i = P.idx(s), p = v.players[i]; if (win.includes(i)) { f.mood('glad'); f.look(null); f.s.lean.t = 1; f.s.hop.v = 7; f.s.dim.t = 1; } else if (p.inHand && !p.folded) { f.mood(p.total > v.bb * 8 ? 'shock' : 'down'); f.s.lean.t = -.7; } });
    for (const pt of pots) { const share = Math.floor(pt.amount / pt.winners.length); let odd = pt.amount - share * pt.winners.length; for (const i of pt.winners) { const x = share + (odd-- > 0 ? 1 : 0); gain[i] = (gain[i] || 0) + x; } }
    const who = Object.keys(gain).map(Number); sfx.rake(S.pot.list.length); let rest = S.pot.value; potEl.v = 0;
    await Promise.all(who.map((i, k) => { const last = k === who.length - 1, x = last ? rest : Math.min(rest, gain[i]); rest -= x; money(i, led[i] + gain[i]); if (win.includes(i)) plus(i, gain[i]); return CH.move(S.pot, S.stacks[i], x, { all: last, dur: .62 * sp, gap: .014, arc: .10 }).then(() => CH.even(S.stacks[i], led[i], .34)); }));
    v.players.forEach((p, i) => { if (led[i] !== p.chips) { money(i, p.chips); CH.even(S.stacks[i], p.chips); } }); await hold(r.uncontested ? .5 : 1.2); if (t) hide(t, 320); for (const f of S.figs) if (f) f.shown = false;
  }
  // 这一手赢了多少
  function plus(i, x) { const f = P.figOf(i), n = S.narrow(), e = el('div', 'holdem mark gain', el('b', '', '+' + fmt(x))), [x0, y0] = f ? S.screen(f.x, 1.5 * f.k, f.z + .3) : (() => { const a = n ? S.betO(-1) : S.mineO(); return S.screen(a.x + (n ? -.1 : S.low() ? .3 : .78), n ? 0 : S.low() ? .32 : 0, a.z + (n ? .3 : S.low() ? -.2 : .1)); })(); e.style.transform = `translate(${clamp(x0, 64, stage.w - 64)}px,${y0 - (n ? 8 : 0)}px)`; root.append(e); e.offsetWidth; e.classList.add('on'); hold(1.7).then(() => { e.classList.remove('on'); setTimeout(() => e.remove(), 300); }); }
  // 收桌：牌都回到庄家手里
  async function sweep() { const cs = [...S.cards]; if (!cs.length) return; const to = S.deckAt(S.puckAt ?? 0); S.hand = []; cs.forEach((c, k) => { c.up = c.low = null; c.lit(0); c.dim(1); if (c.f && k < 9) turnDown(c); c.to({ ...to, k: .5 }, .36, { delay: k * .012, arc: .12 }); }); sfx.slide(.3); await wait(.36 + cs.length * .012); }

  const tag = (p, i, v, t) => { t.num ||= el('span', 'num', ''); t.act ||= el('em'); if (v.phase === 'lobby') { t.classList.remove('fold', 'hot'); return [t.nm]; } if (led[i] == null) led[i] = p.chips; if (!t.num.textContent) t.num.textContent = fmt(led[i]); t.classList.toggle('fold', word[i] === '弃牌'); return [t.nm, t.num, t.act]; };
  P = runPlace(ctx, {
    S, spec: { ...spec, fill: S.narrow() ? 5 : 6 }, rules: RULES, tag, cls: 'holdem', start: '发牌',
    mine: (p, i, v, t) => { t.num ||= el('span', 'num', ''); t.act ||= el('em'); t.rank ||= el('u'); if (led[i] == null) led[i] = p.chips; if (!t.num.textContent) t.num.textContent = fmt(led[i]); return [t.num, t.act, t.rank]; },
    events: { hand: onHand, act: onAct, rebuy: async (v, e) => { sfx.rake(8); money(e.who, v.players[e.who].chips); const s = S.stacks[e.who]; if (s) await CH.even(s, v.players[e.who].chips, .5); }, sit: async () => {} }, snap,
    lobby(v) { piles(v); CH.clear(S.pot); potEl.v = 0; S.puckAt = null; CH.lay(S.puck); v.players.forEach((p, i) => { led[i] = p.chips; word[i] = ''; CH.set(S.bets[i], 0); if (S.stacks[i].value !== p.chips) CH.set(S.stacks[i], p.chips); else CH.lay(S.stacks[i]); }); },
    seated(v) { piles(v); S.relay(); S.figs.forEach((f, s) => { const i = P.idx(s), p = v.players[i]; if (f && !f.cards.length && p.inHand && !p.folded && v.phase === 'hand' && S.board5.length + S.hand.length) for (let j = 0; j < 2; j++) { const c = S.card('h' + i + j); c.set(S.fan(s, j)); f.cards.push(c); } }); },
    settle(v) {
      const on = v.phase === 'hand', out = !mineIn(v), people = v.players.filter((p, i) => i !== v.me && !p.bot && p.inHand && !p.folded).length; sp = on && out && !people ? .5 : 1; P.T.fast = on && out && !people ? .3 : .62; const key = v.handNo + '/' + v.actSeq; if (key !== seen) { seen = key; turnAt = Date.now(); }
      S.figs.forEach((f, s) => { if (!f || !on) return; const i = P.idx(s), p = v.players[i], me = i === v.turn; if (!p.inHand || p.folded) return fade(f); f.s.lean.t = me ? .8 : 0; f.s.dim.t = 1; if (me) { f.mood('think'); f.look(0, -.75); } else f.mood(p.allin ? 'worry' : v.currentBet > v.bb && p.bet === v.currentBet && word[i] !== '跟注' ? 'smug' : 'calm'); });
      if (on && v.turn === v.me) S.figs.forEach((f) => f && f.look(null));
    },
    controls(v) {
      const m = v.players[v.me]; if (m.sitout) return [bBack]; if (v.phase === 'done') return m.chips ? [] : [bBuy]; if (v.phase !== 'hand' || v.turn !== v.me) return !m.chips && !m.inHand ? [bBuy] : [];
      const c = need(), cap = m.bet + m.chips, min = Math.min(cap, v.currentBet ? v.currentBet + v.minRaise : v.bb), u = v.sb, r = (x) => Math.round(x / u) * u; bCall.label(!c ? '过牌' : c >= m.chips ? `全下 ${fmt(m.chips)}` : `跟注 ${fmt(c)}`);
      if (!m.acted && m.chips > c) { rz.sent = false; if (!rz.on) rz.open({ min, cap, unit: u, half: r(v.currentBet + (v.pot + c) / 2), pot: r(v.currentBet + v.pot + c), word: v.currentBet ? '加注' : '下注' }); } else rz.close(); return hand();
    },
    mid: () => false,
    ready(v) { const on = v.phase === 'hand' && v.turn === v.me; S.rise.t = on ? 1 : 0; if (!on) rz.close(); const k = v.handNo + '/' + v.actSeq; if (on && rung !== k) { rung = k; sfx.turn(); } P.buttons().classList.toggle('holdem', v.phase !== 'lobby'); },
    // 按住自己的牌：抬起来看一眼
    tap(x, y) { if (S.hitHand(x, y) >= 0) for (const c of S.hand) if (c.up) c.up.t = 1; }, up() { for (const c of S.hand) if (c.up) c.up.t = 0; }, hover: (x, y) => { const j = S.hitHand(x, y); S.hand.forEach((c) => { if (c.hov) c.hov.t = j >= 0 ? 1 : 0; }); return false; },
    key(e) { const d = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (d) { rz.nudge(d); e.preventDefault(); return true; } return false; },
    over: async () => {}, end() { clearInterval(tick); rz.free(); for (const e of [potEl, clock, rankEl, ...betEls]) e?.remove(); for (const e of root.querySelectorAll('.holdem.mark')) e.remove(); },
  });
  return P.handle;
}
import { Quaternion, Vector3 } from 'three';
const HALF = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI);
