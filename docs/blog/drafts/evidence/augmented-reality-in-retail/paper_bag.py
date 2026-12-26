# Hero: a kraft paper shopping bag standing open, no print. Mesh and materials from numbers only.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/augmented-reality-in-retail/paper_bag.py -- <out.png> 2560 <samples>
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import sys

import bpy
from mathutils import Vector, noise

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
TURN = math.radians(-31)         # shows the gusset of the wireframe half
WIDE, DEEP, HIGH = 1.50, .84, 1.86
BASE = DEEP / 2                  # the block bottom folds flat along this height
GUSSET = .225                    # how far the side crease is pushed in at the mouth
PAPER = .0042
HEM = .21                        # the top edge is folded inwards by this much
CORD = .0215
LEGS = .30                       # half the distance between the ends of a handle
WIRE = .0014

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
HALF, SIDE = WIDE / 2, DEEP / 2
CORNERS = [0, WIDE, WIDE + SIDE, WIDE + DEEP, 2 * WIDE + DEEP, 2 * WIDE + DEEP + SIDE]   # folds along the perimeter
ROUND = 2 * (WIDE + DEEP)
faces = {'left': [], 'right': []}   # corners, grid, cell, slant, paper coordinates


def crumple(x, y, z):
    p = Vector((x, y, z))
    soft = noise.noise(p * 1.7) * .014
    fold = (abs(noise.noise(p * 2.6 + Vector((9, 4, 1)))) - .2) * .019
    return soft + fold


def raw(s, z):
    """The folded sheet with knife-sharp folds: perimeter length s, height z."""
    s %= ROUND
    t = max(0, (z - BASE) / (HIGH - BASE))
    push = GUSSET * t
    half = math.sqrt(SIDE ** 2 - push ** 2)       # paper does not stretch, so the mouth closes a little
    crease = .0065 * math.exp(-((z - BASE) / .012) ** 2)
    is_far = s >= WIDE + DEEP
    if is_far:
        s -= WIDE + DEEP
    if s <= WIDE:
        x, u = s - HALF, (s - HALF) / HALF
        swell = .040 * (1 - u * u) * math.sin(math.pi * min(1, z / HIGH) ** .8 * .86)
        calm = min(1, (1 - abs(u)) * 5) * min(1, z * 6)
        x, y = x, -half - swell + crease - calm * crumple(x + 20 * is_far, 0, z)
    else:
        v = (s - WIDE) / SIDE - 1                 # -1 front, 0 crease, 1 back
        near = 1 - abs(v)
        above = max(0, z - BASE * near)
        inward = GUSSET * near * above / (HIGH - BASE)
        ridge = .005 * math.exp(-((z - BASE * near) / .014) ** 2) * min(1, near * 6)
        calm = min(1, near * 5) * min(1, abs(v) * 5) * min(1, z * 6)
        x, y = HALF - inward + ridge + calm * .8 * crumple(5 + 20 * is_far, v * SIDE, z), v * half
    return Vector((-x, -y, z)) if is_far else Vector((x, y, z))


def sheet(s, z, soft=.013):
    """The same sheet with a small radius on every fold."""
    s %= ROUND
    for c in CORNERS + [ROUND]:
        d = s - c
        if abs(d) < soft:
            t = (d / soft + 1) / 2
            return raw(c - soft, z) * (1 - t) ** 2 + raw(c, z) * 2 * t * (1 - t) + raw(c + soft, z) * t ** 2
    return raw(s, z)


def outward(s, z):
    e = .004
    return (sheet(s + e, z) - sheet(s - e, z)).cross(sheet(s, min(HIGH, z + e)) - sheet(s, z - e)).normalized()


def steps(marks, cell, fine):
    """Values from the first mark to the last, each with its wireframe index and cell size."""
    out, index = [], 0
    for a, b in zip(marks, marks[1:]):
        n = max(1, round((b - a) / cell))
        out += [(a + (b - a) * k / (n * fine), index + k / fine, (b - a) / n) for k in range(n * fine)]
        index += n
    return out + [(marks[-1], index, out[-1][2])]


def add(corners, grid, cell, slant, paper):
    x = sum(p.x for p in corners) / len(corners)
    faces['left' if x < 0 else 'right'].append((corners, grid, cell, slant, paper))


def surface(rows, cols, at, slanted=None, seed=0):
    """Quads over two lists from steps(); at(a, b) gives the position."""
    pts = [[at(r[0], c[0]) for c in cols] for r in rows]
    tilt = [[slanted(r[0], c[0]) if slanted else 1 for c in cols] for r in rows]
    for i in range(len(rows) - 1):
        for j in range(len(cols) - 1):
            ring = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            add([pts[a][b] for a, b in ring], [(rows[a][1], cols[b][1]) for a, b in ring], (rows[i][2], cols[j][2]),
                [tilt[a][b] for a, b in ring], [(rows[a][0] + seed, cols[b][0], seed) for a, b in ring])


def slanted(s, z):
    """Signed distance to the two slanted folds that turn the gusset into the block bottom."""
    s %= WIDE + DEEP
    s = s if s > 1e-6 else WIDE + DEEP
    if s < WIDE - 1e-6 or z > BASE + .05:
        return 1
    near = 1 - abs((s - WIDE) / SIDE - 1)
    return (z - BASE * near) / math.sqrt(2)


CELL = .0755
around = steps([0, HALF, WIDE, WIDE + SIDE, WIDE + DEEP, WIDE + DEEP + HALF, 2 * WIDE + DEEP, 2 * WIDE + DEEP + SIDE, ROUND], CELL, 7)
upward = steps([0, BASE, HIGH - HEM, HIGH], CELL, 7)


def foot(z):
    return .010 * max(0, 1 - z / .016) ** 2       # the bottom fold is round too


surface(around, upward, lambda s, z: sheet(s, z) - outward(s, max(z, .004)) * foot(z), slanted)                     # outside
surface(around, upward, lambda s, z: sheet(s, z) - outward(s, max(z, .004)) * (PAPER + foot(z)), slanted, seed=5)   # inside
hem = [(z, i, c) for z, i, c in upward if z >= HIGH - HEM - 1e-6]
surface(around, hem, lambda s, z: sheet(s, z) - outward(s, z) * PAPER * 2.6, seed=9)
lip = [(k / 6, .5, 9) for k in range(7)]
surface(around, lip, lambda s, a: sheet(s, HIGH) - outward(s, HIGH) * PAPER * 1.3 * (1 - math.cos(a * math.pi)) + Vector((0, 0, PAPER * 1.3 * math.sin(a * math.pi))), seed=9)
surface(around, [(0, .5, 9), (1, .5, 9)], lambda s, a: sheet(s, HIGH - HEM) - outward(s, HIGH - HEM) * PAPER * (1 + 1.6 * a), seed=9)
across = steps([-HALF + .012, 0, HALF - .012], CELL, 1)
surface(across, steps([-SIDE + .012, 0, SIDE - .012], CELL, 1), lambda x, y: Vector((x, y, .004)), seed=5)

# the two handles: twisted paper cord, its ends glued to the hem under a paper patch
TUCK, PATCH = HIGH - .135, (HIGH - .188, HIGH - .035)


def wall(x, z, is_back):
    """A point on the hem inside the front or back panel, and the direction into the bag."""
    s = WIDE + DEEP + HALF - x if is_back else HALF + x
    n = outward(s, z)
    return sheet(s, z) - n * PAPER * 2.6, -n


def handle(is_back, rise, lean, sway):
    path = []
    for k in range(401):
        a = math.pi * (1 - k / 400)
        c, h = math.cos(a), math.sin(a)
        x = LEGS * math.copysign(abs(c) ** .62, c)
        path.append(Vector((x, 0, HIGH + .10 + (rise - .10) * h ** .86)))
    leg = [Vector((-LEGS, 0, TUCK + (HIGH + .10 - TUCK) * k / 60)) for k in range(60)]
    path = leg + path + [Vector((-p.x, 0, p.z)) for p in reversed(leg)]
    side = 1 if is_back else -1
    foot_y = {end: wall(end * LEGS, HIGH - .05, is_back) for end in (-1, 1)}
    for p in path:
        w = (p.x / LEGS + 1) / 2
        base = foot_y[-1][0] * (1 - w) + foot_y[1][0] * w + (foot_y[-1][1] * (1 - w) + foot_y[1][1] * w) * CORD * .95
        over = max(0, p.z - HIGH)
        p.y = base.y + side * lean * (over / rise) ** 1.6
        p.x += sway * (over / rise) ** 1.5 * (1 - abs(p.x) / LEGS)
    run = [0]
    for a, b in zip(path, path[1:]):
        run.append(run[-1] + (b - a).length)
    count = 2 * round(run[-1] / .011 / 2)
    line, j = [], 0
    for k in range(count + 1):
        want = run[-1] * k / count
        while j < len(run) - 2 and run[j + 1] < want:
            j += 1
        line.append(path[j].lerp(path[j + 1], (want - run[j]) / (run[j + 1] - run[j])))
    rings = []
    for k in range(count + 1):
        along = (line[min(count, k + 1)] - line[max(0, k - 1)]).normalized()
        e1 = Vector((0, 1, 0)) - along * along.y
        e1.normalize()
        e2 = along.cross(e1)
        ring = []
        for q in range(37):
            th = 2 * math.pi * q / 36
            twist = th * 1.0 - run[-1] * k / count * 2 * math.pi / .125
            r = CORD * (.76 + .24 * abs(math.cos(twist)) ** .55)
            ring.append(line[k] + (e1 * math.cos(th) + e2 * math.sin(th)) * r)
        rings.append(ring)
    size = run[-1] / count * 4
    for k in range(count):
        for q in range(36):
            ids = [(k, q), (k + 1, q), (k + 1, q + 1), (k, q + 1)]
            grid = [(a / 4, b / 6 - run[-1] * a / count / .125) for a, b in ids]
            add([rings[a][b] for a, b in ids], grid, (size, CORD), [1] * 4, [(run[-1] * a / count * .6 + 13, b / 36 * .13, 13) for a, b in ids])

    def patch(x, z):
        p, into = wall(x, z, is_back)
        d = min(abs(x - LEGS), abs(x + LEGS))
        lump = CORD * 2.25 * max(0, 1 - (d / .062) ** 2) ** 1.6
        edge = min(1, (z - PATCH[0]) / .02)
        return p + into * (PAPER * .8 + lump * (.45 + .55 * edge))

    a, b = steps([-.42, 0, .42], .07, 10), steps(PATCH, .0765, 8)
    surface(a, b, patch, seed=17)
    for edge in (PATCH[0], PATCH[1]):
        surface(a, [(0, .5, 9), (1, .5, 9)], lambda x, t, z=edge: wall(x, z, is_back)[0].lerp(patch(x, z), t), seed=17)
    for x in (-.42, .42):
        surface([(0, .5, 9), (1, .5, 9)], b, lambda t, z, x=x: wall(x, z, is_back)[0].lerp(patch(x, z), t), seed=17)


handle(False, .50, .10, .015)
handle(True, .53, .03, -.02)


def build(name, chosen, material):
    verts, index, polys = [], {}, []
    loops = {'grid': [], 'cell': []}
    slants, papers = [], []
    for corners, grid, cell, slant, paper in chosen:
        poly = []
        for i, p in enumerate(corners):
            key = tuple(round(v, 6) for v in p)
            if key not in index:
                index[key] = len(verts)
                verts.append(p)
            poly.append(index[key])
        if len(set(poly)) < 4:
            continue
        polys.append(poly)
        loops['grid'] += grid
        loops['cell'] += [cell] * 4
        slants += slant
        papers += paper
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], polys)
    for layer, values in loops.items():
        uv = me.uv_layers.new(name=layer)
        for i, c in enumerate(values):
            uv.data[i].uv = c
    tilt = me.attributes.new('slant', 'FLOAT', 'CORNER')
    solid = me.attributes.new('paper', 'FLOAT_VECTOR', 'CORNER')
    for i, c in enumerate(slants):
        tilt.data[i].value = c
    for i, c in enumerate(papers):
        solid.data[i].vector = c
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(42))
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


# brown kraft: long fibres, faint ribs from the machine, a few darker specks
g = G('kraft')
at = g.n('ShaderNodeAttribute', attribute_name='paper').outputs['Vector']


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


def ramp(value, stops):
    x = g.n('ShaderNodeValToRGB')
    g.l(value, x.inputs[0])
    e = x.color_ramp.elements
    e[0].position, e[0].color = stops[0][0], (*stops[0][1], 1)
    e[1].position, e[1].color = stops[-1][0], (*stops[-1][1], 1)
    return x.outputs[0]


fibre = spread((26, 150, 26), 1.0, 4, .62)
cloud = spread((3, 5, 3), 1.3, 3)
where = g.n('ShaderNodeSeparateXYZ')
g.l(at, where.inputs[0])
rib = g.mth('MULTIPLY', g.mth('SINE', g.mth('MULTIPLY', where.outputs[0], 2 * math.pi / .017)), .035)
flat = g.mth('ADD', g.mth('ADD', g.mth('MULTIPLY', fibre, .62), g.mth('MULTIPLY', cloud, .38)), rib)
brown = ramp(flat, [(.34, (.320, .196, .108)), (.66, (.470, .312, .185))])
speck = g.mth('MULTIPLY', g.mth('GREATER_THAN', spread((60, 210, 60), 1.0, 1), .735), .45)
mix = g.n('ShaderNodeMix', data_type='RGBA')
g.l(speck, mix.inputs['Factor'])
g.l(brown, mix.inputs[6])
mix.inputs[7].default_value = (.150, .075, .034, 1)
g.l(mix.outputs[2], g.b.inputs['Base Color'])
g.b.inputs['Roughness'].default_value = .72
g.b.inputs['Specular IOR Level'].default_value = .32
bump = g.n('ShaderNodeBump')
bump.inputs['Strength'].default_value = .16
bump.inputs['Distance'].default_value = .004
g.l(flat, bump.inputs['Height'])
g.l(bump.outputs[0], g.b.inputs['Normal'])
kraft = g.m

g = G('clay')
g.b.inputs['Base Color'].default_value = (.105, .107, .112, 1)
g.b.inputs['Roughness'].default_value = .6
su, sz = g.n('ShaderNodeSeparateXYZ'), g.n('ShaderNodeSeparateXYZ')
g.l(g.n('ShaderNodeUVMap', uv_map='grid').outputs[0], su.inputs[0])
g.l(g.n('ShaderNodeUVMap', uv_map='cell').outputs[0], sz.inputs[0])


slant = g.n('ShaderNodeAttribute', attribute_name='slant').outputs['Fac']


def line(i, w):
    d = g.mth('ABSOLUTE', g.mth('SUBTRACT', g.mth('FRACT', g.mth('ADD', su.outputs[i], .5)), .5))
    return g.mth('LESS_THAN', g.mth('MULTIPLY', d, sz.outputs[i]), w)


white = g.n('ShaderNodeBsdfPrincipled')
white.inputs['Base Color'].default_value = (.8, .8, .8, 1)
white.inputs['Roughness'].default_value = .6
white.inputs['Emission Color'].default_value = (1, 1, 1, 1)
white.inputs['Emission Strength'].default_value = .12
mx = g.n('ShaderNodeMixShader')
g.l(g.mth('MAXIMUM', g.mth('MAXIMUM', line(0, WIRE), line(1, WIRE)), g.mth('LESS_THAN', g.mth('ABSOLUTE', slant), WIRE)), mx.inputs[0])
g.l(g.b.outputs[0], mx.inputs[1])
g.l(white.outputs[0], mx.inputs[2])
g.l(mx.outputs[0], g.t.nodes['Material Output'].inputs[0])
clay = g.m

left = build('finished half', faces['left'], kraft)
right = build('clay half', faces['right'], clay)
only_left, only_right = bpy.data.collections.new('finished'), bpy.data.collections.new('clay')
only_left.objects.link(left)
only_right.objects.link(right)
both = bpy.data.collections.new('bag')   # the key light is kept off the backdrop, where it would glare
both.objects.link(left)
both.objects.link(right)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under the bag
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


contact = g.mth('MULTIPLY', spot(0, 0, HALF - .05, SIDE - .05, .40, .55), spot(0, 0, HALF - .01, SIDE - .01, .055, .8))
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
up, far, look = math.radians(17), 13.5, Vector((.02, 0, 1.13))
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


area((-4.4, -3.6, 4.4), 1.9, 430, only=both)                 # key, upper left
area((4.4, -3.4, 2.4), 2.2, 120, only=only_right)            # fill on the clay
area((3.0, 3.0, 3.0), .7, 420, tall=2.8, only=only_right)    # rims from behind
area((-3.0, 3.0, 3.0), .7, 130, tall=2.8, only=only_left)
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
