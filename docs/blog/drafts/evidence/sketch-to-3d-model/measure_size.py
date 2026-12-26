# What does Size (empty_display_size) of a reference image measure in Blender, and does
#   real size x longest side in px / px the piece takes
# put the drawing at its real size? Blender's own viewport is drawn off screen and measured.
# From the repo root:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/sketch-to-3d-model/measure_size.py -- <folder for the pictures>
import os
import sys

import bpy
import gpu
import numpy as np
from mathutils import Matrix

OUT = sys.argv[sys.argv.index('--') + 1:][0]
HERE = os.path.dirname(os.path.abspath(__file__))
PX, SPAN = 6000, 1.2                       # pixels and metres across the viewport picture
REAL = {'x': .50, 'z': .55}                # the table in the drawing, from simple.py

bpy.ops.wm.read_homefile(use_factory_startup=True, use_empty=False)
gpu.init()
scene, layer = bpy.context.scene, bpy.context.view_layer
for ob in list(scene.objects):
    bpy.data.objects.remove(ob)
area = next(a for a in bpy.data.screens['Layout'].areas if a.type == 'VIEW_3D')
region = next(r for r in area.regions if r.type == 'WINDOW')
view = area.spaces.active
view.overlay.show_overlays = True
for name in ('show_floor', 'show_axis_x', 'show_axis_y', 'show_axis_z', 'show_cursor', 'show_text', 'show_object_origins', 'show_relationship_lines'):
    setattr(view.overlay, name, False)
view.shading.type = 'SOLID'
view.shading.light = 'FLAT'
view.shading.color_type = 'OBJECT'
view.shading.show_object_outline = False    # it would make the ruler 2 px wider
view.shading.background_type = 'VIEWPORT'
view.shading.background_color = (0, .2, 0)
view.show_gizmo = False
screen = gpu.types.GPUOffScreen(PX, PX, format='RGBA8')
# front view, orthographic: x to the right, z up, looking along +y
FRONT = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, -5), (0, 0, 0, 1)))
ORTHO = Matrix(((2 / SPAN, 0, 0, 0), (0, 2 / SPAN, 0, 0), (0, 0, -.1, 0), (0, 0, 0, 1)))


def picture():
    layer.update()
    screen.draw_view3d(scene, layer, view, region, FRONT, ORTHO, do_color_management=False)
    data = screen.texture_color.read()
    data.dimensions = PX * PX * 4
    return np.array(data, dtype=np.float32).reshape(PX, PX, 4)[..., :3] / 255


def extent(mask):
    """Left, right, bottom and top of a mask, in viewport pixels."""
    xs, zs = np.where(mask.any(0))[0], np.where(mask.any(1))[0]
    return xs[0], xs[-1] + 1, zs[0], zs[-1] + 1


def reference(image, size):
    ob = bpy.data.objects.new(image.name, None)
    ob.empty_display_type = 'IMAGE'
    ob.data = image
    ob.empty_display_size = size
    ob.rotation_euler.x = np.pi / 2          # as Blender places it when added from the front view
    scene.collection.objects.link(ob)
    return ob


def crop(source, name, left, right, bottom, top):
    w, h = source.size
    px = np.array(source.pixels[:], dtype=np.float32).reshape(h, w, 4)[bottom:top, left:right]
    out = bpy.data.images.new(name, right - left, top - bottom)
    out.pixels = px.ravel()
    out.update()
    return out


def piece(image):
    """The box round every line darker than half grey, in image pixels."""
    w, h = image.size
    px = np.array(image.pixels[:], dtype=np.float32).reshape(h, w, 4)[..., 0]
    return extent(px < .5)


# the ruler: a mesh box of known width and height gives pixels per metre in this very picture
bpy.ops.mesh.primitive_cube_add(size=1)
box = bpy.context.object
box.scale = (REAL['x'], .1, REAL['z'])
box.color = (1, 0, 1, 1)
box.select_set(False)
shot = picture()
a, b, c, d = extent(shot[..., 0] > .5)
SCALE_X, SCALE_Z = (b - a) / REAL['x'], (d - c) / REAL['z']
print(f'RULER box 0.50 x 0.55 m drawn as {b - a} x {d - c} px: {SCALE_X:.1f} and {SCALE_Z:.1f} px per metre, 1 px = {1000 / SCALE_X:.2f} mm')
EDGE = (a, b, c, d)
box.hide_set(True)

square = bpy.data.images.load(os.path.join(HERE, 'side-front.webp'))
images = [('square', square), ('landscape', crop(square, 'landscape', 0, 1200, 130, 1070)), ('portrait', crop(square, 'portrait', 170, 1030, 0, 1200))]

print('\nTEST A: Size = 1 m. How big is the picture in the viewport?')
for name, image in images:
    ob = reference(image, 1)
    left, right, low, top = extent(picture()[..., 0] > .5)
    w, h = image.size
    print(f'  {name:9} {w} x {h} px -> {(right - left) / SCALE_X:.4f} x {(top - low) / SCALE_Z:.4f} m, longest side {max((right - left) / SCALE_X, (top - low) / SCALE_Z):.4f} m')
    bpy.data.objects.remove(ob)

print('\nTEST B: Size = 0.50 x longest side / px the piece takes in width')
for name, image in images:
    x0, x1, z0, z1 = piece(image)
    size = REAL['x'] * max(image.size) / (x1 - x0)
    ob = reference(image, size)
    shot = picture()
    left, right, low, top = extent(shot[..., 0] > .5)
    ink = (shot[..., 0] < .5)
    ink[:, :left + 12] = ink[:, right - 12:] = False
    ink[:low + 12] = ink[top - 12:] = False
    p = extent(ink)
    wide, tall = (p[1] - p[0]) / SCALE_X, (p[3] - p[2]) / SCALE_Z
    print(f'  {name:9} piece {x1 - x0} x {z1 - z0} px, Size {size:.4f} m -> table {wide * 1000:.2f} x {tall * 1000:.2f} mm, error {(wide - .5) * 1000:+.2f} mm in width, {(tall - .55) * 1000:+.2f} mm in height')
    if name == 'square':
        print(f'            against the 0.50 m box: left edge {(p[0] - EDGE[0]) / SCALE_X * 1000:+.2f} mm, right edge {(p[1] - EDGE[1]) / SCALE_X * 1000:+.2f} mm')
        keep = shot[::4, ::4]
        out = bpy.data.images.new('check', keep.shape[1], keep.shape[0])
        out.pixels = np.dstack([keep, np.ones(keep.shape[:2], np.float32)]).astype(np.float32).ravel()
        out.filepath_raw = os.path.join(OUT, 'measure.png')
        out.file_format = 'PNG'
        out.save()
    bpy.data.objects.remove(ob)

# the lines have a thickness: the same sum with the width between the middles of the outer lines
x0, x1, _, _ = piece(square)
LINE = 4                                   # px, linestyle.thickness in simple.py
outside, middle = REAL['x'] * 1200 / (x1 - x0), REAL['x'] * 1200 / (x1 - x0 - LINE)
print(f'\nLINES  measured from middle to middle of the {LINE} px lines: Size {middle:.4f} m instead of {outside:.4f}, {(middle / outside - 1) * REAL["x"] * 1000:.1f} mm more on the width')
