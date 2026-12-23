"""小岛的材质图：12 张可平铺的灰度高度图拼成一张 mat.webp，前端读进来现算凹凸。python3 tools/tex.py [预览.png]
顺序（和 lib.py 的 LAYER、look.js 里的一致）：木 石 灰泥 瓦 布 金属 树皮 苔 | 草 沙 土 水光"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
N = 512; R = np.random.RandomState(11); Y, X = np.mgrid[0:N, 0:N] / N
def norm(a, lo=1, hi=99): p, q = np.percentile(a, (lo, hi)); return np.clip((a - p) / (q - p), 0, 1)
def spec(lo, hi, beta=1.0, sx=1, sy=1, seed=0):
    """按频段合成的平铺噪声；sx/sy 大于 1 就在那个方向拉长。"""
    f = np.fft.fftfreq(N) * N; fx, fy = np.meshgrid(f, f); k = np.hypot(fx * sx, fy * sy); k[0, 0] = 1e9
    A = np.where((k >= lo) & (k <= hi), k ** -beta, 0); w = np.random.RandomState(seed).randn(N, N); a = np.fft.ifft2(np.fft.fft2(w) * A).real; return a / a.std()
def cells(n, sx=1, sy=1, seed=0, jit=.85, warp=0):
    """平铺的泰森格：返回最近、次近距离、编号和相对位置。"""
    r = np.random.RandomState(seed); nx, ny = max(2, int(n / sx)), max(2, int(n / sy)); P = r.rand(ny, nx, 2) * jit + (1 - jit) / 2; I = np.arange(nx * ny).reshape(ny, nx)
    u, v = X + warp * spec(2, 8, 1.4, seed=seed + 1) * .01, Y + warp * spec(2, 8, 1.4, seed=seed + 2) * .01; cx, cy = np.floor(u * nx).astype(int), np.floor(v * ny).astype(int); f1 = np.full((N, N), 9.); f2 = f1.copy(); id_ = np.zeros((N, N), int); dx, dy = np.zeros((N, N)), np.zeros((N, N)); m = max(nx, ny)
    for j in range(-2, 3):
        for i in range(-2, 3):
            q = P[(cy + j) % ny, (cx + i) % nx]; ex, ey = (cx + i + q[..., 0]) / nx - u, (cy + j + q[..., 1]) / ny - v; d = np.hypot(ex * nx, ey * ny); a = d < f1; f2 = np.where(a, f1, np.minimum(f2, d)); id_ = np.where(a, I[(cy + j) % ny, (cx + i) % nx], id_); dx, dy = np.where(a, ex * nx, dx), np.where(a, ey * ny, dy); f1 = np.minimum(f1, d)
    return f1, f2, id_, dx, dy, r.rand(nx * ny), r.rand(nx * ny)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def look(f, u, v): return f[(v * N).astype(int) % N, (u * N).astype(int) % N]
def wood():
    v = Y + .018 * spec(1, 3, 1.5, sx=3, seed=1)
    for kx, ky, s in ((.2, .27, .05), (.68, .74, .042), (.86, .12, .03)):
        dx, dy = (X - kx + .5) % 1 - .5, (v - ky + .5) % 1 - .5; g = np.exp(-(dx * dx / (s * 2.6) ** 2 + dy * dy / s ** 2)); v = v + dy * g * -.62
    line = norm(np.interp((v % 1) * N, np.arange(N), spec(5, 60, .55, seed=3)[7])); line = sm(.12, .9, line); fib = norm(spec(18, 250, .5, sx=26, seed=4)); a = line * .62 + fib * .30 + norm(spec(1, 5, 1.2, sx=4, seed=5)) * .2
    crack = sm(1.9, 2.5, spec(8, 70, .7, sx=20, seed=6)); a -= crack * .5
    for kx, ky, s in ((.2, .27, .05), (.68, .74, .042), (.86, .12, .03)): dx, dy = (X - kx + .5) % 1 - .5, (Y - ky + .5) % 1 - .5; d = np.hypot(dx / 1.5, dy) / s; a -= .5 * np.exp(-(d / .33) ** 2) + .16 * np.exp(-((d - .62) / .14) ** 2)
    return a
def stone():
    h = np.zeros((N, N))
    for n, w, s in ((5, .55, 1), (11, .3, 2)): f1, f2, i, dx, dy, r1, r2 = cells(n, seed=20 + s, warp=1.2); h += w * ((r1[i] - .5) * dx + (r2[i] - .5) * dy) * 1.5 - w * .14 * sm(.12, .0, f2 - f1)
    pit = sm(1.7, 2.4, spec(20, 60, .5, seed=24)); return norm(h, .5, 99.5) * .8 + .22 * norm(spec(6, 90, 1, seed=25)) - pit * .35
def plaster():
    a = norm(spec(2, 12, 1.2, seed=30)); b, c = spec(14, 130, .8, sx=5, seed=31), spec(14, 130, .8, sy=5, seed=32); m = sm(-.4, .4, spec(2, 6, 1, seed=33)); f1, f2, *_ = cells(6, seed=34, warp=2); chip = sm(.18, .13, f1 + .05 * spec(8, 40, .8, seed=35)); return a * .4 + norm(b * m + c * (1 - m)) * .5 - chip * .4
def shingle(): return norm(spec(6, 160, .7, sx=7, seed=40)) * .5 + norm(spec(2, 9, 1, seed=41)) * .4 - sm(1.8, 2.4, spec(12, 60, .6, seed=42)) * .5
def cloth(): a = np.sin(X * 2 * np.pi * 64) * np.sin(Y * 2 * np.pi * 64); return .5 + a * .16 + norm(spec(2, 14, 1.3, sx=1.6, seed=50)) * .55 
def metal(): f1, *_ = cells(13, seed=60); return np.minimum(f1, .8) ** 1.6 * .7 + norm(spec(3, 30, 1.1, seed=61)) * .4 - sm(2, 2.6, spec(30, 120, .5, sx=5, seed=62)) * .25
def bark():
    f1, f2, i, dx, dy, r1, _ = cells(17, sx=4.2, seed=70, warp=2.6); e = f2 - f1 + .06 * spec(12, 120, .8, sx=5, seed=71); return sm(.02, .42, e) * .68 + r1[i] * .16 + norm(spec(16, 200, .6, sx=9, seed=72)) * .26
def moss(): a, *_ = cells(17, seed=80); b, *_ = cells(36, seed=81); return (1 - a) * .55 + (1 - b) * .35 + norm(spec(2, 9, 1, seed=82)) * .3
def strokes(n, L, W, seed, lean=.9, base=.18):
    """一笔一笔往上叠的草叶：后画的压住先画的，越往上越亮。"""
    S = 2; im = Image.new('L', (N * S, N * S), int(base * 255)); d = ImageDraw.Draw(im); r = np.random.RandomState(seed); amp = norm(spec(2, 7, 1.2, seed=seed + 1))
    for k in range(n):
        x, y = r.rand(2) * N; a = -np.pi / 2 + r.randn() * lean; l, w = L * r.uniform(.6, 1.25), W * r.uniform(.7, 1.2); t = .30 + .45 * k / n + r.uniform(-.09, .12) + .16 * (amp[int(y), int(x)] - .5); b = r.uniform(-.35, .35); ex, ey = np.cos(a), np.sin(a); mx, my = x + ex * l * .5 + ey * b * l * .5, y + ey * l * .5 - ex * b * l * .5; tx, ty = x + ex * l, y + ey * l
        for ox in (-N, 0, N):
            for oy in (-N, 0, N):
                if not (-60 < x + ox < N + 60 and -60 < y + oy < N + 60): continue
                P = lambda px, py: ((px + ox) * S, (py + oy) * S); A = [P(x + ey * w * .5, y - ex * w * .5), P(mx + ey * w * .5, my - ex * w * .5), P(tx, ty)]; B = [P(x - ey * w * .5, y + ex * w * .5), P(mx - ey * w * .5, my + ex * w * .5), P(tx, ty)]; c = P(mx, my); o = P(x, y)
                d.polygon([o, A[0], A[1], A[2], c], fill=int(np.clip(t * 255, 0, 255))); d.polygon([o, B[0], B[1], B[2], c], fill=int(np.clip((t - .10) * 255, 0, 255)))
    return np.asarray(im.resize((N, N), Image.LANCZOS)) / 255
def grass(): return strokes(5200, 30, 9, 90)
def sand():
    w = np.sin((Y * 9 + .35 * spec(1, 4, 1.4, seed=101) * .35) * 2 * np.pi); f1, *_ = cells(12, seed=102, jit=.95); return .5 + .13 * w * sm(-.6, .8, spec(1, 4, 1, seed=103)) + norm(spec(3, 20, 1.1, seed=104)) * .3 - .25 * sm(.24, .0, f1) + .05 * spec(40, 110, .3, seed=105)
def dirt():
    a, a2, i, *_, r1, _ = cells(9, seed=110, warp=2); b, *_ = cells(21, seed=111, warp=1.5); c, _, j, *_, q, _ = cells(16, seed=112, jit=.98); peb = sm(.30, .16, c) * (q[j] > .72); return np.maximum(norm(1 - a) * .4 + norm(1 - b) * .3 + norm(spec(4, 120, .9, seed=113)) * .3, peb * (.75 + .25 * (1 - c / .3)))
def caustic():
    a1, a2, *_ = cells(7, seed=120, warp=5); b1, b2, *_ = cells(10, seed=121, warp=5); return np.clip(np.exp(-(a2 - a1) * 7) * .75 + np.exp(-(b2 - b1) * 8) * .45, 0, 1)
L = [norm(f(), .2, 99.8) for f in (wood, stone, plaster, shingle, cloth, metal, bark, moss, grass, sand, dirt)] + [caustic()]
im = Image.new('L', (N * 4, N * 3)); [im.paste(Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1')), (i % 4 * N, i // 4 * N)) for i, a in enumerate(L)]
im.convert('RGB').save('assets/v2/mat.webp', quality=46, method=6); im.resize((1600, 1200)).save(sys.argv[1]) if len(sys.argv) > 1 else None
import os; print('mat.webp', os.path.getsize('assets/v2/mat.webp') // 1024, 'KB')
