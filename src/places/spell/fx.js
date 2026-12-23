// 会飞的角色和一池子碎片（火苗、星星、雪花、烟）。只管画，不知道规则。
import { Group, Mesh, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, BufferGeometry, ShaderMaterial, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, DynamicDrawUsage, Vector3, Color, DoubleSide, CatmullRomCurve3 } from 'three';
import { mesh } from '../../core/kit.js';
import { solidMat } from '../../core/look.js';
import { tween } from '../../core/stage.js';
import { ease, lerp, clamp } from '../../core/spring.js';
export const KIND = { glow: 0, star: 1, flake: 2, puff: 3, flame: 4, ring: 5, drop: 6, bubble: 7 };
const MAX = 420, C1 = new Color(), C2 = new Color();
export class Sparks {
  constructor(scene) {
    const g = this.g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const at = (n, k) => { const a = new InstancedBufferAttribute(new Float32Array(MAX * k), k); a.setUsage(DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.p = at('aP', 3); this.s = at('aS', 4); this.c = at('aC', 4); this.list = []; g.instanceCount = 0;
    this.m = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, vertexShader: VS, fragmentShader: FS })); this.m.frustumCulled = false; this.m.renderOrder = 14; scene.add(this.m);
  }
  // o: 位置 p、速度 v、种类 kind、颜色 c→c2、大小 s→s1、寿命 life、重力 g、阻力 drag、转 rot/vr、发光 add、晚点出来 delay
  add(o) { if (this.list.length >= MAX) this.list.shift(); this.list.push({ s1: o.s, c2: o.c, g: 0, drag: 0, rot: Math.random() * 6.3, vr: 0, add: 0, life: .6, delay: 0, a: 1, ...o, p: o.p.clone(), v: (o.v || ZERO).clone(), t: 0 }); }
  burst(n, f) { for (let i = 0; i < n; i++) this.add(f(i, i / n)); }
  update(dt) {
    let k = 0; this.list = this.list.filter((o) => { if (o.delay > 0) { o.delay -= dt; return true; } o.t += dt / o.life; if (o.t >= 1) return false; o.v.y -= o.g * dt; o.v.multiplyScalar(Math.exp(-o.drag * dt)); o.p.addScaledVector(o.v, dt); o.rot += o.vr * dt; const t = o.t, s = lerp(o.s, o.s1, 1 - (1 - t) ** 2) * Math.min(1, t * 9 + .3), a = o.a * Math.min(1, (1 - t) * 2.4); this.p.setXYZ(k, o.p.x, o.p.y, o.p.z); this.s.setXYZW(k, s, o.rot, o.kind, a); C1.set(o.c).lerp(C2.set(o.c2), t); this.c.setXYZW(k, C1.r, C1.g, C1.b, o.add); k++; return true; });
    this.g.instanceCount = k; this.m.visible = k > 0; if (k) for (const a of [this.p, this.s, this.c]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * a.itemSize); a.needsUpdate = true; }
  }
  free() { this.g.dispose(); this.m.material.dispose(); }
}
const ZERO = new Vector3();
const VS = `attribute vec3 aP; attribute vec4 aS, aC; varying vec2 q; varying vec4 vC; varying vec2 vK; void main(){ q = position.xy; vC = aC; vK = aS.zw; float c = cos(aS.y), s = sin(aS.y); vec2 p = aS.z > 5.5 && aS.z < 6.5 ? position.xy * vec2(.16, 1.) : position.xy; p = mat2(c, s, -s, c) * p; vec4 m = viewMatrix * vec4(aP, 1.); m.xy += p * aS.x; gl_Position = projectionMatrix * m; }`;
const FS = `#include <common>
varying vec2 q; varying vec4 vC; varying vec2 vK;
void main(){
  float r = length(q), a = 0., k = vK.x; vec3 c = vC.rgb;
  if (k < .5) a = pow(max(0., 1. - r), 1.8);
  else if (k < 1.5) { float t = abs(mod(atan(q.x, q.y) + .62832, 1.25664) - .62832); vec2 p = r * vec2(cos(t), sin(t)); float d = dot(p - vec2(.96, 0.), normalize(vec2(.282, .649))); a = smoothstep(.03, -.05, d); c = mix(c, vec3(1.), .5 * smoothstep(.5, .0, r)); }
  else if (k < 2.5) { float t = mod(atan(q.y, q.x) + .5236, 1.0472) - .5236; vec2 p = r * vec2(cos(t), abs(sin(t))); float d = p.y; d = min(d, abs(p.y - (p.x - .5) * 1.1) + step(p.x, .5) * 9. + step(.78, p.x) * 9.); a = smoothstep(.13, .05, d) * smoothstep(1., .92, r); }
  else if (k < 3.5) { float n = .1 * sin(atan(q.y, q.x) * 5. + 1.); a = smoothstep(.95 + n, .55 + n, r); c *= .78 + .36 * clamp(q.y * .5 + .5 - q.x * .15, 0., 1.); }
  else if (k < 4.5) { a = smoothstep(.95, .35, r); c = mix(c, vec3(1., .95, .62), smoothstep(.55, .0, r) * .85); }
  else if (k < 5.5) { a = smoothstep(.12, .03, abs(r - .84)); }
  else if (k < 6.5) { a = smoothstep(1., .2, abs(q.x)) * smoothstep(1., .6, abs(q.y)); }
  else { a = smoothstep(1., .92, r) * (.28 + .72 * smoothstep(.6, .95, r)); a = max(a, smoothstep(.24, .12, length(q - vec2(-.35, .4)))); c = mix(c, vec3(1.), smoothstep(.24, .12, length(q - vec2(-.35, .4)))); }
  a *= vK.y; if (a < .004) discard; gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1. - vC.a));
}`;

// 一个角色：从牌里长出来，沿曲线飞，拍翅膀、起伏、压扁拉长
const WINGS = { dragon: [.22, .62, -.14, 9], owl: [.27, .56, -.1, 11] };
export class Actor {
  constructor(scene, name) {
    this.name = name; this.root = new Group(); this.rig = new Group(); this.body = mesh(name, solidMat()); this.rig.add(this.body); this.root.add(this.rig); this.scene = scene; scene.add(this.root); this.k = 0; this.turn = 0; this.lean = 0; this.sq = 0; this.flap = 1; this.seed = Math.random() * 9;
    const w = WINGS[name]; if (w) this.wings = [1, -1].map((s) => { const g = new Group(), m = mesh(name + '.wing', solidMat()); g.add(m); g.position.set(s * w[0], w[1], w[2]); g.scale.x = s; g.s = s; this.rig.add(g); return g; }); this.rig.position.y = -.5; this.root.scale.setScalar(0);
  }
  get p() { return this.root.position; }
  update(dt, t) {
    const b = Math.sin(t * 5 + this.seed); this.root.rotation.set(0, this.turn, 0); this.rig.rotation.z = this.lean; this.rig.scale.set(1 - this.sq * .5, 1 + this.sq + b * .02, 1 - this.sq * .5); this.root.scale.setScalar(Math.max(.0001, this.k));
    if (this.wings) for (const g of this.wings) g.rotation.set(0, g.s * (.35 + .65 * Math.sin(t * WINGS[this.name][3] * this.flap)) * -1 * .9, 0);
  }
  grow(k, d = .3) { const a = this.k; return tween(d, (q) => { this.k = a + (k - a) * q; }, { ease: k ? ease.outBack : ease.in }); }
  // 沿一串点飞；each(t, 位置) 每帧回调；face = 身子转向飞的方向多少
  along(pts, d, { ease: e = ease.inOut, each, face = 0, bank = .25 } = {}) {
    const c = new CatmullRomCurve3([this.p.clone(), ...pts], false, 'centripetal'), T = new Vector3(); return tween(d, (k, raw) => { c.getPoint(clamp(k), this.p); c.getTangent(clamp(k, .001, .999), T); const go = Math.sin(raw * Math.PI); this.turn = lerp(this.turn, Math.atan2(T.x, Math.max(.35, T.z)) * face * go, .25); this.lean = -T.x * bank * go; each?.(raw, this.p); }, { ease: e });
  }
  free() { this.scene.remove(this.root); }
}
// 一道闪电：从 a 劈到 b，抖两下就没
export function bolt(scene, cam, a, b) {
  const N = 9, g = new BufferGeometry(), pos = new Float32Array(N * 6), idx = []; for (let i = 0; i < N - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new Mesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: DoubleSide, uniforms: { o: { value: 1 } }, vertexShader: 'void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform float o; void main(){ gl_FragColor = vec4(1., .93, .48, o); }' })); m.frustumCulled = false; m.renderOrder = 13; scene.add(m);
  const X = new Vector3().setFromMatrixColumn(cam.matrixWorld, 0), P = new Vector3(), shape = () => { let o = 0; for (let i = 0; i < N; i++) { const t = i / (N - 1); o = i && i < N - 1 ? (i % 2 ? 1 : -1) * (.09 + Math.random() * .12) : 0; P.lerpVectors(a, b, t).addScaledVector(X, o); const w = .055 * (1 - t * .75); for (const s of [0, 1]) pos.set([P.x + X.x * w * (s ? 1 : -1), P.y + X.y * w * (s ? 1 : -1), P.z + X.z * w * (s ? 1 : -1)], i * 6 + s * 3); } g.attributes.position.needsUpdate = true; };
  shape(); let last = 0; return tween(.34, (k) => { const n = Math.floor(k * 4); if (n !== last) { last = n; shape(); } m.material.uniforms.o.value = n === 1 ? .35 : 1 - k * k; }, { ease: ease.linear }).then(() => { scene.remove(m); g.dispose(); m.material.dispose(); });
}
