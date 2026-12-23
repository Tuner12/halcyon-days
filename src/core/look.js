// 全站共用的质感：暖主光、冷暗部、材质纹理和凹凸、随风摆、地平线微弯、夜里窗灯。所有 3D 物体都走这里。
import { ShaderChunk, MeshLambertMaterial, Color, Vector2, Vector3, Matrix4, DataTexture, DataArrayTexture, RGBAFormat, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter } from 'three';
import { assetUrl } from './assets.js';

// 一张可平铺的噪声图：R 云状起伏  G 石块边缘  B 细颗粒  A 石块编号
function noiseTexture(N = 512) {
  const d = new Uint8Array(N * N * 4), rnd = (() => { let a = 7; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; })();
  const lat = (n) => { const g = Float32Array.from({ length: n * n }, rnd); return (x, y) => { const i = Math.floor(x * n), j = Math.floor(y * n), u = x * n - i, v = y * n - j, f = u * u * (3 - 2 * u), h = v * v * (3 - 2 * v), q = (a, b) => g[(b % n) * n + (a % n)]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - h) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * h; }; };
  const a = lat(5), b = lat(11), c = lat(23), e = lat(128), M = 9, cell = Array.from({ length: M * M }, () => [rnd() * .72 + .14, rnd() * .72 + .14, rnd()]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, cx = u * M, cy = v * M, ix = Math.floor(cx), iy = Math.floor(cy); let f1 = 9, f2 = 9, id = 0;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = cell[((iy + j + M) % M) * M + ((ix + i + M) % M)], dx = ix + i + q[0] - cx, dy = iy + j + q[1] - cy, r = Math.sqrt(dx * dx + dy * dy); if (r < f1) { f2 = f1; f1 = r; id = q[2]; } else if (r < f2) f2 = r; }
    const o = (y * N + x) * 4; d[o] = (a(u, v) * .55 + b(u, v) * .3 + c(u, v) * .15) * 255; d[o + 1] = Math.min(1, (f2 - f1) * 1.6) * 255; d[o + 2] = (e(u, v) * .6 + rnd() * .4) * 255; d[o + 3] = id * 255;
  }
  const t = new DataTexture(d, N, N, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const none = new DataTexture(new Uint8Array(4), 1, 1, RGBAFormat); none.needsUpdate = true;
// 材质图：mat.webp 是 12 格灰度高度图（tools/tex.py 画的），读进来现算凹凸。RG 斜度  A 高低；没读到之前是平的
const layers = (d, n, k) => { const t = new DataArrayTexture(d, n, n, k); t.format = RGBAFormat; t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = n > 1 ? LinearMipmapLinearFilter : LinearFilter; t.generateMipmaps = n > 1; t.needsUpdate = true; return t; };
const flat = layers(new Uint8Array(4 * 12).fill(128), 1, 12);
export const U = {
  uTime: { value: 0 }, uNight: { value: 0 }, uFocus: { value: new Vector3() }, uBend: { value: 0.0022 }, uNoise: { value: null }, uMat: { value: flat },
  uMap: { value: none }, uMapRect: { value: new Vector2(1, 1) },   // 地面数据图：陆地距离、路距离、土、灯光
  uFog: { value: new Color(0x9fe3ee) }, uFogRange: { value: new Vector2(60, 160) }, uRim: { value: new Color(0xfff2cf) },
  uShade: { value: null }, uShadeMat: { value: new Matrix4() }, uSunC: { value: new Color() }, uSkyC: { value: new Color() }, uGrdC: { value: new Color() },   // 小岛的影子深度图：硬件比较，四次采样就够软
  uIsle: { value: 0 }, uSun: { value: new Vector3(-.42, .65, .63) }, uHero: { value: new Vector3(0, -99, 0) },   // 只有画小岛时 uIsle = 1：云影、冷暖分离才打开，屋里不受影响
};
export function initLook() { U.uNoise.value ||= noiseTexture(); }
let mat; export const loadMat = () => (mat ||= (async () => {
  const img = await createImageBitmap(await (await fetch(assetUrl('mat.webp'))).blob(), { colorSpaceConversion: 'none' }), S = img.width / 4, c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const out = new Uint8Array(S * S * 4 * 12), h = new Uint8Array(S * S);
  for (let k = 0; k < 12; k++) {
    const d = x.getImageData((k % 4) * S, (k >> 2) * S, S, S).data, o = k * S * S * 4; for (let i = 0; i < h.length; i++) h[i] = d[i * 4];
    for (let j = 0; j < S; j++) { const up = ((j + S - 1) % S) * S, dn = ((j + 1) % S) * S, row = j * S; for (let i = 0; i < S; i++) { const l = (i + S - 1) % S, r = (i + 1) % S, q = o + (row + i) * 4; out[q] = 128 + (h[row + l] - h[row + r]) * .7; out[q + 1] = 128 + (h[up + i] - h[dn + i]) * .7; out[q + 2] = 255; out[q + 3] = h[row + i]; } }
  }
  U.uMat.value = layers(out, S, 12);
})().catch(() => { mat = null; }));
export const bendY = (x, z) => { const dz = z - U.uFocus.value.z, dx = x - U.uFocus.value.x; return -U.uBend.value * (dz * dz + dx * dx * .35); };

export const VERT = /* glsl */`
uniform float uTime, uBend; uniform vec3 uFocus; varying vec3 vW;
vec3 hdBend(vec3 p){ vec2 d = p.xz - uFocus.xz; p.y -= uBend * (d.y*d.y + d.x*d.x*.35); return p; }`;
export const FRAG = /* glsl */`
uniform float uTime, uNight, uIsle; uniform sampler2D uNoise, uMap; uniform mediump sampler2DArray uMat; uniform vec2 uMapRect, uFogRange; uniform vec3 uFog, uRim, uSun, uHero; varying vec3 vW;
vec4 hdMap(vec2 p){ return texture2D(uMap, p / uMapRect + .5); }
vec3 hdLamp(vec2 p, float y){ if (uNight < .004) return vec3(0.); return vec3(1., .60, .24) * hdMap(p).a * uNight * smoothstep(4.5, .0, y); }
float hdCloud(vec2 p){ return 1. - .34 * uIsle * (1. - uNight) * smoothstep(.50, .64, texture2D(uNoise, p * .0125 + uTime * vec2(-.0042, .0014)).r); }
// 材质图自己算层级：带梯度的采样在苹果显卡上慢四倍
float hdLod(vec2 a, vec2 b){ return .25 * log2(max(dot(a, a) * dot(b, b), 1e-20)) + log2(float(textureSize(uMat, 0).x)); }
vec3 hdFog(vec3 c){ float d = length(vW - cameraPosition); return mix(c, uFog, smoothstep(uFogRange.x, uFogRange.y, d)); }`;
// 每种材质：[每米重复几次, 深浅, 凹凸, 高光]，序号和 lib.py 的 LAYER 一致；1 木 4 瓦 7 树皮顺着纹理走，其余按朝向投影
const SURF = /* glsl */`
const vec4 HD_M[9] = vec4[9](vec4(0.), vec4(.60, .50, .95, .10), vec4(.55, .34, 1.25, .04), vec4(.42, .15, .55, .0), vec4(.75, .34, .9, .10), vec4(1.1, .18, .6, .0), vec4(.9, .22, .7, .85), vec4(.55, .42, 1.2, .0), vec4(.8, .5, 1.3, .0));
float hdGloss = 0.;
void hdSurf(inout vec3 c, inout vec3 N, vec3 uvm, vec3 o, vec3 on){
  vec3 ox = dFdx(o), oy = dFdy(o), px = dFdx(vW), py = dFdy(vW); vec2 ux = dFdx(uvm.xy), uy = dFdy(uvm.xy), uv = uvm.xy; int L = int(uvm.z + .5); if (L < 1 || L > 8) return;
  vec4 M = HD_M[L]; if (L != 1 && L != 4 && L != 7) { vec3 a = abs(on); if (a.y > max(a.x, a.z)) { uv = o.xz; ux = ox.xz; uy = oy.xz; } else if (a.x > a.z) { uv = o.zy; ux = ox.zy; uy = oy.zy; } else { uv = o.xy; ux = ox.xy; uy = oy.xy; } }
  ux *= M.x; uy *= M.x; vec4 t = textureLod(uMat, vec3(uv * M.x, float(L - 1)), hdLod(ux, uy)); float k = (t.a - .5) * 2. * M.y;
  c *= 1. + k; c = pow(c, vec3(1. - k * .35)); hdGloss = M.w * (.6 + t.a * .8);
  vec3 q2 = cross(py, N), q1 = cross(N, px), T = q2 * ux.x + q1 * uy.x, B = q2 * ux.y + q1 * uy.y; float s = max(dot(T, T), dot(B, B)); vec2 n = (t.rg - .502) * 2. * M.z; if (s > 0.) N = normalize(N + (T * n.x + B * n.y) * inversesqrt(s)); }`;

// 影子：一次硬件比较自带 2×2 柔化，四个点错开半格，和原来十七次采样的软边一样，便宜得多
const SHADE = /* glsl */`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
uniform highp sampler2DShadow uShade;
float hdShade(vec2 size, float bias, vec4 c){ vec3 p = c.xyz / c.w; p.z += bias; if (p.z > 1. || p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) return 1.; vec2 t = .75 / size;
  return (texture(uShade, p + vec3(-t.x, -t.y, 0.)) + texture(uShade, p + vec3(t.x, -t.y, 0.)) + texture(uShade, p + vec3(-t.x, t.y, 0.)) + texture(uShade, p + vec3(t.x, t.y, 0.))) * .25; }
#endif`;
const LIGHTS = ShaderChunk.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \], directionalLightShadow\.shadowMapSize, directionalLightShadow\.shadowIntensity, directionalLightShadow\.shadowBias, directionalLightShadow\.shadowRadius,/, 'hdShade( directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias,');
// 给 Lambert 材质加上共同质感。opts: sway 摆动 / color 片元里改底色的 glsl / vertex 顶点里改 transformed
//   surf: true 时 color 片元可以调 hdNudge = 世界空间里的法线偏移；leaf: true 法线不翻面、背光透亮；fade: true 挡住小人的地方化开
export function cartoon(opts = {}) {
  const m = new MeshLambertMaterial({ color: 0xffffff, ...opts.params });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, opts.uniforms || {});
    const tint = opts.tint !== false;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${VERT}\nuniform float uNight, uIsle; uniform sampler2D uNoise; varying float vCloud;\n${tint ? 'attribute vec4 tint; attribute float sway; attribute vec4 uvm; varying vec4 vTint; varying vec3 vUvm, vO, vON;' : ''}\n${opts.vertexHead || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${tint ? 'vTint = vec4(pow(tint.rgb, vec3(2.2)), tint.a); vUvm = vec3(uvm.xy / 256., uvm.z); vO = position; vON = normal;' : ''}\n${opts.vertex || ''}`)
      .replace('#include <project_vertex>', /* glsl */`
        vec4 hdP = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          hdP = instanceMatrix * hdP;
        #endif
        vec3 hdW = (modelMatrix * hdP).xyz;
        ${tint ? `float hdS = sway * .11; float hdT = uTime * 1.5 + hdW.x * .5 + hdW.z * .35;
        hdW.x += hdS * (sin(hdT) * .6 + sin(hdT * 2.3 + hdW.z) * .25) * (.4 + transformed.y * .2); hdW.z += hdS * cos(hdT * .8) * .3;` : ''}
        ${opts.wind || ''}
        vCloud = uIsle * (1. - uNight) < .004 ? 1. : 1. - .34 * uIsle * (1. - uNight) * smoothstep(.50, .64, textureLod(uNoise, hdW.xz * .0125 + uTime * vec2(-.0042, .0014), 0.).r);   // 云影很大块，逐顶点就够
        vW = hdW; vec4 mvPosition = viewMatrix * vec4(hdBend(hdW), 1.); gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${FRAG}\nvarying float vCloud;\n${tint ? 'varying vec4 vTint; varying vec3 vUvm, vO, vON;' + SURF : 'float hdGloss = 0.;'}\nvec3 hdNudge = vec3(0.);\n${opts.fragmentHead || ''}`)
      .replace('#include <color_fragment>', /* glsl */`
        float hdGlow = 0.; vec3 hdWN = vec3(0., 1., 0.); ${tint ? 'diffuseColor.rgb *= vTint.rgb; hdGlow = vTint.a;' : ''}
        #ifdef USE_INSTANCING_COLOR
          diffuseColor.rgb *= vColor;
        #endif
        ${opts.fade ? `{ vec3 hd = uHero - cameraPosition; float t = dot(vW - cameraPosition, hd) / dot(hd, hd), g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (t < .965 && smoothstep(.45, 1.25, length(vW - cameraPosition - hd * t)) * .92 + .08 < g) discard; }` : ''}
        ${opts.grain === false ? '' : (tint ? 'if (uIsle < .5) ' : '') + 'diffuseColor.rgb *= .97 + .06 * texture2D(uNoise, vW.xz * .9 + vW.y * vec2(.7, 1.1)).b;'}
        ${opts.color || ''}`)
      .replace('#include <shadowmap_pars_fragment>', `#include <shadowmap_pars_fragment>\n${SHADE}`).replace('#include <lights_fragment_begin>', LIGHTS)
      .replace('#include <normal_fragment_begin>', opts.leaf ? 'vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;' : '#include <normal_fragment_begin>')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${tint || opts.surf ? `hdWN = inverseTransformDirection(normal, viewMatrix); ${tint ? 'hdSurf(diffuseColor.rgb, hdWN, vUvm, vO, vON);' : ''} hdWN = normalize(hdWN + hdNudge); normal = normalize((viewMatrix * vec4(hdWN, 0.)).xyz);` : ''}`)
      .replace('#include <emissivemap_fragment>', /* glsl */`
        vec3 hdV = normalize(cameraPosition - vW); vec3 hdN = inverseTransformDirection(normal, viewMatrix);
        ${opts.rim === false ? '' : 'totalEmissiveRadiance += diffuseColor.rgb * uRim * pow(1. - max(dot(hdN, hdV), 0.), 3.) * .35 * max(hdN.y + .4, 0.) * (1. - uNight * .7);'}
        totalEmissiveRadiance += diffuseColor.rgb * hdGlow * mix(.18, 1.15, uNight);
        totalEmissiveRadiance += diffuseColor.rgb * hdLamp(vW.xz, vW.y) * (.55 + .45 * abs(hdN.y));`)
      .replace('#include <opaque_fragment>', /* glsl */`
        { vec3 dD = reflectedLight.directDiffuse * vCloud, iD = reflectedLight.indirectDiffuse; float lit = clamp(dot(dD, vec3(.333)) / (dot(diffuseColor.rgb, vec3(.24)) + .002), 0., 1.);
          ${opts.leaf ? 'dD += diffuseColor.rgb * vec3(.95, 1., .35) * max(dot(-hdN, uSun), 0.) * .22 * (1. - uNight);' : ''}
          vec3 hs = normalize(uSun + hdV); float sp = hdGloss <= 0. ? 0. : hdGloss * pow(max(dot(hdN, hs), 0.), mix(18., 42., step(.5, hdGloss))) * (.15 + .85 * lit) * (1. - .75 * uNight);
          iD *= mix(vec3(1.), mix(vec3(.80, .92, 1.20), vec3(1.05, 1., .94), lit), uIsle * (1. - .5 * uNight)); outgoingLight = dD + iD + totalEmissiveRadiance + sp * mix(vec3(1., .95, .85), diffuseColor.rgb * 3., step(.5, hdGloss)) * uIsle; }
        outgoingLight = hdFog(outgoingLight);\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => (opts.key || 'cartoon') + (opts.fade ? '-fade' : ''); return m;
}
let solid, veil; export const solidMat = () => (solid ||= cartoon()), veilMat = () => (veil ||= cartoon({ fade: true }));
