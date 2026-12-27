import bpy,sys
p=sys.argv[-1]
for sc in (1.0,0.01):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.wm.obj_import(filepath=p,global_scale=sc)
    o=bpy.data.objects[0]; o.data.calc_loop_triangles(); print('UNITS scale',sc,'dims',[round(x,3) for x in o.dimensions],bpy.context.scene.unit_settings.length_unit,'faces',len(o.data.polygons),'tris',len(o.data.loop_triangles),[tuple(round(c,2) for c in m.diffuse_color) for m in o.data.materials])
