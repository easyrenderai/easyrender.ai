# A side table made of 6 boxes in centimetre-true metres: line drawings (front, three-quarter) and a GLB
import bpy,sys,math,os
from mathutils import Vector
out=sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
w=bpy.data.materials.new('white');n=w.node_tree or (setattr(w,'use_nodes',True) or w.node_tree);n.nodes.clear();e=n.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(1,1,1,1);m=n.nodes.new('ShaderNodeOutputMaterial');n.links.new(e.outputs[0],m.inputs[0])
def box(name,size,loc):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=name; o.scale=size
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(w); return o
W,D,H=.50,.40,.55; t=.03; l=.04
box('top',(W,D,t),(0,0,H-t/2)); box('shelf',(W-.10,D-.10,.02),(0,0,.17))
for x in(-1,1):
    for y in(-1,1): box('leg',(l,l,H-t),(x*(W/2-l/2-.01),y*(D/2-l/2-.01),(H-t)/2))
bpy.ops.export_scene.gltf(filepath=out+'/side-table.glb',export_format='GLB',export_materials='NONE')
print('GLB',os.path.getsize(out+'/side-table.glb'),'tris',sum(len(o.data.polygons)*2 for o in s.objects if o.type=='MESH'),'objects',len([o for o in s.objects if o.type=='MESH']))
wd=bpy.data.worlds.new('w');s.world=wd;wd.use_nodes=True;wd.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1)
s.view_settings.view_transform='Standard';s.render.engine='CYCLES';s.cycles.samples=8;s.render.resolution_x=1200;s.render.resolution_y=1200;s.render.use_freestyle=True
ls=bpy.context.view_layer.freestyle_settings;L=ls.linesets[0] if ls.linesets else ls.linesets.new('l');L.select_border=False
if L.linestyle is None:L.linestyle=bpy.data.linestyles.new('ls')
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);s.collection.objects.link(co);s.camera=co;c=Vector((0,0,H/2))
for v,d,th in(('front',Vector((0,-1,0)),4),('quarter',Vector((.72,-1,.5)),4),('quarter-thick',Vector((.72,-1,.5)),12)):
    L.linestyle.thickness=th; cam.type='ORTHO' if v=='front' else 'PERSP';cam.ortho_scale=.75;cam.lens=60
    d=d.normalized();co.location=c+d*1.7;co.rotation_euler=(c-co.location).to_track_quat('-Z','Y').to_euler();s.render.filepath=f'{out}/side-{v}.png';bpy.ops.render.render(write_still=True)
