---

group: "3d-furniture-models-home-staging"
topic: making
title: "3D furniture models for home staging: place them right"
description: "Put 3D furniture models into a home staging scene: orient and size each piece, set it on the floor, match the light and review it from the final camera."
date: 2026-12-08
updated: 2026-12-08
author: Jorge Rodríguez
authorType: person
keyword: "3d furniture models for home staging"
cta: "Staging with a client's own sofa or a supplier's lamp? Upload its photo and check the free angle preview before you build the model."
---

To use 3D furniture models in home staging, open each piece in your scene program and check which way it faces. Set its origin on the floor, scale it to the measurements on the spec sheet and place it on the floor plane. Match the room's light, then review it from the final camera and a second angle.

![Illustration of a narrow console table, the left half with a beige top and dark legs and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/3d-furniture-models-home-staging/hero.webp "Illustration, not an Easy Render result: a console table drawn half finished and half as bare mesh, the object a stager drops into a room scene.")

## Why stage a room with 3D furniture models?

Staging helps a buyer read a room. In the National Association of Realtors' [2025 Profile of Home Staging](https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market), 83% of buyers' agents said staging made it easier for a buyer to picture the property as a future home. The survey drew 1,266 usable responses from Realtors in February 2025.

The same report ranks the rooms buyers' agents consider most important to stage: the living room (37%), the primary bedroom (34%) and the kitchen (23%). If you stage scenes from 3D models, those are the rooms to build a furniture library for first.

Models make sense when you stage the same room in several styles, when the property is still empty or under renovation, or when a client wants to see their own pieces in a new home. A library of well-prepared models turns the second and third version of a room into a swap, not a rebuild.

## Which file does your staging program open?

Room scenes for staging are often built in Blender or SketchUp. The furniture usually arrives as GLB, the binary form of glTF, which carries the mesh, the materials and the textures in one file.

| Program                         | File to bring in                    | Where                                                 |
| ------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| Blender                         | GLB                                 | File → Import → glTF 2.0                              |
| SketchUp Pro or Studio, desktop | GLB                                 | File → Import, with the GLB file type                 |
| SketchUp for Web, subscription  | DAE (COLLADA), zipped with textures | The import panel; glTF is not on its list             |
| A tool that asks for OBJ        | OBJ with its MTL and textures       | Convert the GLB first, then import the three together |

SketchUp's own help documents [GLB import on the desktop](https://help.sketchup.com/en/sketchup/working-gltf-files) and the [import list of SketchUp for Web](https://help.sketchup.com/en/sketchup-web/file-management).

For a tool that only reads OBJ, the [Easy Render 3D converter](/3d-converter) turns a GLB into an OBJ with its material file and colour textures in the browser, without uploading it. The full SketchUp route is in [how to import a 3D furniture model into SketchUp](/learn/import-furniture-models-into-sketchup).

## How do you prepare a furniture model before placing it?

Prepare each piece once, in its own file, and save the result as the version you stage with. The steps below use Blender 5.2, where we tested them; the same checks apply in any program.

1. **Check the units.** In Scene Properties → Units, keep the Unit System on Metric and the Unit Scale at 1. The [glTF specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) defines all linear distances in metres, so a scale of 1 keeps the numbers you type honest. The [Blender manual](https://docs.blender.org/manual/en/5.2/scene_layout/scene/properties.html) notes that Unit Scale only changes how values are displayed.
2. **Import and check the front.** The glTF specification says the front of an asset faces +Z, and Blender's importer stands it up with height on its Z axis. Press numpad 1 for the Front view: you should see the front of the sofa, not its side. If not, rotate it about Z and apply the rotation with Ctrl+A.
3. **Put the origin on the floor.** Move the piece so its lowest point sits at Z = 0, snap the 3D cursor to the world origin, and use Object → Set Origin → [Origin to 3D Cursor](https://docs.blender.org/manual/en/5.2/scene_layout/object/origin.html). From then on, a location of zero means "standing on the floor".
4. **Size it from the spec sheet.** Open the N panel, read the width under Item → Dimensions, and scale uniformly by the measured width divided by that value. Uniform scale keeps the proportions of the model; then apply scale with Ctrl+A.
5. **Name it and mark it as an asset.** Rename the object with the product and finish, right-click it and choose Mark as Asset. The [Asset Browser](https://docs.blender.org/manual/en/5.2/editors/asset_browser.html) then lets you drag it into any room file, as an appended copy.

The measurements come from the manufacturer's sheet or your own tape measure, never from guessing in the viewport. A stager who types 210 cm for a sofa that measures 196 cm will sell the room a sofa it does not have.

An Easy Render GLB downloaded after you add those measurements in its Size tab comes in at that size, so step 4 becomes a check rather than a rescale.

## How do you place the piece so it looks real?

Most of what makes staged furniture look pasted in happens where it meets the floor. A piece that hovers a few centimetres casts a shadow that starts away from its feet, and the eye reads that gap before it reads the fabric.

![Two Blender renders of the same round wooden side table on a grey floor under one sun light: on the left it hovers slightly and the shadow starts away from the legs, on the right the legs rest on the floor and meet their shadow](/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp "Two Cycles renders of the Easy Render side table GLB in Blender 5.2.3, same camera and light. Left: a copy raised 6 cm, its shadow detached from the legs. Right: the lowest point at zero, with the shadow meeting the legs where they touch the floor.")

We rendered that comparison ourselves: the same Easy Render side table, one sun light, Cycles at 256 samples, once raised by 6 cm and once standing on the floor. The difference shows where the legs meet the floor, and nowhere else.

![Six placement steps in order: orient, set the origin, size from the spec sheet, place in the room, match the light, review from the cameras, each with the check that closes it](diagram:staging-placement-flow "Diagram: the order we place a furniture model in a room scene. Each step ends with one check, so an error is caught where it starts.")

1. **Drop it on the floor plane.** With the origin on the floor, set the location's Z to the floor's height. Check from a side view that no leg sinks into the floor.
2. **Clear the walls and the other pieces.** Switch to the Top view and check the gap between the piece and the skirting board, the radiator and the next piece. Real furniture is rarely flush against a wall.
3. **Match the light.** Put the key light where the window or the lamp is, and match how soft it is: a small sun angle gives crisp shadows, an overcast window gives soft ones.
4. **Composite onto a photo when the room is real.** In Cycles, a floor plane set as a [shadow catcher](https://docs.blender.org/manual/en/5.2/render/cycles/object_settings/object_data.html) only receives shadows, so the piece can sit on a photo of the empty room with its own shadow.
5. **Review from the final camera and one more.** A sofa that looks right from the listing angle can still cut through a doorway seen from the hall.

## What goes wrong when you stage with 3D furniture?

| Symptom                                     | Cause                                              | Fix                                                                        |
| ------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| The piece seems to float                    | Origin not on the floor, or a small lift left over | Set the origin to the base, put Z at the floor height, check the side view |
| The sofa looks too big for the room         | Scaled by eye, or scaled along one axis only       | Rescale uniformly to the spec-sheet width and apply scale                  |
| It faces the wall                           | Front direction not checked after import           | Rotate about Z in the Front view and apply rotation                        |
| Shadows point the wrong way                 | Key light not where the window is                  | Move the key light to the window side of the room                          |
| The wood looks plastic                      | Roughness and lighting too harsh for the material  | Soften the light first; check the material in a neutral studio scene       |
| A leg disappears into a rug                 | The rug mesh is thicker than the floor plane       | Raise the piece by the rug's thickness, only where it stands on it         |
| The second render shows a clash with a door | Placement checked from one camera only             | Check every piece from the Top view before rendering                       |

Fix the first three in the furniture file, not in the room scene. A corrected asset stays corrected in every room you drop it into.

## How do you measure whether the staging works?

Set yourself goals you can check before the client sees anything. Every piece should stand on the floor in the side view, sit inside the room in the Top view and match the spec sheet within your own tolerance, for example a centimetre on each dimension.

For the business side, count the revision rounds per room and the time to deliver a second style of the same room. A library of prepared assets should cut both, because a style change becomes a matter of swapping pieces that are already oriented, sized and grounded.

## Where does a model made from a photo fit in?

Stagers often have a photo and nothing else: the client's own armchair, a vintage sideboard, a lamp from a supplier's catalogue. Easy Render turns one product photo into a GLB and a USDZ, with OBJ, FBX and BLEND as extra exports, and the files then go through the same preparation steps as any library model.

You check a free angle sheet with a free account, no card, and spend {{renderCredits}} credits only when you build the model. How the photo should look is in [how to make a 3D model of furniture from a photo](/learn/furniture-model-from-photo), and the other routes, from photogrammetry to a 3D artist, are compared in [how to make a 3D model](/learn/how-to-make-a-3d-model).

If the client's piece is standing in front of you and you have a Pro iPhone, a scan records the real back instead of predicting it. See [when to scan with LiDAR and when one photo is enough](/learn/lidar-scanner-iphone-vs-photo).

If you edit the piece in Blender and need to send it on as a GLB, [how to export GLB from Blender with textures](/learn/blender-export-glb) covers the export settings. To let Claude place it in the scene for you, [Blender MCP: stage a product model with Claude](/learn/blender-mcp-product-workflow) shows the steps.

## FAQ

### Can I use furniture models from an online library for staging?

Yes, if the licence covers commercial renders and the model is detailed enough for your camera distance. Open it alone first and check its front direction, origin and size against the manufacturer's sheet. Library models come from many authors, so expect to prepare each one before it joins your staging library.

### Do I need exact measurements for every piece?

For pieces that define how a room reads, yes: sofas, beds, dining tables and wardrobes. Take them from the spec sheet or a tape measure and scale the model uniformly to the width. Small accessories like vases or cushions only need to look plausible next to the measured pieces around them.

### How do I show a client two styles of the same room?

Keep the room, the cameras and the lights in one file, and keep each style's furniture in its own collection. Switch collections and render from the same cameras, so the only thing that changes between the two images is the furniture and nothing about the light or the angle.

### Should I render in Cycles or EEVEE for staging?

Use EEVEE while you place furniture and adjust the camera, because it updates quickly. Render the final images in Cycles when contact shadows and light bouncing off the floor matter, which they usually do for furniture. Compare one frame in both before you commit a whole set of rooms.
