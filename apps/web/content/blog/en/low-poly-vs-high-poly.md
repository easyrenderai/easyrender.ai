---

group: "low-poly-vs-high-poly"
topic: formats
title: "Low poly vs high poly for 3D product viewers"
description: "Low poly or high poly for a product model? Keep geometry where it shapes the outline, bake the rest into textures and test both in your viewer."
date: 2026-12-16
updated: 2026-12-16
author: Jorge Rodríguez
authorType: person
keyword: "low poly vs high poly"
cta: "Start from one product photo, check the free angle preview, then test the finished GLB at gallery size and at full zoom."
---

For a 3D product viewer, use a low-poly mesh that keeps geometry wherever the outline changes: legs, handles, rims and openings. Bake shallow relief into a normal map and leave grain in the colour texture. Then compare the low and high versions at gallery size and at the viewer's closest zoom, on the slowest phone you support.

![Illustration of a twelve-sided lidded container, its left half in warm terracotta and its right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/low-poly-vs-high-poly/hero.webp "Illustration, not an Easy Render result: a faceted container drawn half in its finished material and half as the few large polygons that form it.")

## What is the difference between low poly and high poly?

A 3D model is a surface made of flat polygons, and a product viewer draws every one of them each frame. High poly means many small faces, the kind a sculpt, a scan or a CAD export produces. Low poly means fewer, larger faces chosen so the shape still reads.

The two words are relative. A 20,000-triangle chair is low poly next to a two-million-triangle scan and high poly next to a game prop. What matters is whether the count fits the screen, the device and the distance the buyer will look from.

In practice a product usually has both. The high-poly version is the source you keep, and the low-poly version is the delivery file you publish. Detail moves from one to the other through textures, which is why the choice is less drastic than it sounds.

## How many triangles can a product viewer handle?

No standard fixes one number, but the platforms that open product models publish guidance. These are the figures we found in their own documentation, checked on 2 December 2026.

| Destination              | Geometry guidance                                     | Textures and file                      |
| ------------------------ | ----------------------------------------------------- | -------------------------------------- |
| Google Scene Viewer      | 100,000 triangles recommended, 30,000 to 50,000 ideal | 2048 × 2048 maximum, 10 MB recommended |
| Apple AR Quick Look      | 100K polygons recommended                             | One set of 2048 × 2048 textures        |
| Shopify 3D product media | No triangle figure published                          | GLB of about 4 MB, 15 MB at most       |

Google's [Scene Viewer file requirements](https://developers.google.com/ar/develop/scene-viewer) list the triangle range and the 10 MB size, and its validator treats files over 15 MB as an error. An Apple engineer confirmed on the [Apple developer forums](https://developer.apple.com/forums/thread/693867) that the 100K polygon guidance still holds for AR Quick Look, sized so older iPhones load the model well.

Shopify's [3D model brief](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) sets the file size but no polygon count. Since geometry and textures share that budget, the triangle count you can afford there depends on how heavy your images are.

Our two public showcase models sit well inside the Google and Apple guidance. The coffee table has 16,228 triangles and the bedside table 69,910, each with one material. They are different objects, so neither number is a target for yours.

## Which detail should stay geometry?

Ask one question first: does this detail change the outline from any angle the buyer can reach? If it does, it has to stay in the mesh. A texture can fake a surface, but it cannot move an edge against the background.

![Decision diagram: a detail that changes the outline stays as geometry; relief that catches light goes into a normal map; flat pattern stays in the colour texture](diagram:geometry-or-texture "Where a detail should live. Outline first, then light, then colour.")

Relief that does not touch the outline, such as a seam, a carved groove or stitching, belongs in a normal map. The [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) defines that map as a tangent-space normal texture, so the viewer bends the lighting across a flat face without adding a single triangle.

Pure pattern, like oak grain, a printed fabric or marble veining, needs neither. It lives in the base colour texture, and its sharpness depends on the texture's pixels, not on the mesh.

Round parts are where low poly shows first. A rim is drawn as straight segments, and the number it needs depends on how large it appears on screen.

![Three outlines of the same round rim drawn with 8, 16 and 48 straight segments](diagram:silhouette-segments "The same rim with 8, 16 and 48 segments. Corners show at 8; past 16 the outline only changes when the viewer zooms in.")

Spend segments on what the buyer sees in profile: the rim of a bowl, the curve of an armrest, a round table top. A flat underside or the inside of a drawer that never opens can lose most of its faces.

## How do you reduce a high-poly model step by step?

In Blender, the Decimate modifier does the reduction, and the [Blender manual on Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) describes its three modes. The modifier shows the number of faces left, which is the figure to record for each version.

1. **Save a copy.** Keep the high-poly file untouched. Every reduction is made on a duplicate.
2. **Collapse first.** Add Decimate, choose Collapse and start at a Ratio of 0.5, which keeps half the faces. Turn on Symmetry for products that are symmetrical on one axis, so both sides lose detail evenly.
3. **Protect the outline.** Put the edges of handles, rims and leg ends in a vertex group, select it in the modifier and lower Factor. Those parts then keep more of their triangles.
4. **Use Planar for flat panels.** A cabinet side or a tabletop reduces better with Planar mode. Raise Angle Limit slowly and set Delimit to Seam and UVs, so texture seams survive.
5. **Inspect, then apply.** Rotate the result in Material Preview against the original, apply the modifier and export the low-poly GLB.

Un-Subdivide, the third mode, only suits meshes built on a regular grid, such as a model that was subdivided and never edited. The manual warns that extra edits after subdividing give unexpected results.

Without Blender, [glTF Transform's simplify function](https://gltf-transform.dev/modules/functions/functions/simplify) does the same on a GLB from the command line. It aims at a target ratio and stops early once an error threshold is exceeded, and its documentation recommends a weld step first.

## How do you move detail from the high-poly version into textures?

Baking copies what the high-poly surface does with light onto an image the low-poly mesh can wear. In Blender this is the Cycles bake panel, documented in the [Blender manual on render baking](https://docs.blender.org/manual/en/latest/render/cycles/baking.html).

1. **Unwrap the low-poly mesh.** Baking needs a UV map and an Image Texture node holding an empty image as the target.
2. **Select both objects.** Select the high-poly model, then the low-poly one last so it is active.
3. **Bake the normal pass.** Set Bake Type to Normal, Normal Space to Tangent, and enable Selected to Active.
4. **Fix the edges with a cage.** If the high-poly surface pokes through the low one, enable Cage and raise Cage Extrusion until the artefacts at the edges disappear.

Tangent space is Blender's default and the space glTF expects, so the baked image can go straight into the exported material. Wire it through a Normal Map node and set the image to Non-Color, as in [how to export a GLB from Blender](/learn/blender-export-glb).

## What did halving one table's triangles change?

We imported the Easy Render dining table into Blender 5.2.3 and exported it twice with the same GLB settings. The second copy had Decimate Collapse at a Ratio of 0.5, which took it from 11,890 to 5,944 triangles. The file only went from 4,935,920 to 4,332,500 bytes, because one 3.7 MB texture makes up most of it.

![Side view of the dining table export with 11,890 triangles: a dark wood top and apron on four square legs](/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp "Blender 5.2.3 render of the baseline export, 11,890 triangles, side view.")
![The same side view after decimation to 5,944 triangles, with the same outline](/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp "The decimated export, 5,944 triangles, with the same camera and light.")

From the side, the two renders are hard to tell apart. The edge of the top, the apron, the square legs and the wood grain all hold, because the grain lives in the texture and flat, straight faces keep their shape with very few triangles.

That result belongs to this shape. A chair with thin turned spindles has less room, since each spindle needs its own ring of segments to stay round, and the same Ratio would flatten them long before it touched the seat.

On this table, halving the triangles barely changed the download, because the texture is most of the file. What to do about the texture is in [how to compress a GLB](/learn/compress-glb).

## How do you decide between the two versions?

Set the goals before you compare, and measure each one the same way for both files. Three goals cover most product pages: the outline holds, the model opens fast enough, and it turns without stutter.

| Goal                | How to measure it                                                   | Keep the lighter file when              |
| ------------------- | ------------------------------------------------------------------- | --------------------------------------- |
| Outline holds       | Same camera at gallery size and at closest zoom, front and profile  | No facet or closed gap is visible       |
| Opens fast          | Time until the model can be turned, on your slowest supported phone | It is clearly faster, not just smaller  |
| Turns smoothly      | Rotate for ten seconds and watch for dropped frames                 | Both turn smoothly, or only it does     |
| Surface reads right | Compare grain, seams and labels at closest zoom                     | Normal and colour maps carry the detail |

Open both files in the [Easy Render 3D viewer](/3d-viewer), which lists triangles, materials, textures and file size under the model, so you record the numbers and the look in one place. Then repeat the outline test in the viewer your store actually uses, under its own lighting.

When neither file wins clearly, keep the higher one and reduce only the hidden parts. A bit more geometry costs little on a modern phone; a visibly faceted rim costs trust on every visit.

## What goes wrong when you reduce a mesh, and how do you fix it?

| Symptom                                 | Likely cause                                           | Fix                                                                |
| --------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------ |
| A round rim shows corners               | Too few segments left on a curve seen in profile       | Raise the Ratio, or protect the rim with a vertex group            |
| Faces look flat and blocky under light  | Normals missing or set to flat after reduction         | Shade smooth, export normals, recheck in the viewer                |
| A handle opening or gap closes up       | Collapse merged the edges around the hole              | Lower the strength there with a vertex group, or decimate in parts |
| Texture seams break or stretch          | UV seams dissolved by Planar mode                      | Set Delimit to Seam and UVs and decimate again                     |
| Baked relief looks inverted             | Normal map made for the other green-channel convention | Invert the green channel of the normal image                       |
| The file is still heavy after reduction | Textures, not triangles, take most of the bytes        | Resize or convert the textures before cutting more geometry        |

The normals row matters more than it looks. The glTF specification says that when a file carries no normals, viewers must calculate flat normals, so a file exported without them looks faceted at any triangle count.

For the textures row, [what a GLB file is](/learn/glb-file) shows how the bytes of one real file split between images and geometry.

## Where does a model from a photo fit in?

If you do not have a model yet, the source may be one product photo rather than a sculpt. Easy Render builds a GLB and a USDZ from that photo, with OBJ, FBX and BLEND as extra exports, and you check a free angle preview of the product from every side before you spend {{renderCredits}} credits on the 3D file.

The preview needs a free account, no card. Once the GLB is built, the same checks apply: open it in a viewer, look at the outline from the angles buyers use, and test it on a phone, in AR too, which is included.

[How to make a 3D model](/learn/how-to-make-a-3d-model) compares every route, and [the pricing page](/pricing) lists the credit packs.

## FAQ

### Is there a standard polygon limit for a low-poly product model?

No single standard exists. Google's Scene Viewer recommends at most 100,000 triangles, with 30,000 to 50,000 as the ideal range, and Apple's guidance for AR Quick Look is also around 100K polygons. Use the lowest limit among your destinations, then confirm with a test on the slowest phone you support.

### What should I simplify first on a high-poly model?

Start with faces nobody sees in profile: the underside, the back of a cabinet against a wall, flat panels and hidden interiors. Use Decimate Planar on flat areas and Collapse elsewhere, protecting rims, handles and leg ends with a vertex group. Check the outline after each step, not only at the end.

### Does a normal map replace geometry on the silhouette?

No, a normal map only changes how light falls across a surface, so a seam or a carved groove reads as relief. The edge of the model against the background stays exactly as the mesh draws it. Anything that changes the outline from some angle, such as a handle or a rim, has to stay geometry.

### Will a low-poly model look worse in AR?

Not if the outline holds at the distances buyers use. In AR people walk close to the product, so test the closest view, not only the gallery thumbnail. Keep detailed textures at up to 2048 pixels, the size Apple and Google both recommend, and keep extra geometry on the parts that face the buyer.
