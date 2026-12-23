// 一桌游戏在屏幕上的公共流程：接裁判发来的局面，一步步演，名牌、说话泡、按钮、手牌、结算都在这里。
// 各家只写自己不一样的：
//   const P = runPlace(ctx, { S, spec, rules: ['一句话规则', …], ... })
//     events  { 事件名: async (v, e, P) => {} }   每种事件怎么演；全演完才轮到下一步
//     snap    async (v, P)      中途进来、落后太多时，直接摆成现在的样子
//     lobby   (v, P)            还没开局时的桌面
//     controls(v, P) → [按钮]    现在能点什么；大厅和结束时由公共部分给
//     tag     (p, i, v) → 元素[] 名牌里除名字外放什么（DOM），每次局面变化都会调用；mine 同理，给自己那块
//     settle  (v, P)            每步演完以后把灯光、表情摆正
//     over    async (v, P)      整局打完
import { Table } from '../net/table.js';
import { me } from '../core/me.js';
import { stage, tween, wait } from '../core/stage.js';
import { clamp } from '../core/spring.js';
import { play as playMusic, sting } from '../core/music.js';
import { root, el, button, icon, bar as Bar, show, hide, toast, bubble, board, actions, title, fly, mid, img } from '../ui/ui.js';
import { snd } from '../core/sound.js';
import { CAST } from '../island/walker.js';
export const BOTS = [['老汤', 'tom'], ['玛姬', 'maggie'], ['约恩', 'jorn'], ['阿提', 'bard'], ['卡尔', 'karl'], ['本笃', 'monk'], ['罗兰', 'knight'], ['小砚', 'scholar']];

export function runPlace(ctx, o) {
  const { S, spec } = o, E = spec.engine, minP = E.MIN_P || 2; let queue = [], running = false, dead = false, won = null, claim = null, lastK = -1, lastGame = -1, sig = '', lockAt = 0;
  playMusic(spec.place); const T = new (spec.Table || Table)({ bots: BOTS, ...spec }, ctx.town);   // spec.Table：节奏不是一人一手的（抢铃），换自己的子类
  const P = {
    S, T, ctx, view: null, el, img, fly, mid, show, hide, toast, button, title, wait, tween,
    slotOf: (i) => (i - P.view.me - 1 + P.view.players.length) % P.view.players.length, idx: (s) => (P.view.me + 1 + s) % P.view.players.length, figOf: (i) => (i === P.view.me ? null : S.figs[P.slotOf(i)]),
    tagOf: (i) => (i === P.view.me ? mine : tags[P.slotOf(i)]), act: (a) => { P.lock(); T.act(a); }, get dead() { return dead; },
    // 点了就先收起按钮；没回音（房主正好刷新）过一会儿会还回来
    lock() { acts.set(); sig = ''; lockAt = Date.now(); },
    quiet(q) { for (const t of [...tags, mine]) t.classList.toggle('quiet', q); },
    say(i, text, hold = 1.5) { if (claim) { hush(claim); claim = null; } const t = bubble(el('b', '', text), 'say'); t.i = i; root.append(t); says.add(t); place(); t.offsetWidth; t.classList.add('on'); if (hold) wait(hold).then(() => hush(t)); else claim = t; },   // hold = 0：留到下一个人开口
    hushAll() { if (claim) { hush(claim); claim = null; } },
    eyes(i, who = null) { S.figs.forEach((f, s) => { if (f && !f.out) { const g = P.figOf(i); f.look(who === s || i === P.view.me ? null : g ? g.x : 0); } }); },
    banner: async (text, s = 1.3) => { const t = show(title(text, 'won small')); await wait(s); hide(t, 320); },
    // 赢家大字、金币、音乐；谁赢由各家告诉它（可以有几个人）
    async win(list, text) { const mineWon = list.includes(P.view.me), f = P.figOf(list[0]); P.quiet(true); sting(mineWon ? 'win' : 'lose'); for (const i of list) { const g = P.figOf(i); if (g) { g.mood('glad'); g.look(null); g.s.lean.t = 1; g.s.hop.v = 8; } } won = show(title(text || (mineWon ? '你赢了' : `${P.view.players[list[0]].name}赢了`))); coins(mineWon ? 26 : 10, f); await wait(.8); },
    refresh: () => controls(P.view), paint: () => paintTags(P.view), buttons: () => acts,
  };

  // —— 界面 ——
  const bar = Bar(icon('book', '规则', () => board(el('div', 'rules', ...o.rules.map((t) => el('p', '', t))))), icon('letter', '邀请朋友', ctx.invite), icon('gear', '设置', ctx.settings), icon('door', '出去', () => ctx.leave())); root.append(bar); requestAnimationFrame(() => bar.classList.add('on'));
  const acts = actions(); root.append(acts); const tags = [], says = new Set(), mine = bubble(el('b'), 'gauge self ' + (o.cls || '')); root.append(mine);
  const bStart = button(o.start || '开牌', () => T.act({ type: 'start' })), bAgain = button('再来一局', () => T.act({ type: 'start' })), bGo = button('去别家', () => { const v = board(...ctx.others.map((p) => button(p.name, () => { v.close(); ctx.callAll(p.id); }, 'wood'))); }, 'wood');
  const hush = (t) => { t.classList.remove('on'); setTimeout(() => { t.remove(); says.delete(t); }, 300); };
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const fill = (t, kids) => { const b = t.firstChild; kids = kids.filter(Boolean); if (!same([...b.childNodes], kids)) b.replaceChildren(...kids); };
  function paintTags(v) {
    if (!v) return; const n = v.players.length - 1; while (tags.length > n) hide(tags.pop()); while (tags.length < n) { const t = bubble(el('b'), 'gauge ' + (o.cls || '')); t.nm = el('span'); tags.push(t); root.append(t); }
    tags.forEach((t, s) => { const i = P.idx(s), p = v.players[i]; t.style.setProperty('--d', t.classList.contains('on') ? '0s' : `${.35 + s * .1}s`); t.classList.toggle('turn', v.phase !== 'lobby' && v.phase !== 'over' && spec.actor(v) === i); t.nm.textContent = p.name; t.classList.toggle('off', p.online === false && !p.bot); t.classList.toggle('dead', v.phase !== 'lobby' && p.alive === false); fill(t, o.tag ? o.tag(p, i, v, t) : [t.nm]); t.classList.add('on'); });
    const m = v.players[v.me]; if (m && o.mine) { fill(mine, o.mine(m, v.me, v, mine)); mine.classList.toggle('on', v.phase !== 'lobby'); }
  }
  // 名牌、说话泡跟着镜头里的人走；S.tagAt(f, s) / S.sayAt(i) 可以改位置
  function place() {
    if (!P.view) return; const nar = S.narrow(); tags.forEach((t, s) => { const f = S.figs[s]; if (!f) return; const [x, y] = S.tagAt ? S.tagAt(f, s) : (([a, b]) => [a, b + (nar ? 50 : 30)])(S.screen(f.x, nar ? -.06 : -.04, f.z + .3)); t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
    for (const t of says) { const f = P.figOf(t.i), [x, y] = f ? S.screen(f.x, 2.2 * f.k, f.z) : S.meAt?.() || [nar ? 142 : 110, stage.h * (nar ? .685 : 1) - (nar ? 0 : 96)]; const w = t.w ||= t.firstChild.offsetWidth / 2 + 6, h = t.h ||= t.firstChild.offsetHeight; let X = clamp(x, w, stage.w - w), Y = Math.max(h + 6, y); if (bar.at !== stage.w) { const r = bar.getBoundingClientRect(); bar.at = stage.w; bar.l = r.left - 6; bar.b = r.bottom; }
      if (Y - h < bar.b && X + w > bar.l) { if (nar) Y = bar.b + h + 6; else X = bar.l - w; } t.style.transform = `translate(${Math.round(X)}px,${Math.round(Y)}px)`; }   // 不压右上角的图标：窄屏往下让，宽屏往左让
  }
  const follow = { update: place, render() {}, visible: true }; stage.add(follow);
  function coins(n, f) { const [x, y] = f ? S.screen(f.x, 1.2, f.z) : [stage.w / 2, stage.h * .7]; for (let i = 0; i < n; i++) { const c = img('i-coin'); c.className = 'spark'; root.append(c); const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 420 + Math.random() * 420, vx = Math.cos(a) * v, vy = Math.sin(a) * v, r = Math.random() * 900 - 450, d = 1.5 + Math.random() * .5; tween(d, (_, k) => { const s = k * d; c.style.transform = `translate(${x + vx * s}px,${y + vy * s + 900 * s * s}px) rotate(${r * s}deg)`; c.style.opacity = clamp((1 - k) * 4); }, { delay: i * .012 }).then(() => c.remove()); } }

  // —— 手牌：点一下选中，再点放下；按住往上一甩就打出去（o.hand = { max, ready(), play(ids) }）——
  const picked = P.picked = new Set(), cv = document.querySelector('#view'), H = o.hand; let grab = null;
  P.repick = () => { S.hand.forEach((c) => { if (!c.up) return; c.up.t = picked.has(c.id) ? 1 : 0; c.lit(picked.has(c.id) ? 1 : 0); }); H?.changed?.(picked, P); };
  const pick = (id, on) => { if (on === picked.has(id)) return; if (!on) picked.delete(id); else { if (picked.size >= H.max) picked.delete([...picked][0]); picked.add(id); } snd.pick(); P.repick(); };
  const onDown = (e) => { if (e.button || !P.view) return; if (H) { const j = S.hitHand(e.clientX, e.clientY); if (j >= 0) { const id = S.hand[j].id; grab = { id, x: e.clientX, y: e.clientY, was: picked.has(id) }; cv.setPointerCapture(e.pointerId); pick(id, true); return; } }
    if (P.view.phase === 'lobby' && T.host) { const s = S.hitFig(e.clientX, e.clientY); if (s >= 0) { const p = P.view.players[P.idx(s)]; if (p?.bot && P.view.players.length > minP) T.dropBot(P.idx(s)); return; } } o.tap?.(e.clientX, e.clientY, P); };
  const onUp = (e) => { const g = grab; grab = null; o.up?.(e.clientX, e.clientY, P); if (!g) return; for (const q of S.pull) q.t = 0; if (g.far && g.y - e.clientY > stage.h * .1 && e.type === 'pointerup' && H.ready(P)) return H.play([...picked], P); if (!g.far && g.was) pick(g.id, false); };
  const onMove = (e) => { if (grab) { const dx = e.clientX - grab.x, dy = e.clientY - grab.y; if (grab.far ||= Math.hypot(dx, dy) > 12) { S.pull[0].t = dx / stage.h; S.pull[1].t = -Math.min(dy, 0) / stage.h; } return; } S.par[0].t = e.clientX / stage.w - .5; S.par[1].t = .5 - e.clientY / stage.h; if (e.pointerType !== 'mouse') return; let on = !!o.hover?.(e.clientX, e.clientY, P); if (H) { const j = S.hitHand(e.clientX, e.clientY); S.hand.forEach((c, k) => { if (c.hov) c.hov.t = k === j ? 1 : 0; }); on ||= j >= 0; } cv.style.cursor = on ? 'pointer' : 'default'; };
  const onKey = (e) => { if (e.target.tagName === 'INPUT' || o.key?.(e, P)) return; const n = +e.key; if (H && n >= 1 && n <= S.hand.length) { const id = S.hand[n - 1].id; pick(id, !picked.has(id)); } if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') [...acts.children].filter((x) => !x.disabled).pop()?.click(); };
  cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp); addEventListener('keydown', onKey);

  // —— 按顺序演每一步；落后太多就直接摆成最新的样子 ——
  T.onView = (v) => { queue.push(v); run(); }; T.onNote = (t) => { toast(t); if (P.view) controls(P.view); }; T.onClose = () => ctx.leave();
  // 真人都出局了，剩下村民自己打：快进到分出胜负
  const rush = (v) => { if (!spec.rush) return; const on = !/^(lobby|over)/.test(v.phase) && !v.players.some((p) => !p.bot && p.alive !== false); stage.rate = on ? 2.6 : 1; T.fast = on ? .35 : 1; };
  async function run() {
    if (running || dead) return; running = true;
    while (queue.length && !dead) {
      const v = queue.shift(), e = v.ev, fresh = !e || e.k !== lastK || v.gameNo !== lastGame, jump = !P.view || queue.length > 5, was = P.view; P.view = v; rush(v);
      if (!fresh && was && was.phase === v.phase) { seats(v); paintTags(v); o.same?.(v, P); if (!queue.length) controls(v, true); continue; }
      T.busy = Infinity; P.lock(); lastK = e?.k ?? -1; lastGame = v.gameNo; if (v.phase !== 'over' && won) { hide(won); won = null; } seats(v);
      try { if (v.phase === 'lobby') { S.clearCards(); S.focus(0, 0); o.lobby?.(v, P); } else { if (jump) await o.snap(v, P); else if (e) await o.events[e.type]?.(v, e, P); if (v.phase === 'over' && !dead) await o.over(v, P); } } catch (x) { console.error(x); }
      if (dead) return; paintTags(v); o.settle?.(v, P); T.busy = Date.now() + 60; if (!queue.length) controls(v);
    }
    running = false;
  }
  function seats(v) {
    const n = v.players.length, key = v.players.map((p) => p.av + p.name).join('|') + v.me; if (key === S.key) return; S.key = key; S.seat(Array.from({ length: n - 1 }, (_, s) => { const p = v.players[(v.me + 1 + s) % n]; return { who: CAST.includes(p.av) ? p.av : CAST[s % 8], key: s + p.name }; }));
    if (v.phase === 'lobby') { snd.pop(); S.figs.forEach((f) => { if (f) { f.mood('smile'); f.look(null); } }); } else o.seated?.(v, P);
  }
  function controls(v, soft) {
    if (!v) return; const list = v.phase === 'lobby' ? (T.host && v.players.length >= minP ? [bStart] : []) : v.phase === 'over' ? (T.host ? [bGo, bAgain] : []) : o.controls(v, P) || [], now = list.map((b) => b.textContent).join() + v.ev?.k;
    if (soft && (now === sig || Date.now() - lockAt < 2500)) return; const mid = v.phase === 'lobby' || v.phase === 'over' || (o.mid?.(v, P) ?? !list.length); sig = now; if (list.length) acts.classList.toggle('mid', mid); acts.set(...list); o.ready?.(v, P);
  }
  queueMicrotask(() => dead || T.start()); // 等各家拿到 P 再开始
  P.handle = { onPeers() {}, table: T, scene: S, P, destroy() { dead = true; stage.rate = 1; T.leave(); cv.removeEventListener('pointerdown', onDown); cv.removeEventListener('pointermove', onMove); cv.removeEventListener('pointerup', onUp); cv.removeEventListener('pointercancel', onUp); removeEventListener('keydown', onKey); cv.style.cursor = ''; stage.remove(follow); o.end?.(); S.free(); for (const x of [bar, acts, mine, won, ...tags, ...says]) x?.remove(); } };
  return P;
}
