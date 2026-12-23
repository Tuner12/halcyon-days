import gzip
"""零件库的造型工具：圆润、厚实、顶点上色。颜色 = 底色 x 上下渐变 x 环境遮蔽，alpha = 夜里发光。"""
import bpy, bmesh, math, random, json, struct
import numpy as np
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
PI = math.pi
def hexc(h): h = h.lstrip('#'); return tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))
C = {k: hexc(v) for k, v in dict(
    cream='f6e6cb', cream2='e8d2ae', wood='9a6236', wood2='7a4a28', wood3='c08a52', honey='d9a25a', coral='ec6a55', coral2='d9523f', yellow='f8c544', yellow2='e9a92e',
    teal='2fa38c', teal2='23806f', purple='9468d6', purple2='7a4fc0', blue='58a4ea', blue2='3b82cf', navy='3c4f86', green='74b944', green2='5a9e38', green3='8fce52', leaf='66b04a',
    lime='a5d95c', stone='c9c0b4', stone2='a59c92', stone3='e4dccf', grey='8f949c', white='fff8ec', red='e24a42', pink='f59bb4', lav='a88be8', sky='9fdcf5', sand='f2dcae', brown='5e3b22',
    dark='3a2a22', gold='f3b93a', orange='f4923a', water='4fd0dc', glass='bfeaf0', skin='f6bd94', black='2b2422', iron='545a66', warm='ffd36b', inside='7a4522').items()}

# 材质层，序号和 tools/tex.py、look.js 一致：木 石 灰泥 瓦 布 金属 树皮 苔；没写的颜色是素面
LAYER = dict(none=0, wood=1, stone=2, plaster=3, roof=4, cloth=5, metal=6, bark=7, moss=8)
TEX = dict(wood='wood', wood2='wood', wood3='wood', honey='wood', brown='wood', inside='wood', stone='stone', stone2='stone', stone3='stone', grey='stone', sand='stone', cream='plaster', cream2='plaster', gold='metal', iron='metal', dark='metal', green='moss', green2='moss', leaf='moss', lime='moss')
class Part:
    """一个零件：往里加形状，最后合成一个网格。flat=True 的零件不带材质纹理（小人用）。"""
    flat = False
    def __init__(s, name): s.name, s.V, s.F, s.K, s.E, s.S, s.O = name, [], [], [], [], [], []; s.U, s.NX = [], {}   # U: 每点 (顺纹, 横纹, 材质层)；NX: 指定法线的点
    def add(s, bm, col, glow=0, mat=None, var=.05, grad=.12, sway=0, occ=True, tx=None, long=None, edge=0, tone=0):
        """tx 材质层名，long 纹理顺着哪个轴（0 1 2，默认最长的那条），edge 棱边磨亮多少，tone 整块随机深浅。"""
        o = len(s.V); L = 0 if s.flat or glow > .3 else LAYER[tx or (TEX.get(col, 'none') if isinstance(col, str) else 'none')]; h = random.Random(o * 7 + 1); wear = None; col = np.array(C[col] if isinstance(col, str) else col) * (1 + tone * (h.random() * 2 - 1))
        if len(bm.verts):
            q = np.array([v.co[:] for v in bm.verts]); a = int(np.argmax(q.max(0) - q.min(0))) if long is None else long; b, c = [i for i in range(3) if i != a]; du, dv = h.random() * 3, h.random() * 3
            s.U += [(p[a] + du, p[b] + .62 * p[c] + dv, L) for p in q]
        if edge and not s.flat:
            bm.normal_update(); bm.verts.ensure_lookup_table(); wear = [1 + edge * max(-.5, min(.55, 1.7 * sum(v.normal.dot((v.co - e.other_vert(v).co).normalized()) for e in v.link_edges) / max(1, len(v.link_edges)) - .12)) for v in bm.verts]
        if mat is not None: bm.transform(mat)
        bmesh.ops.triangulate(bm, faces=bm.faces); bm.verts.ensure_lookup_table()
        zs = [v.co.z for v in bm.verts] or [0]; lo, hi = min(zs), max(zs); c = col
        for i, v in enumerate(bm.verts):
            k = (wear[i] if wear else 1) * (1 + grad * (((v.co.z - lo) / (hi - lo + 1e-6)) - .5) + var * noise.noise(v.co * 2.3 + Vector((o * .01, 0, 0))))
            s.V.append(v.co.copy()); s.K.append(np.clip(c * k, 0, 1)); s.E.append(glow); s.S.append(sway)
        for f in bm.faces: s.F.append(tuple(v.index + o for v in f.verts)); s.O.append(occ)
        bm.free(); return s
    # ---- 基本形状 ----
    def box(s, c, size, col, r=.06, seg=None, rot=(0, 0, 0), taper=1, **k):
        k.setdefault('edge', .5); seg = seg or (1 if min(size) < .34 and not s.flat else 2)   # 小块只切一刀，靠法线显得圆
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            t = taper if v.co.z > 0 else 1; v.co = Vector((v.co.x * size[0] * t, v.co.y * size[1] * t, v.co.z * size[2]))
        r = min(r, min(size) * .49)
        if r > .001: bmesh.ops.bevel(bm, geom=bm.edges[:] + bm.verts[:], offset=r, segments=seg, profile=.5, affect='EDGES')
        return s.add(bm, col, mat=Matrix.Translation(c) @ eul(rot), **k)
    def cyl(s, c, r, h, col, r2=None, n=16, bev=.04, rot=(0, 0, 0), seg=None, **k):
        k.setdefault('edge', .35); seg = seg or (1 if min(r, h) < .2 and not s.flat else 2); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h)
        if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and any(len(f.verts) > 4 for f in e.link_faces)], offset=min(bev, h * .45, r * .6), segments=seg, profile=.5, affect='EDGES')
        return s.add(bm, col, mat=Matrix.Translation(Vector(c) + Vector((0, 0, h / 2)) if rot == (0, 0, 0) else c) @ eul(rot), **k)
    def ball(s, c, r, col, sub=2, sq=(1, 1, 1), bump=0, rot=(0, 0, 0), f=2.0, **k):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
        for v in bm.verts:
            d = 1 + bump * noise.noise(v.co * f + Vector(c) * 1.7); v.co = Vector((v.co.x * sq[0], v.co.y * sq[1], v.co.z * sq[2])) * r * d
        return s.add(bm, col, mat=Matrix.Translation(c) @ eul(rot), **k)
    def lathe(s, prof, col, n=20, c=(0, 0, 0), wob=0, **k):
        bm = bmesh.new(); rings = []
        for r, z in prof: rings.append([bm.verts.new((r * math.cos(a) * (1 + wob * math.sin(3 * a + z * 4)), r * math.sin(a) * (1 + wob * math.cos(2 * a + z * 3)), z)) for a in np.linspace(0, 2 * PI, n, endpoint=False)])
        for a, b in zip(rings, rings[1:]):
            for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        return s.add(bm, col, mat=Matrix.Translation(c), **k)
    def tube(s, pts, r, col, n=8, r2=None, cap=True, **k):
        P = [Vector(p) for p in pts]; bm = bmesh.new(); rings = []; up = Vector((0, 0, 1)); L = len(P) - 1
        for i, p in enumerate(P):
            t = (P[min(i + 1, L)] - P[max(i - 1, 0)]).normalized(); a = t.cross(up); a = a.normalized() if a.length > .01 else Vector((1, 0, 0)); b = t.cross(a); q = r if r2 is None else r + (r2 - r) * i / L
            rings.append([bm.verts.new(p + (a * math.cos(w) + b * math.sin(w)) * q) for w in np.linspace(0, 2 * PI, n, endpoint=False)])
        for a, b in zip(rings, rings[1:]):
            for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
        if cap: bm.faces.new(rings[0]); bm.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return s.add(bm, col, **k)
    def torus(s, c, R, r, col, n=20, m=8, rot=(0, 0, 0), arc=1, **k):
        M = Matrix.Translation(c) @ eul(rot); return s.tube([M @ Vector((R * math.cos(a), R * math.sin(a), 0)) for a in np.linspace(0, 2 * PI * arc, n + 1)], r, col, n=m, cap=arc < 1, **k)
    def sheet(s, fn, nu, nv, col, thick=.08, stripes=None, **k):
        """由 fn(u,v)->点 生成的厚面片（屋顶、布、帆）。stripes=(颜色2, 条数) 沿 u 分条。"""
        def make(sel):
            bm = bmesh.new(); g = [[Vector(fn(u, v)) for v in np.linspace(0, 1, nv + 1)] for u in np.linspace(0, 1, nu + 1)]; N = {}
            for i in range(nu + 1):
                for j in range(nv + 1):
                    a = g[min(i + 1, nu)][j] - g[max(i - 1, 0)][j]; b = g[i][min(j + 1, nv)] - g[i][max(j - 1, 0)]; N[i, j] = a.cross(b).normalized() if a.cross(b).length > 1e-7 else Vector((0, 0, 1))
            vt, vb = {}, {}; cells = [(i, j) for i in range(nu) for j in range(nv) if sel(i)]
            for i, j in cells:
                for p in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)):
                    if p not in vt: vt[p] = bm.verts.new(g[p[0]][p[1]] + N[p] * thick / 2); vb[p] = bm.verts.new(g[p[0]][p[1]] - N[p] * thick / 2)
            cs = set(cells)
            for i, j in cells:
                q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; bm.faces.new([vt[p] for p in q]); bm.faces.new([vb[p] for p in q][::-1])
                for (di, dj), a, b in (((0, -1), q[0], q[1]), ((1, 0), q[1], q[2]), ((0, 1), q[2], q[3]), ((-1, 0), q[3], q[0])):
                    if (i + di, j + dj) not in cs: bm.faces.new((vt[b], vt[a], vb[a], vb[b]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            if bm.calc_volume(signed=True) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)   # 尖顶处有退化的面，朝向会判反
            return bm
        if stripes:
            c2, n = stripes; w = max(1, nu // n); s.add(make(lambda i: (i // w) % 2 == 0), col, **k); return s.add(make(lambda i: (i // w) % 2 == 1), c2, **k)
        return s.add(make(lambda i: True), col, **k)
    def put(s, other, at=(0, 0, 0), rot=0, scale=1):
        M = Matrix.Translation(at) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Scale(scale, 4); o = len(s.V)
        s.V += [M @ v for v in other.V]; s.U += other.U + [(0, 0, 0)] * (len(other.V) - len(other.U)); s.NX.update({i + o: (M.to_3x3() @ n).normalized() for i, n in other.NX.items()}); s.K += other.K; s.E += other.E; s.S += other.S; s.F += [tuple(i + o for i in f) for f in other.F]; s.O += other.O; return s
    # ---- 常用组合 ----
    def door(s, x, y, z=0, w=.62, h=1.0, col='wood', frame='wood2', step=True, leaf=None):
        """朝 -y 的拱门。门板是单独的形状，留在零件里；开门动画由前端另画。"""
        s.sheet(lambda u, v: arch(u, v, x, y - .02, z, w + .22, h + .12), 14, 1, frame, thick=.16, grad=.05)
        t, ox, oy, oz = (s, x, y, z) if leaf is None else (leaf, w / 2, .1, 0)   # leaf：门板单独成件，原点在合页上，前端能推开
        if leaf is not None: s.sheet(lambda u, v: arch(u, v, x, y - .085, z, w, h), 14, 1, 'inside', thick=.03, grad=0, var=0, glow=.5)
        t.sheet(lambda u, v: arch(u, v, ox, oy - .10, oz, w, h), 14, 1, col, thick=.07, grad=.1)
        for i in (-1, 0, 1): t.box((ox + i * w * .25, oy - .145, oz + h * .42), (.012, .012, h * .8), 'dark', r=0)
        t.ball((ox + w * .3, oy - .2, oz + h * .45), .055, 'gold', sub=2)
        if step: s.box((x, y - .3, z + .04), (w + .5, .42, .12), 'stone3', r=.05)
        return s
    def window(s, x, y, z, w=.4, h=.5, frame='wood2', box=None, rot=0, side=0):
        t = Part('w'); t.sheet(lambda u, v: arch(u, v, 0, -.02, 0, w + .14, h + .08), 12, 1, frame, thick=.12, grad=0)
        t.sheet(lambda u, v: arch(u, v, 0, -.08, .02, w, h), 12, 1, 'warm', thick=.03, glow=1, grad=0, var=0)
        t.box((0, -.105, h * .5), (.035, .03, h * .96), frame, r=.01); t.box((0, -.105, h * .45), (w, .03, .035), frame, r=.01)
        if box:
            t.box((0, -.17, -.06), (w + .16, .2, .15), 'wood', r=.04)
            for i in range(5): t.ball((-w * .45 + i * w * .225, -.2, .06), .075, box if i % 2 else 'white', sub=1); t.ball((-w * .4 + i * w * .2, -.16, .01), .08, 'green2', sub=1)
        return s.put(t, (x, y, z), rot)
    def smooth_ao(s, rays=40, dist=1.6, ground=True, power=1.0):
        me = bpy.data.meshes.new(s.name); me.from_pydata([v[:] for v in s.V], [], s.F); me.update()
        bv = BVHTree.FromPolygons([v[:] for v in s.V], [f for f, o in zip(s.F, s.O) if o]); nr = [Vector((0, 0, 0)) for _ in s.V]
        for f in s.F:
            a, b, c = (s.V[i] for i in f); n = (b - a).cross(c - a)
            for i in f: nr[i] += n
        rng = random.Random(3); dirs = []
        while len(dirs) < rays:
            d = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-1, 1)))
            if .1 < d.length < 1: dirs.append(d.normalized())
        ao = []
        for i, (v, n) in enumerate(zip(s.V, nr)):
            if i in s.NX: ao.append(s.leafao.get(i, 1) if hasattr(s, 'leafao') else 1); continue   # 叶子、花瓣自带深浅
            n = n.normalized() if n.length > 0 else Vector((0, 0, 1)); o = v + n * .012; hit = tot = 0
            for d in dirs:
                w = d.dot(n)
                if w < .05: continue
                tot += w; loc, _, _, t = bv.ray_cast(o, d, dist)
                if loc is not None: hit += w * (1 - t / dist) ** .7
                elif ground and d.z < -.05 and o.z / -d.z < dist: hit += w * .75 * (1 - max(0, o.z / -d.z) / dist)
            ao.append(1 - .78 * power * hit / max(tot, 1e-6))
        s.ao = ao; s.N = [s.NX.get(i) or (n.normalized() if n.length > 0 else Vector((0, 0, 1))) for i, n in enumerate(nr)]; return s
    # ---- 细节件：叶、花、石块、梁、瓦 ----
    def raw(s, pts, tris, cols, normals, sway=0, glow=0, occ=False):
        """直接给点、面、颜色、法线。"""
        o = len(s.V); s.V += [Vector(p) for p in pts]; s.K += [np.clip(np.array(c), 0, 1) for c in cols]; s.E += [glow] * len(pts); s.S += [sway] * len(pts); s.U += [(0, 0, 0)] * len(pts); s.NX.update({o + i: Vector(n).normalized() for i, n in enumerate(normals)}); s.F += [tuple(i + o for i in f) for f in tris]; s.O += [occ] * len(tris); return s
    def leaf(s, q, d, N, l, w, c0, c1, sway=0, fold=.22):
        q, d, N = Vector(q), Vector(d).normalized(), Vector(N).normalized(); side = d.cross(N).normalized(); up = side.cross(d); c0, c1 = np.array(c0), np.array(c1); P = lambda k, a, u: q + d * (l * k) + side * (w * a) + up * (w * u); M = lambda k: N * .8 + up * .3 + side * .3 * k; m = lambda k: c0 + (c1 - c0) * k
        return s.raw([P(0, 0, 0), P(.3, -.46, fold), P(.68, -.4, fold * .7), P(1, 0, -.12), P(.68, .4, fold * .7), P(.3, .46, fold), P(.5, 0, 0)], [(6, 0, 1), (6, 1, 2), (6, 2, 3), (6, 3, 4), (6, 4, 5), (6, 5, 0)], [m(0), m(.45), m(.95), m(1), m(.78), m(.3), m(.45)], [M(0), M(.9), M(.9), M(0), M(-.9), M(-.9), M(0)], sway)
    def flower(s, q, N, r, col, mid='yellow2', sway=0, seed=0):
        q, N = Vector(q), Vector(N).normalized(); a = N.cross(Vector((.3, 1, .2))).normalized(); b = N.cross(a); c, y = np.array(C[col] if isinstance(col, str) else col), np.array(C[mid]); V, F, K = [], [], []; P = lambda t, k, u: q + (a * math.cos(t) + b * math.sin(t)) * r * k + N * r * u
        for i in range(5): t = seed + i * 1.2566; o = len(V); V += [P(t, .2, 0), P(t - .5, .75, .2), P(t, 1.05, .1), P(t + .5, .75, .2)]; K += [c * .68, c, c * 1.06, c * .88]; F += [(o, o + 1, o + 2), (o, o + 2, o + 3)]
        o = len(V); V += [P(seed + i * 1.2566, .30, .12) for i in range(5)] + [q + N * r * .34]; K += [y * .75] * 5 + [y * 1.1]; F += [(o + 5, o + i, o + (i + 1) % 5) for i in range(5)]; return s.raw(V, F, K, [N] * len(V), sway)
    def leaves(s, blobs, pal='green', size=.13, dens=1.0, flowers=None, fsize=.055, sway=.05, seed=0, core=True):
        """一丛叶子。blobs: [(x, y, z, r)...]，flowers: 颜色名列表。"""
        g = random.Random(seed + 5); lo, mid, hi = [np.array(hexc(h)) for h in PAL[pal]]; z0, z1 = min(b[2] - b[3] for b in blobs), max(b[2] + b[3] for b in blobs)
        for k, (x, y, z, R) in enumerate(blobs):
            if core: s.ball((x, y, z), R * .82, tuple(lo * 1.15), sub=2 if R > .3 else 1, tx='moss', sway=sway, occ=R > .25)
            n = int(R * R * 11 / size ** 2 * .72 * dens) + 4
            for i in range(n):
                h = 1 - ((i + g.random()) / n) * 1.45; w = i * 2.4 + g.random() * .5; q = math.sqrt(max(0, 1 - h * h)); N = Vector((q * math.cos(w), q * math.sin(w), h)); p = Vector((x, y, z)) + N * R
                if any((p - Vector(b[:3])).length < b[3] * .86 for j, b in enumerate(blobs) if j != k) or p.z < .02: continue
                D = Vector((g.uniform(-.8, .8), g.uniform(-.8, .8), -1)); D = (D - N * D.dot(N)).normalized() + N * (.35 + g.random() * .4); t = .45 * (h * .5 + .5) + .55 * (p.z - z0) / (z1 - z0 + 1e-6); sh = .72 + .36 * t; l = size * g.uniform(.8, 1.2)
                s.leaf(p - D.normalized() * l * .4, D, N, l, l * .68, (lo + (mid - lo) * (.4 + .6 * t)) * sh, (mid + (hi - mid) * t * g.uniform(.4, 1)) * sh * 1.05, sway)
                if flowers and h > -.1 and g.random() < .34 * (size / fsize / 2.4): s.flower(p + N * size * .25, N + Vector((0, -.2, .3)), fsize * g.uniform(.85, 1.2), g.choice(flowers), sway=sway, seed=g.random() * 6)
        return s
    def ivy(s, fn, n, pal='ivy', size=.12, seed=0, flowers=None, keep=None):
        """爬藤：fn(u, v) -> (点, 法线)，keep(u, v) 说哪里长。"""
        g = random.Random(seed); lo, mid, hi = [np.array(hexc(h)) for h in PAL[pal]]; i = t = 0
        while i < n and t < n * 30:
            t += 1; u, v = g.random(), g.random()
            if keep and not keep(u, v): continue
            p, N = fn(u, v); p, N = Vector(p), Vector(N).normalized(); D = Vector((g.uniform(-.7, .7), g.uniform(-.7, .7), -1)); D = (D - N * D.dot(N)).normalized() + N * g.uniform(.15, .6); k = g.random(); s.leaf(p + N * g.uniform(.01, .05), D, N + Vector((0, 0, .25)), size * g.uniform(.75, 1.25), size * .74, lo + (mid - lo) * k, mid + (hi - mid) * k, .03); i += 1
            if flowers and g.random() < .10: s.flower(p + N * .07, N + Vector((0, 0, .3)), size * .42, g.choice(flowers), seed=k * 6)
        return s
    def beam(s, a, b, w=.13, d=None, col='wood', r=.028, pegs=False, **k):
        """从 a 到 b 的一根方料；pegs 两头各钉一颗木钉（朝 -y）。"""
        a, b = Vector(a), Vector(b); x = (b - a).normalized(); y = Vector((0, 0, 1)).cross(x) if abs(x.z) < .95 else Vector((0, 1, 0)) - x * x.y; y.normalize(); M = Matrix((x, y, x.cross(y))).transposed().to_4x4(); M.translation = (a + b) / 2; q = Part('b'); k.setdefault('tone', .10); q.box((0, 0, 0), ((b - a).length, d or w, w), col, r=r, long=0, **k); q.V = [M @ v for v in q.V]; s.put(q)
        if pegs: [s.ball(p + Vector((0, -(d or w) / 2 - .004, 0)), .022, 'dark', sub=1, sq=(1, .5, 1), occ=False) for p in (a + x * w * .7, b - x * w * .7)]
        return s
    def rail(s, pts, w, h, col, up=(0, 0, 1), **k):
        """沿曲线扫出的扁方条（檐口、封边、扶手），八边倒角。"""
        P = [Vector(p) for p in pts]; L = len(P) - 1; bm = bmesh.new(); R = []; c = .28 * min(w, h); X = [(w / 2, h / 2 - c), (w / 2 - c, h / 2), (c - w / 2, h / 2), (-w / 2, h / 2 - c), (-w / 2, c - h / 2), (c - w / 2, -h / 2), (w / 2 - c, -h / 2), (w / 2, c - h / 2)]; U = []; run = 0
        for i, p in enumerate(P):
            run += (p - P[i - 1]).length if i else 0; t = (P[min(i + 1, L)] - P[max(i - 1, 0)]).normalized(); a = t.cross(Vector(up)).normalized(); b = a.cross(t); R.append([bm.verts.new(p + a * x + b * y) for x, y in X]); U += [(run, x + .62 * y) for x, y in X]
        for A, B in zip(R, R[1:]): [bm.faces.new((A[i], A[(i + 1) % 8], B[(i + 1) % 8], B[i])) for i in range(8)]
        bm.faces.new(R[0]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); n = len(s.U); k.setdefault('edge', .4); s.add(bm, col, **k); L = s.U[n][2]; s.U[n:] = [(u, v, L) for u, v in U]; return s
    def block(s, c, size, rot=(0, 0, 0), cols=('stone', 'stone3', 'stone2'), g=random, r=.05, **k):
        """一块毛石：大小略变，颜色随机。"""
        k.setdefault('tone', .10); return s.box(c, size, g.choice(cols), r=min(r, min(size) * .42), rot=tuple(a + g.uniform(-.03, .03) for a in rot), var=.12, **k)
    def course(s, a, b, z, h, d=.16, cols=('stone', 'stone3', 'stone2'), seed=0, lo=.2, hi=.42, gap=.018):
        """沿 a→b（平面两点）砌一层石头，朝外的一面略有进出。"""
        g = random.Random(seed); a, b = Vector((*a, 0)), Vector((*b, 0)); L = (b - a).length; x = (b - a) / L; n = Vector((x.y, -x.x, 0)); t = 0; w = math.atan2(x.y, x.x)
        while t < L - .02:
            l = min(g.uniform(lo, hi), L - t); l = L - t if L - t - l < lo * .7 else l; p = a + x * (t + l / 2) + n * g.uniform(-.012, .022); hh = h * g.uniform(.92, 1.02); s.block((p.x, p.y, z + hh / 2), (l - gap, d, hh - gap * .6), (0, 0, w), cols, g); t += l
        return s
    def tile(s, p, down, nrm, w, l, col, th=.045, tilt=.12):
        """一片圆头瓦：上沿压在上一排底下，下沿翘起一点，圆角朝下。"""
        n = Vector(nrm).normalized(); y = Vector(down); y = (y - n * y.dot(n)).normalized(); x = y.cross(n); y, n = y * math.cos(tilt) + n * math.sin(tilt), n * math.cos(tilt) - y * math.sin(tilt); O = [(-.5, -.5), (-.5, .22), (-.36, .44), (0, .54), (.36, .44), (.5, .22), (.5, -.5)]; bm = bmesh.new(); P = lambda a, b, u, k: Vector(p) + x * (a * w * k) + y * (b * l * (k if b > 0 else 1)) + n * u
        A, B, D = ([bm.verts.new(P(a, b, u, k)) for a, b in O] for u, k in ((-th * .5, 1.0), (th * .55, 1.0), (th, .86))); m = 7; bm.faces.new(D[::-1])
        for R0, R1 in ((A, B), (B, D)): [bm.faces.new((R0[i], R1[i], R1[(i + 1) % m], R0[(i + 1) % m])) for i in range(m)]
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = len(s.U); s.add(bm, col, tx='roof', grad=0, var=.06, occ=False, edge=.45); q = [(b * l, a * w) for a, b in O] * 3; h = random.Random(o); u, v = h.random() * 3, h.random() * 3; s.U[o:] = [(a + u, b + v, LAYER['roof']) for a, b in q]
        for i in range(o, o + 7): s.K[i] = s.K[i] * .45   # 瓦缝压暗
        return s
    def boulder(s, c, r, col='stone', sq=(1, .85, .7), cuts=15, sub=3, seed=0, rot=0, **k):
        """凿出来的石头：圆石被十几个平面削过，棱上磨亮。"""
        g = random.Random(seed); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); N = []
        for _ in range(cuts): v = Vector((g.gauss(0, 1), g.gauss(0, 1), g.gauss(0, 1) + .15)).normalized(); N.append((v, g.uniform(.66, .90)))
        for v in bm.verts:
            for n, d in N: e = v.co.dot(n) - d; v.co -= n * max(0, e) * .94
            v.co += v.normal * .03 * noise.noise(v.co * 3 + Vector((seed, 0, 0))); v.co = Vector((v.co.x * sq[0], v.co.y * sq[1], v.co.z * sq[2])) * r
        k.setdefault('edge', .7); k.setdefault('tx', 'stone'); return s.add(bm, col, mat=Matrix.Translation(c) @ Matrix.Rotation(rot, 4, 'Z'), grad=.25, var=.10, **k)
PAL = dict(green=('2c7038', '58a83a', 'a4dc50'), ivy=('24603a', '3f8c40', '86c64c'), deep=('24604a', '469c58', '84cc62'), lime=('4a8a30', '86c03c', 'd0ec60'), lav=('3e7048', '6aa060', 'a4cc80'))
def eul(r): return Matrix.Rotation(r[2], 4, 'Z') @ Matrix.Rotation(r[1], 4, 'Y') @ Matrix.Rotation(r[0], 4, 'X')
def arch(u, v, x, y, z, w, h):
    """拱形面片：u 从左到右，v 从下到上。"""
    a = (u - .5) * 2; top = h - w / 2 + math.sqrt(max(0, 1 - a * a)) * w / 2; return (x + a * w / 2, y, z + v * top)

def export(parts, path):
    """紧凑格式：头部 JSON + 每个零件的 int16 坐标、int8 法线、uint8 颜色、序号；各分量分开存、只记差值，再整体 gzip，比原样小七成。"""
    head, blob = [], []
    d16 = lambda a: (lambda q: blob.extend((q[:, 0].tobytes(), q[:, 1].tobytes())))(np.diff(a.astype('i4'), prepend=0).astype('<i2').view('u1').reshape(-1, 2))
    d8 = lambda a: blob.append(np.diff(a.astype('i2'), prepend=0).astype('u1').tobytes())
    for p in parts:
        V = np.array([[v.x, v.z, -v.y] for v in p.V], 'f4'); N = np.array([[n.x, n.z, -n.y] for n in p.N], 'f4'); assert len(V) < 32767, p.name
        K = np.clip(np.array(p.K) * np.array(p.ao)[:, None] ** np.array([.62, .82, .98]), 0, 1) ** (1 / 2.2); E = np.array(p.E)
        lo, hi = V.min(0), V.max(0); ext = float(max(hi - lo).item()) or 1; mid = (lo + hi) / 2; F = np.array(p.F, 'i4').ravel()
        ext = max(ext, 65534 * (.0012 if ext > 2.5 else .0005 if ext > .8 else .0002)); q = np.round((V - mid) / ext * 2 * 32767).clip(-32767, 32767)   # 精度够看就行，步子大一点压得更小
        for nm, a in (('坐标', V), ('法线', N), ('颜色', K)): np.isfinite(a).all() or print('坏数', p.name, nm, (~np.isfinite(a)).sum(), np.argwhere(~np.isfinite(a))[:2].tolist())
        K = np.nan_to_num(K); N = np.nan_to_num(N)
        for j in range(3): d16(q[:, j])
        d16(np.array(p.S) * 32767)
        O = N / np.maximum(np.abs(N).sum(1, keepdims=True), 1e-6); w = O[:, 2] < 0; X, Y = O[:, 0].copy(), O[:, 1].copy(); sg = lambda a: np.where(a < 0, -1, 1); X[w], Y[w] = ((1 - np.abs(O[:, 1])) * sg(O[:, 0]))[w], ((1 - np.abs(O[:, 0])) * sg(O[:, 1]))[w]   # 法线摊成八面体的两个数
        for a in (X, Y): d8(np.round(a * 31))
        Q = np.round(K * 85).astype('i4')
        for a in (Q[:, 1], Q[:, 0] - Q[:, 1], Q[:, 2] - Q[:, 1]): d8(a)
        d8(np.round(E * 255)); d16(F); U = np.array(p.U + [(0, 0, 0)] * (len(V) - len(p.U)), 'f8'); d8(U[:, 2]); [d16(np.round(U[:, j] * 32 * (U[:, 2] > 0)).clip(-4095, 4095) * 8) for j in (0, 1)]
        head.append(dict(n=p.name, u=2, v=len(V), i=int(F.size), mid=[round(float(x), 5) for x in mid], ext=round(ext, 5), lo=[round(float(x), 3) for x in lo], hi=[round(float(x), 3) for x in hi], **getattr(p, 'meta', {})))
    h = json.dumps(head, separators=(',', ':')).encode(); z = gzip.compress(struct.pack('<I', len(h)) + h + b''.join(blob), 9, mtime=0)
    open(path, 'wb').write(z); print('导出', len(parts), '件', sum(x['i'] for x in head) // 3, '面', round(len(z) / 1024), 'KB')
