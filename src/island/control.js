// 在岛上怎么走、怎么看、怎么进屋：手指、鼠标、键盘到这里变成“往哪走”和“镜头多远”。不管联网，不管游戏规则。
import { stage } from '../core/stage.js';
import { Spring, clamp, smooth, lerp } from '../core/spring.js';
import { snd } from '../core/sound.js';
import { store } from '../core/me.js';
import { root, el, bubble, bump } from '../ui/ui.js';
import { PLACES } from '../places/index.js';
import { CLOUD } from './island.js';
import { walkable, nearest, route } from './walk.js';
const DIR = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
const SLOP = { mouse: 5, pen: 8, touch: 10 }, REACH = 56, CORNER = 96, RUN = 4.7, TURNS = [.35, .7, 1.05, 1.35];
// 路越远跑得越快
export const pace = (w) => { let l = 0, x = w.x, z = w.z; for (const p of w.path) { l += Math.hypot(p[0] - x, p[1] - z); [x, z] = p; } return clamp(2.7 + l * .2, 3.2, 5.8); };
// 点到水里、墙里：去最近能站的地方
const ashore = (x, z) => { let q = nearest(x, z); for (let k = .9; k > 0 && !walkable(q[0], q[1]); k -= .1) q = nearest(x * k, z * k); return q; };

// c: { canvas, isle, can() 现在归不归人管, enter(id), send([x, z]) 告诉别人我去哪, friends: Map(id → 小人), npcs: [小人], onPerson(小人, id), count(id) 屋里几个人, sway() 路牌晃一下, onGo() 自己开始走了 }
export function control(c) {
  const { canvas, isle } = c, keys = new Set(), fingers = new Map(), move = [0, 0]; let press = null, pinch = null, want = null, push = 0, side = 1, hot = null, hover = null, rest = 0, dir = 0, idle = 0, hints = 0, lured = false;
  const map = () => isle.over > .5, far = () => isle.zoom.t > isle.far * .45, veiled = () => root.querySelector('.veil.on');

  // —— 走 ——
  function run(x, z, done) { const h = isle.hero; c.onGo?.(); if (!h.go(x, z, done) && Math.hypot(x - h.x, z - h.z) > .1) h.face(Math.atan2(x - h.x, z - h.z)); h.speed = pace(h); isle.mark(x, z); c.send([x, z]); }
  function go(x, z, done) { want = null; run(...ashore(x, z), done); }
  function walkIn(id) { const d = doors.get(id); if (!c.can() || !d || (want === id && isle.hero.path.length)) return; close(); want = id; run(d.x, d.z, () => { if (want === id) c.enter(id); }); }
  // 走到一个人身边，面对面
  function meet(w, done) { const h = isle.hero, dx = h.x - w.x, dz = h.z - w.z, l = Math.hypot(dx, dz) || 1, r = Math.min(l, 1.05); close(); go(w.x + dx / l * r, w.z + dz / l * r, () => { h.face(Math.atan2(w.x - h.x, w.z - h.z)); done?.(); }); }
  function open() { if (!c.can()) return; keys.clear(); press = null; [...tags].sort((a, b) => gap(a.d) - gap(b.d)).forEach((t, i) => t.style.setProperty('--d', `${.1 + i * .07}s`)); isle.whole(true); snd.swoosh(); }
  function close() { if (!far()) return; for (const t of tags) t.style.setProperty('--d', '0s'); isle.whole(false); }
  // 手里的都放下：进屋、弹出对话框之前用
  function stop() { keys.clear(); fingers.clear(); press = pinch = want = null; push = 0; isle.held = false; isle.hero.halt(); isle.hero.speed = 3.4; }
  const gap = (d) => Math.hypot(d.x - isle.hero.x, d.z - isle.hero.z);

  // —— 手指和鼠标：点一下 = 去那儿；按住拖 = 摇杆，俯瞰时 = 挪地图；两指 = 远近 ——
  function down(e, place) {
    if (!c.can() || e.button) return; canvas.focus({ preventScroll: true }); canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 1) { press = { x: e.clientX, y: e.clientY, nx: e.clientX, ny: e.clientY, at: e.timeStamp, vx: 0, vy: 0, place, slop: SLOP[e.pointerType] || 10 }; if (map()) isle.pan(0, 0); }
    else if (fingers.size === 2) { press = null; const [d, x, y] = span(); pinch = { d, z: isle.zoom.x, x, y, v: 0, at: e.timeStamp }; }
  }
  function span() { const [a, b] = fingers.values(); return [Math.max(30, Math.hypot(a.x - b.x, a.y - b.y)), (a.x + b.x) / 2, (a.y + b.y) / 2]; }
  function drag(e) {
    const f = fingers.get(e.pointerId); if (!f) { if (e.pointerType === 'mouse') hover = e; return; } const dx = e.clientX - f.x, dy = e.clientY - f.y, p = press; f.x = e.clientX; f.y = e.clientY;
    if (pinch) { if (fingers.size < 2) return; const [d, x, y] = span(), z = pinch.z + Math.log(pinch.d / d), soft = z < isle.near ? isle.near + (z - isle.near) * .3 : z > isle.far ? isle.far + (z - isle.far) * .3 : z, was = isle.zoom.x; if (map()) isle.pan(x - pinch.x, y - pinch.y); pinch.x = x; pinch.y = y; const dt = Math.max(1, e.timeStamp - pinch.at); pinch.at = e.timeStamp; pinch.v = lerp(pinch.v, (soft - was) / dt, clamp(dt / 50)); isle.zoom.set(soft); isle.at = [x - stage.w / 2, y - stage.h / 2]; if (soft !== was) dir = soft - was; return; }
    if (!p) return; p.nx = e.clientX; p.ny = e.clientY; if (!p.pan && !p.stick) { if (Math.hypot(p.nx - p.x, p.ny - p.y) < p.slop) return; if (map()) p.pan = true; else { p.stick = true; c.onGo?.(); } p.at = e.timeStamp; return; }
    if (p.pan) { isle.pan(dx, dy); const dt = Math.max(1, e.timeStamp - p.at), k = clamp(dt / 45); p.at = e.timeStamp; p.vx = lerp(p.vx, dx / dt * 1000, k); p.vy = lerp(p.vy, dy / dt * 1000, k); }
  }
  function up(e) {
    if (!fingers.delete(e.pointerId)) return; const p = press;
    if (pinch) { if (fingers.size > 1) return; const v = pinch.v; pinch = null; isle.zoomTo(isle.zoom.x + clamp(v * 90, -.35, .35), 7); isle.glide(0, 0); settle(); if (fingers.size && map()) { const [f] = fingers.values(); press = { pan: true, x: f.x, y: f.y, nx: f.x, ny: f.y, at: e.timeStamp, vx: 0, vy: 0 }; } return; }
    press = null; if (!p || !c.can()) { isle.held = false; return; } if (p.pan) { const still = e.timeStamp - p.at > 90; isle.glide(still ? 0 : p.vx, still ? 0 : p.vy); return; } if (isle.held) isle.glide(0, 0); if (p.stick || e.type !== 'pointerup') return;
    tap(e.clientX, e.clientY, p.place, e.pointerType === 'mouse' ? 0 : 9);
  }
  function tap(x, y, place, slack) {
    snd.pick(); if (place) return walkIn(place); const who = person(x, y); if (who) return c.onPerson(...who);
    const id = isle.hit(x, y, slack); if (id) return walkIn(id); go(...isle.pick(x, y));
  }
  function person(x, y) {
    let best = null, bd = 1; const try1 = (w, id) => { if (!w.root.parent || w.pop.x < .5) return; const k = w.root.scale.y, [a, b, ok] = isle.screen(w.x, w.y.x + .6 * k, w.z), h = .72 * k / isle.unit(), d = Math.max(Math.abs(x - a) / Math.max(20, h * .6), Math.abs(y - b) / Math.max(22, h)); if (ok && d < bd) { bd = d; best = [w, id]; } };
    for (const [id, w] of c.friends) try1(w, id); if (!map()) c.npcs.forEach((w, i) => try1(w, 'npc' + i)); return best;
  }
  canvas.addEventListener('pointerdown', (e) => down(e)); canvas.addEventListener('pointermove', drag); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => { hover = null; if (!onTag) hot = null; });
  // 滚轮和触控板；停手时停在半路，就顺着刚才的方向走完
  addEventListener('wheel', (e) => { const t = e.target; if (t !== canvas && !t.closest?.('.place')) return; e.preventDefault(); if (!c.can()) return; const d = clamp(e.deltaY * (e.deltaMode ? 24 : 1), -130, 130) * (e.ctrlKey ? .011 : .0017); if (!d) return; dir = d; isle.zoomTo(isle.zoom.t + d, 9, [e.clientX, e.clientY]); rest = .22; }, { passive: false });
  let g0 = 0; const gesture = (e) => { e.preventDefault(); if (!c.can() || fingers.size) return; if (e.type === 'gesturestart') g0 = isle.zoom.t; else { const z = g0 - Math.log(e.scale); dir = z - isle.zoom.t; isle.zoomTo(z, 14, [e.clientX, e.clientY]); rest = .22; } }; for (const n of ['gesturestart', 'gesturechange']) addEventListener(n, gesture, { passive: false });
  function settle() { const u = isle.zoom.t / isle.far; if (u > .22 && u < .7) isle.zoomTo(isle.far * (dir > 0 ? .72 : .18), 5); }
  addEventListener('keydown', (e) => {
    if (!c.can() || e.target.tagName === 'INPUT' || e.metaKey || e.ctrlKey || veiled()) return; if (e.code === 'Escape') return close();
    if (DIR[e.code]) { e.preventDefault(); if (!e.repeat) { keys.add(e.code); c.onGo?.(); } } else if ((e.code === 'Enter' || e.code === 'Space') && e.target === canvas) { const t = [...tags].sort((a, b) => gap(a.d) - gap(b.d))[0]; if (gap(t.d) < 2.6) walkIn(t.key); }
  });
  addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); fingers.clear(); press = pinch = null; });

  // 每帧：手动往哪走，长度 0–1；没人推就是 null
  function input(dt) {
    let x = 0, z = 0; if (!c.can()) { if (fingers.size || keys.size) stop(); return null; }
    for (const k of keys) { x += DIR[k][0]; z += DIR[k][1]; } let l = Math.hypot(x, z); if (l) { x /= l; z /= l; }
    else if (press?.stick) { const p = press; x = p.nx - p.x; z = p.ny - p.y; l = Math.hypot(x, z); if (l > REACH * 1.5) { const k = 1 - REACH * 1.5 / l; p.x += x * k; p.y += z * k; } if (l > 7) { const k = (.34 + .66 * clamp((l - 7) / (REACH - 7))) / l; x *= k; z *= k; } else l = 0; }
    if (!l) { push = 0; return null; } want = null; if (far()) close(); isle.hero.speed = RUN; move[0] = x; move[1] = z; if (!knock(dt)) steer(); return c.can() ? move : null;
  }
  // 朝着门推一小会儿才算要进；门口两边往中间带一点
  function knock(dt) {
    const h = isle.hero, l = Math.hypot(move[0], move[1]);
    for (const { d, key } of tags) { const dx = h.x - d.x, dz = h.z - d.z, s = Math.sin(d.r), k = Math.cos(d.r), off = dx * k - dz * s; if (dx * dx + dz * dz > 1.7 || Math.abs(off) > .85 || -(move[0] * s + move[1] * k) < .8 * l) continue; push += dt; const q = clamp(off * 1.6, -.7, .7); move[0] -= q * k; move[1] += q * s; if (push > .18 && Math.abs(off) < .55 && dx * s + dz * k < .5) { push = 0; c.enter(key); } return true; }
    push = 0; return false;
  }
  // 前面有东西挡着就贴着绕过去，不顶在上面
  function steer() {
    const h = isle.hero, [x, z] = move, l = Math.hypot(x, z), free = (a, b) => walkable(h.x + a / l * .3, h.z + b / l * .3) && walkable(h.x + a / l * .14, h.z + b / l * .14); if (free(x, z)) return;
    for (const a of TURNS) for (const s of [side, -side]) { const k = Math.cos(a), n = Math.sin(a) * s, u = x * k - z * n, v = x * n + z * k; if (free(u, v)) { side = s; const q = .45 + .55 * k; move[0] = u * q; move[1] = v * q; return; } }
  }

  // —— 房子的名牌：走近了才有，俯瞰时都有；互相让开，不出屏幕 ——
  const tags = new Set(), doors = new Map(), live = []; let onTag = null; const sizes = new ResizeObserver((list) => { for (const q of list) { const t = q.target.parentNode; t.w = q.target.offsetWidth; t.h = q.target.offsetHeight; } });
  for (const p of PLACES) {
    const n = el('i'), t = bubble(el('b', '', el('span', '', p.name, n)), 'place'), b = t.firstChild; doors.set(p.id, t.d = isle.doorOf(p.id)); Object.assign(t, { key: p.id, n, s: '', w: 0, h: 0, ox: new Spring(0, 9), oy: new Spring(0, 9) });
    b.setAttribute('role', 'button'); b.addEventListener('pointerdown', (e) => { bump(b, .88); down(e, p.id); }); b.onclick = () => walkIn(p.id); b.onpointerenter = (e) => { if (e.pointerType === 'mouse') hot = onTag = p.id; }; b.onpointerleave = () => { if (onTag === p.id) hot = onTag = null; }; tags.add(t); root.append(t); sizes.observe(b);
  }
  function labels(dt) {
    const on = c.can(), m = map(), W = stage.w, H = stage.h; live.length = 0;
    for (const t of tags) {
      const d = t.d, g = gap(d), [x, y] = isle.screen(d.b.x, d.b.y + d.top + .12, d.b.z), low = isle.screen(d.dx, d.y, d.dz), seen = x > -30 && x < W + 30 && y < H && low[1] > 40 && (!m || (x > 0 && x < W)); t.x = x; t.y = y;
      const s = on && t.w && seen && (m || g < (t.vis ? 6.4 : 5.4) || hot === t.key || want === t.key); if (s) { t.tx = x; t.ty = y; keep(t, W, H); live.push(t); } else if (t.vis) { t.vis = false; t.classList.remove('on'); }
    }
    for (let k = 0; k < 6; k++) for (let i = 0; i < live.length; i++) for (let j = 0; j < i; j++) { const a = live[i], b = live[j], dx = a.tx - b.tx, dy = a.ty - b.ty, px = (a.w + b.w) / 2 + 8 - Math.abs(dx), py = Math.max(a.h, b.h) + 4 - Math.abs(dy); if (px <= 0 || py <= 0) continue; if (px < py) { const q = px / 2 * (dx < 0 ? -1 : 1); a.tx += q; b.tx -= q; } else { const q = py / 2 * (dy < 0 ? -1 : 1); a.ty += q; b.ty -= q; } keep(a, W, H); keep(b, W, H); }
    if (m) { const h = isle.hero, k = h.root.scale.y, [x, y] = isle.screen(h.x, h.y.x + 1.42 * k, h.z); for (const t of live) { const px = t.w / 2 + 52 - Math.abs(t.tx - x), up = t.ty - (y - 44), down = y + 50 - (t.ty - t.h); if (px > 0 && up > 0 && down > 0) { if (px < Math.min(up, down)) t.tx += t.tx < x ? -px : px; else t.ty += up < down ? -up : down; keep(t, W, H); } } }   // 也让开自己
    for (const t of live) { t.ox.t = t.tx - t.x; t.oy.t = t.ty - t.y; if (!t.vis) { t.ox.set(t.ox.t); t.oy.set(t.oy.t); t.vis = true; t.classList.add('on'); } const s = `translate(${(t.x + t.ox.step(dt)).toFixed(1)}px,${(t.y + t.oy.step(dt)).toFixed(1)}px)`; if (s !== t.at) t.style.transform = t.at = s; }
  }
  const keep = (t, W, H) => { t.tx = clamp(t.tx, t.w / 2 + 8, W - t.w / 2 - 8); t.ty = clamp(t.ty, t.h + (t.tx + t.w / 2 > W - 200 ? 72 : 10), H - (t.tx + t.w / 2 > W - CORNER ? CORNER : 10)); };   // 右上是图标，右下留给表情按钮

  // 摇杆：按下的地方一圈，手指下面一颗
  const knob = el('i'), stick = el('div', 'stick', knob); root.append(stick);
  function pad() { const p = press?.stick && c.can() ? press : null; if (p) { const x = p.nx - p.x, y = p.ny - p.y, k = Math.min(1, 40 / (Math.hypot(x, y) || 1)); const over = Math.min(p.x + 62 - (stage.w - CORNER), p.y + 62 - (stage.h - CORNER)); stick.style.transform = `translate(${(p.x - Math.max(0, over)).toFixed(1)}px,${p.y.toFixed(1)}px)`; knob.style.transform = `translate(${(x * k).toFixed(1)}px,${(y * k).toFixed(1)}px)`; } if (stick.vis !== !!p) { stick.vis = !!p; stick.classList.toggle('on', !!p); } }

  // 第一次来：站着不动，前面的路上就荡起一圈光，一段一段引到最近的门口；路牌隔一会儿晃一下
  function lead(dt) {
    const h = isle.hero, still = c.can() && !press && !pinch && !map() && !h.path.length && !keys.size; idle = still ? idle + dt : 0; if (!still && lured) { lured = false; isle.hint(); } if (!still || idle < 2 || hints < 0) return;
    if (!lured) { if (store.getItem('hd-walked')) { hints = -1; return; } lured = true; const t = [...tags].sort((a, b) => gap(a.d) - gap(b.d))[0]; let left = 2.3, x = h.x, z = h.z; for (const p of route(h.x, h.z, t.d.x, t.d.z)) { const l = Math.hypot(p[0] - x, p[1] - z); if (l > left) { x += (p[0] - x) * left / l; z += (p[1] - z) * left / l; break; } left -= l; [x, z] = p; } isle.hint(x, z); }
    if (idle > 5 + (hints % 3) * 4 && hints < 3) { hints++; c.sway(); }
  }

  let tick = 0, ago = 0; function step(dt) {
    if (rest > 0 && (rest -= dt) <= 0) settle();
    if (c.can()) {
      if (hover && !onTag && !fingers.size && tick++ % 4 === 0) { hot = person(hover.clientX, hover.clientY) ? '*' : isle.hit(hover.clientX, hover.clientY); const s = hot ? 'pointer' : 'default'; if (canvas.s !== s) canvas.style.cursor = canvas.s = s; }
      let id = hot && hot !== '*' ? hot : want; if (!id) for (const t of tags) if (gap(t.d) < 1.7) id = t.key; isle.glow(id || null);
    } else isle.glow(null);
    if ((ago -= dt) < 0) { ago = .3; for (const t of tags) { const n = c.count(t.key), s = n ? n + '人' : ''; if (t.s !== s) { t.s = s; t.n.textContent = s; bump(t.n, 1.6); } } }
    CLOUD.value = 1 - smooth(0, .7, isle.over);
    // 俯瞰时自己和朋友长大，像棋子一样站在图上
    const big = lerp(1, Math.max(1, 54 * isle.unit() / 1.35), isle.over); isle.hero.root.scale.setScalar(big); for (const w of c.friends.values()) w.root.scale.setScalar(big);
    labels(dt); pad(); lead(dt);
  }
  isle.glow(null);
  return { input, step, open, close, stop, walkIn, go, meet, tags, get map() { return map(); }, get want() { return want; }, toggle: () => (far() ? close() : open()) };
}
