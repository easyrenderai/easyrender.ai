---

group: "blender-export-glb"
topic: formats
title: "How to export GLB from Blender with textures"
description: "Export a GLB from Blender with its textures: the material setup and export settings that work, how to reopen the file, and how to fix missing colour."
date: 2026-12-04
updated: 2026-12-04
author: Jorge Rodríguez
authorType: person
keyword: "blender export glb"
cta: "No Blender scene to export yet? Upload a product photo and check the free angle preview before any GLB is built."
---

To export a GLB with textures from Blender, connect your image maps to a Principled BSDF material, then choose **File → Export → glTF 2.0** and set the format to **glTF Binary (.glb)**. Reimport the file into a new Blender scene before you send it. If the model opens but looks plain, check the **Base Color** connection first.

![Illustration of a small bookshelf speaker, the left half in blue-grey painted finish and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/blender-export-glb/hero.webp "Illustration, not an Easy Render result: a speaker drawn half as its painted finish and half as the wireframe mesh that a GLB export carries.")

## What should you prepare before exporting?

A GLB holds triangles, materials, textures and animation, and nothing that Blender only computes on the fly. The [Blender glTF exporter manual](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) says that quads and n-gons become triangles on export, and that curves and other non-mesh data must be converted to meshes first.

1. **Convert what is not a mesh.** Text, curves and metaballs need **Object → Convert → Mesh**, or they will not travel.
2. **Apply rotation and scale.** Press **Ctrl+A → All Transforms** on each object, so the exported file does not carry a stray rotation or a scale of 0.01.
3. **Check face direction.** In Edit Mode, **Mesh → Normals → Recalculate Outside** fixes faces that point inwards and show as black patches in a viewer.
4. **Name objects and materials.** Clear names make the reimported file easy to check and the glTF readable if someone inspects it.
5. **Save a copy of the `.blend` file.** The GLB is a delivery file. Keep the editable scene for the next change.

## Which material settings survive the export?

Switch to the **Shading** workspace and select the object. In the Shader Editor, make sure a **Principled BSDF** feeds the material output, then check each map against the table.

| Map                    | Where it connects                                         | What to verify                                         |
| ---------------------- | --------------------------------------------------------- | ------------------------------------------------------ |
| Base colour            | Image Texture to **Base Color**                           | The right colour image, with UV coordinates            |
| Normal                 | Image Texture through a **Normal Map** node to **Normal** | Image set to **Non-Color**, node left on Tangent Space |
| Metallic and roughness | Green channel to Roughness, blue channel to Metallic      | Image set to **Non-Color**, channels split correctly   |
| Ambient occlusion      | Red channel into a **glTF Material Output** node          | Optional: Blender does not show it, the file keeps it  |

The manual recommends splitting a packed map with a **Separate Color** node and wiring green to Roughness and blue to Metallic. That matches the glTF layout, so the exporter can copy the image as it is instead of rebuilding it.

When a material depends on procedural noise or nodes the exporter cannot read, bake the look into image maps first and wire those images into the setup above. The Cycles [texture baking panel](https://docs.blender.org/manual/en/5.2/render/cycles/baking.html) bakes colour, normal and roughness. Test one material before you rework all of them.

## Which export settings should you use?

Open **File → Export → glTF 2.0 (.glb/.gltf)**. These are the settings we use for a first export of a product model, all names as they appear in the exporter panel.

| Section        | Setting          | Value for a first export                        |
| -------------- | ---------------- | ----------------------------------------------- |
| Format         | Format           | glTF Binary (.glb)                              |
| Include        | Selected Objects | On, after selecting everything that should ship |
| Transform      | +Y Up            | On, the glTF convention                         |
| Data, Mesh     | Apply Modifiers  | On, so the file has the mesh you see            |
| Data, Mesh     | UVs and Normals  | On                                              |
| Data, Material | Materials        | Export                                          |
| Data, Material | Images           | Automatic, or JPEG for smaller files            |
| Compression    | Draco            | Off for the first test                          |

Two settings deserve a note. If you choose WebP for images, the manual warns that every texture is saved as WebP with no PNG or JPEG fallback, so check your viewer reads it. **Remember Export Settings** stores the panel in the `.blend` file, which keeps the next export identical.

## How do you export and verify the GLB?

1. **Select the deliverable.** Include every mesh you want to ship and look over the main details in Material Preview.
2. **Export as binary.** Use the settings above and save the `.glb` file.
3. **Reopen only the GLB.** Put it alone in an empty folder, start a new Blender scene and use **File → Import → glTF 2.0**. Check both sides, seams, logos and transparent parts in Material Preview.
4. **Validate the structure.** Drop the file into the [Khronos glTF Validator](https://github.khronos.org/glTF-Validator/), which reports errors and warnings in the asset itself.
5. **Test where it will be used.** Open the same file in the viewer your buyers will see, under its own lighting.

The validator checks structure, not looks, so step 5 still matters. For a quick look without Blender, the [Easy Render online 3D viewer](/3d-viewer) opens a GLB in the browser without uploading it. For a store, test one draft product first, as described in [how to add 3D models to Shopify](/learn/shopify-3d-models).

## Why does the GLB open without its colour texture?

In Blender 5.2.3 LTS, we re-exported an existing Easy Render chair twice. For the second export, we disconnected only the Base Color image in a copy of the material.

Both files reimported on their own with 24,268 polygons. The second file still embedded one image, but its material had no base-colour texture reference.

![Two Blender renders of the same chair, with the original color texture on the left and its test copy on the right](/blog/figures/blender-export-glb/base-color-test.webp "Blender renders of two GLB reimports under the same camera and light. Left uses the connected color texture. Right uses a test copy whose Base Color image connection was removed before export.")

| Reopened from its own folder            | Images embedded | Base colour texture attached |
| --------------------------------------- | --------------- | ---------------------------- |
| Original material                       | 2               | Yes                          |
| Copy with the colour input disconnected | 1               | No                           |

An embedded image count alone does not prove the right map is wired. Check the material in the reopened file and look for the photo details you expect, or read the references in the JSON against the [glTF material specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#metallic-roughness-material).

## What should you fix when the export looks different?

| Symptom                                  | What to check                                   | Change to test                                                            |
| ---------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------- |
| A part is white or flat                  | Colour image or material slot missing           | Reconnect Base Color and check the mesh's material slot                   |
| Details look embossed the wrong way      | Normal-map convention or node setup             | Keep Tangent Space; for a DirectX map, invert the green (Y) channel       |
| The material looks too shiny or metallic | Roughness and metallic channels or colour space | Green to Roughness, blue to Metallic, both as Non-Color                   |
| A logo moves or repeats                  | UV map selection and Mapping node               | Confirm the active UV map, then test the transform in the viewer          |
| A piece is missing                       | Selection, or a curve that was never converted  | Convert to mesh, add it to the selection and re-export                    |
| The model is tiny, huge or lying down    | Unapplied scale or rotation                     | Apply All Transforms and keep +Y Up on                                    |
| A label's cut-out edge looks solid       | Alpha connection                                | Route image Alpha through **Math → Round**; the alpha mode becomes `MASK` |
| You see the inside of a thin part        | Backface Culling setting                        | Leave Backface Culling off so the material exports as double-sided        |

Change one variable per export, and when several files fail, start with the simplest one that shows the problem. The manual's sections on [normal maps](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#normal-map) and [alpha modes](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#alpha-modes) cover the last cases in detail.

## How light should the GLB be?

Size depends on where the file goes. Shopify's [3D model brief](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) asks for about 4 MB and accepts 15 MB at most, and Google's [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) recommends at most 100,000 triangles and 2048-pixel textures, with 30,000 to 50,000 triangles as the ideal range.

Export uncompressed first and confirm it looks right, then shrink a copy. [How to compress a GLB](/learn/compress-glb) compares Draco, Meshopt and texture resizing with measured results. For what sits inside the file, read [what a GLB file is](/learn/glb-file), and [how to make a 3D model](/learn/how-to-make-a-3d-model) if you have not built the model yet.

## FAQ

### Does GLB include every texture used in my Blender scene?

The binary export packs the images that the exported materials reference. Blender can leave a map out when the exporter cannot read its node setup or the map does not feed a supported input. Reopen the GLB on its own and check that the materials still show the details your final viewer needs.

### Should I enable compression before checking the first export?

Start with an export your destination viewer supports and verify the materials and geometry. Try compression on a second copy and check that the viewer supports the extension it uses. Compare both the file weight and the visible quality on the device the customer will use.

### Can I use the GLB as my editable master file?

Keep the `.blend` file and its source textures for revisions. The GLB is a delivery file and stores material information in the glTF representation. Keep the export settings with the source, then re-export and recheck the result whenever you change the mesh or its materials.
