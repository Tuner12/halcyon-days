// 大话酒馆：把规则引擎的每一步演出来，把玩家的点击送回去。
import * as engine from '../../../games/tavern/engine.js';
import { gun, sfx } from '../../../games/tavern/sound.js';
import { startMusic, playSting } from '../../../shared/music.js';
import { Table } from '../../net/table.js';
import { stage, tween, wait } from '../../core/stage.js';
import { Spring, ease, clamp } from '../../core/spring.js';
import { TableScene } from './scene.js';
import { flat } from '../../cards/card.js';
import { root, el, button, icon, bar as Bar, show, hide, toast, bubble, board, actions, title, fly, mid, img } from '../../ui/ui.js';
import { snd } from '../../core/sound.js';
import { Vector3, Quaternion, Euler } from 'three';
import { CAST } from '../../island/walker.js';
const RANK = { ale: 'A', roast: 'K', cheese: 'Q', jester: 'X' }, NUM = ['', '一', '两', '三'];
const BOTS = [['老汤', 'tom'], ['玛姬', 'maggie'], ['约恩', 'jorn'], ['阿提', 'bard'], ['卡尔', 'karl'], ['本笃', 'monk'], ['罗兰', 'knight'], ['小砚', 'scholar']];
const spec = { place: 'tavern', prefix: 'T', engine, bots: BOTS, actor: (s) => (s.phase === 'play' ? s.turn : s.phase === 'reveal' ? s.reveal.loser : -1), after: (s) => (s.phase === 'shot' ? { act: { type: 'next' }, wait: 500 } : null) };

export async function enter(ctx) {
  const S = new TableScene(); await S.load(); S.enterK = 1; tween(1.3, (k) => { S.enterK = 1 - k; }, { ease: ease.out }); startMusic('tavern');
  const T = new Table(spec, ctx.town); let view = null, queue = [], running = false, dead = false, picked = new Set(), sorted = [];
  const slotOf = (i) => (i - view.me - 1 + view.players.length) % view.players.length, idx = (slot) => (view.me + 1 + slot) % view.players.length, figOf = (i) => (i === view.me ? null : S.figs[slotOf(i)]);

  // —— 界面 ——
  const bar = Bar(icon('book', '规则', rules), icon('letter', '邀请朋友', ctx.invite), icon('gear', '设置', ctx.settings), icon('door', '出去', () => ctx.leave())); root.append(bar); requestAnimationFrame(() => bar.classList.add('on'));
  const acts = actions(), bPlay = button('出牌', play), bCall = button('不信', () => { lock(); T.act({ type: 'call' }); }, 'coral'), bPull = button('扣下去', () => { lock(); T.act({ type: 'pull' }); }, 'coral'), bSpin = button('转一转', () => { lock(); T.act({ type: 'spin' }); }), bStart = button('开牌', () => T.act({ type: 'start' })), bAgain = button('再来一局', () => T.act({ type: 'start' })), bGo = button('去别家', others, 'wood'); bSpin.prepend(img('i-coin')); root.append(acts);
  const mine = bubble(el('b', '', el('img'), el('i')), 'gauge self'), tags = []; root.append(mine);
  const lock = () => { acts.set(); acts.sig = ''; acts.at = Date.now(); };
  function rules() { board(el('div', 'rules', ...[['桌上亮着 A、K 或 Q，这一轮大家都说自己出的是它。'], ['轮到你：盖着出一到三张，可以说谎。王当什么都行。'], ['觉得上一个人说谎，就点“不信”翻牌。混进一张不对的也算说谎。'], ['谁错了谁扣一枪。六个弹巢，只有一发。活到最后的赢。'], ['说真话却被翻牌，得一枚硬币，能在扣枪前重转一次。']].map(([t]) => el('p', '', t)))); }
  function others() { const v = board(...ctx.others.map((p) => button(p.name, () => { v.close(); ctx.callAll(p.id); }, 'wood'))); }
  const drumPics = []; async function gauge(k, coin) { return drumPics[k] ||= await drumIcon(k); }
  function setGauge(t, p) { const [i, c] = [t.querySelector('img'), t.querySelector('i')]; if (t.k !== p.pulled) { t.k = p.pulled; gauge(p.pulled).then((u) => { i.src = u; }); if (p.pulled) { i.classList.remove('hit'); i.offsetWidth; i.classList.add('hit'); } } c.classList.toggle('coin', p.coin > 0); }
  function paintTags(v) {
    const n = v.players.length - 1; while (tags.length > n) hide(tags.pop()); while (tags.length < n) { const t = bubble(el('b', '', el('img'), el('span'), el('i')), 'gauge'); tags.push(t); root.append(t); }
    tags.forEach((t, s) => { const p = v.players[idx(s)]; t.style.setProperty('--d', t.classList.contains('on') ? '0s' : `${.35 + s * .1}s`); t.classList.toggle('turn', v.phase === 'play' && idx(s) === v.turn); t.querySelector('span').textContent = p.name; t.classList.toggle('off', p.online === false && !p.bot); t.classList.toggle('dead', v.phase !== 'lobby' && !p.alive); setGauge(t, v.phase === 'lobby' ? { pulled: 0, coin: 0 } : p); t.classList.add('on'); }); const me = v.players[v.me]; if (me) setGauge(mine, v.phase === 'lobby' ? { pulled: 0, coin: 0 } : me); mine.classList.toggle('on', v.phase !== 'lobby');
  }
  const says = new Set(), hush = (t) => { t.classList.remove('on'); setTimeout(() => { t.remove(); says.delete(t); }, 300); }; let claim = null; function say(i, text, hold = 1.5) { if (claim) { hush(claim); claim = null; } const t = bubble(el('b', '', text), 'say'); t.i = i; root.append(t); says.add(t); place(); t.offsetWidth; t.classList.add('on'); if (hold) wait(hold).then(() => hush(t)); else claim = t; }
  function place() {
    if (!view) return; const nar = S.narrow(); tags.forEach((t, s) => { const f = S.figs[s]; if (!f) return; const [x, y] = S.screen(f.x, nar ? -.06 : -.04, f.z + .3); t.style.transform = `translate(${x.toFixed(1)}px,${(y + (nar ? 50 : 30)).toFixed(1)}px)`; });
    for (const t of says) { const f = figOf(t.i); const [x, y] = f ? S.screen(f.x, 2.2 * f.k, f.z) : [nar ? 142 : 110, stage.h * (nar ? .685 : 1) - (nar ? 0 : 96)]; t.style.transform = `translate(${Math.round(clamp(x, 70, stage.w - (y < 120 ? 300 : 70)))}px,${Math.round(Math.max(66, y))}px)`; }
  }
  const follow = { update: place, render() {}, visible: true }; stage.add(follow);

  // —— 手牌 ——
  function play() { if (!picked.size) return; const ids = [...picked]; lock(); T.act({ type: 'play', ids }); }
  function refreshPick() { S.hand.forEach((c) => { c.up.t = picked.has(c.id) ? 1 : 0; c.lit(picked.has(c.id) ? 1 : 0); }); bPlay.disabled = !picked.size; }
  const cv = document.querySelector('#view');
  // 点一下选中，再点放下；按住往上一甩就打出去
  let grab = null; const pick = (id, on) => { if (on === picked.has(id)) return; if (!on) picked.delete(id); else { if (picked.size >= engine.MAX_PLAY) picked.delete([...picked][0]); picked.add(id); } sfx.pick(); refreshPick(); };
  const onDown = (e) => { if (e.button || !view) return; const j = S.hitHand(e.clientX, e.clientY); if (j >= 0) { const id = S.hand[j].id; grab = { id, x: e.clientX, y: e.clientY, was: picked.has(id) }; cv.setPointerCapture(e.pointerId); pick(id, true); return; }
    if (view.phase === 'lobby' && T.host) { const s = S.hitFig(e.clientX, e.clientY); if (s >= 0) { const p = view.players[idx(s)]; if (p?.bot && view.players.length > engine.MIN_P) T.dropBot(idx(s)); } } };
  const onUp = (e) => { const g = grab; grab = null; if (!g) return; const up = g.y - e.clientY; for (const q of S.pull) q.t = 0; if (g.far && up > stage.h * .1 && e.type === 'pointerup' && bPlay.isConnected && !bPlay.disabled) return play(); if (!g.far && g.was) pick(g.id, false); };
  const onMove = (e) => { if (grab) { const dx = e.clientX - grab.x, dy = e.clientY - grab.y; if (grab.far ||= Math.hypot(dx, dy) > 12) { S.pull[0].t = dx / stage.h; S.pull[1].t = -Math.min(dy, 0) / stage.h; } return; } S.par[0].t = e.clientX / stage.w - .5; S.par[1].t = .5 - e.clientY / stage.h; if (e.pointerType !== 'mouse') return; const j = S.hitHand(e.clientX, e.clientY); S.hand.forEach((c, k) => { c.hov.t = k === j ? 1 : 0; }); cv.style.cursor = j >= 0 ? 'pointer' : 'default'; };
  const onKey = (e) => { if (e.target.tagName === 'INPUT') return; const n = +e.key; if (n >= 1 && n <= S.hand.length) { const id = S.hand[n - 1].id; picked.has(id) ? picked.delete(id) : picked.size < 3 && picked.add(id); sfx.pick(); refreshPick(); } if (e.key === 'Enter' && acts.children.length && document.activeElement?.tagName !== 'BUTTON') { const b = [...acts.children].find((x) => !x.disabled && x !== bCall); b?.click(); } };
  cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp); addEventListener('keydown', onKey);

  // —— 演出 ——
  const quiet = (q) => { for (const t of [...tags, mine]) t.classList.toggle('quiet', q); };
  const eyes = (i, who = null) => S.figs.forEach((f, s) => { if (f && !f.out) { const g = figOf(i); f.look(who === s || i === view.me ? null : g ? g.x : 0); } });
  function turnLight(v) { S.figs.forEach((f, s) => { if (!f || f.out) return; const on = v.phase === 'play' && idx(s) === v.turn; f.s.lean.t = on ? 1 : 0; f.s.dim.t = v.phase === 'play' && !on && v.turn !== v.me ? .9 : 1; if (on) { f.look(0, -.5); f.mood('think'); } else if (v.phase === 'play') f.mood('calm'); }); }
  function handTo(ids) { S.hand = ids.map((id) => S.hand.find((c) => c.id === id)).filter(Boolean); S.hand.forEach((c, j) => { c.at = S.handAt(j); }); }
  const order = { ale: 0, roast: 1, cheese: 2, jester: 3 };
  async function deal(v, quick) {
    quiet(false); if (claim) { hush(claim); claim = null; }
    S.clearCards(); S.focus(0, 0); S.gunK = 0; S.drum.visible = false; picked.clear(); S.drop.set(0); for (const f of S.figs) if (f) { f.mood('calm'); f.look(0, -.4); }
    const me = v.players[v.me], hand = [...(me.hand || [])].sort((a, b) => (order[a.f] - order[b.f]) || a.id - b.id), T0 = quick ? .001 : 1, all = []; let k = 0; const alive = v.players.map((p, i) => i).filter((i) => v.players[i].alive), from = (n) => S.deckAt(n);
    for (let i = 0; i < 6; i++) S.card(-100 - i).set(S.deckAt(i)); if (!quick) sfx.deal(alive.length * 2);
    for (let r = 0; r < engine.HAND; r++) for (const i of alive) {
      const p = v.players[i]; if (i === v.me) { const d = hand[r]; if (!d) continue; const c = S.card(d.id); S.hold(c); c.set(from(8)); c.suit = d.f === 'jester' ? '' : 'shcd'[(hand.slice(0, r).filter((q) => q.f === d.f).length + v.round) % 4]; c.face(RANK[d.f], c.suit); S.hand.push(c); const j = S.hand.length - 1; all.push(c.to(S.handAt(j), .55 * T0, { delay: k * .055 * T0, arc: .5 })); }
      else { const f = figOf(i), n = p.count; if (r >= n || !f) continue; const c = S.card(-1); c.set(from(8)); f.cards.push(c); all.push(c.to(S.fan(slotOf(i), r, n), .5 * T0, { delay: k * .055 * T0, arc: .45, spin: 2 })); } k++;
    }
    const t = S.target = S.card(-2); t.set(from(7)); t.face(RANK[v.target], 's'); await Promise.all(all); if (!quick) { sfx.flip(); } await t.to(S.targetAt(), .6 * T0, { arc: .5, ease: ease.inOut });
  }
  function pileCards(v) { let k = 0; for (const x of v.pile) for (let j = 0; j < x.n; j++) { const c = S.card(-10 - k); c.set(S.pileAt(k)); c.by = x.by; S.pile.push(c); k++; } }
  async function onPlay(v, e) {
    const i = e.by, f = figOf(i), at = S.pile.length; let cs; sfx.slide(e.n);
    if (i === v.me) { cs = (e.ids || []).map((id) => S.hand.find((c) => c.id === id)).filter(Boolean); S.hand = S.hand.filter((c) => !cs.includes(c)); picked.clear(); S.hand.forEach((c, j) => c.to(S.handAt(j), .35, { arc: 0 })); refreshPick(); }
    else { cs = f.cards.splice(-e.n); f.cards.forEach((c, j) => c.to(S.fan(slotOf(i), j, f.cards.length), .3, { arc: 0 })); f.s.hop.v = 3; }
    say(i, `${NUM[e.n]}张 ${RANK[v.target]}`, 0); eyes(i); await Promise.all(cs.map((c, j) => { c.by = i; c.lit(0); S.pile.push(c); return c.to(S.pileAt(at + j), .5, { delay: j * .07, arc: .5, spin: .8 }); }));
  }
  async function onCall(v, e) {
    const r = v.reveal, n = r.cards.length, cs = S.pile.slice(-n), liar = figOf(e.by), caller = figOf(e.caller); quiet(true); S.drop.t = 1; say(e.caller, '不信', 1.3); snd.pop(); if (caller) { caller.mood('smug'); caller.s.hop.v = 5; caller.look(liar ? liar.x : null); } if (liar) { liar.mood('worry'); liar.look(caller ? caller.x : null); }
    sfx.slam(); await wait(.55); S.focus(0, .35); await Promise.all(cs.map((c, j) => c.to(S.revealAt(j, n), .6, { delay: j * .06, arc: .3 })));
    if (S.target) { S.target.dim(.8); S.target.to(S.asideAt(), .45, { arc: .1 }); } // 先立着背面，再一张张翻
    for (let j = 0; j < n; j++) { const c = cs[j], g = r.cards[j], good = g === v.target || g === 'jester'; c.face(RANK[g], g === 'jester' ? '' : c.suit || 'shcd'[(j * 3 + v.round) % 4]); const back = S.revealAt(j, n), q0 = back.q.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI)); c.set({ ...back, q: q0 }); }
    await wait(.35); for (let j = 0; j < n; j++) { const c = cs[j], g = r.cards[j], good = g === v.target || g === 'jester'; sfx.flip(); await c.to(S.revealAt(j, n), .42, { arc: .12 }); if (!good) { c.warm(1); sfx.nope(); } await wait(.12); }
    e.truth ? sfx.honest() : sfx.caught(); say(e.by, e.truth ? '真的' : '骗你的', 1.5); if (liar) liar.mood(e.truth ? 'glad' : 'shock'); if (caller) caller.mood(e.truth ? 'shock' : 'glad'); if (e.coin >= 0) { sfx.coin(); const g = e.coin === v.me ? mine : tags[slotOf(e.coin)], a = S.screen(0, .7, 1), b = mid(g.firstChild); g.classList.remove('quiet'); fly('i-coin', a, b, { size: 44, spin: 540, dur: 760 }).then(() => { if (!dead) paintTags(v); }); }
    await wait(1.15); cs.forEach((c, j) => c.to(S.pileAt(S.pile.length - n + j), .4, { arc: .2 })); await wait(.25); if (S.target) { S.target.dim(1); S.target.to(S.targetAt(), .5, { arc: .1 }); } await gunUp(v);
  }
  async function gunUp(v) { // 枪飘到要扣的人面前
    const i = v.reveal.loser, f = figOf(i), p = v.players[i]; const nar = S.narrow(); S.gunHold = f ? new Vector3(f.x * .8, nar ? .62 : .72, f.z + (nar ? .9 : 1.0)) : new Vector3(0, nar ? .5 : .62, nar ? 1.5 : 1.75); S.setDrum(p.pulled); S.focus(f ? f.x : 0, f ? .72 : .5); S.figs.forEach((g) => { if (g && g !== f && !g.out) g.s.dim.t = .72; if (g && !g.out) g.look(f ? f.x : null); }); if (f) { f.mood('worry'); f.look(0, -.7); f.s.dim.t = 1; } gun.pickup(); S.drum.visible = true; S.drumK = 0; await tween(.65, (k) => { S.gunK = k; }); tween(.35, (k) => { S.drumK = k; }, { ease: ease.outBack }); gun.load(); await wait(.3);
  }
  async function spinDrum(turns, stop, dur) { gun.spin(dur); const a0 = S.drumA.x, a1 = Math.ceil(a0 / (Math.PI * 2)) * Math.PI * 2 + turns * Math.PI * 2 + stop * Math.PI / 3; await tween(dur, (k) => { S.drumA.set(a0 + (a1 - a0) * k); }, { ease: (t) => 1 - Math.pow(1 - t, 3) }); }
  async function onSpin(v, e) { S.setDrum(0); await spinDrum(3, 0, 1.3); }
  async function onPull(v, e) {
    const f = figOf(e.who); await spinDrum(1, e.chamber, .75); gun.cock(); gun.heart(2); S.focus(f ? f.x : 0, f ? .95 : .7); await wait(.75); gun.trigger(); tween(.12, (k) => { S.drumK = 1 - k; }); await wait(.13);
    if (e.dead) {
      gun.bang(); S.kick.x = 1; S.kick.v = 6; const g = S.gun.position; S.smoke(new Vector3(g.x - .75, g.y + .22, g.z), 9, true); S.push.z.v += 5;
      if (f) { f.mood('shock'); f.s.tilt.t = .16; f.s.lean.t = -1.2; S.figs.forEach((q) => { if (q && q !== f && !q.out) { q.mood('shock'); q.s.hop.v = 6; } }); await wait(.4); f.shut = 1; f.mood('down'); gun.fall(); f.s.grey.t = .85; f.s.y.t = -3; f.out = true; f.lit.t = 0; S.smoke(new Vector3(f.candle.position.x, .42, f.candle.position.z), 5); for (const c of f.cards) c.to(flat(f.x + Math.random() * .3, .01, f.z + .35, Math.random() * 3), .5); }
      else { S.figs.forEach((q) => q && !q.out && q.mood('shock')); tween(.5, (k) => { S.bg.material.uniforms.d.value = 1 - .35 * k; }); }
      await wait(.7); S.drum.visible = false; tween(.45, (k) => { S.gunK = 1 - k; }); S.focus(0, 0); S.sweep(); await wait(.35); const out = show(title(e.who === v.me ? '你出局了' : `${v.players[e.who].name}出局`, 'won small')); await wait(1.3); hide(out, 320);
    } else { gun.click(); S.kick.v = 1.5; if (f) { f.shut = 1; await wait(.28); f.shut = 0; f.mood('smile'); gun.phew(); f.s.hop.v = 4; } else { await wait(.3); gun.phew(); } await wait(.45); }
    paintTags(v); S.drum.visible = false; if (S.gunK) tween(.5, (k) => { S.gunK = 1 - k; }); S.focus(0, 0); quiet(false); S.figs.forEach((q) => { if (q) q.s.dim.t = 1; }); await wait(.4);
  }
  async function onOver(v) {
    const w = v.winner, f = figOf(w); quiet(true); S.drop.t = 1; S.sweep(); if (f) { f.mood('glad'); f.look(null); f.s.lean.t = 1; f.s.hop.v = 8; S.focus(f.x, .6); } for (const q of S.figs) if (q && !q.out && q !== f) q.mood('smile');
    playSting(w === v.me ? 'victory' : 'defeat'); w === v.me ? sfx.win() : sfx.lose(); const t = show(title(w === v.me ? '你赢了' : `${v.players[w].name}赢了`)); won = t; coins(w === v.me ? 26 : 10, f); await wait(.8);
  }
  let won = null; function coins(n, f) { const [x, y] = f ? S.screen(f.x, 1.2, f.z) : [stage.w / 2, stage.h * .7]; for (let i = 0; i < n; i++) { const c = img('i-coin'); c.className = 'spark'; root.append(c); const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 420 + Math.random() * 420, vx = Math.cos(a) * v, vy = Math.sin(a) * v, r = Math.random() * 900 - 450, d = 1.5 + Math.random() * .5; tween(d, (_, k) => { const s = k * d; c.style.transform = `translate(${x + vx * s}px,${y + vy * s + 900 * s * s}px) rotate(${r * s}deg)`; c.style.opacity = clamp((1 - k) * 4); }, { delay: i * .012 }).then(() => c.remove()); } }

  // —— 按顺序演每一步；落后太多就直接摆成最新的样子 ——
  T.onView = (v) => { queue.push(v); run(); }; T.onNote = (t) => { toast(t); if (view) controls(view); }; T.onClose = () => ctx.leave();
  let lastK = -1, lastGame = -1;
  async function run() {
    if (running || dead) return; running = true;
    while (queue.length && !dead) {
      const v = queue.shift(), e = v.ev, fresh = !e || e.k !== lastK || v.gameNo !== lastGame, first = !view, jump = first || queue.length > 5; const was = view; view = v;
      if (!fresh && was && was.phase === v.phase) { seats(v); paintTags(v); if (!queue.length) controls(v, true); continue; }
      T.busy = Infinity; lock(); lastK = e?.k ?? -1; lastGame = v.gameNo; if (v.phase !== 'over' && won) { hide(won); won = null; } seats(v);
      try { if (v.phase === 'lobby') { S.clearCards(); S.focus(0, 0); } else if (jump) await snap(v); else { if (!e) {} else if (e.type === 'deal') { revive(v); paintTags(v); await deal(v); } else if (e.type === 'play') await onPlay(v, e); else if (e.type === 'call') await onCall(v, e); else if (e.type === 'spin') await onSpin(v, e); else if (e.type === 'pull') await onPull(v, e); if (v.phase === 'over') await onOver(v); } } catch (x) { console.error(x); }
      if (dead) return; paintTags(v); turnLight(v); T.busy = Date.now() + 60; if (!queue.length) controls(v);
    }
    running = false;
  }
  const revive = (v) => { S.bg.material.uniforms.d.value = 1; S.figs.forEach((f, s) => { if (f && f.out && v.players[idx(s)].alive) { f.out = false; f.shut = 0; f.s.y.t = 0; f.s.tilt.t = 0; f.s.lean.t = 0; f.s.grey.t = 0; f.lit.t = 1; f.mood('calm'); } }); };
  async function snap(v) { revive(v); if (v.phase === 'play' || v.phase === 'reveal' || v.phase === 'shot') { await deal(v, true); pileCards(v); if (v.phase === 'reveal') { quiet(true); S.drop.set(1); await gunUp(v); } } S.figs.forEach((f, s) => { if (f && !v.players[idx(s)].alive) { f.out = true; f.s.y.set(-3); f.lit.set(0); } }); if (v.phase === 'over') await onOver(v); }
  function seats(v) { const n = v.players.length, key = v.players.map((p) => p.av + p.name).join('|') + v.me; if (key === S.key) return; S.key = key; const list = []; for (let s = 0; s < n - 1; s++) { const p = v.players[(v.me + 1 + s) % n]; list.push({ who: CAST.includes(p.av) ? p.av : CAST[s], key: s + p.name }); } S.seat(list); if (v.phase === 'lobby') { snd.pop(); S.figs.forEach((f) => { if (f) { f.mood('smile'); f.look(null); } }); } if (v.phase !== 'lobby') S.figs.forEach((f, s) => { const p = v.players[(v.me + 1 + s) % n]; if (f && !f.cards.length && p.count && v.phase === 'play') for (let j = 0; j < p.count; j++) { const c = S.card(-1); c.set(S.fan(s, j, p.count)); f.cards.push(c); } }); }
  function controls(v, soft) {
    const my = v.phase === 'play' && v.turn === v.me, gunMe = v.phase === 'reveal' && v.reveal.loser === v.me; let list = [];
    if (v.phase === 'lobby') list = T.host && v.players.length >= engine.MIN_P ? [bStart] : []; else if (v.phase === 'over') list = T.host ? [bGo, bAgain] : []; else if (gunMe) list = [...(v.players[v.me].coin > 0 && !v.reveal.spun ? [bSpin] : []), bPull]; else if (my) list = v.forced ? [bCall] : [...(v.last && v.last.by !== v.me ? [bCall] : []), bPlay];
    const sig = list.map((b) => b.textContent).join() + v.ev?.k; if (soft && (sig === acts.sig || Date.now() - (acts.at || 0) < 2500)) return; // 点了没回音（房主正好刷新）就把按钮还回来
    acts.sig = sig; if (list.length) acts.classList.toggle('mid', !my && !gunMe); acts.set(...list); if (my) { sfx.turn(); S.drop.t = 0; } S.drop.t = v.phase === 'play' ? 0 : 1; refreshPick();
  }
  T.start();
  return { onPeers() {}, table: T, scene: S, destroy() { dead = true; T.leave(); cv.removeEventListener('pointerdown', onDown); cv.removeEventListener('pointermove', onMove); cv.removeEventListener('pointerup', onUp); cv.removeEventListener('pointercancel', onUp); removeEventListener('keydown', onKey); cv.style.cursor = ''; stage.remove(follow); S.free(); for (const x of [bar, acts, mine, won, ...tags, ...says]) x?.remove(); } };
}
let pic; async function drumIcon(k) { pic ||= await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = new URL('../assets/v2/drum.webp', import.meta.url).href; }); const c = document.createElement('canvas'); c.width = c.height = 120; const x = c.getContext('2d'); x.drawImage(pic, 0, 0, 120, 120); for (let i = 0; i < k; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; x.beginPath(); x.arc(60 + Math.cos(a) * 37, 60 + Math.sin(a) * 37, 14.5, 0, 7); x.fillStyle = '#f0b13c'; x.fill(); } return c.toDataURL(); }
