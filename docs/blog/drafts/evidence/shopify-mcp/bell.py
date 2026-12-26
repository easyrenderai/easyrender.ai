# Hero: a brass counter bell on a turned wood base. Every part is a lathe mesh, no assets.
# From the repo root: blender -b --factory-startup -P docs/blog/drafts/evidence/shopify-mcp/bell.py -- <out.png> 1920 <samples>,
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv.
import bpy, math, sys
import numpy as np
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; OUT=a[0]; W=int(a[1]); SAMPLES=int(a[2])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
SEG=384          # mesh segments around
CELL=.079        # size of one wireframe cell on the clay half

def fillet(pts):
    """Polyline [(r,z,radius)] with every corner rounded by its radius."""
    o=[]
    for i,(r,z,q) in enumerate(pts):
        p=Vector((r,z))
        if q<=0 or i in(0,len(pts)-1): o.append(p); continue
        d0=Vector(pts[i-1][:2])-p; d1=Vector(pts[i+1][:2])-p; l0,l1=d0.length,d1.length; d0/=l0; d1/=l1
        half=d0.angle(d1)/2; cut=min(q/math.tan(half),l0*.49,l1*.49); A=p+d0*cut; B=p+d1*cut
        for k in range(11):
            t=k/10; o.append(A*(1-t)**2+p*2*t*(1-t)+B*t*t)
    return o
def dense(pts,step=.012):
    o=[pts[0]]
    for p,q in zip(pts,pts[1:]):
        n=max(1,math.ceil((q-p).length/step)); o+=[p.lerp(q,k/n) for k in range(1,n+1)]
    return o
parts={'L':[],'R':[]}
def lathe(name,prof,mat,around,z0=0,cell=CELL):
    """Revolve a profile (outside, top to bottom or bottom to top). Two halves, cut at x = 0."""
    P=dense(prof); n=len(P); L=[0]
    for p,q in zip(P,P[1:]): L.append(L[-1]+(q-p).length)
    nv=max(1,round(L[-1]/cell)); dv=L[-1]/nv
    for side in 'LR':
        st=math.pi/2 if side=='L' else -math.pi/2; h=SEG//2; V=[];F=[];UV=[];CS=[]
        for i,p in enumerate(P):
            for k in range(h+1):
                th=st+math.pi*k/h; V.append((p.x*math.cos(th),p.x*math.sin(th),p.y+z0))
        for i in range(n-1):
            for k in range(h):
                q=(i*(h+1)+k,i*(h+1)+k+1,(i+1)*(h+1)+k+1,(i+1)*(h+1)+k); F.append(q)
                u0=k/h*around/2; u1=(k+1)/h*around/2
                UV.append(((u0,L[i]/dv),(u1,L[i]/dv),(u1,L[i+1]/dv),(u0,L[i+1]/dv)))
                c0=2*math.pi*P[i].x/around; c1=2*math.pi*P[i+1].x/around; CS.append(((c0,dv),(c0,dv),(c1,dv),(c1,dv)))
        me=bpy.data.meshes.new(name+side); me.from_pydata(V,[],F)
        for nm,D in(('grid',UV),('cell',CS)):
            l=me.uv_layers.new(name=nm)
            for p,uv in zip(me.polygons,D):
                p.use_smooth=True
                for li,c in zip(p.loop_indices,uv): l.data[li].uv=c
        me.materials.append(mat if side=='L' else CLAY); o=bpy.data.objects.new(name+side,me); sc.collection.objects.link(o); parts[side].append(o)

class G:
    """Small helper to wire shader nodes."""
    def __init__(s,name):
        s.m=bpy.data.materials.new(name); s.m.use_nodes=True; s.t=s.m.node_tree; s.b=s.t.nodes['Principled BSDF']
    def n(s,t,**k):
        x=s.t.nodes.new(t)
        for i,v in k.items(): setattr(x,i,v)
        return x
    def l(s,o,i): s.t.links.new(o,i)
    def mth(s,op,*v):
        x=s.n('ShaderNodeMath',operation=op)
        for i,q in enumerate(v):
            if isinstance(q,(int,float)): x.inputs[i].default_value=q
            else: s.l(q,x.inputs[i])
        return x.outputs[0]
    def noise(s,vec,scale,detail=3,rough=.5):
        x=s.n('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=scale; x.inputs['Detail'].default_value=detail; x.inputs['Roughness'].default_value=rough; s.l(vec,x.inputs['Vector']); return x.outputs[0]
    def ramp(s,f,stops):
        x=s.n('ShaderNodeValToRGB'); s.l(f,x.inputs[0]); e=x.color_ramp.elements
        e[0].position,e[0].color=stops[0][0],(*stops[0][1],1); e[1].position,e[1].color=stops[-1][0],(*stops[-1][1],1)
        for p,c in stops[1:-1]: q=e.new(p); q.color=(*c,1)
        return x.outputs[0]
# brass: polished, with faint lathe marks around the axis and a little uneven polish
g=G('brass'); pos=g.n('ShaderNodeNewGeometry').outputs['Position']; b=g.b
b.inputs['Metallic'].default_value=1; b.inputs['Base Color'].default_value=(.80,.565,.215,1)
b.inputs['Specular Tint'].default_value=(1,.90,.68,1)
sm_=g.noise(pos,3.2,4); g.l(g.mth('ADD',.05,g.mth('MULTIPLY',sm_,.09)),b.inputs['Roughness'])
s=g.n('ShaderNodeSeparateXYZ'); g.l(pos,s.inputs[0]); c=g.n('ShaderNodeCombineXYZ')
g.l(g.mth('SQRT',g.mth('ADD',g.mth('MULTIPLY',s.outputs[0],s.outputs[0]),g.mth('MULTIPLY',s.outputs[1],s.outputs[1]))),c.inputs[0]); g.l(s.outputs[2],c.inputs[1])
bp=g.n('ShaderNodeBump'); bp.inputs['Strength'].default_value=.05; bp.inputs['Distance'].default_value=.002; g.l(g.noise(c.outputs[0],85,2),bp.inputs['Height']); g.l(bp.outputs[0],b.inputs['Normal'])
BRASS=g.m
# wood: dark walnut, grain running across the base
g=G('wood'); pos=g.n('ShaderNodeNewGeometry').outputs['Position']; b=g.b
mp=g.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,3.4,3.4); mp.inputs['Rotation'].default_value=(.1,.06,.42); g.l(pos,mp.inputs[0])
warp=g.noise(mp.outputs[0],1.5,3); rings=g.mth('SINE',g.mth('MULTIPLY',warp,46))
mp2=g.n('ShaderNodeMapping'); mp2.inputs['Scale'].default_value=(1.6,42,42); mp2.inputs['Rotation'].default_value=(.1,.06,.42); g.l(pos,mp2.inputs[0]); fib=g.noise(mp2.outputs[0],1.6,5,.65)
f=g.mth('ADD',g.mth('MULTIPLY',g.mth('ADD',g.mth('MULTIPLY',rings,.5),.5),.42),g.mth('MULTIPLY',fib,.62))
g.l(g.ramp(f,[(.22,(.022,.009,.0045)),(.48,(.066,.027,.012)),(.68,(.135,.058,.026)),(.90,(.21,.098,.045))]),b.inputs['Base Color'])
b.inputs['Roughness'].default_value=.38; b.inputs['Coat Weight'].default_value=.35; b.inputs['Coat Roughness'].default_value=.18
bp=g.n('ShaderNodeBump'); bp.inputs['Strength'].default_value=.22; bp.inputs['Distance'].default_value=.004; g.l(fib,bp.inputs['Height']); g.l(bp.outputs[0],b.inputs['Normal'])
WOOD=g.m
# clay with its own quad grid in white; the lines keep one width whatever the cell size
g=G('clay'); cl=g.b; cl.inputs['Base Color'].default_value=(.105,.107,.112,1); cl.inputs['Roughness'].default_value=.6
uv=g.n('ShaderNodeUVMap',uv_map='grid'); cs=g.n('ShaderNodeUVMap',uv_map='cell'); su=g.n('ShaderNodeSeparateXYZ'); sc_=g.n('ShaderNodeSeparateXYZ'); g.l(uv.outputs[0],su.inputs[0]); g.l(cs.outputs[0],sc_.inputs[0])
def line(i,w):
    d=g.mth('ABSOLUTE',g.mth('SUBTRACT',g.mth('FRACT',g.mth('ADD',su.outputs[i],.5)),.5)); return g.mth('LESS_THAN',g.mth('MULTIPLY',d,sc_.outputs[i]),w)
wh=g.n('ShaderNodeBsdfPrincipled'); wh.inputs['Base Color'].default_value=(.8,.8,.8,1); wh.inputs['Roughness'].default_value=.6; wh.inputs['Emission Color'].default_value=(1,1,1,1); wh.inputs['Emission Strength'].default_value=.12
mx=g.n('ShaderNodeMixShader'); g.l(g.mth('MAXIMUM',line(0,.0021),line(1,.0021)),mx.inputs[0]); g.l(cl.outputs[0],mx.inputs[1]); g.l(wh.outputs[0],mx.inputs[2]); g.l(mx.outputs[0],g.t.nodes['Material Output'].inputs[0])
CLAY=g.m

# --- the bell. Base first: a turned foot, a cove, a bead and a flat shoulder.
AR=80
lathe('base',fillet([(0,0,0),(1.20,0,.02),(1.27,.035,.03),(1.27,.125,.035),(1.215,.150,.012),(1.200,.185,.03),(1.225,.215,.02),(1.205,.262,.03),(1.10,.285,.03),(0,.285,0)]),WOOD,AR)
BT=.285
lathe('foot',fillet([(.80,0,0),(.80,.022,.01),(.70,.045,.02),(.16,.060,.05),(.10,.40,0)]),BRASS,AR,BT)
# dome: a flattened hemisphere that flares to a rolled lip, with two turned grooves
A_,B_=.955,.69; ZL=BT+.115
o=[]
for k in range(121):
    t=math.radians(6+76*k/120); r=A_*math.sin(t)**.93; z=.085+B_*math.cos(t)
    o.append(Vector((r,z)))
e=o[-1]; d=(o[-1]-o[-2]).normalized()
c0=e; c1=e+d*.075; c2=Vector((.985,.045)); c3=Vector((1.050,.022))
o+=[c0*(1-t)**3+c1*3*t*(1-t)**2+c2*3*t*t*(1-t)+c3*t**3 for t in [k/24 for k in range(1,25)]]
def groove(o,r0,w,dep):
    return [Vector((p.x,p.y))-Vector((p.x*.45,p.y)).normalized()*dep*max(0,1-((p.x-r0)/w)**2) for p in o]
o=dense(o,.004); o=groove(groove(o,.845,.010,.007),.880,.010,.007)
lip=[c3+Vector((.018*math.sin(q),-.018+.018*math.cos(q))) for q in [math.pi*k/12 for k in range(1,13)]]
inner=[Vector((1.0,.004)),Vector((.94,.04)),Vector((.90,.16)),Vector((.75,.42)),Vector((.45,.62)),Vector((.1,.70))]
lathe('dome',o+lip+inner,BRASS,AR,ZL)
TOP=ZL+.085+B_
# collar, washer and the plunger
lathe('washer',fillet([(.245,-.045,0),(.245,.004,.012),(.170,.018,.010),(.165,.060,.014),(.095,.070,.02),(.060,.075,0)]),BRASS,40,TOP,.034)
lathe('stem',[Vector((.052,.05)),Vector((.052,.20))],BRASS,40,TOP,.034)
cap=fillet([(.045,.165,0),(.120,.172,.010),(.165,.195,.022),(.168,.222,.02)])+[Vector((.163*math.cos(q),.225+.066*math.sin(q))) for q in [math.radians(4+84*k/30) for k in range(31)]]+[Vector((0,.291))]
lathe('cap',cap,BRASS,40,TOP,.034)

# --- stage, as in the line sheet hero
g=G('stage'); b=g.b; snt=g.t
b.inputs['Base Color'].default_value=(.022,.022,.024,1); b.inputs['Roughness'].default_value=.27; b.inputs['Specular IOR Level'].default_value=.45
tc=g.n('ShaderNodeTexCoord'); m1=g.n('ShaderNodeMapping'); m1.inputs['Location'].default_value=(-.5,-.30,0); g.l(tc.outputs['Window'],m1.inputs[0])
m2=g.n('ShaderNodeMapping'); m2.inputs['Scale'].default_value=(1.55,1.55,0); g.l(m1.outputs[0],m2.inputs[0]); gr=g.n('ShaderNodeTexGradient',gradient_type='SPHERICAL'); g.l(m2.outputs[0],gr.inputs[0])
ao=g.n('ShaderNodeAmbientOcclusion',samples=32); ao.inputs['Distance'].default_value=1.0
lp=g.n('ShaderNodeLightPath')
em=g.mth('MULTIPLY',g.mth('MULTIPLY',g.mth('MULTIPLY',g.mth('POWER',gr.outputs[1],1.7),.19),lp.outputs['Is Camera Ray']),g.mth('POWER',ao.outputs['AO'],2.6))
b.inputs['Emission Color'].default_value=(.95,.97,1,1); g.l(em,b.inputs['Emission Strength'])
prof=[(-9,0)]+[(5+3*math.sin(t*math.pi/40),3-3*math.cos(t*math.pi/40)) for t in range(21)]+[(8,14)]
vs=[];fs=[]
for d_,zz in prof: vs+=[(-20,d_,zz),(20,d_,zz)]
for i in range(len(prof)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
sme=bpy.data.meshes.new('stage'); sme.from_pydata(vs,[],fs); so=bpy.data.objects.new('stage',sme); sc.collection.objects.link(so); sme.materials.append(g.m)
so.visible_glossy=False   # the metal sees the painted studio below, not a black room
for p in sme.polygons: p.use_smooth=True
# --- what the metal reflects: a studio painted as a panorama, seen by the finished half only
H_,W_=512,1024
u=(np.arange(W_)+.5)/W_; v=(np.arange(H_)+.5)/H_; az=np.degrees(-(u-.5)*2*np.pi)[None]; el=np.degrees((v-.5)*np.pi)[:,None]
def card(az0,el0,wa,we,soft,power,col=(1,1,1),fall=0):
    """A softbox: az 180 is left, -90 is the camera side, 90 is behind. `fall` dims it downwards."""
    da=np.abs((az-az0+180)%360-180); de=np.abs(el-el0); s_=lambda x:1/(1+np.exp(np.clip(x,-40,40)))
    k=s_((da-wa)/soft)*s_((de-we)/soft)*np.clip(1+fall*(el-el0)/we,.0,2); return power*k[:,:,None]*np.array(col)
warm=(1,.96,.90); cool=(.90,.95,1)
env=np.ones((H_,W_,3))*.045+.17*np.clip((el+30)/120,0,1)[:,:,None]**1.3
CARDS=[(-152,40,24,28,3,2.0,warm,.55),    # key softbox, left front
       (150,30,10,42,3,2.4,cool,0),        # tall strip behind, left edge
       (100,2,16,14,3,1.9,cool,0),         # white rim on the far edge of the dome
       (-90,84,180,14,6,.75,warm,0),       # overhead
       (-98,24,8,30,2.5,.8,cool,.3),      # slim strip near the camera
       (-130,-20,75,16,7,.20,warm,0)]      # low card, keeps the lower dome from going black
for c_ in CARDS: env=env+card(*c_)
im=bpy.data.images.new('studio',W_,H_,float_buffer=True); px=np.ones((H_,W_,4),np.float32); px[:,:,:3]=env; im.pixels=px.ravel(); im.pack()
g=G('studio'); et=g.n('ShaderNodeTexEnvironment'); et.image=im; tc=g.n('ShaderNodeTexCoord'); g.l(tc.outputs['Object'],et.inputs[0]); e_=g.n('ShaderNodeEmission'); g.l(et.outputs[0],e_.inputs[0]); g.l(e_.outputs[0],g.t.nodes['Material Output'].inputs[0]); g.t.nodes.remove(g.b)
bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=40,location=(0,0,.6)); sp=bpy.context.object; sp.data.materials.append(g.m)
sp.visible_camera=False; sp.visible_shadow=False; sp.visible_diffuse=False
colL=bpy.data.collections.new('real'); [colL.objects.link(o_) for o_ in parts['L']]; sp.light_linking.receiver_collection=colL
colA=bpy.data.collections.new('bell'); [colA.objects.link(o_) for o_ in parts['L']+parts['R']]
colR=bpy.data.collections.new('clayhalf'); [colR.objects.link(o_) for o_ in parts['R']]
# --- camera and lights
def aim(o_,t): o_.rotation_euler=(t-o_.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c'); cam.lens=85; cob=bpy.data.objects.new('c',cam); sc.collection.objects.link(cob); sc.camera=cob
el_=math.radians(20); D=11.6; tg=Vector((0,0,.545)); cob.location=tg+Vector((0,-math.cos(el_),math.sin(el_)))*D; aim(cob,tg)
def area(loc,size,power,tgt=(0,0,.6),sy=None,to=None):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=size; l.size_y=sy or size; l.energy=power; q=bpy.data.objects.new('l',l); sc.collection.objects.link(q); q.location=loc; aim(q,Vector(tgt)); q.visible_camera=False
    if to: q.light_linking.receiver_collection=to
    return q
area((-3.4,-4.2,4.2),2.2,150)                  # key, upper left
area((4.2,-3.6,2.6),2.4,80,to=colR)           # fill on the clay
area((3.0,3.0,2.6),.7,470,sy=2.6,to=colR)      # rims
area((-3.0,3.0,2.6),.7,130,sy=2.6,to=colL)
area((.6,2.6,4.6),2.4,90,sy=.6,to=colR)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.006
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type=='METAL')
sc.cycles.device='GPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=10
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.resolution_x=W; sc.render.resolution_y=W*9//16; sc.render.film_transparent=False
sc.render.image_settings.color_depth='16'; sc.render.filepath=OUT; bpy.ops.render.render(write_still=True)
