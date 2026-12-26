# Hero: a turned maple spinning top standing on its tip. One lathe mesh, no assets.
# From the repo root: blender -b --factory-startup -P docs/blog/drafts/evidence/chatgpt-3d-model/top.py -- <out.png> 1920 <samples>,
# then ../line-sheet/post.py -- <in.png> <out.png> .10 the same way, then cwebp -q 91 -m 6 -sharp_yuv.
import bpy, math, sys
import numpy as np
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; OUT=a[0]; W=int(a[1]); SAMPLES=int(a[2])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
SEG=384          # mesh segments around
CELL=.084        # size of one wireframe cell on the clay half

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
    def div(i):
        # like a real quad mesh, halve the columns where the radius gets small
        j=min(range(n),key=lambda q:abs(L[q]-(math.floor(L[i]/dv+1e-6)+.5)*dv)); c=2*math.pi*max(P[j].x,1e-4)/around
        return 2**min(3,max(0,math.ceil(math.log2(.040/c))))
    for side in 'LR':
        st=math.pi/2 if side=='L' else -math.pi/2; h=SEG//2; V=[];F=[];UV=[];CS=[]
        for i,p in enumerate(P):
            for k in range(h+1):
                th=st+math.pi*k/h; V.append((p.x*math.cos(th),p.x*math.sin(th),p.y+z0))
        for i in range(n-1):
            m=div(i)
            for k in range(h):
                q=(i*(h+1)+k,i*(h+1)+k+1,(i+1)*(h+1)+k+1,(i+1)*(h+1)+k); F.append(q)
                u0=k/h*around/2/m; u1=(k+1)/h*around/2/m
                UV.append(((u0,L[i]/dv),(u1,L[i]/dv),(u1,L[i+1]/dv),(u0,L[i+1]/dv)))
                c0=2*math.pi*P[i].x/around*m; c1=2*math.pi*P[i+1].x/around*m; CS.append(((c0,dv),(c0,dv),(c1,dv),(c1,dv)))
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
# maple, sawn with the grain upright: growth rings around a pith outside the block, so the turned
# cone cuts them into arches; fine flecks and a faint curl on top. One burnt ring at RING.
RING=(1.205,.017)
g=G('maple'); pos=g.n('ShaderNodeNewGeometry').outputs['Position']; b=g.b
def mapped(scale,rot=(0,0,0),loc=(0,0,0)):
    m=g.n('ShaderNodeMapping'); m.inputs['Scale'].default_value=scale; m.inputs['Rotation'].default_value=rot; m.inputs['Location'].default_value=loc; g.l(pos,m.inputs[0]); return m.outputs[0]
q=g.n('ShaderNodeSeparateXYZ'); g.l(mapped((1,1,1),(.10,-.07,0),(-2.12,.57,0)),q.inputs[0])
dist=g.mth('SQRT',g.mth('ADD',g.mth('MULTIPLY',q.outputs[0],q.outputs[0]),g.mth('MULTIPLY',q.outputs[1],q.outputs[1])))
wob=g.noise(mapped((.9,.9,.42)),1.3,3)
t=g.mth('FRACT',g.mth('MULTIPLY',g.mth('ADD',dist,g.mth('MULTIPLY',wob,.34)),11.5))
late=g.mth('POWER',t,5.0)                      # thin dark latewood line at the end of each ring
wide=g.noise(mapped((1.1,1.1,.35)),1.7,2)
fib=g.noise(mapped((34,34,1.5)),1.5,5,.6)
f=g.mth('ADD',g.mth('ADD',g.mth('MULTIPLY',late,.27),g.mth('MULTIPLY',wide,.42)),g.mth('MULTIPLY',fib,.36))
col=g.ramp(f,[(.24,(.72,.50,.285)),(.42,(.62,.395,.200)),(.60,(.47,.265,.115)),(.84,(.27,.125,.047))])
z_=g.n('ShaderNodeSeparateXYZ'); g.l(pos,z_.inputs[0])
ring=g.mth('LESS_THAN',g.mth('ABSOLUTE',g.mth('SUBTRACT',z_.outputs[2],RING[0])),RING[1])
mix=g.n('ShaderNodeMix',data_type='RGBA'); g.l(ring,mix.inputs['Factor']); g.l(col,mix.inputs[6]); mix.inputs[7].default_value=(.022,.010,.005,1); g.l(mix.outputs[2],b.inputs['Base Color'])
b.inputs['Roughness'].default_value=.42; b.inputs['Coat Weight'].default_value=.30; b.inputs['Coat Roughness'].default_value=.16
bp=g.n('ShaderNodeBump'); bp.inputs['Strength'].default_value=.14; bp.inputs['Distance'].default_value=.004; g.l(fib,bp.inputs['Height']); g.l(bp.outputs[0],b.inputs['Normal'])
MAPLE=g.m
# clay with its own quad grid in white; the lines keep one width whatever the cell size
g=G('clay'); cl=g.b; cl.inputs['Base Color'].default_value=(.105,.107,.112,1); cl.inputs['Roughness'].default_value=.6
uv=g.n('ShaderNodeUVMap',uv_map='grid'); cs=g.n('ShaderNodeUVMap',uv_map='cell'); su=g.n('ShaderNodeSeparateXYZ'); sc_=g.n('ShaderNodeSeparateXYZ'); g.l(uv.outputs[0],su.inputs[0]); g.l(cs.outputs[0],sc_.inputs[0])
def line(i,w):
    d=g.mth('ABSOLUTE',g.mth('SUBTRACT',g.mth('FRACT',g.mth('ADD',su.outputs[i],.5)),.5)); return g.mth('LESS_THAN',g.mth('MULTIPLY',d,sc_.outputs[i]),w)
wh=g.n('ShaderNodeBsdfPrincipled'); wh.inputs['Base Color'].default_value=(.8,.8,.8,1); wh.inputs['Roughness'].default_value=.6; wh.inputs['Emission Color'].default_value=(1,1,1,1); wh.inputs['Emission Strength'].default_value=.12
mx=g.n('ShaderNodeMixShader'); g.l(g.mth('MAXIMUM',line(0,.0021),line(1,.0021)),mx.inputs[0]); g.l(cl.outputs[0],mx.inputs[1]); g.l(wh.outputs[0],mx.inputs[2]); g.l(mx.outputs[0],g.t.nodes['Material Output'].inputs[0])
CLAY=g.m

# --- the top: tip, convex cone, belly, shoulder and a waisted stem
def bez(p0,p1,p2,p3,n=28): return [Vector(p0)*(1-t)**3+Vector(p1)*3*t*(1-t)**2+Vector(p2)*3*t*t*(1-t)+Vector(p3)*t**3 for t in [k/n for k in range(n+1)]]
prof=bez((0,0),(.030,0),(.052,.012),(.062,.050),8)
prof+=bez((.062,.050),(.085,.150),(.150,.235),(.270,.330))[1:]      # foot of the cone
prof+=bez((.270,.330),(.620,.600),(1.000,.760),(1.000,1.010))[1:]   # body
prof+=bez((1.000,1.010),(1.000,1.150),(.900,1.225),(.720,1.262))[1:] # rolled edge
prof+=bez((.720,1.262),(.420,1.322),(.160,1.330),(.118,1.560))[1:]   # shoulder into the stem
prof+=bez((.118,1.560),(.098,1.700),(.112,1.830),(.150,1.925))[1:]
prof+=bez((.150,1.925),(.172,1.985),(.110,2.030),(0,2.036),14)[1:]
lathe('top',prof,MAPLE,64)

# --- stage, as in the line sheet hero
g=G('stage'); b=g.b; snt=g.t
b.inputs['Base Color'].default_value=(.022,.022,.024,1); b.inputs['Roughness'].default_value=.27; b.inputs['Specular IOR Level'].default_value=.45
tc=g.n('ShaderNodeTexCoord'); m1=g.n('ShaderNodeMapping'); m1.inputs['Location'].default_value=(-.5,-.27,0); g.l(tc.outputs['Window'],m1.inputs[0])
m2=g.n('ShaderNodeMapping'); m2.inputs['Scale'].default_value=(1.55,1.55,0); g.l(m1.outputs[0],m2.inputs[0]); gr=g.n('ShaderNodeTexGradient',gradient_type='SPHERICAL'); g.l(m2.outputs[0],gr.inputs[0])
# contact shadow: a tight dark spot under the tip inside a wide, faint one under the body
fp=g.n('ShaderNodeSeparateXYZ'); g.l(g.n('ShaderNodeNewGeometry').outputs['Position'],fp.inputs[0])
r2=g.mth('ADD',g.mth('MULTIPLY',fp.outputs[0],fp.outputs[0]),g.mth('MULTIPLY',fp.outputs[1],fp.outputs[1]))
spot=lambda rad,amt: g.mth('SUBTRACT',1,g.mth('MULTIPLY',amt,g.mth('EXPONENT',g.mth('MULTIPLY',r2,-1/rad**2))))
contact=g.mth('MULTIPLY',spot(.17,.85),spot(1.0,.62))
lp=g.n('ShaderNodeLightPath')
em=g.mth('MULTIPLY',g.mth('MULTIPLY',g.mth('MULTIPLY',g.mth('POWER',gr.outputs[1],1.7),.165),lp.outputs['Is Camera Ray']),contact)
b.inputs['Emission Color'].default_value=(.95,.97,1,1); g.l(em,b.inputs['Emission Strength'])
prof=[(-9,0)]+[(5+3*math.sin(t*math.pi/40),3-3*math.cos(t*math.pi/40)) for t in range(21)]+[(8,14)]
vs=[];fs=[]
for d_,zz in prof: vs+=[(-20,d_,zz),(20,d_,zz)]
for i in range(len(prof)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
sme=bpy.data.meshes.new('stage'); sme.from_pydata(vs,[],fs); so=bpy.data.objects.new('stage',sme); sc.collection.objects.link(so); sme.materials.append(g.m)
for p in sme.polygons: p.use_smooth=True
colL=bpy.data.collections.new('real'); [colL.objects.link(o_) for o_ in parts['L']]
colR=bpy.data.collections.new('clayhalf'); [colR.objects.link(o_) for o_ in parts['R']]
# --- camera and lights
def aim(o_,t): o_.rotation_euler=(t-o_.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c'); cam.lens=85; cob=bpy.data.objects.new('c',cam); sc.collection.objects.link(cob); sc.camera=cob
el_=math.radians(13); D=12.6; tg=Vector((0,0,.93)); cob.location=tg+Vector((0,-math.cos(el_),math.sin(el_)))*D; aim(cob,tg)
def area(loc,size,power,tgt=(0,0,.6),sy=None,to=None):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=size; l.size_y=sy or size; l.energy=power; q=bpy.data.objects.new('l',l); sc.collection.objects.link(q); q.location=loc; aim(q,Vector(tgt)); q.visible_camera=False
    if to: q.light_linking.receiver_collection=to
    return q
area((-3.6,-4.4,4.4),2.0,330,tgt=(0,0,.9))                    # key, upper left
area((-2.6,-4.6,-.0+.35),1.6,34,tgt=(0,0,.7),sy=.5,to=colL)     # low card for the underside
area((4.2,-3.8,2.4),2.4,110,tgt=(0,0,.9),to=colR)              # fill on the clay
area((3.0,3.0,2.6),.7,480,tgt=(0,0,1),sy=2.8,to=colR)          # rims
area((-3.0,3.0,2.6),.7,190,tgt=(0,0,1),sy=2.8,to=colL)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.006
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type=='METAL')
sc.cycles.device='GPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=10
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.resolution_x=W; sc.render.resolution_y=W*9//16; sc.render.film_transparent=False
sc.render.image_settings.color_depth='16'; sc.render.filepath=OUT; bpy.ops.render.render(write_still=True)
