// 八个咒语各自的一段戏。hurt(i, 变化, 从哪来) 由 index.js 给：掉心、回心、数字跟着跳。
// r 是节奏：连着念时越来越快。
import { Vector3 } from 'three';
import { tween, wait } from '../../core/stage.js';
import { ease, lerp } from '../../core/spring.js';
import { KIND, bolt } from './fx.js';
import { sfx } from './sfx.js';
import { turnY } from './scene.js';
const V = (x, y, z) => new Vector3(x, y, z), rnd = (a, b) => a + Math.random() * (b - a), any = (a = 1) => V(rnd(-a, a), rnd(-a, a), rnd(-a, a) * .5);
export const poof = (S, p, c = '#fff3d6', n = 7, s = .16) => S.sparks.burst(n, () => ({ p, v: any(.9), kind: KIND.puff, c, s: s * .6, s1: s * rnd(1.1, 1.9), life: rnd(.35, .6), drag: 3.5, a: .85 }));
const twinkle = (S, p, c, n = 8, k = KIND.star) => S.sparks.burst(n, () => ({ p: p.clone().add(any(.12)), v: any(1.5), kind: k, c, s: rnd(.035, .075), s1: .02, life: rnd(.4, .8), drag: 2.4, g: .8, vr: rnd(-6, 6), add: .5 }));
// 从牌里冒出来
function born(S, name, n, px) { const a = S.actor(name); a.p.copy(S.cardP(n)); const k = S.size(a.p, px); a.px = px; a.grow(k, .3); twinkle(S, a.p, '#ffe58a', 6); return a; }
const px = (S, k = 1) => (S.L.low ? 92 : S.L.nar ? 108 : 158) * k;
// 飞的时候保持看起来一样大
const hold = (S, a, k = 1) => () => { a.k = lerp(a.k, S.size(a.p, a.px * k), .3); };
// 自己这边离镜头近，烟和火要收小一点
const near = (S, i) => (S.figOf(i) ? 1 : .55);
const order = (S, to) => [...to].sort((a, b) => (S.figOf(a)?.x ?? 99) - (S.figOf(b)?.x ?? 99));
const shiver = (f, d) => f && tween(d, (k) => { f.s.tilt.x = Math.sin(k * d * 60) * .035 * (1 - k * .5); }, { ease: ease.linear }).then(() => { f.s.tilt.set(0); });
const soot = (f) => { if (!f) return; f.s.dim.t = .38; f.s.grey.t = .75; f.mood('shock'); f.s.lean.t = -1.1; f.s.hop.v = 5; wait(.75).then(() => { f.s.dim.t = 1; f.s.grey.t = 0; f.s.lean.t = 0; }); };

export const ACT = {
  async 1(S, e, r, hurt) {   // 巨龙从左到右喷一路火
    const die = S.roll(e.dice, S.head(e.by), .52 * r); await wait(.24 * r); const a = born(S, 'dragon', 1, px(S, 1.3)), list = order(S, e.to), figs = list.filter((i) => S.figOf(i)), me = list.length > figs.length, start = S.head(figs[0] ?? S.me, 1.5).add(V(-.75, .25, .75)); sfx.wing(); await Promise.all([die, a.along([start], .36 * r, { each: hold(S, a), face: .5 })]); S.dropDie(.25); sfx.roar();
    const done = new Set(), blow = (i, k) => { const at = S.head(i, 1.2), from = a.p.clone().add(V(.1 * a.k, .28 * a.k, .45 * a.k)); for (let q = 0; q < 3; q++) { const d = at.clone().sub(from).add(any(.22)), l = d.length(); S.sparks.add({ p: from, v: d.multiplyScalar(2.9 * rnd(.8, 1.15)), kind: KIND.flame, c: '#ffc23a', c2: '#e8320e', s: .06, s1: rnd(.24, .4) * Math.min(1, l) * near(S, i), life: rnd(.3, .42), add: .55, drag: .5 }); } if (k > .5 && !done.has(i)) { done.add(i); hurt(i); const f = S.figOf(i); soot(f); poof(S, at, '#6b5a58', 5, .2); if (!f) S.jolt = 1; } };
    if (figs.length) { const last = S.head(figs.at(-1), 1.5).add(V(.3, .25, .75)), d = (.24 + .17 * figs.length) * r; await a.along([last], d, { ease: ease.linear, each: (t) => { hold(S, a)(); a.turn = lerp(a.turn, 1.15, .2); a.lean = -.12; const u = t * figs.length, j = Math.min(figs.length - 1, Math.floor(u)); blow(figs[j], u - j); } }); }
    if (me) { await a.along([S.mid(.42, 3.1)], .24 * r, { each: hold(S, a), face: .2 }); await tween(.32 * r, (t) => { a.turn = lerp(a.turn, 0, .3); a.lean = lerp(a.lean, 0, .3); blow(S.me, t); }, { ease: ease.linear }); }
    S.exit(a, S.cardP(1)); await wait(.12);
  },
  async 2(S, e, r, hurt) {   // 幽灵去每人那儿摘一颗心，带回给念的人
    const a = born(S, 'ghost', 2, px(S, 1.05)), home = S.head(e.by, 1.35).add(V(.15, .1, .3)); sfx.ghost(); await wait(.12);
    for (const i of order(S, e.to)) { const at = S.head(i, 1.1).add(V(.3, .05, .45)); await a.along([at], .27 * r, { each: (t, p) => { hold(S, a)(); if (Math.random() < .6) S.sparks.add({ p: p.clone().add(any(.15)), v: V(0, -.1, 0), kind: KIND.glow, c: '#c9a2ff', s: .16, s1: .04, life: .5, add: .7 }); }, face: .7 }); sfx.pluck(); hurt(i, a.p); a.sq = .16; tween(.2, (k) => { a.sq = .16 * (1 - k); }); const f = S.figOf(i); if (f) { f.mood('worry'); f.s.lean.t = -.6; } else S.jolt = .8; await wait(.05); }
    await a.along([home], .34 * r, { each: hold(S, a), face: .5 }); hurt(e.by, a.p); twinkle(S, a.p, '#d9b8ff', 8); await wait(.14); S.exit(a, S.cardP(2));
  },
  async 3(S, e, r, hurt) {   // 月亮飘到头顶撒星星
    const die = S.roll(e.dice, S.head(e.by), .52 * r); await wait(.24 * r); const a = born(S, 'moon', 3, px(S, 1.15)), up = S.head(e.by, S.figOf(e.by) ? 1.62 : 2).add(V(S.figOf(e.by) ? (S.L.nar ? .34 : .62) * (S.figOf(e.by).x > .1 ? -1 : 1) : 0, S.figOf(e.by) ? .1 : .5, .2)); sfx.dream(); await Promise.all([die, a.along([up], .42 * r, { each: hold(S, a) })]); S.dropDie(.3); const f = S.figOf(e.by); if (f) { f.mood('glad'); f.shut = .9; }
    let c = 0; await tween(.72 * r, (t) => { a.lean = Math.sin(t * 9) * .16; if (t * 26 > c) { c++; S.sparks.add({ p: a.p.clone().add(V((S.figOf(e.by) ? rnd(-.3, .75) * (S.figOf(e.by).x > .1 ? 1 : -1) : rnd(-.45, .45)), .05, rnd(-.1, .2))), v: V(rnd(-.15, .15), -.5, 0), kind: KIND.star, c: ['#ffe27a', '#fff6d0', '#9fc0ff'][c % 3], s: rnd(.05, .11), s1: .03, life: rnd(.6, 1), g: .7, vr: rnd(-4, 4), add: .45 }); } }, { ease: ease.linear }); if (f) f.shut = 0; hurt(e.by, a.p); await wait(.1); S.exit(a, S.cardP(3));
  },
  async 4(S, e, r, hurt, take) {   // 猫头鹰叼一块秘密石给念的人
    const a = born(S, 'owl', 4, px(S, 1.05)); sfx.hoot(); if (e.took < 0) { await wait(.5); return S.exit(a, S.cardP(4)); }
    const s = S.secret.pop(), at = s.pos.clone().add(V(0, .16, .1)); await a.along([at], .42 * r, { each: hold(S, a), face: .8 }); sfx.stone(); const q0 = s.q.clone(), k0 = s.k; s.at = () => ({ p: a.p.clone().add(V(0, -.52 * a.k, .22 * a.k)), q: q0, k: k0, air: true });
    const home = S.head(e.by, .8).add(V(.35, .1, .35)); sfx.wing(); await a.along([a.p.clone().add(V(.1, .55, -.1)), home], .62 * r, { each: hold(S, a), face: .8 }); take(s); twinkle(S, a.p, '#ffd98a', 7); await wait(.1); S.exit(a, S.cardP(4));
  },
  async 5(S, e, r, hurt) {   // 左右各一朵雷云
    sfx.throw(); await Promise.all(e.to.map(async (i, j) => { const a = born(S, 'storm', 5, px(S, 1.0)), f = S.figOf(i), up = f ? S.head(i, 1.78).add(V((f.x > .1 ? -1 : 1) * (S.L.nar ? .2 : .42), .1, .3)) : S.head(i, 2).add(V(0, .5, 0)); await a.along([up], .4 * r, { each: hold(S, a), bank: .15 }); tween(.24, (k) => { a.sq = -.14 * Math.sin(k * Math.PI); }); await wait(.16 * r + j * .1); sfx.zap(); const hit = S.head(i, f ? 1.0 : .6); bolt(S.scene, S.cam, a.p.clone().add(V(0, -.3 * a.k, .1)), hit); S.sparks.add({ p: hit, kind: KIND.glow, c: '#fff2a0', s: .2, s1: .8, life: .22, add: 1 }); twinkle(S, hit, '#ffe65a', 9, KIND.glow); hurt(i); if (f) { f.mood('shock'); f.s.hop.v = 8; shiver(f, .4); } else S.jolt = 1.3; await wait(.3 * r); S.exit(a, S.cardP(5)); }));
  },
  async 6(S, e, r, hurt) {   // 雪人蹦过去，对着左边那位吹一口
    const i = e.to[0], f = S.figOf(i), a = born(S, 'snow', 6, px(S, 1.15)), at = S.head(i, .95).add(V(.55, -.1, .75)); if (!f) at.copy(S.mid(.45, 3.1)); await wait(.14); const p0 = a.p.clone(); let c = 0, n = -1;
    await tween(.5 * r, (t) => { a.p.lerpVectors(p0, at, t); const h = Math.abs(Math.sin(t * Math.PI * 2)); a.p.y += h * .28; a.sq = (h - .4) * .16; hold(S, a)(); const q = Math.floor(t * 2 - .02); if (q !== n) { n = q; sfx.hop(); } }, { ease: ease.linear }); a.sq = 0; sfx.snow(); shiver(f, .75 * r); if (f) { f.mood('worry'); f.s.grey.t = .55; }
    const hit = S.head(i, f ? 1.15 : .7), dir = hit.clone().sub(a.p); let shot = false; await tween(.66 * r, (t) => { a.turn = lerp(a.turn, f ? -.85 : 0, .2); a.sq = Math.sin(t * Math.PI) * .1; if (!f) S.jolt = .7; if (t * 34 > c) { c++; const from = a.p.clone().add(V(-.1 * a.k * (f ? 1 : 0), .22 * a.k, .3 * a.k)); S.sparks.add({ p: from, v: dir.clone().multiplyScalar(rnd(1.6, 2.4)).add(any(.35)), kind: c % 3 ? KIND.flake : KIND.puff, c: c % 3 ? '#e8f8ff' : '#cdeaff', s: .04, s1: c % 3 ? rnd(.07, .14) : .26, life: rnd(.5, .75), drag: .9, vr: rnd(-5, 5), a: c % 3 ? 1 : .5 }); } if (t > .45 && !shot) { shot = true; hurt(i); } }, { ease: ease.linear }); wait(.35).then(() => { if (f) f.s.grey.t = 0; }); S.exit(a, S.cardP(6));
  },
  async 7(S, e, r, hurt) {   // 火球抡一个弧砸过去
    const i = e.to[0], f = S.figOf(i), z = near(S, i), a = born(S, 'fire', 7, px(S, 1.05)), hit = S.head(i, f ? 1.15 : .7).add(V(0, 0, .15)); await tween(.24 * r, (t) => { a.sq = -.22 * Math.sin(t * Math.PI * .9); a.lean = -.2 * t; }); sfx.throw(); const m = a.p.clone().lerp(hit, .5).add(V(0, .75, .3));
    await a.along([m, hit], .42 * r, { ease: (t) => t * t * .5 + t * .5, bank: .4, each: (t, p) => { hold(S, a)(); S.sparks.burst(2, () => ({ p: p.clone().add(any(.1)), v: any(.25), kind: KIND.flame, c: '#ffb52e', c2: '#d9300e', s: .2, s1: .05, life: rnd(.25, .5), add: .5 })); if (t % .2 < .04) S.sparks.add({ p, kind: KIND.puff, c: '#8d7a78', s: .1, s1: .22, life: .6, a: .5 }); } });
    sfx.boom(); S.sparks.add({ p: hit, kind: KIND.glow, c: '#ffd25a', s: .3 * z, s1: 1.1 * z, life: .25, add: 1 }); S.sparks.add({ p: hit, kind: KIND.ring, c: '#ffb04a', s: .15 * z, s1: .85 * z, life: .32, add: .4 }); S.sparks.burst(14, () => ({ p: hit, v: any(2.6 * z), kind: KIND.flame, c: '#ffc23a', c2: '#d9300e', s: .16, s1: .04, life: rnd(.3, .55), drag: 2, g: 1, add: .5 })); poof(S, hit, '#4a4145', 9, .26 * z); hurt(i); soot(f); if (!f) S.jolt = 1.6; a.free(); S.actors.delete(a); await wait(.35 * r);
  },
  async 8(S, e, r, hurt) {   // 药水飞过去倒两口
    const f = S.figOf(e.by), a = born(S, 'potion', 8, px(S, .95)), at = S.head(e.by, f ? 1.35 : 1.5).add(V(.42, .28, .35)); await a.along([at], .4 * r, { each: hold(S, a) }); sfx.gulp(); let c = 0; const to = S.head(e.by, f ? 1.05 : .8);
    await tween(.58 * r, (t) => { a.lean = lerp(a.lean, 1.9, .16); if (t > .16 && t * 24 > c) { c++; const p = a.p.clone().add(V(-.42 * a.k, .1 * a.k, .05)); S.sparks.add({ p, v: to.clone().sub(p).multiplyScalar(1.7).add(any(.14)), kind: KIND.bubble, c: '#ff8cc0', s: rnd(.03, .08), s1: .05, life: rnd(.45, .7), g: -.5, drag: .6 }); } }, { ease: ease.linear }); if (f) { f.mood('glad'); f.s.hop.v = 5; } hurt(e.by, to); twinkle(S, to, '#ffb0d4', 6); await wait(.1); S.exit(a, S.cardP(8));
  },
};
// 念错：“噗”一团黑烟
export async function flop(S, e, r, hurt) {
  const c = S.deck[e.n - 1], z = near(S, e.by), at = S.head(e.by, S.figOf(e.by) ? 1.05 : 1.2).add(V(0, 0, .2)); c.wob = 1; sfx.no(); await wait(.26 * r); if (e.dice) { await S.roll(e.dice, S.cardP(1), .6 * r); S.dropDie(.25); } sfx.puff();
  S.sparks.burst(16, (i) => ({ p: at, v: any((i < 6 ? .7 : 1.7) * z), kind: KIND.puff, c: i % 3 ? '#3a333c' : '#6a5f70', s: .1 * z, s1: rnd(.22, .42) * z, life: rnd(.5, .95), drag: 2.6, g: -.5, a: .92 })); hurt(e.by); soot(S.figOf(e.by)); if (!S.figOf(e.by)) S.jolt = 1.4; S.select(0); await wait(.5 * r);
}
// 石头翻过来亮出号码，跳进牌下面的槽
export async function drop(S, s, e, r) {
  const mine = e.by === S.me; s.n = e.n; if (mine) { s.open = true; sfx.flip(); const a = s.pos.clone(), q = s.q.clone(), k = s.k, up = S.up3; await tween(.26 * r, (t) => { s.at = { p: a.clone().addScaledVector(up, Math.sin(t * Math.PI * .6) * .16), q: turnY(q, Math.PI * t), k: k * (1 + .25 * t), air: true }; }); await wait(.10 * r); } else { s.glow = 1; sfx.lift(); await wait(.12 * r); }
  const j = S.pips.filter((p) => p.n === e.n && p.gone.t).length, [x, y, rr] = S.pipAt(e.n, Math.min(j, e.n - 1)), o = S.float(x, y, rr * 2.1, 1, 3.0); o.q = S.lc.quaternion.clone(); await s.to(o, .34 * r, { arc: .35, ease: ease.inOut }); s.glow = 0; sfx.land(); twinkle(S, s.pos, '#ffe58a', 7); S.toss(s);
}
