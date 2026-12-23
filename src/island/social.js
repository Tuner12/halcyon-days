// 岛上的人和人：头顶名字、朋友在哪、点人打招呼、表情、说话。走路和镜头不归这里管。
import { Walker, CAST } from './walker.js';
import { nearest } from './walk.js';
import { me } from '../core/me.js';
import { stage } from '../core/stage.js';
import { clamp } from '../core/spring.js';
import { snd } from '../core/sound.js';
import { root, el, img, icon, bubble, show, hide, fly, toast } from '../ui/ui.js';
import { PLACES, placeOf } from '../places/index.js';
import * as T from '../net/town.js';
const NAMES = { maggie: '玛姬', tom: '老汤', jorn: '约恩', bard: '阿提', karl: '卡尔', monk: '本笃', knight: '罗兰', scholar: '小砚' };
const LINES = ['来一局吗', '今天风真舒服', '一起走走', '我刚赢了一把', '浪好大', '好香，谁在做饭', '晚上有篝火', '你来啦'];
// 动作：[图标, 名字, 身体怎么动, 秒]；数字键 1–5 也行
export const MOVES = { wave: ['i-wave', '挥手', 'wave', 1.8], heart: ['i-heart', '爱心', 'heart', 1.8], dance: ['spell-star', '跳舞', 'dance', 4.2], mug: ['i-mug', '干杯', 'mug', 1.9], sit: ['i-stool', '坐下', null, 0] };
export const friends = new Map(), tags = new Map(); let C, wheel = null, box = null, open = false;

// c: { isle, hero(), npcs, free() 现在能不能互动, map() 是不是在看全岛, here() 在哪间屋, walkIn(id), go(x, z, done), swing(id), onPeers() }
export function init(c) {
  C = c; box = icon('smile', '打招呼', () => toggle()); box.classList.add('chat'); root.append(box);
  T.events.change = change; T.events.gone = gone; T.events.emote = (m) => { const w = friends.get(m.id); if (!w || C.here()) return; const mineToo = m.to === me.id; feel(w, m.id, m.k, m.text, mineToo ? C.hero() : friends.get(m.to)); if (mineToo) answer(w, m); };
  addEventListener('keydown', (e) => { if (e.target.tagName === 'INPUT' || !C.free() || e.metaKey || e.ctrlKey) return; const k = Object.keys(MOVES)[+e.key - 1]; if (k) { close(); emote(k); } else if (e.code === 'KeyT') { e.preventDefault(); toggle(true); wheel?.inp.focus(); } });
}
let up = false; export const ready = (on) => { up = on; box?.classList.toggle('on', on); };

// —— 头顶名字 ——
function tag(id, name, w, cls = '') {
  let t = tags.get(id); if (!t) { t = bubble(el('b', '', el('span')), 'name ' + cls); t.onclick = () => t.edge && find(id); tags.set(id, t); root.append(t); }
  if (t.text !== name) { t.text = name; t.firstChild.firstChild.textContent = name; t.wide = 0; } t.w = w; return t;
}
export function names() { if (!C) return; for (const [k, t] of tags) if (k !== me.id && !k.startsWith('npc') && !friends.has(k)) { hide(t); tags.delete(k); } if (me.name) tag(me.id, me.name, C.hero(), 'me'); }
export function dark() { for (const t of [...tags.values(), ...says]) { t.vis = false; t.classList.remove('on'); } close(); }
const put = (t, x, y, on) => { if (on) { const s = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; if (t.at !== s) t.style.transform = t.at = s; } if (t.vis !== on) { t.vis = on; t.classList.toggle('on', on); } };
const list = []; export function update() {
  box?.classList.toggle('on', up && !C.map());
  if (!C) return;
  const map = C.map(), shown = C.free() || map, W = stage.w, H = stage.h; list.length = 0;
  let near = null, nd = 2.8; for (const n of C.npcs) { const h = C.hero(), d = Math.hypot(n.x - h.x, n.z - h.z); if (d < nd && n.pop.x > .5) { nd = d; near = n; } } if (near) tag('npc', NAMES[near.who], near, 'npc');
  for (const [id, t] of tags) {
    const w = t.w, self = id === me.id, npc = id === 'npc', f = friends.get(id), house = f?.info.in && placeOf(f.info.in) ? C.isle.doorOf(f.info.in) : null;
    if (!shown || (open && !(f && t.out)) || (npc && (!near || map)) || (f && !house && !w.root.parent)) { put(t, 0, 0, false); continue; }
    let [x, y, ok] = house ? C.isle.screen(house.dx, house.y + house.h * .9, house.dz) : C.isle.screen(w.x, w.y.x + (w.sitK?.x > .5 ? 1.2 : 1.42) * w.root.scale.y, w.z);
    // 朋友走出画面：名字停在屏幕边上，带个箭头，点它就去找
    const out = f && (x < 34 || x > W - 34 || y < 64 || y > H - 20 || !ok), edge = !!f && (out || !!house); if (t.edge !== edge) { t.edge = edge; t.classList.toggle('edge', edge); t.wide = 0; }
    if (out) { const dx = (ok ? 1 : -1) * (x - W / 2), dy = (ok ? 1 : -1) * (y - H / 2), k = Math.min((W / 2 - 58) / Math.max(1, Math.abs(dx)), (H / 2 - 84) / Math.max(1, Math.abs(dy))); x = W / 2 + dx * k; y = H / 2 + dy * k + 16; const a = `${Math.atan2(dy, dx).toFixed(2)}rad`; if (t.a !== a) t.style.setProperty('--a', t.a = a); }
    if (t.out !== !!out) { t.out = !!out; t.classList.toggle('out', t.out); } const big = map && self; if (t.big !== big) { t.big = big; t.classList.toggle('map', big); t.wide = 0; }
    t.wide ||= t.firstChild.offsetWidth; t.x = x; t.y = y; if (!edge && !self && !ok) put(t, 0, 0, false); else list.push(t);
  }
  list.sort((a, b) => b.y - a.y); for (let i = 0; i < list.length; i++) { const t = list[i]; for (let j = 0; j < i; j++) { const o = list[j]; if (Math.abs(o.x - t.x) < (o.wide + t.wide) / 2 + 4 && o.y - t.y < 30) t.y = o.y - 30; } put(t, t.x, t.y, true); }
  for (const s of says) { const w = s.w, on = shown && !map && !open && !!w.root.parent, [x, y] = C.isle.screen(w.x, w.y.x + 1.46, w.z); put(s, clamp(x, 80, W - 80), Math.max(120, y - 28), on); }
  if (wheel) { const h = C.hero(), [x, y] = C.isle.screen(h.x, h.y.x + .7, h.z); put(wheel, clamp(x, 132, W - 132), clamp(y, 170, H - 120), true); if (!C.free()) close(); }
}

// —— 朋友：走动、进出屋 ——
function change(m, fresh) {
  const isle = C.isle; let w = friends.get(m.id); if (w && w.who !== m.who) { isle.drop(w); w = null; }
  if (!w) { w = new Walker(CAST.includes(m.who) ? m.who : 'tom', ...nearest(m.x, m.z)); w.pop.set(.2); w.pop.t = 1; friends.set(m.id, w); if (fresh && T.settled() && !C.here()) { snd.wave(); toast(`${String(m.name).slice(0, 10)}来了`); w.play('wave'); } }
  const was = w.info; w.info = m; const inside = !!m.in; if (!inside && !w.root.parent) isle.add(w); const far = Math.hypot(w.x - m.x, w.z - m.z); if (far > 7) { w.x = m.x; w.z = m.z; w.y.set(0); w.halt(); }
  if (m.dir) { w.drive = m.dir; w.driveAt = performance.now(); } else { w.drive = null; const g = m.to || (far > .5 ? [m.x, m.z] : null); if (g && Math.hypot(w.x - g[0], w.z - g[1]) > .3) w.go(...g); }
  if (!!was?.sit !== !!m.sit) w.sit = !!m.sit;
  if (inside && w.root.parent) { const d = isle.doorOf(m.in), off = () => { if (w.info.in && w.root.parent) isle.drop(w); }; if (!fresh && !C.here() && Math.hypot(w.x - d.x, w.z - d.z) < 9) w.go(d.x, d.z, () => { C.swing(m.in); w.ghost = true; w.go(d.x, d.z); setTimeout(() => { w.ghost = false; off(); }, 350); }); else off(); }
  tag(m.id, String(m.name || '').slice(0, 10), w); C.onPeers();
}
function gone(id) { const w = friends.get(id); if (w) C.isle.drop(w); friends.delete(id); names(); C.onPeers(); }
export function walk(dt, t) { const now = performance.now(); for (const w of friends.values()) if (w.root.parent) w.update(dt, t, w.drive && now - w.driveAt < 1500 ? w.drive : null); }
// 去找朋友：他在屋里就进那间屋，直接坐到一桌
export function find(id) { const w = friends.get(id); if (!w || !C.free() && !C.map()) return; if (w.info.in) return C.walkIn(w.info.in); greet(w, id); }

// —— 点到谁 ——
export function hit(px, py) {
  let best = null, bd = 1; const test = (w, id) => { if (!w.root.parent || w.pop.x < .5) return; const k = w.root.scale.y, [x, y] = C.isle.screen(w.x, w.y.x + .62 * k, w.z), [, y2] = C.isle.screen(w.x, w.y.x + 1.3 * k, w.z), h = Math.max(24, y - y2), d = Math.hypot((px - x) / (h * .72), (py - y) / h); if (d < bd) { bd = d; best = [w, id]; } };
  for (const [id, w] of friends) test(w, id); for (const n of C.npcs) test(n, 'npc'); test(C.hero(), me.id); return best;
}
// 走到他面前，两个人对着，挥挥手
export function greet(w, id) {
  if (id === me.id) return toggle(true); close(); const h = C.hero(), a = Math.atan2(h.x - w.x, h.z - w.z), npc = id === 'npc'; if (npc) { w.halt(); w.stay = performance.now() + 6000; w.face(a); }
  const meet = () => { const q = Math.atan2(w.x - h.x, w.z - h.z); h.face(q); if (npc) { w.face(q + Math.PI); w.stay = performance.now() + 4200; h.play('wave', 1.4); snd.wave(); const k = ['wave', 'heart', 'mug', 'dance'][Math.floor(Math.random() * 4)]; setTimeout(() => { feel(w, 'npc', k, Math.random() < .6 ? LINES[Math.floor(Math.random() * LINES.length)] : ''); }, 480); } else emote('wave', id); };
  if (Math.hypot(h.x - w.x, h.z - w.z) < 1.5) return meet(); C.go(...nearest(w.x + Math.sin(a) * 1.05, w.z + Math.cos(a) * 1.05), meet);
}
// 朋友跟我打招呼：转过去看他；几秒里我也对他挥过手，就一起跳起来
let last = { id: '', at: 0 };
function answer(w, m) { const h = C.hero(); if (!h.path.length) h.face(Math.atan2(w.x - h.x, w.z - h.z)); if (m.k === 'wave' && last.id === m.id && performance.now() - last.at < 9000) { last.at = 0; both(w); } else if (m.k === 'wave') last.back = m.id, last.backAt = performance.now(); }
function both(w) { const h = C.hero(); setTimeout(() => { for (const q of [h, w]) q.play('cheer', 1.5); const [x, y] = C.isle.screen((h.x + w.x) / 2, 1.3, (h.z + w.z) / 2); for (let i = 0; i < 7; i++) fly('spell-star', [x, y], [x + Math.cos(i * .9) * 90, y - 40 + Math.sin(i * .9) * 60], { size: 26, dur: 760, delay: i * 25, lift: 60, to: .2, spin: 200 }); snd.wave(); }, 500); }
export function emote(k, to = '', text = '') {
  const h = C.hero(), w = to && friends.get(to); if (k === 'sit') { h.halt(); h.sit = !h.sit; T.state.sit = h.sit; snd.pop(); return T.say(true); }
  feel(h, me.id, k, text, w); T.emote(k, to, text); if (k === 'wave' && to) { if (last.back === to && performance.now() - last.backAt < 9000) { last.backAt = 0; both(w); } else last = { ...last, id: to, at: performance.now() }; }
}

// —— 头上冒出来的：图标或一句话 ——
const says = new Set();
function feel(w, id, k, text, to) {
  if (!w?.root.parent) return; const M = MOVES[k]; if (M?.[2]) w.play(M[2], M[3]); for (const s of says) if (s.w === w) off(s);
  const s = bubble(text ? el('b', '', String(text).slice(0, 40)) : el('b', '', img(M ? M[0] : 'i-smile')), text ? 'say talk' : 'feel'); s.w = w; says.add(s); root.append(s); s.offsetWidth; snd.pop(); s.t = setTimeout(() => off(s), text ? 2600 + text.length * 130 : 1900);
  if (k === 'heart' && to?.root.parent) { const a = C.isle.screen(w.x, 1.2, w.z), b = C.isle.screen(to.x, 1.2, to.z); for (let i = 0; i < 3; i++) fly('i-heart', a, b, { size: 30, delay: 250 + i * 130, dur: 700 }); }
}
const off = (s) => { clearTimeout(s.t); says.delete(s); hide(s, 260); };

// —— 动作盘：围着自己展开，下面能说句话 ——
function toggle(on = !open) {
  if (on === open) return; if (!on) return close(); if (!C.free()) return; open = true; const inp = el('input'); inp.maxLength = 40; inp.placeholder = '说句话'; inp.setAttribute('aria-label', '说句话'); inp.enterKeyHint = 'send';
  inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') return close(); if (e.key !== 'Enter' || e.isComposing) return; const v = inp.value.trim(); if (v) emote('talk', '', v); close(); };
  const ks = Object.keys(MOVES), ring = ks.map((k, i) => { const b = icon('smile', MOVES[k][1], () => { close(); emote(k); }), a = (-90 + (i - (ks.length - 1) / 2) * 42) * Math.PI / 180; b.firstChild.src = img(MOVES[k][0]).src; b.style.setProperty('--x', `${Math.cos(a) * 112}px`); b.style.setProperty('--y', `${Math.sin(a) * 112}px`); b.style.setProperty('--i', i); return b; });
  wheel = el('div', 'wheel', ...ring); wheel.inp = inp; root.append(wheel); update(); wheel.talk = show(el('div', 'talkbox', inp));
}
export function close() { if (!open) return; open = false; wheel.inp.blur(); hide(wheel.talk, 260); hide(wheel, 260); wheel = null; }
