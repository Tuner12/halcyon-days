"""出包魔法师：八个角色、石头、骰子、台阶，以及牌面插画、屋子背景、桌布、星星。同一套模型既导出给前端，也拿来渲图。
    tools/lane.sh Blender -b --factory-startup -P tools/blender/spell.py -- 命令 …      命令：export | cards [号…] | room | star | test 文件；桌面 python3 … top；渲完用 python3 … pack 压图"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) > 1 and sys.argv[1] == 'pack':   # 不在 Blender 里跑：把渲好的 PNG 压成网页用的 webp。OUT=渲图目录 python3 tools/blender/spell.py pack
    from PIL import Image; D, T = os.environ.get('OUT', '/tmp'), 'assets/v2/'; I = lambda n: Image.open(f'{D}/spell-{n}.png'); m = Image.new('RGB', (1600, 934))
    for n in range(8): m.paste(I(n + 1).convert('RGB').resize((400, 467), Image.LANCZOS), (n % 4 * 400, n // 4 * 467))
    m.save(T + 'spell-art.webp', quality=84, method=6); I('room').convert('RGB').save(T + 'spell-room.webp', quality=86, method=6); I('top').convert('RGB').save(T + 'spell-top.webp', quality=84, method=6); I('star').resize((144, 144), Image.LANCZOS).save(T + 'spell-star.webp', quality=88, method=6)
    [print(f, os.path.getsize(T + f) // 1024, 'KB') for f in sorted(os.listdir(T)) if f.startswith('spell')]; sys.exit()
if len(sys.argv) > 1 and sys.argv[1] == 'top':   # 桌面：一整块大树横切面，年轮、倒角亮边、磨痕，外圈嵌黄铜星月。OUT=目录 python3 … top
    import math; import numpy as np; from PIL import Image, ImageDraw
    N = 2048; g = (np.arange(N) + .5) / N * 2 - 1; X, Y = np.meshgrid(g / .97, g / .97); Rr = np.hypot(X, Y); A = np.arctan2(Y, X); rs = np.random.RandomState(8); h3 = lambda c: np.array([int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    im = lambda a: Image.fromarray(a.astype('f4'), 'F')
    def blur(a, r):
        k = np.arange(-int(3 * r) - 1, int(3 * r) + 2); w = np.exp(-(k / r) ** 2 / 2); w /= w.sum(); a = a.astype('f4')
        for ax in (0, 1): a = sum(w_ * np.roll(a, int(k_), ax) for w_, k_ in zip(w, k)).astype('f4')
        return a
    def vn(fx, fy=None): a = rs.rand(fy or fx, fx).astype('f4'); return np.asarray(im(a).resize((N, N), Image.BICUBIC)) * 2 - 1   # 平滑噪声
    sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); mix = lambda a, b, t: a + (b - a) * (t[..., None] if isinstance(t, np.ndarray) else t)
    # 年轮：树心偏一点，圈与圈有宽有窄
    cx, cy = -.10, -.26; D = np.hypot(X - cx, Y - cy) + .055 * vn(5) + .022 * vn(11) + .006 * vn(34); B = np.arctan2(Y - cy, X - cx); q = D * 17 + 1.1 * np.interp(D, np.linspace(0, 1.5, 24), rs.rand(24) * 2 - 1); f = q - np.floor(q); ring = sst(.35, .93, f) * (1 - sst(.93, 1, f)); tone = np.interp(np.floor(q), np.arange(40), rs.rand(40))
    ray = np.asarray(im(rs.rand(1, 1400).astype('f4')).resize((4096, 1), Image.BICUBIC))[0][((B + math.pi) / 2 / math.pi * 4095).astype(int)]; fine = vn(420) * .5 + vn(900) * .5
    col = mix(h3('cb7f39'), h3('a65a24'), np.clip(ring * .62 + (tone - .5) * .30 + .16 * vn(6) + .15, 0, 1)) * (1 + .035 * (ray - .5) * 2 + .022 * fine)[..., None]; col = mix(col, h3('db9449'), sst(.55, 0, np.hypot(X - .0, Y - .15)) * .35)
    H = -ring * .5 + fine * .25
    # 几道干裂和磨痕
    M = Image.new('L', (N, N)); d = ImageDraw.Draw(M); P = lambda x, y: ((x * .97 + 1) / 2 * N, (y * .97 + 1) / 2 * N)
    for a0, r0, r1 in ((.35, .62, .98), (2.55, .70, .98), (4.05, .55, .80), (5.35, .74, .98), (1.5, .80, .98)):
        for i in range(240): t = i / 240; i /= 4; r_ = r0 + (r1 - r0) * t; a1 = a0 + .004 * math.sin(i * .3) + .012 * math.sin(i * .07 + a0); x, y = P(cx + r_ * math.cos(a1), cy + r_ * math.sin(a1)); w = .5 + 2.6 * t; d.ellipse((x - w, y - w, x + w, y + w), fill=255)
    crack = blur(np.asarray(M) / 255., 1.2) * (Rr < .925); S = Image.new('L', (N, N)); d = ImageDraw.Draw(S)
    for _ in range(90): a, r_ = rs.rand() * 7, .9 * rs.rand() ** .5; x, y = P(r_ * math.cos(a), r_ * math.sin(a)); b, l = rs.rand() * 3, 20 + rs.rand() * 90; d.line((x, y, x + l * math.cos(b), y + l * math.sin(b)), fill=int(60 + rs.rand() * 120), width=2)
    scr = blur(np.asarray(S) / 255., .8); col = mix(col, h3('5a2c12'), crack * .85); col = mix(col, h3('e8b878'), scr * .22); H = H - crack * 14 - scr * 1.2
    # 桌沿：一圈深一点的箍木，倒角被磨亮
    rim = sst(.925, .931, Rr); seg = np.abs(((A / (2 * math.pi) * 12 + .5) % 1) - .5) * 2 * math.pi / 12 * Rr; grain = np.sin((Rr * 190 + 2.2 * vn(9) + 1.2 * vn(26))) * .5 + .5; rc = mix(h3('a55e2a'), h3('8a4a1f'), np.clip(grain * .6 + .25 * vn(14) + .2, 0, 1)) * (1 + .03 * fine)[..., None]; rc = mix(rc, h3('4e2611'), np.exp(-(seg / .0022) ** 2) * .8); col = mix(col, rc, rim); H = H * (1 - rim) + rim * (3 - np.exp(-(seg / .003) ** 2) * 8 - grain * .4); H = H - 22 * sst(.955, 1.03, Rr) ** 1.4; col = mix(col, h3('f0bd7c'), np.exp(-((Rr - .967 - .004 * vn(30)) / .008) ** 2) * (.5 + .25 * vn(40))); groove = np.exp(-((Rr - .927) / .0042) ** 2); col = mix(col, h3('54290f'), groove * .8); H = H - groove * 9
    # 黄铜嵌件：外圈月相与星，两圈细线，桌心几组星座
    G = Image.new('L', (N * 2, N * 2)); d = ImageDraw.Draw(G); P2 = lambda x, y: ((x * .97 + 1) * N, (y * .97 + 1) * N); U = .97 * N
    def star(x, y, r, a=0., n=5, k=.45): d.polygon([P2(x + (r if j % 2 == 0 else r * k) * math.sin(a + j * math.pi / n), y - (r if j % 2 == 0 else r * k) * math.cos(a + j * math.pi / n)) for j in range(n * 2)], fill=255)
    def disc(x, y, r, f=255): x, y = P2(x, y); d.ellipse((x - r * U, y - r * U, x + r * U, y + r * U), fill=f)
    for r_, w in ((.905, .0045), (.775, .0032)): x, y = P2(0, 0); d.ellipse((x - r_ * U, y - r_ * U, x + r_ * U, y + r_ * U), outline=255, width=int(w * U))
    for i in range(24):
        a = i * math.pi / 12 + .13; x, y = .84 * math.cos(a), .84 * math.sin(a)
        if i % 2: star(x, y, .024, a + math.pi / 2)
        elif i % 6 == 0: disc(x, y, .034)
        else: s_ = 1 if i % 4 else -1; disc(x, y, .036); disc(x + .017 * s_ * math.cos(a + 1.57), y + .017 * s_ * math.sin(a + 1.57), .031, 0)
    for c in ([(-.55, -.42), (-.42, -.5), (-.28, -.46), (-.2, -.58), (-.02, -.62)], [(.2, -.6), (.32, -.48), (.48, -.52), (.56, -.36), (.4, -.3)], [(-.6, .3), (-.46, .42), (-.3, .36), (-.2, .5), (-.02, .56), (.1, .46)], [(.3, .52), (.44, .4), (.6, .34), (.52, .18)], [(-.66, -.12), (-.6, .06)], [(.68, -.06), (.62, -.2)]):
        for (x0, y0), (x1, y1) in zip(c, c[1:]): l = math.hypot(x1 - x0, y1 - y0); e = .034 / l; d.line((*P2(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e), *P2(x1 + (x0 - x1) * e, y1 + (y0 - y1) * e)), fill=255, width=6)
        for j, (x, y) in enumerate(c): star(x, y, .021 if j % 2 else .028, j * 1.3)
    b0 = np.asarray(G.resize((N, N), Image.BOX)) / 255.; gap = np.clip(blur(b0, 3.2) * 2.4, 0, 1) * (1 - b0); col = mix(col, h3('4a230c'), gap * .75); dome = blur(b0, 5) * b0
    brass = mix(h3('c8892a'), h3('f3c765'), np.clip(.55 + .22 * vn(7) + .15 * vn(60), 0, 1)); col = mix(col, brass, b0); H = H * (1 - b0) + b0 * (dome * 11 - 2) - gap * 5
    # 打光：左上来的暖光，一点高光，凹处压暗
    Hs = blur(H, .9); gy, gx = np.gradient(Hs); nz = 1 / np.sqrt(1 + (gx * .22) ** 2 + (gy * .22) ** 2); nx, ny = -gx * .22 * nz, -gy * .22 * nz; L = np.array([-.42, -.5, .76]); L = L / np.linalg.norm(L); dif = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1) / L[2]; hv = L + np.array([0, 0, 1]); hv /= np.linalg.norm(hv); sp = np.clip(nx * hv[0] + ny * hv[1] + nz * hv[2], 0, 1); ao = np.clip(1 - np.clip(blur(H, 14) - H, 0, 9) * .035, .6, 1)
    out = col * (.42 + .58 * dif)[..., None] * ao[..., None] + (sp ** 60 * b0 * .22)[..., None] * h3('fff0c0') + (np.clip(dif - 1, 0, 1) * .30)[..., None] * h3('ffe0a8'); out *= (1.03 - .10 * Rr ** 2)[..., None]
    Image.fromarray((np.clip(out, 0, 1) * 255).astype('u1')).resize((1024, 1024), Image.LANCZOS).save(os.environ.get('OUT', '/tmp') + '/spell-top.png'); sys.exit()
from shot import *
from mathutils.kdtree import KDTree
OUT = os.environ.get('OUT', '/tmp'); HQ = False
mix = lambda a, b, k: tuple(x + (y - x) * max(0, min(1, k)) for x, y in zip(a, b))
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, (x - a) / (b - a))))
col = lambda c: C[c] if isinstance(c, str) and c in C else hexc(c) if isinstance(c, str) else c

def clay(src, faces, vox=.022, smooth=6, paint=None, kind_='soft'):
    """把一堆球和管子捏成一整块泥：体素重建 → 抹平 → 减面。颜色取最近的原料，再交给 paint(点, 色) 细画。"""
    me = bpy.data.meshes.new('c'); me.from_pydata([v[:] for v in src.V], [], src.F); me.update(); o = bpy.data.objects.new('c', me); bpy.context.scene.collection.objects.link(o)
    m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = vox * (.7 if HQ else 1); m = o.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = int(smooth * (1.6 if HQ else 1))
    n = len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons) * 2; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, faces * (8 if HQ else 1) / max(1, n)); d = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; d.calc_loop_triangles()
    kd = KDTree(len(src.V)); [kd.insert(v, i) for i, v in enumerate(src.V)]; kd.balance(); p = RPart(src.name)
    for v in d.vertices:
        near = kd.find_n(v.co, 4); w = [1 / (q[2] ** 2 + 1e-5) for q in near]; s = sum(w); c = sum(np.array(src.K[q[1]]) * a for q, a in zip(near, w)) / s; g = sum(src.E[q[1]] * a for q, a in zip(near, w)) / s
        if paint: r = paint(v.co, tuple(c)); c, g = (r[0], r[1]) if r and isinstance(r[0], (tuple, list, np.ndarray)) else (r or c, g)
        p.V.append(v.co.copy()); p.K.append(np.clip(np.array(c), 0, 1)); p.E.append(g); p.S.append(0)
    for t in d.loop_triangles: p.F.append(tuple(t.vertices)); p.O.append(True); p.M.append(kind_)
    bpy.data.objects.remove(o); return p
S2 = lambda: 3 if HQ else 2
def eyes(p, x, y, z, r, gap=None, tall=1.25, col='black', look=(0, 0)):
    """两只亮晶晶的大眼：黑瞳、两点高光。"""
    for s in (-1, 1): X = x + s * gap; p.ball((X, y, z), r, col, sub=S2(), sq=(.9, .5, tall), grad=0, var=0); p.ball((X - r * .3 + look[0], y - r * .46, z + r * .48), r * .3, 'white', sub=1, grad=0, var=0, glow=.6); p.ball((X + r * .28 + look[0], y - r * .46, z - r * .4), r * .15, 'white', sub=1, grad=0, var=0, glow=.4)
def arcs(p, c, w, h, y, z, x=0, r=.012, n=7, **k): p.tube([(x + w * math.cos(a), y + .02 * abs(math.cos(a)), z + h * math.sin(a)) for a in np.linspace(PI, 2 * PI, n)], r, c, n=5, grad=0, var=0, **k)
def blush(p, x, y, z, r=.05, c='f58a78', rz=0): [p.ball((s * x, y, z), r, hexc(c), sub=S2(), sq=(1, .3, .62), rot=(0, 0, s * rz), grad=0, var=0) for s in (-1, 1)]

# —— 八个角色：都朝 -y，约 1 高，脚底 z=0 ——
def dragon():
    a = Part('dragon'); g, g2 = hexc('62b83e'), hexc('4a9a34')
    a.ball((0, .02, .4), .34, g, sub=3, sq=(1.04, .98, 1.02)); a.ball((0, -.07, .26), .28, g, sub=3, sq=(1.1, 1, .8)); a.ball((0, -.03, .7), .2, g, sub=3); a.ball((0, -.08, .92), .27, g, sub=3, sq=(1.12, .98, .9)); a.ball((0, -.29, .83), .17, g, sub=3, sq=(1.25, .85, .72))
    [a.ball((s * .15, -.17, .86), .15, g, sub=3) for s in (-1, 1)]; [a.ball((s * .2, -.2, .09), .13, g, sub=3, sq=(1, 1.3, .75)) for s in (-1, 1)]; [a.tube([(s * .27, -.05, .56), (s * .36, -.19, .47), (s * .27, -.3, .45)], .085, g, r2=.07, n=10) for s in (-1, 1)]; [a.ball((s * .26, -.31, .45), .075, g, sub=2) for s in (-1, 1)]
    a.tube([(.05, .22, .2), (.22, .42, .14), (.48, .42, .14), (.62, .25, .24), (.6, .16, .4)], .15, g, r2=.05, n=10)
    belly = hexc('f7e3a0')
    def paint(v, c):
        e = (v.x / .235) ** 2 + ((v.z - .38) / .33) ** 2; k = (1 - sst(.75, 1.02, e)) * sst(-.12, -.2, v.y) * (v.z < .74); band = abs(((v.z * 9.5) % 1) - .5) * 2; b = mix(mix(belly, hexc('d9b765'), sst(.8, 1, band)), belly, 0)
        spot = max(0, noise.noise(v * 7.5)) * sst(.0, .12, v.y + (v.z - .5) * .2); back = mix(c, g2, sst(-.05, .3, v.y) * .8 + spot * 1.2); lip = sst(.9, .8, v.z) * sst(-.3, -.38, v.y); return mix(mix(back, hexc('8fd052'), sst(.98, 1.14, v.z) * .6 + lip * .35), b, k)
    p = clay(a, 2500, paint=paint)
    [p.tube([(s * .13, .02, 1.1), (s * .19, .06, 1.22), (s * .2, .02, 1.33)], .055, hexc('fbe8bd'), r2=.012, n=8, grad=.3) for s in (-1, 1)]
    for i, (y, z, r) in enumerate([(.02, 1.19, .06), (.15, 1.08, .075), (.19, .86, .07), (.31, .64, .085), (.36, .44, .08), (.3, .3, .06)]): p.ball((0, y, z), r, hexc('ffb53c'), sub=2, sq=(.38, 1, 1.25), rot=(-.5 - i * .25, 0, 0), grad=.3)
    p.ball((.6, .13, .5), .11, hexc('ffb53c'), sub=2, sq=(1, .4, 1.1), grad=.3); eyes(p, 0, -.325, .985, .07, .125); blush(p, .255, -.275, .85, .055, rz=.5); [p.ball((s * .055, -.445, .875), .017, hexc('356b22'), sub=1, grad=0, var=0) for s in (-1, 1)]
    p.tube([(x, -.44 + abs(x) ** 2 * 2.6, .79 + abs(x) * .3 - .008) for x in np.linspace(-.16, .16, 9)], .011, hexc('2c5a1c'), n=5, grad=0); [p.ball((s * .1, -.41, .8), .028, 'white', sub=1, sq=(.7, .6, 1.3), grad=0) for s in (-1, 1)]
    [p.tube([(s * .085, -.35, 1.075), (s * .15, -.32, 1.1), (s * .2, -.28, 1.075)], .017, g2, n=6) for s in (-1, 1)]; [p.ball((s * .2 + d, -.37 + abs(d) * .3, .06), .03, hexc('fbe8bd'), sub=1, sq=(.8, 1.1, .8)) for s in (-1, 1) for d in (-.07, 0, .07)]
    w = RPart('dragon.wing')   # 翼：原点在肩上，向 +x 张开
    def wing(u, v): a_ = -.35 + u * 1.75; R_ = .62 - .09 * abs(math.sin(u * PI * 3)) - .06 * u; return (.02 + math.cos(a_) * R_ * v, .05 * math.sin(v * PI) + .04 * math.sin(u * PI * 3) * v, math.sin(a_) * R_ * v)
    w.sheet(wing, 18, 5, hexc('ffb53c'), thick=.02, grad=.25); [w.tube([(.0, -.012, 0), (math.cos(t) * .3, .03, math.sin(t) * .3), (math.cos(t) * R_, .0, math.sin(t) * R_)], .026, g2, r2=.012, n=6) for t, R_ in ((-.35, .61), (.23, .59), (.82, .57), (1.4, .56))]; return [p, w]
def ghost():
    a = Part('ghost'); c0, c1 = hexc('fbf4ff'), hexc('a37be0')
    def body(u, v): t = u * 2 * PI; h = .06 + v * .98; R_ = .335 * (1 - max(0, (v - .55) / .45) ** 2.4) ** .5 + .07 * (1 - v) ** 2; w = (1 - v) ** 3; return (math.cos(t) * R_ * (1 + .13 * w * math.cos(5 * t)), math.sin(t) * R_ * .92 * (1 + .13 * w * math.cos(5 * t)) + .12 * (1 - v) ** 2, h - .08 * w * math.cos(5 * t + 2.4))
    a.sheet(body, 50, 20, c0, thick=.05); a.ball((0, .03, .5), .29, c0, sub=3, sq=(1, .9, 1.4)); [a.tube([(s * .27, -.05, .6), (s * .4, -.14, .62), (s * .46, -.2, .74)], .085, c0, r2=.06, n=10) for s in (-1, 1)]
    p = clay(a, 2300, paint=lambda v, c: mix(mix(c0, hexc('d9c4fa'), sst(.75, .3, v.z)), c1, sst(.4, .02, v.z) * .9 + .25 * sst(.1, .35, v.y)))
    p.E = [.1] * len(p.E); eyes(p, 0, -.285, .74, .068, .105, tall=1.45, col=hexc('3a2560')); p.ball((0, -.32, .6), .05, hexc('6a3aa0'), sub=2, sq=(1, .5, 1.25), grad=0); p.ball((0, -.338, .577), .03, hexc('f27a9a'), sub=1, sq=(1, .5, .7), grad=0); blush(p, .2, -.255, .65, .05, 'e59adf', .5)
    H = RPart('h'); H.lathe([(0, .0), (.2, 0), (.21, .02), (.13, .035), (.115, .2), (.125, .225), (0, .23)], hexc('4a2f86'), n=22); H.lathe([(.133, .04), (.136, .085), (.12, .09)], hexc('f3b93a'), n=22, kind_='metal'); q = Matrix.Translation((.07, .0, 1.0)) @ eul((-.08, .3, 0)); H.V = [q @ v for v in H.V]; p.put(H)   # 歪戴的小礼帽
    p.tube([(.46, -.2, .74), (.47, -.24, .66)], .008, 'gold', n=5); p.lathe([(0, .0), (.05, .0), (.062, .02), (.05, .035), (.045, .13), (.055, .14), (.02, .18), (0, .185)], hexc('ffd36b'), n=12, c=(.47, -.24, .47), glow=1, grad=0); p.torus((.47, -.24, .5), .056, .009, 'gold', n=12, m=5); p.torus((.47, -.24, .605), .052, .01, 'gold', n=12, m=5); return [p]
def moon():
    a = Part('moon'); y0, y1 = hexc('ffe08a'), hexc('eda62e'); A = np.linspace(.62, 5.35, 34); rad = lambda t: .035 + .245 * math.sin(PI * t) ** .75; ctr = lambda t: (.36 * math.cos(t), 0, .5 + .36 * math.sin(t))
    for i, t in enumerate(A): k = i / (len(A) - 1); a.ball(ctr(t), rad(k), y0, sub=2, sq=(1, .85, 1))
    craters = [(-.42, -.1, .3, .07), (-.2, .1, .18, .06), (-.35, .15, .75, .09), (0, -.17, .1, .05), (-.52, .05, .55, .05)]
    def paint(v, c):
        k = mix(y0, y1, sst(.75, .05, v.z) * .55 + sst(-.05, .25, v.y) * .5); 
        for x, y, z, r in craters: d = (v - Vector((x, y, z))).length / r; k = mix(k, hexc('d98f2a'), (1 - sst(.75, 1.05, d)) * .55)
        return mix(k, hexc('fff3c4'), sst(.62, .95, v.z) * .5)
    p = clay(a, 2100, paint=paint, smooth=9); p.E = [.2] * len(p.E)
    for s, x in ((-1, -.43), (1, -.245)): p.tube([(x + .055 * math.cos(t), -.215 - .02 * math.sin(-t) - (.012 if s > 0 else 0), .55 + .05 * math.sin(t)) for t in np.linspace(PI, 2 * PI, 8)], .013, hexc('5e3b22'), n=5, grad=0)
    arcs(p, hexc('8a4a1c'), .035, .03, -.24, .465, x=-.335, r=.011); [p.ball((x, -.2 - (.02 if x > -.3 else 0), .475), .045, hexc('f58a5a'), sub=2, sq=(1, .35, .6), grad=0, var=0) for x in (-.505, -.17)]
    # 睡帽：罩在上面的月牙尖上，尾巴垂下来
    b = Part('cap'); [b.ball((x, 0, z), r, hexc('4f7fe0'), sub=2) for x, z, r in ((-.02, .93, .2), (.1, .97, .2), (.24, .93, .17), (.36, .82, .13), (.44, .68, .095), (.48, .56, .07))]; q = clay(b, 900, paint=lambda v, c: mix(hexc('4f7fe0'), hexc('fff3c4'), 1 - sst(.018, .03, min((v - Vector(s_)).length % 9 - .016 for s_ in ((.05, -.19, 1.02), (.17, -.17, .93), (.0, -.19, .88), (.29, -.13, .92), (.37, -.1, .78), (.1, -.05, 1.15))))) if True else c, smooth=8); p.put(q)
    p.torus((-.065, 0, .858), .205, .05, 'white', n=26, m=9, rot=(0, PI / 2 - .12, 0), var=.12); p.ball((.49, 0, .46), .085, 'white', sub=S2(), bump=.2, f=5)
    p.put(star3(.095, hexc('ffd23c')), (.31, -.06, .3)); return [p]
def star3(r, c, th=.4, glow=.5, n=5, inner=.5):
    """鼓鼓的星星。"""
    p = RPart('s'); bm = bmesh.new(); pts = [((r if i % 2 == 0 else r * inner) * math.sin(i * PI / n), (r if i % 2 == 0 else r * inner) * math.cos(i * PI / n)) for i in range(2 * n)]; f, b = bm.verts.new((0, -r * th, 0)), bm.verts.new((0, r * th, 0)); ring = [bm.verts.new((x, 0, z)) for x, z in pts]
    for i in range(2 * n): bm.faces.new((ring[i], ring[(i + 1) % (2 * n)], f)); bm.faces.new((ring[(i + 1) % (2 * n)], ring[i], b))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.bevel(bm, geom=ring + [e for e in bm.edges if all(v in ring for v in e.verts)], offset=r * .09, segments=2, profile=.6, affect='EDGES'); return p.add(bm, c, glow=glow, grad=.2)
def owl():
    a = Part('owl'); b0, b1, cr = hexc('9a6234'), hexc('6e4122'), hexc('f6e2b8')
    a.ball((0, .02, .4), .33, b0, sub=3, sq=(1, .92, 1.14)); [a.ball((s * .13, -.1, .1), .11, b0, sub=3) for s in (-1, 1)]; a.ball((0, -.02, .8), .29, b0, sub=3, sq=(1.14, .95, .88)); [a.tube([(s * .15, -.03, .98), (s * .25, -.04, 1.14)], .09, b0, r2=.025, n=8) for s in (-1, 1)]; a.sheet(lambda u, v: ((u - .5) * (.2 + v * .12), .28 + v * .2, .2 - v * .14), 5, 4, b0, thick=.05)
    def paint(v, c):
        face = min(math.hypot(v.x - s * .135, (v.z - .83) * 1.02) for s in (-1, 1)); k = mix(b0, b1, sst(-.02, .25, v.y) * .8 + .25 * noise.noise(v * 9)); front = v.y < -.08
        if front and v.z > .62: k = mix(k, cr, 1 - sst(.15, .178, face)); k = mix(k, hexc('d8a765'), (sst(.12, .15, face) * (1 - sst(.15, .178, face))) * .8)
        e = (v.x / .245) ** 2 + ((v.z - .36) / .29) ** 2; row = v.z * 11; sc = abs(((v.x * 9 + (int(row) % 2) * .5) % 1) - .5) * 2; mark = sst(.55, .8, (row % 1) + (1 - sc) * .55 - .25)
        return mix(k, mix(cr, hexc('c98a4c'), mark * .75), (1 - sst(.8, 1.02, e)) * sst(-.12, -.18, v.y)) if v.z < .66 else k
    p = clay(a, 2900, paint=paint, vox=.02)
    for s in (-1, 1): p.ball((s * .135, -.262, .835), .105, hexc('ffb92e'), sub=S2(), sq=(1, .35, 1), grad=0, var=0); p.ball((s * .13, -.29, .835), .078, 'black', sub=S2(), sq=(1, .35, 1), grad=0, var=0); p.ball((s * .13 - .028, -.318, .868), .026, 'white', sub=1, grad=0, var=0, glow=.6); p.ball((s * .13 + .025, -.316, .805), .012, 'white', sub=1, grad=0, var=0, glow=.4)
    p.ball((0, -.31, .765), .05, hexc('f2962e'), sub=2, sq=(.85, .9, 1.25), rot=(.35, 0, 0)); [p.tube([(s * .04, -.3, .95), (s * .15, -.27, .985), (s * .26, -.18, 1.02)], .026, b1, r2=.012, n=6) for s in (-1, 1)]; [p.ball((s * .13 + d, -.24, .04), .045, hexc('f2962e'), sub=2, sq=(.7, 1.4, .8)) for s in (-1, 1) for d in (-.055, 0, .055)]
    p.torus((0, .0, .63), .245, .05, hexc('c8433c'), n=26, m=8, var=.1); p.tube([(.1, -.24, .62), (.15, -.31, .5), (.13, -.32, .36)], .055, hexc('c8433c'), r2=.06, n=8); [p.box((.13 + d, -.32, .31), (.02, .03, .06), hexc('ffd36b'), r=.008) for d in (-.04, 0, .04)]
    w = RPart('owl.wing')
    for j, (L_, wd) in enumerate(((.62, .0), (.48, -.012), (.32, -.024))):
        for i in range(6 - j): t = -1.15 + i * .3 + j * .12; ll = L_ * (1 - .07 * i); d = Vector((math.cos(t), 0, math.sin(t))); w.ball(tuple(d * ll * .5 + Vector((0, wd, 0))), ll * .5, (b1, b0, hexc('c08848'))[j], sub=2, sq=(1, .07, .22), rot=(0, -t, 0), grad=.1)
    w.ball((0, -.01, 0), .1, b0, sub=2, sq=(1, .5, 1)); return [p, w]
def cloud_(name, balls, c0, c1, faces, vox=.022, top=None): a = Part(name); [a.ball((x, y, z), r, c0, sub=3) for x, y, z, r in balls]; return clay(a, faces, vox=vox, smooth=3, paint=lambda v, c: mix(mix(c0, c1, sst(.62, .12, v.z)), top or c0, sst(.6, .95, v.z) * .7))
def bolt(p, x, y, z, h, c='ffd23c'):
    pts = [(.3, 1), (-.28, .46), (-.02, .46), (-.24, 0), (.36, .6), (.08, .6), (.5, 1)]; bm = bmesh.new(); f = [bm.verts.new((a * h * .75, -.03, (b - 1) * h)) for a, b in pts]; b = [bm.verts.new((q.co.x, .03, q.co.z)) for q in f]; n = len(f); bm.faces.new(f); bm.faces.new(b[::-1]); [bm.faces.new((f[(i + 1) % n], f[i], b[i], b[(i + 1) % n])) for i in range(n)]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.012, segments=2, affect='EDGES'); p.add(bm, hexc(c), mat=Matrix.Translation((x, y, z)), glow=.9, grad=.25)
def storm():
    p = cloud_('storm', [(0, 0, .55, .3), (-.3, .02, .5, .23), (.31, .02, .49, .24), (-.14, .02, .76, .22), (.15, .04, .74, .2), (-.48, .02, .43, .14), (.5, .02, .42, .15), (0, -.08, .43, .25), (-.2, -.1, .4, .19), (.22, -.1, .4, .19), (0, .15, .55, .25)], hexc('7d86b8'), hexc('3d4274'), 2300, top=hexc('b4bbe0'))
    eyes(p, 0, -.31, .55, .068, .13); [p.tube([(s * .055, -.335, .635), (s * .14, -.33, .675), (s * .23, -.27, .71)], .024, hexc('2f3362'), r2=.014, n=6) for s in (-1, 1)]; blush(p, .245, -.275, .455, .055, 'e58ac0', .4); p.ball((0, -.335, .425), .06, hexc('2f2a52'), sub=2, sq=(1.15, .4, .8), grad=0); p.ball((0, -.352, .4), .034, hexc('f27a8a'), sub=1, sq=(1, .4, .6), grad=0)
    bolt(p, -.24, -.06, .27, .32); bolt(p, .26, -.04, .27, .28); bolt(p, .02, -.02, .22, .22); return [p]
def snowman():
    a = Part('snow'); w, b = hexc('fbfdff'), hexc('a9cdf0'); a.ball((0, 0, .27), .31, w, sub=3, sq=(1.06, 1, .9)); a.ball((0, -.02, .72), .26, w, sub=3, sq=(1.08, .98, .96)); [a.ball((s * .19, -.13, .07), .11, w, sub=3, sq=(1, 1.2, .7)) for s in (-1, 1)]
    p = clay(a, 1700, smooth=2, paint=lambda v, c: mix(w, b, sst(.32, .0, v.z) * .7 + .7 * sst(.62, .5, v.z) * sst(.44, .52, v.z) + .35 * sst(0, .25, v.y) + .12 * noise.noise(v * 14)))
    eyes(p, 0, -.255, .77, .05, .105); p.tube([(0, -.24, .7), (.02, -.36, .69), (.03, -.47, .7)], .042, hexc('f58a2a'), r2=.008, n=9); [p.torus((.012, -.3 - i * .06, .697), .034 - i * .008, .004, hexc('d96a18'), rot=(PI / 2, 0, 0), n=10, m=4) for i in range(2)]; arcs(p, hexc('5a6f96'), .06, .035, -.262, .625, r=.011); blush(p, .18, -.215, .68, .045, 'f7a0b0', .5)
    p.torus((0, -.01, .5), .23, .06, hexc('2f9fd6'), n=28, m=9, grad=.05); [p.torus((0, -.01, .5 + d), .262, .012, hexc('fff8ec'), n=28, m=5, grad=0) for d in (0,)]; p.tube([(-.13, -.22, .49), (-.2, -.31, .36), (-.17, -.33, .2)], .062, hexc('2f9fd6'), r2=.066, n=8); [p.box((-.17 + d, -.33, .15), (.022, .03, .07), hexc('fff8ec'), r=.008) for d in (-.045, 0, .045)]
    p.tube([(.28 * math.cos(t), .0, .76 + .25 * math.sin(t)) for t in np.linspace(.1, PI - .1, 14)], .022, hexc('2a6fb0'), n=6); [(p.ball((s * .285, 0, .75), .092, hexc('2f9fd6'), sub=S2(), sq=(.62, 1, 1)), p.ball((s * .315, 0, .75), .06, hexc('fff8ec'), sub=2, sq=(.6, 1, 1), bump=.15)) for s in (-1, 1)]   # 耳罩
    for s in (-1, 1): p.tube([(s * .27, -.02, .42), (s * .41, -.06, .5), (s * .52, -.1, .63)], .024, 'brown', r2=.014, n=6); [p.tube([(s * .47, -.085, .57), (s * (.47 + dx), -.1, .57 + dz)], .012, 'brown', r2=.007, n=5) for dx, dz in ((.12, .04), (.01, .12))]
    [p.ball((0, -.312 + abs(z - .3) * .08, z), .025, hexc('3a3f5a'), sub=1, grad=0) for z in (.2, .33)]; p.put(flake(.13), (.06, -.05, 1.02)); return [p]
def flake(r):
    p = RPart('f')
    for i in range(3): a_ = i * PI / 3; d = Vector((math.cos(a_), 0, math.sin(a_))); p.tube([tuple(-d * r), tuple(d * r)], r * .09, hexc('d6f1ff'), n=5, glow=.4)
    for i in range(6): a_ = i * PI / 3; d = Vector((math.cos(a_), 0, math.sin(a_))); [p.tube([tuple(d * r * .55), tuple(d * r * .8 + Vector((math.cos(a_ + s * 1.1), 0, math.sin(a_ + s * 1.1))) * r * .22)], r * .07, hexc('d6f1ff'), n=4, glow=.4) for s in (-1, 1)]
    return p
def fire():
    a = Part('fire'); o = hexc('ff8a1e'); a.ball((0, 0, .34), .31, o, sub=3, sq=(1.06, .98, 1)); 
    for pts, r in (([(0, .02, .5), (.02, .04, .8), (-.07, .02, 1.02), (.03, .0, 1.18)], .24), ([(-.17, .0, .42), (-.33, .02, .62), (-.29, .0, .84)], .16), ([(.17, .02, .42), (.35, .03, .58), (.36, .0, .78)], .16), ([(-.02, .16, .4), (.12, .24, .7), (.17, .2, .92)], .16)): a.tube(pts, r, o, r2=.012, n=12); a.ball(pts[0], r, o, sub=2)
    def paint(v, c): f = ((v.x / .27) ** 2 + ((v.z - .28) / .28) ** 2) ** .5; k = mix(hexc('ffb52e'), hexc('f2521c'), sst(.45, 1.12, v.z) * .8 + sst(-.1, .28, v.y) * .5); k = mix(k, hexc('ffe27a'), (1 - sst(.55, 1.15, f)) * sst(.05, -.12, v.y)); return mix(k, hexc('d8331a'), sst(.8, 1.18, v.z) * .55), .32
    p = clay(a, 2300, paint=paint, smooth=7); eyes(p, 0, -.285, .43, .062, .115); [p.tube([(s * .05, -.31, .505), (s * .125, -.3, .545), (s * .2, -.25, .575)], .022, hexc('b8301a'), r2=.012, n=6) for s in (-1, 1)]; blush(p, .2, -.25, .335, .05, 'f2542c', .5)
    p.ball((0, -.3, .3), .075, hexc('7a1f12'), sub=S2(), sq=(1.25, .35, .72), grad=0, var=0); p.box((0, -.322, .333), (.1, .02, .022), 'white', r=.008, grad=0); p.ball((0, -.318, .272), .042, hexc('ff7a6a'), sub=2, sq=(1.1, .35, .6), grad=0)
    [p.ball((x, y, z), r, hexc('ffc83c'), sub=2, sq=(.75, .75, 1.4), glow=.9) for x, y, z, r in ((-.45, .0, .98, .045), (.47, .0, .97, .038), (-.17, .0, 1.24, .034))]; return [p]
def potion():
    p = RPart('potion'); hot, deep = hexc('f45a9c'), hexc('b32470')
    prof = [(0, .02), (.14, .02), (.25, .07), (.325, .18), (.34, .31), (.3, .44), (.21, .55), (.125, .62), (.105, .68), (.105, .82), (.135, .84), (.14, .88), (.125, .905), (.09, .91)]
    a = Part('b'); a.lathe([(r, z) for r, z in prof] + [(0, .91)], hot, n=36); q = clay(a, 1500, smooth=2, paint=lambda v, c: (mix(mix(deep, hot, sst(.0, .32, v.z)), hexc('ff9cc6'), sst(.3, .46, v.z) * .8 + .5 * sst(.6, 1, noise.noise(v * 6) + .5)) if v.z < .475 + .02 * math.sin(v.x * 14) else mix(hexc('ffe3ef'), hexc('d5e9f2'), sst(.5, .85, v.z)), .18 if v.z < .48 else .04), kind_='glass'); p.put(q)
    p.torus((0, 0, .478), .272, .01, hexc('fff0f6'), n=30, m=5, grad=0, glow=.3); p.lathe([(0, .86), (.088, .86), (.1, .99), (.085, 1.02), (0, 1.025)], 'wood3', n=16, var=.15); p.torus((0, 0, .66), .12, .024, 'gold', n=20, m=7); p.torus((0, 0, .7), .115, .018, 'gold', n=20, m=7)
    eyes(p, 0, -.33, .31, .055, .11); arcs(p, hexc('8a1a52'), .045, .035, -.345, .225, r=.012); blush(p, .2, -.283, .235, .045, 'ffd0e0', .6)
    [p.ball((x, y, z), r, hexc('ffd6e6'), sub=S2(), grad=0, glow=.4) for x, y, z, r in ((-.17, -.24, .4, .032), (.21, -.2, .41, .024), (-.05, -.3, .44, .018), (.14, -.29, .12, .02), (-.22, -.24, .12, .026))]; p.ball((-.21, -.2, .5), .045, 'white', sub=2, sq=(.5, .5, 1.3), rot=(0, .7, 0), grad=0, glow=.5); p.tube([(-.285, -.19, .32), (-.27, -.18, .4), (-.24, -.17, .45)], .014, 'white', n=6, grad=0, glow=.5)
    p.tube([(.1, -.07, .66), (.17, -.13, .6), (.2, -.19, .56)], .008, 'gold', n=5); h = heart3(.085, hexc('e8363c')); p.put(h, (.2, -.215, .5)); return [p]
def heart3(r, c):
    p = RPart('h'); bm = bmesh.new(); N = 26; f = lambda t: (16 * math.sin(t) ** 3 / 16, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 15); rings = []
    for k, y in ((.35, -.42), (.75, -.34), (1, 0), (.75, .34), (.35, .42)): rings.append([bm.verts.new((f(t)[0] * r * k, y * r, f(t)[1] * r * k)) for t in np.linspace(0, 2 * PI, N, endpoint=False)])
    for a, b in zip(rings, rings[1:]): [bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i])) for i in range(N)]
    bm.faces.new(rings[0]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return p.add(bm, c, grad=.25)
def place_(p, at, sx=1):
    q = RPart(p.name); q.put(p); M = Matrix.Translation(at) @ Matrix.Diagonal((sx, 1, 1, 1)); q.V = [M @ v for v in q.V]
    if sx < 0: q.F = [f[::-1] for f in q.F]
    return q
# —— 牌面：每个角色站在自己的小场景里 ——
def rocks(p, spots, c='stone2', f=2.2): [p.ball((x, y, z), r, c, sub=S2(), sq=(1, 1, .75), bump=.35, f=f, kind_='stone', var=.12) for x, y, z, r in spots]
def pine(p, x, y, z, h): p.cyl((x, y, z), .05 * h, .3 * h, 'brown', n=8); [(p.lathe([(0, .52 * h - i * .02 * h), ((.36 - i * .08) * h, 0), ((.3 - i * .07) * h, -.05 * h), (0, .03 * h)], hexc('3f8f7c'), n=11, wob=.09, c=(x, y, z + (.28 + i * .27) * h), grad=.35), p.lathe([(0, .54 * h - i * .02 * h), ((.24 - i * .055) * h, .2 * h), ((.2 - i * .05) * h, .19 * h)], 'white', n=11, wob=.14, c=(x, y, z + (.28 + i * .27) * h))) for i in range(3)]
def book(p, x, y, z, w, d, h, c, rot=0): t = RPart('b'); t.box((0, 0, h / 2), (w, d, h), c, r=.012); t.box((.012, -.012, h / 2), (w, d, h * .72), 'cream', r=.004); t.box((0, -d * .5 - .002, h / 2), (w * .5, .01, h * .4), 'gold', r=.003) ; p.put(t, (x, y, z), rot)
def winged(ps, sh, lift=0): return [q for p in ps for q in ([place_(p, (s * sh[0], sh[1], sh[2]), s) for s in (-1, 1)] if p.name.endswith('.wing') else [p])]
def scene(n):
    b = RPart('bg'); rnd_ = random.Random(n * 7); k = dict(cam=(0, -4.2, 1.15), look=(0, 0, .62), fov=24.5, lamps=[((1.6, -1.6, 1.2), 26, 'ffb070', .4), ((-.6, 1.4, 1.6), 40, 'fff0c8', .3)], sky=('6fb2e6', 'ffe2b0'), glow=.9, sky_power=.7)
    stars = lambda c='ffe27a', N=16, y=1.6: [b.put(star3(rnd_.uniform(.025, .06), hexc(c), glow=1), (rnd_.uniform(-.95, .95), y, rnd_.uniform(.35, 1.75))) for _ in range(N)]
    if n == 1:
        ps = winged(dragon(), (.22, .14, .62)); rocks(b, [(-.75, .2, 0, .4), (.8, .5, .0, .5), (0, .3, -.32, .7), (-.35, -.5, -.12, .22), (.55, -.45, -.14, .26), (-1, 1.2, .3, .7), (1.05, 1.4, .25, .85)], hexc('a8785a')); [b.cyl((rnd_.uniform(-.8, .8), rnd_.uniform(-.75, -.2), .0 + rnd_.random() * .07), .06, .02, 'gold', rot=(rnd_.uniform(-.7, .7), rnd_.uniform(-.7, .7), 0), n=16, bev=.006) for _ in range(46)]
        f = Part('fl'); W = lambda t: Vector((.03 + t * 1.0, -.46 - .28 * t, .755 - .30 * t * t))
        for t in np.linspace(0, 1, 26): f.ball(tuple(W(t)), .022 + .15 * t, mix(hexc('fff6b8'), hexc('ff9a2a'), t * 1.1), sub=2)
        for t, a_, l, w_ in ((.3, 1.0, .2, .05), (.45, -.9, .2, .06), (.55, 1.2, .3, .08), (.7, -.7, .28, .09), (.8, .9, .36, .1), (.95, .2, .4, .13), (.95, -.5, .34, .1)): q0 = W(t); d = Vector((.75, 0, .75 * a_)).normalized(); f.tube([tuple(q0), tuple(q0 + d * l * .5 + Vector((.03, 0, 0))), tuple(q0 + d * l + Vector((.12, 0, .03)))], w_, hexc('ff5a1a'), r2=.006, n=9)
        ps.append(clay(f, 3200, vox=.016, smooth=5, paint=lambda v, c: (c, .8))); [b.ball((rnd_.uniform(.2, .95), rnd_.uniform(-.8, -.5), rnd_.uniform(.35, 1.3)), rnd_.uniform(.01, .024), hexc('ffc04a'), sub=2, glow=1.2) for _ in range(16)]
        for x, h, w_ in ((-.95, 1.55, .5), (-.45, 1.15, .4), (.62, 1.35, .5), (1.1, 1.75, .5)): b.lathe([(w_, 0), (w_ * .62, h * .45), (w_ * .3, h * .8), (0, h)], hexc('c98a6a'), n=9, c=(x, 3.2, .1), wob=.12, kind_='stone', grad=.4)
        k.update(sky=('ff8a62', 'ffd890'), lamps=k['lamps'] + [((.7, -1.0, .75), 12, 'ff8a30', .2)], look=(.1, 0, .66), cam=(.2, -4.3, 1.2))
    if n == 2:
        ps = ghost(); b.box((0, 1.0, .8), (3.4, .12, 3), hexc('5b4696')); [b.box((-1.2 + i * .4, .93, .8), (.025, .03, 3), hexc('43327a'), r=.008) for i in range(7)]; b.sheet(lambda u, v: arch(u, v, -.0, .9, .25, 1.24, 1.5), 22, 1, hexc('3a2a6a'), thick=.14); b.sheet(lambda u, v: arch(u, v, -.0, .82, .32, 1.06, 1.35), 22, 1, hexc('8f9cf0'), thick=.03, glow=.55, grad=.5); b.cyl((.24, .79, 1.33), .17, .02, hexc('fff0b8'), rot=(PI / 2, 0, 0), n=32, glow=1); b.box((0, .78, .98), (.035, .04, 1.35), hexc('3a2a6a'), r=.01); b.box((0, .78, .88), (1.06, .04, .035), hexc('3a2a6a'), r=.01)
        for x, z, h in ((-.72, .08, .3), (-.86, .5, .22), (.8, .1, .36), (.78, 1.38, .2), (-.76, 1.22, .24)): b.cyl((x, .2, z), .055, h, 'cream', n=14); b.ball((x, .2, z + h + .055), .032, hexc('ffc04a'), sub=2, sq=(1, 1, 1.9), glow=1.6)
        [b.ball((rnd_.uniform(-1.1, 1.1), rnd_.uniform(-.5, .6), -.1), rnd_.uniform(.14, .26), hexc('9f86e0'), sub=3, bump=.15) for _ in range(22)]; ps[0].V = [v + Vector((0, 0, .08)) for v in ps[0].V]; k.update(sky=('4a3a86', '8a6ad0'), look=(0, 0, .72), lamps=[((.55, -.75, .75), 8, 'ffc060', .1), ((-1.4, -1.6, 1.7), 40, 'c8b0ff', .4), ((0, .5, 1.5), 26, '9fb0ff', .3)])
    if n == 3:
        ps = moon(); stars(N=22); [b.ball((x, y, z), r, hexc(c), sub=3, bump=.12) for x, y, z, r, c in ((-.7, .3, -.05, .34, '7d95e6'), (-.3, .1, -.12, .3, '9db2f4'), (.15, .15, -.14, .32, '8ba2ee'), (.62, .3, -.05, .36, '7d95e6'), (-.95, .8, .2, .32, '5a72cc'), (.95, .9, .25, .36, '5a72cc'), (.35, -.25, -.2, .22, 'b8c8fb'), (-.55, -.25, -.2, .24, 'b8c8fb'))]
        for x, z, r in ((-.72, 1.32, .1), (.72, 1.12, .085), (-.78, .78, .06), (.1, 1.5, .075)): b.put(star3(r, hexc('ffd23c'), glow=.8), (x, .1, z)); b.tube([(x, .1, z + r), (x, .1, 2.4)], .006, hexc('dfe6ff'), n=4)
        k.update(sky=('1f2f7a', '6a7fe0'), look=(0, 0, .68), lamps=[((.3, -1.3, .6), 20, 'ffd890', .3), ((-1.5, -1.2, 1.8), 40, 'bcd0ff', .5)])
    if n == 4:
        ps = [place_(p, (0, 0, .12), 1) for p in winged(owl(), (.27, .1, .56))]; b.tube([(-1.3, .0, .02), (-.5, -.05, .06), (.3, -.05, .02), (1.3, .1, .16)], .13, 'brown', r2=.09, n=12, var=.25, kind_='wood'); [b.tube([(x, 0, .08), (x + dx, .05, .36)], .035, 'brown', r2=.018, n=7) for x, dx in ((-.78, -.1), (.8, .12))]
        [b.ball((x + rnd_.uniform(-.13, .13), y + rnd_.uniform(-.1, .1), z + rnd_.uniform(-.1, .1)), .085, rnd_.choice(['leaf', 'green2', 'green']), sub=2, sq=(1, .25, .6), rot=(rnd_.uniform(-.6, .6), rnd_.uniform(-1.4, 1.4), rnd_.uniform(-.6, .6))) for x, y, z in ((-.9, .0, .45), (.95, .05, .48), (-.75, -.1, .1), (.72, -.1, .13), (-1, .1, 1.5), (-.7, .1, 1.62), (.95, .1, 1.55)) for _ in range(9)]
        b.cyl((-.3, 2.6, 1.05), .85, .03, hexc('ffefb0'), rot=(PI / 2, 0, 0), n=48, glow=.8, bev=0); t = tile_(); star = star3(.13, hexc('ffd23c'), glow=.4); t.put(star, (0, -.105, .0)); t.K = [mix(k_, hexc('4a4fb0'), .85) if i < len(t.K) - len(star.K) else k_ for i, k_ in enumerate(t.K)]; q = RPart('st'); q.put(t, scale=.36); M = Matrix.Translation((.0, -.27, .14)) @ eul((.12, -.12, 0)); q.V = [M @ v for v in q.V]; ps.append(q); stars(N=12, y=2.2); k.update(sky=('24407e', '7f9ae0'), look=(0, 0, .7))
    if n == 5:
        ps = [place_(p, (0, 0, .34), 1) for p in storm()]; [b.ball((x, y, z), r, hexc(c), sub=3, bump=.14) for x, y, z, r, c in ((-.95, 1, 1.35, .42, '4a5088'), (-.45, 1.1, 1.55, .4, '5a62a0'), (.2, 1.1, 1.62, .42, '4a5088'), (.75, 1, 1.45, .44, '5a62a0'), (1.15, 1, 1.2, .36, '4a5088'))]; bolt(b, -.62, -.1, .72, .72); bolt(b, .6, -.1, .74, .74)
        [b.tube([(x, y, z), (x - .03, y, z - .12)], .008, hexc('bfe0ff'), n=4, glow=.4) for x, y, z in ((rnd_.uniform(-.95, .95), rnd_.uniform(-.3, .8), rnd_.uniform(.05, 1.3)) for _ in range(46))]; rocks(b, [(-.65, .1, -.12, .34), (.62, .1, -.12, .36), (0, .5, -.25, .5)], hexc('6a6f9c')); [b.put(star3(.13, hexc('fff3a0'), glow=1.2, inner=.4, n=7), (x, -.2, z)) for x, z in ((-.7, .08), (.52, .08))]; k.update(sky=('343c80', '8088d0'), look=(0, 0, .72), lamps=[((-.7, -.7, .4), 16, 'ffe080', .1), ((.7, -.7, .4), 16, 'ffe080', .1), ((-1.5, -1.6, 2), 34, 'c8d4ff', .4)])
    if n == 6:
        ps = snowman(); [b.ball((x, y, z), r, hexc('eef6ff'), sub=4 if r > .5 else 3, sq=(1.3, 1, .5), bump=.08) for x, y, z, r in ((0, .3, -.28, .75), (-.95, .9, -.05, .7), (1, 1, 0, .75), (-.6, -.5, -.22, .34), (.6, -.45, -.22, .36))]; pine(b, -.72, .9, .2, .95); pine(b, .8, 1.1, .3, 1.1); pine(b, .42, 1.7, .32, .8); pine(b, -.3, 1.9, .35, .7)
        [b.put(flake(rnd_.uniform(.03, .065)), (rnd_.uniform(-.85, .85), rnd_.uniform(-.8, .5), rnd_.uniform(.2, 1.6))) for _ in range(20)]; [b.ball((rnd_.uniform(-.9, .9), rnd_.uniform(-.9, .8), rnd_.uniform(.1, 1.6)), rnd_.uniform(.01, .022), 'white', sub=1, glow=.3) for _ in range(60)]; k.update(sky=('6db4ea', 'e4f2ff'), look=(0, 0, .62), lamps=[((1.6, -1.6, 1.4), 22, 'ffd0b0', .4)])
    if n == 7:
        ps = [place_(p, (0, 0, .22), 1) for p in fire()]; f = Part('tr'); [f.ball((.12 + t * .75 + .03 * math.sin(t * 17), .35 + t * .8, .95 + t * .75), .3 * (1 - t * .45), mix(hexc('ff9a2e'), hexc('7a3a4a'), t * 1.2), sub=3, bump=.12) for t in np.linspace(0, 1, 22)]; ps.append(clay(f, 2500, paint=lambda v, c: (c, .35 * sst(1.4, .9, v.z)))); rocks(b, [(-.7, .2, -.05, .4), (.72, .3, -.08, .42), (0, .5, -.3, .6), (-.3, -.45, -.16, .24), (.4, -.5, -.18, .24), (-1, 1.2, .35, .6), (1.05, 1.3, .3, .7)], hexc('6a4a58')); b.ball((0, .1, -.12), .5, hexc('ff7a1e'), sub=3, sq=(1.5, 1, .22), glow=.9, bump=.1)
        [b.ball((rnd_.uniform(-.85, .85), rnd_.uniform(-.7, .5), rnd_.uniform(.1, 1.65)), rnd_.uniform(.008, .024), hexc('ffb83c'), sub=2, glow=1.2) for _ in range(40)]; k.update(sky=('7a2f4a', 'ff9a4a'), look=(0, 0, .74), lamps=[((0, -.9, .3), 14, 'ff9a40', .2), ((-1.4, -1.6, 1.8), 34, 'ffc8a0', .4)])
    if n == 8:
        ps = [place_(p, (0, 0, .1), 1) for p in potion()]; b.box((0, .3, .05), (3, 1.5, .1), 'wood', r=.03); b.box((0, -.43, -.02), (3, .06, .16), 'wood3', r=.03); b.box((0, 1.0, .9), (3.4, .1, 2.4), hexc('7a4a5e')); b.box((0, .75, 1.52), (3, .5, .08), 'wood', r=.02)
        for i, (x, h, c) in enumerate(((-.95, .62, 'teal2'), (-.8, .74, 'purple2'), (-.63, .66, 'coral2'), (.66, .7, 'blue2'), (.82, .6, 'yellow2'), (.97, .76, 'teal2'))): b.box((x, .62, .1 + h / 2), (.135, .34, h), c, r=.02); [b.box((x, .445, .1 + h * q), (.137, .012, .03), 'gold', r=.004) for q in (.2, .8)]
        [b.ball((rnd_.uniform(-.6, .6), rnd_.uniform(-.3, .4), rnd_.uniform(1.05, 1.62)), rnd_.uniform(.02, .055), hexc('ff9ac8'), sub=3, glow=.5, kind_='glass') for _ in range(18)]; [b.put(heart3(r, hexc('f0486a')), (x, -.1, z)) for x, z, r in ((-.42, 1.05, .1), (.46, .92, .08), (-.62, .7, .055), (.2, 1.42, .06), (.62, 1.3, .05))]; b.ball((-.52, -.2, .17), .09, hexc('8ad0c0'), sub=3, sq=(1, 1, .8)); b.cyl((.6, -.2, .1), .07, .16, 'cream', n=16); b.ball((.6, -.2, .31), .036, hexc('ffc04a'), sub=2, sq=(1, 1, 1.9), glow=1.6); k.update(sky=('8a5a7a', 'ffd0c0'), look=(0, 0, .72), lamps=[((.6, -.6, .6), 8, 'ffb060', .1), ((-1.3, -1.6, 1.6), 40, 'ffe0d0', .4)])
    return ps + [b], k
def tile_():
    """一块圆角石头：宽 .8、高 1、厚 .2，边沿敲得不太齐。"""
    p = RPart('tile'); p.box((0, 0, 0), (.8, .2, 1), 'stone3', r=.085, seg=3, kind_='stone', var=.1, grad=.12); p.V = [v + Vector((noise.noise(v * 3.1), noise.noise(v * 3.7 + Vector((5, 0, 0))) * .5, noise.noise(v * 3.3 + Vector((0, 9, 0))))) * .022 for v in p.V]; return p
# —— 桌上的东西 ——
def die_():
    """骰子：上下是 1，左右是 2，前后是 3（前端坐标 y 朝上）。"""
    p = RPart('die'); p.box((0, 0, 0), (.5, .5, .5), 'cream', r=.09, seg=3, grad=.04); D = {1: [(0, 0)], 2: [(-.1, -.1), (.1, .1)], 3: [(-.12, -.12), (0, 0), (.12, .12)]}
    for n, ax in ((1, 2), (2, 0), (3, 1)):
        for s in (-1, 1):
            for u, v in D[n]: c = [u, v]; c.insert(ax, s * .247); q = [1, 1, 1]; q[ax] = .22; p.ball(tuple(c), .062 if n > 1 else .082, hexc('e0452f'), sub=2, sq=tuple(q), grad=0, var=0)
    return p
def rack_():
    """牌下面的小木托：宽 1、高 .36，石槽由前端画上去。"""
    p = RPart('rack'); p.box((0, 0, 0), (1, .09, .36), 'wood', r=.04, seg=2, grad=.3, var=.16); p.box((0, -.04, 0), (.93, .03, .285), hexc('4b2c1c'), r=.03, seg=2, grad=.2); [p.ball((s * .5, -.02, .0), .055, 'gold', sub=2, sq=(.7, 1, 1)) for s in (-1, 1)]; p.tube([(-.48, -.045, .172), (.48, -.045, .172)], .012, 'gold', n=6); return p
def bag_():
    a = Part('bag'); a.ball((0, 0, .32), .33, hexc('7a4fc0'), sub=3, sq=(1.08, .95, .92)); a.ball((0, 0, .1), .3, hexc('7a4fc0'), sub=3, sq=(1.1, 1, .4)); a.tube([(0, 0, .5), (0, 0, .68)], .15, hexc('7a4fc0'), r2=.12, n=14); a.lathe([(.1, .66), (.21, .84), (.24, .88), (.2, .87), (.06, .7)], hexc('8f66d8'), n=24, wob=.12)
    p = clay(a, 1500, paint=lambda v, c: mix(c, hexc('4a2f86'), .55 * sst(.35, .9, abs(math.sin(math.atan2(v.y, v.x) * 5.5))) * sst(.45, .62, v.z) + .5 * sst(.25, 0, v.z))); p.torus((0, 0, .64), .145, .028, 'gold', n=22, m=7); p.tube([(.1, -.12, .64), (.17, -.22, .54), (.15, -.27, .42)], .016, 'gold', n=6); p.ball((.15, -.28, .39), .035, 'gold', sub=2); return p
def stairs_():
    """八级小台阶，每级宽 1、高 .4，左边留一块平地。"""
    p = RPart('stairs'); R = random.Random(4); H = .4
    for i in range(-2, 8):
        x = i - 3.5; n = i + 1 if i >= 0 else 0; top = n * H
        for j in range(n):
            for m in range(2): w = .5; p.box((x - .25 + m * .5 + (R.random() - .5) * .02, -.62 + (R.random()) * .03, j * H + H / 2), (w * .97, .3, H * .94), mix(hexc('d8c8ac'), hexc('b09c7e'), R.random()), r=.05, seg=1, kind_='stone', grad=.2)
            p.box((x + .46, .1, j * H + H / 2), (.1, 1.4, H), hexc('c0ae90'), r=.03, seg=1)
        p.box((x, 0, top + .02), (1.04, 1.62, .13), hexc('f4e7d2'), r=.045, seg=2, grad=.1); p.box((x, 0, top + .09), (1.0, .82, .03), hexc('b8472e'), r=.012, seg=1, grad=0); [p.box((x, s * .37, top + .098), (1.0, .05, .03), 'gold', r=.01, seg=1, grad=0) for s in (-1, 1)]
    return p
# —— 屋子：巫师塔顶层。圆墙半径 5.2，窗在正中（手机竖屏只看得到中间这一块）——
def tower():
    p = RPart('room'); RW = 5.2; R = random.Random(11); on = lambda a, z, d=0: ((RW - d) * math.sin(a), (RW - d) * math.cos(a), z); hang = lambda t, a, z, d=0: p.put(t, on(a, z, d), -a)
    p.sheet(lambda u, v: on((u - .5) * 3.0, -.2 + v * 6), 72, 40, hexc('e4cfae'), thick=.1, grad=.25, var=.16, kind_='plaster'); p.box((0, 1, -.05), (14, 14, .1), 'wood', r=0); p.sheet(lambda u, v: on((u - .5) * 3.0, v * 1.55, .06), 60, 6, 'wood2', thick=.08, var=.2); [p.tube([on(a, z, .12) for a in np.linspace(-1.5, 1.5, 40)], r, 'wood3', n=8, var=.15) for z, r in ((1.58, .1), (.12, .12))]; [p.box(on(a, .82, .12), (.09, .06, 1.4), 'wood', r=.02, rot=(0, 0, -a)) for a in np.arange(-1.45, 1.46, .145)]
    for _ in range(46):   # 灰泥剥落的地方露出石头
        a0, z0 = R.choice(((-.98, 2.2), (1.0, 3.9), (-.4, 1.95), (.42, 4.25), (.95, 2.0), (-.95, 4.1))); a, z = a0 + R.uniform(-.13, .13), z0 + R.uniform(-.32, .32); p.box(on(a, z, .06), (R.uniform(.24, .42), .1, R.uniform(.15, .22)), mix(hexc('d2c2a6'), hexc('a8977c'), R.random()), r=.05, rot=(0, R.uniform(-.06, .06), -a), kind_='stone', var=.12)
    for a, w in ((-.335, .24), (.335, .24), (-.86, .28), (.86, .28), (-1.3, .3), (1.3, .3)):   # 木柱、斜撑、顶梁
        hang(post(w), a, 0, .16)
    for z, r in ((4.72, .17), (4.95, .1)): p.tube([on(a, z, .2) for a in np.linspace(-1.5, 1.5, 44)], r, 'wood', n=10, var=.2)
    # 圆窗
    w = RPart('win'); Z = 3.12; T = np.linspace(0, 2 * PI, 23)[:-1]
    for i, t in enumerate(T): w.box((1.3 * math.cos(t), -.02, 1.3 * math.sin(t)), (.31, .34, .35 + .03 * R.random()), mix(hexc('e2d3b6'), hexc('b9a688'), R.random()), r=.055, rot=(0, -t, 0), kind_='stone', var=.1)
    w.torus((0, -.12, 0), 1.12, .075, 'wood3', n=60, m=10, rot=(PI / 2, 0, 0), var=.15); w.torus((0, -.19, 0), 1.06, .025, 'gold', n=60, m=8, rot=(PI / 2, 0, 0))
    n0 = len(w.V); w.sheet(lambda u, v: ((u - .5) * 2.16 * math.sqrt(max(0, 1 - (v * 2 - 1) ** 2)), .14, (v * 2 - 1) * 1.08), 6, 60, hexc('1c3f70'), thick=.01, glow=.8, grad=0, var=0, kind_='plaster')
    for i in range(n0, len(w.V)): z = w.V[i].z; w.K[i] = np.array(mix(hexc('f4a24c'), mix(hexc('d9b880'), mix(hexc('356a92'), hexc('122f5c'), sst(-.05, .8, z)), sst(-.36, -.02, z)), sst(-.55, -.34, z)))
    w.cyl((.42, .1, .42), .27, .02, hexc('ffe9a6'), rot=(PI / 2, 0, 0), n=48, glow=1.35, bev=0, grad=0); w.cyl((.42, .12, .42), .36, .01, hexc('5f86a4'), rot=(PI / 2, 0, 0), n=48, glow=.7, bev=0, grad=0); [w.put(star3(R.uniform(.018, .05), hexc('fff0b0'), glow=1.6), (x, .09, z)) for x, z in ((-.7, .5), (-.45, .75), (-.2, .4), (-.62, .12), (.05, .82), (-.3, .1), (.78, .1), (-.85, .2), (.12, .1), (-.05, .62), (.75, .62), (-.52, .33))]
    w.box((0, .08, -.78), (2.0, .02, .5), hexc('235078'), r=0, glow=.6, grad=0); [w.ball((x, .07, -.55), r, hexc(c), sub=3, sq=(1.5, .06, .8), glow=.35) for x, r, c in ((-.62, .22, '1c3c58'), (-.36, .16, '27496a'), (.62, .24, '1c3c58'), (.9, .2, '27496a'))]; [w.box((x, .05, z), (.05, .01, .06), hexc('ffc860'), r=0, glow=1.8) for x, z in ((-.66, -.5), (-.56, -.46), (-.42, -.5), (.6, -.47), (.7, -.5))]; [w.box((.42 + R.uniform(-.09, .09), .06, -.62 - i * .055), (.1 + R.random() * .12, .01, .014), hexc('fff0c0'), r=0, glow=1.2) for i in range(6)]
    for t in range(0, 4): w.tube([(-1.08 * math.cos(t * PI / 4), -.03, -1.08 * math.sin(t * PI / 4)), (1.08 * math.cos(t * PI / 4), -.03, 1.08 * math.sin(t * PI / 4))], .026, 'wood3', n=7) if t % 2 == 0 else None
    w.torus((0, -.04, 0), .52, .024, 'wood3', n=44, m=7, rot=(PI / 2, 0, 0)); w.put(star3(.11, 'gold', glow=.1), (0, -.07, 0)); w.box((0, -.25, -1.36), (2.3, .5, .12), 'wood3', r=.04, var=.15); hang(w, 0, Z, .34)
    sill = RPart('sill'); [book(sill, x, -.0, z, .5, .34, h, c, r_) for x, z, h, c, r_ in ((-.72, 0, .12, 'coral2', .1), (-.7, .12, .1, 'teal2', -.15), (-.74, .22, .11, 'yellow2', .05))]; sill.cyl((.72, 0, 0), .13, .17, hexc('d9825a'), r2=.17, n=18, kind_='stone'); [sill.ball((.72 + R.uniform(-.2, .2), R.uniform(-.12, .1), .28 + R.uniform(-.06, .2)), .08, R.choice(['leaf', 'green', 'green3']), sub=2, sq=(1, .35, .7), rot=(R.uniform(-1, 1), R.uniform(-1, 1), 0)) for _ in range(22)]; [sill.ball((.72 + x, -.1, .42 + z), .05, hexc('ffd45e'), sub=2, bump=.2) for x, z in ((-.12, .05), (.05, .12), (.15, .0), (-.02, -.02))]; candle_(sill, -.35, .0, .0, .24); candle_(sill, .4, .0, .0, .17); hang(sill, 0, Z - 1.3, .68)
    for s in (-1, 1): c = RPart('cur'); c.sheet(lambda u, v: (s * (.0 + (.62 - .34 * math.sin(min(1, (1 - v) * 1.75) * PI / 2) * (1 if v > .43 else 1 - (.43 - v) * 1.2)) * u), -.1 - .07 * math.sin(u * PI * 7) * (.4 + .6 * v), v * 2.9), 42, 26, hexc('6f8a3c'), thick=.025, grad=.2, var=.1); c.torus((s * .15, -.1, 1.24), .17, .04, 'gold', n=20, m=7); hang(c, s * .305, 1.72, .22)   # 帘子
    p.tube([on(a, 4.62, .34) for a in np.linspace(-.38, .38, 14)], .035, 'gold', n=8)
    # 左：药水架
    sh = RPart('sh')
    for z in (0, .92, 1.84): sh.box((0, -.2, z), (1.98, .46, .09), 'wood3', r=.03, var=.2); [sh.box((x, -.12, z - .15), (.08, .3, .22), 'wood', r=.02, taper=1.2) for x in (-.8, .8)]
    for x, z, k_, c, h in ((-.78, 1.89, 0, 'f45a9c', .5), (-.42, 1.89, 1, '4fd0dc', .42), (-.08, 1.89, 2, '8fce52', .55), (.3, 1.89, 0, 'ffb53c', .4), (.7, 1.89, 1, 'a86ef0', .5), (-.75, .05, 1, '58a4ea', .48), (.72, .05, 0, '6ae0a0', .46)): flask(sh, x, -.22, z, h, hexc(c), k_)
    x = -.86
    while x < .34: w_ = R.uniform(.09, .17); h = R.uniform(.5, .72); sh.box((x + w_ / 2, -.18, .97 + h / 2), (w_ * .94, .34, h), R.choice(['teal2', 'coral2', 'blue2', 'yellow2', 'green2', 'cream2', 'yellow2']), r=.022); [sh.box((x + w_ / 2, -.355, .97 + h * q), (w_ * .95, .014, .025), 'gold', r=.004) for q in (.2, .8)]; x += w_
    sh.box((.47, -.18, 1.24), (.12, .34, .56), 'coral2', r=.02, rot=(0, -.32, 0)); sh.lathe([(0, 0), (.16, 0), (.13, .05), (.05, .08), (.1, .12), (0, .13)], 'gold', n=20, c=(.74, -.22, .97)); sh.ball((.74, -.22, 1.24), .15, hexc('9fe0ea'), sub=4, glow=.5, kind_='glass')
    [sh.lathe([(0, 0), (.12, 0), (.15, .06), (.15, .2), (.11, .26), (.13, .29), (0, .3)], c, n=18, c=(x, -.22, .05), kind_='stone') for x, c in ((-.36, 'cream2'), (.36, hexc('7aa0c8')))]; mush(sh, 0, -.22, .05); hang(sh, -.6, 1.95, .12)
    # 右：望远镜、小架子、坩埚
    s2 = RPart('s2'); s2.box((0, -.18, 0), (1.5, .4, .09), 'wood3', r=.03, var=.2); [s2.box((x, -.12, -.15), (.08, .3, .22), 'wood', r=.02, taper=1.2) for x in (-.55, .55)]; [book(s2, -.42, -.18, z, .5, .3, h, c, r_) for z, h, c, r_ in ((.05, .1, 'blue2', .1), (.15, .13, 'coral2', -.1), (.28, .09, 'green2', .2))]; hourglass(s2, .1, -.2, .05); s2.ball((.52, -.2, .34), .2, hexc('4f9ed8'), sub=4, bump=.0); [s2.ball((.52 + .19 * math.sin(a) * math.cos(b_), -.2 - .19 * math.cos(a) * math.cos(b_), .34 + .19 * math.sin(b_)), .07, hexc('8fce52'), sub=2, sq=(1, .4, .8), bump=.3) for a, b_ in ((-.5, .3), (.3, -.2), (.7, .5), (-.1, .8))]; s2.torus((.52, -.2, .34), .235, .016, 'gold', n=30, m=6, rot=(PI / 2, .4, 0)); s2.lathe([(0, 0), (.13, 0), (.1, .03), (.03, .06), (.03, .12), (0, .12)], 'gold', n=16, c=(.52, -.2, .03)); hang(s2, .6, 3.62, .12)
    t = RPart('tel'); [t.tube([(0, 0, 1.75), (.42 * math.cos(a), .42 * math.sin(a), 0)], .045, 'wood', r2=.03, n=8) for a in (-.6, 1.7, 3.9)]; tt = RPart('tt'); [tt.cyl((0, 0, z), r1, h, c, r2=r2, n=24, bev=.015) for z, r1, r2, h, c in ((-.62, .1, .1, .42, 'gold'), (-.22, .125, .135, .5, hexc('2f6f86')), (.26, .15, .165, .5, hexc('2f6f86')), (.74, .185, .2, .09, 'gold'), (.22, .152, .152, .07, 'gold'), (-.24, .13, .13, .06, 'gold'))]; tt.V = [Matrix.Translation((0, 0, 1.86)) @ eul((.25, -.95, 0)) @ v for v in tt.V]; t.put(tt); t.ball((0, 0, 1.76), .1, 'gold', sub=3); p.put(t, (1.75, 3.6, .55))
    h = RPart('h'); 
    for j in range(5):
        for i in range(4): h.box((-.6 + i * .4 + (j % 2) * .1, -.25, .15 + j * .3), (.38, .62, .28), mix(hexc('d6c6aa'), hexc('a99679'), R.random()), r=.06, kind_='stone', var=.12)
    h.box((.05, -.27, 1.54), (1.8, .8, .12), 'stone3', r=.04, kind_='stone'); a_ = Part('fl'); [a_.tube([(x, -.45, 1.6), (x * 1.15, -.5, 1.72), (x * 1.5, -.52, 1.62 + q)], .1, hexc('ff9a2a'), r2=.01) for x, q in ((-.24, .3), (-.1, .2), (.1, .2), (.24, .3), (0, .16))]; h.put(clay(a_, 900, paint=lambda v, c: (mix(hexc('ffd84a'), hexc('ff6a1a'), sst(1.6, 1.9, v.z)), 1.5)))
    h.lathe([(0, .0), (.22, .02), (.4, .16), (.45, .34), (.4, .5), (.36, .54), (.4, .6), (.44, .6), (.43, .66), (.35, .66), (.33, .56), (0, .56)], hexc('4c4a48'), n=32, c=(0, -.35, 1.78), kind_='metal'); h.cyl((0, -.35, 2.35), .35, .02, hexc('8ff06a'), n=32, glow=1.1, bev=0); [h.ball((R.uniform(-.28, .28), -.35 + R.uniform(-.28, .1), 2.4 + R.random() * .04), R.uniform(.04, .1), hexc('a8ff7a'), sub=3, glow=.9, kind_='glass') for _ in range(14)]; [h.ball((x, -.35, z), r, hexc('c0ff9a'), sub=3, glow=.7, kind_='glass') for x, z, r in ((-.12, 2.66, .06), (.14, 2.8, .045), (-.02, 2.98, .035), (.2, 3.06, .025))]; [h.torus((s * .46, -.35, 2.18), .07, .02, 'iron', n=14, m=6, rot=(PI / 2, 0, 0)) for s in (-1, 1)]; h.tube([(.12, -.45, 2.3), (.4, -.6, 2.85)], .03, 'wood3', n=7); hang(h, .66, .1, .3)
    # 星星挂饰
    for i, (x, z, r, c) in enumerate(((-2.35, 4.02, .13, 'ffd23c'), (-1.72, 3.72, .1, 'fff0b0'), (-1.16, 4.1, .14, 'ffd23c'), (-.55, 4.22, .08, 'fff0b0'), (.62, 4.2, .09, 'fff0b0'), (1.2, 4.05, .14, 'ffd23c'), (1.78, 3.78, .1, 'fff0b0'), (2.4, 4.05, .13, 'ffd23c'), (-2.95, 3.75, .1, 'fff0b0'), (3.0, 3.8, .1, 'fff0b0'))): y = 2.6 + (i % 3) * .3; p.put(star3(r, hexc(c), glow=.45), (x, y, z), R.uniform(-.3, .3)); p.tube([(x, y, z + r), (x, y, 5.4)], .007, 'gold', n=4)
    m_ = RPart('m'); [m_.ball((.22 * math.cos(t), 0, .22 * math.sin(t)), .02 + .075 * math.sin(PI * i / 17) ** .8, hexc('ffe08a'), sub=2, glow=.5) for i, t in enumerate(np.linspace(1.0, 5.2, 18))]; p.put(m_, (-.02, 2.4, 4.28)); p.tube([(-.02, 2.4, 4.4), (-.02, 2.4, 5.4)], .007, 'gold', n=4)
    lamps = []
    for a in (-.335, .335, -.86, .86): l = RPart('l'); l.tube([(0, .12, .42), (0, -.14, .5), (0, -.2, .36)], .02, 'iron', n=7); l.cyl((0, -.2, .3), .1, .05, 'iron', r2=.03, n=12); l.lathe([(.07, 0), (.1, .05), (.1, .22), (.07, .27)], hexc('ffd890'), n=14, c=(0, -.2, .03), glow=1.6, grad=0); [l.tube([(.1 * math.cos(q), -.2 + .1 * math.sin(q), .02), (.1 * math.cos(q), -.2 + .1 * math.sin(q), .3)], .009, 'iron', n=4) for q in np.arange(6) * PI / 3]; l.cyl((0, -.2, .0), .09, .04, 'iron', n=12); hang(l, a, 2.75, .32); q = on(a, 2.9, .75); lamps.append((q, 34, 'ffb566', .12))
    return p, lamps
def post(w): t = RPart('p'); t.box((0, 0, 2.5), (w, .2, 5.2), 'wood', r=.035, var=.22, grad=.15); t.box((0, -.03, 1.62), (w + .12, .26, .2), 'wood3', r=.03, var=.15); t.box((0, -.03, 4.5), (w + .12, .26, .22), 'wood3', r=.03, var=.15); [t.ball((x * w * .28, -.17, z), .026, 'iron', sub=2, sq=(1, .6, 1)) for x in (-1, 1) for z in (1.62, 4.5)]; [t.tube([(s * w * .4, 0, 3.75), (s * .34, -.02, 4.3), (s * .85, -.0, 4.66)], .085, 'wood', n=8, var=.2) for s in (-1, 1)]; return t
def candle_(p, x, y, z, h): p.lathe([(0, 0), (.1, 0), (.12, .025), (0, .03)], 'gold', n=16, c=(x, y, z)); p.cyl((x, y, z + .02), .055, h, 'cream', n=14, glow=.2); p.ball((x, y, z + h + .075), .034, hexc('ffc04a'), sub=2, sq=(1, 1, 1.9), glow=2.2)
def flask(p, x, y, z, h, c, k):
    prof = {0: [(0, 0), (.16, .0), (.2, .08), (.2, .2), (.12, .32), (.055, .4), (.055, .55), (.075, .58)], 1: [(0, 0), (.13, 0), (.15, .04), (.15, .32), (.06, .42), (.06, .54), (.08, .57)], 2: [(0, 0), (.2, .0), (.21, .04), (.07, .36), (.06, .54), (.08, .57)]}[k]; s = h / .6; p.lathe([(r * s, q * s) for r, q in prof] + [(0, .57 * s)], c, n=24, c=(x, y, z), glow=.42, kind_='glass', grad=.35); p.cyl((x, y, z + .55 * s), .055 * s, .1 * s, 'wood3', n=12); p.torus((x, y, z + .42 * s), .06 * s, .014, 'gold', n=14, m=5); p.ball((x - .1 * s, y - .13 * s, z + .24 * s), .025, 'white', sub=2, sq=(.6, .6, 1.8), glow=.8, grad=0)
def hourglass(p, x, y, z): [p.cyl((x, y, z + q), .11, .035, 'gold', n=18) for q in (0, .37)]; p.lathe([(.09, .035), (.095, .1), (.02, .2), (.095, .3), (.09, .37)], hexc('d8f0ff'), n=20, c=(x, y, z), kind_='glass', glow=.15); [p.tube([(x + .1 * math.cos(a), y + .1 * math.sin(a), z + .02), (x + .1 * math.cos(a), y + .1 * math.sin(a), z + .39)], .011, 'gold', n=5) for a in (.5, 2.6, 4.7)]
def mush(p, x, y, z): p.cyl((x, y, z), .15, .12, 'wood', n=16); [(p.tube([(x + a, y, z + .1), (x + a * 1.2, y, z + .1 + h)], .03, 'cream', n=8), p.lathe([(0, .1), (.09, .06), (.115, 0), (0, .01)], hexc('f0566a'), n=16, c=(x + a * 1.2, y, z + .08 + h), glow=.3)) for a, h in ((-.07, .16), (.05, .26), (.1, .12))]
CAST = [dragon, ghost, moon, owl, storm, snowman, fire, potion]

if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:]; cmd = args[0]
    if cmd == 'test':
        HQ = True; ps = []
        for i, f in enumerate(CAST):
            q = f(); x = (i % 4 - 1.5) * 1.35; y = (i // 4) * -1.6
            for p in q:
                if p.name.endswith('.wing'): [ps.append(place_(p, (x + s * .22, y + .12, .62 if 'dragon' in p.name else .55), s)) for s in (-1, 1)]
                else: ps.append(place_(p, (x, y, 0), 1))
        fl = RPart('fl'); fl.box((0, 0, -.06), (12, 12, .1), hexc('8a78c8')); shoot(ps + [fl], args[1], cam=(0, -8.5, 3.4), look=(0, -.75, .5), fov=38, size=(1500, 1000), samples=48, lamps=[((3, -3, 3), 120, 'ffb070', .5)])
    if cmd == 'cards':
        HQ = True
        for n in map(int, args[1:] or range(1, 9)): ps, k = scene(n); shoot(ps, f'{OUT}/spell-{n}.png', size=(480, 560), samples=72, **k)
    if cmd == 'room': HQ = True; p, l = tower(); shoot([p], f'{OUT}/spell-room.png', cam=(0, -4.2, 2.1), look=(0, 5, 2.0), fov=50, size=(1585, 992), sun=((-3, -5, 8), 1.0, 'ffe8c8', .3), sky=('c4d2de', 'f2dcb8'), sky_power=.5, glow=1.0, samples=int((args[1:] or [110])[0]), lamps=l + [((0, 1.5, 4.2), 48, 'ffdcb0', .8), ((3.2, 2.9, 2.75), 9, 'b8f08a', .2), ((-.35, 4.2, 2.4), 6, 'ffb050', .05), ((3.1, 2.7, 1.5), 10, 'ff9a40', .2), ((0, 4.0, 3.4), 14, 'b4cce0', .6)])
    if cmd == 'star': HQ = True; shoot([star3(1, hexc('ffc62e'), glow=0)], f'{OUT}/spell-star.png', cam=(0, -8, .4), look=(0, 0, -.02), fov=14.6, size=(192, 192), transparent=True, samples=48, sun=((-4, -5, 7), 3.6, 'ffe6bd', .12))
    if cmd == 'export':
        ps = [q for f in CAST for q in f()] + [tile_(), die_(), rack_(), bag_(), stairs_()]; [q.smooth_ao(rays=36, dist=.6, ground=False, power=.9) for q in ps]; export(ps, 'assets/v2/spell.bin'); print([(q.name, len(q.V)) for q in ps])
