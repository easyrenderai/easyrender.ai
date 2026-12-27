# Hero: a stone garden lantern (ishidoro). Mesh and materials from numbers only.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/lidar-vs-photo/stone_lantern.py -- <out.png> 2560 <samples>
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import sys

import bpy
from mathutils import Vector, noise

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
TURN = math.radians(11)          # a corner looks to the front, so each half shows one face and its opening
CELL = .046
WIRE = .00105
STEP = .008                      # length of a mesh step along a profile
SIDES = 240                      # mesh steps round a part

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
faces = {'left': [], 'right': []}   # corners, grid, cell


def add(corners, grid, cell):
    x = sum(p.x for p in corners) / len(corners)
    faces['left' if x < 0 else 'right'].append((corners, grid, cell))


def smooth(a, b, x):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def rough(p):
    """Hand-cut and weathered: the granite half is slightly uneven, and exact again where it meets the clay."""
    amount = smooth(0, .03, -p.x)
    if amount == 0:
        return p
    slow = noise.noise_vector(p * 7 + Vector((3, 1, 8))) * .0032
    quick = noise.noise_vector(p * 34) * .0017
    return p + (slow + quick) * amount


def hexagon(th, power=26):
    """1 in the middle of a flat side, 1.13 on a rounded corner; one corner looks to the front."""
    total = sum(max(0, math.cos(th + math.pi / 2 - (k + .5) * math.pi / 3)) ** power for k in range(6))
    return total ** (-1 / power)


def corner(th):
    """0 in the middle of a side, 1 on a corner."""
    return max(0, hexagon(th) - 1) / (hexagon(-math.pi / 2) - 1)


def outline(points):
    """A profile with its corners rounded: points are (radius, height, rounding, how hexagonal, lift of the corners)."""
    out = []
    for i, (r, z, soft, six, lift) in enumerate(points):
        here = Vector((r, z))
        if soft and 0 < i < len(points) - 1:
            a, b = Vector(points[i - 1][:2]) - here, Vector(points[i + 1][:2]) - here
            cut = min(soft, a.length * .48, b.length * .48)
            start, end = here + a.normalized() * cut, here + b.normalized() * cut
            for k in range(6):
                t = k / 5
                p = start * (1 - t) ** 2 + here * 2 * t * (1 - t) + end * t * t
                out.append((p.x, p.y, six, lift))
        else:
            out.append((r, z, six, lift))
    fine = [out[0]]
    for a, b in zip(out, out[1:]):
        n = max(1, math.ceil(math.hypot(b[0] - a[0], b[1] - a[1]) / STEP))
        fine += [tuple(a[j] + (b[j] - a[j]) * k / n for j in range(4)) for k in range(1, n + 1)]
    return fine


def stone(points, lines=24):
    """A part turned or cut round the upright axis, closed at both ends."""
    prof = outline(points)
    run = [0]
    for a, b in zip(prof, prof[1:]):
        run.append(run[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    rings = max(1, round(run[-1] / CELL))
    table = []
    for r, z, six, lift in prof:
        row = []
        for j in range(SIDES):
            th = -math.pi / 2 + 2 * math.pi * j / SIDES
            shape = 1 + (hexagon(th) - 1) * six
            up = lift * corner(th) ** 1.7
            row.append(rough(Vector((r * shape * math.cos(th), r * shape * math.sin(th), z + up))))
        table.append(row + row[:1])
    for i in range(len(prof) - 1):
        wide = math.pi * (prof[i][0] + prof[i + 1][0]) / lines
        for j in range(SIDES):
            ring = ((i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j))
            add([table[a][b] for a, b in ring], [(run[a] / run[-1] * rings, b * lines / SIDES) for a, b in ring], (run[-1] / rings, wide))


# the foot: a six-sided slab and a rounded collar under the post
stone([(.001, 0, 0, 1, 0), (.350, 0, .008, 1, 0), (.350, .105, .022, 1, 0), (.285, .118, .012, 1, 0), (.001, .118, 0, 1, 0)], 30)
stone([(.001, .112, 0, 0, 0), (.262, .112, .006, 0, 0), (.262, .135, .02, 0, 0), (.225, .180, .05, 0, 0), (.150, .205, .02, 0, 0), (.001, .205, 0, 0, 0)])
# the post, with a ring at the foot, in the middle and at the top
stone([(.001, .20, 0, 0, 0), (.128, .20, .006, 0, 0), (.128, .235, .012, 0, 0), (.108, .243, .008, 0, 0), (.101, .440, .01, 0, 0), (.119, .448, .010, 0, 0),
       (.119, .482, .010, 0, 0), (.101, .490, .01, 0, 0), (.108, .690, .008, 0, 0), (.128, .698, .012, 0, 0), (.128, .735, .006, 0, 0), (.001, .735, 0, 0, 0)], 16)
# the platform: a flared bowl that turns from round to six-sided
stone([(.001, .73, 0, 0, 0), (.125, .73, .006, 0, 0), (.165, .758, .04, .15, 0), (.245, .800, .03, .9, 0), (.272, .812, .010, 1, 0), (.272, .872, .014, 1, 0),
       (.212, .880, .006, 1, 0), (.212, .902, .010, 1, 0), (.001, .902, 0, 1, 0)], 30)
# the roof: a slab with upturned corners, hollow curve to the neck
stone([(.001, 1.128, 0, 1, 0), (.205, 1.128, .008, 1, 0), (.225, 1.150, .012, 1, .004), (.372, 1.166, .012, 1, .058), (.382, 1.212, .014, 1, .074), (.290, 1.246, .06, 1, .034),
       (.190, 1.296, .06, 1, .012), (.118, 1.362, .03, 1, .003), (.092, 1.402, .010, .8, 0), (.001, 1.404, 0, .8, 0)], 36)
# the finial: a collar, a bowl and a pointed jewel
stone([(.001, 1.398, 0, 0, 0), (.070, 1.398, .006, 0, 0), (.070, 1.418, .006, 0, 0), (.098, 1.440, .02, 0, 0), (.100, 1.462, .012, 0, 0), (.060, 1.474, .01, 0, 0), (.001, 1.474, 0, 0, 0)], 16)
stone([(.001, 1.468, 0, 0, 0), (.052, 1.468, .008, 0, 0), (.090, 1.505, .04, 0, 0), (.088, 1.548, .04, 0, 0), (.050, 1.590, .03, 0, 0), (.018, 1.622, .02, 0, 0), (.004, 1.655, .006, 0, 0), (.001, 1.656, 0, 0, 0)], 12)

# the light chamber: six walls between the platform and the roof, each with an opening
LOW, HIGH, OUTER, INNER = .896, 1.136, .186, .146
TURN_SIX = math.tan(math.pi / 6)


def wall(side, opening):
    a = (side + .5) * math.pi / 3 - math.pi / 2
    out, along = Vector((math.cos(a), math.sin(a), 0)), Vector((-math.sin(a), math.cos(a), 0))
    middle, high = (LOW + HIGH) / 2, (HIGH - LOW) / 2
    n = 96

    def edge(k, wide):
        """The rim of the wall and the rim of its opening in the same direction, from the bottom middle round."""
        t = 2 * math.pi * k / n - math.pi / 2
        c, s = math.cos(t), math.sin(t)
        grow = 1 / max(abs(c) / wide, abs(s) / high)
        rim = Vector((c * grow, s * grow))
        if opening == 'window':
            half_w, half_h, power = .060, .072, 14
            hole = (abs(c / half_w) ** power + abs(s / half_h) ** power) ** (-1 / power)
        else:
            hole = .056
        return rim, Vector((c * hole, s * hole))

    def at(k, depth, t):
        """depth 0 is the outer face, 1 the inner one; t runs from the opening to the rim."""
        far = OUTER + (INNER - OUTER) * depth
        rim, hole = edge(k, far * TURN_SIX)
        p = hole.lerp(rim, t)
        return rough(out * far + along * p.x + Vector((0, 0, middle + p.y)))

    for k in range(n):
        g = (k * 24 / n, (k + 1) * 24 / n)
        for depth in (0, 1):
            for i in range(10):
                q = [at(k, depth, i / 10), at(k + 1, depth, i / 10), at(k + 1, depth, (i + 1) / 10), at(k, depth, (i + 1) / 10)]
                add(q, [(g[0], i / 5), (g[1], i / 5), (g[1], (i + 1) / 5), (g[0], (i + 1) / 5)], (.024, .024))
        for i in range(5):
            q = [at(k, i / 5, 0), at(k + 1, i / 5, 0), at(k + 1, (i + 1) / 5, 0), at(k, (i + 1) / 5, 0)]
            add(q, [(g[0], i / 5), (g[1], i / 5), (g[1], (i + 1) / 5), (g[0], (i + 1) / 5)], (.02, .04))


for side in range(6):
    wall(side, 'window' if side in (0, 5) else 'round')


def build(name, chosen, material):
    verts, index, polys = [], {}, []
    loops = {'grid': [], 'cell': []}
    for corners, grid, cell in chosen:
        poly, kept = [], []
        for i in range(4):
            key = tuple(round(v, 5) for v in corners[i])
            if key not in index:
                index[key] = len(verts)
                verts.append(corners[i])
            if index[key] not in poly:
                poly.append(index[key])
                kept.append(i)
        if len(poly) < 3:
            continue
        polys.append(poly)
        for i in kept:
            loops['grid'].append(grid[i])
            loops['cell'].append(cell)
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], polys)
    for layer, values in loops.items():
        uv = me.uv_layers.new(name=layer)
        for i, c in enumerate(values):
            uv.data[i].uv = c
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(38))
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


# granite: pale and dark crystals, stains that run down, and moss where rain stays
g = G('granite')
where = g.n('ShaderNodeTexCoord').outputs['Object']


def scaled(scale):
    m = g.n('ShaderNodeMapping')
    m.inputs['Scale'].default_value = scale
    g.l(where, m.inputs[0])
    return m.outputs[0]


def spread(size, detail=3, rough_=.5, scale=(1, 1, 1)):
    x = g.n('ShaderNodeTexNoise')
    x.inputs['Scale'].default_value = size
    x.inputs['Detail'].default_value = detail
    x.inputs['Roughness'].default_value = rough_
    g.l(scaled(scale), x.inputs['Vector'])
    return x.outputs[0]


def ramp(value, stops_):
    x = g.n('ShaderNodeValToRGB')
    g.l(value, x.inputs[0])
    e = x.color_ramp.elements
    e[0].position, e[0].color = stops_[0][0], (*stops_[0][1], 1)
    e[1].position, e[1].color = stops_[-1][0], (*stops_[-1][1], 1)
    for p, c in stops_[1:-1]:
        e.new(p).color = (*c, 1)
    return x


def crystals(size, stops_):
    v = g.n('ShaderNodeTexVoronoi')
    v.inputs['Scale'].default_value = size
    g.l(scaled((1, 1, 1)), v.inputs['Vector'])
    one = g.n('ShaderNodeSeparateColor')
    g.l(v.outputs['Color'], one.inputs[0])
    x = ramp(one.outputs[0], stops_)
    x.color_ramp.interpolation = 'CONSTANT'
    return x.outputs[0]


def blend(kind, factor, a, b):
    x = g.n('ShaderNodeMix', data_type='RGBA', blend_type=kind)
    if isinstance(factor, (int, float)):
        x.inputs['Factor'].default_value = factor
    else:
        g.l(factor, x.inputs['Factor'])
    for i, v in ((6, a), (7, b)):
        if isinstance(v, tuple):
            x.inputs[i].default_value = (*v, 1)
        else:
            g.l(v, x.inputs[i])
    return x.outputs[2]


coarse = crystals(150, [(0, (.085, .086, .090)), (.13, (.235, .235, .24)), (.42, (.32, .315, .31)), (.74, (.42, .415, .405)), (.93, (.54, .53, .52))])
small = crystals(330, [(0, (.09, .09, .095)), (.18, (.30, .30, .30)), (.60, (.40, .395, .39)), (.88, (.56, .555, .55))])
rock = blend('MIX', .42, coarse, small)
stain = ramp(spread(5.5, 4, .6, (1, 1, .28)), [(.40, (.34, .33, .315)), (.60, (1, 1, 1))]).outputs[0]
rock = blend('MULTIPLY', .85, rock, stain)
hollow = g.n('ShaderNodeAmbientOcclusion', samples=8)
hollow.inputs['Distance'].default_value = .10
dirt = ramp(hollow.outputs['AO'], [(.25, (.30, .29, .27)), (.80, (1, 1, 1))]).outputs[0]
rock = blend('MULTIPLY', .8, rock, dirt)
lichen = ramp(spread(16, 5, .65), [(.63, (0, 0, 0)), (.68, (1, 1, 1))]).outputs[0]
rock = blend('MIX', g.mth('MULTIPLY', lichen, .38), rock, (.55, .56, .50))
face = g.n('ShaderNodeSeparateXYZ')
g.l(g.n('ShaderNodeNewGeometry').outputs['Normal'], face.inputs[0])
wet = g.mth('ADD', g.mth('MULTIPLY', face.outputs[2], .20), g.mth('MULTIPLY', g.mth('SUBTRACT', 1, hollow.outputs['AO']), .30))
patch = g.mth('ADD', g.mth('MULTIPLY', spread(6.5, 3, .5), .72), g.mth('MULTIPLY', spread(60, 4, .7), .28))
moss = ramp(g.mth('ADD', patch, wet), [(.685, (0, 0, 0)), (.755, (1, 1, 1))]).outputs[0]
green = ramp(spread(95, 4, .7), [(.32, (.026, .038, .012)), (.52, (.070, .094, .030)), (.72, (.150, .180, .066))]).outputs[0]
g.l(blend('MIX', moss, rock, green), g.b.inputs['Base Color'])
g.b.inputs['Roughness'].default_value = .82
g.b.inputs['Specular IOR Level'].default_value = .35
height = g.mth('ADD', g.mth('MULTIPLY', spread(70, 5, .65), .55), g.mth('MULTIPLY', spread(260, 3, .6), .25))
height = g.mth('ADD', height, g.mth('MULTIPLY', moss, g.mth('ADD', .5, spread(210, 3, .7))))
bump = g.n('ShaderNodeBump')
bump.inputs['Strength'].default_value = .65
bump.inputs['Distance'].default_value = .0055
g.l(height, bump.inputs['Height'])
edge = g.n('ShaderNodeBevel', samples=6)
edge.inputs['Radius'].default_value = .006
g.l(edge.outputs[0], bump.inputs['Normal'])
g.l(bump.outputs[0], g.b.inputs['Normal'])
granite = g.m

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
g.l(g.mth('MAXIMUM', line(0, WIRE), line(1, WIRE)), mx.inputs[0])
g.l(g.b.outputs[0], mx.inputs[1])
g.l(white.outputs[0], mx.inputs[2])
edge = g.n('ShaderNodeBevel', samples=6)
edge.inputs['Radius'].default_value = .006
g.l(edge.outputs[0], g.b.inputs['Normal'])
g.l(mx.outputs[0], g.t.nodes['Material Output'].inputs[0])
clay = g.m

left = build('finished half', faces['left'], granite)
right = build('clay half', faces['right'], clay)
only_left, only_right = bpy.data.collections.new('finished'), bpy.data.collections.new('clay')
only_left.objects.link(left)
only_right.objects.link(right)
both = bpy.data.collections.new('lantern')   # the key light is kept off the backdrop, where it would glare
both.objects.link(left)
both.objects.link(right)

# stage: the dark studio of the other guide heroes, with a soft contact shadow round the foot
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


contact = g.mth('MULTIPLY', spot(0, 0, .20, .20, .20, .85), spot(0, 0, .16, .16, .42, .45))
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
up, far, look = math.radians(8), 9.3, Vector((0, 0, .805))
cam.location = look + Vector((0, -math.cos(up), math.sin(up))) * far
aim(cam, look)


def area(at_, size, power, target=(0, 0, .85), tall=None, only=None):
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


area((-3.4, -2.6, 2.7), 1.1, 250, only=both)                  # key, from the left and above
area((.3, -4.2, .9), 1.8, 62, only=only_left)                 # soft front fill on the granite, low enough to reach under the roof
area((3.0, -3.0, 1.6), 1.7, 120, only=only_right)             # fill on the clay
area((2.2, 2.2, 2.2), .5, 210, tall=2.0, only=only_right)     # rims from behind
area((-2.2, 2.2, 2.2), .5, 110, tall=2.0, only=only_left)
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
