import bpy,sys,os,math,time
from mathutils import Vector
src,png=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.obj_import(filepath=src)
o=[x for x in bpy.data.objects if x.type=='MESH'][0]
o.data.calc_loop_triangles()
print('REOPEN',src.split('/')[-2],'tris',len(o.data.loop_triangles),'dims',[round(x,4) for x in o.dimensions],'rotX',round(math.degrees(o.rotation_euler.x),1),'mats',[m.name if m else None for m in o.data.materials],'imgs',[(i.name,tuple(i.size),i.has_data,i.filepath) for i in bpy.data.images])
s=bpy.context.scene
bpy.ops.mesh.primitive_plane_add(size=20); f=bpy.context.object
fm=bpy.data.materials.new('floor'); fm.use_nodes=True; fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.12,.12,.13,1); f.data.materials.append(fm)
bpy.context.view_layer.update()
zs=[(o.matrix_world@v.co).z for v in o.data.vertices]; f.location.z=min(zs)
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.35,.37,1); w.node_tree.nodes['Background'].inputs[1].default_value=.5
l=bpy.data.lights.new('k','AREA'); l.energy=18; l.size=.8; lo=bpy.data.objects.new('k',l); s.collection.objects.link(lo); lo.location=(.9,-.9,1.1)
c=bpy.data.cameras.new('c'); c.lens=70; co=bpy.data.objects.new('c',c); s.collection.objects.link(co); co.location=(.75,-1.05,.62); s.camera=co
t=Vector((0,0,(min(zs)+max(zs))/2))
for x in (lo,co): x.rotation_euler=(t-x.location).to_track_quat('-Z','Y').to_euler()
s.render.engine='CYCLES'; s.cycles.samples=48; s.cycles.use_denoising=True
s.render.resolution_x=s.render.resolution_y=640; s.render.filepath=png
a=time.time(); bpy.ops.render.render(write_still=True); print('RENDER s',round(time.time()-a,1))
