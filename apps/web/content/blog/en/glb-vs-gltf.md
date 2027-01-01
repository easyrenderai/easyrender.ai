---

group: "glb-vs-gltf"
topic: formats
title: "GLB vs glTF: which package should you use?"
description: "GLB vs glTF compared on one real model: file sizes, what breaks when a file goes missing, and which package to send to a store or a developer."
date: 2026-11-25
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "glb vs gltf"
cta: "Start from one product photo, check the free angle preview, and download the finished model as a single GLB."
---

GLB and glTF are the same 3D format in two packages. A GLB is one binary file with the scene, geometry and images inside, while a glTF is a readable JSON file that points to separate .bin and image files. Send a GLB when one file has to travel, and glTF when you need to edit or cache the parts.

![Illustration of a rounded vase, its left half in glaze and its right half in matte grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/glb-vs-gltf/hero.webp "Illustration, not an Easy Render result: a vase drawn half in glaze, half as a clay-and-wireframe mesh.")

## What is the difference between GLB and glTF?

Both follow the [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) from the Khronos Group. The scene description is the same JSON in both: nodes, meshes, materials and the accessors that say where each list of numbers starts. Only the packaging changes.

In a .gltf package, the JSON names its resources by URI. A typical export is `model.gltf`, a `model.bin` with the vertex data and one image per texture. The JSON can also carry that data inline as base64 text, which keeps one file but makes the binary parts about a third larger.

A GLB wraps the same JSON and the binary data in one container. It starts with a 12-byte header: the word glTF, the version 2 and the total length in bytes. Then come a JSON chunk and a binary chunk, each padded to a multiple of 4 bytes.

The two even have their own media types, `model/gltf+json` and `model/gltf-binary`. A server that sends them lets browsers and viewers recognise the file before they read it.

| Package        | Files                          | Readable in a text editor    | Breaks when                              | Best for                           |
| -------------- | ------------------------------ | ---------------------------- | ---------------------------------------- | ---------------------------------- |
| GLB            | 1                              | No, it is binary             | The file is cut short in transfer        | Upload, email, store pages and AR  |
| glTF, separate | 3 or more: .gltf, .bin, images | Yes, the JSON                | A .bin or an image is missing or renamed | Editing, debugging, shared caching |
| glTF, embedded | 1                              | Yes, around a wall of base64 | The file is cut short in transfer        | Tools that want one text file      |

## What changed when we exported the same vase?

We exported the same stoneware vase twice in Blender 5.2.3, once as glTF Binary and once as glTF Separate. The vase has 16,708 triangles and one 1024-pixel WebP colour texture. Nothing else changed between the two exports.

| File in the delivery   | GLB (bytes)     | glTF Separate (bytes) |
| ---------------------- | --------------- | --------------------- |
| Scene JSON             | Inside the file | 2,124                 |
| Geometry buffer (.bin) | Inside the file | 1,702,680             |
| WebP colour texture    | Inside the file | 28,466                |
| Total                  | 1,732,772       | 1,733,270             |

The separate package was 498 bytes larger, less than 0.03%. That difference is the file names written into the JSON, minus the header and padding of the GLB. Packaging alone does not make a model lighter or heavier.

Notice that 98% of those bytes are geometry. If a file is too heavy for a page, the package is the wrong lever, and [how to compress a GLB](/learn/compress-glb) covers the geometry and texture changes that do shrink it.

The embedded variant is the one that grows. Base64 writes every 3 bytes as 4 characters, so the 1,731,146 bytes of buffer and image in this vase would become about 2.31 MB of text.

![The stoneware vase reopened in Blender from its separate glTF export, with the BIN and WebP files next to the JSON](/blog/figures/glb-vs-gltf/vase-gltf-render.jpg "Separate glTF export of the vase reopened in Blender, with the BIN and WebP beside the JSON.")

## What breaks when one file of a glTF goes missing?

We removed one file at a time from copies of the separate export and reopened each copy in a fresh Blender session.

| Copy you opened        | What Blender did                                        |
| ---------------------- | ------------------------------------------------------- |
| GLB by itself          | Loaded the geometry and the image                       |
| glTF with BIN and WebP | Loaded the geometry and the image                       |
| glTF without the WebP  | Loaded the geometry, with an empty 0 by 0 pixel image   |
| glTF without the BIN   | Stopped with a missing resource error naming `vase.bin` |

The missing texture is the dangerous case. Blender opened the vase without complaint, and only the image entry, 0 by 0 pixels, showed that the pixels were gone. A shopper would see a plain grey vase and no error at all.

The missing buffer is loud. The JSON says where every vertex lives but holds none of them, so import stops at once.

A GLB cannot lose a part this way, since there is only one file. It can still be cut short by a failed download, which is why a careful viewer checks the length in the header against the bytes that arrived.

## How do you test a delivery before you send it?

1. Copy only the files you plan to send into a new, empty folder. For a GLB that is one file, and for glTF it is the .gltf, the .bin and every image.
2. Open that copy on a second computer or user account, so no stray texture is picked up from your working folder.
3. Drag the files into a viewer that reports what it loaded. The free [Easy Render 3D viewer](/3d-viewer) takes a .gltf dropped together with its .bin and images, names any file it cannot find, and lists triangles, textures and size under the model.
4. Run the [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) on the same files. It flags a URI it cannot load and data that breaks the specification.
5. Compare the counts with the source. The vase should read 16,708 triangles and one 1024 by 1024 texture in both packages.

## Which package should you send?

| Destination                             | Send           | Why                                                       |
| --------------------------------------- | -------------- | --------------------------------------------------------- |
| Product page, Shopify or WooCommerce    | GLB            | One upload, nothing to keep together                      |
| AR on Android through Scene Viewer      | GLB            | One address opens the whole model                         |
| Email or a shared drive                 | GLB            | Attachments and sync tools can drop or rename loose files |
| A developer who edits materials         | glTF, separate | The JSON is readable and images can be swapped one by one |
| Your own server, one product in colours | glTF, separate | One geometry buffer cached once, one image per colour     |
| A tool that only accepts one text file  | glTF, embedded | One file with readable JSON                               |

Our verdict: send a GLB unless someone has asked for separate files. Most product pages and stores expect one file, and a single file has no paths to break.

The colour case is the one real win for separate files on the web. Four finishes of an oak chair can share one geometry buffer and differ only in the texture, so a returning visitor downloads the buffer once and each new finish as a small image.

## How do you convert between GLB and glTF?

Nothing is lost in either direction, because the content is the same. These are three ways, from the most setup to the least.

- In Blender: import the file, then File, Export, glTF 2.0, and pick glTF Binary (.glb) or glTF Separate (.gltf + .bin + textures) under Format. The [Blender glTF manual](https://docs.blender.org/manual/en/5.1/addons/import_export/scene_gltf2.html) lists every other option.
- From the command line: [glTF Transform](https://gltf-transform.dev/cli) repacks a file with `gltf-transform copy model.glb model.gltf`, and back again with the two names swapped.
- In a browser: the [Easy Render 3D converter](/3d-converter) writes a GLB, or a glTF as one JSON file that carries its own data, on your own device.

After converting, open the result in the same viewer as the original and compare the counts. A re-export can rename textures, so check any page code that still points to the old file names.

## What goes wrong with each package?

| Symptom                                      | Cause                                                   | Fix                                                       |
| -------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------- |
| Grey model after an upload                   | A .gltf uploaded without its images                     | Upload the GLB, or every file with its folder             |
| Texture shows locally, missing on the server | Case differs, such as Image_0.WEBP against Image_0.webp | Match the case in the JSON, since most servers are strict |
| Texture missing after a rename               | The JSON still points to the old file name              | Rename it in the JSON too, or export again                |
| A file with spaces in its name fails         | The URI was written without encoding                    | Use names without spaces, or %20 inside the URI           |
| An upload is rejected as invalid             | A GLB cut short in transfer                             | Download it again and compare the byte count              |

If you do not have a model yet, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares modelling, scanning and starting from one photo. For what sits inside the binary chunk, byte by byte, read [what a GLB file is](/learn/glb-file).

Easy Render delivers every finished model as one GLB, plus a USDZ for AR on iPhone, so there are no loose files to keep together. OBJ, FBX and BLEND are there as extra exports. The angle preview is free with a free account, and the finished model costs credits.

## FAQ

### Is GLB smaller than glTF?

Not by itself: in our test the same vase was 1,732,772 bytes as a GLB and 1,733,270 bytes as separate glTF files, a difference of 498 bytes. Embedded glTF is the exception: base64 text makes the binary parts about a third larger. To make a file smaller, compress geometry or textures instead.

### Can a GLB still refer to external files?

It can, because the specification lets a GLB point to outside images or buffers by URI, although most exporters pack everything inside. Copy the GLB alone into an empty folder and open it offline. If a texture disappears, the file depended on something left behind, and you should export it again with everything embedded.

### Which package should I upload to an online store?

Upload a GLB, because store platforms and AR viewers expect one file per model, and a GLB carries its geometry and textures with it. Loose glTF files depend on paths that an upload form does not keep. For iPhone AR, add a USDZ made from the same GLB, so both show the same model.

### Why does the same model look different in two viewers?

Viewers can differ in lighting, tone mapping or material and extension support. Compare both packages in the same viewer with the same settings to narrow down the cause. If the texture is missing only after moving the export, check its URI and the path of the delivered image.
