# Hero: an interlocking wooden burr puzzle, assembled. Six bars, two on each axis, cut as in burr_pieces.json
# (burr_check.py proves that they fit without overlaps and come apart).
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/obj-file/burr_puzzle.py -- <out.png> 2560 <samples>
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import json
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
UNIT = .14                       # a bar is 2 x 2 units
HALF = 11 / 3                    # and this long on each side of the middle
TURN = math.radians(12)          # how far the cut between wood and clay is turned from the camera
YAW = math.radians(34)           # how far the puzzle is turned
GAP = .011                       # the play a wooden puzzle needs to come apart, on each face, in units
ROUND = .055
WIRE = .00092

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
CUTS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'burr_pieces.json')))


def through(cell):
    """The bars whose uncut outline covers this cell."""
    x, y, z = cell
    found = []
    if z in (-1, 0) and -2 <= y < 2:
        found.append('X0' if y < 0 else 'X1')
    if x in (-1, 0) and -2 <= z < 2:
        found.append('Y0' if z < 0 else 'Y1')
    if y in (-1, 0) and -2 <= x < 2:
        found.append('Z0' if x < 0 else 'Z1')
    return found


bars = {name: {tuple(c) for c in cells} for name, cells in CUTS.items()}
SPAN = range(-4, 4)
for cell in ((x, y, z) for x in SPAN for y in SPAN for z in SPAN):
    if len(through(cell)) == 1:
        bars[through(cell)[0]].add(cell)


def place(i):
    """Grid line i in units: the outer cells are a little shorter than one unit."""
    return max(-HALF, min(HALF, i))


def piece(cells):
    """The skin of a bar, drawn back by the play and with its edges rounded."""
    corners, quads = {}, []
    for c in cells:
        for axis in range(3):
            for side in (0, 1):
                near = list(c)
                near[axis] += 1 if side else -1
                if tuple(near) in cells:
                    continue
                u, v = (axis + 1) % 3, (axis + 2) % 3
                ring = [(0, 0), (1, 0), (1, 1), (0, 1)] if side else [(0, 0), (0, 1), (1, 1), (1, 0)]
                quad = []
                for a, b in ring:
                    p = [0, 0, 0]
                    p[axis], p[u], p[v] = c[axis] + side, c[u] + a, c[v] + b
                    p = tuple(p)
                    corners.setdefault(p, set()).add((axis, 1 if side else -1))
                    quad.append(p)
                quads.append((quad, u, v))
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('grid')
    size = bm.loops.layers.uv.new('cell')
    made = {}
    for p, sides in corners.items():
        q = Vector([place(i) for i in p])
        for axis, sign in sides:
            q[axis] -= sign * GAP
        made[p] = bm.verts.new(q)
    for quad, u, v in quads:
        f = bm.faces.new([made[p] for p in quad])
        for loop, p in zip(f.loops, quad):
            loop[uv].uv = (place(p[u]) * 3 + .5, place(p[v]) * 3 + .5)
            loop[size].uv = (UNIT / 3, UNIT / 3)
    bm.normal_update()
    sharp = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle() > .5]
    bmesh.ops.bevel(bm, geom=sharp, offset=ROUND, segments=4, profile=.5, affect='EDGES', loop_slide=True, clamp_overlap=True)
    return bm


# the bar's own frame has z along the bar, so that the grain follows it
ALONG = {'X': Matrix(((0, 0, 1), (1, 0, 0), (0, 1, 0))), 'Y': Matrix(((0, 1, 0), (0, 0, 1), (1, 0, 0))), 'Z': Matrix.Identity(3)}
halves = {'left': [], 'right': []}


def build(name, material, side):
    """One half of one bar: the part on this side of the upright plane through the middle."""
    bm = piece(bars[name])
    own = ALONG[name[0]]
    bmesh.ops.transform(bm, matrix=own.transposed().to_4x4(), verts=bm.verts)
    world = Matrix.Rotation(YAW, 4, 'Z') @ own.to_4x4()
    normal = world.to_3x3().transposed() @ Vector((math.cos(TURN), math.sin(TURN), 0))
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=normal,
                           clear_outer=side == 'left', clear_inner=side == 'right')
    if not bm.faces:
        return
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name + ' ' + side, me)
    ob.matrix_world = Matrix.Translation((0, 0, HALF * UNIT)) @ world @ Matrix.Scale(UNIT, 4)
    sc.collection.objects.link(ob)
    ob.modifiers.new('normals', 'WEIGHTED_NORMAL').weight = 100
    halves[side].append(ob)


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


def wood(name, seed, pith, early, late, pores, ends):
    """Solid wood in 3D: growth rings round a pith outside the bar, so the end grain and the faces agree."""
    g = G(name)
    where = g.n('ShaderNodeTexCoord').outputs['Object']

    def noise_(size, detail, stretch, rough_=.55):
        m = g.n('ShaderNodeMapping')
        m.inputs['Scale'].default_value = (1, 1, stretch)
        m.inputs['Location'].default_value = (seed * 3.1, seed * 1.7, seed * 2.3)
        g.l(where, m.inputs[0])
        x = g.n('ShaderNodeTexNoise')
        x.inputs['Scale'].default_value, x.inputs['Detail'].default_value, x.inputs['Roughness'].default_value = size, detail, rough_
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

    def times(a, b, factor=1.0):
        x = g.n('ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY')
        if isinstance(factor, float):
            x.inputs['Factor'].default_value = factor
        else:
            g.l(factor, x.inputs['Factor'])
        g.l(a, x.inputs[6])
        if isinstance(b, tuple):
            x.inputs[7].default_value = (*b, 1)
        else:
            g.l(b, x.inputs[7])
        return x.outputs[2]

    at = g.n('ShaderNodeSeparateXYZ')
    g.l(where, at.inputs[0])
    dx, dy = g.mth('SUBTRACT', at.outputs[0], pith[0]), g.mth('SUBTRACT', at.outputs[1], pith[1])
    away = g.mth('SQRT', g.mth('ADD', g.mth('MULTIPLY', dx, dx), g.mth('MULTIPLY', dy, dy)))
    away = g.mth('ADD', away, g.mth('MULTIPLY', noise_(.32, 1, .30), 1.3))
    away = g.mth('ADD', away, g.mth('MULTIPLY', noise_(2.2, 2, .05), .05))
    ring = g.mth('FRACT', g.mth('MULTIPLY', away, 5.6))
    tone = ramp(ring, [(0, late), (.16, early), (.55, tuple(a * .8 + b * .2 for a, b in zip(early, late))), (.92, late), (1, late)])
    tone = times(tone, ramp(noise_(.9, 3, .25), [(.30, (.72, .70, .68)), (.70, (1.1, 1.1, 1.1))]))
    fibre = noise_(26, 5, .022, .75)
    tone = times(tone, ramp(fibre, [(.36, (.62, .60, .58)), (.56, (1, 1, 1))]), pores)
    facing = g.n('ShaderNodeVectorTransform', vector_type='NORMAL', convert_from='WORLD', convert_to='OBJECT')
    g.l(g.n('ShaderNodeNewGeometry').outputs['Normal'], facing.inputs[0])
    n = g.n('ShaderNodeSeparateXYZ')
    g.l(facing.outputs[0], n.inputs[0])
    end = g.mth('GREATER_THAN', g.mth('ABSOLUTE', n.outputs[2]), .8)
    tone = times(tone, ends, end)                                  # end grain drinks the oil and goes darker
    tone = times(tone, ramp(noise_(38, 2, 1), [(.40, (.55, .53, .50)), (.52, (1, 1, 1))]), g.mth('MULTIPLY', end, .55))
    corner = g.n('ShaderNodeAmbientOcclusion', samples=8)
    corner.inputs['Distance'].default_value = .035
    tone = times(tone, ramp(corner.outputs['AO'], [(.30, (.35, .32, .30)), (.75, (1, 1, 1))]), .75)
    g.l(tone, g.b.inputs['Base Color'])
    g.l(g.mth('ADD', .34, g.mth('MULTIPLY', end, .2)), g.b.inputs['Roughness'])
    g.b.inputs['Specular IOR Level'].default_value = .42
    bump = g.n('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .22
    bump.inputs['Distance'].default_value = .0012
    g.l(fibre, bump.inputs['Height'])
    g.l(bump.outputs[0], g.b.inputs['Normal'])
    return g.m


def walnut(name, seed, pith):
    return wood(name, seed, pith, (.158, .080, .040), (.088, .042, .021), .85, (.62, .60, .58))


def maple(name, seed, pith):
    return wood(name, seed, pith, (.590, .405, .235), (.470, .295, .155), .45, (.74, .68, .60))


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

WOODS = {'X0': maple('X0', 1, (2.6, -3.4)), 'X1': walnut('X1', 2, (-3.0, 3.9)), 'Y0': walnut('Y0', 3, (-3.6, 2.8)), 'Y1': maple('Y1', 4, (3.1, 3.7)),
         'Z0': walnut('Z0', 5, (-4.2, -3.0)), 'Z1': maple('Z1', 6, (4.0, -3.2))}
for bar in WOODS:
    build(bar, WOODS[bar], 'left')
    build(bar, clay, 'right')
only_left, only_right = bpy.data.collections.new('finished'), bpy.data.collections.new('clay')
both = bpy.data.collections.new('puzzle')    # the key light is kept off the backdrop, where it would glare
for ob in halves['left']:
    only_left.objects.link(ob)
    both.objects.link(ob)
for ob in halves['right']:
    only_right.objects.link(ob)
    both.objects.link(ob)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under the standing pair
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
local.inputs['Rotation'].default_value = (0, 0, -YAW)
g.l(g.n('ShaderNodeNewGeometry').outputs['Position'], local.inputs[0])
at_ = g.n('ShaderNodeSeparateXYZ')
g.l(local.outputs[0], at_.inputs[0])


def spot(x0, y0, hx, hy, rad, amount):
    dx = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[0], x0)), hx), 0)
    dy = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[1], y0)), hy), 0)
    r2 = g.mth('ADD', g.mth('MULTIPLY', dx, dx), g.mth('MULTIPLY', dy, dy))
    return g.mth('SUBTRACT', 1, g.mth('MULTIPLY', amount, g.mth('EXPONENT', g.mth('MULTIPLY', r2, -1 / rad ** 2))))


contact = g.mth('MULTIPLY', spot(0, 0, 2 * UNIT, UNIT, .10, .9), spot(0, 0, 2 * UNIT, UNIT, .40, .55))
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
up, far, look = math.radians(22), 6.5, Vector((0, 0, HALF * UNIT))
cam.location = look + Vector((0, -math.cos(up), math.sin(up))) * far
aim(cam, look)


def area(at_, size, power, target=(0, 0, .5), tall=None, only=None):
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


area((-2.4, -2.0, 2.5), .8, 120, only=both)                   # key, from the left and above
area((-.6, -3.4, .7), 1.4, 52, only=only_left)                # soft front fill on the wood
area((2.3, -2.4, 1.5), 1.4, 92, only=only_right)              # fill on the clay
area((1.7, 1.7, 1.7), .5, 110, tall=1.6, only=only_right)     # rims from behind
area((-1.7, 1.7, 1.7), .5, 70, tall=1.6, only=only_left)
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
