// 一个会走路的小人。只管姿态：给它位置和速度，它自己迈步、转身、呼吸、挥手。
import { Group, Mesh, CircleGeometry, MeshBasicMaterial, ShaderMaterial } from 'three';
import { mesh } from '../core/kit.js';
import { solidMat, U, VERT, FRAG } from '../core/look.js';
import { Spring, AngleSpring, clamp, lerp } from '../core/spring.js';
import { floorY, walkable, route } from './walk.js';
export const CAST = ['maggie', 'tom', 'jorn', 'bard', 'karl', 'monk', 'knight', 'scholar'];
const WIDE = { maggie: .92, tom: 1.12, jorn: 1.22, bard: .9, karl: .88, monk: 1.14, knight: 1.1, scholar: .92 };
let blobG, blobM;
const blob = () => { blobG ||= new CircleGeometry(.34, 24).rotateX(-Math.PI / 2); blobM ||= new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, vertexShader: `${VERT}\nvarying vec2 q; void main(){ q = position.xz / .34; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`, fragmentShader: `${FRAG}\nvarying vec2 q; void main(){ gl_FragColor = vec4(.08, .12, .10, .42 * smoothstep(1., .15, length(q))); }` }); const m = new Mesh(blobG, blobM); m.renderOrder = 1; return m; };
export class Walker {
  constructor(who, x, z) {
    this.who = who; this.x = x; this.z = z; this.vx = this.vz = 0; this.path = []; this.goal = null; this.speed = 3.1;
    this.root = new Group(); this.rig = new Group(); this.root.add(this.rig, blob()); const w = WIDE[who], m = solidMat(), P = (k) => mesh(`${who}.${k}`, m);
    this.body = P('body'); this.head = P('head'); this.arms = [P('arm'), P('arm')]; this.feet = [P('foot'), P('foot')];
    this.rig.add(this.body, ...this.arms, ...this.feet); this.body.add(this.head); this.head.position.y = .49;
    this.arms.forEach((a, i) => { const s = i ? -1 : 1; a.position.set(s * .175 * w, .43, 0); a.scale.x = s; }); this.feet.forEach((f, i) => f.position.set((i ? -1 : 1) * .1 * w, .185, .01));
    this.turn = new AngleSpring(0, 11); this.y = new Spring(floorY(x, z), 16); this.gait = new Spring(0, 10); this.look = new AngleSpring(0, 6); this.phase = Math.random() * 6; this.seed = Math.random() * 50; this.mood = null; this.moodT = 0; this.pop = new Spring(1, 12); this.sit = false; this.sitK = new Spring(0, 9); this.spin = 0; this.sync();
  }
  // 走到某处；done 到了才会触发，中途改主意就不触发
  go(x, z, done) { this.path = route(this.x, this.z, x, z); this.goal = this.path.length ? (done || null) : null; if (!this.path.length && done && Math.hypot(this.x - x, this.z - z) < .6) done(); return this.path.length; }
  halt() { this.path = []; this.goal = null; }
  face(a) { this.turn.aim(a); }
  play(mood, t = 1.6) { this.mood = mood; this.moodT = t; this.moodD = t; }
  // input: 手动方向 [x,z]，长度 0~1
  update(dt, t, input) {
    let tx = 0, tz = 0;
    if (input && (input[0] || input[1])) { this.halt(); tx = input[0] * this.speed; tz = input[1] * this.speed; }
    else if (this.path.length) {
      let [px, pz] = this.path[0], d = Math.hypot(px - this.x, pz - this.z); const last = this.path.length === 1;
      if (d < (last ? .06 : .22)) { this.path.shift(); if (last) { const g = this.goal; this.goal = null; this.vx *= .3; this.vz *= .3; g?.(); } else { [px, pz] = this.path[0]; d = Math.hypot(px - this.x, pz - this.z); } }
      if (this.path.length) { const v = last ? Math.min(this.speed, .5 + d * 4.2) : this.speed; tx = (px - this.x) / d * v; tz = (pz - this.z) / d * v; }
    }
    const k = 1 - Math.exp(-dt * (this.path.length ? 14 : 11)); this.vx += (tx - this.vx) * k; this.vz += (tz - this.vz) * k;
    const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt, free = this.path.length || this.ghost;
    if (free || walkable(nx, nz)) { this.x = nx; this.z = nz; } else if (walkable(nx, this.z)) { this.x = nx; this.vz = 0; } else if (walkable(this.x, nz)) { this.z = nz; this.vx = 0; } else { this.vx = this.vz = 0; if (!walkable(this.x, this.z)) { this.x = nx; this.z = nz; } }
    const v = Math.hypot(this.vx, this.vz); if (v > .4) this.sit = false; if (v > .25) this.turn.aim(Math.atan2(this.vx, this.vz));
    this.pose(dt, t, v);
  }
  pose(dt, t, v) {
    this.turn.step(dt); this.y.t = floorY(this.x, this.z); this.y.step(dt); this.gait.t = clamp(v / 3.1, 0, 1.2); const g = this.gait.step(dt); this.pop.step(dt);
    const before = Math.sin(this.phase); this.phase += dt * (4 + v * 3.0) * clamp(g * 4); const s = Math.sin(this.phase), c = Math.cos(this.phase), b = Math.sin(t * 1.9 + this.seed); this.stepped = g > .4 && before * s < 0;
    const lift = Math.abs(c) * g; this.rig.position.y = lift * .055; this.rig.rotation.set(g * .09, 0, s * .045 * g); this.body.scale.set(1 + (b * .012) * (1 - g) - lift * .02, 1 + (-b * .014) * (1 - g) + lift * .03, 1 + b * .012 * (1 - g));
    this.feet.forEach((f, i) => { const q = i ? -s : s; f.rotation.x = -q * .95 * g; f.position.y = .185 + Math.max(0, i ? -c : c) * .07 * g; f.position.z = .01 + q * .07 * g; });
    this.arms.forEach((a, i) => { const q = i ? s : -s; a.rotation.set(-q * .85 * g, 0, (i ? -1 : 1) * (.14 + .03 * b)); });
    this.look.step(dt); this.head.rotation.set(-g * .05 + b * .015, this.look.x, -s * .05 * g);
    if (this.moodT > 0) {
      this.moodT -= dt; const e = Math.min(1, (this.moodD - this.moodT) * 5, this.moodT * 5), q = t * 11;
      if (this.mood === 'wave') { this.arms[0].rotation.set(0, 0, lerp(.14, 2.6 + Math.sin(q) * .35, e)); this.head.rotation.z += Math.sin(q * .5) * .07 * e; }
      if (this.mood === 'cheer') { this.arms.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * lerp(.14, 2.7, e); }); this.rig.position.y += Math.abs(Math.sin(q * .6)) * .16 * e; }
      if (this.mood === 'heart') { this.arms.forEach((a, i) => { a.rotation.set(-1.5 * e, (i ? 1 : -1) * -.55 * e, (i ? -1 : 1) * .14); }); this.head.rotation.z += Math.sin(q * .5) * .10 * e; this.rig.position.y += Math.abs(Math.sin(q * .4)) * .05 * e; }
      if (this.mood === 'mug') { this.arms[0].rotation.set(-lerp(.2, 2.3 + Math.max(0, Math.sin(q * .45)) * .5, e), 0, .1); this.head.rotation.x -= .22 * e; this.rig.rotation.x -= .06 * e; }
      if (this.mood === 'dance') { const b2 = Math.sin(q * .55), up = Math.abs(Math.cos(q * .55)); this.spin = (b2 * .55) * e; this.rig.position.y += up * .10 * e; this.rig.rotation.z += b2 * .13 * e; this.arms.forEach((a, i) => { a.rotation.set(0, 0, (i ? -1 : 1) * lerp(.14, 1.7 + (i ? -b2 : b2) * .9, e)); }); this.feet.forEach((f, i) => { f.position.y += Math.max(0, i ? -b2 : b2) * .10 * e; }); this.head.rotation.z -= b2 * .16 * e; }
      if (this.mood === 'nod') this.head.rotation.x += Math.sin(q * .8) * .16 * e;
    }
    if (this.moodT <= 0) this.spin *= .8; this.sitK.t = this.sit ? 1 : 0; const z = this.sitK.step(dt);   // 坐在地上：身子落下去，腿往前伸
    if (z > .01) { this.rig.position.y -= .15 * z; this.feet.forEach((f, i) => { f.rotation.x -= 1.25 * z; f.position.y += .04 * z; f.position.z += .10 * z; }); this.rig.rotation.x -= .06 * z; }
    this.sync();
  }
  sync() { this.root.position.set(this.x, this.y.x, this.z); this.rig.rotation.y = this.spin; this.root.rotation.y = this.turn.x; this.rig.scale.setScalar(1.06 * this.pop.x); }
}
