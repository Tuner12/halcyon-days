"""把 lib.py 的零件渲成图：各屋的背景、牌面插画、图标都用这一套打光，整站才像一家。
    from shot import *
    p = RPart('room'); p.box(...); shoot([p], 'out.png', cam=(0, -6, 2.4), look=(0, 0, 1.2), fov=40, size=(1585, 992), sun=(...), lamps=[((x, y, z), 功率, '颜色', 半径)], sky=('浅', '深'), glow=2.0)
RPart 和 Part 一样用，只是记住每个面的颜色名，按名字给木纹、石头、布、金属、玻璃的质感；glow=1 的面自己发光。transparent=True 出带透明底的图。"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
KIND = dict(wood='wood', honey='wood', brown='wood', inside='wood', stone='stone', grey='stone', sand='stone', gold='metal', iron='metal', glass='glass', water='glass', leaf='leaf', green='leaf', lime='leaf', cream='plaster', white='plaster')
def kind(col): 
    if not isinstance(col, str): return 'soft'
    return next((v for k, v in KIND.items() if col.startswith(k)), 'soft')
class RPart(Part):
    def __init__(s, n): super().__init__(n); s.M = []
    def add(s, bm, col, mat=None, kind_=None, **k): n = len(s.F); super().add(bm, col, mat=mat, **k); s.M += [kind_ or kind(col)] * (len(s.F) - n); return s
    def put(s, o, *a, **k): super().put(o, *a, **k); s.M += getattr(o, 'M', ['soft'] * len(o.F)); return s
def material(name, glow):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = next(n for n in N if n.type == 'BSDF_PRINCIPLED')
    at = N.new('ShaderNodeAttribute'); at.attribute_name = 'Col'; em = N.new('ShaderNodeAttribute'); em.attribute_name = 'Glow'; tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); L.new(tc.outputs['Object'], mp.inputs['Vector']); nz = N.new('ShaderNodeTexNoise'); L.new(mp.outputs[0], nz.inputs['Vector'])
    sc, stretch, amt, rough, bump, sss, metal = dict(wood=(5, (1, 1, .12), .34, .55, .12, 0, 0), stone=(4, (1, 1, 1), .22, .85, .3, 0, 0), plaster=(7, (1, 1, 1), .07, .9, .10, .05, 0), metal=(3, (1, 1, 1), .06, .28, .02, 0, .85), glass=(2, (1, 1, 1), .05, .08, 0, .2, 0), leaf=(6, (1, 1, 1), .18, .6, .06, .15, 0)).get(name, (4, (1, 1, 1), .08, .65, .03, .12, 0))
    mp.inputs['Scale'].default_value = stretch; nz.inputs['Scale'].default_value = sc; nz.inputs['Detail'].default_value = 5
    rp = N.new('ShaderNodeMapRange'); rp.inputs['From Min'].default_value = .3; rp.inputs['From Max'].default_value = .7; rp.inputs['To Min'].default_value = 1 - amt; rp.inputs['To Max'].default_value = 1 + amt * .5; L.new(nz.outputs[0], rp.inputs['Value'])
    mul = N.new('ShaderNodeVectorMath'); mul.operation = 'SCALE'; L.new(at.outputs['Color'], mul.inputs[0]); L.new(rp.outputs[0], mul.inputs['Scale']); L.new(mul.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if 'Subsurface Weight' in b.inputs: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.12, .07, .05)
    if bump: bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .03; L.new(nz.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    L.new(mul.outputs[0], b.inputs['Emission Color']); ml = N.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = glow; L.new(em.outputs['Fac'], ml.inputs[0]); L.new(ml.outputs[0], b.inputs['Emission Strength']); return m
def shoot(parts, out, cam=(0, -6, 2.4), look=(0, 0, 1.2), fov=40, size=(1585, 992), sun=((-4, -5, 7), 3.2, 'ffe6bd', .12), lamps=(), sky=('bfe3f2', 'f6dfc0'), sky_power=.55, glow=2.0, samples=96, transparent=False, smooth=True, dof=None, exposure=0, hook=None):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; mats = {}
    for p in parts:
        kinds = getattr(p, 'M', ['soft'] * len(p.F)); used = sorted(set(kinds)); me = bpy.data.meshes.new(p.name); me.from_pydata([v[:] for v in p.V], [], p.F); me.update(); c = me.attributes.new('Col', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.c_[np.array(p.K, 'f4'), np.ones(len(p.V), 'f4')].ravel()); g = me.attributes.new('Glow', 'FLOAT', 'POINT'); g.data.foreach_set('value', np.array(p.E, 'f4'))
        for k in used: me.materials.append(mats.setdefault(k, material(k, glow)))
        me.polygons.foreach_set('material_index', [used.index(k) for k in kinds]); me.polygons.foreach_set('use_smooth', [smooth] * len(p.F)); o = bpy.data.objects.new(p.name, me); sc.collection.objects.link(o)
        if smooth: 
            with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o], selected_editable_objects=[o]): bpy.ops.object.shade_smooth_by_angle(angle=math.radians(42))
    if hook: hook(sc)   # 各屋想加自己的细节（额外属性、灯、修改器）就在这里动手
    def light(kind, loc, power, col, size): d = bpy.data.lights.new('l', kind); d.energy = power; d.color = hexc(col); (setattr(d, 'angle', size) if kind == 'SUN' else setattr(d, 'shadow_soft_size', size)); o = bpy.data.objects.new('l', d); o.location = loc; sc.collection.objects.link(o); return o
    if sun: o = light('SUN', *sun); o.rotation_euler = (Vector(look) - Vector(sun[0])).to_track_quat('-Z', 'Y').to_euler()
    for l in lamps: light('POINT', *l)
    w = sc.world = bpy.data.worlds.new('w'); w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = next(n for n in N if n.type == 'BACKGROUND'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); rm = N.new('ShaderNodeValToRGB'); L.new(tc.outputs['Generated'], sp.inputs[0]); mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -.4; mr.inputs['From Max'].default_value = .8; L.new(sp.outputs['Z'], mr.inputs['Value']); L.new(mr.outputs[0], rm.inputs[0]); rm.color_ramp.elements[0].color = (*hexc(sky[1]), 1); rm.color_ramp.elements[1].color = (*hexc(sky[0]), 1); L.new(rm.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = sky_power
    cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); co.location = cam; co.rotation_euler = (Vector(look) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler(); cd.angle = math.radians(fov); sc.collection.objects.link(co); sc.camera = co
    if dof: cd.dof.use_dof = True; cd.dof.focus_distance = dof[0]; cd.dof.aperture_fstop = dof[1]
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = samples; cy.use_denoising = True; cy.max_bounces = 5
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d, 'use', True) for d in pr.devices]; cy.device = 'GPU'
    except Exception as e: print('用 CPU 渲', e)
    r = sc.render; r.resolution_x, r.resolution_y = size; r.film_transparent = transparent; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA' if transparent else 'RGB'; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = exposure; r.filepath = os.path.abspath(out); bpy.ops.render.render(write_still=True); print('渲好', out)
