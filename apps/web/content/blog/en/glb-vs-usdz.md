---

group: "glb-vs-usdz"
topic: formats
title: "GLB vs USDZ: which you need and how to convert GLB to USDZ"
description: "GLB runs the web viewer and Android AR, USDZ opens AR Quick Look on iPhone. How to convert GLB to USDZ and check both show the same product."
date: 2026-12-10
updated: 2026-12-10
author: Jorge Rodríguez
authorType: person
keyword: "glb to usdz"
cta: "Want the GLB and the USDZ from one product photo? Upload it and check the free angle preview before anything is built."
---

Use GLB for the 3D viewer on your product page and for AR on Android, and USDZ for AR Quick Look on iPhone and iPad. A store that offers AR on both phones needs both files. Convert one master GLB to USDZ, name both with the SKU and revision, and check each one on its own device.

![Illustration of a faceted octagonal planter with a domed top, the left half in a warm terracotta finish and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/glb-vs-usdz/hero.webp "Illustration, not an Easy Render result: a planter drawn half in its finish and half as the mesh that both files carry.")

## What is the difference between GLB and USDZ?

Both files hold the same kind of content: a mesh, its materials and the texture images. They differ in who wrote the standard, how the file is packed and which devices open it without help.

| Point               | GLB                                               | USDZ                                                       |
| ------------------- | ------------------------------------------------- | ---------------------------------------------------------- |
| Standard            | Binary glTF 2.0, from Khronos                     | A package of OpenUSD, the format Pixar started             |
| How it is packed    | 12-byte header, a JSON chunk, then a binary chunk | A zip with zero compression, each file aligned to 64 bytes |
| Texture images      | PNG and JPEG in the core specification            | PNG, JPEG, EXR and AVIF                                    |
| Opens on its own in | Web viewers, Android Scene Viewer                 | AR Quick Look on iPhone, iPad and Apple Vision Pro         |
| Editing             | Readable JSON, rebuilt by most 3D tools           | Read-only: unpack it, edit, then package it again          |

The GLB row comes from the [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), which also fixes the axes: +Y is up, the front faces +Z, and distances are in metres. The USDZ row comes from the [USDZ specification](https://openusd.org/release/spec_usdz.html). For a full tour of each file, read [what a GLB file is](/learn/glb-file) and [what a USDZ file is](/learn/usdz-file).

## Which file does each part of a product page need?

Think of the product page as several places where a shopper can meet the model. Each one reads one format.

| Where the shopper sees it                    | File   | What reads it                  |
| -------------------------------------------- | ------ | ------------------------------ |
| 3D viewer on the page, any browser           | GLB    | A viewer such as model-viewer  |
| AR on an Android phone                       | GLB    | Google Scene Viewer            |
| AR on an iPhone or iPad                      | USDZ   | Apple AR Quick Look            |
| A file sent by Messages or Mail to an iPhone | USDZ   | Quick Look in the app          |
| Product media on Shopify                     | Either | Shopify converts so both exist |

The sources agree on this split. Google's [Scene Viewer documentation](https://developers.google.com/ar/develop/scene-viewer) lists glTF 2.0 and GLB as its formats. Apple's [AR Quick Look page](https://developer.apple.com/augmented-reality/quick-look/) says Safari, Messages, Mail, News and Notes use Quick Look to show USDZ files.

## Do you always need both files?

No. Decide by the experiences the page offers, then deliver only what those need.

- **A 3D viewer and no AR:** the GLB is enough.
- **AR on both phones from your own page:** a GLB, plus either your own USDZ or a viewer that builds one. The [model-viewer documentation](https://modelviewer.dev/docs/) says that without `ios-src` it generates a USDZ on the fly when the AR button is pressed.
- **A Shopify store:** Shopify's [product media page](https://help.shopify.com/en/manual/products/product-media/product-media-types) accepts GLB and USDZ and converts files so that both versions exist.
- **A model you send to an iPhone user:** the USDZ, because it opens straight from the message.

Our verdict: keep the GLB as the file you manage, and treat the USDZ as a copy you make from it. When a platform builds the USDZ for you, still open that copy on an iPhone once per product.

## How do you keep the GLB and the USDZ in step?

Most mismatches come from two files edited at different times. The fix is a rule, not a tool: one master GLB per product revision, and a USDZ made from it, never edited by hand.

![One master GLB named with the SKU and revision feeds the viewer on the product page and AR on Android, and is converted once per revision into a USDZ with the same name for AR on iPhone and iPad, followed by three checks on the pair](diagram:glb-usdz-pairing "One master, one copy. The checks at the bottom are the ones in the steps further down this guide.")

1. **Name both files with the SKU and revision**, for example `oak-stool-r3.glb` and `oak-stool-r3.usdz`, so a stale copy is visible in a file list.
2. **Convert after every change** to the master, even a colour tweak, and replace both files in the same upload.
3. **Store them side by side** in the same folder or product record, so nobody updates one and forgets the other.

Easy Render follows the same rule. It stores one GLB for each finished model and builds the USDZ from that GLB when you download it, on your own device, writing the textures as PNG or JPEG. The two files always describe the same model, the same geometry and the same textures.

## What changed when we converted one GLB to USDZ?

We took the swivel chair GLB from our showcase, converted it to USDZ in Blender 5.2.3 LTS and reopened both files in fresh scenes. We then listed what sits inside the USDZ archive.

| File              | Size on disk    | Triangles after reopening | Texture images inside      |
| ----------------- | --------------- | ------------------------- | -------------------------- |
| swivel-chair.glb  | 680,936 bytes   | 24,268                    | 1024 px and 512 px         |
| swivel-chair.usdz | 1,518,243 bytes | 24,268                    | 1024 px and 512 px, stored |

The geometry and both images survived. The USDZ came out a little over twice the size, because the archive stores its files with zero compression, as the specification requires, and the mesh layer alone took 1,299,385 bytes.

One detail is worth checking in any conversion: a converter may copy each image in the format it had inside the GLB. The USDZ specification lists PNG, JPEG, EXR and AVIF, so list the archive and make sure the images are one of those before the file reaches a phone.

## How do you check that both files show the same product?

Plan about fifteen minutes per product the first time and five once you have a routine. The goal is simple to measure: on every device, the shopper sees the same shape, the same finish and the same variant.

1. **Read the GLB.** Drop it into the free [Easy Render 3D viewer](/3d-viewer) and note the triangle count, the number of textures and the file size.
2. **Read the USDZ in the same viewer.** It opens USDZ too, so you can compare the counts side by side. A different triangle count means the files come from different masters.
3. **List the archive.** Copy the USDZ, rename the copy to `.zip` and open it. Check that the images are PNG or JPEG and that one USD layer comes first.
4. **Open the page on an iPhone and an Android phone.** Tap the AR button on each and look at the front, the finish in daylight and the colour of the variant you selected.
5. **Write it down.** One row per SKU with the revision, the date and the phones you used.

If the USDZ is missing, the free [Easy Render 3D converter](/3d-converter) writes one from a GLB in your browser, without uploading the file.

## What goes wrong with a GLB and USDZ pair?

| Symptom                                       | Likely cause                                               | Fix                                                                      |
| --------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| The iPhone shows last season's colour         | The USDZ was made from an older revision                   | Convert again from the current master and replace both files             |
| Quick Look opens the shape without its colour | Texture images in a format the USDZ list leaves out        | Convert with PNG or JPEG textures and list the archive again             |
| The model faces sideways on one device only   | The axes changed in a conversion                           | Reconvert from the master; glTF expects +Y up and the front facing +Z    |
| The wrong variant opens in AR                 | The page still points at another variant's file            | Attach both files to the variant SKU, not only to the product            |
| Android AR is slow or refuses the model       | The GLB is heavier than Scene Viewer recommends            | Aim for 100,000 triangles, 2048 px textures and about 10 MB, then retest |
| No AR button on the iPhone                    | `ar` is missing or `quick-look` was left out of `ar-modes` | Add `ar` and keep `quick-look` in the list                               |

For the heavy-file row, [how to compress a GLB](/learn/compress-glb) compares the methods with measured results. If the question is packaging rather than devices, [GLB vs glTF](/learn/glb-vs-gltf) covers the one-file and three-file versions of the same model.

## Where does a store start?

If you have no model yet, start from [how to make a 3D model](/learn/how-to-make-a-3d-model), which compares scanning, modelling and building one from a photo. To host the pair outside your store, [Sketchfab alternatives for publishing 3D models](/learn/sketchfab) compares the hosted options.

Easy Render takes the photo route: you check the free angle preview with a free account, no card, and the finished model comes as a GLB and a USDZ, with AR included and OBJ, FBX and BLEND as extra exports. For the Shopify upload itself, [how to add 3D models to Shopify](/learn/shopify-3d-models) walks through the product media screen.

## FAQ

### Is USDZ higher quality than GLB?

Neither format is higher quality on its own: both store a mesh, physically based materials and texture images, so the same model can look the same in both. Differences come from the conversion: texture format, axes and material settings. Compare both files on their target devices instead of trusting either format by name.

### Can an Android phone open a USDZ file?

Not in Google's own AR viewer. Scene Viewer lists glTF 2.0 and GLB as the formats it loads, so Android shoppers need the GLB. A page that offers AR on both kinds of phone serves the GLB to Android and the USDZ to iPhone, which model-viewer handles from one tag.

### Can I turn a USDZ back into a GLB?

Yes: Blender imports USDZ and exports GLB, and the Easy Render 3D converter reads a USDZ in the browser and writes a GLB. Treat that as a rescue, not a routine. Each conversion is a chance to change axes or materials, so keep a GLB master and make the USDZ from it.

### Which file should I upload to Shopify?

Upload the GLB master. Shopify accepts GLB and USDZ as product media and converts files so that both versions exist for its viewer and for AR. Then open the product page on an iPhone and tap the AR button once, so you see the converted USDZ before your customers do.
