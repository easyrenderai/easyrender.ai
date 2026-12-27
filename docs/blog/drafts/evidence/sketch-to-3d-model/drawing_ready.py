# The plate with a drawing that is ready and one that is not. Line art from a model (Blender's Freestyle), then the
# faults are added with Pillow: open outlines, dimensions on top and a second piece on the sheet. From the repo root:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/sketch-to-3d-model/drawing_ready.py -- <folder>
#   python3 docs/blog/drafts/evidence/sketch-to-3d-model/drawing_ready.py <folder>       (needs Pillow)
# then cwebp -q 90 -m 6 <folder>/drawing-ready.png -o drawing-ready.webp
import json
import os
import sys

OUT = sys.argv[-1]
PX = 1600
W, D, H, TOP, LEG = .50, .40, .55, .03, .04
NOTES = os.path.join(OUT, 'drawing-ready.json')


def render():
    import bpy
    from bpy_extras.object_utils import world_to_camera_view
    from mathutils import Vector

    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    paper = bpy.data.materials.new('paper')
    paper.use_nodes = True
    t = paper.node_tree
    t.nodes.clear()
    e = t.nodes.new('ShaderNodeEmission')
    t.links.new(e.outputs[0], t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    table, stool = [], []

    def box(size, at):
        bpy.ops.mesh.primitive_cube_add(size=1, location=at)
        o = bpy.context.object
        o.scale = size
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        o.data.materials.append(paper)
        table.append(o)

    def round_part(radius, high, at, lean=(0, 0, 1)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=radius, depth=high, location=at)
        o = bpy.context.object
        o.rotation_euler = Vector(lean).to_track_quat('Z', 'Y').to_euler()
        bpy.ops.object.shade_smooth_by_angle(angle=.6)
        o.data.materials.append(paper)
        stool.append(o)

    box((W, D, TOP), (0, 0, H - TOP / 2))
    box((W - .10, D - .10, .02), (0, 0, .17))
    for x in (-1, 1):
        for y in (-1, 1):
            box((LEG, LEG, H - TOP), (x * (W / 2 - LEG / 2 - .01), y * (D / 2 - LEG / 2 - .01), (H - TOP) / 2))
    round_part(.17, .035, (0, 0, .4325))
    for x, y in ((0, -1), (.866, .5), (-.866, .5)):
        round_part(.014, .43, (x * .125, y * .125, .21), (-x * .10, -y * .10, 1))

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
    line.linestyle.thickness = 13
    cam = bpy.data.cameras.new('camera')
    cam.lens = 60
    co = bpy.data.objects.new('camera', cam)
    s.collection.objects.link(co)
    s.camera = co
    middle = Vector((0, 0, H / 2))
    co.location = middle + Vector((.72, -1, .5)).normalized() * 1.7
    co.rotation_euler = (middle - co.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.view_layer.update()
    for name, shown in (('table', table), ('stool', stool)):
        for o in table + stool:
            o.hide_render = o not in shown
        s.render.filepath = os.path.join(OUT, f'ready-{name}.png')
        bpy.ops.render.render(write_still=True)
    # places on the table, in pixels of the picture, for the faults
    x, y, out = W / 2, D / 2, .055
    spots = {
        'top_left': (-x, .03, H), 'edge': (.02, -y, H - TOP / 2),
        'foot_left': (-x + .03, -y + .03, 0), 'foot_right': (x - .03, y - .03, 0), 'shelf': (-.02, -.15, .17),
        'wide_a': (-x, y, H + .012), 'wide_b': (x, y, H + .012), 'wide_a2': (-x, y, H + .085), 'wide_b2': (x, y, H + .085),
        'high_a': (x + .012, y, H), 'high_b': (x + .012, y, 0), 'high_a2': (x + out * 1.5, y, H), 'high_b2': (x + out * 1.5, y, 0),
    }
    with open(NOTES, 'w') as f:
        json.dump({k: [v * PX for v in world_to_camera_view(s, co, Vector(p))[:2]] for k, p in spots.items()}, f)


def plate():
    from PIL import Image, ImageChops, ImageDraw, ImageFont

    with open(NOTES) as f:
        spots = json.load(f)
    wide, high, k = 1600, 900, 2
    ink, grey = (17, 17, 17), (228, 228, 228)
    sheet = Image.new('RGB', (wide * k, high * k), grey)
    pen = ImageDraw.Draw(sheet)
    edge, gap = 36 * k, 36 * k
    paper_w = (wide * k - 2 * edge - gap) // 2
    papers = [(edge, edge, edge + paper_w, high * k - edge), (edge + paper_w + gap, edge, wide * k - edge, high * k - edge)]
    for box in papers:
        pen.rounded_rectangle(box, 14 * k, fill='white')

    def place(name, size, cx, cy, wounds=()):
        im = Image.open(os.path.join(OUT, f'ready-{name}.png')).convert('RGB')
        hurt = ImageDraw.Draw(im)
        for spot, r in wounds:
            x, y = spots[spot]
            hurt.ellipse((x - r, PX - y - r, x + r, PX - y + r), fill='white')
        im = im.resize((size, size), Image.LANCZOS)
        layer = Image.new('RGB', sheet.size, 'white')
        layer.paste(im, (round(cx - size / 2), round(cy - size / 2)))
        sheet.paste(ImageChops.multiply(sheet, layer))
        return lambda spot: (cx - size / 2 + spots[spot][0] / PX * size, cy + size / 2 - spots[spot][1] / PX * size)

    def middle(box):
        return (box[0] + box[2]) / 2, (box[1] + box[3]) / 2

    cx, cy = middle(papers[0])
    place('table', 1560, cx, cy + 40)
    cx, cy = middle(papers[1])
    at = place('table', 1240, cx - 130, cy - 40, [('top_left', 85), ('edge', 85), ('foot_left', 75), ('foot_right', 75), ('shelf', 85)])
    place('stool', 800, cx + 500, cy + 505)
    pen = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(92)

    def dimension(a, b, a0, b0, text):
        (x0, y0), (x1, y1) = at(a), at(b)
        for foot, tip in ((a0, (x0, y0)), (b0, (x1, y1))):
            pen.line((*at(foot), *tip), fill=ink, width=5)
        pen.line((x0, y0, x1, y1), fill=ink, width=7)
        long = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** .5
        ux, uy = (x1 - x0) / long, (y1 - y0) / long
        for (x, y), way in (((x0, y0), 1), ((x1, y1), -1)):
            pen.polygon([(x, y), (x + way * ux * 46 - uy * 17, y + way * uy * 46 + ux * 17), (x + way * ux * 46 + uy * 17, y + way * uy * 46 - ux * 17)], fill=ink)
        mx, my = (x0 + x1) / 2, (y0 + y1) / 2
        half = font.getlength(text) / 2 + 14
        pen.rectangle((mx - half, my - 48, mx + half, my + 48), fill='white')
        pen.text((mx, my), text, fill=ink, font=font, anchor='mm')

    dimension('wide_a2', 'wide_b2', 'wide_a', 'wide_b', '50')
    dimension('high_a2', 'high_b2', 'high_a', 'high_b', '55')
    for box, is_ready in zip(papers, (True, False)):       # a tick and a cross need no translation
        r = 62
        x, y = box[0] + 56 + r, box[1] + 56 + r
        pen.ellipse((x - r, y - r, x + r, y + r), fill=ink if is_ready else 'white', outline=ink, width=10)
        if is_ready:
            pen.line((x - 28, y + 2, x - 7, y + 24, x + 29, y - 22), fill='white', width=14, joint='curve')
        else:
            pen.line((x - 22, y - 22, x + 22, y + 22), fill=ink, width=14)
            pen.line((x - 22, y + 22, x + 22, y - 22), fill=ink, width=14)
    sheet.resize((wide, high), Image.LANCZOS).save(os.path.join(OUT, 'drawing-ready.png'))


if '--' in sys.argv:
    render()
else:
    plate()
