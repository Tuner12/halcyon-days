// 谁是卧底：这里只有它自己的演出：发词、说一句、投票、揭晓。规则在 games/undercover/engine.js。
import * as engine from '../../../games/undercover/engine.js';
import { CATS, RANDOM } from '../../../games/undercover/words.js?v=20261205221844';
import { sfx, setVolume, toggleSound, soundOn as spyOn, getVolume as spyVol } from '../../../games/undercover/sound.js';
import { soundOn, getVolume } from '../../../games/tavern/sound.js';
import { stage, wait, reduced } from '../../core/stage.js';
import { clamp } from '../../core/spring.js';
import { runPlace, BOTS } from '../run.js';
import { root, el, button, icon, board, bubble, show, hide, toast, title } from '../../ui/ui.js';
import { snd } from '../../core/sound.js';
import { SpyScene } from './scene.js';
import { prep, arrive } from '../room.js';
import { wordTex, roleTex, endTex } from './art.js';
import { CH } from '../../cards/card.js';
const { SAY_MAX, MIN_P, MAX_P, ROLE_NAME } = engine, MORE = ['糯米', '老麦', '阿橘', '小柳', '石头', '豆苗'], FILL_TO = 6;
const pend = (st) => { const L = engine.voters(st).filter((i) => st.players[i].vote < 0); return L.find((i) => st.players[i].bot) ?? L.find((i) => st.players[i].online === false) ?? -1; };
// 大厅里的小规矩：按人数定卧底、来了朋友先请村民让座、村民不重名
const rules = { ...engine, newGame(r, h) { const s = engine.newGame(r, h); s.cfg.spies = 0; return s; }, act(st, pid, a) {
  if (a.type === 'join' && !st.players.some((p) => p.id === pid)) {
    if (pid.startsWith('bot_')) { const near = (w) => st.players.filter((p) => p.av === w).length, few = BOTS.map(([, w]) => [w, near(w) + Math.random() * .5]).sort((x, y) => x[1] - y[1])[0]; if (near(a.av)) a = { ...a, av: few[0] }; const has = (n) => st.players.some((p) => p.name === n); if (has(a.name)) a = { ...a, name: MORE.find((n) => !has(n)) || a.name }; }
    else if (st.phase === 'lobby' && st.players.length >= FILL_TO) { const b = st.players.findLastIndex((p) => p.bot); if (b > 0) engine.act(st, st.hostId, { type: 'kick', id: st.players[b].id }); }
  } return engine.act(st, pid, a); } };
const spec = { place: 'spy', prefix: 'U', engine: rules, fill: FILL_TO, bots: BOTS, actor: (s) => (s.me !== undefined ? (s.phase === 'speak' ? s.speaker : -1) : s.phase === 'speak' ? s.order[s.pos] : s.phase === 'vote' ? pend(s) : -1), after: (s) => (s.phase === 'reveal' ? { act: { type: 'next' }, wait: 300 } : null) };
const RULES = ['大家拿到同一个词，只有卧底的词差一点点。谁是卧底，自己也不知道。', '轮到你就说一句，别说出词本身，也别说得太像。', '都说完了一起投票，票最多的人出局、亮身份。平票的人再说一句，由其他人重投。', '卧底全被找出来，平民赢；卧底撑到人数追平，卧底赢。', '白板手里没有词，和卧底一边。'];

export const ready = () => prep(SpyScene);
export async function enter(ctx) {
  const S = await arrive(SpyScene); let P, showR = 0, late = false, voteT = null, lastEv = '', lastAt = 0;
  const sync = () => { if (spyOn() !== soundOn()) toggleSound(); if (Math.abs(spyVol() - getVolume()) > .01) setVolume(getVolume()); };
  root.classList.add('spy');

  // —— 说过的话：留在头顶，翻小本能看前几轮 ——
  const says = new Map();
  const lineOf = (p, r) => (p.hist || []).filter((h) => h.r === r).pop();
  function speech(i, text, kind = '') { drop(i); const t = bubble(el('b', '', text || '说完了'), `line ${kind}${text ? '' : ' mute'}`); t.i = i; t.born = stage.time; says.set(i, t); root.append(t); placeLines(); t.offsetWidth; t.classList.add('on'); for (const [j, q] of says) q.classList.toggle('old', j !== i); return t; }
  function drop(i) { const t = says.get(i); if (t) { says.delete(i); hide(t, 240); } }
  const hush = () => { for (const i of [...says.keys()]) drop(i); };
  function recall(v, r) { hush(); v.players.forEach((p, i) => { const h = lineOf(p, r); if (h && (p.alive || p.outRound >= r)) speech(i, h.text).classList.add('old'); }); for (const t of says.values()) t.classList.add('old'); }
  function placeLines() {
    root.style.setProperty('--sw', S.sayW + 'px'); root.classList.toggle('few', S.crowd > .9); root.classList.toggle('dealt', !!S.word); const nar = S.narrow(), low = S.tight();
    const rows = new Map(), M = nar ? 8 : low ? 12 : 20; // 离屏幕边留的空
    for (const [i, t] of says) {
      const f = P.figOf(i); let x, y, low1 = false; t.classList.toggle('mine', !f);
      if (f) [x, y, low1] = S.sayAt(f, t.classList.contains('why')); else { const b = S.cardBox(); x = b.x + b.w * .5 + 16; y = b.y - (nar ? b.h * .3 : 0); }
      t.classList.toggle('under', !!low1); const b = t.firstChild, k = t.classList.contains('old') ? .5 : .55, w = f ? b.offsetWidth * k : 0, h = b.offsetHeight * 1.12;
      Object.assign(t, { x, w, x2: clamp(x, w + M, stage.w - w - M), y: low1 ? Math.min(y + 7, S.tagAt(f)[1] - 13 - b.offsetHeight * k * 2) : Math.max(h + (x + w > stage.w - (nar ? 240 : low ? 260 : 290) ? (nar ? 60 : low ? 56 : 74) : 10), y - (nar || low ? 5 : 9)) }); if (f) rows.set(f.row, [...(rows.get(f.row) || []), t]);
    }
    // 同一排挨得太近就互相让一让，谁的话也不盖住谁
    for (const L of rows.values()) { L.sort((p, q) => p.x - q.x); for (let i = 1; i < L.length; i++) L[i].x2 = Math.max(L[i].x2, L[i - 1].x2 + L[i - 1].w + L[i].w + 3); let r = stage.w - M; for (let i = L.length; i--;) { L[i].x2 = Math.min(L[i].x2, r - L[i].w); r = L[i].x2 - L[i].w - 3; } if (L[0].x2 < L[0].w + M) L[0].x2 = L[0].w + M; }
    for (const t of says.values()) { const d = t.x2 - t.x; t.dx = t.dx === undefined ? d : t.dx + (d - t.dx) * .2; const X = t.x + t.dx; t.style.setProperty('--tail', `${clamp(-t.dx, -t.w + 20, t.w - 20)}px`); t.style.transform = `translate(${X.toFixed(1)}px,${t.y.toFixed(1)}px)`; }
    const b = S.cardBox(), pad = S.pad.position; root.style.setProperty('--cx', `${b.x}px`); root.style.setProperty('--pl', `${(S.screen(pad.x - S.pad.scale.x / 2, pad.y, pad.z)[0]).toFixed(0)}px`); root.style.setProperty('--x', `${nar ? b.x + b.w / 2 + 12 : low ? b.x + b.w / 2 + 20 : b.x + b.w / 2 + 26}px`);
  }
  const follow = { update: placeLines, render() {}, visible: true };

  // —— 小纸条：轮到我说 ——
  const input = el('input'); input.type = 'text'; input.maxLength = SAY_MAX; input.autocomplete = 'off'; input.enterKeyHint = 'send'; input.setAttribute('aria-label', '说一句'); input.placeholder = '说一句';
  const bSay = button('说完了', () => slip.requestSubmit()), slip = el('form', 'slip', el('div', 'paper', input), bSay); slip.setAttribute('autocomplete', 'off');
  input.oninput = () => bSay.label(input.value.trim() ? '说' : '说完了'); slip.onsubmit = (e) => { e.preventDefault(); if (!mySay()) return; slip.classList.remove('on'); input.blur(); P.act({ type: 'say', text: input.value }); }; root.append(slip);
  const vv = window.visualViewport, kb = () => { const k = Math.max(0, innerHeight - vv.height - vv.offsetTop); root.style.setProperty('--kb', k + 'px'); root.classList.toggle('typing', k > 120); }; vv?.addEventListener('resize', kb); vv?.addEventListener('scroll', kb);
  const mySay = (v = P.view) => v?.phase === 'speak' && v.speaker === v.me, myVote = (v = P.view) => v?.phase === 'vote' && v.voters.includes(v.me);
  // —— 投给谁 ——
  function ask(on) { if (on === !!voteT) return; if (on) voteT = show(title('投给谁', 'won small ask')); else { hide(voteT, 260); voteT = null; } }
  const bSkip = button('跳过', () => P.act({ type: 'skip' }), 'wood'), bClose = button('收票', () => P.act({ type: 'close' }), 'wood');
  const clock = setInterval(() => { const v = P?.view; if (!v?.isHost || late || !['speak', 'vote'].includes(v.phase)) return; if (Date.now() - lastAt > 40000 && !mySay(v) && !(myVote(v) && !v.players[v.me].voted)) { late = true; P.refresh(); } }, 1000);

  // —— 我的词牌 ——
  function myCard(v) { const p = v.players[v.me]; if (S.word) S.rid(S.word); const c = S.word = S.card('me'); c.m.renderOrder = 5; c.m.material.depthTest = false; c.m.material.uniforms.uF.value = wordTex(p.word || ''); S.mine.show.set(0); S.peek.set(0); return c; }
  let keep = 0, downAt = 0; const peek = (on) => { if (!S.word || S.pinned || S.peek.t === +on) return; S.peek.t = +on; on ? sfx.flip() : sfx.page(); };
  async function deal(v) {
    await P.banner(`${['', '一个', '两个', '三个'][v.spies]}卧底${v.blank ? '，一个白板' : ''}`, 1.1); if (P.dead) return;
    const from = { p: S.lens(stage.w / 2, stage.h * .55, 6), q: S.cam.quaternion.clone(), k: .3 }; const c = myCard(v); c.set(from); sfx.deal(v.players.length); S.pinned = true;
    v.players.forEach((p, i) => { const f = P.figOf(i); if (!f) return; const d = S.card('d' + i), s = P.slotOf(i); d.m.renderOrder = 3; d.set(from); d.to(S.chestAt(f, .8), .5, { delay: s * .05, arc: .4, spin: 2 }).then(() => wait(.35 + s * .06)).then(() => { if (!P.dead) d.to(() => ({ ...S.chestAt(f, .1)(), k: .001 }), .25, { arc: 0 }).then(() => S.rid(d)); f.mood(['think', 'smile', 'calm', 'smug'][s % 4]); f.look(0, -.6); }); });
    await c.to(S.wordAt(), .6, { arc: .3 }); S.mine.show.t = 1; await wait(.25); sfx.flip(); S.peek.t = 1; await wait(2.1); sfx.page(); S.peek.t = 0; await wait(.22); S.mine.show.t = 0; S.pinned = false; await wait(.35);
  }
  // —— 灯光、表情摆正 ——
  function focus(v) {
    const sp = v.phase === 'speak' ? v.speaker : -1, tie = v.tie || [], g = P.figOf(sp);
    S.figs.forEach((f, s) => { if (!f) return; const i = P.idx(s), p = v.players[i], out = v.phase !== 'lobby' && !p.alive; f.out = out; f.gone = out; f.s.grey.t = out ? .85 : 0; f.s.y.t = f.y0 - (out ? .14 * f.k : 0); f.s.tilt.t = 0; f.shut = 0; const on = i === sp; f.up.t = on ? 1 : 0; f.s.lean.t = on ? 1 : 0;
      f.s.dim.t = out ? .62 : v.phase === 'vote' && v.tie && !v.cands.includes(i) ? .66 : v.phase === 'speak' && !on ? (v.tie && !tie.includes(i) ? .66 : sp === v.me ? 1 : .88) : 1;
      if (out) { f.mood('down'); f.look(null, 0); } else if (on) { f.mood('think'); f.look(0, -.3); } else if (v.phase === 'speak') f.look(g ? g.x : null); else if (v.phase === 'vote') f.look(null); });
    for (const f of S.figs) if (f) roleCard(v, f); S.dark.t = 0; S.lit = null;
  }
  // 出局的人：胸前一直立着身份牌
  function roleCard(v, f) { const p = v.players[P.idx(S.figs.indexOf(f))]; if (v.phase === 'lobby' || v.phase === 'over' || p.alive || !p.role) { if (f.card && v.phase !== 'over') { S.rid(f.card); f.card = null; } return; } if (f.card) return; const c = f.card = S.card('r'); c.m.renderOrder = f.ord + .3; c.m.material.uniforms.uF.value = roleTex(p.role); c.set(S.chestAt(f, .72)); if (p.role === 'spy') S.mask(f); }
  S.idle = (f) => { const v = P.view; if (!v || v.phase === 'reveal' || v.phase === 'over' || reduced()) return; const m = ['smile', 'smug', 'think', 'calm', 'smile', 'worry'][Math.floor(Math.random() * 6)]; if (f.up.t) return; f.mood(m); if (v.phase !== 'speak' || Math.random() < .35) { const L = S.figs.filter((g) => g && g !== f && !g.out), g = L[Math.floor(Math.random() * L.length)]; f.look(Math.random() < .3 || !g ? null : g.x); } };
  // 小旗：谁投好了，谁面前就立着自己的旗；我的旗先立在牌边，点了人就飞过去
  function flags(v, quick) {
    if (v.phase !== 'vote') return; for (const i of v.voters) { const f = P.figOf(i), p = v.players[i]; let m = S.flagOf(i); if (i === v.me) { m ||= Object.assign(S.flag(i, p.av), { to: -2 }); const t = p.vote; if (m.to !== t) { m.to = t; const g = P.figOf(t); S.fly(m, g ? S.poleAt(g, 0, 1) : S.myFlagAt(), .35, g ? 3.4 : 5.5); m.k.t = 1; if (g && !quick) { sfx.pick(); m.land = () => { sfx.stamp(); g.s.hop.v = 6; g.mood('shock'); setTimeout(() => !P.dead && P.view.phase === 'vote' && g.mood('worry'), 700); }; } } } else if (p.voted && !m && f) { m = S.flag(i, p.av); m.k.t = 1; S.fly(m, S.holdAt(f), 0, f.ord + .05); if (!quick) { sfx.pick(); f.s.hop.v = 4; f.mood('smug'); } } }
  }
  const heard = (v, by, skip) => { if (by == null || by < 0) return; const p = v.players[by], h = lineOf(p, v.round), f = P.figOf(by); if (skip) return; if (showR) back(v); speech(by, h?.text || ''); sfx.say(); if (f) { f.mood('smile'); f.s.hop.v = 5; } };
  const readFor = (v, by) => { const n = (lineOf(v.players[by] || {}, v.round)?.text || '').length; return .55 + n * .055; };
  const back = (v) => { showR = 0; S.setPad(v.round); recall(v, v.round); };
  const mark = (v) => { sync(); lastAt = Date.now(); late = false; ask(false); if (P.view.phase !== 'vote') P.T.fast = v.players.length > 7 ? .7 : .85; };

  async function onRound(v, e) {
    mark(v); hush(); showR = 0; for (const m of S.flags) S.dropFlag(m); if (e.deal) { S.clearTable(); S.setPad(v.round); lobbyBits(null); for (const f of S.figs) if (f) { f.out = false; f.up.t = 0; f.s.grey.t = 0; f.s.dim.t = 1; } P.quiet(false); P.paint(); S.dark.t = 0; await deal(v); } else { S.setPad(v.round); sfx.page(); await wait(.35); } }
  async function onTie(v) { mark(v); for (const i of v.tie) drop(i); sfx.tie(); await wait(.3); }
  async function onTurn(v, e) { mark(v); heard(v, e.by, e.skip); S.figs.forEach((f) => { if (f) f.up.t = 0; }); await wait(e.skip ? .1 : Math.min(1.3, readFor(v, e.by))); }
  async function onVote(v, e) { mark(v); heard(v, e.by, e.skip); await wait(e.skip ? .1 : Math.min(1.3, readFor(v, e.by))); P.T.fast = v.players.length > 7 ? .35 : .5; for (const t of says.values()) t.classList.add('old'); sfx.drum(.35); flags(v); }
  async function onVoted(v) { flags(v); }
  async function onTally(v, e) {
    mark(v); const r = v.result, L = Object.entries(r.votes).map(([t, by]) => [+t, by]).sort((a, b) => a[1].length - b[1].length); for (const i of [...says.keys()]) drop(i); S.figs.forEach((f) => { if (f) { f.up.t = 0; f.s.lean.t = 0; if (!f.out) f.s.dim.t = 1; } });
    for (const m of S.flags) if (m.bye == null) m.k.t = 1; v.players.forEach((p, i) => { if (p.vote >= 0 && !S.flagOf(i)) { const f = P.figOf(i), m = S.flag(i, p.av); m.k.t = 1; S.fly(m, f ? S.holdAt(f) : S.myFlagAt(), 0, f ? f.ord + .05 : 5.5); } }); sfx.drum(.8); await wait(.55); let k = 0; tallyN.clear();
    for (const [t, by] of L) { const f = P.figOf(t); by.forEach((i, j) => { const m = S.flagOf(i); if (!m) return; wait(k++ * .085).then(() => { if (P.dead) return; S.fly(m, f ? S.poleAt(f, j, by.length) : S.onMeAt(j, by.length), .55, f ? 3.4 : 5.5); m.land = () => { sfx.stamp(); tallyN.set(t, (tallyN.get(t) || 0) + 1); P.paint(); if (f) f.s.hop.v = 3; }; }); }); }
    await wait(k * .085 + .5); const top = r.out >= 0 ? [r.out] : r.tie || []; for (const t of top) { const f = P.figOf(t); if (f) f.mood('worry'); } // 投他的人说一句为什么
    const said = (i) => (v.players[i].why || '').match(/“(.+?)”/)?.[1] || v.players[i].why, whys = top.flatMap((t) => (r.votes[t] || []).filter((i, j, a) => v.players[i].why && a.findIndex((x) => said(x) === said(i)) === j)).slice(0, top.length > 1 ? 0 : stage.w < 700 ? 2 : 3); for (const [j, i] of whys.entries()) { speech(i, v.players[i].why, 'why').classList.remove('old'); const f = P.figOf(i), g = P.figOf(r.out); if (f) { f.mood('smug'); f.look(g ? g.x : null); } sfx.say(); await wait(.45); } for (const t of says.values()) t.classList.remove('old'); await wait(whys.length ? 1.25 : .5);
    if (r.out >= 0) await outShow(v, r); else { sfx.tie(); await P.banner(r.tie ? '平票' : Object.keys(r.votes).length ? '还是平票' : '没人投票', 1.0); await P.banner(r.tie ? (r.tie.includes(v.me) ? '你们再说一句' : '平票的人再说一句') : '这轮没人出局', 1.15); }
    hush(); for (const m of S.flags) S.dropFlag(m); tallyN.clear(); P.paint();
  }
  async function outShow(v, r) {
    const f = P.figOf(r.out), p = v.players[r.out], bad = r.role !== 'civ', over = v.phase === 'over'; hush(); P.quiet(true); root.classList.toggle('mineup', !f); S.lit = f; S.dark.t = 1; S.focus(f ? f.x : 0, f ? .35 : .15); S.figs.forEach((g) => { if (g && g !== f) { g.s.dim.t = .5; if (!g.out) { g.look(f ? f.x : null); g.mood('worry'); } } }); if (f) { f.s.dim.t = 1.08; f.up.t = 1; f.look(null); } for (const m of S.flags) S.dropFlag(m); sfx.drum(1); let c;
    if (f) { c = f.card = S.card('r'); c.m.renderOrder = 3.2; c.m.material.uniforms.uF.value = roleTex(r.role); const at = S.chestAt(f, 1), turn = { x: Math.PI }; const face = () => { const t = at(); return { ...t, q: t.q.multiply(S.cam.quaternion.clone().identity().setFromAxisAngle({ x: 0, y: 1, z: 0 }, turn.x)) }; }; c.set({ ...face(), k: .01 }); await c.to(face, .4, { arc: .1 }); await wait(.55); bad ? sfx.caught() : sfx.out(); await P.tween(.38, (k) => { turn.x = Math.PI * (1 - k); }); c.at = at; if (r.role === 'spy') S.mask(f); f.s.hop.v = 7; f.mood(bad ? 'smug' : 'down'); }
    else { c = S.word; S.pinned = true; S.peek.t = 0; S.mine.show.t = 1; await wait(.8); c.m.material.uniforms.uF.value = roleTex(r.role); bad ? sfx.caught() : sfx.out(); S.peek.t = 1; }
    S.figs.forEach((g, s) => { if (g && g !== f && !g.out) { g.mood(bad ? (s % 3 ? 'glad' : 'shock') : s % 2 ? 'shock' : 'worry'); g.s.hop.v = 4 + (s % 3); g.s.dim.t = .72; } });
    await P.banner(`${r.out === v.me ? '你' : p.name}是${ROLE_NAME[r.role]}`, 1.5); root.classList.remove('mineup'); S.focus(0, 0); S.dark.t = 0; S.lit = null; P.quiet(false); if (f) { f.up.t = 0; c.to(S.chestAt(f, .72), .4, { arc: 0 }); c.m.renderOrder = f.ord + .3; } else { S.mine.show.t = 0; } await wait(over ? .3 : .45);
  }
  const tallyN = new Map();
  async function over(v) {
    mark(v); hush(); S.pinned = true; P.quiet(false); for (const m of S.flags) S.dropFlag(m); S.dark.t = .25; const order = v.players.map((p, i) => i).sort((a, b) => (v.players[a].role !== 'civ') - (v.players[b].role !== 'civ')); let k = 0, all = [];
    for (const i of order) { const p = v.players[i], f = P.figOf(i), spy = p.role !== 'civ', d = k++ * .07 + (spy ? .3 : 0);
      if (!f) { const c = S.word || myCard(v); all.push((async () => { S.peek.t = 0; S.mine.show.t = 0; await wait(.2 + d); c.m.material.uniforms.uF.value = endTex(p.word || '', p.role); S.peek.t = 1; sfx.flip(); })()); continue; }
      f.out = false; f.s.grey.t = 0; f.s.y.t = f.y0; f.s.dim.t = 1; f.up.t = 0; f.look(null); f.s.lean.t = 0; if (f.card) S.rid(f.card); const c = f.card = S.card('e'); c.m.renderOrder = f.ord + .3; c.m.material.uniforms.uF.value = endTex(p.word || '', p.role); const at = S.chestAt(f, spy ? 1.06 : .92), turn = { x: Math.PI }, face = () => { const t = at(); return { ...t, q: t.q.multiply(S.cam.quaternion.clone().setFromAxisAngle({ x: 0, y: 1, z: 0 }, turn.x)) }; }; c.set({ ...face(), k: .01 });
      all.push(c.to(face, .35, { arc: .1, delay: d }).then(() => { sfx.flip(); if (p.role === 'spy') { S.mask(f); f.s.hop.v = 7; } return P.tween(.36, (q) => { turn.x = Math.PI * (1 - q); }); }).then(() => { c.at = at; })); }
    await Promise.all(all); await wait(.35); const list = v.players.map((p, i) => i).filter((i) => (v.players[i].role === 'civ') === (v.winner === 'civ')); S.figs.forEach((f, s) => { if (f && !list.includes(P.idx(s))) f.mood(s % 2 ? 'shock' : 'worry'); }); list.includes(v.me) ? sfx.win() : sfx.lose(); await P.win(list, v.winner === 'civ' ? '平民赢了' : '卧底赢了'); P.quiet(false); S.figs.forEach((f) => { if (f) f.s.lean.t = 0; });
  }
  async function snap(v) {
    mark(v); hush(); S.clearTable(); lobbyBits(null); if (v.phase === 'over') { S.setPad(v.round); myCard(v).set(S.wordAt()); return; } const c = myCard(v), me = v.players[v.me]; if (!me.alive) { c.m.material.uniforms.uF.value = roleTex(me.role); S.pinned = true; S.peek.set(1); } else S.pinned = false; c.set(S.wordAt()); S.setPad(v.round); recall(v, v.round); flags(v, true); for (const m of S.flags) m.k.set(1); if (v.phase === 'vote') P.T.fast = .5;
  }
  function settle(v) { if (v.phase === 'lobby' || v.phase === 'over') return; focus(v); if (!v.players[v.me].alive) { S.pinned = true; S.mine.show.t = 0; S.peek.t = 1; if (S.word) S.word.m.material.uniforms.uF.value = roleTex(v.players[v.me].role); } }

  // —— 大厅：小本上是词的类别，旁边一张白板牌，凳子请人 ——
  const bAdd = icon('stool', '加一位', () => P.T.host && P.T.addBot()); bAdd.classList.add('add'); root.append(bAdd);
  function lobbyBits(v) {
    const on = !!v && P.T.host; bAdd.classList.toggle('on', on && v.players.length < MAX_P); if (!v) { if (S.blank) { const c = S.blank; S.blank = null; c.to({ ...blankAt()(), k: .001 }, .25, { arc: 0 }).then(() => S.rid(c)); } return; }
    S.setPadText(v.cfg.cat === RANDOM ? '随便' : CATS.find((c) => c.id === v.cfg.cat)?.name || '随便'); const fits = engine.blankFits({ ...v.cfg, spies: v.cfg.spies }, v.players.length); if (S.word) { S.rid(S.word); S.word = null; }
    if (!S.blank && fits) { const c = S.blank = S.card('blank'); c.m.renderOrder = 2.75; c.set({ ...blankAt()(), k: .01 }); c.m.material.uniforms.uF.value = wordTex(''); c.to(blankAt(), .4, { arc: .2 }); } if (S.blank) { S.blank.dim(v.cfg.blank ? 1 : .5); S.blankOn = v.cfg.blank; S.blank.to(blankAt(), .3, { arc: .1 }); if (!fits) { const c = S.blank; S.blank = null; S.rid(c); } }
  }
  const blankAt = () => () => { const k = S.pad.k * (S.narrow() ? .78 : .56), [x, y] = S.narrow() ? [.82, .795] : S.tight() ? [.79, .97] : [.735, .94]; return { p: S.onTable(x * stage.w, y * stage.h).clone().setY(CH * k * .5 + (S.blankOn ? .08 : 0)), q: S.cam.quaternion.clone(), k, air: true }; };
  const cats = () => { const b = board(el('div', 'cats', ...[[RANDOM, '随便'], ...CATS.map((c) => [c.id, c.name])].map(([id, n]) => { const x = button(n, () => { b.close(); P.T.act({ type: 'cfg', cat: id }); }, P.view.cfg.cat === id ? 'yellow' : 'wood'); return x; }))); };

  // —— 手指 ——
  const cv = document.querySelector('#view'), hitCard = (c, x, y) => { if (!c) return false; const [a, b] = S.screen(c.pos.x, c.pos.y, c.pos.z), w = Math.max(24, c.k * .35 * S.unit(.3, c.pos.z)); return Math.abs(x - a) < w && Math.abs(y - b) < w * 1.4; };
  const lobbyTap = (e) => { const v = P.view; if (e.button || v?.phase !== 'lobby' || !P.T.host) return; if (hitCard(S.blank, e.clientX, e.clientY)) { snd.pick(); P.T.act({ type: 'cfg', blank: !v.cfg.blank }); toast(P.T.st.cfg.blank ? '这局有一张白板' : '这局没有白板'); } else if (S.hitProp(S.pad, e.clientX, e.clientY)) { snd.pick(); cats(); } }; cv.addEventListener('pointerdown', lobbyTap);
  function tap(x, y) {
    const v = P.view; if (v.phase === 'lobby') return; if (S.hitWord(x, y)) { clearTimeout(keep); downAt = performance.now(); return peek(!(S.peek.t && !S.pinned)); } input.blur();
    if (myVote(v)) { const s = S.hitFig(x, y), i = s < 0 ? -1 : P.idx(s); if (i >= 0) { if (!v.cands.includes(i)) return toast(v.players[i].alive ? '只能投平票的人' : '他已经出局了'); if (v.players[v.me].vote !== i) { ask(false); P.act({ type: 'vote', target: i }); } return; } }
    if (['speak', 'vote'].includes(v.phase) && S.hitProp(S.pad, x, y) && v.round > 1) { showR = (showR || v.round) - 1; if (showR < 1) showR = 0; S.setPad(showR || v.round); sfx.page(); recall(v, showR || v.round); }
  }
  S.setPadText = (t) => { if (S.padIs !== t) { S.padIs = t; S.setPad(t); } }; const setPad = S.setPad.bind(S); S.setPad = (n) => { S.padIs = n; setPad(n); };
  const spaceUp = (e) => { if (e.code === 'Space') peek(false); }; addEventListener('keyup', spaceUp); const lost = () => peek(false); addEventListener('blur', lost);
  // 票数写在名字旁边
  const tag = (p, i, v, t) => { const n = v.phase === 'reveal' || v.phase === 'over' || tallyN.size ? tallyN.get(i) : 0; t.n ||= el('em'); if (n && t.n.textContent !== n + '票') { t.n.textContent = n + '票'; t.n.classList.remove('hit'); t.n.offsetWidth; t.n.classList.add('hit'); } return [t.nm, n ? t.n : null]; };

  P = runPlace(ctx, {
    S, spec, rules: RULES, tag, mine: (p, i, v, t) => tag(p, i, v, t).slice(1), snap, settle, over, tap, cls: 'seat', music: 'town', start: '发词', up: () => { if (!S.peek.t) return; clearTimeout(keep); if (performance.now() - downAt < 350) keep = setTimeout(() => peek(false), 2400); else peek(false); },   // 轻点看两秒多，按住就一直看
    events: { round: onRound, tie: onTie, turn: onTurn, vote: onVote, voted: onVoted, tally: onTally },
    lobby(v) { hush(); ask(false); showR = 0; S.dark.t = 0; for (const m of S.flags) S.dropFlag(m); lobbyBits(v); }, same(v) { if (v.phase === 'lobby') lobbyBits(v); else if (v.phase === 'vote') flags(v); },
    seated(v) { focus(v); },
    controls(v) { return late && v.isHost ? (v.phase === 'speak' ? [bSkip] : v.phase === 'vote' ? [bClose] : []) : []; }, mid: () => false,
    ready(v) {
      const s = mySay(v); if (s && !slip.classList.contains('on')) { if (lastEv !== v.ev?.k + '') { input.value = ''; bSay.label('说完了'); } lastEv = v.ev?.k + ''; sfx.turn(); slip.classList.add('on'); if (matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true }); } else if (!s) slip.classList.remove('on'); ask(myVote(v) && !v.players[v.me].voted);
    },
    hover: (x, y) => { const v = P.view; return v && (v.phase === 'lobby' ? P.T.host && (hitCard(S.blank, x, y) || S.hitProp(S.pad, x, y) || (S.hitFig(x, y) >= 0 && v.players[P.idx(S.hitFig(x, y))]?.bot)) : S.hitWord(x, y) || (myVote(v) && S.hitFig(x, y) >= 0) || (v.round > 1 && S.hitProp(S.pad, x, y))); },
    key(e) { if (e.code === 'Space' && !e.repeat && S.word) { e.preventDefault(); peek(true); return true; } },
    end() { clearInterval(clock); cv.removeEventListener('pointerdown', lobbyTap); removeEventListener('keyup', spaceUp); removeEventListener('blur', lost); vv?.removeEventListener('resize', kb); vv?.removeEventListener('scroll', kb); stage.remove(follow); root.classList.remove('spy', 'typing', 'mineup', 'few', 'dealt'); root.style.removeProperty('--kb'); for (const x of [slip, bAdd, voteT, ...says.values()]) x?.remove(); },
  });
  stage.add(follow); return P.handle;
}
