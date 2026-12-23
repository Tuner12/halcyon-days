// 入口：岛 → 走路 → 进屋 → 出屋。这里只管流程，不管任何游戏的规则。
import { stage, quality, tween, reduced, iris } from './core/stage.js';
import { ease, clamp, hash } from './core/spring.js';
import { Island, CLOUD } from './island/island.js';
import { Walker, CAST } from './island/walker.js';
import * as L from './island/layout.js';
import { kit } from './core/kit.js';
import { walkable, nearest } from './island/walk.js';
import { pathAt, soilAt, shoreAt } from './island/ground.js';
import { PLACES, placeOf } from './places/index.js';
import { me, town, invited, startIn, link, setUrl, store, AS } from './core/me.js';
import * as T from './net/town.js';
import { snd, ambience } from './core/sound.js';
import { root, el, button, icon, bar as Bar, show, hide, toast, copy, board, slider, bubble, bump, sway } from './ui/ui.js';
import * as music from './core/music.js';
import { getVolume, setVolume, soundOn, toggleSound } from '../games/tavern/sound.js';

const $ = (s) => document.querySelector(s), canvas = $('#view'), cover = $('#cover');
const params = new URLSearchParams(location.search);
if (params.get('night')) store.setItem('hd-night', params.get('night'));
let isle, hero, busy = true, here = null, tags = new Map(), mapOn = false;

async function boot() {
  try { stage.init(canvas); } catch { location.replace('old.html' + location.search); return; }
  isle = new Island(); if (params.get('night')) isle.nightWant = +params.get('night');
  await isle.load(); stage.add(isle); setInterval(() => music.setNight(isle.night.t), 2000); music.setNight(isle.nightWant ?? isle.night.t);
  hero = isle.hero = isle.add(new Walker(me.who, ...spot())); hero.turn.set(.3); isle.logic = logic;
  villagers(); const comeIn = startIn && PLACES.find((p) => p.prefix === startIn && p.load) && me.name;
  isle.focus[0].set(hero.x); isle.focus[2].set(hero.z); isle.jump({ x: 2, y: 0, z: 0, dist: 190, pitch: 1.12, yaw: -.5 });
  await stage.renderer.compileAsync?.(isle.scene, isle.cam).catch(() => {}); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  cover.classList.add('off'); setTimeout(() => cover.remove(), 900); hud(); T.joinTown().catch(() => {});
  if (comeIn) { isle.toShot = 0; isle.shotK = 0; return enter(PLACES.find((p) => p.prefix === startIn).id, true); }
  const day = new Date().toDateString(), again = store.getItem('hd-seen') === day; store.setItem('hd-seen', day);
  const down = me.name ? isle.land(again ? 1.15 : 3.3) : isle.fly(portrait(), again ? 1.15 : 3.3);
  const skip = () => { (me.name ? isle.land(.6, ease.out) : isle.fly(portrait(), .6, ease.out)); }; addEventListener('pointerdown', skip, { once: true });
  await down; await isle.moveCam; removeEventListener('pointerdown', skip);
  if (!me.name) await askName(); busy = false; $('.brand').classList.add('on'); $('.bar').classList.add('on'); names(); T.say(true); hero.play('wave'); nudge();
}
const spot = () => { const f = PLACES.find((p) => (p.page || p.id) === params.get('from')); if (f) { const d = isle.doorOf(f.id); return [d.x, d.z]; } const a = hash(me.id.length * 7 + me.id.charCodeAt(3) + me.id.charCodeAt(4) * 3) * 6.28; return nearest(L.spawn[0] + Math.cos(a) * .7, L.spawn[1] + Math.sin(a) * .7); };
const portrait = () => ({ x: hero.x, y: .72, z: hero.z, dist: stage.w < stage.h ? 8.6 : 7.2, pitch: .3, yaw: .18 });

// —— 第一次来：给自己起名、挑长相，就站在码头上挑 ——
function askName() {
  return new Promise((ok) => {
    const inp = el('input'); inp.placeholder = '名字'; inp.maxLength = 10; inp.value = localStorage.getItem('sanren-name') || ''; inp.setAttribute('aria-label', '名字');
    const turn = (d) => { const i = (CAST.indexOf(me.who) + d + 8) % 8; me.who = CAST[i]; reshape(); snd.pop(); };
    const L1 = button('‹', () => turn(-1), 'wood'), R1 = button('›', () => turn(1), 'wood'); L1.setAttribute('aria-label', '上一个'); R1.setAttribute('aria-label', '下一个');
    const done = () => { const v = inp.value.trim(); if (!v) { inp.classList.remove('bad'); inp.offsetWidth; inp.classList.add('bad'); inp.focus(); return; } me.name = v; inp.blur(); hide(box, 300); isle.land(1.1); hero.play('cheer', 1); snd.wave(); names(); T.say(true); ok(); };
    inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') done(); };
    const kids = [el('div', 'turns', L1, R1), inp, button('好', done)]; kids.forEach((k, i) => k.style.setProperty('--i', i)); const box = show(el('div', 'who', ...kids));
  });
}
function reshape() { const o = hero, n = new Walker(me.who, o.x, o.z); n.turn.set(o.turn.x); n.pop.set(.8); n.pop.t = 1; n.pop.w = 14; isle.drop(o); hero = isle.hero = isle.add(n); names(); }

// —— 顶部：名字、去处、邀请、设置 ——
function hud() {
  const b = el('div', 'brand', 'halcyon days'), bar = Bar(icon('sign', '去哪儿', () => (mapOn ? closeMap() : openMap())), icon('letter', '邀请朋友', async () => toast(await copy(link()) ? '链接已复制' : link())), icon('gear', '设置', settings)); root.append(b, bar);
  for (const p of PLACES) { const n = el('i'), t = bubble(el('b', '', el('span', '', p.name, n)), 'place'); t.n = n; t.firstChild.onclick = () => { bump(t.firstChild, .86); closeMap(); walkIn(p.id); }; t.firstChild.setAttribute('role', 'button'); tags.set(p.id, t); root.append(t); }
}
export function settings() {
  const v = board(slider('音乐', music.musicOn() ? music.musicVolume() : 0, (x) => { music.setMusicOn(x > .01); if (x > .01) music.setMusicVolume(x); }), slider('音效', soundOn() ? getVolume() : 0, (x) => { if ((x > .01) !== soundOn()) toggleSound(); setVolume(x); }));
  if (!here) v.firstChild.append(button('换个样子', async () => { v.close(); busy = true; hero.halt(); hero.face(.2); $('.bar').classList.remove('on'); isle.fly(portrait(), .9); await askName(); busy = false; $('.bar').classList.add('on'); }, 'wood'));
}
function openMap() { if (busy) return; mapOn = true; const near = PLACES.map((p) => [p.id, isle.doorOf(p.id)]).sort((a, b) => Math.hypot(a[1].x - hero.x, a[1].z - hero.z) - Math.hypot(b[1].x - hero.x, b[1].z - hero.z)); near.forEach(([id], i) => tags.get(id).style.setProperty('--d', `${.28 + i * .09}s`)); hero.halt(); const a = stage.w / stage.h; isle.fly({ x: .5, y: 0, z: -.5, dist: a > 1.5 ? 88 : a > 1 ? 98 : a > .7 ? 150 : 205, pitch: .98, yaw: 0 }, .95); snd.swoosh(); clouds(0); }
function closeMap() { if (!mapOn) return; mapOn = false; for (const t of tags.values()) t.style.setProperty('--d', '0s'); isle.land(.85); clouds(1); }
function clouds(to) { const a = CLOUD.value; tween(.6, (k) => { CLOUD.value = a + (to - a) * k; }); }

// 第一次来：路牌自己晃几下，走过一次就不再提醒
function nudge(n = 0) { if (n > 4 || store.getItem('hd-walked')) return; setTimeout(() => { if (!busy && !here && !mapOn && !store.getItem('hd-walked')) sway($('.bar .icon')); nudge(n + 1); }, n ? 5000 : 2500); }

// —— 名牌 ——
const nameTags = new Map();
function names() { for (const [k, t] of nameTags) if (k !== me.id && !T.peers.has(k)) { hide(t); nameTags.delete(k); } if (me.name) nameTag(me.id, me.name, hero, 'me'); }
function nameTag(id, name, w, cls = '') { let t = nameTags.get(id); if (!t) { t = bubble(el('b', '', name), 'name ' + cls); nameTags.set(id, t); root.append(t); } t.firstChild.textContent = name; t.w = w; return t; }
const put = (t, [x, y, ok], on) => { on = on && ok && x > -80 && x < stage.w + 80 && y > 0 && y < stage.h + 60; if (on) t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; if (t.vis !== on) { t.vis = on; t.classList.toggle('on', on); } };

// —— 走路：点地面、按住拖着走、方向键；点房子就走到门口进去 ——
const keys = new Set(), DIR = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] }; let hold = null;
addEventListener('keydown', (e) => { if (busy || here || e.target.tagName === 'INPUT') return; if (e.code === 'Escape') return closeMap(); if (DIR[e.code]) { e.preventDefault(); closeMap(); keys.add(e.code); } if ((e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyE') && e.target === canvas) { const p = nearDoor(2.6); if (p) walkIn(p); } });
addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); hold = null; });
canvas.addEventListener('pointerdown', (e) => { ambience(!here); if (busy || here || e.button) return; canvas.focus({ preventScroll: true }); hold = { x: e.clientX, y: e.clientY, at: performance.now(), moved: false }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => { if (!hold) { if (e.pointerType === 'mouse' && isle && !here) canvas.style.cursor = !busy && isle.hit(e.clientX, e.clientY) ? 'pointer' : 'default'; return; } if (Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 14) hold.moved = true; hold.nx = e.clientX; hold.ny = e.clientY; });
canvas.addEventListener('pointerup', (e) => { const h = hold; hold = null; if (!h || busy || here || (h.moved && !mapOn) || performance.now() - h.at > 450) return; const b = isle.hit(e.clientX, e.clientY); if (mapOn) { closeMap(); if (b) walkIn(b); return; } if (b) return walkIn(b); const g = isle.pick(e.clientX, e.clientY); if (g) { const q = nearest(...g); if (Math.hypot(q[0] - g[0], q[1] - g[1]) < 5) { want = null; hero.go(...q); isle.mark(...q); send(q); } } });
addEventListener('wheel', (e) => { if (here || busy) return; isle.zoom.t = clamp(isle.zoom.t * Math.exp(e.deltaY * .0012), .62, 1.7); }, { passive: true });
function input() {
  let x = 0, z = 0; for (const k of keys) { x += DIR[k][0]; z += DIR[k][1]; }
  if (!x && !z && hold && (hold.moved || performance.now() - hold.at > 450) && !mapOn) { const [sx, sy] = isle.screen(hero.x, hero.y.x + .4, hero.z); x = (hold.nx ?? hold.x) - sx; z = ((hold.ny ?? hold.y) - sy) * 1.3; const l = Math.hypot(x, z); if (l < 26) return null; }
  const l = Math.hypot(x, z); return l ? [x / l, z / l] : null;
}
let want = null;
const nearDoor = (r) => PLACES.map((p) => [p.id, isle.doorOf(p.id)]).map(([id, d]) => [id, Math.hypot(d.x - hero.x, d.z - hero.z)]).filter((q) => q[1] < r).sort((a, b) => a[1] - b[1])[0]?.[0];
export function walkIn(id) { if (busy) return; const d = isle.doorOf(id); want = id; hero.go(d.x, d.z, () => { if (want === id) enter(id); }); send([d.x, d.z]); }
function send(to) { Object.assign(T.state, { x: hero.x, z: hero.z, to: to && [+to[0].toFixed(2), +to[1].toFixed(2)], dir: null }); T.say(); }

// —— 朋友 ——
const friends = new Map();
T.events.change = (m, fresh) => {
  let w = friends.get(m.id); if (w && w.who !== m.who) { isle.drop(w); w = null; } if (!w) { w = new Walker(CAST.includes(m.who) ? m.who : 'tom', ...nearest(m.x, m.z)); w.pop.set(.2); w.pop.t = 1; friends.set(m.id, w); if (fresh && !here) snd.wave(); }
  w.info = m; const inside = !!m.in; if (!inside && !w.root.parent) isle.add(w); const far = Math.hypot(w.x - m.x, w.z - m.z); if (far > 7) { w.x = m.x; w.z = m.z; w.y.set(0); w.halt(); }
  if (m.dir) { w.drive = m.dir; w.driveAt = performance.now(); } else { w.drive = null; const g = m.to || (far > .5 ? [m.x, m.z] : null); if (g && Math.hypot(w.x - g[0], w.z - g[1]) > .3) w.go(...g); }
  if (inside && w.root.parent) { const d = isle.doorOf(m.in), off = () => { if (w.info.in && w.root.parent) isle.drop(w); }; if (!fresh && !here && Math.hypot(w.x - d.x, w.z - d.z) < 9) w.go(d.x, d.z, () => { swing(m.in); w.ghost = true; w.go(d.x, d.z); setTimeout(() => { w.ghost = false; off(); }, 350); }); else off(); }
  nameTag(m.id, m.name, w); current?.onPeers?.();
};
T.events.gone = (id) => { const w = friends.get(id); if (w) isle.drop(w); friends.delete(id); names(); current?.onPeers?.(); };
T.events.call = (m) => { if (!T.peers.has(m.id) || !placeOf(m.to)) return; if (here && T.peers.get(m.id).in === here) leave(m.to); };
function swing(id) { const d = isle.doors[id]; d.a.t = 1.75; snd.door(); clearTimeout(d.t); d.t = setTimeout(() => { d.a.t = 0; }, 1100); }

// —— 村民：按钟点走动，不用联网大家看到的也一样 ——
const SPOTS = [[-1.9, 1.2], [-6.6, 4.9], [-2.6, 6.2], [.2, 7], [-7.9, 1.2], [6.6, 10], [11, 9.6], [-9.6, 10.6], [-12.6, 10.4], [-17.8, 8], [2.6, .8], [5, 2.6], [1.6, -8.4], [-3.4, -8.6], [9.4, -7.4], [12, -7.4], [15.6, -.9], [12.8, -4.2], [15.2, 9.6], [16.6, 9.4], [-19.2, .8], [-15.4, -4.6], [-12.4, -8], [20.6, -5.4], [-.4, 16.2], [-2.8, 13.2], [-14.6, 5.6], [-6.4, 12], [18.6, 5.2], [3.4, 8.8]], npcs = [];
function villagers() { CAST.forEach((w, i) => { if (quality.level === 0 && i > 3) return; const n = new Walker(w, ...nearest(...SPOTS[i * 3])); n.i = i; n.slot = -1; n.speed = 1.45; npcs.push(n); isle.add(n); }); }
function village(dt, t) {
  const now = Date.now() / 1000;
  for (const n of npcs) {
    const T0 = 26 + n.i * 3.1, s = Math.floor(now / T0), a = SPOTS[Math.floor(hash(s * 13.7 + n.i * 71) * SPOTS.length)], b = SPOTS[Math.floor(hash((s - 1) * 13.7 + n.i * 71) * SPOTS.length)];
    if (n.slot !== s) { const first = n.slot < 0; n.slot = s; if (first) { const q = nearest(...b); n.x = q[0]; n.z = q[1]; } n.go(...nearest(...a)); if (first) { let left = (now % T0) * n.speed; while (n.path.length && left > 0) { const [px, pz] = n.path[0], d = Math.hypot(px - n.x, pz - n.z); if (d <= left) { n.x = px; n.z = pz; n.path.shift(); left -= d; } else { n.x += (px - n.x) * left / d; n.z += (pz - n.z) * left / d; left = 0; } } n.y.set(0); } }
    const dx = hero.x - n.x, dz = hero.z - n.z, d = Math.hypot(dx, dz); if (d < 2 && !n.path.length) { n.face(Math.atan2(dx, dz)); if (!n.met) { n.met = true; n.play('wave'); } } else if (d > 5) n.met = false;
    n.root.visible = !(n.who === me.who) || true; n.update(dt, t);
  }
}
function logic(dt, t) {
  if (here) return; const i = busy ? null : input(); if (i) { want = null; if (mapOn) closeMap(); }
  hero.speed = hero.path.length > 3 || hero.path.reduce((s, p, k, a) => s + (k ? Math.hypot(p[0] - a[k - 1][0], p[1] - a[k - 1][1]) : Math.hypot(p[0] - hero.x, p[1] - hero.z)), 0) > 7 ? 4.7 : 3.4;
  hero.update(dt, t, i); if (hero.stepped) snd.step(floorKind(hero)); village(dt, t);
  const dir = i ? i.map((q) => +q.toFixed(1)) : null; if (dir || T.state.dir) { Object.assign(T.state, { x: hero.x, z: hero.z, dir, to: dir ? null : T.state.dir ? [+hero.x.toFixed(2), +hero.z.toFixed(2)] : T.state.to }); T.say(); } T.state.x = hero.x; T.state.z = hero.z;
  for (const w of friends.values()) if (w.root.parent) w.update(dt, t, w.drive && performance.now() - w.driveAt < 1500 ? w.drive : null);
  const near = !busy && !mapOn && !hero.path.length ? nearDoor(1.05) : null; if (near && i && want !== near) { const d = isle.doorOf(near); if (i[1] < -.5 && Math.abs(hero.x - d.x) < .6) enter(near); }
  // 名牌：近处的房子才亮，看全岛时都亮
  const spots = [];
  for (const [id, tg] of tags) { const d = isle.doorOf(id), n = T.inside(id).length, far = Math.hypot(d.x - hero.x, d.z - hero.z); const s = n ? n + '人' : ''; if (tg.s !== s) { tg.s = s; tg.n.textContent = s; bump(tg.n, 1.6); } const at = isle.screen(d.b.x, d.b.y + d.top + .15, d.b.z), on = !busy && (mapOn || far < 13); if (on) spots.push([tg, at]); else put(tg, at, false); }
  spots.sort((a, b) => a[1][1] - b[1][1]); spots.forEach(([tg, at], i) => { const w = tg.wide ||= tg.firstChild.offsetWidth; for (const [t2, q] of spots.slice(0, i)) if (Math.abs(q[0] - at[0]) < (w + t2.wide) / 2 + 4 && at[1] - q[1] < 48) at[1] = q[1] + 48; put(tg, at, true); }); if (!spots.length || mapOn !== logic.map) for (const t of tags.values()) t.wide = 0; logic.map = mapOn;
  for (const [id, tg] of nameTags) { const w = tg.w; if (tg.map !== (mapOn && id === me.id)) { tg.map = mapOn && id === me.id; tg.classList.toggle('map', tg.map); } put(tg, isle.screen(w.x, w.y.x + 1.42, w.z), !!w.root.parent && (mapOn ? id === me.id : isle.shotK < .4 && !(id === me.id && !T.peers.size))); }
}
const floorKind = (w) => (w.y.x > .1 && shoreAt(w.x, w.z) < 0 ? 'wood' : pathAt(w.x, w.z) < 0 ? 'stone' : shoreAt(w.x, w.z) < 1.2 ? 'sand' : 'grass');

// —— 进屋：镜头推到门口，门开，人走进去，屋里亮起来 ——
let current = null;
async function enter(id, quick) {
  const p = placeOf(id); if (!p || busy && !quick) return; busy = true; store.setItem('hd-walked', '1'); want = null; keys.clear(); hold = null; const d = isle.doorOf(id), room = p.prefix + town; $('.bar')?.classList.remove('on'); $('.brand')?.classList.remove('on'); for (const n of npcs) if (Math.hypot(n.x - d.dx, n.z - d.dz) < 5.5) n.pop.t = 0;
  const mod = p.load?.(); mod?.catch(() => {}); if (p.load) music.preload(id); Object.assign(T.state, { in: id, to: [+d.x.toFixed(2), +d.z.toFixed(2)], dir: null }); T.say();
  if (!quick) { hero.halt(); hero.face(d.r + Math.PI); swing(id); isle.fly({ x: d.dx, y: d.y + d.h * .52, z: d.dz, dist: 4.4, pitch: .2, yaw: d.r }, 1.05); setTimeout(() => { hero.ghost = true; hero.path = [[d.dx - Math.sin(d.r) * .3, d.dz - Math.cos(d.r) * .3]]; }, 260); await tween(.62, () => {}); isle.fly({ dist: 1.5 }, .8, ease.inOut); await iris.go(1, .62, stage.w / 2, stage.h * .52); }
  else { iris.k = 1; root.classList.add('shut'); }
  if (p.page) { const host = T.hostOf(id); if (!host) store.setItem(`${p.page}-host-${room}`, '1'); const u = new URL(`games/${p.page}/`, location.href); u.searchParams.set('room', room); u.searchParams.set('town', town); if (AS) u.searchParams.set('as', AS); location.href = u.href; return; }
  here = id; setUrl(room); ambience(false); for (const t of [...tags.values(), ...nameTags.values()]) { t.vis = false; t.classList.remove('on'); } isle.visible = false; $('.brand').classList.remove('on');
  try { current = await (await mod).enter({ room, town, place: p, leave, settings, invite: async () => toast(await copy(link()) ? '链接已复制' : link()), others: PLACES.filter((q) => q.id !== id), callAll: (to) => { T.callAll(to); leave(to); } }); } catch (e) { console.error(e); toast('没能进去'); return leave(); }
  await iris.go(0, .75, stage.w / 2, stage.h * .45); busy = false;
}
async function leave(to) {
  if (!here && !iris.k) return; const id = here, d = isle.doorOf(id); busy = true; await iris.go(1, .5, stage.w / 2, stage.h * .45); current?.destroy(); current = null; here = null; setUrl('');
  Object.assign(T.state, { in: '', x: d.x, z: d.z, to: null, dir: null }); isle.visible = true; for (const n of npcs) n.pop.t = 1; hero.ghost = false; hero.halt(); hero.x = d.x; hero.z = d.z; hero.vx = hero.vz = 0; hero.y.set(0); hero.turn.set(d.r); isle.focus[0].set(d.x); isle.focus[2].set(d.z); isle.jump({ x: d.dx, y: d.y + d.h * .55, z: d.dz, dist: 3, pitch: .22, yaw: d.r }); swing(id); snd.door(); music.play('island'); ambience(true);
  T.say(true); iris.go(0, .7, stage.w / 2, stage.h * .5); $('.brand').classList.add('on'); $('.bar').classList.add('on'); await isle.land(1.15); busy = false; if (typeof to === 'string') walkIn(to);
}
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}), { once: true });
addEventListener('contextmenu', (e) => { if (e.target === canvas) e.preventDefault(); });
addEventListener('pointerdown', () => { if (!here) { music.play('island'); ambience(true); } }, { once: true });
window.__hd = { stage, music, get isle() { return isle; }, get hero() { return hero; }, quality, L, T, enter, leave, walkIn, get busy() { return busy; }, get here() { return here; }, get current() { return current; } };
boot().catch((e) => { console.error(e); if (!isle?.ground) location.replace('old.html' + location.search); });
