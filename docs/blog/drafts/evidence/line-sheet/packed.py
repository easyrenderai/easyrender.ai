# The side table at its own proportions (uniform scale, 45 cm wide) beside its closed carton, 52 x 52 x 18 cm.
# blender -b --factory-startup -P docs/blog/drafts/evidence/line-sheet/packed.py -- <out.png> 1600 400
import bpy, math, sys, os
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; OUT,W,SMP=a[0],int(a[1]),int(a[2])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)),*['..']*5,'apps/web/public/showcase/coffee-table.glb'))
sc=bpy.context.scene; ms=[o for o in bpy.data.objects if o.type=='MESH']
bpy.ops.object.select_all(action='DESELECT')
for o in ms: o.select_set(True); bpy.context.view_layer.objects.active=o
bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
t=ms[0]; co=[v.co for v in t.data.vertices]; lo=[min(c[i] for c in co) for i in range(3)]; hi=[max(c[i] for c in co) for i in range(3)]
k=.45/max(hi[0]-lo[0],hi[1]-lo[1]); mid=[(lo[i]+hi[i])/2 for i in range(3)]
for v in t.data.vertices: v.co=Vector((v.co.x-mid[0],v.co.y-mid[1],v.co.z-lo[2]))*k
for n in t.active_material.node_tree.nodes:  # wood is not metal; the colour texture stays as it is
    if n.type=='BSDF_PRINCIPLED':
        for key,val in (('Metallic',0),('Roughness',.65)):
            for l in list(n.inputs[key].links): t.active_material.node_tree.links.remove(l)
            n.inputs[key].default_value=val
        n.inputs['Specular IOR Level'].default_value=.2  # matt oil: less white sheen over the wood
t.rotation_mode='XYZ'; t.rotation_euler=(0,0,math.radians(-296)); t.location=(-.355,.03,0)
def mat(name,col,r,spec=.3):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=r; b.inputs['Specular IOR Level'].default_value=spec; return m
kr=mat('kraft',(.40,.25,.135),.88,.15); nt=kr.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links.new
tc=nt.nodes.new('ShaderNodeTexCoord')
def noise(scale,det,sx=(1,1,1)):
    mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=sx; L(tc.outputs['Object'],mp.inputs[0]); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=det; L(mp.outputs[0],n.inputs['Vector']); return n
n1=noise(5,4); n2=noise(420,3,(1,.35,1)); wv=nt.nodes.new('ShaderNodeTexWave'); wv.bands_direction='X'; wv.inputs['Scale'].default_value=48; L(tc.outputs['Object'],wv.inputs['Vector'])
def M(op,x,y):
    n=nt.nodes.new('ShaderNodeMath'); n.operation=op
    for i,v in enumerate((x,y)):
        if isinstance(v,(int,float)): n.inputs[i].default_value=v
        else: L(v,n.inputs[i])
    return n.outputs[0]
f=M('ADD',M('ADD',M('MULTIPLY',n1.outputs['Fac'],.55),M('MULTIPLY',n2.outputs['Fac'],.40)),M('MULTIPLY',wv.outputs['Fac'],.05))
cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.25; cr.color_ramp.elements[0].color=(.33,.195,.10,1); cr.color_ramp.elements[1].position=.75; cr.color_ramp.elements[1].color=(.50,.325,.185,1); L(f,cr.inputs[0]); L(cr.outputs[0],b.inputs['Base Color'])
bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.0012; L(M('ADD',wv.outputs['Fac'],M('MULTIPLY',n2.outputs['Fac'],.5)),bp.inputs['Height']); L(bp.outputs[0],b.inputs['Normal'])
tape=mat('tape',(.27,.15,.07),.33,.5)
BX=.375; ROT=math.radians(-27)
em=bpy.data.objects.new('box',None); sc.collection.objects.link(em)
def box(name,cx,cy,cz,x,y,z,m,bev=.004,seg=4,sub=0):
    me=bpy.data.meshes.new(name); X,Y,Z=x/2,y/2,z/2
    vs=[(sx*X,sy*Y,sz*Z) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    me.from_pydata(vs,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.location=(cx,cy,cz); o.parent=em; me.materials.append(m)
    if bev: md=o.modifiers.new('b','BEVEL'); md.limit_method='NONE'; md.width=bev; md.segments=seg
    for p in me.polygons: p.use_smooth=bool(bev)
    if bev: o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
w,d,h=.52,.52,.18; T=.004
box('body',0,0,(h-T)/2,w,d,h-T,kr,.0045)
g=.0022
for s in(-1,1): box('flap%d'%s,0,s*(d/4+g/4),h-T/2-.0002,w-.0015,d/2-g,T+.0006,kr,.0016,3)
tw=.05
box('tape',0,0,h+.00035,w+.0010,tw,.0005,tape,0)
for s in(-1,1): box('tapeside%d'%s,s*(w/2+.0003),0,h-.0335+.0003,.0005,tw,.0683,tape,0)
# manufacturer's joint down one corner, and the folded seams under the tape
em.location=(BX,-.02,0); em.rotation_euler=(0,0,ROT)
# stage
S=1.25
def sweep():
    pm=mat('paper',(.80,.80,.788),.95,.1); prof=[(-9,0)]+[(3.2+2.5*math.sin(q*math.pi/2/24),2.5-2.5*math.cos(q*math.pi/2/24)) for q in range(25)]+[(5.7,14)]
    vs=[(s*14*S,dd*S,z*S) for dd,z in prof for s in(-1,1)]; me=bpy.data.meshes.new('s'); me.from_pydata(vs,[],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(prof)-1)]); o=bpy.data.objects.new('s',me); sc.collection.objects.link(o); me.materials.append(pm)
    for p in me.polygons: p.use_smooth=True
sweep()
def aim(o,q): o.rotation_euler=(q-o.location).to_track_quat('-Z','Y').to_euler()
el=math.radians(6); tg=Vector((.03,0,.19)); cam=bpy.data.cameras.new('c'); cam.lens=85; c=bpy.data.objects.new('c',cam); sc.collection.objects.link(c); sc.camera=c; c.location=tg+Vector((0,-math.cos(el),math.sin(el)))*3.62; aim(c,tg)
def area(ang,elv,dist,sz,p):
    l=bpy.data.lights.new('l','AREA'); l.shape='DISK'; l.size=sz*S; l.energy=p*S*S; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); A=math.radians(ang); e=math.radians(elv); q=Vector((0,0,.2)); o.location=q+Vector((math.sin(A)*math.cos(e),-math.cos(A)*math.cos(e),math.sin(e)))*dist*S; aim(o,q)
area(-52,50,3.2,1.7,70); area(65,30,3.6,3.2,20); area(180,60,3.4,2.2,14)
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; bg=wd.node_tree.nodes['Background']; bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=.62
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for x in pr.devices: x.use=(x.type=='METAL')
sc.cycles.device='GPU'; sc.cycles.samples=SMP; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'
sc.view_settings.view_transform='Standard'; sc.view_settings.exposure=.02
sc.render.resolution_x=W; sc.render.resolution_y=W*9//16; sc.render.filepath=OUT; bpy.ops.render.render(write_still=True)
from bpy_extras.object_utils import world_to_camera_view as wv_
bpy.context.view_layer.update(); p=[t.matrix_world@v.co for v in t.data.vertices]; print('TABLE height',round(max(v.z for v in p),4),'scale',tuple(t.scale),'uniform factor',round(k,4))
