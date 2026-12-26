# GLB -> OBJ. The packed WebP is written as a real PNG next to the MTL before the export.
# blender -b --factory-startup -P export_png2.py -- <model.glb> <folder>/<name>.obj  (writes <name>-color.png)
import bpy,sys,os
src,out=sys.argv[sys.argv.index('--')+1:]
d=os.path.dirname(out); os.makedirs(d,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
im=[i for i in bpy.data.images if i.packed_file][0]
new=os.path.join(d,os.path.splitext(os.path.basename(out))[0]+'-color.png')
s=bpy.context.scene.render.image_settings; s.file_format='PNG'; s.color_mode='RGB'
bpy.context.scene.view_settings.view_transform='Standard'
im.save_render(new)
n=bpy.data.images.load(new)
for m in bpy.data.materials:
    for node in m.node_tree.nodes:
        if node.type=='TEX_IMAGE': node.image=n
bpy.ops.wm.obj_export(filepath=out,path_mode='RELATIVE')
