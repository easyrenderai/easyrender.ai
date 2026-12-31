"""Checks a GLB the way a customer gets it: reopened in an empty scene, never the live build scene.

Writes to --out:
- check.json: parts, triangles, size, problems that break the file on the web, and how well the outline
  matches the photo (null when the photo has no plain background to read an outline from)
- views.png: eight sides, 45 degrees apart
- match.png: the model from the angle that fits the photo best
"""

import argparse
import json
import math
import os
import struct
import sys

import bpy
import numpy as np
from mathutils import Vector

GRID = 72
VIEW = 400


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--glb", required=True)
    parser.add_argument("--out", required=True)
    parser.add_argument("--photo")
    return parser.parse_args(argv)


def file_problems(path):
    """Parts with a texture but no UV map: Blender shows them, a web viewer cannot."""
    with open(path, "rb") as file:
        header = file.read(20)
        document = json.loads(file.read(struct.unpack("<I", header[12:16])[0]))

    def uv_maps(value):
        """Every UV map a material reads, at any depth, extensions included."""
        if isinstance(value, list):
            return set().union(*map(uv_maps, value))
        if not isinstance(value, dict):
            return set()
        own = {value.get("texCoord", 0)} if "index" in value else set()
        return own.union(*map(uv_maps, value.values()))

    needed = [uv_maps(material) for material in document.get("materials", [])]
    names = {
        mesh.get("name", "A part")
        for mesh in document.get("meshes", [])
        for primitive in mesh["primitives"]
        if "material" in primitive
        and any(f"TEXCOORD_{uv}" not in primitive["attributes"] for uv in needed[primitive["material"]])
    }
    return [
        f"{name} has a texture but no UV map, so it does not show on the web" for name in sorted(names)
    ]


def surface(rng, count=60000):
    """World-space vertices, and points spread evenly over the surface."""
    depsgraph = bpy.context.evaluated_depsgraph_get()
    corners, parts, triangles = [], 0, 0
    for obj in bpy.context.scene.objects:
        if obj.type != "MESH":
            continue
        evaluated = obj.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        mesh.calc_loop_triangles()
        if len(mesh.loop_triangles):
            co = np.empty(len(mesh.vertices) * 3)
            mesh.vertices.foreach_get("co", co)
            world = np.array(obj.matrix_world)
            co = co.reshape(-1, 3) @ world[:3, :3].T + world[:3, 3]
            index = np.empty(len(mesh.loop_triangles) * 3, dtype=np.int64)
            mesh.loop_triangles.foreach_get("vertices", index)
            corners.append(co[index.reshape(-1, 3)])
            parts += 1
            triangles += len(mesh.loop_triangles)
        evaluated.to_mesh_clear()
    if not corners:
        raise RuntimeError("The GLB has no mesh")
    tri = np.concatenate(corners)
    if not np.isfinite(tri).all():
        raise RuntimeError("The GLB has broken coordinates")
    area = np.linalg.norm(np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]), axis=1)
    if area.sum() <= 0:
        raise RuntimeError("The GLB has no surface")
    pick = tri[rng.choice(len(tri), count, p=area / area.sum())]
    u, v = rng.random((2, count, 1))
    flip = u + v > 1
    u, v = np.where(flip, 1 - u, u), np.where(flip, 1 - v, v)
    points = pick[:, 0] + u * (pick[:, 1] - pick[:, 0]) + v * (pick[:, 2] - pick[:, 0])
    return tri.reshape(-1, 3), points, parts, triangles


def read_photo(path):
    """The product's outline and brightness on a square grid, or None without a plain background."""
    image = bpy.data.images.load(path)
    width, height = image.size
    pixels = np.empty(width * height * image.channels, dtype=np.float32)
    image.pixels.foreach_get(pixels)
    pixels = pixels.reshape(height, width, image.channels)
    step = max(1, max(width, height) // 256)
    pixels = pixels[::step, ::step]
    border = np.concatenate([pixels[0], pixels[-1], pixels[:, 0], pixels[:, -1]])
    if image.channels == 4 and np.median(border[:, 3]) < 0.5:
        plain = pixels[..., 3] < 0.5
    else:
        plain = np.abs(pixels[..., :3] - np.median(border[:, :3], axis=0)).max(axis=2) < 0.06
    edge = np.concatenate([plain[0], plain[-1], plain[:, 0], plain[:, -1]])
    if edge.mean() < 0.9:
        return None
    # Background is only what connects to the border, so a pale product keeps its middle.
    outside = np.zeros_like(plain)
    outside[[0, -1]], outside[:, [0, -1]] = plain[[0, -1]], plain[:, [0, -1]]
    while True:
        grown = outside.copy()
        grown[1:] |= outside[:-1]
        grown[:-1] |= outside[1:]
        grown[:, 1:] |= outside[:, :-1]
        grown[:, :-1] |= outside[:, 1:]
        grown &= plain
        if (grown == outside).all():
            break
        outside = grown
    y, x = np.nonzero(~outside)
    if len(x) < 0.01 * outside.size:
        return None
    return on_grid(pixels, ~outside)


def rasterise(flat):
    """Centres a 2D shape and scales its longest side to the square."""
    low, high = flat.min(axis=0), flat.max(axis=0)
    scaled = (flat - (low + high) / 2) / max((high - low).max(), 1e-9)
    cell = np.clip(((scaled + 0.5) * (GRID - 1)).round().astype(int), 0, GRID - 1)
    grid = np.zeros((GRID, GRID), dtype=bool)
    grid[cell[:, 1], cell[:, 0]] = True
    return grid


def on_grid(pixels, inside):
    """Outline and brightness of the masked part of a picture, centred on the grid."""
    y, x = np.nonzero(inside)
    outline = rasterise(np.stack([x, y], axis=1).astype(float))
    side = max(np.ptp(x), np.ptp(y))
    steps = (np.arange(GRID) / (GRID - 1) - 0.5) * side
    rows = np.clip((y.min() + y.max()) / 2 + steps, 0, inside.shape[0] - 1).round().astype(int)
    columns = np.clip((x.min() + x.max()) / 2 + steps, 0, inside.shape[1] - 1).round().astype(int)
    return outline, pixels[np.ix_(rows, columns)][..., :3].mean(axis=2)


def project(points, azimuth, elevation, distance):
    a, e = math.radians(azimuth), math.radians(elevation)
    toward = np.array([math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)])
    right = np.array([math.cos(a), math.sin(a), 0.0])
    up = np.cross(toward, right)
    depth = distance - points @ toward
    return np.stack([points @ right, points @ up], axis=1) / depth[:, None]


def best_views(points, outline):
    """The best-fitting view from each quarter turn, without those that fit clearly worse."""

    def score(view):
        shape = rasterise(project(points, *view))
        return float((shape & outline).sum() / (shape | outline).sum())

    coarse = {
        (a, e, d): score((a, e, d))
        for a in range(0, 360, 10)
        for e in range(0, 51, 10)
        for d in (2.2, 4.0)
    }

    def refine(start):
        azimuth, elevation, distance = start
        views = [
            (azimuth + a, elevation + e, distance * d)
            for a in range(-8, 9, 2)
            for e in range(-6, 7, 3)
            for d in (0.85, 1.0, 1.25)
        ]
        view = max(views, key=score)
        return view, score(view)

    quarters = [[view for view in coarse if view[0] // 90 == turn] for turn in range(4)]
    found = [refine(max(views, key=coarse.get)) for views in quarters]
    top = max(value for _, value in found)
    return [item for item in found if item[1] > top - 0.12]


def shading_gap(photo, pixels):
    """How differently light and dark fall on the product, 0 is the same."""
    outline, light = photo
    inside = pixels[..., :3].min(axis=2) < 0.97
    shape, model_light = on_grid(pixels, inside)
    both = outline & shape
    a, b = light[both], model_light[both]
    return 1 - float(np.corrcoef(a, b)[0, 1])


def studio(size):
    scene = bpy.context.scene
    for obj in list(scene.objects):
        if obj.type in {"CAMERA", "LIGHT"}:
            bpy.data.objects.remove(obj)
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = True
    scene.render.use_persistent_data = True
    scene.render.resolution_x = scene.render.resolution_y = VIEW
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "Khronos PBR Neutral"
    scene.render.film_transparent = True
    preferences = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("METAL", "OPTIX", "CUDA", "HIP"):
        try:
            preferences.compute_device_type = kind
        except TypeError:
            continue
        preferences.get_devices()
        if any(device.type == kind for device in preferences.devices):
            for device in preferences.devices:
                device.use = device.type == kind
            scene.cycles.device = "GPU"
            break
    world = bpy.data.worlds.new("Studio")
    scene.world = world
    world.use_nodes = True
    background = world.node_tree.nodes["Background"]
    background.inputs[0].default_value = (1, 1, 1, 1)
    background.inputs[1].default_value = 0.5
    for spot, power in (
        ((-1.8, -2.0, 2.6), 75),
        ((2.4, -1.4, 1.4), 30),
        ((1.2, 2.2, 2.2), 55),
        ((-2.0, 1.5, 1.5), 25),
    ):
        light = bpy.data.lights.new("Light", "AREA")
        light.size = 1.8 * size
        light.energy = power * size * size
        lamp = bpy.data.objects.new("Light", light)
        lamp.location = Vector(spot) * size
        lamp.rotation_euler = (-lamp.location).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lamp)
    camera = bpy.data.cameras.new("Camera")
    camera.clip_start, camera.clip_end = size / 100, size * 100
    scene.camera = bpy.data.objects.new("Camera", camera)
    scene.collection.objects.link(scene.camera)


def render(path, points, size, azimuth, elevation, distance):
    """Renders one view on white and returns its pixels."""
    scene = bpy.context.scene
    a, e = math.radians(azimuth), math.radians(elevation)
    toward = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    scene.camera.location = toward * distance * size
    scene.camera.rotation_euler = toward.to_track_quat("Z", "Y").to_euler()
    reach = np.abs(project(points, azimuth, elevation, distance)).max()
    scene.camera.data.angle = 2 * math.atan(reach * 1.08)
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    image = bpy.data.images.load(path)
    pixels = np.empty(VIEW * VIEW * 4, dtype=np.float32)
    image.pixels.foreach_get(pixels)
    bpy.data.images.remove(image)
    pixels = pixels.reshape(VIEW, VIEW, 4)
    pixels[..., :3] = pixels[..., :3] * pixels[..., 3:] + (1 - pixels[..., 3:])
    pixels[..., 3] = 1
    save(path, pixels)
    return pixels


def save(path, pixels):
    height, width = pixels.shape[:2]
    image = bpy.data.images.new("out", width, height)
    image.pixels.foreach_set(pixels.ravel())
    image.filepath_raw = path
    image.file_format = "PNG"
    image.save()
    bpy.data.images.remove(image)


def main():
    args = parse_args()
    os.makedirs(args.out, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=args.glb)
    bpy.context.view_layer.update()
    vertices, points, parts, triangles = surface(np.random.default_rng(1))
    low, high = vertices.min(axis=0), vertices.max(axis=0)
    size = float((high - low).max())
    centre = (low + high) / 2
    unit = (points - centre) / size

    photo = read_photo(args.photo) if args.photo else None
    views = best_views(unit, photo[0]) if photo else [((45, 16, 3.6), None)]
    score = max(value for _, value in views) if photo else None
    with open(os.path.join(args.out, "check.json"), "w", encoding="utf-8") as file:
        json.dump(
            {
                "parts": parts,
                "triangles": triangles,
                "sizeCm": [round(float(side) * 100, 1) for side in high - low],
                "problems": file_problems(args.glb),
                "outline": None if score is None else round(score, 3),
            },
            file,
        )

    root = bpy.data.objects.new("Root", None)
    bpy.context.scene.collection.objects.link(root)
    for obj in list(bpy.context.scene.objects):
        if obj is not root and obj.parent is None:
            obj.parent = root
    root.location = -Vector(centre)
    studio(size)
    match = os.path.join(args.out, "match.png")
    shots = [render(match, unit, size, *view) for view, _ in views]
    if photo:
        # Front and back often share an outline, so light and dark have a say in which one it is.
        fits = [value - 0.2 * shading_gap(photo, shot) for (_, value), shot in zip(views, shots)]
        save(match, shots[fits.index(max(fits))])
    tiles = [
        render(os.path.join(args.out, "view.png"), unit, size, azimuth, 16, 3.6)
        for azimuth in range(0, 360, 45)
    ]
    os.remove(os.path.join(args.out, "view.png"))
    # Blender stores rows bottom up, so the first four views go on top.
    save(
        os.path.join(args.out, "views.png"),
        np.concatenate([np.concatenate(tiles[4:], axis=1), np.concatenate(tiles[:4], axis=1)]),
    )
    print(f"[check] {parts} parts, {triangles} triangles, outline {score}")


if __name__ == "__main__":
    main()
