# The object of this guide's hero: a blank leather luggage tag with a buckled strap. Our own model, no brand and no
# lettering. One unit is 5 cm. The face looks along -y and the tag stands on z = 0. Imported by hero.py; it does not render.
import math
import os
import sys

import bmesh
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, '..', '3d-product-rendering'), os.path.join(HERE, '..', 'product-photography-cost')]
from headphones import TAU, Nodes, rounded, skin, spread  # noqa: E402
from camera import box_line  # noqa: E402

THICK = .15                               # the tag: two layers of leather, sewn round the edge
SLOT = (.50, .105, 1.47)                  # width, height and middle of the slot
OUTLINE = [((-.80, 0), .15), ((.80, 0), .15), ((.80, 1.30), .20), ((.42, 1.74), .15), ((-.42, 1.74), .15), ((-.80, 1.30), .20)]
WIDE, LEATHER = .38, .050                 # the strap
LOOP = (.52, .56)                         # half the depth and half the height of the loop it makes
HEEL = math.radians(4)                    # where the buckle is hinged on that loop: 0 is the front, 90 the top
BAR = .024                                # half the thickness of the buckle's frame
OPEN = .34                                # from one bar of the buckle to the other
TAIL = .66                                # what is left over after the buckle
STEP = .112                               # size of the mesh drawn on the clay


# ---------------------------------------------------------------- the tag

def outline(inset, arc=14, side=26):
    """The outline moved inwards. Every call gives the same number of points, so that rows match."""
    pts = [Vector((*p, 0)) for p, _ in OUTLINE]
    n = len(pts)
    lines = []
    for i in range(n):
        d = (pts[(i + 1) % n] - pts[i]).normalized()
        lines.append((pts[i] + Vector((-d.y, d.x, 0)) * inset, d))
    corners = []
    for i in range(n):
        (p, d), (q, e) = lines[i - 1], lines[i]
        t = ((q - p).x * e.y - (q - p).y * e.x) / (d.x * e.y - d.y * e.x)
        corners.append(p + d * t)
    arcs = []
    for i in range(n):
        r = max(.004, OUTLINE[i][1] - inset)
        d, e = lines[i - 1][1], lines[i][1]
        turn = d.angle(e)
        start = corners[i] - d * r * math.tan(turn / 2)
        middle = start + Vector((-d.y, d.x, 0)) * r
        arcs.append([middle + Matrix.Rotation(turn * k / arc, 3, 'Z') @ (start - middle) for k in range(arc + 1)])
    out = []
    for i in range(n):
        a, b = arcs[i][-1], arcs[(i + 1) % n][0]
        out += arcs[i] + [a.lerp(b, k / side) for k in range(1, side)]
    return out


def slot(grow, towards):
    """The slot's edge, seen from its middle in the direction of each point of the outline."""
    w, h, z = SLOT
    r, flat = h / 2 + grow, (w - h) / 2
    out = []
    for p in towards:
        d = Vector((p.x, p.y - z, 0)).normalized()
        t = r / abs(d.y) if abs(d.y) > 1e-9 else 1e9
        if abs(d.x * t) > flat:
            c = abs(d.x) * flat
            t = c + math.sqrt(c * c - flat * flat + r * r)
        out.append(Vector((d.x * t, z + d.y * t, 0)))
    return out


def body():
    half, edge, aim = THICK / 2, .034, outline(0)
    turns = [math.pi / 2 * k / 6 for k in range(7)]
    front = [(slot(.022 * (1 - math.cos(a)), aim), half - .022 * (1 - math.sin(a)), False) for a in turns]
    front.append((slot(.034, aim), half, True))
    front += [(outline(i), half - d, True) for i, d in ((.145, 0), (.128, 0), (.118, .001), (.111, .010), (.095, .010), (.088, .001), (.078, 0))]
    front += [(outline(edge * (1 - math.sin(a))), half - edge * (1 - math.cos(a)), False) for a in turns]
    front += [(outline(i), y, False) for i, y in ((0, .012), (.004, .006), (.011, 0))]
    rows, flat = [], []
    for ring, y, is_face in front:
        rows.append([Vector((p.x, -y, p.y)) for p in ring])
        flat.append(is_face)
    for ring, y, is_face in reversed(front[:-1]):
        rows.append([Vector((p.x, y, p.y)) for p in ring])
        flat.append(is_face)
    bm = skin(rows, (1, 1), (True, True))
    grid, cell = (bm.loops.layers.uv[n] for n in ('grid', 'cell'))
    for f in bm.faces:
        f.normal_update()
        up = abs(f.normal.x) > .5 * abs(f.normal.z)        # the wires of the face carry on over the edge
        for loop in f.loops:
            p = loop.vert.co
            if abs(f.normal.y) > .5:
                loop[grid].uv, loop[cell].uv = (p.x / STEP + .5, p.z / STEP), (STEP, STEP)
            else:
                loop[grid].uv, loop[cell].uv = (p.y / half, p.z / STEP if up else p.x / STEP + .5), (half, STEP)
    return bm


def stitches(line, normals, pitch=.092, size=(.036, .0105, .0085), lean=9):
    """Thread along a line: one short, slightly slanted grain for each stitch."""
    bm = bmesh.new()
    layers = [bm.loops.layers.uv.new(n) for n in ('grid', 'cell', 'length')]
    far = sum((b - a).length for a, b in zip(line, line[1:]))
    count = max(1, round(far / pitch))
    dense = spread(line, count * 8)
    step = len(line) / (count * 8)
    for i in range(count):
        a, m, b = dense[i * 8 + 1], dense[i * 8 + 4], dense[i * 8 + 7]
        n = normals[min(len(normals) - 1, int((i * 8 + 4) * step))]
        x = (b - a).normalized()
        y = n.cross(x).normalized()
        turn = Matrix((x, y, x.cross(y))).transposed().to_4x4()
        bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=1,
                                  matrix=Matrix.Translation(m) @ turn @ Matrix.Rotation(math.radians(lean), 4, 'Z') @ Matrix.Diagonal((*size, 1)))
    for f in bm.faces:
        for loop in f.loops:
            loop[layers[0]].uv, loop[layers[1]].uv = (.5, .5), (1, 1)      # no mesh lines on the thread
    return bm


# ---------------------------------------------------------------- the strap

class Loop:
    """The oval the strap follows, by distance from the buckle's hinge: down the front, through the slot, up the back."""

    def __init__(self, count=2400):
        a, b = LOOP
        self.points, self.normals, self.far = [], [], [0]
        for i in range(count + 1):
            t = HEEL - TAU * i / count
            self.points.append(Vector((0, -a * math.cos(t), SLOT[2] + b + b * math.sin(t))))
            self.normals.append(Vector((0, -math.cos(t) / a, math.sin(t) / b)).normalized())
        for p, q in zip(self.points, self.points[1:]):
            self.far.append(self.far[-1] + (q - p).length)
        self.round = self.far[-1]

    def at(self, u, out=0, x=0):
        u %= self.round
        lo, hi = 0, len(self.far) - 1
        while hi - lo > 1:
            mid = (lo + hi) // 2
            lo, hi = (mid, hi) if self.far[mid] <= u else (lo, mid)
        t = (u - self.far[lo]) / (self.far[hi] - self.far[lo])
        n = self.normals[lo].lerp(self.normals[hi], t).normalized()
        return self.points[lo].lerp(self.points[hi], t) + n * out + Vector((x, 0, 0)), n


def ease(u, stops):
    """A smooth line through (distance, height) stops."""
    for (u0, v0), (u1, v1) in zip(stops, stops[1:]):
        if u <= u1:
            t = max(0, min(1, (u - u0) / (u1 - u0)))
            return v0 + (v1 - v0) * t * t * (3 - 2 * t)
    return stops[-1][1]


def strap(loop):
    """One piece: folded round the hinge of the buckle, once round the loop, out through the buckle and down to its tip."""
    lap = loop.round
    near = BAR + LEATHER / 2 + .001
    stops = [(0, near), (.15, 0), (lap - OPEN - .24, 0), (lap - OPEN, -.030), (lap - .02, near + LEATHER + .002), (lap + .03, near + LEATHER + .002),
             (lap + .19, LEATHER + .004), (lap + TAIL, LEATHER + .004)]
    line = [loop.at(.40 - .36 * i / 20, -near)[0] for i in range(21)]
    hinge, n = loop.at(0)
    along = (loop.at(.01)[0] - hinge).normalized()
    line += [hinge - n * near * math.cos(math.pi * i / 14) - along * near * math.sin(math.pi * i / 14) for i in range(15)]
    line += [loop.at((lap + TAIL) * i / 700, ease((lap + TAIL) * i / 700, stops))[0] for i in range(1, 701)]
    path = spread(line, 620)
    total = sum((b - a).length for a, b in zip(path, path[1:]))
    rows, normals = [], []
    for i, p in enumerate(path):
        d = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        side = Vector((1, 0, 0)).cross(d)
        left = total - total * i / (len(path) - 1)
        wide = WIDE * (max(.02, math.sqrt(max(0, 1 - max(0, 1 - left / .20) ** 2.2))))
        shut = .05 if i in (0, len(path) - 1) else 1
        rows.append([p + Vector((q.x * shut, 0, 0)) + side * q.y * shut for q in box_line(wide, LEATHER, LEATHER * .42, 56)])
        normals.append(side)
    return skin(rows, (round(total / STEP), 6)), path, normals, total


def seams(loop, path, normals, total):
    """Thread along both edges of the strap, where nothing lies on top of it."""
    lap, made = loop.round, []
    start = total - lap - TAIL
    for a, b in ((start + TAIL + .12, start + lap - OPEN - .13), (start + lap + .36, total - .17)):
        i, j = (round(v / total * (len(path) - 1)) for v in (a, b))
        for s in (-1, 1):
            out = 1 if normals[i].dot(path[i] - Vector((0, 0, SLOT[2] + LOOP[1]))) > 0 else -1
            line = [p + n * out * (LEATHER / 2 - .001) + Vector((s * (WIDE / 2 - .042), 0, 0)) for p, n in zip(path[i:j], normals[i:j])]
            made.append(stitches(line, [n * out for n in normals[i:j]], .072, (.027, .0075, .0065), 7 * s))
    return made


def tube(line, width, height, lines, is_closed=False, up=None, shape=2.6, count=28):
    """A rod with an oval section along a line; width and height are half sizes, a number or one for each point."""
    rows, n = [], len(line)
    for i, p in enumerate(line):
        d = (line[(i + 1) % n if is_closed else min(i + 1, n - 1)] - line[i - 1 if is_closed or i else 0]).normalized()
        side = d.cross(up).normalized()
        top = side.cross(d)
        w, h = (v[i] if isinstance(v, list) else v for v in (width, height))
        ring = []
        for k in range(count):
            c, s = math.cos(TAU * k / count), math.sin(TAU * k / count)
            ring.append(p + side * math.copysign(abs(c) ** (2 / shape), c) * w + top * math.copysign(abs(s) ** (2 / shape), s) * h)
        rows.append(ring)
    return skin(rows, lines, (is_closed, True))


def buckle(loop):
    made = []
    lap = loop.round
    hinge, n0 = loop.at(0)
    top, n1 = loop.at(lap - OPEN, BAR + LEATHER / 2 - .030 + .001)
    along = (hinge - top).normalized()
    up = (n0 + n1) - along * (n0 + n1).dot(along)
    up.normalize()
    side = Vector((1, 0, 0))
    middle, reach = (hinge + top) / 2, (hinge - top).length
    ring = box_line(WIDE + .145, reach, .085, 144)
    made.append(('frame', 'brass', tube([middle + side * p.x + along * p.y for p in ring], .031, BAR, (40, 6), True, up)))
    # the prong: round the hinge, up through its hole in the strap and onto the far bar
    path = [hinge + up * .036 - along * .002, hinge + up * (BAR + LEATHER * 2 - .005) - along * .035, hinge + up * (BAR + LEATHER * 2 + .014) - along * .095,
            top + up * (BAR + .030) + along * .05, top + up * (BAR + .015) - along * .010, top + up * (BAR + .004) - along * .038]
    path = spread(rounded(path, [.04, .05, .10, .05]), 60)
    ends = [max(.1, math.sqrt(max(0, 1 - max(0, 1 - i / 6) ** 2))) * max(.1, math.sqrt(max(0, 1 - max(0, 1 - (60 - i) / 6) ** 2))) for i in range(61)]
    made.append(('prong', 'brass', tube(path, [(.027 - .010 * i / 60) * e for i, e in enumerate(ends)], [.016 * e for e in ends], (5, 6), up=up, shape=2.2)))
    return made


def keeper(loop):
    """A narrow band round the strap and its tail."""
    p, n = loop.at(.315)
    along = (loop.at(.316)[0] - p).normalized()
    low, high = -(BAR + LEATHER + .012), LEATHER * 1.5 + .014
    w, h = WIDE + .062, high - low + .026
    ring = box_line(w, h, .045, 120)
    rows = []
    for q, out in ((-.050, -.010), (-.047, -.002), (-.040, 0), (.040, 0), (.047, -.002), (.050, -.010), (.047, -.021), (.040, -.024), (-.040, -.024), (-.047, -.021)):
        scale = Vector(((w / 2 + out) / (w / 2), (h / 2 + out) / (h / 2), 0))
        rows.append([p + along * q + Vector((v.x * scale.x, 0, 0)) + n * (v.y * scale.y + (low + high) / 2) for v in ring])
    return skin(rows, (4, 14), (True, True))


def holes(loop):
    """The two punched holes under the one in use: dark, flush with the leather."""
    made = []
    for u in (.145, .47):
        p, n = loop.at(u, LEATHER * 1.5 + .0045)
        d = (loop.at(u + .001)[0] - loop.at(u)[0]).normalized()
        rows = []
        for r, out in ((.0005, 0), (.0215, 0), (.026, .0016), (.0305, -.004)):
            rows.append([p + n * out + (Vector((1, 0, 0)) * math.cos(TAU * k / 40) + d * math.sin(TAU * k / 40)) * r for k in range(40)])
        made.append(skin(rows, (1, 4)))
    return made


def parts():
    """(name, material, mesh)"""
    seam = [Vector((p.x, -THICK / 2 + .0065, p.y)) for p in outline(.103)]
    seam.append(seam[0])
    loop = Loop()
    band, path, normals, total = strap(loop)
    made = [('body', 'leather', body()), ('stitches', 'thread', stitches(seam, [Vector((0, -1, 0))])), ('strap', 'strap', band)]
    made += [('seam', 'thread', bm) for bm in seams(loop, path, normals, total)]
    made += [('keeper', 'strap', keeper(loop))] + [('hole', 'hole', bm) for bm in holes(loop)[1:]]
    return made + buckle(loop)


# ---------------------------------------------------------------- materials

def tanned(name, dark, light, edge, relief):
    """Vegetable-tanned leather: uneven tan, a fine net of cells, pores, and darker polished edges."""
    m = Nodes(name, light, .45)
    where = m.node('ShaderNodeTexCoord').outputs['Object']

    def net(scale, bend):
        cells = m.node('ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE')
        cells.inputs['Scale'].default_value = scale
        shift = m.node('ShaderNodeTexNoise')
        shift.inputs['Scale'].default_value = scale * .35
        m.link(where, shift.inputs['Vector'])
        add = m.node('ShaderNodeVectorMath', operation='MULTIPLY_ADD')
        m.link(shift.outputs['Color'], add.inputs[0])
        add.inputs[1].default_value = (bend, bend, bend)
        m.link(where, add.inputs[2])
        m.link(add.outputs[0], cells.inputs['Vector'])
        return m.math('MINIMUM', m.math('MULTIPLY', cells.outputs['Distance'], 4.5), 1)

    big, fine = net(34, .03), net(80, .012)
    pores = m.math('MINIMUM', m.math('MULTIPLY', m.noise(120, 2), 2.2), 1)
    height = m.math('ADD', m.math('ADD', m.math('MULTIPLY', big, .55), m.math('MULTIPLY', fine, .35)), m.math('MULTIPLY', pores, .25))
    m.bump(height, relief, .005)

    def blend(a, b, factor):
        mix = m.node('ShaderNodeMix', data_type='RGBA')
        for socket, v in ((mix.inputs[6], a), (mix.inputs[7], b)):
            if isinstance(v, tuple):
                socket.default_value = (*v, 1)
            else:
                m.link(v, socket)
        m.link(factor, mix.inputs['Factor'])
        return mix.outputs[2]

    clouds = m.math('MINIMUM', 1, m.math('MAXIMUM', 0, m.math('MULTIPLY', m.math('SUBTRACT', m.math('ADD', m.math('MULTIPLY', m.noise(1.7, 6), .7), m.math('MULTIPLY', m.noise(8, 5), .3)), .36), 3.6)))
    colour = blend(dark, light, clouds)
    colour = blend(dark, colour, m.math('ADD', .62, m.math('MULTIPLY', big, .38)))           # the valleys hold more dye
    # Cycles' bevel shader: where the rounded normal leaves the real one there is an edge
    bevel = m.node('ShaderNodeBevel', samples=8)
    bevel.inputs['Radius'].default_value = .035
    dot = m.node('ShaderNodeVectorMath', operation='DOT_PRODUCT')
    m.link(bevel.outputs[0], dot.inputs[0])
    m.link(m.node('ShaderNodeNewGeometry').outputs['Normal'], dot.inputs[1])
    rub = m.math('MINIMUM', .85, m.math('MULTIPLY', m.math('SUBTRACT', 1, dot.outputs['Value']), 9))
    m.link(blend(colour, edge, rub), m.skin.inputs['Base Color'])
    m.link(m.math('SUBTRACT', m.math('ADD', .40, m.math('MULTIPLY', m.noise(6, 4), .18)), m.math('MULTIPLY', rub, .12)), m.skin.inputs['Roughness'])
    m.skin.inputs['Specular IOR Level'].default_value = .4
    return m.material


def materials():
    made = {
        'leather': tanned('leather', (.225, .078, .022), (.370, .142, .044), (.095, .032, .011), .62),
        'strap': tanned('strap', (.205, .070, .020), (.335, .126, .038), (.090, .030, .010), .50),
        'hole': Nodes('hole', (.012, .006, .003), .9).material,
    }
    m = Nodes('thread', (.62, .47, .30), .75)
    m.bump(m.noise(1, 1, (260, 260, 260)), .25, .002)
    made['thread'] = m.material
    m = Nodes('brass', (.74, .50, .20), .22, 1.0)
    ramp = m.node('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = .30, (.50, .30, .105, 1)
    ramp.color_ramp.elements[1].position, ramp.color_ramp.elements[1].color = .60, (.80, .56, .245, 1)
    m.link(m.noise(7, 5), ramp.inputs[0])
    m.link(ramp.outputs[0], m.skin.inputs['Base Color'])
    m.link(m.math('ADD', .14, m.math('MULTIPLY', m.noise(14, 5), .20)), m.skin.inputs['Roughness'])
    made['brass'] = m.material
    return made
