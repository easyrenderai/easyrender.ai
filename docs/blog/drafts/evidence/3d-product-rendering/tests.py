# The recipe of the guide, run as a reader would, and every test made with it. One product at its real size in
# metres, one camera, the same materials. Everything not set here is Blender's own default.
#   blender -b --factory-startup -P tests.py -- <folder for the results> <what>
# what: pair | white | reference | samples | fixes | scale
# measure.py reads the results.
import json
import math
import os
import sys
import time

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
import headphones  # noqa: E402

OUT, WHAT = sys.argv[sys.argv.index('--') + 1:][:2]
METRES = .5 if WHAT == 'scale' else .1      # one unit of the model; 'scale' makes the product five times bigger
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
looks = headphones.materials(METRES)
product = [headphones.to_object(name, bm, looks[look], METRES) for name, look, bm in headphones.parts()]
bpy.context.view_layer.update()
corners = [o.matrix_world @ Vector(c) for o in product for c in o.bound_box]
low = Vector([min(p[i] for p in corners) for i in range(3)])
high = Vector([max(p[i] for p in corners) for i in range(3)])
SIZE = max(high - low)           # the longest side of the product, 0.21 m: distances and lights are multiples of it
faces = 0
for o in product:
    o.data.calc_loop_triangles()
    faces += len(o.data.loop_triangles)

# ---------------------------------------------------------------- the camera, the same in every test
CAMERA = {'lens': 85, 'turn': 38, 'height': 9, 'distance': 3.2}
target = Vector((0, 0, high.z * .49))


def around(turn, height, distance):
    """A place round the product: degrees from its front, degrees above it, distance in products."""
    a, e = math.radians(turn), math.radians(height)
    return target + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * distance * SIZE


def aim(ob):
    ob.rotation_euler = (target - ob.location).to_track_quat('-Z', 'Y').to_euler()


cam = bpy.data.objects.new('camera', bpy.data.cameras.new('camera'))
cam.data.lens = CAMERA['lens']
sc.collection.objects.link(cam)
sc.camera = cam
cam.location = around(CAMERA['turn'], CAMERA['height'], CAMERA['distance'])
aim(cam)

# ---------------------------------------------------------------- a flat floor of 10 m, touching the product
bpy.ops.mesh.primitive_plane_add(size=10)
floor = bpy.context.object
black = bpy.data.materials.new('floor')
black.use_nodes = True
world = bpy.data.worlds.new('world')
sc.world = world
world.use_nodes = True
background = world.node_tree.nodes['Background']
background.inputs[0].default_value = (1, 1, 1, 1)

# ---------------------------------------------------------------- the two sets
# Lights are square and point at the product. Turn is in degrees from the camera (minus is to its left) and height
# in degrees above the product. Distance and size are multiples of the product, 0.21 m. Power is in watts.
SETS = {
    'bright': {'world': 1.0, 'transform': 'Standard', 'floor': 'shadow catcher', 'card': True, 'lights': {
        'main': {'turn': -45, 'height': 45, 'distance': 2.5, 'size': 2.0, 'watts': 5}}},
    'dark': {'world': 0.0, 'transform': 'AgX', 'floor': .02, 'card': False, 'lights': {
        'main': {'turn': -45, 'height': 45, 'distance': 2.5, 'size': 1.0, 'watts': 8},
        'back': {'turn': 150, 'height': 40, 'distance': 2.5, 'size': 1.0, 'watts': 4}}},
}


def light(name):
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']:
        bpy.data.objects.remove(o)
    made = SETS[name]
    background.inputs[1].default_value = made['world']
    sc.view_settings.view_transform = made['transform']
    floor.is_shadow_catcher = made['floor'] == 'shadow catcher'
    card.hide_render = not made['card']
    floor.data.materials.clear()
    if not floor.is_shadow_catcher:
        floor.data.materials.append(black)
        black.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*[made['floor']] * 3, 1)
    for key, s in made['lights'].items():
        lamp = bpy.data.lights.new(key, 'AREA')
        lamp.shape, lamp.size, lamp.energy = 'SQUARE', s['size'] * SIZE, s['watts'] * (METRES / .1) ** 2
        o = bpy.data.objects.new(key, lamp)
        o.location = around(CAMERA['turn'] + s['turn'], s['height'], s['distance'])
        aim(o)
        sc.collection.objects.link(o)


# A black plane that stands beside the product, out of the picture, for the metal to reflect.
# Its Ray Visibility > Shadow is off, so that it does not darken the floor.
CARD = {'turn': -66, 'distance': 1.4, 'wide': 1.2, 'tall': .9}
bpy.ops.mesh.primitive_plane_add(size=1)
card = bpy.context.object
ink = bpy.data.materials.new('card')
ink.use_nodes = True
ink.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0, 0, 0, 1)
card.data.materials.append(ink)


card.scale = (CARD['wide'] * SIZE, CARD['tall'] * SIZE, 1)
card.location = around(CAMERA['turn'] + CARD['turn'], 0, CARD['distance'])
card.location.z = CARD['tall'] * SIZE / 2
card.rotation_euler = (Vector((target.x, target.y, card.location.z)) - card.location).to_track_quat('Z', 'Y').to_euler()
card.visible_shadow = False


results = []
devices = headphones.use_gpu(sc)
sc.render.image_settings.color_mode = 'RGBA'


def shot(name, samples=64, is_clean=True, size=(2000, 2000), engine='CYCLES', device='GPU'):
    sc.render.engine = engine
    if engine == 'CYCLES':
        sc.cycles.device, sc.cycles.samples, sc.cycles.use_denoising = device, samples, is_clean
    else:
        sc.eevee.taa_render_samples = samples
    sc.render.resolution_x, sc.render.resolution_y = size
    sc.render.filepath = os.path.join(OUT, name + '.png')
    start = time.perf_counter()
    bpy.ops.render.render(write_still=True)
    took = time.perf_counter() - start
    results.append({'name': name, 'engine': engine, 'device': device if engine == 'CYCLES' else 'GPU', 'samples': samples,
                    'denoised': is_clean, 'transform': sc.view_settings.view_transform, 'size': size, 'seconds': round(took, 2),
                    'load': round(os.getloadavg()[0], 1)})
    print('RENDER', name, engine, device, samples, 'denoised' if is_clean else 'raw', size, '%.2f s' % took, flush=True)


if WHAT == 'pair':
    for name in SETS:
        light(name)
        shot(name)                              # the recipe: 64 samples with Denoise
        shot(name + '-256', 256)
    light('bright')
    card.hide_render = True
    shot('bright-no-card')

if WHAT == 'scale':
    light('bright')
    shot('bright-five-times')

if WHAT == 'white':
    light('bright')
    for name, transform in (('agx', 'AgX'), ('neutral', 'Khronos PBR Neutral'), ('standard', 'Standard')):
        sc.view_settings.view_transform = transform
        shot('white-' + name)
    sc.render.film_transparent = True           # the same picture as a PNG with transparency
    shot('white-cutout')
    floor.hide_render = True                    # the product alone: where to measure it
    shot('white-mask')

if WHAT == 'reference':
    light('dark')
    sc.cycles.use_adaptive_sampling = False
    sc.cycles.seed = 1                          # other random numbers, so that it shares no noise with the tests
    shot('reference', 4096, False)

if WHAT == 'samples':
    # three rounds, one render after another; fixed samples, with Noise Threshold off
    light('dark')
    sc.cycles.use_adaptive_sampling = False
    tests = [(16, False), (64, False), (256, False), (1024, False), (16, True), (64, True), (256, True)]
    for run in (1, 2, 3):
        shot('warm-up', 16, True)
        for samples, is_clean in tests:
            shot('s%d-%s-%d' % (samples, 'clean' if is_clean else 'raw', run), samples, is_clean)
    sc.cycles.use_adaptive_sampling = True      # the recipe as Blender comes, with Noise Threshold on
    for name in SETS:
        light(name)
        shot('warm-up', 16, True)
        for run in (1, 2, 3):
            shot('recipe-%s-%d' % (name, run))
    light('dark')
    for run in (1, 2, 3):
        shot('recipe-cpu-%d' % run, device='CPU')
    shot('warm-up', 64, engine='BLENDER_EEVEE')
    for run in (1, 2, 3):
        shot('eevee-%d' % run, 64, engine='BLENDER_EEVEE')

if WHAT == 'fixes':
    from bpy_extras.object_utils import world_to_camera_view
    skin = looks['leather'].node_tree.nodes['Principled BSDF']
    light('dark')
    for value in (.1, .44, .7):
        skin.inputs['Roughness'].default_value = value
        shot('roughness-%02d' % round(value * 100))
    skin.inputs['Roughness'].default_value = .44
    light('bright')
    shells = [o for o in product if o.name.startswith('shell')]
    for lens in (24, 50, 85):                   # the same size in the picture: a longer lens stands further away
        cam.data.lens = lens
        cam.location = around(CAMERA['turn'], CAMERA['height'], CAMERA['distance'] * lens / 85)
        bpy.context.view_layer.update()
        tall = []
        for o in shells:
            seen = [world_to_camera_view(sc, cam, o.matrix_world @ v.co).y for v in o.data.vertices]
            tall.append(max(seen) - min(seen))
        print('LENS %d mm, camera %.2f m away: the near cup looks %.2f times as tall as the far one' % (
            lens, CAMERA['distance'] * SIZE * lens / 85, max(tall) / min(tall)))
        shot('lens-%d' % lens)

about = {'blender': bpy.app.version_string, 'gpu': devices, 'triangles': faces, 'size_m': [round(v, 3) for v in high - low],
         'bounces': sc.cycles.max_bounces, 'noise_threshold_on': sc.cycles.use_adaptive_sampling, 'noise_threshold': sc.cycles.adaptive_threshold,
         'denoiser': sc.cycles.denoiser, 'denoiser_on_gpu': sc.cycles.denoising_use_gpu,
         'denoiser_passes': sc.cycles.denoising_input_passes, 'denoiser_quality': sc.cycles.denoising_quality,
         'camera': CAMERA, 'sets': SETS, 'renders': results}
json.dump(about, open(os.path.join(OUT, WHAT + '.json'), 'w'), indent=1)
