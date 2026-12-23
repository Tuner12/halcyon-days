// 德国心脏病：轮流翻牌，桌上哪种水果正好 5 个就抢着拍铃。这里只有它自己的演出。
import * as engine from '../../../games/bazaar/engine.js';
import { stage, tween, wait } from '../../core/stage.js';
import { ease } from '../../core/spring.js';
import { me } from '../../core/me.js';
import { flat } from '../../cards/card.js';
import { runPlace } from '../run.js';
import { bubble, el, root, show, hide } from '../../ui/ui.js';
import { BellScene } from './scene.js';
import { prep, arrive } from '../room.js';
import { BellTable, SHOW } from './table.js';
import { sfx } from './sound.js';
import { Quaternion, Euler } from 'three';
const spec = { rush: true, place: 'bell', prefix: 'B', engine, fill: 4, Table: BellTable, actor: (s) => (s.phase === 'play' ? s.turn : -1) };
const RULES = ['轮流翻一张牌，盖在自己面前的牌上。', '桌上看得见的牌里，有一种水果加起来正好 5 个，就拍铃。点铃或者按空格。', '最快拍对的人，收走桌上所有翻开的牌。', '拍错了，给每位对手一张。', '轮到你时没牌可翻，就出局。剩两个人时再抢最后一铃，牌多的赢。'];
const BASE = ['calm', 'calm', 'think', 'think', 'worry'];

export const ready = () => prep(BellScene);
export async function enter(ctx) {
  const S = await arrive(BellScene); let P, busy = false, mySlap = 0, since = 0, best = null, armAt = 0; const up = new Map(), nums = new Map(), slotOf = (i) => (i === P.view.me ? -1 : P.slotOf(i)), pile = (i) => { if (!up.has(i)) up.set(i, []); return up.get(i); }, whoOf = (i) => (i === P.view.me ? me.who : S.figs[P.slotOf(i)]?.who || 'maggie');

  // —— 牌堆上的大数字 ——
  function number(s) { let t = nums.get(s); if (!t) { t = bubble(el('b'), 'bell-n' + (s < 0 ? ' mine' : '')); nums.set(s, t); root.append(t); } return t; }
  function count(i, n, now) { const s = slotOf(i), t = number(s), b = t.firstChild; S.setPile(s, n, now); if (b.textContent !== String(n)) { const more = +b.textContent < n; b.textContent = n; if (!now) b.animate([{ scale: more ? 1.45 : .86 }, { scale: 1 }], { duration: more ? 420 : 180, easing: 'cubic-bezier(.3,1.5,.5,1)' }); } t.classList.toggle('zero', !n); t.classList.toggle('on', n > 0 || P.view?.players[i]?.alive !== false); }
  const counts = (v, now) => v.players.forEach((p, i) => count(i, p.deck, now));
  // 有手伸过来时，压在胳膊上的那一家先收起名字和张数
  const hush = () => { const on = S.hands().length > 0; for (const [s, t] of nums) if (s >= 0) { const q = on && Math.abs(S.seatAt(s).dx) < .8; t.classList.toggle('hush', q); P.tagOf(P.idx(s))?.classList.toggle('hush', q); } };
  const follow = { visible: true, render() {}, update() { for (const [s, t] of nums) { const a = S.seatAt(s), d = S.piles.get(s); if (!d) continue; const [x, y] = S.screen(a.dx, d.h + S.hopOf(s), a.dz + (S.narrow() ? .02 : .04)); t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } if (cue) nudge(); hush(); for (const [p, t] of marks) { const [x, y] = S.screen(...S.rowAt(p).toArray()); t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } } };
  // 每颗果子落定，身上写着它是第几个
  const marks = new Map(), unmark = () => { for (const t of marks.values()) t.remove(); marks.clear(); }; function mark(p, j) { const t = el('div', 'bell-count' + (j === 4 ? ' five' : ''), el('b', '', j + 1)); marks.set(p, t); root.append(t); t.firstChild.animate([{ scale: 0 }, { scale: j === 4 ? 1.9 : 1.35, offset: .45 }, { scale: 1 }], { duration: j === 4 ? 420 : 240, easing: 'ease-out' }); }
  // 轮到你：最上面那张自己掀一掀，点它就翻；不点，过一会儿它自己翻
  let cue = null; function nudge() { const k = (stage.time - cue.t0) * 2.4, held = cue.held ? ease.out(Math.min(1, (stage.time - cue.held) / .14)) : 0, q = Math.max(held * 1.5, Math.max(0, Math.sin(k)) ** 2); cue.q = q; cue.c.at = () => { const d = S.deckAt(-1)(); d.p.y += .03 + q * .13; d.q.multiply(Q(0, -q * .22, 0)); d.air = true; return d; }; }
  const cueOn = (on) => { if (on === !!cue) return; if (on) { cue = { c: S.card(-9), t0: stage.time }; cue.c.set(S.deckAt(-1)); } else { S.rid(cue.c); cue = null; } };

  // —— 拍 ——
  function press() {
    const v = P.view; if (!v) return; if (v.phase !== 'play') { if (performance.now() - mySlap > 260) { mySlap = performance.now(); hit(-1, me.who, .8); S.back(-1, .5); } return; }
    if (busy || !v.players[v.me].alive) return; if (!P.T.press()) return sfx.dud(); cueOn(false); hit(-1, me.who, 1); navigator.userActivation?.hasBeenActive && navigator.vibrate?.(28); const t = mySlap = performance.now(); wait(3.4).then(() => { if (!P.dead && !busy && mySlap === t) S.back(-1); });   // 桌面刚好被别人收走，这一下作废：手自己收回来
  }
  function hit(s, who, k) { const n = S.hands().filter((x) => x !== s).length, first = !n; sfx.slap(); S.slap(s, who, n).then(() => { if (P.dead) return; first ? sfx.ring(k) : sfx.dud(); S.strike(first ? k : .35); }); }
  const flipMine = () => { const v = P.view; if (v?.phase !== 'play' || busy || v.turn !== v.me) return false; if (performance.now() - armAt < 250) return true; armAt = performance.now(); if (!cue?.held) sfx.lift(); if (cue) cue.held ||= stage.time; P.T.act({ type: 'flip' }); return true; };

  // —— 翻牌：手腕一甩，牌贴着长边翻过来落在架子上 ——
  function put(i, g, n) { const s = slotOf(i), L = pile(i), c = S.setFace(S.card(1000 + i), g, n); L.push(c); S.pile(s).full.t = 1; while (L.length > 4) S.rid(L.shift()); L.forEach((x, j) => { x.m.renderOrder = j * .02; }); return [c, s, L.length - 1]; }
  async function onFlip(v, e) {
    const i = e.by, f = P.figOf(i), from = i === v.me && cue?.held ? cue.c.at() : null; if (i === v.me) cueOn(false); const [c, s, j] = put(i, e.card.g, e.card.n), home = S.trayAt(s, j + 1); c.set(from || S.deckAt(s)); sfx.flip(); count(i, v.players[i].deck); since++;
    c.to(home, .30, { arc: .42, ease: (t) => 1 - (1 - t) ** 2.4 }).then(() => S.piles.get(s)?.show && (S.piles.get(s).show.v = -1.6)); if (f) { f.s.hop.v = 2.4; f.s.lean.x += .25; }
    look(i); setTimeout(() => P.T.shown(v.ver), SHOW); await wait(SHOW / 1000 + .02); for (const j2 of e.out || []) await gone(v, j2); if (v.phase === 'over') await wait(.5); else if (e.final) await lastBell();
  }
  function look(i) { const a = i === P.view.me ? null : S.figs[P.slotOf(i)]; S.figs.forEach((f, s) => { if (!f) return; a === f ? f.look(f.x, -1) : f.look(a ? a.x : f.x * .4, -.75); if (P.view.players[P.idx(s)].alive) f.mood(BASE[Math.min(4, Math.floor(since / 5 + Math.random() * 2))]); }); }   // 越久没人拍，脸越紧；跟桌上有没有 5 个无关

  function onPress(v, e) { const s = slotOf(e.by); if (s === -1 && performance.now() - mySlap < 4000 && S.arms.get(-1)?.g.visible) return; cueOn(false); hit(s, whoOf(e.by), .9); const f = P.figOf(e.by); S.figs.forEach((q) => { if (q && q !== f) { q.mood('shock'); q.s.hop.v = 5; q.look(0, -.6); } }); if (f) { f.s.lean.t = 1.6; f.s.lean.v = 14; f.mood('think'); } }

  // —— 判铃 ——
  async function onRing(v, e) {
    busy = true; since = 0; cueOn(false); mySlap = 0; const w = e.win, all = P.view.players.map((_, i) => i), hands = S.hands(); await wait(.24);   // 停一拍，谁都不动
    for (const i of all) if ((i === w || e.bad.some((b) => b.i === i)) && !hands.includes(slotOf(i))) S.slap(slotOf(i), whoOf(i), 0);
    if (w >= 0) {
      const f = P.figOf(w); for (const s of hands) if (s !== slotOf(w)) S.back(s, .5, .6); if (S.arms.get(slotOf(w))) S.arms.get(slotOf(w)).lay = 0; if (f) { f.mood('smug'); f.look(null); } S.figs.forEach((q) => { if (q && q !== f) q.mood('shock'); });
      const quick = 1 - .35 * Math.min(1, v.flips / 140), five = e.cards.flatMap(([i, n]) => { const c = pile(i).findLast((x) => x.g === e.five && x.n === n); return c ? [[i, c]] : []; })   // 按拍下那一刻的桌面数：之后又翻了一张也不影响
        .sort((a, b) => S.seatAt(slotOf(a[0])).x - S.seatAt(slotOf(b[0])).x || a[0] - b[0]); let k = 0; const ps = five.flatMap(([, c]) => { const r = S.popOut(c, e.five, c.n, k, 5); k += c.n; return r; });
      for (let j = 0; j < ps.length; j++) { S.hop(ps[j], .30).then(() => { if (!P.dead && S.pips.includes(ps[j])) mark(ps[j], j); }); await wait(.13 * quick); sfx.count(j); }
      await wait(.72 * quick); unmark(); await Promise.all(ps.map((p, j) => tween(.15, (q) => { p.out = q; }, { delay: j * .02, ease: ease.in }))); if (f) { f.mood('glad'); f.s.hop.v = 7; } S.figs.forEach((q) => { if (q && q !== f) q.mood('worry'); }); S.back(slotOf(w), .34); await wait(.12); await take(v, w); S.clearPips();
    }
    for (const b of e.bad) await wrong(v, e, b, w < 0); if (w < 0) for (const s of S.hands()) S.back(s, .7, 1);
    if (P.dead) return; counts(v); for (const j of e.out) await gone(v, j); if (v.phase !== 'over' && e.final) await lastBell();
    P.T.pressed = -1; P.T.shown(v.ver); S.figs.forEach((f) => { if (f) f.s.lean.t = 0; }); busy = false;
  }
  // 桌上翻开的牌全飞进一个人的牌堆
  async function take(v, to) { if (P.dead) return; const L = [...up].flatMap(([i, a]) => { const r = a.map((c) => [i, c]).reverse(); up.set(i, []); return r; }), s = slotOf(to); sfx.sweep(L.length * 2); for (const q of S.piles.values()) q.full.t = 0; const n0 = v.players[to].deck, d = S.piles.get(s); await Promise.all(L.map(([, c], k) => { c.m.renderOrder = 4 + k * .01; return c.to(S.deckAt(s), .44, { delay: k * .028, arc: .7, ease: ease.inOut }).then(() => { S.rid(c); if (d) d.sp.v += 20; }); })); if (!P.dead) count(to, n0); }
  async function wrong(v, e, b, alone) {
    if (P.dead) return;
    const f = P.figOf(b.i), s = slotOf(b.i); sfx.bad(); if (f) { f.mood('shock'); f.look(null); } P.say(b.i, b.early ? '手快了' : '看错了', 1.2); S.figs.forEach((q) => { if (q && q !== f) q.mood('smile'); }); await wait(.42); if (f) { f.mood('down'); f.s.lean.t = -1; } S.back(s, .8, 1);
    if (e.last && alone) return take(v, e.to); const pay = e.pay.filter((x) => x.from === b.i); await Promise.all(pay.map((x, k) => { const c = S.card(-3), d = S.piles.get(s); c.set(S.deckAt(s)); c.m.renderOrder = 5; wait(k * .13).then(() => { sfx.slide(); count(b.i, Math.max(0, d.n - 1)); }); return c.to(S.deckAt(slotOf(x.to)), .46, { delay: k * .13, arc: .55, spin: 2 }).then(() => { S.rid(c); count(x.to, S.piles.get(slotOf(x.to)).n + 1); }); }));
  }
  async function gone(v, i) { if (P.dead) return; const f = P.figOf(i), t = P.tagOf(i); sfx.out(); if (f) { f.mood('down'); f.s.lean.t = -1.4; f.s.grey.t = .55; f.s.dim.t = .78; f.look(f.x, -.8); } t?.classList.add('dead'); await P.banner(i === v.me ? '你出局了' : `${v.players[i].name}出局`, .8); }
  async function lastBell() { if (P.dead) return; sfx.last(); S.strike(.4); await P.banner('最后一铃', 1); }

  // —— 发牌、中途进来 ——
  function reset(v) { unmark(); S.clearPips(); for (const d of S.piles.values()) d.full.t = 0; S.clearCards(); up.clear(); cue = null; since = 0; busy = false; P.T.fresh(); S.setup(v.players.length - 1); for (const s of S.hands()) S.back(s, .2); S.figs.forEach((f, s) => { if (!f) return; const on = v.phase === 'lobby' || v.players[P.idx(s)].alive || v.phase === 'over'; f.s.grey.t = on ? 0 : .55; f.s.dim.t = on ? 1 : .78; f.s.lean.t = on ? 0 : -1.4; f.mood(on ? 'calm' : 'down'); }); if (best) { hide(best); best = null; } }
  async function onDeal(v) {
    P.quiet(false); P.hushAll(); reset(v); busy = true; S.focus(0, 0); const N = v.players.length, b = S.bellAt(); v.players.forEach((_, i) => count(i, 0, true)); for (const s of nums.keys()) nums.get(s).classList.remove('on'); sfx.deal(N * 7);
    await Promise.all(Array.from({ length: N * 7 }, (_, k) => { const i = (e0(v) + k) % N, s = slotOf(i), c = S.card(-4); c.set({ ...flat(b.x, 1.5 + k * .004, b.z, 0), k: .8 }); c.m.renderOrder = 7; const last = k >= N * 6; return c.to(S.deckAt(s), .36, { delay: k * .038, arc: .3, spin: 3 }).then(() => { S.rid(c); if (P.dead) return; const n = Math.ceil(v.players[i].deck * (Math.floor(k / N) + 1) / 7); count(i, last ? v.players[i].deck : n); }); }));
    busy = false; P.T.shown(v.ver);
  }
  const e0 = (v) => v.ev?.first ?? 0;
  async function snap(v) { reset(v); counts(v, true); v.players.forEach((p, i) => { if (!p.top) return; const [c, s, j] = put(i, p.top.g, p.top.n); c.set(S.trayAt(s, j + 1)); }); P.T.shown(v.ver); }
  const tag = (p, i, v, t) => { t.classList.add('bell-tag'); return [t.nm]; };
  P = runPlace(ctx, {
    S, spec, rules: RULES, tag, snap, start: '开始', events: { deal: onDeal, flip: onFlip, press: async (v, e) => onPress(v, e), ring: onRing },
    seated(v) { S.setup(v.players.length - 1); }, lobby(v) { reset(v); for (const t of nums.values()) t.classList.remove('on'); for (const [s] of S.piles) S.setPile(s, 0, true); },
    tap(x, y) { if (S.hitBell(x, y)) return press(); if (S.hitMine(x, y)) flipMine(); }, hover: (x, y) => S.hitBell(x, y) || (P.view?.phase === 'play' && P.view.turn === P.view.me && S.hitMine(x, y)),
    key(e) { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) press(); return true; } if ((e.code === 'Enter' || e.code === 'KeyF') && P.view?.phase === 'play') { flipMine(); return true; } },
    controls: () => [], settle(v) { cueOn(v.phase === 'play' && v.turn === v.me && !v.ringing.length && v.players[v.me].deck > 0); },
    async over(v) {
      cueOn(false); const w = v.winner, f = P.figOf(w), L = [...up].flatMap(([, a]) => a); if (L.length) await take(v, w); for (const s of S.hands()) S.back(s, .3); for (const [i] of v.players.entries()) if (i !== w) { const g = P.figOf(i); if (g) { g.s.grey.t = 0; g.s.dim.t = 1; g.s.lean.t = 0; g.mood('smile'); g.look(f ? f.x : null); } }
      sfx.ring(.7); S.strike(.7); if (f) S.focus(f.x, .28); await P.win([w]); const q = v.players.map((p) => p.stat?.best || 0), t = Math.min(...q.filter(Boolean)); if (Number.isFinite(t) && !P.dead) best = show(el('div', 'bell-best', `${q.indexOf(t) === v.me ? '你' : v.players[q.indexOf(t)].name}最快一拍`, el('b', '', (t / 1000).toFixed(2)), '秒'));
    },
    end() { unmark(); root.classList.remove('bell-on'); stage.remove(follow); for (const t of nums.values()) t.remove(); best?.remove(); },
  });
  root.classList.add('bell-on'); stage.add(follow); return P.handle;
}
const Q = (x, y, z) => new Quaternion().setFromEuler(new Euler(x, y, z));
