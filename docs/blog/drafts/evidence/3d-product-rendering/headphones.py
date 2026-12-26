# The product of every picture in this guide: a pair of over-ear headphones with a matte black band and shells,
# cognac leather cushions and brushed aluminium yokes. No brand. One unit is 10 cm; tests.py scales it to metres.
# Imported by hero.py and tests.py; it only builds, it does not render.
import math

import bmesh
import bpy
from mathutils import Matrix, Vector

TAU = 2 * math.pi
SIDE = .88                      # from the middle to a yoke
PIVOT = .485                    # height of the pins that hold a cup
DEEP, TALL = .40, .47           # half the depth and half the height of a cup
MIDDLE = .11                    # the pins sit this far from the inner face of the shell
TILT = math.radians(5)          # the cups lean in at the bottom, as they do when nobody wears them
ARCH = (0, 1.07, .88, .80)      # the headband is the top of this oval: centre x, centre z, half width, half height
WIRE = .0032


# ---------------------------------------------------------------- shapes

def power(v, e):
    return math.copysign(abs(v) ** (2 / e), v)


def oval(angle, a, b, e):
    return a * power(math.cos(angle), e), b * power(math.sin(angle), e)


def rounded(points, radii, steps=7):
    """An open line with its inner corners rounded."""
    out = [Vector(points[0])]
    for before, at, after, r in zip(points, points[1:], points[2:], radii):
        p, a, b = Vector(at), Vector(before), Vector(after)
        a, b = (a - p), (b - p)
        half = a.angle(b) / 2
        cut = min(r / math.tan(half), a.length * .49, b.length * .49)
        a, b = p + a.normalized() * cut, p + b.normalized() * cut
        out += [a.lerp(p, t).lerp(p.lerp(b, t), t) for t in (i / steps for i in range(steps + 1))]
    return out + [Vector(points[-1])]


def spread(line, count):
    """The same open line with evenly spaced points."""
    far = [0]
    for a, b in zip(line, line[1:]):
        far.append(far[-1] + (b - a).length)
    out, k = [], 0
    for i in range(count + 1):
        want = far[-1] * i / count
        while k < len(line) - 2 and far[k + 1] < want:
            k += 1
        span = far[k + 1] - far[k]
        out.append(line[k].lerp(line[k + 1], (want - far[k]) / span if span else 0))
    return out


def skin(rows, lines, is_round=(False, True)):
    """A surface through rows of points. `lines` is how many wires cross it each way."""
    bm = bmesh.new()
    grid, cell, length = (bm.loops.layers.uv.new(n) for n in ('grid', 'cell', 'length'))
    made = [[bm.verts.new(p) for p in row] for row in rows]
    nu, nv = len(rows) - (not is_round[0]), len(rows[0]) - (not is_round[1])
    across = [0]
    middle = rows[len(rows) // 2]
    for j in range(nv):
        across.append(across[-1] + (Vector(middle[(j + 1) % len(middle)]) - Vector(middle[j])).length)
    along = [0]
    for i in range(nu):
        a, b = rows[i], rows[(i + 1) % len(rows)]
        along.append(along[-1] + max((Vector(q) - Vector(p)).length for p, q in zip(a[::8], b[::8])))
    for i in range(nu):
        for j in range(nv):
            i2, j2 = (i + 1) % len(rows), (j + 1) % len(rows[0])
            corners = [(i, j, i, j), (i2, j, i + 1, j), (i2, j2, i + 1, j + 1), (i, j2, i, j + 1)]
            f = bm.faces.new([made[a][b] for a, b, _, _ in corners])
            tall = (made[i][j].co - made[i2][j].co).length * nu / lines[0]
            wide = (made[i][j].co - made[i][j2].co).length * nv / lines[1]
            for loop, (_, _, u, v) in zip(f.loops, corners):
                loop[grid].uv = (u * lines[0] / nu, v * lines[1] / nv)
                loop[cell].uv = (tall, wide)
                loop[length].uv = (along[u], across[v])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def turned(profile, lines, a=DEEP, b=TALL, e=2.25, count=160, is_ring=False):
    """A profile (distance out, radius) turned round the axis of a cup, on the cup's oval outline."""
    rows = []
    for out, radius in profile:
        t = radius / a
        rows.append([Vector((out, *(k * t for k in oval(TAU * j / count, a, b, e)))) for j in range(count)])
    return skin(rows, lines, (is_ring, True))


def bar(path, normals, side, width, thick, lines, corner=5, count=48):
    """A flat bar along a path. `width` and `thick` are half sizes, one for each point."""
    rows = []
    for p, n, w, t in zip(path, normals, width, thick):
        rows.append([p + side * q + n * r for q, r in (oval(TAU * j / count, w, t, corner) for j in range(count))])
    bm = skin(rows, lines)
    return bm


def ends(count, far, step, reach):
    """1 along a bar, down to almost nothing over `reach` at both ends, as a quarter circle."""
    out = []
    for i in range(count + 1):
        d = min(i, count - i) * step
        x = max(0, 1 - d / reach)
        out.append(max(.02, math.sqrt(max(0, 1 - x * x))))
    return out


def pack(count):
    """0 to 1 with more points near the ends, so that a rounded end has enough of them."""
    return [(1 - math.cos(math.pi * i / count)) / 2 for i in range(count + 1)]


def close(d, reach):
    x = max(0, 1 - d / reach)
    return max(.02, math.sqrt(max(0, 1 - x * x)))


# ---------------------------------------------------------------- parts: (name, material, mesh)

def arch(angle, grow=0):
    x0, z0, a, b = ARCH
    x, z = oval(angle, a + grow, b + grow, 2.1)
    return Vector((x0 + x, 0, z0 + z))


def arch_line(start, stop, count, grow=0):
    path = [arch(math.radians(start + (stop - start) * t), grow) for t in pack(count)]
    normals = []
    for i in range(len(path)):
        d = (path[min(i + 1, count)] - path[max(i - 1, 0)]).normalized()
        n = Vector((d.z, 0, -d.x))
        normals.append(n if n.dot(path[i] - Vector((0, 0, ARCH[1] - .2))) > 0 else -n)
    far = [0]
    for a, b in zip(path, path[1:]):
        far.append(far[-1] + (b - a).length)
    return path, normals, far


def cup(sign):
    """Everything that turns on the pins, on the axis of the cup: outwards is +x."""
    made = []
    shell = spread(rounded([(-.012, .20), (-.012, .372), (0, .372), (0, .40), (.165, .40), (.236, .330), (.236, .304), (.20, .304)],
                           [.004, .004, .028, .07, .035, .006]), 72)
    made.append(('shell', 'matte', turned(shell, (12, 36))))
    ring = spread(rounded([(.20, .3035), (.248, .3035), (.248, .284), (.20, .284)], [.005, .005]), 24)
    made.append(('trim', 'metal', turned(ring, (2, 36))))
    cap = spread(rounded([(.20, .2835), (.236, .2835), (.226, .20), (.212, .0004)], [.007, .12]), 48)
    made.append(('cap', 'matte', turned(cap, (5, 18))))
    pad = []
    for i in range(96):
        angle = TAU * i / 96
        r, u = oval(angle, .098, .118, 2.5)
        seam = math.exp(-((math.degrees(angle) - 58) / 4.2) ** 2)
        pad.append((-.128 - u * (1 - .075 * seam), .287 + r * (1 - .075 * seam)))
    made.append(('cushion', 'leather', turned(pad, (14, 44), count=220, is_ring=True)))
    cloth = [(-.055 - .02 * math.cos(math.pi / 2 * i / 20), .0004 + .24 * i / 20) for i in range(21)]
    made.append(('cloth', 'cloth', turned(cloth, (5, 36), count=96)))

    # stitches along the seam of the cushion
    bm = bmesh.new()
    for name in ('grid', 'cell', 'length'):
        bm.loops.layers.uv.new(name)
    angle = math.radians(58)
    r, u = oval(angle, .098, .118, 2.5)
    line = [Vector((-.128 - u * .955, *(k * (.287 + r * .955) / DEEP for k in oval(TAU * j / 720, DEEP, TALL, 2.25)))) for j in range(720)]
    line = spread(line + [line[0]], 118 * 2)
    for a, b in zip(line[::2], line[1::2]):
        d = (b - a)
        m = Matrix.Translation(a + d * .5) @ d.to_track_quat('X', 'Z').to_matrix().to_4x4() @ Matrix.Diagonal((d.length * .62, .0042, .0042, 1))
        bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=8, radius=1, matrix=m, calc_uvs=False)
    made.append(('stitches', 'thread', bm))

    pose = Matrix.Translation((sign * SIDE, 0, PIVOT)) @ Matrix.Rotation(0 if sign > 0 else math.pi, 4, 'Z') \
        @ Matrix.Rotation(TILT, 4, 'Y') @ Matrix.Translation((-MIDDLE, 0, 0))
    for _, _, bm in made:
        bmesh.ops.transform(bm, matrix=pose, verts=bm.verts)
    return made


def yoke(sign):
    """The fork that holds a cup by two pins, and the bar that slides into the headband."""
    made = []
    at = Vector((sign * SIDE, 0, PIVOT))
    count = 120
    path, normals = [], []
    for i in range(count + 1):
        y, z = oval(math.pi * i / count, DEEP + .052, TALL + .058, 2.25)
        path.append(at + Vector((0, y, z)))
    for i in range(count + 1):
        d = (path[min(i + 1, count)] - path[max(i - 1, 0)]).normalized()
        normals.append(Vector((0, d.z, -d.y)))
    wide = [.050 + .012 * math.sin(math.pi * i / count) ** 6 for i in range(count + 1)]
    made.append(('fork', 'metal', bar(path, normals, Vector((1, 0, 0)), wide, [.0155] * (count + 1), (26, 4))))
    for front in (-1, 1):
        for name, radius, near, far_, material in (('eye', .060, DEEP + .0355, DEEP + .0685, 'metal'), ('pin', .030, DEEP - .03, DEEP + .076, 'matte')):
            line = spread(rounded([(near, .001), (near, radius), (far_, radius), (far_, .001)], [.006, .006], 5), 40)
            rows = [[at + Vector((r * math.cos(TAU * j / 48), front * y, r * math.sin(TAU * j / 48))) for j in range(48)] for y, r in line]
            made.append((name, material, skin(rows, (3, 12))))

    top = at.z + TALL + .058
    path = [Vector((sign * SIDE, 0, top + (ARCH[1] - top) * t / 10)) for t in range(10)]
    path += [arch(math.radians(k if sign > 0 else 180 - k)) for k in range(0, 25)]
    normals = [Vector((sign, 0, 0))] * len(path)
    normals = [Vector((sign * math.cos(math.radians(max(0, i - 10) * .9)), 0, math.sin(math.radians(max(0, i - 10) * .9)))) for i in range(len(path))]
    wide = [.046 + .030 * max(0, 1 - (p.z - top) / .07) ** 2 for p in path]
    made.append(('slider', 'metal', bar(path, normals, Vector((0, 1, 0)), wide, [.0135] * len(path), (6, 4))))
    return made


def band():
    made = []
    path, normals, far = arch_line(11, 169, 220)
    swell = [math.sin(math.pi * d / far[-1]) for d in far]
    shut = [close(min(d, far[-1] - d), .030) for d in far]
    wide = [(.088 + .062 * s ** 1.2) - .028 * (1 - c) for s, c in zip(swell, shut)]
    thick = [(.034 + .004 * (1 - s)) * c for s, c in zip(swell, shut)]
    made.append(('band', 'matte', bar(path, normals, Vector((0, 1, 0)), wide, thick, (44, 8), 4)))
    path, normals, far = arch_line(33, 147, 200, -.062)
    shut = [close(min(d, far[-1] - d), .10) for d in far]
    wide = [.128 * (.55 + .45 * c) for c in shut]
    thick = [.040 * c for c in shut]
    made.append(('padding', 'leather', bar(path, normals, Vector((0, 1, 0)), wide, thick, (32, 8), 2.7)))
    return made


def parts():
    """Every part in its place, standing on z = 0."""
    made = band() + cup(1) + cup(-1) + yoke(1) + yoke(-1)
    low = min(v.co.z for _, _, bm in made for v in bm.verts)
    for _, _, bm in made:
        bmesh.ops.translate(bm, vec=(0, 0, -low), verts=bm.verts)
    return made


def to_object(name, bm, material, scale=1.0):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    ob.scale = (scale, scale, scale)
    bpy.context.scene.collection.objects.link(ob)
    return ob


# ---------------------------------------------------------------- materials

class Nodes:
    """Small helper to wire shader nodes."""

    def __init__(self, name, colour, roughness, metallic=0.0):
        self.material = bpy.data.materials.new(name)
        self.material.use_nodes = True
        self.tree = self.material.node_tree
        self.skin = self.tree.nodes['Principled BSDF']
        self.skin.inputs['Base Color'].default_value = (*colour, 1)
        self.skin.inputs['Roughness'].default_value = roughness
        self.skin.inputs['Metallic'].default_value = metallic

    def node(self, kind, **set_):
        x = self.tree.nodes.new(kind)
        for k, v in set_.items():
            setattr(x, k, v)
        return x

    def link(self, out, into):
        self.tree.links.new(out, into)

    def math(self, op, *values):
        x = self.node('ShaderNodeMath', operation=op)
        for i, v in enumerate(values):
            if isinstance(v, (int, float)):
                x.inputs[i].default_value = v
            else:
                self.link(v, x.inputs[i])
        return x.outputs[0]

    def noise(self, scale, detail=2.0, stretch=(1, 1, 1), uv=None):
        m = self.node('ShaderNodeMapping')
        m.inputs['Scale'].default_value = stretch
        self.link(self.node('ShaderNodeUVMap', uv_map=uv).outputs[0] if uv else self.node('ShaderNodeTexCoord').outputs['Object'], m.inputs[0])
        x = self.node('ShaderNodeTexNoise')
        x.inputs['Scale'].default_value, x.inputs['Detail'].default_value = scale, detail
        self.link(m.outputs[0], x.inputs['Vector'])
        return x.outputs[0]

    def bump(self, height, strength, distance):
        x = self.node('ShaderNodeBump')
        x.inputs['Strength'].default_value, x.inputs['Distance'].default_value = strength, distance
        self.link(height, x.inputs['Height'])
        self.link(x.outputs[0], self.skin.inputs['Normal'])


def materials(scale=1.0):
    """`scale` is the size of one model unit in the scene: the relief of a surface shrinks with it."""
    made = {}
    m = Nodes('matte', (.020, .020, .021), .46)
    m.bump(m.noise(150, 2), .10, .002 * scale)
    made['matte'] = m.material

    m = Nodes('leather', (.21, .064, .019), .44)
    grain = m.node('ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE')
    grain.inputs['Scale'].default_value = 62
    m.link(m.node('ShaderNodeTexCoord').outputs['Object'], grain.inputs['Vector'])
    cells = m.math('MINIMUM', m.math('MULTIPLY', grain.outputs['Distance'], 5), 1)
    m.bump(m.math('ADD', cells, m.math('MULTIPLY', m.noise(30, 3), .5)), .16, .004 * scale)
    ramp = m.node('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position, ramp.color_ramp.elements[0].color = .3, (.180, .053, .015, 1)
    ramp.color_ramp.elements[1].position, ramp.color_ramp.elements[1].color = .7, (.240, .075, .023, 1)
    m.link(m.noise(5, 3), ramp.inputs[0])
    m.link(ramp.outputs[0], m.skin.inputs['Base Color'])
    made['leather'] = m.material

    m = Nodes('metal', (.80, .81, .83), .30, 1.0)
    lines = m.noise(1, 3, (3, 260, 1), 'length')
    m.link(m.math('ADD', .23, m.math('MULTIPLY', lines, .14)), m.skin.inputs['Roughness'])
    m.bump(lines, .10, .002 * scale)
    made['metal'] = m.material

    m = Nodes('cloth', (.030, .030, .032), .95)
    m.bump(m.noise(110, 1), .5, .004 * scale)
    made['cloth'] = m.material
    made['thread'] = Nodes('thread', (.42, .20, .085), .7).material
    return made


def clay():
    """Matte grey with the mesh drawn on it as fine white lines."""
    m = Nodes('clay', (.105, .107, .112), .6)
    grid, cell = m.node('ShaderNodeSeparateXYZ'), m.node('ShaderNodeSeparateXYZ')
    m.link(m.node('ShaderNodeUVMap', uv_map='grid').outputs[0], grid.inputs[0])
    m.link(m.node('ShaderNodeUVMap', uv_map='cell').outputs[0], cell.inputs[0])

    def line(i):
        d = m.math('ABSOLUTE', m.math('SUBTRACT', m.math('FRACT', m.math('ADD', grid.outputs[i], .5)), .5))
        return m.math('LESS_THAN', m.math('MULTIPLY', d, cell.outputs[i]), WIRE / 2)

    white = m.node('ShaderNodeBsdfPrincipled')
    white.inputs['Base Color'].default_value = (.8, .8, .8, 1)
    white.inputs['Roughness'].default_value = .6
    white.inputs['Emission Color'].default_value = (1, 1, 1, 1)
    white.inputs['Emission Strength'].default_value = .12
    mix = m.node('ShaderNodeMixShader')
    m.link(m.math('MAXIMUM', line(0), line(1)), mix.inputs[0])
    m.link(m.skin.outputs[0], mix.inputs[1])
    m.link(white.outputs[0], mix.inputs[2])
    m.link(mix.outputs[0], m.tree.nodes['Material Output'].inputs[0])
    return m.material


def use_gpu(scene):
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'METAL'
    prefs.get_devices()
    for device in prefs.devices:
        device.use = device.type == 'METAL'
    scene.cycles.device = 'GPU'
    return [d.name for d in prefs.devices if d.use]
