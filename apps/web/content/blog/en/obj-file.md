---

group: "obj-file"
topic: formats
title: "What is an OBJ file? How to open it and fix a grey model"
description: "What an OBJ file is, how to open it on Windows, Mac or in a browser, which files must come with it, and how to get the colour back if it looks grey."
date: 2027-01-28
updated: 2027-01-28
author: Jorge Rodríguez
authorType: person
keyword: "what is an obj file"
cta: "No 3D file of the piece at all? Upload one product photo and check the free angle preview before you build a model."
---

An OBJ file stores the shape of a 3D model as plain text. The colour lives outside it, in a second file called the MTL and in one or more pictures, the textures. Keep them together and open the OBJ in a browser viewer or in Blender; if one is missing, the model looks grey, white or pink.

![Illustration of an interlocking puzzle of dark and pale wooden bars, half in wood and half in grey clay with a wireframe](/blog/illustrations/obj-file/hero.webp "Illustration, not an Easy Render result: a wooden burr puzzle, half finished wood and half 3D mesh.")

## What is an OBJ file, and what should come with it?

An OBJ is a 3D model written as text: a list of points and the faces that join them. The Library of Congress describes it as [plain text, first used by Wavefront Technologies around 1990](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml), with the [MTL as its companion file](https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml). It carries no animation and no skeleton.

It usually travels with two more files, all in one folder. Each one points to the next by name, so a missing or renamed file breaks the chain. To read the lines themselves, go to [what is inside an OBJ file](#what-is-inside-an-obj-file).

| File                                  | What it holds                                               | Without it                                          |
| ------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------- |
| `table.obj`                           | The shape, and the name of the MTL                          | You have no model                                   |
| `table.mtl`                           | The materials: plain colours, and the names of the pictures | The whole shape, in the program's own grey or white |
| `table-color.png` or JPG, the texture | The surface: wood grain, fabric, a glaze                    | The shape, without its surface                      |

![Diagram: the OBJ names the MTL, the MTL names the picture, and each broken link has its own symptom](diagram:obj-links "Diagram: two links by name. What you see on screen tells you which one is broken.")

Some models have no picture because they only use plain colours. Those are complete with the OBJ and the MTL. An OBJ alone is also normal when somebody only needed the shape.

## How do you open an OBJ file?

**First, unzip.** If it came as a ZIP, take everything out into a normal folder. On a Mac, double-click the ZIP; on Windows, right-click it and choose **Extract All**.

| You want to                      | Open it with               | Works on                  | To install                      |
| -------------------------------- | -------------------------- | ------------------------- | ------------------------------- |
| See what you received            | A browser viewer           | Windows, Mac, Linux       | Nothing                         |
| Measure, repair or save it again | Blender, a free 3D program | Windows, Mac, Linux       | Blender                         |
| Take a quick look on a Mac       | Preview                    | Mac                       | Nothing                         |
| Keep using 3D Viewer             | 3D Viewer                  | Windows, if already there | No longer available to download |

### In a browser

1. Open the free [Easy Render 3D viewer](/3d-viewer).
2. In your folder, select the OBJ, the MTL and every picture. Select the files, not the folder and not the ZIP. If the pictures are in a subfolder, copy them next to the OBJ first.
3. Drag them all in at once.
4. Turn the model and read the panel. It lists triangles, materials and textures, and the size of the model.

If the MTL asks for a picture you didn't drop, the viewer tells you its name. If you drop the OBJ on its own, you see the shape in a neutral colour, so check that the MTL was in your selection. The files stay on your device: your browser opens them, and nothing is uploaded.

### In Blender

1. Open Blender and delete the cube it starts with: click it, press `X` and confirm.
2. Choose **File > Import > Wavefront (.obj)**, find your OBJ and click **Import Wavefront OBJ**. Leave the MTL and the pictures in the same folder: Blender [reads the matching MTL by itself](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html).
3. **Switch the view to Material Preview.** Press `Z` and choose it. Blender starts in Solid, a working view that doesn't show the pictures, so even a complete model can look grey there.
4. To keep the result in one file, choose **File > External Data > Pack Resources** and save. The colour picture then travels inside the `.blend`.

### On Windows

Don't look for 3D Viewer in the Microsoft Store: Microsoft [removed it on 1 July 2026](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features). Paint 3D and 3D Builder, which other guides still recommend, have left the Store too. A copy of 3D Viewer you already have [keeps working](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features-resources), but it didn't come preinstalled on Windows 11.

Use the browser viewer to look at the model, and Blender to measure it or change it.

### On a Mac

Right-click the file and choose **Open With > Preview**. Apple lists [OBJ among the 3D formats Preview opens](https://support.apple.com/en-gb/guide/preview/prvwenxw4tm2/mac) on the current macOS. On an older Mac, or to check the colour, use the browser viewer, which names any missing picture.

## Why is my OBJ grey, white or pink, with no texture?

Because the program found the shape and lost the way to the colour. To show it, we took one round wooden table with all its files, then removed one file at a time on purpose and opened each folder in Blender 5.2.3.

![One wooden table opened three times in Blender: in its wood, plain grey without the MTL, bright pink without the picture](/blog/illustrations/obj-file/three-states.webp "Illustration: renders of one table in Blender 5.2.3. With every file, then without the MTL, then without the picture. We removed the files on purpose.")

| In the folder        | What Blender shows     | What it means                                     |
| -------------------- | ---------------------- | ------------------------------------------------- |
| OBJ, MTL and picture | The wood and its grain | Nothing is missing                                |
| OBJ only             | Plain grey             | It can't find the MTL                             |
| OBJ and MTL          | Bright pink            | It found the MTL, but not the picture it asks for |

The shape was identical all three times: 16,228 triangles and the same size. Pink is Blender's way of saying a picture is missing. Other programs use other colours, so go by the file names and not by the shade.

### How do you get the colour back?

Make a copy of the folder first. To read these files, open Notepad on Windows, choose **File > Open** and show all files. On a Mac, right-click the file, choose **Open With > Other** and pick TextEdit; a double click may start another program.

Before you rename anything, make the file endings visible. On Windows, choose [**View > Show > File name extensions**](https://support.microsoft.com/en-us/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01) in the folder. On a Mac, go to [**Finder > Settings > Advanced**](https://support.apple.com/en-gb/guide/mac-help/mchlp2304/mac) and select **Show all filename extensions**.

Then work in this order and stop when the colour appears.

1. **Rule out the view.** In Blender, switch to **Material Preview**.
2. **Keep the files together** and open the OBJ again. The OBJ and the MTL go in the same folder; if the pictures came in a subfolder, leave them there. If you were working inside a ZIP, unzip it.
3. **Check the first name.** Open the OBJ in that text editor. Near the top there is a line such as `mtllib table.mtl`. Your MTL must have exactly that name; if it doesn't, rename the file.
4. **Check the second name.** Open the MTL the same way and find `map_Kd`. The name after it is the colour picture. It must be in the folder, spelled the same, with the same ending. If the line says `textures/oak.jpg`, the picture goes in a subfolder called `textures`.
5. **Look for somebody else's path.** `map_Kd C:\Users\Ana\Desktop\table-color.png` points to a folder on Ana's computer. Delete only the path, so the line reads `map_Kd table-color.png`, and save the MTL with **File > Save**, without changing its name or format.
6. **Open it again from a clean start.** In Blender, choose **File > New > General**, delete the cube and import the OBJ. If you import it into the same scene, a pink model can stay pink.

We tried that wrong path on the table. Blender 5.2.3 and our viewer found the picture anyway, because it was beside the model. Correct the line all the same, because another program may not look there.

**There is no `map_Kd` line?** Then the MTL doesn't use a colour picture. If the piece should show wood or fabric, the texture was left out when the file was exported. Ask for it with the message below.

**You have the picture but no MTL?** Connect it by hand in Blender:

1. Click the model and open the **Material Properties** tab, the round icon on the right. If the tab is empty, click **New**.
2. Next to **Base Color**, click the small dot and choose **Image Texture**.
3. Click **Open**, choose the picture and look at the model in **Material Preview**.
4. If the picture falls in the right places, pack and save as above. If it looks scrambled, it belongs to another version of the model.

This only works if the OBJ has lines that start with `vt`, which say where the picture goes.

### Save it as one file

Once the colour is right, save a copy that can't lose its parts. Open the free [3D converter](/3d-converter), drop the OBJ, the MTL and the pictures together, choose **GLB** and click **Convert to GLB**. The new file goes to your downloads folder, with the colour inside.

If a picture is missing, the converter stops and names it. When it finishes, open the new GLB in the [3D viewer](/3d-viewer) and check the colour before you send it to anyone.

If you connected the colour, changed the scale or turned the model in Blender, save from there instead: **File > Export > glTF 2.0**, with **glTF Binary (.glb)** as the format.

## What do you ask the supplier for?

If a file never arrived, no program can bring it back. Copy this and send it.

```text Message to your supplier
Hi, thanks for the 3D model. The shape opens, but the colour is missing.

Could you send it again as one ZIP with:
- the .obj file
- the .mtl file from the same export
- every picture the .mtl uses (JPG or PNG), in the same folder

Please also tell me:
- the unit you exported in (mm, cm, m or inches)
- the real height of the piece

If you have a GLB of the same model, please send that too.
```

Before you answer that it arrived well, open it from a new, empty folder. That way an old file on your computer can't hide what is missing.

If you are the one sending it, [OBJ vs FBX](/learn/obj-vs-fbx) explains which to choose and how to export it with its pictures.

## Why is my OBJ the wrong size?

Because the file has numbers but no unit. We wrote a box of 40 × 45 × 35, meaning centimetres, and opened it in Blender. It came in 40 **metres** wide, because Blender reads one unit as one metre.

1. Ask which unit it was exported in, or take the real height of the piece from the catalogue.
2. In Blender, click the model, press `N` and open the **Item** tab. Read **Dimensions**; if you don't see the model, choose **View > Frame All**. With the import settings as they come, the height is the Y value, not Z.
3. If it is wrong, delete the model and import it again. In the import window, set **Scale** with this table.
4. Read **Dimensions** again and compare the height with the real one.

| Exported in | Scale in Blender | Our box, 40 wide, becomes |
| ----------- | ---------------- | ------------------------- |
| Metres      | 1                | 40 m                      |
| Centimetres | 0.01             | 0.40 m                    |
| Millimetres | 0.001            | 0.04 m                    |
| Inches      | 0.0254           | 1.016 m                   |

If the height still doesn't match with any of them, the model wasn't built to those measurements. Import it with **Scale** 1, divide the real height, in metres, by the one you see, and use the result as **Scale**. For SketchUp, see [how to import a furniture model](/learn/import-furniture-models-into-sketchup).

**Is it lying on its back?** The program that made it uses another "up" direction. In Blender, import it again with **Forward Axis** set to Y and **Up Axis** set to Z. After that, read the height in Z.

In our viewer, use the button that swaps Y and Z.

## What is inside an OBJ file?

A list of points and a list of faces that join them. These lines are from the table, with most of the file left out.

```text From coffee-table.obj
mtllib coffee-table.mtl
o geometry_0
v 0.247812 0.476056 -0.024269
v 0.247762 0.478024 -0.022470
v 0.249437 0.476314 -0.007009
vn 0.9892 0.1117 -0.0948
vt 0.958879 0.264526
f 1/1/1 2/2/1 3/3/1
```

| Line     | What it says                                                                                                                    | How many in the table |
| -------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `mtllib` | "My materials are in this file"                                                                                                 | 1                     |
| `usemtl` | "The next faces use this material"                                                                                              | 1                     |
| `v`      | One point: its x, y and z                                                                                                       | 9,490                 |
| `vt`     | Which spot of the picture goes on a point                                                                                       | 9,490                 |
| `vn`     | Which way the surface faces, for the light                                                                                      | 16,050                |
| `f`      | One face. `1/1/1` is point 1, picture spot 1, direction 1, and the [count starts at 1](https://paulbourke.net/dataformats/obj/) | 16,228                |

The MTL is shorter. This is the part that matters for the colour.

```text From coffee-table.mtl
newmtl Material_0
d 1.000000
map_Kd coffee-table-color.png
```

`newmtl` starts a material and gives it a name. `d` is how solid it is, where 1 is fully opaque. [`map_Kd`](https://paulbourke.net/dataformats/mtl/) links the colour picture, and a line with `Kd` alone would be a plain colour, in amounts of red, green and blue.

### How big is an OBJ file?

Large for what it holds, because every number is written out as text. We exported the table from a GLB with Blender 5.2.3 and weighed each file.

| File                             | Size            |
| -------------------------------- | --------------- |
| OBJ                              | 1,661,799 bytes |
| MTL                              | 239 bytes       |
| Colour picture, PNG, 1024 × 1024 | 876,196 bytes   |
| The three together in a ZIP      | 1,370,537 bytes |
| The GLB we started from          | 326,872 bytes   |

Don't read the last two lines as a fair race. The GLB keeps its picture as WebP, and we saved it as PNG for the OBJ, which is much heavier. What is safe to say is that a ZIP helps: the text shrinks well, and the three files stay together.

## When should you ask for a GLB instead?

When you only want to look at the model, put it on a web page or see it in AR. A GLB [holds the shape, the materials and the pictures in one file](/learn/glb-file), so nothing gets left behind. Ask for OBJ when your program doesn't open GLB, or when you need to read or edit the shape as text.

For the other formats a supplier may offer, see [which 3D file format to choose](/learn/3d-file-formats). If they have no 3D file at all, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares the ways to get one, including from the product photo you already have.

## What goes wrong, and how do you fix it?

| What you see                                     | Likely cause                                             | Fix                                                                                                                      |
| ------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Every model is grey in Blender                   | The view is in Solid                                     | Press `Z` and choose **Material Preview**                                                                                |
| Plain grey or white                              | The MTL is missing, or its name doesn't match `mtllib`   | Put it in the folder with that exact name                                                                                |
| Bright pink in Blender                           | The picture named in `map_Kd` isn't there                | Put it beside the MTL, spelled the same, start a new file in Blender and import again                                    |
| No colour, although the OBJ and MTL are together | The MTL has no `map_Kd` line                             | Ask for the picture and a new export                                                                                     |
| The picture lands in the wrong places            | It is from another version, or the OBJ has no `vt` lines | Search the OBJ for `vt`; ask for the matching pair                                                                       |
| It is 40 metres wide                             | It was exported in centimetres and read as metres        | Import again with **Scale** 0.01                                                                                         |
| It lies on its back                              | The two programs use a different "up"                    | Import again with **Forward Axis** Y and **Up Axis** Z                                                                   |
| You can see flat facets on a curve               | The OBJ has no `vn` lines, or its `vn` lines are flat    | In Blender, right-click the model and choose **Shade Smooth**. If nothing changes, ask for an export with smooth shading |
| It should move, and it doesn't                   | OBJ carries no animation                                 | Ask for a GLB or an FBX                                                                                                  |

## FAQ

### Can I open an OBJ file without the MTL?

Yes, because the shape is all in the OBJ: it opens complete and you can turn it, measure it and edit it. What you lose is the colour, because the program doesn't know which materials or pictures to use. If you only need the shape, for example to check proportions, you don't need the MTL.

### What is an MTL file?

It is the small text file that tells a 3D program which colours and pictures an OBJ uses. In our table it weighs 239 bytes, yet it is the only link between the shape and its colour. Keep it in the same folder as the OBJ, don't rename either of them, and don't delete it.

### Can I edit an OBJ file in a text editor?

Yes, and it is handy for small repairs, such as correcting the name after `mtllib`. Work on a copy and save it as plain text with the same ending. For the shape itself, use a 3D program: moving one point by hand means finding it among thousands of lines that look alike.

### Can an OBJ file have colour without a picture?

Yes, in two ways: the MTL can give each material a plain colour with a `Kd` line, which is enough for painted metal or plastic, and some programs write a colour next to each point in the OBJ. The second way is a later habit and not part of the original format, so not every program reads it.

### Why won't any 3D program open my .obj file?

It may not be a 3D model. Programming tools such as Visual Studio also write files ending in `.obj`, which hold [compiled code for the linker](https://learn.microsoft.com/en-us/cpp/build/reference/dot-obj-files-as-linker-input). Open a copy in a text editor: a 3D model has readable lines that start with `v` and `f`; if all you see is scrambled characters, no 3D program will help.
