# The object of this guide's hero: a folding bellows camera, opened. Our own model, no brand and no lettering.
# One unit is 10 cm. The lens looks along -y and the camera stands on z = 0. Imported by hero.py; it does not render.
import math
import os
import sys

import bmesh
from mathutils import Matrix, Vector

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '3d-product-rendering'))
from headphones import TAU, Nodes, rounded, skin, spread  # noqa: E402

WIDE, TALL, DEEP = 1.86, 1.36, .46        # the closed body
FRONT = -DEEP / 2
AXIS = .70                                # height of the lens
LENSBOARD = -1.30                         # where the bellows end
ROUND = 160


def box_line(w, h, r, count=ROUND):
    """A rounded rectangle, evenly spaced, starting in the middle of the bottom side."""
    r = min(r, w / 2 * .999, h / 2 * .999)
    x, y = w / 2, h / 2
    pts = [Vector((0, -y, 0))]
    for cx, cy, start in ((x - r, -y + r, -90), (x - r, y - r, 0), (-x + r, y - r, 90), (-x + r, -y + r, 180)):
        pts += [Vector((cx + r * math.cos(math.radians(start + 7.5 * k)), cy + r * math.sin(math.radians(start + 7.5 * k)), 0)) for k in range(13)]
    return spread(pts + [pts[0]], count)[:-1]


def block(size, radius, edge, place, lines, axis='y', steps=5):
    """A box with round corners seen along `axis`, and a soft edge on both faces. size = (width, height, depth);
    the second of `lines` is how many wires cross its outline."""
    w, h, d = size
    turns = [math.pi / 2 * k / steps for k in range(steps + 1)]
    full = min(w, h) / 2 - .0005
    # (inset, depth): from the middle of one face, round the edges, to the middle of the other
    line = [(full, 0)] + [(edge * (1 - math.sin(a)), edge * (1 - math.cos(a))) for a in turns]
    line += [(edge * (1 - math.cos(a)), d - edge * (1 - math.sin(a))) for a in turns] + [(full, d)]
    rows = []
    for inset, z in line:
        ring = box_line(max(.001, w - 2 * inset), max(.001, h - 2 * inset), max(.0004, radius - inset))
        rows.append([Vector((p.x, p.y, z - d / 2)) for p in ring])
    bm = skin(rows, (1, lines[1]))
    # the wires: a square net on the two faces, and lines along and across the sides
    grid, cell = bm.loops.layers.uv['grid'], bm.loops.layers.uv['cell']
    step = 2 * (w + h) / lines[1]
    nx, ny, nz = (max(1, round(v / step)) for v in (w, h, d))
    for f in bm.faces:
        is_face = all(abs(abs(v.co.z) - d / 2) < 1e-6 for v in f.verts)
        for loop in f.loops:
            p = loop.vert.co
            if is_face:
                loop[grid].uv, loop[cell].uv = ((p.x / w + .5) * nx, (p.y / h + .5) * ny), (w / nx, h / ny)
            else:
                loop[grid].uv, loop[cell].uv = ((p.z / d + .5) * nz, loop[grid].uv.y), (d / nz, loop[cell].uv.y)
    turn = {'y': Matrix.Rotation(math.pi / 2, 4, 'X'), 'z': Matrix.Identity(4), 'x': Matrix.Rotation(math.pi / 2, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X')}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(place) @ turn, verts=bm.verts)
    return bm


def lathe(profile, place, lines, axis='y', count=128, knurl=(0, 0, 0)):
    """(distance along the axis, radius) turned round it. y points forwards, out of the lens. knurl = (teeth, depth, only over this radius)."""
    rows = []
    teeth, deep, over = knurl
    for along, r in profile:
        rows.append([])
        for j in range(count):
            a = TAU * j / count
            q = r - (deep * (.5 + .5 * math.cos(teeth * a)) if teeth and r > over else 0)
            rows[-1].append(Vector((q * math.cos(a), -along, q * math.sin(a))))
    turn = {'y': Matrix.Identity(4), 'z': Matrix.Rotation(-math.pi / 2, 4, 'X'), 'x': Matrix.Rotation(math.pi / 2, 4, 'Z')}[axis]
    bm = skin(rows, lines)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(place) @ turn, verts=bm.verts)
    return bm


def turned(points, radii, count):
    return [tuple(p)[:2] for p in spread(rounded(points, radii), count)]


def rod(a, b, w, t, lines=(6, 4), up=(0, 0, 1), corner=.3):
    """A flat bar between two points, with rounded sides."""
    a, b = Vector(a), Vector(b)
    d = (b - a).normalized()
    side = d.cross(Vector(up)).normalized()
    top = side.cross(d)
    ring = box_line(w, t, min(w, t) * corner, 40)
    rows = []
    for at, k in [(0, .02), (0, .8), (.012, 1), ((b - a).length - .012, 1), ((b - a).length, .8), ((b - a).length, .02)]:
        rows.append([a + d * at + side * p.x * k + top * p.y * k for p in ring])
    return skin(rows, lines)


def strap(points, w, t, lines, count=80):
    line = spread(points, count)
    rows = []
    for i, p in enumerate(line):
        d = (line[min(i + 1, count)] - line[max(i - 1, 0)]).normalized()
        n = Vector((-d.z, 0, d.x))
        k = .02 if i in (0, count) else 1
        rows.append([p + Vector((0, 1, 0)) * q.x * k + n * q.y * k for q in box_line(w, t, t * .45, 48)])
    return skin(rows, lines)


def bellows():
    """Folds from the frame of the body to the lens board: a ridge and a valley each time, smaller towards the lens."""
    folds, back, front = 11, FRONT + .03, LENSBOARD + .03
    big, small = (1.17, .99), (.64, .62)
    rows = []

    def ring(t, out):
        w, h = (b + (s - b) * t + 2 * out for b, s in zip(big, small))
        sag = -.022 * math.sin(math.pi * t)
        centre = AXIS + sag
        # corners cut at an angle, like folded leather
        line = box_line(w, h, .085 + max(0, out) * .6)
        return [Vector((p.x, back + (front - back) * t, centre + p.y)) for p in line]

    for i in range(folds):
        for part, out in ((0, -.062), (.04, -.058), (.47, .044), (.50, .047), (.53, .044), (.96, -.058)):
            rows.append(ring((i + part) / folds, out))
    rows.append(ring(1, -.062))
    return skin(rows, (folds * 2, 40))


def parts():
    """(name, material, mesh)"""
    made = []

    def add(name, material, bm):
        made.append((name, material, bm))

    # body: leather over a box with round ends, and a nickel line round the front
    add('body', 'leather', block((WIDE, TALL, DEEP), .20, .055, (0, 0, TALL / 2), (14, 54)))
    add('edge', 'nickel', frame(WIDE - .10, TALL - .10, .16, .026, .020, (0, FRONT - .004, TALL / 2), (3, 54)))
    add('mouth', 'black', block((1.40, 1.19, .05), .06, .012, (0, FRONT - .012, AXIS - .015), (6, 44)))
    add('mouth edge', 'nickel', frame(1.40, 1.19, .06, .030, .030, (0, FRONT - .040, AXIS - .015), (3, 44)))
    add('bellows', 'bellows', bellows())

    # the bed: the lid of the camera, folded down, with two rails
    length = -LENSBOARD + FRONT + .24
    middle = FRONT - .03 - length / 2
    add('bed', 'leather', block((1.34, length, .045), .10, .015, (0, middle, .0225), (6, 40), 'z'))
    add('bed top', 'black', block((1.27, length - .06, .022), .08, .008, (0, middle, .053), (6, 40), 'z'))
    for s in (-1, 1):
        add('rail', 'nickel', rod((s * .25, FRONT - .10, .080), (s * .25, FRONT - length + .04, .080), .050, .032, (16, 4)))
        # braces: from the front of the body down to the sides of the bed
        add('brace', 'nickel', rod((s * .665, FRONT - .035, .50), (s * .650, FRONT - .50, .080), .017, .052, (9, 4), up=(s, 0, 0)))
        for y, z in ((FRONT - .035, .50), (FRONT - .50, .080)):
            add('rivet', 'nickel', lathe(turned([(-.022, .001), (-.022, .034), (.016, .034), (.026, .001)], [.006, .012], 16), (s * .665, y, z), (3, 10), 'x', 40))
    add('hinge', 'nickel', lathe(turned([(-.60, .001), (-.60, .026), (.60, .026), (.60, .001)], [.004, .004], 24), (0, FRONT - .035, .032), (12, 8), 'x', 32))

    # the standard that carries the lens
    y = LENSBOARD
    add('foot', 'nickel', block((.70, .22, .040), .03, .010, (0, y + .01, .112), (5, 24), 'z'))
    for s in (-1, 1):
        add('post', 'nickel', rod((s * .372, y, .10), (s * .372, y, AXIS + .16), .042, .030, (10, 4), up=(0, 1, 0)))
        add('clamp', 'nickel', lathe(turned([(0, .001), (0, .046), (.045, .046), (.055, .001)], [.006, .012], 20), (s * .385 + s * .012 - (.055 if s < 0 else 0), y, AXIS - .02), (3, 14), 'x', 60, (20, .006, .03)))
    add('board', 'black', block((.70, .70, .045), .07, .012, (0, y - .005, AXIS), (6, 40)))

    # shutter and lens, along the axis
    at = (0, y - .028, AXIS)
    add('shutter', 'black', lathe(turned([(0, .001), (0, .285), (.105, .285), (.105, .001)], [.008, .02], 70), at, (8, 40)))
    add('shutter rim', 'nickel', lathe([(p, r) for p, r in turned([(.060, .280), (.060, .297), (.112, .297), (.112, .262), (.100, .262)], [.006, .010, .006], 40)], at, (3, 40)))
    add('lens ring', 'nickel', lathe(turned([(.10, .190), (.150, .190), (.150, .178), (.200, .178), (.200, .196), (.262, .196), (.275, .172), (.262, .150), (.215, .134)], [.006, .004, .004, .006, .012, .010, .010], 130), at, (9, 36), knurl=(64, .007, .186), count=512))
    add('lens inside', 'inside', lathe(turned([(.240, .142), (.205, .130), (.190, .112), (.150, .108)], [.006, .006], 24), at, (4, 24)))
    add('glass', 'glass', lathe([(.165 + .052 * math.cos(math.pi / 2 * k / 24), .0004 + .126 * math.sin(math.pi / 2 * k / 24)) for k in range(25)], at, (5, 24)))
    # two small plain dials, a lever and the cable socket
    for x, z, r in ((0, AXIS + .345, .072), (.0, AXIS - .335, .050)):
        add('dial', 'nickel', lathe(turned([(0, .001), (0, r), (.055, r), (.066, r * .72), (.066, .001)], [.005, .008, .01], 40), (x, y - .028, z), (5, 20), 'y', 240, (30, .005, r * .8)))
    add('lever', 'nickel', rod((-.255, y - .085, AXIS + .130), (-.385, y - .085, AXIS + .215), .034, .018, (4, 4), up=(0, 1, 0)))
    add('lever tip', 'nickel', lathe(turned([(-.004, .001), (-.004, .028), (.028, .028), (.034, .001)], [.004, .01], 16), (-.385, y - .085, AXIS + .215), (3, 12), 'y', 40))
    add('socket', 'nickel', rod((.24, y - .075, AXIS + .16), (.335, y - .075, AXIS + .225), .038, .038, (3, 8), up=(0, 1, 0), corner=.49))

    # small reflecting finder, on an arm at the side of the standard
    add('finder arm', 'nickel', rod((.36, y, AXIS + .15), (.36, y, AXIS + .36), .030, .022, (4, 4), up=(0, 1, 0)))
    add('finder', 'black', block((.19, .17, .20), .020, .012, (.36, y - .01, AXIS + .43), (6, 20)))
    add('finder ring', 'nickel', lathe(turned([(0, .040), (0, .066), (.030, .066), (.030, .046), (.010, .046)], [.005, .006, .004], 30), (.36, y - .108, AXIS + .43), (4, 20), 'y', 60))
    add('finder glass', 'glass', lathe([(.006 + .016 * math.cos(math.pi / 2 * k / 12), .0004 + .046 * math.sin(math.pi / 2 * k / 12)) for k in range(13)], (.36, y - .108, AXIS + .43), (3, 16), 'y', 48))
    add('finder top', 'nickel', frame(.165, .175, .012, .018, .012, (.36, y - .01, AXIS + .520), (2, 16), 'z'))
    add('finder screen', 'glass', block((.130, .140, .010), .008, .003, (.36, y - .01, AXIS + .516), (3, 16), 'z'))

    # on top of the body: strap handle, winding knob, release button
    lift = .185
    line = [Vector((x, 0, z)) for x, z in ((-.50, TALL + .022), (-.40, TALL + .024), (-.29, TALL + lift * .72), (-.17, TALL + lift), (.17, TALL + lift), (.29, TALL + lift * .72), (.40, TALL + .024), (.50, TALL + .022))]
    line = rounded(line, [.09, .16, .12, .12, .16, .09])
    add('handle', 'strap', strap(line, .150, .034, (22, 6)))
    for s in (-1, 1):
        add('handle plate', 'nickel', block((.15, .20, .028), .035, .010, (s * .49, 0, TALL + .044), (4, 20), 'z'))
        add('screw', 'nickel', lathe(turned([(0, .001), (0, .030), (.012, .030), (.022, .001)], [.003, .008], 14), (s * .49, 0, TALL + .057), (3, 10), 'z', 40))
    add('knob foot', 'nickel', lathe(turned([(-.01, .001), (-.01, .115), (.022, .115), (.022, .001)], [.004, .008], 24), (.735, 0, TALL), (4, 24), 'z', 96))
    add('knob', 'nickel', lathe(turned([(.02, .001), (.02, .092), (.115, .092), (.128, .070), (.120, .050), (.120, .001)], [.006, .010, .010, .01], 50), (.735, 0, TALL), (7, 30), 'z', 360, (36, .008, .080)))
    return made


def frame(w, h, r, thick, high, place, lines, axis='y'):
    """A rounded bar that follows a rounded rectangle."""
    rows = []
    for k in range(24):
        a = TAU * k / 24
        q = math.copysign(abs(math.cos(a)) ** .6, math.cos(a)) * thick / 2
        z = math.copysign(abs(math.sin(a)) ** .6, math.sin(a)) * high / 2
        rows.append([Vector((p.x, p.y, z)) for p in box_line(w + 2 * q, h + 2 * q, r + q)])
    bm = skin(rows, lines, (True, True))
    turn = Matrix.Rotation(math.pi / 2, 4, 'X') if axis == 'y' else Matrix.Identity(4)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(place) @ turn, verts=bm.verts)
    return bm


# ---------------------------------------------------------------- materials

def grained(name, dark, light, roughness, cells=40, relief=.35, worn=None):
    """Leather: a net of small cells, two close colours and, if `worn`, rubbed edges."""
    m = Nodes(name, dark, roughness)
    net = m.node('ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE')
    net.inputs['Scale'].default_value = cells
    m.link(m.node('ShaderNodeTexCoord').outputs['Object'], net.inputs['Vector'])
    hills = m.math('MINIMUM', m.math('MULTIPLY', net.outputs['Distance'], 5), 1)
    m.bump(m.math('ADD', hills, m.math('MULTIPLY', m.noise(cells * .8, 3), .5)), relief, .005)
    ramp = m.node('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = .32, (*dark, 1)
    ramp.color_ramp.elements[1].position, ramp.color_ramp.elements[1].color = .72, (*light, 1)
    m.link(m.noise(4, 5), ramp.inputs[0])
    colour = ramp.outputs[0]
    rough = m.math('ADD', roughness - .07, m.math('MULTIPLY', m.noise(7, 4), .14))
    if worn:
        # Cycles' bevel shader: where the rounded normal leaves the real one there is an edge
        bevel = m.node('ShaderNodeBevel', samples=8)
        bevel.inputs['Radius'].default_value = .035
        dot = m.node('ShaderNodeVectorMath', operation='DOT_PRODUCT')
        m.link(bevel.outputs[0], dot.inputs[0])
        m.link(m.node('ShaderNodeNewGeometry').outputs['Normal'], dot.inputs[1])
        edge = m.math('MULTIPLY', m.math('SUBTRACT', 1, dot.outputs['Value']), 9)
        rub = m.math('MINIMUM', 1, m.math('MULTIPLY', edge, m.math('POWER', m.noise(9, 5), 1.6)))
        mix = m.node('ShaderNodeMix', data_type='RGBA')
        m.link(m.math('MULTIPLY', rub, .8), mix.inputs['Factor'])
        m.link(colour, mix.inputs[6])
        mix.inputs[7].default_value = (*worn, 1)
        colour = mix.outputs[2]
    m.link(colour, m.skin.inputs['Base Color'])
    m.link(rough, m.skin.inputs['Roughness'])
    return m.material


def materials():
    made = {
        'leather': grained('leather', (.016, .0155, .015), (.030, .028, .026), .43, 85, .17, worn=(.085, .060, .042)),
        'strap': grained('strap', (.017, .016, .015), (.032, .029, .026), .45, 85, .18, worn=(.085, .060, .042)),
        'bellows': grained('bellows', (.120, .0020, .0025), (.175, .0034, .0040), .50, 95, .09),
    }
    made['bellows'].node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = .28
    m = Nodes('black', (.014, .014, .015), .27)
    m.link(m.math('ADD', .20, m.math('MULTIPLY', m.noise(5, 5), .16)), m.skin.inputs['Roughness'])
    made['black'] = m.material
    made['inside'] = Nodes('inside', (.006, .006, .006), .6).material
    # aged nickel: warm, uneven shine, a few darker clouds
    m = Nodes('nickel', (.60, .56, .50), .24, 1.0)
    ramp = m.node('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = .30, (.36, .32, .265, 1)
    ramp.color_ramp.elements[1].position, ramp.color_ramp.elements[1].color = .62, (.68, .635, .565, 1)
    m.link(m.noise(6, 6), ramp.inputs[0])
    m.link(ramp.outputs[0], m.skin.inputs['Base Color'])
    m.link(m.math('ADD', .15, m.math('MULTIPLY', m.noise(11, 6), .24)), m.skin.inputs['Roughness'])
    made['nickel'] = m.material
    m = Nodes('glass', (.010, .011, .018), .03)
    m.skin.inputs['Coat Weight'].default_value = 1
    m.skin.inputs['Coat Roughness'].default_value = .02
    m.skin.inputs['Coat Tint'].default_value = (.80, .78, 1, 1)
    m.skin.inputs['Specular IOR Level'].default_value = .8
    made['glass'] = m.material
    return made
