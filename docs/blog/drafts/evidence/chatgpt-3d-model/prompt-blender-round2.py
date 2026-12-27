"""Round three-legged oak stool for Blender 5.2, exported as GLB.

Usage:
    blender --background --python stool.py -- /path/to/stool.glb
"""

import math
import os
import sys

import bpy
import numpy as np

# --- Dimensions, in metres ---------------------------------------------------
TOTAL_HEIGHT = 0.450
SEAT_DIAMETER = 0.320
SEAT_THICKNESS = 0.030
SEAT_EDGE_RADIUS = 0.006

LEG_COUNT = 3
LEG_TOP_RADIUS = 0.019
LEG_FOOT_RADIUS = 0.0125
LEG_TOP_OFFSET = 0.105    # stool axis to leg centre, at the top of the leg
LEG_FOOT_OFFSET = 0.170   # stool axis to leg centre, on the floor
LEG_EMBED = 0.012         # how far the leg goes up into the seat
FOOT_CHAMFER = 0.002

# --- Resolution --------------------------------------------------------------
SEAT_SEGMENTS = 96        # a multiple of 4 keeps the diameter exact on X and Y
EDGE_SEGMENTS = 4
LEG_SEGMENTS = 32

TEXTURE_PIXELS = 512
TEXTURE_METRES = 0.5      # real size covered by one texture tile

SEAT_BOTTOM = TOTAL_HEIGHT - SEAT_THICKNESS


def output_path():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if not args:
        raise SystemExit("Usage: blender -b --python stool.py -- /path/to/stool.glb")
    path = os.path.abspath(os.path.expanduser(args[0]))
    if not path.lower().endswith(".glb"):
        path += ".glb"
    os.makedirs(os.path.dirname(path), exist_ok=True)
    return path


class MeshData:
    """Collects vertices, faces and one UV per face corner."""

    def __init__(self):
        self.verts = []
        self.faces = []
        self.uvs = []

    def add_ring(self, cx, cy, z, radius, segments):
        start = len(self.verts)
        for i in range(segments):
            a = 2.0 * math.pi * i / segments
            self.verts.append((cx + radius * math.cos(a), cy + radius * math.sin(a), z))
        return list(range(start, start + segments))

    def planar_uv(self, index):
        x, y, _ = self.verts[index]
        return (x / TEXTURE_METRES + 0.5, y / TEXTURE_METRES + 0.5)

    def add_face(self, indices, uvs=None):
        # Fix the indices first: reversed() can only be read once, and both the
        # face and its UVs need them.
        indices = tuple(indices)
        self.faces.append(indices)
        self.uvs.extend(uvs or [self.planar_uv(i) for i in indices])

    def bridge(self, lower, upper, uv=None):
        """Join two rings with quads. uv(step, is_upper) gives the corner UV."""
        n = len(lower)
        for i in range(n):
            j = (i + 1) % n
            uvs = None
            if uv:
                uvs = [uv(i, False), uv(i + 1, False), uv(i + 1, True), uv(i, True)]
            self.add_face((lower[i], lower[j], upper[j], upper[i]), uvs)


def add_seat(data):
    radius = SEAT_DIAMETER / 2.0
    e = SEAT_EDGE_RADIUS
    inner = radius - e

    # Profile (radius, z) from the underside to the top, with rounded edges.
    # The extra ring just inside each edge keeps the flat faces shaded flat.
    profile = [(inner - 0.008, SEAT_BOTTOM)]
    for k in range(EDGE_SEGMENTS + 1):
        a = 0.5 * math.pi * k / EDGE_SEGMENTS
        profile.append((inner + e * math.sin(a), SEAT_BOTTOM + e * (1.0 - math.cos(a))))
    for k in range(EDGE_SEGMENTS + 1):
        a = 0.5 * math.pi * k / EDGE_SEGMENTS
        profile.append((inner + e * math.cos(a), TOTAL_HEIGHT - e * (1.0 - math.sin(a))))
    profile.append((inner - 0.008, TOTAL_HEIGHT))

    rings = [data.add_ring(0.0, 0.0, z, r, SEAT_SEGMENTS) for r, z in profile]

    data.add_face(reversed(rings[0]))
    for (r0, z0), (r1, z1), lower, upper in zip(profile, profile[1:], rings, rings[1:]):
        uv = None
        if abs(z1 - z0) > abs(r1 - r0):
            # Side of the seat: grain runs around it, exactly two tiles per turn.
            def uv(step, is_upper, z0=z0, z1=z1):
                z = z1 if is_upper else z0
                return (z / TEXTURE_METRES, 2.0 * step / SEAT_SEGMENTS)
        data.bridge(lower, upper, uv)
    data.add_face(rings[-1])


def add_leg(data, number):
    angle = math.pi / 2.0 + 2.0 * math.pi * number / LEG_COUNT
    dx, dy = math.cos(angle), math.sin(angle)
    top_z = SEAT_BOTTOM + LEG_EMBED

    # Every section is horizontal, so the foot sits flat on the floor.
    rings = []
    heights = [0.0, FOOT_CHAMFER, top_z]
    for z in heights:
        t = z / top_z
        offset = LEG_FOOT_OFFSET + (LEG_TOP_OFFSET - LEG_FOOT_OFFSET) * t
        radius = LEG_FOOT_RADIUS + (LEG_TOP_RADIUS - LEG_FOOT_RADIUS) * t
        if z == 0.0:
            radius -= FOOT_CHAMFER
        rings.append(data.add_ring(dx * offset, dy * offset, z, radius, LEG_SEGMENTS))

    girth = math.pi * (LEG_FOOT_RADIUS + LEG_TOP_RADIUS)
    shift = 0.31 * number  # a different piece of grain on each leg

    data.add_face(reversed(rings[0]))
    for z0, z1, lower, upper in zip(heights, heights[1:], rings, rings[1:]):
        def uv(step, is_upper, z0=z0, z1=z1):
            z = z1 if is_upper else z0
            return (
                shift + girth * step / LEG_SEGMENTS / TEXTURE_METRES,
                shift + z / TEXTURE_METRES,
            )
        data.bridge(lower, upper, uv)
    data.add_face(rings[-1])


def oak_image():
    """Seamless oak grain. U goes across the grain, V along it."""
    n = TEXTURE_PIXELS
    rng = np.random.default_rng(7)
    freq = np.fft.fftfreq(n)

    def noise(sigma_u, sigma_v):
        blur_u = np.exp(-2.0 * (math.pi * sigma_u * freq) ** 2)
        blur_v = np.exp(-2.0 * (math.pi * sigma_v * freq) ** 2)
        spectrum = np.fft.fft2(rng.standard_normal((n, n)))
        result = np.fft.ifft2(spectrum * blur_v[:, None] * blur_u[None, :]).real
        result -= result.mean()
        return result / result.std()

    u = np.arange(n)[None, :] / n
    rings = np.sin(2.0 * math.pi * (9.0 * u + 0.55 * noise(28.0, 120.0)))
    tone = 0.58 + 0.14 * rings + 0.10 * noise(1.2, 40.0) + 0.08 * noise(20.0, 90.0)
    tone = np.clip(tone, 0.0, 1.0)[..., None]

    dark = np.array([0.55, 0.39, 0.23])
    light = np.array([0.82, 0.66, 0.46])
    rgb = dark + (light - dark) * tone

    pores = np.clip(noise(0.7, 9.0) - 1.5, 0.0, 1.0)[..., None]
    rgb *= 1.0 - 0.30 * pores

    pixels = np.ones((n, n, 4), dtype=np.float32)
    pixels[..., :3] = np.clip(rgb, 0.0, 1.0)

    image = bpy.data.images.new("Oak_BaseColor", width=n, height=n, alpha=False)
    image.pixels.foreach_set(pixels.ravel())
    image.update()
    image.pack()
    return image


def oak_material():
    material = bpy.data.materials.new("Oak")
    if material.node_tree is None:
        material.use_nodes = True
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()

    output = nodes.new("ShaderNodeOutputMaterial")
    output.location = (300, 0)
    shader = nodes.new("ShaderNodeBsdfPrincipled")
    shader.inputs["Metallic"].default_value = 0.0
    shader.inputs["Roughness"].default_value = 0.55
    texture = nodes.new("ShaderNodeTexImage")
    texture.location = (-350, 0)
    texture.image = oak_image()

    links.new(texture.outputs["Color"], shader.inputs["Base Color"])
    links.new(shader.outputs["BSDF"], output.inputs["Surface"])
    return material


def build_stool():
    data = MeshData()
    add_seat(data)
    for number in range(LEG_COUNT):
        add_leg(data, number)

    mesh = bpy.data.meshes.new("Stool")
    mesh.from_pydata(data.verts, [], data.faces)
    uv_layer = mesh.uv_layers.new(name="UVMap")
    uv_layer.data.foreach_set("uv", np.array(data.uvs, dtype=np.float32).ravel())

    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    mesh.set_sharp_from_angle(angle=math.radians(35.0))
    mesh.materials.append(oak_material())
    mesh.update()

    stool = bpy.data.objects.new("Stool", mesh)
    bpy.context.scene.collection.objects.link(stool)
    return stool


def main():
    path = output_path()

    bpy.ops.wm.read_factory_settings(use_empty=True)
    units = bpy.context.scene.unit_settings
    units.system = "METRIC"
    units.scale_length = 1.0
    units.length_unit = "METERS"

    stool = build_stool()
    bpy.context.view_layer.update()

    stool.select_set(True)
    bpy.context.view_layer.objects.active = stool
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_image_format="JPEG",
    )

    mesh = stool.data
    mesh.calc_loop_triangles()
    points = np.array([stool.matrix_world @ v.co for v in mesh.vertices])
    low, high = points.min(axis=0), points.max(axis=0)
    size = high - low
    file_size = os.path.getsize(path)

    print("--- Stool ---")
    print(f"Triangles:    {len(mesh.loop_triangles)}")
    print(f"Bounding box: {size[0]:.4f} x {size[1]:.4f} x {size[2]:.4f} m (X x Y x Z)")
    print(f"  min:        ({low[0]:.4f}, {low[1]:.4f}, {low[2]:.4f})")
    print(f"  max:        ({high[0]:.4f}, {high[1]:.4f}, {high[2]:.4f})")
    print(f"Seat:         {SEAT_DIAMETER:.3f} m across, {SEAT_THICKNESS:.3f} m thick")
    print(f"Lowest point: Z = {low[2]:.6f} m")
    print(f"File size:    {file_size} bytes ({file_size / 1024:.1f} KB)")
    print(f"File:         {path}")


main()
