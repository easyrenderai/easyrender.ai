---

group: "obj-vs-fbx"
topic: formats
title: "OBJ vs FBX: what each file carries and when to send it"
description: "OBJ for a static mesh any 3D tool opens, FBX for rigs, animation and game engines. Export settings, a measured test and how to check the delivery."
date: 2026-12-12
updated: 2026-12-12
author: Jorge Rodríguez
authorType: person
keyword: "obj vs fbx"
cta: "Need a product model to send in OBJ or FBX? Upload one photo and check the free angle preview before you spend credits."
---

Send OBJ when the receiver needs a static mesh with simple materials that almost any 3D tool can open. Send FBX when the handoff includes a skeleton, animation or a hierarchy of parts, or when the receiver works in a game engine such as Unity. Either way, reopen the delivery from an empty folder before you send it.

![Illustration of a small workshop stool with a crossbar between its legs, the left half in pale blue paint and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/obj-vs-fbx/hero.webp "Illustration, not an Easy Render result: a stool drawn half in its paint and half as the mesh both formats carry.")

## What does each format carry?

OBJ is a plain text list of vertices and faces, with materials in a separate MTL file. The [Blender OBJ manual](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html) calls it a popular plain text format with only basic geometry and material support, and lists what it leaves out: armatures, lights, cameras, empties, parenting and transformations.

FBX is a binary scene format. Blender's [FBX manual page](https://docs.blender.org/manual/en/5.2/files/import_export/fbx_legacy.html) describes it as widely used to exchange 3D data between applications, especially animated characters and complex scenes, and names Maya, 3ds Max, Cinema 4D, Unity and Unreal Engine among the programs that read it.

| What you need to send                | OBJ                                     | FBX                                             |
| ------------------------------------ | --------------------------------------- | ----------------------------------------------- |
| Mesh, UVs and normals                | Yes                                     | Yes                                             |
| Materials                            | In a separate MTL text file             | Inside the file, converted from Blender's nodes |
| Texture images                       | Loose files the MTL points to           | Loose files, or embedded in the FBX             |
| Parent and child objects, transforms | No                                      | Yes                                             |
| Skeleton and animation               | No; Blender can write one OBJ per frame | Yes, including baked animation                  |
| What you can read without a 3D app   | Everything: it is text                  | Little: Blender writes it as binary             |

![An OBJ delivery as three parts, the text geometry, the MTL material file and a folder of loose images that must stay next to it, beside an FBX delivery as one binary file with its images embedded, carrying mesh, materials, hierarchy, skeleton and animation](diagram:obj-fbx-packages "What the receiver unpacks. An OBJ is three things that only work together; an FBX can travel as one file.")

## Which one should you send?

Ask the receiver what they will do with the model, then pick from these cases.

- **A static product for a render or a 3D scene:** both work. OBJ is the safer default when you do not know the receiving tool, because almost every 3D program imports it.
- **A game engine:** FBX. The [Unity manual](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) reads both, but says Unity uses FBX as its internal import chain and calls FBX best practice.
- **Anything rigged or animated:** FBX, since OBJ has no skeleton and no animation curves.
- **A product page, a store or AR:** neither. Send a GLB, as explained in [what a GLB file is](/learn/glb-file), with a USDZ for iPhone as covered in [GLB vs USDZ](/learn/glb-vs-usdz).

Our verdict for furniture and decor: OBJ for a designer or a render artist who asked for it, FBX for engines and anything that moves, GLB for everything a shopper sees. A designer on SketchUp Pro 2024 or later may need no conversion at all, as [how to import a GLB into SketchUp](/learn/import-furniture-models-into-sketchup) shows.

## What did we measure on the same model?

We converted one Easy Render bedside table, a 1,302,804-byte GLB, with the conversion script behind Easy Render's OBJ and FBX downloads, run locally in Blender 5.2.3 LTS. Then we moved each download to its own empty folder and reopened it in a fresh Blender scene.

| Delivery      | Files you receive                                   | Size                                   | Reopened with                        |
| ------------- | --------------------------------------------------- | -------------------------------------- | ------------------------------------ |
| OBJ, as a zip | `model.obj`, `model.mtl`, `textures/` with 2 images | 7,638,332-byte OBJ; 2,199,637-byte zip | 69,910 triangles, 1024 px colour map |
| FBX           | `model.fbx` with its images embedded                | 2,850,204 bytes                        | 69,910 triangles, 1024 px colour map |

The text OBJ is the largest single file, nearly three times the FBX, but it compresses well: the zip with every texture was smaller than the FBX. Measure the whole package the receiver downloads, not the main file.

![Two Blender renders of the same dark wood bedside table with two drawers, from the same camera and light, reopened from the OBJ delivery on the left and from the FBX delivery on the right](/blog/figures/obj-vs-fbx/reopen-pair.webp "Renders of the two reopened deliveries of one Easy Render bedside table. Left: OBJ with its MTL and textures folder. Right: FBX with embedded images. Same triangles, same colour map.")

Orientation arrived in two different ways. The OBJ importer stood the table up by adding a 90-degree rotation to the object, while the FBX came in with the rotation already applied to the mesh. Both looked identical, but a script that reads object rotation would see two different values.

## How do you export an OBJ so the textures arrive?

Most broken OBJ deliveries are missing the link between the MTL and the images. The [MTL specification](https://paulbourke.net/dataformats/mtl/) defines `map_Kd` as the line that links a colour texture to the material, and without that line the receiver sees a plain grey or white model.

1. **Unpack the images first.** A model imported from a GLB keeps its textures inside Blender's memory. Use **File → External Data → Unpack Resources** so each image is a real file the MTL can point to.
2. **Export with materials on.** In **File → Export → Wavefront (.obj)**, keep **Materials** checked. **PBR Extensions** adds roughness and metallic values to the MTL.
3. **Set Path Mode to Copy.** The manual says Copy copies each image on export and references it with a relative path, so the folder works on any computer.
4. **Match the receiver's axes.** Blender is Z up; for a Y-up program the manual gives **-Z Forward** and **Y Up**.
5. **Read the MTL.** Open it in a text editor and look for a `map_Kd` line with a relative path such as `textures/oak.jpg`.
6. **Zip the folder** with the OBJ, the MTL and the images, keeping the same structure.

Budget ten minutes the first time. After that it is one export preset and one look at the MTL.

## How do you send an FBX that opens the same elsewhere?

1. **Set Path Mode to Copy and turn on Embed Textures** (the toggle next to it), so the images travel inside the file.
2. **Choose the axes** the receiver uses, as for OBJ, and agree on the unit before you export.
3. **Include only what ships.** Turn on **Selected Objects**, and turn off cameras and lights unless they were asked for.
4. **For animation, keep Bake Animation on** and check the first and last frame of one clip in the receiving program.
5. **Smooth shading:** the manual says **Normals Only** is generally the most accurate when the importer supports custom split normals.

## How do you check the delivery before you send it?

The goal is that the receiver opens the file once and keeps working. Measure it by four numbers you compare before and after: triangles, texture count, the colour map's size and the model's upright position.

1. Copy the delivery to an empty folder, or unzip it there, so nothing on your disk fills a gap.
2. Open it in a fresh scene of the receiving program, or in Blender if you do not have it.
3. Compare triangles and texture count with the source, check the model stands upright and faces front, and zoom on one detail you know.
4. For a quick look without installing anything, the free [Easy Render 3D viewer](/3d-viewer) opens OBJ and FBX files in the browser.

The [Unity manual](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) recommends the same habit: reimport exported FBX or OBJ files into your 3D program to check that everything was exported.

## What goes wrong, and how do you fix it?

| Symptom                                 | Likely cause                                 | Fix                                                            |
| --------------------------------------- | -------------------------------------------- | -------------------------------------------------------------- |
| The OBJ opens grey or white             | The MTL is missing, or has no `map_Kd` line  | Send the MTL and the images; export with Path Mode set to Copy |
| The MTL has no texture line at all      | The images were packed inside the scene      | Unpack the resources to files, then export again               |
| The model lies on its back              | The up axis differs between the two programs | Export with -Z Forward and Y Up for a Y-up program             |
| The model is 100 times too big or small | Centimetres on one side, metres on the other | Agree on the unit, then set the export or import scale         |
| The rig or the animation is gone        | The file was sent as OBJ                     | Send FBX with Bake Animation on                                |
| The FBX arrives without textures        | Path Mode left on Auto, images not embedded  | Set Path Mode to Copy and turn on Embed Textures               |
| Hard, faceted shading                   | Normals or smoothing were not exported       | Export normals; for FBX, try Smoothing set to Normals Only     |

Fix one cause per export and recheck in the empty folder. Two changes at once make it impossible to tell which one worked. If you received the file instead of exporting it, see [how to open an OBJ and get its colour back](/learn/obj-file).

## Where does Easy Render fit?

Easy Render builds a product model from one photo and delivers a GLB and a USDZ, with OBJ, FBX and BLEND as extra downloads. The OBJ comes as a zip with the OBJ, the MTL and a textures folder, and the FBX carries its images inside.

A colour change made in the material editor is written into the texture of both, so the receiver sees the finish you chose.

If you still need the model, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares the routes. For the wider family of formats, read [3D file formats for web, AR and editing](/learn/3d-file-formats), and [how to export GLB from Blender](/learn/blender-export-glb) covers the web side of the same handoff. The free [Easy Render 3D converter](/3d-converter) writes an OBJ from a GLB in your browser.

## FAQ

### Is FBX always smaller than OBJ?

No: in our test the FBX was 2.85 MB and the text OBJ 7.64 MB, but the zipped OBJ package with its textures was 2.20 MB. Size depends on the mesh, the textures and the export options. Compare the complete package the receiver downloads, with every image, rather than the main file alone.

### Can an OBJ file carry animation?

Not as a rig or as animation curves. Blender can export a numbered OBJ for every frame of a range, which gives the receiver a sequence of static meshes and a lot of files. For a character, a moving part or anything with a skeleton, send FBX, or GLB when the animation has to play on the web.

### Which format should I send to Unity?

FBX. Unity reads OBJ and FBX, but its manual says FBX is its internal import chain and recommends it whenever possible. Export with Path Mode set to Copy and Embed Textures on, agree on the axes and the unit, then reimport the file once to check it before the handoff.

### Should I use OBJ or FBX on my online store?

Neither. Store viewers and Android AR read GLB, and iPhone AR reads USDZ. Keep OBJ and FBX for handoffs to designers, render artists and game developers, and give the store a GLB made from the same source, so every version shows the same product.
