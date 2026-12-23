// 出包魔法师：自己的石头自己看不到，照着场上露出来的去猜，猜对就能施法。
import * as engine from '../../../games/yaoshan/engine.js';
import { stage, tween, wait } from '../../core/stage.js';
import { runPlace } from '../run.js';
import { button, el, img, bump, fly } from '../../ui/ui.js';
import { SpellScene } from './scene.js';
import { prep, arrive } from '../room.js';
import { ACT, flop, drop } from './acts.js';
import { sfx } from './sfx.js';
const { SPELLS, count, targets } = engine;
const spec = { rush: true, place: 'spell', prefix: 'Y', engine, fill: 4, actor: (s) => (s.phase === 'play' ? s.turn : -1) };
const RULES = ['面前五块石头，别人看得到，自己看不到。几号就有几块，一共 36 块。', '轮到你就念一个号。自己有这块，咒语生效；没有就掉 1 点生命，换下一位。1 号念错要掷骰子。', '念对了可以收手，也可以接着念同号或更大的号。', '牌下面的小槽：填满的已经用掉，半亮的在别人面前，空的还不知道在哪儿。', '打倒别人得 3 分，用完自己的石头也得 3 分；还站着的得 1 分，每块秘密石再加 1 分。先到 8 分赢。'];

export const ready = () => prep(SpellScene);
export async function enter(ctx) {
  const S = await arrive(SpellScene); let P, hp = [], ladder = false, playing = false, turnK = -1;
  const bSay = button('念', () => say()), bEnd = button('结束', () => { S.select(0); aim(); P.act({ type: 'end' }); }, 'wood'), bNext = button('下一轮', () => P.act({ type: 'next' }));
  const myTurn = (v) => v.phase === 'play' && v.turn === v.me, can = (n) => n && P.view.phase === 'play' && n >= P.view.lastCast;
  function say() { const n = S.sel; if (!n || !myTurn(P.view)) return; P.act({ type: 'cast', n }); }
  function choose(n) { const v = P.view; if (!v || v.phase !== 'play') return; if (n && !can(n)) { S.deck[n - 1].wob = .8; return sfx.no(); } S.select(n === S.sel ? 0 : n); if (S.sel) sfx.lift(); aim(); if (!playing) P.refresh(); }
  // 选中一张时，会挨打或得好处的人亮出来
  function aim() { const v = P.view, n = S.sel, to = n ? targets(n, v.me, v.players.length) : null; S.figs.forEach((f, s) => { if (f) f.s.dim.t = to && myTurn(v) && !to.includes(P.idx(s)) ? .72 : 1; }); if (to && myTurn(v)) for (const i of to) bump(P.tagOf(i)?.hp, 1.35); }

  // —— 名牌：一颗写着数字的心、名字、得了几分 ——
  const spanOf = (cls, pic) => { const n = el('em'), s = el('span', cls, img(pic), n); s.n = n; return s; };
  function gauge(t, i, v) {
    t.hp ||= spanOf('hp', 'i-heart'); t.sc ||= spanOf('sc', 'spell-star'); const h = hp[i] ?? 6, s = ladder ? S.climber(i)?.step ?? v.players[i].score : shownScore(v, i);
    if (t.h !== h) { t.hp.n.textContent = h; if (t.h != null) bump(t.hp, h < t.h ? 1.5 : 1.35); t.h = h; } if (t.s !== s) { t.sc.n.textContent = s; if (t.s != null && s) bump(t.sc, 1.5); t.s = s; } return v.phase === 'lobby' || ladder ? [] : [t.hp, t.sc];
  }
  const shownScore = (v, i) => (v.result ? v.result.was[i] : v.players[i].score);
  const tag = (p, i, v, t) => { const g = gauge(t, i, v); return ladder ? [t.nm] : [g[0], t.nm, g[1]]; };
  const meTag = el('span', '', ''), mine = (p, i, v, t) => { meTag.textContent = p.name; const g = gauge(t, i, v); t.classList.toggle('climb', ladder); return ladder ? [meTag] : g; };
  S.tagAt = (f, s) => { const i = P.idx(s), c = S.climbAt(i); if (c) return [c[0], c[1] - S.lift(i)]; const two = S.L.nar, [x, y] = S.screen(f.x, 0, f.z + .62); return [x, y + (S.L.low ? 32 : two ? 60 : 52)]; };
  // 台阶上几个人挨得近，名字往上错开，谁也不压谁
  const lifts = {}; S.lift = (i) => lifts[i] || 0;
  function spread() { const put = [], h = S.L.low ? 19 : 25; for (const c of [...S.climb].sort((p, q) => p.step - q.step || p.i - q.i)) { const at = S.climbAt(c.i); if (!at) continue; const w = P.view.players[c.i].name.length * (S.L.low ? 17 : S.L.nar ? 18 : 24) + 6; let up = 0; while (put.some(([x, y, v]) => Math.abs(x - at[0]) < (v + w) / 2 && Math.abs(y - at[1] + up) < h)) up += 4; put.push([at[0], at[1] - up, w]); lifts[c.i] = up; } }
  S.meAt = () => [S.L.mx, S.L.my - S.L.mh - 6];
  const seatMine = { update() { if (!P?.view) return; if (ladder) spread(); const t = P.tagOf(P.view.me), c = ladder && S.climbAt(P.view.me); t.style.transform = c ? `translate(${c[0].toFixed(1)}px,${(c[1] - S.lift(P.view.me)).toFixed(1)}px)` : '';
    // 抬起来的牌盖到谁的名牌，谁的名牌先让开
    const r = S.liftedRect(), n = P.view.players.length; for (let i = 0; i < n; i++) { if (i === P.view.me) continue; const g = P.tagOf(i), f = P.figOf(i); if (!g || !f) continue; const [x, y] = S.tagAt(f, P.slotOf(i)); g.classList.toggle('under', !!r && !ladder && x + 50 > r[0] && x - 50 < r[2] && y > r[1]); } }, render() {}, visible: true }; stage.add(seatMine);

  // —— 心：d 是变化，from 是从哪儿飞来 ——
  const heartAt = (i) => P.mid(P.tagOf(i)?.hp || P.tagOf(i));
  function change(i, d, from) {
    if (!d) return; const a = heartAt(i), n = Math.abs(d), b = from && S.screen(from.x, from.y, from.z); if (d < 0) { hp[i] = Math.max(0, hp[i] + d); P.paint(); sfx.ouch(); for (let k = 0; k < n; k++) if (b) fly('i-heart', a, b, { size: 40, dur: 340, lift: 30, delay: k * 60 }); else fall(a, k); }
    else { for (let k = 0; k < n; k++) fly('i-heart', b || a, a, { size: 42, dur: 430, lift: 70, delay: k * 90, to: 1 }).then(() => { hp[i] = Math.min(6, hp[i] + 1); if (!P.dead) P.paint(); sfx.heal(); }); return wait(.43 + n * .09); }
  }
  // 掉下来的心：弹一下，掉出去，淡掉
  function fall([x, y], k) { const c = img('i-heart'), vx = (k % 2 ? 1 : -1) * (50 + Math.random() * 60), vy = -230 - Math.random() * 90; c.className = 'spark'; document.querySelector('#ui').append(c); tween(.75, (_, t) => { const s = t * .75; c.style.transform = `translate(${x + vx * s}px,${y + vy * s + 900 * s * s}px) rotate(${vx * s * 1.4}deg) scale(${1.1 - t * .4})`; c.style.opacity = Math.min(1, (1 - t) * 3); }, { delay: k * .07 }).then(() => c.remove()); }

  // —— 石头：把桌上摆成局面里的样子，多的收走、少的从布袋里拿 ——
  function sync(v, quick) {
    S.me = v.me; S.racks.length = S.owls.length = v.players.length; const add = []; for (let i = 0; i < v.players.length; i++) {
      const R = S.racks[i] ||= [], want = i === v.me ? null : [...(v.players[i].hand || [])].sort((a, b) => a - b), spare = R.slice(); let next;
      if (want) next = want.map((n) => { const k = spare.findIndex((s) => s.n === n); return k >= 0 ? spare.splice(k, 1)[0] : fresh(n, add); }); else { next = spare.splice(0, v.players[i].count); while (next.length < v.players[i].count) next.push(fresh(0, add)); }
      for (const s of spare) S.toss(s); S.racks[i] = next; next.forEach((s) => { const at = S.rackAt(i, s); if (quick) s.set(at); else if (!add.includes(s)) { if (R.indexOf(s) !== next.indexOf(s)) s.to(at, .3, { arc: .04 }); else s.at = at; } else s.home = at; });
      const O = S.owls[i] ||= []; while (O.length < v.players[i].owl) { const s = fresh(0, []); O.push(s); s.set(S.owlAt(i, s)); } while (O.length > v.players[i].owl) S.toss(O.pop()); if (i === v.me) O.forEach((s, j) => { s.n = v.peek[j]; s.open = true; });
    }
    while (S.secret.length < v.secret) { const s = fresh(0, []), j = S.secret.push(s) - 1; s.set(S.secretAt(j)); } while (S.secret.length > v.secret) S.toss(S.secret.pop()); return add;
  }
  const fresh = (n, add) => { const s = S.stone(n); s.set(S.bagAt()); add.push(s); return s; };
  async function fill(v) { const add = sync(v); if (!add.length) return; sfx.deal(add.length); S.bagPop.v = 3; await Promise.all(add.map((s, k) => s.to(s.home, .42, { delay: k * .07, arc: .5, spin: 2 }))); }

  // —— 一步一步演 ——
  async function deal(v, quick) {
    ladder = false; S.idle = false; S.stairsDown(); hp = v.players.map(() => 6); S.me = v.me; S.resetStones(); S.racks.length = v.players.length; S.select(0); S.allow(0); S.setPips({ gone: Array(9).fill(0), seen: Array(9).fill(0) }); S.figs.forEach((f) => { if (f) { f.mood('calm'); f.look(0, -.4); f.s.grey.t = 0; f.s.dim.t = 1; } }); P.quiet(false); P.paint(); S.away.t = 0; await wait(.5);
    sync(v); const order = []; for (let j = 0; j < 5; j++) for (let q = 0; q < v.players.length; q++) { const s = S.racks[(v.turn + q) % v.players.length][j]; if (s) order.push(s); } sfx.deal(order.length); S.bagPop.v = 4;
    const going = order.map((s, k) => s.to(s.home, .46, { delay: k * .045, arc: .6, spin: 2.5 }));
    // 人少时先公开移出去的几块，直接落进槽里
    v.open.forEach((n, k) => { const j = v.open.slice(0, k).filter((x) => x === n).length, s = S.stone(n), [x, y, r] = S.pipAt(n, j); s.set(S.bagAt()); s.to(S.float(x, y, r * 2.1, 1, 3), .45, { delay: .25 + k * .06, arc: .5 }).then(() => { S.toss(s); const g = Array(9).fill(0); for (const m of v.open.slice(0, k + 1)) g[m]++; S.setPips({ gone: g, seen: Array(9).fill(0) }); }); });
    if (!quick) await Promise.all(going); await wait(v.open.length ? .35 + v.open.length * .06 : 0); S.setPips(count(v));
  }
  async function onCast(v, e) {
    const mine = e.by === v.me, f = P.figOf(e.by), r = Math.max(.58, 1 - .13 * (e.chain - 1)), owed = [...e.d]; S.me = v.me; if (S.sel && S.sel !== e.n) S.select(0); aimOff(); P.eyes(e.by);
    // 每人这次一共变多少，第一次碰到就结清
    const hurt = (i, from) => { const d = owed[i]; owed[i] = 0; return change(i, d, from); };
    if (!mine) { P.say(e.by, SPELLS[e.n].name, 1.1); if (f) { f.s.hop.v = 4; f.mood(e.ok ? 'smug' : 'think'); } }
    if (!S.sel) { S.select(e.n); sfx.lift(); await wait(.42 * r); }
    if (!e.ok) { await flop(S, e, r, hurt); await fill(v); S.setPips(count(v)); S.allow(v.lastCast); }
    else {
      sfx.chant(e.chain); const R = S.racks[e.by], s = mine ? R[e.pos] : R.find((x) => x.n === e.n) || R[0]; if (s) { R.splice(R.indexOf(s), 1); await drop(S, s, e, r); }
      const g = count(v); S.setPips(g); S.select(0); S.allow(e.n); let tail = null; const take = (q) => { q.n = 0; S.owls[e.by].push(q); if (mine) { q.n = v.peek.at(-1); q.open = true; } q.to(S.owlAt(e.by, q), .4, { arc: .3 }); sfx.stone(); };
      await ACT[e.n](S, e, r, (i, from) => { tail = hurt(i, from) || tail; }, take); owed.forEach((d, i) => { if (d) hurt(i); }); await tail; hp = v.players.map((p, i) => (v.result?.emptied ? hp[i] : p.hp)); P.paint(); if (v.phase === 'play') sync(v); S.setPips(count(v));
    }
    if (v.phase !== 'play') await finish(v);
  }
  const aimOff = () => S.figs.forEach((f) => { if (f) f.s.dim.t = 1; });
  // 一轮完了：先亮出自己那排，石头收回布袋，牌滑下去，台阶升起来，按得分往上跳
  async function finish(v) {
    const R = v.result; S.select(0); S.allow(0); await wait(.25); if (R.emptied) { v.players.forEach((p, i) => { if (i !== R.by && hp[i]) change(i, -hp[i]); }); await wait(.55); }
    const mineR = S.racks[v.me]; if (mineR.length) { mineR.forEach((s, j) => { s.n = v.players[v.me].hand[j] || 0; setTimeout(() => { s.open = true; s.to(S.rackAt(v.me, s), .34, { arc: .12 }); }, j * 60); }); sfx.flip(); await wait(.95); }
    const all = [...S.stones]; sfx.deal(8); all.forEach((s, k) => s.to(S.bagAt(), .36, { delay: k * .016, arc: .4 }).then(() => S.toss(s))); await wait(.4 + all.length * .016); S.racks.forEach((q) => { q.length = 0; }); S.owls.forEach((q) => { q.length = 0; }); S.secret = []; await climb(v);
  }
  async function climb(v, quick) {
    const R = v.result; S.me = v.me; S.away.t = 1; if (quick) S.away.set(1); ladder = true; S.stairsUp(v.players.map((p, i) => ({ who: p.av, i, step: R.was[i] }))); P.paint(); if (!quick) { sfx.throw(); await wait(.75); }
    const top = Math.max(...R.gain); if (quick) { S.climb.forEach((c) => { c.step += R.gain[c.i]; }); S.place(true); } else for (let k = 0; k < top; k++) { const go = S.climb.filter((c) => R.gain[c.i] > k); sfx.step(Math.min(8, Math.max(...go.map((c) => c.step)) + 1)); await Promise.all(go.map((c, j) => wait(j * .05).then(() => S.hopUp(c)))); P.paint(); await wait(.06); }
    P.paint(); const best = Math.max(...R.gain); for (const c of S.climb) if (R.gain[c.i] === best && best) c.w.play('cheer', 1.8); S.figs.forEach((f, s) => { if (f) { const i = P.idx(s); f.mood(R.gain[i] ? (R.gain[i] === best ? 'glad' : 'smile') : 'down'); f.look(0, -.3); f.s.grey.t = 0; } }); if (!quick) await wait(.35);
  }
  async function snap(v) {
    hp = v.players.map((p) => p.hp); S.me = v.me; S.racks.length = v.players.length; S.idle = false; if (v.phase === 'play') { if (v.ev?.type === 'deal') return deal(v); ladder = false; S.stairsDown(); S.resetStones(); S.away.t = 0; S.away.set(.9); S.away.t = 0; sync(v, true); S.setPips(count(v)); S.allow(v.lastCast); } else await climb(v, true);
  }
  const wrap = (fn) => async (v, e) => { playing = true; try { await fn(v, e); } finally { playing = false; } };
  P = runPlace(ctx, {
    S, spec, rules: RULES, cls: 'spell', start: '开始', tag, mine, snap: wrap(snap),
    lobby(v) { ladder = false; hp = []; S.me = v.me; S.idle = true; S.racks.length = v.players.length; S.stairsDown(); S.away.t = 0; S.allow(0); S.select(0); S.setPips({ gone: Array(9).fill(0), seen: Array(9).fill(0) }); },
    events: { deal: wrap((v) => deal(v)), cast: wrap(onCast), end: wrap(async (v, e) => { S.select(0); if (e.by !== v.me) P.say(e.by, '收手', .7); await fill(v); S.allow(0); S.setPips(count(v)); await wait(.15); }) },
    seated(v) { S.me = v.me; },
    controls(v) { if (v.phase === 'roundEnd') return [bNext]; if (!myTurn(v)) return []; return [v.casted ? bEnd : null, bSay].filter(Boolean); }, mid: (v) => v.phase === 'roundEnd',
    ready(v) { bSay.disabled = !S.sel; if (!myTurn(v) || turnK === v.ev?.k) return; turnK = v.ev?.k; S.wave(v.lastCast || 1); if (!v.casted) { sfx.turn(); S.hopping = stage.time; } },
    tap(x, y) { choose(S.hitCard(x, y) || (S.sel ? S.sel : 0)); }, hover(x, y) { const n = P.view?.phase === 'play' ? S.hitCard(x, y) : 0; S.deck.forEach((c, i) => { c.hov.t = i + 1 === n && can(n) && !S.sel ? 1 : 0; }); return n && can(n); },
    key(e) { const n = +e.key; if (n >= 1 && n <= 8) { choose(n); return true; } if (e.key === 'Escape' && S.sel) { choose(S.sel); return true; } return false; },
    settle(v) { S.figs.forEach((f, s) => { if (!f) return; const on = v.phase === 'play' && P.idx(s) === v.turn; f.s.lean.t = on ? 1 : 0; if (on) { f.look(0, -.5); f.mood('think'); } else if (v.phase === 'play') f.mood(hp[P.idx(s)] <= 2 ? 'worry' : 'calm'); }); },
    async over(v) { await wait(.2); for (const c of S.climb) c.w.play(v.winners.includes(c.i) ? 'cheer' : 'nod', 4); const said = P.win(v.winners, v.winners.length > 1 ? `${v.winners.map((i) => v.players[i].name).join('、')}并列` : ''); document.querySelector('.won')?.classList.add('spell'); await said; },
    end() { stage.remove(seatMine); },
  });
  P.buttons().classList.add('spell'); return P.handle;
}
