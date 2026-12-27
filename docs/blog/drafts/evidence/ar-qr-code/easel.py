# Hero: a small beech tabletop easel with a blank card on it. Mesh and materials from numbers only.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/ar-qr-code/easel.py -- <out.png> 2560 <samples>
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import sys

import bpy
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
TURN = math.radians(24)          # the other way from the oak frame of the previous guide
LEAN = math.radians(13)          # the easel leans back
OPEN = math.radians(31)          # between the front of the easel and its back leg
CELL = .062                      # wireframe cell
STEPS = 4

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def fillet(points, steps):
    """A closed outline [(x, y, radius)] with round corners: positions, normals and segment ids."""
    out = []
    n = len(points)
    area = sum(points[i][0] * points[(i + 1) % n][1] - points[(i + 1) % n][0] * points[i][1] for i in range(n))
    turn = 1 if area > 0 else -1
    for i, (x, y, r) in enumerate(points):
        p = Vector((x, y))
        a = (Vector(points[i - 1][:2]) - p).normalized()
        b = (Vector(points[(i + 1) % n][:2]) - p).normalized()
        na, nb = Vector((-a.y, a.x)) * turn, Vector((b.y, -b.x)) * turn   # outward, before and after
        half = a.angle(b) / 2
        convex = (a.x * b.y - a.y * b.x) * turn < 0
        centre = p + (a + b).normalized() * (r / math.sin(half))
        for k in range(steps + 1):
            normal = na.lerp(nb, k / steps).normalized() if na.angle(nb) < 3 else na
            out.append((centre + normal * (r if convex else -r), normal))
    return out


X = Vector((1, 0, 0))
S_DIR = Vector((0, math.sin(LEAN), math.cos(LEAN)))    # up along the leaning front
D_DIR = Vector((0, math.cos(LEAN), -math.sin(LEAN)))   # from the front to the back
FLOOR = (Vector((0, 0, 0)), Vector((0, 0, 1)))
faces = []   # corners, normals, grid, cell, wood coordinates, material


def beam(start, end, e1, e2, section, slot, cuts=(None, None), cell=CELL, is_even=False):
    """A stick from start to end. The section is an outline in (e1, e2); cuts are planes for its ends."""
    axis = (end - start).normalized()
    ring = fillet(section, STEPS)
    pts, marked = [], []
    for i in range(len(ring)):
        (p, a), (q, b) = ring[i], ring[(i + 1) % len(ring)]
        size = (q - p).length
        n = max(1, round(size / cell))
        if is_even and size > .03:
            n = max(2, 2 * round(size / cell / 2))
        pts += [(p.lerp(q, k / n), a.lerp(b, k / n).normalized()) for k in range(n)]
        marked += [k > 0 or i % (STEPS + 1) == STEPS // 2 for k in range(n)]
    n = len(pts)
    run = [0]
    for i in range(n):
        run.append(run[-1] + (pts[(i + 1) % n][0] - pts[i][0]).length)
    marks = []
    for i in range(n):
        if marked[i] and (not marks or run[i] - marks[-1] > .016):
            marks.append(run[i])
    loop = [marks[-1] - run[-1]] + marks + [marks[0] + run[-1]]
    lines = []
    for i in range(n):
        m = (run[i] + run[i + 1]) / 2
        j = max(k for k in range(len(loop) - 1) if loop[k] <= m)
        size = loop[j + 1] - loop[j]
        lines.append((j + (run[i] - loop[j]) / size, j + (run[i + 1] - loop[j]) / size, size))
    along = 2 * max(1, round((end - start).length / cell / 2))
    seed = 7.3 * len(faces) % 61
    ends = [c or (at, axis) for c, at in zip(cuts, (start, end))]

    def corner(i, c):
        p, nn = pts[i % n]
        base = start + e1 * p.x + e2 * p.y
        lam = [(at - base).dot(normal) / axis.dot(normal) for at, normal in ends]
        l = lam[0] + (lam[1] - lam[0]) * c / along
        return base + axis * l, (e1 * nn.x + e2 * nn.y).normalized(), (l + seed, p.x + seed, p.y)

    size = (end - start).length / along
    for i in range(n):
        for c in range(along):
            q = [corner(i, c), corner(i, c + 1), corner(i + 1, c + 1), corner(i + 1, c)]
            g0, g1, tall = lines[i]
            faces.append(([v[0] for v in q], [v[1] for v in q], [(c, g0), (c + 1, g0), (c + 1, g1), (c, g1)], (size, tall), [v[2] for v in q], slot))
    for c, sign in ((0, -1), (along, 1)):
        q = [corner(i, c) for i in range(n)]
        normal = ends[0 if c == 0 else 1][1].normalized()
        normal = normal if normal.dot(axis) * sign > 0 else -normal
        faces.append(([v[0] for v in q], [normal] * n, [(.5, .5)] * n, (9, 9), [v[2] for v in q], slot))


def bar(w, t, r=.009):
    return [(-w / 2, 0, r), (w / 2, 0, r), (w / 2, t, r), (-w / 2, t, r)]


WOOD, CARD = 0, 1
THICK = .062
# two front legs that close towards the top
for side in (-1, 1):
    low, high = X * side * .60, X * side * .135 + S_DIR * 2.12
    axis = (high - low).normalized()
    beam(low, high, axis.cross(D_DIR).normalized() * -1, D_DIR, bar(.100, THICK), WOOD, cuts=(FLOOR, None))
# the cross bar near the top, let in between the legs, and the shelf with a lip that holds the card
edge = lambda s: .60 - .465 * s / 2.12 - .040
beam(X * -edge(1.88) + S_DIR * 1.88, X * edge(1.88) + S_DIR * 1.88, S_DIR, D_DIR, [(-.045, .008, .008), (.045, .008, .008), (.045, .054, .008), (-.045, .054, .008)], WOOD)
SHELF = .56
beam(X * -.80 + S_DIR * SHELF, X * .80 + S_DIR * SHELF, S_DIR, D_DIR, [(0, 0, .006), (0, -.150, .012), (.092, -.150, .010), (.092, -.118, .010), (.052, -.112, .006), (.052, 0, .006)], WOOD)
# the back leg, hinged behind the cross bar, cut flush at the top and level at the foot
tilt = OPEN - LEAN
hinge = S_DIR * 1.93 + D_DIR * THICK
run_ = Vector((0, math.sin(tilt), -math.cos(tilt)))
into = Vector((0, -math.cos(tilt), -math.sin(tilt)))
beam(hinge, hinge + run_ * (hinge.z / math.cos(tilt)), X, into, bar(.10, .052), WOOD, cuts=((S_DIR + D_DIR * THICK, D_DIR), FLOOR), is_even=True)
# the card, blank, standing on the shelf against the legs
WIDE, TALL, SHEET = 1.52, 1.07, .020
beam(X * -WIDE / 2 + S_DIR * (SHELF + .053), X * WIDE / 2 + S_DIR * (SHELF + .053), S_DIR, D_DIR, [(0, -SHEET, .004), (TALL, -SHEET, .004), (TALL, -.001, .004), (0, -.001, .004)], CARD, cell=.076)

mid = (min(p.y for f in faces for p in f[0]) + max(p.y for f in faces for p in f[0])) / 2


def build(name, chosen, mats):
    verts, index, polys, normals, slots = [], {}, [], [], []
    loops = {'grid': [], 'cell': [], 'wood': []}
    for corners, nn, grid, cell, wood, slot in chosen:
        flat = Vector()
        for i in range(len(corners)):
            flat += corners[i].cross(corners[(i + 1) % len(corners)])
        order = range(len(corners)) if flat.dot(sum(nn, Vector())) > 0 else reversed(range(len(corners)))
        poly = []
        for i in order:
            p = corners[i] - Vector((0, mid, 0))
            key = tuple(round(v, 6) for v in p) + (slot,)
            if key not in index:
                index[key] = len(verts)
                verts.append(p)
            poly.append(index[key])
            normals.append(nn[i])
            loops['grid'].append(grid[i])
            loops['cell'].append(cell)
            loops['wood'].append(wood[i])
        polys.append(poly)
        slots.append(slot)
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], polys)
    for layer in ('grid', 'cell'):
        uv = me.uv_layers.new(name=layer)
        for i, c in enumerate(loops[layer]):
            uv.data[i].uv = c
    solid = me.attributes.new('wood', 'FLOAT_VECTOR', 'CORNER')
    for i, c in enumerate(loops['wood']):
        solid.data[i].vector = c
    for m in mats:
        me.materials.append(m)
    for p, slot in zip(me.polygons, slots):
        p.use_smooth = True
        p.material_index = slot
    me.normals_split_custom_set(normals)
    ob = bpy.data.objects.new(name, me)
    ob.rotation_euler.z = TURN
    sc.collection.objects.link(ob)
    return ob


class G:
    """Small helper to wire shader nodes."""

    def __init__(s, name):
        s.m = bpy.data.materials.new(name)
        s.m.use_nodes = True
        s.t = s.m.node_tree
        s.b = s.t.nodes['Principled BSDF']

    def n(s, t, **k):
        x = s.t.nodes.new(t)
        for i, v in k.items():
            setattr(x, i, v)
        return x

    def l(s, o, i):
        s.t.links.new(o, i)

    def mth(s, op, *v):
        x = s.n('ShaderNodeMath', operation=op)
        for i, q in enumerate(v):
            if isinstance(q, (int, float)):
                x.inputs[i].default_value = q
            else:
                s.l(q, x.inputs[i])
        return x.outputs[0]


# steamed beech: pale and even, faint growth lines along each stick and its short brown flecks
g = G('beech')
grain = g.n('ShaderNodeAttribute', attribute_name='wood').outputs['Vector']


def noise(scale, size, detail=3, rough=.5):
    m = g.n('ShaderNodeMapping')
    m.inputs['Scale'].default_value = scale
    g.l(grain, m.inputs[0])
    x = g.n('ShaderNodeTexNoise')
    x.inputs['Scale'].default_value = size
    x.inputs['Detail'].default_value = detail
    x.inputs['Roughness'].default_value = rough
    g.l(m.outputs[0], x.inputs['Vector'])
    return x.outputs[0]


def ramp(value, stops):
    x = g.n('ShaderNodeValToRGB')
    g.l(value, x.inputs[0])
    e = x.color_ramp.elements
    e[0].position, e[0].color = stops[0][0], (*stops[0][1], 1)
    e[1].position, e[1].color = stops[-1][0], (*stops[-1][1], 1)
    for p, c in stops[1:-1]:
        e.new(p).color = (*c, 1)
    return x.outputs[0]


part = g.n('ShaderNodeSeparateXYZ')
g.l(grain, part.inputs[0])
wave = g.mth('MULTIPLY', noise((.8, 3, 3), 1.4), .16)
year = g.mth('FRACT', g.mth('MULTIPLY', g.mth('ADD', g.mth('ADD', part.outputs[1], g.mth('MULTIPLY', part.outputs[2], .6)), wave), 42))
fibre = noise((3, 90, 90), 1.6, 4, .6)
tone = noise((.9, 6, 6), 1.2, 2)
flat = g.mth('ADD', g.mth('ADD', g.mth('MULTIPLY', g.mth('POWER', year, 4), .16), g.mth('MULTIPLY', fibre, .42)), g.mth('MULTIPLY', tone, .42))
wood = ramp(flat, [(.26, (.640, .440, .290)), (.46, (.560, .365, .228)), (.70, (.430, .255, .145))])
fleck = g.mth('MULTIPLY', g.mth('GREATER_THAN', noise((13, 120, 120), 1.1, 1), .665), .55)
mix = g.n('ShaderNodeMix', data_type='RGBA')
g.l(fleck, mix.inputs['Factor'])
g.l(wood, mix.inputs[6])
mix.inputs[7].default_value = (.190, .085, .036, 1)
g.l(mix.outputs[2], g.b.inputs['Base Color'])
g.b.inputs['Roughness'].default_value = .46
g.b.inputs['Coat Weight'].default_value = .16
g.b.inputs['Coat Roughness'].default_value = .22
bump = g.n('ShaderNodeBump')
bump.inputs['Strength'].default_value = .10
bump.inputs['Distance'].default_value = .004
g.l(fibre, bump.inputs['Height'])
g.l(bump.outputs[0], g.b.inputs['Normal'])
beech = g.m

g = G('card')
g.b.inputs['Base Color'].default_value = (.80, .765, .70, 1)
g.b.inputs['Roughness'].default_value = .92
g.b.inputs['Specular IOR Level'].default_value = .18
card = g.m

g = G('clay')
g.b.inputs['Base Color'].default_value = (.105, .107, .112, 1)
g.b.inputs['Roughness'].default_value = .6
su, sz = g.n('ShaderNodeSeparateXYZ'), g.n('ShaderNodeSeparateXYZ')
g.l(g.n('ShaderNodeUVMap', uv_map='grid').outputs[0], su.inputs[0])
g.l(g.n('ShaderNodeUVMap', uv_map='cell').outputs[0], sz.inputs[0])


def line(i, w):
    d = g.mth('ABSOLUTE', g.mth('SUBTRACT', g.mth('FRACT', g.mth('ADD', su.outputs[i], .5)), .5))
    return g.mth('LESS_THAN', g.mth('MULTIPLY', d, sz.outputs[i]), w)


white = g.n('ShaderNodeBsdfPrincipled')
white.inputs['Base Color'].default_value = (.8, .8, .8, 1)
white.inputs['Roughness'].default_value = .6
white.inputs['Emission Color'].default_value = (1, 1, 1, 1)
white.inputs['Emission Strength'].default_value = .12
mx = g.n('ShaderNodeMixShader')
g.l(g.mth('MAXIMUM', line(0, .0013), line(1, .0013)), mx.inputs[0])
g.l(g.b.outputs[0], mx.inputs[1])
g.l(white.outputs[0], mx.inputs[2])
g.l(mx.outputs[0], g.t.nodes['Material Output'].inputs[0])
clay = g.m

left = build('finished half', [f for f in faces if sum(p.x for p in f[0]) / len(f[0]) < 0], [beech, card])
right = build('clay half', [f for f in faces if sum(p.x for p in f[0]) / len(f[0]) >= 0], [clay, clay])
only_left, only_right = bpy.data.collections.new('finished'), bpy.data.collections.new('clay')
only_left.objects.link(left)
only_right.objects.link(right)
both = bpy.data.collections.new('easel')   # the key light is kept off the backdrop, where it would glare
both.objects.link(left)
both.objects.link(right)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under rail and strut
g = G('stage')
b = g.b
b.inputs['Base Color'].default_value = (.022, .022, .024, 1)
b.inputs['Roughness'].default_value = .27
b.inputs['Specular IOR Level'].default_value = .45
m1, m2 = g.n('ShaderNodeMapping'), g.n('ShaderNodeMapping')
m1.inputs['Location'].default_value = (-.5, -.30, 0)
m2.inputs['Scale'].default_value = (1.5, 1.5, 0)
grad = g.n('ShaderNodeTexGradient', gradient_type='SPHERICAL')
g.l(g.n('ShaderNodeTexCoord').outputs['Window'], m1.inputs[0])
g.l(m1.outputs[0], m2.inputs[0])
g.l(m2.outputs[0], grad.inputs[0])
local = g.n('ShaderNodeMapping')
local.inputs['Rotation'].default_value = (0, 0, -TURN)
g.l(g.n('ShaderNodeNewGeometry').outputs['Position'], local.inputs[0])
at_ = g.n('ShaderNodeSeparateXYZ')
g.l(local.outputs[0], at_.inputs[0])


def spot(x0, y0, hx, hy, rad, amount):
    dx = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[0], x0)), hx), 0)
    dy = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[1], y0)), hy), 0)
    r2 = g.mth('ADD', g.mth('MULTIPLY', dx, dx), g.mth('MULTIPLY', dy, dy))
    return g.mth('SUBTRACT', 1, g.mth('MULTIPLY', amount, g.mth('EXPONENT', g.mth('MULTIPLY', r2, -1 / rad ** 2))))


feet = [(-.60, .03 - mid), (.60, .03 - mid), (0, max(p.y for f in faces for p in f[0]) - .03 - mid)]
contact = spot(0, 0, .45, .25, .55, .5)
for x, y in feet:
    contact = g.mth('MULTIPLY', contact, spot(x, y, .04, .02, .075, .85))
em = g.mth('MULTIPLY', g.mth('MULTIPLY', g.mth('MULTIPLY', g.mth('POWER', grad.outputs[1], 1.7), .165), g.n('ShaderNodeLightPath').outputs['Is Camera Ray']), contact)
b.inputs['Emission Color'].default_value = (.95, .97, 1, 1)
g.l(em, b.inputs['Emission Strength'])
bend = [(-9, 0)] + [(5 + 3 * math.sin(t * math.pi / 40), 3 - 3 * math.cos(t * math.pi / 40)) for t in range(21)] + [(8, 14)]
me = bpy.data.meshes.new('stage')
me.from_pydata([(x, y, z) for y, z in bend for x in (-20, 20)], [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(bend) - 1)])
me.materials.append(g.m)
for p in me.polygons:
    p.use_smooth = True
sc.collection.objects.link(bpy.data.objects.new('stage', me))


def aim(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()


cam = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
cam.data.lens = 85
sc.collection.objects.link(cam)
sc.camera = cam
up, far, look = math.radians(4.5), 11.2, Vector((.03, 0, 1.0))
cam.location = look + Vector((0, -math.cos(up), math.sin(up))) * far
aim(cam, look)


def area(at_, size, power, target=(0, 0, 1), tall=None, only=None):
    light = bpy.data.lights.new('light', 'AREA')
    light.shape = 'RECTANGLE'
    light.size, light.size_y, light.energy = size, tall or size, power
    ob = bpy.data.objects.new('light', light)
    sc.collection.objects.link(ob)
    ob.location = at_
    aim(ob, target)
    ob.visible_camera = False
    if only:
        ob.light_linking.receiver_collection = only


area((-3.8, -4.2, 4.2), 2.0, 390, only=both)                          # key, upper left
area((-1.6, -5.0, .5), 1.6, 30, target=(0, 0, .5), tall=.5, only=only_left)   # low card for the legs
area((4.2, -3.8, 2.4), 2.4, 120, only=only_right)          # fill on the clay
area((3.0, 3.0, 2.6), .7, 420, tall=2.8, only=only_right)  # rims from behind
area((-3.0, 3.0, 2.6), .7, 90, tall=2.8, only=only_left)
world = bpy.data.worlds.new('world')
sc.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = .006
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for device in prefs.devices:
    device.use = device.type == 'METAL'
sc.cycles.device = 'GPU'
sc.cycles.samples = int(ARGS[2])
sc.cycles.use_denoising = True
sc.cycles.denoiser = 'OPENIMAGEDENOISE'
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.resolution_x = int(ARGS[1])
sc.render.resolution_y = int(ARGS[1]) * 9 // 16
sc.render.image_settings.color_depth = '16'
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
