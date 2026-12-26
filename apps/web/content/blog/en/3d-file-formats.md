---

group: "3d-file-formats"
topic: formats
title: "3D file formats for web, AR and editing"
description: "Compare 3D file formats by job: GLB for web viewers, USDZ for iPhone AR, editing formats for artists, and how to check that textures survive the handoff."
date: 2026-11-22
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "3d file formats"
cta: "Have a product photo and a viewer that wants GLB or USDZ? Check the free angle preview first."
---

Use GLB for a web product viewer and Android AR, and USDZ for AR Quick Look on iPhone and iPad. Use OBJ only for static shapes, FBX for rigs and animation between editing tools, and keep the editable source file. Then reopen one export in the recipient's app and compare orientation, materials and motion against a reference.

![Illustration of a stack of machined discs, the left half in solid grey and the right half under a fine white wireframe mesh, on a dark background](/blog/illustrations/3d-file-formats/hero.webp "Illustration, not an Easy Render result: a stack of discs drawn half as a finished surface and half as its wireframe mesh, like one model saved in two formats.")

## Which 3D file format should you use for each job?

Pick the format from where the file will be opened, not from what your tool exports by default. A file that opens can still lose its textures, its animation or its orientation on the way.

| Job                                 | Format to send                     | Check on delivery                         |
| ----------------------------------- | ---------------------------------- | ----------------------------------------- |
| Product viewer on a web page        | GLB                                | Textures load, first frame looks right    |
| AR on Android through Scene Viewer  | GLB                                | Triangle count, texture size, file weight |
| AR Quick Look on iPhone and iPad    | USDZ                               | Opens from Safari on a real device        |
| Static shape for another 3D program | OBJ with its MTL and texture files | Relative paths, normals and axis          |
| Rig and animation between tools     | FBX, if both tools support it      | Rig, clip names and material mapping      |
| Editing your own model later        | The native project, such as BLEND  | External textures saved beside it         |
| Inspecting or hand-editing a glTF   | glTF, with its BIN and images      | All files travel together in one folder   |

Most product pages need two files: a GLB for the browser and Android, and a USDZ for Apple devices. [GLB vs USDZ](/learn/glb-vs-usdz) shows how to convert one into the other and keep them in step. Everything else is for people who will keep editing the model.

## What does each format actually store?

The differences that matter are materials, animation and whether the file travels alone. The table sums up what the specifications and the Blender manual say about each one.

| Format | Materials and textures                         | Animation                 | One file?               |
| ------ | ---------------------------------------------- | ------------------------- | ----------------------- |
| GLB    | PBR metallic-roughness, images inside the file | Yes, skins and morphs too | Yes                     |
| glTF   | Same as GLB, images as separate files          | Yes                       | No: .gltf, .bin, images |
| USDZ   | USD materials, PNG, JPEG, EXR or AVIF images   | Yes                       | Yes, a zip archive      |
| OBJ    | Basic materials in a separate MTL file         | No                        | No: .obj, .mtl, images  |
| FBX    | Converted to and from simpler material slots   | Yes, its main use         | Can hold textures       |
| STL    | None, shape only                               | No                        | Yes                     |

GLB is the binary package of glTF 2.0. The [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fixes the conventions: metres for distances, +Y as up, and PBR materials described by base colour, metallic and roughness values. Those fixed rules are why one GLB looks much the same across viewers.

USDZ is Apple's AR format, built on Pixar's USD. The [OpenUSD USDZ specification](https://openusd.org/release/spec_usdz.html) defines it as an uncompressed, unencrypted zip archive whose files each start at a multiple of 64 bytes. It is also read-only: to edit one, you unpack it first.

OBJ is plain text with basic geometry and material support. The [Blender OBJ manual](https://docs.blender.org/manual/en/latest/files/import_export/obj.html) lists what it cannot hold: armatures, lights, cameras, empty objects, parenting or transformations. Its materials live in a separate MTL file that points to image files by path.

If a supplier has just sent you one, start with [what an OBJ file is and which files must come with it](/learn/obj-file).

FBX is mainly used to move character animation between programs. The [Blender FBX manual](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html) notes that its material model is a fixed, simpler one, so node-based shading is converted on the way in and out.

## Which format does each platform accept?

Every destination sets its own limits, and those limits decide the export settings more than the format name does. These are the published numbers for three common destinations, read on 30 November 2026.

| Destination                   | Format          | Published limits                                                      |
| ----------------------------- | --------------- | --------------------------------------------------------------------- |
| Shopify product media         | GLB             | About 4 MB recommended, 15 MB at most                                 |
| Google Scene Viewer (Android) | glTF 2.0 or GLB | Up to 100,000 triangles, 2048 px textures, 10 MB, one UV map per mesh |
| Apple AR Quick Look           | USDZ            | iOS 12, iPadOS 12 or visionOS 1 and later                             |

Shopify's page on [hiring a 3D modelling expert](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) gives the GLB sizes. Google's [Scene Viewer requirements](https://developers.google.com/ar/develop/scene-viewer) add that 30,000 to 50,000 triangles is the ideal range and that only the first animation in a file plays. Apple's [Quick Look gallery](https://developer.apple.com/quick-look-gallery/) lists the system versions.

## How do you make a handoff checkable?

Ask which importer and which version the recipient will use before you export. "Blender 4.5" or "Unity with glTFast" tells you more than "a 3D program".

1. Send one real asset first, with a still image of how it should look and the expected up axis.
2. Put every external file in the same folder: the BIN and images for glTF, the MTL and images for OBJ.
3. For a rig, name one clip and its frame range, so the recipient can check that exact motion.
4. Ask the recipient to open it on a machine that has never seen your working folder.
5. Compare it in neutral light, from the front, the back and underneath.

A file that opens is only the first check. Materials can arrive flat and clips can arrive missing while the file still loads without an error.

## What changed when we removed a file?

We exported the same Easy Render vase as GLB and as glTF with separate files, then re-imported each version into a clean Blender scene. Then we deleted one resource at a time from the glTF folder.

| Test                                 | Result in Blender                        |
| ------------------------------------ | ---------------------------------------- |
| GLB reopened by itself               | Geometry and texture loaded              |
| glTF with its BIN and WebP resources | Geometry and texture loaded              |
| glTF without the WebP texture        | Geometry loaded, the texture was missing |
| glTF without the BIN buffer          | Import failed                            |

![An exported vase GLB reopened in Blender](/blog/figures/3d-file-formats/blender-reopen.jpg "We reopened a GLB exported from the Easy Render vase on a clean Blender scene and rendered this inspection view.")

The lesson is about packaging, not quality. A glTF is only as complete as the folder it travels in, while a GLB carries its buffer and images inside. In a second test, a bedside table exported as FBX kept its image texture, while the OBJ from the same scene had an MTL file that referenced no image.

## What goes wrong after a conversion, and how do you fix it?

| Symptom                          | Likely cause                                   | Fix                                                   |
| -------------------------------- | ---------------------------------------------- | ----------------------------------------------------- |
| Grey or white surfaces           | Texture paths missing, or material not mapped  | Send the images with relative paths, or export GLB    |
| Object lying on its side         | Z-up source read as Y-up, or the reverse       | Set the up axis in the exporter, then re-export       |
| Opens on one device only         | An extension the other viewer does not read    | Export a plain version without that extension         |
| glTF does not open after sending | The BIN file was left behind                   | Send the whole folder, or switch to GLB               |
| An animation clip is missing     | Format without animation, or clip not exported | Use GLB or FBX and export the named clip              |
| Metal or wood looks flat         | Roughness and metallic maps lost in conversion | Check which maps the importer reads, rebake if needed |

The axis problem is the most common one. Blender works with Z up, glTF with Y up, and OBJ and FBX exporters let you choose, so a wrong pair of settings lays the model on its back.

## How do you convert between formats without losing work?

Convert from the richest file you have, never from a converted copy. Going from GLB to OBJ drops the metallic and roughness maps, and going back to GLB will not bring them back.

Blender imports and exports GLB, glTF, OBJ, FBX and USD, which covers most conversions. For a quick check without installing anything, the [Easy Render 3D converter](/3d-converter) writes an open model as GLB, glTF, OBJ, PLY or USDZ in the browser. The [online 3D viewer](/3d-viewer) opens ten formats so you can inspect the result before you send it.

If you start from a product photo, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares the routes. Easy Render gives you a GLB and a USDZ for each finished model, with OBJ, FBX and BLEND as extra exports.

For the details of the two web formats, read [what a GLB file is](/learn/glb-file) and [what a USDZ file is](/learn/usdz-file), and [GLB vs glTF](/learn/glb-vs-gltf) for when to keep the files separate. For the two editing formats, [OBJ vs FBX](/learn/obj-vs-fbx) explains when to send each.

## FAQ

### Which 3D file format is best for a product page?

GLB for the web viewer and Android AR, plus USDZ if you want AR Quick Look on iPhone and iPad. GLB packs geometry, materials and textures into one file that browsers load directly. Keep it light: Shopify recommends about 4 MB, and Scene Viewer suggests at most 100,000 triangles and 2048-pixel textures.

### Does GLB always include textures?

A GLB can hold its images inside the file, but an exporter can also write references to outside images, as the glTF specification allows. To check, copy the GLB alone into an empty folder, disconnect the network and open it. If any surface turns grey, re-export with the images packed in.

### Can OBJ carry animation?

No. OBJ stores static geometry, texture coordinates, normals and a link to an MTL material file, and Blender's manual lists no support for armatures, cameras or transformations. If the recipient needs a skeleton and clips, send GLB or FBX, and ask them to play one named clip to confirm the frame range and motion.

### Do I need to keep the original project file?

Yes: keep the native project, its external textures and the export settings you used. GLB, USDZ and OBJ are delivery files, and each conversion can drop something. When the model needs a change, edit the source, export again with the same settings, and repeat the same check in the recipient's app.
