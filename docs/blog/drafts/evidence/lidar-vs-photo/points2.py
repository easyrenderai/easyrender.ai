# One still frame, simulated: ray grid on the front of the side table (50x40x55 cm, 4 cm legs). Spacing = 1/sqrt(points per m2). 16 grid offsets.
import bpy,sys,math,json
from mathutils import Vector
src,out=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get(); s=bpy.context.scene; res={}
for name,dens in (('25cm',7225),('250cm',150)):
    st=1/math.sqrt(dens); c=[]
    for i in range(4):
        for j in range(4):
            h=[]; z=st*(j+.5)/4
            while z<.55:
                x=-.25+st*(i+.5)/4
                while x<.25:
                    r=s.ray_cast(dg,Vector((x,-2,z)),Vector((0,1,0)))
                    if r[0]: h.append((x+.25,z,r[4].name.split('.')[0]))
                    x+=st
                z+=st
            legs=[p for p in h if p[2]=='leg']; left=sum(p[0]<.25 for p in legs); c.append((len(h),len(legs),min(left,len(legs)-left))); 
            if i==1 and j==1: res[name]=h
    print('P2',name,'cm',round(st*100,1),'total',min(a[0] for a in c),max(a[0] for a in c),'on legs',min(a[1] for a in c),max(a[1] for a in c),'offsets where one front leg gets no point',sum(a[2]==0 for a in c),'/16')
json.dump(res,open(out,'w'))
