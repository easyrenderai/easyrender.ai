# An empty oak tabletop frame with a back strut, made from numbers only: mesh, UVs and wood grain.
# Real metres, front towards -Y, stands on Z = 0. Outside of the frame 180 x 240 mm.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/embed-3d-model/oak_frame.py -- glb <out.glb>
#   blender -b --factory-startup -P docs/blog/drafts/evidence/embed-3d-model/oak_frame.py -- hero <out.png> 2560 <samples>
# The hero then goes through ../line-sheet/post.py -- <in.png> <out.png> .10 and cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import sys

import bpy
import numpy as np
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
MODE, OUT = ARGS[0], ARGS[1]
IS_HERO = MODE == 'hero'

# --- sizes, in millimetres
W, H, D = 180, 240, 20          # outside of the frame and its depth
FACE = 28                       # width of the moulding
LEAN = math.radians(8)          # the frame leans back
OPEN = math.radians(26)         # angle between the frame and its strut
HINGE, THICK = 232, 5.5         # height of the hinge on the frame, thickness of the strut
CELL = 7.0                      # wireframe cell of the hero
ATLAS_W, ATLAS_H = 1024, 2048   # one picture for every wooden piece


def fillet(points, steps):
    """A closed outline [(x, y, radius)] with round corners: positions, normals and segment ids."""
    out = []
    n = len(points)
    area = sum(points[i][0] * points[(i + 1) % n][1] - points[(i + 1) % n][0] * points[i][1] for i in range(n))
    turn = 1 if area > 0 else -1
    for i, (x, y, r) in enumerate(points):
        p = Vector((x, y))
        a = (Vector(points[i - 1][:2]) - p).normalized()
        b = (Vector(points[(i + 1) % n][:2]) - p).normalized()
        na, nb = Vector((-a.y, a.x)) * turn, Vector((b.y, -b.x)) * turn   # outward, before and after
        half = a.angle(b) / 2
        cut = r / math.tan(half)
        convex = (a.x * b.y - a.y * b.x) * turn < 0
        centre = p + (a + b).normalized() * (r / math.sin(half))
        for k in range(steps + 1):
            normal = na.lerp(nb, k / steps).normalized() if na.angle(nb) < 3 else na
            out.append((centre + normal * (r if convex else -r), normal, cut))
    return [(q, nn) for q, nn, _ in out]


# Moulding section: u goes in from the outside edge, d goes back from the front.
SECTION = [(0, 0, 1.6), (10.5, 0, .7), (11.3, 2.0, .5), (FACE, 10.5, 1.0), (FACE, 13.5, .6), (22, 13.5, .5), (22, D, .7), (0, D, 1.2)]
STEPS = 4 if IS_HERO else 3

quads = []   # corners, normals, atlas uv (mm in the strip), strip, grid uv, cell size, is wood


def outline_grid(ring, is_fine):
    """Split a closed outline for the wireframe: a line on every corner and along long flats."""
    pts, lines = [], []
    n = len(ring)
    for i in range(n):
        (p, np_), (q, nq) = ring[i], ring[(i + 1) % n]
        size = (q - p).length
        cuts = max(1, round(size / CELL)) if is_fine else 1
        for k in range(cuts):
            pts.append((p.lerp(q, k / cuts), np_.lerp(nq, k / cuts).normalized()))
            lines.append(k > 0 or i % (STEPS + 1) == STEPS // 2)
    return pts, lines


def grid_lines(pts, run, is_line):
    """Where the wireframe draws its lines round an outline: (value, cell size) for each edge of it."""
    marks = []
    for i in range(len(pts)):
        if is_line(i) and (not marks or run[i] - marks[-1] > 2.2):
            marks.append(run[i])
    loop = [marks[-1] - run[-1]] + marks + [marks[0] + run[-1]]
    out = []
    for i in range(len(pts)):
        m = (run[i] + run[i + 1]) / 2
        j = max(k for k in range(len(loop) - 1) if loop[k] <= m)
        size = loop[j + 1] - loop[j]
        out.append((j + (run[i] - loop[j]) / size, j + (run[i + 1] - loop[j]) / size, size))
    return out


S_DIR = Vector((0, math.sin(LEAN), math.cos(LEAN)))    # up along the leaning frame
D_DIR = Vector((0, math.cos(LEAN), -math.sin(LEAN)))   # from the front of the frame to its back


def frame_point(x, s, d):
    p = Vector((x, 0, 0)) + S_DIR * s + D_DIR * (d - D)
    # The underside is planed level, so the frame rests flat on the table.
    p.z -= (D - d) * math.sin(LEAN) * max(0, 1 - s / FACE)
    return p


strips = []   # (length mm, perimeter mm, function from strip mm to the piece's own mm)


def rail(k):
    length = W if k in (0, 2) else H
    section, marked = outline_grid(fillet(SECTION, STEPS), IS_HERO)
    n = len(section)
    along = 2 * round((length - FACE) / CELL / 2) if IS_HERO else 1
    place = [lambda l, u: (l - W / 2, u), lambda l, u: (W / 2 - u, l), lambda l, u: (W / 2 - l, H - u), lambda l, u: (u - W / 2, H - l)][k]
    inward = [S_DIR, Vector((-1, 0, 0)), -S_DIR, Vector((1, 0, 0))][k]
    run = [0]
    for i in range(n):
        run.append(run[-1] + (section[(i + 1) % n][0] - section[i][0]).length)
    lines = grid_lines(section, run, lambda i: marked[i])
    strip = len(strips)
    strips.append((length, run[-1], [(run[i], section[i % n][0]) for i in range(n + 1)], k))

    def corner(i, c):
        (u, d), nn = section[i % n]
        l = u + (length - 2 * u) * c / along
        normal = inward * nn.x + D_DIR * nn.y
        if k == 0 and nn.x < -.5:
            normal = normal.lerp(Vector((0, 0, -1)), -nn.x).normalized()
        return frame_point(*place(l, u), d), normal, (l, run[i])

    for i in range(n):
        g0, g1, size = lines[i]
        for c in range(along):
            q = [corner(i, c), corner(i, c + 1), corner(i + 1, c + 1), corner(i + 1, c)]
            quads.append((q, strip, [(c, g0), (c + 1, g0), (c + 1, g1), (c, g1)], (length / along, size), True))


for index in range(4):
    rail(index)

# --- the strut: rear face through the hinge, top end cut flush to the frame, foot cut level
TILT = OPEN - LEAN
HINGE_AT = S_DIR * HINGE
RUN = Vector((0, math.sin(TILT), -math.cos(TILT)))
INTO = Vector((0, -math.cos(TILT), -math.sin(TILT)))
LONG = HINGE_AT.z / math.cos(TILT)


def strut():
    half = lambda lam: 16 + 6 * lam / LONG
    r = .9
    base = 16.0
    flat = fillet([(-base, 0, r), (base, 0, r), (base, THICK, r), (-base, THICK, r)], STEPS)
    pts, marked = [], []
    for i in range(len(flat)):
        (p, a), (q, b) = flat[i], flat[(i + 1) % len(flat)]
        cuts = 2 * round((q - p).length / CELL / 2) if (q - p).length > 12 else 1
        cuts = cuts if IS_HERO else 1
        pts += [(p.lerp(q, k / cuts), a.lerp(b, k / cuts).normalized()) for k in range(cuts)]
        marked += [k > 0 or i % (STEPS + 1) == STEPS // 2 for k in range(cuts)]
    n = len(pts)
    along = round(LONG / CELL) if IS_HERO else 1
    run = [0]
    for i in range(n):
        run.append(run[-1] + (pts[(i + 1) % n][0] - pts[i][0]).length * 1.2)
    lines = grid_lines(pts, run, lambda i: marked[i])
    strip = len(strips)
    strips.append((LONG, run[-1], [(run[i], Vector((pts[i % n][0].x * 1.2, pts[i % n][0].y))) for i in range(n + 1)], 4))

    def corner(i, c):
        p, nn = pts[i % n]
        zero = HINGE_AT + INTO * p.y
        top = p.y / math.tan(OPEN)
        bottom = zero.z / math.cos(TILT)
        lam = top + (bottom - top) * c / along
        x = p.x + math.copysign(half(lam) - base, p.x) * min(1, abs(p.x) / (base - r))
        return zero + RUN * lam + Vector((x, 0, 0)), Vector((nn.x, 0, 0)) + INTO * nn.y, (lam, run[i])

    for i in range(n):
        for c in range(along):
            q = [corner(i, c), corner(i, c + 1), corner(i + 1, c + 1), corner(i + 1, c)]
            quads.append((q, strip, [(c, lines[i][0]), (c + 1, lines[i][0]), (c + 1, lines[i][1]), (c, lines[i][1])], (LONG / along, lines[i][2]), True))
    # end grain: the outline read as a flat patch at the right of the atlas
    for c, normal, cap in ((0, -D_DIR, 5), (along, Vector((0, 0, -1)), 6)):
        loop = [corner(i, c)[0] for i in range(n)]
        deep = Vector((0, 0, 1)) if cap == 5 else Vector((0, 1, 0))
        low = min(p.dot(deep) for p in loop)
        caps.append(([(p, normal, (p.dot(deep) - low, p.x + 22)) for p in loop], cap))


caps = []
strut()

# --- the hinge, in brass: two leaves, a barrel and four screw heads
metal = []


def box(origin, ex, ey, ez):
    c = [origin + ex * i + ey * j + ez * k for i in (0, 1) for j in (0, 1) for k in (0, 1)]
    mid = origin + (ex + ey + ez) / 2
    for f in ((0, 1, 3, 2), (4, 5, 7, 6), (0, 1, 5, 4), (2, 3, 7, 6), (0, 2, 6, 4), (1, 3, 7, 5)):
        p = [c[i] for i in f]
        nn = (p[1] - p[0]).cross(p[2] - p[0]).normalized()
        nn = nn if nn.dot(p[0] - mid) > 0 else -nn
        metal.append([(q, nn) for q in p])


def cylinder(origin, axis, e1, radius, sides):
    e2 = axis.normalized().cross(e1)
    ring = [e1 * math.cos(2 * math.pi * i / sides) + e2 * math.sin(2 * math.pi * i / sides) for i in range(sides)]
    for i in range(sides):
        a, b = ring[i], ring[(i + 1) % sides]
        metal.append([(origin + a * radius, a), (origin + b * radius, b), (origin + axis + b * radius, b), (origin + axis + a * radius, a)])
    for end, nn in ((origin, -axis.normalized()), (origin + axis, axis.normalized())):
        metal.append([(end + a * radius, nn) for a in ring])


X = Vector((1, 0, 0))
LEAF = .6
box(X * -12 + S_DIR * (HINGE + .6), X * 24, S_DIR * 6.4, D_DIR * LEAF)
box(HINGE_AT + X * -12 + RUN * .8, X * 24, RUN * 8, -INTO * LEAF)
cylinder(HINGE_AT + X * -12 + (D_DIR - INTO).normalized() * .9, X * 24, S_DIR, 1.35, 14)
for x in (-7, 7):
    cylinder(S_DIR * (HINGE + 4.1) + X * x + D_DIR * LEAF, D_DIR * .45, X, 1.25, 12)
    cylinder(HINGE_AT + RUN * 5.2 + X * x - INTO * LEAF, -INTO * .45, X, 1.25, 12)


# --- oak: one solid function of (along, across, deep), read on every surface, so the grain runs the
# length of each piece, turns round its edges and shows as end grain on the cuts
def noise(p, seed):
    table = np.random.default_rng(seed).permutation(256)
    grad = np.random.default_rng(seed + 99).normal(size=(256, 3)).astype(np.float32)
    grad /= np.linalg.norm(grad, axis=1)[:, None]
    i = np.floor(p).astype(np.int64)
    f = (p - i).astype(np.float32)
    w = f * f * f * (f * (f * 6 - 15) + 10)
    total = np.zeros(p.shape[:-1], np.float32)
    for c in range(8):
        o = np.array([c & 1, c >> 1 & 1, c >> 2 & 1])
        j = i + o
        g = grad[table[(table[(table[j[..., 0] & 255] + j[..., 1]) & 255] + j[..., 2]) & 255]]
        k = np.where(o, w, 1 - w).prod(-1)
        total += k * (g * (f - o)).sum(-1)
    return total * 1.6


def oak(p, piece):
    """Linear RGB of the wood at p (millimetres: along, across, deep)."""
    rng = np.random.default_rng(40 + piece)
    p = p + rng.uniform(100, 900, 3) * [1, 0, 0]
    n = lambda a, b, s: noise(p / [a, b, b], 10 * piece + s)
    pith = [(-52, 34), (-40, 46), (-60, 26), (-46, 40), (-30, 60)][min(piece, 4)]
    warp = 3.4 * n(130, 46, 1) + .55 * n(34, 9, 2)
    ring = (np.hypot(p[..., 1] - pith[0], p[..., 2] - pith[1]) + warp) / 3.1
    ring = ring + .75 * noise(np.stack([ring * .37] * 3, -1), 5 + piece)   # good years and lean years
    t = ring % 1
    early = np.exp(-(t / .30) ** 2) + np.exp(-((1 - t) / .07) ** 2)      # porous band of each year
    fibre = n(26, .75, 3) * .6 + n(60, 2.2, 4) * .5
    tone = n(170, 24, 5)
    pores = np.clip((n(6.5, .42, 6) * (1 + .7 * n(40, 7, 8)) - .15) * 3.2, 0, 1) * (.25 + .75 * np.clip(early, 0, 1))
    flecks = np.clip((n(5, 1.7, 7) - .42) * 3, 0, 1) * (1 - np.clip(early, 0, 1))
    m = np.clip(.34 + .30 * early * (1 + .8 * n(80, 12, 9)) + .32 * fibre + .34 * tone, 0, 1)[..., None]
    light, dark = np.array([.520, .318, .152]), np.array([.262, .134, .053])
    rgb = light * (1 - m) + dark * m
    rgb = rgb * (1 - .50 * pores[..., None]) + np.array([.05, .042, .028]) * flecks[..., None]
    return rgb * (1 + rng.uniform(-.07, .07))


SCALE = min(1000 / max(max(s[0] for s in strips), 1), (ATLAS_H - 8 * len(strips)) / sum(s[1] for s in strips), (ATLAS_W - 72) / max(s[0] for s in strips))
starts = []
at = 4
for s in strips:
    starts.append(at)
    at += s[1] * SCALE + 8
CAP_X = ATLAS_W - 60


def to_uv(strip, l, v, zoom=1):
    return ((4 + l * SCALE) / ATLAS_W, (starts[strip] + v * SCALE) / ATLAS_H)


def cap_uv(cap, a, b):
    return ((CAP_X + a * SCALE) / ATLAS_W, (starts[4 if cap == 5 else 3] + 8 + b * SCALE) / ATLAS_H)


def paint(zoom):
    img = np.zeros((ATLAS_H * zoom, ATLAS_W * zoom, 3), np.float32)
    ys, xs = np.mgrid[0:ATLAS_H * zoom, 0:ATLAS_W * zoom]
    xs, ys = (xs + .5) / zoom, (ys + .5) / zoom
    edge = starts[1:] + [ATLAS_H + 4]
    for i, (length, around, path, piece) in enumerate(strips):
        rows = (ys[:, 0] >= starts[i] - 4) & (ys[:, 0] < edge[i] - 4)
        l = (xs[rows] - 4) / SCALE
        v = np.clip((ys[rows] - starts[i]) / SCALE, 0, around)
        run = [q[0] for q in path]
        u = np.interp(v, run, [q[1].x for q in path])
        d = np.interp(v, run, [q[1].y for q in path])
        rgb = oak(np.stack([l, u, d], -1), piece)
        if piece < 4:   # a hairline where the mitres meet
            gap = np.minimum(l - u, length - u - l) / math.sqrt(2)
            rgb *= (1 - .55 * np.exp(-(np.clip(gap, 0, 9) / .28) ** 2))[..., None]
            hollow = np.exp(-(np.hypot(u - 11.3, d - 2.0) / 1.1) ** 2) * .45 + np.exp(-(np.hypot(u - 22, d - 13.5) / 2.2) ** 2) * .40
            rgb *= (1 - hollow)[..., None]
        img[rows] = rgb
    for cap in (5, 6):
        y0 = starts[4 if cap == 5 else 3] + 8
        box_ = (xs >= CAP_X - 4) & (ys >= y0 - 5) & (ys < y0 + 44 * SCALE + 5)
        a, b = (xs[box_] - CAP_X) / SCALE, (ys[box_] - y0) / SCALE
        img[box_] = oak(np.stack([a * .2 + (0 if cap == 5 else LONG), b - 22, a * .5], -1), 4) * .72
    return img


def wood_image(zoom):
    rgb = np.clip(paint(zoom), 0, 1)
    srgb = np.where(rgb <= .0031308, rgb * 12.92, 1.055 * rgb ** (1 / 2.4) - .055)
    img = bpy.data.images.new('oak-frame', ATLAS_W * zoom, ATLAS_H * zoom)
    px = np.ones((ATLAS_H * zoom, ATLAS_W * zoom, 4), np.float32)
    px[..., :3] = srgb
    img.pixels.foreach_set(px.ravel())
    img.pack()
    return img


# --- scene
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
oak_mat = bpy.data.materials.new('Oak')
oak_mat.use_nodes = True
tree = oak_mat.node_tree
bsdf = tree.nodes['Principled BSDF']
tex = tree.nodes.new('ShaderNodeTexImage')
tex.image = wood_image(2 if IS_HERO else 1)
tree.links.new(tex.outputs[0], bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = .5
brass = bpy.data.materials.new('Brass')
brass.use_nodes = True
b = brass.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (.60, .40, .15, 1)
b.inputs['Metallic'].default_value = 1
b.inputs['Roughness'].default_value = .34

faces = []   # (corners, normals, uv, grid, cell, material)
for q, strip, grid, cell, _ in quads:
    faces.append(([c[0] for c in q], [c[1] for c in q], [to_uv(strip, *c[2]) for c in q], grid, cell, 0))
for loop, cap in caps:
    faces.append(([c[0] for c in loop], [c[1] for c in loop], [cap_uv(cap, *c[2]) for c in loop], [(.5, .5)] * len(loop), (9, 9), 0))
for f in metal:
    faces.append(([c[0] for c in f], [c[1] for c in f], [(0, 0)] * len(f), [(.5, .5)] * len(f), (9, 9), 1))

mid = (min(p.y for f in faces for p in f[0]) + max(p.y for f in faces for p in f[0])) / 2
UNIT = .001 if not IS_HERO else 2.0 / H


def build(name, chosen, mats):
    verts, index, polys, normals, uv, grid, cells, slot = [], {}, [], [], [], [], [], []
    for corners, nn, tuv, g, cell, m in chosen:
        flat = (corners[1] - corners[0]).cross(corners[2] - corners[0])
        if flat.length < 1e-9:
            flat = (corners[2] - corners[0]).cross(corners[3] - corners[0])
        order = range(len(corners)) if flat.dot(sum(nn, Vector())) > 0 else reversed(range(len(corners)))
        poly = []
        for i in order:
            p = (corners[i] - Vector((0, mid, 0))) * UNIT
            key = (round(p.x, 7), round(p.y, 7), round(p.z, 7))
            if key not in index:
                index[key] = len(verts)
                verts.append(p)
            poly.append(index[key])
            normals.append(nn[i].normalized())
            uv.append(tuv[i])
            grid.append(g[i])
            cells.append((cell[0] * UNIT, cell[1] * UNIT))
        polys.append(poly)
        slot.append(m)
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], polys)
    for layer, data in (('UVMap', uv), ('grid', grid), ('cell', cells)):
        if layer != 'UVMap' and not IS_HERO:
            continue
        lay = me.uv_layers.new(name=layer)
        for i, c in enumerate(data):
            lay.data[i].uv = c
    for m in mats:
        me.materials.append(m)
    for p, m in zip(me.polygons, slot):
        p.use_smooth = True
        p.material_index = m
    me.normals_split_custom_set(normals)
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    return ob


if MODE == 'glb':
    ob = build('Oak frame', faces, [oak_mat, brass])
    me = ob.data
    me.calc_loop_triangles()
    print('BUILT triangles', len(me.loop_triangles), 'size mm', [round(v * 1000, 1) for v in ob.dimensions], 'lowest', round(min(v.co.z for v in me.vertices) * 1000, 3), 'atlas px/mm', round(SCALE, 2))
    bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_image_format='JPEG', export_image_quality=int(ARGS[2]) if len(ARGS) > 2 else 85, export_yup=True)
    sys.exit()

# --- the hero: left half oak, right half clay with its own quad grid in white
is_left = lambda f: sum(p.x for p in f[0]) / len(f[0]) < 0

TURN = math.radians(-27)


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


bsdf.inputs['Roughness'].default_value = .44
bsdf.inputs['Coat Weight'].default_value = .22
bsdf.inputs['Coat Roughness'].default_value = .2
deep = tree.nodes.new('ShaderNodeGamma')   # the studio light is stronger than the viewer's
deep.inputs['Gamma'].default_value = 1.35
soft = tree.nodes.new('ShaderNodeHueSaturation')
soft.inputs['Saturation'].default_value = .86
soft.inputs['Hue'].default_value = .513
bright = tree.nodes.new('ShaderNodeMix')
bright.data_type, bright.blend_type = 'RGBA', 'MULTIPLY'
bright.inputs['Factor'].default_value = 1
bright.inputs[7].default_value = (1.5, 1.5, 1.5, 1)
tree.links.new(tex.outputs[0], deep.inputs[0])
tree.links.new(deep.outputs[0], soft.inputs['Color'])
tree.links.new(soft.outputs[0], bright.inputs[6])
tree.links.new(bright.outputs[2], bsdf.inputs['Base Color'])
bump = tree.nodes.new('ShaderNodeBump')
bump.inputs['Strength'].default_value = .16
bump.inputs['Distance'].default_value = .004
tree.links.new(tex.outputs[0], bump.inputs['Height'])
tree.links.new(bump.outputs[0], bsdf.inputs['Normal'])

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
g.l(g.mth('MAXIMUM', line(0, .0013), line(1, .0013)), mx.inputs[0])
g.l(g.b.outputs[0], mx.inputs[1])
g.l(white.outputs[0], mx.inputs[2])
g.l(mx.outputs[0], g.t.nodes['Material Output'].inputs[0])
clay = g.m

left = build('oak half', [f for f in faces if is_left(f)], [oak_mat, brass])
right = build('clay half', [f for f in faces if not is_left(f)], [clay, clay])
for ob in (left, right):
    ob.rotation_euler.z = TURN
only_left, only_right = bpy.data.collections.new('oak'), bpy.data.collections.new('clay')
only_left.objects.link(left)
only_right.objects.link(right)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under rail and strut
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


def spot(y0, hx, hy, rad, amount):
    dx = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', at_.outputs[0]), hx), 0)
    dy = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[1], y0)), hy), 0)
    r2 = g.mth('ADD', g.mth('MULTIPLY', dx, dx), g.mth('MULTIPLY', dy, dy))
    return g.mth('SUBTRACT', 1, g.mth('MULTIPLY', amount, g.mth('EXPONENT', g.mth('MULTIPLY', r2, -1 / rad ** 2))))


front = (-D / 2 * math.cos(LEAN) - mid) * UNIT
back = (max(p.y for f in faces for p in f[0]) - 4 - mid) * UNIT
contact = g.mth('MULTIPLY', g.mth('MULTIPLY', spot(front, .72, .06, .10, .85), spot(back, .15, .02, .08, .8)), spot(0, .5, .3, .5, .5))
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
up, far, look = math.radians(11), 11.7, Vector((-.115, 0, .955))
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


area((-3.6, -4.4, 4.4), 2.0, 330)                          # key, upper left
area((4.2, -3.8, 2.4), 2.4, 120, only=only_right)          # fill on the clay
area((3.0, 3.0, 2.6), .7, 420, tall=2.8, only=only_right)  # rims from behind
area((-3.0, 3.0, 2.6), .7, 190, tall=2.8, only=only_left)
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
sc.cycles.samples = int(ARGS[3])
sc.cycles.use_denoising = True
sc.cycles.denoiser = 'OPENIMAGEDENOISE'
sc.view_settings.view_transform = 'AgX'
sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.resolution_x = int(ARGS[2])
sc.render.resolution_y = int(ARGS[2]) * 9 // 16
sc.render.image_settings.color_depth = '16'
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
