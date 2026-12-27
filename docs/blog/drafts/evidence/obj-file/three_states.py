# Opens one OBJ from a folder and renders it. Run it once for each folder, with the same camera and light:
# all the files, the OBJ alone, and the OBJ with its MTL but without the picture.
#   blender -b --factory-startup -P three_states.py -- <folder>/<name>.obj <out.png> <pixels> <samples> [angle] [height in degrees] [distance] [aim]
# The picture in the guide: 600 pixels, 256 samples and the default view, joined with join.py.
import math
import sys

import bmesh
import bpy
from mathutils import Vector

src, png, size, samples, *rest = sys.argv[sys.argv.index('--') + 1:]
angle = math.radians(float(rest[0]) if rest else 320)
raised = float(rest[1]) if len(rest) > 1 else 15
far = float(rest[2]) if len(rest) > 2 else 1.47
aim_at = float(rest[3]) if len(rest) > 3 else .8
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
bpy.ops.wm.obj_import(filepath=src)
o = next(x for x in bpy.data.objects if x.type == 'MESH')
o.data.calc_loop_triangles()
print('OPENED', src.split('/')[-2], 'triangles', len(o.data.loop_triangles), 'size m', [round(v, 3) for v in o.dimensions],
      'pictures', [(i.name, tuple(i.size), i.has_data) for i in bpy.data.images])

# The export wrote one flat normal for each face, which draws facets on the rim. Smooth normals instead, the same
# in the three renders: the seams of the skin are joined so that the shading runs over them. No face is lost.
before = len(o.data.polygons)
bpy.context.view_layer.objects.active = o
o.select_set(True)
bpy.ops.mesh.customdata_custom_splitnormals_clear()
bm = bmesh.new()
bm.from_mesh(o.data)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
bm.to_mesh(o.data)
for p in o.data.polygons:
    p.use_smooth = True
o.data.set_sharp_from_angle(angle=math.radians(50))
assert len(o.data.polygons) == before, (before, len(o.data.polygons))

bpy.context.view_layer.update()
points = [o.matrix_world @ v.co for v in o.data.vertices]
low = [min(p[i] for p in points) for i in range(3)]
high = [max(p[i] for p in points) for i in range(3)]
o.location -= Vector(((low[0] + high[0]) / 2, (low[1] + high[1]) / 2, low[2]))
tall = high[2] - low[2]

floor = bpy.data.materials.new('floor')
floor.use_nodes = True
b = floor.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (.17, .17, .178, 1)
b.inputs['Roughness'].default_value = .55
# a floor that curves up into a wall behind the table, so there is no horizon
line = [(-6, 0), (1.6, 0)] + [(1.6 + 1.6 * math.sin(k * math.pi / 48), 1.6 - 1.6 * math.cos(k * math.pi / 48)) for k in range(1, 25)] + [(3.2, 9)]
verts = [(x, y, z) for y, z in line for x in (-12, 12)]
sweep = bpy.data.meshes.new('sweep')
sweep.from_pydata(verts, [], [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(len(line) - 1)])
for p in sweep.polygons:
    p.use_smooth = True
sweep.materials.append(floor)
ob = bpy.data.objects.new('sweep', sweep)
ob.rotation_euler.z = angle
sc.collection.objects.link(ob)

world = bpy.data.worlds.new('w')
sc.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (.10, .10, .105, 1)


def area(place, size, power, target=(0, 0, .25)):
    x, y, z = place                       # the light turns with the camera
    place = (x * math.cos(angle) - y * math.sin(angle), x * math.sin(angle) + y * math.cos(angle), z)
    light = bpy.data.lights.new('l', 'AREA')
    light.size, light.energy = size, power
    ob = bpy.data.objects.new('l', light)
    ob.location = place
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(ob)


area((-1.1, -1.9, 1.0), 1.8, 30)       # large and frontal, so that it does not rake the rim
area((1.7, -1.5, .7), 1.6, 12)
area((-.2, -.3, 2.3), 2.4, 9)           # straight above: from behind, it would graze the top

cam = bpy.data.cameras.new('c')
cam.lens = 85
co = bpy.data.objects.new('c', cam)
sc.collection.objects.link(co)
sc.camera = co
up, look = math.radians(raised), Vector((0, 0, tall * aim_at))
co.location = look + far * Vector((math.sin(angle) * math.cos(up), -math.cos(angle) * math.cos(up), math.sin(up)))
co.rotation_euler = (look - co.location).to_track_quat('-Z', 'Y').to_euler()

sc.render.engine = 'CYCLES'
try:
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'METAL'
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    sc.cycles.device = 'GPU'
except (KeyError, TypeError):
    pass
sc.cycles.samples = int(samples)
sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'Khronos PBR Neutral'
sc.render.resolution_x = int(size)
sc.render.resolution_y = int(size) * 28 // 25
sc.render.filepath = png
bpy.ops.render.render(write_still=True)
