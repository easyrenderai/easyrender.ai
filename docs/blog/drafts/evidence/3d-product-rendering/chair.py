import bpy, math, time, sys, json
from mathutils import Vector
OUT='renders/'
GLB='apps/web/public/showcase/swivel-chair.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=GLB)
ms=[o for o in bpy.data.objects if o.type=='MESH']
def bb():
    bpy.context.view_layer.update()
    p=[o.matrix_world@Vector(c) for o in ms for c in o.bound_box]
    return Vector([min(v[i] for v in p) for i in range(3)]),Vector([max(v[i] for v in p) for i in range(3)])
lo,hi=bb(); size=hi-lo; H=size.z
print('BBOX',tuple(lo),tuple(hi),'tris',sum(len(o.data.loop_triangles) or (o.data.calc_loop_triangles() or len(o.data.loop_triangles)) for o in ms),'mats',[m.name for o in ms for m in o.data.materials],'imgs',[(i.name,tuple(i.size)) for i in bpy.data.images])
roots=[o for o in bpy.data.objects if o.parent is None]
for r in roots: r.location.z-=lo.z
lo,hi=bb(); c=(lo+hi)/2; S=max(size)
sc=bpy.context.scene
sc.render.engine='CYCLES'
pr=bpy.context.preferences.addons['cycles'].preferences
pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type=='METAL')
sc.cycles.device='GPU'
print('DEV',[(d.name,d.type,d.use) for d in pr.devices])
sc.render.resolution_x=1600; sc.render.resolution_y=1200; sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX'
sc.cycles.use_adaptive_sampling=False
sc.cycles.max_bounces=12
print('DEFAULTS bounces',sc.cycles.max_bounces,'view',sc.view_settings.view_transform)
# sweep: floor + curved wall
def mat(name,v,r):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(v,v,v,1); b.inputs['Roughness'].default_value=r; return m
def sweep(m):
    az=math.radians(AZ); back=Vector((-math.sin(az),math.cos(az),0)); side=Vector((back.y,-back.x,0))
    prof=[(-8,0)]+[(3+1.5*math.sin(t*math.pi/2/16),1.5-1.5*math.cos(t*math.pi/2/16)) for t in range(17)]+[(4.5,9)]
    vs=[];fs=[]
    for d,z in prof:
        for s in(-12,12):
            p=Vector((c.x,c.y,0))+back*d*S+side*s*S; vs.append((p.x,p.y,z*S))
    for i in range(len(prof)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('sweep'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('sweep',me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    return o
AZ=38  # camera azimuth from front toward the chair's left/right side
cam=bpy.data.cameras.new('cam'); cam.lens=85; co=bpy.data.objects.new('cam',cam); sc.collection.objects.link(co); sc.camera=co
def aim(o,t): o.rotation_euler=(t-o.location).to_track_quat('-Z','Y').to_euler()
az=math.radians(AZ); el=math.radians(8); D=4.3*S
tgt=Vector((c.x,c.y,H*0.47))
co.location=tgt+Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)))*D; aim(co,tgt)
sw=sweep(mat('paper',0.8,0.9))
def area(n,ang,elv,dist,sz,p):
    l=bpy.data.lights.new(n,'AREA'); l.shape='SQUARE'; l.size=sz*S; l.energy=p*S*S; o=bpy.data.objects.new(n,l); sc.collection.objects.link(o)
    a=math.radians(AZ+ang); e=math.radians(elv)
    o.location=tgt+Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))*dist*S; aim(o,tgt); return o
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
def setup(n):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    if n=='soft':
        bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=0.8
        area('key',-45,45,2.5,2.0,190); area('fill',60,25,3,2.5,80)
        sw.data.materials[0]=bpy.data.materials['paper']
    else:
        bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=0.02
        area('key',-28,40,2.5,0.35,110); area('rim',150,40,2.5,0.6,130)
        if 'dark' not in bpy.data.materials: mat('dark',0.06,0.7)
        sw.data.materials[0]=bpy.data.materials['dark']
def go(name,samples,dn,eng='CYCLES',dev='GPU'):
    sc.render.engine=eng
    if eng=='CYCLES':
        sc.cycles.device=dev; sc.cycles.samples=samples; sc.cycles.use_denoising=dn
        if dn: sc.cycles.denoiser='OPENIMAGEDENOISE'
    else: sc.eevee.taa_render_samples=samples
    sc.render.filepath=OUT+name+'.png'; t=time.time(); bpy.ops.render.render(write_still=True); print('RENDER',name,eng,dev if eng=='CYCLES' else '',samples,'denoise',dn,'%.2f s'%(time.time()-t),flush=True)
def lowkey():
    setup('hard')
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    bg.inputs[1].default_value=0.06
    area('key',-30,42,2.5,1.0,115); area('fill',55,20,3,2.0,22); area('rim',150,40,2.5,0.8,130)
args=sys.argv[sys.argv.index('--')+1:]
exec(open(args[0]).read())
bpy.ops.wm.save_as_mainfile(filepath=OUT+'chair.blend')
