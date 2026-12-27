# Neutral renders of the script-made stools. The GLBs are imported as they are: no material, scale or
# position is changed. From the repo root, one job at a time:
#   blender -b --factory-startup -P docs/blog/drafts/evidence/chatgpt-3d-model/stool_renders.py -- whole prompt-blender.glb <out.png>
#   blender -b --factory-startup -P ... -- foot stool.glb <left.png>     then the same with stool_v2.glb <right.png>
# `foot` looks along the floor at the end of Leg_1. The floor is cut at the leg's axis, so whatever
# is under it stays in view. Both panels share camera and scale: 37 mm across, 42 mm tall. foot_pair.py joins them.
import bpy, math, os, sys
from mathutils import Vector
mode,glb,out=sys.argv[sys.argv.index('--')+1:][:3]
here=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(here,glb))
sc=bpy.context.scene; bpy.context.view_layer.update()
print('LOWEST_MM',round(min((o.matrix_world@v.co).z for o in sc.objects if o.type=='MESH' for v in o.data.vertices)*1000,2))
def mat(name,col,rough=.7):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; return m
def mesh(name,vs,fs,m,smooth=False):
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth=smooth
def aim(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(loc,t,size,power):
    l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=power; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=loc; aim(o,t)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
if mode=='whole':
    sweep=[(-6,0)]+[(1.6+1.0*math.sin(t*math.pi/40),1.0-1.0*math.cos(t*math.pi/40)) for t in range(21)]+[(2.6,5)]
    v=[p for y,z in sweep for p in((-7,y,z),(7,y,z))]; mesh('sweep',v,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(sweep)-1)],mat('grey',(.50,.50,.50)),True)
    cam.lens=80; co.location=(.80,-1.62,.86); aim(co,(0,0,.212))
    area((-1.1,-1.0,1.5),(0,0,.25),.7,34); area((1.5,-.8,1.0),(0,0,.25),1.2,6); area((.3,1.3,1.5),(0,0,.4),.8,10)
    bg.inputs[1].default_value=.24; W,H=1600,1200
else:
    # the floor behind the cut, its cut face, and a plain wall
    mesh('floor',[(0,-2,0),(0,2,0),(-.5,2,0),(-.5,-2,0)],[(0,1,2,3)],mat('top',(.62,.62,.62)))
    cf=mat('cutface',(0,0,0)); q=cf.node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value=(.055,.055,.058,1); q.inputs['Emission Strength'].default_value=1; q.inputs['Specular IOR Level'].default_value=0
    mesh('cut',[(0,-2,0),(0,2,0),(0,2,-.5),(0,-2,-.5)],[(0,3,2,1)],cf)
    mesh('wall',[(-.5,-2,-.1),(-.5,2,-.1),(-.5,2,2),(-.5,-2,2)],[(0,1,2,3)],mat('wall',(.62,.62,.62)))
    e=math.radians(1.6); t=Vector((0,.1675,.0065)); cam.type='ORTHO'; cam.ortho_scale=.042; co.location=t+Vector((math.cos(e),0,math.sin(e)))*.8; aim(co,t); cam.clip_start=.01
    area((.5,-.25,.6),(0,.17,0),.25,3.2); area((.7,.7,.25),(0,.17,0),.5,1.6)
    bg.inputs[1].default_value=.38; W,H=792,900
bg.inputs[0].default_value=(1,1,1,1)
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=(d.type=='METAL')
sc.cycles.device='GPU'; sc.cycles.samples=192; sc.cycles.use_denoising=True
sc.view_settings.view_transform='Standard'   # keeps the file's flat colour as written
sc.render.resolution_x,sc.render.resolution_y=W,H; sc.render.filepath=out; bpy.ops.render.render(write_still=True)
