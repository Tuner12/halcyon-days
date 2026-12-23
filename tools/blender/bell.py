"""德国心脏病：水果集市棚的背景、桌面、四种水果、铜铃，还有拍铃的手和牌架。
    Blender -b --factory-startup -P tools/blender/bell.py -- bg|top|fruit|bell|mesh [draft]
图先出成 PNG 放到 $OUT（默认 /tmp），tools/blender/bell.py 不带 Blender 直接运行时把它们压成 assets/v2/bell-*.webp。"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.environ.get('OUT', '/tmp'); DST = os.path.join(HERE, '../../assets/v2')
try: import bpy
except ImportError:
    from PIL import Image
    def web(src, dst, size=None, q=84, fit=0):
        i = Image.open(f'{OUT}/{src}.png')
        if fit: b = i.split()[3].point(lambda a: 255 * (a > 24)).getbbox(); n = max(b[2] - b[0], b[3] - b[1]) * 1.03; x, y = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2; i = i.crop(tuple(int(v) for v in (x - n / 2, y - n / 2, x + n / 2, y + n / 2)))   # 裁到果子正好占满，数起来位置才准
        i = i.resize(size, Image.LANCZOS) if size else i; i.save(f'{DST}/{dst}.webp', quality=q, method=6); print(dst, i.size, os.path.getsize(f'{DST}/{dst}.webp') // 1024, 'KB')
    for a in sys.argv[1:]:
        if a == 'bg': web('bell-room', 'bell-room', (1585, 992), 82)
        if a == 'top': web('bell-top', 'bell-top', (1024, 1024), 78)
        if a == 'fruit': [web('bell-' + n, 'bell-' + n, (320, 320), 88, 1) for n in ('berry', 'banana', 'lime', 'plum')]
        if a == 'bell': [web('bell-' + n, 'bell-' + n, (640, 640), 88) for n in ('body', 'knob')]
    sys.exit()
sys.path.insert(0, HERE)
import shot; from shot import *
ARG = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []; DRAFT = 'draft' in ARG
C.update({k: hexc(v) for k, v in dict(plank='b98a5e', plank2='a87850', plank3='c79a6c', drift='c3a27c', drift2='b08d68', drift3='d2b591', beam='8a5530', beam2='764524', crate='c48d55', crate2='b07843', berry='e0262c', berry2='f2604c', seed='f7d26a', ban='fbc92f', ban2='f0b01e', bang='a9bb3a', banb='5b3a1c',
    lime1='5a9c1c', lime2='3f7a14', pith='e6ecb0', pulp='9ccb2e', pulp2='84b820', plum='43206e', plum2='5e2274', peach='f79a4c', brass='ffc65a', brass2='d99a34', seaA='3cc4cf', seaB='1b8fc0', shore='bdf0e6', beach='f3dfb0', hill='79b85a', hill2='5c9c4c', slate='2f3b3d', chalk='f2f0e4', rope='cfa870', cloth='f7ead0', cloth2='e8604c', shade='3a2430', burlap='c9a873').items()})
# ---------- 造型：和 RPart 一样用，多记一份“自己的坐标”（x 顺着最长的方向，木纹靠它），每块木板都不一样 ----------
rng = random.Random(5)
class Q(RPart):
    def __init__(s, n): super().__init__(n); s.L = []; s.I = []
    def add(s, bm, col, mat=None, kind_=None, **k):
        bm.verts.ensure_lookup_table(); P = np.array([v.co[:] for v in bm.verts]) if bm.verts else np.zeros((0, 3)); o = np.argsort(-(P.max(0) - P.min(0))) if len(P) else [0, 1, 2]; r = rng.random()
        super().add(bm, col, mat=mat, kind_=kind_, **k); P = P[:, o] + np.array([r * 40, r * 17 % 3, r * 29 % 3]); s.L += P.tolist(); s.I += [r] * len(P); return s
    def put(s, o, *a, **k): super().put(o, *a, **k); r = rng.random() * 9; s.L += [[x + r, y, z] for x, y, z in o.L]; s.I += [(i + r) % 1 for i in o.I]; return s
    def at(s, o, M):   # 任意矩阵放置
        q = Q('t'); q.V = [M @ v for v in o.V]; q.K, q.E, q.S, q.O, q.F, q.M, q.L, q.I = o.K, o.E, o.S, o.O, o.F, o.M, o.L, o.I; return s.put(q)
ALL = {}
def shoot2(parts, out, **k):
    ALL.clear(); ALL.update({p.name: p for p in parts})
    def hook(sc):
        for o in sc.objects:
            p = ALL.get(o.name)
            if p is None or not getattr(p, 'L', None): continue
            a = o.data.attributes.new('Loc', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.array(p.L, 'f4').ravel()); a = o.data.attributes.new('Id', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.array(p.I, 'f4'))
        sc.cycles.samples = 24 if DRAFT else k.get('samples', 128)
        if 'more' in EXTRA: EXTRA['more'](sc)
    if DRAFT and 'size' in k: k['size'] = tuple(int(v * .55) for v in k['size'])
    shoot(parts, os.path.join(OUT, out), hook=hook, **{'samples': 128, **k})
EXTRA = {}
# ---------- 材质：木头有年轮和磨亮的棱，布有织纹和透光，铜有利落的高光，果子有绒有霜 ----------
class N:
    def __init__(s, name): s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.b = next(n for n in s.t.nodes if n.type == 'BSDF_PRINCIPLED'); s.o = next(n for n in s.t.nodes if n.type == 'OUTPUT_MATERIAL')
    def n(s, kind, ins=None, **props):
        x = s.t.nodes.new('ShaderNode' + kind)
        for k, v in props.items(): setattr(x, k, v)
        for k, v in (ins or {}).items(): s.set(x.inputs[k], v)
        return x
    def set(s, sock, v):
        if hasattr(v, 'is_output'): s.t.links.new(v, sock)
        elif hasattr(v, 'outputs'): s.t.links.new(v.outputs[0], sock)
        else: sock.default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and sock.type == 'RGBA' else v
    def attr(s, n, vec=False): a = s.n('Attribute', attribute_name=n); return a.outputs['Vector' if vec else 'Color' if n == 'Col' else 'Fac']
    def math(s, op, a, b=0, c=None): return s.n('Math', {0: a, 1: b, **({2: c} if c is not None else {})}, operation=op).outputs[0]
    def map(s, v, a, b, c, d): return s.n('MapRange', {'Value': v, 'From Min': a, 'From Max': b, 'To Min': c, 'To Max': d}, interpolation_type='SMOOTHSTEP').outputs[0]
    def mul(s, col, f): return s.n('VectorMath', {0: col, 'Scale': f}, operation='SCALE').outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        x = s.t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = mode; i = [q for q in x.inputs if q.enabled]; s.set(i[0], f); s.set(i[1], a); s.set(i[2], b); return next(q for q in x.outputs if q.enabled)
    def noise(s, v, scale, detail=3, stretch=None, rough=.5):
        if stretch: v = s.n('Mapping', {'Vector': v, 'Scale': stretch}).outputs[0]
        return s.n('TexNoise', {'Vector': v, 'Scale': scale, 'Detail': detail, 'Roughness': rough}).outputs[0]
    def bump(s, h, strength=.3, dist=.02): return s.n('Bump', {'Height': h, 'Strength': strength, 'Distance': dist}).outputs[0]
    def edge(s, r=.025):  # 棱角磨亮：倒角法线和真法线差得多的地方
        g = s.n('NewGeometry'); b = s.n('Bevel', {'Radius': r}, samples=6); d = s.n('VectorMath', {0: b.outputs[0], 1: g.outputs['Normal']}, operation='DOT_PRODUCT').outputs['Value']; return s.map(d, .995, .90, 0, 1)
    def ao(s, dist=.35): return s.n('AmbientOcclusion', {'Distance': dist}, samples=8).outputs['AO']
    def done(s, col, glow, ao=.35, dark=.45, edge=None, lift=1.35, **ins):
        if edge: col = s.mix(s.math('MULTIPLY', s.edge(edge), .55), col, s.mul(col, lift))
        if ao: a = s.map(s.ao(ao), .15, .8, 0, 1); col = s.mix(a, s.mix(1, col, (dark, dark * .82, dark * .95), 'MULTIPLY'), col)
        s.set(s.b.inputs['Base Color'], col); s.set(s.b.inputs['Emission Color'], col); s.set(s.b.inputs['Emission Strength'], s.math('MULTIPLY', s.attr('Glow'), glow))
        for k, v in ins.items(): s.set(s.b.inputs[k.replace('_', ' ')], v)
        return s.m
def mat(kind, glow):
    m = N(kind); col = m.attr('Col'); loc = m.attr('Loc', True); fid = m.attr('Id'); obj = m.n('TexCoord').outputs['Object']
    if kind in ('wood', 'drift'):
        warp = m.n('VectorMath', {0: loc, 1: m.mul(m.n('TexNoise', {'Vector': m.n('Mapping', {'Vector': loc, 'Scale': (.5, 1.6, 1.6)}).outputs[0], 'Scale': 1.1, 'Detail': 2}).outputs['Color'], .55)}, operation='ADD').outputs[0]
        w = m.n('TexWave', {'Vector': m.n('Mapping', {'Vector': warp, 'Scale': (.10, 1, 1), 'Rotation': (0, .05, .07)}).outputs[0], 'Scale': 2.6, 'Distortion': 1.4, 'Detail': 2, 'Detail Scale': 1.2}, wave_type='RINGS', rings_direction='X', wave_profile='SAW').outputs['Fac']
        fine = m.noise(loc, 1, 4, (2.2, 38, 38), .65); broad = m.noise(loc, 1, 2, (.7, 3, 3)); g = m.math('ADD', m.map(w, 0, 1, .80, 1.08), m.map(fine, .3, .7, -.10, .09)); g = m.math('MULTIPLY', g, m.map(broad, .3, .7, .86, 1.12)); g = m.math('MULTIPLY', g, m.map(fid, 0, 1, .86, 1.12))
        c = m.mul(col, g); 
        if kind == 'drift': c = m.mix(m.math('MULTIPLY', m.map(m.noise(loc, 1, 5, (1.2, 16, 16), .7), .46, .64, 0, 1), .42), c, hexc('ead9bf'))   # 洗白：白灰挂在木纹里
        return m.done(c, glow, edge=.028, lift=1.5, Roughness=m.map(fine, .3, .7, .62, .45), Normal=m.bump(m.math('ADD', w, m.math('MULTIPLY', fine, .8)), .22, .012))
    if kind == 'cloth':
        a = m.n('TexWave', {'Vector': obj, 'Scale': 26, 'Distortion': .6}, bands_direction='X').outputs['Fac']; b = m.n('TexWave', {'Vector': obj, 'Scale': 26, 'Distortion': .6}, bands_direction='Z').outputs['Fac']; g = m.math('MULTIPLY', a, b)
        c = m.mul(col, m.math('MULTIPLY', m.map(g, 0, 1, .92, 1.04), m.map(m.noise(obj, 1.6, 3), .3, .7, .9, 1.08))); m.done(c, glow, ao=.3, dark=.62, Roughness=.85, Normal=m.bump(g, .25, .01))
        tr = m.n('BsdfTranslucent', {'Color': m.mix(1, c, (1.0, .86, .62), 'MULTIPLY')}); m.set(m.o.inputs[0], m.n('MixShader', {0: .42, 1: m.b.outputs[0], 2: tr.outputs[0]}).outputs[0]); return m.m
    if kind in ('metal', 'brass'):
        n = m.noise(obj, 5, 4); return m.done(m.mul(col, m.map(n, .3, .7, .93, 1.05)), glow, ao=.25, dark=.5, edge=.02, lift=1.3, Metallic=.95 if kind == 'brass' else .8, Roughness=m.map(n, .3, .7, .09, .17) if kind == 'brass' else .36)
    if kind == 'berry': return m.done(m.mul(col, m.map(m.noise(obj, 4, 2), .3, .7, .92, 1.06)), glow, ao=.12, dark=.55, Roughness=.26, Coat_Weight=.5, Coat_Roughness=.12, Subsurface_Weight=.22, Subsurface_Radius=(.12, .03, .02), Subsurface_Scale=.5)
    if kind == 'banana': return m.done(m.mix(m.map(m.noise(loc, 9, 3, (1, 2.5, 2.5)), .66, .74, 0, .5), col, hexc('8a5a22')), glow, ao=.25, dark=.6, Roughness=.42, Subsurface_Weight=.12, Subsurface_Radius=(.1, .07, .02), Subsurface_Scale=.4, Normal=m.bump(m.noise(loc, 3, 3), .12, .02))
    if kind == 'peel': v = m.n('TexVoronoi', {'Vector': obj, 'Scale': 26}).outputs['Distance']; return m.done(m.mul(col, m.map(v, 0, .5, .9, 1.06)), glow, ao=.2, dark=.6, Roughness=.34, Coat_Weight=.3, Normal=m.bump(v, .28, .012), Subsurface_Weight=.1, Subsurface_Scale=.3)
    if kind == 'pulp': f = m.noise(loc, 7, 3, (.5, 4, 4)); return m.done(m.mul(col, m.map(f, .3, .7, .86, 1.16)), glow, ao=.05, dark=.7, Roughness=.14, Coat_Weight=.7, Subsurface_Weight=.4, Subsurface_Radius=(.1, .14, .03), Subsurface_Scale=.4, Normal=m.bump(f, .3, .02))
    if kind == 'plum':
        fr = m.n('LayerWeight', {'Blend': .42}).outputs['Facing']; bl = m.math('MULTIPLY', m.map(fr, .1, .95, .12, .85), m.map(m.noise(obj, 3.2, 5, rough=.62), .36, .62, .25, 1)); return m.done(m.mix(bl, col, hexc('8d87d6')), glow, ao=.12, dark=.6, Roughness=m.map(bl, 0, .8, .22, .62), Subsurface_Weight=.08, Subsurface_Scale=.3)
    if kind == 'leaf': return m.done(m.mul(col, m.math('MULTIPLY', m.map(m.noise(obj, 6, 3), .3, .7, .84, 1.12), m.map(fid, 0, 1, .82, 1.15))), glow, ao=.3, dark=.5, Roughness=.48, Subsurface_Weight=.2, Subsurface_Radius=(.05, .12, .02), Subsurface_Scale=.4)
    if kind == 'sea':
        w = m.noise(obj, 1, 4, (.55, 2.4, 1)); return m.done(m.mix(m.map(w, .60, .68, 0, .45), col, (.95, 1, 1)), glow, ao=0, Roughness=.22, Normal=m.bump(w, .35, .15))
    if kind == 'cloud': m.done(col, .35, ao=0, Roughness=1, Subsurface_Weight=.5, Subsurface_Radius=(1, 1, 1), Subsurface_Scale=1.5); m.b.inputs['Emission Strength'].default_value = 0; m.t.links.remove(m.b.inputs['Emission Strength'].links[0]); m.b.inputs['Emission Strength'].default_value = .32; return m.m
    if kind == 'slate': return m.done(m.mix(m.map(m.noise(obj, 3, 5), .5, .75, 0, .22), col, hexc('9fb0ac')), glow, ao=.2, Roughness=.8)
    if kind == 'rope': w = m.n('TexWave', {'Vector': loc, 'Scale': 14, 'Distortion': 0}, bands_direction='DIAGONAL').outputs['Fac']; return m.done(m.mul(col, m.map(w, 0, 1, .66, 1.1)), glow, ao=.2, Roughness=.9, Normal=m.bump(w, .7, .02))
    n = m.noise(obj, 5, 4); return m.done(m.mul(col, m.map(n, .3, .7, .92, 1.05)), glow, edge=.02, lift=1.2, Roughness=.7, Normal=m.bump(n, .1, .02), Subsurface_Weight=.05, Subsurface_Scale=.2)
shot.material = mat
R3 = lambda x=0, y=0, z=0: eul((x, y, z))
T3 = Matrix.Translation
# ---------- 水果 ----------
def berry(seg=56, seeds=70, leafn=7):
    p = Q('berry'); bm = bmesh.new(); H, rows = seg * 3 // 4, []; S = []
    prof = lambda t: (.94 * max(0, math.sin(PI * t ** 1.28)) ** .58 * (.70 + .40 * t), 0)   # t: 0 底尖 1 顶
    pt = lambda t, a: Vector(((1 + .03 * math.sin(3 * a)) * prof(t)[0] * math.cos(a), prof(t)[0] * math.sin(a), -1.05 + 1.86 * t - .10 * max(0, t - .86) / .14))
    for i in range(seeds): t = .06 + .84 * (i + .5) / seeds; S.append((t ** .82, i * 2.39996))
    SP = [pt(*s) for s in S]
    for i in range(H + 1):
        t = i / H; ring = []
        for j in range(seg):
            q = pt(max(1e-4, .5 - .5 * math.cos(PI * t)), 2 * PI * j / seg); d = min(((q - s).length for s in SP), default=9); n = q.normalized(); ring.append(bm.verts.new(q - n * .055 * math.exp(-(d / .075) ** 2)))
        rows.append(ring)
    for a, b in zip(rows, rows[1:]): [bm.faces.new((a[j], a[(j + 1) % seg], b[(j + 1) % seg], b[j])) for j in range(seg)]
    bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); p.add(bm, 'berry', kind_='berry', grad=.0, var=.06)
    for i, v in enumerate(p.V): k = max(0, min(1, (v.z - .35) / .5)); p.K[i] = p.K[i] * (1 - k * .5) + np.array(C['berry2']) * k * .5
    for (t, a), s in zip(S, SP): n = (pt(t, a + .01) - pt(t, a - .01)).cross(pt(min(1, t + .01), a) - pt(t - .01, a)).normalized(); up = (pt(min(1, t + .02), a) - pt(t - .02, a)).normalized(); M = Matrix((n.cross(up), up, n)).transposed().to_4x4(); M.translation = s - n * .022; q = Q('s'); q.ball((0, 0, 0), .05, 'seed', sub=1, sq=(.58, 1, .5), kind_='soft', grad=0); p.at(q, M)
    for i in range(leafn):
        a = 2 * PI * i / leafn + .2; L = .74 + .12 * (i % 2); q = Q('l'); q.sheet(lambda u, v: (L * u + .04, (v - .5) * .54 * math.sin(PI * min(1, u ** .75 * .96 + .04)) ** .8 ,   .10 * math.sin(u * PI * .8) - .42 * u * u + .05 * abs(v - .5) + (  .26 * u ** 4 if i % 2 else 0)), 9, 4, 'green', thick=.028, kind_='leaf'); p.at(q, T3((0, 0, .76)) @ R3(z=a))
    p.tube([(0, 0, .74), (.02, 0, .95), (.10, .02, 1.14)], .06, 'green3', n=10, r2=.05, kind_='leaf'); return p
def banana(n=3, seg=26):
    p = Q('banana')
    for k in range(n):
        q = Q('b'); bm = bmesh.new(); rings = []; c = 14; rad = 1.05
        for i in range(seg + 1):
            t = .5 - .5 * math.cos(PI * i / seg); a = -.12 + t * 1.75; ctr = Vector((rad * math.sin(a), 0, rad * math.cos(a))); T = Vector((math.cos(a), 0, -math.sin(a))); Nn = Vector((math.sin(a), 0, math.cos(a))); w = .25 * min(1, .26 + 3.2 * t) ** .75 * min(1, .06 + 4.4 * (1 - t)) ** .55
            rings.append([bm.verts.new(ctr + (Nn * math.cos(b) + Vector((0, 1, 0)) * math.sin(b)) * w * (1 + .075 * math.cos(5 * b))) for b in np.linspace(0, 2 * PI, c * 2, endpoint=False)])
        m = c * 2
        for x, y in zip(rings, rings[1:]): [bm.faces.new((x[j], x[(j + 1) % m], y[(j + 1) % m], y[j])) for j in range(m)]
        bm.faces.new(rings[0]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); q.add(bm, 'ban', kind_='banana', grad=0, var=.05)
        for i, v in enumerate(q.V):
            a = math.atan2(v.x, v.z); t = (a + .12) / 1.75; r = v.length; g = max(0, 1 - t / .16); e = max(0, (t - .955) / .03); under = max(0, (rad - r) / .22)
            q.K[i] = np.clip(q.K[i] * (1 - .16 * under), 0, 1); q.K[i] = q.K[i] * (1 - g * .8) + np.array(C['bang']) * g * .8; q.K[i] = q.K[i] * (1 - min(1, e)) + np.array(C['banb']) * min(1, e)
        p.at(q, T3((-.18, 0, -.95 + .0)) @ R3(y=-.10 + .30 * (k - (n - 1) / 2), z=.55 * (k - (n - 1) / 2)) @ T3((0, (k - (n - 1) / 2) * .13, 0)))
    p.lathe([(0, -.05), (.16, -.04), (.19, .08), (.13, .22), (.10, .34), (.12, .37), (0, .37)], 'banb', n=14, c=(-.32, 0, .07), kind_='banana'); return p
def lime(cut=True):
    p = Q('lime')
    if not cut:
        p.ball((0, 0, 0), .8, 'lime1', sub=4, sq=(1.14, 1, 1), kind_='peel', grad=.25); p.ball((.92, 0, 0), .13, 'lime2', sub=2, kind_='peel'); p.ball((-.9, 0, 0), .1, 'lime2', sub=2, kind_='peel'); return p
    n = 64; p.lathe([(0, -.86), (.12, -.85), (.45, -.74), (.74, -.48), (.89, -.18), (.95, -.03), (.94, .02), (.895, .035)], 'lime1', n=n, kind_='peel', grad=.3); p.lathe([(.895, .035), (.82, .034), (0, .02)], 'pith', n=n, grad=0)
    for i in range(9):
        a0 = 2 * PI * i / 9; w = 2 * PI / 9 - .10; bm = bmesh.new(); g = []
        for u in range(11):
            row = []
            for v in range(9):
                r = .10 + .69 * u / 10; a = a0 + (v / 8 - .5) * w * min(1, .55 + r) ; e = min(1, 5 * min(u / 10, 1 - u / 10)) ** .5 * min(1, 5 * min(v / 8, 1 - v / 8)) ** .5; rr = r - .05 * (abs(v / 8 - .5) * 2) ** 3 * (u / 10); row.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), .025 + .055 * e)))
            g.append(row)
        [bm.faces.new((g[u][v], g[u + 1][v], g[u + 1][v + 1], g[u][v + 1])) for u in range(10) for v in range(8)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        q = Q('w'); q.add(bm, 'pulp' if i % 2 else 'pulp2', kind_='pulp', grad=0); q.L = [[math.hypot(v.x, v.y), math.atan2(v.y, v.x), 0] for v in q.V]; p.put(q)
    p.ball((0, 0, .03), .085, 'pith', sub=2, sq=(1, 1, .4), grad=0); return p
def leafy(p, at, L=.7, a=0, up=.3, w=.42, col='green'):
    q = Q('l'); q.sheet(lambda u, v: (L * u, (v - .5) * L * w * 2 * math.sin(PI * min(1, u ** .8 * .97 + .03)) ** .8, up * L * math.sin(u * PI * .62) - up * 1.0 * L * u * u * .6 + .10 * L * abs(v - .5) * 2), 12, 6, col, thick=.022, kind_='leaf'); q.tube([(L * u, 0, up * L * math.sin(u * PI * .62) - up * L * u * u * .6 + .018) for u in np.linspace(0, .95, 8)], .016, 'lime', n=6, r2=.006, kind_='leaf'); p.at(q, T3(at) @ R3(z=a))
def plum(leaf=True):
    p = Q('plum'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=40, radius=1)
    for v in bm.verts:
        a = math.atan2(v.co.y, v.co.x); r = math.hypot(v.co.x, v.co.y); d = math.exp(-((a + PI / 2 + .35) / .16) ** 2) * r; v.co = Vector((v.co.x * .84, v.co.y * .82, v.co.z * .92)) * (1 - .075 * d) - Vector((0, 0, .13 * math.exp(-(r / .20) ** 2) if v.co.z > 0 else 0))
    p.add(bm, 'plum', kind_='plum', grad=.25, var=.12)
    for i, v in enumerate(p.V): k = max(0, min(1, .5 + .5 * noise.noise(v * 1.3 + Vector((3, 1, 0))))) * .6; p.K[i] = p.K[i] * (1 - k) + np.array(C['plum2']) * k
    p.tube([(0, 0, .72), (.03, 0, .95), (.12, .02, 1.16)], .045, 'beam2', n=9, r2=.06, kind_='wood')
    if leaf: leafy(p, (.05, 0, .92), .85, -.25, .4)
    return p
def fruit():
    k = dict(fov=20, size=(512, 512), transparent=True, sun=((-4, -5, 7), 3.3, 'fff0d6', .35), sky=('b9d4ee', 'f2d3b4'), sky_power=.50, lamps=[((3.2, 1.8, 1.6), 190, 'ffcfa0', .8), ((-3.2, -4, 5), 90, 'ffffff', 1.6)], samples=160)
    def one(p, name, M, cam=(0, -7, 1.1), look=(0, 0, 0), s=1.0):   # 命令行里点了名就只出那几样
        if name not in ARG and any(n in ARG for n in ('berry', 'banana', 'lime', 'plum')): return
        q = Q('f'); q.at(p, Matrix.Scale(s, 4) @ M); shoot2([q], f'bell-{name}.png', cam=cam, look=look, **k)
    one(berry(96, 74), 'berry', T3((0, 0, .06)) @ R3(x=.20, y=.26, z=.35), s=.94); one(banana(3, 40), 'banana', T3((-.42, 0, .28)) @ R3(x=-.42, y=.06, z=-.10), s=.94)
    one(lime(), 'lime', R3(x=1.10, y=-.16), s=.98)   # 不带叶子：叶子一小就像又多了一颗
    one(plum(), 'plum', T3((-.06, 0, -.10)) @ R3(x=.24, y=.10, z=.1), s=1.0)
# ---------- 铜铃 ----------
def bell():
    k = dict(cam=(0, -12 * math.cos(.70), 12 * math.sin(.70) + .42), look=(0, 0, .42), fov=12.6, size=(768, 768), transparent=True, sun=((-4, -5, 7), 3.0, 'fff0d6', .10), sky=('ffe2ba', '6a4326'), sky_power=.62, samples=220, glow=1)
    env = Q('env')   # 只在铜面里照得见的“窗子”和暗处：高光要有形状，铜才亮
    def win(c, w, h, rot, col, g, nx=1, ny=1):
        M = T3(c) @ eul(rot)
        for i in range(nx):
            for j in range(ny): q = Q('w'); q.box(((i + .5) * w / nx - w / 2, 0, (j + .5) * h / ny - h / 2), (w / nx * .88, .05, h / ny * .88), col, r=0, glow=g, kind_='soft', grad=0, var=0); env.at(q, M)
    win((-6.2, -4.6, 6.0), 5.2, 4.4, (-.75, 0, -.93), 'white', 11, 2, 2); win((7.0, -2.5, 4.2), 1.5, 6.5, (-.4, 0, 1.2), 'warm', 7); win((0, 8, 3.6), 13, 1.2, (.4, 0, 0), 'sky', 4)
    env.box((0, -9, 1.0), (22, .1, 3.0), 'dark', r=0, kind_='soft'); env.box((-10, 2, 1.2), (.1, 14, 2.4), 'beam2', r=0, kind_='soft'); env.box((10, 2, 1.2), (.1, 14, 2.4), 'beam2', r=0, kind_='soft'); env.box((0, 0, -.3), (30, 30, .1), 'drift2', r=0, kind_='drift')
    b = Q('body'); b.lathe([(0, .0), (.98, 0), (1.02, .03), (1.02, .09), (.97, .125), (.90, .13)], 'beam2', n=96, kind_='wood', grad=.2); b.lathe([(.90, .125), (.90, .16), (.84, .185), (.62, .19), (0, .19)], 'brass2', n=96, kind_='brass')
    b.lathe([(0.8, 0.2), (0.865, 0.205), (0.885, 0.235), (0.875, 0.265), (0.84, 0.28), (0.828, 0.3264), (0.8, 0.4888), (0.735, 0.6512), (0.62, 0.7962), (0.46, 0.9006), (0.3, 0.9586), (0.17, 0.9818), (0.165, 0.9992), (0.17, 1.0514), (0.135, 1.0746), (0.1, 1.0746), (0.1, 1.034)], 'brass', n=128, kind_='brass', grad=0, var=0)
    b.torus((0, 0, .345), .832, .011, 'brass2', n=96, m=8, kind_='brass')
    for i in range(3): a = -PI / 2 + i * 2 * PI / 3 + .5; b.ball((.955 * math.cos(a), .955 * math.sin(a), .125), .032, 'brass', sub=2, sq=(1, 1, .6), kind_='brass')
    n = Q('knob'); n.lathe([(0.0, 0.995), (0.069, 0.995), (0.069, 1.165), (0.112, 1.18), (0.207, 1.19), (0.241, 1.22), (0.23, 1.26), (0.168, 1.295), (0.078, 1.31), (0.0, 1.313)], 'brass', n=72, kind_='brass', grad=0, var=0)
    def hide(names):
        def f(sc):
            for o in sc.objects:
                if o.name in names: o.visible_camera = False
        return f
    EXTRA['more'] = hide(('env', 'knob')); shoot2([env, b, n], 'bell-body.png', **k); EXTRA['more'] = hide(('env', 'body')); shoot2([env, b, n], 'bell-knob.png', **k); EXTRA.clear()
# ---------- 桌面：洗白的厚木板，一圈箍 ----------
def top():
    p = Q('top'); ys = [-3.15, -2.5, -1.72, -.92, -.18, .62, 1.40, 2.12, 2.72, 3.15]
    for i, (a, b) in enumerate(zip(ys, ys[1:])):
        cut = rng.uniform(-1.2, 1.2) if i % 2 else None; xs = [(-3.4, 3.4)] if cut is None else [(-3.4, cut), (cut, 3.4)]
        for x0, x1 in xs:
            p.box(((x0 + x1) / 2, (a + b) / 2, rng.uniform(-.012, .012)), (x1 - x0 - .018, b - a - .022, .3), ('drift', 'drift2', 'drift3')[rng.randrange(3)], r=.028, seg=3, kind_='drift', var=.08)
            for x in (x0 + .12, x1 - .12):
                for y in (a + .16, b - .16):
                    if math.hypot(x, y) < 2.75 and cut is not None: p.cyl((x, y, .13), .035, .032, 'iron', n=14, bev=.012, kind_='metal')
    bm = bmesh.new(); n = 160; R0, R1 = 2.80, 3.17; vs = [[bm.verts.new((r * math.cos(a), r * math.sin(a), z)) for r, z in ((R0, .05), (R0 + .02, .19), (R0 + .06, .21), (R1 - .05, .21), (R1, .18), (R1, 0))] for a in np.linspace(0, 2 * PI, n, endpoint=False)]
    for i in range(n): [bm.faces.new((vs[i][j], vs[(i + 1) % n][j], vs[(i + 1) % n][j + 1], vs[i][j + 1])) for j in range(5)]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); q = Q('rim'); q.add(bm, 'plank', kind_='wood', grad=0); q.L = [[math.atan2(v.y, v.x) * 3, math.hypot(v.x, v.y) * 1.0, v.z] for v in q.V]; p.put(q)
    for i in range(6): a = i * PI / 3 + .3; p.box((2.985 * math.cos(a), 2.985 * math.sin(a), .206), (.34, .03, .03), 'shade', r=.004, rot=(0, 0, a), kind_='soft'); [p.cyl((r * math.cos(a + s), r * math.sin(a + s), .20), .03, .03, 'iron', n=12, bev=.01, kind_='metal') for r in (2.9, 3.07) for s in (-.045, .045)]
    def ortho(sc): c = sc.objects.get('c') or [o for o in bpy.data.objects if o.type == 'CAMERA'][0]
    shoot2([p], 'bell-top.png', cam=(0, -.001, 60), look=(0, 0, 0), fov=math.degrees(2 * math.atan(3.17 / 59.8)), size=(1280, 1280), sun=((-5, 4, 7), 2.7, 'fff0d8', .12), sky=('cfe4f2', 'f6dfc0'), sky_power=.62)
# ---------- 前端用的模型：拍铃的手、袖子、斜放牌的小木架 ----------
def mesh():
    def fuse(q, vox, smooth, tris):
        me = bpy.data.meshes.new('h'); me.from_pydata([v[:] for v in q.V], [], q.F); o = bpy.data.objects.new('h', me); bpy.context.scene.collection.objects.link(o)
        r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = smooth; d = o.modifiers.new('d', 'DECIMATE'); dg = bpy.context.evaluated_depsgraph_get(); n = len(o.evaluated_get(dg).data.polygons); d.ratio = min(1, tris / (n * 2)); dg.update(); bm = bmesh.new(); bm.from_mesh(o.evaluated_get(dg).data); bpy.data.objects.remove(o); return bm
    # 手心朝下，指尖朝 +y，手腕在 -y；掌心在原点上方一点
    q = Q('h'); q.ball((0, -.02, .16), .30, 'skin', sub=3, sq=(1.02, .98, .52)); q.ball((-.02, -.20, .19), .25, 'skin', sub=3, sq=(1, .9, .62)); q.tube([(0, -.25, .20), (0, -.62, .33)], .165, 'skin', n=16)
    F = [(-.225, .20, .40, -.30, .080), (-.085, .27, .50, -.09, .088), (.075, .26, .48, .09, .086), (.215, .18, .37, .30, .074)]; tips = []
    for x, y, L, a, r in F:
        d = Vector((math.sin(a), math.cos(a), 0)); b = Vector((x, y - .06, .17)); P = [b + d * L * t + Vector((0, 0, .055 * math.sin(t * PI * .9) - .085 * t)) for t in np.linspace(0, 1, 6)]; q.tube(P, r, 'skin', n=14, r2=r * .94); q.ball(P[-1], r * 1.02, 'skin', sub=2); q.ball(b + d * .04 + Vector((0, 0, .035)), r * 1.14, 'skin', sub=2); tips.append((P[-1], d, r))
    P = [Vector((-.20, -.12, .14)), Vector((-.36, .0, .13)), Vector((-.47, .13, .10)), Vector((-.52, .22, .085))]; q.tube(P, .098, 'skin', n=14, r2=.085); q.ball(P[-1], .09, 'skin', sub=2); tips.append((P[-1], Vector((-.35, .9, 0)).normalized(), .085))
    h = Part('hand'); h.add(fuse(q, .018, 9, 3600), 'white', var=0, grad=0)
    for i, v in enumerate(h.V):   # 指尖、指节偏红，指缝偏暗；颜色存成“肤色的倍数”
        k = np.array([1., .97, .95]) * .93; t = min((v - p).length for p, _, _ in tips); w = math.exp(-(t / .13) ** 2) * .55
        for x, y, L, a, r in F: w = max(w, .5 * math.exp(-((v - Vector((x, y - .02, .25))).length / .085) ** 2))
        h.K[i] = k * (1 - w) + np.array([1.0, .74, .68]) * .95 * w
    for p, d, r in tips: s = Part('n'); s.ball((0, 0, 0), r * .72, (1.0, .86, .80), sub=2, sq=(.82, 1.05, .30), grad=0, var=0); M = T3(p + d * r * .30 + Vector((0, 0, r * .70))) @ R3(x=-.32, z=-math.atan2(d.x, d.y)); s.V = [M @ v for v in s.V]; h.put(s)
    a = Part('sleeve'); up = lambda t: Vector((0, -.42 - 2.6 * t, .26 + .55 * t)); n = 26; bm = bmesh.new(); rings = []
    prof = [(-.015, .19), (-.02, .235), (0, .262), (.035, .270), (.062, .258), (.072, .232), (.085, .238)] + [(t, .245 + .055 * min(1, t * 1.6)) for t in np.linspace(.105, 1, 40)]
    def fold(b, t): return 0 if t < .1 else min(1, (t - .1) * 9) * (.026 * math.sin(t * 34 + 1.5 * math.sin(b + t * 5) + .9 * math.cos(2 * b)) + .014 * math.sin(t * 61 + 2.2 * math.cos(b - 1) + 3 * b))   # 布挤在小臂上的褶
    for t, r in prof: c = up(t); rings.append([bm.verts.new(c + Vector(((r + fold(b, t)) * math.cos(b), 0, (r + fold(b, t)) * math.sin(b) * .94))) for b in np.linspace(0, 2 * PI, n, endpoint=False)])
    for x, y in zip(rings, rings[1:]): [bm.faces.new((x[i], x[(i + 1) % n], y[(i + 1) % n], y[i])) for i in range(n)]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); a.add(bm, 'white', var=.05, grad=0); a.box((.0, -.505, .528), (.05, .05, .03), (1, .85, .45), r=.012)
    for i, v in enumerate(a.V):   # 袖口颜色浅一些，和袖子分开
        if v.y > -.60: a.K[i] = np.clip(np.array(a.K[i]) * .98, 0, 1)
        else: a.K[i] = np.array(a.K[i]) * .80
    t = Part('tray'); W, D, tilt = .80, 1.02, .46; M = R3(x=tilt)   # 牌斜靠在上面，前沿一道挡板
    def slab(*x, **k): q = Part('q'); q.box(*x, **k); q.V = [M @ v for v in q.V]; t.put(q)
    for i in range(3): slab(((i - 1) * W / 3, 0, -.035), (W / 3 - .014, D, .055), ('wood3', 'crate', 'wood3')[i], r=.016, var=.16)
    slab((0, -D / 2 - .012, .015), (W + .09, .07, .16), 'crate2', r=.026, var=.12); slab((0, D / 2 - .02, -.03), (W + .07, .07, .10), 'crate2', r=.022, var=.12); [slab((s * (W / 2 + .012), 0, -.03), (.05, D + .02, .10), 'crate2', r=.018, var=.12) for s in (-1, 1)]
    for s in (-1, 1): slab((s * (W / 2 - .02), -D / 2 - .05, .02), (.035, .02, .035), 'gold', r=.012); t.box((s * .30, D / 2 * math.cos(tilt) - .10, D / 4 * math.sin(tilt) - .20), (.08, .08, D / 2 * math.sin(tilt) + .10), 'wood', r=.02)
    lo = min(v.z for v in t.V); t.V = [v - Vector((0, 0, lo)) for v in t.V]; print('架子抬高', -lo)
    for p in (h, a, t): p.smooth_ao(48, .5 if p is not a else .35, ground=p is t); print(p.name, len(p.V), len(p.F))
    export([h, a, t], os.path.join(DST, 'bell.bin'))
# ---------- 背景：条纹布棚下的水果摊，外面是海 ----------
def bg():
    g = random.Random(11); P = []; new = lambda n: P.append(Q(f'{n}{len(P)}')) or P[-1]
    rot = lambda: Matrix.Rotation(g.uniform(0, 6.28), 4, 'Z') @ Matrix.Rotation(g.uniform(-.9, .9), 4, 'X') @ Matrix.Rotation(g.uniform(-.9, .9), 4, 'Y')
    F = dict(berry=[berry(22, 26, 5)], lime=[lime(False)], plum=[plum(False)], peach=[Q('pc')], banana=[banana(4, 14)], half=[lime()])
    F['peach'][0].ball((0, 0, 0), .84, 'peach', sub=4, bump=.04, kind_='peel', grad=.3)
    for i, v in enumerate(F['peach'][0].V): k = max(0, min(1, .5 + noise.noise(v * 1.2))) * .7; F['peach'][0].K[i] = F['peach'][0].K[i] * (1 - k) + np.array(C['coral']) * k
    # 摊台
    c = new('counter'); 
    for i in range(3): c.box((0, 1.15 + i * .42, 1.0), (9.4, .40, .12), ('plank3', 'plank', 'plank3')[i], r=.03, seg=3, kind_='wood')
    c.box((0, .93, .90), (9.4, .07, .14), 'beam', r=.025, kind_='wood')
    for i in range(24): c.box((-4.6 + i * .4, .98, .42), (.375, .08, .86), ('plank', 'plank2', 'plank3', 'plank2')[i % 4], r=.022, kind_='wood', rot=(0, 0, g.uniform(-.006, .006)))
    c.box((0, 1.5, .5), (9.4, .1, 1.0), 'beam2', r=.01, kind_='wood')
    c.box((0, .92, .10), (9.4, .10, .16), 'beam2', r=.03, kind_='wood')
    # 一箱箱水果，斜着摆给人看
    def crate(x, y, z, w, d, kind, n, s, tilt=.50, yaw=0, tag=True, h=.27):
        q = Q('c'); q.box((0, 0, .02), (w, d, .04), 'crate2', r=.01, kind_='wood')
        for sy in (-1, 1):
            for j in range(2): q.box((0, sy * d / 2, .075 + j * h * .5), (w + .03, .038, h * .43), ('crate', 'plank3')[j], r=.014, kind_='wood')
        for sx in (-1, 1):
            for j in range(2): q.box((sx * w / 2, 0, .075 + j * h * .5), (.038, d, h * .43), 'crate', r=.014, kind_='wood')
            for sy in (-1, 1): q.box((sx * (w / 2 - .035), sy * (d / 2 - .035), h * .52), (.06, .06, h + .06), 'crate2', r=.014, kind_='wood'); [q.ball((sx * (w / 2 - .035), sy * (d / 2 + .024), .075 + j * h * .5), .013, 'iron', sub=1, kind_='metal') for j in range(2)]
        for k in range(12): q.tube([(g.uniform(-w / 2, w / 2) * .95, g.uniform(-d / 2, d / 2) * .95, h * .8), (g.uniform(-w / 2, w / 2), g.uniform(-d / 2, d / 2), h * .98 + g.uniform(0, .05))],   .005, 'drift3', n=4, kind_='soft')
        if kind == 'banana':   # 一把把侧躺着码两层
            for k in range(n): q.at(F['banana'][0], T3(((k % 3 - 1) * w * .29 + .02, (.13 if k % 6 < 3 else -.15) * d, h * .72 + .10 * (k // 6) + .05 * (k % 6 < 3))) @ R3(z=g.uniform(-.25, .25) - .5 + (k % 2) * .25) @ R3(x=-1.05) @ Matrix.Scale(.31, 4) @ T3((-.50, 0, .25)))
            n = 0
        T = F[kind]; sx, sy = w / 2 - .05, d / 2 - .05; pts = []; 
        for lay in range(3):
            tries = 0
            while tries < 260 and len(pts) < n:
                tries += 1; k = 1 - lay * .26; x1, y1 = g.uniform(-sx, sx) * k, g.uniform(-sy, sy) * k; zz = h * .74 + lay * s * .95
                if all((x1 - a) ** 2 + (y1 - b) ** 2 + (zz - e) ** 2 > (s * 1.55) ** 2 for a, b, e in pts): pts.append((x1, y1, zz))
        for a, b, e in pts: q.at(T[g.randrange(len(T))], T3((a, b, e)) @ (rot() if kind not in ('banana', 'berry') else Matrix.Rotation(g.uniform(-.7, .7) + (0 if kind == 'berry' else 1.5), 4, 'Z') @ Matrix.Rotation(g.uniform(.9, 1.7) if kind == 'berry' else -1.35, 4, 'X') @ Matrix.Rotation(g.uniform(-.8, .8) if kind == 'berry' else 0, 4, 'Y')) @ Matrix.Scale(s * g.uniform(.92, 1.08), 4))
        for k in range(5): leafy(q, (g.uniform(-sx, sx), g.uniform(-sy, sy) , h + .06), .24, g.uniform(0, 6.3), .3)
        if tag: q.box((w * .24, -d / 2 - .035, h * .60), (.20, .018, .15), 'slate', r=.006, kind_='slate'); q.box((w * .24, -d / 2 - .03, h * .60), (.235, .014, .185), 'plank3', r=.008, kind_='wood'); q.torus((w * .24, -d / 2 - .046, h * .60), .035, .007, 'chalk', n=14, m=5, rot=(PI / 2, 0, 0), kind_='soft')
        new('crate').at(q, T3((x, y, z)) @ R3(z=yaw) @ R3(x=tilt))
    row = [(-3.95, 'peach', 22, .135), (-2.95, 'plum', 34, .122), (-1.95, 'lime', 32, .122), (-.95, 'berry', 50, .112), (.05, 'banana', 9, .30), (1.05, 'plum', 34, .122), (2.05, 'peach', 24, .14), (3.05, 'berry', 50, .112), (4.0, 'lime', 32, .122)]
    for x, k, n, s in row: crate(x, 1.52, 1.20, .92, .74, k, n, s, yaw=g.uniform(-.05, .05))
    up = [(-3.4, 'berry', 48, .098), (-2.35, 'banana', 9, .30), (-1.42, 'plum', 30, .118), (1.55, 'lime', 28, .118), (2.5, 'banana', 9, .30), (3.5, 'plum', 30, .118)]
    st = new('step'); st.box((0, 2.32, 1.38), (9.4, .55, .09), 'plank', r=.025, kind_='wood'); [st.box((x, 2.1, 1.2), (.1, .1, .36), 'beam', r=.02, kind_='wood') for x in np.arange(-4.4, 4.5, 1.1)]
    for x, k, n, s in up: crate(x, 2.22, 1.56, .88, .62, k, n, s, tilt=.56, yaw=g.uniform(-.05, .05), tag=False)
    # 立柱、梁、斜撑，缠着绳子
    f = new('frame'); 
    for x in (-2.55, 2.55):
        f.box((x, .22, 1.9), (.25, .25, 3.8), 'beam', r=.04, seg=3, kind_='wood'); f.box((x, .22, .55), (.34, .34, .3), 'stone2', r=.06, kind_='stone')
        for s in (-1, 1): f.box((x + s * .38, .22, 3.28), (.13, .15, 1.0), 'beam', r=.03, kind_='wood', rot=(0, s * .80, 0))
        for i in range(7): f.torus((x, .22, 2.20 + i * .052), .178, .030, 'rope', n=22, m=7, kind_='rope', rot=(g.uniform(-.05, .05), g.uniform(-.05, .05), 0))
        [f.cyl((x + dx, .085, 3.60 + dz), .026, .03, 'iron', rot=(PI / 2, 0, 0), n=10, bev=.01, kind_='metal') for dx in (-.07, .07) for dz in (-.05, .05)]
    f.box((0, .20, 3.62), (10, .22, .26), 'beam', r=.045, seg=3, kind_='wood')
    for x in np.arange(-4.2, 4.3, 1.2): f.box((x, -.55, 3.87), (.13, 1.7, .17), 'beam2', r=.03, kind_='wood', rot=(-.20, 0, 0))
    # 布棚：顶面透光，檐口一片片圆边，有褶
    aw = new('awning'); W = 9.6; n = 24
    def roof(u, v): x = (u - .5) * W; return (x, .46 - v * 1.5, 3.80 + v * .34 + .045 * math.sin(u * PI * n) ** 2 * (.4 + v) - .06 * math.sin(v * PI))
    aw.sheet(roof, n * 6, 12, 'cloth', thick=.02, stripes=('cloth2', n), kind_='cloth', grad=0, var=.03)
    for i in range(n):
        w = W / n; x0 = -W / 2 + (i + .5) * w; col = 'cloth' if i % 2 == 0 else 'cloth2'
        def val(u, v, x0=x0, i=i): a = (u - .5) * 2; drop = .40 + .15 * math.sqrt(max(0, 1 - a * a)); return (x0 + a * w * .5, .47 + .035 * math.cos(a * PI * .5) * v + .03 * math.sin(i * 2.1 + v * 2.5) * v, 3.80 - v * drop)
        aw.sheet(val, 12, 9, col, thick=.022, kind_='cloth', grad=.05, var=.03); aw.tube([Vector(val(u, 1)) + Vector((0, -.004, 0)) for u in np.linspace(0, 1, 13)], .016, 'yellow', n=6, kind_='cloth')
    aw.tube([(-W / 2, .45, 3.80), (W / 2, .45, 3.80)], .035, 'rope', n=8, kind_='rope')
    # 挂秤：表盘、链子、铜盘里几颗李子
    s = new('scale'); sx, sy = -1.02, .30; s.torus((sx, sy, 3.42), .045, .012, 'iron', rot=(PI / 2, 0, 0), kind_='metal'); s.tube([(sx, sy, 3.40), (sx, sy, 3.28)], .013, 'iron', kind_='metal')
    s.cyl((sx, sy, 3.05), .235, .11, 'brass', rot=(PI / 2, 0, 0), n=48, bev=.025, kind_='brass'); s.cyl((sx, sy - .058, 3.05), .195, .02, 'cream', rot=(PI / 2, 0, 0), n=48, bev=.004, kind_='soft'); s.torus((sx, sy - .065, 3.05), .203, .014, 'brass2', n=40, rot=(PI / 2, 0, 0), kind_='brass')
    for i in range(24): a = i * PI / 12; s.box((sx + .165 * math.sin(a), sy - .071, 3.05 + .165 * math.cos(a)), (.008, .006, .034 if i % 3 == 0 else .018), 'dark', r=0, rot=(0, a, 0), kind_='soft')
    s.box((sx + .045, sy - .078, 3.05 + .055), (.014, .008, .17), 'red', r=.003, rot=(0, .7, 0), kind_='soft'); s.cyl((sx, sy - .08, 3.05), .022, .02, 'brass', rot=(PI / 2, 0, 0), n=16, bev=.005, kind_='brass'); s.tube([(sx, sy, 2.82), (sx, sy, 2.68)], .014, 'iron', kind_='metal')
    for a in (.5, 2.6, 4.7):
        A, B = Vector((sx, sy, 2.68)), Vector((sx + .27 * math.cos(a), sy + .27 * math.sin(a), 2.22))
        for k in range(12): q = A.lerp(B, (k + .5) / 12); s.torus(q, .017, .005, 'brass2', n=8, m=4, rot=(PI / 2 if k % 2 else 0, 0, a), kind_='brass')
    s.lathe([(0, 2.11), (.12, 2.115), (.22, 2.15), (.285, 2.215), (.30, 2.225), (.29, 2.235), (.21, 2.168), (.12, 2.135), (0, 2.13)], 'brass', n=48, c=(sx, sy, 0), kind_='brass')
    for a, r in ((.3, .11), (2.4, .11), (4.5, .11)): s.at(F['plum'][0], T3((sx + r * math.cos(a), sy + r * math.sin(a), 2.25)) @ rot() @ Matrix.Scale(.105, 4))
    # 挂着的香蕉、草帽篮、灯串
    h = new('hang'); 
    for x, z, k in ((1.02, 2.98, .40), (1.40, 3.12, .30)): h.tube([(x, .32, 3.5), (x, .32, z + k * .62)], .012, 'rope', kind_='rope'); [h.at(F['banana'][0], T3((x, .32, z)) @ R3(z=a) @ R3(y=.35) @ T3((.12, 0, .1)) @ Matrix.Scale(k, 4)) for a in (.3, 2.5, 4.4)]
    for x in (-1.75, 1.95):
        for k in range(3): z = 3.36 - k * .13; [h.ball((x + .07 * math.cos(a + k), .30 + .07 * math.sin(a + k), z), .062, ('cream2', 'white', 'lav')[(k + j) % 3], sub=2, sq=(1, 1, .9), kind_='soft') for j, a in enumerate((0, 2.1, 4.2))]
        h.tube([(x, .3, 3.5), (x, .3, 3.0)], .012, 'rope', kind_='rope')
    # 小黑板靠在右边，粉笔画一颗草莓
    b = new('slate'); q = Q('b'); q.box((0, 0, .42), (.72, .05, .84), 'slate', r=.01, kind_='slate'); [q.box((0, -.02, z), (.84, .09, .085), 'plank', r=.02, kind_='wood') for z in (0, .84)]; [q.box((x, -.02, .42), (.085, .09, .92), 'plank', r=.02, kind_='wood') for x in (-.39, .39)]
    ch = lambda pts, r=.011: q.tube([(x, -.034, z) for x, z in pts], r, 'chalk', n=5, kind_='soft'); ch([(.17 * math.sin(t) * (1 - .25 * math.cos(t)), .47 - .19 * math.cos(t) - .02) for t in np.linspace(0, 6.3, 30)]); [ch([(-.0, .66), (dx, .72 + dz)]) for dx, dz in ((-.13, -.03), (-.06, .03), (.05, .035), (.13, -.02))]
    [ch([(x, z), (x + .004, z - .022)], .009) for x, z in ((-.07, .55), (.03, .56), (.09, .5), (-.02, .47), (-.09, .45), (.05, .41), (-.01, .37))]; [ch([(-.24 + k * .055, .12), (-.225 + k * .055, .22)], .009) for k in range(4)]; ch([(-.27, .14), (-.04, .20)], .009); b.at(q, T3((3.25, .98, 1.08)) @ R3(z=-.22) @ R3(x=-.16))
    # 外面：木栈道、沙滩、海、小岛、帆船、云
    o = new('sand'); o.sheet(lambda u, v: ((u - .5) * 60, 3.2 + v * 9, -.25 - .5 * v + .10 * math.sin(u * 40 + v * 7) * (1 - v)), 60, 12, 'beach', thick=.1, kind_='stone', grad=0)
    w = new('sea'); w.sheet(lambda u, v: ((u - .5) * (60 + 900 * v), 8.5 + 1.0 * math.sin(u * 22) * (1 - v) + 420 * v ** 3, -.45 + .15 * v), 40, 40, 'seaA', thick=.02, kind_='sea', grad=0, var=.02)
    for i, v in enumerate(w.V): d = min(1, max(0, (v.y - 9) / 70)) ** .5; w.K[i] = np.array(C['shore']) * max(0, 1 - d * 5) + np.array(C['seaA']) * min(1, d * 5) * (1 - d) + np.array(C['seaB']) * d
    fo = new('foam'); [fo.tube([(x, 8.9 + k * 1.3 + 1.0 * math.sin((x / 60 + .5) * 22 + k) * .8 + .15 * math.sin(x * 2.1), -.40) for x in np.linspace(-14, 14, 80)], .07 - .02 * k, 'white', n=6, kind_='soft') for k in range(2)]
    isl = new('isle')
    def island(x, y, r, hh, seed):
        for k in range(7): a = seed + k * 2.4; isl.ball((x + r * .6 * math.cos(a) * g.random(), y + r * .3 * math.sin(a), hh * .15), r * g.uniform(.45, .75), ('hill', 'hill2')[k % 2], sub=4, sq=(1.15, .9, hh / r * g.uniform(.6, 1.1)), bump=.20, f=3.6, kind_='leaf')
        isl.ball((x, y, -.6), r * 1.25, 'beach', sub=3, sq=(1.2, .8, .10), kind_='stone')
        for k in range(16): a = g.uniform(0, 6.28); isl.ball((x + r * .95 * math.cos(a), y - abs(r * .5 * math.sin(a)), g.uniform(.1, .5) * hh), r * g.uniform(.10, .18), 'green', sub=2, bump=.3, kind_='leaf')
    island(-13, 62, 8, 6.5, 1); island(17, 80, 11, 8.5, 4)
    lh = (2.4, 70); isl.lathe([(1.15, 0), (1.0, 3), (.85, 6), (.80, 7.0)], 'white', n=24, c=(*lh, 1.0), kind_='soft'); [isl.lathe([(1.12 - k * .13, 1.0 + k * 2.1), (1.05 - k * .13, 2.0 + k * 2.1)], 'coral', n=24, c=(lh[0], lh[1], 1.0), kind_='soft') for k in range(3)]; isl.cyl((*lh, 8.0), 1.1, .25, 'white', n=20); isl.cyl((*lh, 8.25), .62, .95, 'warm', n=16, glow=1); isl.cyl((*lh, 9.2), .9, 1.0, 'coral', r2=.05, n=18)
    isl.ball((*lh, .4), 3.6, 'stone', sub=3, sq=(1.1, .8, .7), bump=.4, kind_='stone')
    bo = new('boat'); bx, by = -4.6, 34; bo.sheet(lambda u, v: (bx + (u - .5) * 3.0, by + (v - .5) * 1.0 * math.sin(PI * min(1, u * .92 + .06)) ** .6, -.2 + .55 * (2 * abs(v - .5)) ** 1.5 + .28 * (2 * abs(u - .5)) ** 3), 18, 10, 'wood3', thick=.09, kind_='wood'); bo.tube([(bx, by, .1), (bx, by, 4.1)], .06, 'beam2', kind_='wood')
    bo.sheet(lambda u, v: (bx + .1 + (1 - v) * 1.6 * u + .02, by - .35 * math.sin(u * PI) * (1 - v), .8 + v * 3.1), 10, 12, 'cloth', thick=.02, kind_='cloth', stripes=('yellow', 5)); bo.sheet(lambda u, v: (bx - .1 - (1 - v) * 1.15 * u, by - .25 * math.sin(u * PI) * (1 - v), .8 + v * 2.6), 8, 10, 'coral', thick=.02, kind_='cloth')
    cl = new('cloud')
    for x, y, z, s in ((-58, 240, 15, 15), (-4, 270, 17, 17), (44, 250, 12, 13), (92, 240, 16, 15), (-104, 250, 18, 14)):
        for k in range(9): a = (k - 4) / 4; cl.ball((x + a * s * 1.7, y + g.uniform(-3, 3), z + s * .55 * (1 - a * a) * g.uniform(.6, 1.2)), s * g.uniform(.40, .70) * (1 - .35 * abs(a)), 'white', sub=4, bump=.16, f=2.6, kind_='cloud', var=.01, grad=.1)
    # 两边的棕榈
    for x, y, hh, l in ((-3.6, 5.2, 4.1, .5), (4.9, 6.6, 4.4, -.6)):
        t = new('palm'); pts = [(x + l * (k / 9) ** 2, y, -.3 + hh * k / 9) for k in range(10)]; t.tube(pts, .20, 'plank2', r2=.13, n=14, kind_='wood'); [t.torus(p_, .175 - .005 * i, .022, 'plank', n=14, m=5, kind_='wood') for i, p_ in enumerate(pts[1:])]
        hx, hz = pts[-1][0], pts[-1][2]
        for k in range(11):
            a = k * 2 * PI / 11 + .2; L = 1.9 + .25 * (k % 3); q = Q('fr'); q.sheet(lambda u, v: (L * u, (v - .5) * .62 * math.sin(PI * min(1, u ** .6 * .96 + .04)) * (1 - .28 * (int(u * 26) % 2)), .55 * math.sin(u * 2.0) - 1.05 * u * u - .55 * abs(v - .5)), 26, 4, ('green', 'green3', 'green2')[k % 3], thick=.02, kind_='leaf'); t.at(q, T3((hx, y, hz)) @ R3(z=a))
        [t.ball((hx + .16 * math.cos(a), y + .16 * math.sin(a), hz - .1), .13, 'beam', sub=2, kind_='wood') for a in (0, 2, 4)]
    fl = new('floor'); [fl.box((0, .6 - i * .48, -.06), (12, .455, .12), ('plank2', 'plank', 'plank2', 'beam')[i % 4], r=.02, kind_='wood') for i in range(16)]
    shoot2(P, 'bell-room.png', cam=(0, -6.4, 2.5), look=(0, 1, 1.75), fov=54, size=(1585, 992), sun=((-6, -7.0, 8.2), 4.6, 'ffdfae', .04), sky=('6cb4f0', 'dff1f6'), sky_power=.85, lamps=[((-1.5, -3.5, 3.0), 70, 'ffdcae', 1.5), ((3, -2, 2.4), 40, 'ffcf9a', 1.2)], samples=192, glow=1.4)
for a in ARG:
    if a in ('bg', 'top', 'fruit', 'bell', 'mesh'): globals()[a]()
