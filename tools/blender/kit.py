"""小岛零件库。运行: Blender -b --factory-startup -P tools/blender/kit.py
正面朝 -y，落在 z=0，1 单位约等于一个小人的身高。树、灌木、草、石板路不在这里，由 src/island/flora.js、pave.js 现长。"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
K = {}
LEAF = {}
C.update({k: hexc(v) for k, v in dict(rose='c9473c', rose3='f28a6e', straw='f3bf45', straw2='dc9a2e', straw3='ffdc7a', pine='2c8f7c', pine2='1f6b60', pine3='58bfa4', plum='8a5fce', plum2='6a45ac', plum3='b28cea', slate='5a7fc4', slate2='41619f', slate3='86a8e0', tang='e98a3c', tang2='cf6c2a', tang3='f7b061', brick='c4745a', brick2='a85a46', mossy='9aa86a', ink='3b2b4a', velvet='b83a44', ash='6d6460', marble='f4ece0', marble2='ddd0bf', night='26304f', ripe='d8372f', melon='3d8f45', melon2='a8d870', lemon='ffd94a').items()})
TEX.update(brick='stone', brick2='stone', mossy='moss', marble='stone', marble2='stone', ash='stone', velvet='cloth')
def part(fn): K[fn.__name__] = fn; return fn
def leaf(p): return LEAF.setdefault(p.name, Part(p.name + '.door'))
STONES = ('stone', 'stone3', 'stone2', 'stone', 'cream2')
# ============ 房子的零件 ============
def shingle(p, fn, nu, nv, cols, th=.03, u0=0, u1=1, v0=0, v1=1, seed=0, over=1.5, moss=.012, size=1.0):
    """在曲面 fn(u, v) 上错缝铺圆头瓦，v 从檐口到屋脊或反过来都行，自己认下坡。cols: (主色, 深, 浅)"""
    g = random.Random(seed + nu * 7 + nv); du, dv = (u1 - u0) / nu, (v1 - v0) / nv
    for j in range(nv):
        for i in range(nu + 1):
            u, v = u0 + du * (i + (.5 if j % 2 else 0)), v0 + dv * (j + .5); w = 1.0
            if u > u1 + 1e-6: continue
            if u - du / 2 < u0 - 1e-6: u, w = u0 + du * .27, .54
            elif u + du / 2 > u1 + 1e-6: u, w = u1 - du * .27, .54
            c = Vector(fn(u, v)); a = Vector(fn(min(1, u + .01), v)) - Vector(fn(max(0, u - .01), v)); b = Vector(fn(u, min(1, v + .01))) - Vector(fn(u, max(0, v - .01))); a *= du / (min(1, u + .01) - max(0, u - .01)); b *= dv / (min(1, v + .01) - max(0, v - .01)); n = a.cross(b).normalized(); n = n if n.z > -.02 else -n; d = b if b.z < 0 else -b
            t = g.random(); col = np.array(C['mossy' if g.random() < moss else cols[0] if t < .58 else cols[1] if t < .84 else cols[2]]) * g.uniform(.92, 1.08); d = d + a * g.uniform(-.05, .05)
            p.tile(c + n * (th + g.uniform(0, .014)), d, n, a.length * w * .97 * size, b.length * over, tuple(col))
def caps(p, pts, r, cols, seed=0):
    """屋脊上一节压一节的筒瓦。"""
    g = random.Random(seed); P = [Vector(q) for q in pts]
    for a, b in zip(P, P[1:]): d = b - a; p.rail([a - d * .08, a + d * .5, b + d * .06], r * 2 * g.uniform(.94, 1.06), r * 1.25, tuple(np.array(C[cols[g.random() < .35]]) * g.uniform(.94, 1.06)), tx='roof', edge=.6)
def bricks(p, x, z, y, n=5, seed=0, cols=('brick', 'brick2', 'tang2')):
    """灰泥掉了一块，露出里面的砖。"""
    g = random.Random(seed)
    for j in range(n):
        w = (n - abs(j - n / 2 + .5)) * .085 + g.uniform(-.03, .03); t = -w + (.06 if j % 2 else 0)
        while t < w: l = g.uniform(.11, .15); p.box((x + t + l / 2, y, z + j * .072), (l - .012, .05, .062), g.choice(cols), r=.014, seg=1, tone=.12, occ=False); t += l
def gate(p, x, y, z=0, w=.62, h=1.0, col='wood', frame='stone', lf=None, step=2, mat='velvet', strap='iron', seed=0, eye=True):
    """朝 -y 的拱门：石拱或木框、一块块门板、铁条、门环、门垫。lf 是能推开的门扇（原点在合页）。"""
    g = random.Random(seed); R = w / 2 + .09; zs = h - w / 2
    if frame == 'wood': p.rail([(x - R, y - .06, z)] + [(x + R * math.cos(a), y - .06, z + zs + R * math.sin(a)) for a in np.linspace(PI, 0, 13)] + [(x + R, y - .06, z)], .2, .15, 'wood2', up=(0, -1, 0))
    else:
        n = 7
        for i in range(n): a = PI * (i + .5) / n; big = i == n // 2; p.box((x + (R + .02 * big) * math.cos(a), y - .07, z + zs + (R + .03 * big) * math.sin(a)), (.17 + .05 * big, .22 + .05 * big, PI * R / n * .97), g.choice(('stone3', 'stone', 'cream2')), r=.035, rot=(0, -a, 0), tone=.09)
        for s in (-1, 1):
            t = 0; hh = zs / max(2, round(zs / .22))
            for k in range(max(2, round(zs / .22))): p.box((x + s * (R + .012 * (k % 2)), y - .07, z + t + hh / 2), (.17 + .05 * (k % 2), .22, hh - .012), g.choice(('stone3', 'stone', 'cream2')), r=.035, tone=.09); t += hh
    leafs = lf is not None; q, ox, oy, oz = (p, x, y, z) if not leafs else (lf, w / 2, .1, 0)
    p.sheet(lambda u, v: arch(u, v, x, y - .03, z, w, h), 14, 1, 'inside' if leafs else 'dark', thick=.03, grad=.6 if leafs else 0, var=0, glow=.5 if leafs else 0); N = 5
    for i in range(N): u0, u1 = i / N + .012, (i + 1) / N - .012; q.sheet(lambda u, v: arch(u0 + (u1 - u0) * u, v, ox, oy - .10 - .012 * (i % 2), oz, w, h), 3, 1, col, thick=.07, tx='wood', long=2, tone=.12, edge=.5)
    for k in (.2, .58): q.box((ox - w * .03, oy - .155, oz + h * k), (w * .9, .025, .075), strap, r=.012); [q.ball((ox + d * w, oy - .17, oz + h * k), .02, 'gold' if strap == 'gold' else 'ash', sub=1, occ=False) for d in (-.38, -.12, .14, .34)]
    q.torus((ox + w * .3, oy - .185, oz + h * .40), .055, .013, 'gold', n=12, m=5, rot=(PI / 2 - .2, 0, 0)); q.ball((ox + w * .3, oy - .165, oz + h * .455), .026, 'gold', sub=1)
    if eye: q.torus((ox, oy - .145, oz + h * .76), .085, .022, strap, n=12, m=5, rot=(PI / 2, 0, 0)); q.cyl((ox, oy - .135, oz + h * .76), .08, .02, 'warm', n=10, bev=0, rot=(PI / 2, 0, 0), glow=1)
    for k in range(step): p.box((x + g.uniform(-.02, .02), y - .26 - .16 * k, z + .05 - .055 * k), (w + .42 + .22 * k, .34, .10), 'stone3' if k else 'cream2', r=.035, tone=.08)
    if mat: p.sheet(lambda u, v: (x + (u - .5) * w * .92, y - .60 - v * .30, .055 + .008 * math.sin(u * 9)), 6, 3, mat, thick=.03, tx='cloth', grad=0); [p.sheet(lambda u, v, e=e: (x + (u - .5) * w * .92, y - .60 - (.05 + e * .74) * .30 - v * .025, .074 + .008 * math.sin(u * 9)), 6, 1, 'straw3', thick=.012, grad=0) for e in (.03, .95)]
def pane(p, x, y, z, w=.4, h=.5, frame='wood', shut=None, box=None, rot=0, square=False, curtain='white', sill='wood', seed=0, key=False, open_=.35):
    """窗：木框、窗格、窗帘、窗台，可带百叶和花箱。"""
    g = random.Random(seed); t = Part('w'); ar = (lambda u, v, y, w, h, z=0: ((u - .5) * w, y, z + v * h)) if square else (lambda u, v, y, w, h, z=0: arch(u, v, 0, y, z, w, h)); n = 1 if square else 12
    t.sheet(lambda u, v: ar(u, v, -.03, w, h), n, 3, 'warm', thick=.02, glow=1, grad=.5, var=.12)
    if curtain:
        for s in (-1, 1): t.sheet(lambda u, v: (s * (w * .5 - u * w * (.40 - .22 * v)), -.05 - .012 * math.sin(u * 14), h * (.92 if square else .82) * (1 - v * .72)), 5, 4, curtain, thick=.012, glow=.45, grad=0, var=.05)
    R = w / 2; pts = [(-R, -.07, 0), (-R, -.07, h), (R, -.07, h), (R, -.07, 0)] if square else [(-R, -.07, 0), (-R, -.07, (h - R) * .5)] + [(R * math.cos(a), -.07, h - R + R * math.sin(a)) for a in np.linspace(PI, 0, 11)] + [(R, -.07, (h - R) * .5), (R, -.07, 0)]
    if square: [t.beam(a, b, .075, .1, frame) for a, b in zip(pts, pts[1:])]
    else: t.rail(pts, .1, .075, frame, up=(0, -1, 0))
    t.box((0, -.075, h * .5), (.03, .035, h * .96), frame, r=.01, seg=1); t.box((0, -.075, h * .45), (w, .035, .03), frame, r=.01, seg=1); t.box((0, -.11, -.03), (w + .2, .2, .07), sill, r=.022)
    if key: t.box((0, -.1, h + .06), (.14, .14, .16), 'stone3', r=.03, taper=1.25)
    if shut:
        for s in (-1, 1):
            q = Part('s'); sw = w * .56
            for k in range(3): q.box(((k + .5) * sw / 3, 0, h * .46), (sw / 3 - .008, .035, h * (.92 - .05 * ((k * s) % 3 == (2 if s > 0 else 1)))), shut, r=.012, seg=1, tx='wood', long=2, tone=.12)
            for k in (.18, .74): q.box((sw / 2, -.028, h * k), (sw * .9, .025, .05), shut, r=.01, seg=1, tx='wood', tone=.05); q.ball((sw * .25, -.045, h * k), .012, 'gold', sub=1, occ=False)
            t.put(q if s > 0 else mirror(q), (s * (R + .045), -.05, 0), rot=-s * open_)
    if box:
        t.box((0, -.24, -.10), (w + .22, .19, .15), 'wood3', r=.02); [t.box((sx * (w * .5 + .02), -.24, -.10), (.04, .21, .17), 'wood', r=.012, seg=1) for sx in (-1, 1)]; k = 4; t.leaves([((i - (k - 1) / 2) * (w + .1) / k, -.25, .0 + .02 * (i % 2), .095) for i in range(k)], 'ivy', size=.09, dens=.55, seed=seed)
        for i in range(8): t.flower(((i - 3.5) * (w + .16) / 8, -.27 - .05 * (i % 2) + g.uniform(-.02, .02), .085 + g.uniform(-.03, .035)), (g.uniform(-.3, .3), -.7, .8), .055, box[i % len(box)], seed=i)
        t.ivy(lambda u, v: (((u - .5) * (w + .2), -.345, -.03 - v * .2 * abs(math.sin(u * 9))), (0, -1, 0)), 12, size=.075, seed=seed + 3)
    return p.put(t, (x, y, z), rot)
def mirror(q):
    for i, v in enumerate(q.V): v.x = -v.x
    for n in q.NX.values(): n.x = -n.x
    q.F = [f[::-1] for f in q.F]; return q
def chimney(p, x, y, z, h=.9, r=.2, seed=0, lean=0):
    g = random.Random(seed); n = max(3, round(h / .19)); hh = h / n; p.box((x + lean * .5, y, z + h / 2), (r * 1.7, r * 1.7, h), 'ash', r=.02)
    for i in range(n):
        o = lean * (i + .5) / n; k = r * (1.02 - .06 * i / n)
        for s, (dx, dy) in enumerate(((0, -1), (0, 1), (1, 0), (-1, 0))):
            sp = g.uniform(-.3, .3) * r; 
            for a, b in ((-r, sp), (sp, r)): l = b - a; m = (a + b) / 2; p.box((x + o + (dx * k if dx else m), y + (dy * k if dy else m), z + (i + .5) * hh), ((.08 if dx else l - .012), (.08 if dy else l - .012), hh - .014), g.choice(STONES), r=.025, seg=1, tone=.1)
    o = lean; p.box((x + o, y, z + h + .04), (r * 2.6, r * 2.6, .11), 'stone3', r=.035); p.box((x + o, y, z + h + .12), (r * 2.1, r * 2.1, .07), 'stone2', r=.025); p.cyl((x + o, y, z + h + .13), r * .58, .16, 'brick', r2=r * .66, n=10, bev=.02); p.cyl((x + o, y, z + h + .285), r * .5, .02, 'dark', n=10, bev=0)
def lantern(p, x, y, z, s=1, hang=.0, col='iron'):
    """小提灯：铁框、暖玻璃、尖顶。z 是灯底。"""
    p.cyl((x, y, z), .075 * s, .025 * s, col, n=8, bev=.006); p.cyl((x, y, z + .02 * s), .055 * s, .14 * s, 'warm', r2=.068 * s, n=8, bev=0, glow=1); [p.tube([(x + .06 * s * math.cos(a), y + .06 * s * math.sin(a), z + .02 * s), (x + .075 * s * math.cos(a), y + .075 * s * math.sin(a), z + .17 * s)], .008 * s, col, n=4) for a in np.arange(4) * PI / 2 + .78]; p.lathe([(.10 * s, 0), (.06 * s, .05 * s), (.015 * s, .09 * s), (0, .10 * s)], col, n=8, c=(x, y, z + .165 * s), edge=.3); p.torus((x, y, z + .285 * s), .022 * s, .007 * s, col, n=8, m=4, rot=(PI / 2, 0, 0))
    if hang: p.tube([(x, y, z + .30 * s), (x, y, z + .30 * s + hang)], .007, 'dark', n=4)
def bracket(p, x, y, z, l=.3, dy=-1, dx=0, s=1):
    """墙上伸出来的铁钩，挂一盏灯。"""
    p.tube([(x, y, z), (x + dx * l * .5, y + dy * l * .5, z + .07), (x + dx * l, y + dy * l, z + .02)], .015, 'iron', n=5); p.tube([(x, y, z - .16), (x + dx * l * .5, y + dy * l * .5, z + .03)], .011, 'iron', n=5); lantern(p, x + dx * l, y + dy * l, z - .30 * s, s)
def barrel_(p, x, y, z, s=1, rot=(0, 0, 0), top=None, n=12):
    """木桶：一条条桶板，三道铁箍。"""
    q = Part('b'); prof = [(.205, 0), (.25, .10), (.272, .25), (.25, .40), (.205, .5)]
    for i in range(n):
        a0, a1 = i * 2 * PI / n + .02, (i + 1) * 2 * PI / n - .02; q.sheet(lambda u, v: (lambda k, a: (lambda r: (r * math.cos(a), r * math.sin(a), v * .5))(np.interp(v, [0, .2, .5, .8, 1], [r for r, _ in prof])))(u, a0 + (a1 - a0) * u), 1, 4, 'wood3' if i % 3 else 'wood', thick=.035, tx='wood', long=2, tone=.12, edge=.3)
    q.cyl((0, 0, .44), .2, .025, top or 'wood3', n=14, bev=0); q.cyl((0, 0, .02), .2, .02, 'wood2', n=12, bev=0)
    for z_, r in ((.075, .246), (.17, .272), (.33, .272), (.425, .246)): q.lathe([(r - .012, -.022), (r + .014, -.02), (r + .014, .02), (r - .012, .022)], 'iron', n=16, c=(0, 0, z_), edge=.3)
    M = eul(rot); q.V = [M @ v for v in q.V]; return p.put(q, (x, y, z), 0, s)
def stool_(p, x, y, s=1): p.cyl((x, y, .33 * s), .2 * s, .07 * s, 'wood3', n=14, bev=.02, tone=.1); p.torus((x, y, .15 * s), .145 * s, .014 * s, 'wood', n=12, m=5); [p.tube([(x + .12 * math.cos(a) * s, y + .12 * math.sin(a) * s, .35 * s), (x + .17 * math.cos(a) * s, y + .17 * math.sin(a) * s, 0)], .03 * s, 'wood2', n=6) for a in (.5, 2.1, 3.6, 5.2)]
def fruit(p, x, y, z, k, r=.09, g=random):
    """水果：红苹果、柠檬、青柠、李子、草莓、橙、香蕉、卷心菜。"""
    if k == 'banana':
        for i in range(3): p.tube([(x + (i - 1) * r * .5 + r * .9 * math.sin(a), y - r * .2 * i, z - r * .4 + r * .9 * (1 - math.cos(a))) for a in np.linspace(-1.1, 1.1, 6)], r * .30, 'lemon', n=6, edge=.3)
        return
    if k == 'berry': p.lathe([(0, -r * 1.05), (r * .45, -r * .7), (r * .86, 0), (r * .8, r * .45), (r * .3, r * .7), (0, r * .7)], 'ripe', n=9, c=(x, y, z)); [p.leaf((x, y, z + r * .68), (math.cos(a), math.sin(a), .25), (0, 0, 1), r * .8, r * .45, C['green2'], C['green3']) for a in np.arange(5) * 1.257]; return
    if k == 'cabbage': p.ball((x, y, z), r, 'lime', sub=2, bump=.2); [p.leaf((x + .5 * r * math.cos(a), y + .5 * r * math.sin(a), z - r * .3), (math.cos(a) * .5, math.sin(a) * .5, 1), (math.cos(a), math.sin(a), .1), r * 1.7, r * 1.6, C['green'], C['lime']) for a in np.arange(5) * 1.257]; return
    c, sq = dict(apple=('ripe', (1, 1, .92)), lemon=('lemon', (1.25, .95, .95)), lime=('green3', (1.12, .95, .95)), plum=('purple2', (1, 1, 1.05)), orange=('orange', (1, 1, .95)), tomato=('red', (1.08, 1.08, .85)), melon=('melon', (1.25, 1, 1)))[k]; p.ball((x, y, z), r * g.uniform(.94, 1.08), c, sub=1 if r < .07 else 2, sq=sq, rot=(0, 0, g.uniform(0, 3)), tone=.10, tx='none')
    if k in ('apple', 'plum'): p.tube([(x, y, z + r * .7), (x + .01, y, z + r * 1.25)], .008, 'brown', n=4); p.leaf((x, y, z + r), (1, .3, .4), (0, 0, 1), r * .8, r * .45, C['green2'], C['green3'])
    if k == 'tomato': [p.leaf((x, y, z + r * .78), (math.cos(a), math.sin(a), .1), (0, 0, 1), r * .55, r * .25, C['green2'], C['green3']) for a in np.arange(5) * 1.257]
def crate(p, x, y, z, s, a, b, seed=0, tilt=0):
    """木条箱，露着缝，装满水果。"""
    q = Part('c'); g = random.Random(seed); q.box((0, 0, s * .2), (s * .92, s * .72, s * .36), 'inside', r=.01)
    for i in range(3):
        zz = s * (.08 + i * .15); [q.box((0, e * s * .4, zz), (s * 1.02, .028, s * .12), 'honey' if (i + (e > 0)) % 2 else 'wood3', r=.01, seg=1, tone=.14) for e in (-1, 1)]; [q.box((e * s * .5, 0, zz), (.028, s * .8, s * .12), 'wood3', r=.01, seg=1, tone=.14) for e in (-1, 1)]
    for e in (-1, 1):
        for f in (-1, 1): q.box((e * s * .485, f * s * .385, s * .24), (.05, .05, s * .5), 'wood', r=.012, seg=1); q.ball((e * s * .485, f * s * .42, s * .38), .012, 'dark', sub=1, occ=False)
    n = 0
    for j in range(3):
        for i in range(4): fruit(q, (i - 1.5) * s * .23 + g.uniform(-.02, .02), (j - 1) * s * .22, s * .43 + g.uniform(0, .04) + (.05 if j == 2 else 0), a if g.random() < .7 else b, s * .135, g); n += 1
    if tilt: M = eul((tilt, 0, 0)); q.V = [M @ v for v in q.V]; [n_.rotate(M) for n_ in q.NX.values()]
    p.put(q, (x, y, z + (.14 * s if tilt else 0)))
def pot(p, x, y, z, r, cols, pal='green', h=1.0, col='brick', seed=0, kind='pot'):
    """一盆花。"""
    if kind == 'pot': p.lathe([(0, 0), (r * .62, 0), (r * .92, r * h), (r * 1.06, r * h), (r * 1.06, r * h * 1.18), (r * .9, r * h * 1.18), (r * .85, r * h), (0, r * h * .98)], col, n=14, c=(x, y, z), tx='stone', edge=.4)
    p.leaves([(x, y, z + r * h * 1.25, r * .85), (x + r * .5, y - r * .2, z + r * h * 1.1, r * .6), (x - r * .5, y - .1 * r, z + r * h * 1.12, r * .6)], pal, size=r * .55, dens=.8, flowers=cols, fsize=r * .32, seed=seed)
def flowers(p, x, y, r, n, cols, z=0, seed=1, size=.085, pal='ivy'):
    p.leaves([(x, y, z + r * .22, r * .62), (x - r * .55, y + .02, z + r * .12, r * .48), (x + r * .55, y - .02, z + r * .14, r * .5)], pal, size=.12, dens=.8, flowers=cols, fsize=.058, seed=seed)
def mug(p, x, y, z, s=1): p.cyl((x, y, z), .14 * s, .25 * s, 'gold', r2=.15 * s, n=12, bev=.02, tx='none'); [p.torus((x, y, z + k * s), .148 * s, .013 * s, 'straw2', n=12, m=4) for k in (.05, .2)]; p.torus((x + .18 * s, y, z + .13 * s), .075 * s, .026 * s, 'straw2', n=10, m=5, rot=(PI / 2, 0, 0)); [p.ball((x + dx * s, y + dy * s, z + (.27 + dz) * s), r * s, 'white', sub=2, grad=0) for dx, dy, dz, r in ((-.09, 0, 0, .075), (.08, .02, 0, .08), (0, -.05, .03, .08), (-.01, .06, .045, .075), (.13, -.07, -.05, .045))]
SUIT = dict(diamond=[(0, 1), (.72, 0), (0, -1), (-.72, 0)], heart=[(0, -1), (.55, -.45), (.95, .1), (.92, .55), (.55, .85), (.2, .75), (0, .45), (-.2, .75), (-.55, .85), (-.92, .55), (-.95, .1), (-.55, -.45)],
    spade=[(0, 1), (.45, .5), (.92, .0), (.9, -.42), (.5, -.62), (.14, -.4), (.14, -.6), (.34, -1), (-.34, -1), (-.14, -.6), (-.14, -.4), (-.5, -.62), (-.9, -.42), (-.92, .0), (-.45, .5)],
    club=[(.0, 1), (.32, .88), (.42, .58), (.26, .28), (.62, .32), (.92, .04), (.86, -.34), (.5, -.5), (.14, -.32), (.14, -.6), (.34, -1), (-.34, -1), (-.14, -.6), (-.14, -.32), (-.5, -.5), (-.86, -.34), (-.92, .04), (-.62, .32), (-.26, .28), (-.42, .58), (-.32, .88)])
def plate(p, x, y, z, r, shape, col, th=.05, rot=0, **k):
    """朝 -y 的厚牌子，按外形挤出、倒角。shape 是 SUIT 的名字或点列。"""
    P = SUIT.get(shape, shape) if isinstance(shape, str) else shape; bm = bmesh.new(); f = bm.faces.new([bm.verts.new((a * r, 0, b * r)) for a, b in P]); e = bmesh.ops.extrude_face_region(bm, geom=[f])['geom']; bmesh.ops.translate(bm, verts=[v for v in e if isinstance(v, bmesh.types.BMVert)], vec=(0, -th, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.bevel(bm, geom=[q for q in bm.edges if all(abs(v.co.y + th) < 1e-4 for v in q.verts)], offset=min(.02, th * .4), segments=1, affect='EDGES'); k.setdefault('edge', .5); return p.add(bm, col, mat=Matrix.Translation((x, y, z)) @ Matrix.Rotation(rot, 4, 'Z'), **k)

# ============ 五座地标 ============
@part
def tavern(p):
    """大话酒馆：红瓦大波浪屋顶、木骨墙、墙边一只大酒桶、铁架挂着啤酒杯招牌。"""
    g = random.Random(4); X, Y = 1.86, 1.16
    p.box((0, 0, .98), (3.68, 2.28, 1.56), 'cream', r=.05); p.sheet(lambda u, v: (lambda a: (a * 1.85, -1.15, 1.6 + v * 1.30 * (1 - abs(a) ** 1.5)))((u - .5) * 2), 22, 4, 'cream', thick=.08)
    for z, h, s in ((0, .24, 1), (.23, .19, 2)): p.course((-X - .06, -Y - .04), (-.52, -Y - .04), z, h, .2, STONES, s); p.course((.52, -Y - .04), (X + .06, -Y - .04), z, h, .2, STONES, s + 5); p.course((X + .06, -Y), (X + .06, Y), z, h, .2, STONES, s + 9); p.course((-X - .06, Y), (-X - .06, -Y), z, h, .2, STONES, s + 13)
    for x in (-1.80, -.60, .60, 1.80): p.beam((x, -Y - .05, .40), (x + g.uniform(-.02, .02), -Y - .05, 1.66), .17, .17, pegs=True)
    for x in (-1.80, 1.80): p.beam((x, Y, .1), (x, Y, 1.8), .18); p.beam((x, -1.1, 1.62), (x, 1.1, 1.62), .16); p.beam((x, 0, .4), (x, 0, 1.6), .14); p.beam((x, -1.0, .5), (x, -.1, 1.5), .11)
    p.beam((-1.98, -Y - .07, 1.70), (1.98, -Y - .07, 1.70), .20, .22, 'wood2', r=.04); [p.box((x, -Y - .22, 1.70), (.12, .16, .13), 'wood', r=.025, tone=.1) for x in np.linspace(-1.6, 1.6, 7)]
    for s in (-1, 1): p.rail([(s * 1.42, -1.21, 1.82), (s * 1.12, -1.22, 2.0), (s * .82, -1.22, 2.26), (s * .62, -1.22, 2.58)], .12, .12, 'wood', up=(0, -1, 0)); p.beam((s * .42, -1.21, 1.8), (s * .42, -1.21, 2.72), .13, .1, pegs=True); p.beam((s * .66, -1.2, 1.80), (s * 1.02, -1.2, 2.14), .09, .08)
    p.beam((-.42, -1.21, 2.66), (.42, -1.21, 2.66), .11, .1); bricks(p, 1.02, .52, -1.155, 5, 3); bricks(p, -1.56, 1.28, -1.155, 4, 7); bricks(p, 1.42, 1.92, -1.19, 3, 9)
    gate(p, 0, -1.16, .12, .78, 1.12, 'wood', 'stone', leaf(p), seed=2); pane(p, -1.2, -1.17, .72, .46, .56, shut='pine', box=['red', 'white', 'coral'], seed=1); pane(p, 1.2, -1.17, .72, .46, .56, shut='pine', box=['red', 'pink', 'white'], seed=2); pane(p, 0, -1.2, 1.94, .44, .52, box=['yellow', 'white'], seed=3)
    def r(u, v): a = (u - .5) * 2; b = (v - .5) * 2; ridge = 1.62 + 1.5 * (1 - abs(a) ** 1.7) + .30 * abs(a) ** 5; return (a * 2.35, b * 1.78, ridge - .5 * abs(b) ** 2.2 + .15 * abs(b) ** 6)
    p.sheet(r, 24, 14, 'wood2', thick=.16, grad=.1, tx='wood'); shingle(p, r, 17, 7, ('coral', 'rose', 'rose3'), .10, v0=0, v1=.5, seed=1); shingle(p, r, 17, 7, ('coral', 'rose', 'rose3'), .10, v0=.5, v1=1, seed=2)
    caps(p, [Vector(r(u, .5)) + Vector((0, 0, .15)) for u in np.linspace(0, 1, 17)], .11, ('rose', 'coral'), 3)
    for v in (.012, .988): p.rail([Vector(r(u, v)) + Vector((0, 0, -.02)) for u in np.linspace(0, 1, 25)], .07, .17, 'wood', edge=.6)
    for u in (0, 1): p.rail([Vector(r(u, v)) + Vector(((-.02 if u else .02), 0, .03)) for v in np.linspace(0, 1, 13)], .09, .20, 'wood', edge=.6)
    for u, v in ((.18, .10), (.36, .03), (.86, .06)): c = Vector(r(u, v)); p.leaves([(c.x, c.y, c.z + .10, .10), (c.x + .12, c.y + .03, c.z + .09, .07)], 'lime', size=.07, dens=.7, seed=int(u * 50))
    chimney(p, 1.22, .5, 2.15, 1.12, .23, 5, lean=.05)
    # 招牌：柱子、铁花架、圆木盾上的啤酒杯
    p.beam((2.42, -1.3, 0), (2.40, -1.3, 2.36), .17, r=.04); p.block((2.42, -1.3, .08), (.36, .36, .18), g=g); p.beam((2.20, -1.3, 2.18), (3.20, -1.3, 2.22), .12); p.beam((2.46, -1.3, 1.78), (2.84, -1.3, 2.14), .08); p.ball((2.40, -1.3, 2.42), .10, 'gold', sub=2)
    for x in (2.66, 3.06): [p.torus((x, -1.3, 2.10 - k * .055), .028, .009, 'iron', n=8, m=4, rot=(PI / 2 if k % 2 else 0, PI / 2 if not k % 2 else 0, 0)) for k in range(3)]
    p.cyl((2.86, -1.3, 1.58), .37, .09, 'wood3', rot=(PI / 2, 0, 0), n=20, bev=.02); p.torus((2.86, -1.34, 1.58), .35, .035, 'iron', n=20, m=6, rot=(PI / 2, 0, 0)); [p.ball((2.86 + .35 * math.cos(a), -1.375, 1.58 + .35 * math.sin(a)), .02, 'gold', sub=1) for a in np.arange(8) * PI / 4]; mug(p, 2.82, -1.40, 1.42, 1.15)
    # 侧墙边的大酒桶和木杯
    barrel_(p, -2.42, -.20, .46, 1.6, (PI / 2, 0, 0), top='wood'); p.box((-2.42, -.32, .06), (.86, .14, .14), 'wood2', r=.03); p.box((-2.42, -.88, .06), (.86, .14, .14), 'wood2', r=.03); p.cyl((-2.42, -1.05, .30), .03, .16, 'gold', rot=(PI / 2, 0, 0), n=8, bev=.008); p.tube([(-2.42, -1.10, .30), (-2.42, -1.10, .38)], .018, 'gold', n=6)
    for x, y, s in ((-1.02, -1.66, .92), (1.08, -1.66, .84)): barrel_(p, x, y, 0, s)
    mug(p, 1.08, -1.66, .42, .62); mug(p, -1.10, -1.72, .46, .55); lantern(p, -.96, -1.60, .46, .9)
    bracket(p, -.70, -1.25, 1.52, .24); bracket(p, .70, -1.25, 1.52, .24)
    flowers(p, -1.92, -1.52, .36, 9, ['red', 'coral', 'white'], seed=2); flowers(p, 1.86, -1.52, .34, 9, ['red', 'pink'], seed=5); pot(p, 1.55, -1.72, 0, .15, ['yellow', 'white'], seed=8)
    p.ivy(lambda u, v: ((-1.86 + u * .62 * (1 - v * .55), -1.25, .25 + v * 1.35), (0, -1, .1)), 70, seed=4, keep=lambda u, v: u < .75 - .3 * v + .25 * math.sin(v * 9)); p.ivy(lambda u, v: ((-1.93, -1.1 + u * 1.5, .25 + v * 1.4), (-1, 0, .1)), 60, seed=5, keep=lambda u, v: v < .9 - u * .8)
    p.meta = dict(door=[0, -1.26, .12, .78, 1.12, 'wood'], smoke=[1.27, .5, 3.6], sign=[0, 0, 3.7], box=[-2.463, 3.17, -1.78, 1.893])
@part
def bazaar(p):
    """德国心脏病：水果集市。黄瓦、钟楼里一口大铜钟、条纹棚、满地水果，屋脊上一颗大草莓。"""
    g = random.Random(6); p.box((0, .15, .95), (3.56, 2.04, 1.5), 'cream', r=.05)
    for z, h, s in ((0, .2, 1), (.19, .16, 2)): p.course((-1.86, -.92), (-.48, -.92), z, h, .2, STONES, s); p.course((.48, -.92), (1.86, -.92), z, h, .2, STONES, s + 4); p.course((1.86, -.9), (1.86, 1.2), z, h, .2, STONES, s + 8); p.course((-1.86, 1.2), (-1.86, -.9), z, h, .2, STONES, s + 11)
    for x in (-1.76, 1.76):
        for k in range(6): p.box((x, -.92, .34 + k * .24), (.34 + .06 * (k % 2), .32 + .06 * (k % 2), .225), g.choice(('stone3', 'cream2', 'stone')), r=.04, tone=.08)
    p.beam((-1.95, -.98, 1.70), (1.95, -.98, 1.70), .17, .18, 'wood', r=.03); [p.box((x, -1.12, 1.70), (.1, .16, .11), 'wood2', r=.02, tone=.1) for x in np.linspace(-1.7, 1.7, 9)]
    f = lambda u, v: (lambda a, t: ((u - .5) * 4.3, a * 1.45, 1.70 + .80 * (1 - t ** 1.35) - .10 * (2 * abs(u - .5)) ** 2 + .17 * t ** 4))((v - .5) * 2, abs(v - .5) * 2)
    p.sheet(f, 14, 14, 'wood2', thick=.13, tx='wood'); shingle(p, f, 15, 6, ('straw', 'straw2', 'straw3'), .085, v1=.5, seed=3); shingle(p, f, 15, 6, ('straw', 'straw2', 'straw3'), .085, v0=.5, seed=4); caps(p, [Vector(f(u, .5)) + Vector((0, 0, .13)) for u in np.linspace(0, 1, 14)], .10, ('straw2', 'straw'), 5)
    p.rail([Vector(f(u, .01)) for u in np.linspace(0, 1, 12)], .06, .15, 'wood', edge=.6); [p.rail([Vector(f(u, v)) + Vector((0, 0, .02)) for v in np.linspace(0, 1, 13)], .09, .18, 'wood', edge=.6) for u in (0, 1)]
    p.sheet(lambda u, v: (lambda a: (a * .78, -1.42 + v * .95, 1.66 + .56 * math.sqrt(max(0, 1 - a * a * .96))))((u - .5) * 2), 14, 3, 'wood2', thick=.10, tx='wood'); shingle(p, lambda u, v: (lambda a: (a * .80, -1.44 + v * .95, 1.66 + .58 * math.sqrt(max(0, 1 - a * a * .96))))(-math.cos(u * PI) * .98), 7, 3, ('straw', 'straw2', 'straw3'), .06, seed=8, over=1.35)
    plate(p, 0, -1.42, 1.86, .27, [(math.cos(a), math.sin(a)) for a in np.linspace(0, 2 * PI, 16, endpoint=False)], 'wood3', .06); fruit(p, 0, -1.54, 1.87, 'berry', .17)
    gate(p, 0, -.92, .1, .74, 1.1, 'green2', 'stone', leaf(p), mat='tang', seed=4)
    for sx in (-1, 1):   # 条纹棚：布有褶、有荷叶边、撑杆和铁钩
        aw = lambda u, v: (sx * 1.20 + (u - .5) * 1.42, -.98 - v * .92, 1.55 - v * .46 - .035 * math.sin(v * PI) - .012 * math.cos(u * 6 * 2 * PI) * v); p.sheet(aw, 24, 6, 'teal', thick=.035, stripes=('straw3', 6), tx='cloth', sway=.02)
        for i in range(6): p.sheet(lambda u, v: (sx * 1.20 + (i - 2.5 + (u - .5) * .96) * .2367, -1.905 - .012 * math.sin(v * 3), 1.085 - v * .17 * math.sqrt(max(0, 1 - (2 * u - 1) ** 2 * .92))), 6, 2, 'teal' if i % 2 == 0 else 'straw3', thick=.025, tx='cloth', grad=0, sway=.06)
        p.beam((sx * 1.20 - .74, -1.89, 1.10), (sx * 1.20 + .74, -1.89, 1.10), .05, col='wood2'); [p.beam((sx * 1.20 + e * .68, -1.86, 0), (sx * 1.20 + e * .68, -1.88, 1.12), .07, col='wood') for e in (-1, 1)]
        p.box((sx * 1.18, -1.30, .20), (1.30, .74, .05), 'wood3', r=.012); [p.box((sx * 1.18 + e * .58, -1.30, .09), (.09, .66, .18), 'wood', r=.02) for e in (-1, 1)]
        for k, (dx, a, b) in enumerate(((-.34, 'orange', 'lemon'), (.34, 'berry', 'apple')) if sx < 0 else ((-.34, 'lime', 'cabbage'), (.34, 'plum', 'plum'))): crate(p, sx * 1.18 + dx, -1.40, .20, .62, a, b, seed=k + (sx > 0) * 7, tilt=.26)
        for k, (dx, a) in enumerate(((-.40, 'tomato'), (.05, 'banana'), (.42, 'lemon')) if sx < 0 else ((-.42, 'apple'), (0, 'cabbage'), (.40, 'orange'))): [fruit(p, sx * 1.18 + dx + .10 * (i % 2) - .05, -1.06 + .02 * i, .50 + .08 * (i // 2), a, .075, g) for i in range(3 if a != 'banana' else 1)]
        p.tube([(sx * 1.20, -1.5, 1.34), (sx * 1.20, -1.5, 1.20)], .008, 'dark', n=4); [fruit(p, sx * 1.20 + .02 * math.cos(i * 2), -1.5 + .03 * math.sin(i * 2), 1.18 - .055 * i, 'plum' if sx > 0 else 'tomato', .04, g) for i in range(4)]
        p.box((sx * 1.18, -1.72, .30), (.26, .02, .16), 'dark', r=.01, rot=(-.2, 0, .05), tx='none'); p.box((sx * 1.18, -1.725, .30), (.22, .02, .12), 'white', r=.005, rot=(-.2, 0, .05), tx='none')
    # 钟楼
    for x in (-.44, .44):
        for k in range(5): p.box((x, .1, 2.44 + k * .215), (.25 + .04 * (k % 2), .50 + .04 * (k % 2), .20), g.choice(('stone3', 'cream2', 'marble')), r=.04, tone=.07)
    p.box((0, .1, 2.30), (1.36, .82, .20), 'stone3', r=.05); p.box((0, .1, 3.50), (1.24, .70, .12), 'wood', r=.03); rf = lambda u, v: (lambda a: (a * .86, -.42 + v * 1.04, 3.44 + .46 * math.cos(a * 1.45)))((u - .5) * 2)
    p.sheet(rf, 12, 3, 'wood2', thick=.10, tx='wood'); shingle(p, rf, 9, 4, ('straw', 'straw2', 'straw3'), .065, seed=9, over=1.35); p.box((0, .1, 3.98), (.24, .24, .14), 'stone3', r=.04)
    p.lathe([(0, .52), (.10, .50), (.16, .36), (.19, .18), (.25, .05), (.31, 0), (.30, -.04), (.24, -.03), (.16, .12), (0, .2)], 'gold', n=20, c=(0, .1, 2.80), edge=.3); p.torus((0, .1, 2.86), .245, .014, 'straw2', n=20, m=5); p.ball((0, .1, 2.74), .075, 'tang2', sub=2, tx='metal'); p.beam((-.36, .1, 3.36), (.36, .1, 3.36), .08); p.tube([(0, -.02, 2.74), (.02, -.30, 2.45), (.05, -.42, 2.38)], .012, 'cream2', n=5)
    fruit(p, 0, .1, 4.26, 'berry', .26)   # 屋顶的大草莓
    for i in range(26): a = g.uniform(0, 6.28); z = g.uniform(-.75, .6); rr = .26 * (.9 if z > 0 else .9 + z * .55); p.ball((rr * math.cos(a), .1 + rr * math.sin(a), 4.26 + .26 * z), .014, 'straw3', sub=1, sq=(1, 1, 1.5), occ=False, tx='none')
    pane(p, -1.18, -.90, .72, .5, .5, square=True, curtain=None, sill='wood3') ; pane(p, 1.18, -.90, .72, .5, .5, square=True, curtain=None, sill='wood3')
    # 地上：西瓜堆、篮子、小黑板
    for x, y, z in ((-2.12, -1.25, .15), (-2.28, -1.52, .14), (-2.02, -1.60, .14), (-2.14, -1.44, .36)): p.ball((x, y, z), .16, 'melon', sub=2, sq=(1.2, 1, 1), rot=(0, 0, x * 7), tx='none'); [p.torus((x, y, z), .163, .010, 'melon2', n=12, m=4, rot=(PI / 2, 0, a + x)) for a in (0, .8, 1.6, 2.4)]
    p.lathe([(0, 0), (.17, 0), (.24, .24), (.21, .24), (.15, .06), (0, .06)], 'honey', n=14, c=(2.16, -1.40, 0), tx='cloth', edge=.4); p.torus((2.16, -1.40, .24), .225, .02, 'wood3', n=14, m=5); [fruit(p, 2.16 + .10 * math.cos(a), -1.40 + .10 * math.sin(a), .24, 'lemon', .07, g) for a in np.arange(5) * 1.257]; fruit(p, 2.16, -1.40, .30, 'lemon', .07, g)
    p.ivy(lambda u, v: ((1.95, -.8 + u * 1.6, .3 + v * 1.3), (1, 0, .1)), 60, seed=9, keep=lambda u, v: v < .95 - u * .7, flowers=['white']); flowers(p, -2.05, -.55, .28, 8, ['yellow', 'white'], seed=12)
    p.meta = dict(door=[0, -1.02, .1, .74, 1.1, 'green2'], sign=[0, 0, 4.5], box=[-2.207, 2.207, -1.474, 1.807])
@part
def crooked(p):
    """谁是卧底：一层比一层歪的窄楼，补丁屋顶，窗帘缝里一双眼睛，门口挂着金边面具。"""
    g = random.Random(8); FL = [(.0, 0, 1.70, 1.50, .02), (.17, 1.32, 1.98, 1.74, -.055), (.02, 2.52, 1.80, 1.62, .06)]   # 每层：x 偏移、底高、宽、深、倾角
    for z, h, s in ((0, .22, 1), (.21, .18, 2)): p.course((-.92, -.80), (-.52, -.80), z, h, .18, STONES, s, .16, .3); p.course((.32, -.80), (.92, -.80), z, h, .18, STONES, s + 3, .16, .3); p.course((.92, -.78), (.92, .78), z, h, .18, STONES, s + 6); p.course((-.92, .78), (-.92, -.78), z, h, .18, STONES, s + 9)
    for k, (ox, z, w, d, a) in enumerate(FL):
        q = Part('f'); h = 1.22 if k < 2 else .72; q.box((0, 0, h / 2), (w, d, h), ('cream', 'cream', 'cream2')[k], r=.04); y = -d / 2 - .03
        for s in (-1, 1): q.beam((s * (w / 2 - .05), y, 0), (s * (w / 2 - .05), y, h), .15, .13, pegs=True); q.beam((s * (w / 2 + .02), d / 2 - .06, 0), (s * (w / 2 + .02), d / 2 - .06, h), .13); q.beam((s * (w / 2 + .02), y + .06, h * .1), (s * (w / 2 + .02), d / 2 - .1, h * .9), .10)
        q.beam((-w / 2 - .08, y - .02, h - .03), (w / 2 + .08, y - .02, h - .03), .16, .17, 'wood2'); q.beam((-w / 2 - .06, y - .01, .06), (w / 2 + .06, y - .01, .06), .13, .15) if k else None
        if k == 1: q.beam((-.92, y, .14), (-.52, y, .52), .09, .08); q.beam((.92, y, .14), (.62, y, .5), .09, .08); [q.box((x, y - .10, .0), (.10, .20, .11), 'wood', r=.02, tone=.1) for x in np.linspace(-.8, .8, 6)]; bricks(q, .74, .72, y + .035, 4, 3); pane(q, .0, y + .01, .30, .62, .62, shut='plum', box=['pink', 'white', 'lav'], seed=4, curtain='plum3', open_=.55)
        if k == 0: bricks(q, .62, .55, y + .035, 4, 5)
        if k == 2: q.torus((.02, y - .03, .40), .25, .055, 'wood', rot=(PI / 2, 0, 0), n=18); q.cyl((.02, y, .40), .24, .05, 'night', rot=(PI / 2, 0, 0), bev=0); [(q.ball((.02 + s * .085, y - .045, .42), .062, 'white', sub=2, sq=(1, .5, .85), grad=0, glow=.35, tx='none'), q.ball((.05 + s * .085, y - .075, .415), .030, 'black', sub=1, sq=(1, .5, 1))) for s in (-1, 1)]; [q.sheet(lambda u, v: (.02 + s * (.23 - u * .13 * (1 - .4 * v)), y - .055 - .01 * math.sin(u * 12), .60 - v * .40), 4, 3, 'velvet', thick=.015) for s in (-1, 1)]
        M = Matrix.Translation((ox, 0, z)) @ eul((0, a, 0)); q.V = [M @ v for v in q.V]; [n.rotate(M.to_3x3()) for n in q.NX.values()]; p.put(q)
    gate(p, -.1, -.80, .1, .66, 1.02, 'teal', 'wood', leaf(p), mat='plum', seed=5)
    def r(u, v): a = (u - .5) * 2; t = abs(a); return (.10 + a * 1.36 + .42 * (1 - t) ** 2, (v - .5) * 2.35 + .05 * a, 5.0 - 2.05 * t ** .80 + .34 * max(0, t - .7) + .10 * math.sin(v * PI))
    p.sheet(lambda u, v: (lambda a: (.16 + a * .96 + .30 * (1 - abs(a)) ** 2, -.84, 3.10 + v * 1.62 * (1 - abs(a)) ** 1.15))((u - .5) * 2), 14, 3, 'cream2', thick=.08); p.beam((.1, -.90, 3.3), (.42, -.90, 4.4), .10, .08); p.beam((-.62, -.9, 3.35), (.95, -.9, 3.42), .10, .08)
    p.sheet(r, 20, 8, 'wood2', thick=.14, tx='wood')
    S = lambda u, v: r(v, u); shingle(p, S, 8, 7, ('pine', 'pine2', 'pine3'), .09, v1=.49, seed=1, moss=.035); shingle(p, S, 8, 7, ('pine', 'pine2', 'pine3'), .09, v0=.51, seed=2, moss=.035); caps(p, [Vector(r(.5, v)) + Vector((0, 0, .11)) for v in np.linspace(0, 1, 9)], .10, ('pine2', 'pine'), 3)
    for v in (0, 1): p.rail([Vector(r(u, v)) + Vector((0, 0, .02)) for u in np.linspace(0, 1, 21)], .09, .20, 'wood', edge=.6)
    c = Vector(r(.80, .38)); [p.beam(c + Vector((-.10 + .02 * k, -.30, .20 - .16 * k)), c + Vector((-.10 + .02 * k, .30, .24 - .16 * k)), .13, .03, 'wood3') for k in range(3)]   # 木板补丁
    chimney(p, -.72, .35, 3.55, 1.05, .16, 7, lean=-.10)
    # 风向标：一只猫
    p.tube([(.52, 0, 5.0), (.52, 0, 5.62)], .018, 'iron', n=6); p.beam((.24, 0, 5.38), (.80, 0, 5.38), .022, col='iron'); plate(p, .78, .02, 5.38, .07, [(1, 0), (-.6, .8), (-.6, -.8)], 'gold', .025); plate(p, .52, .02, 5.66, .15, [(-1.1, -.55), (-1.2, .1), (-.9, .5), (-.95, .0), (-.5, .12), (.25, .12), (.35, .5), (.52, .32), (.72, .5), (.85, .1), (.72, -.12), (.55, -.2), (.55, -.6), (.35, -.6), (.3, -.25), (-.4, -.25), (-.45, -.6), (-.68, -.6), (-.68, -.3)], 'ink', .03, tx='metal')
    # 招牌：金边面具
    p.beam((-.66, -.86, 2.02), (-1.42, -.98, 2.10), .08, col='wood2'); [p.tube([(x, y, 2.04), (x, y, 1.86)], .010, 'iron', n=4) for x, y in ((-.95, -.91), (-1.30, -.96))]; M_ = [(-1, .42), (-.55, .55), (0, .28), (.55, .55), (1, .42), (.98, -.05), (.62, -.46), (.24, -.34), (0, -.05), (-.24, -.34), (-.62, -.46), (-.98, -.05)]
    plate(p, -1.12, -.95, 1.64, .38, M_, 'gold', .06, .16); plate(p, -1.125, -1.0, 1.64, .32, M_, 'plum2', .05, .16, tx='cloth'); [plate(p, -1.125 + s * .145, -1.045 + s * .022, 1.67, .075, [(math.cos(a), .62 * math.sin(a)) for a in np.linspace(0, 2 * PI, 10, endpoint=False)], 'warm', .02, .16, glow=.6) for s in (-1, 1)]; p.leaf((-1.36, -1.02, 1.80), (-.5, 0, 1), (0, -1, 0), .30, .12, C['gold'], C['straw3']); p.leaf((-1.34, -1.03, 1.80), (-.9, 0, .8), (0, -1, 0), .26, .11, C['plum'], C['plum3'])
    flowers(p, -1.12, -.98, .30, 8, ['pink', 'white'], seed=3); flowers(p, .98, -.98, .30, 8, ['pink', 'lav'], seed=9); pot(p, .56, -1.08, 0, .12, ['white', 'lav'], seed=4); bracket(p, .44, -.86, 1.24, .22)
    p.ivy(lambda u, v: ((1.02 + .10 * math.sin(v * 3), -.7 + u * 1.3, .2 + v * 2.6), (1, 0, .1)), 80, seed=2, keep=lambda u, v: abs(u - .4 - .2 * math.sin(v * 7)) < .34 * (1.1 - v)); p.ivy(lambda u, v: ((.98 - u * .42, -.93, .2 + v * 1.0), (0, -1, .1)), 30, seed=3, keep=lambda u, v: u < .8 - v * .7)
    p.meta = dict(door=[-.1, -.94, .1, .66, 1.02, 'teal'], smoke=[-.82, .35, 4.95], sign=[.1, 0, 5.9], box=[-1.508, 1.562, -1.193, 1.35])
@part
def wizard(p):
    """出包魔法师：石头砌的圆塔，戴一顶打补丁的大尖帽；门口坩埚冒绿光，帽檐挂星星灯。"""
    g = random.Random(5); p.lathe([(0, 0), (1.44, 0), (1.40, .5), (1.27, 1.4), (1.18, 2.25), (0, 2.25)], 'stone2', n=26)
    z, k = 0, 0
    while z < 2.18:   # 一圈圈砌
        h = .25 - .012 * k; R = 1.47 - z * .115; n = int(2 * PI * R / g.uniform(.34, .42)); o = g.random()
        for i in range(n):
            a = (i + o + g.uniform(-.12, .12)) / n * 2 * PI; b = (a + PI / 2 + PI) % (2 * PI) - PI
            if abs(b) * R < .50 and z < 1.28: continue
            if a % (2 * PI) > .15 and a % (2 * PI) < PI - .15 and k % 2 and g.random() < .5: continue
            p.box((R * math.cos(a), R * math.sin(a), z + h / 2), (.13 + g.uniform(0, .05), 2 * PI * R / n * g.uniform(.86, .97), h * .93), g.choice(('stone3', 'cream2', 'stone', 'stone3', 'cream')), r=.045, rot=(0, -.10, a), tone=.10)
        z += h; k += 1
    for i in range(13): a = -PI + .25 + i * (PI - .5) / 12; (abs(a + PI / 2) > .36) and p.boulder((1.60 * math.cos(a), 1.60 * math.sin(a), .10), g.uniform(.16, .26), g.choice(STONES), seed=i, sub=2, cuts=9)
    gate(p, 0, -1.40, .1, .76, 1.15, 'purple2', 'stone', leaf(p), mat='night', strap='gold', seed=6)
    for sx in (-1, 1): pane(p, sx * .90, -1.15, .95, .36, .56, rot=sx * .64, curtain='plum3', key=True)
    pane(p, 0, -1.23, 1.55, .30, .40, curtain=None, sill='wood2')
    brim = lambda u, v: (lambda a, R: (R * math.cos(a), R * math.sin(a), 2.26 - .26 * v ** 2 + .16 * math.sin(a * 2 + 1) * v + .03 * math.sin(a * 9) * v * v))(u * 2 * PI, .4 + v * 1.76)
    p.sheet(brim, 40, 7, 'plum', thick=.13, tx='cloth', edge=.3, var=.14); p.rail([brim(u, 1) for u in np.linspace(0, 1, 41)], .10, .15, 'plum2', tx='cloth'); [p.box(Vector(brim(u, .90)) + Vector((0, 0, .075)), (.075, .02, .02), 'plum3', r=.006, seg=1, rot=(0, 0, u * 2 * PI + PI / 2), occ=False, tx='none') for u in np.arange(44) / 44]
    pr = [(1.22, 0), (1.20, .16), (1.10, .42), (.96, .78), (.80, 1.16), (.64, 1.50), (.50, 1.78)]; P, Q = [], []   # 帽身：布料的褶
    bm = bmesh.new(); n = 30; rings = [[bm.verts.new((.035 * z_ * z_ + rr * (1 + .030 * math.sin(3 * a + z_ * 5) + .020 * math.sin(z_ * 11 + a)) * math.cos(a), rr * (1 + .030 * math.sin(3 * a + z_ * 5)) * math.sin(a), 2.22 + z_)) for a in np.linspace(0, 2 * PI, n, endpoint=False)] for rr, z_ in ((np.interp(t, [z for _, z in pr], [r for r, _ in pr]), t) for t in np.linspace(0, 1.78, 12))]
    for a, b in zip(rings, rings[1:]): [bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i])) for i in range(n)]
    p.add(bm, 'plum', grad=.25, var=.16, tx='cloth', edge=.5); tip = [(.11, 0, 3.96), (.14, 0, 4.20), (.25, 0, 4.48), (.45, 0, 4.70), (.72, 0, 4.74), (.93, 0, 4.60), (1.00, 0, 4.36)]; p.tube(tip, .505, 'plum', n=18, r2=.10, tx='cloth', var=.15); [p.torus((.11 + .02 * i, 0, 3.92 + .20 * i), .50 - .07 * i, .035, 'plum2', n=20, m=6, rot=(0, .2 * i, 0), tx='cloth') for i in range(3)]
    star(p, 1.0, .05, 4.12, .19); p.tube([(1.0, 0, 4.36), (1.0, 0, 4.26)], .012, 'gold', n=4)
    p.lathe([(1.235, 0), (1.265, .03), (1.225, .26), (1.18, .28)], 'night', n=30, c=(0, 0, 2.30), tx='cloth'); p.box((0, -1.27, 2.45), (.44, .07, .34), 'gold', r=.04); p.box((0, -1.30, 2.45), (.28, .05, .19), 'night', r=.02, tx='cloth'); star(p, .02, -1.02, 3.10, .36); star(p, .60, -.64, 3.52, .13); star(p, -.56, -.74, 3.42, .15); star(p, -.80, -.84, 2.86, .11)
    q = Part('patch'); q.sheet(lambda u, v: ((u - .5) * .40, .02 * math.sin(u * 5), (v - .5) * .36), 4, 4, 'plum3', thick=.035, tx='cloth'); [q.box((x, -.03, zz), (.05, .02, .015), 'straw3', r=.004, seg=1, rot=(0, .7 * s, 0), occ=False, tx='none') for x, zz, s in ((-.20, .1, 1), (-.20, -.05, 1), (.20, .08, -1), (.20, -.08, -1), (0, .18, 0), (.1, -.18, 0), (-.1, -.18, 0))]; q.V = [eul((-.42, .12, .75)) @ v for v in q.V]; p.put(q, (.735, -.70, 2.92))
    for i in range(8):   # 帽檐下挂的星星灯
        a = -PI / 2 + (i - 3.5) * .40; (abs(i - 3.5) > .6) and (p.tube([(1.98 * math.cos(a), 1.98 * math.sin(a), 2.08), (1.98 * math.cos(a), 1.98 * math.sin(a), 1.90 - .10 * (i % 2))], .008, 'dark', n=4), star(p, 1.98 * math.cos(a), 1.98 * math.sin(a), 1.80 - .10 * (i % 2), .10, 1.0))
    # 坩埚、水晶、一摞书
    x, y = 1.42, -1.62; p.lathe([(0, .10), (.16, .10), (.27, .20), (.29, .34), (.23, .46), (.27, .50), (.25, .53), (.20, .47), (0, .45)], 'ash', n=16, c=(x, y, .04), tx='metal', edge=.4); p.cyl((x, y, .48), .21, .02, 'green3', n=14, bev=0, glow=.9); [p.ball((x + dx, y + dy, .53 + dz), r, 'lime', sub=1, glow=.9, grad=0) for dx, dy, dz, r in ((.06, .02, 0, .06), (-.08, -.04, 0, .045), (0, .09, .02, .035), (-.02, -.02, .14, .03), (.08, 0, .24, .022))]; [p.tube([(x + .2 * math.cos(a), y + .2 * math.sin(a), 0), (x - .15 * math.cos(a), y - .15 * math.sin(a), .13)], .035, 'wood', n=6) for a in (.3, 1.5, 2.6)]; p.tube([(x + .05, y, .46), (x + .22, y - .08, .86)], .02, 'wood3', n=5)
    for dx, dy, h, r, a in ((0, 0, .46, .10, .1), (.15, .04, .30, .075, .35), (-.13, .03, .34, .08, -.3), (.05, -.12, .22, .06, .2)): p.cyl((-1.50 + dx, -1.62 + dy, h / 2), r, h, 'sky' if h > .32 else 'lav', r2=r * .78, n=6, bev=0, rot=(0, a, 0), glow=.35, edge=.8); p.cyl((-1.50 + dx + math.sin(a) * h * .68, -1.62 + dy, h / 2 + math.cos(a) * h * .66), r * .78, h * .34, 'sky' if h > .32 else 'lav', r2=.004, n=6, bev=0, rot=(0, a, 0), glow=.35)
    for i, (c, w) in enumerate((('red', .30), ('teal', .26), ('straw2', .28))): p.box((.74, -1.92, .04 + i * .07), (w, .22, .062), c, r=.012, rot=(0, 0, .3 * i - .2), tx='cloth'); p.box((.745, -1.93, .04 + i * .07), (w * .96, .215, .042), 'white', r=.004, rot=(0, 0, .3 * i - .2), tx='none')
    for i, a in enumerate(np.linspace(-2.85, -.30, 11)): (abs(a + PI / 2) > .62 and abs(a + PI / 2) < 1.2) or abs(a + PI / 2) > 1.3 and lavender(p, 1.86 * math.cos(a), 1.80 * math.sin(a), .46 + .1 * (i % 2), i)
    p.ivy(lambda u, v: (lambda a, R: ((R * math.cos(a), R * math.sin(a), .1 + v * 2.0), (math.cos(a), math.sin(a), .1)))(-PI + u * 1.15, 1.56 - v * .22), 110, seed=6, keep=lambda u, v: v < .35 + .65 * math.sin(u * 3.0 + .5) ** 2, flowers=['lav', 'white'], size=.13)
    p.meta = dict(door=[0, -1.52, .1, .76, 1.15, 'purple2'], sign=[0, 0, 5.3])
def star(p, x, y, z, r, glow=.35):
    bm = bmesh.new(); P = [(math.sin(i * PI / 5) * (r if i % 2 == 0 else r * .52), math.cos(i * PI / 5) * (r if i % 2 == 0 else r * .52)) for i in range(10)]
    f = [bm.verts.new((x + a, y - .02, z + b)) for a, b in P]; c = bm.verts.new((x, y - r * .38, z)); bk = bm.verts.new((x, y + r * .2, z))
    for i in range(10): bm.faces.new((f[i], f[(i + 1) % 10], c)); bm.faces.new((f[(i + 1) % 10], f[i], bk))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); (r > .15) and bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.022 if r < .3 else .03, segments=2, affect='EDGES'); p.add(bm, 'gold' if glow < .5 else 'warm', glow=glow, edge=.3, tx='none')
def lavender(p, x, y, h, seed, n=6):
    """薰衣草：细秆、一节节的花穗、底下一蓬灰绿的叶。"""
    g = random.Random(seed); lo, hi = np.array(C['purple2']), np.array(hexc('c9a8f4'))
    for i in range(7): a = i * .9 + g.random(); p.leaf((x, y, .02), (math.cos(a) * .7, math.sin(a) * .7, .9), (math.cos(a) * -.6, math.sin(a) * -.6, .8), .22, .05, hexc('4a7a52'), hexc('8fbf86'), .15)
    for i in range(n):
        a, q = g.uniform(0, 6.3), g.uniform(.03, .15); dx, dy = q * math.cos(a), q * math.sin(a); H = h * g.uniform(.85, 1.15); top = Vector((x + dx * 1.7, y + dy * 1.7, H + .12)); p.tube([(x + dx * .4, y + dy * .4, .03), top - Vector((0, 0, .26))], .010, 'green2', n=4, sway=.3, tx='none')
        for k in range(5): t = k / 4; c = lo + (hi - lo) * (t * .7 + g.random() * .3); p.ball(top - Vector((0, 0, .26 * (1 - t))), .046 * (1.1 - .55 * t), tuple(c), sub=1, sq=(1, 1, .85), sway=.4, grad=.2, tx='none', occ=False)
@part
def hall(p):
    """德州扑克：白石圆顶馆。蓝瓦穹顶、金顶子、黑桃徽、花色旗，门口两摞大筹码和红毯。"""
    g = random.Random(9)
    for i in range(3):
        R, n = 2.27 - i * .17, 26 - i * 3
        for k in range(n): a = (k + .5 * (i % 2)) / n * 2 * PI; p.box(((R - .17) * math.cos(a), (R - .17) * math.sin(a), i * .125 + .06), (.36, 2 * PI * R / n - .014, .122), g.choice(('marble', 'marble2', 'marble')), r=.028, rot=(0, 0, a), tone=.05)
        p.cyl((0, 0, i * .12), R - .3, .12, 'marble2', n=24, bev=0)
    p.cyl((0, 0, .34), 1.50, 1.75, 'cream', n=40, bev=.03); [p.cyl((0, 0, z), 1.55, .07, 'marble2', n=40, bev=.02) for z in (.40, 1.20)]
    p.lathe([(1.72, 0), (1.94, .02), (1.94, .12), (2.02, .15), (2.02, .24), (1.88, .30), (1.75, .30)], 'marble', n=40, c=(0, 0, 2.05), edge=.5); [p.box((1.90 * math.cos(a), 1.90 * math.sin(a), 2.03), (.10, .085, .075), 'marble2', r=.015, seg=1, rot=(0, 0, a)) for a in np.arange(44) / 44 * 2 * PI]; p.cyl((0, 0, 2.30), 1.74, .16, 'marble2', n=40, bev=.04)
    for i in range(8):   # 凹槽柱
        a = -PI / 2 + (i + .5) * PI / 4; x, y = 1.80 * math.cos(a), 1.80 * math.sin(a); n = 20; bm = bmesh.new(); R = [[bm.verts.new((x + r * (1 - .10 * (j % 2)) * math.cos(j / n * 2 * PI), y + r * (1 - .10 * (j % 2)) * math.sin(j / n * 2 * PI), z)) for j in range(n)] for r, z in ((.172, .50), (.178, 1.0), (.165, 1.5), (.150, 1.86))]
        for A, B in zip(R, R[1:]): [bm.faces.new((A[j], A[(j + 1) % n], B[(j + 1) % n], B[j])) for j in range(n)]
        p.add(bm, 'white', tx='stone', edge=.9, grad=.05); p.box((x, y, .41), (.44, .44, .10), 'marble2', r=.02, rot=(0, 0, a)); p.torus((x, y, .485), .175, .035, 'marble', n=14, m=6); p.torus((x, y, 1.87), .165, .028, 'marble', n=14, m=6); p.box((x, y, 1.965), (.42, .42, .10), 'marble', r=.025, rot=(0, 0, a)); [p.torus((x + .16 * s * -math.sin(a) + .12 * math.cos(a), y + .16 * s * math.cos(a) + .12 * math.sin(a), 1.90), .05, .022, 'gold', n=10, m=5, rot=(PI / 2, 0, a + PI / 2)) for s in (-1, 1)]
    dome = lambda u, v: (lambda a, R, z: (R * math.cos(a), R * math.sin(a), 2.44 + z))(u * 2 * PI, float(np.interp(v, [0, .2, .45, .7, .88, 1], [1.64, 1.61, 1.42, 1.06, .62, .24])), float(np.interp(v, [0, .2, .45, .7, .88, 1], [0, .32, .77, 1.14, 1.37, 1.46])))
    p.sheet(dome, 40, 10, 'slate2', thick=.05, tx='roof')
    for j in range(8):   # 鱼鳞瓦，越往上越小
        v0, v1 = j / 8, (j + 1) / 8; R = Vector(dome(0, (v0 + v1) / 2)).xy.length; n = max(8, int(2 * PI * R / .30)); shingle(p, dome, n, 1, ('slate', 'slate2', 'slate3'), .045, v0=v0, v1=v1, seed=j, moss=0, u0=(j % 2) * .5 / n, u1=min(1, 1 + (j % 2) * .5 / n) if not j % 2 else 1)
    for i in range(8): a = i * PI / 4 + PI / 8; p.rail([Vector((R * math.cos(a), R * math.sin(a), 2.44 + z)) for R, z in ((1.76, .02), (1.75, .33), (1.56, .83), (1.18, 1.23), (.70, 1.48), (.24, 1.56))], .11, .12, 'marble', up=(math.cos(a), math.sin(a), .3), edge=.5)
    p.lathe([(0, 0), (.34, 0), (.36, .08), (.26, .14), (.20, .24), (.24, .28), (0, .30)], 'marble', n=18, c=(0, 0, 3.86)); p.ball((0, 0, 4.36), .23, 'gold', sub=3); plate(p, 0, .03, 4.72, .19, 'spade', 'gold', .06)
    # 门廊：山花上的黑桃
    p.box((0, -1.78, 2.18), (1.90, .52, .18), 'marble', r=.035); p.sheet(lambda u, v: (lambda a: (a * .90, -1.96, 2.27 + v * .56 * (1 - abs(a))))((u - .5) * 2), 12, 2, 'cream', thick=.10); [p.beam((s * 1.0, -1.90, 2.27), (0, -1.90, 2.90), .13, .34, 'marble', r=.03, tx='stone') for s in (-1, 1)]; plate(p, 0, -2.01, 2.47, .15, 'spade', 'gold', .05); p.ball((0, -1.95, 3.0), .08, 'gold', sub=2)
    for s in (-1, 1):
        for k in range(1): p.cyl((s * .72, -1.92, .34), .115, 1.76, 'white', r2=.10, n=14, bev=0, tx='stone'); p.box((s * .72, -1.92, .40), (.30, .30, .12), 'marble2', r=.025); p.box((s * .72, -1.92, 2.04), (.30, .30, .10), 'marble2', r=.025)
    gate(p, 0, -1.50, .34, .84, 1.2, 'blue2', 'stone', leaf(p), step=0, mat=None, strap='gold', seed=9)
    zc = lambda y: .392 if y > -1.95 else .268 if y > -2.12 else .142 if y > -2.29 else .022
    p.sheet(lambda u, v: ((u - .5) * .74, -1.66 - v * 1.02, zc(-1.66 - v * 1.02)), 3, 24, 'velvet', thick=.02, grad=0, tx='cloth'); [p.sheet(lambda u, v: (e * .335 + (u - .5) * .03, -1.66 - v * 1.02, zc(-1.66 - v * 1.02) + .014), 1, 24, 'gold', thick=.008, grad=0, tx='none') for e in (-1, 1)]
    for sx in (-1, 1): pane(p, sx * 1.10, -1.08, .98, .38, .62, rot=sx * .80, frame='wood', curtain='velvet', sill='marble', key=True)
    # 两摞大筹码
    for sx, cs in ((-1, ('red', 'blue2', 'red', 'black', 'green2')), (1, ('blue2', 'red', 'green2', 'red'))):
        for k, c in enumerate(cs):
            ox, oy = sx * 1.30 + .03 * math.sin(k * 2.2 + sx), -2.16 + .03 * math.cos(k * 1.7); p.cyl((ox, oy, .0 + k * .105), .27, .10, c, n=24, bev=.018, tx='none', edge=.4); [p.box((ox + .262 * math.cos(a), oy + .262 * math.sin(a), .05 + k * .105), (.03, .075, .082), 'white', r=.008, seg=1, rot=(0, 0, a), tx='none', occ=False) for a in np.arange(8) * PI / 4 + k * .4]
        zt = len(cs) * .105; p.cyl((ox, oy, zt - .006), .175, .014, 'white', n=20, bev=.004, tx='none'); q = Part('s'); plate(q, 0, 0, 0, .11, 'heart' if sx < 0 else 'club', 'red' if sx < 0 else 'black', .012); q.V = [Matrix.Rotation(-PI / 2, 4, 'X') @ v for v in q.V]; p.put(q, (ox, oy, zt + .022))
    for i, (a, s) in enumerate(((-2.75, 'heart'), (-.40, 'diamond'), (-2.36, 'club'), (-.78, 'spade'))):   # 花色旗
        x, y = 1.98 * math.cos(a), 1.98 * math.sin(a); q = Part('fl'); q.sheet(lambda u, v: ((u - .5) * .40, -.02 * math.sin(u * 6 + v * 3), -v * (.62 + .14 * (1 - abs(2 * u - 1)))), 6, 5, 'white' if i % 2 else 'blue2', thick=.02, tx='cloth', sway=.05, grad=0); plate(q, 0, -.015, -.32, .13, s, ('red' if s in ('heart', 'diamond') else 'black') if i % 2 else 'gold', .02); q.beam((-.24, 0, .01), (.24, 0, .01), .03, col='gold'); p.put(q, (x, y, 1.72), a + PI / 2)
    for sx in (-1, 1): p.lathe([(0, 0), (.13, 0), (.07, .08), (.07, .13), (.20, .28), (.23, .40), (.19, .40), (0, .36)], 'marble', n=16, c=(sx * 1.78, -2.0, 0), edge=.4); p.leaves([(sx * 1.78, -2.0, .47, .19), (sx * 1.78 + .1, -2.05, .42, .13), (sx * 1.78 - .1, -2.03, .42, .13)], 'deep', size=.10, dens=.8, flowers=['white', 'sky', 'white'], fsize=.055, seed=6 + sx)
    p.meta = dict(door=[0, -1.62, .34, .84, 1.2, 'blue2'], sign=[0, 0, 5.0])

# ============ 其他地方 ============
@part
def lighthouse(p):
    g = random.Random(3); N = 24; rad = lambda z: .98 - .125 * z + .012 * z * z
    p.lathe([(0, .2)] + [(rad(z), .25 + z) for z in np.linspace(0, 4.2, 15)] + [(0, 4.45)], 'white', n=N, tx='plaster')
    for z0, z1 in ((.72, 1.56), (2.36, 3.20)): p.lathe([(rad(z0) + .0, .25 + z0)] + [(rad(z) + .022, .25 + z) for z in np.linspace(z0, z1, 5)] + [(rad(z1), .25 + z1)], 'red', n=N, tx='plaster', edge=.4)
    for k, (R, h, z) in enumerate(((1.28, .22, 0), (1.18, .20, .20), (1.08, .18, .38))):
        n = 18 - k * 2; [p.box((R * math.cos(a), R * math.sin(a), z + h / 2), (.30, 2 * PI * R / n - .02, h * .96), g.choice(STONES), r=.05, rot=(0, 0, a), tone=.1) for a in (np.arange(n) + .5 * (k % 2)) / n * 2 * PI]
    p.cyl((0, 0, 0), 1.2, .4, 'stone2', n=18, bev=0); p.lathe([(.50, 0), (.60, .06), (.76, .14), (.78, .22), (.70, .24), (0, .24)], 'marble', n=22, c=(0, 0, 4.36), edge=.4); [p.beam((.55 * math.cos(a), .55 * math.sin(a), 4.22), (.72 * math.cos(a), .72 * math.sin(a), 4.44), .06, col='marble2') for a in np.arange(12) * PI / 6]
    p.cyl((0, 0, 4.60), .37, .62, 'warm', n=16, glow=1, bev=0); p.ball((0, 0, 4.88), .16, 'white', sub=2, glow=1); [p.beam((.39 * math.cos(a), .39 * math.sin(a), 4.58), (.39 * math.cos(a), .39 * math.sin(a), 5.26), .045, col='iron') for a in np.arange(8) * PI / 4]; [p.torus((0, 0, z), .395, .02, 'iron', n=20, m=5) for z in (4.62, 4.92, 5.22)]
    [p.cyl((.70 * math.cos(a), .70 * math.sin(a), 4.58), .017, .34, 'white', n=6, bev=0) for a in np.arange(14) / 14 * 2 * PI]; [p.torus((0, 0, z), .70, .016, 'white', n=26, m=5) for z in (4.76, 4.92)]
    p.lathe([(.60, 0), (.62, .03), (.48, .22), (.24, .44), (.08, .54), (0, .56)], 'rose', n=20, c=(0, 0, 5.24), tx='roof', edge=.3); [p.rail([((.62 * k) * math.cos(a), (.62 * k) * math.sin(a), 5.27 + .54 * (1 - k) ** .8) for k in (1, .75, .45, .15)], .035, .03, 'coral', tx='roof') for a in np.arange(8) * PI / 4]; p.ball((0, 0, 5.86), .09, 'gold', sub=2); p.tube([(0, 0, 5.9), (0, 0, 6.12)], .012, 'iron', n=5)
    gate(p, 0, -1.02, .1, .56, .92, 'blue2', 'stone', seed=3, eye=False); pane(p, 0, -.84, 1.98, .28, .40, frame='wood', sill='marble'); pane(p, 0, -.62, 3.55, .24, .34, frame='wood', sill='marble'); bracket(p, .46, -.98, 1.14, .2)
    p.torus((-.62, -.86, .98), .15, .045, 'white', n=16, m=7, rot=(PI / 2, 0, -.62), tx='cloth'); [p.torus((-.62 + .15 * math.cos(a) * math.cos(-.62), -.86 + .15 * math.cos(a) * math.sin(-.62), .98 + .15 * math.sin(a)), .046, .012, 'red', n=8, m=4, rot=(0, -a, -.62)) for a in np.arange(4) * PI / 2 + .7]; barrel_(p, 1.18, -.98, 0, .8); flowers(p, -1.24, -.86, .28, 8, ['white', 'yellow'], seed=4)
    p.boulder((-1.1, .75, .14), .34, 'stone2', seed=5); p.boulder((1.2, .5, .12), .28, 'stone', seed=6)
@part
def windmill(p):
    g = random.Random(4); rad = lambda z: 1.02 - .13 * z; p.lathe([(0, .3)] + [(rad(z), z) for z in np.linspace(.3, 2.5, 9)] + [(0, 2.5)], 'cream', n=24)
    for k, (R, h, z) in enumerate(((1.13, .22, 0), (1.07, .19, .21), (1.02, .17, .39))): n = 17 - k; [p.box((R * math.cos(a), R * math.sin(a), z + h / 2), (.2, 2 * PI * R / n - .018, h * .95), g.choice(STONES), r=.045, rot=(0, -.05, a), tone=.1) for a in (np.arange(n) + .5 * (k % 2)) / n * 2 * PI]
    p.torus((0, 0, 1.36), rad(1.36) + .01, .055, 'wood', n=26, m=6); p.torus((0, 0, 2.44), rad(2.44) + .04, .075, 'wood2', n=26, m=6)
    for a in np.arange(8) * PI / 4 + .39: p.beam((rad(.55) * math.cos(a), rad(.55) * math.sin(a), .55), (rad(2.4) * math.cos(a), rad(2.4) * math.sin(a), 2.42), .10, .08)
    bricks(p, .56, .98, -.77, 4, 3); cone = lambda u, v: (lambda a, r, z: (r * math.cos(a), r * math.sin(a), z))(u * 2 * PI, float(np.interp(v, [0, .3, .65, 1], [1.02, .78, .42, .05])), 2.42 + float(np.interp(v, [0, .3, .65, 1], [0, .34, .74, 1.06])))
    p.sheet(cone, 24, 5, 'wood2', thick=.05, tx='wood')
    for j in range(6): R = Vector(cone(0, (j + .5) / 6)).xy.length; n = max(6, int(2 * PI * R / .27)); shingle(p, cone, n, 1, ('tang', 'tang2', 'tang3'), .04, v0=j / 6, v1=(j + 1) / 6, seed=j)
    p.ball((0, 0, 3.54), .10, 'gold', sub=2); gate(p, 0, -.98, .1, .58, .92, 'wood', 'stone', seed=5, eye=False); pane(p, 0, -.84, 1.50, .32, .42, box=['yellow', 'white', 'coral'], shut='tang', seed=3); p.cyl((0, -.98, 2.55), .10, .5, 'wood2', rot=(PI / 2, 0, 0), n=10); p.cyl((0, -.80, 2.55), .16, .14, 'iron', rot=(PI / 2, 0, 0), n=12)
    for x, y, r in ((1.18, -.72, .5), (1.34, -.46, -.3), (1.02, -1.02, 1.2)): sack(p, x, y, 0, .20, r)
    flowers(p, -1.10, -.72, .28, 8, ['yellow', 'white'], seed=6)
def sack(p, x, y, z, r, a=0): p.lathe([(0, 0), (r * .9, .02), (r * 1.08, r * .7), (r * .86, r * 1.5), (r * .42, r * 1.85), (r * .55, r * 2.12), (0, r * 1.95)], 'straw3', n=12, c=(x, y, z), wob=.03, tx='cloth', var=.15); p.torus((x, y, z + r * 1.84), r * .43, .016, 'wood', n=10, m=4)
@part
def blades(p):
    p.ball((0, -.03, 0), .15, 'gold', sub=2); p.cyl((0, 0, 0), .20, .08, 'wood2', rot=(PI / 2, 0, 0), n=12)
    for k in range(4):
        q = Part('b'); q.beam((0, 0, .05), (0, 0, 1.74), .095, .075, 'wood'); q.sheet(lambda u, v: (.05 + u * .44, .0 + .07 * math.sin(u * PI) + .02 * math.sin(v * 9), .40 + v * 1.24), 5, 8, 'white' if k % 2 else 'coral', thick=.02, tx='cloth')
        [q.beam((.02, -.03, .40 + i * .248), (.52, -.03, .40 + i * .248), .034, .028, 'wood3', r=.008) for i in range(6)]; q.beam((.50, -.03, .36), (.50, -.03, 1.68), .036, .03, 'wood3', r=.008); q.beam((.27, -.045, .40), (.27, -.045, 1.64), .022, .02, 'wood3', r=.005)
        R = Matrix.Rotation(k * PI / 2, 4, 'Y'); q.V = [R @ v for v in q.V]; p.put(q)
@part
def greenhouse(p):
    g = random.Random(2); [p.course(a, b, 0, .28, .16, ('stone3', 'marble2', 'stone'), i, .18, .32) for i, (a, b) in enumerate((((-1.12, -.70), (-.24, -.70)), ((.24, -.70), (1.12, -.70)), ((1.12, -.70), (1.12, .70)), ((-1.12, .70), (-1.12, -.70))))]; p.box((0, 0, .12), (2.1, 1.3, .24), 'brown', r=.03, var=.25)
    for i in range(10):
        x, y = -.86 + (i % 5) * .43, (-.32 if i < 5 else .32); k = ('tomato', 'cabbage', 'lemon', 'berry', 'cabbage')[i % 5]
        if k == 'cabbage': fruit(p, x, y, .36, k, .14, g)
        else: p.tube([(x, y, .2), (x, y, .92)], .014, 'wood3', n=4); p.leaves([(x, y, .46, .15), (x, y, .72, .13)], 'green', size=.11, dens=.5, seed=i, core=False); [fruit(p, x + .13 * math.cos(a), y - .05 + .11 * math.sin(a), .40 + .12 * j, k, .052, g) for j, a in enumerate((3.9, 5.2, 4.6, 5.6))]
    f = lambda u, v: (-1.1 + v * 2.2, -.72 * math.cos(u * PI), .3 + 1.3 * math.sin(u * PI) ** .8)
    [p.rail([f(u, v) for u in np.linspace(0, 1, 15)], .06, .06, 'white', up=(1, 0, 0), edge=.6) for v in (0, .25, .5, .75, 1)]; [p.beam(f(u, 0), f(u, 1), .045, col='white') for u in (.02, .18, .34, .5, .66, .82, .98)]; p.beam(f(.5, 0) + np.array([-.06, 0, .05]), f(.5, 1) + np.array([.06, 0, .05]), .08, col='white'); [p.ball((s * 1.18, 0, 1.68), .06, 'gold', sub=2) for s in (-1, 1)]
    p.beam((-.24, -.80, .02), (-.24, -.80, 1.02), .06, col='white'); p.beam((.24, -.80, .02), (.24, -.80, 1.02), .06, col='white'); p.beam((-.27, -.80, 1.03), (.27, -.80, 1.03), .06, col='white'); p.box((0, -.90, .03), (.6, .3, .07), 'stone3', r=.025); pot(p, -.62, -.96, 0, .13, ['pink', 'white'], seed=2); pot(p, .56, -.94, 0, .11, None, seed=3); pot(p, .80, -.98, 0, .09, ['yellow'], seed=4)
def cottage(p, wall, rf, door, shut, fl, seed=0, thatch=False):
    """小屋：石脚、木角柱、铺瓦的软屋顶、带百叶的窗、门廊、烟囱。"""
    g = random.Random(seed); p.box((0, 0, .72), (1.80, 1.40, 1.16), wall, r=.05, tx='plaster')
    for z, h, s in ((0, .18, 1), (.17, .13, 2)): p.course((-.96, -.74), (-.70, -.74), z, h, .16, STONES, s + seed, .13, .26); p.course((.0, -.74), (.96, -.74), z, h, .16, STONES, s + seed + 1, .16, .3); p.course((.96, -.72), (.96, .72), z, h, .16, STONES, s + seed + 2, .16, .3); p.course((-.96, .72), (-.96, -.72), z, h, .16, STONES, s + seed + 3, .16, .3)
    for x in (-.89, .89): p.beam((x, -.72, .28), (x, -.72, 1.32), .13, .13, pegs=True); p.beam((x, .70, .1), (x, .70, 1.3), .13)
    p.beam((-1.0, -.74, 1.28), (1.0, -.74, 1.28), .13, .14, 'wood2'); [p.sheet(lambda u, v: (s * .90, (u - .5) * 1.4, 1.2 + v * .86 * (1 - abs(2 * u - 1) ** 1.35)), 10, 3, wall, thick=.08, tx='plaster') for s in (-1, 1)]; bricks(p, .06, 1.02, -.715, 3, seed)
    f = lambda u, v: (lambda a, t: ((u - .5) * 2.5, a * 1.06, 1.24 + .98 * (1 - t ** 1.3) + .13 * (2 * abs(u - .5)) ** 2 + .14 * t ** 4))((v - .5) * 2, abs(v - .5) * 2)
    p.sheet(f, 10, 14, 'wood2', thick=.10, tx='wood'); shingle(p, f, 9, 5, rf, .07, v1=.5, seed=seed); shingle(p, f, 9, 5, rf, .07, v0=.5, seed=seed + 1); caps(p, [Vector(f(u, .5)) + Vector((0, 0, .11)) for u in np.linspace(0, 1, 9)], .085, (rf[1], rf[0]), seed); [p.rail([Vector(f(u, v)) + Vector((0, 0, .02)) for v in np.linspace(0, 1, 13)], .07, .15, 'wood', edge=.6) for u in (0, 1)]; p.rail([Vector(f(u, .01)) for u in np.linspace(0, 1, 9)], .05, .12, 'wood', edge=.6)
    gate(p, -.35, -.72, .06, .50, .84, door, 'wood' if seed % 2 else 'stone', seed=seed, step=1, mat='straw2'); pane(p, .46, -.72, .54, .38, .42, shut=shut, box=fl, seed=seed)
    h = lambda u, v: (-.35 + (u - .5) * .92, -1.10 + v * .50, 1.10 + v * .22 - .10 * (2 * u - 1) ** 2); p.sheet(h, 6, 2, 'wood2', thick=.05, tx='wood'); shingle(p, h, 4, 2, rf, .04, seed=seed + 5, over=1.3); [p.beam((-.35 + s * .38, -.74, .84), (-.35 + s * .38, -1.04, 1.06), .055) for s in (-1, 1)]
    chimney(p, .56, .26, 1.62, .74, .13, seed); lantern(p, .02, -.86, .92, .75, .06); flowers(p, -.98, -.94, .22, 6, fl, seed=seed); pot(p, .88, -.98, 0, .11, fl, seed=seed + 2); p.meta = dict(smoke=[.56, .26, 2.6], box=[-1.3, 1.3, -1.082, 1.25])
@part
def cottageA(p): cottage(p, 'cream', ('tang', 'tang2', 'tang3'), 'blue2', 'slate', ['yellow', 'white', 'orange'], 1); p.ivy(lambda u, v: ((.98, -.6 + u * 1.2, .2 + v * 1.1), (1, 0, .1)), 40, seed=3, keep=lambda u, v: v < 1 - u)
@part
def cottageB(p): cottage(p, hexc('cfe3ea'), ('slate', 'slate2', 'slate3'), 'coral', 'coral', ['white', 'sky', 'white'], 2); p.ivy(lambda u, v: ((-.96 + u * .3, -.82, .2 + v * 1.0), (0, -1, .1)), 26, seed=5, keep=lambda u, v: v < 1 - u * .7)
@part
def cottageC(p): cottage(p, hexc('f5cfc8'), ('pine3', 'pine', 'pine3'), 'purple2', 'white', ['pink', 'white', 'coral'], 3)
@part
def treehouse(p):
    g = random.Random(5); p.tube([(0, 0, -.05), (.05, 0, .5), (.04, 0, .9), (-.05, 0, 1.6), (.1, .1, 2.6)], .44, 'wood2', n=14, r2=.28, tx='bark', long=2, var=.15)
    for i, a in enumerate((0, 1.1, 2.1, 3.2, 4.2, 5.3)): l = .62 + .14 * (i % 2); p.tube([(.1 * math.cos(a), .1 * math.sin(a), .6), (l * .55 * math.cos(a), l * .55 * math.sin(a), .20), (l * math.cos(a), l * math.sin(a), -.04)], .21, 'wood2', r2=.07, tx='bark', long=2, n=8)
    [p.box((x, -.12, 1.57 + g.uniform(-.008, .008)), (.225, 2.2 * math.sqrt(max(.05, 1 - (x / 1.22) ** 2)), .08), g.choice(('wood3', 'honey')), r=.018, tx='wood', long=1, tone=.12) for x in np.arange(-1.06, 1.1, .235)]; [p.beam((.2 * math.cos(a), .2 * math.sin(a), .95), (.92 * math.cos(a), -.1 + .92 * math.sin(a), 1.52), .10) for a in np.arange(6) * PI / 3 + .5]
    for a in np.linspace(-2.75, -.1, 9): (abs(a + 2.05) > .24) and p.beam((1.08 * math.cos(a), -.12 + 1.08 * math.sin(a), 1.58), (1.08 * math.cos(a), -.12 + 1.08 * math.sin(a), 1.96), .06)
    p.rail([(1.08 * math.cos(a), -.12 + 1.08 * math.sin(a), 1.97) for a in np.linspace(-1.75, -.1, 9)], .07, .05, 'wood3'); p.rail([(1.08 * math.cos(a), -.12 + 1.08 * math.sin(a), 1.97) for a in np.linspace(-2.75, -2.3, 4)], .07, .05, 'wood3')
    p.box((0, .05, 2.08), (1.22, .98, .92), 'honey', r=.03); [p.box((x, -.45, 2.06), (.145, .04, .90), g.choice(('honey', 'wood3', 'straw2')), r=.012, seg=1, tx='wood', tone=.14, long=2) for x in np.arange(-.54, .6, .153)]; [p.beam((s * .61, -.45, 1.62), (s * .61, -.45, 2.52), .09, pegs=True) for s in (-1, 1)]
    f = lambda u, v: (lambda a, t: ((u - .5) * 1.70, a * .84 + .04, 2.48 + .62 * (1 - t ** 1.25) + .10 * t ** 4))((v - .5) * 2, abs(v - .5) * 2); p.sheet(f, 6, 10, 'wood2', thick=.08, tx='wood'); [shingle(p, f, 7, 4, ('coral', 'rose', 'rose3'), .06, v0=v, v1=v + .5, seed=k) for k, v in enumerate((0, .5))]; caps(p, [Vector(f(u, .5)) + Vector((0, 0, .09)) for u in np.linspace(0, 1, 7)], .07, ('rose', 'coral'), 2); [p.sheet(lambda u, v: (s * .60, .04 + (u - .5) * 1.0, 2.5 + v * .52 * (1 - abs(2 * u - 1) ** 1.3)), 6, 2, 'honey', thick=.05, tx='wood') for s in (-1, 1)]
    gate(p, -.2, -.44, 1.62, .42, .70, 'teal', 'wood', step=0, mat='straw3', eye=False); pane(p, .36, -.46, 1.92, .26, .30, square=True, box=['yellow', 'white'], seed=4); lantern(p, .86, -.86, 1.62, .9); bracket(p, .06, -.47, 2.36, .18, s=.8)
    for sx in (-.15, .15): p.rail([(-.52 + sx, -1.30, 0), (-.52 + sx, -1.16, 1.68)], .045, .05, 'wood', up=(1, 0, 0))
    [p.beam((-.72, -1.29 + i * .02, .18 + i * .235), (-.32, -1.29 + i * .02, .18 + i * .235 + g.uniform(-.02, .02)), .05, col='wood3') for i in range(7)]
    p.tube([(.6, .1, 2.35), (1.2, -.1, 2.62), (1.9, -.2, 2.62)], .10, 'wood2', r2=.06, tx='bark', long=0); [p.tube([(1.5 + s, -.18, 2.60), (1.5 + s * 1.1, -.18, .5)], .014, 'straw3', n=5, tx='cloth') for s in (-.2, .2)]; p.box((1.5, -.18, .48), (.60, .24, .06), 'wood3', r=.02); p.meta = dict(box=[-1.752, 1.761, -1.58, 1.25])
@part
def bigtree(p):
    """广场老树：树冠由前端长叶子，这里是树干、树根、树洞小门、一圈长椅和灯。"""
    g = random.Random(3); p.tube([(0, 0, -.1), (.04, 0, .4), (.1, 0, 1), (.02, .03, 1.6), (-.05, .05, 2.2), (0, .1, 3.2)], .80, 'wood', n=20, r2=.40, var=.16, tx='bark', long=2, grad=.3)
    for i in range(9): a = i * .698 + .2; l = 1.18 + .22 * (i % 3 == 0) - .12 * (i % 2); w = .22 + .06 * (i % 2); p.tube([(.30 * math.cos(a), .30 * math.sin(a), 1.05), (.62 * math.cos(a), .62 * math.sin(a), .52), (.86 * math.cos(a + .06), .86 * math.sin(a + .06), .20), (l * math.cos(a + .1), l * math.sin(a + .1), -.03)], w * 1.25, 'wood', r2=.07, tx='bark', long=2, n=9, var=.14)
    for a, r, z in ((.3, 1.5, 3.0), (1.6, 1.3, 3.1), (2.7, 1.6, 2.9), (4.0, 1.4, 3.0), (5.2, 1.4, 2.9)): p.tube([(0, 0, 1.9), (r * .35 * math.cos(a), r * .35 * math.sin(a), 2.35), (r * .75 * math.cos(a), r * .75 * math.sin(a), z - .15), (r * math.cos(a), r * math.sin(a), z + .5)], .27, 'wood', r2=.11, tx='bark', long=2, n=9)
    gate(p, .12, -.80, .06, .40, .62, 'coral', 'stone', step=1, mat=None, seed=5); pane(p, .10, -.74, 1.05, .20, .24, curtain=None, sill='wood3'); p.leaves([(-.42, -.98, .06, .13), (.62, -.94, .06, .12)], 'lime', size=.09, seed=2, flowers=['white'], fsize=.04); mushroom_(p, .44, -1.02, .05, .6); mushroom_(p, .55, -1.10, .03, .42)
    n = 9
    for i in range(n):
        a = i * 2 * PI / n; c, s = math.cos(a), math.sin(a); q = Part('b')
        for k in range(3): q.box(((k - 1) * .145, 0, .42), (.13, 1.12 + .10 * k, .06), 'wood3' if (i + k) % 3 else 'honey', r=.02, tx='wood', long=1, tone=.12)
        q.beam((-.16, .36, .37), (.18, .36, .37), .07); q.beam((-.16, -.36, .37), (.18, -.36, .37), .07); [q.beam((x, y, 0), (x * .9, y, .36), .085) for x in (-.13, .15) for y in (-.36, .36)]; p.put(q, (1.75 * c, 1.75 * s, 0), a)
    for i in range(20): a, q = i * .77 + g.uniform(-.2, .2), g.uniform(1.1, 2.6); x, y = q * math.cos(a), q * math.sin(a); z = 2.72 - .10 * q + g.uniform(-.35, .1); p.tube([(x, y, z + .3), (x, y, z + .9)], .008, 'dark', n=4); lantern(p, x, y, z, g.uniform(.85, 1.2)) if i % 3 == 0 else p.ball((x, y, z + .2), .085, 'warm' if i % 3 == 1 else 'straw3', sub=2, glow=1, grad=0)
def mushroom_(p, x, y, z, s, col='red'):
    p.lathe([(0, 0), (.055 * s, 0), (.042 * s, .10 * s), (.05 * s, .17 * s), (0, .17 * s)], 'cream', n=8, c=(x, y, z)); p.lathe([(0, .13 * s), (.13 * s, .135 * s), (.155 * s, .165 * s), (.12 * s, .245 * s), (.05 * s, .285 * s), (0, .29 * s)], col, n=12, c=(x, y, z), tx='none', edge=.3); [p.ball((x + .10 * s * math.cos(a), y + .10 * s * math.sin(a), z + (.225 if k else .245) * s), .024 * s, 'white', sub=1, sq=(1, 1, .5), grad=0, occ=False) for k, a in enumerate((4.2, 5.4, .5, 1.9, 3.0))]
@part
def falls(p):
    """瀑布山：一层层凿出来的岩石，顶上长草，石缝里冒花。"""
    g = random.Random(12)
    for i, (x, y, z, r, sx, sy, sz) in enumerate(((0, .75, .9, 1.55, 1.15, .8, 1.15), (-1.45, .35, .5, 1.15, 1, .8, 1.1), (1.55, .5, .45, 1.1, 1, .8, 1.05), (-.65, 1.35, 1.6, 1.2, 1.05, .8, 1.2), (.85, 1.3, 1.25, 1.1, 1.05, .8, 1.1), (-2.45, .55, .2, .82, 1, .9, .9), (2.4, .55, .15, .8, 1, .9, .85), (-.98, -.30, .28, .55, .8, .7, 1.1), (1.0, -.25, .24, .52, .8, .7, 1.1), (-.72, .35, 1.75, .62, .8, .7, .9), (.78, .38, 1.6, .55, .8, .7, .9))): p.boulder((x, y, z), r, ('stone2', 'stone', 'grey', 'stone')[i % 4], (sx, sy, sz), 20, 3 if r < .7 else 4, seed=i * 3 + 2, tx='plaster')
    for x, y, z, r in ((-.65, 1.35, 2.82, .92), (.85, 1.3, 2.28, .85), (-1.45, .38, 1.56, .82), (1.55, .52, 1.42, .78), (-2.45, .55, .84, .58), (2.4, .55, .74, .56)):
        p.ball((x, y, z - .20), r * .92, 'green2', sub=3, sq=(1.0, .76, .36), bump=.30, tx='moss'); [p.leaf((x + r * q * math.cos(a), y + r * .75 * q * math.sin(a), z + .10 - .22 * q * q), (math.cos(a) * .8, math.sin(a) * .8, .2 - q), (math.cos(a) * .4, math.sin(a) * .4, 1), .19, .10, C['green2'], C['green3'], .05) for a, q in ((g.uniform(0, 6.3), g.uniform(.3, .96)) for _ in range(int(60 * r)))]
    [p.leaves([(x, y, z, r), (x + r, y - .05, z - .04, r * .7)], 'deep', size=.12, flowers=c, dens=.7, seed=i) for i, (x, y, z, r, c) in enumerate(((-1.7, -.10, 1.58, .22, ['pink', 'white']), (1.9, .05, 1.44, .20, ['yellow', 'white']), (.95, .85, 2.38, .22, ['white']), (-.95, 1.0, 2.92, .24, ['pink'])))]
    for i in range(16): a = g.uniform(2.9, 6.5); q = g.uniform(1.9, 2.7); p.boulder((q * math.cos(a), .2 + q * .55 * math.sin(a), .06), g.uniform(.18, .42), g.choice(('stone', 'stone2', 'stone3')), (1, .9, .75), 11, 2, seed=i + 40)
    p.ivy(lambda u, v: ((-1.25 + u * .5, -.35 - .1 * u, .2 + v * 1.2), (-.2, -1, .2)), 40, seed=8, keep=lambda u, v: v > .3); p.meta = dict(fall=[0, -.95, 2.05, .9], box=[-3.413, 3.537, -2.851, 1.452])
@part
def cinema(p):
    g = random.Random(2); [p.box((x, -.02, .34), (.255, 1.30, .07), g.choice(('wood3', 'honey')), r=.018, tx='wood', long=1, tone=.12) for x in np.arange(-1.5, 1.6, .268)]; [p.box((-1.45 + i * .414, -.64, .17), (.40, .05, .30), 'wood' if i % 2 else 'wood3', r=.018, tx='wood', long=2, tone=.1) for i in range(8)]; p.box((0, 0, .15), (3.1, 1.2, .28), 'wood2', r=.02)
    for sx in (-1, 1): p.beam((sx * 1.5, .35, .3), (sx * 1.5, .35, 2.95), .16, r=.035); star(p, sx * 1.5, .32, 3.10, .17); p.beam((sx * 1.5, .35, .9), (sx * 1.5, .85, .35), .09); p.box((sx * 1.28, -.30, .56), (.32, .28, .40), 'wood2', r=.025); p.cyl((sx * 1.28, -.45, .56), .11, .03, 'iron', rot=(PI / 2, 0, 0), n=14, bev=.008); p.cyl((sx * 1.28, -.47, .56), .05, .03, 'dark', rot=(PI / 2, 0, 0), n=10, bev=.01)
    p.beam((-1.62, .35, 2.76), (1.62, .35, 2.76), .14, r=.03); p.sheet(lambda u, v: ((u - .5) * 2.62, .29 + .035 * math.sin(u * 9 + v * 2), .72 + v * 1.92 + .03 * math.cos(u * PI * 2) * (1 - v)), 16, 8, 'white', thick=.03, grad=.02, var=.03, tx='cloth', glow=.18); [p.torus((-1.31 + i * .291, .29, 2.70), .035, .010, 'gold', n=8, m=4, rot=(0, PI / 2, 0)) for i in range(10)]; p.beam((-1.45, .27, .70), (1.45, .27, .70), .06, col='wood3')
    sc = lambda u, v, y=.262: ((u - .5) * 2.4, y + .035 * math.sin(u * 9 + v * 2), .80 + v * 1.70)   # 正在放的画面：海上落日和一条小帆船
    p.sheet(sc, 12, 6, hexc('ffd9a0'), thick=.006, grad=.5, glow=.30, tx='none', var=.02); p.sheet(lambda u, v: sc(u, v * (.36 + .03 * math.sin(u * 12)), .254), 16, 2, hexc('4aa3c0'), thick=.006, grad=.3, glow=.30, tx='none'); plate(p, .42, .245, 1.52, .26, [(math.cos(a), math.sin(a)) for a in np.linspace(0, 2 * PI, 20, endpoint=False)], hexc('ff8a5c'), .006, glow=.45, tx='none'); plate(p, -.42, .235, 1.42, 1, [(-.03, 0), (.30, .06), (-.03, .60)], 'white', .006, glow=.35, tx='none'); plate(p, -.42, .235, 1.42, 1, [(-.07, .04), (-.28, .08), (-.07, .48)], 'coral', .006, glow=.35, tx='none'); plate(p, -.42, .23, 1.36, 1, [(-.36, .04), (-.24, -.10), (.24, -.10), (.38, .04)], 'wood2', .006, glow=.31, tx='none')
    for i in range(12): p.sheet(lambda u, v, i=i: (-1.45 + i * .264 + (u - .5) * .21 * (1 - v), .20 - .02 * math.sin(v * 3 + i), 2.70 - v * .25 - .16 * math.sin(i / 11 * PI)), 2, 3, ('coral', 'straw', 'teal', 'blue', 'white')[i % 5], thick=.015, grad=0, tx='cloth', sway=.12)
    p.leaves([(-1.78, -.35, .16, .22), (-1.70, -.62, .12, .16)], 'green', size=.12, flowers=['yellow', 'white'], seed=3); pot(p, 1.72, -.55, 0, .14, ['coral', 'white'], seed=3)
@part
def balloon(p):
    cols = ('coral', 'cream', 'straw', 'cream'); prof = [(.30, 0), (.46, .20), (.78, .55), (1.16, 1.05), (1.44, 1.65), (1.52, 2.2), (1.42, 2.72), (1.10, 3.18), (.62, 3.46), (.02, 3.55)]
    for k in range(12):
        q = lambda u, v: (lambda R, z, a: (R * (1 + .045 * math.sin(u * PI)) * math.cos(a), R * (1 + .045 * math.sin(u * PI)) * math.sin(a), 2.0 + z))(float(np.interp(v, np.linspace(0, 1, 10), [r for r, _ in prof])), float(np.interp(v, np.linspace(0, 1, 10), [z for _, z in prof])), (k + u) * PI / 6)
        p.sheet(q, 4, 12, cols[k % 4], thick=.03, grad=.22, tx='cloth', sway=.05); p.rail([Vector(q(0, v)) for v in np.linspace(0, 1, 11)], .035, .03, 'straw2', up=(math.cos(k * PI / 6), math.sin(k * PI / 6), 0), tx='cloth', sway=.05)
    band = lambda u, v: (lambda a: ((1.605 + .035 * abs(math.sin(a * 6)) - .05 * v) * math.cos(a), (1.605 + .035 * abs(math.sin(a * 6)) - .05 * v) * math.sin(a), 4.06 + v * .30))(u * 2 * PI); p.sheet(band, 60, 2, 'teal', thick=.02, tx='cloth', sway=.05); [star(p, 1.70 * math.cos(a), 1.70 * math.sin(a), 4.20, .13) for a in (-PI / 2, -PI / 2 + .75, -PI / 2 - .75)]
    p.torus((0, 0, 2.02), .31, .03, 'wood', n=16, m=5); p.cyl((0, 0, .08), .42, .56, 'honey', r2=.50, n=16, bev=.05, tx='cloth', edge=.4)
    for i in range(5): p.torus((0, 0, .14 + i * .11), .432 + i * .018, .022, 'wood3' if i % 2 else 'honey', n=18, m=5, tx='cloth')
    p.torus((0, 0, .66), .50, .055, 'wood', n=18, m=7, tx='wood'); [p.tube([(.48 * math.cos(a), .48 * math.sin(a), .66), (.33 * math.cos(a), .33 * math.sin(a), 2.05)], .013, 'straw3', n=4, tx='cloth') for a in np.arange(8) * PI / 4]; p.cyl((0, 0, 1.42), .12, .12, 'iron', n=10); [p.tube([(.12 * math.cos(a), .12 * math.sin(a), 1.45), (.40 * math.cos(a), .40 * math.sin(a), 1.10)], .01, 'iron', n=4) for a in np.arange(4) * PI / 2]
    for a in (.3, 1.7, 3.3, 4.4, 5.5): sack(p, .58 * math.cos(a), .58 * math.sin(a), .24, .075); p.tube([(.58 * math.cos(a), .58 * math.sin(a), .40), (.52 * math.cos(a), .52 * math.sin(a), .66)], .008, 'dark', n=4)
    for a in (.6, 2.7, 4.7): p.tube([(.46 * math.cos(a), .46 * math.sin(a), .3), (1.15 * math.cos(a), 1.15 * math.sin(a), .02)], .010, 'straw3', n=4, tx='cloth'); p.beam((1.13 * math.cos(a), 1.13 * math.sin(a), -.05), (1.18 * math.cos(a), 1.18 * math.sin(a), .16), .05)
@part
def campfire(p):
    for i in range(11): a = i * 2 * PI / 11; p.boulder((.52 * math.cos(a), .52 * math.sin(a), .09), .15 + .03 * (i % 3), ('stone', 'stone2', 'grey')[i % 3], (1, 1, .85), 10, 2, seed=i)
    p.cyl((0, 0, .0), .42, .03, 'dark', n=14, bev=0, tx='none'); [p.ball((.16 * math.cos(a), .16 * math.sin(a), .05), .06, 'orange', sub=1, glow=.9) for a in np.arange(5) * 1.257]
    for i in range(5): a = i * PI / 2.5 + .2; p.tube([(.42 * math.cos(a), .42 * math.sin(a), .07), (-.12 * math.cos(a), -.12 * math.sin(a), .36)], .072, 'wood' if i % 2 else 'wood2', n=8, tx='bark', long=0); p.cyl((.43 * math.cos(a), .43 * math.sin(a), .065), .058, .02, 'cream2', rot=(0, PI / 2 + .5, a), n=8, bev=0, tx='wood')
    p.meta = dict(fire=[0, 0, .2])
def log_(p, a, b, r, col='wood3', n=11):
    """一段原木：树皮、浅色切面、年轮。"""
    a, b = Vector(a), Vector(b); d = (b - a).normalized(); q = Part('l'); L = (b - a).length; q.tube([(0, 0, 0), (0, 0, L * .33), (.01, .01, L * .66), (0, 0, L)], r, col, n=n, tx='bark', long=2, cap=False, var=.12); [(q.cyl((0, 0, z), r * .97, .012, 'cream2', n=n, bev=0, tx='wood', edge=0), q.torus((0, 0, z + s * .008), r * .55, r * .045, 'wood3', n=10, m=4), q.torus((0, 0, z + s * .008), r * .95, r * .06, 'wood2', n=n, m=4), q.ball((0, 0, z), r * .16, 'wood3', sub=1, sq=(1, 1, .3))) for z, s in ((-.006, -1), (L - .006, 1))]; M = Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4(); M.translation = a; q.V = [M @ v for v in q.V]; p.put(q)
@part
def logseat(p): log_(p, (-.6, 0, .2), (.6, 0, .2), .2); p.beam((-.36, 0, .02), (-.34, 0, .06), .30, .5, 'wood2'); p.beam((.34, 0, .02), (.36, 0, .06), .30, .5, 'wood2'); p.leaves([(.2, .17, .30, .06)], 'lime', size=.06, seed=1)
@part
def firewood(p): [log_(p, (-.4 + .03 * ((i * 7 + j) % 3), (i % 3 - 1 + .5 * (j % 2)) * .245, .13 + j * .205), (.38 + .03 * ((i + j) % 3), (i % 3 - 1 + .5 * (j % 2)) * .245, .13 + j * .205), .12, 'wood3' if (i + j) % 2 else 'wood', 9) for j in range(3) for i in range(3 - j)]
@part
def pier(p):
    """码头：宽窄不一的旧木板、钉头、缠绳的桩、救生圈、灯笼和缆绳。"""
    g = random.Random(4); y = .46
    while y > -5.35:
        w = g.uniform(.24, .36); o = g.uniform(-.04, .04); p.box((o, y - w / 2, .085 + g.uniform(-.012, .012)), (1.50 + g.uniform(-.06, .10), w - .022, .09), g.choice(('wood3', 'honey', 'wood3', 'straw2')), r=.022, rot=(g.uniform(-.02, .02), 0, g.uniform(-.018, .018)), tx='wood', long=0, tone=.14); [p.ball((o + s * .60, y - w / 2, .135), .017, 'dark', sub=1, sq=(1, 1, .5), occ=False) for s in (-1, 1)]; y -= w
    for sx in (-1, 1): p.beam((sx * .60, .4, -.02), (sx * .60, -5.3, -.02), .14, col='wood2')
    for k, y in enumerate((.2, -1.7, -3.6, -5.2)):
        for sx in (-1, 1): h = .52 + .10 * ((k + (sx > 0)) % 2); p.tube([(sx * .85, y, -.9), (sx * .85, y, -.2), (sx * .86, y, h)], .145, 'wood', n=12, tx='bark', long=2); p.cyl((sx * .86, y, h - .01), .155, .05, 'wood3', n=12, bev=.018, tx='wood'); [p.torus((sx * .855, y, .20 + j * .042), .155, .022, 'straw3', n=14, m=5, tx='cloth') for j in range(3 if (k + (sx > 0)) % 2 else 2)]
    for sx in (-1, 1):
        for a, b in ((.2, -1.7), (-1.7, -3.6), (-3.6, -5.2)): p.tube([(sx * .86, a + (b - a) * t, .42 - .20 * math.sin(t * PI)) for t in np.linspace(0, 1, 9)], .022, 'straw3', n=6, tx='cloth')
    p.torus((-1.0, -1.7, .30), .20, .055, 'white', n=18, m=8, rot=(PI / 2, 0, PI / 2), tx='cloth'); [p.torus((-1.0, -1.7 + .20 * math.cos(a), .30 + .20 * math.sin(a)), .058, .014, 'red', n=8, m=4, rot=(PI / 2 - a, 0, 0)) for a in np.arange(4) * PI / 2 + .78]
    p.beam((.86, -5.2, .5), (.86, -5.2, 1.42), .07); p.beam((.90, -5.2, 1.36), (.52, -5.2, 1.40), .06); lantern(p, .56, -5.2, 1.02, 1.05, .03); p.torus((-.42, -4.75, .15), .15, .028, 'straw3', n=16, m=5, tx='cloth'); p.torus((-.42, -4.75, .19), .11, .026, 'straw3', n=14, m=5, tx='cloth')
# ============ 桥、路边物件 ============
@part
def bridgeS(p):
    g = random.Random(2); f = lambda t: .55 * math.sin(t * PI); N = 14; ang = lambda t: -math.atan(.55 * PI / 3.4 * math.cos(t * PI))
    for i in range(N):
        t = (i + .5) / N; x = (t - .5) * 3.5; y = -.66
        while y < .64: w = min(g.uniform(.24, .46), .66 - y); w = .66 - y if .66 - y - w < .15 else w; p.box((x, y + w / 2, f(t) + .0), (.236, w - .016, .15), g.choice(STONES), r=.035, seg=1, rot=(0, ang(t), 0), tone=.1); y += w
        for sy in (-1, 1): p.box((x, sy * .74, f(t) - .05), (.245, .17, .30), g.choice(STONES), r=.045, rot=(0, ang(t), 0), tone=.1)
    for i in range(9):
        t = (i + .5) / 9; x = (t - .5) * 3.5; [p.box((x, sy * .74, f(t) + .22), (.37, .15, .20), g.choice(STONES), r=.045, rot=(0, ang(t), 0), tone=.1) for sy in (-1, 1)]; [p.box((x, sy * .74, f(t) + .36), (.385, .22, .10), 'stone3', r=.035, rot=(0, ang(t), 0), tone=.06) for sy in (-1, 1)]
    for sx in (-1, 1):
        for sy in (-1, 1): p.box((sx * 1.78, sy * .74, .22), (.36, .34, .72), 'stone2', r=.05, tone=.08); p.box((sx * 1.78, sy * .74, .61), (.44, .42, .10), 'stone3', r=.035); p.ball((sx * 1.78, sy * .74, .80), .16, 'stone3', sub=2, tx='stone'); (sx * sy > 0) and p.leaves([(sx * 1.78, sy * .92, .10, .17), (sx * 1.62, sy * .95, .06, .12)], 'ivy', size=.11, seed=sx + 3, flowers=['white', 'pink'])
    p.ivy(lambda u, v: ((-1.5 + u * 1.2, -.84, f(.5 + (-1.5 + u * 1.2) / 3.5) + .34 - v * .5), (0, -1, .1)), 44, seed=5, keep=lambda u, v: v < .4 + .5 * math.sin(u * 8) ** 2)
@part
def bridgeW(p):
    g = random.Random(6); f = lambda t: .4 * math.sin(t * PI)
    for i in range(15): t = (i + .5) / 15; p.box(((t - .5) * 3.25, g.uniform(-.02, .02), f(t)), (.20, 1.30 + g.uniform(-.04, .06), .085), g.choice(('wood3', 'honey', 'straw2')), r=.02, rot=(0, -math.atan(.4 * PI / 3.2 * math.cos(t * PI)), g.uniform(-.02, .02)), tx='wood', long=1, tone=.13); [p.ball(((t - .5) * 3.25, s * .52, f(t) + .047), .014, 'dark', sub=1, occ=False) for s in (-1, 1)]
    for sy in (-1, 1):
        p.rail([((t - .5) * 3.2, sy * .52, f(t) - .10) for t in np.linspace(0, 1, 9)], .10, .13, 'wood2')
        for k, t in enumerate((.02, .26, .5, .74, .98)): p.beam(((t - .5) * 3.2, sy * .64, f(t) - .12), ((t - .5) * 3.2, sy * .66, f(t) + .60), .10); p.ball(((t - .5) * 3.2, sy * .66, f(t) + .62), .062, 'wood3', sub=1)
        p.rail([((t - .5) * 3.3, sy * .66, f(t) + .50) for t in np.linspace(.0, 1, 11)], .075, .065, 'wood3', edge=.6); p.rail([((t - .5) * 3.2, sy * .65, f(t) + .27) for t in np.linspace(.02, .98, 11)], .05, .05, 'wood')
    p.ivy(lambda u, v: ((-1.62 + u * .7, -.72, f(max(0, .5 + (-1.62 + u * .7) / 3.2)) + .55 - v * .6), (0, -1, .1)), 24, seed=2)
@part
def bed(p):
    """花坛：一圈小圆石，里面高低错落的花。"""
    g = random.Random(4); [p.boulder((.74 * math.cos(a) * (1 if abs(math.cos(a)) < .8 else 1.02), .36 * math.sin(a), .05), g.uniform(.075, .11), g.choice(STONES), (1.1, .9, .85), 8, 2, seed=i) for i, a in enumerate(np.arange(17) / 17 * 2 * PI)]
    p.leaves([(-.44, 0, .10, .20), (-.12, .06, .14, .22), (.20, -.03, .11, .20), (.48, .03, .10, .18)], 'green', size=.12, dens=.75, seed=1, sway=.12)
    for i in range(30): x, y = g.uniform(-.62, .62), g.uniform(-.24, .24); z = .22 + .10 * math.cos(x * 2.2) + g.uniform(-.02, .09); c = ('yellow', 'pink', 'coral')[int((x + .62) / .42) % 3] if g.random() < .72 else 'white'; p.flower((x, y, z), (g.uniform(-.4, .4), g.uniform(-.7, .1), 1), g.uniform(.055, .078), c, sway=.2, seed=i)
@part
def lavbed(p): [lavender(p, (i % 4 - 1.5) * .36 + .10 * (i // 4 % 2), (i // 4 - .5) * .38, .46 + .06 * (i % 3), i + 20, 5) for i in range(8)]; [p.boulder((x, y, .03), .07, 'stone', (1.2, .9, .8), 8, 2, seed=k) for k, (x, y) in enumerate(((-.8, -.3), (.82, .2), (-.76, .28), (.1, -.42)))]
def bloom(p, c, mid='yellow2'):
    g = random.Random(sum(map(ord, c)) % 97)
    for k, (x, y, h) in enumerate(((0, 0, .30), (.15, .08, .22), (-.13, .09, .25), (.05, -.13, .18))): a = g.uniform(0, 6); p.tube([(x, y, 0), (x + .02 * math.cos(a), y + .02 * math.sin(a), h * .5), (x, y, h)], .011, 'green2', n=4, sway=.5, tx='none'); p.flower((x, y, h), (g.uniform(-.3, .3), g.uniform(-.7, -.1), 1), .088, c, mid, sway=.5, seed=a); [p.leaf((x, y, .02), (math.cos(b), math.sin(b), .7), (-math.cos(b), -math.sin(b), 1), .15, .055, C['green2'], C['green3'], .2) for b in (a, a + 2.6)]
@part
def flowerY(p): bloom(p, 'yellow', 'tang2')
@part
def flowerP(p): bloom(p, 'pink')
@part
def flowerW(p): bloom(p, 'white')
@part
def tulip(p):
    for k, (x, y, h, c) in enumerate(((0, 0, .32, 'red'), (.13, .06, .26, 'yellow'), (-.12, .07, .28, 'pink'), (.04, -.12, .22, 'red'))): p.tube([(x, y, 0), (x + .01, y, h)], .012, 'green2', n=4, sway=.5, tx='none'); p.lathe([(0, 0), (.040, .015), (.052, .055), (.040, .105), (.030, .10), (.02, .05)], c, n=8, c=(x + .01, y, h - .01), sway=.5, grad=.35, tx='none', wob=.12); [p.leaf((x, y, .01), (math.cos(b) * .4, math.sin(b) * .4, 1), (-math.cos(b), -math.sin(b), .3), .20, .055, C['green2'], C['green3'], .2) for b in (k * 2, k * 2 + 2.8)]
@part
def clover(p):
    g = random.Random(3)
    for i in range(11): a, q = i * 2.4, .06 + .045 * math.sqrt(i) * 1.5; x, y, h = q * math.cos(a), q * math.sin(a), g.uniform(.03, .08); [p.leaf((x, y, h), (math.cos(a + b), math.sin(a + b), .10), (0, 0, 1), .072, .070, hexc('4f9a44'), hexc('9bd276'), .1, .05) for b in (0, 2.09, 4.19)]
    [p.flower((x, y, .13), (0, -.3, 1), .042, 'white', 'cream', sway=.2, seed=x * 9) for x, y in ((.08, .05), (-.1, -.06))]
@part
def reed(p):
    g = random.Random(3)
    for i in range(12): a, q = g.uniform(0, 6.3), g.uniform(0, .16); b = g.uniform(0, 6.3); x, y = q * math.cos(a), q * math.sin(a); p.leaf((x, y, -.08), (math.cos(b) * .28, math.sin(b) * .28, 1), (math.cos(b), math.sin(b) - .3, .3), g.uniform(.45, .8), .05, hexc('3f7d3a'), hexc('a9cf5e'), .5, .1)
    for x, y, h in ((.05, 0, .82), (-.08, .05, .70), (.0, -.09, .62)): p.tube([(x, y, 0), (x * 1.4, y, h)], .010, 'green2', n=4, sway=.6, tx='none'); p.cyl((x * 1.4, y, h - .02), .030, .16, 'wood2', n=7, bev=.015, sway=.6, tx='cloth')
@part
def mushroom(p): [mushroom_(p, x, y, 0, s, c) for x, y, s, c in ((0, 0, 1.2, 'red'), (.21, .06, .8, 'red'), (-.16, .10, .7, 'tang'))]
@part
def rockA(p): p.boulder((0, 0, .20), .54, 'stone2', (1.1, .85, .72), 16, 3, 1); p.boulder((.48, .10, .09), .30, 'stone', (1, .9, .72), 12, 2, 2); p.boulder((-.42, -.22, .05), .19, 'stone3', (1, .9, .72), 10, 2, 3); p.leaves([(.18, -.36, .05, .09), (-.12, -.42, .03, .07)], 'green', size=.09, seed=2)
@part
def rockB(p): p.boulder((0, 0, .09), .21, 'stone', (1.1, .9, .72), 10, 2, 4); p.boulder((.19, -.07, .04), .10, 'stone3', (1, .9, .8), 8, 2, 5)
@part
def fence(p):
    g = random.Random(2)
    for i in range(5): x = -.6 + i * .3; h = .56 + g.uniform(-.03, .03); plate(p, x, -.01, h / 2, 1, [(-.066, -h / 2), (-.066, h / 2 - .07), (0, h / 2), (.066, h / 2 - .07), (.066, -h / 2)], 'white', .05, tx='wood', long=2, tone=.05); [p.ball((x, -.065, z), .011, 'iron', sub=1, occ=False) for z in (.17, .38)]
    [p.beam((-.76, .02, z), (.76, .02, z + .01), .075, .04, 'white', tx='wood') for z in (.17, .38)]
@part
def lamp(p):
    """街灯：石座、铸铁灯柱、花枝托、挂一小盆花。"""
    p.cyl((0, 0, -.02), .19, .12, 'stone2', n=8, bev=.03); p.lathe([(0, .08), (.12, .08), (.12, .13), (.07, .20), (.075, .24), (.045, .30), (.04, 1.30), (.065, 1.33), (.065, 1.37), (.04, 1.40), (.09, 1.46), (.10, 1.49), (0, 1.49)], 'dark', n=12, edge=.6); p.torus((0, 0, .62), .05, .016, 'gold', n=12, m=5)
    p.cyl((0, 0, 1.49), .115, .29, 'warm', r2=.165, n=6, glow=1, bev=0); [p.beam((.125 * math.cos(a), .125 * math.sin(a), 1.48), (.175 * math.cos(a), .175 * math.sin(a), 1.79), .024, col='dark', r=.006) for a in np.arange(6) * PI / 3]; p.lathe([(.245, 0), (.25, .025), (.17, .10), (.09, .17), (.05, .20), (0, .21)], 'dark', n=6, c=(0, 0, 1.78), edge=.7); p.ball((0, 0, 2.02), .04, 'gold', sub=1)
    p.tube([(.04, 0, 1.18), (.18, 0, 1.24), (.27, 0, 1.16), (.27, 0, 1.08)], .014, 'dark', n=5); p.tube([(.04, 0, 1.02), (.14, 0, 1.10), (.18, 0, 1.22)], .010, 'dark', n=5); p.lathe([(0, 0), (.05, .01), (.085, .08), (.08, .09), (0, .08)], 'wood', n=10, c=(.27, 0, .96)); p.leaves([(.27, 0, 1.05, .085), (.23, -.05, 1.0, .06), (.32, -.04, .99, .06)], 'ivy', size=.07, dens=.8, flowers=['coral', 'white', 'pink'], fsize=.035, seed=4); p.meta = dict(lamp=[0, 0, 1.62])
@part
def bench(p):
    [p.box((0, y, .37 + .012 * abs(k - 1)), (1.24, .135, .05), 'wood3', r=.018, tone=.12) for k, y in enumerate((-.17, -.02, .13))]; [p.box((0, .235 + .03 * k, .55 + k * .16), (1.24, .045, .135), 'honey' if k else 'wood3', r=.018, rot=(-.16, 0, 0), tone=.1) for k in range(2)]
    for x in (-.50, .50): p.rail([(x, -.24, .0), (x, -.20, .32), (x, .18, .33), (x, .24, .60), (x, .30, .84)], .06, .065, 'iron', up=(1, 0, 0)); p.rail([(x, .20, .33), (x, .28, .0)], .055, .055, 'iron', up=(1, 0, 0)); p.rail([(x, -.22, .30), (x, -.24, .54), (x, -.05, .60), (x, .22, .56)], .05, .04, 'iron', up=(1, 0, 0)); [p.ball((x, y, .405), .016, 'gold', sub=1, occ=False) for y in (-.17, .13)]
def canopy(p, x, z, R, c1, c2, n, tilt=0, drop=.46):
    """伞面：一瓣一瓣的布，伞骨、荷叶边、布缝。"""
    f = lambda u, v: (lambda a: (x + (R * v * (1 - .035 * (1 - abs(math.cos(a * n / 2))) * v)) * math.cos(a), R * v * (1 - .035 * (1 - abs(math.cos(a * n / 2))) * v) * math.sin(a), z - drop * v ** 1.35 - .035 * abs(math.sin(a * n / 2)) * v + tilt * v * math.cos(a)))(u * 2 * PI); p.sheet(f, n * 4, 5, c1, thick=.022, stripes=(c2, n), tx='cloth', sway=.05, grad=.2)
    for i in range(n):   # 荷叶边
        p.sheet(lambda u, v: tuple(Vector(f((i + u) / n, .995)) + Vector((0, 0, -v * (.045 + .065 * math.sin(u * PI))))), 6, 1, c2 if i % 2 else c1, thick=.016, tx='cloth', sway=.08, grad=0)
        p.tube([Vector(f(i / n, v)) - Vector((0, 0, .03)) for v in (.05, .5, .97)], .010, 'wood', n=4)
@part
def cafe(p):
    p.lathe([(0, 0), (.28, 0), (.28, .03), (.10, .07), (.045, .12), (0, .12)], 'iron', n=16, edge=.4); p.cyl((0, 0, .05), .035, 1.92, 'wood3', n=8, bev=0); p.lathe([(0, .55), (.50, .55), (.54, .575), (.54, .60), (.50, .62), (0, .62)], 'wood3', n=24, edge=.4); p.lathe([(0, .621), (.40, .621), (.58, .615), (.60, .50), (.56, .47), (.55, .60)], 'white', n=24, wob=.03, tx='cloth'); canopy(p, 0, 1.98, 1.02, 'coral', 'white', 8); p.lathe([(0, 0), (.05, .01), (.03, .05), (.05, .09), (0, .14)], 'gold', n=8, c=(0, 0, 1.97))
    mug(p, .24, -.20, .625, .5); p.cyl((-.20, -.16, .625), .13, .015, 'white', n=14, bev=.004, tx='none'); p.lathe([(0, 0), (.09, 0), (.095, .06), (0, .075)], 'straw2', n=10, c=(-.20, -.16, .64)); p.lathe([(0, .05), (.095, .06), (.08, .095), (0, .10)], 'pink', n=10, c=(-.20, -.16, .64)); p.ball((-.20, -.16, .75), .025, 'red', sub=1); p.lathe([(0, 0), (.04, 0), (.055, .06), (.03, .11), (.038, .13), (0, .12)], 'blue2', n=10, c=(.02, .24, .625)); [p.flower((.02 + dx, .24, .80 + dz), (dx * 4, -.5, 1), .045, c, seed=dz * 40) for dx, dz, c in ((0, .03, 'yellow'), (.05, 0, 'white'), (-.05, -.01, 'pink'))]
    stool_(p, -.85, -.1); stool_(p, .85, .05); stool_(p, .1, -.86); [p.cyl((x, y, .395), .175, .035, 'coral', n=12, bev=.015, tx='cloth') for x, y in ((-.85, -.1), (.1, -.86))]
@part
def parasol(p): p.tube([(0, 0, -.05), (.06, 0, .8), (.12, 0, 1.78)], .035, 'white', n=8, tx='wood'); p.ball((0, 0, .0), .16, 'sand', sub=2, sq=(1, 1, .5), tx='none'); canopy(p, .12, 1.84, 1.02, 'blue', 'white', 8, tilt=.06, drop=.42); p.ball((.12, 0, 1.88), .055, 'gold', sub=2)
@part
def barrel(p): barrel_(p, 0, 0, 0)
@part
def crateA(p): crate(p, 0, 0, 0, .62, 'orange', 'orange', 1); [fruit(p, x, y, .06, 'orange', .075) for x, y in ((.40, -.18), (.46, -.02))]
@part
def crateB(p): crate(p, 0, 0, 0, .62, 'apple', 'apple', 2); fruit(p, -.40, -.16, .06, 'apple', .07)
@part
def cart(p):
    [p.box((0, -.30 + .15 * k, .50), (1.32, .14, .06), 'wood3', r=.015, tone=.12) for k in range(5)]; [p.box((0, s * .385, .60 + .115 * k), (1.34, .045, .105), 'wood' if k else 'wood3', r=.014, tone=.12) for s in (-1, 1) for k in range(2)]; [p.box((s * .645, 0, .60 + .115 * k), (.045, .76, .105), 'wood3', r=.014, tone=.12) for s in (-1, 1) for k in range(2)]; [p.box((s * .645, e * .385, .64), (.075, .075, .36), 'wood2', r=.018) for s in (-1, 1) for e in (-1, 1)]
    for s in (-1, 1): p.torus((.1, s * .48, .34), .30, .040, 'wood', n=22, m=8, rot=(PI / 2, 0, 0)); p.torus((.1, s * .48, .34), .335, .016, 'iron', n=22, m=5, rot=(PI / 2, 0, 0)); p.cyl((.1, s * .48, .34), .065, .12, 'iron', rot=(PI / 2, 0, 0), n=10, bev=.015); [p.beam((.1, s * .48, .34), (.1 + .29 * math.cos(a), s * .48, .34 + .29 * math.sin(a)), .035, col='wood3') for a in np.arange(8) * PI / 4]; p.rail([(-.58, s * .30, .50), (-.95, s * .29, .58), (-1.26, s * .27, .56)], .055, .05, 'wood')
    p.cyl((.1, 0, .34), .035, .9, 'iron', rot=(PI / 2, 0, 0), n=8, bev=0); p.beam((-.52, 0, .02), (-.52, 0, .48), .06)
    p.leaves([(-.42, -.05, .70, .22), (-.12, .08, .74, .22), (.16, -.06, .72, .22), (.44, .05, .70, .20)], 'green', size=.13, dens=.7, seed=2, sway=.1); g = random.Random(5)
    for i in range(34): x = g.uniform(-.58, .58); y = g.uniform(-.32, .30); p.flower((x, y, .86 + .05 * math.sin(x * 11) - abs(y) * .15 + g.uniform(-.02, .06)), (x * .5, -.45 + y, 1), g.uniform(.06, .085), ('pink', 'coral', 'yellow', 'lav')[int((x + .58) / .3)] if g.random() < .75 else 'white', sway=.15, seed=i)
@part
def signpost(p):
    p.beam((0, 0, -.05), (.02, 0, 1.46), .13, r=.03); p.cyl((0, 0, -.02), .16, .08, 'stone2', n=9, bev=.03); arrow = lambda s: [(-.42 * s, -.10), (-.42 * s, .10), (.30 * s, .10), (.44 * s, 0), (.30 * s, -.10)][:: 1 if s > 0 else -1]
    for s, z, c in ((1, 1.24, 'wood3'), (-1, .98, 'honey'), (1, .72, 'straw2')): plate(p, s * .13, -.07, z, 1, arrow(s), c, .05, .08 * s, tx='wood', long=0); [p.ball((s * .13 + dx, -.13, z), .014, 'iron', sub=1, occ=False) for dx in (-.10, .10)]; p.box((s * .15, -.125, z), (.36, .012, .022), 'wood2', r=.004, seg=1, rot=(0, 0, .08 * s), occ=False); p.box((s * .10, -.125, z - .045), (.24, .012, .018), 'wood2', r=.004, seg=1, rot=(0, 0, .08 * s), occ=False)
    p.ball((.02, 0, 1.50), .085, 'wood3', sub=2); p.leaves([(-.14, -.06, .04, .10), (.13, .04, .03, .08)], 'green', size=.09, flowers=['white', 'yellow'], fsize=.04, seed=2)
@part
def board(p):
    [p.beam((x, 0, -.02), (x, 0, 1.55), .13) for x in (-.78, .78)]; [p.box((0, 0, .60 + .152 * k), (1.50, .05, .145), 'wood3' if k % 2 else 'honey', r=.012, tone=.1) for k in range(6)]; [p.beam((-.80, -.03, z), (.80, -.03, z), .09, .08) for z in (.50, 1.46)]; f = lambda u, v: ((u - .5) * 2.0, (v - .5) * .74, 1.80 - .22 * abs(2 * v - 1) ** 1.2 + .04 * (2 * u - 1) ** 2); p.sheet(f, 6, 6, 'wood2', thick=.05, tx='wood'); [shingle(p, f, 8, 2, ('coral', 'rose', 'rose3'), .04, v0=v, v1=v + .5, seed=k, over=1.35) for k, v in enumerate((0, .5))]; caps(p, [(x, 0, 1.86 + .04 * x * x) for x in np.linspace(-1, 1, 7)], .06, ('rose', 'coral'))
    for x, z, w, h, c, r in ((-.48, 1.02, .36, .46, 'white', .05), (-.04, .88, .32, .28, 'straw3', -.06), (.42, 1.06, .34, .42, 'sky', .03), (.02, 1.24, .30, .22, 'pink', .04), (.46, .72, .22, .16, 'white', -.08)): p.sheet(lambda u, v: (x + (u - .5) * w * math.cos(r), -.045 - .02 * v * (1 - v) - .018 * (u * (1 - v)) ** 3, z + (v - .5) * h + (u - .5) * w * r), 3, 4, c, thick=.008, grad=0, var=.03); p.ball((x, -.07, z + h * .44), .022, 'red', sub=1, occ=False); [p.box((x - w * .06 * (k % 2), -.062, z + h * (.18 - .17 * k)), (w * (.66 - .12 * (k % 2)), .004, .018), 'ash', r=0, seg=1, rot=(0, -r, 0), occ=False, edge=0, tx='none') for k in range(3 if h > .25 else 2)]
    lantern(p, -.92, -.10, 1.18, .85, .10); p.leaves([(-.62, -.02, .06, .13), (.68, .0, .05, .12)], 'green', size=.10, flowers=['pink', 'white'], fsize=.045, seed=4)
@part
def mailbox(p): p.beam((0, 0, -.03), (0, .01, .62), .10); p.beam((0, .0, .40), (0, -.14, .58), .05); p.box((0, 0, .64), (.24, .44, .05), 'wood', r=.015); q = lambda u, v: (.125 * math.cos(PI * (1.08 - 1.16 * u)), -.21 + v * .42, .73 + .125 * max(-.55, math.sin(PI * (1.08 - 1.16 * u)))); p.sheet(q, 12, 2, 'red', thick=.022, tx='metal', edge=.5); [p.sheet(lambda u, v: ((u - .5) * .235, y, .665 + v * (.07 + math.sqrt(max(0, .125 ** 2 - ((u - .5) * .235) ** 2)))), 8, 1, 'coral2', thick=.02, tx='metal') for y in (-.205, .205)]; p.ball((0, -.225, .78), .018, 'gold', sub=1); p.box((.145, .06, .86), (.018, .04, .20), 'yellow', r=.006); p.box((.145, .02, .93), (.018, .11, .075), 'yellow', r=.006); p.box((.0, -.235, .72), (.13, .012, .085), 'white', r=.004, seg=1, rot=(.2, .1, 0), tx='none'); p.leaves([(.06, -.06, .03, .09)], 'green', size=.08, flowers=['yellow'], fsize=.04, seed=3)
@part
def well(p):
    g = random.Random(3)
    for k in range(3): n = 11; [p.box((.47 * math.cos(a), .47 * math.sin(a), .09 + k * .165), (.17, 2 * PI * .47 / n - .014, .158), g.choice(STONES), r=.04, rot=(0, 0, a), tone=.1) for a in (np.arange(n) + .5 * (k % 2)) / n * 2 * PI]
    n = 10; [p.box((.47 * math.cos(a), .47 * math.sin(a), .545), (.24, 2 * PI * .49 / n - .012, .08), 'stone3', r=.028, rot=(0, 0, a), tone=.07) for a in np.arange(n) / n * 2 * PI]; pool(p, .39, .32)
    [p.beam((s * .47, 0, .5), (s * .47, 0, 1.44), .09) for s in (-1, 1)]; f = lambda u, v: ((u - .5) * 1.30, (v - .5) * 1.10, 1.76 - .40 * abs(2 * v - 1) ** 1.15 + .05 * (2 * u - 1) ** 2); p.sheet(f, 5, 8, 'wood2', thick=.05, tx='wood'); [shingle(p, f, 6, 3, ('coral', 'rose', 'rose3'), .045, v0=v, v1=v + .5, seed=k, over=1.35) for k, v in enumerate((0, .5))]; caps(p, [(x, 0, 1.83 + .05 * (x / .65) ** 2) for x in np.linspace(-.65, .65, 6)], .055, ('rose', 'coral')); [p.beam((s * .47, 0, 1.38), (s * .47, -.34, 1.42), .05) for s in (-1, 1)]
    p.cyl((0, 0, 1.12), .06, .92, 'wood3', rot=(0, PI / 2, 0), n=10, bev=0, tx='wood'); [p.torus((-.10 + k * .035, 0, 1.12), .068, .016, 'straw3', n=10, m=4, rot=(0, PI / 2, 0), tx='cloth') for k in range(6)]; p.tube([(.56, 0, 1.12), (.62, 0, 1.12), (.62, 0, .96), (.72, 0, .96)], .018, 'iron', n=5); p.tube([(0, -.06, 1.1), (0, -.05, .84)], .012, 'straw3', n=4, tx='cloth'); p.lathe([(0, 0), (.09, 0), (.12, .18), (.10, .18), (0, .05)], 'wood3', n=12, c=(0, -.05, .60)); p.torus((0, -.05, .74), .116, .010, 'iron', n=12, m=4); p.torus((0, -.05, .78), .11, .010, 'iron', n=12, m=4, rot=(PI / 2, 0, 0), arc=.5)
    p.leaves([(-.52, -.22, .06, .13), (.50, -.26, .05, .11)], 'ivy', size=.10, flowers=['white', 'pink'], fsize=.045, seed=3); p.ivy(lambda u, v: (lambda a: ((.57 * math.cos(a), .57 * math.sin(a), .05 + v * .5), (math.cos(a), math.sin(a), .1)))(-2.9 + u * .9), 22, seed=6)
@part
def picnic(p):
    p.sheet(lambda u, v: ((u - .5) * 1.7 + .03 * math.sin(v * 9), (v - .5) * 1.3 + .02 * math.sin(u * 11), .03 + .016 * math.sin(u * 9 + v * 5) + .012 * math.sin(u * 17)), 24, 10, 'red', thick=.022, stripes=('white', 6), grad=0, tx='cloth'); p.lathe([(0, 0), (.22, 0), (.28, .20), (.29, .22), (.25, .22), (0, .06)], 'honey', n=16, c=(.35, .2, .05), tx='cloth', edge=.4); p.torus((.35, .2, .26), .275, .020, 'wood3', n=18, m=5, tx='cloth'); p.torus((.35, .2, .26), .24, .020, 'wood', rot=(PI / 2, 0, .3), arc=.5, n=14, tx='wood')
    g = random.Random(2); [fruit(p, .35 + .11 * math.cos(a), .2 + .11 * math.sin(a), .22, k, .07, g) for a, k in ((0, 'apple'), (1.6, 'lemon'), (3.1, 'plum'), (4.6, 'orange'))]; p.tube([(.30, .26, .20), (.18, .34, .46)], .045, 'straw2', n=8, r2=.035, tx='plaster'); [fruit(p, -.25 + i * .15, -.32 + .06 * (i % 2), .10, k, .065, g) for i, k in enumerate(('berry', 'berry', 'lime'))]
    p.cyl((-.45, .20, .045), .19, .022, 'white', n=18, bev=.006, tx='none'); p.lathe([(0, 0), (.13, 0), (.13, .09), (0, .10)], 'straw3', n=16, c=(-.45, .20, .068), tx='plaster'); p.lathe([(0, .07), (.135, .075), (.13, .115), (0, .125)], 'pink', n=16, c=(-.45, .20, .068), wob=.02, tx='none'); p.ball((-.45, .20, .21), .03, 'red', sub=1); mug(p, -.05, .02, .05, .42); mug(p, -.12, -.12, .05, .42)
@part
def towel(p): p.sheet(lambda u, v: ((u - .5) * .72, (v - .5) * 1.5, .03 + .012 * math.sin(v * 14 + u * 2) + .01 * math.sin(u * 9)), 15, 12, 'straw', thick=.022, stripes=('coral', 5), grad=0, tx='cloth'); [p.tube([(x, e * .76, .03), (x + .01, e * .81, .015)], .008, 'cream', n=4) for x in np.linspace(-.34, .34, 13) for e in (-1, 1)]; p.cyl((0, .62, .10), .075, .52, 'white', rot=(0, PI / 2, 0), n=12, bev=.03, tx='cloth'); p.sheet(lambda u, v: (.10 + .16 * u, -.30 + .22 * v + .03 * u, .055 + .025 * math.sin(v * PI)), 3, 3, 'blue', thick=.02, tx='cloth')
@part
def castle(p):
    p.lathe([(0, 0), (.56, 0), (.52, .08), (.44, .13), (0, .15)], 'sand', n=16, wob=.04); p.box((0, .02, .22), (.44, .34, .24), 'sand', r=.03)
    for x, y, h in ((-.25, -.14, 0), (.25, -.14, 0), (-.25, .18, .02), (.25, .18, .02), (0, .04, .22)): p.cyl((x, y, .1), .12, .34 + h, 'sand', r2=.095, n=12, bev=.01); p.cyl((x, y, .43 + h), .105, .05, 'sand', r2=.12, n=12, bev=.01); [p.box((x + .10 * math.cos(a), y + .10 * math.sin(a), .505 + h), (.045, .05, .05), 'sand', r=.01, seg=1, rot=(0, 0, a)) for a in np.arange(5) * 1.257]
    p.sheet(lambda u, v: arch(u, v, 0, -.165, .12, .11, .17), 8, 1, 'wood2', thick=.02); p.tube([(0, .04, .72), (0, .04, 1.02)], .010, 'wood', n=4); p.sheet(lambda u, v: (.005 + u * .17, .04 + .015 * math.sin(u * 6), .92 + (v - .5) * .12 * (1 - u)), 4, 2, 'coral', thick=.01, tx='cloth', sway=.2)
    p.lathe([(0, 0), (.07, 0), (.095, .15), (.08, .15), (0, .03)], 'coral', n=12, c=(.52, -.36, .01)); p.torus((.52, -.36, .15), .088, .008, 'white', n=12, m=4, rot=(.5, 0, 0)); p.beam((-.50, -.42, .03), (-.34, -.34, .06), .025, col='wood3'); p.ball((-.55, -.45, .03), .06, 'teal', sub=1, sq=(1.3, .9, .3), tx='none')
@part
def surf(p):
    for x, c, c2, a in ((-.3, 'teal', 'white', .05), (.3, 'coral', 'straw3', -.05)): p.sheet(lambda u, v: (x + (u - .5) * .44 * math.sin(v * PI * .94 + .1) ** .5 + a * v, .05 - v * .18, v * 1.78), 8, 14, c, thick=.055, grad=.05, edge=.5); p.sheet(lambda u, v: (x + (u - .5) * .10 * math.sin(v * PI * .94 + .1) ** .5 + a * v, .012 - v * .18, v * 1.74 + .02), 2, 12, c2, thick=.02, grad=0); [p.sheet(lambda u, v: (x + (u - .5) * .425 * math.sin(t * PI * .94 + .1) ** .5 + a * t, .014 - t * .18, t * 1.78 + v * .06), 6, 1, c2, thick=.018, grad=0) for t in (.66, .74)]
    p.ball((0, .02, .02), .34, 'sand', sub=2, sq=(1.5, .7, .22), tx='none')
@part
def shell(p):
    N = 9; f = lambda u, v: (lambda a: (.115 * v * math.sin(a), -.05 + .125 * v * math.cos(a) * .9, .015 + .055 * math.sin(v * PI * .75) + .010 * math.cos(u * N * 2 * PI) * v))((u - .5) * 2.4); p.sheet(f, N * 3, 5, hexc('ffd9cc'), thick=.014, grad=.3, tx='none', edge=.5); p.ball((0, -.055, .02), .025, 'cream', sub=1); p.lathe([(0, 0), (.045, .01), (.05, .03), (.03, .06), (.012, .09), (0, .10)], 'cream', n=9, c=(.20, .08, .0), tx='none', edge=.3)
@part
def starfish(p):
    for k in range(5): a = k * 1.2566 + .3; p.tube([(0, 0, .035), (.08 * math.cos(a), .08 * math.sin(a), .032), (.15 * math.cos(a + .12), .15 * math.sin(a + .12), .014)], .048, 'orange', r2=.016, n=7, tx='none'); [p.ball((r * math.cos(a + .05), r * math.sin(a + .05), .075 - r * .28), .009, 'straw3', sub=1, occ=False) for r in (.04, .08, .115)]
@part
def lily(p):
    for x, y, r, c in ((0, 0, .27, 'leaf'), (.40, .16, .19, 'green'), (-.16, .34, .15, 'leaf')): f = lambda u, v: (lambda a: (x + r * v * math.cos(a), y + r * v * math.sin(a), .008 + .022 * v ** 3 + .004 * math.cos(a * 9) * v))(.25 + u * (2 * PI - .5)); p.sheet(f, 18, 3, c, thick=.012, tx='none', edge=.6, grad=0); [p.tube([(x, y, .018), f(u, .9)], .005, 'lime', n=3) for u in (.1, .3, .5, .7, .9)]
    for R, h, n, c in ((.10, .03, 7, 'pink'), (.075, .07, 6, hexc('ffd3e0')), (.045, .10, 5, 'white')): [p.leaf((.05, 0, .025), (math.cos(a), math.sin(a), h * 9), (-math.cos(a) * .5, -math.sin(a) * .5, 1), R + h, .07, hexc('e87aa0'), C[c] if isinstance(c, str) else c) for a in np.arange(n) / n * 2 * PI + h * 9]
    p.ball((.05, 0, .07), .028, 'yellow', sub=1)
@part
def laundry(p):
    for s in (-1, 1): p.beam((s * 1.3, 0, -.02), (s * 1.33, 0, 1.42), .09); p.beam((s * 1.3 - .16, 0, 1.30), (s * 1.3 + .16, 0, 1.32), .06)
    f = lambda t: 1.30 - .16 * math.sin(t * PI); [p.tube([((t - .5) * 2.6, y, f(t)) for t in np.linspace(0, 1, 11)], .010, 'straw3', n=4) for y in (0,)]
    for t, w, h, c, k in ((.15, .42, .52, 'sky', 0), (.38, .40, .44, 'white', 1), (.62, .46, .56, 'coral', 0), (.85, .34, .40, 'straw3', 1)):
        X = (t - .5) * 2.6
        if k: plate(p, X, .0, f(t) - .24, 1, [(-.12, -.22), (-.12, .04), (-.23, -.04), (-.28, .06), (-.12, .20), (-.05, .20), (0, .15), (.05, .20), (.12, .20), (.28, .06), (.23, -.04), (.12, .04), (.12, -.22)][::-1], c, .03, tx='cloth', sway=.3)
        else: p.sheet(lambda u, v: (X + (u - .5) * w, .045 * math.sin(u * 7 + v * 2) * (.3 + v), f(t) - v * h - .01), 8, 7, c, thick=.018, grad=.05, sway=.3, tx='cloth'); [p.sheet(lambda u, v: (X + (u - .5) * w, .045 * math.sin(u * 7 + q * 2) * (.3 + q) - .013, f(t) - q * h - v * .03), 8, 1, 'white', thick=.006, grad=0, sway=.3) for q in (.78, .88)]
        [p.box((X + e * w * .36, 0, f(t) + .01), (.025, .035, .08), 'wood3', r=.005, seg=1) for e in (-1, 1)]
    p.lathe([(0, 0), (.20, 0), (.25, .20), (.22, .20), (0, .06)], 'honey', n=14, c=(.42, -.30, 0), tx='cloth', edge=.4); p.ball((.42, -.30, .18), .19, 'white', sub=2, sq=(1, 1, .5), bump=.3, tx='cloth')
@part
def lights(p):
    for s in (-1, 1): p.beam((s * 2, 0, -.02), (s * 2, 0, 2.12), .11); p.ball((s * 2, 0, 2.17), .085, 'gold', sub=2); p.boulder((s * 2 + .10, -.08, .03), .12, 'stone', (1, .9, .7), 8, 2, seed=s + 3); p.leaves([(s * 2 - .10, .02, .05, .10)], 'green', size=.09, flowers=['white', 'pink'], fsize=.04, seed=s + 2); p.ivy(lambda u, v: (lambda a: ((s * 2 + .07 * math.cos(a), .07 * math.sin(a), .1 + v * 1.3), (math.cos(a), math.sin(a), 0)))(v * 14 + u), 16, size=.08, seed=s + 5)
    f = lambda t: 2.05 - .5 * math.sin(t * PI); p.tube([((t - .5) * 4, 0, f(t)) for t in np.linspace(0, 1, 15)], .012, 'dark', n=4)
    for i in range(11): t = (i + .5) / 11; x = (t - .5) * 4; p.cyl((x, 0, f(t) - .055), .024, .05, 'dark', n=6, bev=0, sway=.1); p.lathe([(0, -.13), (.045, -.11), (.062, -.06), (.045, -.01), (.022, .02), (0, .02)], ('warm', 'coral', 'sky', 'warm', 'pink')[i % 5], n=8, c=(x, 0, f(t) - .05), glow=.95, grad=0, sway=.1)
@part
def bunting(p):
    for s in (-1, 1): p.beam((s * 2, 0, -.02), (s * 2, 0, 2.02), .09, col='white', tx='wood'); [p.torus((s * 2, 0, .3 + k * .32), .062, .018, 'coral', n=10, m=4) for k in range(5)]; p.ball((s * 2, 0, 2.07), .085, 'gold', sub=2); p.boulder((s * 2 + .08, -.08, .03), .11, 'stone', (1, .9, .7), 8, 2, seed=s + 8)
    f = lambda t: 1.95 - .42 * math.sin(t * PI); p.tube([((t - .5) * 4, 0, f(t)) for t in np.linspace(0, 1, 13)], .012, 'white', n=4)
    for i in range(12): t = (i + .5) / 12; p.sheet(lambda u, v: ((t - .5) * 4 + (u - .5) * .29 * (1 - v), .025 * math.sin(v * 3 + i + u * 2), f(t) - v * .36), 3, 4, ('coral', 'straw', 'teal', 'blue', 'white')[i % 5], thick=.014, grad=0, sway=.35, tx='cloth')
@part
def telescope(p): [p.beam((0, 0, .76), (.36 * math.cos(a), .36 * math.sin(a), 0), .05) for a in (.5, 2.6, 4.7)]; p.torus((0, 0, .42), .17, .012, 'gold', n=14, m=4); q = Part('t'); [q.cyl((0, 0, z), r, h, c, n=14, bev=.012, tx='metal') for z, r, h, c in ((-.36, .075, .22, 'blue2'), (-.16, .095, .26, 'blue2'), (.08, .115, .34, 'blue2'), (.40, .135, .06, 'gold'), (-.40, .055, .06, 'gold'), (-.15, .102, .03, 'gold'), (.08, .122, .03, 'gold'))]; q.cyl((0, 0, .455), .11, .01, 'sky', n=14, bev=0, tx='none'); M = eul((-.9, 0, .5)); q.V = [M @ v for v in q.V]; p.put(q, (0, 0, .96)); p.ball((0, 0, .78), .075, 'gold', sub=2); p.box((.42, -.30, .03), (.24, .18, .06), 'red', r=.012, rot=(0, 0, .4))
@part
def boat(p):
    """小划艇：一层压一层的船板、肋骨、座板、桨、缆绳、鱼篓。"""
    hull = lambda k, dz: (lambda u, v: (lambda a, b: (a * 1.05 * k, math.sin(b * PI / 2) * .48 * k * max(0, 1 - abs(a) ** 2.6) ** .5, dz + .42 - .4 * math.cos(b * PI / 2) + .16 * a * a))((u - .5) * 2, (v - .5) * 2)); h = hull(1, 0)
    p.sheet(hull(.96, .025), 18, 8, 'wood3', thick=.03, tx='wood')
    for i in range(5):
        for s in (0, 1): v0, v1 = i / 10, (i + 1.12) / 10; p.sheet(lambda u, v: (lambda q: (lambda t: tuple(Vector(h(.01 + u * .98, t)) + Vector((0, (1 if s else -1) * .018 * (1 - v if not s else 1 - v), 0))))(1 - q if s else q))(v0 + (v1 - v0) * v), 16, 2, 'coral' if i else 'white', thick=.03, tx='wood', edge=.6, tone=.05)
    [p.rail([Vector(hull(1.02, .02)(u, v)) for u in np.linspace(.02, .98, 17)], .085, .055, 'cream2', edge=.6, tx='wood') for v in (0, 1)]; [p.box((x, 0, .30), (.20, .82 - .1 * abs(x), .045), 'wood3', r=.015, tx='wood', long=1, tone=.1) for x in (-.42, .02, .44)]; [p.rail([Vector(hull(.93, .04)(.5 + x / 2.1, v)) for v in np.linspace(.04, .96, 9)], .05, .03, 'wood', up=(1, 0, 0)) for x in (-.62, -.2, .23, .64)]
    for s in (-1, 1): p.tube([(-.78, s * .12, .37), (.62, s * .26, .43)], .020, 'wood3', n=6, tx='wood'); p.sheet(lambda u, v: (-.78 - .36 * u, s * .12 - s * .035 * u + (v - .5) * .13 * math.sin(.5 + u * 2.2), .37 - .015 * u), 5, 3, 'cream', thick=.022, edge=.5)
    p.ball((1.03, 0, .60), .06, 'gold', sub=2); p.torus((.72, 0, .34), .10, .022, 'straw3', n=14, m=5, tx='cloth'); p.torus((.72, 0, .37), .075, .02, 'straw3', n=12, m=5, tx='cloth'); p.lathe([(0, 0), (.09, 0), (.12, .10), (.08, .18), (.10, .21), (0, .16)], 'honey', n=12, c=(-.20, .16, .12), tx='cloth', edge=.4)
@part
def hay(p):
    q = Part('h'); q.cyl((0, 0, 0), .36, .66, 'straw', n=22, bev=.05, var=.2, tx='bark', edge=.3); [q.torus((0, 0, z * 1.0), .366, .016, 'wood3', n=22, m=4) for z in (-.17, .17)]; [[q.torus((0, 0, e * .333), r, .012, 'straw2' if k % 2 else 'straw3', n=16, m=4) for k, r in enumerate((.07, .14, .21, .28))] for e in (-1, 1)]; g = random.Random(2)
    for i in range(46): a = g.uniform(0, 6.3); z = g.uniform(-.33, .33); d = Vector((math.cos(a), math.sin(a), g.uniform(-1, 1))); q.leaf((.35 * math.cos(a), .35 * math.sin(a), z), d, (math.cos(a), math.sin(a), 0), g.uniform(.07, .15), .018, C['straw2'], C['straw3'])
    M = eul((0, PI / 2, 0)); q.V = [M @ v for v in q.V]; [n.rotate(M) for n in q.NX.values()]; p.put(q, (0, 0, .36)); [p.leaf((g.uniform(-.5, .5), g.uniform(-.5, .45), .012), (g.uniform(-1, 1), g.uniform(-1, 1), .05), (0, 0, 1), .16, .02, C['straw2'], C['straw3']) for _ in range(22)]
@part
def veg(p):
    g = random.Random(3); p.box((0, 0, .05), (1.76, .50, .15), 'brown', r=.055, var=.3, tx='stone'); 
    for i in range(6):
        x = -.72 + i * .288; k = i % 3
        if k == 0: fruit(p, x, 0, .19, 'cabbage', .13, g)
        elif k == 1: [p.leaf((x, 0, .11), (math.cos(a) * .45, math.sin(a) * .45, 1), (math.cos(a), math.sin(a), .2), .24, .06, C['green2'], C['green3'], .25) for a in np.arange(7) * .9]; p.ball((x, 0, .12), .055, 'orange', sub=1, tx='none')
        else: p.tube([(x, 0, .1), (x, 0, .54)], .011, 'wood3', n=4); p.leaves([(x, 0, .27, .10), (x, 0, .42, .085)], 'green', size=.09, dens=.5, core=False, seed=i); [fruit(p, x + .085 * math.cos(a), -.03 + .07 * math.sin(a), .22 + .08 * j, 'tomato', .042, g) for j, a in enumerate((3.8, 5.0, 4.4))]
@part
def pumpkin(p): [p.ball((.115 * math.cos(a), .115 * math.sin(a), .16), .15, 'orange', sub=2, sq=(1, .82, 1.0), rot=(0, 0, a), tx='none', grad=.4) for a in np.arange(8) * PI / 4]; p.tube([(0, 0, .27), (.015, 0, .34), (.05, 0, .40)], .032, 'wood3', n=6, r2=.022, tx='bark'); [p.leaf((-.04, .02, .30), (math.cos(a), math.sin(a), .1), (0, 0, 1), .20, .17, C['green2'], C['green3']) for a in (2.6, 4.0)]; p.tube([(.05, .1, .28), (.22, .16, .12), (.34, .06, .02), (.44, .14, .02)], .011, 'green2', n=4, tx='none'); p.leaf((.42, .12, .03), (.6, .5, .3), (0, 0, 1), .19, .17, C['green2'], C['green3'])
def pool(p, r, z, n=20):
    """池子里的水面：中间浅、边上深。"""
    a = [k / n * 2 * PI for k in range(n)]; p.raw([(0, 0, z)] + [(r * q * math.cos(t), r * q * math.sin(t), z) for q in (.7, 1) for t in a], [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)] + [t for i in range(n) for t in ((1 + i, 1 + n + i, 1 + n + (i + 1) % n), (1 + i, 1 + n + (i + 1) % n, 1 + (i + 1) % n))], [hexc('9beef0')] + [hexc('6adbe6')] * n + [hexc('2fa9c2')] * n, [(0, 0, 1)] * (2 * n + 1), glow=.12)
@part
def poufA(p): pouf(p, 'coral', 'cream')
@part
def poufB(p): pouf(p, 'teal', 'straw3')
def pouf(p, a, b):
    f = lambda u, v: (lambda t, r, z: (r * (1 + .03 * math.cos(t * 8)) * math.cos(t), r * (1 + .03 * math.cos(t * 8)) * math.sin(t), z))(u * 2 * PI, float(np.interp(v, [0, .25, .5, .8, 1], [.02, .20, .31, .33, .27])), float(np.interp(v, [0, .25, .5, .8, 1], [.24, .235, .19, .09, .01]))); p.sheet(f, 32, 6, a, thick=.02, stripes=(b, 8), tx='cloth'); p.ball((0, 0, .245), .04, 'gold', sub=1, sq=(1, 1, .6))
@part
def fountain(p):
    g = random.Random(3); n = 16
    for k in range(2): [p.box((.96 * math.cos(a), .96 * math.sin(a), .09 + k * .165), (.20, 2 * PI * .96 / n - .014, .158), g.choice(('marble', 'marble2', 'stone3')), r=.035, rot=(0, 0, a), tone=.06) for a in (np.arange(n) + .5 * k) / n * 2 * PI]
    p.lathe([(.80, -.01), (1.10, 0), (1.12, .05), (1.06, .09), (.86, .09), (.80, .05)], 'marble', n=32, c=(0, 0, .33), edge=.5); p.cyl((0, 0, .0), .90, .12, 'marble2', n=24, bev=0); pool(p, .87, .31)
    p.lathe([(0, 0), (.24, 0), (.24, .08), (.12, .16), (.10, .34), (.15, .40), (.14, .44), (.30, .54), (.50, .66), (.55, .74), (.50, .77), (.44, .73), (0, .70)], 'marble', n=24, c=(0, 0, .12), edge=.5); pool(p, .45, .85); p.lathe([(0, 0), (.08, 0), (.06, .14), (.14, .22), (.20, .28), (.17, .30), (0, .27)], 'marble', n=16, c=(0, 0, .84), edge=.5); p.ball((0, 0, 1.17), .07, 'marble', sub=2, tx='stone')
    [p.torus((0, 0, z), r, .012, 'white', n=22, m=4, glow=.2) for z, r in ((.302, .52), (.302, .68), (.848, .30))]; p.leaves([(1.06, -.52, .06, .14), (-1.05, -.55, .06, .15), (-1.12, .2, .05, .11)], 'deep', size=.10, flowers=['pink', 'white', 'lav'], fsize=.05, seed=5); p.meta = dict(jet=[0, 0, 1.2])
@part
def driftwood(p): p.tube([(-.5, 0, .06), (-.15, .05, .11), (.2, -.02, .09), (.55, .06, .13)], .085, 'cream2', r2=.045, n=8, tx='bark', long=0); p.tube([(.05, .02, .12), (.2, .14, .24), (.26, .22, .36)], .038, 'cream2', r2=.015, n=6, tx='bark'); p.tube([(-.25, .03, .10), (-.34, -.12, .20)], .035, 'cream2', r2=.014, n=6, tx='bark')
@part
def anchor(p): q = Part('a'); q.torus((0, 0, .72), .075, .022, 'iron', n=12, m=5, rot=(PI / 2, 0, 0)); q.beam((0, 0, .02), (0, 0, .66), .07, col='iron'); q.beam((-.2, 0, .54), (.2, 0, .54), .06, col='iron'); q.rail([(.30 * math.sin(a), 0, .32 - .30 * math.cos(a)) for a in np.linspace(-1.35, 1.35, 11)], .06, .07, 'iron', up=(0, 1, 0)); [q.box((s * .30, 0, .28), (.12, .06, .12), 'iron', r=.02, rot=(0, .78, 0)) for s in (-1, 1)]; M = eul((-.35, .2, .3)); q.V = [M @ v for v in q.V]; p.put(q, (0, 0, -.04)); p.torus((.18, -.18, .03), .13, .024, 'straw3', n=14, m=5, tx='cloth')
@part
def sack2(p): sack(p, 0, 0, 0, .17); sack(p, .30, .06, 0, .15); sack(p, .14, -.22, 0, .13)
@part
def cloud(p):
    g = random.Random(4); B = [(0, 0, 0, 1.15), (-1.4, .1, -.22, .92), (1.45, 0, -.2, .95), (.65, .3, .45, .85), (-.6, -.2, .38, .82), (2.4, .1, -.42, .56), (-2.3, 0, -.42, .56), (.2, -.6, -.14, .70)]
    for x, y, z, r in B: p.ball((x, y, z), r, 'white', sub=3, bump=.20, f=1.7, grad=.04, var=0, sq=(1, 1, .82))
    for i in range(22): x, y, z, r = B[i % 8]; a, h = g.uniform(0, 6.3), g.uniform(-.1, .95); q = math.sqrt(max(0, 1 - h * h)); p.ball((x + r * .86 * q * math.cos(a), y + r * .86 * q * math.sin(a), z + r * .72 * h), r * g.uniform(.28, .46), 'white', sub=2, bump=.18, f=1.8, grad=.04, var=0)
# ============ 会动的小家伙 ============
@part
def gull(p): p.ball((0, 0, 0), .15, 'white', sub=2, sq=(.8, 1.7, .75), tx='none'); p.ball((0, -.24, .08), .095, 'white', sub=2, tx='none'); p.cyl((0, -.36, .07), .028, .10, 'orange', r2=.008, rot=(PI / 2, 0, 0), n=6, bev=0, tx='none'); [p.ball((s * .055, -.30, .11), .017, 'black', sub=1) for s in (-1, 1)]; p.sheet(lambda u, v: ((u - .5) * .16 * (1 + v), .22 + v * .16, .02), 3, 2, 'white', thick=.02, tx='none')
@part
def wing(p): p.sheet(lambda u, v: (u * .62, -.10 + .10 * u * u + v * (.24 - .15 * u), .05 * math.sin(u * PI)), 7, 3, 'white', thick=.022, tx='none'); p.sheet(lambda u, v: (.47 + u * .16, -.10 + .10 * (.76 + .26 * u) ** 2 + v * .12 * (1 - u * .6), .02), 3, 2, 'ash', thick=.028, tx='none')
@part
def crab(p):
    p.ball((0, 0, .10), .13, 'coral', sub=2, sq=(1.25, .9, .62), tx='none', grad=.3); [(p.tube([(s * .05, -.09, .15), (s * .055, -.11, .22)], .012, 'coral', n=5), p.ball((s * .055, -.115, .235), .028, 'white', sub=2, tx='none'), p.ball((s * .055, -.140, .238), .014, 'black', sub=1)) for s in (-1, 1)]
    for s in (-1, 1): p.tube([(s * .13, -.05, .10), (s * .20, -.13, .12)], .022, 'coral2', n=5, tx='none'); p.ball((s * .215, -.17, .13), .052, 'coral2', sub=2, sq=(.8, 1.2, .8), tx='none'); [p.tube([(s * .12, y, .09), (s * .20, y + .01, .11), (s * .235, y + .02, .0)], .013, 'coral2', n=4, tx='none') for y in (-.0, .05, .09)]
@part
def fish(p): p.ball((0, 0, 0), .16, 'orange', sub=2, sq=(.55, 1.55, .85), tx='none', grad=.4); p.sheet(lambda u, v: (0, .22 + v * .16, (u - .5) * (.08 + .24 * v)), 4, 2, 'tang2', thick=.02, tx='none'); p.sheet(lambda u, v: (0, -.05 + u * .16, .11 + v * .09 * math.sin(u * PI)), 4, 2, 'tang2', thick=.02, tx='none'); [p.ball((s * .068, -.15, .035), .024, 'white', sub=1, tx='none') for s in (-1, 1)]; [p.ball((s * .085, -.158, .037), .013, 'black', sub=1) for s in (-1, 1)]; p.torus((0, -.03, 0), .12, .012, 'white', n=12, m=4, rot=(PI / 2, 0, 0))
@part
def candle(p): p.lathe([(0, 0), (.21, 0), (.25, .035), (.235, .06), (.15, .035), (0, .035)], 'gold', n=20); p.torus((.26, 0, .1), .07, .018, 'gold', rot=(PI / 2, 0, 0), n=14, m=6); p.lathe([(0, 0), (.095, 0), (.09, .3), (.075, .33), (.03, .315), (0, .31)], 'white', n=16, c=(0, 0, .03), glow=.25); [p.ball((.085 * math.cos(a), .085 * math.sin(a), .3 - h), .025, 'white', sub=1, sq=(1, 1, 2.6), glow=.25, grad=0) for a, h in ((3.6, .05), (4.9, .1), (5.9, .03))]; p.tube([(0, 0, .33), (.01, 0, .39)], .008, 'dark', n=5)
@part
def stoolT(p): stool_(p, 0, 0)
@part
def puff(p): p.ball((0, 0, 0), 1, 'white', sub=2, bump=.1, grad=.1, var=0)

@part
def cushion(p): p.ball((0, 0, .13), .34, 'white', sub=2, sq=(1, 1, .45), bump=.08); p.ball((0, 0, .27), .04, 'gold', sub=1)

if __name__ == '__main__':
    import traceback, time; args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []; parts, bad = [], []   # 参数：只试做这几件（不导出）
    for n, fn in K.items():
        if args and n not in args: continue
        t = time.time(); p = Part(n)
        try: fn(p)
        except Exception: traceback.print_exc(); bad.append(n); continue
        for q in [p] + ([LEAF[n]] if n in LEAF else []): q.smooth_ao(rays=36, dist=1.4 if len(q.V) > 3000 else .7, ground=q is p and n not in ('blades', 'cloud', 'puff', 'gull', 'wing', 'fish')); parts.append(q)
        print('件', n, len(p.V), len(p.F), round(time.time() - t, 1), [round(f(v[i] for v in p.V), 2) for i in (0, 1, 2) for f in (min, max)], flush=True)
    if bad: sys.exit('做坏了: ' + ' '.join(bad))
    if not args: from people import people; parts += people(); export(parts, 'assets/v2/kit.bin'); print('点', sum(len(p.V) for p in parts))
