# Hero: a rocking chair with a spindle back in pale ash. Mesh and materials from numbers only.
# From the repo root, with Blender:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/sketch-to-3d-model/rocking_chair.py -- <out.png> 2560 <samples>
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv -resize 1280 720.
import math
import sys

import bpy
from mathutils import Vector

ARGS = sys.argv[sys.argv.index('--') + 1:]
OUT = ARGS[0]
TURN = math.radians(40)          # far enough round to show the curve of the rockers
CELL = .036
WIRE = .00072

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
faces = {'left': [], 'right': []}   # corners, normals, grid, cell, wood coordinates
parts = 0


def add(corners, normals, grid, cell, wood):
    x = sum(p.x for p in corners) / len(corners)
    faces['left' if x < 0 else 'right'].append((corners, normals, grid, cell, wood))


def next_seed():
    global parts
    parts += 1
    return 7.31 * parts % 53


def sweep(rows, cols, at, cell, seed):
    """Quads over two lists of (value, wireframe index); at() gives position, normal and wood coordinates."""
    pts = [[at(a, b) for b, _ in cols] for a, _ in rows]
    for i in range(len(rows) - 1):
        for j in range(len(cols) - 1):
            ring = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            q = [pts[a][b] for a, b in ring]
            add([k[0] for k in q], [k[1] for k in q], [(rows[a][1], cols[b][1]) for a, b in ring], cell, [Vector(k[2]) + Vector((seed, seed * 1.7, seed * .6)) for k in q])


def turned(start, axis, profile, cell, sides=8, grain_scale=1):
    """A lathe part: profile is [(distance along the axis, radius)]."""
    axis = axis.normalized()
    e1 = axis.cross(Vector((0, 1, .01))).normalized() if abs(axis.y) < .9 else Vector((1, 0, 0))
    e2 = axis.cross(e1)
    seed = next_seed()
    run = [0]
    for (a, r), (b, s) in zip(profile, profile[1:]):
        run.append(run[-1] + math.hypot(b - a, s - r))
    n = max(1, round(run[-1] / cell))
    rows = [(k, run[k] / run[-1] * n) for k in range(len(profile))]
    cols = [(2 * math.pi * k / 48, k * sides / 48) for k in range(49)]
    big = max(r for _, r in profile)

    def at(k, th):
        d, r = profile[k]
        before, after = profile[max(0, k - 1)], profile[min(len(profile) - 1, k + 1)]
        slope = Vector((after[1] - before[1], before[0] - after[0]))      # (along, outwards), turned a quarter
        out = e1 * math.cos(th) + e2 * math.sin(th)
        n_ = (out * -slope.y + axis * -slope.x).normalized()
        p = start + axis * d + out * r
        return p, n_, (d * grain_scale, r * math.cos(th), r * math.sin(th))

    sweep(rows, cols, at, (run[-1] / n, 2 * math.pi * big / sides), seed)


def cap(outline, normal, along):
    """Closes the end of a part with a fan of triangles; end grain is cut across the fibres."""
    middle = sum(outline, Vector()) / len(outline)
    for a, b in zip(outline, outline[1:] + outline[:1]):
        q = [middle, a, b, b]
        add(q, [normal] * 4, [(.5, .5)] * 4, (9, 9), [Vector((along, (p - middle).length, p.z)) for p in q])


def lathe(a, b, shape, sides=6, cell=CELL):
    """A turned stick from a to b. shape is [(share of the length, radius)], smoothed between the points."""
    long = (b - a).length
    n = 40
    prof = []
    for i in range(n + 1):
        t = i / n
        k = next(j for j in range(len(shape) - 1) if t <= shape[j + 1][0] + 1e-9)
        (t0, r0), (t1, r1) = shape[k], shape[k + 1]
        u = (t - t0) / (t1 - t0)
        prof.append((t * long, r0 + (r1 - r0) * u * u * (3 - 2 * u)))
    turned(a, b - a, [(0, .0005)] + prof + [(long, .0005)], cell, sides)


def rounded(w, h, r, cell):
    """Outline of a rounded rectangle: (offset, normal, wireframe index). The mesh lines sit on the middle of each corner."""
    corners = ((1, 1), (-1, 1), (-1, -1), (1, -1))
    arc = r * math.pi / 2
    longs = [2 * ((w if i % 2 == 0 else h) - r) for i in range(4)]        # the flat after each corner
    counts = [max(1, round((q + arc) / cell)) for q in longs]
    out, base = [], 0
    for i, (cx, cy) in enumerate(corners):
        centre = Vector((cx * (w - r), cy * (h - r)))
        for k in range(7):
            a = (i + k / 6) * math.pi / 2
            n = Vector((math.cos(a), math.sin(a)))
            side = i if k > 3 else i - 1
            out.append((centre + n * r, n, base + (k / 6 - .5) * arc / (longs[side] + arc) * counts[side]))
        p, n = out[-1][0], out[-1][1]
        way = Vector((-n.y, n.x))
        for k in range(1, 6):
            out.append((p + way * longs[i] * k / 6, n, base + (arc / 2 + longs[i] * k / 6) / (longs[i] + arc) * counts[i]))
        base += counts[i]
    out.append((out[0][0], out[0][1], out[0][2] + base))
    return out


def bar(path, r, cell=CELL):
    """A bent stick: path is [(middle, side, up, half width, half height, wireframe index)]; the ends are rounded over."""
    seed = next_seed()
    run = [0]
    for a, b in zip(path, path[1:]):
        run.append(run[-1] + (b[0] - a[0]).length)
    big_w, big_h = max(p[3] for p in path), max(p[4] for p in path)
    ring = rounded(big_w, big_h, r, cell)
    rows = [(i, p[5]) for i, p in enumerate(path)]
    cols = [(k, q[2]) for k, q in enumerate(ring)]

    def at(i, k):
        mid, side, up, w, h, _ = path[i]
        o, n, _ = ring[k]
        # squeeze the outline without squeezing the round corners
        x = math.copysign(max(0, abs(o.x) - (big_w - w)), o.x)
        y = math.copysign(max(0, abs(o.y) - (big_h - h)), o.y)
        a, b = path[max(0, i - 1)], path[min(len(path) - 1, i + 1)]
        step = (b[0] - a[0]).length
        along = (b[0] - a[0]).normalized()
        slope = -((b[3] - a[3]) * abs(n.x) + (b[4] - a[4]) * abs(n.y)) / max(step, 1e-6)
        return mid + side * x + up * y, (side * n.x + up * n.y + along * slope).normalized(), (run[i], x, y)

    sweep(rows, cols, at, (run[-1] / (path[-1][5] + .5), cell), seed)
    for i in (0, len(path) - 1):
        way = (path[i][0] - path[1 if i == 0 else i - 1][0]).normalized()
        cap([at(i, k)[0] for k in range(len(ring) - 1)], way, run[i] + seed)


def ends(n, long, soft):
    """Positions 0 to 1 with extra steps where the ends are rounded over: (share, wireframe index, inset)."""
    turn = [(soft * (1 - math.cos(k * math.pi / 16)), soft * (1 - math.sin(k * math.pi / 16))) for k in range(8)]
    out = [(d / long, -.5, inset) for d, inset in turn]
    out += [(soft / long + (1 - 2 * soft / long) * k / (n * 4), k / 4, 0) for k in range(n * 4 + 1)]
    return out + [(1 - d / long, n + .5, inset) for d, inset in reversed(turn)]


X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))

# the rockers: arcs of one circle, resting on the floor at their lowest point
RADIUS, MIDDLE, TALL, TRACK = .98, .035, .046, .232
FROM, TO = -.46, .56


def on_rocker(y, side):
    """The point in the top of the rocker below a leg, sunk 14 mm into it."""
    r = RADIUS - TALL + .014
    return Vector((side * TRACK, y, RADIUS - math.sqrt(r * r - (y - MIDDLE) ** 2)))


for side in (-1, 1):
    path = []
    for t, g, inset in ends(24, (TO - FROM) * RADIUS, .016):
        a = FROM + (TO - FROM) * t
        up = Vector((0, -math.sin(a), math.cos(a)))
        mid = Vector((side * TRACK, MIDDLE + RADIUS * math.sin(a), RADIUS - RADIUS * math.cos(a))) + up * TALL / 2
        path.append((mid, X, up, .017 - inset, TALL / 2 - inset, g))
    bar(path, .007)

# the seat: a thick board, round at the corners, hollowed for sitting and a little lower at the back
SEAT, HALF, DEEP, THICK, CORNER, TILT = .425, .262, .235, .019, .075, .065


def hollow(x, y):
    """Depth of the hollow and its slopes in x and y."""
    u, v = x / .215, (y - .02) / .185
    s = max(0, 1 - u * u) * max(0, 1 - v * v)
    if s <= 0:
        return 0, 0, 0
    return .011 * s, .011 * -2 * u / .215 * (1 - v * v), .011 * -2 * v / .185 * (1 - u * u)


def seat():
    seed, soft = next_seed(), .013
    n = 14
    xs = [(-HALF + soft * (1 - math.cos(k * math.pi / 16)), 0) for k in range(8)]
    xs += [(-HALF + soft + (2 * HALF - 2 * soft) * k / (n * 6), k / 6) for k in range(n * 6 + 1)]
    xs += [(-x, n) for x, _ in reversed(xs[:8])]
    m, sub = 12, 4
    ring = []                                            # (share of the depth -1..1, height -1..1, normal y, normal z)
    for k in range(m * sub + 1):
        ring.append((-1 + 2 * k / (m * sub), 1, 0, 1, k / sub))
    for k in range(1, 12):
        a = math.pi / 2 - math.pi * k / 12
        ring.append((1, math.sin(a), math.cos(a), math.sin(a), m + k / 12))
    for k in range(m * sub + 1):
        ring.append((1 - 2 * k / (m * sub), -1, 0, -1, m + 1 + k / sub))
    for k in range(1, 13):
        a = -math.pi / 2 - math.pi * k / 12
        ring.append((-1, math.sin(a), math.cos(a), math.sin(a), 2 * m + 1 + k / 12))

    def at(x, k):
        share, high, ny, nz, _ = ring[k]
        over = max(0, abs(x) - (HALF - CORNER))
        reach = DEEP - (CORNER - math.sqrt(max(0, CORNER ** 2 - over ** 2)))
        lip = max(0, abs(x) - (HALF - soft))
        t = THICK - soft + math.sqrt(max(0, soft ** 2 - lip ** 2))
        flat = reach - THICK
        y = share * flat + (ny * t if abs(share) == 1 else 0)
        z = SEAT + high * t - TILT * y
        normal = Vector((0, ny, nz))
        if over > 0:
            normal += X * math.copysign(over / CORNER, x) * abs(ny)
            normal.y *= math.sqrt(max(0, 1 - (over / CORNER) ** 2))
        if lip > 0:
            normal = normal * math.sqrt(max(0, 1 - (lip / soft) ** 2)) + X * math.copysign(lip / soft, x)
        if nz == 1:
            d, sx, sy = hollow(x, y)
            z -= d
            normal += Vector((sx, sy, 0))
        return Vector((x, y, z)), (normal + Y * TILT * nz).normalized(), (y, x, z)

    sweep(xs, [(k, q[4]) for k, q in enumerate(ring)], at, (2 * HALF / n, 2 * DEEP / m), seed)
    for x, _ in (xs[0], xs[-1]):
        cap([at(x, k)[0] for k in range(len(ring) - 1)], X * math.copysign(1, x), seed)


seat()

# the back: a bent top rail on two posts, with eight spindles between them
LEAN = Vector((0, .27, 1)).normalized()


def rail(t):
    """Middle of the top rail, t from -1 to 1 across the chair."""
    return Vector((t * .285, .375 - .070 * t * t, 1.075 - .012 * t * t))


path = []
for share, g, inset in ends(16, .60, .020):
    t = 2 * share - 1
    side = (rail(t + .01) - rail(t - .01)).normalized()
    out = LEAN.cross(side).normalized()
    path.append((rail(t), out, LEAN, .0125 - min(inset, .0118), .046 - .010 * t * t - inset, g))
bar(path, .009, .030)
SPINDLE = [(0, .0062), (.36, .0092), (1, .0056)]
for k in range(8):
    t = (k - 3.5) / 3.5
    low = Vector((t * .148, .205 - .020 * t * t, SEAT - .008))
    high = rail(t * .70) - LEAN * .034
    lathe(low, high, SPINDLE, 4, .055)
POST = [(0, .0125), (.16, .0165), (.30, .0125), (.36, .0165), (.46, .0165), (.52, .0130), (.76, .0155), (1, .0100)]
posts = {}
for side in (-1, 1):
    low, high = Vector((side * .197, .172, SEAT - .010)), rail(side * .885) - LEAN * .026
    posts[side] = (low, high)
    lathe(low, high, POST, 6, .040)

# the arms, on a turned post in front and one spindle, let into the back posts
ARM = .665
for side in (-1, 1):
    low, high = posts[side]
    back = low.lerp(high, (ARM - low.z) / (high.z - low.z))
    front = Vector((side * .292, -.215, ARM + .012))

    def arm(t):
        return back.lerp(front, t) + X * side * .020 * math.sin(math.pi * t) - Z * .006 * math.sin(math.pi * t)

    path = []
    for t, g, inset in ends(12, (front - back).length, .024):
        along = (arm(t + .01) - arm(t - .01)).normalized()
        across = along.cross(Z).normalized()
        wide = .017 + .017 * min(1, t / .75) ** 1.5
        path.append((arm(t), across, across.cross(along), wide - min(inset, .015) * (1 if t > .5 else 0), .011 - min(inset, .010) * .7, g))
    bar(path, .008, .034)
    foot = Vector((side * .222, -.135, SEAT))
    top = arm(.80)
    lathe(foot, top, [(0, .0115), (.22, .0175), (.42, .0110), (.50, .0165), (.60, .0165), (.70, .0115), (1, .0100)], 6, .034)
    lathe(Vector((side * .232, .030, SEAT)), arm(.42), [(0, .0062), (.45, .0092), (1, .0060)], 4, .05)

# legs, splayed from the seat down into the rockers, and the rungs between them
LEG = [(0, .0125), (.10, .0135), (.30, .0205), (.44, .0140), (.50, .0205), (.66, .0205), (.74, .0150), (1, .0118)]
legs = {}
for side in (-1, 1):
    for name, top, y in (('front', Vector((side * .170, -.150, SEAT + .002)), -.245), ('back', Vector((side * .160, .140, SEAT - .018)), .270)):
        low = on_rocker(y, side)
        legs[side, name] = (top, low)
        lathe(top, low, LEG, 6, .040)
RUNG = [(0, .0075), (.5, .0135), (1, .0075)]
for side in (-1, 1):
    a, b = (legs[side, n][0].lerp(legs[side, n][1], .58) for n in ('front', 'back'))
    lathe(a, b, RUNG, 6, .040)
for name, share in (('front', .52), ('front', .64), ('back', .56)):
    a, b = (legs[s, name][0].lerp(legs[s, name][1], share) for s in (-1, 1))
    lathe(a, b, RUNG, 6, .042)


def build(name, chosen, material):
    verts, index, polys, normals = [], {}, [], []
    loops = {'grid': [], 'cell': []}
    woods = []
    for corners, nn, grid, cell, wood in chosen:
        flat = (corners[1] - corners[0]).cross(corners[2] - corners[0]) + (corners[2] - corners[0]).cross(corners[3] - corners[0])
        order = range(4) if flat.dot(sum(nn, Vector())) > 0 else (3, 2, 1, 0)
        poly, kept = [], []
        for i in order:
            key = tuple(round(v, 6) for v in corners[i])
            if key not in index:
                index[key] = len(verts)
                verts.append(corners[i])
            if index[key] not in poly:
                poly.append(index[key])
                kept.append(i)
        if len(poly) < 3:
            continue
        polys.append(poly)
        for i in kept:
            normals.append(nn[i])
            loops['grid'].append(grid[i])
            loops['cell'].append(cell)
            woods.append(wood[i])
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], polys)
    for layer, values in loops.items():
        uv = me.uv_layers.new(name=layer)
        for i, c in enumerate(values):
            uv.data[i].uv = c
    solid = me.attributes.new('wood', 'FLOAT_VECTOR', 'CORNER')
    for i, c in enumerate(woods):
        solid.data[i].vector = c
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    me.normals_split_custom_set(normals)
    ob = bpy.data.objects.new(name, me)
    ob.rotation_euler.z = TURN
    sc.collection.objects.link(ob)
    return ob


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


# pale ash: growth rings cut lengthwise give the open, cathedral grain; a clear matt finish
g = G('ash')
at = g.n('ShaderNodeAttribute', attribute_name='wood').outputs['Vector']


def spread(scale, size, detail=3, rough=.5):
    m = g.n('ShaderNodeMapping')
    m.inputs['Scale'].default_value = scale
    g.l(at, m.inputs[0])
    x = g.n('ShaderNodeTexNoise')
    x.inputs['Scale'].default_value = size
    x.inputs['Detail'].default_value = detail
    x.inputs['Roughness'].default_value = rough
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


axes = g.n('ShaderNodeSeparateXYZ')
g.l(at, axes.inputs[0])
wander = spread((1.6, 7, 7), 1.0, 2, .5)
FAR = .055                                 # how far the heart of the tree is from the board
across = g.mth('ADD', g.mth('PINGPONG', axes.outputs[1], .16), g.mth('MULTIPLY', wander, .10))
deep = g.mth('ADD', g.mth('PINGPONG', axes.outputs[2], .10), g.mth('ADD', FAR, g.mth('MULTIPLY', axes.outputs[0], .035)))
ring = g.mth('SQRT', g.mth('ADD', g.mth('MULTIPLY', across, across), g.mth('MULTIPLY', deep, deep)))
phase = g.mth('FRACT', g.mth('MULTIPLY', ring, 125))
late = g.mth('POWER', phase, 3.2)            # each ring darkens slowly and stops sharply
fibre = spread((2.4, 190, 190), 1.0, 3, .6)
cloud = spread((.8, 9, 9), 1.0, 2, .5)
pore = spread((9, 420, 420), 1.0, 2)
value = g.mth('ADD', g.mth('MULTIPLY', late, .52), g.mth('ADD', g.mth('MULTIPLY', fibre, .34), g.mth('MULTIPLY', cloud, .22)))
pale = ramp(value, [(.20, (.760, .655, .500)), (.42, (.660, .540, .390)), (.64, (.440, .325, .208)), (.90, (.270, .185, .110))])
g.l(pale, g.b.inputs['Base Color'])
g.b.inputs['Roughness'].default_value = .5
g.b.inputs['Coat Weight'].default_value = .12
g.b.inputs['Coat Roughness'].default_value = .3
bump = g.n('ShaderNodeBump')
bump.inputs['Strength'].default_value = .12
bump.inputs['Distance'].default_value = .0015
g.l(g.mth('SUBTRACT', fibre, late), bump.inputs['Height'])
g.l(bump.outputs[0], g.b.inputs['Normal'])
ash = g.m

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
g.l(mx.outputs[0], g.t.nodes['Material Output'].inputs[0])
clay = g.m

left = build('finished half', faces['left'], ash)
right = build('clay half', faces['right'], clay)
only_left, only_right = bpy.data.collections.new('finished'), bpy.data.collections.new('clay')
only_left.objects.link(left)
only_right.objects.link(right)
both = bpy.data.collections.new('chair')   # the key light is kept off the backdrop, where it would glare
both.objects.link(left)
both.objects.link(right)

# stage: the dark studio of the other guide heroes, with a soft contact shadow under the rockers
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


def spot(x0, y0, hx, hy, rad, amount):
    dx = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[0], x0)), hx), 0)
    dy = g.mth('MAXIMUM', g.mth('SUBTRACT', g.mth('ABSOLUTE', g.mth('SUBTRACT', at_.outputs[1], y0)), hy), 0)
    r2 = g.mth('ADD', g.mth('MULTIPLY', dx, dx), g.mth('MULTIPLY', dy, dy))
    return g.mth('SUBTRACT', 1, g.mth('MULTIPLY', amount, g.mth('EXPONENT', g.mth('MULTIPLY', r2, -1 / rad ** 2))))


contact = spot(0, .03, .16, .16, .24, .60)
for x in (-1, 1):                            # each rocker touches the floor along a short line
    contact = g.mth('MULTIPLY', contact, spot(x * TRACK, MIDDLE, .006, .10, .034, .80))
    contact = g.mth('MULTIPLY', contact, spot(x * TRACK, MIDDLE, .006, .24, .075, .50))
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
up, far, look = math.radians(13), 6.35, Vector((-.012, 0, .555))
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


area((-2.4, -1.9, 2.3), .8, 82, only=both)                    # key, from the left and above
area((.5, -3.1, 1.2), 1.4, 44, only=only_left)                # soft front fill on the ash
area((2.2, -2.2, 1.4), 1.2, 72, only=only_right)              # fill on the clay
area((1.6, 1.6, 1.6), .4, 105, tall=1.4, only=only_right)     # rims from behind
area((-1.6, 1.6, 1.6), .4, 34, tall=1.4, only=only_left)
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
