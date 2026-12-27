# Hero: the folding camera of camera.py, half in its real materials and half in clay with the mesh on it.
#   blender -b --factory-startup -P hero.py -- <out.png> 2560 256
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
import camera  # noqa: E402
import headphones  # noqa: E402  (camera.py adds its folder to the path)

OUT, WIDTH, SAMPLES = sys.argv[sys.argv.index('--') + 1:][:3]
YAW = math.radians(-33)          # the lens looks to the left, towards the finished half
CUT = .22                       # where the two halves meet, from the middle of the picture
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
looks, clay = camera.materials(), headphones.clay()
finished, bare, product = (bpy.data.collections.new(n) for n in ('finished', 'clay', 'product'))
made = camera.parts()
points = [Matrix.Rotation(YAW, 3, 'Z') @ v.co for _, _, bm in made for v in bm.verts]
middle = Vector([(min(p[i] for p in points) + max(p[i] for p in points)) / 2 for i in range(2)] + [0])
top = max(p.z for p in points)
for name, look, bm in made:
    bmesh.ops.transform(bm, matrix=Matrix.Translation(-middle) @ Matrix.Rotation(YAW, 4, 'Z'), verts=bm.verts)
    for is_left in (True, False):
        half = bm.copy()
        bmesh.ops.bisect_plane(half, geom=half.verts[:] + half.edges[:] + half.faces[:], plane_co=(CUT, 0, 0), plane_no=(1, 0, 0),
                               clear_outer=is_left, clear_inner=not is_left)
        if half.faces:
            ob = headphones.to_object(name, half, looks[look] if is_left else clay)
            ob.data.set_sharp_from_angle(angle=math.radians(32))
            product.objects.link(ob)
            (finished if is_left else bare).objects.link(ob)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under the body and the bed
g = headphones.Nodes('stage', (.022, .022, .024), .27)
g.skin.inputs['Specular IOR Level'].default_value = .45
m1, m2 = g.node('ShaderNodeMapping'), g.node('ShaderNodeMapping')
m1.inputs['Location'].default_value = (-.5, -.30, 0)
m2.inputs['Scale'].default_value = (1.5, 1.5, 0)
glow = g.node('ShaderNodeTexGradient', gradient_type='SPHERICAL')
g.link(g.node('ShaderNodeTexCoord').outputs['Window'], m1.inputs[0])
g.link(m1.outputs[0], m2.inputs[0])
g.link(m2.outputs[0], glow.inputs[0])
at = g.node('ShaderNodeSeparateXYZ')
g.link(g.node('ShaderNodeNewGeometry').outputs['Position'], at.inputs[0])


def spot(x, y, reach, amount):
    dx, dy = g.math('SUBTRACT', at.outputs[0], x), g.math('SUBTRACT', at.outputs[1], y)
    r2 = g.math('ADD', g.math('MULTIPLY', dx, dx), g.math('MULTIPLY', dy, dy))
    return g.math('SUBTRACT', 1, g.math('MULTIPLY', amount, g.math('EXPONENT', g.math('MULTIPLY', r2, -1 / reach ** 2))))


contact = 1.0
for at_x, at_y, reach, amount in ((-.5, .02, .45, .75), (.5, .02, .45, .75), (0, 0, .62, .6), (0, -.55, .55, .75), (0, -1.05, .50, .7)):
    p = Matrix.Rotation(YAW, 3, 'Z') @ Vector((at_x, at_y, 0)) - middle
    contact = g.math('MULTIPLY', contact, spot(p.x, p.y, reach, amount))
light = g.math('MULTIPLY', g.math('MULTIPLY', g.math('POWER', glow.outputs[1], 1.7), .165), g.node('ShaderNodeLightPath').outputs['Is Camera Ray'])
g.skin.inputs['Emission Color'].default_value = (.95, .97, 1, 1)
g.link(g.math('MULTIPLY', light, contact), g.skin.inputs['Emission Strength'])
bend = [(-9, 0)] + [(5 + 3 * math.sin(t * math.pi / 40), 3 - 3 * math.cos(t * math.pi / 40)) for t in range(21)] + [(8, 14)]
me = bpy.data.meshes.new('stage')
me.from_pydata([(x, y, z) for y, z in bend for x in (-20, 20)], [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(bend) - 1)])
me.materials.append(g.material)
for p in me.polygons:
    p.use_smooth = True
sc.collection.objects.link(bpy.data.objects.new('stage', me))


def aim(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()


cam = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
cam.data.lens = 85
sc.collection.objects.link(cam)
sc.camera = cam
up, far, look = math.radians(12), 9.8, Vector((.05, 0, top * .455))
cam.location = look + Vector((0, -math.cos(up), math.sin(up))) * far
aim(cam, look)


def area(place, size, power, target=(0, 0, .8), tall=None, only=None):
    lamp = bpy.data.lights.new('light', 'AREA')
    lamp.shape = 'RECTANGLE'
    lamp.size, lamp.size_y, lamp.energy = size, tall or size, power
    ob = bpy.data.objects.new('light', lamp)
    sc.collection.objects.link(ob)
    ob.location = place
    aim(ob, target)
    ob.visible_camera = False
    ob.light_linking.receiver_collection = only


area((-3.4, -1.3, 2.9), 1.0, 185, only=product)               # key, from the left and above
area((-.6, -4.2, 1.2), 1.8, 75, only=finished)                # soft front fill on the materials
area((2.6, -2.8, 1.8), 1.6, 95, only=bare)                    # fill on the clay
area((2.2, 2.2, 2.2), .6, 120, tall=2.0, only=bare)           # rims from behind
area((-1.6, 2.4, 2.8), .6, 190, tall=2.0, only=finished)
world = bpy.data.worlds.new('world')
sc.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = .010
sc.render.engine = 'CYCLES'
headphones.use_gpu(sc)
sc.cycles.samples = int(SAMPLES)
sc.cycles.use_denoising = True
sc.cycles.denoiser = 'OPENIMAGEDENOISE'
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.resolution_x = int(WIDTH)
sc.render.resolution_y = int(WIDTH) * 9 // 16
sc.render.image_settings.color_depth = '16'
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
