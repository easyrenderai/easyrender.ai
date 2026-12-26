import bpy,sys,os
f=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=f)
lo=[9e9]*3;hi=[-9e9]*3;t=0;n=0
for o in bpy.data.objects:
    if o.type!='MESH':continue
    n+=1;m=o.data;m.calc_loop_triangles();t+=len(m.loop_triangles)
    for v in m.vertices:
        w=o.matrix_world@v.co
        for k in range(3):lo[k]=min(lo[k],w[k]);hi[k]=max(hi[k],w[k])
    d=[ (o.matrix_world@v.co) for v in m.vertices]
    print('PART',o.name,[round(max(c[k] for c in d)-min(c[k] for c in d),4) for k in range(3)])
print('MEASURED tris',t,'meshes',n,'mats',len(bpy.data.materials),'imgs',len(bpy.data.images),'size',[round(hi[k]-lo[k],4) for k in range(3)],'minz',round(lo[2],5),'bytes',os.path.getsize(f))
