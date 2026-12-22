// 一张会飞、会翻、会微微弯的牌。目标可以是固定位置，也可以是跟着手走的函数。
import { Mesh, PlaneGeometry, ShaderMaterial, DoubleSide, Vector3, Quaternion, Matrix4 } from 'three';
import { cardTex, backTex } from './deck.js';
import { ease as E, lerp } from '../core/spring.js';
import { tween } from '../core/stage.js';
import { U } from '../core/look.js';
export const CW = .64, CH = .896; const G = new PlaneGeometry(CW, CH, 6, 8), SG = new PlaneGeometry(CW * 1.5, CH * 1.4).rotateX(-Math.PI / 2);
const mat = () => new ShaderMaterial({ side: DoubleSide, transparent: true, uniforms: { uF: { value: null }, uB: { value: backTex() }, uBow: { value: 0 }, uLit: { value: 0 }, uDim: { value: 1 }, uWarm: { value: 0 } },
  vertexShader: 'uniform float uBow; varying vec2 q; varying vec3 n; void main(){ q = uv; vec3 p = position; p.z += uBow * (p.x * p.x * 1.2 + p.y * p.y * .5); n = normalize(mat3(modelMatrix) * vec3(-2.4 * uBow * p.x, -uBow * p.y, 1.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
  fragmentShader: '#include <common>\nuniform sampler2D uF, uB; uniform float uLit, uDim, uWarm; varying vec2 q; varying vec3 n; void main(){ vec4 c = gl_FrontFacing ? texture2D(uF, q) : texture2D(uB, vec2(1. - q.x, q.y)); if (c.a < .02) discard; float l = abs(dot(normalize(n), normalize(vec3(-.35, .8, .55)))); c.rgb *= (.80 + .26 * l) * uDim; vec2 e = abs(q - .5) * 2.; float r = max(e.x, e.y); c.rgb = mix(c.rgb, vec3(1., .62, .08), uLit * smoothstep(.86, .98, r)); c.rgb = mix(c.rgb, c.rgb * vec3(1.08, .66, .58), uWarm); gl_FragColor = c;\n#include <colorspace_fragment>\n}' });
let sm; const shadeMat = () => (sm ||= new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: {}, vertexShader: 'varying vec2 q; varying float h; void main(){ q = uv * 2. - 1.; vec4 w = modelMatrix * vec4(position, 1.); h = modelMatrix[1][1]; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'varying vec2 q; varying float h; void main(){ vec2 e = smoothstep(vec2(1.), vec2(.35), abs(q)); gl_FragColor = vec4(.18, .07, .02, .42 * e.x * e.y * h); }' }));
export class Card {
  constructor(scene, id) { this.id = id; this.m = new Mesh(G, mat()); this.m.material.uniforms.uF.value = backTex(); this.s = new Mesh(SG, shadeMat()); this.s.position.y = -9; scene.add(this.m, this.s); this.scene = scene; this.pos = new Vector3(0, -5, 0); this.q = new Quaternion(); this.k = 1; this.at = null; this.f = null; }
  face(r, s) { this.f = r; this.m.material.uniforms.uF.value = r ? cardTex(r, s) : backTex(); return this; }
  set(p) { this.at = p; const t = typeof p === 'function' ? p() : p; this.pos.copy(t.p); this.q.copy(t.q); this.k = t.k ?? 1; this.bow(t.bow || 0); this.fly = null; return this; }
  bow(b) { this.m.material.uniforms.uBow.value = b; } lit(v) { this.m.material.uniforms.uLit.value = v; } dim(v) { this.m.material.uniforms.uDim.value = v; } warm(v) { this.m.material.uniforms.uWarm.value = v; }
  to(p, dur = .5, { delay = 0, arc = .25, spin = 0, ease = E.inOut } = {}) { this.at = p; this.anim?.stop(); const a = { p: this.pos.clone(), q: this.q.clone(), k: this.k }; const f = this.fly = { a, t: 0, arc, spin }; const w = this.anim = tween(dur, (t) => { f.t = t; if (t >= 1 && this.fly === f) this.fly = null; }, { ease, delay }); return w; }
  update(floor = 0) {
    const t = typeof this.at === 'function' ? this.at() : this.at; if (!t) return; const f = this.fly, k = t.k ?? 1;
    if (f) { this.pos.lerpVectors(f.a.p, t.p, f.t); this.pos.y += Math.sin(f.t * Math.PI) * f.arc; this.q.slerpQuaternions(f.a.q, t.q, f.t); if (f.spin) this.q.multiply(Q1.setFromAxisAngle(Z, (1 - f.t) * f.spin)); this.k = lerp(f.a.k, k, f.t); this.bow(lerp(this.m.material.uniforms.uBow.value, t.bow || 0, .2)); } else { this.pos.copy(t.p); this.q.copy(t.q); this.k = k; this.bow(t.bow || 0); }
    this.m.position.copy(this.pos); this.m.quaternion.copy(this.q); this.m.scale.setScalar(this.k); const h = this.pos.y - floor, up = Math.max(0, 1 - Math.max(0, h) / .8) * (t.air ? 0 : 1); this.s.visible = up > .02; if (this.s.visible) { this.s.position.set(this.pos.x + h * .2, floor + .004, this.pos.z + h * .1); A.set(1, 0, 0).applyQuaternion(this.q); this.s.rotation.y = Math.atan2(-A.z, A.x); const b = this.k * (1 + h * .25); this.s.scale.set(b, up, b); }
  }
  free() { this.anim?.stop(); this.scene.remove(this.m, this.s); this.m.material.dispose(); }
}
const Q1 = new Quaternion(), Z = new Vector3(0, 0, 1), A = new Vector3();
// 平放在桌上：up 牌面朝上
export const flat = (x, y, z, r = 0, up = false, k = 1) => { const q = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), r).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), up ? -Math.PI / 2 : Math.PI / 2)); return { p: new Vector3(x, y, z), q, k }; };
