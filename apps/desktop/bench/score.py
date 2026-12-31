"""Reopens a GLB in an empty scene and renders eight sides on white, in the same light for every model.

blender -b --python score.py -- <model.glb> <out dir> [<true shape.glb or .gltf>]

Writes sheet.jpg and score.json. With a true shape, the front is found by trying every 5 degrees of
turn, then the outlines are compared from eight sides, most of which the photo never showed.
"""

import json
import math
import os
import sys

import bpy
import numpy as np
from mathutils import Vector

ANGLES = range(0, 360, 45)
GRID = 96
VIEW = 480


def load(path):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)
    bpy.context.view_layer.update()


def mesh_data():
    """World-space vertices and triangles of everything visible."""
    depsgraph = bpy.context.evaluated_depsgraph_get()
    vertices, triangles, offset = [], [], 0
    for obj in bpy.data.objects:
        if obj.type != "MESH" or obj.hide_render:
            continue
        evaluated = obj.evaluated_get(depsgraph)
        mesh = evaluated.to_mesh()
        co = np.empty(len(mesh.vertices) * 3)
        mesh.vertices.foreach_get("co", co)
        world = np.array(obj.matrix_world)
        mesh.calc_loop_triangles()
        index = np.empty(len(mesh.loop_triangles) * 3, int)
        mesh.loop_triangles.foreach_get("vertices", index)
        vertices.append(co.reshape(-1, 3) @ world[:3, :3].T + world[:3, 3])
        triangles.append(index.reshape(-1, 3) + offset)
        offset += len(mesh.vertices)
        evaluated.to_mesh_clear()
    return np.vstack(vertices), np.vstack(triangles)


def normalise(co):
    low, high = co.min(0), co.max(0)
    return (co - [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2, low[2]]) / (high - low).max()


def outline(co, triangles, degrees):
    """Fills a grid with the model's shadow, seen level from one side."""
    turn = math.radians(degrees)
    x = (co[:, 0] * math.cos(turn) + co[:, 1] * math.sin(turn) + 0.75) / 1.5 * GRID
    y = co[:, 2] / 1.5 * GRID + 4
    corners = np.stack([x, y], 1)[triangles]
    a, b = corners[:, 1] - corners[:, 0], corners[:, 2] - corners[:, 0]
    area = np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0])
    steps = np.clip(np.ceil(np.sqrt(area) * 3).astype(int), 2, 140)
    grid = np.zeros((GRID, GRID), bool)
    for count in np.unique(steps):
        u, v = np.meshgrid(np.linspace(0, 1, count), np.linspace(0, 1, count))
        inside = u + v <= 1
        u, v = u[inside], v[inside]
        weights = np.stack([1 - u - v, u, v], 1)
        group = corners[steps == count]
        for start in range(0, len(group), 20000):
            points = np.einsum("pc,tcd->tpd", weights, group[start : start + 20000])
            cells = np.clip(points.astype(int), 0, GRID - 1)
            grid[cells[..., 1], cells[..., 0]] = True
    return grid


def overlap(a, b):
    return float((a & b).sum() / max((a | b).sum(), 1))


def outline_match(co, triangles, truth):
    def average(turn, angles):
        return np.mean([overlap(outline(co, triangles, a + turn), truth[a]) for a in angles])

    turn = max(range(0, 360, 5), key=lambda t: average(t, (0, 45, 90)))
    return round(float(average(turn, ANGLES)), 3)


def set_up_studio(co):
    low, high = co.min(0), co.max(0)
    scale = 1 / (high - low).max()
    root = bpy.data.objects.new("root", None)
    scene = bpy.context.scene
    scene.collection.objects.link(root)
    for obj in list(bpy.data.objects):
        if obj.type in ("CAMERA", "LIGHT"):
            bpy.data.objects.remove(obj)
        elif obj is not root and obj.parent is None:
            obj.parent = root
    root.scale = (scale,) * 3
    middle = (low + high) / 2
    root.location = (-middle[0] * scale, -middle[1] * scale, -low[2] * scale)
    centre = Vector((0, 0, (high[2] - low[2]) * scale / 2))

    for location, power in (
        ((-1.8, -2, 2.6), 75),
        ((2.4, -1.4, 1.4), 30),
        ((1.2, 2.2, 2.2), 55),
        ((-2, 1.5, 1.5), 25),
    ):
        data = bpy.data.lights.new("light", "AREA")
        data.size, data.energy = 1.8, power
        light = bpy.data.objects.new("light", data)
        light.location = location
        light.rotation_euler = (centre - light.location).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(light)
    scene.world = bpy.data.worlds.new("world")
    scene.world.use_nodes = True
    background = scene.world.node_tree.nodes["Background"]
    background.inputs[0].default_value = (1, 1, 1, 1)
    background.inputs[1].default_value = 0.5

    camera = bpy.data.objects.new("camera", bpy.data.cameras.new("camera"))
    camera.data.lens = 70
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = True
    if sys.platform == "darwin":
        preferences = bpy.context.preferences.addons["cycles"].preferences
        preferences.compute_device_type = "METAL"
        preferences.get_devices()
        scene.cycles.device = "GPU"
    scene.render.use_persistent_data = True
    scene.render.film_transparent = True
    scene.render.resolution_x = scene.render.resolution_y = VIEW
    scene.view_settings.view_transform = "Khronos PBR Neutral"
    return camera, centre


def pixels(path):
    image = bpy.data.images.load(path)
    data = np.empty(VIEW * VIEW * 4, np.float32)
    image.pixels.foreach_get(data)
    bpy.data.images.remove(image)
    data = data.reshape(VIEW, VIEW, 4)
    alpha = data[..., 3:]
    data[..., :3] = data[..., :3] * alpha + 1 - alpha
    data[..., 3] = 1
    return data


def render_sheet(co, out):
    camera, centre = set_up_studio(co)
    lift = math.radians(16)
    views = []
    for degrees in ANGLES:
        turn = math.radians(degrees)
        direction = Vector(
            (math.sin(turn) * math.cos(lift), -math.cos(turn) * math.cos(lift), math.sin(lift))
        )
        camera.location = centre + direction * 3.6
        camera.rotation_euler = (centre - camera.location).to_track_quat("-Z", "Y").to_euler()
        path = os.path.join(out, f"side-{degrees:03d}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        views.append(pixels(path))
    # Blender stores images bottom row first.
    tiles = np.concatenate([np.concatenate(views[4:], 1), np.concatenate(views[:4], 1)], 0)
    sheet = bpy.data.images.new("sheet", VIEW * 4, VIEW * 2)
    sheet.pixels.foreach_set(tiles.ravel())
    sheet.file_format = "JPEG"
    sheet.save(filepath=os.path.join(out, "sheet.jpg"), quality=92)


def main():
    model, out, *truth_path = sys.argv[sys.argv.index("--") + 1 :]
    truth = None
    if truth_path:
        load(truth_path[0])
        co, triangles = mesh_data()
        co = normalise(co)
        truth = {angle: outline(co, triangles, angle) for angle in ANGLES}
    load(model)
    co, triangles = mesh_data()
    result = {
        "parts": sum(obj.type == "MESH" for obj in bpy.data.objects),
        "triangles": len(triangles),
        "megabytes": round(os.path.getsize(model) / 1e6, 1),
    }
    if truth:
        result["outline"] = outline_match(normalise(co), triangles, truth)
    with open(os.path.join(out, "score.json"), "w") as file:
        json.dump(result, file)
    render_sheet(co, out)


main()
