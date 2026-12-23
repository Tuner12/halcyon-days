// 加注：按住那摞筹码往上拖，一格一枚；旁边三个快捷。没有面板。数字就写在筹码上头。
import { root, el } from '../../ui/ui.js';
import { stage } from '../../core/stage.js';
import { Bounce, clamp } from '../../core/spring.js';
import { VAL, RC, TH } from './chips.js';
import { sfx } from './sound.js';
const NICE = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8];
// 从最少到全下，中间全是整数，越往上跨得越大
export function ladder(lo, hi, unit) { if (hi <= lo) return [hi]; const out = [lo]; for (let m = unit; m < hi; m *= 10) for (const n of NICE) { const x = Math.round(n * m); if (x % unit === 0 && x > out.at(-1) * 1.09 && x < hi * .96) out.push(x); } out.push(hi); return out; }
export class Raise {
  constructor(S, onChange) {
    this.S = S; this.onChange = onChange; this.on = false; this.i = -1; this.value = 0; this.num = el('b', 'n'); this.grip = el('div', 'grip', this.num); this.grip.setAttribute('role', 'slider'); this.grip.setAttribute('aria-label', '加注'); this.grip.tabIndex = 0;
    this.quick = ['全下', '满池', '半池'].map((t, k) => { const b = el('button', 'q', t); b.type = 'button'; b.onclick = () => this.jump(k); return b; }); this.box = el('div', 'holdem raise', el('div', 'qs', ...this.quick), this.grip); root.append(this.box);
    let g = null; const G = this.grip; G.onpointerdown = (e) => { if (!this.on || this.sent) return; G.setPointerCapture(e.pointerId); g = { y: e.clientY, i: this.i, moved: false, step: clamp((e.clientY - 70) / this.steps.length, 9, 20) }; this.box.classList.add('grab'); };
    G.onpointermove = (e) => { if (!g) return; const d = g.y - e.clientY; if (Math.abs(d) > 5) g.moved = true; if (g.moved) this.set(clamp(g.i + Math.round(d / g.step), -1, this.steps.length - 1)); }; G.onpointerup = G.onpointercancel = (e) => { if (!g) return; this.box.classList.remove('grab'); if (!g.moved && e.type === 'pointerup') this.set(Math.min(this.steps.length - 1, this.i + 1)); g = null; };
    G.onwheel = (e) => { if (this.on) this.set(clamp(this.i - Math.sign(e.deltaY), -1, this.steps.length - 1)); }; this.dance = 0;
  }
  // o: { min, cap, half, pot, unit, word }
  open(o) { this.o = o; this.steps = ladder(o.min, o.cap, o.unit); this.on = true; this.sent = false; this.i = -1; this.value = 0; this.quick[1].hidden = !(o.pot > o.min && o.pot < o.cap); this.quick[2].hidden = !(o.half >= o.min && o.half < o.cap); this.num.textContent = o.word; this.box.classList.add('on'); this.build(); this.paint(); this.hint = stage.time + 1.2; }
  close(keep = false) { if (!this.on && !this.S.pinch) return; this.on = false; this.box.classList.remove('on', 'live'); if (!keep) { this.S.pinch = null; this.S.lift.list.length = 0; this.S.lift.dirty = true; } }
  jump(k) { if (!this.on) return; const x = [this.o.cap, this.o.pot, this.o.half][k]; if (this.value === x) return this.set(-1); let i = this.steps.findIndex((s) => s >= x); if (i < 0) i = this.steps.length - 1; this.set(i, x); }
  set(i, exact) { if (this.sent) return; const v = i < 0 ? 0 : exact ?? this.steps[i]; if (i === this.i && v === this.value) return; const up = i > this.i; this.i = i; this.value = v; sfx.step(i < 0 ? 0 : i / this.steps.length); if (v === this.o.cap) navigator.vibrate?.(18); this.build(up); this.paint(); this.onChange(v); }
  nudge(d) { if (this.on) this.set(clamp(this.i + d, -1, this.steps.length - 1)); }
  paint() { const v = this.value; this.num.textContent = v ? v.toLocaleString('en-US') : this.o.word; this.box.classList.toggle('live', !!v); this.quick.forEach((b, k) => b.classList.toggle('pick', v > 0 && v === [this.o.cap, this.o.pot, this.o.half][k])); this.grip.setAttribute('aria-valuenow', v); if (v) this.num.animate?.([{ scale: 1.14 }, { scale: 1 }], { duration: 160, easing: 'ease-out' }); }
  build() { // 没拖的时候放两枚在那儿等着
    const L = this.S.lift, n = this.i < 0 ? 2 : this.i + 2, s = this.steps; while (L.list.length > n) L.list.pop(); while (L.list.length < n) { const j = L.list.length, inc = j < 1 ? s[0] : (s[j - 1] ?? s.at(-1)) - (s[j - 2] ?? 0); let d = 0; for (let k = 0; k < 5; k++) if (VAL[k] <= inc) d = k; const c = L.make(j < 2 ? Math.min(d, 1) + (j ? 0 : 1) : d, { x: 0, y: 0, z: 0 }); c.h = new Bounce(j * TH + .16, 24, .5); c.ox = (Math.random() - .5) * .03; c.oz = (Math.random() - .5) * .03; c.yaw = Math.random() * 6; }
    L.dirty = true;
  }
  update(dt, t) {
    const L = this.S.lift; if (!this.on || !L.list.length) return; const r = this.grip.getBoundingClientRect(), dia = r.width * .74, wide = L.list.length; this.S.holdAt(r.left + r.width / 2, r.bottom - dia * .42, dia);
    const live = this.i >= 0, hop = !live && t > this.hint ? Math.max(0, Math.sin((t - this.hint) * 3.4)) * Math.exp(-((t - this.hint) % 3.7) * 1.1) * .1 : 0;
    let y = 0; L.list.forEach((c, j) => { c.h.t = j * TH; c.h.step(dt); y = c.h.x + (j === wide - 1 ? hop : 0); c.p.set(c.ox, y, c.oz); c.q.setFromAxisAngle({ x: 0, y: 1, z: 0 }, c.yaw); }); L.dirty = true; const px = (y + TH) / RC * dia / 2 * .88; this.num.style.transform = `translate(-50%, ${(-dia * .62 - px).toFixed(1)}px)`;
  }
  // 出手：手里这摞变成桌上的筹码，接着飞出去
  throw() { const S = this.S, L = S.lift, m = S.hand3.matrixWorld, out = L.list.map((c) => ({ d: c.d, p: c.p.clone().applyMatrix4(m), k: (S.pinch?.k || 1) / S.chips.size })); this.close(); return out; }
  free() { this.box.remove(); }
}
