"""德州扑克那间圆顶馆：背景图、筹码贴图。
    tools/lane.sh Blender -b --factory-startup -P tools/blender/holdem.py -- bg 输出.png [缩放] [采样]
    tools/lane.sh Blender -b --factory-startup -P tools/blender/holdem.py -- chips 输出目录 数字字体.ttf 汉字字体.ttf
    python3 tools/blender/holdem.py pack 输出目录      把上面渲好的图收成 assets/v2/holdem-*.webp（不用 Blender）"""
import os, sys
def pack(d):
    from PIL import Image, ImageDraw, ImageFilter; import numpy as np
    A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/v2/'); C = 256; H = 36; tops, sides = Image.open(d + '/tops.png'), Image.open(d + '/sides.png'); u = sides.width / (2 * np.pi)
    m = Image.new('RGB', (C * 3, C * 2 + H * 6))
    for i, col in enumerate(('e9dfca', 'd8493c', '3a78c2', '7d4fb0', 'eeb02f', 'f0e6d2')):   # 底色铺满再贴，缩小时边上不串色
        x, y = i % 3 * C, i // 3 * C; m.paste('#' + col, (x, y, x + C, y + C)); t = tops.crop((i % 3 * 512, i // 3 * 512, i % 3 * 512 + 512, i // 3 * 512 + 512)).resize((C, C), Image.LANCZOS); m.paste(t, (x, y), t)
        cy = sides.height / 2 - (2.5 - i) * .4 * u; s = sides.crop((0, int(cy - .146 * u), sides.width, int(cy + .146 * u))).convert('RGB').resize((C * 3, H - 8), Image.LANCZOS); y = C * 2 + i * H; m.paste(s.resize((C * 3, H)), (0, y)); m.paste(s, (0, y + 4))
    m.save(A + 'holdem-chips.webp', quality=88, method=6)
    # 呢面：短绒一根根朝着差不多的方向，四边能接上；只存明暗，颜色由着色器给
    N = 512; rng = np.random.default_rng(5); f = Image.new('L', (N * 2, N * 2), 128); g = ImageDraw.Draw(f)
    for k in range(90000):
        x, y = rng.uniform(0, N, 2); a = rng.normal(.6, .75); L = rng.uniform(3, 11); v = int(np.clip(128 + rng.normal(0, 34), 30, 226))
        for ox in (0, N):
            for oy in (0, N): g.line((x + ox, y + oy, x + ox + np.cos(a) * L, y + oy + np.sin(a) * L), fill=v, width=1 if k % 4 else 2)
    f.crop((N // 2, N // 2, N // 2 + N, N // 2 + N)).filter(ImageFilter.GaussianBlur(.55)).save(A + 'holdem-felt.webp', quality=72, method=6)
    if os.path.exists(d + '/bg.png'): Image.open(d + '/bg.png').convert('RGB').save(A + 'holdem-bg.webp', quality=86, method=6)
    for n in ('chips', 'felt', 'bg'):
        q = A + f'holdem-{n}.webp'
        if os.path.exists(q): print(n, os.path.getsize(q) // 1024, 'KB')
if len(sys.argv) > 1 and sys.argv[1] == 'pack': pack(sys.argv[2]); sys.exit()
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shot import *
import shot
# 在公共材质上再加两层：棱角磨亮、缝里发暗（按网格凹凸算），木头多一道细木纹
_mat = shot.material
def material(name, glow):
    m = _mat(name, glow); N, L = m.node_tree.nodes, m.node_tree.links; b = next(n for n in N if n.type == 'BSDF_PRINCIPLED'); base = b.inputs['Base Color'].links[0].from_socket; geo = N.new('ShaderNodeNewGeometry'); mr = N.new('ShaderNodeMapRange'); L.new(geo.outputs['Pointiness'], mr.inputs['Value'])
    lo, hi = dict(wood=(.55, 1.55), stone=(.6, 1.4), metal=(.6, 1.35), leaf=(.7, 1.3), plaster=(.85, 1.1)).get(name, (.75, 1.25)); [setattr(mr.inputs[k], 'default_value', v) for k, v in (('From Min', .44), ('From Max', .56), ('To Min', lo), ('To Max', hi))]; fac = mr.outputs[0]
    if name == 'wood':
        tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .055); L.new(tc.outputs['Object'], mp.inputs['Vector']); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 26; nz.inputs['Detail'].default_value = 3; nz.inputs['Distortion'].default_value = .6; L.new(mp.outputs[0], nz.inputs['Vector']); g = N.new('ShaderNodeMapRange'); [setattr(g.inputs[k], 'default_value', v) for k, v in (('From Min', .36), ('From Max', .6), ('To Min', .68), ('To Max', 1.12))]; L.new(nz.outputs[0], g.inputs['Value']); x = N.new('ShaderNodeMath'); x.operation = 'MULTIPLY'; L.new(fac, x.inputs[0]); L.new(g.outputs[0], x.inputs[1]); fac = x.outputs[0]
    mu = N.new('ShaderNodeVectorMath'); mu.operation = 'SCALE'; L.new(base, mu.inputs[0]); L.new(fac, mu.inputs['Scale']); L.new(mu.outputs[0], b.inputs['Base Color']); return m
shot.material = material
R0, CY = 7.0, -1.5                       # 圆厅半径、圆心
WALL, WALL2, DAMASK = hexc('8a4038'), hexc('6d2f2e'), hexc('a9563f')
VELVET, VELVET2 = hexc('1f7466'), hexc('175a52')
at = lambda th, r=R0: (r * math.sin(math.radians(th)), CY + r * math.cos(math.radians(th)), 0)
def ring(p, th0, th1, r, z, prof, col, n=60, **k):
    """沿圆墙走一圈的线脚：prof 是截面 [(向里伸多少, 高)]"""
    p.sheet(lambda u, v: (lambda q, j: at(th0 + (th1 - th0) * u, r - prof[j][0])[:2] + (z + prof[j][1],))(0, min(len(prof) - 1, int(round(v * (len(prof) - 1))))), n, len(prof) - 1, col, thick=.05, **k)

def outside(p):
    """窗外：晚霞、海、远岛。自己发光，颜色一条条过渡。"""
    sky = [(0, 'ffb765'), (.07, 'ffc87c'), (.16, 'ff9f68'), (.28, 'e8807c'), (.42, 'b0729f'), (.6, '7a6db0'), (1, '5566a8')]
    def mix(t, S):
        for (a, c), (b, d) in zip(S, S[1:]):
            if t <= b: k = (t - a) / (b - a); return tuple(x + (y - x) * k for x, y in zip(hexc(c), hexc(d)))
        return hexc(S[-1][1])
    n = 46
    for i in range(n): z = 1.9 + i * .42; p.box((0, 34, z), (80, .1, .4201), mix(i / n, sky), r=0, glow=.25, grad=0, var=0, kind_='soft')
    sea = [(0, 'ffcf94'), (.12, 'e8a98a'), (.35, '8f9fb0'), (.7, '4f93a4'), (1, '2f7f92')]
    for i in range(30): z = 1.9 - i * .13; p.box((0, 33.5 - i * .02, z), (80, .1, .1301), mix(i / 30, sea), r=0, glow=.3, grad=0, var=0, kind_='soft')
    p.ball((2.2, 32, 2.75), 1.05, hexc('fff2c8'), sub=4, glow=.62, grad=0, var=0, kind_='soft')
    g = random.Random(4)
    for i in range(34): t = i / 34; p.box((2.2 + g.uniform(-.7, .7) * (.4 + t * 1.6), 31 - i * .4, 1.72 - i * .105), (g.uniform(.5, 1.7) * (.5 + t), .08, .05), hexc('ffe9b0'), r=.02, glow=.5, grad=0, var=0, kind_='soft')
    for x, y, r, c in ((-6.5, 31, 2.1, '7f6f9c'), (-4.4, 31.2, 1.4, '8c7aa4'), (9.5, 31, 2.4, '7a6c9a'), (12, 30.5, 1.7, '6e648f'), (-15, 31, 2.6, '7f6f9c'), (18, 31, 2.9, '84749e')): p.ball((x, y, 1.75), r, hexc(c), sub=3, sq=(1.5, .3, .62), bump=.3, glow=.16, kind_='soft')
    for cx, cz, s in ((-5, 7.6, 1.2), (6.5, 9.2, 1.4), (-1, 11.6, 1.0), (14, 7.2, 1.3), (-13, 9.8, 1.5), (-16, 6.4, 1.0), (20, 11, 1.4)):
        for j in range(8): p.ball((cx + (j - 3.5) * .62 * s, 31.5, cz + .32 * s * math.sin(j * 1.9)), s * (.75 - .07 * abs(j - 3.5)) * g.uniform(.7, 1.1), hexc('ffe6d2' if j % 2 else 'ffd0bc'), sub=3, sq=(1.25, .5, .72), glow=.2, kind_='soft')
    # 近处一条帆船
    p.sheet(lambda u, v: (-3.0 + u * 1.0 * (1 - v), 28, 1.75 + v * 1.9), 6, 6, hexc('fff0dc'), thick=.05, glow=.25, kind_='soft'); p.sheet(lambda u, v: (-3.1 - u * .6 * (1 - v), 28, 1.75 + v * 1.5), 6, 6, hexc('f6b48c'), thick=.05, glow=.22, kind_='soft'); p.ball((-2.9, 28, 1.52), .95, 'wood2', sub=3, sq=(1, .3, .24))

def wood_panel(p, x, z, w, h, col='wood', y=0, knob=False):
    p.box((x, y - .03, z), (w, .08, h), col, r=.025, seg=3); p.box((x, y - .075, z), (w - .16, .04, h - .16), 'wood2', r=.015); p.box((x, y - .1, z), (w - .26, .07, h - .26), col, r=.03, seg=3)
    if knob: p.ball((x + w * .36, y - .17, z + h * .1), .042, 'gold', sub=3); p.cyl((x + w * .36, y - .12, z + h * .1), .055, .02, 'gold', rot=(PI / 2, 0, 0), bev=.006)

def window(big=True, w=2.35, h=3.35, z0=1.0):
    """拱窗：石头窗套一块块，木窗棂，窗台、丝绒帘子和穗绳。"""
    p = RPart('win'); hw = w / 2; zs = z0 + h - hw; g = random.Random(int(w * 100))
    # 墙洞两边和上面的墙
    W = 2.95
    p.box((-(W + w) / 4 - .02, .12, 2.2), ((W - w) / 2 + .04, .3, 4.5), WALL, r=.01, kind_='plaster'); p.box(((W + w) / 4 + .02, .12, 2.2), ((W - w) / 2 + .04, .3, 4.5), WALL, r=.01, kind_='plaster')
    p.sheet(lambda u, v: (lambda a: (a * hw, .0, (zs + math.sqrt(max(0, 1 - a * a)) * hw) * (1 - v) + 4.5 * v))((u - .5) * 2), 40, 2, WALL, thick=.26, kind_='plaster', grad=0)
    p.box((0, .12, z0 / 2), (W, .3, z0), WALL2, r=.01, kind_='plaster')
    # 石套
    n = 13
    for i in range(n):
        a0, a1 = PI * i / n, PI * (i + 1) / n; am = (a0 + a1) / 2; key = i == n // 2; r = hw + .17 + (.05 if key else g.uniform(-.015, .02))
        p.box((r * math.cos(am), -.1, zs + r * math.sin(am)), (.34 + (.12 if key else 0), .3 + (.08 if key else 0), r * PI / n * .97), g.choice(('stone3', 'cream2', 'stone3', 'stone')), r=.045, seg=3, rot=(0, -am, 0))
    k = 0; z = z0
    while z < zs - .02:
        hh = min(g.uniform(.3, .46), zs - z);  hh = zs - z if zs - z - hh < .15 else hh
        for s in (-1, 1): ww = .34 + (.07 if k % 2 else 0); p.box((s * (hw + ww / 2), -.1, z + hh / 2), (ww, .3, hh * .96), g.choice(('stone3', 'cream2', 'stone')), r=.045, seg=3)
        z += hh; k += 1
    # 窗框和窗棂
    p.tube([(hw * .96 * math.cos(a), .0, zs + hw * .96 * math.sin(a)) for a in np.linspace(0, PI, 30)], .06, 'honey', n=10); [p.box((s * hw * .96, 0, (z0 + zs) / 2), (.12, .12, zs - z0), 'honey', r=.03) for s in (-1, 1)]
    p.box((0, .0, (z0 + z0 + h) / 2), (.1, .11, h), 'honey', r=.03); p.box((0, 0, zs), (w * .96, .12, .11), 'honey', r=.03)
    for zz in np.linspace(z0, zs, 4)[1:-1]: p.box((0, 0, zz), (w * .96, .07, .055), 'honey', r=.02)
    for s in (-1, 1): p.box((s * hw * .5, 0, (z0 + zs) / 2), (.055, .07, zs - z0), 'honey', r=.02); p.tube([(0, 0, zs), (s * hw * .66 , 0, zs + hw * .68)], .03, 'honey', n=8)
    p.torus((0, 0, zs), hw * .46, .03, 'honey', rot=(PI / 2, 0, 0), arc=.5, n=20)
    # 窗台和花
    p.box((0, -.24, z0 - .05), (w + .7, .56, .13), 'honey', r=.045, seg=3); p.box((0, -.2, z0 - .16), (w + .5, .4, .1), 'wood', r=.03)
    for s in (-1, 1): p.sheet(lambda u, v, s=s: (s * hw * .8 + (v - .5) * .12, -.06 - .3 * (1 - u) * (1 - u * .3), z0 - .2 - u * .42), 10, 2, 'wood', thick=.1)
    # 帘子：上面束着，往两边垂，下面用金绳系住
    if big:
        p.tube([(-hw - .5, -.42, z0 + h + .28), (hw + .5, -.42, z0 + h + .28)], .05, 'gold', n=12); [p.ball((s * (hw + .55), -.42, z0 + h + .28), .1, 'gold', sub=3) for s in (-1, 1)]
        for s in (-1, 1):
            def cur(u, v, s=s):
                t = 1 - v; nip = .42 + .58 * abs((t - .62) / .62) ** 1.3 if t < .62 else .42 + .30 * ((t - .62) / .38) ** .8
                x = s * (hw + .42 - (1.02 * nip) * u); fold = math.sin(u * 23 + math.sin(t * 5) * .4) * (.035 + .04 * nip)
                return (x, -.42 - .06 * nip + fold, z0 + h + .24 - t * (h + 1.1))
            p.sheet(cur, 72, 34, VELVET, thick=.03, grad=.25, kind_='soft')
            for i in range(9): u = (i + .5) / 9; x = s * (hw + .42 - 1.02 * u); p.torus((x, -.42, z0 + h + .28), .075, .014, 'gold', rot=(0, PI / 2, 0), n=14, m=6)
            zb = z0 + h + .24 - .62 * (h + 1.1); p.tube([(s * (hw + .44), -.33, zb + .05), (s * (hw + .2), -.62, zb - .04), (s * (hw - .03), -.5, zb + .03)], .035, 'gold', n=10); p.ball((s * (hw + .08), -.62, zb - .05), .07, 'gold', sub=3); p.lathe([(0, .02), (.04, 0), (.055, -.1), (.075, -.26), (0, -.26)], 'gold', c=(s * (hw + .08), -.64, zb - .08), n=16)
            for i in range(26): u = (i + .5) / 26; q = cur(u, .0); p.ball((q[0], q[1] - .01, q[2] - .02), .028, 'gold', sub=2)
        # 帷幔
        for i in range(3):
            x0, x1 = -hw - .45 + i * (w + .9) / 3, -hw - .45 + (i + 1) * (w + .9) / 3
            p.sheet(lambda u, v: (x0 + (x1 - x0) * u, -.52 - .05 * math.sin(v * 16) - .06 * math.sin(u * PI), z0 + h + .3 - v * (.12 + .42 * math.sin(u * PI) ** .8)), 26, 22, VELVET2, thick=.03, kind_='soft', grad=.3)
            p.tube([(x0 + (x1 - x0) * u, -.6 - .06 * math.sin(u * PI), z0 + h + .3 - (.13 + .42 * math.sin(u * PI) ** .8)) for u in np.linspace(0, 1, 24)], .024, 'gold', n=8)
        for i in range(4): x = -hw - .45 + i * (w + .9) / 3; p.lathe([(0, .06), (.05, .05), (.04, 0), (.06, -.1), (.08, -.24), (0, -.24)], 'gold', c=(x, -.56, z0 + h + .24), n=14); p.ball((x, -.56, z0 + h + .3), .07, 'gold', sub=3)
    return p

def books(p, x0, x1, z, depth, hmax, g):
    cols = ['a8402f', '2f6a5c', '3b5480', 'd49a3c', '7a4a6c', 'e9dcc0', '8a5a34', '4d7a4a', 'c8674a', '2f3f5c']
    x = x0
    while x < x1 - .05:
        if g.random() < .08 and x < x1 - .3: x += .12; continue
        w = g.uniform(.05, .115); h = hmax * g.uniform(.66, .95); c = hexc(g.choice(cols)); lean = g.uniform(-.02, .02) if g.random() < .85 else .16
        if x + w > x1: break
        y = -depth / 2 + g.uniform(-.03, .03); p.box((x + w / 2, y, z + h / 2), (w * .95, depth * .75, h), c, r=.016, seg=3, rot=(0, lean, 0), kind_='soft', var=.02)
        for q in (.14, .2, .84): p.box((x + w / 2 + lean * (q - .5) * h, y - .004, z + h * q), (w * .97, depth * .755, .011), 'gold', r=.003, rot=(0, lean, 0))
        x += w * 1.02 + (.05 if lean > .1 else 0)

def bookcase(seed=1):
    p = RPart('case'); g = random.Random(seed); W, H = 2.55, 3.92; p.box((0, .14, 2.2), (2.95, .3, 4.5), WALL, r=.01, kind_='plaster')
    p.box((0, .02, 2.1), (W, .1, H), 'inside', r=0); D = .5
    for x in (-W / 2, 0, W / 2):
        p.box((x, -D / 2, 2.02), (.13, D, H), 'wood', r=.03, seg=3); p.box((x, -D - .03, 2.35), (.15, .05, 2.7), 'honey', r=.02); [p.box((x + s * .035, -D - .06, 2.35), (.02, .03, 2.5), 'wood2', r=.006) for s in (-1, 1)]
        p.box((x, -D - .05, 3.74), (.22, .14, .14), 'honey', r=.03); p.box((x, -D - .05, .98), (.22, .14, .16), 'honey', r=.03)
    zs = [.98, 1.62, 2.28, 2.98]
    for z in zs: p.box((0, -D / 2 - .01, z - .035), (W, D + .02, .07), 'honey', r=.02)
    for s in (-1, 1):
        for i, z in enumerate(zs):
            a, b = (-W / 2 + .09, -.09) if s < 0 else (.09, W / 2 - .09); top = (zs + [3.72])[i + 1] - z - .1; kind_ = ((2, 1, 0, 4, 3, 2, 0, 1), (3, 2, 1, 2, 0, 4, 2, 0), (2, 0, 3, 2, 1, 2, 4, 2))[seed % 3][i * 2 + (s > 0)]
            if kind_ == 0: books(p, a, a + .62, z, D, top, g); vase(p, (a + b) / 2 + .34, -.27, z, .9 * top)
            elif kind_ == 1: books(p, a + .5, b, z, D, top, g); globe(p, a + .26, -.27, z, .36 * top)
            elif kind_ == 2: books(p, a, b, z, D, top, g)
            elif kind_ == 3: books(p, a, a + .5, z, D, top, g); cup(p, a + .8, -.3, z, top * .8)
            else: books(p, a, b - .3, z, D, top, g); clockface(p, b - .17, -.3, z, top * .42)
    for s in (-1, 1):
        for j in (0, 1): wood_panel(p, s * (.33 + j * .6), .5, .56, .72, 'wood', y=-D - .02, knob=True)
    p.box((0, -D / 2 - .04, .07), (W + .16, D + .1, .14), 'wood2', r=.03); p.box((0, -D / 2 - .05, .93), (W + .14, D + .14, .09), 'honey', r=.03, seg=3)
    p.box((0, -D / 2 - .04, 3.86), (W + .2, D + .14, .13), 'honey', r=.04, seg=3); p.box((0, -D / 2 - .06, 3.98), (W + .34, D + .22, .1), 'wood', r=.035, seg=3)
    # 顶上弧形山花
    p.sheet(lambda u, v: (lambda a: (a * 1.2, -D + .05, 4.02 + v * .42 * math.sqrt(max(0, 1 - a * a))))((u - .5) * 2), 30, 3, 'wood', thick=.14); p.tube([(1.2 * math.cos(a), -D - .03, 4.02 + .42 * math.sin(a)) for a in np.linspace(0, PI, 26)], .045, 'honey', n=10); p.ball((0, -D - .05, 4.2), .11, 'gold', sub=3); p.torus((0, -D - .05, 4.2), .15, .02, 'gold', rot=(PI / 2, 0, 0))
    return p
def vase(p, x, y, z, h): p.lathe([(0, 0), (.09, 0), (.1, .02), (.15, .3 * h), (.14, .5 * h), (.06, .72 * h), (.055, .84 * h), (.085, .92 * h), (.06, .92 * h), (0, .8 * h)], hexc('e8dcc6'), c=(x, y, z), n=28, kind_='glass'); p.lathe([(.148, .26 * h), (.156, .32 * h), (.15, .38 * h)], hexc('3f7f9c'), c=(x, y, z), n=28, kind_='glass')
def globe(p, x, y, z, r):
    p.cyl((x, y, z), r * .6, .03, 'wood2', bev=.01); p.cyl((x, y, z), .02, r * .5, 'gold', bev=0); p.ball((x, y, z + r * 1.35), r * .86, hexc('5fa3ad'), sub=4, kind_='glass')
    g = random.Random(2); [p.ball((x + r * .55 * math.cos(a), y - r * .55, z + r * 1.35 + r * .5 * math.sin(a * 1.7)), r * g.uniform(.24, .4), hexc('d9c07a'), sub=2, bump=.5, sq=(1, .75, 1)) for a in (0, 1.4, 2.9, 4.4)]; p.torus((x, y, z + r * 1.35), r * .98, .013, 'gold', rot=(PI / 2, .4, 0), n=30, m=6)
def cup(p, x, y, z, h): p.lathe([(0, 0), (.1, 0), (.1, .03), (.03, .08), (.025, .3 * h), (.05, .4 * h), (.13, .6 * h), (.15, h), (.13, h), (.1, .65 * h), (0, .5 * h)], 'gold', c=(x, y, z), n=26); [p.torus((x + s * .15, y, z + h * .78), .065, .013, 'gold', rot=(PI / 2, 0, 0), n=16, m=6) for s in (-1, 1)]
def clockface(p, x, y, z, r):
    p.box((x, y, z + .03), (r * 1.7, .16, .06), 'wood2', r=.015); p.cyl((x, y, z + r + .06), r, .14, 'honey', rot=(PI / 2, 0, 0), n=32, bev=.03); p.cyl((x, y - .08, z + r + .06), r * .8, .02, 'white', rot=(PI / 2, 0, 0), n=32, bev=.005); p.box((x, y - .1, z + r * 1.3 + .06), (.018, .01, r * .6), 'black', r=.003); p.box((x + r * .2, y - .1, z + r + .06), (r * .45, .01, .018), 'black', r=.003); p.torus((x, y - .08, z + r + .06), r * .84, .016, 'gold', rot=(PI / 2, 0, 0), n=30, m=6)

def pilaster():
    p = RPart('pil'); p.box((0, -.05, 2.2), (.44, .3, 4.5), 'wood', r=.03); p.box((0, -.16, .5), (.6, .34, 1.0), 'wood', r=.04, seg=3); p.box((0, -.2, 1.04), (.68, .42, .12), 'honey', r=.04, seg=3); p.box((0, -.2, .08), (.68, .42, .16), 'wood2', r=.04)
    p.cyl((0, -.24, 1.1), .19, 2.75, 'honey', n=28, bev=.02, r2=.17)
    for i in range(12): a = PI + i * PI / 11; p.tube([(.186 * math.cos(a), -.24 + .186 * math.sin(a), 1.32), (.168 * math.cos(a), -.24 + .168 * math.sin(a), 3.62)], .013, 'wood', n=6)
    for z, r in ((1.16, .26), (1.26, .22), (3.7, .22), (3.8, .27)): p.torus((0, -.24, z), r - .05, .055, 'gold' if r > .25 else 'honey', n=28, m=10)
    p.box((0, -.22, 3.98), (.66, .5, .2), 'honey', r=.05, seg=3)
    for s in (-1, 1): p.torus((s * .24, -.44, 3.9), .07, .026, 'gold', rot=(PI / 2, 0, 0), n=18, m=8); p.ball((s * .24, -.44, 3.9), .036, 'gold', sub=2)
    # 壁灯
    p.cyl((0, -.45, 2.42), .1, .04, 'gold', rot=(PI / 2, 0, 0), bev=.012, n=24); p.tube([(0, -.45, 2.4), (0, -.6, 2.28), (0, -.74, 2.34), (0, -.76, 2.46)], .024, 'gold', n=10); p.lathe([(0, 0), (.05, 0), (.075, .03), (.03, .05), (0, .05)], 'gold', c=(0, -.76, 2.45), n=20)
    p.lathe([(.05, 0), (.105, .06), (.14, .16), (.13, .27), (.15, .31), (.13, .31), (.11, .26)], hexc('ffe2a6'), c=(0, -.76, 2.5), n=26, glow=.42, grad=0, kind_='soft'); return p

def lamp(x, y, z, s=1):
    """吊着的铜灯：链子、铜罩、里面发亮。"""
    p = RPart('lamp'); 
    for i in range(16): p.torus((0, 0, 1.0 + i * .13), .042, .013, 'gold', rot=(PI / 2, 0, PI / 2 * (i % 2)), n=14, m=6)
    p.lathe([(0, .98), (.07, .97), (.08, .9), (.05, .86), (.12, .8), (.16, .72), (.14, .68), (.3, .6), (.56, .36), (.68, .12), (.72, .08), (.73, .02), (.68, .0), (.64, .1), (.5, .34), (.26, .54), (0, .6)], 'gold', n=52); p.torus((0, 0, .03), .705, .03, 'gold', n=52, m=8)
    for i in range(20): a = i * PI / 10; p.tube([(r * math.cos(a), r * math.sin(a), h) for r, h in ((.18, .675), (.32, .6), (.57, .365), (.69, .125))], .009, 'gold', n=5)
    p.ball((0, 0, .1), .2, hexc('ffe9b8'), sub=4, glow=1.6, grad=0, kind_='soft'); p.lathe([(.62, .09), (.48, .32), (.25, .52), (0, .57)], hexc('ffd98e'), n=40, glow=.5, grad=0, kind_='soft'); q = RPart('l'); q.put(p, (x, y, z), .3, s); return q

def gramophone():
    p = RPart('gram'); p.box((0, 0, .45), (1.15, .8, .9), 'wood', r=.04, seg=3); p.box((0, 0, .93), (1.28, .92, .08), 'honey', r=.035, seg=3); p.box((0, 0, .04), (1.25, .9, .1), 'wood2', r=.03); [wood_panel(p, s * .27, .48, .5, .66, 'wood', y=-.4, knob=True) for s in (-1, 1)]
    z = .97; p.box((0, 0, z + .13), (.78, .62, .24), 'honey', r=.04, seg=3); p.box((0, 0, z + .03), (.86, .7, .07), 'wood2', r=.025); p.box((0, -.315, z + .14), (.5, .02, .1), 'gold', r=.02); p.cyl((0, 0, z + .25), .29, .025, 'dark', n=48, bev=.006); p.cyl((0, 0, z + .262), .27, .018, 'black', n=48, bev=.004, kind_='glass'); p.cyl((0, 0, z + .28), .09, .006, 'coral2', n=30, bev=0); [p.torus((0, 0, z + .281), r, .003, 'dark', n=48, m=4) for r in (.13, .17, .21, .24)]
    p.tube([(.42, .1, z + .13), (.56, .1, z + .13), (.56, .1, z + .02)], .018, 'gold', n=8); p.ball((.56, .1, z), .035, 'wood2', sub=2)
    N = 9; axis = [(.2, .22, .28), (.24, .28, .52), (.2, .24, .78), (.06, .06, .98), (-.1, -.16, 1.1), (-.2, -.32, 1.16)]; rad = [.035, .045, .075, .14, .30, .47]
    P = [Vector((a, b, z + c)) for a, b, c in axis]
    def horn(u, v):
        t = v * (len(P) - 1); i = min(len(P) - 2, int(t)); k = t - i; c = P[i].lerp(P[i + 1], k); d = (P[min(i + 2, len(P) - 1)] - P[max(0, i - 0)]).normalized(); a = d.cross(Vector((0, 0, 1))).normalized(); b = d.cross(a); r = rad[i] + (rad[i + 1] - rad[i]) * k; w = u * 2 * PI; r *= 1 + .07 * v ** 3 * abs(math.sin(w * N / 2)); return tuple(c + (a * math.cos(w) + b * math.sin(w)) * r)
    p.sheet(horn, 108, 26, 'gold', thick=.018, grad=.1); [p.tube([horn(i / N, v) for v in np.linspace(.3, 1, 14)], .012, 'yellow2', n=6, kind_='metal') for i in range(N)]; p.tube([horn(u, 1) for u in np.linspace(0, 1, 109)], .018, 'gold', n=8)
    p.tube([(.2, .22, z + .27), (.1, .05, z + .36), (.12, -.1, z + .3)], .017, 'gold', n=8); return p

def leafy(kind_=0, seed=3):
    p = RPart('plant'); g = random.Random(seed); p.lathe([(0, 0), (.27, 0), (.3, .03), (.34, .3), (.4, .5), (.44, .53), (.44, .6), (.38, .6), (.36, .52), (0, .5)], hexc('d8795a'), n=36, kind_='stone'); p.lathe([(.37, .4), (.395, .44), (.4, .48)], 'cream', n=36); p.cyl((0, 0, .5), .36, .04, 'brown', n=24, bev=.01)
    n = 24
    for i in range(n):
        a = i * 2.399; t = i / n; L = g.uniform(.75, 1.15) * (1.15 - .35 * t); up = .5 + 1.0 * t; w = .15 * g.uniform(.85, 1.2) * (1.35 if kind_ else 1); c, s = math.cos(a), math.sin(a)
        def f(u, v, L=L, up=up, w=w, c=c, s=s):
            k = u; r = .05 + L * (k - .12 * k * k) * (1 - up * .3); z = .55 + L * up * k * (1.25 - .62 * k * (1.5 - up * .5)); ww = w * math.sin(min(1, .06 + k * 1.02) * PI) ** .7 * (1 + .3 * k); q = (v - .5) * 2; d = -.10 * abs(q) * ww * 3 + .02 * math.sin(k * 22) * abs(q); return (r * c - q * ww * s, r * s + q * ww * c, z - d * .7)
        p.sheet(f, 16, 6, g.choice(('leaf', 'green', 'green2', 'leaf')), thick=.012, grad=.5, var=.12); p.tube([tuple(Vector(f(u, .5)) + Vector((0, 0, .012))) for u in np.linspace(.02, .95, 10)], .011, 'lime', r2=.003, n=5)
    return p

def frame(w, h, c1, c2):
    p = RPart('pic'); [p.box((x, -.05, z), (sx, .1, sz), 'gold', r=.03, seg=3) for x, z, sx, sz in ((0, h / 2, w + .14, .11), (0, -h / 2, w + .14, .11), (-w / 2, 0, .11, h), (w / 2, 0, .11, h))]
    p.box((0, -.02, h * .22), (w, .03, h * .56), hexc(c1), r=0, kind_='soft', grad=.3); p.box((0, -.022, -h * .27), (w, .03, h * .46), hexc(c2), r=0, kind_='soft', grad=.3); [p.ball((x, -.04, z), r, 'leaf', sub=2, sq=(1.4, .15, .8)) for x, z, r in ((-w * .3, -h * .02, w * .18), (w * .28, -h * .04, w * .2))]; p.ball((w * .12, -.04, h * .24), w * .09, 'yellow', sub=2, sq=(1, .2, 1)); return p

def room():
    p = RPart('room'); outside(p); T = 24
    for th, mod in ((0, window()), (-T, bookcase(1)), (T, bookcase(2)), (-2 * T, window()), (2 * T, window()), (-3 * T, bookcase(3)), (3 * T, bookcase(4))): p.put(mod, at(th), math.radians(-th))
    for th in (-60, -36, -12, 12, 36, 60): p.put(pilaster(), at(th, R0 - .02), math.radians(-th))
    # 墙纸花纹
    # 线脚、齿饰、圆顶
    A = 84
    ring(p, -A, A, R0 + .05, 4.28, [(-.1, 0), (.12, .0), (.2, .06), (.2, .16), (.34, .22), (.46, .32), (.46, .42), (-.1, .46)], 'honey', n=90)
    for i in range(-41, 42): th = i * 2; x, y, _ = at(th, R0 - .26); p.box((x, y, 4.38), (.13, .16, .12), 'cream2', r=.02, rot=(0, 0, math.radians(-th)))
    dome = lambda th, k: (lambda r: at(th, r)[:2] + (4.7 + 2.9 * math.sin(k * PI / 2),))(R0 * .985 * math.cos(k * PI / 2 * .8))
    p.sheet(lambda u, v: dome(-A + 2 * A * u, v * .62), 60, 14, hexc('23605f'), thick=.08, grad=.2, kind_='plaster')
    for th in range(-84, 85, 12): p.tube([Vector(dome(th, k)) + Vector((0, -.05, -.06)) for k in np.linspace(0, .62, 14)], .09, 'honey', n=10); p.ball(Vector(dome(th, .02)) + Vector((0, -.1, -.02)), .13, 'gold', sub=3)
    ring(p, -A, A, 5.75, 6.45, [(-.03, 0), (.08, .02), (.08, .12), (-.03, .14)], 'gold', n=70)
    g = random.Random(8)
    for th in range(-78, 79, 12):
        for k, r in ((.14, .085), (.27, .06), (.38, .045)): q = Vector(dome(th + g.uniform(-2.4, 2.4), k)); star4(p, q + Vector((-.07 * math.sin(math.radians(th)), -.09, -.05)), r * 1.5, th)
    # 地板：一圈圈的木地板和地毯边
    g = random.Random(3)
    for i in range(-34, 35):
        y = -9
        while y < 6: L = g.uniform(1.6, 3.2); p.box((i * .3, y + L / 2, -.03), (.292, L * .996, .06), g.choice(('wood', 'wood', 'wood3', 'honey')), r=.012, var=.12); y += L
    p.lathe([(0, .005), (4.6, .005), (4.62, .03), (4.5, .045), (0, .045)], hexc('8c3a34'), c=(0, -1.4, 0), n=80, kind_='soft'); p.lathe([(4.28, .046), (4.36, .054), (4.4, .046)], 'gold', c=(0, -1.4, 0), n=80, kind_='soft'); p.lathe([(3.9, .046), (4.1, .052), (4.2, .046)], hexc('1f6a60'), c=(0, -1.4, 0), n=80, kind_='soft')
    # 摆设
    p.put(gramophone(), (3.95, 3.05, 0), math.radians(-34), 1.28); p.put(leafy(1, 3), (-4.25, 2.9, .0), .4, 1.42); p.put(leafy(0, 9), (5.55, 1.75, .0), .4, 1.45); p.put(leafy(0, 5), (-1.62, 4.72, .0), 1, .74); p.put(leafy(1, 7), (1.66, 4.72, .0), 2, .74)
    # 左边一把皮沙发，靠墙的小圆几上一盏绿罩台灯
    armchair(p, -5.7, 1.55, .95)
    for x, y, z, s in ((-2.75, .9, 3.92, .82), (0, 1.4, 4.25, .82), (2.75, .9, 3.92, .82)): p.put(lamp(x, y, z, s))
    return p
def star4(p, c, r, th):
    bm = bmesh.new(); f = [bm.verts.new((math.sin(i * PI / 4) * (r if i % 2 == 0 else r * .36), 0, math.cos(i * PI / 4) * (r if i % 2 == 0 else r * .36))) for i in range(8)]; t = bm.verts.new((0, -.03, 0)); [bm.faces.new((f[i], f[(i + 1) % 8], t)) for i in range(8)]; p.add(bm, 'gold', mat=Matrix.Translation(c) @ Matrix.Rotation(math.radians(-th), 4, 'Z') @ Matrix.Rotation(-.5, 4, 'X'), glow=.25)
def armchair(p, x, y, s):
    q = RPart('arm'); c = hexc('9a4a34'); q.box((0, 0, .42), (1.3, 1.2, .34), c, r=.12, seg=4, kind_='soft'); q.box((0, -.06, .66), (1.0, 1.0, .24), c, r=.11, seg=4, kind_='soft'); q.box((0, .5, 1.05), (1.35, .3, 1.15), c, r=.14, seg=4, kind_='soft', rot=(-.12, 0, 0))
    for sx in (-1, 1): q.box((sx * .64, -.05, .68), (.26, 1.15, .6), c, r=.12, seg=4, kind_='soft'); q.cyl((sx * .64, -.64, .9), .15, .07, c, rot=(PI / 2, 0, 0), n=26, bev=.03, kind_='soft'); q.cyl((sx * .64, -.69, .9), .04, .03, 'gold', rot=(PI / 2, 0, 0), n=16, bev=.01); [q.cyl((sx * .52, yy, 0), .06, .26, 'wood2', n=12, bev=.02) for yy in (-.5, .5)]
    for i in range(4):
        for j in range(3): q.ball((-.42 + i * .28, .33 + j * .035, .92 + j * .26), .028, 'gold', sub=2)
    p.put(q, (x, y, 0), .75, s)

# —— 筹码：黏土质感的厚筹码，边上嵌色块，中间一片烫字的芯。俯视渲六个面，再把侧边“摊平”渲六条，拼成一张图 ——
CHIPS = [('10', 'f3ead8', '4a7fb5', '2f5d8f'), ('50', 'd8493c', 'f6e8d0', 'a92f27'), ('100', '3a78c2', 'f6e8d0', '24548f'), ('500', '7d4fb0', 'f3c65a', '5a3488'), ('1000', 'eeb02f', '4a2f22', '8a5410'), ('庄', 'f7efdd', 'd9a441', '7a4a1c')]
def wedge(p, a0, a1, r0, r1, z0, z1, col, n=10, bev=.012, **k):
    bm = bmesh.new(); A = np.linspace(a0, a1, n + 1); lo, hi = [], []
    for L, z in ((lo, z0), (hi, z1)): L += [bm.verts.new((r1 * math.cos(a), r1 * math.sin(a), z)) for a in A] + [bm.verts.new((r0 * math.cos(a), r0 * math.sin(a), z)) for a in A[::-1]]
    bm.faces.new(lo[::-1]); top = bm.faces.new(hi); m = len(lo); [bm.faces.new((lo[i], lo[(i + 1) % m], hi[(i + 1) % m], hi[i])) for i in range(m)]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.bevel(bm, geom=[e for e in bm.edges if all(v.co.z > z1 - 1e-4 for v in e.verts)], offset=bev, segments=3, profile=.5, affect='EDGES'); p.add(bm, col, **k)
def lettering(p, text, font, size, z, col, x=0, y=0, h=.05, bold=.012, **k):
    c = bpy.data.curves.new('t', 'FONT'); c.body = text; c.font = bpy.data.fonts.load(font); c.size = size; c.extrude = h; c.bevel_depth = bold; c.bevel_resolution = 2; c.align_x = 'CENTER'; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bm = bmesh.new(); bm.from_mesh(me)
    xs = [v.co.x for v in bm.verts]; ys = [v.co.y for v in bm.verts]; p.add(bm, col, mat=Matrix.Translation((x - (min(xs) + max(xs)) / 2, y - (min(ys) + max(ys)) / 2, z)), grad=0, var=0, **k)
def chip_top(p, i, x, y, fonts):
    t, body, spot, ink = CHIPS[i]; q = RPart('c'); body, spot, ink = hexc(body), hexc(spot), hexc(ink); K = dict(grad=0, var=.02, kind_='soft'); puck = i == 5
    q.lathe([(0, -.1), (1.0, -.1), (1.0, -.04), (.985, -.012), (.955, 0), (.80, 0), (.775, -.016), (.76, -.03), (.735, -.03), (.72, -.012), (.70, 0), (.655, 0), (.635, -.02), (.62, -.045), (0, -.045)], body, n=128, **K)
    if not puck:
        for j in range(6): a = j * PI / 3 + .26; wedge(q, a - .17, a + .17, .765, .995, -.05, .012, spot, **K); wedge(q, a - .035, a + .035, .80, .96, 0, .024, body, n=4, **K)
        for j in range(6): a = j * PI / 3 + .26 + PI / 6; q.ball((.878 * math.cos(a), .878 * math.sin(a), -.004), .042, spot, sub=3, sq=(1, 1, .5), **K)
    q.torus((0, 0, -.022), .748, .013, 'gold', n=96, m=8, grad=0, var=0); q.torus((0, 0, -.035), .60, .016, 'gold', n=96, m=8, grad=0, var=0)
    q.lathe([(0, -.03), (.575, -.03), (.59, -.04)], hexc('fbf3e0') if i != 4 else hexc('fff0bd'), n=96, **K)
    if puck: lettering(q, t, fonts[1], .86, -.02, ink, h=.02, kind_='soft')
    else: lettering(q, t, fonts[0], {2: .80, 3: .58, 4: .45}[len(t)], -.02, ink, h=.02, kind_='soft'); [q.box((s * .0, s * .45, -.02), (.2, .022, .02), ink, r=.006, **K) for s in (-1, 1)]
    p.put(q, (x, y, 0))
def chip_side(p, i, z, L=2 * PI, H=.30):
    t, body, spot, ink = CHIPS[i]; body, spot = hexc(body), hexc(spot); K = dict(grad=0, var=.02, kind_='soft'); q = RPart('s')
    q.box((L / 2, .1, 0), (L + 1, .2, H), body, r=.045, seg=4, **K)
    if i < 5:
        for j in range(-1, 7): a = j * PI / 3 + .26; q.box((a, .09, 0), (.34, .2, H), spot, r=.04, seg=4, **K); q.box((a, .085, 0), (.07, .2, H * .98), body, r=.02, **K)
        for j in range(-1, 7):
            for d in np.linspace(.27, PI / 3 - .27, 8): q.box((j * PI / 3 + .26 + d, .0, 0), (.03, .03, H * .62), body, r=.012, **K)
    else: q.box((L / 2, .085, 0), (L + 1, .2, .07), 'gold', r=.02, grad=0, var=0)
    p.put(q, (0, 0, z))
def chips(out, fonts):
    a = RPart('tops'); [chip_top(a, i, (i % 3) * 2.1 - 2.1, 1.05 - (i // 3) * 2.1, fonts) for i in range(6)]; soft = dict(sky=('ffffff', 'e8e2dc'), sky_power=.62, samples=96, sun=((-.8, .9, 6), 1.35, 'fff4e2', .5))
    shoot([a], out + '/tops.png', cam=(0, 0, 200), look=(0, 0, 0), fov=math.degrees(2 * math.atan(3.15 / 200)), size=(1536, 1024), transparent=True, **soft)
    b = RPart('sides'); [chip_side(b, i, (2.5 - i) * .4) for i in range(6)]; soft['sun'] = ((PI - .5, -6, 1.5), 1.35, 'fff4e2', .5)
    shoot([b], out + '/sides.png', cam=(PI, -400, 0), look=(PI, 0, 0), fov=math.degrees(2 * math.atan(PI / 400)), size=(1536, int(1536 * 2.4 / (2 * PI))), transparent=True, **soft)

if __name__ == '__main__':
    a = sys.argv[sys.argv.index('--') + 1:]
    if a[0] == 'bg':
        k = float(a[2]) if len(a) > 2 else 1; n = int(a[3]) if len(a) > 3 else 160
        warm = 'ffc078'; lamps = [((x, y, z), 95, warm, .22) for x, y, z in ((-2.75, .9, 3.85), (0, 1.4, 4.15), (2.75, .9, 3.85))] + [((0, 4.6, 2.9), 70, 'ff9a62', .5), ((-4.6, 2.9, 2.8), 60, 'ffa070', .5), ((4.6, 2.9, 2.8), 45, 'ffa070', .5), ((0, -4, 3.4), 120, 'ffdcb0', 1.6)]
        for th in (-36, -12, 12, 36): x, y, _ = at(th, R0 - .95); lamps.append(((x, y, 2.62), 9, warm, .12))
        shoot([room()], a[1], cam=(0, -8.2, 2.05), look=(0, 0, 2.52), fov=64, size=(int(1800 * k), int(720 * k)), sun=((-5, -7, 6), 1.5, 'ffdcb4', .25), lamps=lamps, sky=('8f86b8', 'f2c79c'), sky_power=.42, glow=2.0, samples=n)
    if a[0] == 'chips': chips(a[1], a[2:4])
