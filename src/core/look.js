// 全站共用的卡通质感：软光、绒面颗粒、随风摆、地平线微弯、夜里窗灯。所有 3D 物体都走这里。
import { MeshLambertMaterial, Color, Vector2, Vector3, DataTexture, RGBAFormat, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter } from 'three';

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
  const t = new DataTexture(d, N, N, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const none = new DataTexture(new Uint8Array(4), 1, 1, RGBAFormat); none.needsUpdate = true;
export const U = {
  uTime: { value: 0 }, uNight: { value: 0 }, uFocus: { value: new Vector3() }, uBend: { value: 0.0022 }, uNoise: { value: null },
  uMap: { value: none }, uMapRect: { value: new Vector2(1, 1) },   // 地面数据图：陆地距离、路距离、土、灯光
  uFog: { value: new Color(0x9fe3ee) }, uFogRange: { value: new Vector2(60, 160) }, uRim: { value: new Color(0xfff2cf) },
};
export function initLook() { U.uNoise.value ||= noiseTexture(); }
export const bendY = (x, z) => { const dz = z - U.uFocus.value.z, dx = x - U.uFocus.value.x; return -U.uBend.value * (dz * dz + dx * dx * .35); };

export const VERT = /* glsl */`
uniform float uTime, uBend; uniform vec3 uFocus; varying vec3 vW;
vec3 hdBend(vec3 p){ vec2 d = p.xz - uFocus.xz; p.y -= uBend * (d.y*d.y + d.x*d.x*.35); return p; }`;
export const FRAG = /* glsl */`
uniform float uTime, uNight; uniform sampler2D uNoise, uMap; uniform vec2 uMapRect, uFogRange; uniform vec3 uFog, uRim; varying vec3 vW;
vec4 hdMap(vec2 p){ return texture2D(uMap, p / uMapRect + .5); }
vec3 hdLamp(vec2 p, float y){ return vec3(1., .62, .26) * hdMap(p).a * uNight * smoothstep(4.5, .0, y); }
vec3 hdFog(vec3 c){ float d = length(vW - cameraPosition); return mix(c, uFog, smoothstep(uFogRange.x, uFogRange.y, d)); }`;

// 给 Lambert 材质加上共同质感。opts: sway 摆动 / color 片元里改底色的 glsl / vertex 顶点里改 transformed
export function cartoon(opts = {}) {
  const m = new MeshLambertMaterial({ color: 0xffffff, ...opts.params });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, opts.uniforms || {});
    const tint = opts.tint !== false;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\n${VERT}\n${tint ? 'attribute vec4 tint; attribute float sway; varying vec4 vTint;' : ''}\n${opts.vertexHead || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${tint ? 'vTint = vec4(pow(tint.rgb, vec3(2.2)), tint.a);' : ''}\n${opts.vertex || ''}`)
      .replace('#include <project_vertex>', /* glsl */`
        vec4 hdP = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          hdP = instanceMatrix * hdP;
        #endif
        vec3 hdW = (modelMatrix * hdP).xyz;
        ${tint ? `float hdS = sway * .11; float hdT = uTime * 1.5 + hdW.x * .5 + hdW.z * .35;
        hdW.x += hdS * (sin(hdT) * .6 + sin(hdT * 2.3 + hdW.z) * .25) * (.4 + transformed.y * .2); hdW.z += hdS * cos(hdT * .8) * .3;` : ''}
        vW = hdW; vec4 mvPosition = viewMatrix * vec4(hdBend(hdW), 1.); gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${FRAG}\n${tint ? 'varying vec4 vTint;' : ''}\n${opts.fragmentHead || ''}`)
      .replace('#include <color_fragment>', /* glsl */`
        float hdGlow = 0.; ${tint ? 'diffuseColor.rgb *= vTint.rgb; hdGlow = vTint.a;' : ''}
        ${opts.grain === false ? '' : 'diffuseColor.rgb *= .955 + .09 * texture2D(uNoise, vW.xz * .9 + vW.y * vec2(.7, 1.1)).b;'}
        ${opts.color || ''}`)
      .replace('#include <emissivemap_fragment>', /* glsl */`
        vec3 hdV = normalize(cameraPosition - vW); vec3 hdN = inverseTransformDirection(normal, viewMatrix);
        ${opts.rim === false ? '' : 'totalEmissiveRadiance += diffuseColor.rgb * uRim * pow(1. - max(dot(hdN, hdV), 0.), 3.) * .35 * max(hdN.y + .4, 0.) * (1. - uNight * .7);'}
        totalEmissiveRadiance += diffuseColor.rgb * hdGlow * mix(.18, 1.15, uNight);
        totalEmissiveRadiance += diffuseColor.rgb * hdLamp(vW.xz, vW.y) * (.55 + .45 * abs(hdN.y));`)
      .replace('#include <opaque_fragment>', `outgoingLight = hdFog(outgoingLight);\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => opts.key || 'cartoon'; return m;
}
let solid; export const solidMat = () => (solid ||= cartoon());
