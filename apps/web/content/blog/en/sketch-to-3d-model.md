---

group: "sketch-to-3d-model"
topic: making
title: "Sketch to 3D model: turn a furniture drawing into 3D"
description: "Turn a furniture sketch or drawing into a 3D model: which view to draw, how to scan it, and when to use AI, trace it in Blender or SketchUp, or use CAD."
date: 2027-01-21
updated: 2027-01-21
author: Jorge Rodríguez
authorType: person
keyword: "sketch to 3d model"
cta: "Draw your piece at three-quarters, scan it flat and see it in nine views in the free preview before you change a single line."
---

To turn a sketch into a 3D model, draw one piece on a clean sheet, scan it flat and choose a route. Use a three-quarter drawing with AI to see the idea quickly, or trace straight front and side drawings in Blender or SketchUp to control the shape. Use CAD if someone will build from the file.

![Illustration of a rocking chair, one half in pale ash wood and the other half in grey clay under a white wireframe](/blog/illustrations/sketch-to-3d-model/hero.webp "Illustration, not an Easy Render result: a pale ash rocking chair, half finished and half 3D mesh.")

This guide is for a piece that doesn't exist yet. If you can photograph it, start with [a furniture model from a photo](/learn/furniture-model-from-photo) instead. If you only have the idea and no drawing, [ChatGPT can draw a first reference picture](/learn/can-chatgpt-make-3d-models).

## Which drawing do you need?

It depends on who is going to read it. **Our advice: give AI a three-quarter drawing, and trace from straight front and side drawings.** One shows three faces in a single picture; the others keep widths and heights true.

| Drawing            | What it shows                                              | Use it for                                  | Don't use it for                                                                 |
| ------------------ | ---------------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------- |
| Three-quarter view | Front, one side and the top at once, so the depth is there | AI, which reads the volume from one picture | Tracing. The far side is drawn smaller, so its lines don't give you measurements |
| Straight front     | Width, height, and where legs, drawers and shelves sit     | Tracing, and checking proportions           | AI on its own. It says nothing about depth                                       |
| Straight side      | Depth, height, and the angle of a backrest or a leg        | Tracing, next to the front                  | AI on its own                                                                    |

![The same side table drawn twice: straight from the front, and at three-quarters with top, front and side in view](/blog/illustrations/sketch-to-3d-model/drawing-views.webp "Illustration: one side table, two drawings. The numbers count the legs each view shows, two against four; leave them off your own drawing. Both were drawn in Blender, not by hand.")

If you have ten minutes, make two drawings: the three-quarter one for AI and a quick straight front. The front one is also your ruler later, when you check whether the model kept your proportions.

## What must the drawing show?

Every part, closed and separate from the next one. A drawing can look good and still leave out what a 3D model needs, such as the fourth leg or the gap under the shelf.

1. **One piece on each sheet,** whole, with some white around it.
2. **Closed outlines** in a dark line on white paper. Where two parts meet, draw the join.
3. **All the legs.** If one hides behind another, turn the piece a little until you can see a bit of each.
4. **The gaps.** Draw what you would see through them: the back leg, the edge of the shelf, the floor.
5. **Nothing else.** Rub out construction lines, arrows, notes and measurements.
6. **Materials on another piece of paper,** in one sentence, such as "oiled oak frame, woven cord seat". You will need it if you correct the views.

If the back matters and it isn't plain, draw it on a second sheet. Keep that one for yourself, to compare with the back of the model.

![Two drawings of a side table: a clean one with closed lines, and one with open lines, written measurements and a stool beside it](/blog/illustrations/sketch-to-3d-model/drawing-ready.webp "Illustration: ready on one side, not ready on the other. Close the lines, take the measurements off and leave one piece on the sheet.")

### Do two checks on paper first

They cost nothing, and they find mistakes while an eraser can still fix them.

**1. Let someone else count.** Ask a person who hasn't heard your idea how many legs, drawers, doors and shelves it has, and which parts are open. If a number differs from yours, that part isn't clear, so redraw it.

**2. Write down the ratio.** Measure the straight front drawing with a ruler and divide width by height.

Take a side table that should be 50 cm wide and 55 cm high: 50 ÷ 55 = 0.91. If your drawing is 10 cm wide and 11 cm high, 10 ÷ 11 is also 0.91 and the proportions are right.

If the drawing gives 1.05 instead, you have drawn a wider table than you want. Correct it now, and keep the number for the end.

## How do you scan a drawing for 3D?

Flat, evenly lit and saved as an image. A photo taken at an angle makes one side of the paper look longer, and the piece changes shape with it.

- **Flatbed scanner:** 300 dpi is enough. An A4 sheet comes out at about 2480 × 3508 pixels.
- **iPhone or iPad:** open a note in Notes, tap the attachment button and **Scan Documents**, drag the corners to the edges of the paper and tap **Keep Scan**, as [Apple explains](https://support.apple.com/en-us/108963).
- **Android:** open the Google Drive app, tap **Camera**, take the photo, correct the edges in **Crop & Rotate** and save it. [Google's steps](https://support.google.com/drive/answer/3145835?hl=en&co=GENIE.Platform%3DAndroid) let you choose `.jpg` instead of `.pdf`, so choose `.jpg`.

If you end up with a PDF, turn it into a picture before you go on. On a Mac, open it in Preview and choose **File > Export**, with [JPEG or PNG](https://support.apple.com/guide/preview/convert-image-file-types-prvw1012/mac) as the format. On anything else, open the PDF so the drawing fills the screen and take a screenshot.

Then crop to the piece with a little margin, keep at least 800 pixels on the short side, and raise the contrast until the paper is white and the thinnest line is still there. Measure width and height on the screen once more. If the ratio has moved, scan again.

## Should you use AI, Blender, SketchUp or CAD?

Answer two questions. Will someone build from this file? Can you already model, or do you want to learn?

![Decision diagram: exact measurements lead to CAD, modelling it yourself leads to tracing, and a quick look leads to AI](diagram:sketch-route "Diagram: two questions choose the route, and the first one is whether someone will build from the file.")

| Route             | What you need to know                             | What you get                                                      | Choose another when                                                 |
| ----------------- | ------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| AI                | How to scan a drawing and compare views           | A textured model to show, to put on a page or to see in a room    | You need exact dimensions, or a file to manufacture from            |
| Trace in Blender  | The basics of modelling, or the patience to learn | A clean model, with any curve you can build                       | You have never opened a 3D program and need it this week            |
| Trace in SketchUp | How to draw faces and pull them into solids       | A tidy model of a straight-sided piece: tables, shelves, cabinets | The piece is upholstered or full of curves                          |
| CAD               | How to work with typed measurements               | A model whose dimensions are the ones you wrote                   | You are still changing the idea, or the drawing has no measurements |

**AI is the wrong route if you need exact dimensions or a file to manufacture from.** A generated model gives a workshop the look: the shape, the proportions, the material. To build it, the workshop needs a drawing with dimensions, and that comes from CAD or from a person who draws it.

You can combine them. Use AI to decide between two ideas, then trace or draw the winner in CAD. The routes for objects that already exist, such as scanning, are in [how to make a 3D model](/learn/how-to-make-a-3d-model).

## How do you turn a drawing into a 3D model with AI?

Upload the three-quarter drawing where you would upload a photo, and check the views before you build. These are the steps on Easy Render, with a free account and no card for the preview.

1. **Click Upload a photo** and choose the scan: JPEG, PNG, WebP or AVIF. The preview starts as soon as you choose the file.
2. **Create your free account** to see the result. No card is needed.
3. **Look at the nine views:** eight around the piece and one from above. The drawing is read as the design of a solid object, so the views should show a shaded piece and not pencil lines.
4. **Count again, view by view.** Use the numbers from your paper check: legs, drawers, shelves, gaps.
5. **Look at the back.** Your drawing doesn't show it, so what you see is a proposal. Compare it with your second sheet, if you made one.
6. **Correct before you build.** **Fix one view** lets you click a spot and say what to change there. **Correct the views** redraws them all, and its text box is the place to name the material, the colour or a gap that must stay open. You see the cost in credits before you confirm.
7. **Click Create 3D model.** It costs {{renderCredits}} credits, and they come back if the build fails. Plans are on the [pricing page](/pricing).

You can also change the drawing and upload it again, which is what we would do when a part was never clear on paper. Free previews have a daily limit, so check the drawing against the list above first.

**Give it a size.** Open the **Size** tab and type the width, depth or height in centimetres. If you know the height, type that one: the whole model scales evenly from it, and the downloads and the AR view use that measurement.

**Download it.** GLB is for the web, Android and most 3D programs, and USDZ is for Apple devices. The menu next to the download button also has OBJ, FBX and BLEND, to keep editing. For SketchUp, follow the steps to [import the GLB](/learn/import-furniture-models-into-sketchup).

## How do you trace a drawing in Blender?

Bring the straight front drawing into the program, set its size once, and build your model along the lines. Blender is free. Its manual describes [images as references](https://docs.blender.org/manual/en/latest/modeling/empties.html) for exactly this.

1. **Go to the front view** with `Numpad 1`, or **View > Viewpoint > Front** if your keyboard has no number pad.
2. **Add the drawing** without leaving that view: **Add > Image > Reference**, and pick the file. If it isn't facing you, delete it, go back to the front view and add it again.
3. **Let the model show through.** In the image's **Object Data** tab, set **Depth** to **Front**, tick **Opacity** and lower it. That is the manual's own tip.
4. **Set the size.** Work out one number, explained below, and type it in **Size**, in the same tab.
5. **Add the side drawing** the same way, from **View > Viewpoint > Right** (`Numpad 3`). Work out its own **Size** with the depth of the piece instead of the width. Then press `G` and slide it until its feet are level with the front drawing.
6. **Build with boxes and cylinders** over the lines: top, legs, shelf. Leave rounded edges and materials for the end.

![Blender front view: a line drawing of a side table with the top and left leg already covered by boxes](/blog/figures/sketch-to-3d-model/tracing-view.webp "Blender 5.2, front view: the drawing on top at low opacity, with the first boxes built under its lines.")

**The number for Size.** Multiply the width you want by the pixels on the long side of the image, and divide by the pixels the piece takes up:

> Size = width of the piece in metres × long side of the image in pixels ÷ width of the piece in pixels

In our side table drawing the image is 1200 × 1200 pixels, and the table takes up 804 of them from one edge to the other. It should be 50 cm wide, so 0.50 × 1200 ÷ 804 = 0.746. Type 0.746.

To read those pixels, open the image in any editor that shows the size of a selection, and drag a box from one outer edge of the piece to the other. The box's width is the number you need.

To check it, add a cube, press `N` and set its **Dimensions** to 0.50 × 0.40 × 0.55 m.

In the front view, click the drawing to select it, press `G` and slide it until its left edge and its feet meet the cube. The right edge and the top should then meet it too; if they don't, correct **Size** first.

Don't trace a hand-drawn three-quarter view this way. Keep it open next to the program and look at it.

## How do you trace a drawing in SketchUp?

Lay the front drawing flat, trace each part as a face and pull it into a solid. It suits pieces made of straight boards.

1. **Crop the drawing first.** SketchUp reduces any image over [1024 × 1024 pixels](https://help.sketchup.com/en/sketchup/importing-and-exporting-image-files), so don't spend them on white paper.
2. **Import it:** **File > Import**, then **Use As Image**. Click once for the first corner and once more for the opposite one.
3. **Look straight at it:** **Camera > Standard Views > Top**, with **Parallel Projection** on. Both are in SketchUp's [steps for tracing](https://help.sketchup.com/en/sketchup/importing-and-using-2d-images).
4. **Set the measurement.** With the [Tape Measure tool](https://help.sketchup.com/en/sketchup/scaling-your-model-or-parts-your-model), click both ends of a width you know, type the real width, press Enter and accept the resize.
5. **Trace one part at a time as a closed shape,** and give it its real depth with [Push/Pull](https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d). Turn it into a [group](https://help.sketchup.com/en/sketchup/grouping-geometry) with **Edit > Make Group** before you trace the next one, so the parts don't stick together.
6. **Add what the front view hides.** Copy the front legs to make the back ones.
7. **Stand the piece up.** You traced the front lying down, so select everything and turn it 90° with the [Rotate tool](https://help.sketchup.com/en/sketchup/flipping-mirroring-rotating-and-arrays).

SketchUp can also start from a perspective picture with [Match Photo](https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo). It asks for right angles, a view from about 45° to a corner, two vanishing points and an uncropped image. A freehand sketch rarely has all four, so trace the front instead.

## How do you turn a 2D drawing with dimensions into a 3D model?

In CAD, where you type each measurement and use the drawing only as a background. A drawing with dimensions is a technical drawing: the numbers matter more than the lines.

- **Fusion:** **Insert > Canvas** places the [image on a plane](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-INSERT-CANVAS.htm): it asks for the picture and a plane, so choose the front one. Then right-click it in the **Canvases** folder, choose [**Calibrate**](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-SCALE-CANVAS.htm), click two points and type the distance between them.
- **FreeCAD:** **File > Import** turns the picture into an [image plane](https://wiki.freecad.org/Std_Import). Double-click it in the tree, choose the front plane (XZ), press **Calibrate**, pick two points and enter the dimension.

Calibrate on the longest dimension written on the drawing, because a small slip matters less over a long distance. Then check a second one. If they disagree, trust the written number and not the line.

Then build over the picture. Start a sketch on the same plane, draw the outline of one part, type its real dimensions and turn it into a solid with [**Extrude**](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-EXTRUDE-SOLID.htm) in Fusion or **Pad** in FreeCAD. Repeat for each part.

If this isn't your job and you have to hand the piece to a workshop, [hiring a 3D modeller](/compare/3d-modeler-vs-ai) may be the shorter way. Ask for a drawing with dimensions as well as the model.

## How do you check the model against the sketch?

With the same two checks you did on paper, in the same order.

1. **Count.** Turn the model all the way round and count legs, drawers, doors, shelves and gaps. Better still, ask the person who counted on paper.
2. **Compare the ratio.** Open the GLB in a viewer that shows its measurements, such as our [3D viewer](/3d-viewer), and divide the front width by the height. The front can be either of the two floor measurements, so look at the model to see which.

For the side table, the drawing gave 0.91. Say the model measures 52 cm wide and 55 cm high: that is 0.95, about 4% wider than drawn.

Whether 4% matters depends on the use. For showing an idea, put the model next to the drawing and decide by eye. For a piece that has to fill a gap in a wall, don't rely on a ratio at all: use CAD.

## What goes wrong, and how do you fix it?

Start with the paper, because it is the easiest thing to change. The rows about the drawing are our advice, not test results; the last two come from how Blender and SketchUp work.

| What you see                                   | What to check first                                   | Fix                                                                        |
| ---------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------- |
| One leg too many or too few                    | A leg was hidden or its outline was open              | Turn the piece in the drawing until all the legs show, and close each one  |
| A gap comes out solid                          | Nothing in the drawing says it is empty               | Draw what you see through it, or name the gap in **Correct the views**     |
| The wrong material                             | The drawing is only lines                             | Name the material and the colour in **Correct the views**                  |
| Notes or arrows appear on the piece            | They were on the drawing                              | Rub them out and scan again                                                |
| The piece is wider or lower than you drew      | The paper was photographed at an angle                | Scan it flat, correct the corners and check the ratio                      |
| The upload says the image appears blank        | The lines are too faint                               | Go over them with a dark pen or raise the contrast                         |
| Two pieces stuck together                      | Two drawings on one sheet                             | Crop and upload one at a time                                              |
| The back isn't what you imagined               | The three-quarter view doesn't show it                | Correct the back view before you build                                     |
| In Blender, the drawing vanishes when you turn | The image is set to show only in some views           | In **Show in**, turn on **Perspective** and turn off **Only Axis Aligned** |
| In SketchUp, the lines look blurred            | The image was over 1024 × 1024 pixels and got reduced | Crop to the piece and import it again                                      |

## FAQ

### Can I use a pencil sketch, or does it need ink?

For tracing, pencil is fine, because you only need to see the lines. For AI, our advice is to give it the clearest outline you can: go over the final lines with a dark pen, rub out the rest and raise the contrast. If the lines are very faint, the upload can be refused as a blank image.

### Can AI read the dimensions written on my drawing?

We suggest rubbing them out before you scan, so the only lines left belong to the piece. On Easy Render you type the width, depth or height in the Size tab, and the files use it. If every measurement must be exact, work in CAD and type each one there, using the drawing as a background.

### Can I turn a sketch into a 3D model for free?

Yes, if you do the modelling yourself: Blender and FreeCAD are both free, and either can hold your drawing as a background. With AI on Easy Render, the nine-view preview is free with an account and no card, up to a daily limit. Correcting a view or building the 3D file costs credits.

### Which file should I download to keep editing?

For Blender, take BLEND, or GLB if you want a file that other programs open too. For SketchUp, use GLB if you have a Pro or Studio plan on the desktop, version 2024 or later, and leave FBX and OBJ for programs that ask for them. Keep one untouched copy and edit a second one.
