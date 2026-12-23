// 大话酒馆：标准扑克 A、K、Q 和王。这里只有它自己的演出：发牌、质疑、翻牌、左轮。
import * as engine from '../../../games/tavern/engine.js';
import { gun, sfx } from '../../../games/tavern/sound.js';
import { stage, tween, wait } from '../../core/stage.js';
import { ease } from '../../core/spring.js';
import { TableScene } from './scene.js';
import { prep, arrive } from '../room.js';
import { flat } from '../../cards/card.js';
import { runPlace } from '../run.js';
import { button, img } from '../../ui/ui.js';
import { snd } from '../../core/sound.js';
import { Vector3, Quaternion } from 'three';
const RANK = { ale: 'A', roast: 'K', cheese: 'Q', jester: 'X' }, NUM = ['', '一', '两', '三'], order = { ale: 0, roast: 1, cheese: 2, jester: 3 };
const spec = { rush: true, place: 'tavern', prefix: 'T', engine, actor: (s) => (s.phase === 'play' ? s.turn : s.phase === 'reveal' ? s.reveal.loser : -1), after: (s) => (s.phase === 'shot' ? { act: { type: 'next' }, wait: 500 } : null) };
const RULES = ['桌上亮着 A、K 或 Q，这一轮大家都说自己出的是它。', '轮到你：盖着出一到三张，可以说谎。王当什么都行。', '觉得上一个人说谎，就点“不信”翻牌。混进一张不对的也算说谎。', '谁错了谁扣一枪。六个弹巢，只有一发。活到最后的赢。', '说真话却被翻牌，得一枚硬币，能在扣枪前重转一次。'];

export const ready = () => prep(TableScene);
export async function enter(ctx) {
  const S = await arrive(TableScene); let P;
  const bPlay = button('出牌', () => P.picked.size && send([...P.picked])), bCall = button('不信', () => P.act({ type: 'call' }), 'coral'), bPull = button('扣下去', () => P.act({ type: 'pull' }), 'coral'), bSpin = button('转一转', () => P.act({ type: 'spin' })); bSpin.prepend(img('i-coin'));
  const send = (ids) => P.act({ type: 'play', ids });
  // 名牌：转轮（开过几枪）、名字、硬币
  const drums = []; function gauge(t, k, coin) { t.pic ||= img('i-coin'); t.coin ||= (() => { const i = document.createElement('i'); i.className = 'coin'; return i; })(); if (t.k !== k) { t.k = k; (drums[k] ||= drumIcon(k)).then((u) => { t.pic.src = u; }); if (k) { t.pic.classList.remove('hit'); t.pic.offsetWidth; t.pic.classList.add('hit'); } } return coin ? t.coin : null; }
  const tag = (p, i, v, t) => { const c = gauge(t, v.phase === 'lobby' ? 0 : p.pulled, v.phase !== 'lobby' && p.coin > 0); return [t.pic, t.nm, c]; };

  async function deal(v, quick) {
    P.quiet(false); P.hushAll();
    S.clearCards(); S.focus(0, 0); S.gunK = 0; S.drum.visible = false; P.picked.clear(); S.drop.set(0); for (const f of S.figs) if (f) { f.mood('calm'); f.look(0, -.4); }
    const me = v.players[v.me], hand = [...(me.hand || [])].sort((a, b) => (order[a.f] - order[b.f]) || a.id - b.id), T0 = quick ? .001 : 1, all = []; let k = 0; const alive = v.players.map((p, i) => i).filter((i) => v.players[i].alive), from = (n) => S.deckAt(n);
    for (let i = 0; i < 6; i++) S.card(-100 - i).set(S.deckAt(i)); if (!quick) sfx.deal(alive.length * 2);
    for (let r = 0; r < engine.HAND; r++) for (const i of alive) {
      const p = v.players[i]; if (i === v.me) { const d = hand[r]; if (!d) continue; const c = S.card(d.id); S.hold(c); c.set(from(8)); c.suit = d.f === 'jester' ? '' : 'shcd'[(hand.slice(0, r).filter((q) => q.f === d.f).length + v.round) % 4]; c.face(RANK[d.f], c.suit); S.hand.push(c); const j = S.hand.length - 1; all.push(c.to(S.handAt(j), .55 * T0, { delay: k * .055 * T0, arc: .5 })); }
      else { const f = P.figOf(i), n = p.count; if (r >= n || !f) continue; const c = S.card(-1); c.set(from(8)); f.cards.push(c); all.push(c.to(S.fan(P.slotOf(i), r, n), .5 * T0, { delay: k * .055 * T0, arc: .45, spin: 2 })); } k++;
    }
    const t = S.target = S.card(-2); t.set(from(7)); t.face(RANK[v.target], 's'); await Promise.all(all); if (!quick) { sfx.flip(); } await t.to(S.targetAt(), .6 * T0, { arc: .5, ease: ease.inOut });
  }
  function pileCards(v) { let k = 0; for (const x of v.pile) for (let j = 0; j < x.n; j++) { const c = S.card(-10 - k); c.set(S.pileAt(k)); c.by = x.by; S.pile.push(c); k++; } }
  async function onPlay(v, e) {
    const i = e.by, f = P.figOf(i), at = S.pile.length; let cs; sfx.slide(e.n);
    if (i === v.me) { cs = (e.ids || []).map((id) => S.hand.find((c) => c.id === id)).filter(Boolean); S.hand = S.hand.filter((c) => !cs.includes(c)); P.picked.clear(); S.hand.forEach((c, j) => c.to(S.handAt(j), .35, { arc: 0 })); P.repick(); }
    else { cs = f.cards.splice(-e.n); f.cards.forEach((c, j) => c.to(S.fan(P.slotOf(i), j, f.cards.length), .3, { arc: 0 })); f.s.hop.v = 3; }
    P.say(i, `${NUM[e.n]}张 ${RANK[v.target]}`, 0); P.eyes(i); await Promise.all(cs.map((c, j) => { c.by = i; c.lit(0); S.pile.push(c); return c.to(S.pileAt(at + j), .5, { delay: j * .07, arc: .5, spin: .8 }); }));
  }
  async function onCall(v, e) {
    const r = v.reveal, n = r.cards.length; while (S.pile.length < n) { const k = S.pile.length, c = S.card(-10 - k); c.set(S.pileAt(k)); S.pile.push(c); }   // 半路坐下的人，牌堆可能还没摆齐
    const cs = S.pile.slice(-n), liar = P.figOf(e.by), caller = P.figOf(e.caller); P.quiet(true); S.drop.t = 1; P.say(e.caller, '不信', 1.3); snd.pop(); if (caller) { caller.mood('smug'); caller.s.hop.v = 5; caller.look(liar ? liar.x : null); } if (liar) { liar.mood('worry'); liar.look(caller ? caller.x : null); }
    sfx.slam(); await wait(.55); S.focus(0, .35); await Promise.all(cs.map((c, j) => c.to(S.revealAt(j, n), .6, { delay: j * .06, arc: .3 })));
    if (S.target) { S.target.dim(.8); S.target.to(S.asideAt(), .45, { arc: .1 }); } // 先立着背面，再一张张翻
    for (let j = 0; j < n; j++) { const c = cs[j], g = r.cards[j], good = g === v.target || g === 'jester'; c.face(RANK[g], g === 'jester' ? '' : c.suit || 'shcd'[(j * 3 + v.round) % 4]); const back = S.revealAt(j, n), q0 = back.q.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI)); c.set({ ...back, q: q0 }); }
    await wait(.35); for (let j = 0; j < n; j++) { const c = cs[j], g = r.cards[j], good = g === v.target || g === 'jester'; sfx.flip(); await c.to(S.revealAt(j, n), .42, { arc: .12 }); if (!good) { c.warm(1); sfx.nope(); } await wait(.12); }
    e.truth ? sfx.honest() : sfx.caught(); P.say(e.by, e.truth ? '真的' : '骗你的', 1.5); if (liar) liar.mood(e.truth ? 'glad' : 'shock'); if (caller) caller.mood(e.truth ? 'shock' : 'glad'); if (e.coin >= 0) { sfx.coin(); const g = P.tagOf(e.coin), a = S.screen(0, .7, 1), b = P.mid(g.firstChild); g.classList.remove('quiet'); P.fly('i-coin', a, b, { size: 44, spin: 540, dur: 760 }).then(() => { if (!P.dead) P.paint(); }); }
    await wait(1.15); cs.forEach((c, j) => c.to(S.pileAt(S.pile.length - n + j), .4, { arc: .2 })); await wait(.25); if (S.target) { S.target.dim(1); S.target.to(S.targetAt(), .5, { arc: .1 }); } await gunUp(v);
  }
  async function gunUp(v) { // 枪飘到要扣的人面前
    const i = v.reveal.loser, f = P.figOf(i), p = v.players[i]; const nar = S.narrow(); S.gunHold = f ? new Vector3(f.x * .8, nar ? .62 : .72, f.z + (nar ? .9 : 1.0)) : new Vector3(0, nar ? .5 : .62, nar ? 1.5 : 1.75); S.setDrum(p.pulled); S.focus(f ? f.x : 0, f ? .72 : .5); S.figs.forEach((g) => { if (g && g !== f && !g.out) g.s.dim.t = .72; if (g && !g.out) g.look(f ? f.x : null); }); if (f) { f.mood('worry'); f.look(0, -.7); f.s.dim.t = 1; } gun.pickup(); S.drum.visible = true; S.drumK = 0; await tween(.65, (k) => { S.gunK = k; }); tween(.35, (k) => { S.drumK = k; }, { ease: ease.outBack }); gun.load(); await wait(.3);
  }
  async function spinDrum(turns, stop, dur) { gun.spin(dur); const a0 = S.drumA.x, a1 = Math.ceil(a0 / (Math.PI * 2)) * Math.PI * 2 + turns * Math.PI * 2 + stop * Math.PI / 3; await tween(dur, (k) => { S.drumA.set(a0 + (a1 - a0) * k); }, { ease: (t) => 1 - Math.pow(1 - t, 3) }); }
  async function onSpin(v, e) { S.setDrum(0); await spinDrum(3, 0, 1.3); }
  async function onPull(v, e) {
    const f = P.figOf(e.who); await spinDrum(1, e.chamber, .75); gun.cock(); gun.heart(2); S.focus(f ? f.x : 0, f ? .95 : .7); await wait(.75); gun.trigger(); tween(.12, (k) => { S.drumK = 1 - k; }); await wait(.13);
    if (e.dead) {
      gun.bang(); S.kick.x = 1; S.kick.v = 6; const g = S.gun.position; S.smoke(new Vector3(g.x - .75, g.y + .22, g.z), 9, true); S.push.z.v += 5;
      if (f) { f.mood('shock'); f.s.tilt.t = .16; f.s.lean.t = -1.2; S.figs.forEach((q) => { if (q && q !== f && !q.out) { q.mood('shock'); q.s.hop.v = 6; } }); await wait(.4); f.shut = 1; f.mood('down'); gun.fall(); f.s.grey.t = .85; f.s.y.t = -3; f.out = true; f.lit.t = 0; S.smoke(new Vector3(f.candle.position.x, .42, f.candle.position.z), 5); for (const c of f.cards) c.to(flat(f.x + Math.random() * .3, .01, f.z + .35, Math.random() * 3), .5); }
      else { S.figs.forEach((q) => q && !q.out && q.mood('shock')); tween(.5, (k) => { S.bg.material.uniforms.d.value = 1 - .35 * k; }); }
      await wait(.7); S.drum.visible = false; tween(.45, (k) => { S.gunK = 1 - k; }); S.focus(0, 0); S.sweep(); await wait(.35); await P.banner(e.who === v.me ? '你出局了' : `${v.players[e.who].name}出局`);
    } else { gun.click(); S.kick.v = 1.5; if (f) { f.shut = 1; await wait(.28); f.shut = 0; f.mood('smile'); gun.phew(); f.s.hop.v = 4; } else { await wait(.3); gun.phew(); } await wait(.45); }
    P.paint(); S.drum.visible = false; if (S.gunK) tween(.5, (k) => { S.gunK = 1 - k; }); S.focus(0, 0); P.quiet(false); S.figs.forEach((q) => { if (q) q.s.dim.t = 1; }); await wait(.4);
  }
  const revive = (v) => { S.bg.material.uniforms.d.value = 1; S.figs.forEach((f, s) => { if (f && f.out && v.players[P.idx(s)].alive) { f.out = false; f.shut = 0; f.s.y.t = 0; f.s.tilt.t = 0; f.s.lean.t = 0; f.s.grey.t = 0; f.lit.t = 1; f.mood('calm'); } }); };
  async function snap(v) { revive(v); if (v.phase === 'play' || v.phase === 'reveal' || v.phase === 'shot') { await deal(v, true); pileCards(v); if (v.phase === 'reveal') { P.quiet(true); S.drop.set(1); await gunUp(v); } } S.figs.forEach((f, s) => { if (f && !v.players[P.idx(s)].alive) { f.out = true; f.s.y.set(-3); f.lit.set(0); } }); }
  function settle(v) { S.figs.forEach((f, s) => { if (!f || f.out) return; const on = v.phase === 'play' && P.idx(s) === v.turn; f.s.lean.t = on ? 1 : 0; f.s.dim.t = v.phase === 'play' && !on && v.turn !== v.me ? .9 : 1; if (on) { f.look(0, -.5); f.mood('think'); } else if (v.phase === 'play') f.mood('calm'); }); }
  P = runPlace(ctx, {
    S, spec, rules: RULES, tag, mine: tag, snap, settle,
    hand: { max: engine.MAX_PLAY, ready: () => bPlay.isConnected && !bPlay.disabled, play: send, changed: (p) => { bPlay.disabled = !p.size; } },
    events: { deal: async (v) => { revive(v); P.paint(); await deal(v); }, play: onPlay, call: onCall, spin: onSpin, pull: onPull },
    seated(v) { S.figs.forEach((f, s) => { const p = v.players[P.idx(s)]; if (f && !f.cards.length && p.count && v.phase === 'play') for (let j = 0; j < p.count; j++) { const c = S.card(-1); c.set(S.fan(s, j, p.count)); f.cards.push(c); } }); },
    controls(v) { if (v.phase === 'reveal' && v.reveal.loser === v.me) return [...(v.players[v.me].coin > 0 && !v.reveal.spun ? [bSpin] : []), bPull]; if (v.phase !== 'play' || v.turn !== v.me) return []; return v.forced ? [bCall] : [...(v.last && v.last.by !== v.me ? [bCall] : []), bPlay]; },
    ready(v) { if (v.phase === 'play' && v.turn === v.me) sfx.turn(); S.drop.t = v.phase === 'play' ? 0 : 1; P.repick(); },
    async over(v) { S.drop.t = 1; S.sweep(); const f = P.figOf(v.winner); if (f) S.focus(f.x, .6); for (const q of S.figs) if (q && !q.out && q !== f) q.mood('smile'); v.winner === v.me ? sfx.win() : sfx.lose(); await P.win([v.winner]); },
  });
  return P.handle;
}
let pic; async function drumIcon(k) { pic ||= await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = new URL('../assets/v2/drum.webp', import.meta.url).href; }); const c = document.createElement('canvas'); c.width = c.height = 120; const x = c.getContext('2d'); x.drawImage(pic, 0, 0, 120, 120); for (let i = 0; i < k; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; x.beginPath(); x.arc(60 + Math.cos(a) * 37, 60 + Math.sin(a) * 37, 14.5, 0, 7); x.fillStyle = '#f0b13c'; x.fill(); } return c.toDataURL(); }
