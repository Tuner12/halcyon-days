"""谁是卧底：阁楼背景、格子桌布、沙发和桌上的小东西。
    python3 tools/blender/spy.py art 临时目录            先画贴在线索墙上的地图、照片、便条
    blender -b --factory-startup -P tools/blender/spy.py -- 名字 临时目录 [采样数]   名字见文件末尾 SHOTS，渲到 临时目录/名字.png
    python3 tools/blender/spy.py pack 临时目录           压成 assets/v2/spy-*.webp"""
import sys, os, math, random
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); A2 = ROOT + '/assets/v2/'
try: import bpy
except ImportError: bpy = None
PI = math.pi

if not bpy:  # —— 平面小画和打包 ——
    from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
    mode, TMP = sys.argv[1], sys.argv[2]; os.makedirs(TMP, exist_ok=True); R = random.Random(5)
    def paper(w, h, c=(240, 220, 180), rough=16):
        n = Image.effect_noise((w // 24, h // 24), 90).resize((w, h), 3); m = Image.effect_noise((w, h), 26); im = Image.new('RGB', (w, h), c); d = Image.merge('RGB', [Image.eval(n, lambda v: int((v - 128) * .16) + 128)] * 3); im = ImageChops.add(im, d, 1, -128); return ImageChops.add(im, Image.merge('RGB', [Image.eval(m, lambda v: int((v - 128) * .12) + 128)] * 3), 1, -128)
    def blob(cx, cy, r, k, n=60, sx=1.0, seed=0): q = random.Random(seed); ph = [(q.uniform(0, 6), q.uniform(.4, 1)) for _ in range(5)]; return [(cx + sx * r * (1 + k * sum(a * math.sin((i + 2) * t + p) / (i + 2) for i, (p, a) in enumerate(ph))) * math.cos(t), cy + r * (1 + k * sum(a * math.sin((i + 2) * t + p) / (i + 2) for i, (p, a) in enumerate(ph))) * math.sin(t)) for t in [2 * PI * j / n for j in range(n)]]
    if mode == 'art':
        S = 2; im = paper(900, 660, (232, 204, 150)); d = ImageDraw.Draw(im); ink = (110, 70, 38)
        for i in range(9): d.line((0, 40 + i * 74, 900, 40 + i * 74), fill=(214, 184, 130), width=2); d.line((40 + i * 104, 0, 40 + i * 104, 660), fill=(214, 184, 130), width=2)
        for k, c in ((26, (150, 188, 178)), (12, (180, 205, 185)), (0, (222, 190, 120))): d.polygon([(x, y) for x, y in blob(440, 330, 215 + k, .35, 90, 1.45, 3)], fill=c, outline=ink if not k else None, width=5)
        d.polygon(blob(500, 300, 90, .4, 50, 1.6, 8), fill=(158, 180, 98)); d.polygon(blob(270, 380, 50, .4, 40, 1.5, 9), fill=(158, 180, 98))
        for x, y in ((430, 220), (490, 200), (548, 226)): d.polygon([(x - 34, y + 34), (x, y - 26), (x + 34, y + 34)], fill=(190, 150, 100), outline=ink, width=4); d.polygon([(x - 11, y - 6), (x, y - 26), (x + 11, y - 6)], fill=(250, 240, 220))
        for x, y in [(R.randint(440, 620), R.randint(280, 350)) for _ in range(9)] + [(R.randint(230, 310), R.randint(360, 410)) for _ in range(5)]: d.ellipse((x - 13, y - 26, x + 13, y), fill=(98, 138, 70), outline=ink, width=3); d.line((x, y, x, y + 10), fill=ink, width=4)
        pts = [(190, 400), (250, 440), (330, 430), (390, 470), (470, 440), (540, 410), (610, 420), (660, 370)]
        for (a, b), (c, e) in zip(pts, pts[1:]):
            for t in (0, .5): d.line((a + (c - a) * t, b + (e - b) * t, a + (c - a) * (t + .3), b + (e - b) * (t + .3)), fill=(190, 60, 42), width=9)
        for s in (-1, 1): d.line((676 - 24 * s, 336 - 24, 676 + 24 * s, 336 + 24), fill=(196, 50, 38), width=13)
        d.ellipse((770, 500, 860, 590), outline=ink, width=5); d.polygon([(815, 490), (826, 545), (815, 600), (804, 545)], fill=(190, 60, 42)); d.polygon([(760, 545), (815, 534), (870, 545), (815, 556)], fill=ink)
        for i in range(3): d.arc((90 + i * 40, 100 + i * 14, 130 + i * 40, 124 + i * 14), 180, 360, fill=(110, 150, 146), width=5); d.arc((700 + i * 36, 90 + i * 10, 736 + i * 36, 114 + i * 10), 180, 360, fill=(110, 150, 146), width=5)
        for x in (300, 600): im.paste(Image.eval(im.crop((x, 0, x + 6, 660)), lambda v: int(v * .88)), (x, 0))
        im.save(TMP + '/t-map.png')
        for n, (who, box, bg, extra) in enumerate([('monk', (150, 90, 730, 670), (150, 190, 196), 'stache'), ('karl', (230, 30, 640, 440), (220, 180, 120), 'ring'), ('maggie', (190, 20, 690, 520), (160, 180, 130), 'horn'), ('jorn', (170, 10, 710, 550), (200, 150, 140), 'q'), ('scholar', (150, 20, 740, 610), (170, 160, 200), '')]):
            p = Image.open(A2 + f'p-{who}.webp').convert('RGBA').crop(box).resize((420, 420)); f = Image.new('RGB', (420, 420), bg); f.paste(p, (0, 0), p); f = Image.blend(f, Image.merge('RGB', [f.convert('L')] * 3), .45); f = ImageChops.multiply(f, Image.new('RGB', f.size, (255, 238, 208))); d = ImageDraw.Draw(f); red = (206, 52, 40)
            if extra == 'stache':
                for s in (-1, 1): d.line([(210 + s * i * 9, 296 - 22 * math.sin(i / 11 * PI) * (1 if i < 7 else -.4) - (0 if i < 8 else (i - 8) * 6)) for i in range(12)], fill=(40, 34, 40), width=17, joint='curve')
            if extra == 'ring': d.line([(210 + 180 * math.cos(t / 20) , 215 + 175 * math.sin(t / 20 + .1)) for t in range(0, 136)], fill=red, width=12, joint='curve')
            if extra == 'horn':
                for s in (-1, 1): d.line([(210 + s * 74, 74), (210 + s * 104, 20), (210 + s * 128, 82)], fill=red, width=12, joint='curve')
            if extra == 'q': d.arc((290, 40, 380, 130), 180, 80, fill=red, width=14); d.line((335, 130, 335, 158), fill=red, width=14); d.ellipse((326, 178, 344, 196), fill=red)
            o = Image.new('RGB', (480, 560), (250, 244, 228)); o.paste(f, (30, 30)); o.save(TMP + f'/t-ph{n}.png')
        def note(n, c, fn, w=360, h=360): im = paper(w, h, c); d = ImageDraw.Draw(im); fn(d); im.save(TMP + f'/t-n{n}.png')
        ink = (70, 52, 60)
        def fish(d): d.line((80, 180, 270, 180), fill=ink, width=10); [d.line((x, 140 + abs(x - 170) * .12, x + 10, 220 - abs(x - 170) * .12), fill=ink, width=9) for x in range(120, 250, 32)]; d.polygon([(270, 130), (330, 180), (270, 230)], outline=ink, width=10); d.line((80, 180, 44, 140), fill=ink, width=10); d.line((80, 180, 44, 220), fill=ink, width=10)
        def feet(d):
            for x, y in ((100, 250), (170, 170), (240, 90)):
                d.ellipse((x - 20, y - 14, x + 24, y + 26), fill=ink)
                for k in (-26, -9, 9, 26): d.ellipse((x + k - 7, y - 40 + abs(k) * .5, x + k + 9, y - 22 + abs(k) * .5), fill=ink)
        def key(d): d.ellipse((50, 120, 150, 220), outline=ink, width=16); d.line((150, 170, 300, 170), fill=ink, width=16); d.line((262, 170, 262, 220), fill=ink, width=14); d.line((294, 170, 294, 212), fill=ink, width=14)
        def text(d): [d.line([(50 + i * 12, y + 5 * math.sin(i * 1.3 + y)) for i in range(int(R.uniform(14, 22)))], fill=(120, 96, 90), width=7) for y in range(80, 300, 42)]
        note(0, (250, 226, 140), fish); note(1, (238, 226, 206), feet); note(2, (176, 214, 206), key); note(3, (246, 238, 220), text); print('画好')
    if mode == 'pack':
        only = sys.argv[3:]
        for n, (w, q) in dict(room=(1585, 80), top=(1024, 78), sofa=(1500, 80), rail=(1300, 80), mask=(360, 86), hat=(220, 84), flag=(170, 88), note=(900, 84), pad=(260, 86), pot=(420, 84), cup=(300, 84), plate=(420, 84), lens=(320, 84)).items():
            f = f'{TMP}/{n}.png'
            if not os.path.exists(f) or (only and n not in only): continue
            im = Image.open(f)
            if im.mode == 'RGBA' and n != 'top':
                b = im.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox(); im = im.crop(b); print(n, '裁到', im.size, end=' ')
            if n in ('flag', 'pad', 'cup', 'plate', 'hat'): im = Image.merge('RGBA', [c.point(lambda v, g=g: min(255, int(255 * (1 - (1 - v / 255) ** g)))) for c, g in zip(im.split(), (1.42, 1.34, 1.14))] + [im.getchannel('A')])  # 白瓷和纸提亮、偏暖
            if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            im = im.filter(ImageFilter.UnsharpMask(1.2, 45, 2)) if im.mode == 'RGB' else im
            o = A2 + f'spy-{n}.webp'; im.save(o, quality=q, method=6, alpha_quality=90); print(n, im.size, round(os.path.getsize(o) / 1024), 'KB')
    sys.exit()

import bmesh
import numpy as np
from mathutils import Vector, Matrix, Euler, noise
argv = sys.argv[sys.argv.index('--') + 1:]; NAME, TMP = argv[0], os.path.abspath(argv[1]); SPP = int(argv[2]) if len(argv) > 2 else 96
hx = lambda h: tuple((int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)); mixc = lambda a, b, k: tuple(x + (y - x) * k for x, y in zip(a, b))
bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene; RND = random.Random(11)

# —— 材质：底色带纹理，缝里有深色，转角磨亮 ——
class M:
    def __init__(s, name): s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.N, s.L = s.m.node_tree.nodes, s.m.node_tree.links; s.b = next(n for n in s.N if n.type == 'BSDF_PRINCIPLED')
    def n(s, t, **k):
        o = s.N.new('ShaderNode' + t); ins = k.pop('i', {})
        for a, v in k.items(): setattr(o, a, v)
        for a, v in ins.items():
            if hasattr(v, 'is_output'): s.L.new(v, o.inputs[a])
            else: o.inputs[a].default_value = v
        return o
    def math(s, op, a, b=0, clamp=False): return s.n('Math', operation=op, use_clamp=clamp, i={0: a, 1: b}).outputs[0]
    def ramp(s, f, stops):
        r = s.n('ValToRGB', i={0: f}); e = r.color_ramp.elements
        while len(e) < len(stops): e.new(.5)
        for q, (p, c) in zip(e, stops): q.position = p; q.color = (*c, 1) if len(c) == 3 else c
        return r.outputs[0]
    def mix(s, a, b, f, mode='MIX'): o = s.n('Mix', data_type='RGBA', blend_type=mode); [(s.L.new(v, o.inputs[i]) if hasattr(v, 'is_output') else setattr(o.inputs[i], 'default_value', (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v)) for i, v in ((0, f), (6, a), (7, b))]; return o.outputs[2]
    def coord(s, scale=(1, 1, 1), jitter=True):
        tc = s.n('TexCoord').outputs['Object']; r = s.n('ObjectInfo').outputs['Random']; mp = s.n('Mapping', i={0: tc, 'Scale': scale})
        if jitter: s.L.new(s.n('CombineXYZ', i={0: s.math('MULTIPLY', r, 37), 1: s.math('MULTIPLY', r, 61), 2: s.math('MULTIPLY', r, 17)}).outputs[0], mp.inputs['Location'])
        return mp.outputs[0]
    def finish(s, col, rough=.6, edge=.5, edgec=None, dirt=.75, h=None, bump=.2, er=.028, vary=.16, spec=.35, dist=.35):
        rnd = s.n('ObjectInfo').outputs['Random']; hs = s.n('HueSaturation', i={'Hue': s.math('ADD', .5, s.math('MULTIPLY', s.math('SUBTRACT', rnd, .5), vary * .10)), 'Value': s.math('ADD', 1 - vary / 2, s.math('MULTIPLY', rnd, vary)), 'Saturation': 1.0, 'Color': col}); c = hs.outputs[0]
        if edge:
            bv = s.n('Bevel', samples=6, i={'Radius': er}).outputs[0]; ge = s.n('NewGeometry').outputs['Normal']; d = s.n('VectorMath', operation='DOT_PRODUCT', i={0: bv, 1: ge}).outputs['Value']; nz = s.n('TexNoise', i={'Scale': 7.0, 'Detail': 4.0}).outputs[0]
            w = s.math('MULTIPLY', s.math('MULTIPLY', s.math('SUBTRACT', 1, d, True), 6, True), s.math('MULTIPLY', nz, 1.7 * edge), True); c = s.mix(c, edgec or s.mix(c, (1, .86, .62), .5), w)
        if dirt:
            ao = s.n('AmbientOcclusion', samples=8, i={'Distance': dist}).outputs['AO']; c = s.mix(s.mix(c, (.10, .035, .06), dirt), c, s.math('POWER', ao, 1.5))
        s.L.new(c, s.b.inputs['Base Color'])
        if hasattr(rough, 'is_output'): s.L.new(rough, s.b.inputs['Roughness'])
        else: s.b.inputs['Roughness'].default_value = rough
        s.b.inputs['Specular IOR Level'].default_value = spec
        if h is not None: s.L.new(s.n('Bump', i={'Strength': bump, 'Distance': .03, 'Height': h}).outputs[0], s.b.inputs['Normal'])
        return s.m
    def soft(s, sss=.15, sheen=0, tint=(1, .9, .8)):
        s.b.inputs['Subsurface Weight'].default_value = sss; s.b.inputs['Subsurface Radius'].default_value = (.10, .05, .03); s.b.inputs['Sheen Weight'].default_value = sheen; s.b.inputs['Sheen Roughness'].default_value = .45; s.b.inputs['Sheen Tint'].default_value = (*tint, 1); return s.m
CACHE = {}
def wood(base, dark=None, grain=1.0, rough=.52, edge=.6, vary=.24):
    """木头：长向在本地 x 轴。细纹顺着长向，隔一段有一圈年轮。"""
    k = ('wood', base, dark, grain, edge)
    if k in CACHE: return CACHE[k]
    b = hx(base); dk = hx(dark) if dark else tuple(v * .42 for v in b); s = M('wood'); co = s.coord((.30, 1, 1)); wob = s.n('TexNoise', i={'Vector': co, 'Scale': 1.5 * grain, 'Detail': 3.0}); cw = s.n('VectorMath', operation='ADD', i={0: co, 1: s.n('VectorMath', operation='SCALE', i={0: wob.outputs[1], 'Scale': .42}).outputs[0]}).outputs[0]
    ring = s.n('TexWave', wave_type='RINGS', rings_direction='X', i={'Vector': cw, 'Scale': 2.3 * grain, 'Distortion': 2.2, 'Detail': 3.0, 'Detail Scale': 1.2}).outputs[1]; fine = s.n('TexNoise', i={'Vector': s.n('Mapping', i={0: cw, 'Scale': (.9, 13, 13)}).outputs[0], 'Scale': 2.4 * grain, 'Detail': 7.0, 'Roughness': .62}).outputs[0]
    f = s.math('ADD', s.math('MULTIPLY', ring, .42), s.math('MULTIPLY', fine, .75)); c = s.ramp(f, [(.22, dk), (.45, mixc(dk, b, .62)), (.62, b), (.92, mixc(b, (1, .78, .5), .22))])
    CACHE[k] = s.finish(c, s.math('ADD', rough - .1, s.math('MULTIPLY', fine, .22)), edge, h=f, bump=.32, vary=vary); return CACHE[k]
def cloth(col, col2=None, stripe=0, weave=170, sheen=.45, bump=.25, edge=.25, vary=.05):
    k = ('cloth', col, col2, stripe)
    if k in CACHE: return CACHE[k]
    s = M('cloth'); co = s.coord((1, 1, 1), False); big = s.n('TexNoise', i={'Vector': co, 'Scale': 2.2, 'Detail': 4.0}).outputs[0]; wv = s.n('TexNoise', i={'Vector': co, 'Scale': float(weave), 'Detail': 2.0}).outputs[0]; b = hx(col); c = s.ramp(big, [(.3, tuple(v * .72 for v in b)), (.7, mixc(b, (1, .9, .75), .10))])
    if col2: w = s.n('TexWave', bands_direction='X', i={'Vector': co, 'Scale': float(stripe), 'Distortion': .3}).outputs[1]; c = s.mix(c, hx(col2), s.ramp(w, [(.48, (0, 0, 0)), (.54, (1, 1, 1))]))
    s.finish(c, .85, edge, h=wv, bump=bump, vary=vary); s.soft(.05, sheen); CACHE[k] = s.m; return s.m
def plain(col, rough=.6, sss=.1, noise_=.12, edge=.35, bump=.12, scale=5, vary=.12, sheen=0, dirt=.7, metal=0):
    k = ('plain', col, rough, metal, sss)
    if k in CACHE: return CACHE[k]
    s = M('plain'); nz = s.n('TexNoise', i={'Vector': s.coord(), 'Scale': float(scale), 'Detail': 6.0}).outputs[0]; b = hx(col); c = s.ramp(nz, [(.3, tuple(v * (1 - noise_ * 2) for v in b)), (.7, tuple(min(1, v * (1 + noise_)) for v in b))]); s.finish(c, rough, edge, h=nz, bump=bump, vary=vary, dirt=dirt, spec=.5); s.b.inputs['Metallic'].default_value = metal; s.soft(sss, sheen); CACHE[k] = s.m; return s.m
def glow(col, p): s = M('glow'); s.b.inputs['Base Color'].default_value = (*hx(col), 1); s.b.inputs['Emission Color'].default_value = (*hx(col), 1); s.b.inputs['Emission Strength'].default_value = p; return s.m
def pic(path, rough=.8): s = M('pic'); t = s.n('TexImage', image=bpy.data.images.load(path), extension='EXTEND', i={0: s.n('TexCoord').outputs['UV']}).outputs[0]; s.finish(t, rough, .0, dirt=.5, vary=0, dist=.12); return s.m
def glass(col, a=.25): s = M('glass'); s.b.inputs['Base Color'].default_value = (*hx(col), 1); s.b.inputs['Roughness'].default_value = .06; s.b.inputs['Transmission Weight'].default_value = 1 - a; s.b.inputs['IOR'].default_value = 1.3; return s.m

# —— 造型 ——
def obj(bm, mat, loc=(0, 0, 0), rot=(0, 0, 0), smooth=40, sub=0, mods=()):
    me = bpy.data.meshes.new('o'); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('o', me); o.location = loc; o.rotation_euler = rot; SC.collection.objects.link(o); me.materials.append(mat); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if sub: m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = sub
    if smooth and not sub:
        with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o], selected_editable_objects=[o]): bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth))
    return o
def slab(size, mat, loc=(0, 0, 0), rot=(0, 0, 0), r=.03, hew=.012, cut=.35, seg=3, bend=0):
    """一块木头：长向 x。hew 手劈的起伏，bend 往 z 弯一点。"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); L = size[0]; bmesh.ops.scale(bm, vec=size, verts=bm.verts); n = int(L / cut)
    if n > 1: bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if abs(e.verts[0].co.x - e.verts[1].co.x) > L * .5], cuts=n, use_grid_fill=True)
    sd = Vector((RND.uniform(0, 90), RND.uniform(0, 90), 0))
    for v in bm.verts:
        s = Vector((0 if abs(v.co.x) > L * .49 else 1, 1, 1)); v.co += Vector((noise.noise(v.co * 3 + sd) * s.x, noise.noise(v.co * 1.4 + sd * 2), noise.noise(v.co * 1.6 + sd * 3))) * hew * 2.2; v.co.z += bend * (1 - (2 * v.co.x / L) ** 2)
    r = min(r, min(size) * .45); sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > .9]; bmesh.ops.bevel(bm, geom=sharp, offset=r, segments=seg, profile=.6, affect='EDGES'); return obj(bm, mat, loc, rot)
def ball(r, mat, loc, sq=(1, 1, 1), rot=(0, 0, 0), bump=0, f=2, sub=4):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); sd = Vector(loc) * 3.1
    for v in bm.verts: v.co = Vector((v.co.x * sq[0], v.co.y * sq[1], v.co.z * sq[2])) * r * (1 + bump * noise.noise(v.co * f + sd))
    return obj(bm, mat, loc, rot, 0)
def lathe(prof, mat, loc=(0, 0, 0), rot=(0, 0, 0), n=48, sub=1, wob=0):
    bm = bmesh.new(); R = [[bm.verts.new((r * math.cos(a) * (1 + wob * math.sin(3 * a)), r * math.sin(a) * (1 + wob * math.cos(2 * a)), z)) for a in np.linspace(0, 2 * PI, n, endpoint=False)] for r, z in prof]
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004); return obj(bm, mat, loc, rot, 40, sub)
def tube(pts, r, mat, r2=None, n=10, closed=False, res=6, loc=(0, 0, 0), rot=(0, 0, 0)):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 1; c.bevel_resolution = n // 3; c.resolution_u = res; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.use_endpoint_u = not closed; s.use_cyclic_u = closed; s.order_u = min(4, len(pts))
    for i, (p, q) in enumerate(zip(s.points, pts)): p.co = (*q, 1); p.radius = r if r2 is None else r + (r2 - r) * i / (len(pts) - 1)
    c.use_fill_caps = True; c.materials.append(mat); o = bpy.data.objects.new('c', c); o.location = loc; o.rotation_euler = rot; SC.collection.objects.link(o); return o
def grid(fn, nu, nv, mat, uv=True, thick=0, sub=0, smooth=0, loc=(0, 0, 0), rot=(0, 0, 0)):
    bm = bmesh.new(); G = [[bm.verts.new(fn(u, v)) for v in np.linspace(0, 1, nv + 1)] for u in np.linspace(0, 1, nu + 1)]; ul = bm.loops.layers.uv.new('UV')
    for i in range(nu):
        for j in range(nv):
            f = bm.faces.new((G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]))
            for l, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[ul].uv = (a / nu, b / nv)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0002); me = bpy.data.meshes.new('g'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('g', me); o.location = loc; o.rotation_euler = rot; SC.collection.objects.link(o); me.materials.append(mat); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if thick: m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = thick; m.offset = 0
    if sub: m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = sub
    return o
def meta(els, mat, loc=(0, 0, 0), rot=(0, 0, 0), res=.03, disp=0):
    """几团东西融成一个：猫、面团。els = [(x, y, z, 半径, (sx, sy, sz))]"""
    d = bpy.data.metaballs.new('m'); d.resolution = d.render_resolution = res; d.threshold = .1; o = bpy.data.objects.new('m', d); SC.collection.objects.link(o)
    for x, y, z, r, s in els: e = d.elements.new(); e.type = 'ELLIPSOID'; e.co = (x, y, z); e.radius = r * 1.35; e.size_x, e.size_y, e.size_z = s; e.stiffness = 3
    bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); q = bpy.data.objects.new('m', me); q.location = loc; q.rotation_euler = rot; SC.collection.objects.link(q); me.materials.clear(); me.materials.append(mat); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); m = q.modifiers.new('s', 'SMOOTH'); m.iterations = 6; return q
def group(fn, loc, rot=(0, 0, 0), k=1):
    before = set(SC.objects); fn(); e = bpy.data.objects.new('e', None); SC.collection.objects.link(e)
    for o in set(SC.objects) - before - {e}:
        if o.parent is None: o.parent = e
    e.location = loc; e.rotation_euler = rot; e.scale = (k,) * 3; return e
def light(kind, loc, power, col, size=.1, aim=None):
    d = bpy.data.lights.new('l', kind); d.energy = power; d.color = hx(col); o = bpy.data.objects.new('l', d); o.location = loc; SC.collection.objects.link(o)
    if kind == 'SUN': d.angle = size
    elif kind == 'AREA': d.size = size
    else: d.shadow_soft_size = size
    if aim: o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
def shoot(cam, look, fov, size, world=('3a4478', .35), alpha=False, ortho=None, exposure=0):
    w = SC.world = bpy.data.worlds.new('w'); w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (*hx(world[0]), 1); bg.inputs[1].default_value = world[1]
    cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); co.location = cam; co.rotation_euler = (Vector(look) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler(); cd.angle = math.radians(fov); SC.collection.objects.link(co); SC.camera = co
    if ortho: cd.type = 'ORTHO'; cd.ortho_scale = ortho; co.rotation_euler = (0, 0, 0)
    SC.render.engine = 'CYCLES'; cy = SC.cycles; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 6; cy.sample_clamp_indirect = 4
    try: pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d, 'use', True) for d in pr.devices]; cy.device = 'GPU'
    except Exception as e: print('用 CPU 渲', e)
    r = SC.render; k = float(os.environ.get('K', 1)); r.resolution_x, r.resolution_y = int(size[0] * k), int(size[1] * k); r.film_transparent = alpha; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA' if alpha else 'RGB'; SC.view_settings.view_transform = 'Standard'; SC.view_settings.exposure = exposure; r.filepath = f'{TMP}/{NAME}.png'; bpy.ops.render.render(write_still=True); print('渲好', NAME)
def studio(k=1.0):  # 小东西共用的光：左上暖，右后蓝紫
    light('AREA', (-4, -4, 6), 420 * k, 'ffdca8', 2.5, (0, 0, .5)); light('AREA', (4.5, 1.5, 3), 170 * k, '8f86e8', 2, (0, 0, .5)); light('AREA', (0, -6, 2), 110 * k, 'ffe9d0', 4, (0, 0, .5))
WD, WD2, WD3, HONEY = 'a8673a', '7c4526', '8f5630', 'c98d4c'

# —— 阁楼 ——
def cat(k=1):
    s = M('fur'); co = s.coord((1, 1, 1), False); w = s.n('TexWave', bands_direction='X', i={'Vector': co, 'Scale': 1.7, 'Distortion': 3.0, 'Detail': 2.0}).outputs[1]; nz = s.n('TexNoise', i={'Vector': co, 'Scale': 42.0, 'Detail': 5.0}).outputs[0]
    c = s.ramp(s.math('ADD', s.math('MULTIPLY', w, .8), s.math('MULTIPLY', nz, .25)), [(.45, hx('f0a04e')), (.62, hx('e78a36')), (.8, hx('b85f22'))]); s.finish(c, .9, 0, dirt=.6, h=nz, bump=.5, vary=0); s.soft(.1, .5, (1, .8, .6)); fur = s.m; cream = plain('fbe8c8', .9, .1, sheen=.5, edge=0); dark = plain('3a2420', .4, 0, edge=0); pink = plain('ee9a8c', .6, .3, edge=0)
    meta([(-.10, 0, .17, .20, (1.25, .85, .78)), (.16, 0, .16, .18, (1, .85, .8)), (-.3, -.02, .14, .15, (1, .9, .8)), (.36, -.10, .24, .155, (1.02, .9, .88)), (.24, -.2, .05, .06, (1.6, .8, .7)), (.42, -.2, .045, .055, (1.5, .8, .7))], fur, res=.02)   # 趴着
    for sx in (-1, 1): lathe([(.001, .13), (.02, .10), (.062, 0), (.05, -.02)], fur, (.36 + sx * .085, -.09, .355), (.1, sx * .32, 0), 16); lathe([(.001, .10), (.034, 0)], pink, (.36 + sx * .085, -.115, .352), (.1, sx * .32, 0), 12)
    ball(.058, cream, (.36, -.215, .205), (1.25, .7, .75)); ball(.016, pink, (.36, -.262, .232), (1.3, .7, .8))
    for sx in (-1, 1): tube([(.36 + sx * (.062 + .034 * math.cos(t)), -.236 + abs(math.cos(t)) * .012, .272 - .016 * math.sin(t)) for t in np.linspace(0, PI, 7)], .0075, dark); [tube([(.36 + sx * .05, -.25, .215), (.36 + sx * .13, -.25, .215 + q), (.36 + sx * .2, -.24, .20 + q * 2)], .0022, cream) for q in (-.012, .012)]
    tube([(-.42, 0, .1), (-.55, -.10, .06), (-.6, -.16, -.10), (-.58, -.17, -.34), (-.66, -.17, -.50), (-.74, -.17, -.46)], .05, fur, .038); ball(.05, cream, (-.74, -.17, -.45))
def book(x, z, h, w, c, y=2.92, lean=0, d=.26): 
    m = plain(c, .5, 0, .06, .7, .06, 40); slab((h, d, w), m, (x, y, z + h / 2), (0, -PI / 2 + lean, 0), .014, .003); g = plain('f3b93a', .35, 0, metal=.7)
    for t in (.16, .8): slab((.018, d + .006, w + .006), g, (x + math.sin(lean) * (t - .5) * h, y - .003, z + h * t), (0, -PI / 2 + lean, 0), .003, 0)
def room():
    pl = plain('dcb48c', .92, .03, .07, .3, .35, 7, .02); W1, W2, W3 = wood(WD), wood(WD2), wood(WD3)
    for x, z, w, h in ((-3.7, 3.2, 4.8, 7), (3.64, 3.2, 4.8, 7), (-.03, .9, 2.6, 2), (-.03, 5.4, 2.6, 1.9)): slab((w, .2, h), pl, (x, 3.42, z), r=.002, hew=0, cut=9)
    def hole(u, v): a = 2 * PI * u; k = 1.3 / max(abs(math.cos(a)), abs(math.sin(a))); r = .84 + (k - .84) * v; return (-.03 + r * math.cos(a), 3.325, 3.18 + r * math.sin(a))
    grid(hole, 96, 6, pl, thick=.02)
    for i in range(26): slab((2.45, .10, .40), W3, (-5 + i * .41, 3.25 - RND.uniform(0, .025), 1.0), (0, -PI / 2, 0), .022, .006)                 # 护墙板
    slab((11, .22, .2), W1, (0, 3.18, 2.24), r=.05); slab((11, .3, .10), wood(HONEY), (0, 3.13, 2.37), r=.03); slab((11, .2, .3), W2, (0, 3.18, .02))
    for i in range(24): slab((13, .46, .10), wood('9a5c33', '5e3420', 1, .42), (RND.uniform(-2, 2), 3 - i * .47, -.05), r=.018, hew=.004)                 # 地板
    zr = lambda x: 5.9 - .59 * abs(x)
    for sx in (-1, 1):
        a = math.atan(.59)
        for i in range(17): rail_(sx, a, i * .375)
        for y in (3.02, 1.45, -.1): q = slab((6.6, .22, .26), W1, (sx * 2.72, y, zr(2.72) - .17), (0, sx * a, 0), .05, .018)
    slab((9, .3, .34), W2, (0, -1, 5.62), (0, 0, PI / 2), .06)
    for x, r in ((-1.42, .012), (1.38, -.016)): slab((2.85, .26, .27), W1, (x, 3.13, 3.7), (0, -PI / 2 + r, 0), .05, .018)
    slab((5.6, .30, .28), wood('b27040', '6d3b20'), (.02, 2.98, 4.30), (0, .018, 0), .06, .02, bend=.05)                                          # 横梁，猫趴在上面
    for sx in (-1, 1): slab((1.15, .2, .2), W1, (sx * 1.86, 3.1, 3.92), (0, sx * .74, 0), .04, .014); slab((.10, .32, .34), plain('4a4a56', .4, 0, metal=.8, edge=.8), (sx * 1.40, 2.98, 4.30), r=.02); [ball(.028, plain('6c6c78', .35, 0, metal=.8), (sx * 1.40, 2.81, z), (1, .5, 1), sub=2) for z in (4.21, 4.39)]
    # 圆窗和窗外的夜
    wz, wx, wr = 3.18, -.03, .80
    s = M('night'); tc = s.n('TexCoord').outputs['Object']; sp = s.n('SeparateXYZ', i={0: tc}).outputs[2]; c = s.ramp(s.math('ADD', s.math('MULTIPLY', sp, .55), .5), [(.0, hx('6f86c8')), (.4, hx('3f57a8')), (1, hx('1d2b6c'))]); s.L.new(c, s.b.inputs['Emission Color']); s.b.inputs['Emission Strength'].default_value = .95; s.b.inputs['Base Color'].default_value = (0, 0, 0, 1); slab((4, .02, 4), s.m, (wx, 5.4, wz), r=0, hew=0, cut=9)
    ball(.17, glow('fff0c4', 1.5), (wx + .34, 5.1, wz + .42)); ball(.30, glow('8fa4e0', .5), (wx + .34, 5.36, wz + .42), (1, .02, 1))
    for i in range(26): ball(RND.uniform(.006, .014), glow('fff6da', 2.4), (wx + RND.uniform(-1.1, 1.1), 5.3, wz + RND.uniform(-.1, 1.1)), sub=1)
    ng = lambda c, p=.42: (lambda s: (setattr(s.b.inputs['Emission Color'], 'default_value', (*hx(c), 1)), setattr(s.b.inputs['Emission Strength'], 'default_value', p), setattr(s.b.inputs['Base Color'], 'default_value', (*hx(c), 1)), s.m)[-1])(M('n'))
    ball(1.1, ng('2b4a72', .55), (wx - .8, 5.2, wz - 1.25), (1.3, .2, .8), bump=.1); ball(1.0, ng('23405c', .55), (wx + .9, 5.05, wz - 1.2), (1.2, .2, .75), bump=.1)
    for x, z, k in ((-.62, -.38, .24), (-.35, -.46, .19), (.55, -.42, .22), (.8, -.33, .27), (.2, -.62, .2)): [ball(k * q, ng('1f4a4c', .5), (wx + x + dx * k, 4.7, wz + z + dz * k), (1, .6, 1), bump=.25, f=3, sub=3) for dx, dz, q in ((0, 0, 1), (.6, -.3, .75), (-.6, -.25, .7), (.1, .6, .7))]
    hs = ng('5a4a66', .6); slab((.30, .2, .22), hs, (wx + .1, 4.5, wz - .40), r=.01, hew=0); slab((.28, .3, .06), ng('9c4a52', .6), (wx + .02, 4.5, wz - .25), (0, -.7, 0), r=.01, hew=0); slab((.28, .3, .06), ng('8a3e4a', .6), (wx + .19, 4.5, wz - .25), (0, .7, 0), r=.01, hew=0); [slab((.055, .02, .075), glow('ffc65a', 3), (wx + x, 4.38, wz - .40), r=0, hew=0) for x in (.03, .17)]
    for x, z in ((-.5, -.12), (-.2, .10), (.32, -.18), (.62, .05), (-.05, -.28), (.45, .2), (-.66, .24)): ball(.014, glow('dcff7a', 9), (wx + x, 4.2, wz + z), sub=2); ball(.045, glow('b8e85a', .5), (wx + x, 4.24, wz + z), (1, .05, 1), sub=2)
    n = 16; [slab((2 * PI * (wr + .10) / n * 1.04, .34, .21), wood('b9784a', '74442a'), (wx + (wr + .10) * math.sin(2 * PI * i / n), 3.18, wz + (wr + .10) * math.cos(2 * PI * i / n)), (0, 2 * PI * i / n + RND.uniform(-.02, .02), 0), .035, .01, bend=.018) for i in range(n)]
    slab((2 * wr, .07, .06), W1, (wx, 3.2, wz), r=.015); slab((2 * wr, .07, .06), W1, (wx, 3.2, wz), (0, PI / 2, 0), .015); lathe([(.13, -.035), (.17, -.035), (.17, .035), (.13, .035), (.13, -.035)], W1, (wx, 3.19, wz), (PI / 2, 0, 0))
    gl = M('pane'); gl.b.inputs['Base Color'].default_value = (.5, .65, 1, 1); gl.b.inputs['Alpha'].default_value = .10; gl.b.inputs['Roughness'].default_value = .1; slab((2 * wr, .01, 2 * wr), gl.m, (wx, 3.24, wz), r=0, hew=0, cut=9)
    # 窗台上的花盆
    for x, c, q in ((-.52, 'c8683c', 1), (.5, '4c8fa8', .85)):
        lathe([(.001, 0), (.10, 0), (.135, .17), (.15, .17), (.15, .21), (.12, .21), (.115, .15), (.001, .15)], plain(c, .6, .05, edge=.7), (x, 3.02, 2.42), n=32)
        for i in range(26): a = RND.uniform(0, 6.3); u = RND.uniform(.04, .15) * q; ln = RND.uniform(.09, .2) * q; e = (x + math.cos(a) * (u + ln * .6), 3.02 + math.sin(a) * u * .8, 2.62 + ln + RND.uniform(-.06, .06)); tube([(x, 3.02, 2.6), ((x + e[0]) / 2, 3.02, 2.62 + ln), e], .006, plain('4e8a3a', .6)); ball(.062 * q, plain(RND.choice(['62a03e', '4f8c38', '86bb4e']), .45, .2), e, (1, .28, .62), (RND.uniform(-.5, .5), RND.uniform(-.8, .8), a), sub=3)
    # 吊灯
    lx, ly, lz = -.03, 1.35, 4.15; tube([(lx, ly, 5.6), (lx + .02, ly, 5), (lx, ly, lz + .3)], .014, plain('3a2c2c', .6))
    lathe([(.03, .34), (.055, .32), (.06, .24), (.10, .22), (.16, .17), (.36, .02), (.40, -.02), (.405, -.045), (.385, -.045), (.34, .01), (.15, .14), (.05, .18)], plain('2f7f78', .28, 0, .05, .9, .04, 5), (lx, ly, lz), n=64); lathe([(.395, -.055), (.415, -.04), (.415, -.02), (.40, -.012)], plain('e9b04a', .3, 0, metal=.8), (lx, ly, lz), n=64); lathe([(.05, .36), (.075, .34), (.075, .24), (.05, .23)], plain('e9b04a', .3, 0, metal=.8), (lx, ly, lz), n=32); lathe([(.001, .06), (.34, 0)], glow('ffdf9a', 1.6), (lx, ly, lz), n=48, sub=0); ball(.085, glow('fff2c8', 9), (lx, ly, lz - .02), (1, 1, 1.15))
    # 彩灯串
    for k, (p, q, sag) in enumerate((((-3.6, 2.7, 3.86), (-1.42, 2.75, 4.52), .34), ((-1.35, 2.72, 4.62), (1.2, 2.72, 4.62), .16), ((1.5, 2.72, 4.48), (3.7, 2.7, 3.84), .30))):
        P = [tuple(a + (b - a) * t for a, b in zip(p, q)) for t in np.linspace(0, 1, 13)]; P = [(x, y, z - sag * math.sin(PI * i / 12)) for i, (x, y, z) in enumerate(P)]; tube(P, .008, plain('4a3a34', .7))
        if k != 1: [(ball(.036, glow(['ffd98a', 'ffb27a', 'ffe6b0'][i % 3], 7), (x, y, z - .055), (1, 1, 1.3), sub=3), lathe([(.02, 0), (.022, .03), (.008, .04)], plain('4a3a34', .7), (x, y, z - .035), n=12, sub=0)) for i, (x, y, z) in enumerate(P) if i % 2]
    # 线索墙
    def board():
        slab((1.62, .05, 1.16), plain('c4905c', .95, .02, .22, 0, .6, 60, 0), (0, 0, 0), r=.01, hew=0, cut=9); fr = wood('8a5230', '5a3220')
        for z in (-.60, .60): slab((1.80, .10, .12), fr, (0, -.02, z), r=.025, hew=.006)
        for x in (-.84, .84): slab((1.14, .09, .12), fr, (x, -.02, 0), (0, PI / 2, 0), .025, .006)
        def sheet(img, w, h, x, z, r, curl=.02, y=-.05, pin='d8402f'):
            grid(lambda u, v: (x + math.cos(r) * (u - .5) * w - math.sin(r) * (v - .5) * h, y - curl * (abs(2 * u - 1) ** 3) * (1 - v * .6) * 2 - curl * .5 * (1 - v) ** 2, z + math.sin(r) * (u - .5) * w + math.cos(r) * (v - .5) * h), 14, 14, pic(f'{TMP}/{img}.png'), thick=.004)
            px, pz = x - math.sin(r) * h * .42, z + math.cos(r) * h * .42
            if pin: ball(.027, plain(pin, .25, .1), (px, y - .045, pz), sub=3); lathe([(.02, 0), (.010, .02)], plain(pin, .25), (px, y - .02, pz), (PI / 2, 0, 0), 12, 0)
            return px, y - .05, pz
        a = sheet('t-map', .80, .58, -.03, -.02, .03, .03); b = sheet('t-ph0', .30, .35, -.62, .32, .10); c = sheet('t-ph1', .29, .34, .60, .33, -.09, pin='e9b04a'); d = sheet('t-ph2', .29, .34, .62, -.30, .07); e = sheet('t-ph3', .28, .33, -.62, -.30, -.12, pin='3f8fae'); f = sheet('t-ph4', .25, .29, .20, .36, .05, .02, -.07, 'e9b04a'); g = sheet('t-n0', .20, .20, -.26, .39, -.12, .03, -.06); h = sheet('t-n1', .20, .20, .22, -.40, .14, .03, -.07, '3f8fae'); sheet('t-n2', .19, .19, -.28, -.40, .06, .03, -.07)
        yarn = plain('d23a34', .9, .1, sheen=.5, edge=0)
        for p, q in ((b, g), (g, f), (f, c), (b, e), (e, h), (h, d), (c, d), (e, g), (f, d)): m = [(p[i] + q[i]) / 2 for i in range(3)]; tube([p, (m[0], m[1] - .015, m[2] - .03), q], .0075, yarn)
        for p in (b, c, d, e, f, g, h): tube([(p[0] + .03 * math.cos(t), p[1] - .003, p[2] + .03 * math.sin(t)) for t in np.linspace(0, 6.28, 12)], .007, yarn, closed=True)
    group(board, (2.40, 3.10, 3.20), (0, .045, 0), 1.10)
    # 左边：书架、地球仪、放大镜、侦探帽
    def shelf(z, x0, x1, tilt=0): slab((x1 - x0, .36, .075), wood(HONEY, '80502c'), ((x0 + x1) / 2, 2.98, z), (0, tilt, 0), .022, .006); [slab((.30, .07, .06), W2, (x, 3.06, z - .13), (0, PI / 2, 0), .015) for x in (x0 + .16, x1 - .16)]
    shelf(3.42, -3.55, -1.72, .02); shelf(2.78, -3.75, -1.74, -.012); x = -3.42; cols = ['b8483a', '3d7f86', 'd8a13c', '5a6ea8', '7a9a4a', '9a5a8a', 'c9764a', '2f5f6e']
    for i, (h, w) in enumerate(((.36, .08), (.42, .10), (.33, .07), (.39, .09), (.30, .11))): book(x, 3.47 - i * .003, h, w, cols[i]); x += w + .012
    book(x + .07, 3.45, .36, .08, cols[5], lean=.26)
    for i, (l, c) in enumerate(((.36, '7a9a4a'), (.30, 'b8483a'), (.33, '3d7f86'))): slab((l, .26, .07), plain(c, .5, 0, .06, .7, .06, 40), (-3.36 + RND.uniform(-.02, .02), 2.94, 2.855 + i * .075), (0, 0, RND.uniform(-.15, .15)), .014, .003)
    def globe(): lathe([(.001, 0), (.11, 0), (.10, .03), (.03, .05), (.022, .12)], wood(WD2), n=32); s = M('earth'); nz = s.n('TexNoise', i={'Vector': s.coord((1, 1, 1), False), 'Scale': 5.5, 'Detail': 4.0}).outputs[0]; s.finish(s.ramp(nz, [(.49, hx('5fa8b8')), (.51, hx('d8b468')), (.7, hx('9aaa5a'))]), .35, 0, vary=0, h=nz, bump=.1); ball(.155, s.m, (0, 0, .29)); tube([(.19 * math.sin(t), 0, .29 - .19 * math.cos(t)) for t in np.linspace(.0, 2.9, 14)], .012, plain('e9b04a', .3, 0, metal=.8))
    group(globe, (-2.18, 2.95, 3.455), (0, .0, .3))
    def lens(k=1): lathe([(.115, -.016), (.14, -.016), (.14, .016), (.115, .016), (.115, -.016)], plain('e9b04a', .28, 0, metal=.85, edge=.8), rot=(PI / 2, 0, 0)); lathe([(.001, .012), (.118, .004), (.118, -.004), (.001, -.012)], glass('cfeef2', .35), rot=(PI / 2, 0, 0)); slab((.26, .042, .042), wood('7a3f28', '4a2418'), (0, 0, -.27), (0, PI / 2, 0), .018, .002)
    group(lens, (-2.9, 2.86, 3.02), (-.25, .72, 0), 1.0)
    lathe([(.001, 0), (.085, 0), (.10, .03), (.10, .20), (.07, .235), (.07, .26), (.078, .26), (.078, .28), (.001, .28)], glass('bfe6d8', .4), (-2.50, 2.95, 2.82), n=32); [ball(.02, glow('dcff7a', 7), (-2.50 + RND.uniform(-.05, .05), 2.95 + RND.uniform(-.04, .04), 2.82 + RND.uniform(.05, .19)), sub=2) for _ in range(6)]; lathe([(.001, .285), (.088, .285), (.09, .30), (.08, .325), (.001, .33)], cloth('d8604a'), (-2.50, 2.95, 2.82), n=32); tube([(-2.50 + .078 * math.cos(t), 2.95 + .078 * math.sin(t), 3.09) for t in np.linspace(0, 6.28, 14)], .009, plain('e8d2ae', .9), closed=True)
    def hat():
        h = cloth('9a7448', '7a5834', 5, bump=.5); ball(.19, h, (0, 0, .06), (1.12, 1.0, .78)); lathe([(.19, .02), (.30, -.05), (.31, -.06), (.19, -.0)], h, n=40); [ball(.09, h, (s * .15, -.02, .14), (.42, .8, 1.0), (0, s * -.35, 0)) for s in (-1, 1)]; ball(.028, plain('6a4a2c', .9), (0, 0, .22)); tube([(-.05, -.0, .23), (0, -.03, .25), (.06, -.0, .22)], .012, plain('6a4a2c', .9))
    group(hat, (-1.98, 2.92, 2.85), (0, .05, .4), 1.0)
    group(lambda: cat(), (.92, 2.93, 4.44), (0, .018, .12), 1.15)
    # 光：吊灯是主光，左前补暖，右后偏紫，窗外月光
    light('POINT', (lx, ly - .02, lz - .16), 330, 'ffc684', .16); light('AREA', (-3.4, -3.2, 5.0), 430, 'ffd3a0', 2.2, (.4, 3.2, 3.0)); light('AREA', (4.2, -2.4, 3.6), 150, '9a86f0', 2.4, (.5, 3.2, 3.2)); light('AREA', (0, -6, 2.6), 130, 'ffdcb8', 5, (0, 3, 3.6)); light('AREA', (wx + .4, 4.1, wz + .6), 26, '8fa8ff', .9, (wx - .3, 0, .6))
    shoot((0, -8, 2.5), (0, 3, 2.88), 40.5, (1585, 992))
def rail_(sx, a, t):
    o = slab((9, .37, .08), wood('96592f', '5a321c'), (0, 0, 0), r=.02, hew=.006); o.matrix_world = Matrix.Translation((sx * (.1 + t * math.cos(a)), -1.0, 5.98 - t * math.sin(a))) @ Matrix.Rotation(sx * a, 4, 'Y') @ Matrix.Rotation(PI / 2, 4, 'Z')


# —— 桌布：正上方看下去；格子、织纹、几道折痕、花边、露出一圈木头 ——
def top():
    lathe([(.001, 0), (3.15, 0)], wood('a9622c', '6a3616', .8), n=128, sub=0); lathe([(3.02, .0), (3.04, .05), (3.10, .06), (3.15, .03), (3.15, -.05)], wood('b8733a', '743e1c', .8), n=128)
    s = M('ging'); tc = s.n('TexCoord').outputs['Object']; mp = s.n('Mapping', i={0: tc, 'Rotation': (0, 0, .62)}).outputs[0]; sp = s.n('SeparateXYZ', i={0: mp}); bands = []
    wob = s.n('TexNoise', i={'Vector': tc, 'Scale': 1.1, 'Detail': 3.0}).outputs[0]; cell = .46
    for ax in (0, 1): v = s.math('ADD', sp.outputs[ax], s.math('MULTIPLY', wob, .10)); fr = s.math('FRACT', s.math('DIVIDE', v, cell)); bands.append(s.ramp(fr, [(.0, (0, 0, 0)), (.03, (1, 1, 1)), (.49, (1, 1, 1)), (.52, (0, 0, 0))]))
    add = s.math('MULTIPLY', s.math('ADD', bands[0], bands[1]), .5); th = s.n('TexWave', bands_direction='DIAGONAL', i={'Vector': mp, 'Scale': 34.0, 'Distortion': .6}).outputs[1]; tw = s.math('ADD', add, s.math('MULTIPLY', s.math('SUBTRACT', th, .5), .16))
    c = s.ramp(tw, [(.02, hx('f3e3c4')), (.38, hx('94bbb0')), (.62, hx('8ab4aa')), (.98, hx('5a958e'))]); wv = s.n('TexNoise', i={'Vector': tc, 'Scale': 120.0, 'Detail': 3.0}).outputs[0]; s.finish(c, .9, .0, h=s.math('ADD', wv, s.math('MULTIPLY', th, .4)), bump=.35, dirt=.55, vary=0, dist=.3); s.soft(.04, .35)
    sd = Vector((3, 7, 1)); fold = lambda x, y: .07 * noise.noise(Vector((x * .55, y * .55, 0)) + sd) + .10 * math.exp(-((x * .86 + y * .5 - .5) / .10) ** 2) * (.4 + .6 * noise.noise(Vector((x * .5, y * .5, 4)))) + .09 * math.exp(-((-x * .5 + y * .86 + .9) / .09) ** 2) * (.5 + .5 * noise.noise(Vector((x * .4, y * .6, 9)))) + .014 * noise.noise(Vector((x * 2.2, y * 2.2, 2)))
    edge = lambda a: 2.86 + .035 * math.sin(a * 5 + 1) + .02 * math.sin(a * 11)
    def f(u, v): a = 2 * PI * u; r = edge(a) * v ** .8; x, y = r * math.cos(a), r * math.sin(a); return (x, y, .09 + fold(x, y) - .05 * max(0, v - .94) / .06)
    grid(f, 200, 90, s.m, thick=.012); lace = cloth('fff2dc', bump=.5); n = 150
    for i in range(n): a = 2 * PI * i / n; r = edge(a) + .015; tube([(r * math.cos(a) + .062 * math.cos(t), r * math.sin(a) + .062 * math.sin(t), .075 + (i % 2) * .012) for t in np.linspace(0, 6.28, 10)], .013, lace, closed=True)
    tube([((edge(a) - .10) * math.cos(a), (edge(a) - .10) * math.sin(a), .105 + fold((edge(a) - .1) * math.cos(a), (edge(a) - .1) * math.sin(a))) for a in np.linspace(0, 2 * PI, 160)], .011, plain('d8604a', .9, edge=0), closed=True)
    light('SUN', (0, 0, 5), 2.4, 'ffe9c8', .12, (.55, -.45, 4.2)); shoot((0, 0, 9), (0, 0, 0), 40, (1024, 1024), ('ffe8d0', .75), True, 6.32)
# —— 沙发：后排的人趴在它的靠背上 ——
def sofa():
    v = cloth('b5563c', bump=.35, sheen=.7); W, H = 7.6, 1.9; nx = 13
    def f(u, w): x = (u - .5) * W; z = w * H; i = u * nx; j = w * 3.4; o = int(math.floor(j)) % 2 * .5; a = abs(math.sin(PI * (i + j * .5))) ; b = abs(math.sin(PI * (i - j * .5))); puff = (a * b) ** .5; e = min(1, (1 - w) * 4) ** .5; arch = .16 * math.sin(PI * u) ** .6; return (x, -.26 * puff * min(1, e + .3) - .10, z + arch * w)
    grid(f, 200, 60, v); bt = plain('8c3a2a', .5, sheen=.4)
    for j in range(5):
        for i in range(nx + 1):
            w = j / 3.4; u = (i + (.5 if j % 2 else 0)) / nx
            if u < 1 and w < .98: ball(.036, bt, ((u - .5) * W, -.13, w * H + .16 * math.sin(PI * u) ** .6 * w), (1, .6, 1), sub=3)
    ar = lambda u: ((u - .5) * (W + .3), -.12, H + .10 + .16 * math.sin(PI * u) ** .6)
    n = 9
    for i in range(n): a, b = Vector(ar(i / n)), Vector(ar((i + 1) / n)); q = slab(((b - a).length + .02, .50, .20), wood('9c5c34', '58301a'), (a + b) / 2, (0, -math.atan2(b.z - a.z, b.x - a.x), 0), .06, .010); 
    tube([(x, y - .22, z - .13) for x, y, z in [ar(u) for u in np.linspace(.01, .99, 30)]], .035, plain('d8913f', .8, sheen=.4)); 
    for sx in (-1, 1): lathe([(.001, .20), (.07, .19), (.10, .12), (.07, .05), (.12, .0), (.15, -.06)], wood('9c5c34', '58301a'), (sx * (W / 2 + .06), -.12, H + .20), n=32); slab((H + .2, .4, .28), wood('8a4f2c', '4c2816'), (sx * (W / 2 + .06), -.10, H / 2), (0, PI / 2, 0), .06, .012)
    # 钩花巾、补丁、毯子
    lc = cloth('fbeed6', bump=.6)
    def doily(u, w): x = (u - .5) * .95; d = -.44 - .02 * math.sin(u * 40) * w; t = w * 1.0; z = H + .36 - max(0, t - .32); y = -.12 - min(t, .32) if t < .32 else d; return (x * (1 - .25 * w) - 2.0, y - .02, z - .05 * abs(math.sin(u * PI * 6)) * (1 if w > .97 else 0))
    grid(doily, 80, 30, lc, thick=.012); [ball(.018, lc, (-2.0 + (i / 11 - .5) * .72, -.47, H - .35), sub=2) for i in range(12)]
    def thr(u, w): x = 2.15 + (u - .5) * 1.25 + .03 * math.sin(w * 9); t = w * 1.5; z = H + .355 - max(0, t - .32); y = -.12 - min(t, .33) - .03 * math.sin(u * 19 + w * 2) * min(1, w * 2); return (x, y - .02, z)
    grid(thr, 90, 40, cloth('4f8f8c', 'e8c98a', 2.0, bump=.6), thick=.03); [tube([(2.15 + (i / 20 - .5) * 1.22, -.46, H - .82), (2.15 + (i / 20 - .5) * 1.24, -.47, H - .98)], .012, plain('e8c98a', .9), .018) for i in range(21)]
    pt = cloth('d9a441', bump=.5); grid(lambda u, w: (-.35 + (u - .5) * .42 + (w - .5) * .05, -.40, 1.15 + (w - .5) * .4), 8, 8, pt, thick=.02); [tube([(-.35 + a * .22, -.415, 1.15 + b * .21), (-.35 + a * .28, -.415, 1.15 + b * .25)], .010, plain('fff0d0', .9)) for a, b in ((-1, -.8), (-1, 0), (-1, .8), (1, -.8), (1, 0), (1, .8), (-.4, 1), (.4, 1), (-.4, -1), (.4, -1))]
    studio(1.7); light('AREA', (0, -5, 7), 330, 'ffd9a0', 6, (0, 0, 1.4)); shoot((0, -11, 3.6), (0, 0, 1.12), 41, (1500, 470), ('5a4a7a', .5), True)
# —— 第三排趴着的旧栏杆，钉着小彩旗 ——
def rail():
    q = wood('b0703c', '66381c'); d = wood('8e5530', '50301c'); slab((7.4, .46, .20), q, (0, 0, 1.5), (0, .006, 0), .05, .016, bend=-.02); slab((7.2, .26, .14), d, (0, .02, .42), (0, -.01, 0), .04, .014); slab((7.2, .12, .10), d, (0, .0, 1.33), r=.03)
    for i in range(12): x = -3.35 + i * .61; lathe([(.07, .45), (.075, .55), (.05, .60), (.085, .78), (.095, .88), (.05, 1.02), (.045, 1.12), (.075, 1.20), (.07, 1.34)], q, (x, .02, 0), n=28)
    cs = ['d8503c', 'e9b04a', '4a93a0', '8a5aa0']; k = 13
    for i in range(k): x = -3.3 + i * .55; z = 1.36 - .10 * abs(math.sin(i * PI / 4)); grid(lambda u, w: (x + (u - .5) * .36 * (1 - w), -.27 - .03 * math.sin(u * 5 + w * 3 + i), z - w * .40), 10, 10, cloth(cs[i % 4], bump=.5), thick=.012)
    tube([(-3.6 + i * .3, -.26, 1.37 - .10 * abs(math.sin(((i * .3 - .3) / .55) * PI / 4))) for i in range(25)], .014, plain('f0e0c0', .9)); studio(1.4); light('AREA', (0, -5, 6), 240, 'ffd9a0', 6, (0, 0, 1)); shoot((0, -11, 3.4), (0, 0, .95), 38, (1300, 300), ('5a4a7a', .5), True)
def mask():
    s = cloth('3a3050', bump=.5, sheen=.9, edge=.5); a = lambda t: (1.0 * abs(math.cos(t)) ** .75 * (1 if math.cos(t) > 0 else -1), .46 * math.sin(t) * (1 + .30 * abs(math.cos(t)) ** 2) - (.17 * math.exp(-(math.cos(t) / .20) ** 2) if math.sin(t) < 0 else .10 * math.exp(-(math.cos(t) / .22) ** 2)) * math.sin(t) + .10 * abs(math.cos(t)) ** 3)
    bm = bmesh.new(); N = 120; out = [bm.verts.new((a(t)[0], -.10 * (1 - a(t)[0] ** 2), a(t)[1])) for t in np.linspace(0, 2 * PI, N, endpoint=False)]; E = [bm.edges.new((out[i], out[(i + 1) % N])) for i in range(N)]
    for sx in (-1, 1): h = [bm.verts.new((sx * .47 + .235 * math.cos(t), -.10 * (1 - (.47 + .235 * math.cos(t) * sx) ** 2), .03 + .17 * math.sin(t) + sx * .05 * math.cos(t))) for t in np.linspace(0, 2 * PI, 48, endpoint=False)]; E += [bm.edges.new((h[i], h[(i + 1) % 48])) for i in range(48)]
    bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=E); o = obj(bm, s, smooth=0); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .07; m = o.modifiers.new('b', 'BEVEL'); m.width = .022; m.segments = 3
    th = plain('f2b84a', .5, edge=0); ps = [(a(t)[0] * .945, -.10 * (1 - a(t)[0] ** 2) - .045, a(t)[1] * .90 + .0) for t in np.linspace(0, 2 * PI, 61)]; [tube([ps[i], tuple(ps[i][j] * .45 + ps[i + 1][j] * .55 for j in range(3))], .011, th) for i in range(60)]
    for sx in (-1, 1): tube([(sx * (.47 + .262 * math.cos(t)), -.145 + .02 * math.cos(t), .03 + .195 * math.sin(t) + .05 * math.cos(t)) for t in np.linspace(0, 2 * PI, 30)], .014, th, closed=True); tube([(sx * .98, .0, .10), (sx * 1.12, .02, .12), (sx * 1.25, .06, .04), (sx * 1.33, .08, -.10)], .028, plain('c9402f', .7, sheen=.5), .02)
    studio(.75); shoot((0, -8, .25), (0, 0, .02), 21, (720, 360), ('8a7ab0', .8), True)
def hat():
    s = cloth('e9b04a', 'd8503c', 2.6, bump=.3); lathe([(.46, 0), (.445, .05), (.012, 1.12)], s, n=64, sub=0); [ball(.075, cloth('fbeed6', bump=.6), (.45 * math.cos(a), .45 * math.sin(a), .02), bump=.5, f=9, sub=4) for a in np.linspace(0, 2 * PI, 20, endpoint=False)]; ball(.15, cloth('4a93a0', bump=.8), (0, 0, 1.16), bump=.45, f=11, sub=5); studio(.7); shoot((0, -7, 1.0), (0, 0, .6), 13.5, (360, 460), ('8a7ab0', .7), True)
def flag():  # 牙签小旗：旗面留白，前端贴投票人的脸
    lathe([(.001, 0), (.018, .10), (.024, .2), (.024, 1.60), (.001, 1.62)], wood('d9a765', 'a06a34', 3), n=20); ball(.055, plain('d8503c', .3), (0, 0, 1.63), sub=4); s = cloth('fff4e2', bump=.3, sheen=.2)
    grid(lambda u, w: (.02 + u * (.92 - .0 * w), -.05 * math.sin(u * 5.2) * u ** .5 - .02, 1.56 - w * .82 + .03 * math.sin(u * 4)), 40, 30, s, thick=.018); studio(.8); shoot((0, -7, .9), (.42, 0, .83), 14.6, (340, 560), ('9a90b8', .85), True)
def note():
    p = plain('fbf0d6', .9, .05, .05, 0, .3, 30, 0); 
    def f(u, w): x = (u - .5) * 6.0; tear = .03 * noise.noise(Vector((w * 9, 0, 2 + round(u)))) if u in (0, 1) else 0; y = (w - .5) * 1.25 + (.02 * noise.noise(Vector((u * 26, 5, 0))) if w == 0 else 0); return (x + tear, y, .05 + .16 * abs(2 * u - 1) ** 5 * (1 if w < .5 else .6) + .03 * math.sin(u * 7 + w * 2))
    grid(f, 90, 24, p, thick=.012)
    for i in (1, 2): tube([(x, -.625 + i * .42, .062 + .16 * abs(x / 3) ** 5 + .03 * math.sin((x / 6 + .5) * 7 + i * .67)) for x in np.linspace(-2.8, 2.8, 24)], .006, plain('b9d2d0', .9, edge=0))
    tp = plain('e8b65a', .6, .2, edge=0); [slab((.62, .26, .012), tp, (sx * 2.62, .56, .15), (0, sx * -.12, sx * -.35), .004, .004) for sx in (-1, 1)]
    light('AREA', (-4, 3, 6), 330, 'ffe0b0', 2.5, (0, 0, 0)); light('AREA', (4, -3, 5), 110, 'a79cf0', 3, (0, 0, 0)); shoot((0, -1.2, 12), (0, 0, 0), 30.5, (960, 230), ('fff0dc', .75), True)
def pad():  # 翻页小本：数字由前端写
    b = wood('a9683a', '5e3420'); slab((1.1, .12, 1.12), b, (0, .12, .52), (-.16, 0, 0), .05, .01, cut=9)
    for k in range(6): grid(lambda u, w: ((u - .5) * .94 + k * .006, -.02 - k * .014 - .05 * w ** 3 * (k == 5), .98 - w * .92), 12, 16, plain('fdf3dc', .9, .05, .03, 0, .1, 20, .0), thick=.006, rot=(-.16, 0, 0))
    m = plain('b9bcc8', .25, 0, metal=.9)
    for i in range(6): tube([(-.36 + i * .144, -.10 * math.cos(t) - .0, 1.0 + .085 * math.sin(t)) for t in np.linspace(0, 6.28, 14)], .014, m, closed=True)
    studio(.7); shoot((0, -7, 1.5), (0, 0, .53), 11.6, (300, 300), ('9a90b8', .7), True)
def pot():
    g = plain('3f8f94', .16, .05, .06, .5, .04, 4); w = plain('fbf0dc', .2, .1, .04, .3, .03, 4); lathe([(.001, 0), (.42, 0), (.50, .06), (.68, .30), (.70, .48), (.58, .72), (.34, .86), (.30, .88)], g, n=64); lathe([(.36, .86), (.33, .93), (.20, 1.0), (.07, 1.03), (.05, 1.08), (.09, 1.14), (.07, 1.2), (.001, 1.21)], w, n=48)
    tube([(.60, 0, .28), (.86, 0, .36), (.96, 0, .62), (1.12, 0, .84)], .15, g, .07, 16); tube([(-.62, 0, .66), (-.98, 0, .78), (-1.05, 0, .46), (-.90, 0, .24), (-.64, 0, .24)], .065, g, n=14); 
    for i in range(5): a = -PI / 2 + (i - 2) * .55; [ball(.05, w, (.70 * math.cos(a) + .07 * math.cos(t) * -math.sin(a), .70 * math.sin(a) + .02, .48 + .07 * math.sin(t)), (1, .4, 1), (0, 0, a + PI / 2), sub=3) for t in np.linspace(0, 6.28, 6)[:-1]]; ball(.035, plain('f0b43c', .3), (.72 * math.cos(a), .72 * math.sin(a), .48), sub=3)
    studio(.8); shoot((0, -8, 3.2), (.03, 0, .56), 18, (520, 430), ('9a90b8', .8), True)
def cup():
    w = plain('fbf0dc', .2, .1, .04, .3, .03, 4); lathe([(.001, .03), (.30, .03), (.62, .10), (.66, .13), (.60, .13), (.3, .07), (.001, .06)], plain('4a93a0', .2, .05, .05), n=64); lathe([(.001, .08), (.22, .08), (.24, .12), (.38, .30), (.43, .54), (.41, .54), (.36, .32), (.2, .16), (.001, .15)], w, n=64); lathe([(.001, .45), (.395, .45)], plain('a8541c', .06, .1, .05, 0, 0), n=48, sub=0); tube([(.41, 0, .46), (.62, 0, .48), (.62, 0, .26), (.36, 0, .24)], .042, w); lathe([(.428, .50), (.436, .52), (.43, .545), (.415, .545)], plain('d8604a', .3), n=64)
    studio(.8); shoot((0, -8, 3.2), (.03, 0, .26), 11.6, (380, 280), ('9a90b8', .8), True)
def plate():
    lathe([(.001, .02), (.5, .02), (.86, .12), (.90, .15), (.84, .15), (.5, .06), (.001, .06)], plain('fbf0dc', .2, .1, .04, .3, .03, 4), n=72); lathe([(.86, .150), (.89, .165), (.90, .155)], plain('4a93a0', .3), n=72); c = plain('d9964a', .85, .1, .16, .5, .7, 9, .2); ch = plain('4a2818', .4, .05)
    for k, (x, y, z, t, a) in enumerate(((-.34, .10, .12, .05, 0), (.30, .18, .12, -.04, 1), (.02, -.28, .12, .03, 2), (-.06, .06, .24, -.06, 3), (.34, -.16, .22, .20, 4))):
        def one(): ball(.30, c, (0, 0, 0), (1, 1, .26), bump=.16, f=3); [ball(RND.uniform(.026, .045), ch, (r * math.cos(b), r * math.sin(b), .068 * (1 - (r / .33) ** 2) + .012), (1, 1, .7), sub=3, bump=.3) for r, b in [(RND.uniform(.03, .22), RND.uniform(0, 6.3)) for _ in range(11)]]
        group(one, (x, y, z), (t, t * .6, a * 1.3))
    studio(.8); shoot((0, -8, 3.4), (0, 0, .16), 14.2, (520, 330), ('9a90b8', .8), True)

SHOTS = dict(room=room, top=top, sofa=sofa, rail=rail, mask=mask, hat=hat, flag=flag, note=note, pad=pad, pot=pot, cup=cup, plate=plate)
SHOTS[NAME]()
