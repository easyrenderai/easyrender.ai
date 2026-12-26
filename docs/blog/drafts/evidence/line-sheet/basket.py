# Hero: a woven willow basket. Every rod is a tube mesh; nothing is a bump map.
# From the repo root: blender -b --factory-startup -P docs/blog/drafts/evidence/line-sheet/basket.py -- <out.png> 1920 <samples>,
# then post.py -- <in.png> <out.png> <strength> the same way, then cwebp -q 84.
import bpy, math, random, sys
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; OUT=a[0]; W=int(a[1]); SAMPLES=int(a[2])
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
V=[];F=[];UV=[];TINT=[]
def tube(path,rad,closed=False,seg=12,su=.052,nv=10,tint=None,flat=1.0):
    """Sweep a circle along a path (parallel transport). uv: u = length / su, v = around * nv."""
    n=len(path); tint=random.random() if tint is None else tint
    base=len(V); T=[]
    for i in range(n):
        p0=path[(i-1)%n] if closed or i>0 else path[i]; p1=path[(i+1)%n] if closed or i<n-1 else path[i]
        T.append((p1-p0).normalized())
    up=Vector((0,0,1)); 
    if abs(T[0].dot(up))>.9: up=Vector((path[0].x,path[0].y,0)).normalized() if path[0].xy.length>.01 else Vector((1,0,0))
    N=(up-T[0]*up.dot(T[0])).normalized(); L=0; Ls=[]
    rr=rad if callable(rad) else (lambda t:rad)
    for i in range(n):
        if i: L+=(path[i]-path[i-1]).length
        Ls.append(L); N=(N-T[i]*N.dot(T[i])).normalized(); B=T[i].cross(N); r=rr(i/(n-1))
        for k in range(seg):
            t=2*math.pi*k/seg; V.append(path[i]+N*math.cos(t)*r+B*math.sin(t)*r*flat)
    m=n if closed else n-1
    Ltot=L+((path[0]-path[-1]).length if closed else 0); q=max(1,round(Ltot/su))/Ltot
    for i in range(m):
        j=(i+1)%n; u0=Ls[i]*q; u1=(Ls[j] if j else Ltot)*q
        for k in range(seg):
            l=(k+1)%seg; F.append((base+i*seg+k,base+i*seg+l,base+j*seg+l,base+j*seg+k))
            v0=k/seg*nv; v1=(k+1)/seg*nv; UV.append(((u0,v0),(u0,v1),(u1,v1),(u1,v0))); TINT.append(tint)
    if not closed:
        for i,s in((0,-1),(n-1,1)):
            c=len(V); V.append(path[i]+T[i]*s*rr(i/(n-1))*.45)
            for k in range(seg):
                x=base+i*seg+k; y=base+i*seg+(k+1)%seg
                F.append((c,x,y) if s>0 else (c,y,x)); UV.append(((.5,.5),)*3); TINT.append(tint)
N=40; H=1.00; RB=.80; RT=1.02; RW=.0205; RS=.020
def R(z): t=z/H; return RB+(RT-RB)*(t**.8)+.055*math.sin(math.pi*t)
def wob(k,s,am):
    ph=[random.random()*6.28 for _ in range(4)]; return lambda th:am*sum(math.sin((i+2)*th+p)/(i+1.5) for i,p in enumerate(ph))*s
P=lambda r,th,z:Vector((r*math.cos(th),r*math.sin(th),z))
# stakes
for i in range(N):
    th=2*math.pi*i/N; off=random.uniform(-.006,.006)
    tube([P(R(z)+0*z,th+off*math.sin(3*z),z) for z in [H*k/40 for k in range(41)]],lambda t:RS*(1-.12*t),su=.055,nv=8)
# wales: three rods twisted round each other, passing the stakes
def wale(z0,strands,rr,amp,turns,ro=0,tw=1,flat=1):
    for s in range(strands):
        ph=2*math.pi*s/strands; w=wob(s,1,.002)
        M=N*14
        tube([P(R(min(z0,H))+ro+amp*math.cos(tw*turns*th+ph)+w(th),th,z0+amp*.8*math.sin(tw*turns*th+ph)) for th in [2*math.pi*k/M for k in range(M)]],rr,closed=True,tint=random.random())
z=.040; wale(z,3,.0235,.033,N//2)
z+=.077; wale(z,3,.0235,.033,N//2,tw=-1)
z+=.062
row=0
while z<H-.135:
    rw=RW*random.uniform(.93,1.06); w=wob(row,1,.0035); wz=wob(row,1,.0022); M=N*14; amp=RS+rw*.92
    def path(z=z,row=row,w=w,wz=wz):
        o=[]
        for k in range(M):
            th=2*math.pi*k/M; c=math.cos(N/2*th+row*math.pi); c=math.copysign(abs(c)**.8,c)
            o.append(P(R(z)+amp*c+w(th),th,z+wz(th)))
        return o
    tube(path(),rw,closed=True); z+=RW*1.93; row+=1
print('rows',row,'z',z)
z+=.020; wale(z,3,.0235,.033,N//2)
# border: a thick four-rod plait
zb=z+.092
wale(zb,4,.030,.042,N//2,ro=.006)
# base: rods spiralled flat
for i,r in enumerate([.03+.05*k for k in range(16)]):
    M=160; w=wob(i,1,.003); nst=16
    tube([P(r+w(2*math.pi*k/M),2*math.pi*k/M,.045+.018*math.cos(nst/2*2*math.pi*k/M+i*math.pi)*(r>.15)) for k in range(M)],.026,closed=True)
# handles: four-rod rope arches, tails tucked into the weave
def handle(ac):
    # a four-rod rope arch that springs from inside the border, lashed at both feet
    spread=math.radians(21); hh=.36; n=170; pts=[]; Rz=R(zb)
    for k in range(n):
        s=2*k/(n-1)-1; ang=ac+spread*math.sin(s*math.pi/2)*(1.0)
        z_=zb-.10+(hh+.10)*(1-abs(s)**3.0)
        up=max(0,(z_-zb)/hh); pts.append(P(Rz+.010+.045*math.sin(up*math.pi*.6),ang,z_))
    for s in range(4):
        ph=math.pi/2*s; o=[]
        for i,p in enumerate(pts):
            t=(pts[min(i+1,n-1)]-pts[max(i-1,0)]).normalized(); rad=Vector((math.cos(ac),math.sin(ac),0)); rad=(rad-t*rad.dot(t)).normalized(); b=t.cross(rad)
            e=ph+i/(n-1)*2*math.pi*5; am=.031
            o.append(p+rad*math.cos(e)*am+b*math.sin(e)*am)
        tube(o,.0245)
    for sg in(-1,1):
        for j in range(5):
            ang=ac+sg*(spread+math.radians(-3.6+1.95*j)); c=P(Rz+.006,ang,zb); er=Vector((math.cos(ang),math.sin(ang),0)); tl=random.uniform(-.004,.004)
            tube([c+er*(.093*math.cos(q))+Vector((0,0,1))*(.090*math.sin(q))+Vector((-math.sin(ang),math.cos(ang),0))*tl*math.sin(q) for q in [2*math.pi*k/40 for k in range(40)]],.0165,closed=True,su=.045,nv=8)
HA=math.radians(29)
handle(HA); handle(HA+math.pi)
me=bpy.data.meshes.new('basket'); me.from_pydata(V,[],F)
uvl=me.uv_layers.new(name='rod'); i=0
at=me.attributes.new('tint','FLOAT','FACE')
for p,uv,t in zip(me.polygons,UV,TINT):
    p.use_smooth=True
    for li,c in zip(p.loop_indices,uv): uvl.data[li].uv=c
    at.data[p.index].value=t
o=bpy.data.objects.new('basket',me); sc.collection.objects.link(o)
zmin=min(v.z for v in V); o.location.z=-zmin
print('faces',len(F))
# material
m=bpy.data.materials.new('rod'); m.use_nodes=True; nt=m.node_tree; nd=nt.nodes; lk=nt.links
def n(t,**k):
    x=nd.new(t)
    for a_,b_ in k.items(): setattr(x,a_,b_)
    return x
def mth(op,a_,b_=None,c=None):
    x=n('ShaderNodeMath',operation=op)
    for i,v in enumerate((a_,b_,c)):
        if v is None: continue
        if isinstance(v,(int,float)): x.inputs[i].default_value=v
        else: lk.new(v,x.inputs[i])
    return x.outputs[0]
geo=n('ShaderNodeNewGeometry'); sep=n('ShaderNodeSeparateXYZ'); lk.new(geo.outputs['Position'],sep.inputs[0])
uv=n('ShaderNodeUVMap',uv_map='rod'); su=n('ShaderNodeSeparateXYZ'); lk.new(uv.outputs[0],su.inputs[0])
tint=n('ShaderNodeAttribute',attribute_name='tint')
# willow: long streaks along the rod, a colour per rod, darker nodes
co=n('ShaderNodeCombineXYZ'); lk.new(mth('MULTIPLY',su.outputs[0],.22),co.inputs[0]); lk.new(mth('MULTIPLY',su.outputs[1],1.3),co.inputs[1]); lk.new(mth('MULTIPLY',tint.outputs['Fac'],57),co.inputs[2])
st=n('ShaderNodeTexNoise'); st.inputs['Scale'].default_value=1.6; st.inputs['Detail'].default_value=6; lk.new(co.outputs[0],st.inputs['Vector'])
bl=n('ShaderNodeTexNoise'); bl.inputs['Scale'].default_value=2.6; bl.inputs['Detail'].default_value=3; lk.new(geo.outputs['Position'],bl.inputs['Vector'])
f=mth('ADD',mth('ADD',mth('MULTIPLY',st.outputs['Fac'],.72),mth('MULTIPLY',tint.outputs['Fac'],.40)),mth('MULTIPLY',bl.outputs['Fac'],.10))
cr=n('ShaderNodeValToRGB'); lk.new(f,cr.inputs[0]); e=cr.color_ramp.elements
e[0].position=.30; e[0].color=(.085,.038,.017,1); e[1].position=.88; e[1].color=(.60,.39,.20,1)
x=e.new(.52); x.color=(.235,.115,.048,1); x=e.new(.70); x.color=(.40,.222,.098,1)
wil=n('ShaderNodeBsdfPrincipled'); lk.new(cr.outputs[0],wil.inputs['Base Color']); wil.inputs['Roughness'].default_value=.52; wil.inputs['Coat Weight'].default_value=.08; wil.inputs['Coat Roughness'].default_value=.3
bp=n('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.006; lk.new(st.outputs['Fac'],bp.inputs['Height']); lk.new(bp.outputs[0],wil.inputs['Normal'])
# clay with the rod's own quad grid in white
cl=n('ShaderNodeBsdfPrincipled'); cl.inputs['Base Color'].default_value=(.085,.087,.092,1); cl.inputs['Roughness'].default_value=.62
def line(c,w): 
    fr=mth('FRACT',mth('ADD',c,.5)); return mth('LESS_THAN',mth('ABSOLUTE',mth('SUBTRACT',fr,.5)),w)
g=mth('MAXIMUM',line(su.outputs[0],.030),line(su.outputs[1],.040))
wh=n('ShaderNodeBsdfPrincipled'); wh.inputs['Base Color'].default_value=(.8,.8,.8,1); wh.inputs['Roughness'].default_value=.6; wh.inputs['Emission Color'].default_value=(1,1,1,1); wh.inputs['Emission Strength'].default_value=.12
mc=n('ShaderNodeMixShader'); lk.new(g,mc.inputs[0]); lk.new(cl.outputs[0],mc.inputs[1]); lk.new(wh.outputs[0],mc.inputs[2])
side=mth('GREATER_THAN',sep.outputs[0],0.0)
ms=n('ShaderNodeMixShader'); lk.new(side,ms.inputs[0]); lk.new(wil.outputs[0],ms.inputs[1]); lk.new(mc.outputs[0],ms.inputs[2])
lk.new(ms.outputs[0],nd['Material Output'].inputs[0]); nd.remove(nd['Principled BSDF']); me.materials.append(m)
# stage
sm=bpy.data.materials.new('stage'); sm.use_nodes=True; snt=sm.node_tree; b=snt.nodes['Principled BSDF']
b.inputs['Base Color'].default_value=(.022,.022,.024,1); b.inputs['Roughness'].default_value=.27; b.inputs['Specular IOR Level'].default_value=.45
tc=snt.nodes.new('ShaderNodeTexCoord'); mp=snt.nodes.new('ShaderNodeMapping'); mp.inputs['Location'].default_value=(-.5,-.30,0); mp.vector_type='POINT'
gr=snt.nodes.new('ShaderNodeTexGradient'); gr.gradient_type='SPHERICAL'; mp.inputs['Scale'].default_value=(1.0,1.0,1)
snt.links.new(tc.outputs['Window'],mp.inputs[0]); mp2=snt.nodes.new('ShaderNodeMapping'); mp2.inputs['Scale'].default_value=(1.55,1.55,0); snt.links.new(mp.outputs[0],mp2.inputs[0]); snt.links.new(mp2.outputs[0],gr.inputs[0])
pw=snt.nodes.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=1.7; snt.links.new(gr.outputs[0],pw.inputs[0])
ml=snt.nodes.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=.19; snt.links.new(pw.outputs[0],ml.inputs[0])
lp=snt.nodes.new('ShaderNodeLightPath'); m3=snt.nodes.new('ShaderNodeMath'); m3.operation='MULTIPLY'; snt.links.new(ml.outputs[0],m3.inputs[0]); snt.links.new(lp.outputs['Is Camera Ray'],m3.inputs[1])
b.inputs['Emission Color'].default_value=(.95,.97,1,1); ao=snt.nodes.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value=1.0; ao.samples=32
ap=snt.nodes.new('ShaderNodeMath'); ap.operation='POWER'; ap.inputs[1].default_value=2.6; snt.links.new(ao.outputs['AO'],ap.inputs[0])
m4=snt.nodes.new('ShaderNodeMath'); m4.operation='MULTIPLY'; snt.links.new(m3.outputs[0],m4.inputs[0]); snt.links.new(ap.outputs[0],m4.inputs[1]); snt.links.new(m4.outputs[0],b.inputs['Emission Strength'])
prof=[(-9,0)]+[(5+3*math.sin(t*math.pi/2/20),3-3*math.cos(t*math.pi/2/20)) for t in range(21)]+[(8,14)]
vs=[];fs=[]
for d,zz in prof: vs+=[(-20,d,zz),(20,d,zz)]
for i in range(len(prof)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
sme=bpy.data.meshes.new('stage'); sme.from_pydata(vs,[],fs); so=bpy.data.objects.new('stage',sme); sc.collection.objects.link(so); sme.materials.append(sm)
for p in sme.polygons: p.use_smooth=True
# camera
def aim(o_,t): o_.rotation_euler=(t-o_.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c'); cam.lens=85; cob=bpy.data.objects.new('c',cam); sc.collection.objects.link(cob); sc.camera=cob
el=math.radians(17); D=10.9; tg=Vector((0,0,.585)); cob.location=tg+Vector((0,-math.cos(el),math.sin(el)))*D; aim(cob,tg)
def area(loc,size,power,tgt=(0,0,.6),sy=None,cam_vis=False):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=size; l.size_y=sy or size; l.energy=power; q=bpy.data.objects.new('l',l); sc.collection.objects.link(q); q.location=loc; aim(q,Vector(tgt)); q.visible_camera=False; return q
area((-3.4,-4.2,4.2),2.2,215)                 # key, upper left
area((4.2,-3.6,2.2),2.4,72)                    # fill, right
rims=[area((-3.0,3.0,2.6),.7,430,sy=2.6)
  ,area((3.0,3.0,2.6),.7,560,sy=2.6)
  ,area((0,2.6,4.6),2.4,150,sy=.6)]
rc=bpy.data.collections.new('rimrecv'); rc.objects.link(o)
for q in rims: q.light_linking.receiver_collection=rc
area((0,-1.0,5),1.2,42,tgt=(0,0,0))            # into the basket
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.006
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type=='METAL')
sc.cycles.device='GPU'; sc.cycles.samples=SAMPLES; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPENIMAGEDENOISE'; sc.cycles.max_bounces=8
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
sc.render.resolution_x=W; sc.render.resolution_y=W*9//16; sc.render.film_transparent=False
sc.render.image_settings.color_depth='16'; sc.render.filepath=OUT; bpy.ops.render.render(write_still=True)
