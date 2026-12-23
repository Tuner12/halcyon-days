// 入口：岛 → 走路 → 进屋 → 出屋。这里只管流程，不管任何游戏的规则。
import { stage, quality, reduced, wait } from './core/stage.js';
import { ease, hash } from './core/spring.js';
import { Doorway } from './island/doorway.js';
import { Island } from './island/island.js';
import { control } from './island/control.js';
import { Walker, CAST } from './island/walker.js';
import * as L from './island/layout.js';
import { nearest } from './island/walk.js';
import { pathAt, shoreAt } from './island/ground.js';
import { PLACES, placeOf } from './places/index.js';
import { me, town, startIn, startAt, link, setUrl, store, AS } from './core/me.js';
import * as T from './net/town.js';
import * as folk from './island/social.js';
import { snd, ambience } from './core/sound.js';
import { root, el, button, icon, bar as Bar, show, hide, toast, copy, board, slider, sway } from './ui/ui.js';
import * as music from './core/music.js';
import { getVolume, setVolume, soundOn, toggleSound } from '../games/tavern/sound.js';

const $ = (s) => document.querySelector(s), canvas = $('#view'), cover = $('#cover');
const params = new URLSearchParams(location.search);
if (params.get('night')) store.setItem('hd-night', params.get('night'));
let isle, hero, ctl, door, busy = true, here = null;

async function boot() {
  try { stage.init(canvas); } catch { sessionStorage.setItem('hd-again', '1'); location.replace('old.html' + location.search); return; }
  isle = new Island(); if (params.get('night')) isle.nightWant = +params.get('night'); await isle.lay();
  // 地和海一好就开幕，镜头在高处慢慢靠近；从链接直接进屋的，就停在那间屋门前
  const comeIn = me.name && asked(), b = comeIn && L.buildings.find((q) => q.id === comeIn.id), day = new Date().toDateString(), again = store.getItem('hd-seen') === day; store.setItem('hd-seen', day);
  if (b) { p0(b.x + Math.sin(b.r) * 2, b.z + Math.cos(b.r) * 2); isle.jump({ x: b.x, y: .8, z: b.z, dist: 19, pitch: .46, yaw: b.r + .16 }); isle.fly({ dist: 14, pitch: .36, yaw: b.r }, 5, ease.out); } else { isle.jump({ x: 2, y: 0, z: 0, dist: 190, pitch: 1.12, yaw: -.5 }); isle.fly({ dist: 118, pitch: 1.02, yaw: -.3 }, 7, ease.out); }
  stage.add(isle); requestAnimationFrame(() => { cover.classList.add('off'); setTimeout(() => cover.remove(), 700); }); if (b) near(b.id); await isle.load();
  setInterval(() => music.setNight(isle.night.t), 2000); music.setNight(isle.nightWant ?? isle.night.t); door = new Doorway(isle);
  hero = isle.hero = isle.add(new Walker(me.who, ...(b ? (({ x, z }) => [x, z])(isle.doorOf(b.id)) : spot()))); hero.turn.set(.3); villagers();
  ctl = control({ canvas, isle, can: () => !busy && !here, enter, send, friends: folk.friends, who: folk.hit, onPerson: folk.greet, onGo: folk.close, count: (id) => T.inside(id).length, sway: () => sway($('.bar .icon')) }); isle.logic = logic; isle.after = after; p0(hero.x, hero.z);
  hud(); folk.init({ isle, npcs, hero: () => hero, free: () => !busy && !here && !ctl.map, map: () => ctl.map, here: () => here, walkIn, go: (x, z, done) => { ctl.close(); ctl.go(x, z, done); }, swing, onPeers: () => current?.onPeers?.() }); T.joinTown().catch(() => {});
  if (comeIn) { hero.turn.set(isle.doorOf(b.id).r); hero.play('wave'); await near(b.id); return enter(b.id, true); }
  // 飞下来的路上就能走：点一下，人往那儿去，镜头快些落地
  const down = me.name ? isle.land(again ? 1.3 : 2.4) : isle.fly(portrait(), again ? 1.3 : 2.4), skip = () => { me.name ? isle.land(.6, ease.out) : isle.fly(portrait(), .6, ease.out); }; addEventListener('pointerdown', skip, { once: true });
  if (me.name) { busy = false; $('.bar').classList.add('on'); } await down; await isle.moveCam; removeEventListener('pointerdown', skip);
  if (!me.name) { await askName(); busy = false; $('.bar').classList.add('on'); } if (here || busy) return; folk.ready(true); folk.names(); T.say(true); if (!hero.path.length) hero.play('wave'); const to = asked(); if (to) walkIn(to.id);
}
const p0 = (x, z) => { isle.focus[0].set(x); isle.focus[2].set(z); };
const asked = () => PLACES.find((p) => p.id === startAt || p.prefix === startIn);   // 链接指到哪间屋
const spot = () => { const f = PLACES.find((p) => p.id === params.get('from')); if (f) { const d = isle.doorOf(f.id); return [d.x, d.z]; } const a = hash(me.id.length * 7 + me.id.charCodeAt(3) + me.id.charCodeAt(4) * 3) * 6.28; return nearest(L.spawn[0] + Math.cos(a) * .7, L.spawn[1] + Math.sin(a) * .7); };
const portrait = () => ({ x: hero.x, y: .72, z: hero.z, dist: stage.w < stage.h ? 8.6 : 7.2, pitch: .3, yaw: .18 });

// —— 第一次来：给自己起名、挑长相，就站在码头上挑 ——
function askName() {
  return new Promise((ok) => {
    const inp = el('input'); inp.placeholder = '名字'; inp.maxLength = 10; inp.value = localStorage.getItem('sanren-name') || ''; inp.setAttribute('aria-label', '名字');
    const turn = (d) => { const i = (CAST.indexOf(me.who) + d + 8) % 8; me.who = CAST[i]; reshape(); snd.pop(); };
    const L1 = button('‹', () => turn(-1), 'wood'), R1 = button('›', () => turn(1), 'wood'); L1.setAttribute('aria-label', '上一个'); R1.setAttribute('aria-label', '下一个');
    const done = () => { const v = inp.value.trim(); if (!v) { inp.classList.remove('bad'); inp.offsetWidth; inp.classList.add('bad'); inp.focus(); return; } me.name = v; inp.blur(); hide(box, 300); isle.land(1.1); hero.play('cheer', 1); snd.wave(); folk.names(); T.say(true); ok(); };
    inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') done(); };
    const kids = [el('div', 'turns', L1, R1), inp, button('好', done)]; kids.forEach((k, i) => k.style.setProperty('--i', i)); const box = show(el('div', 'who', ...kids));
  });
}
function reshape() { const o = hero, n = new Walker(me.who, o.x, o.z); n.turn.set(o.turn.x); n.pop.set(.8); n.pop.t = 1; n.pop.w = 14; isle.drop(o); hero = isle.hero = isle.add(n); folk.names(); }

// —— 顶部：名字、去处、邀请、设置 ——
function hud() {
  const bar = Bar(icon('sign', '去哪儿', () => ctl.toggle()), icon('letter', '邀请朋友', async () => toast(await copy(link()) ? '链接已复制' : link())), icon('gear', '设置', settings)); root.append(bar);
}
export function settings() {
  const v = board(slider('音乐', music.musicOn() ? music.musicVolume() : 0, (x) => { music.setMusicOn(x > .01); if (x > .01) music.setMusicVolume(x); }), slider('音效', soundOn() ? getVolume() : 0, (x) => { if ((x > .01) !== soundOn()) toggleSound(); setVolume(x); }));
  if (!here) v.firstChild.append(button('换个样子', async () => { v.close(); ctl.stop(); ctl.close(); busy = true; hero.face(.2); $('.bar').classList.remove('on'); isle.fly(portrait(), .9); await askName(); busy = false; $('.bar').classList.add('on'); }, 'wood'));
}

// —— 走路、镜头、点选都在 island/control.js；这里只把“我去哪”告诉朋友 ——
canvas.addEventListener('pointerdown', () => ambience(!here));
export const walkIn = (id) => ctl.walkIn(id);
function send(to) { Object.assign(T.state, { x: hero.x, z: hero.z, to: to && [+to[0].toFixed(2), +to[1].toFixed(2)], dir: null }); T.say(); }

// —— 朋友 ——
T.events.call = (m) => { if (!T.peers.has(m.id) || !placeOf(m.to)) return; if (m.at && m.at === T.state.in) leave(m.to); };
function swing(id, hold) { const d = isle.doors[id]; clearTimeout(d.t); if (hold === false) { d.a.t = 0; return; } if (d.a.t < 1) snd.door(); d.a.t = 1.75; if (!hold) d.t = setTimeout(() => { d.a.t = 0; }, 1100); }

// —— 村民：按钟点走动，不用联网大家看到的也一样 ——
const SPOTS = [[-1.9, 1.2], [-6.6, 4.9], [-2.6, 6.2], [.2, 7], [-7.9, 1.2], [6.6, 10], [11, 9.6], [-9.6, 10.6], [-12.6, 10.4], [-17.8, 8], [2.6, .8], [5, 2.6], [1.6, -8.4], [-3.4, -8.6], [9.4, -7.4], [12, -7.4], [15.6, -.9], [12.8, -4.2], [15.2, 9.6], [16.6, 9.4], [-19.2, .8], [-15.4, -4.6], [-12.4, -8], [20.6, -5.4], [-.4, 16.2], [-2.8, 13.2], [-14.6, 5.6], [-6.4, 12], [18.6, 5.2], [3.4, 8.8]], npcs = [];
function villagers() { CAST.forEach((w, i) => { if (quality.level === 0 && i > 3) return; const n = new Walker(w, ...nearest(...SPOTS[i * 3])); n.i = i; n.slot = -1; n.speed = 1.45; npcs.push(n); isle.add(n); }); }
function village(dt, t) {
  const now = Date.now() / 1000;
  for (const n of npcs) {
    const T0 = 26 + n.i * 3.1, s = Math.floor(now / T0), a = SPOTS[Math.floor(hash(s * 13.7 + n.i * 71) * SPOTS.length)], b = SPOTS[Math.floor(hash((s - 1) * 13.7 + n.i * 71) * SPOTS.length)];
    if (n.stay > performance.now()) { n.update(dt, t); continue; } if (n.slot !== s || n.stay) { n.stay = 0; const first = n.slot < 0; n.slot = s; if (first) { const q = nearest(...b); n.x = q[0]; n.z = q[1]; } n.go(...nearest(...a)); if (first) { let left = (now % T0) * n.speed; while (n.path.length && left > 0) { const [px, pz] = n.path[0], d = Math.hypot(px - n.x, pz - n.z); if (d <= left) { n.x = px; n.z = pz; n.path.shift(); left -= d; } else { n.x += (px - n.x) * left / d; n.z += (pz - n.z) * left / d; left = 0; } } n.y.set(0); } }
    const dx = hero.x - n.x, dz = hero.z - n.z, d = Math.hypot(dx, dz); if (d < 2 && !n.path.length) { n.face(Math.atan2(dx, dz)); if (!n.met) { n.met = true; n.play('wave'); } } else if (d > 5) n.met = false;
    n.root.visible = !(n.who === me.who) || true; n.update(dt, t);
  }
}
let soon = 0;
function logic(dt, t) {
  if (here) return; const i = ctl.input(dt);
  hero.update(dt, t, i); if (hero.stepped) snd.step(floorKind(hero)); village(dt, t);
  const dir = i ? i.map((q) => +(q * hero.speed / 3.1).toFixed(1)) : null; if (dir || T.state.dir) { Object.assign(T.state, { x: hero.x, z: hero.z, dir, to: dir ? null : T.state.dir ? [+hero.x.toFixed(2), +hero.z.toFixed(2)] : T.state.to }); T.say(); } T.state.x = hero.x; T.state.z = hero.z;
  if (t > soon) { soon = t + .4; for (const p of PLACES) { const d = isle.doorOf(p.id); if (Math.hypot(d.x - hero.x, d.z - hero.z) < 7 && !busy) near(p.id); } }
  folk.walk(dt, t); if (T.state.sit && !hero.sit) { T.state.sit = false; T.say(); }
}
// 镜头动完再摆名字，字和人一帧都不错开
function after(dt) { if (here) return; ctl.step(dt); folk.update(); }
const floorKind = (w) => (w.y.x > .1 && shoreAt(w.x, w.z) < 0 ? 'wood' : pathAt(w.x, w.z) < 0 ? 'stone' : shoreAt(w.x, w.z) < 1.2 ? 'sand' : 'grass');

// —— 进屋：门开，门洞里就是屋里，镜头跟着人穿过去；出屋倒着来（见 island/doorway.js）——
let current = null;
// 离哪扇门近就先把哪家布置好，等走到门口，里面已经亮着了
const near = (id) => placeOf(id).load().then((m) => m.ready()).catch(() => {});
async function enter(id, direct) {
  const p = placeOf(id); if (!p || busy && !direct) return; busy = true; store.setItem('hd-walked', '1'); ctl.stop(); ctl.close(); const d = isle.doorOf(id), room = p.prefix + town; $('.bar')?.classList.remove('on'); root.classList.add('shut'); for (const n of npcs) if (Math.hypot(n.x - d.dx, n.z - d.dz) < 5.5) n.pop.t = 0;
  music.preload(id); Object.assign(T.state, { in: id, to: [+d.x.toFixed(2), +d.z.toFixed(2)], dir: null }); T.say(); hero.halt(); hero.face(d.r + Math.PI); swing(id, true); hero.ghost = true; hero.speed = 3; hero.path = [[d.dx - Math.sin(d.r) * 1.1, d.dz - Math.cos(d.r) * 1.1]];
  const sit = () => p.load().then((m) => m.enter({ room, town, place: p, leave, settings, invite: async () => toast(await copy(link()) ? '链接已复制' : link()), others: PLACES.filter((q) => q.id !== id), callAll: (to) => { T.callAll(to); leave(to); } })).then((r) => { current = r; });
  try { door.at(id); if (reduced()) { await sit(); isle.fade(); } else await door.in(near(id).then(sit)); } catch (e) { console.error(e); toast('没能进去'); here = id; busy = door.live = false; return leave(); }
  here = id; setUrl(id); ambience(false); for (const t of ctl.tags) { t.vis = false; t.classList.remove('on'); } folk.dark(); folk.ready(false); isle.visible = false; door.open(false); stage.view(2); root.classList.remove('shut'); swing(id, false); busy = false;
}
async function leave(to) {
  if (busy) return T.state.in && wait(.15).then(() => leave(to)); if (!here) return; const id = here, d = isle.doorOf(id), still = reduced(), was = current; busy = true; root.classList.add('shut'); snd.door(); if (!still && was) await was.scene.back();
  current = here = null; setUrl(''); Object.assign(T.state, { in: '', x: d.x, z: d.z, to: null, dir: null }); T.say(true);
  isle.visible = true; for (const n of npcs) n.pop.t = 1; hero.halt(); hero.x = d.dx - Math.sin(d.r) * .7; hero.z = d.dz - Math.cos(d.r) * .7; hero.vx = hero.vz = 0; hero.y.set(0); hero.turn.set(d.r); hero.ghost = true; hero.speed = 2.6; isle.focus[0].set(d.x); isle.focus[2].set(d.z);
  music.play('island'); ambience(true); door.at(id); if (!still && was) door.out(); else door.open(false); isle.doors[id].a.set(1.75); swing(id, true); const back = isle.land(1.25);
  await wait(still ? 0 : .42); hero.path = [[d.x, d.z]]; await wait(still ? 0 : .34); swing(id, false); await wait(still ? 0 : .3); hero.ghost = false; door.open(false); was?.destroy(); root.classList.remove('shut'); $('.bar').classList.add('on'); folk.ready(true); busy = false; if (typeof to === 'string') return walkIn(to); await back; hero.speed = 3.4;
}
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}), { once: true });
addEventListener('contextmenu', (e) => { if (e.target === canvas) e.preventDefault(); });
addEventListener('pointerdown', () => { if (!here) { music.play('island'); ambience(true); } }, { once: true });
window.__hd = { link, folk, npcs, get ctl() { return ctl; }, stage, music, get isle() { return isle; }, get hero() { return hero; }, quality, L, T, enter, leave, walkIn, get busy() { return busy; }, get here() { return here; }, get current() { return current; } };
// 有没有更新的版本：刚打开时和切回来时看一眼，在岛上就换过去，在屋里不打扰
const ver = new URL(import.meta.url).searchParams.get('v') || '';
async function fresh() {
  const t = await fetch('index.html', { cache: 'no-store' }).then((r) => (r.ok ? r.text() : '')).catch(() => ''), v = /app\.js\?v=(\d+)/.exec(t)?.[1];
  if (!v || !(v > ver) || here || T.state.in || $('.who') || sessionStorage.getItem('hd-new') === v) return; sessionStorage.setItem('hd-new', v); location.reload();
}
if (ver) { fresh(); addEventListener('visibilitychange', () => { if (!document.hidden && !busy) fresh(); }); }
navigator.serviceWorker?.addEventListener('message', (e) => { if (e.data === 'hi') e.source.postMessage('here'); });
// 没开起来：多半是网断了一下，先自己重来一次，还不行才用旧版
boot().then(() => isle && sessionStorage.removeItem('hd-again')).catch((e) => { console.error(e); if (isle?.ground) return; if (sessionStorage.getItem('hd-again')) return location.replace('old.html' + location.search); sessionStorage.setItem('hd-again', '1'); setTimeout(() => location.reload(), 800); });
