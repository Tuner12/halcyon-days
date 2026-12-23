// 酒馆这张桌子长什么样、东西怎么动。不知道规则，只听 index.js 吩咐。
import { Mesh, PlaneGeometry, CircleGeometry, CylinderGeometry, Vector3, Quaternion, Group, MeshBasicMaterial, ShaderMaterial, Euler } from 'three';
import { stage } from '../../core/stage.js';
import { tex } from '../../core/assets.js';
import { Spring, lerp, clamp, hash } from '../../core/spring.js';
import { flat } from '../../cards/card.js';
import { Room, V } from '../room.js';
export class TableScene extends Room {
  pile = []; target = null; gunK = 0; kick = new Spring(0, 14); drumA = new Spring(0, 7);
  async load() { [this.gunT, this.drumT] = await Promise.all([tex('gun.webp'), tex('drum.webp')]); return super.load(); }
  build(S) {
    // 左轮：平时躺在桌上，轮到谁扣就飘到面前；弹巢能转
    this.gun = new Group(); const plane = (t, w, h, o) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.renderOrder = o; return m; };
    this.barrel = new Mesh(new CylinderGeometry(.15, .15, .46, 32, 1), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0 }, o: { value: 1 } }, vertexShader: 'varying vec3 n; varying vec2 q; void main(){ q = uv; n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: '#include <common>\nvarying vec3 n; varying vec2 q; uniform float a, o; void main(){ if (n.z < 0.) discard; float f = abs(fract(q.x * 6. + a) - .5) * 2.; float g = smoothstep(.62, .3, f) * smoothstep(.12, .3, q.y) * step(q.y, .97); vec3 c = mix(vec3(.30, .32, .38), vec3(.62, .65, .72), pow(max(n.z, 0.), 2.) * .8 + .2 * n.y); c *= 1. - .55 * g; gl_FragColor = vec4(c, o);\n#include <colorspace_fragment>\n}' })); this.barrel.rotation.z = Math.PI / 2; this.barrel.position.set(0, .178, -.01); this.barrel.renderOrder = 7;
    this.gunP = plane(this.gunT, 1.6, 1.0, 8); this.drum = new Group(); this.drumP = plane(this.drumT, .92, .92, 10); this.marks = Array.from({ length: 6 }, (_, i) => { const m = new Mesh(new CircleGeometry(.105, 24), new MeshBasicMaterial({ color: 0xe9b04a, transparent: true, opacity: 0, depthWrite: false })); const a = Math.PI / 2 - i * Math.PI / 3; m.position.set(Math.cos(a) * .285, Math.sin(a) * .285, .001); m.renderOrder = 11; return m; }); this.drumP.add(...this.marks); this.drum.add(this.drumP); this.gun.add(this.barrel, this.gunP); S.add(this.gun, this.drum); this.drum.visible = false;
  }
  clearCards() { super.clearCards(); this.pile = []; this.target = null; }
  // —— 牌的位置 ——
  fan(i, j, n) { return () => { const f = this.figs[i]; if (!f) return flat(0, -3, 0); const s = this.narrow() ? .56 : .66, a = (j - (n - 1) / 2) * .17; return { p: V(f.x + Math.sin(a) * .62 * s * 1.6 , f.m.position.y + .34 * s / .6 + Math.cos(a) * .06 - Math.abs(a) * .06, f.z + .14 + f.s.lean.x * .24 + j * .006), q: new Quaternion().setFromEuler(new Euler(-.12, Math.PI, a)), k: s, air: true }; }; }
  deckAt(i) { return { ...flat(this.narrow() ? -1.0 : -1.4, .008 + i * .0035, this.narrow() ? 1.05 : .55, .12 + hash(i) * .03), k: this.narrow() ? .7 : .84 }; }
  targetAt() { const n = this.narrow(); return { p: V(n ? -.12 : this.n === 2 ? 0 : -.5, n ? .33 : .3, n ? 1.72 : stage.h < 480 ? .3 : .34), q: new Quaternion().setFromEuler(new Euler(-.62, 0, 0)), k: n ? .86 : .7 }; }
  asideAt() { const n = this.narrow(); return { p: V(n ? 0 : -1.75, n ? .32 : .3, n ? 2.3 : .9), q: new Quaternion().setFromEuler(new Euler(-.7, 0, n ? 0 : .1)), k: n ? .7 : .7 }; }
  pileAt(i, k = 0) { const n = this.narrow(); return flat((n ? .72 : this.n === 2 ? .95 : .52) + (hash(i * 3.3) - .5) * .26, .008 + i * .004, (n ? 1.12 : .6) + (hash(i * 7.1) - .5) * .16, (hash(i * 5.7) - .5) * 1.1, false, n ? .8 : .86); }
  revealAt(j, n) { const w = this.narrow() ? .62 : .74; return { p: V((j - (n - 1) / 2) * w, .62, this.narrow() ? .75 : 1.0), q: new Quaternion().setFromEuler(new Euler(-.42, 0, -(j - (n - 1) / 2) * .03)), k: this.narrow() ? .92 : 1.05, air: true }; }
  // 打完了，桌面收干净留给结果
  sweep() { [this.target, ...this.pile].forEach((c, i) => c?.to(flat(4.2, .02, 1.2, 1 + i * .3), .6, { delay: i * .02, arc: .1 })); for (const c of this.cards) if (c.id <= -100) c.to(flat(-4.2, .02, 1.2, 1), .6, { arc: .1 }); }
  tick(dt) {
    // 枪
    const g = this.gunK, rest = V(this.narrow() ? .8 : 1.5, .02, this.narrow() ? 1.75 : .6), hold = this.gunHold || V(0, .9, 1.2), kick = this.kick.step(dt); this.gun.position.lerpVectors(rest, hold, g); this.gun.position.y += Math.sin(g * Math.PI) * .2; Q1.setFromEuler(E1.set(-Math.PI / 2, 0, -.25)); Q2.copy(this.cam.quaternion); this.gun.quaternion.slerpQuaternions(Q1, Q2, g); this.gun.rotateZ(-kick * .5); this.gun.scale.setScalar(lerp(this.narrow() ? .5 : .66, this.narrow() ? .84 : .9, g));
    const a = this.drumA.step(dt); this.drumP.rotation.z = -a; this.barrel.material.uniforms.a.value = a / Math.PI * 3; if (this.drum.visible) { const dk = this.drumK || 0; this.drum.position.copy(this.gun.position).add(P1.set(.03, .12 + .66 * dk, .05).applyQuaternion(this.gun.quaternion)); this.drum.quaternion.copy(this.cam.quaternion); this.drum.scale.setScalar(lerp(.35, .86, dk)); const o = this.drumP.material.opacity = clamp(dk * 2.5); for (const m of this.marks) m.material.opacity = m.userData.on ? .92 * o : 0; }
  }
  setDrum(pulled) { this.marks.forEach((m, i) => { m.material.opacity = 0; m.userData.on = i < pulled; }); this.drumA.set(0); this.marks.forEach((m, i) => { if (i < pulled) m.material.opacity = .92; }); }
  done() { for (const m of [this.gunP, this.drumP, this.barrel]) m.material.dispose(); }
}
const P1 = new Vector3(), E1 = new Euler(), Q1 = new Quaternion(), Q2 = new Quaternion();
