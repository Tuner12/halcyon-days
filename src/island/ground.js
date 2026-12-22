// 地形：岸线、溪流、小路都算成“离边多远”的数据图，地面、海水、走路判断共用这一份。
import { DataTexture, RGBAFormat, HalfFloatType, LinearFilter, DataUtils, PlaneGeometry, Mesh, ShaderMaterial } from 'three';
import * as L from './layout.js';
import { smooth, clamp, hash } from '../core/spring.js';
import { cartoon, U, VERT, FRAG } from '../core/look.js';
const RES = 8, W = L.SIZE.w * RES, H = L.SIZE.h * RES, HW = L.SIZE.w / 2, HH = L.SIZE.h / 2;
export const curve = (P, closed, step = .5) => {
  const n = P.length, out = [], g = (i) => (closed ? P[(i + n) % n] : P[clamp(i, 0, n - 1)]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), k = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < k; j++) { const t = j / k, q = (m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t); out.push([q(0), q(1)]); }
  }
  if (!closed) out.push(P[n - 1]); return out;
};
const field = (v) => new Float32Array(W * H).fill(v);
// 每段只更新附近的格子，几十毫秒内算完
function stroke(F, pts, r, reach, closed) {
  for (let s = 0; s < pts.length - (closed ? 0 : 1); s++) {
    const [ax, az] = pts[s], [bx, bz] = pts[(s + 1) % pts.length], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1, w = typeof r === 'function' ? r(s / pts.length) : r;
    const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach + HW) * RES)), x1 = Math.min(W - 1, Math.ceil((Math.max(ax, bx) + reach + HW) * RES)), z0 = Math.max(0, Math.floor((Math.min(az, bz) - reach + HH) * RES)), z1 = Math.min(H - 1, Math.ceil((Math.max(az, bz) + reach + HH) * RES));
    for (let j = z0; j <= z1; j++) {
      const z = (j + .5) / RES - HH - az, row = j * W; for (let i = x0; i <= x1; i++) {
        const x = (i + .5) / RES - HW - ax; let t = (x * dx + z * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t; const u = x - dx * t, v = z - dz * t, q = F[row + i] + w; if (q > 0 && u * u + v * v >= q * q) continue; const d = Math.sqrt(u * u + v * v) - w; if (d < F[row + i]) F[row + i] = d;
      }
    }
  }
}
const disc = (F, [x, z, r], reach) => stroke(F, [[x, z], [x + .001, z]], r, reach + r);
let land, path, soil, lamp, shore;
export function buildGround(lamps) {
  const cs = curve(L.coast, true), edge = field(9); stroke(edge, cs, 0, 9, true);
  land = field(0); path = field(3); soil = field(3); lamp = field(0); shore = field(0);
  for (let j = 0; j < H; j++) {                    // 扫描线判断内外
    const z = (j + .5) / RES - HH, xs = [];
    for (let s = 0; s < cs.length; s++) { const [ax, az] = cs[s], [bx, bz] = cs[(s + 1) % cs.length]; if ((az > z) !== (bz > z)) xs.push(ax + (z - az) / (bz - az) * (bx - ax)); }
    xs.sort((a, b) => a - b);
    for (let i = 0; i < W; i++) { const x = (i + .5) / RES - HW; let c = 0; while (c < xs.length && xs[c] < x) c++; shore[j * W + i] = (c % 2 ? 1 : -1) * edge[j * W + i]; }
  }
  const wet = field(9); stroke(wet, curve(L.stream.pts), (t) => L.stream.w * (.8 + .5 * smooth(.6, 1, t) + .12 * Math.sin(t * 40)), 9); for (const p of L.ponds) disc(wet, p, 7);
  for (let i = 0; i < land.length; i++) land[i] = Math.min(shore[i], wet[i]);
  for (const p of L.paths) stroke(path, curve(p.pts), p.w, 3 + p.w); for (const p of L.plazas) disc(path, p, 3); for (const p of L.soil) disc(soil, p, 3);
  for (const [x, z, r, k] of lamps) {
    const x0 = Math.max(0, Math.floor((x - r * 2 + HW) * RES)), x1 = Math.min(W - 1, (x + r * 2 + HW) * RES), z0 = Math.max(0, Math.floor((z - r * 2 + HH) * RES)), z1 = Math.min(H - 1, (z + r * 2 + HH) * RES);
    for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) { const d2 = ((i + .5) / RES - HW - x) ** 2 + ((j + .5) / RES - HH - z) ** 2; lamp[j * W + i] += k * Math.exp(-d2 / (r * r) * 1.6); }
  }
  const d = new Uint16Array(W * H * 4), h = DataUtils.toHalfFloat;
  for (let i = 0; i < land.length; i++) { d[i * 4] = h(land[i]); d[i * 4 + 1] = h(path[i]); d[i * 4 + 2] = h(soil[i]); d[i * 4 + 3] = h(Math.min(lamp[i], 1.6)); }
  const t = new DataTexture(d, W, H, RGBAFormat, HalfFloatType); t.magFilter = t.minFilter = LinearFilter; t.needsUpdate = true;
  U.uMap.value = t; U.uMapRect.value.set(L.SIZE.w, L.SIZE.h);
}
const at = (F, x, z) => { const u = clamp((x + HW) * RES - .5, 0, W - 1.001), v = clamp((z + HH) * RES - .5, 0, H - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = j * W + i; return (F[o] * (1 - a) + F[o + 1] * a) * (1 - b) + (F[o + W] * (1 - a) + F[o + W + 1] * a) * b; };
export const landAt = (x, z) => at(land, x, z), pathAt = (x, z) => at(path, x, z), shoreAt = (x, z) => at(shore, x, z), soilAt = (x, z) => at(soil, x, z);
export const WATER = -.16;
export function height(x, z) {
  const d = landAt(x, z), s = shoreAt(x, z); let y = 0;
  for (const [hx, hz, r, k] of L.hills) { const q = Math.hypot(x - hx, z - hz) / r; if (q < 1) y += k * (1 - q * q) ** 2; }
  y *= smooth(.4, 3, d); const beach = -.12 + .12 * smooth(.2, 2, s);
  return d > 0 ? beach + y - .22 * (1 - smooth(0, .55, d)) : -.34 - .9 * smooth(0, 2.2, -d);
}
export function groundMesh() {
  const g = new PlaneGeometry(L.SIZE.w, L.SIZE.h, L.SIZE.w * 3, L.SIZE.h * 3).rotateX(-Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i)));
  g.computeVertexNormals(); g.deleteAttribute('uv');
  const m = cartoon({ key: 'ground', tint: false, rim: false, grain: false, color: /* glsl */`
    vec2 p = vW.xz; vec4 M = hdMap(p); vec4 n1 = texture2D(uNoise, p * .055), n2 = texture2D(uNoise, p * .31), n3 = texture2D(uNoise, p * 1.3);
    float wob = (n2.r - .5) * .5 + (n3.r - .5) * .16;
    // 草：大块明暗 + 编织般的小三角
    vec3 g1 = vec3(.262, .515, .090), g2 = vec3(.395, .640, .135), g3 = vec3(.176, .420, .085);
    vec3 c = mix(g1, g2, smoothstep(.36, .66, n1.r)); c = mix(c, g3, smoothstep(.55, .3, n1.r) * .5);
    vec2 q = p * 1.9; q.x += .5 * mod(floor(q.y), 2.); vec2 f = fract(q); float tri = step(abs(f.x - .5) * 2., 1. - f.y); c *= 1. + (tri - .5) * .055 * smoothstep(34., 14., length(vW - cameraPosition));
    c *= .93 + .14 * n3.b;
    // 沙
    float sd = M.r + wob * 1.1 - .95; vec3 sand = mix(vec3(.82, .62, .36), vec3(.93, .77, .50), n2.r) * (.95 + .1 * n3.b);
    sand = mix(sand, sand * vec3(.72, .66, .60), smoothstep(.42, .08, M.r));
    float isSand = smoothstep(.07, -.05, sd); c = mix(c, c * .72, smoothstep(.32, .0, sd) * (1. - isSand)); c = mix(c, sand, isSand);
    // 土
    float so = M.b + wob; vec3 dirt = vec3(.34, .19, .10) * (.85 + .35 * n2.r); c = mix(c, dirt, smoothstep(.06, -.06, so));
    // 石板路：圆石块，缝里长草
    float pd = M.g + wob * .55; float on = smoothstep(.05, -.05, pd);
    vec4 cb = texture2D(uNoise, p * .205 + n2.r * .015); float stone = smoothstep(.10, .24, cb.g - smoothstep(-.32, .02, pd) * .34);
    vec3 st = mix(vec3(.80, .68, .50), vec3(.93, .83, .66), cb.a) * (.90 + .16 * smoothstep(.1, .75, cb.g)) * (.95 + .09 * n3.b);
    vec3 joint = mix(vec3(.60, .47, .30), c, .35); c = mix(c * (1. - .22 * smoothstep(.35, .0, pd) * (1. - on)), mix(joint, st, stone), on);
    diffuseColor.rgb = c;` });
  const o = new Mesh(g, m); o.receiveShadow = true; return o;
}
export function seaMesh() {
  const g = new PlaneGeometry(420, 420, 90, 90).rotateX(-Math.PI / 2);
  const m = new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `${VERT}\nvoid main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,
    fragmentShader: `#include <common>\n${FRAG}\nvoid main(){
      vec2 p = vW.xz, e = abs(p) / (uMapRect * .5); float ins = step(max(e.x, e.y), .985); float d = mix(-9., hdMap(p).r, ins); float dep = -d;
      vec2 w1 = vec2(uTime * .012, uTime * .008); float a = texture2D(uNoise, p * .045 + w1).r, b = texture2D(uNoise, p * .06 - w1 * 1.3 + .3).r;
      vec3 c = mix(vec3(.23, .80, .78), vec3(.035, .50, .66), smoothstep(.1, 3.2, dep + (a - .5) * 1.4)); c = mix(c, vec3(.02, .36, .58), smoothstep(3., 9., dep) * .75);
      vec2 r = p * .13 + (vec2(a, b) - .5) * .3; float rp = texture2D(uNoise, r + w1 * 1.6).g; float net = smoothstep(.16, .0, rp) * smoothstep(.46, .68, b) * smoothstep(.40, .62, texture2D(uNoise, p * .09 - w1 * 2.).r); c += vec3(.30, .42, .40) * net * .34;
      float wob = (texture2D(uNoise, p * .22 + w1 * 2.).r - .5) * .55; float t = uTime * .55 + a * 3.;
      float f1 = smoothstep(.17, .10, abs(dep - .02 + wob * .35)); float ring = fract(t * .28); float f2 = smoothstep(.09, .03, abs(dep - .25 - ring * .95 + wob)) * (1. - ring) * smoothstep(0., .15, ring);
      float foam = clamp(f1 + f2 * .8, 0., 1.); c = mix(c, vec3(.96, 1., .98), foam);
      c *= mix(vec3(1.), vec3(.10, .17, .36), uNight); c += hdLamp(p, 0.) * .5; c += vec3(.5, .6, .8) * net * uNight * .06;
      float al = mix(.80, .97, smoothstep(.0, 1.6, dep)); al = max(al, foam); gl_FragColor = vec4(hdFog(c), al * smoothstep(-.35, -.05, dep + .12));
      #include <colorspace_fragment>
    }` });
  const o = new Mesh(g, m); o.position.y = WATER; o.renderOrder = 2; o.frustumCulled = false; return o;
}
