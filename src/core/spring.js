// 解析式临界阻尼弹簧：与帧率无关，随时改目标都从当前位置和速度接着走，不过冲。
export class Spring {
  constructor(x = 0, w = 8) { this.x = x; this.v = 0; this.t = x; this.w = w; }
  set(x) { this.x = this.t = x; this.v = 0; return this; }
  step(dt) {
    const d = this.x - this.t, w = this.w, y = this.v + w * d, e = Math.exp(-w * dt);
    this.x = this.t + (d + y * dt) * e;
    this.v = (this.v - w * y * dt) * e;
    return this.x;
  }
  get still() { return Math.abs(this.x - this.t) < 1e-4 && Math.abs(this.v) < 1e-3; }
}
// 会冲过头再回来的弹簧：z 越小越弹
export class Bounce extends Spring {
  constructor(x, w = 12, z = .55) { super(x, w); this.z = z; }
  step(dt) { const { w, z } = this, d = this.x - this.t, wd = w * Math.sqrt(1 - z * z), e = Math.exp(-z * w * dt), c = Math.cos(wd * dt), s = Math.sin(wd * dt), b = (this.v + z * w * d) / wd; this.x = this.t + e * (d * c + b * s); this.v = e * ((b * wd - z * w * d) * c - (d * wd + z * w * b) * s); return this.x; }
}
// 角度走近路
export class AngleSpring extends Spring {
  aim(a) { let d = (a - this.x) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; this.t = this.x + d; }
}
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = {
  inOut: (t) => t * t * t * (t * (t * 6 - 15) + 10),          // 起停都平
  out: (t) => 1 - Math.pow(1 - t, 3.2),
  in: (t) => t * t * t,
  outBack: (t) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2),
  irisIn: (t) => 1 - Math.pow(1 - t, 2.2) * (1 - .25 * Math.sin(t * Math.PI)), // 快收，最后留一小圈再合上
  irisOut: (t) => t * t * (2.2 - 1.2 * t),
  linear: (t) => t,
};
export const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
