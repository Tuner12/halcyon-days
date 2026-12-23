// 小岛场景：把清单搭起来，管镜头、昼夜、小人。它不认识任何一个游戏，只认识“地点”。
import { wake } from '../core/sound.js';
import { Scene, PerspectiveCamera, DirectionalLight, HemisphereLight, Mesh, Group, Vector3, Color, Raycaster, Vector2, PlaneGeometry, ShaderMaterial, AdditiveBlending, WebGLRenderTarget, DepthTexture, InstancedMesh, MeshDepthMaterial, RGBADepthPacking, UnsignedIntType, LessEqualCompare, LinearFilter } from 'three';
import * as L from './layout.js';
import { loadKit, kit, merge, mergeFar, lighten, mesh, geo } from '../core/kit.js';
import { U, initLook, loadMat, solidMat, veilMat, bendY, cartoon, VERT, FRAG } from '../core/look.js';
import { buildGround, inkMap, groundMesh, groundMat, seaMesh, seaMat, height, landAt, turfAt, pathAt, paveAt, soilAt, WATER } from './ground.js';
import { paveStones } from './pave.js';
import { growAll, Crowd, VARY, rng, frustumOf, grassPatches, leafMat, leafVeil, tuftMat } from './flora.js';
import { life } from './life.js';
import { Walker } from './walker.js';
import { buildWalk, floorY, walkable, nearest } from './walk.js';
import { Spring, Bounce, AngleSpring, clamp, lerp, smooth, ease } from '../core/spring.js';
import { stage, tween, quality, reduced, rest } from '../core/stage.js';
// 影子画进一张能做硬件比较的深度图
function shadeMap(shadow, size) { shadow.map?.depthTexture?.dispose(); shadow.map?.dispose(); const d = new DepthTexture(size, size, UnsignedIntType); d.compareFunction = LessEqualCompare; d.minFilter = d.magFilter = LinearFilter; shadow.mapSize.set(size, size); shadow.map = new WebGLRenderTarget(size, size, { depthTexture: d }); shadow.camera.updateProjectionMatrix(); shadow.needsUpdate = true; U.uShade.value = d; }
const V3 = (x, y, z) => new Vector3(x, y, z);
function scatterAll(fixed) {
  const r = rng(20), out = [], solid = fixed.map((o) => { const p = kit.get(o.n), s = o.s || 1, e = p ? p.box || [p.lo[0], p.hi[0], p.lo[2], p.hi[2]] : [0, .3, -.3, .3]; return [o.x, o.z, L.SOFT.has(o.n) ? .5 : L.ROUND[o.n] ? L.ROUND[o.n] * s + .15 : Math.max(e[1], e[3], -e[2]) * s * .92]; });
  const doors = L.buildings.map((b) => [b.x + Math.sin(b.r) * 2.6, b.z + Math.cos(b.r) * 2.6, 1.9]);
  for (const [n, count, [s0, s1], away, [c0, c1], gap] of L.scatter) {
    const mine = [], small = L.SOFT.has(n);
    for (let i = 0, k = 0; k < count && i < count * 40; i++) {
      const x = (r() - .5) * 54, z = (r() - .5) * 42, d = small && n !== 'shell' && n !== 'rockB' ? turfAt(x, z) - .1 : landAt(x, z); if (d < c0 || d > c1 || pathAt(x, z) < away || soilAt(x, z) < .4) continue;
      const tree = n.startsWith('tree') || n === 'blossom'; if (solid.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + (tree ? .75 : small ? .1 : .4)) || doors.some(([a, b, q]) => Math.hypot(a - x, b - z) < q * (small ? .5 : 1)) || mine.some(([a, b]) => Math.hypot(a - x, b - z) < gap)) continue;
      if (tree && z > 4 && r() < .45) continue;
      mine.push([x, z]); out.push({ n, x, z, r: r() * 6.28, s: s0 + (s1 - s0) * r() }); k++; if (!small) solid.push([x, z, tree ? .9 : .4]);
    }
  }
  for (const [cx, cz, R, n, k] of L.carpets) for (let i = 0; i < n; i++) { const a = i * 2.4 + r(), q = R * Math.sqrt((i + r()) / n), x = cx + Math.cos(a) * q * 1.25, z = cz + Math.sin(a) * q * .9; if (turfAt(x, z) > 1 && pathAt(x, z) > .1 && !solid.some(([a, b, s]) => Math.hypot(a - x, b - z) < s + .1)) out.push({ n: r() < .12 ? 'flowerW' : k, x, z, r: r() * 6.28, s: .85 + .4 * r() }); }
  // 每扇门前留一条道不种高的，镜头进出不会撞进树叶里
  const lane = (o) => L.buildings.some((b) => { const x = o.x - b.x, z = o.z - b.z, f = x * Math.sin(b.r) + z * Math.cos(b.r); return f > 0 && f < 13 && Math.abs(x * Math.cos(b.r) - z * Math.sin(b.r)) < 2; });
  return out.filter((o) => !/^(tree|blossom|palm|bush)/.test(o.n) || !lane(o));
}
// 草丛落点：越靠路边、沙边越密，像修过的草皮边；石缝里也冒几根
function lawnSpots(r, all) {
  const out = [], hard = all.filter((o) => o.id || L.ROUND[o.n] > .9).map((o) => [o.x, o.z, (L.ROUND[o.n] || 1.5) * (o.s || 1)]);
  for (let i = 0; i < 46000; i++) { const x = (r() - .5) * 54, z = (r() - .5) * 42, d = turfAt(x, z); if (d < .86 || soilAt(x, z) < .12) continue; const p = pathAt(x, z), edge = Math.max(1 - Math.abs(p - .10) / .16, 1 - Math.abs(d - 1.0) / .16); if (p < -.04 ? paveAt(x, z) < 0 || r() > .10 : r() > (edge > 0 ? 1 : .40)) continue; if (hard.some(([a, b, q]) => Math.abs(a - x) < q && Math.abs(b - z) < q && Math.hypot(a - x, b - z) < q)) continue; out.push([x, height(x, z), z, r()]); }
  return out;
}
const CROWN = { bigtree: 'bigcrown', treehouse: 'housecrown' };   // 这两棵的叶子是另外长的
// 一开门就让显卡并行编译大件的着色器，和下载同时进行；等零件到了，着色器也好了
async function preheat() {
  const s = new Scene(), sun = new DirectionalLight(), g = new PlaneGeometry(1, 1), T = new DepthTexture(1, 1, UnsignedIntType), r = stage.renderer; sun.castShadow = true; s.add(sun, new HemisphereLight()); T.compareFunction = LessEqualCompare; const cam = new PerspectiveCamera();
  const inst = (m) => { const q = new InstancedMesh(g, m, 1); q.setColorAt(0, C1); return q; }; s.add(new Mesh(g, solidMat()), new Mesh(g, veilMat()), inst(leafMat()), inst(leafVeil()), new Mesh(g, groundMat()), new Mesh(g, seaMat()), new Mesh(g, tuftMat()), new Mesh(g, cloudMat())); const a = r.compileAsync(s, cam);
  const d = new Scene(), rt = new WebGLRenderTarget(1, 1), D = (side) => new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side }); d.add(sun.clone(), new HemisphereLight(), new Mesh(g, D(1)), new Mesh(g, D(2)), inst(D(2))); r.setRenderTarget(rt); const b = r.compileAsync(d, cam); r.setRenderTarget(null); await Promise.all([a, b]); rt.dispose();
}
export class Island {
  constructor() { this.scene = new Scene(); this.cam = new PerspectiveCamera(24, 1, .5, 420); this.walkers = new Set(); this.fx = []; this.doors = {}; this.lods = []; this.crowds = []; this.grass = []; this.view(); this.ray = new Raycaster(); this.nightWant = null; this.night = new Spring(0, 1.2); }
  // 分两步：lay() 铺地、海、光，不等零件，一秒左右就能开幕；load() 等零件到了，房子和树一片片长出来
  async lay() {
    initLook(); const warm = this.warm = preheat(); this.data = Promise.all([loadKit(), loadMat()]); this.data.catch(() => {}); wake();
    const fixed = this.fixed = [...L.buildings, ...L.items.map(([n, x, z, r = 0, s = 1]) => ({ n, x, z, r, s }))];
    const lamps = []; for (const o of fixed) { if (o.n === 'lamp') lamps.push([o.x, o.z, 2.5, 1]); if (o.n === 'campfire') lamps.push([o.x, o.z, 3.4, 1.3]); if (o.n === 'lights') lamps.push([o.x, o.z, 2.8, .7]); if (o.n === 'bigtree') lamps.push([o.x, o.z, 4, .8]); if (o.id) lamps.push([o.x + Math.sin(o.r) * 1.9, o.z + Math.cos(o.r) * 1.9, 2.4, .8]); if (o.n.startsWith('cottage')) lamps.push([o.x, o.z + 1.2, 1.7, .6]); }
    buildGround(lamps); inkMap(); this.ground = groundMesh(); this.sea = seaMesh(); this.scene.add(this.ground, this.sea);
    // 光
    this.sun = new DirectionalLight(0xfff0d0, 2.6); this.sun.position.set(-22, 34, 33); this.sun.castShadow = true; const c = this.sun.shadow; c.camera.left = -36; c.camera.right = 36; c.camera.top = 30; c.camera.bottom = -30; c.camera.near = 1; c.camera.far = 110; shadeMap(c, quality.level === 0 ? 2048 : 4096); c.bias = -.0006; c.normalBias = .05; c.autoUpdate = false;
    this.sky = new HemisphereLight(0xcfeeff, 0xd8c79a, 1.85); this.scene.add(this.sun, this.sun.target, this.sky); this.light(0); await warm.catch(() => {});
  }
  async load() {
    growAll(); await this.data; await rest(); const fixed = this.fixed, scene = this.scene, spread = scatterAll(fixed); await rest();
    const all = this.all = [...fixed, ...spread], at = (o, x, z) => [o.x + (x * Math.cos(o.r || 0) + z * Math.sin(o.r || 0)) * (o.s || 1), o.z + (-x * Math.sin(o.r || 0) + z * Math.cos(o.r || 0)) * (o.s || 1)], wets = [];
    for (const o of all) { const d = landAt(o.x, o.z), wet = d < 0; o.y = o.n === 'lily' ? WATER + .02 : o.n === 'boat' && wet ? WATER + .02 : o.n.startsWith('bridge') ? -.03 : o.n === 'pier' ? .02 : height(o.x, o.z) - (o.id ? .04 : .01);
      if (o.n === 'pier') for (const z of [-.2, 1.7, 3.6, 5.2]) for (const x of [-.85, .85]) wets.push([...at(o, x, z), .17]); if (d < .4 && o.n.startsWith('rock')) wets.push([o.x, o.z, (o.n === 'rockA' ? .5 : .2) * (o.s || 1)]); if (o.n === 'boat' && wet) for (const x of [-.6, -.2, .2, .6]) wets.push([...at(o, x, 0), .40 - Math.abs(x) * .25]); }
    for (const o of all) if (o.n === 'falls') for (const x of [-.45, 0, .45]) wets.push([...at(o, x, 2.05), .34]); inkMap(wets); await rest(); buildWalk(all); await rest();
    // 静物按 8 格一块合并：看不见的块整块不画。伞和树冠会挡人，单独一类，挡住时化开
    const mat = solidMat(), soft = new Set(['clover', 'tulip', 'reed', 'flowerY', 'flowerP', 'flowerW', 'shell', 'starfish', 'lily', 'rockB']), veil = new Set(['cafe', 'parasol']), chunks = new Map(), crowds = new Map(), r = rng(77);
    for (const o of all) { const v = VARY[o.n]; if (v || o.n === 'treeC' || o.n === 'hedge') { const n = v ? v[Math.floor(r() * v.length)] : o.n; (crowds.get(n) || crowds.set(n, []).get(n)).push(o); continue; } if (CROWN[o.n]) crowds.set(CROWN[o.n], [...(crowds.get(CROWN[o.n]) || []), o]); const k = `${Math.floor(o.x / 8)},${Math.floor(o.z / 8)},${soft.has(o.n) ? 1 : veil.has(o.n) ? 2 : 0}`; (chunks.get(k) || chunks.set(k, []).get(k)).push(o); }
    const world = this.world = new Group(); scene.add(world); this.sprout();
    const still = (g, m, cast) => { const o = new Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; o.matrixAutoUpdate = false; world.add(o); return o; };
    const sprigs = []; for (const g of paveStones(rng(5), sprigs)) still(g, mat, false); await rest();
    const mid = ([k]) => { const [x, z] = k.split(',').map(Number); return Math.hypot(x * 8 + 4 - L.spawn[0], z * 8 + 4 - L.spawn[1]); };   // 从码头往外长
    for (const [k, list] of [...chunks].sort((a, b) => mid(a) - mid(b))) { const g = merge(list), far = mergeFar(list), near = g.index, m = still(g, k.endsWith('2') ? veilMat() : mat, !k.endsWith('1')), swap = (k) => g.setIndex(k ? far : near); g.computeBoundingSphere(); g.boundingSphere.radius += 3; swap(this.afar); this.lods.push(swap); this.grow(m, list[0].y); await rest(); }
    const tone = () => new Color().setHSL(.5, 0, .5).setRGB(.92 + r() * .16, .94 + r() * .12, .90 + r() * .16); for (const [n, list] of crowds) { const c = new Crowd(n, list, world, tone); this.crowds.push(c); this.grow(c.m); await rest(); }
    this.grass = grassPatches([...lawnSpots(rng(6), all), ...sprigs], world); await rest();
    for (const b of L.buildings) { const d = kit.get(b.n).door, c = Math.cos(b.r), n = Math.sin(b.r), k = b.s || 1, hx = d[0] - d[3] / 2, hz = -d[1] + .012, m = mesh(b.n + '.door', mat); m.position.set(b.x + (hx * c + hz * n) * k, b.y + d[2] * k, b.z + (-hx * n + hz * c) * k); m.rotation.y = b.r; m.scale.setScalar(k); scene.add(m); this.doors[b.id] = { m, r: b.r, a: new Spring(0, 9) }; }
    this.fx.push((dt) => { for (const k in this.doors) { const d = this.doors[k]; d.m.rotation.y = d.r - d.a.step(dt); } });
    // 零碎的先放在一边编好着色器，再一起端上来
    const side = new Group(); this.scene = side; this.moving(all); const man = new Walker('tom', 0, 0); side.add(man.root); this.scene = scene; await rest(); await stage.renderer.compileAsync(side, this.cam, scene).catch(() => {}); scene.add(side); this.quality(quality.level); await rest(); this.prime(); side.remove(man.root);
  }
  // 刚摆上的东西从地里弹起来
  sprout() { this.shoots = new Set(); let n = 0; this.fx.push((dt) => { if (!this.shoots) return; for (const s of this.shoots) { const k = s.s.step(dt); s.m.scale.y = Math.max(.02, k); s.m.position.y = s.y * (1 - s.m.scale.y); s.m.updateMatrix(); if (Math.abs(k - 1) < .002 && Math.abs(s.s.v) < .02) { s.m.scale.y = 1; s.m.position.y = 0; s.m.updateMatrix(); this.shoots.delete(s); n = 0; if (!this.shoots.size) this.shade(); } } if (this.shoots.size && ++n % 12 === 0) this.shade(); }); }
  grow(m, y = 0) { if (reduced()) return; const s = new Bounce(.02, 9, .62); s.t = 1; m.scale.y = .02; m.updateMatrix(); this.shoots.add({ m, y, s }); }
  shade() { this.shadeDue = this.sun.shadow.needsUpdate = true; }
  // 所有几何、两套索引、贴图、影子都送进显卡：画在一个像素里，走到哪儿都不会再顿
  prime() {
    const r = stage.renderer, all = [], was = this.afar; for (const k of ['uMat', 'uMap', 'uNoise']) r.initTexture(U[k].value); this.shade(); this.see(); this.scene.traverse((o) => { if (o.isMesh) { all.push([o, o.frustumCulled, o.visible]); o.frustumCulled = false; o.visible = true; } });
    r.setViewport(0, 0, 1, 1); for (const f of this.lods) f(!was); this.render(r); for (const f of this.lods) f(was); for (const [o, c, v] of all) { o.frustumCulled = c; o.visible = v; } r.setViewport(0, 0, stage.w, stage.h);
  }
  // 会动的东西：风车、瀑布、篝火、炊烟、云、温室玻璃
  moving(all) {
    const find = (n) => all.filter((o) => o.n === n), mat = solidMat(), at = (o, x, y, z) => { const c = Math.cos(o.r || 0), s = Math.sin(o.r || 0), k = o.s || 1; return V3(o.x + (x * c + z * s) * k, o.y + y * k, o.z + (-x * s + z * c) * k); };
    for (const o of find('windmill')) { const b = mesh('blades', mat), g = new Group(); g.position.copy(at(o, 0, 2.55, 1.28)); g.rotation.y = o.r; g.scale.setScalar(o.s); g.add(b); this.scene.add(g); this.fx.push((dt) => { b.rotation.z -= dt * .55; }); }
    for (const o of find('greenhouse')) { const m = new Mesh(new PlaneGeometry(2.2, 1, 1, 14), cartoon({ key: 'glass', tint: false, grain: false, params: { transparent: true, opacity: .32, color: 0xc9f4ff, depthWrite: false } })), p = m.geometry.attributes.position, n = m.geometry.attributes.normal; for (let i = 0; i < p.count; i++) { const a = (p.getY(i) + .5) * Math.PI; p.setXYZ(i, p.getX(i), .3 + 1.3 * Math.sin(a) ** .8, .72 * Math.cos(a)); n.setXYZ(i, 0, Math.sin(a), Math.cos(a)); } m.position.set(o.x, o.y, o.z); m.rotation.y = o.r; m.renderOrder = 3; this.scene.add(m); }
    for (const o of find('falls')) {
      const w = new ShaderMaterial({ uniforms: U, vertexShader: `${VERT}\nvarying vec2 q; void main(){ q = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`, fragmentShader: `#include <common>\n${FRAG}\nvarying vec2 q; void main(){ float x = q.x + (texture2D(uNoise, vec2(q.x * .5, q.y * .3 + uTime * .25)).r - .5) * .10, a = texture2D(uNoise, vec2(x * 1.15, q.y * .16 + uTime * .36)).r, b = texture2D(uNoise, vec2(x * 2.6 + .3, q.y * .22 + uTime * .58)).r, s = a * .5 + b * .5, e = abs(q.x - .5) * 2.;
        if (e > .86 + (b - .5) * .55 + .10 * q.y) discard; vec3 c = mix(vec3(.05, .43, .60), vec3(.34, .80, .88), smoothstep(.34, .50, s)); c = mix(c, vec3(.96, 1., 1.), smoothstep(.50, .62, s + .10 * smoothstep(.5, 1., e))); c = mix(c, vec3(.10, .55, .68), smoothstep(.80, .98, q.y) * .55); c = mix(c, vec3(1.), smoothstep(.30, .02, q.y + (s - .5) * .5)); c *= .86 + .2 * smoothstep(1., .2, e); c *= mix(vec3(1.), vec3(.12, .2, .42), uNight); gl_FragColor = vec4(hdFog(c), 1.);\n#include <colorspace_fragment>\n}` });
      const g = new PlaneGeometry(1.25, 1, 6, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + .5; p.setXYZ(i, p.getX(i) * (1.15 - .2 * v), v * 2.35 - .2, 2.0 - .95 * smooth(.55, 1.05, v) - .22 * (p.getX(i) * 1.6) ** 2 + .1); } const m = new Mesh(g, w); m.position.copy(at(o, 0, 0, 0)); m.rotation.y = o.r; m.scale.setScalar(o.s); this.scene.add(m);
    }
    for (const o of find('campfire')) this.scene.add(flame(at(o, 0, .22, 0), .62));
    this.life = life(this, all, at);
    lighten('cloud', .16); const r = rng(9); this.clouds = Array.from({ length: 34 }, (_, i) => { const m = mesh('cloud', cloudMat()); m.position.set((r() - .5) * 110, 31 + r() * 22, (r() - .5) * 74); m.scale.set(1.5 + r() * 1.5, 1 + r() * .7, 1.3 + r()); m.rotation.y = (r() - .5) * .9; m.renderOrder = 6; this.scene.add(m); return m; });
    this.puff = new Spring(0, 2.6); this.puff.t = 1; this.fx.push((dt) => { CLOUD.value = Math.min(CLOUD.value, this.puff.step(dt)); for (const m of this.clouds) { m.position.x += dt * .35; if (m.position.x > 62) m.position.x -= 124; m.visible = this.camY > 26 && CLOUD.value > .01; } });
  }
  doorOf(id) { const b = L.buildings.find((q) => q.id === id), d = kit.get(b.n).door, s = b.s || 1, o = -d[1] + .75, c = Math.cos(b.r), n = Math.sin(b.r); return { x: b.x + (d[0] * c + o * n) * s, z: b.z + (-d[0] * n + o * c) * s, r: b.r, b, top: kit.get(b.n).hi[1] * s, w: d[3] * s, h: d[4] * s, dx: b.x + (d[0] * c - d[1] * n) * s, dz: b.z + (-d[0] * n - d[1] * c) * s, y: b.y + d[2] * s }; }
  // 画质降档：叶子、草、影子都少一些，样子不变
  quality(k) { if (k && Math.min(stage.w, stage.h) < 600) k = 1; const q = [.55, .8, 1][k]; this.leafK = q; this.grassK = [.42, .75, 1][k]; this.dens(); this.life?.low(k); const s = k ? 4096 : 2048, d = this.sun.shadow; if (d.mapSize.x !== s) { shadeMap(d, s); this.shadeDue = true; } }
  dens() { const f = this.afar; for (const c of this.crowds) c.low(this.leafK * (f ? .72 : 1)); for (const g of this.grass) g.geometry.instanceCount = Math.ceil(g.full * this.grassK * (f ? .5 : 1)); }
  add(w) { this.walkers.add(w); this.scene.add(w.root); return w; }
  drop(w) { this.walkers.delete(w); this.scene.remove(w.root); }
  // —— 镜头：只有一个，连着走。zoom 是离人的远近（取对数，0 = 平常，near ~ far）；越远越俯、越往 look 靠；wide 装得下五间屋，far 装得下全岛。
  // shot 是演出用的临时机位，用 mix 过渡，随时能打断 ——
  view() { this.shot = null; this.shotK = 0; this.toShot = 0; this.from = null; this.mix = 1; this.k0 = 0; this.over = 0; this.dist = 28; this.pose = {}; this.free = { yaw: 0 }; this.at = null; this.held = this.home = false; this.focus = [new Spring(L.spawn[0], 5), new Spring(0, 5), new Spring(L.spawn[1], 5)]; this.look = [new Spring(HOME[0], 5), new Spring(HOME[1], 5)]; this.zoom = new Spring(0, 7); }
  lens() { const a = stage.w / stage.h, t = this.tan = Math.tan(this.cam.fov * Math.PI / 360), was = this.zoom.t / this.far; this.base = (a < .8 ? 25 : a < 1.2 ? 27 : 28.5) * (stage.h < 480 ? .8 : 1); this.near = Math.log(.55); this.far = Math.log(Math.max(88, 24.5 / (t * a)) / this.base); this.wide = Math.log(Math.max(88, 16.5 / (t * a)) / this.base); if (was > .5) this.zoom.set(was * this.far); }
  unit(D = this.dist) { return 2 * this.tan * D / stage.h; }   // 一个像素在地上有多长
  // 从镜头此刻的位置出发，去 shot（固定机位）或回到跟随；随时可以改主意
  fly(shot, dur = 1.2, e = ease.inOut) { this.shot = { ...(this.shot || {}), ...shot }; return this.blend(1, dur, e); }
  land(dur = 1.2, e = ease.inOut) { return this.blend(0, dur, e); }
  jump(shot) { this.moveCam?.stop(); this.shot = shot; this.toShot = 1; this.from = null; this.mix = 1; }
  blend(to, dur, e) { this.from = this.pose.dist ? { ...this.pose } : null; this.k0 = this.shotK; this.toShot = to; this.moveCam?.stop(); this.mix = 0; if (reduced()) { this.from = null; this.fade(); } const t = this.moveCam = tween(dur, (k) => { this.mix = k; if (k >= 1) this.from = null; }, { ease: e }); return t.then(() => t); }
  fade() { stage.renderer.domElement.animate([{ opacity: 0 }, { opacity: 1 }], 260); }   // 减少动态：不飞，直接换过去淡入
  // 拉远拉近到 z；at 是指着的屏幕点，俯瞰时那一点的地不动
  zoomTo(z, w = 7, at = null) { this.zoom.w = w; this.zoom.t = clamp(z, this.near, this.far); this.home = false; this.at = at && [at[0] - stage.w / 2, at[1] - stage.h / 2]; }
  whole(on) { this.zoomTo(on ? this.wide : 0, on ? 4.6 : 5.2); this.home = on; this.look.forEach((s, i) => { s.w = 4.6; if (on) s.t = HOME[i]; }); if (reduced()) { this.zoom.set(this.zoom.t); if (on) for (const s of this.look) s.set(s.t); this.fade(); } }
  // 俯瞰时看得到哪儿：离中间最多偏多少
  edge(i, slack) { const v = this.unit() * (i ? stage.h / 2 / Math.sin(1) : stage.w / 2); return Math.max(0, (i ? 17 : 24) - v * .86) + slack; }
  pan(dx, dy) { const u = this.unit(); this.held = true; this.at = null; [-dx * u, -dy * u / Math.sin(this.pose.pitch)].forEach((d, i) => { const s = this.look[i], o = s.x - HOME[i], past = o * d > 0 ? Math.max(0, Math.abs(o) - this.edge(i, 5)) : 0; s.set(s.x + d / (1 + past)); }); }   // 过了边越拽越沉
  glide(vx, vy) { const u = this.unit(); this.held = false; [-vx * u, -vy * u / Math.sin(this.pose.pitch)].forEach((v, i) => { const s = this.look[i], e = this.edge(i, 5); s.w = 4; s.v = v; s.t = HOME[i] + clamp(s.x + v / 4 - HOME[i], -e, e); }); }
  camera(dt) {
    const f = this.focus, l = this.look, Z = this.zoom, h = this.hero, P = this.pose; if (h) { f[0].t = h.x + h.vx * .32; f[1].t = h.y.x; f[2].t = h.z + h.vz * .28; } for (const s of f) s.step(dt);
    const u0 = this.unit(); Z.step(dt); const near = clamp(Z.x / this.near), out = Math.max(0, Z.x / this.far), D0 = this.dist = this.base * Math.exp(Z.x), o = this.over = smooth(.25, .68, out), du = u0 - this.unit();
    if (o <= 0) l.forEach((s, i) => { s.set(f[i * 2].x); if (this.home) s.t = HOME[i]; }); else for (let i = 0; i < 2; i++) {
      const s = l[i]; if (this.at && du) { const d = this.at[i] * du * (i ? 1.2 : 1); s.x += d; s.t += d; }
      if (!this.held && Math.abs(Z.x - Z.t) > .004) { const e = this.edge(i, 0); s.t = HOME[i] + clamp(s.t - HOME[i], -e, e); } if (!this.held) s.step(dt);
    }
    const F = this.free; F.x = lerp(f[0].x, l[0].x, o); F.y = lerp(f[1].x + .5, 0, o); F.z = lerp(f[2].x - .2, l[1].x, o); F.dist = D0; F.pitch = .80 - .20 * smooth(0, 1, near) + .18 * smooth(0, 1, out);
    const A = this.from, B = this.toShot ? this.shot : F, k = A ? this.mix : 1; this.shotK = Math.max(o, lerp(this.k0, this.toShot, this.mix));
    for (const q of AXES) P[q] = A ? lerp(A[q], B[q], k) : B[q]; P.dist = A ? Math.exp(lerp(Math.log(A.dist), Math.log(B.dist), k)) : B.dist;
    const { x, y, z, pitch, yaw, dist: D } = P;
    U.uFocus.value.set(x, y, z); U.uBend.value = .0022 * (1 - smooth(34, 80, D)); U.uFogRange.value.set(D + 46, D + 170);
    this.cam.position.set(x + Math.sin(yaw) * Math.cos(pitch) * D, y + Math.sin(pitch) * D, z + Math.cos(yaw) * Math.cos(pitch) * D); this.cam.lookAt(x, y, z); this.camY = this.cam.position.y; const far = D > (this.afar ? 54 : 60); stage.view(far ? 1 : 0); if (far !== this.afar) { this.afar = far; for (const f of this.lods) f(far); this.dens(); } this.cam.updateMatrixWorld();
  }
  light(dt) {
    const h = new Date().getHours() + new Date().getMinutes() / 60, n = this.nightWant ?? (h < 6 || h > 19 ? 1 : h > 17.5 ? smooth(17.5, 19, h) : h < 7 ? 1 - smooth(6, 7, h) : 0); this.night.t = n; if (this.first !== false) { this.night.set(n); this.first = false; } const k = this.night.step(dt); U.uNight.value = k;
    this.sun.color.set(0xfff0d0).lerp(C1, k); this.sun.intensity = lerp(2.6, .62, k); this.sky.color.set(0xcfeeff).lerp(C2, k); this.sky.groundColor.set(0xd8c79a).lerp(C3, k); this.sky.intensity = lerp(1.85, .95, k); U.uFog.value.set(0x8fdfe9).lerp(C4, k); U.uRim.value.set(0xfff2cf).lerp(C5, k); stage.renderer.setClearColor(U.uFog.value, 1);
    U.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity); U.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity); U.uGrdC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity); U.uShadeMat.value = this.sun.shadow.matrix;
  }
  update(dt, t) { U.uTime.value = t; this.light(dt); this.logic?.(dt, t); this.camera(dt); this.after?.(dt, t); this.see(); for (const f of this.fx) f(dt, t); }
  resize(w, h) { this.cam.aspect = w / h; this.cam.fov = w < h ? 27 : 24; this.cam.updateProjectionMatrix(); this.lens(); }
  render(r) { U.uIsle.value = 1; r.render(this.scene, this.cam); U.uIsle.value = 0; this.shadeDue = false; }
  // 只画看得见的树；挡在镜头和小人之间的，叶子化开
  see() { const h = this.hero, f = this.shotK < .3 && h; if (h) U.uHero.value.set(h.x, h.y.x + .55 + bendY(h.x, h.z), h.z); if (!f) U.uHero.value.y -= 60; const fr = frustumOf(this.cam); for (const c of this.crowds) this.shadeDue ? c.all() : c.cull(fr, bendY, this.cam.position, f ? U.uHero.value : null); }
  // 屏幕点 → 地面；世界点 → 屏幕
  aim(px, py) { this.ray.setFromCamera(AT.set(px / stage.w * 2 - 1, 1 - py / stage.h * 2), this.cam); return this.ray.ray; }
  pick(px, py) {
    const { origin: o, direction: d } = this.aim(px, py); let t = 0;
    for (let i = 0; i < 160; i++) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t, g = height(x, z) + bendY(x, z), e = y - Math.max(g, WATER); if (e < .02) return [x, z]; t += Math.max(.03, e * .7); }
    t = -o.y / Math.min(d.y, -.05); return [o.x + d.x * t, o.z + d.z * t];
  }
  // 五间屋的外形：量点没点到用它，被看着的时候也是它亮
  houses() { return this.shells ||= L.buildings.map((b) => { const m = new Mesh(geo(b.n), glowMat()), a = m.a = new Spring(0, 11); m.position.set(b.x, b.y, b.z); m.rotation.y = b.r; m.scale.setScalar(b.s || 1); m.visible = false; m.renderOrder = 2; m.name = b.id; m.solid = blocks(kit.get(b.n)); this.scene.add(m); this.fx.push((dt) => { m.material.uniforms.a.value = a.step(dt); m.visible = a.x > .01; }); return m; }); }
  // 点到哪栋房子：对着真正的外形量；手指粗，四周多探 slack 像素
  hit(px, py, slack = 0) {
    let best = null, bd = 1e9;
    for (let i = 0; i < (slack ? 5 : 1) && !best; i++) {
      const { origin: o, direction: d } = this.aim(px + (i % 2 ? slack * (i - 2) : 0), py + (i && i % 2 === 0 ? slack * (i - 3) : 0));
      for (const m of this.houses()) { const p = m.position, k = m.scale.x, c = Math.cos(m.rotation.y), n = Math.sin(m.rotation.y), x = (o.x - p.x) / k, y = (o.y - p.y - bendY(p.x, p.z)) / k, z = (o.z - p.z) / k, t = m.solid(x * c - z * n, y, x * n + z * c, d.x * c - d.z * n, d.y, d.x * n + d.z * c) * k; if (t < bd) { bd = t; best = m.name; } }
    } return best;
  }
  // 房子知道有人在看它：亮一点，门开一条缝
  glow(id) { if (this.lit === id) return; this.lit = id; for (const m of this.houses()) { const on = m.name === id, d = this.doors[m.name].a; m.a.t = on ? 1 : 0; if (d.t < 1) d.t = on ? .5 : 0; } }
  // 点哪儿，哪儿落一圈涟漪，走到就收；hint 是给新来的人看的，一圈一圈往外荡
  mark(x, z) { const r = this.spot ||= this.ring(() => !this.hero?.path.length); r.put(x, z); }
  hint(x, z) { const r = this.lure ||= this.ring(() => false); if (x === undefined) r.A.t = 0; else r.put(x, z); }
  ring(over) {
    const m = new Mesh(new PlaneGeometry(1.5, 1.5, 6, 6).rotateX(-Math.PI / 2), new ShaderMaterial({ uniforms: { ...U, a: { value: 0 }, g: { value: 0 } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, vertexShader: `${VERT}\nvarying vec2 q; void main(){ q = uv * 2. - 1.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`, fragmentShader: `${FRAG}\nvarying vec2 q; uniform float a, g; void main(){ float l = length(q), r = .42 * g, e = smoothstep(.09, .055, abs(l - r)); float o = smoothstep(.05, .02, abs(l - r - .30 * fract(uTime * .9))) * (1. - fract(uTime * .9)) * step(.9, g); gl_FragColor = vec4(1., .97, .86, a * (e * .95 + o * .6)); }` }));
    m.renderOrder = 1; this.scene.add(m); const A = new Spring(0, 12), G = new Spring(0, 9), u = m.material.uniforms;
    this.fx.push((dt) => { if (over()) A.t = 0; u.a.value = A.step(dt); u.g.value = G.step(dt); m.visible = A.x > .01; if (m.visible) m.scale.setScalar(Math.max(1, this.pose.dist / 42)); });
    return { A, put(x, z) { m.position.set(x, floorY(x, z) + .03, z); G.set(.1).t = 1; G.v = 14; A.set(.2).t = 1; } };
  }
  screen(x, y, z) { const v = AT3.set(x, y + bendY(x, z), z).project(this.cam); return [(v.x + 1) / 2 * stage.w, (1 - v.y) / 2 * stage.h, v.z < 1]; }
}
const HOME = [1, -.5], AXES = ['x', 'y', 'z', 'pitch', 'yaw'], AT = new Vector2(), AT3 = new Vector3();
// 把零件的表面记成一格一格的小方块，射线一格格走过去问：比逐个三角形量快上千倍
function blocks({ pos, idx, lo, hi }) {
  const N = 30, g = new Uint8Array(N ** 3), k = [0, 1, 2].map((i) => N / (hi[i] - lo[i] + .02)), at = (x, y, z) => { const a = (x - lo[0] + .01) * k[0] | 0, b = (y - lo[1] + .01) * k[1] | 0, c = (z - lo[2] + .01) * k[2] | 0; return a < 0 || b < 0 || c < 0 || a >= N || b >= N || c >= N ? -1 : (b * N + c) * N + a; }, w = .5 / Math.max(...k);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3, L = Math.max(Math.hypot(pos[a] - pos[b], pos[a + 1] - pos[b + 1], pos[a + 2] - pos[b + 2]), Math.hypot(pos[a] - pos[c], pos[a + 1] - pos[c + 1], pos[a + 2] - pos[c + 2])), n = Math.ceil(L / w / 1.6) || 1;
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const p = u / n, q = v / n, r = 1 - p - q, e = at(pos[a] * r + pos[b] * p + pos[c] * q, pos[a + 1] * r + pos[b + 1] * p + pos[c + 1] * q, pos[a + 2] * r + pos[b + 2] * p + pos[c + 2] * q); if (e >= 0) g[e] = 1; }
  }
  return (x, y, z, dx, dy, dz) => {
    const slab = (o, d, i) => { const p = (lo[i] - o) / (d || 1e-9), q = (hi[i] - o) / (d || 1e-9); t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); }; let t0 = 0, t1 = 1e9; slab(x, dx, 0); slab(y, dy, 1); slab(z, dz, 2);
    for (let t = t0; t < t1; t += w) { const e = at(x + dx * t, y + dy * t, z + dz * t); if (e >= 0 && g[e]) return t; } return Infinity;
  };
}
const glowMat = () => new ShaderMaterial({ uniforms: { ...U, a: { value: 0 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, vertexShader: `${VERT}\nvarying vec3 n, e; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; n = normalize(mat3(modelMatrix) * normal.xyz); e = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`, fragmentShader: 'varying vec3 n, e; uniform float a; void main(){ gl_FragColor = vec4(vec3(1., .82, .48) * a * (.07 + .26 * pow(1. - max(dot(normalize(n), normalize(e)), 0.), 2.)), 1.); }' });
const C1 = new Color(0x8fb2ff), C2 = new Color(0x4a63b8), C3 = new Color(0x27324f), C4 = new Color(0x0f2f55), C5 = new Color(0x7fa2ff);
export const CLOUD = { value: 1 }; let cm;
const cloudMat = () => (cm ||= cartoon({ key: 'cloud', grain: false, rim: false, uniforms: { uCloud: CLOUD }, fragmentHead: 'uniform float uCloud;', color: 'diffuseColor.rgb = mix(vec3(.66, .79, 1.), vec3(1., .995, .98), smoothstep(-1.1, .75, vO.y + (texture2D(uNoise, vO.xz * .11).r - .5) * 1.6)); hdGlow = .62 * (1. - uNight * .8); { float hd = length(vW - cameraPosition), fz = texture2D(uNoise, vO.xy * .23 + vO.z * .17).r - .5, ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (smoothstep(8., 34., hd) * uCloud * smoothstep(.02, .60, dot(normalize(vNormal), normalize(vViewPosition)) + fz * .9) < ign) discard; }' }));
export function flame(pos, s) {
  const m = new Mesh(new PlaneGeometry(1.1, 1.5).translate(0, .75, 0), new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `${VERT}\nvarying vec2 q; void main(){ q = uv; vec3 c = hdBend((modelMatrix * vec4(0., 0., 0., 1.)).xyz); float k = length(modelMatrix[0].xyz); vec4 v = viewMatrix * vec4(c, 1.); v.xy += position.xy * k; v.z += .3; vW = c; gl_Position = projectionMatrix * v; }`, fragmentShader: `#include <common>\n${FRAG}\nvarying vec2 q; void main(){ vec2 p = vec2((q.x - .5) * 2., q.y); float n = texture2D(uNoise, vec2(p.x * .12, p.y * .16 - uTime * .42)).r - .5; p.x += n * 1.1 * p.y; float w = .62 * sqrt(max(p.y + .03, 0.)) * (1. - p.y) * 1.9; float d = w - abs(p.x); if (d < 0.) discard; vec3 c = mix(vec3(1., .28, .06), vec3(1., .62, .08), smoothstep(.04, .14, d)); c = mix(c, vec3(1., .93, .55), smoothstep(.16, .30, d - p.y * .12)); gl_FragColor = vec4(c, smoothstep(0., .03, d));\n#include <colorspace_fragment>\n}` }));
  m.position.copy(pos); m.scale.setScalar(s); m.renderOrder = 3; return m;
}
