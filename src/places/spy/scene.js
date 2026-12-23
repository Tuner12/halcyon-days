// 阁楼这张桌子：人多时分排坐（前排趴桌沿，后排趴沙发背，再后一排趴栏杆），小旗、面具、纸帽、聚光灯。
// 座位先按屏幕像素排，再反推到三维里，所以什么屏幕都坐得下、点得准。
import { Mesh, PlaneGeometry, MeshBasicMaterial, ShaderMaterial, Vector3, Quaternion, Euler, AdditiveBlending, BufferGeometry, BufferAttribute, Points } from 'three';
import { stage } from '../../core/stage.js';
import { tex } from '../../core/assets.js';
import { Spring, Bounce, clamp, lerp, hash } from '../../core/spring.js';
import { Room, V, R, CZ } from '../room.js';
import { CW, CH } from '../../cards/card.js';
import { loadArt, flagTex, padTex, FACE, HEAD } from './art.js';
const HZ = 2.4, P = new Vector3(), D = new Vector3(), Q = new Quaternion(), E = new Euler(), G0 = new PlaneGeometry(1, 1), G1 = new PlaneGeometry(1, 1).translate(0, .5, 0), HALF = Math.PI;
const sprite = (map, geo = G1, o = {}) => new Mesh(geo, new MeshBasicMaterial({ map, transparent: true, depthWrite: false, ...o }));
export class SpyScene extends Room {
  constructor() { super({ bg: 'spy-room.webp', top: 'spy-top.webp', rim: 0xa9622c, candle: false }); this.dark = new Spring(0, 4); this.flags = []; this.masks = new Set(); this.peek = new Bounce(0, 11, .72); this.grow = new Spring(0, 9); this.crowd = 1; }
  async load() { const n = ['sofa', 'rail', 'mask', 'hat', 'pot', 'cup', 'plate'], t = await Promise.all([...n.map((x) => tex(`spy-${x}.webp`)), loadArt()]); this.T = Object.fromEntries(n.map((x, i) => [x, t[i]])); return super.load(); }
  build(S) {
    this.sofa = sprite(this.T.sofa); this.sofa.renderOrder = 1.6; this.rail = sprite(this.T.rail); this.rail.renderOrder = 1.2; S.add(this.sofa, this.rail);
    this.props = [['pot', .92], ['plate', .86], ['cup', .5], ['cup', .5]].map(([n, w], i) => { const m = sprite(this.T[n]); m.w = w; m.h = w * this.T[n].size[1] / this.T[n].size[0]; m.scale.set(i === 3 ? -m.w : m.w, m.h, 1); m.renderOrder = 2.6; const s = m.sh = new Mesh(G0, shade()); s.rotation.x = -Math.PI / 2; s.scale.set(m.w * 1.25, m.w * .62, 1); s.renderOrder = .4; S.add(m, s); return m; });
    this.pad = sprite(padTex('').t, G1); this.pad.renderOrder = 2.7; this.pad.w = .62; this.pad.hop = new Bounce(0, 13, .4); const s = this.pad.sh = new Mesh(G0, shade()); s.rotation.x = -Math.PI / 2; s.scale.set(.8, .34, 1); s.renderOrder = .4; S.add(this.pad, s);
    this.beam = new Mesh(G1, new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 q; uniform float o; void main(){ float w = mix(.46, .10, q.y), x = abs(q.x - .5) / w, a = smoothstep(1., .35, x) * mix(.34, .75, q.y) * smoothstep(0., .12, q.y); gl_FragColor = vec4(vec3(1., .86, .56) * a * o, 1.); }' })); this.beam.renderOrder = 1.95; this.beam.visible = false; S.add(this.beam);
    // 窗外的萤火虫，挂在背景上
    const n = 16, p = new Float32Array(n * 3), k = new Float32Array(n); for (let i = 0; i < n; i++) { const a = hash(i) * 6.28, r = Math.sqrt(hash(i + 40)) * .085; p.set([-.005 + Math.cos(a) * r, .035 + Math.sin(a) * r * 1.2, .001], i * 3); k[i] = hash(i + 9) * 40; }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('k', new BufferAttribute(k, 1)); this.bugs = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, s: { value: 10 }, d: { value: 1 } }, vertexShader: 'attribute float k; uniform float t, s; varying float a; void main(){ vec3 p = position + vec3(sin(t * .31 + k) * .010, cos(t * .23 + k * 1.7) * .012, 0.); a = pow(.5 + .5 * sin(t * (.7 + fract(k) * .6) + k), 2.); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_PointSize = s; }', fragmentShader: 'varying float a; uniform float d; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.80, 1., .42) * (smoothstep(1., 0., r) * .5 + smoothstep(.35, .1, r)) * a * d, 1.); }' })); this.bugs.renderOrder = -4; this.bugs.frustumCulled = false; this.bg.add(this.bugs);
  }
  // —— 座位 ——
  tight() { return stage.h < 480; }
  rowsOf(n) { return this.narrow() ? (n <= 3 ? 1 : n <= 6 ? 2 : 3) : n <= 5 ? 1 : 2; }
  framing(w, h) { // 桌沿压在屏幕的哪个高度，由排数定；镜头反推
    const nar = this.narrow(), low = h < 480, r = this.rowsOf(this.n || 1), e = nar ? [.55, .57, .605][r - 1] : low ? [.66, .72][r - 1] : [.61, .69][r - 1], half = nar ? 1.8 : 3.05;
    this.base.set(0, nar ? 3.0 : 2.3, nar ? 6.6 : 5.5); this.cam.fov = low ? 31 : clamp(2 * Math.atan(half / 7 / this.cam.aspect) * 180 / Math.PI, 33, 62);
    const a = Math.atan(this.base.y / (this.base.z + 1.6)) - Math.atan((2 * e - 1) * Math.tan(this.cam.fov * Math.PI / 360)); this.aim.set(0, this.base.y - Math.tan(a) * 6.2, this.base.z - 6.2);
  }
  // 从镜头原位看出去：屏幕上一点落在 z 平面的哪里；那里一个单位有多少像素
  un(px, py, z, o = P) { const c = this.home, t = Math.tan(c.fov * Math.PI / 360); D.set((px / stage.w * 2 - 1) * t * c.aspect, (1 - py / stage.h * 2) * t, -1).applyQuaternion(c.quaternion); return o.copy(c.position).addScaledVector(D, (z - c.position.z) / D.z); }
  onTable(px, py) { const c = this.home, t = Math.tan(c.fov * Math.PI / 360); D.set((px / stage.w * 2 - 1) * t * c.aspect, (1 - py / stage.h * 2) * t, -1).applyQuaternion(c.quaternion); return P.copy(c.position).addScaledVector(D, -c.position.y / D.y); }
  unit(y, z) { const c = this.home; D.set(0, 0, -1).applyQuaternion(c.quaternion); return stage.h / 2 / Math.tan(c.fov * Math.PI / 360) / D.dot(P.set(0, y, z).sub(c.position)); }
  arrange() {
    const w = stage.w, h = stage.h, n = this.n; if (!n) return; this.cam.aspect = w / h; this.framing(w, h); this.cam.updateProjectionMatrix(); this.fitBg();
    const c = this.home = this.cam.clone(); c.position.copy(this.base); c.lookAt(this.aim); c.updateMatrixWorld();
    const nar = this.narrow(), low = this.tight(), r = this.rowsOf(n), edge = nar ? 44 : low ? 74 : clamp(w * .122, 96, 230), x0 = low ? 150 : edge, span = w - edge - x0, u0 = this.unit(0, -1.55);
    const step = n > 1 ? Math.min(span / (n - 1), (r === 1 ? 1.85 : 1.5) * u0 * (nar ? .8 : 1)) : 0, pitch = step * r, top = nar ? 74 : low ? 70 : r > 1 ? 100 : 84, say = nar ? 46 : low ? 26 : 50, eY = P.set(0, 0, -1.55).project(c) && (1 - P.y) / 2 * h;
    // 一排人多高：别顶到屏幕上沿，也别挤到邻座
    let fh = Math.min(2.2 * u0 * (nar ? .92 : low ? 1 : .88), n > 1 ? pitch * (r === 1 ? (nar ? 1.42 : 1.2) : nar ? 1.3 : 1.06) : 9e9), up = r === 1 ? 0 : nar ? fh * .44 + 54 : fh * (low ? .30 : .36); const over = eY - (r - 1) * up - fh * .98 - say - top; if (over < 0) { const k = 1 + over / (fh * (.98 + (r - 1) * (nar ? .44 : low ? .30 : .36))); fh *= k; up = nar && r > 1 ? fh * .44 + 54 : r === 1 ? 0 : up * k; } this.fh = fh; this.up = up; this.crowd = clamp(fh / 330, .3, 1); this.chest = low && r > 1; this.sayW = Math.max(nar ? 98 : low ? 100 : 116, Math.min(280, r === 1 ? pitch * .92 : nar ? pitch * .9 : low ? pitch * .74 : pitch * .56));
    this.figs.forEach((f, i) => {
      if (!f) return; const row = r === 1 ? 0 : r === 2 ? (i + 1) % 2 : [2, 0, 1][i % 3]; f.row = row; const px = f.sx = x0 + span / 2 + (i - (n - 1) / 2) * step, py = eY - row * up;
      let z = [-1.55, -2.3, -3][row]; if (!row) for (let k = 0; k < 3; k++) { const x = this.un(px, py, z).x; z = CZ - Math.sqrt(Math.max(.4, R * R - x * x)) + .30; if (low) z = Math.min(z, -1.05); } const p = this.un(px, py, z); f.x = p.x; f.z = z; f.y0 = row ? p.y : 0; f.k = fh / this.unit(f.y0, z) / 2.2; f.ord = 2 - row * .4; f.m.renderOrder = f.ord; if (!f.leaving) f.s.y.t = f.y0 - (f.gone ? .12 * f.k : 0);
    });
    // 沙发背和栏杆：上沿正好在后排的手底下
    const ledge = (m, row, z, y, asp, wide) => { m.visible = row; if (!row) return; const p = this.un(x0 + span / 2, y, z).clone(), W = wide / this.unit(p.y, z); m.position.set(p.x, p.y - W * asp + W * asp * .045, z); m.scale.set(W, W * asp, 1); }, sa = this.T.sofa.size[1] / this.T.sofa.size[0], ra = this.T.rail.size[1] / this.T.rail.size[0];
    ledge(this.sofa, true, r > 1 ? -2.2 : -2.75, r > 1 ? eY - up + 3 : eY - fh * .44, sa, Math.max(nar ? w * 1.9 : w * 1.06, (up + 70) / sa)); ledge(this.rail, r > 2, -2.9, eY - 2 * up + 3, ra, Math.max(w * 1.5, (up + 40) / ra));
    this.fitCard();
    // 桌上的东西
    const put = (m, px, py, k = 1) => { this.onTable(px, py); m.position.copy(P); m.k = k; m.scale.set(Math.sign(m.scale.x) * m.w * k, (m.h || m.w * padTex('').a) * k, 1); m.sh.position.set(P.x + .03, .006, P.z + .02); m.sh.scale.set(m.w * 1.35 * k, m.w * .6 * k, 1); };
    // 茶壶、饼干、茶杯放在前排两人之间，不挡名字
    const xs = this.figs.filter((f) => f && !f.row).map((f) => f.sx).sort((a, b) => a - b), gaps = xs.slice(1).map((x, i) => (x + xs[i]) / 2); if (gaps.length < 2) gaps.push(...(xs.length ? [xs[0] - fh * .62, xs[xs.length - 1] + fh * .62] : [])); gaps.sort((a, b) => a - b); if (!nar && !low) { const b = this.cardBox(), px = w * .85; for (let i = gaps.length; i--;) if (Math.abs(gaps[i] - b.x) < b.w * .5 + 60 || Math.abs(gaps[i] - px) < 150) gaps.splice(i, 1); } const G = gaps.length, slot = [gaps[0], gaps[G > 2 ? G >> 1 : 1], gaps[G > 2 ? G - 1 : -1], gaps[G > 3 ? 1 : -1]], roomy = clamp((xs.length > 1 ? xs[1] - xs[0] : w * .4) / (nar ? 190 : 300), .55, 1.1), ty = eY + (nar ? 34 : low ? 26 : 62);
    this.props.forEach((m, i) => {
      if (nar) { const [x, y] = [[.19, .725], [.80, .735], [.40, .68], [.62, .672]][i]; m.visible = m.sh.visible = true; return put(m, x * w, y * h + (r - 3) * 14, .80); }
      m.visible = m.sh.visible = slot[i] !== undefined && slot[i] > -20 && slot[i] < w + 20; if (m.visible) put(m, slot[i], ty + (i % 2 ? 8 : 0) + Math.abs(slot[i] / w - .5) * (low ? 30 : 90), (low ? 1.05 : .95) * roomy); }); const pa = nar ? [.53, .765] : low ? [.90, .95] : [.85, .97]; put(this.pad, pa[0] * w, pa[1] * h, nar ? .74 : low ? .88 : r > 1 ? .94 : 1.06); this.pad.y0 = this.pad.position.y;
  }
  resize(w, h) { this.cam.aspect = w / h; this.framing(w, h); this.cam.updateProjectionMatrix(); this.arrange(); this.fitBg(); }
  // 长得一样的人：后来的那个照镜子，再戴顶纸帽
  seat(list) { super.seat(list); const seen = new Set(); for (const f of this.figs) if (f) { const twin = seen.has(f.who); seen.add(f.who); f.flip = twin; if (twin && !f.hat) { f.hat = sprite(this.T.hat); this.scene.add(f.hat); } else if (!twin && f.hat) { this.scene.remove(f.hat); f.hat = null; } } }
  newFig(p) { const f = super.newFig(p); f.up = new Bounce(0, 8, .7); f.y0 = 0; f.next2 = 1 + Math.random() * 4; return f; }
  dropFig(f) { super.dropFig(f); this.unmask(f); if (f.card) { this.rid(f.card); f.card = null; } if (f.hat) this.scene.remove(f.hat); }
  // 脸在屏幕上的中心和半径
  face(f) { const [fx, fy, fr] = FACE[f.who], k = f.m.scale.y * 2.2, [x, y] = this.screen(f.m.position.x + (fx - .5) * (f.flip ? -1 : 1) * k, f.m.position.y + (1 - fy) * k, f.m.position.z), [, b] = this.screen(f.m.position.x, f.m.position.y, f.m.position.z); return [x, y, fr * (b - y) / (1 - fy), b]; }
  headAt(f) { const k = f.m.scale.y * 2.2, [x, y] = this.screen(f.m.position.x + (FACE[f.who][0] - .5) * (f.flip ? -1 : 1) * k, f.m.position.y + (1 - HEAD[f.who][1]) * k, f.m.position.z); return [x, y]; }
  // 说话泡从哪儿冒出来；横着的手机上前排改放胸前，后排的脸才露得出来
  sayAt(f, head) { if (!this.chest || f.row || head) return [...this.headAt(f), false]; const [x, y, r] = this.face(f); return [x, y + r * 1.02, true]; }
  tagAt(f) { const [x, y0] = this.screen(f.x, f.y0, f.z), y = y0 + (f.row ? (this.narrow() ? 3 : 1) : this.narrow() ? 9 : this.tight() ? 5 : 10); return [this.hitWord(x, y, .47) || (!f.gone && f.y0 - f.s.y.x > .3 * f.k) ? -999 : x, y]; }
  hitFig(px, py) { let best = -1, d = 1; this.figs.forEach((f, i) => { if (!f || f.leaving) return; const [x, y, r, b] = this.face(f), rx = Math.max(24, r * 1.2), dy = py - y, ry = dy > 0 ? Math.max(rx, (b - y) * (f.row ? .62 : .95)) : rx * 1.25, q = Math.hypot((px - x) / rx, dy / ry); if (q < d) { d = q; best = i; } }); return best; }
  hitProp(m, px, py) { const [x, y] = this.screen(m.position.x, m.position.y + m.scale.y / 2, m.position.z), w = Math.abs(m.scale.x) * this.unit(.3, m.position.z) / 2; return Math.abs(px - x) < Math.max(24, w * 1.1) && Math.abs(py - y) < Math.max(26, w * 1.1); }
  // —— 贴着镜头的东西：我的词牌、我的小旗 ——
  lens(px, py, z = HZ) { const H = 2 * z * Math.tan(this.cam.fov * Math.PI / 360); return P.set((px / stage.w - .5) * H * this.cam.aspect, (.5 - py / stage.h) * H, -z).applyMatrix4(this.cam.matrixWorld).clone(); }
  px(z = HZ) { return 2 * z * Math.tan(this.cam.fov * Math.PI / 360) / stage.h; }
  // 我的词牌：放在前排两人中间那个空当，躲不开名牌就矮一点
  fitCard() { this.cx = this.ch = 0; if (this.narrow() || this.tight()) return; const w = stage.w, F = this.figs.filter((f) => f && !f.row).sort((a, b) => a.sx - b.sx), g = F.slice(1).map((f, i) => (f.sx + F[i].sx) / 2).sort((a, b) => Math.abs(a - w * .28) - Math.abs(b - w * .28))[0]; this.cx = clamp(g ?? w * .25, w * .2, w * .32); this.ch = 0; const b = this.cardBox(); for (const f of F) if (Math.abs(f.sx - this.cx) < b.w / 2 + 52) { const y = (1 - P.set(f.x, f.y0, f.z).project(this.home).y) / 2 * stage.h + 32; this.ch = Math.min(this.ch || 9e9, (stage.h - y) / .97); } }
  cardBox() { const nar = this.narrow(), low = this.tight(), h = nar ? 158 : low ? 128 : clamp(Math.min(stage.h * .30, stage.h * (1 - (this.rowsOf(this.n || 1) > 1 ? .69 : .61)) - 42), 150, this.ch ? Math.max(150, this.ch) : 290), w = h * CW / CH; return { x: nar ? 16 + w / 2 : low ? 18 + w / 2 : this.cx || stage.w * .25, y: stage.h - h * (nar ? .56 : low ? .52 : .47) - (nar ? 12 : 0), w, h }; }
  // peek 0 扣着 1 掀开；show 1 时举到中间（发到手、被投出去、结算）
  mine = { show: new Spring(0, 7) };
  wordAt() { return () => {
    const b = this.cardBox(), nar = this.narrow(), low = this.tight(), k = this.peek.x, s = this.mine.show.x, a = clamp(k, 0, 1.2), g = a * this.grow.x, z = HZ - .25 * Math.min(1, g + s), big = lerp(1, nar ? 1.5 : low ? 1.55 : 1.42, g) * lerp(1, nar ? 1.35 : 1.25, s), X = lerp(b.x, nar ? stage.w * .5 : b.x, s) + g * (big - 1) * b.w * (nar ? .55 : .1) * (1 - s), Y = b.y - (a - g) * b.h * .05 - g * b.h * (nar ? .46 : low ? .30 : .32) - s * b.h * (nar ? .45 : low ? .1 : .16);
    const th = lerp(HALF, 0, a), h = b.h * big * this.px(z); E.set(-.10 + .06 * a, th, (1 - a) * .06 - .02); return { p: this.lens(X, Y, z), q: this.cam.quaternion.clone().multiply(Q.setFromEuler(E)), k: h / CH, air: true, bow: .05 + .05 * Math.sin(Math.min(1, a) * Math.PI) }; }; }
  hitWord(px, py, m = .56) { const c = this.word; if (!c) return false; const [x, y] = this.screen(c.pos.x, c.pos.y, c.pos.z), h = c.k * CH / this.px(HZ) * 1.02, w = h * CW / CH; return Math.abs(px - x) < w * .58 && Math.abs(py - y) < h * m; }
  // 别人胸前的牌（身份、结算时的词）
  chestAt(f, big = 1) { return () => { const k = f.m.scale.y * 2.2, h = k * (this.narrow() ? .56 : .46) * big; return { p: P.set(f.m.position.x, f.y0 + k * .09 + h / 2, f.m.position.z + .05).clone(), q: this.cam.quaternion.clone(), k: h / CH, air: true }; }; }
  // —— 小旗 ——
  flag(i, who) { const m = sprite(flagTex(who), G1, { depthTest: false }); m.renderOrder = 3.4; m.i = i; m.k = new Bounce(0, 13, .5); m.go = 1; m.from = null; this.scene.add(m); this.flags.push(m); return m; }
  flagOf(i) { return this.flags.find((f) => f.i === i); }
  dropFlag(m) { m.k.t = 0; m.bye = .35; }
  // 旗子站的位置：{p, h}；举在自己面前，或插到被投的人面前
  holdAt(f) { return () => { const k = f.m.scale.y * 2.2, h = k * .42; return { p: P.set(f.m.position.x + k * .24, f.m.position.y + k * (this.chest && !f.row ? .26 : .03), f.m.position.z + .06).clone(), h }; }; }
  poleAt(f, j, n) { return () => { const k = f.m.scale.y * 2.2, h = k * (n > 4 ? .34 : .40), w = Math.min(k * .2, k * (f.row ? .60 : .86) / Math.max(1, n)); return { p: P.set(f.m.position.x + (j - (n - 1) / 2) * w - h * .18, f.m.position.y + k * .03, f.m.position.z + .08 + j * .002).clone(), h }; }; }
  myFlagAt() { return () => { const b = this.cardBox(), z = HZ - .1, h = b.h * .62; return { p: this.lens(b.x + b.w * .62, b.y + b.h * .32, z), h: h * this.px(z) }; }; }
  onMeAt(j, n) { return () => { const b = this.cardBox(), z = HZ - .3, h = b.h * .60, w = Math.min(h * .5, b.w * 1.5 / Math.max(1, n)), x = Math.max(b.x, (n - 1) / 2 * w + h * .2 + 6); return { p: this.lens(x + (j - (n - 1) / 2) * w - h * .16, b.y - b.h * .04, z), h: h * this.px(z) }; }; }
  fly(m, at, lift = .5, ord = 3.4) { m.renderOrder = ord; const c = m.at?.(); m.from = c ? { p: m.position.clone(), h: m.h || c.h } : null; m.at = at; m.go = m.from ? 0 : 1; m.lift = lift; }
  // —— 面具 ——
  mask(f) { if (f.mask) return; const m = f.mask = sprite(this.T.mask, G0, { depthTest: false }); m.k = new Bounce(0, 10, .45); m.k.t = 1; m.f = f; this.scene.add(m); this.masks.add(m); }
  unmask(f) { if (f.mask) { this.scene.remove(f.mask); f.mask.material.dispose(); this.masks.delete(f.mask); f.mask = null; } }
  setPad(n) { this.pad.material.map = padTex(n).t; this.pad.hop.v = 5; }
  tick(dt, t) {
    const d = clamp(this.dark.step(dt)); this.bg.material.uniforms.d.value = 1 - .62 * d; this.bugs.material.uniforms.t.value = t; this.bugs.material.uniforms.d.value = 1 - .5 * d; this.bugs.material.uniforms.s.value = Math.max(7, this.bg.scale.x / 24 * stage.w / 1440 * 9) * stage.dpr; this.sun.intensity = 2.0 * (1 - .72 * d); this.sky.intensity = 1.85 * (1 - .66 * d);
    const g = 1 - .6 * d; for (const m of [this.sofa, this.rail, ...this.props, this.pad]) m.material.color.setScalar(g); this.peek.step(dt); this.grow.t = this.pinned ? 0 : 1; this.grow.step(dt); this.mine.show.step(dt);
    for (const f of [...this.figs, ...this.gone]) if (f) {
      const u = f.up.step(dt), k = u * lerp(.26, .05, clamp((this.crowd - .3) / .7)); f.m.scale.multiplyScalar(1 + k); f.m.position.z += u * .12; f.m.renderOrder = f.ord + (u > .35 && f.row ? .45 : 0); if (f.flip) f.m.scale.x *= -1; f.m.material.side = f.flip ? 2 : 0;
      if (f.hat) { const s = f.m.scale.y * 2.2, [hx, hy] = HEAD[f.who], w = s * .23; f.hat.visible = f.m.visible; f.hat.material.color.setScalar(f.u.uDim.value); f.hat.scale.set(w, w * this.T.hat.size[1] / this.T.hat.size[0], 1); f.hat.position.set(f.m.position.x + (.5 - hx + .02) * s, f.m.position.y + (1 - hy - .055) * s, f.m.position.z + .01); f.hat.rotation.z = -.14 + f.m.rotation.z; f.hat.renderOrder = f.m.renderOrder + .01; f.hat.material.opacity = f.u.uA.value; }
      if (this.idle && !f.out && !f.leaving) { f.next2 -= dt; if (f.next2 < 0) { f.next2 = 2.5 + Math.random() * 5; this.idle(f); } }
    }
    for (const m of this.masks) { const f = m.f, [ex, ey, ew] = FACE[f.who].eye, s = f.m.scale.y * 2.2, q = m.k.step(dt); m.position.set(f.m.position.x + (ex - .5) * s * (f.flip ? -1 : 1), f.m.position.y + (1 - ey) * s + (1 - Math.min(1, q)) * s * .5, f.m.position.z + .02); m.scale.set(ew * s * (1.35 - .35 * q), ew * s * this.T.mask.size[1] / this.T.mask.size[0] * (1.35 - .35 * q), 1); m.material.opacity = clamp(q * 3); m.rotation.z = (1 - q) * .5; m.renderOrder = f.m.renderOrder + .02; m.material.color.setScalar(Math.max(.75, f.u.uDim.value)); }
    for (const m of [...this.flags]) { const k = m.k.step(dt), c = m.at?.(); if (m.bye != null && (m.bye -= dt) < 0) { this.scene.remove(m); m.material.dispose(); this.flags.splice(this.flags.indexOf(m), 1); continue; } if (!c) continue; if (m.go < 1) { m.go = Math.min(1, m.go + dt / .42); if (m.go >= 1) { m.wob = 1; m.land?.(); m.land = null; } } const e = m.go * m.go * (3 - 2 * m.go); if (m.from && m.go < 1) { m.position.lerpVectors(m.from.p, c.p, e); m.position.y += Math.sin(m.go * Math.PI) * m.lift; m.h = lerp(m.from.h, c.h, e); } else { m.position.copy(c.p); m.h = c.h; } m.wob = (m.wob || 0) * Math.exp(-dt * 5); m.quaternion.copy(this.cam.quaternion); m.rotateZ(Math.sin(t * 26) * .22 * m.wob + (m.from && m.go < 1 ? (m.from.p.x - c.p.x) * .25 * Math.sin(m.go * 3.14) : 0)); const h = Math.max(.001, m.h * k), I = m.material.map.image; m.scale.set(h * I.width / I.height, h, 1); }
    const p = this.pad, h = p.hop.step(dt); p.position.y = p.y0 + Math.max(0, h) * .12; p.rotation.z = h * .12;
    const b = this.beam, f = this.lit; b.visible = d > .02 && !!f; if (b.visible) { const s = f.m.scale.y * 2.2, H = Math.max(3, this.un(0, 0, f.z).y - f.m.position.y + .4); b.position.set(f.m.position.x, f.m.position.y - s * .05, f.m.position.z - .02); b.scale.set(Math.max(s * 1.5, 1.2), H, 1); b.material.uniforms.o.value = d; b.renderOrder = f.m.renderOrder - .03; }
  }
  clearTable() { for (const m of [...this.flags]) this.dropFlag(m); for (const f of this.figs) if (f) { if (f.card) { this.rid(f.card); f.card = null; } this.unmask(f); } }
  done() { for (const m of [...this.flags, ...this.masks]) m.material.dispose(); for (const f of this.figs) f?.hat?.material.dispose(); for (const m of [this.sofa, this.rail, this.beam, this.bugs, this.pad, this.pad.sh, ...this.props, ...this.props.map((p) => p.sh)]) m.material.dispose(); this.bugs.geometry.dispose(); }
}
const shade = () => new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 q; void main(){ float d = length(q); gl_FragColor = vec4(.12, .05, .10, .5 * smoothstep(1., .25, d)); }' });
