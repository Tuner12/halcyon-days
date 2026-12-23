// 坐在桌边的人：一张半身画，靠变形呼吸、转头、眨眼、挑眉、笑。不用另画表情。
import { Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4 } from 'three';
import { tex } from '../core/assets.js';
import { Spring, clamp } from '../core/spring.js';
const px = (x, y, a, b) => new Vector4(x / 1254, 1 - y / 1254, a / 1254, b / 1254);
const EYES = { maggie: [px(549, 495, 47, 40), px(731, 494, 45, 40)], tom: [px(772, 402, 46, 41), px(-900, 402, 1, 1)], jorn: [px(540, 289, 38, 32), px(709, 288, 36, 33)], bard: [px(554, 506, 47, 43), px(728, 489, 43, 42)], karl: [px(549, 398, 48, 32), px(702, 388, 50, 30)], monk: [px(536, 350, 46, 50), px(727, 349, 45, 51)], knight: [px(547, 325, 41, 34), px(706, 324, 39, 34)], scholar: [px(508, 425, 58, 50), px(751, 421, 60, 50)] };
const MOUTH = { maggie: [639, 608, 60], tom: [650, 580, 60], jorn: [627, 443, 70], bard: [648, 618, 75], karl: [640, 540, 60], monk: [627, 525, 110], knight: [631, 458, 95], scholar: [632, 565, 68] };
const SIZE = 2.2, geo = new PlaneGeometry(SIZE, SIZE, 1, 1).translate(0, SIZE / 2, 0);
export class Figure {
  constructor(who) {
    this.who = who; const m = MOUTH[who], e = EYES[who]; this.u = { uT: { value: null }, uE1: { value: e[0] }, uE2: { value: e[1] }, uM: { value: px(m[0], m[1], m[2], 0) }, uLid: { value: 1 }, uGaze: { value: new Vector2() }, uSmile: { value: 0 }, uBrow: { value: 0 }, uTurn: { value: 0 }, uB: { value: 0 }, uDim: { value: 1 }, uGrey: { value: 0 }, uA: { value: 0 } };
    this.m = new Mesh(geo, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: FS })); this.m.renderOrder = 2;
    this.s = { lean: new Spring(0, 6), turn: new Spring(0, 5), gx: new Spring(0, 11), gy: new Spring(0, 11), smile: new Spring(0, 7), brow: new Spring(0, 8), y: new Spring(0, 5), dim: new Spring(1, 6), grey: new Spring(0, 4), hop: new Spring(0, 12), tilt: new Spring(0, 6) }; this.seed = Math.random() * 40; this.next = 1 + Math.random() * 3; this.lid = 1; this.shut = 0; this.x = 0; this.z = 0; this.k = 1;
    tex(`p-${who}.webp`, { aniso: 1 }).then((t) => { this.u.uT.value = t; this.show = true; }).catch(() => {});
  }
  // 看向桌上某个横坐标；null 看着你
  look(x, y = 0) { this.want = x == null ? null : clamp((x - this.x) * .5, -1, 1); this.s.gx.t = this.want ?? 0; this.s.gy.t = y; this.s.turn.t = (this.want ?? 0) * .8; }
  mood(m) { const [a, b, l] = { calm: [0, 0, 1], smile: [1, .35, .92], glad: [1.5, .7, .55], worry: [-.8, .9, 1.06], shock: [-.5, 1.5, 1.18], smug: [.8, -.4, .62], think: [-.15, -.5, .8], down: [-1, .2, .5] }[m] || [0, 0, 1]; this.s.smile.t = a; this.s.brow.t = b; this.open = l; }
  update(dt, t) {
    const s = this.s, u = this.u; for (const k in s) s[k].step(dt); this.next -= dt; if (this.next < 0) { this.next = 2 + Math.random() * 3.5; this.shutT = .16; } this.shutT = Math.max(0, (this.shutT || 0) - dt); const bl = Math.sin(Math.min(1, this.shutT / .16) * Math.PI); this.lid += (((this.open ?? 1) * (1 - this.shut)) - this.lid) * Math.min(1, dt * 12);
    u.uLid.value = this.lid * (1 - bl); u.uGaze.value.set(s.gx.x, s.gy.x); u.uSmile.value = s.smile.x; u.uBrow.value = s.brow.x; u.uTurn.value = s.turn.x + Math.sin(t * .5 + this.seed) * .06; u.uB.value = Math.sin(t * 1.7 + this.seed); u.uDim.value = s.dim.x; u.uGrey.value = s.grey.x; u.uA.value += ((this.show ? 1 : 0) - u.uA.value) * Math.min(1, dt * 7);
    this.m.position.set(this.x, s.y.x + s.hop.x * .1, this.z + s.lean.x * .22); this.m.rotation.z = s.tilt.x + Math.sin(t * .8 + this.seed) * .006; this.m.scale.setScalar(this.k * (1 + s.lean.x * .035)); this.m.visible = s.y.x > -2.6;
  }
  free() { this.m.material.dispose(); this.m.parent?.remove(this.m); }
}
const FS = /* glsl */`#include <common>
uniform sampler2D uT; uniform vec4 uE1, uE2, uM; uniform float uLid, uSmile, uBrow, uTurn, uB, uDim, uGrey, uA; uniform vec2 uGaze; varying vec2 q;
vec2 E(vec2 p, vec4 e){ return (p - e.xy) / e.zw; }
vec4 eye(vec2 p, vec4 e, vec4 c){
  vec2 d = E(p, e); float r = dot(d, d); if (r > 1.9 || e.x < 0.) return c;
  float in1 = 1. - smoothstep(.72, 1.0, r); vec2 g = uGaze * vec2(.20, .16) * (1. - r * .75) * in1; vec4 w = texture2D(uT, p - g * e.zw); c = mix(c, w, in1);
  float top = mix(-1.02, 1.12, clamp(uLid, 0., 1.)), arc = top - .35 * d.x * d.x * (1. - uLid) ; float on = (1. - smoothstep(1.0, 1.22, r)) * smoothstep(arc - .06, arc + .04, d.y) * (1. - smoothstep(.93, 1., uLid));
  vec3 skin = texture2D(uT, vec2(p.x, e.y + e.w * (1.28 + .10 * d.y))).rgb * (.90 + .08 * d.y); c.rgb = mix(c.rgb, skin, on);
  float line = smoothstep(.17, .05, abs(d.y - arc)) * (1. - smoothstep(.80, 1.08, r)) * (1. - smoothstep(.90, .99, uLid)); c.rgb = mix(c.rgb, vec3(.10, .035, .02), line * .85); return c;
}
void main(){
  vec2 p = q; float up = smoothstep(.18, .75, p.y); p.y -= uB * .0035 * up; p.x -= (p.x - .5) * uB * .004 * smoothstep(.5, .2, p.y);
  float eyeY = uE1.y, head = smoothstep(eyeY - .26, eyeY - .06, p.y); vec2 hc = vec2(.5, eyeY); float rad = clamp(1. - pow(length((p - hc) / vec2(.27, .36)), 2.), 0., 1.); p.x -= uTurn * (.010 * head + .020 * rad); p.y -= uB * .0022 * head;
  for (int i = 0; i < 2; i++){ vec4 e = i == 0 ? uE1 : uE2; vec2 d = (p - e.xy - vec2(0., e.w * 1.9)) / vec2(e.z * 1.5, e.w * 1.25); p.y -= uBrow * e.w * .34 * exp(-dot(d, d) * 1.6); }
  vec2 m = (p - uM.xy) / vec2(uM.z, uM.z * .8); float mw = exp(-dot(m, m) * .55); p.y -= uSmile * uM.z * .23 * (m.x * m.x - .35) * mw; p.x -= -uSmile * m.x * uM.z * .07 * mw;
  vec4 c = texture2D(uT, p); c = eye(p, uE1, c); c = eye(p, uE2, c); if (c.a < .01) discard;
  float g = dot(c.rgb, vec3(.3, .59, .11)); c.rgb = mix(c.rgb, vec3(g) * vec3(.9, .92, 1.05), uGrey); c.rgb *= uDim * (.86 + .14 * smoothstep(.0, .25, q.y)); gl_FragColor = vec4(c.rgb, c.a * uA);
  #include <colorspace_fragment>
}`;
