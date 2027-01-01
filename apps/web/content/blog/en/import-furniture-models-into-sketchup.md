---

group: "import-furniture-models-into-sketchup"
topic: formats
title: "How to import a GLB into SketchUp: furniture models"
description: "Bring a furniture GLB into SketchUp: which edition imports it, the import steps, checks for size and materials, and how to make it a reusable component."
date: 2026-12-15
updated: 2026-12-15
author: Jorge Rodríguez
authorType: person
keyword: "import glb into sketchup"
cta: "Need a SketchUp-ready model of a piece you only have a photo of? Upload the photo and check the free angle preview first."
---

To import a GLB furniture model into SketchUp, use the desktop app on a Pro or Studio plan, version 2024 or later: choose File → Import, pick the GLB and keep Preserve Drawing Origin on. Check that the piece stands upright and matches the spec sheet, then make it a component with its axes at the base.

![Illustration of a low bench with a backrest, the left half in sage green upholstery and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/import-furniture-models-into-sketchup/hero.webp "Illustration, not an Easy Render result: an upholstered bench drawn half in its fabric and half as the mesh SketchUp receives on import.")

## Which SketchUp can import a GLB furniture model?

GLB is the binary form of glTF, the format most furniture models now arrive in: one file with the mesh, the materials and the textures. SketchUp added it late, so the answer depends on the edition and the plan.

The [SketchUp Desktop 2024.0 release notes](https://help.sketchup.com/en/release-notes/sketchup-desktop-20240) announced import and export for both glTF and USDZ. SketchUp's [table of supported formats](https://help.sketchup.com/en/sketchup/using-sketchup-data-other-modeling-programs-or-tools) lists glTF and USDZ under the Pro and Studio plans, and COLLADA (.dae) and 3DS under Go, Pro and Studio.

| Your SketchUp                   | What it imports for a furniture model             | Route                                         |
| ------------------------------- | ------------------------------------------------- | --------------------------------------------- |
| Desktop, Pro or Studio, 2024 on | GLB                                               | File → Import, then the GLB                   |
| Desktop, earlier than 2024      | COLLADA (.dae), 3DS                               | Convert the GLB to COLLADA first              |
| SketchUp for Web, subscription  | .skp, .stl, .dwg, .dxf, .dae, .kmz, .3ds and more | COLLADA zipped with its texture folder        |
| SketchUp Free in the browser    | .skp, .jpg, .png                                  | Open the model in a desktop copy, save a .skp |

The web column comes from SketchUp for Web's [file management page](https://help.sketchup.com/en/sketchup-web/file-management), which lists no glTF. For a DAE, it asks you to put the textures in one folder, zip that folder with the model and import the zip.

![Three SketchUp routes: desktop Pro or Studio imports a GLB, SketchUp for Web with a subscription takes a zipped COLLADA file with textures, SketchUp Free only takes a .skp; all three end in Make Component](diagram:sketchup-import-routes "Diagram: the file each SketchUp takes for a furniture model. All three routes end the same way, with the model turned into a component.")

## What should you check in the GLB before importing it?

Open the GLB on its own first, so you know what correct looks like before SketchUp is involved. The [Easy Render online 3D viewer](/3d-viewer) opens it in the browser without uploading it; any glTF viewer will do. If it counts millions of triangles, [low poly vs high poly](/learn/low-poly-vs-high-poly) shows what to reduce first.

1. **Look at it upright and from the front.** The [glTF specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) defines +Y as up and says the front of an asset faces +Z, with all distances in metres. A well-made furniture file stands on its feet in a viewer.
2. **Know its measurements.** Have the width, depth and height from the manufacturer's sheet next to you. You will check the imported piece against them, not against the viewer.
3. **Check the texture format.** Core glTF lists PNG and JPEG as its image formats. A GLB optimised for the web can carry WebP textures through an extension; if SketchUp imports such a file without colour, re-export it with JPEG textures.
4. **Count the triangles.** A piece you place many times multiplies. The bedside table GLB we used for the check below has 69,910 triangles, so eight of them in one scene are about 560,000.

![A two-drawer bedside table in brown wood standing upright on a grey floor, seen at three-quarters with the drawer fronts on the right, rendered in Blender](/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp "Blender 5.2.3 render of the Easy Render bedside table GLB, imported unchanged: it stands upright with its plinth on the floor plane, the reference to compare with what SketchUp shows after import.")

## How do you import a GLB into SketchUp, step by step?

These steps follow SketchUp's [guide to working with glTF files](https://help.sketchup.com/en/sketchup/working-gltf-files) on the desktop app.

1. **Start a file in a metric template.** In Window → Model Info → Units, set the length unit you use with clients, centimetres or millimetres for furniture. You will compare the imported piece in that unit.
2. **Choose File → Import.** Select the `.glb` file and open Options.
3. **Keep Preserve Drawing Origin on.** It is on by default and uses the origin stored in the file. Turn it off only if you want to place the piece with the cursor.
4. **Click Import and place it.** Orbit around it once in a shaded style with textures.
5. **Check the size.** Measure width, depth and height with the Tape Measure tool. If they differ from the spec sheet, scale the model uniformly with the Scale tool: drag a corner grip and type the factor, measured width divided by imported width.
6. **Check the orientation.** If the piece lies on its back, rotate it 90 degrees about the red axis with the Rotate tool. If it faces the wall, rotate it about the blue axis.

A GLB from Easy Render whose width, depth or height you added in the Size tab imports at that size, so step 5 becomes a check rather than a rescale.

Save this file as the clean master of the piece. Everything after this point, from components to material edits, happens on a copy.

## How do you turn the furniture into a reusable component?

A component is what makes a furniture model useful in SketchUp: place it ten times, edit one, and all ten change. SketchUp's guide to [creating a basic component](https://help.sketchup.com/en/sketchup/creating-basic-component) describes the dialog this uses.

1. **Select the imported model and choose Edit → Make Component.**
2. **Name it in Definition.** Use product and finish, such as "Bench oak sage linen", and add the SKU in Description.
3. **Set Component Axes.** Put the origin at a back corner on the floor, with the red axis along the back and the blue axis up. That corner is the insertion point you snap to a wall and a floor.
4. **Set Glue To: Horizontal.** The piece then sticks to floors and other horizontal faces as you move it.
5. **Leave Replace Selection with Component checked** and click Create.

![A sideboard drawn as a box with the component axes at its back bottom corner: one axis along the width, one along the depth, one pointing up for the height](diagram:component-insertion-point "Diagram: where to set the component axes of a furniture piece. With the origin at the back corner on the floor, each copy snaps to the wall and the floor in one move.")

## What happens to the materials on import?

SketchUp's glTF reader translates the PBR material into SketchUp's own. According to its help page, it sets the diffuse colour from the material, gives textured materials a pure white diffuse colour, and extracts metalness, roughness and ambient occlusion values and maps, plus normal and emission maps.

| What you see after import                 | What it means                                 | What to do                                                  |
| ----------------------------------------- | --------------------------------------------- | ----------------------------------------------------------- |
| Wood grain and fabric show as expected    | The base colour texture came through          | Nothing; check it once in a textured style                  |
| The piece is plain white                  | The colour texture did not load               | Check the texture format; re-export with JPEG textures      |
| Too glossy or too flat in a render engine | Roughness or metalness read differently there | Adjust the material in the renderer, not in the source file |
| Colours look paler than in the viewer     | The two programs light the scene differently  | Compare under neutral light before you edit the texture     |

Change materials inside the component, so every copy of the piece in the model follows.

## What goes wrong when importing furniture into SketchUp?

| Symptom                                   | Cause                                               | Fix                                                              |
| ----------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------- |
| No glTF in the import file types          | Web or Go plan, or desktop older than 2024          | Use a desktop Pro or Studio copy, or go through COLLADA          |
| The piece lands far from the axes         | The file's own origin is far from the model         | Re-import with Preserve Drawing Origin off and place it by hand  |
| It lies on its back                       | An up axis changed in a conversion step             | Rotate 90 degrees about the red axis, then make the component    |
| It is far too big or too small            | Units lost in a conversion, or a model sized by eye | Scale uniformly to the spec-sheet width with the Scale tool      |
| A DAE imports without textures on the web | Textures not zipped with the model, or wrong paths  | Zip the model and its texture folder together and import the zip |
| SketchUp slows down with many chairs      | Many copies of a dense mesh                         | Use components, hide what the camera does not see, or simplify   |

If you need COLLADA, export it from a program that still writes it. Blender 5.2, which we used for the check above, no longer lists COLLADA in its manual's [import and export formats](https://docs.blender.org/manual/en/5.2/files/import_export.html).

If the supplier only has an OBJ, [open it, check its colour and size, and save it as a GLB](/learn/obj-file) before you import it.

To slim down a dense file before import, [how to compress a GLB](/learn/compress-glb) compares mesh and texture reduction with measured results. [Which 3D file format to choose](/learn/3d-file-formats) explains where GLB, USDZ, OBJ and FBX each fit. If a client asks for OBJ or FBX instead, [OBJ vs FBX](/learn/obj-vs-fbx) explains what each one carries.

## How do you know the import worked?

Run three checks in SketchUp before the piece goes into a project:

1. **Size.** Width, depth and height measured with the Tape Measure tool match the spec sheet within your tolerance, for example a centimetre.
2. **Contact.** The piece stands on the ground plane with its feet touching it.
3. **Insertion.** A new copy dragged from the Components panel snaps to the floor and the wall at its back corner.

When all three pass, the piece is ready for a floor plan, a client presentation or a staged room. Placing it believably in a rendered room is covered in [how to use 3D furniture models in home staging](/learn/3d-furniture-models-home-staging).

## Where do you get a GLB of a piece you only have a photo of?

Designers often have a client's existing sofa or a supplier's photo and no model. Easy Render turns one product photo into a GLB and a USDZ, with OBJ, FBX and BLEND as extra exports. You check the free angle sheet with a free account, no card, and spend {{renderCredits}} credits only when you build the model.

The GLB then goes through the same import, size check and component steps as any other file. Other ways to get a model, from a 3D artist to photogrammetry, are compared in [how to make a 3D model](/learn/how-to-make-a-3d-model).

## FAQ

### Can every SketchUp edition import a GLB file?

No. glTF import arrived in SketchUp Desktop 2024.0, and SketchUp lists glTF under its Pro and Studio plans. SketchUp for Web does not list glTF among its import formats, so on the web you bring a COLLADA file zipped with its textures, or open the GLB in a desktop copy first.

### Can I use furniture models from 3D Warehouse or a library?

Yes, if the licence allows your use. Import the model into an empty file first and check its size, orientation and triangle count before it goes into a client project. Library models come from many authors, so expect to set the component axes and rename each one.

### Why does my model come in at the wrong size?

Usually a conversion step read the units wrongly, or the model was never sized to the real piece. glTF stores metres, so a step that reads them as inches or centimetres changes the size. Measure the width with the Tape Measure tool, compare it with the spec sheet, and scale the whole piece uniformly by the ratio.

### Should I explode the imported model?

Not for furniture you will place more than once. Turn it into a component instead, so every copy shares one definition and one set of materials. Explode only when you need to edit the geometry itself, and make the component again afterwards with its axes at the base.
