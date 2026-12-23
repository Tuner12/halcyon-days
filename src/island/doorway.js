// 门洞：门一开，里面就是屋里。画的次序是 屋里 → 清深度 → 岛；门洞这片只占深度、不上色，屋里的画面就从这儿露出来。
// 镜头穿过门洞，门洞盖满屏幕的那一刻岛就可以不画了，两边一模一样，看不出换场。
import { Mesh, Shape, ShapeGeometry, MeshBasicMaterial, PlaneGeometry, ShaderMaterial } from 'three';
import { stage, wait } from '../core/stage.js';
import { Spring } from '../core/spring.js';
import { kit } from '../core/kit.js';
import { U, bendY } from '../core/look.js';
const LOW = .41; // 镜头对着门洞的这个高度：拱顶以下，四角都装得下

export class Doorway {
  constructor(isle) {
    this.isle = isle; this.push = new Spring(0, 3.7); this.on = this.room = false;
    this.hole = new Mesh(new ShapeGeometry(new Shape()), new MeshBasicMaterial({ colorWrite: false })); this.hole.renderOrder = -100;
    // 岛的天色平时靠清屏；门洞开着时不能清，补一张最远的底
    this.sky = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthWrite: false, uniforms: { c: U.uFog }, vertexShader: 'void main(){ gl_Position = vec4(position.xy, .99999, 1.); }', fragmentShader: 'uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' })); this.sky.renderOrder = -99; this.sky.frustumCulled = this.hole.frustumCulled = false;
    this.hole.visible = this.sky.visible = false; isle.scene.add(this.hole, this.sky); isle.fx.push((dt) => this.step(dt));
  }
  // 对准哪扇门
  at(id) {
    const d = this.d = this.isle.doorOf(id), m = this.isle.doors[id].m, [, , , w, h] = kit.get(d.b.n).door, r = w / 2, s = new Shape(); s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w, h - r); s.absarc(r, h - r, r, 0, Math.PI); s.lineTo(0, 0);
    this.hole.geometry.dispose(); this.hole.geometry = new ShapeGeometry(s, 20); this.hole.position.copy(m.position); this.hole.rotation.y = d.r; this.hole.scale.copy(m.scale); this.y = m.position.y;
  }
  // 屋里准备好了：门洞亮起来
  open(on) { this.on = on; this.hole.visible = this.sky.visible = on; stage.top = on ? this.isle : null; }
  // 门洞盖满屏幕的距离
  get full() { const t = this.isle.tan, a = stage.w / stage.h, { w, h } = this.d; return Math.min(w * .46 / (t * a), h * .2 / t); }
  shot(dist) { const d = this.d; return { x: d.dx, y: d.y + d.h * LOW, z: d.dz, pitch: .035, yaw: d.r, dist }; }
  // 走进去：先凑到门口；屋里一好就一口气穿过去
  async in(ready) {
    const p = this.push, near = Math.log(this.full * 4.4); p.set(near + .3); p.v = 0; p.t = near; this.isle.fly(this.shot(Math.exp(p.x)), .8); this.live = true;
    await ready; this.open(true); p.t = Math.log(this.full * .5); await Promise.race([new Promise((ok) => { this.done = ok; }), wait(1.8)]); this.done = null;   // 页面切到后台就不画了，别卡在门口 this.live = false; this.isle.moveCam?.stop();
  }
  out() { this.open(true); this.isle.jump(this.shot(this.full * .94)); }
  step(dt) {
    if (this.on) this.hole.position.y = this.y + bendY(this.hole.position.x, this.hole.position.z); if (!this.live) return;
    const D = Math.exp(this.push.step(dt)); this.isle.shot.dist = D; if (this.done && D < this.full && this.isle.mix >= 1) { this.done(); this.done = null; }
  }
}
