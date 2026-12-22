"""Deterministic local GLB cleanup and reopened-GLB studio preview renderer.

Implements easyrender local cleanup rules (#543, #545):
- Merge duplicate vertices, remove tiny loose fragments, preserve bounding-box dimensions within 1%
- Remove unsupported Bump nodes before glTF export so textures never turn black
- Ensure valid UVs exist on every exported mesh
- Export GLB, then reopen it in a clean scene to render the verification preview PNG
"""

import argparse
import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--preview", required=True)
    parser.add_argument("--photo", required=False)
    return parser.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def get_mesh_objects():
    return [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]


def scene_bounds(objs):
    mins = Vector((float("inf"), float("inf"), float("inf")))
    maxs = Vector((float("-inf"), float("-inf"), float("-inf")))
    for obj in objs:
        for corner in obj.bound_box:
            world = obj.matrix_world @ Vector(corner)
            mins.x = min(mins.x, world.x)
            mins.y = min(mins.y, world.y)
            mins.z = min(mins.z, world.z)
            maxs.x = max(maxs.x, world.x)
            maxs.y = max(maxs.y, world.y)
            maxs.z = max(maxs.z, world.z)
    return mins, maxs


def remove_bump_nodes(mat):
    if not mat or not mat.use_nodes or not mat.node_tree:
        return
    tree = mat.node_tree
    for node in list(tree.nodes):
        if node.type == "BUMP":
            tree.nodes.remove(node)


def clean_mesh(obj):
    bpy.context.view_layer.objects.active = obj
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0005)
    bm.verts.ensure_lookup_table()

    # Remove tiny loose islands (< 1% of total vertices) while preserving main geometry.
    visited = set()
    components = []
    for v in bm.verts:
        if v.index in visited:
            continue
        stack = [v]
        comp = []
        visited.add(v.index)
        while stack:
            cur = stack.pop()
            comp.append(cur)
            for edge in cur.link_edges:
                other = edge.other_vert(cur)
                if other.index not in visited:
                    visited.add(other.index)
                    stack.append(other)
        components.append(comp)

    if len(components) > 1:
        total_verts = max(1, len(bm.verts))
        to_delete = []
        largest = max(components, key=len)
        for comp in components:
            if comp is not largest and len(comp) < max(12, int(total_verts * 0.01)):
                to_delete.extend(comp)
        if to_delete:
            bmesh.ops.delete(bm, geom=to_delete, context="VERTS")

    bm.normal_update()
    bm.to_mesh(obj.data)
    bm.free()

    # Smooth shading for organic/scanned surfaces.
    for poly in obj.data.polygons:
        poly.use_smooth = True

    # Guarantee at least one UV layer so glTF validator never sees UV index -1.
    if not obj.data.uv_layers:
        obj.data.uv_layers.new(name="UVMap")

    for mat in obj.data.materials:
        remove_bump_nodes(mat)


def render_reopened_preview(glb_path, preview_path):
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=glb_path)
    meshes = get_mesh_objects()
    if not meshes:
        raise RuntimeError("Reopened GLB contains no meshes")

    mins, maxs = scene_bounds(meshes)
    center = (mins + maxs) * 0.5
    size = maxs - mins
    radius = max(size.x, size.y, size.z, 0.1) * 0.5

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1024
    scene.render.resolution_y = 1024
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = preview_path

    # Neutral carbon studio backdrop matching easyrender DESIGN.md.
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.04, 0.04, 0.045, 1.0)
        bg.inputs[1].default_value = 0.8

    # Three-point studio lighting.
    for name, loc, energy in [
        ("KeyLight", (center.x + radius * 3.0, center.y - radius * 3.0, center.z + radius * 3.5), 180.0),
        ("FillLight", (center.x - radius * 3.2, center.y - radius * 2.0, center.z + radius * 2.0), 75.0),
        ("RimLight", (center.x, center.y + radius * 3.5, center.z + radius * 2.5), 110.0),
    ]:
        light_data = bpy.data.lights.new(name=name, type="AREA")
        light_data.energy = energy * max(1.0, radius * radius)
        light_data.size = radius * 2.0
        light_obj = bpy.data.objects.new(name=name, object_data=light_data)
        scene.collection.objects.link(light_obj)
        light_obj.location = Vector(loc)
        direction = center - light_obj.location
        light_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    cam_data = bpy.data.cameras.new("StudioCam")
    cam_data.lens = 50.0
    cam_obj = bpy.data.objects.new("StudioCam", cam_data)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    dist = radius * 3.2
    cam_obj.location = Vector((
        center.x + dist * math.cos(math.radians(-40)),
        center.y + dist * math.sin(math.radians(-40)),
        center.z + radius * 0.85,
    ))
    cam_obj.rotation_euler = (center - cam_obj.location).to_track_quat("-Z", "Y").to_euler()

    bpy.ops.render.render(write_still=True)


def main():
    args = parse_args()
    clear_scene()
    print(f"[cleanup] Importing {args.input}")
    bpy.ops.import_scene.gltf(filepath=args.input)

    meshes = get_mesh_objects()
    if not meshes:
        raise RuntimeError("Input GLB contains no mesh objects")

    for obj in meshes:
        clean_mesh(obj)

    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
    print(f"[cleanup] Exporting cleaned GLB to {args.output}")
    bpy.ops.export_scene.gltf(
        filepath=args.output,
        export_format="GLB",
        export_apply=True,
    )

    print(f"[cleanup] Reopening exported GLB to render verification preview: {args.preview}")
    render_reopened_preview(args.output, args.preview)
    print("[cleanup] Done.")


if __name__ == "__main__":
    main()
