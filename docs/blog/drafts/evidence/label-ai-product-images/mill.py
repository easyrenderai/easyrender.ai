# The product on the example page: a walnut pepper mill of our own, with no brand, in front of a sunny wall.
# Everything is modelled and lit here; no generator took part. One unit is 10 cm.
#   blender -b --factory-startup -P mill.py -- <out.png> 1440 256
# then cwebp -q 84 -m 6 -sharp_yuv -resize 720 720.
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, '..', '3d-product-rendering'), os.path.join(HERE, '..', 'product-photography-cost')]
sys.dont_write_bytecode = True
import headphones  # noqa: E402
from headphones import Nodes, rounded, spread  # noqa: E402
from camera import block, lathe  # noqa: E402

OUT, WIDTH, SAMPLES = sys.argv[sys.argv.index('--') + 1:][:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def turned(points, radii, count=220):
    return [tuple(p)[:2] for p in spread(rounded([(z, r, 0) for z, r in points], radii, 12), count)]


def place(name, bm, material, angle=30):
    ob = headphones.to_object(name, bm, material)
    ob.data.set_sharp_from_angle(angle=math.radians(angle))
    return ob


# materials
w = Nodes('walnut', (.16, .07, .03), .36)
where = w.node('ShaderNodeSeparateXYZ')
bend = w.node('ShaderNodeVectorMath', operation='MULTIPLY_ADD')
w.link(w.node('ShaderNodeTexCoord').outputs['Object'], bend.inputs[2])
swirl = w.node('ShaderNodeTexNoise')
swirl.inputs['Scale'].default_value = 1.1
stretch = w.node('ShaderNodeMapping')
stretch.inputs['Scale'].default_value = (1, 1, .35)
w.link(w.node('ShaderNodeTexCoord').outputs['Object'], stretch.inputs[0])
w.link(stretch.outputs[0], swirl.inputs['Vector'])
w.link(swirl.outputs['Color'], bend.inputs[0])
bend.inputs[1].default_value = (.30, .30, 0)
w.link(bend.outputs[0], where.inputs[0])
# growth rings round a heart that lies outside the mill, so the sides show long, slightly leaning lines
x, y = w.math('ADD', w.math('ADD', where.outputs[0], .62), w.math('MULTIPLY', where.outputs[2], .06)), w.math('ADD', where.outputs[1], .45)
far = w.math('SQRT', w.math('ADD', w.math('MULTIPLY', x, x), w.math('MULTIPLY', y, y)))
wander = w.math('MULTIPLY', w.noise(2.2, 4, (1, 1, .3)), .9)                     # no two rings are as wide or as dark
ring = w.math('FRACT', w.math('ADD', w.math('MULTIPLY', far, 19), wander))
ring = w.math('POWER', w.math('ABSOLUTE', w.math('SUBTRACT', w.math('MULTIPLY', ring, 2), 1)), 2.4)
fibre, pores = w.noise(1, 5, (46, 46, 1.6)), w.noise(1, 2, (120, 120, 5))
tone = w.math('ADD', w.math('MULTIPLY', ring, w.math('MULTIPLY', w.noise(1.3, 3, (1, 1, .4)), .62)), w.math('MULTIPLY', fibre, .62))
tone = w.math('ADD', tone, w.math('MULTIPLY', w.math('LESS_THAN', pores, .36), .16))
ramp = w.node('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = .20, (.150, .066, .027, 1)
ramp.color_ramp.elements[1].position, ramp.color_ramp.elements[1].color = .80, (.030, .012, .005, 1)
ramp.color_ramp.elements.new(.45).color = (.088, .036, .014, 1)
w.link(tone, ramp.inputs[0])
w.link(ramp.outputs[0], w.skin.inputs['Base Color'])
w.link(w.math('ADD', .27, w.math('MULTIPLY', fibre, .24)), w.skin.inputs['Roughness'])
w.bump(fibre, .10, .004)
brass = Nodes('brass', (.74, .50, .21), .24, 1.0)
plaster = Nodes('plaster', (.62, .47, .345), .9)
plaster.bump(plaster.math('ADD', plaster.noise(1.6, 6), plaster.math('MULTIPLY', plaster.noise(26, 3), .10)), .35, .06)
stone = Nodes('stone', (.72, .655, .57), .62)
spots = stone.node('ShaderNodeValToRGB')
spots.color_ramp.elements[0].position, spots.color_ramp.elements[0].color = .34, (.56, .485, .40, 1)
spots.color_ramp.elements[1].position, spots.color_ramp.elements[1].color = .60, (.76, .70, .615, 1)
stone.link(stone.noise(3.2, 8, (1, 1, 3.5)), spots.inputs[0])
stone.link(spots.outputs[0], stone.skin.inputs['Base Color'])
stone.bump(stone.noise(9, 7), .22, .02)
corn = Nodes('corn', (.022, .015, .011), .6)
corn.bump(corn.noise(38, 3), .9, .02)
leaf = Nodes('leaf', (.05, .08, .03), .6)

# the mill: a turned body, a dark gap, a turned head and a brass nut
FOOT = (.05, -.02, 0)
body = turned([(0, .0005), (0, .315), (.20, .315), (.34, .225), (.86, .170), (1.18, .262), (1.27, .262), (1.27, .0005)], [.020, .10, .16, .50, .13, .022])
place('body', lathe(body, FOOT, (8, 24), 'z', 160), w.material)
place('gap', lathe([(1.26, .0005), (1.26, .215), (1.30, .215), (1.30, .0005)], FOOT, (3, 24), 'z', 96), corn.material)
head = turned([(1.288, .0005), (1.288, .262), (1.40, .268), (1.50, .165), (1.60, .175), (1.80, .235), (1.985, .150), (2.0, .0005)], [.020, .07, .07, .09, .16, .12])
place('head', lathe(head, FOOT, (8, 24), 'z', 160), w.material)
nut = turned([(1.985, .0005), (1.985, .078), (2.012, .078), (2.022, .040), (2.045, .040), (2.075, .074), (2.150, .074), (2.180, .0005)], [.006, .008, .010, .012, .022, .035], 120)
place('nut', lathe(nut, FOOT, (8, 24), 'z', 128), brass.material)

# a stone ledge, a wall and a few peppercorns
place('ledge', block((9, 2.3, .9), .02, .02, (0, .15, -.45), (4, 8), 'z'), stone.material)
bm = bmesh.new()
bmesh.ops.create_grid(bm, x_segments=2, y_segments=2, size=8, matrix=Matrix.Translation((0, 1.28, 2)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
for name in ('grid', 'cell', 'length'):
    bm.loops.layers.uv.new(name)
place('wall', bm, plaster.material)
rng = random.Random(7)
spread_out = []
while len(spread_out) < 11:
    r = rng.uniform(.026, .033)
    p = Vector((rng.uniform(.46, 1.02), rng.uniform(-.62, -.12), r))
    if all((p - q).length > r + s + .004 for q, s in spread_out):
        spread_out.append((p, r))
for p, r in spread_out:
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=4, radius=r, matrix=Matrix.Translation(p))
    for name in ('grid', 'cell', 'length'):
        bm.loops.layers.uv.new(name)
    place('corn', bm, corn.material)


def aim(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()


# the sun, through a branch that stays out of the picture and only leaves its shadow
SUN = Vector((-2.6, -3.0, 3.1)).normalized()
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
sun.data.energy, sun.data.angle, sun.data.color = 4.6, math.radians(1.6), (1, .86, .68)
sc.collection.objects.link(sun)
sun.location = SUN * 8
aim(sun, (0, 0, 0))
side = SUN.cross(Vector((0, 0, 1))).normalized()
rise = side.cross(SUN)


def branch(root, tip, leaves, size, seed):
    """Olive-like leaves in pairs along a line, in the plane that faces the sun. Points are (sideways, up) on the wall."""
    bm, rng = bmesh.new(), random.Random(seed)
    for name in ('grid', 'cell', 'length'):
        bm.loops.layers.uv.new(name)
    middle = Vector((0, 1.28, 0)) + SUN * 5.2
    a, b = (middle + side * -p[0] + rise * p[1] for p in (root, tip))
    d = (b - a).normalized()
    n = d.cross(SUN).normalized()
    stem = [bm.verts.new(p) for p in (a - n * .018, a + n * .018, b + n * .006, b - n * .006)]
    bm.faces.new(stem)
    for i in range(leaves):
        for s in (-1, 1):
            at = a.lerp(b, (i + rng.uniform(.2, .8)) / leaves)
            way = (d * math.cos(s * rng.uniform(.6, 1.1)) + n * s * rng.uniform(.6, 1.0)).normalized()
            wide = SUN.cross(way).normalized()
            long = size * rng.uniform(.75, 1.15)
            bm.faces.new([bm.verts.new(at + way * long * (.5 - .5 * math.cos(math.pi * k / 10)) + wide * q * long * .13 * math.sin(math.pi * k / 10))
                          for q, ks in ((1, range(0, 11)), (-1, range(9, 0, -1))) for k in ks])
    place('branch', bm, leaf.material).visible_camera = False


branch((1.15, 3.3), (.30, 1.1), 10, .52, 3)
branch((1.9, 2.6), (1.0, .75), 9, .48, 11)
branch((-1.9, 3.5), (-.85, 2.25), 8, .50, 5)

fill = bpy.data.objects.new('fill', bpy.data.lights.new('fill', 'AREA'))
fill.data.size, fill.data.energy, fill.data.color = 3, 55, (.86, .92, 1)
fill.location = (3.2, -3.6, 2.4)
sc.collection.objects.link(fill)
aim(fill, (0, 0, .9))
world = bpy.data.worlds.new('world')
sc.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (.80, .88, 1, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = .38

cam = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
cam.data.lens, cam.data.sensor_width = 85, 36
sc.collection.objects.link(cam)
sc.camera = cam
cam.location = (.0, -7.6, 1.75)
aim(cam, (.12, 0, 1.02))
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = (cam.location - Vector((0, -.2, 1))).length
cam.data.dof.aperture_fstop = 1.6
sc.render.engine = 'CYCLES'
headphones.use_gpu(sc)
sc.cycles.samples = int(SAMPLES)
sc.cycles.use_denoising = True
sc.cycles.denoiser = 'OPENIMAGEDENOISE'
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.view_settings.exposure = .1
sc.render.resolution_x = sc.render.resolution_y = int(WIDTH)
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
