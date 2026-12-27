import bpy, math, os, sys
from mathutils import Vector

out = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)

SEAT_R, SEAT_T, HEIGHT = 0.16, 0.03, 0.45   # metres
LEG_R, TOP_AT, FOOT_AT = 0.014, 0.10, 0.17

wood = bpy.data.materials.new("Oak")
wood.use_nodes = True
bsdf = wood.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.55, 0.36, 0.20, 1)
bsdf.inputs["Roughness"].default_value = 0.55

bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=SEAT_R, depth=SEAT_T,
                                    location=(0, 0, HEIGHT - SEAT_T / 2))
seat = bpy.context.object
seat.name = "Seat"
bev = seat.modifiers.new("Bevel", "BEVEL")
bev.width, bev.segments = 0.006, 3

parts = [seat]
for i in range(3):
    a = math.radians(120 * i + 90)
    top = Vector((TOP_AT * math.cos(a), TOP_AT * math.sin(a), HEIGHT - SEAT_T / 2))
    foot = Vector((FOOT_AT * math.cos(a), FOOT_AT * math.sin(a), 0))
    d = top - foot
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=LEG_R * 0.8, radius2=LEG_R,
                                    depth=d.length, location=(top + foot) / 2)
    leg = bpy.context.object
    leg.name = f"Leg_{i + 1}"
    leg.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    parts.append(leg)

for o in parts:
    o.data.materials.append(wood)

bpy.context.view_layer.update()
low = min((o.matrix_world @ v.co).z for o in parts for v in o.data.vertices)
for o in parts:
    o.location.z -= low
bpy.context.view_layer.update()

bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_apply=True)

dg = bpy.context.evaluated_depsgraph_get()
tris = 0
lo, hi = [9e9] * 3, [-9e9] * 3
for o in parts:
    ev = o.evaluated_get(dg)
    m = ev.to_mesh()
    m.calc_loop_triangles()
    tris += len(m.loop_triangles)
    for v in m.vertices:
        w = o.matrix_world @ v.co
        for k in range(3):
            lo[k] = min(lo[k], w[k]); hi[k] = max(hi[k], w[k])
print("BLENDER", bpy.app.version_string)
print("TRIANGLES", tris)
print("SIZE_M", [round(hi[k] - lo[k], 3) for k in range(3)], "MIN_Z", round(lo[2], 4))
print("BYTES", os.path.getsize(out))
