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

class Part:
    """一个零件：往里加形状，最后合成一个网格。"""
    def __init__(s, name): s.name, s.V, s.F, s.K, s.E, s.S, s.O = name, [], [], [], [], [], []
    def add(s, bm, col, glow=0, mat=None, var=.05, grad=.12, sway=0, occ=True):
        if mat is not None: bm.transform(mat)
        bmesh.ops.triangulate(bm, faces=bm.faces); bm.verts.ensure_lookup_table(); o = len(s.V)
        zs = [v.co.z for v in bm.verts] or [0]; lo, hi = min(zs), max(zs); c = np.array(C[col] if isinstance(col, str) else col)
        for v in bm.verts:
            k = 1 + grad * (((v.co.z - lo) / (hi - lo + 1e-6)) - .5) + var * noise.noise(v.co * 2.3 + Vector((o * .01, 0, 0)))
            s.V.append(v.co.copy()); s.K.append(np.clip(c * k, 0, 1)); s.E.append(glow); s.S.append(sway)
        for f in bm.faces: s.F.append(tuple(v.index + o for v in f.verts)); s.O.append(occ)
        bm.free(); return s
    # ---- 基本形状 ----
    def box(s, c, size, col, r=.06, seg=2, rot=(0, 0, 0), taper=1, **k):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            t = taper if v.co.z > 0 else 1; v.co = Vector((v.co.x * size[0] * t, v.co.y * size[1] * t, v.co.z * size[2]))
        r = min(r, min(size) * .49)
        if r > .001: bmesh.ops.bevel(bm, geom=bm.edges[:] + bm.verts[:], offset=r, segments=seg, profile=.5, affect='EDGES')
        return s.add(bm, col, mat=Matrix.Translation(c) @ eul(rot), **k)
    def cyl(s, c, r, h, col, r2=None, n=16, bev=.04, rot=(0, 0, 0), seg=2, **k):
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h)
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
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
        if stripes:
            c2, n = stripes; w = max(1, nu // n); s.add(make(lambda i: (i // w) % 2 == 0), col, **k); return s.add(make(lambda i: (i // w) % 2 == 1), c2, **k)
        return s.add(make(lambda i: True), col, **k)
    def put(s, other, at=(0, 0, 0), rot=0, scale=1):
        M = Matrix.Translation(at) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Scale(scale, 4); o = len(s.V)
        s.V += [M @ v for v in other.V]; s.K += other.K; s.E += other.E; s.S += other.S; s.F += [tuple(i + o for i in f) for f in other.F]; s.O += other.O; return s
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
        for v, n in zip(s.V, nr):
            n = n.normalized() if n.length > 0 else Vector((0, 0, 1)); o = v + n * .012; hit = tot = 0
            for d in dirs:
                w = d.dot(n)
                if w < .05: continue
                tot += w; loc, _, _, t = bv.ray_cast(o, d, dist)
                if loc is not None: hit += w * (1 - t / dist) ** .7
                elif ground and d.z < -.05 and o.z / -d.z < dist: hit += w * .75 * (1 - (o.z / -d.z) / dist)
            ao.append(1 - .78 * power * hit / max(tot, 1e-6))
        s.ao = ao; s.N = [n.normalized() if n.length > 0 else Vector((0, 0, 1)) for n in nr]; return s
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
        q = np.round((V - mid) / ext * 2 * 32767).clip(-32767, 32767)
        for j in range(3): d16(q[:, j])
        d16(np.array(p.S) * 32767)
        for j in range(3): d8(np.round(N[:, j] * 127))
        for j in range(3): d8(np.round(K[:, j] * 255))
        d8(np.round(E * 255)); d16(F)
        head.append(dict(n=p.name, v=len(V), i=int(F.size), mid=[round(float(x), 5) for x in mid], ext=round(ext, 5), lo=[round(float(x), 3) for x in lo], hi=[round(float(x), 3) for x in hi], **getattr(p, 'meta', {})))
    h = json.dumps(head, separators=(',', ':')).encode(); z = gzip.compress(struct.pack('<I', len(h)) + h + b''.join(blob), 9, mtime=0)
    open(path, 'wb').write(z); print('导出', len(parts), '件', sum(x['i'] for x in head) // 3, '面', round(len(z) / 1024), 'KB')
