// 筹码：每一枚都是真的一枚，一摞一摞放着，搬动时一枚枚滑过去、落稳、磕出声。所有筹码一次画完。
import { InstancedMesh, InstancedBufferAttribute, LatheGeometry, PlaneGeometry, ShaderMaterial, Vector2, Vector3, Quaternion, Matrix4, BufferAttribute } from 'three';
import { tween, reduced } from '../../core/stage.js';
import { ease, clamp, hash } from '../../core/spring.js';
export const VAL = [10, 50, 100, 500, 1000], PUCK = 5; export const RC = .168, TH = RC * .3; // 半径、厚度
const UP = new Vector3(0, 1, 0), Q = new Quaternion(), M = new Matrix4(), S = new Vector3(), P = new Vector3(), Z4 = new Matrix4().makeScale(0, 0, 0);

function geometry() {
  const h = .3, prof = [[.0001, h], [.945, h], [.985, h - .02], [1, h - .055], [1, .055], [.98, .015], [.95, 0]], N = 40, g = new LatheGeometry(prof.map(([r, y]) => new Vector2(r, y)), N), p = g.attributes.position, n = p.count, a = new Float32Array(n * 3), k = prof.length;
  // 正面、倒角取俯视图；侧边取摊平的那条
  for (let i = 0; i < n; i++) { const j = i % k, x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (j < 3) { a[i * 3] = x * .952; a[i * 3 + 1] = -z * .952; a[i * 3 + 2] = 0; } else { a[i * 3] = ((Math.atan2(-z, x) / (Math.PI * 2)) % 1 + 1) % 1; a[i * 3 + 1] = (h - y) / h; a[i * 3 + 2] = 1; } }
  // 绕一圈回到起点的那条缝：最后一列别从 0 开始
  for (let i = 0; i < n; i++) if (a[i * 3 + 2] && Math.floor(i / k) > 0) { const q = i - k; if (Math.abs(a[i * 3] - a[q * 3]) > .5) a[i * 3] += a[i * 3] < a[q * 3] ? 1 : -1; }
  g.setAttribute('auv', new BufferAttribute(a, 3)); const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; g.computeVertexNormals();
  // 顶面要平：法线直接朝上
  const nn = g.attributes.normal; for (let i = 0; i < n; i++) if (i % k < 1) nn.setXYZ(i, 0, 1, 0); return g;
}
let geo; const mat = (map) => new ShaderMaterial({ uniforms: { t: { value: map }, uDim: { value: 1 } },
  vertexShader: 'attribute vec3 auv; attribute float kind; varying vec3 q, n, w; varying float vk; void main(){ q = auv; vk = kind; vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.); w = p.xyz; n = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }',
  fragmentShader: `#include <common>
uniform sampler2D t; uniform float uDim; varying vec3 q, n, w; varying float vk;
void main(){
  vec2 c = vec2(mod(vk + .5, 3.) - .5, floor((vk + .5) / 3.)), uv = q.z < .5 ? (c * 256. + 128. + vec2(q.x, -q.y) * 128.) / vec2(768., 728.) : vec2(q.x, (512. + vk * 36. + 4. + q.y * 28.) / 728.);
  vec3 b = q.z < .5 ? texture2D(t, vec2(uv.x, 1. - uv.y)).rgb : textureGrad(t, vec2(fract(uv.x), 1. - uv.y), dFdx(vec2(uv.x, -uv.y)), dFdy(vec2(uv.x, -uv.y))).rgb;
  vec3 N = normalize(n), L = normalize(vec3(-.5, .78, .42)), V = normalize(cameraPosition - w); float d = max(dot(N, L), 0.), h = pow(max(dot(N, normalize(L + V)), 0.), 38.), up = N.y * .5 + .5;
  vec3 light = mix(vec3(.50, .42, .52), vec3(.70, .68, .66), up) + vec3(1., .88, .70) * d * .62; b *= light; b += vec3(1., .93, .8) * (h * .20 + pow(1. - max(dot(N, V), 0.), 4.) * .10 * up);
  gl_FragColor = vec4(b * uDim, 1.);
  #include <colorspace_fragment>
}` });
const shade = () => new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q; varying float a; void main(){ q = uv * 2. - 1.; a = instanceMatrix[1][1]; vec4 p = instanceMatrix * vec4(position.x, 0., -position.y, 1.); p.y = .0035; gl_Position = projectionMatrix * viewMatrix * modelMatrix * p; }', fragmentShader: 'varying vec2 q; varying float a; void main(){ float d = 1. - smoothstep(.55, 1., length(q)); gl_FragColor = vec4(.02, .06, .035, d * a); }' });

// 把一个数换成筹码：rich 多留些小面额，好看也好推；否则用最少的枚数
export function change(x, rich = false) {
  const out = []; x = Math.max(0, Math.round(x)); if (!rich) { for (let d = 4; d >= 0; d--) while (x >= VAL[d]) { out.push(d); x -= VAL[d]; } if (x > 0 || !out.length && x) out.push(0); return out; }
  const n = [0, 0, 0, 0, 0], least = [2, 2, 2, 1], per = [5, 2, 5, 2]; let r = x;
  for (let d = 0; d < 4; d++) { let k = Math.floor((r % VAL[d + 1]) / VAL[d]); while (k < least[d] && r - (k + per[d]) * VAL[d] >= VAL[d + 1]) k += per[d]; n[d] = k; r -= k * VAL[d]; }
  n[4] = Math.min(20, Math.floor(r / 1000)); if (x > 0 && x < 10) n[0] = 1; for (let d = 4; d >= 0; d--) for (let i = 0; i < n[d]; i++) out.push(d); return out;
}

export class Chips {
  constructor(scene, map, max = 420, sound = null) {
    this.max = max; this.sound = sound; this.list = []; this.dirty = true; geo ||= geometry(); const g = geo.clone(); this.kind = new InstancedBufferAttribute(new Float32Array(max), 1); g.setAttribute('kind', this.kind);
    this.m = new InstancedMesh(g, mat(map), max); this.m.frustumCulled = false; this.s = new InstancedMesh(new PlaneGeometry(2, 2), shade(), max); this.s.frustumCulled = false; this.s.renderOrder = -1; this.m.count = this.s.count = 0; scene.add(this.s, this.m); this.scene = scene; this.size = 1;
  }
  make(d, p, pile = null) { const c = { d, p: new Vector3().copy(p), q: new Quaternion(), k: 1, pile, seed: Math.random() * 99 }; this.list.push(c); this.dirty = true; return c; }
  drop(c) { const i = this.list.indexOf(c); if (i >= 0) this.list.splice(i, 1); if (c.pile) { const j = c.pile.list.indexOf(c); if (j >= 0) c.pile.list.splice(j, 1); } this.dirty = true; }
  // 一堆：at(i, 全部) → { x, y, z }；value 是账面上的钱
  pile(at, rich = false) { return { list: [], at, rich, value: 0 }; }
  clear(pile) { for (const c of [...pile.list]) this.drop(c); pile.value = 0; }
  spot(c) { const s = c.pile.at(c.pile.list.indexOf(c), c.pile.list), h = hash(c.seed) - .5, g = hash(c.seed + 7) - .5; return { p: P.set(s.x + h * .022, s.y, s.z + g * .022).clone(), yaw: s.yaw ?? hash(c.seed + 3) * 6.28, k: s.k ?? 1 }; }
  // 立刻摆成这个数
  set(pile, value) { this.clear(pile); pile.value = value; for (const d of change(value, pile.rich)) { const c = this.make(d, P.set(0, 0, 0), pile); pile.list.push(c); } this.lay(pile); }
  lay(pile) { for (const c of pile.list) { c.job = null; const s = this.spot(c); c.p.copy(s.p); c.q.setFromAxisAngle(UP, s.yaw); c.k = s.k; } this.dirty = true; }
  // 换零：多退少补，动得越少越好
  even(pile, value, dur = .3) {
    pile.value = value; const want = change(value, pile.rich), have = [...pile.list], keep = [], n = [0, 0, 0, 0, 0]; for (const d of want) n[d]++;
    for (const c of have) if (n[c.d] > 0) { n[c.d]--; keep.push(c); } else { c.pile = null; pile.list.splice(pile.list.indexOf(c), 1); const k0 = c.k; tween(dur * .7, (k) => { c.k = k0 * (1 - k); this.dirty = true; }).then(() => this.drop(c)); }
    n.forEach((x, d) => { for (let i = 0; i < x; i++) { const c = this.make(d, P.set(0, 0, 0), pile); c.k = 0; c.born = true; keep.push(c); } });
    keep.sort((a, b) => b.d - a.d); pile.list = keep; for (const c of keep) if (c.born) { c.born = false; const s = this.spot(c); c.p.copy(s.p); c.p.y += .12; c.q.setFromAxisAngle(UP, s.yaw); } return this.go(keep, { dur, gap: 0, arc: 0, quiet: true, soft: true });
  }
  // 让这些筹码各自去自己的位置
  go(list, { dur = .46, gap = .028, arc = .1, quiet = false, soft = false, line = false, delay = 0 } = {}) {
    if (!list.length) return Promise.resolve(); if (reduced()) { dur = Math.min(dur, .16); gap = 0; } const job = {}, all = dur + gap * (list.length - 1), E = soft ? ease.inOut : (t) => 1 - Math.pow(1 - t, 2.6);
    const from = list.map((c) => { c.job = job; const s = this.spot(c); let y1 = s.yaw; Q.setFromAxisAngle(UP, y1); return { p: c.p.clone(), q: c.q.clone(), k: c.k, to: s.p, tk: s.k, tq: Q.clone(), done: false }; });
    return tween(all, (_, k) => { const T = k * all; list.forEach((c, j) => { const f = from[j]; if (c.job !== job || f.done) return; const u = clamp((T - j * gap) / dur), e = E(u); c.p.lerpVectors(f.p, f.to, e); c.p.y = f.p.y + (f.to.y - f.p.y) * (soft || line ? e : ease.inOut(u)) + Math.sin(Math.PI * Math.min(1, u * 1.05)) * arc * (u < 1 ? 1 : 0); c.q.slerpQuaternions(f.q, f.tq, e); c.k = f.k + (f.tk - f.k) * e; if (u >= 1) { f.done = true; if (!quiet) this.sound?.(j, list.length); } }); this.dirty = true; }, { ease: ease.linear, delay });
  }
  // 从一堆推到另一堆：先拿现成的，不够就换；到了以后原来那堆自己理齐
  move(a, b, x, opt = {}) {
    if (x <= 0) return Promise.resolve(); const want = opt.all ? null : change(x), take = [], top = a.list.length ? a.list.at(-1).p : this.spot({ pile: { list: [0], at: a.at }, seed: 1 }).p, base = P.copy(top).clone();
    if (opt.all) take.push(...a.list); else for (const d of want) { let c = null; for (let i = a.list.length - 1; i >= 0; i--) if (a.list[i].d === d && !take.includes(a.list[i])) { c = a.list[i]; break; } if (!c) { c = this.make(d, base); base.y += TH; } take.push(c); }
    for (const c of take) { if (c.pile) { const i = c.pile.list.indexOf(c); if (i >= 0) c.pile.list.splice(i, 1); } c.pile = b; b.list.push(c); } b.value += x; if (!opt.all) this.even(a, Math.max(0, a.value - x), .3); else a.value = Math.max(0, a.value - x);
    return this.go(take, opt);
  }
  update() {
    if (!this.dirty) return; this.dirty = false; const n = Math.min(this.max, this.list.length), R = RC * this.size;
    for (let i = 0; i < n; i++) {
      const c = this.list[i], r = R * c.k; this.m.setMatrixAt(i, M.compose(c.p, c.q, S.setScalar(r))); this.kind.array[i] = c.d;
      const h = c.p.y, a = c.flat === false ? 0 : Math.max(0, .34 - h * .55) * c.k; if (a <= .01) this.s.setMatrixAt(i, Z4); else { M.makeScale(r * (1.14 + h * .5), a, r * (1.14 + h * .5)); M.setPosition(c.p.x + .02 + h * .5, 0, c.p.z + .012 + h * .16); this.s.setMatrixAt(i, M); }
    }
    this.m.count = this.s.count = n; this.m.instanceMatrix.needsUpdate = this.s.instanceMatrix.needsUpdate = this.kind.needsUpdate = true;
  }
  free() { this.scene.remove(this.m, this.s); this.m.geometry.dispose(); this.m.material.dispose(); this.s.geometry.dispose(); this.s.material.dispose(); this.m.dispose(); this.s.dispose(); }
}
