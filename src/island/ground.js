// 地形：岸线、溪流、小路都算成“离边多远”的数据图，地面、海水、走路判断共用这一份。
import { DataTexture, RGBAFormat, HalfFloatType, LinearFilter, DataUtils, PlaneGeometry, BufferGeometry, BufferAttribute, Group, Mesh, ShaderMaterial } from 'three';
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
let land, path, soil, lamp, shore, pave, turf;
// lamps: [x, z, 半径, 亮度]
export function buildGround(lamps) {
  const cs = curve(L.coast, true), edge = field(9); stroke(edge, cs, 0, 9, true);
  land = field(0); pave = field(3); path = field(3); soil = field(3); lamp = field(0); shore = field(0);
  for (let j = 0; j < H; j++) {                    // 扫描线判断内外
    const z = (j + .5) / RES - HH, xs = [];
    for (let s = 0; s < cs.length; s++) { const [ax, az] = cs[s], [bx, bz] = cs[(s + 1) % cs.length]; if ((az > z) !== (bz > z)) xs.push(ax + (z - az) / (bz - az) * (bx - ax)); }
    xs.sort((a, b) => a - b);
    for (let i = 0; i < W; i++) { const x = (i + .5) / RES - HW; let c = 0; while (c < xs.length && xs[c] < x) c++; shore[j * W + i] = (c % 2 ? 1 : -1) * edge[j * W + i]; }
  }
  const wet = field(9); stroke(wet, curve(L.stream.pts), (t) => L.stream.w * (.8 + .5 * smooth(.6, 1, t) + .12 * Math.sin(t * 40)), 9); for (const p of L.ponds) disc(wet, p, 7);
  for (let i = 0; i < land.length; i++) land[i] = Math.min(shore[i], wet[i]);
  for (const p of L.paths) { const c = curve(p.pts); stroke(path, c, p.w, 3 + p.w); if (!p.dirt) stroke(pave, c, p.w, 2 + p.w); } for (const p of L.plazas) { disc(path, p, 3); disc(pave, p, 2); } for (const p of L.soil) disc(soil, p, 3);
  turf = land.slice(); const sandy = field(3); for (const p of L.sands) disc(sandy, p, 1.2); for (let i = 0; i < turf.length; i++) if (turf[i] > .55 && sandy[i] < .6) turf[i] = Math.min(turf[i], .55 + .4 * smooth(-.5, .1, sandy[i]) + smooth(.05, .6, sandy[i]) * 3);
  for (const [x, z, r, k] of lamps) {
    const x0 = Math.max(0, Math.floor((x - r * 2 + HW) * RES)), x1 = Math.min(W - 1, (x + r * 2 + HW) * RES), z0 = Math.max(0, Math.floor((z - r * 2 + HH) * RES)), z1 = Math.min(H - 1, (z + r * 2 + HH) * RES);
    for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) { const d2 = ((i + .5) / RES - HW - x) ** 2 + ((j + .5) / RES - HH - z) ** 2; lamp[j * W + i] += k * Math.exp(-d2 / (r * r) * 1.6); }
  }
}
// 交给显卡的数据图。wets: 泡在水里的东西 [x, z, 半径]，浪花绕着它们转
export function inkMap(wets = []) {
  const rock = field(3); for (const p of wets) disc(rock, p, 3); for (let i = 0; i < land.length; i++) if (land[i] < .3) soil[i] = Math.min(rock[i], 3);   // 水里这一格改存“离石头、木桩多远”
  const d = new Uint16Array(W * H * 4), h = DataUtils.toHalfFloat;
  for (let i = 0; i < land.length; i++) { d[i * 4] = h(turf[i]); d[i * 4 + 1] = h(path[i]); d[i * 4 + 2] = h(soil[i]); d[i * 4 + 3] = h(Math.min(lamp[i], 1.6)); }
  const t = new DataTexture(d, W, H, RGBAFormat, HalfFloatType); t.magFilter = t.minFilter = LinearFilter; t.needsUpdate = true;
  U.uMap.value = t; U.uMapRect.value.set(L.SIZE.w, L.SIZE.h);
}
const at = (F, x, z) => { const u = clamp((x + HW) * RES - .5, 0, W - 1.001), v = clamp((z + HH) * RES - .5, 0, H - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = j * W + i; return (F[o] * (1 - a) + F[o + 1] * a) * (1 - b) + (F[o + W] * (1 - a) + F[o + W + 1] * a) * b; };
export const landAt = (x, z) => at(land, x, z), pathAt = (x, z) => at(path, x, z), shoreAt = (x, z) => at(shore, x, z), soilAt = (x, z) => at(soil, x, z), paveAt = (x, z) => at(pave, x, z), turfAt = (x, z) => at(turf, x, z);   // turf：草皮离边多远，沙滩上小于 .95
export const WATER = -.16;
export function height(x, z) {
  const d = landAt(x, z), s = shoreAt(x, z); let y = 0;
  for (const [hx, hz, r, k] of L.hills) { const q = Math.hypot(x - hx, z - hz) / r; if (q < 1) y += k * (1 - q * q) ** 2; }
  y *= smooth(.4, 3, d); const beach = -.12 + .12 * smooth(.2, 2, s);
  y += .11 * smooth(.72, 1.12, turfAt(x, z));                 // 草皮比沙滩高一截
  return d > 0 ? beach + y - .22 * (1 - smooth(0, .55, d)) : -.34 - .9 * smooth(0, 2.2, -d);
}
// 草地的底色：地面和草叶共用，草才像从地里长出来的
export const LAWN = /* glsl */`
vec3 hdLawn(vec2 p){ vec4 a = texture2D(uNoise, p * .047), b = texture2D(uNoise, p * .19 + .37); float k = a.r * .72 + b.r * .28;
  vec3 c = mix(vec3(.115, .335, .062), vec3(.235, .470, .066), smoothstep(.34, .50, k)); c = mix(c, vec3(.400, .590, .100), smoothstep(.50, .68, k)); return mix(c, vec3(.52, .60, .15), smoothstep(.66, .80, b.r) * .35); }`;
export const SWASH = /* glsl */`float hdSwash(vec2 p){ return .085 * sin(uTime * .85 + textureLod(uNoise, p * .035, 0.).r * 16.); }`;
let gm, sm; export const groundMat = () => (gm ||= cartoon({ key: 'ground', tint: false, rim: false, grain: false, surf: true, fragmentHead: LAWN + SWASH, color: /* glsl */`
    vec2 p = vW.xz; vec4 M = hdMap(p), n2 = texture2D(uNoise, p * .31), n3 = texture2D(uNoise, p * 1.3); float wob = (n2.r - .5) * .5 + (n3.r - .5) * .16, far = smoothstep(80., 30., length(vW - cameraPosition));
    vec2 gx = dFdx(p), gy = dFdy(p); const mat2 RT = mat2(.8, .6, -.6, .8);   // 用不到的那几层不查：草地占大半，只花草的钱
    // 草：一笔一笔的草叶，大块冷暖
    float mb = smoothstep(.42, .58, texture2D(uNoise, p * .11 + .7).r); vec4 bl = mb > .99 ? vec4(0.) : textureGrad(uMat, vec3(p * .30, 8.), gx * .30, gy * .30); if (mb > .01) bl = mix(bl, textureGrad(uMat, vec3(RT * p * .23 + .4, 8.), RT * gx * .23, RT * gy * .23), mb);
    vec3 c = hdLawn(p) * (.60 + .74 * bl.a); vec2 nd = (bl.rg - .502) * 1.5;
    // 沙：干沙、湿沙、水退下去留的一道亮边
    float sd = M.r + wob * 1.1 - .95, isSand = smoothstep(.04, -.04, sd); vec3 sand = vec3(0.); c *= 1. - .42 * smoothstep(.22, .0, sd) * (1. - isSand);
    if (isSand > 0.) { vec4 st = textureGrad(uMat, vec3(p * .27, 9.), gx * .27, gy * .27); sand = mix(vec3(.90, .69, .40), vec3(1.0, .87, .60), n2.r * .7 + st.a * .3) * (.80 + .36 * st.a);
      float tide = M.r - .30 - hdSwash(p) - (n3.r - .5) * .10, wet = smoothstep(.22, .0, tide); sand = mix(sand, sand * vec3(.62, .56, .52), wet); sand *= 1. - .10 * smoothstep(.05, .0, abs(tide - .36));
      c = mix(c, sand, isSand); nd = mix(nd, (st.rg - .502) * 1.6 * (1. - wet * .7), isSand); hdGloss = isSand * wet * .42; c *= 1. - .30 * isSand * smoothstep(-.26, -.02, sd); }
    // 土；路：石板是真的石头，这里只画石板底下的土和苔；土路就是踩实的土
    float so = mix(3., M.b, step(.35, M.r)) + wob * .8, isSoil = smoothstep(.05, -.05, so), pd = M.g + wob * .42, on = smoothstep(.06, -.10, pd); vec4 dt = isSoil + on > 0. ? textureGrad(uMat, vec3(p * .42, 10.), gx * .42, gy * .42) : vec4(.5);
    vec3 dirt = mix(vec3(.20, .105, .055), vec3(.42, .25, .135), dt.a) * (.86 + .3 * n2.r); c = mix(c * (1. - .3 * smoothstep(.2, .0, so)), dirt, isSoil); nd = mix(nd, (dt.rg - .502) * 2.6, isSoil);
    vec3 bed = mix(vec3(.37, .255, .145), vec3(.60, .45, .27), dt.a * .6 + n2.r * .5) * .92; bed = mix(bed, c * .82, smoothstep(.52, .66, n2.r + (n3.r - .5) * .5) * .75);
    c = mix(mix(c, c * vec3(1.06, .98, .8), smoothstep(.5, .05, pd) * .4 * (1. - isSand)), mix(bed, sand, isSand), on); nd = mix(nd, (dt.rg - .502) * 1.8, on * (1. - isSand));
    hdNudge = vec3(nd.x, 0., nd.y) * far; diffuseColor.rgb = c;` }));
export function groundMesh() {
  const Q = 4, nx = L.SIZE.w * Q + 1, nz = L.SIZE.h * Q + 1, Y = new Float32Array(nx * nz), X = (i) => i / Q - HW, Z = (j) => j / Q - HH; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) Y[j * nx + i] = height(X(i), Z(j));
  const m = groundMat();
  // 按 12 格一块切开，看不见的不画；深水底下不铺
  const g = new Group(), S = 12 * Q; for (let bj = 0; bj < nz - 1; bj += S) for (let bi = 0; bi < nx - 1; bi += S) {
    const id = new Map(), pos = [], nor = [], idx = [], v = (i, j) => { const k = j * nx + i; let q = id.get(k); if (q === undefined) { q = pos.length / 3; id.set(k, q); pos.push(X(i), Y[k], Z(j)); const l = Y[k - (i > 0)], r = Y[k + (i < nx - 1)], u = Y[k - (j > 0 ? nx : 0)], d = Y[k + (j < nz - 1 ? nx : 0)], a = (l - r) * Q / 2, b = (u - d) * Q / 2, s = Math.hypot(a, 1, b); nor.push(a / s, 1 / s, b / s); } return q; };
    for (let j = bj; j < Math.min(bj + S, nz - 1); j++) for (let i = bi; i < Math.min(bi + S, nx - 1); i++) { if (landAt(X(i), Z(j)) < -2.6) continue; const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); if ((i + j) % 2) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); }
    if (!idx.length) continue; const q = new BufferGeometry(); q.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); q.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3)); q.setIndex(idx); q.computeBoundingSphere(); q.boundingSphere.radius += 2; const o = new Mesh(q, m); o.receiveShadow = true; o.matrixAutoUpdate = false; g.add(o);
  }
  return g;
}
export const seaMat = () => (sm ||= new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false,
    vertexShader: `${VERT}\nvoid main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,
    fragmentShader: `#include <common>\n${FRAG}\n${SWASH}\nvoid main(){
      vec2 p = vW.xz, e = abs(p) / (uMapRect * .5); float ins = step(max(e.x, e.y), .985); vec4 M = mix(vec4(-9., 0., 3., 0.), hdMap(p), ins); float dep = -M.r;
      vec2 w1 = vec2(uTime * .012, uTime * .008); float a = texture2D(uNoise, p * .045 + w1).r, b = texture2D(uNoise, p * .06 - w1 * 1.3 + .3).r, f = texture2D(uNoise, p * .24 + w1 * 2.).r;
      // 由浅到深四层
      float D = dep + (a - .5) * 1.5 + (f - .5) * .3; vec3 c = mix(vec3(.42, .86, .74), vec3(.10, .70, .72), smoothstep(-.1, .9, D)); c = mix(c, vec3(.030, .50, .65), smoothstep(.8, 2.7, D)); c = mix(c, vec3(.014, .315, .54), smoothstep(2.6, 8., D));
      // 水光：两层网交错，浅处映在沙上，深处只剩零星闪光
      vec2 k = p * .20 + (vec2(a, b) - .5) * .35; float n1 = texture(uMat, vec3(k + w1 * 1.5, 11.)).a, n2 = texture(uMat, vec3(k * 1.27 - w1 * 1.9 + .37, 11.)).a, net = min(n1, n2) * 1.7;
      c += vec3(.42, .50, .40) * net * (.16 + .50 * smoothstep(2.6, .2, dep)); c *= .94 + .12 * smoothstep(.35, .65, b);
      vec2 gx = dFdx(p), gy = dFdy(p); float gl = b < .44 ? 0. : smoothstep(.68, .98, textureGrad(uMat, vec3(p * .31 + w1 * 3.2, 11.), gx * .31, gy * .31).a * textureGrad(uMat, vec3(p * .23 - w1 * 2.7, 11.), gx * .23, gy * .23).a * 1.9 * smoothstep(.44, .60, b)); c += gl * .55 * (1. - uNight * .6);
      c *= mix(.72, 1., hdCloud(p)) / .999;
      // 岸边：贴岸一道厚的，往外两道碎的，越远越花
      float foam = 0., sw = 0.; if (dep < 2.4 || M.b < .9) {   // 深水没有泡沫
      float lace = textureGrad(uMat, vec3(p * .62 + (vec2(b, a) - .5) * .5, 11.), gx * .62, gy * .62).a, wob = (f - .5) * .42; sw = hdSwash(p); float q = dep + .30 + sw + wob * .35;
      float f1 = smoothstep(.20, .09, abs(q - .10)) * (.72 + .28 * lace); f1 = max(f1, smoothstep(.52, .16, q) * smoothstep(.10, .5, lace) * .85);
      float r = fract(uTime * .10 + a * 1.2), f2 = smoothstep(.13, .03, abs(dep - .22 - (1. - r) * .75 + wob * .9)) * smoothstep(.0, .25, r) * smoothstep(1., .7, r) * smoothstep(.10, .42, lace + r * .25);
      float r3 = fract(r + .5), f3 = smoothstep(.10, .02, abs(dep - .22 - (1. - r3) * 1.45 + wob * 1.4)) * smoothstep(.0, .3, r3) * smoothstep(1., .75, r3) * smoothstep(.28, .6, lace + f * .3);
      float o = M.b + (f - .5) * .16 + (lace - .4) * .05, ro = fract(uTime * .22 + a * 2.), f4 = smoothstep(.10, .03, o - .01 - sw * .3) * (.55 + .5 * lace) + smoothstep(.07, .02, abs(o - .10 - ro * .42)) * (1. - ro) * .7;
      foam = clamp(f1 + f2 * .85 + f3 * .6 + f4, 0., 1.); c *= 1. - .16 * smoothstep(.42, .0, abs(q - .34)) * (1. - foam); c = mix(c, vec3(.97, 1., .985), foam); }
      c *= mix(vec3(1.), vec3(.085, .155, .34), uNight); c += hdLamp(p, 0.) * (.28 + .5 * net); c += vec3(.5, .62, .85) * (gl * .35 + net * .05) * uNight;
      float al = mix(.50, .97, smoothstep(-.1, 2.1, dep)); al = max(al, foam * .97); gl_FragColor = vec4(hdFog(c), al * smoothstep(-.42, -.24, dep + sw * .5));
      #include <colorspace_fragment>
    }` }));
export function seaMesh() {
  const g = new PlaneGeometry(420, 420, 90, 90).rotateX(-Math.PI / 2);
  const m = seaMat();
  const o = new Mesh(g, m); o.position.y = WATER; o.renderOrder = 2; o.frustumCulled = false; return o;
}
