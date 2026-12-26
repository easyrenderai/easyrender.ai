# The four showcase GLBs, mesh and colour texture unchanged, same camera height, light and background.
# From the repo root, for each piece (then: cwebp -q 92 -sharp_yuv -m 6 out.png -o docs/blog/drafts/evidence/line-sheet/photo-<piece>.webp):
#   blender -b --factory-startup -P docs/blog/drafts/evidence/line-sheet/objects.py -- <glb> <out.png> <azimuth> 1080 400 6 <zoom> .03
#   side-table: coffee-table.glb 290 1.0 | dining-table: table.glb 57 .96 | vase: clay-vase.glb 118 1.0 | chair: swivel-chair.glb -38 1.0
import bpy, math, sys
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; GLB,OUT,AZ,W,SMP=a[0],a[1],float(a[2]),int(a[3]),int(a[4]); EL=float(a[5]) if len(a)>5 else 6; ZOOM=float(a[6])
ASP=.54
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=GLB)
sc=bpy.context.scene; ms=[o for o in bpy.data.objects if o.type=='MESH']
def bb():
    bpy.context.view_layer.update(); p=[o.matrix_world@Vector(c) for o in ms for c in o.bound_box]
    return Vector([min(v[i] for v in p) for i in range(3)]),Vector([max(v[i] for v in p) for i in range(3)])
lo,hi=bb(); print('BBOX',[round(x,3) for x in hi-lo])
# Wood is not metal: unlink the metallic and roughness inputs and set them by hand. The colour texture
# is left as the model has it.
if GLB.split('/')[-1] in ('coffee-table.glb','table.glb'):
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        for n in m.node_tree.nodes:
            if n.type=='BSDF_PRINCIPLED':
                for k,v in (('Metallic',0),('Roughness',.65)):
                    for l in list(n.inputs[k].links): m.node_tree.links.remove(l)
                    n.inputs[k].default_value=v
                n.inputs['Specular IOR Level'].default_value=.2  # matt oil: less white sheen over the wood
for r in [o for o in bpy.data.objects if o.parent is None]: r.location.z-=lo.z; r.location.x-=(lo.x+hi.x)/2; r.location.y-=(lo.y+hi.y)/2
lo,hi=bb(); H=hi.z
az=math.radians(AZ); el=math.radians(EL)
dirv=Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)))
# frame: fit the projected size of the object
right=Vector((math.cos(az),math.sin(az),0)); up=dirv.cross(right)
pts=[o.matrix_world@v.co for o in ms for v in o.data.vertices]
xs=[p.dot(right) for p in pts]; ys=[p.dot(up) for p in pts]; cx=(min(xs)+max(xs))/2; cy=(min(ys)+max(ys))/2
S=max((max(xs)-min(xs))/1.0,(max(ys)-min(ys))/ASP)/ZOOM
tg=right*cx+up*cy
cam=bpy.data.cameras.new('c'); cam.lens=100; cam.sensor_width=36; co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
D=S*1.22*100/36; co.location=tg+dirv*D
def aim(o,t): o.rotation_euler=(t-o.location).to_track_quat('-Z','Y').to_euler()
aim(co,tg); cam.shift_y=-.012
def mat(v,r):
    m=bpy.data.materials.new('paper'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(v,v,v*.985,1); b.inputs['Roughness'].default_value=r; b.inputs['Specular IOR Level'].default_value=.1; return m
back=Vector((-math.sin(az),math.cos(az),0)); prof=[(-9,0)]+[(3.2+2.5*math.sin(t*math.pi/2/24),2.5-2.5*math.cos(t*math.pi/2/24)) for t in range(25)]+[(5.7,14)]
vs=[];fs=[]
for d,z in prof:
    for s in(-14,14): p=back*d*S+right*s*S; vs.append((p.x,p.y,z*S))
for i in range(len(prof)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
me=bpy.data.meshes.new('sweep'); me.from_pydata(vs,[],fs); sw=bpy.data.objects.new('sweep',me); sc.collection.objects.link(sw); me.materials.append(mat(.80,.95))
for p in me.polygons: p.use_smooth=True
def area(ang,elv,dist,sz,p):
    l=bpy.data.lights.new('l','AREA'); l.shape='DISK'; l.size=sz*S; l.energy=p*S*S; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o)
    A=az+math.radians(ang); e=math.radians(elv); c=Vector((0,0,H*.45)); o.location=c+Vector((math.sin(A)*math.cos(e),-math.cos(A)*math.cos(e),math.sin(e)))*dist*S; aim(o,c)
area(-52,50,3.2,2.4,66); area(65,30,3.6,3.2,24); area(180,60,3.4,2.2,14)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=.60
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type=='METAL')
sc.cycles.device='GPU'; sc.cycles.samples=SMP; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=8
sc.view_settings.view_transform='Standard'; sc.view_settings.exposure=float(a[7]) if len(a)>7 else 0
sc.render.resolution_x=W; sc.render.resolution_y=round(W*ASP); sc.render.filepath=OUT; bpy.ops.render.render(write_still=True)
