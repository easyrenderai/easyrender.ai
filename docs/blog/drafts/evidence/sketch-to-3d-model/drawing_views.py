# The plate with the side table of simple.py drawn from the front and in three-quarter view. The lines come from
# Blender's Freestyle, so every hidden edge is hidden by the model and not by hand. Two steps, from the repo root:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/sketch-to-3d-model/drawing_views.py -- <folder>
#   python3 docs/blog/drafts/evidence/sketch-to-3d-model/drawing_views.py <folder>       (needs Pillow)
# then cwebp -q 90 -m 6 <folder>/drawing-views.png -o drawing-views.webp
import json
import os
import sys

OUT = sys.argv[-1]
PX, ORTHO = 1600, .75
W, D, H, TOP, LEG = .50, .40, .55, .03, .04
NOTES = os.path.join(OUT, 'drawing-views.json')


def render():
    import bpy
    from bpy_extras.object_utils import world_to_camera_view
    from mathutils import Vector

    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene

    def flat(name, grey):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        t = m.node_tree
        t.nodes.clear()
        e = t.nodes.new('ShaderNodeEmission')
        e.inputs[0].default_value = (grey, grey, grey, 1)
        t.links.new(e.outputs[0], t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
        return m

    paper, tint = flat('paper', 1), flat('depth', .78)

    def box(size, at):
        bpy.ops.mesh.primitive_cube_add(size=1, location=at)
        o = bpy.context.object
        o.scale = size
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        o.data.materials.append(paper)
        o.data.materials.append(tint)
        for p in o.data.polygons:                  # the sides that run in depth, edge-on from the front
            p.material_index = int(p.normal.x > .5)

    box((W, D, TOP), (0, 0, H - TOP / 2))
    box((W - .10, D - .10, .02), (0, 0, .17))
    legs = [(x * (W / 2 - LEG / 2 - .01), y * (D / 2 - LEG / 2 - .01)) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for x, y in legs:
        box((LEG, LEG, H - TOP), (x, y, (H - TOP) / 2))
    s.world = bpy.data.worlds.new('w')
    s.world.use_nodes = True
    s.world.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
    s.view_settings.view_transform = 'Standard'
    s.render.engine = 'CYCLES'
    s.cycles.samples = 16
    s.render.resolution_x = s.render.resolution_y = PX
    s.render.use_freestyle = True
    fs = bpy.context.view_layer.freestyle_settings
    line = fs.linesets[0] if fs.linesets else fs.linesets.new('lines')
    line.select_border = False
    if line.linestyle is None:
        line.linestyle = bpy.data.linestyles.new('style')
    line.linestyle.thickness = 11
    line.linestyle.caps = 'BUTT'
    cam = bpy.data.cameras.new('camera')
    co = bpy.data.objects.new('camera', cam)
    s.collection.objects.link(co)
    s.camera = co
    middle, notes = Vector((0, 0, H / 2)), {}
    for view, way in (('front', Vector((0, -1, 0))), ('quarter', Vector((.72, -1, .5)))):
        cam.type = 'ORTHO' if view == 'front' else 'PERSP'
        cam.ortho_scale, cam.lens = ORTHO, 60
        co.location = middle + way.normalized() * 1.7
        co.rotation_euler = (middle - co.location).to_track_quat('-Z', 'Y').to_euler()
        bpy.context.view_layer.update()
        heights = (.33, .33, .33, .285)      # leg 4 shows only between the top and the shelf
        notes[view] = [[v * PX for v in world_to_camera_view(s, co, Vector((x, y, z)))[:2]] for (x, y), z in zip(legs, heights)]
        s.render.filepath = os.path.join(OUT, f'view-{view}.png')
        bpy.ops.render.render(write_still=True)
    with open(NOTES, 'w') as f:
        json.dump(notes, f)


def plate():
    from PIL import Image, ImageChops, ImageDraw, ImageFont

    with open(NOTES) as f:
        notes = json.load(f)
    wide, high, panel = 1600, 860, 800
    sheet = Image.new('RGB', (wide * 2, high * 2), 'white')
    pen = ImageDraw.Draw(sheet)
    # squares of 5 cm behind the front view: the table is exactly 10 across and 11 up
    zoom = 1.13
    for view, left, moved in (('front', 0, 0), ('quarter', panel * 2, 0)):
        im = Image.open(os.path.join(OUT, f'view-{view}.png')).convert('RGB')
        size = round(PX * zoom * (1 if view == 'front' else 1.06))
        im = im.resize((size, size), Image.LANCZOS)
        x0, y0 = left + panel - size // 2, high - size // 2 + moved
        if view == 'front':
            unit = size / ORTHO
            cx, cy = x0 + size / 2, y0 + size / 2
            for i in range(11):
                x = cx + (i * .05 - W / 2) * unit
                pen.line((x, cy - H / 2 * unit, x, cy + H / 2 * unit), fill=(178, 178, 178), width=3)
            for i in range(12):
                y = cy + (i * .05 - H / 2) * unit
                pen.line((cx - W / 2 * unit, y, cx + W / 2 * unit, y), fill=(178, 178, 178), width=3)
        layer = Image.new('RGB', sheet.size, 'white')
        layer.paste(im, (x0, y0))
        merged = ImageChops.multiply(sheet.crop((left, 0, left + panel * 2, high * 2)), layer.crop((left, 0, left + panel * 2, high * 2)))
        sheet.paste(merged, (left, 0))
        pen = ImageDraw.Draw(sheet)
        for i, (x, y) in enumerate(notes[view][:2] if view == 'front' else notes[view]):
            px, py, r = x0 + x / PX * size, y0 + size - y / PX * size, 76
            pen.ellipse((px - r, py - r, px + r, py + r), fill=(17, 17, 17), outline='white', width=8)
            pen.text((px, py), str(i + 1), fill='white', anchor='mm', font=ImageFont.load_default(100))
    sheet.resize((wide, high), Image.LANCZOS).save(os.path.join(OUT, 'drawing-views.png'))


if '--' in sys.argv:
    render()
else:
    plate()
