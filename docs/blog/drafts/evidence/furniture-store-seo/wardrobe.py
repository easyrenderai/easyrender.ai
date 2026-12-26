# Hero: a tall walnut wardrobe with two reeded doors and a drawer. Mesh and materials from numbers only.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/furniture-store-seo/wardrobe.py -- <out.png> 2560 <samples>
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import sys

import bpy
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
TURN = math.radians(25)          # shows the side of the finished half
WIDE, DEEP = 1.24, .60
FOOT, TOP = .30, 2.34            # the case stands between these heights
BOARD = .046                     # thickness of the case
GAP = .006                       # round every door and drawer
CELL = .078
WIRE = .0014

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
faces = {'left': [], 'right': []}   # corners, normals, grid, cell, wood coordinates
parts = 0


def add(corners, normals, grid, cell, wood):
    x = sum(p.x for p in corners) / len(corners)
    faces['left' if x < 0 else 'right'].append((corners, normals, grid, cell, wood))


def next_seed():
    global parts
    parts += 1
    return 7.31 * parts % 53


def stops(low, high, r, cell=CELL):
    """Positions along one edge of a block: fine round the edges, even in between, always one at x = 0."""
    n = max(1, round((high - low) / cell))
    if low < -1e-6 and high > 1e-6:
        n = max(2, 2 * round((high - low) / cell / 2))
    out = [(low + r * (1 - math.cos(k * math.pi / 8)), 0) for k in range(4)]
    out += [(low + r + (high - low - 2 * r) * k / n, k) for k in range(n + 1)]
    out += [(high - r * (1 - math.cos((3 - k) * math.pi / 8)), n) for k in range(4)]
    return out, (high - low) / n


def block(low, high, r=.006, grain=2):
    """A board with round edges. grain is the axis its fibres run along."""
    low, high, seed = Vector(low), Vector(high), next_seed()
    lines = [stops(low[a], high[a], r) for a in range(3)]
    others = [a for a in range(3) if a != grain]

    def point(p):
        core = Vector([min(high[a] - r, max(low[a] + r, p[a])) for a in range(3)])
        n = (p - core).normalized()
        q = core + n * r
        return q, n, (q[grain] + seed, q[others[0]] + seed * 1.7, q[others[1]] + seed * .6)

    for axis in range(3):
        u, v = [a for a in range(3) if a != axis]
        for end in (low[axis], high[axis]):
            (us, cu), (vs, cv) = lines[u], lines[v]
            table = []
            for a, ga in us:
                row = []
                for b, gb in vs:
                    p = Vector((0, 0, 0))
                    p[axis], p[u], p[v] = end, a, b
                    row.append((point(p), (ga, gb)))
                table.append(row)
            for i in range(len(us) - 1):
                for j in range(len(vs) - 1):
                    q = [table[i][j], table[i + 1][j], table[i + 1][j + 1], table[i][j + 1]]
                    is_edge = us[i][1] == us[i + 1][1] or vs[j][1] == vs[j + 1][1]
                    grid = [(.5, .5)] * 4 if is_edge else [k[1] for k in q]
                    add([k[0][0] for k in q], [k[0][1] for k in q], grid, (cu, cv), [k[0][2] for k in q])


def sweep(rows, cols, at, cell, seed):
    """Quads over two lists of (value, wireframe index); at() gives position, normal and wood coordinates."""
    pts = [[at(a, b) for b, _ in cols] for a, _ in rows]
    for i in range(len(rows) - 1):
        for j in range(len(cols) - 1):
            ring = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            q = [pts[a][b] for a, b in ring]
            add([k[0] for k in q], [k[1] for k in q], [(rows[a][1], cols[b][1]) for a, b in ring], cell, [Vector(k[2]) + Vector((seed, seed * 1.7, seed * .6)) for k in q])


def reeds(x0, x1, z0, z1, y, count):
    """Half-round slats side by side, standing out from the panel towards the front."""
    w = (x1 - x0) / count
    deep, seed = w * .40, next_seed()
    radius = (w * w / 4 + deep * deep) / (2 * deep)
    reach = math.asin(w / 2 / radius) * .985
    tall = max(1, round((z1 - z0) / CELL))
    rows = [(z0 + (z1 - z0) * k / tall, k) for k in range(tall + 1)]
    for i in range(count):
        middle = x0 + w * (i + .5)
        cols = [(-reach + 2 * reach * k / 12, k / 12 + .5) for k in range(13)]   # a mesh line along each crest

        def at(z, a):
            n = Vector((math.sin(a), -math.cos(a), 0))
            p = Vector((middle, y + radius - deep, z)) + n * radius
            return p, n, (z + i * 3.1, p.x + i * 1.3, p.y)

        sweep(rows, cols, at, ((z1 - z0) / tall, w), seed)


def turned(start, axis, profile, cell, sides=8, grain_scale=1):
    """A lathe part: profile is [(distance along the axis, radius)]."""
    axis = axis.normalized()
    e1 = axis.cross(Vector((0, 1, .01))).normalized() if abs(axis.y) < .9 else Vector((1, 0, 0))
    e2 = axis.cross(e1)
    seed = next_seed()
    run = [0]
    for (a, r), (b, s) in zip(profile, profile[1:]):
        run.append(run[-1] + math.hypot(b - a, s - r))
    n = max(1, round(run[-1] / cell))
    rows = [(k, run[k] / run[-1] * n) for k in range(len(profile))]
    cols = [(2 * math.pi * k / 48, k * sides / 48) for k in range(49)]
    big = max(r for _, r in profile)

    def at(k, th):
        d, r = profile[k]
        before, after = profile[max(0, k - 1)], profile[min(len(profile) - 1, k + 1)]
        slope = Vector((after[1] - before[1], before[0] - after[0]))      # (along, outwards), turned a quarter
        out = e1 * math.cos(th) + e2 * math.sin(th)
        n_ = (out * -slope.y + axis * -slope.x).normalized()
        p = start + axis * d + out * r
        return p, n_, (d * grain_scale, r * math.cos(th), r * math.sin(th))

    sweep(rows, cols, at, (run[-1] / n, 2 * math.pi * big / sides), seed)


HALF, FRONT, BACK = WIDE / 2, -DEEP / 2, DEEP / 2
SPLIT = FOOT + BOARD + .33                                     # between the drawer and the doors
# the case: two sides, bottom, rail over the drawer, back and an overhanging top
for side in (-1, 1):
    a, b = sorted((side * HALF, side * (HALF - BOARD)))
    block((a, FRONT, FOOT), (b, BACK, TOP - BOARD), grain=2)
block((-HALF + BOARD, FRONT + .004, FOOT), (HALF - BOARD, BACK, FOOT + BOARD), grain=0)
block((-HALF + BOARD, FRONT + .004, SPLIT), (HALF - BOARD, BACK, SPLIT + BOARD * .7), grain=0)
block((-HALF + BOARD, BACK - .02, FOOT + BOARD), (HALF - BOARD, BACK, TOP - BOARD), .002, grain=2)
block((-HALF - .022, FRONT - .026, TOP - BOARD), (HALF + .022, BACK + .004, TOP + .006), .012, grain=0)
# the drawer, one board across, with a knob in each half
block((-HALF + BOARD + GAP, FRONT + .002, FOOT + BOARD + GAP), (HALF - BOARD - GAP, FRONT + .034, SPLIT - GAP), .005, grain=0)
# the doors meet at x = 0: a frame round seven reeds
LOW, HIGH = SPLIT + BOARD * .7 + GAP, TOP - BOARD - GAP
STILE, RAIL = .062, .085
for side in (-1, 1):
    a, b = sorted((side * GAP / 2, side * (HALF - BOARD - GAP)))
    block((a, FRONT + .002, LOW), (a + STILE, FRONT + .034, HIGH), .004, grain=2)
    block((b - STILE, FRONT + .002, LOW), (b, FRONT + .034, HIGH), .004, grain=2)
    block((a + STILE, FRONT + .003, LOW), (b - STILE, FRONT + .034, LOW + RAIL), .004, grain=0)
    block((a + STILE, FRONT + .003, HIGH - RAIL), (b - STILE, FRONT + .034, HIGH), .004, grain=0)
    reeds(a + STILE, b - STILE, LOW + RAIL - .004, HIGH - RAIL + .004, FRONT + .032, 7)
# turned knobs and splayed legs
KNOB = [(a * 1.35, b * 1.35) for a, b in [(0, .0095), (.006, .0085), (.014, .0085), (.019, .013), (.024, .0185), (.030, .0215), (.036, .0215), (.041, .018), (.044, .011), (.0452, .0005)]]
for side in (-1, 1):
    turned(Vector((side * (GAP / 2 + STILE / 2), FRONT + .003, 1.36)), Vector((0, -1, 0)), KNOB, .024, 8)
    turned(Vector((side * .30, FRONT + .003, (FOOT + BOARD + SPLIT) / 2)), Vector((0, -1, 0)), KNOB, .024, 8)
    for end in (-1, 1):
        lean = Vector((side * .085, end * .06, -1)).normalized()
        long = FOOT / -lean.z
        leg = [(0, .041), (long * .25, .038), (long * .5, .033), (long * .75, .0275), (long - .012, .0225), (long - .004, .0215), (long - .001, .018), (long, .0005)]
        turned(Vector((side * (HALF - .12), end * (BACK - .11), FOOT + .001)), lean, leg, CELL, 8)


def build(name, chosen, material):
    verts, index, polys, normals = [], {}, [], []
    loops = {'grid': [], 'cell': []}
    woods = []
    for corners, nn, grid, cell, wood in chosen:
        flat = (corners[2] - corners[0]).cross(corners[3] - corners[1])
        order = range(4) if flat.dot(sum(nn, Vector())) > 0 else (3, 2, 1, 0)
        poly = []
        for i in order:
            key = tuple(round(v, 6) for v in corners[i])
            if key not in index:
                index[key] = len(verts)
                verts.append(corners[i])
            poly.append(index[key])
        if len(set(poly)) < 4:
            continue
        polys.append(poly)
        for i in order:
            normals.append(nn[i])
            loops['grid'].append(grid[i])
            loops['cell'].append(cell)
            woods.append(wood[i])
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], polys)
    for layer, values in loops.items():
        uv = me.uv_layers.new(name=layer)
        for i, c in enumerate(values):
            uv.data[i].uv = c
    solid = me.attributes.new('wood', 'FLOAT_VECTOR', 'CORNER')
    for i, c in enumerate(woods):
        solid.data[i].vector = c
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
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


# walnut: straight grain along each board, satin oil finish
g = G('walnut')
at = g.n('ShaderNodeAttribute', attribute_name='wood').outputs['Vector']


def spread(scale, size, detail=3, rough=.5):
    m = g.n('ShaderNodeMapping')
    m.inputs['Scale'].default_value = scale
    g.l(at, m.inputs[0])
    x = g.n('ShaderNodeTexNoise')
    x.inputs['Scale'].default_value = size
    x.inputs['Detail'].default_value = detail
    x.inputs['Roughness'].default_value = rough
    g.l(m.outputs[0], x.inputs['Vector'])
    return x.outputs[0]


def ramp(value, stops_):
    x = g.n('ShaderNodeValToRGB')
    g.l(value, x.inputs[0])
    e = x.color_ramp.elements
    e[0].position, e[0].color = stops_[0][0], (*stops_[0][1], 1)
    e[1].position, e[1].color = stops_[-1][0], (*stops_[-1][1], 1)
    for p, c in stops_[1:-1]:
        e.new(p).color = (*c, 1)
    return x.outputs[0]


streak = spread((.45, 13, 13), 1.0, 4, .55)
fibre = spread((2.2, 95, 95), 1.2, 4, .6)
pore = spread((7, 230, 230), 1.0, 2)
flat = g.mth('ADD', g.mth('MULTIPLY', streak, .72), g.mth('MULTIPLY', fibre, .28))
brown = ramp(flat, [(.34, (.054, .026, .014)), (.48, (.135, .068, .036)), (.62, (.225, .125, .070))])
mix = g.n('ShaderNodeMix', data_type='RGBA')
g.l(g.mth('MULTIPLY', g.mth('GREATER_THAN', pore, .62), .45), mix.inputs['Factor'])
g.l(brown, mix.inputs[6])
mix.inputs[7].default_value = (.034, .015, .008, 1)
g.l(mix.outputs[2], g.b.inputs['Base Color'])
g.b.inputs['Roughness'].default_value = .42
g.b.inputs['Coat Weight'].default_value = .2
g.b.inputs['Coat Roughness'].default_value = .2
bump = g.n('ShaderNodeBump')
bump.inputs['Strength'].default_value = .10
bump.inputs['Distance'].default_value = .003
g.l(fibre, bump.inputs['Height'])
g.l(bump.outputs[0], g.b.inputs['Normal'])
walnut = g.m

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
g.l(mx.outputs[0], g.t.nodes['Material Output'].inputs[0])
clay = g.m

left = build('finished half', faces['left'], walnut)
right = build('clay half', faces['right'], clay)
only_left, only_right = bpy.data.collections.new('finished'), bpy.data.collections.new('clay')
only_left.objects.link(left)
only_right.objects.link(right)
both = bpy.data.collections.new('wardrobe')   # the key light is kept off the backdrop, where it would glare
both.objects.link(left)
both.objects.link(right)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under the legs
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


contact = spot(0, 0, HALF - .15, BACK - .12, .42, .62)
for x in (-1, 1):
    for y in (-1, 1):
        contact = g.mth('MULTIPLY', contact, spot(x * (HALF - .095), y * (BACK - .092), .005, .005, .055, .85))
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
up, far, look = math.radians(8), 13.2, Vector((0, 0, 1.17))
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


area((-4.6, -3.2, 3.6), 1.6, 560, only=both)                 # key, from the left so the reeds cast
area((-.8, -5.6, 1.6), 2.6, 150, only=only_left)             # soft front fill on the walnut
area((4.2, -4.2, 2.6), 2.4, 190, only=only_right)            # fill on the clay
area((3.0, 3.0, 3.0), .7, 420, tall=2.8, only=only_right)    # rims from behind
area((-3.0, 3.0, 3.0), .7, 150, tall=2.8, only=only_left)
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
