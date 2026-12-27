# Blender's own 3D view, drawn off screen: the front drawing as a reference image at the Size worked out in
# measure_size.py, and the first three boxes of the table laid over it. From the repo root:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/sketch-to-3d-model/tracing_view.py -- <out.png>
import math
import os
import sys

import bpy
import gpu
import numpy as np
from mathutils import Matrix, Vector

OUT = sys.argv[sys.argv.index('--') + 1:][0]
HERE = os.path.dirname(os.path.abspath(__file__))
WIDE, HIGH, SCALE = 1600, 1000, 2          # drawn twice as large, then averaged
SIZE = .50 * 1200 / 804

bpy.ops.wm.read_homefile(use_factory_startup=True, use_empty=False)
gpu.init()
scene, layer = bpy.context.scene, bpy.context.view_layer
for ob in list(scene.objects):
    bpy.data.objects.remove(ob)
area = next(a for a in bpy.data.screens['Layout'].areas if a.type == 'VIEW_3D')
region = next(r for r in area.regions if r.type == 'WINDOW')
view = area.spaces.active
view.overlay.show_text = view.overlay.show_cursor = view.overlay.show_object_origins = False
view.overlay.show_wireframes = True
view.shading.color_type = 'OBJECT'
view.show_gizmo = False

image = bpy.data.images.load(os.path.join(HERE, 'side-front.webp'))
ref = bpy.data.objects.new('reference', None)
ref.empty_display_type, ref.data, ref.empty_display_size = 'IMAGE', image, SIZE
ref.rotation_euler.x = math.pi / 2
ref.location = (0, .30, .275)              # middle of the drawing at half the height of the table
scene.collection.objects.link(ref)
ref.use_empty_image_alpha = True
ref.color[3] = .35                        # Opacity in the panel
ref.empty_image_depth = 'FRONT'           # Depth in the panel


def box(size, at):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    ob = bpy.context.object
    ob.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.color = (.06, .20, .55, 1)
    ob.select_set(False)
    return ob


box((.50, .40, .03), (0, 0, .535))
box((.04, .04, .52), (-.22, .17, .26))
leg = box((.04, .04, .52), (-.22, -.17, .26))
leg.select_set(True)                      # the piece being placed, with Blender's orange outline
layer.objects.active = leg
layer.update()
way = Vector((0, -1, 0))
eye = Vector((0, 0, .275)) + way * 3
turn = (-way).to_track_quat('-Z', 'Y').to_matrix().to_4x4()
look = (Matrix.Translation(eye) @ turn).inverted()
half = .345
ortho = Matrix(((1 / (half * WIDE / HIGH), 0, 0, 0), (0, 1 / half, 0, 0), (0, 0, -.1, 0), (0, 0, 0, 1)))
w, h = WIDE * SCALE, HIGH * SCALE
screen = gpu.types.GPUOffScreen(w, h, format='RGBA8')
screen.draw_view3d(scene, layer, view, region, look, ortho, do_color_management=True)
data = screen.texture_color.read()
data.dimensions = w * h * 4
px = np.array(data, dtype=np.float32).reshape(HIGH, SCALE, WIDE, SCALE, 4).mean((1, 3)) / 255
px[..., 3] = 1
out = bpy.data.images.new('view', WIDE, HIGH)
out.pixels = px.ravel()
out.filepath_raw, out.file_format = OUT, 'PNG'
out.save()
