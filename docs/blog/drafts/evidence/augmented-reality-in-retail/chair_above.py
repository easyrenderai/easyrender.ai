# The swivel chair of the showcase seen from above, in a plain dark studio. Mesh, texture and material untouched.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/augmented-reality-in-retail/chair_above.py -- <out.png> 1280 <samples> <elevation> <azimuth>
# then cwebp -q 90 -m 6 -sharp_yuv.
import math
import os
import sys

import bpy
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
UP, ROUND = math.radians(float(ARGS[3])), math.radians(float(ARGS[4]))
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), *['..'] * 5))

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'apps/web/public/showcase/swivel-chair.glb'))
meshes = [o for o in sc.objects if o.type == 'MESH']
bpy.context.view_layer.update()
points = [o.matrix_world @ v.co for o in meshes for v in o.data.vertices]
low = Vector([min(p[i] for p in points) for i in range(3)])
high = Vector([max(p[i] for p in points) for i in range(3)])
mid = (low + high) / 2

floor = bpy.data.materials.new('floor')
floor.use_nodes = True
shader = floor.node_tree.nodes['Principled BSDF']
shader.inputs['Base Color'].default_value = (.026, .0265, .028, 1)
shader.inputs['Roughness'].default_value = .85
shader.inputs['Specular IOR Level'].default_value = .2
bpy.ops.mesh.primitive_plane_add(size=60, location=(mid.x, mid.y, low.z))
bpy.context.object.data.materials.append(floor)


def aim(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()


cam = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
cam.data.lens = 70
sc.collection.objects.link(cam)
sc.camera = cam
sc.render.resolution_x = int(ARGS[1])
sc.render.resolution_y = int(ARGS[1]) * 3 // 4
view = Vector((math.sin(ROUND) * math.cos(UP), -math.cos(ROUND) * math.cos(UP), math.sin(UP)))
cam.location = mid + view * 4
aim(cam, mid)
bpy.context.view_layer.update()
# back off and centre until the whole chair sits inside the frame with air round it
from bpy_extras.object_utils import world_to_camera_view

look, far = mid.copy(), 4.0
for _ in range(12):
    cam.location = look + view * far
    aim(cam, look)
    bpy.context.view_layer.update()
    seen = [world_to_camera_view(sc, cam, p) for p in points[::7]]
    left, right = min(p.x for p in seen), max(p.x for p in seen)
    down, top = min(p.y for p in seen), max(p.y for p in seen)
    wide = 2 * far * math.tan(cam.data.angle_x / 2)
    axes = cam.matrix_world.to_3x3()
    look += axes.col[0] * ((left + right) / 2 - .5) * wide + axes.col[1] * ((down + top) / 2 - .5) * wide * .75
    far *= max((right - left) / .80, (top - down) / .80)


def area(at, size, power):
    light = bpy.data.lights.new('light', 'AREA')
    light.size, light.energy = size, power
    ob = bpy.data.objects.new('light', light)
    sc.collection.objects.link(ob)
    ob.location = mid + Vector(at)
    aim(ob, mid)


area((-1.6, -1.2, 2.6), 2.2, 92)
area((2.2, .8, 1.8), 2.4, 34)
world = bpy.data.worlds.new('world')
sc.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = .22
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for device in prefs.devices:
    device.use = device.type == 'METAL'
sc.cycles.device = 'GPU'
sc.cycles.samples = int(ARGS[2])
sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'Standard'
sc.render.filepath = ARGS[0]
bpy.ops.render.render(write_still=True)
print('SIZE', tuple(round(v, 3) for v in high - low))
