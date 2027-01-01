---

group: "compress-glb"
topic: formats
title: "How to compress a GLB and preserve useful detail"
description: "Compress a GLB step by step: find whether geometry or textures make it heavy, shrink that part, and check the lighter file in the same viewer."
date: 2026-11-28
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "compress glb"
cta: "Turn one product photo into a GLB, check the free angle preview first, and compress the finished file with the steps in this guide."
---

To compress a GLB and preserve useful detail, first find what makes it heavy. Shrink the textures if images dominate, or simplify and compress the geometry if the mesh does. Export a copy, compare both files in the same viewer, and keep the smaller one only if edges and surface details still hold up.

![Illustration of a compact keyboard, its left half in real plastic and its right half in matte grey clay under a white wireframe mesh that gets simpler towards the edge, on a dark background](/blog/illustrations/compress-glb/hero.webp "Illustration, not an Easy Render result: a keyboard drawn half in plastic, half as a clay mesh that loses triangles towards one side.")

## What makes a GLB file large?

A GLB holds two kinds of heavy data: geometry and images. Geometry is the list of vertices and triangles, stored as plain numbers unless a compression extension is used. Images are the textures, usually stored as JPEG, PNG or WebP files inside the GLB.

Uncompressed geometry costs about 100 bytes per triangle in a typical export. In our Blender 5.2.3 tests, a stoneware vase carried 1,702,680 bytes of geometry for 16,708 triangles, about 102 bytes each. Removing 8,114 triangles from a coffee table saved 824,112 bytes, again about 102 bytes per triangle.

That rule of thumb is useful before you open any tool. A model of 100,000 triangles carries roughly 10 MB of geometry on its own, which is already the whole budget [Google's Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) recommends for AR on Android.

Textures are the opposite case. The same vase had one 1024-pixel WebP colour texture of 28,466 bytes, under 2% of the file. A 4096-pixel PNG of the same surface can weigh several megabytes, and then the images dominate.

| Part of the GLB           | What drives its size                    | Typical first fix                           |
| ------------------------- | --------------------------------------- | ------------------------------------------- |
| Geometry                  | Triangle count, about 100 bytes each    | Simplify, then Draco or Meshopt compression |
| Colour texture            | Pixel size and image format             | Resize to 2048 or 1024, then WebP or JPEG   |
| Roughness and normal maps | Number of maps and their pixel size     | Resize them more than the colour map        |
| Animation                 | Keyframes per second and animated nodes | Resample the animation, or remove it        |

## How do you find out what dominates your file?

Open the file in a tool that lists its parts before you change anything. The free [Easy Render 3D viewer](/3d-viewer) shows triangles, vertices, materials, textures and file size under the model, and it opens compressed files too.

From the command line, `gltf-transform inspect model.glb` from [glTF Transform](https://gltf-transform.dev/cli) prints every mesh and texture with its size. Add up the texture sizes and compare them with the total.

Our rule: if the textures are more than half of the file, start with them. Otherwise start with the geometry, because the texture work will barely move the number.

## What did simplifying one model change?

We imported our coffee table in Blender 5.2.3 and exported it twice with the same GLB settings. Applying a Decimate ratio of 0.5 reduced 16,228 triangles to 8,114. The two exports went from 1,687,180 to 863,068 bytes, about 49% less.

These are the sizes of the two Blender exports. The GLB on our site uses a separately prepared encoding, so it is a different baseline.

![Baseline export](/blog/figures/compress-glb/coffee-baseline-quarter.jpg "Baseline export: 16,228 triangles, reopened in Blender.")
![Same camera after decimation](/blog/figures/compress-glb/coffee-decimated-quarter.jpg "Decimated export: 8,114 triangles, rendered with the same camera and lights.")

Half the triangles almost halved the file, which confirms the geometry was the heavy part. The rounded top kept its outline, so this model had triangles to spare. A chair with thin spindles would have less room, because each spindle needs its triangles to stay round.

## How do you simplify the geometry in Blender?

1. Open the GLB and save an editable copy of the project.
2. Select the object, add a Decimate modifier and choose Collapse. In our comparison we used a ratio of 0.5.
3. Rotate the result and inspect the rim and supports. Apply the modifier on the delivery copy before exporting.
4. Export a new GLB using the same settings as the baseline. Reopen both files in the target viewer and compare transfer size and geometry.

The [Blender manual on the Decimate modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) explains the other two modes. Collapse suits most product models, because it removes triangles where the surface is flat first. Which details must stay geometry is in [low poly vs high poly](/learn/low-poly-vs-high-poly).

The same step works from the command line with `gltf-transform simplify model.glb out.glb --ratio 0.5`. Simplifying only reduces how many triangles there are. Each one still costs its full 100 bytes until you also compress the geometry.

## How do you compress the geometry that is left?

Two glTF extensions store vertices in far fewer bytes. Draco, `KHR_draco_mesh_compression`, gives the smallest files. Meshopt, `EXT_meshopt_compression`, is a little larger but decodes faster on phones.

In glTF Transform they are one command each: `gltf-transform draco model.glb out.glb` or `gltf-transform meshopt model.glb out.glb`. Our measurements on a 69,910-triangle bedside table are in [what a GLB file is](/learn/glb-file), where Draco took 82% off the file.

Both need a viewer that can decode them. Google's model-viewer and three.js read both, while Scene Viewer's documentation lists neither. When a file must open everywhere, keep one plain copy next to the compressed one.

## How do you shrink the textures without losing the grain?

Resize first, then change the format. A 4096-pixel texture rarely shows more detail on a phone screen than a 2048-pixel one, and the file drops to about a quarter. In glTF Transform: `gltf-transform resize model.glb out.glb --width 2048 --height 2048`.

Then convert the images with `gltf-transform webp out.glb small.glb`, which writes the `EXT_texture_webp` extension. WebP is usually much lighter than PNG for photos of wood, fabric or stone. Keep PNG only for maps that need transparency the viewer handles.

File size is only half of the texture cost. Once it is loaded, a texture is decoded into graphics memory at 4 bytes per pixel, whatever format it came in.

| Texture size | Decoded in memory | With mipmaps (about a third more) |
| ------------ | ----------------- | --------------------------------- |
| 1024 × 1024  | 4 MB              | 5.3 MB                            |
| 2048 × 2048  | 16 MB             | 21.3 MB                           |
| 4096 × 4096  | 64 MB             | 85.3 MB                           |

Our vase texture was 28,466 bytes on disk and 4 MB once decoded. The [KHR_texture_basisu extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu) keeps textures compressed in graphics memory too, which matters on older phones with several models on one page.

## How do you choose the next optimisation?

| What dominates                   | First change                                                         | How to check                                       |
| -------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------- |
| Image data                       | Reduce the texture dimensions or choose a supported texture encoding | Check the grain and material in the target viewer  |
| Mesh buffers                     | Decimate a new copy and compare it to the source                     | Inspect silhouettes, holes and thin supports       |
| Several objects repeat materials | Merge identical materials in a delivery copy                         | Compare the visual result and actual transfer size |
| A web viewer rejects the asset   | Check extension support before changing geometry                     | Reopen on the target page and device               |

If you want one command for a quick first pass, `gltf-transform optimize model.glb out.glb --texture-compress webp` chains several of these steps. Check the result as carefully as a manual one.

## What should you check before publishing?

| Symptom                | Next action                                         |
| ---------------------- | --------------------------------------------------- |
| Labels blur            | Restore texture resolution before changing geometry |
| Edges change near legs | Reduce the strength of decimation                   |
| New file fails to open | Check required extensions and validator output      |
| Curves look faceted    | Export again with normals, or simplify less         |

Run the [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) on the new file, then open it on the real page and on a phone. Turn it slowly and look at the details a buyer would zoom into, such as a handle, a seam or a printed label.

If your page has no viewer yet, the guide to [putting a 3D model on your own page](/learn/embed-3d-model-in-website) gives you the code to paste and explains the browser's error messages when the model does not load.

Packaging is not a compression step. A GLB and the same model as separate glTF files weigh almost the same, as [GLB vs glTF](/learn/glb-vs-gltf) shows with one vase.

If you are still choosing how to get a model at all, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares the routes. Easy Render builds a GLB and a USDZ from one product photo, plus OBJ, FBX and BLEND exports, with a free angle preview before you spend credits on the finished model.

## FAQ

### How small should a GLB be?

Use the destination’s upload limit and choose a download budget for the real page and device. Compare time to interaction and the visibility of the details that matter. Our measured smaller export was under one megabyte, but other products and textures need their own test.

### Does fewer triangles always mean fewer bytes?

Triangle count tells you how much geometry is present, while textures and buffer encoding also affect file size. If images account for most bytes, work on them first. Compare the complete before and after downloads under the same export settings and inspect them in the same viewer.

### Should I use Draco or Meshopt?

Use Draco when the smallest download matters most and every viewer you target can decode it. Use Meshopt when the model has to open quickly on phones, since it decodes faster. Neither is read by every viewer, so keep an uncompressed copy for platforms that ask for a plain GLB.

### Should I overwrite the source?

Keep the source and a record of export settings. Test a separate delivery file so you can restore detail without repeating the original modelling work. Test the compressed GLB in the actual destination viewer to confirm textures and details appear clear and intact.
