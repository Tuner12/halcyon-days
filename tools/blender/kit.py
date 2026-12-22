"""小岛零件库。运行: Blender -b --factory-startup -P tools/blender/kit.py -- [只渲染预览的零件名...]
正面朝 -y，落在 z=0，1 单位约等于一个小人的身高。"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
K = {}
LEAF = {}
def part(fn): K[fn.__name__] = fn; return fn
def leaf(p): return LEAF.setdefault(p.name, Part(p.name + '.door'))
def roof(p, w, d, z, h, col, col2, sag=.35, over=.35, lift=.25, thick=.2, nu=14, nv=8, tile=True, wave=0):
    """马鞍形软屋顶：沿 y 是屋脊方向的两坡，四角微微翘起。脊沿 x 走。"""
    def f(u, v):
        x = (u - .5) * (w + over * 2); a = (v - .5) * 2; y = a * (d / 2 + over)
        t = abs(a); zz = z + h * (1 - t ** (1.35)) + sag * (2 * abs(u - .5)) ** 2 * .6 - lift * .2 * (1 - t) + lift * t ** 4 * .7 + wave * math.sin(u * PI * 2) * .5
        return (x, y, zz)
    p.sheet(f, nu, nv * 2, col, thick=thick, grad=.18, var=.1)
    if tile: tiles(p, f, int((w + over * 2) * 2.1), 8, col, col2, thick / 2 + .02)
def tiles(p, fn, nu, nv, col, col2, th=.15, u0=.03, u1=.97, v0=.03, v1=.97, size=1.0):
    """在任意曲面 fn(u,v) 上铺错缝的圆角瓦。"""
    g = random.Random(nu * 7 + nv)
    for j in range(nv):
        for i in range(nu + j % 2):
            u, v = u0 + (u1 - u0) * (i + .5 - .5 * (j % 2)) / nu, v0 + (v1 - v0) * (j + .5) / nv
            if not u0 - .001 <= u <= u1 + .001: continue
            a, b, c = Vector(fn(u, v)), Vector(fn(min(1, u + .5 * (u1 - u0) / nu), v)) - Vector(fn(max(0, u - .5 * (u1 - u0) / nu), v)), Vector(fn(u, min(1, v + .5 * (v1 - v0) / nv))) - Vector(fn(u, max(0, v - .5 * (v1 - v0) / nv)))
            n = b.cross(c).normalized(); n = n if n.z > -.05 else -n; bx = b.normalized(); M = Matrix((bx, n.cross(bx), n)).transposed().to_4x4(); M.translation = a + n * th
            q = Part('t'); q.box((0, 0, 0), (b.length * .95 * size, c.length * 1.02 * size, .055), col2 if g.random() < .3 else col, r=.026, seg=1, var=.1, occ=False); q.V = [M @ x for x in q.V]; p.put(q)
def chimney(p, x, y, z, h=.9, r=.2):
    for i in range(4): p.cyl((x, y, z + i * h / 4), r * (1 + .06 * (i % 2)), h / 4 + .02, 'stone' if i % 2 else 'stone3', n=10, bev=.05)
    p.cyl((x, y, z + h), r * 1.3, .16, 'stone3', n=12, bev=.06); p.cyl((x, y, z + h + .12), r * .8, .06, 'dark', n=10, bev=0)
def flowers(p, x, y, r, n, cols, z=0, seed=1, size=.085):
    g = random.Random(seed)
    p.ball((x, y, z + r * .25), r, 'green2', sub=2, sq=(1.1, .85, .55), bump=.25)
    for i in range(n):
        a, q = g.uniform(0, 2 * PI), r * math.sqrt(g.random()) * .95; h = math.sqrt(max(0, 1 - (q / r) ** 2)) * r * .55
        fx, fy, fz = x + q * math.cos(a) * 1.1, y + q * math.sin(a) * .85, z + r * .27 + h; c = cols[i % len(cols)]
        for k in range(5): b = k * 2 * PI / 5 + a; p.ball((fx + math.cos(b) * size * .62, fy + math.sin(b) * size * .62, fz + .02), size * .55, c, sub=1, sq=(1, 1, .6), grad=0)
        p.ball((fx, fy, fz + .045), size * .36, 'yellow', sub=1, grad=0)
def timber(p, x0, z0, x1, z1, y, t=.13): p.box(((x0 + x1) / 2, y, (z0 + z1) / 2), (math.hypot(x1 - x0, z1 - z0) + t * .6, .12, t), 'wood', r=.04, rot=(0, -math.atan2(z1 - z0, x1 - x0), 0))
# ============ 五座地标 ============
@part
def tavern(p):
    p.box((0, 0, .2), (3.9, 2.5, .4), 'stone', r=.1); p.box((0, 0, 1.0), (3.7, 2.3, 1.5), 'cream', r=.12, taper=1.02)
    p.sheet(lambda u, v: (lambda a: (a * 1.85, -1.17, 1.6 + v * 1.28 * (1 - abs(a) ** 1.5)))((u - .5) * 2), 18, 1, 'cream', thick=.1)
    for x in (-1.82, 1.82): p.box((x, -1.16, .95), (.2, .2, 1.6), 'wood', r=.05); p.box((x, 1.1, .95), (.2, .2, 1.6), 'wood', r=.05)
    p.box((0, -1.2, 1.66), (3.8, .16, .18), 'wood', r=.05)
    timber(p, -1.0, 1.75, -.6, 2.35, -1.23); timber(p, 1.0, 1.75, .6, 2.35, -1.23); timber(p, -.55, 1.72, -.55, 2.5, -1.23); timber(p, .55, 1.72, .55, 2.5, -1.23)
    p.door(0, -1.16, .12, .78, 1.12, 'wood', 'wood2', leaf=leaf(p)); p.window(-1.2, -1.17, .72, .5, .56, box='red'); p.window(1.2, -1.17, .72, .5, .56, box='red'); p.window(0, -1.2, 1.88, .46, .5)
    def r(u, v):  # 正面看是一道大波浪，前后两坡
        a = (u - .5) * 2; b = (v - .5) * 2; x = a * 2.35
        ridge = 1.62 + 1.5 * (1 - abs(a) ** 1.7) + .28 * abs(a) ** 5; return (x, b * 1.75, ridge - .5 * abs(b) ** 2.2 + .14 * abs(b) ** 6)
    p.sheet(r, 22, 14, 'coral', thick=.26, grad=.22, var=.12)
    tiles(p, r, 11, 10, 'coral', 'coral2', .145)
    chimney(p, 1.25, .5, 2.2, 1.0, .24)
    p.box((2.35, -1.25, 1.05), (.14, .14, 2.1), 'wood2', r=.04); p.box((2.72, -1.25, 1.98), (.9, .12, .12), 'wood2', r=.04)
    for x in (2.6, 3.0): p.tube([(x, -1.25, 1.95), (x, -1.25, 1.72)], .02, 'iron')
    p.box((2.8, -1.25, 1.4), (.66, .1, .62), 'wood', r=.12); mug(p, 2.78, -1.33, 1.2, .8)
    for x in (-1.75, 1.72): p.lathe([(0, 0), (.2, 0), (.27, .22), (.2, .46), (0, .46)], 'wood3', n=12, c=(x * .62, -1.62, 0)); p.torus((x * .62, -1.62, .12), .24, .022, 'iron', n=12, m=5); p.torus((x * .62, -1.62, .34), .24, .022, 'iron', n=12, m=5)
    flowers(p, -1.95, -1.5, .38, 9, ['red', 'coral'], seed=2); flowers(p, 1.85, -1.5, .36, 9, ['red', 'pink'], seed=5)
    p.meta = dict(door=[0, -1.26, .12, .78, 1.12, 'wood'], smoke=[1.25, .5, 3.4], sign=[0, 0, 3.7])
def mug(p, x, y, z, s=1): p.cyl((x, y, z), .15 * s, .26 * s, 'gold', n=12, bev=.03); p.torus((x + .17 * s, y, z + .13 * s), .08 * s, .025 * s, 'white', n=10, m=5, rot=(PI / 2, 0, 0)); [p.ball((x + dx * s, y - .03, z + (.28 + dz) * s), .085 * s, 'white', sub=1, grad=0) for dx, dz in ((-.09, 0), (.09, 0), (0, .05), (-.02, -.02))]
@part
def bazaar(p):
    p.box((0, 0, .15), (4.1, 2.5, .3), 'stone', r=.1); p.box((0, .15, .95), (3.6, 2.1, 1.5), 'cream', r=.14)
    for x in (-1.78, 1.78): p.cyl((x, -.9, .1), .2, 1.6, 'stone3', n=12, bev=.08)
    roof(p, 3.7, 2.3, 1.65, .75, 'yellow', 'yellow2', sag=-.2, over=.3)
    p.sheet(lambda u, v: (lambda a: (a * .75, -1.35 + v * .9, 1.62 + .5 * math.sqrt(max(0, 1 - a * a * .96))))((u - .5) * 2), 12, 3, 'yellow', thick=.18)
    p.door(0, -.92, .1, .74, 1.1, 'green2', 'stone3', leaf=leaf(p))
    for sx, st in ((-1, ('yellow', 6)), (1, ('yellow', 6))):
        p.sheet(lambda u, v: (sx * 1.18 + (u - .5) * 1.35, -.92 - v * .85, 1.5 - v * .42 - .1 * (v > .92)), 12, 5, 'teal', thick=.06, stripes=st)
        for i in range(6): p.ball((sx * 1.18 + (i - 2.5) * .225, -1.77, 1.05), .11, 'yellow' if i % 2 else 'teal', sub=1, sq=(1, .4, 1))
        for k, (dx, a, b) in enumerate(((-.34, 'orange', 'green3'), (.34, 'red', 'red')) if sx < 0 else ((-.34, 'green3', 'green'), (.34, 'yellow', 'orange'))):
            crate(p, sx * 1.18 + dx, -1.4, 0, .6, a, b, seed=k + (sx > 0) * 7)
    for x in (-.42, .42): p.box((x, .1, 2.75), (.24, .5, 1.05), 'cream2', r=.07)
    p.box((0, .1, 2.25), (1.25, .75, .22), 'stone3', r=.07); p.sheet(lambda u, v: (lambda a: (a * .78, -.32 + v * .84, 3.18 + .32 * math.cos(a * 1.45)))((u - .5) * 2), 10, 3, 'yellow', thick=.18); p.ball((0, .1, 3.72), .15, 'stone3')
    p.lathe([(0, .5), (.1, .48), (.15, .3), (.2, .12), (.3, 0), (.24, -.02), (0, .0)], 'gold', n=16, c=(0, .1, 2.5)); p.ball((0, .1, 2.45), .07, 'yellow2')
    p.meta = dict(door=[0, -1.02, .1, .74, 1.1, 'green2'], sign=[0, 0, 4.2])
def crate(p, x, y, z, s, a, b, seed=0):
    p.box((x, y, z + s * .22), (s, s * .8, s * .44), 'wood3', r=.03); p.box((x, y, z + s * .4), (s * .86, s * .66, s * .12), 'brown', r=.01); g = random.Random(seed)
    for i in range(3): p.box((x, y - s * .41, z + s * (.08 + i * .15)), (s * 1.02, .03, s * .11), 'honey', r=.01)
    for i in range(9): p.ball((x + (i % 3 - 1) * s * .27, y + (i // 3 - 1) * s * .2, z + s * .5 + g.random() * .03), s * .15, a if g.random() < .6 else b, sub=1)
@part
def crooked(p):
    lean = lambda z: .12 * math.sin(z * 1.1)
    for i in range(6): z = .15 + i * .5; p.box((lean(z), 0, z + .25), (1.75 + .05 * i, 1.6 + .04 * i, .54), 'cream' if i else 'stone', r=.07, rot=(0, .03 * (-1) ** i, 0))
    for z in (1.55, 2.7): p.box((lean(z), -.86, z), (1.95, .16, .16), 'wood', r=.05)
    for sx in (-1, 1): p.tube([(sx * .88 + lean(z), -.84, z) for z in np.linspace(.1, 3.1, 7)], .09, 'wood', n=6)
    p.door(-.1, -.84, .1, .66, 1.02, 'teal', 'wood', leaf=leaf(p)); p.window(.08, -.88, 1.75, .56, .6, box='pink'); p.torus((.12, -.93, 3.35), .27, .06, 'wood', rot=(PI / 2, 0, 0)); p.cyl((.12, -.92, 3.35), .25, .06, 'warm', rot=(PI / 2, 0, 0), glow=1, bev=0); p.box((.12, -.97, 3.35), (.04, .03, .5), 'wood', r=.01); p.box((.12, -.97, 3.35), (.5, .03, .04), 'wood', r=.01)
    p.sheet(lambda u, v: (lambda a: (.1 + a * .98, -.84, 3.1 + v * 1.35 * (1 - abs(a))))((u - .5) * 2), 12, 1, 'cream', thick=.1)
    def r(u, v): a = (u - .5) * 2; return (.12 + a * 1.32 + .25 * (1 - abs(a)) ** 2, (v - .5) * 2.35, 4.75 - 1.95 * abs(a) ** .82 + .3 * max(0, abs(a) - .7) + .12 * math.sin(v * PI))
    p.sheet(r, 18, 7, 'teal', thick=.24, grad=.2, var=.12)
    tiles(p, r, 5, 6, 'teal', 'teal2', .135, .03, .47); tiles(p, r, 5, 6, 'teal', 'teal2', .135, .53, .97)
    chimney(p, -.75, .35, 3.6, .9, .17); flowers(p, -1.15, -.95, .34, 8, ['pink', 'white'], seed=3); flowers(p, .95, -.95, .3, 8, ['pink'], seed=9)
    p.meta = dict(door=[-.1, -.94, .1, .66, 1.02, 'teal'], smoke=[-.75, .35, 4.7], sign=[0, 0, 5.2])
@part
def wizard(p):
    p.lathe([(0, 0), (1.62, 0), (1.62, .16), (1.45, .22), (1.42, .5), (1.3, 1.4), (1.22, 2.25), (0, 2.25)], 'cream2', n=26)
    g = random.Random(5)
    for i in range(46): a, z = g.uniform(0, 2 * PI), g.uniform(.3, 2.1); R = 1.47 - z * .11; p.box((R * math.cos(a), R * math.sin(a), z), (.1, .42, .24), g.choice(('stone3', 'cream', 'stone')), r=.05, rot=(0, 0, a))
    p.door(0, -1.42, .1, .76, 1.15, 'purple2', 'stone3', leaf=leaf(p))
    for sx in (-1, 1): p.window(sx * .86, -1.2, .95, .38, .56, frame='wood2', rot=sx * .6)
    p.sheet(lambda u, v: (lambda a, R: (R * math.cos(a), R * math.sin(a), 2.22 - .18 * v ** 2 + .14 * math.sin(a * 2 + 1) * v))(u * 2 * PI, .4 + v * 1.75), 30, 6, 'purple', thick=.2)
    pr = [(1.2, 0), (1.12, .35), (.92, .85), (.68, 1.35), (.46, 1.78)]; pts, rs = [], []
    for r_, z in pr: pts.append((.0 + .14 * z * z * .25, 0, 2.2 + z)); rs.append(r_)
    bm = bmesh.new(); rings = []
    for (x, y, z), r_ in list(zip(pts, rs)): rings.append([bm.verts.new((x + r_ * math.cos(a), y + r_ * math.sin(a), z)) for a in np.linspace(0, 2 * PI, 22, endpoint=False)])
    for a, b in zip(rings, rings[1:]):
        for i in range(22): bm.faces.new((a[i], a[(i + 1) % 22], b[(i + 1) % 22], b[i]))
    bm.faces.ensure_lookup_table(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); f0 = bm.faces[3]; bm.normal_update()
    if f0.normal.dot(Vector((f0.calc_center_median().x, f0.calc_center_median().y, 0))) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    p.add(bm, 'purple', grad=.2, var=.14); p.tube([(.1, 0, 3.9), (.15, 0, 4.2), (.27, 0, 4.5), (.48, 0, 4.7), (.74, 0, 4.7), (.92, 0, 4.52), (.96, 0, 4.3)], .47, 'purple', n=16, r2=.09); p.ball((.96, 0, 4.2), .13, 'gold'); p.torus((0, 0, 2.32), 1.18, .1, 'purple2', n=26); star(p, 0, -1.02, 2.95, .42)
    for i, a in enumerate(np.linspace(-2.75, -.4, 9)):
        if abs(a + PI / 2) > .42: lavender(p, 1.72 * math.cos(a), 1.72 * math.sin(a), .5 + .1 * (i % 2), i)
    p.meta = dict(door=[0, -1.52, .1, .76, 1.15, 'purple2'], sign=[0, 0, 5.3])
def star(p, x, y, z, r):
    bm = bmesh.new(); P = [(math.sin(i * PI / 5) * (r if i % 2 == 0 else r * .52), math.cos(i * PI / 5) * (r if i % 2 == 0 else r * .52)) for i in range(10)]
    f = [bm.verts.new((x + a, y - .02, z + b)) for a, b in P]; c = bm.verts.new((x, y - .16, z)); bk = bm.verts.new((x, y + .12, z))
    for i in range(10): bm.faces.new((f[i], f[(i + 1) % 10], c)); bm.faces.new((f[(i + 1) % 10], f[i], bk))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.03, segments=2, affect='EDGES'); p.add(bm, 'gold', glow=.25)
def lavender(p, x, y, h, seed):
    g = random.Random(seed); p.ball((x, y, .1), .2, 'green2', sub=1)
    for i in range(5): a = g.uniform(0, 6.3); dx, dy = .13 * math.cos(a), .13 * math.sin(a); p.ball((x + dx, y + dy, .15 + h * .6 + g.random() * .1), .07, g.choice(('lav', 'purple')), sub=1, sq=(1, 1, 3.2), sway=.4)
@part
def hall(p):
    for i in range(3): p.cyl((0, 0, i * .12), 2.25 - i * .16, .14, 'stone3' if i % 2 else 'cream', n=32, bev=.05)
    p.cyl((0, 0, .34), 1.55, 1.75, 'cream', n=30, bev=.05); p.cyl((0, 0, 2.05), 1.95, .26, 'stone3', n=32, bev=.1); p.cyl((0, 0, 2.28), 1.72, .16, 'cream', n=32, bev=.06)
    for i in range(8):
        a = -PI / 2 + (i + .5) * PI / 4; p.cyl((1.78 * math.cos(a), 1.78 * math.sin(a), .34), .17, 1.72, 'white', n=12, bev=.03); p.cyl((1.78 * math.cos(a), 1.78 * math.sin(a), .34), .24, .16, 'stone3', n=12, bev=.05); p.cyl((1.78 * math.cos(a), 1.78 * math.sin(a), 1.88), .24, .16, 'stone3', n=12, bev=.05)
    p.lathe([(1.62, 0), (1.6, .3), (1.42, .75), (1.08, 1.12), (.6, 1.35), (.2, 1.43), (0, 1.44)], 'blue', n=32, c=(0, 0, 2.42), grad=.25)
    for i in range(8): a = i * PI / 4 + PI / 8; p.tube([(R * math.cos(a), R * math.sin(a), 2.42 + z) for R, z in ((1.64, .02), (1.62, .3), (1.44, .76), (1.1, 1.13), (.6, 1.37), (.22, 1.45))], .05, 'white', n=6)
    p.cyl((0, 0, 3.8), .3, .2, 'stone3', n=14); p.ball((0, 0, 4.16), .24, 'gold')
    p.box((0, -1.72, 2.2), (1.7, .5, .2), 'stone3', r=.06); p.sheet(lambda u, v: (lambda a: (a * .88, -1.95 + v * .5, 2.3 + .52 * (1 - abs(a))))((u - .5) * 2), 10, 2, 'cream', thick=.14)
    p.door(0, -1.52, .34, .84, 1.2, 'blue2', 'stone3', leaf=leaf(p), step=False)
    for sx in (-1, 1): p.window(sx * 1.13, -1.1, 1.0, .4, .6, rot=sx * .8, frame='wood'); flowers(p, sx * 1.55, -2.05, .34, 9, ['sky', 'blue'], seed=6 + sx)
    p.meta = dict(door=[0, -1.62, .34, .84, 1.2, 'blue2'], sign=[0, 0, 4.7])
# ============ 其他地方 ============
@part
def lighthouse(p):
    for i, c in enumerate(('white', 'red', 'white', 'red', 'white')): r0, r1 = 1.0 - i * .11, 1.0 - (i + 1) * .11; p.cyl((0, 0, .25 + i * .85), r0, .86, c, r2=r1, n=24, bev=.01)
    p.cyl((0, 0, 0), 1.25, .3, 'stone', n=20, bev=.1); p.cyl((0, 0, 4.5), .72, .16, 'stone3', n=22); p.cyl((0, 0, 4.66), .38, .62, 'warm', n=14, glow=1, bev=0)
    for i in range(8): a = i * PI / 4; p.cyl((.42 * math.cos(a), .42 * math.sin(a), 4.62), .035, .7, 'iron', n=6, bev=0); p.cyl((.64 * math.cos(a), .64 * math.sin(a), 4.62), .025, .32, 'white', n=6, bev=0)
    p.torus((0, 0, 4.94), .64, .03, 'white'); p.lathe([(.62, 0), (.5, .22), (.22, .46), (0, .52)], 'red', n=20, c=(0, 0, 5.3)); p.ball((0, 0, 5.9), .1, 'gold'); p.door(0, -.98, .1, .56, .95, 'blue2', 'stone3'); p.window(0, -.82, 2.2, .3, .42); p.window(0, -.68, 3.4, .26, .36)
@part
def windmill(p):
    p.lathe([(0, 0), (1.15, 0), (1.15, .3), (1.0, .4), (.72, 2.5), (0, 2.5)], 'cream', n=20); p.cyl((0, 0, 0), 1.2, .36, 'stone', n=20, bev=.08); p.lathe([(.95, 0), (.72, .35), (.3, .75), (0, .85)], 'orange', n=20, c=(0, 0, 2.45)); p.door(0, -1.0, .1, .6, .95, 'wood', 'wood2'); p.window(0, -.86, 1.55, .32, .42, box='yellow'); p.cyl((0, -.98, 2.55), .1, .5, 'wood2', rot=(PI / 2, 0, 0), n=10)
    for sx in (-1, 1): p.tube([(sx * 1.02, -.3, .4), (sx * .74, -.25, 2.4)], .07, 'wood', n=6)
@part
def blades(p):
    p.ball((0, 0, 0), .16, 'gold')
    for k in range(4):
        q = Part('b'); q.box((0, 0, .85), (.09, .07, 1.7), 'wood', r=.02); q.sheet(lambda u, v: (.05 + u * .42, -.02 + .06 * math.sin(u * PI), .35 + v * 1.25), 4, 5, 'white' if k % 2 else 'coral', thick=.04)
        for i in range(5): q.box((.26, -.05, .4 + i * .29), (.44, .03, .035), 'wood', r=0)
        R = Matrix.Rotation(k * PI / 2, 4, 'Y'); q.V = [R @ v for v in q.V]; p.put(q)
@part
def greenhouse(p):
    p.box((0, 0, .15), (2.3, 1.5, .3), 'stone3', r=.06); p.box((0, 0, .42), (2.0, 1.2, .3), 'green2', r=.1)
    for i in range(6): p.ball((-.8 + i * .32, -.1 + .2 * (i % 2), .72), .2, ('red', 'leaf', 'yellow', 'leaf', 'pink', 'leaf')[i], sub=1, bump=.3)
    f = lambda u, v: (-1.1 + v * 2.2, -.72 * math.cos(u * PI), .3 + 1.3 * math.sin(u * PI) ** .8)
    for v in (0, .25, .5, .75, 1): p.tube([f(u, v) for u in np.linspace(0, 1, 13)], .045, 'white', n=6)
    for u in (.02, .25, .5, .75, .98): p.tube([f(u, v) for v in (0, 1)], .035, 'white', n=6)
    p.meta = dict(glass=[2.2, 1.44, 1.3])
def cottage(p, wall, rf, rf2, door, fl):
    p.box((0, 0, .12), (2.0, 1.6, .24), 'stone', r=.06); p.box((0, 0, .75), (1.85, 1.45, 1.15), wall, r=.1); roof(p, 1.9, 1.5, 1.25, .95, rf, rf2, sag=.25, over=.28); chimney(p, .55, .25, 1.75, .55, .13)
    p.door(-.35, -.74, .08, .52, .84, door, 'wood2'); p.window(.45, -.74, .5, .4, .42, box=fl); p.box((-.35, -.98, 1.18), (.8, .5, .08), rf, r=.03, rot=(.3, 0, 0))
@part
def cottageA(p): cottage(p, 'cream', 'orange', 'yellow2', 'blue2', 'yellow')
@part
def cottageB(p): cottage(p, 'sky', 'navy', 'blue2', 'coral', 'white')
@part
def cottageC(p): cottage(p, 'pink', 'white', 'cream2', 'purple2', 'red')
@part
def treehouse(p):
    p.tube([(0, 0, 0), (.05, 0, .8), (-.05, 0, 1.6), (.1, .1, 2.6)], .42, 'wood2', n=12, r2=.3)
    for a in (0, 2.1, 4.2): p.tube([(0, 0, .35), (.55 * math.cos(a), .55 * math.sin(a), .02)], .2, 'wood2', r2=.08)
    p.cyl((0, -.1, 1.55), 1.15, .14, 'wood3', n=18); p.box((0, 0, 2.1), (1.3, 1.1, .98), 'honey', r=.07); roof(p, 1.35, 1.2, 2.5, .6, 'coral', 'coral2', sag=.1, over=.25, tile=False); p.door(-.2, -.56, 1.66, .44, .72, 'teal', 'wood2', step=False); p.window(.38, -.56, 1.95, .28, .32)
    for x, y, z, r in ((-.9, .5, 3.0, .85), (.8, .6, 3.2, .95), (0, .6, 3.8, 1.0), (-1.1, .3, 2.4, .5), (1.15, .2, 2.6, .55)): crown(p, ((x, y, z, r),), 'leaf', 0, 10)
    for sx in (-.14, .14): p.tube([(-.62 + sx, -1.2, 0), (-.62 + sx, -1.08, 1.6)], .035, 'wood')
    for i in range(6): p.box((-.62, -1.19 + i * .02, .2 + i * .25), (.32, .06, .05), 'wood3', r=.02)
    p.tube([(.9, -.2, 2.3), (1.7, -.2, 2.5)], .08, 'wood2'); [p.tube([(1.45 + s, -.2, 2.45), (1.45 + s, -.2, .5)], .018, 'cream2', n=5) for s in (-.2, .2)]; p.box((1.45, -.2, .48), (.56, .24, .07), 'wood3', r=.03)
@part
def bigtree(p):
    p.tube([(0, 0, 0), (.1, 0, 1), (-.05, .05, 2), (0, .1, 3)], .72, 'wood2', n=14, r2=.42, var=.15)
    for i in range(7): a = i * .9; p.tube([(.2 * math.cos(a), .2 * math.sin(a), .7), (.75 * math.cos(a), .75 * math.sin(a), .16), (1.15 * math.cos(a), 1.15 * math.sin(a), -.05)], .24, 'wood2', r2=.08)
    for a, r, z in ((.3, 1.3, 2.7), (2.2, 1.4, 2.6), (4.0, 1.2, 2.8)): p.tube([(0, 0, 1.9), (r * .6 * math.cos(a), r * .6 * math.sin(a), z - .3), (r * math.cos(a), r * math.sin(a), z + .3)], .28, 'wood2', r2=.14)
    g = random.Random(3)
    for x, y, z, r in ((0, .2, 4.6, 1.5), (-1.4, 0, 3.9, 1.25), (1.45, .1, 4.0, 1.3), (-.7, -1.0, 3.7, 1.05), (.8, -1.0, 3.75, 1.1), (0, 1.3, 3.9, 1.2), (-2.1, .5, 3.4, .8), (2.2, .4, 3.5, .8)): crown(p, ((x, y, z, r),), 'leaf', 0, 13)
    for i in range(22): a, q = g.uniform(0, 6.3), g.uniform(.8, 2.2); x, y = q * math.cos(a), q * math.sin(a); z = 3.0 - .12 * q + g.uniform(-.3, 0); p.tube([(x, y, z + .55), (x, y, z)], .012, 'dark', n=4); p.ball((x, y, z - .08), .11, 'warm', sub=1, glow=1, grad=0)
    for i in range(9):
        a = i * 2 * PI / 9; p.box((1.75 * math.cos(a), 1.75 * math.sin(a), .42), (.42, 1.16, .09), 'wood3', r=.03, rot=(0, 0, a)); p.box((1.75 * math.cos(a + .3), 1.75 * math.sin(a + .3), .2), (.3, .12, .4), 'wood', r=.03, rot=(0, 0, a + .3))
@part
def falls(p):
    g = random.Random(12)
    for x, y, r, h in ((0, .6, 2.1, 2.6), (-1.6, .2, 1.4, 1.7), (1.7, .4, 1.3, 1.5), (-.6, 1.4, 1.6, 3.2), (.9, 1.3, 1.4, 2.3), (-2.5, .6, .9, .9), (2.5, .5, .9, .8)):
        p.ball((x, y, h * .32), r, 'stone', sub=3, sq=(1, .8, h / r * .7), bump=.35, f=1.5, grad=.3, var=.14); p.ball((x, y, h * .78), r * .72, 'green', sub=2, sq=(1.05, .85, .36), bump=.3)
    for i in range(14): a = g.uniform(2.9, 6.5); q = g.uniform(1.9, 2.7); p.ball((q * math.cos(a), .2 + q * .55 * math.sin(a), .1), g.uniform(.2, .45), g.choice(('stone', 'stone2', 'stone3')), sub=2, sq=(1, .9, .75), bump=.25)
    p.meta = dict(fall=[0, -.95, 2.05, .9])
@part
def cinema(p):
    p.box((0, 0, .18), (3.3, 1.3, .36), 'wood3', r=.05)
    for i in range(8): p.box((-1.45 + i * .414, -.66, .18), (.38, .05, .3), 'wood' if i % 2 else 'honey', r=.02)
    for sx in (-1, 1): p.cyl((sx * 1.5, .35, .3), .09, 2.6, 'wood2', n=10); p.ball((sx * 1.5, .35, 2.98), .14, 'gold')
    p.box((0, .35, 2.72), (3.1, .12, .12), 'wood2', r=.04); p.sheet(lambda u, v: ((u - .5) * 2.65, .3 + .05 * math.sin(u * 9), .75 + v * 1.85 + .03 * math.cos(u * PI * 2)), 14, 6, 'white', thick=.05, grad=.02, var=.02)
    for i in range(11): p.sheet(lambda u, v, i=i: (-1.4 + i * .28 + (u - .5) * .2 * (1 - v), .24, 2.62 - v * .24 - .12 * math.sin(i / 10 * PI)), 2, 2, ('coral', 'yellow', 'teal', 'blue')[i % 4], thick=.02, grad=0)
@part
def cushion(p): p.ball((0, 0, .13), .34, 'white', sub=2, sq=(1, 1, .45), bump=.08); p.ball((0, 0, .27), .04, 'gold', sub=1)
@part
def balloon(p):
    n = 24
    for k in range(8):
        bm = bmesh.new(); prof = [(.32, 0), (.75, .5), (1.2, 1.1), (1.5, 1.8), (1.52, 2.4), (1.25, 3.0), (.7, 3.42), (.02, 3.55)]; g = []
        for r_, z in prof: g.append([bm.verts.new((r_ * (1 + .035 * math.sin(t * PI)) * math.cos(a), r_ * (1 + .035 * math.sin(t * PI)) * math.sin(a), 2.0 + z)) for t, a in ((j / 4, (k + j / 4) * PI / 4) for j in range(5))])
        for a, b in zip(g, g[1:]):
            for i in range(4): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
        p.add(bm, ('coral', 'cream', 'yellow', 'cream')[k % 4], grad=.2)
    p.cyl((0, 0, .1), .42, .55, 'wood3', r2=.5, n=14, bev=.08); p.torus((0, 0, .66), .48, .06, 'wood', n=16)
    for i in range(3): p.torus((0, 0, .2 + i * .14), .45 + i * .015, .025, 'honey', n=16, m=5)
    for i in range(6): a = i * PI / 3; p.tube([(.46 * math.cos(a), .46 * math.sin(a), .65), (.34 * math.cos(a), .34 * math.sin(a), 2.05)], .015, 'brown', n=4)
@part
def campfire(p):
    for i in range(9): a = i * 2 * PI / 9; p.ball((.52 * math.cos(a), .52 * math.sin(a), .1), .17, 'stone' if i % 2 else 'stone2', sub=2, sq=(1, 1, .8), bump=.2)
    for i in range(4): a = i * PI / 4 + .2; p.tube([(.42 * math.cos(a), .42 * math.sin(a), .08), (-.12 * math.cos(a), -.12 * math.sin(a), .34)], .075, 'wood', n=7)
    p.meta = dict(fire=[0, 0, .2])
@part
def logseat(p): p.cyl((0, 0, .2), .2, 1.15, 'wood', rot=(0, PI / 2, 0), n=12, bev=.03); [p.cyl((s * .578, 0, .2), .15, .01, 'cream2', rot=(0, PI / 2, 0), n=12, bev=0) for s in (-1, 1)]
@part
def pier(p):
    for i in range(16): p.box((0, .3 - i * .36, .08), (1.5 + .06 * (i % 3), .32, .1), 'wood3' if i % 2 else 'honey', r=.03, rot=(0, 0, .015 * (-1) ** i))
    for sx in (-1, 1): p.box((sx * .62, -2.4, -.02), (.14, 5.8, .14), 'wood', r=.03)
    for y in (.2, -1.7, -3.6, -5.2):
        for sx in (-1, 1): p.cyl((sx * .85, y, -.9), .15, 1.5, 'wood', n=12); p.cyl((sx * .85, y, .56), .17, .08, 'wood3', n=12)
    p.torus((.85, -3.6, .3), .19, .05, 'cream2', n=14)
# ============ 桥、路边物件 ============
@part
def bridgeS(p):
    f = lambda t: .55 * math.sin(t * PI); N = 13
    for i in range(N):
        t = (i + .5) / N; x = (t - .5) * 3.4; a = -math.atan(.55 * PI / 3.4 * math.cos(t * PI)); p.box((x, 0, f(t) - .02), (.3, 1.35, .2), 'stone3' if i % 2 else 'stone', r=.05, rot=(0, a, 0))
        for sy in (-1, 1): p.box((x, sy * .74, f(t) + .22), (.3, .2, .42), 'stone' if i % 2 else 'stone3', r=.06, rot=(0, a, 0))
    for sx in (-1, 1):
        for sy in (-1, 1): p.cyl((sx * 1.72, sy * .74, -.1), .19, .75, 'stone3', n=12); p.ball((sx * 1.72, sy * .74, .76), .2, 'stone3')
@part
def bridgeW(p):
    f = lambda t: .4 * math.sin(t * PI)
    for i in range(14): t = (i + .5) / 14; p.box(((t - .5) * 3.2, 0, f(t)), (.21, 1.3, .1), 'wood3' if i % 2 else 'honey', r=.03, rot=(0, -math.atan(.4 * PI / 3.2 * math.cos(t * PI)), 0))
    for sy in (-1, 1):
        for t in (.02, .34, .66, .98): p.cyl(((t - .5) * 3.2, sy * .62, f(t) - .05), .06, .62, 'wood', n=8)
        p.tube([((t - .5) * 3.2, sy * .62, f(t) + .5) for t in np.linspace(.0, 1, 9)], .05, 'wood', n=7)
def crown(p, blobs, col, z0, k=9):
    """每个大球外面再贴一圈小团，远看蓬松，近看也有层次。"""
    for x, y, z, r in blobs:
        p.ball((x, y, z0 + z), r * .86, col, sub=2, sway=.25 + z * .1, grad=.3)
        for i in range(k):
            t = 1 - (i + .4) / k * 1.35; q = math.sqrt(max(0, 1 - t * t)); a = i * 2.4 + x * 3 + y; d = r * .62
            p.ball((x + d * q * math.cos(a), y + d * q * math.sin(a), z0 + z + d * t), r * .46, col, sub=2 if r > .6 else 1, bump=.08, sway=.25 + z * .1, grad=.34)
@part
def treeA(p): p.tube([(0, 0, 0), (.04, 0, .5), (0, 0, 1.1)], .2, 'wood2', r2=.14); [p.tube([(0, 0, .2), (.32 * math.cos(a), .32 * math.sin(a), 0)], .11, 'wood2', r2=.04) for a in (.4, 2.5, 4.4)]; crown(p, ((0, 0, .75, .78), (-.55, .05, .45, .55), (.55, .05, .5, .56), (.1, -.42, .4, .5), (-.1, .45, .5, .5)), 'leaf', .95)
@part
def treeB(p): p.tube([(0, 0, 0), (0, 0, 1.0)], .16, 'wood2', r2=.11); [p.ball((0, 0, .95 + i * .5), .72 - i * .15, 'green2', sub=2, sq=(1, 1, .8), bump=.16, sway=.2 + i * .1, grad=.3) for i in range(4)]
@part
def treeC(p): p.tube([(0, 0, 0), (.05, 0, .9)], .16, 'wood', r2=.12); crown(p, ((0, 0, .7, .72), (-.4, .1, .4, .45), (.42, 0, .45, .46)), 'lime', .8); g = random.Random(2); [p.ball((.78 * math.cos(a) * s, .74 * math.sin(a) * s, 1.45 + z), .095, 'red', sub=1, grad=0, sway=.3) for a, s, z in ((g.uniform(3.3, 6.1), g.uniform(.75, .98), g.uniform(-.3, .3)) for _ in range(9))]
@part
def blossom(p): p.tube([(0, 0, 0), (-.08, 0, .6), (.05, 0, 1.1)], .17, 'wood2', r2=.11); crown(p, ((0, 0, .7, .7), (-.55, .05, .5, .5), (.52, 0, .45, .52), (.05, -.4, .4, .45)), 'pink', .95)
@part
def palm(p):
    pts = [(.0, 0, 0), (.12, 0, .6), (.32, 0, 1.2), (.62, 0, 1.8)]; p.tube(pts, .15, 'wood3', r2=.1, var=.2)
    for i in range(7):
        a = i * 2 * PI / 7 + .2; p.sheet(lambda u, v: (lambda q, w: (.62 + math.cos(a) * q - math.sin(a) * w, math.sin(a) * q + math.cos(a) * w, 1.85 + .32 * math.sin(u * 2.4) - .62 * u * u - abs(w) * .35))(u * 1.15, (v - .5) * .46 * math.sin(min(1, u * 1.1 + .12) * PI) ** .7), 7, 4, 'green' if i % 2 else 'leaf', thick=.05, sway=.6)
    [p.ball((.62 + .13 * math.cos(b), .13 * math.sin(b), 1.72), .11, 'brown', sub=1) for b in (0, 2.1, 4.2)]
@part
def bush(p): crown(p, ((0, 0, .22, .42), (-.34, .04, .16, .3), (.34, .02, .17, .32)), 'green', 0, 6)
@part
def hedge(p): p.box((0, 0, .24), (1.3, .46, .5), 'green2', r=.16, seg=3, var=.2); [p.ball((-.52 + i * .26, -.05 + .1 * (i % 2), .46), .17, 'green', sub=1, bump=.2) for i in range(5)]
@part
def bed(p): p.box((0, 0, .08), (1.5, .7, .18), 'green2', r=.08); flowers(p, -.42, 0, .32, 9, ['yellow', 'white'], z=.06, seed=1); flowers(p, .05, .03, .32, 9, ['pink', 'white'], z=.06, seed=2); flowers(p, .48, 0, .3, 8, ['coral', 'yellow'], z=.06, seed=3)
@part
def lavbed(p): [lavender(p, (i % 4 - 1.5) * .34 + .08 * (i // 4 % 2), (i // 4 - .5) * .4, .5 + .06 * (i % 3), i + 20) for i in range(8)]
def bloom(p, c):
    for k, (x, y, h) in enumerate(((0, 0, .3), (.16, .08, .22), (-.13, .1, .25))): p.tube([(x, y, 0), (x, y, h)], .015, 'green2', n=4, sway=.5); [p.ball((x + .06 * math.cos(a), y + .06 * math.sin(a), h), .052, c, sub=1, sq=(1, 1, .6), sway=.5, grad=0) for a in np.linspace(0, 5.03, 5)]; p.ball((x, y, h + .035), .035, 'yellow', sub=1, sway=.5)
@part
def flowerY(p): bloom(p, 'yellow2')
@part
def flowerP(p): bloom(p, 'pink')
@part
def flowerW(p): bloom(p, 'white')
@part
def grass(p):
    for i in range(6): a = i * 1.05; bm = bmesh.new(); v = [bm.verts.new(q) for q in ((.03 * math.cos(a + 1.57), .03 * math.sin(a + 1.57), 0), (-.03 * math.cos(a + 1.57), -.03 * math.sin(a + 1.57), 0), (.11 * math.cos(a), .11 * math.sin(a), .2 + .05 * (i % 3)))]; bm.faces.new(v); bm.faces.new([bm.verts.new(x.co) for x in v][::-1]); p.add(bm, 'green3' if i % 2 else 'green', sway=.4, grad=.3)
@part
def mushroom(p): [(p.cyl((x, y, 0), .05 * s, .16 * s, 'cream', n=8), p.ball((x, y, .16 * s), .14 * s, 'red', sub=2, sq=(1, 1, .7)), [p.ball((x + .09 * s * math.cos(a), y + .09 * s * math.sin(a), .225 * s), .025 * s, 'white', sub=1, grad=0) for a in (4.2, 5.4, .5)]) for x, y, s in ((0, 0, 1.2), (.2, .06, .8), (-.16, .1, .7))]
@part
def rockA(p): p.ball((0, 0, .2), .5, 'stone2', sub=2, sq=(1.1, .85, .7), bump=.3); p.ball((.45, .1, .1), .28, 'stone', sub=2, sq=(1, .9, .7), bump=.3)
@part
def rockB(p): p.ball((0, 0, .1), .2, 'stone', sub=2, sq=(1.1, .9, .7), bump=.3)
@part
def fence(p): [p.box((-.6 + i * .3, 0, .27), (.13, .07, .54), 'white', r=.03, taper=.86) for i in range(5)]; [p.box((0, .03, z), (1.5, .05, .08), 'white', r=.02) for z in (.17, .38)]
@part
def lamp(p): p.cyl((0, 0, 0), .15, .12, 'dark', n=12); p.cyl((0, 0, .1), .05, 1.35, 'dark', n=10, bev=0); p.cyl((0, 0, 1.42), .1, .07, 'dark', n=10); p.cyl((0, 0, 1.48), .12, .28, 'warm', r2=.16, n=10, glow=1, bev=0); [p.tube([(.12 * math.cos(a), .12 * math.sin(a), 1.47), (.165 * math.cos(a), .165 * math.sin(a), 1.77)], .015, 'dark', n=4) for a in np.arange(4) * PI / 2 + .78]; p.lathe([(.23, 0), (.14, .12), (.03, .2), (0, .24)], 'dark', n=12, c=(0, 0, 1.76)); p.meta = dict(lamp=[0, 0, 1.62])
@part
def bench(p): [p.box((0, y, .36), (1.2, .13, .06), 'wood3', r=.02) for y in (-.17, 0, .15)]; [p.box((0, .24, z), (1.2, .06, .13), 'wood3', r=.02) for z in (.52, .7)]; [p.box((x, .03, .18), (.09, .44, .36), 'wood2', r=.03) for x in (-.5, .5)]; [p.box((x, .27, .55), (.08, .06, .5), 'wood2', r=.02) for x in (-.5, .5)]
@part
def cafe(p):
    p.cyl((0, 0, 0), .26, .06, 'iron', n=14); p.cyl((0, 0, 0), .045, 1.9, 'white', n=8, bev=0); p.cyl((0, 0, .55), .52, .07, 'white', n=20); p.sheet(lambda u, v: (lambda a, r: (r * math.cos(a), r * math.sin(a), 1.92 - .42 * v ** 1.3))(u * 2 * PI, .02 + v * 1.0), 24, 4, 'coral', thick=.05, stripes=('white', 8), sway=.05); p.ball((0, 0, 1.96), .07, 'gold')
    mug(p, .22, -.2, .62, .5); p.ball((-.2, -.1, .68), .1, 'orange', sub=1); stool_(p, -.85, -.1); stool_(p, .85, .05); stool_(p, .1, -.86)
def stool_(p, x, y): p.cyl((x, y, .34), .2, .07, 'wood3', n=14); [p.tube([(x + .12 * math.cos(a), y + .12 * math.sin(a), .36), (x + .17 * math.cos(a), y + .17 * math.sin(a), 0)], .03, 'wood2', n=5) for a in (.5, 2.1, 3.6, 5.2)]
@part
def barrel(p): p.lathe([(0, 0), (.2, 0), (.27, .24), (.2, .5), (.17, .5), (.17, .46), (0, .46)], 'wood3', n=14); [p.torus((0, 0, z), r, .022, 'iron', n=14, m=5) for z, r in ((.1, .24), (.38, .245))]
@part
def crateA(p): crate(p, 0, 0, 0, .62, 'orange', 'orange', 1)
@part
def crateB(p): crate(p, 0, 0, 0, .62, 'red', 'coral', 2)
@part
def cart(p):
    p.box((0, 0, .5), (1.3, .75, .1), 'wood', r=.03); [p.box((0, s * .37, .64), (1.3, .06, .26), 'wood3', r=.03) for s in (-1, 1)]; [p.box((s * .63, 0, .64), (.06, .75, .26), 'wood3', r=.03) for s in (-1, 1)]
    for s in (-1, 1): p.torus((.1, s * .45, .34), .3, .045, 'wood2', rot=(PI / 2, 0, 0)); [p.tube([(.1, s * .45, .34), (.1 + .29 * math.cos(a), s * .45, .34 + .29 * math.sin(a))], .022, 'wood3', n=5) for a in np.arange(6) * PI / 3]; p.tube([(-.6, s * .3, .5), (-1.2, s * .3, .62)], .035, 'wood')
    flowers(p, -.3, 0, .36, 11, ['pink', 'white', 'yellow'], z=.62, seed=4); flowers(p, .3, 0, .36, 11, ['coral', 'lav', 'white'], z=.62, seed=7)
@part
def signpost(p): p.cyl((0, 0, 0), .07, 1.35, 'wood2', n=9); [p.box((s * .16, -.09, z), (.72, .07, .2), 'wood3', r=.03, rot=(0, .06 * s, .1 * s)) for s, z in ((1, 1.14), (-1, .88))]; p.ball((0, 0, 1.4), .09, 'wood3')
@part
def board(p): [p.cyl((x, 0, 0), .07, 1.55, 'wood2', n=9) for x in (-.75, .75)]; p.box((0, -.02, .95), (1.55, .08, .9), 'wood3', r=.04); p.box((0, 0, 1.55), (1.85, .42, .09), 'coral', r=.03, rot=(.25, 0, 0)); [p.box((x, -.08, z), (w, .015, h), c, r=0, rot=(0, r, 0), grad=0, var=0) for x, z, w, h, c, r in ((-.45, 1.05, .36, .44, 'white', .05), (.02, .92, .34, .3, 'yellow', -.06), (.45, 1.06, .34, .42, 'sky', .03), (.06, 1.24, .3, .2, 'pink', .04))]
@part
def mailbox(p): p.cyl((0, 0, 0), .05, .62, 'wood', n=8); p.box((0, 0, .74), (.24, .4, .26), 'red', r=.09, seg=3); p.box((.14, .02, .88), (.03, .05, .2), 'yellow', r=.01)
@part
def well(p): p.lathe([(.36, 0), (.52, 0), (.54, .5), (.4, .52), (.38, .1)], 'stone', n=16, var=.2); p.cyl((0, 0, .3), .38, .02, 'water', n=16, bev=0); [p.cyl((s * .47, 0, .4), .055, 1.0, 'wood', n=8) for s in (-1, 1)]; roof(p, .95, .8, 1.32, .38, 'coral', 'coral2', sag=.05, over=.12, tile=False, thick=.1); p.cyl((0, 0, 1.1), .05, .95, 'wood3', rot=(0, PI / 2, 0), n=8); p.tube([(0, 0, 1.1), (0, 0, .8)], .015, 'cream2'); p.cyl((0, 0, .62), .1, .18, 'wood3', r2=.13, n=10)
@part
def picnic(p): p.sheet(lambda u, v: ((u - .5) * 1.7, (v - .5) * 1.3, .03 + .02 * math.sin(u * 9 + v * 5)), 12, 6, 'red', thick=.03, stripes=('white', 6), grad=0); p.lathe([(0, 0), (.22, 0), (.28, .22), (.24, .22), (0, .1)], 'wood3', n=14, c=(.35, .2, .05)); p.torus((.35, .2, .27), .23, .025, 'wood', rot=(PI / 2, 0, 0), arc=.5); [p.ball((-.35 + i * .2, -.2 + .15 * (i % 2), .11), .08, c, sub=1) for i, c in enumerate(('red', 'green3', 'orange'))]; p.cyl((-.5, .25, .04), .17, .03, 'white', n=14); p.ball((-.5, .25, .1), .1, 'pink', sub=1)
@part
def parasol(p): p.tube([(0, 0, 0), (.12, 0, 1.75)], .035, 'white', n=7); p.sheet(lambda u, v: (lambda a, r: (.12 + r * math.cos(a), r * math.sin(a), 1.8 - .4 * v ** 1.5 + .06 * math.cos(a)))(u * 2 * PI, .02 + v * 1.0), 24, 4, 'blue', thick=.05, stripes=('white', 6), sway=.05); p.ball((.12, 0, 1.84), .06, 'gold')
@part
def towel(p): p.sheet(lambda u, v: ((u - .5) * .72, (v - .5) * 1.5, .035 + .015 * math.sin(v * 14)), 10, 8, 'yellow', thick=.03, stripes=('coral', 5), grad=0); p.cyl((0, .62, .1), .08, .55, 'white', rot=(0, PI / 2, 0), n=10)
@part
def castle(p): p.lathe([(0, .0), (.55, 0), (.5, .16), (0, .18)], 'sand', n=14); [(p.cyl((x, y, .1), .13, .35 + h, 'sand', r2=.1, n=10), p.cyl((x, y, .43 + h), .12, .09, 'sand', r2=.13, n=8, bev=.02)) for x, y, h in ((-.24, 0, 0), (.24, 0, 0), (0, .15, .18))]; p.tube([(0, .15, .7), (0, .15, .98)], .012, 'wood', n=4); p.box((.09, .15, .92), (.17, .01, .11), 'coral', r=0)
@part
def surf(p): [p.sheet(lambda u, v, x=x: (x + (u - .5) * .42 * math.sin(v * PI * .94 + .1) ** .5, .05 - v * .18, v * 1.75), 6, 9, c, thick=.06, grad=.05) for x, c in ((-.3, 'teal'), (.3, 'coral'))]; [p.box((x, -.07, .9), (.05, .05, 1.3), 'white', r=.02, rot=(.1, 0, 0)) for x in (-.3, .3)]
@part
def shell(p): [p.ball((.1 * math.sin(a), -.06 + .1 * math.cos(a) * .6, .05), .06, 'white' if i % 2 else 'pink', sub=1, sq=(.6, 1.5, .5), rot=(0, 0, -a)) for i, a in enumerate(np.linspace(-1, 1, 5))]
@part
def starfish(p): [p.tube([(0, 0, .035), (.14 * math.cos(a), .14 * math.sin(a), .02)], .05, 'orange', r2=.02, n=6) for a in np.arange(5) * 2 * PI / 5]
@part
def lily(p): p.cyl((0, 0, 0), .26, .03, 'leaf', n=14, bev=.01); p.cyl((.38, .16, 0), .18, .03, 'green', n=12, bev=.01); [p.ball((.05 + .07 * math.cos(a), .07 * math.sin(a), .09), .06, 'pink', sub=1, sq=(.7, .7, 1.2)) for a in np.arange(6) * PI / 3]; p.ball((.05, 0, .1), .04, 'yellow', sub=1)
@part
def laundry(p):
    for s in (-1, 1): p.cyl((s * 1.3, 0, 0), .06, 1.35, 'wood', n=8)
    f = lambda t: 1.3 - .16 * math.sin(t * PI); p.tube([((t - .5) * 2.6, 0, f(t)) for t in np.linspace(0, 1, 9)], .015, 'cream2', n=4)
    for t, w, h, c in ((.18, .4, .5, 'sky'), (.4, .34, .42, 'white'), (.6, .44, .55, 'coral'), (.82, .32, .4, 'yellow')): p.sheet(lambda u, v: ((t - .5) * 2.6 + (u - .5) * w, .05 * math.sin(u * 7 + v * 2), f(t) - v * h), 6, 5, c, thick=.03, grad=.05, sway=.3)
@part
def lights(p):
    for s in (-1, 1): p.cyl((s * 2, 0, 0), .06, 2.1, 'wood', n=8); p.ball((s * 2, 0, 2.14), .09, 'gold')
    f = lambda t: 2.05 - .5 * math.sin(t * PI); p.tube([((t - .5) * 4, 0, f(t)) for t in np.linspace(0, 1, 13)], .013, 'dark', n=4)
    for i in range(9): t = (i + .5) / 9; p.ball(((t - .5) * 4, 0, f(t) - .1), .08, ('warm', 'coral', 'sky', 'warm', 'pink')[i % 5], sub=1, glow=.95, grad=0, sway=.1)
@part
def bunting(p):
    for s in (-1, 1): p.cyl((s * 2, 0, 0), .06, 2.0, 'white', n=8); p.ball((s * 2, 0, 2.05), .09, 'coral')
    f = lambda t: 1.95 - .42 * math.sin(t * PI); p.tube([((t - .5) * 4, 0, f(t)) for t in np.linspace(0, 1, 13)], .013, 'white', n=4)
    for i in range(11): t = (i + .5) / 11; p.sheet(lambda u, v: ((t - .5) * 4 + (u - .5) * .28 * (1 - v), .02 * math.sin(v * 3 + i), f(t) - v * .34), 2, 3, ('coral', 'yellow', 'teal', 'blue', 'white')[i % 5], thick=.02, grad=0, sway=.35)
@part
def telescope(p): [p.tube([(0, 0, .75), (.35 * math.cos(a), .35 * math.sin(a), 0)], .035, 'wood', n=6) for a in (.5, 2.6, 4.7)]; p.cyl((0, 0, .95), .1, .7, 'blue2', r2=.14, rot=(-.9, 0, .5), n=12); p.ball((0, 0, .78), .08, 'gold')
@part
def boat(p):
    hull = lambda k, dz: (lambda u, v: (lambda a, b: (a * 1.05 * k, math.sin(b * PI / 2) * .48 * k * max(0, 1 - abs(a) ** 2.6) ** .5, dz + .42 - .4 * math.cos(b * PI / 2) + .16 * a * a))((u - .5) * 2, (v - .5) * 2)); p.sheet(hull(1, 0), 16, 8, 'coral', thick=.08); p.tube([hull(1.0, .02)(u, 0) for u in np.linspace(0.02, .98, 13)], .05, 'cream', n=6); p.tube([hull(1.0, .02)(u, 1) for u in np.linspace(0.02, .98, 13)], .05, 'cream', n=6); [p.box((x, 0, .3), (.18, .82, .06), 'wood3', r=.02) for x in (-.35, .35)]; [p.tube([(-.6, s * .1, .36), (.75, s * .3, .42)], .025, 'wood3', n=5) for s in (-1, 1)]
@part
def firewood(p): [p.cyl((0, (i % 3 - 1 + .5 * (j % 2)) * .24, .13 + j * .2), .12, .8, 'wood', rot=(0, PI / 2, 0), n=9, bev=.02) for j in range(3) for i in range(3 - j)]
@part
def hay(p): p.cyl((0, 0, .36), .36, .66, 'yellow', rot=(0, PI / 2, 0), n=16, bev=.06, var=.2); [p.torus((x, 0, .36), .365, .018, 'wood3', rot=(0, PI / 2, 0), n=16, m=4) for x in (-.17, .17)]
@part
def veg(p): p.box((0, 0, .06), (1.7, .5, .13), 'brown', r=.05, var=.2); [(p.ball((-.65 + i * .33, 0, .2), .14, ('leaf', 'orange', 'leaf', 'red', 'leaf')[i], sub=2, bump=.25), p.ball((-.65 + i * .33, .02, .3), .08, 'green', sub=1, bump=.4)) for i in range(5)]
@part
def pumpkin(p): [p.ball((.12 * math.cos(a), .12 * math.sin(a), .16), .16, 'orange', sub=2, sq=(1, 1, .9)) for a in np.arange(6) * PI / 3]; p.tube([(0, 0, .28), (.03, 0, .4)], .03, 'green2')
@part
def stone(p): p.cyl((0, 0, -.03), .3, .09, 'stone3', n=9, bev=.04, var=.1)
@part
def fountain(p): p.lathe([(.8, 0), (1.05, 0), (1.05, .36), (.98, .42), (.86, .4), (.84, .12), (0, .1)], 'stone3', n=26, var=.1); p.cyl((0, 0, .28), .86, .02, 'water', n=26, bev=0, glow=.2); p.lathe([(0, 0), (.2, 0), (.13, .5), (.42, .68), (.46, .78), (.38, .76), (0, .7)], 'stone3', n=20, c=(0, 0, .1)); p.cyl((0, 0, .82), .36, .02, 'water', n=18, bev=0, glow=.2)

@part
def candle(p): p.lathe([(0, 0), (.21, 0), (.25, .035), (.235, .06), (.15, .035), (0, .035)], 'gold', n=20); p.torus((.26, 0, .1), .07, .018, 'gold', rot=(PI / 2, 0, 0), n=14, m=6); p.lathe([(0, 0), (.095, 0), (.09, .3), (.075, .33), (.03, .315), (0, .31)], 'white', n=16, c=(0, 0, .03), glow=.25); [p.ball((.085 * math.cos(a), .085 * math.sin(a), .3 - h), .025, 'white', sub=1, sq=(1, 1, 2.6), glow=.25, grad=0) for a, h in ((3.6, .05), (4.9, .1), (5.9, .03))]; p.tube([(0, 0, .33), (.01, 0, .39)], .008, 'dark', n=5)
@part
def stoolT(p): stool_(p, 0, 0)
@part
def cloud(p): [p.ball((x, y, z), r, 'white', sub=3, bump=.12, grad=.1, var=.02) for x, y, z, r in ((0, 0, 0, 1.3), (-1.4, .1, -.25, .95), (1.45, 0, -.2, 1.0), (.6, .3, .45, .95), (-.6, -.2, .35, .9), (2.4, .1, -.45, .6), (-2.3, 0, -.45, .6))]
@part
def puff(p): p.ball((0, 0, 0), 1, 'white', sub=2, bump=.1, grad=.1, var=0)

if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []; parts = []
    for n, fn in K.items():
        p = Part(n); fn(p)
        for q in [p] + ([LEAF[n]] if n in LEAF else []): q.smooth_ao(rays=36, dist=1.4 if len(q.V) > 3000 else .7, ground=q is p); parts.append(q)
    from people import people; parts += people()
    export(parts, 'assets/v2/kit.bin'); print(sorted(((len(p.F), p.name) for p in parts), reverse=True)[:14])
