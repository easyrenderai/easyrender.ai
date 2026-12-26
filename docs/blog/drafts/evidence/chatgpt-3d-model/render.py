import bpy, sys, math
from mathutils import Vector
glb,out=sys.argv[sys.argv.index("--")+1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
s=bpy.context.scene
bpy.ops.mesh.primitive_plane_add(size=6); 
m=bpy.data.materials.new("f"); m.use_nodes=True; m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value=(.03,.03,.03,1); bpy.context.object.data.materials.append(m)
for loc,e in (((1.2,-1.2,1.6),40),((-1.4,.8,1.4),30)):
    bpy.ops.object.light_add(type="AREA",location=loc); l=bpy.context.object; l.data.energy=e; l.data.size=1; l.rotation_euler=(Vector((0,0,.25))-Vector(loc)).to_track_quat("-Z","Y").to_euler()
loc=Vector((.75,-1.0,.7)); bpy.ops.object.camera_add(location=loc); c=bpy.context.object; c.rotation_euler=(Vector((0,0,.22))-loc).to_track_quat("-Z","Y").to_euler(); s.camera=c
s.world=bpy.data.worlds.new("w"); s.render.engine="CYCLES"; s.cycles.samples=48; s.cycles.device="CPU"
s.render.resolution_x,s.render.resolution_y=960,720; s.render.filepath=out
bpy.ops.render.render(write_still=True)
