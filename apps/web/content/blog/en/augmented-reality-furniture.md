---

group: "augmented-reality-furniture"
topic: stores
title: "Augmented reality for furniture: what to test"
description: "Test a furniture model in AR on iPhone and Android before shoppers see it: the QR link, orientation, floor placement and the way back to your product page."
date: 2026-12-01
updated: 2026-12-01
author: Jorge Rodríguez
authorType: person
keyword: "augmented reality furniture"
cta: "Start with one sharp photo of a table or an armchair, check its free angle preview, and test the finished model on two phones before your shoppers do."
---

Augmented reality lets a shopper place a 3D model of a chair or a table on their own floor through the phone camera. Before you offer it, test one product end to end: the QR code or button, the AR viewer on iPhone and Android, how the piece sits on the floor, and the way back to the product page.

![Illustration of an armchair, its left half solid grey and its right half in matte grey clay covered by a fine white wireframe mesh, on a dark background](/blog/illustrations/augmented-reality-furniture/hero.webp "Illustration, not an Easy Render result: an armchair drawn half as a solid shape, half as a clay-and-wireframe mesh.")

> **Start where the shopper starts.** Open the product page as a guest, on the device a buyer would use, and follow the same button or QR code they will see.

## What does furniture AR show a shopper?

It shows the piece in their room: its shape, its finish and how it looks next to the sofa they already own. The phone finds the floor, places the model on it, and the shopper walks round it or moves it about with a finger.

How big it looks depends on the file. Once the seller adds the piece's width, depth or height in Easy Render's Size tab, the shopper sees it at its real size. Without them, the model opens at an arbitrary size and the shopper resizes it with a pinch.

Not sure this is the right kind of AR for your shop? [Augmented reality in retail](/learn/augmented-reality-in-retail) compares it with the other kinds stores use, with a source for every example.

## Which AR route opens on each phone?

Each platform has its own native viewer, and each one wants its own file. Apple's [AR Quick Look](https://developer.apple.com/quick-look-gallery/) opens USDZ files from Safari on iPhone and iPad. Google's [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) opens GLB or glTF files on Android phones that support ARCore, the Google Play Services for AR.

| Device route                            | File it opens | Check first                                                      |
| --------------------------------------- | ------------- | ---------------------------------------------------------------- |
| iPhone or iPad, Safari, Quick Look      | USDZ          | The file opens, keeps its finish and faces the right way         |
| Android phone with ARCore, Scene Viewer | GLB or glTF   | The model loads from a public link, with no login in the way     |
| Android Chrome with WebXR               | GLB           | The session starts inside the page and closes back to it         |
| Desktop or a phone without AR           | None          | Photos, written dimensions and the buying controls stay in reach |

Most stores do not call these viewers by hand. The open-source [model-viewer](https://modelviewer.dev/examples/augmentedreality/) component shows one GLB in the page and, with `ar-modes="webxr scene-viewer quick-look"`, hands it to whichever route the phone supports. On iPhone it needs a USDZ: either a separate file set in `ios-src`, or one model-viewer creates from the GLB when the button is tapped.

So test the setup you actually ship. A separate USDZ can drift from the GLB after an edit, and a converted one depends on the converter. [What a USDZ file is](/learn/usdz-file) explains the Apple side, and [what a GLB file is](/learn/glb-file) covers the file Android and the web read.

## Step 1: Test the product page on a computer

Open the model page from a computer and check that the browser model, the product name and the QR code all match the listing. If the product has variants, switch the colour or the finish in the shop and look again. A QR code that always opens the default oak when the shopper picked walnut is the most common slip.

![Desktop browser with a wooden table model and a QR code beside it](/blog/figures/augmented-reality-furniture/desktop-en.webp "A public Easy Render model page in a desktop browser. The table turns in 3D, and the QR code opens the same page on a phone.")

Then scan the QR code with a phone camera and read the address before you open it. It should carry the product and the variant, and it should open without a login, because neither Quick Look nor Scene Viewer can load a file that sits behind one.

The same link works on paper when you sell to shops. [Adding a QR code to each piece on a line sheet](/learn/line-sheet) covers the printed size and the white margin the code needs. For a tag, a box or a shop window, [how to print an AR QR code](/learn/ar-qr-code) covers the size, the paper and the test to run first.

## Step 2: Open the page on a phone

On the phone, the page shows the model in the browser first and a button to open the camera. Easy Render's public model pages work this way, with a View in your room button under the model, and the same page answers the QR code from the desktop.

![The same wooden table in a phone-sized browser, with a View in your room button under it](/blog/figures/augmented-reality-furniture/phone-en.webp "The public Easy Render model page in a phone-sized browser, before the native AR viewer opens.")

Check that the button appears on a phone that supports AR and stays hidden, or is replaced by the photos, on one that does not. Then tap it on an iPhone in Safari and on an Android phone in Chrome, because those are the two routes most shoppers will take.

## Step 3: Check the piece once the camera opens

Choose a clear floor in good light, and keep a written note for every device you test. These are the checks, in the order you will meet them:

1. Point the phone at the floor and wait until the viewer finds it. A dim room or a plain glossy floor can stop it from finding a surface at all.
2. Place the piece and compare its front with the product photo. It should face you, not show its side or its back.
3. Look at the feet from low down. All of them should touch the floor, with no gap and none sunk into it.
4. Walk round it and look for a tilt, a missing back panel or a finish that changes under the room's light.
5. Close the viewer and check that you land on the same product page, with the same variant still selected.

Write down the phone, the browser, the variant and what you saw for each run. A short screen recording of any fault saves a round of guessing later.

## What goes wrong, and what causes it?

Most AR faults come from the file, not the phone. The [glTF specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) sets the rules every GLB follows: +Y is up, the front of a model faces +Z, and one unit is one metre.

| What you see                      | Usual cause                                                         | What to fix                                                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| The piece starts turned sideways  | The model's front was not facing +Z when it was exported            | Rotate it in Blender, apply the rotation and export again                                                                                        |
| The feet float above the floor    | The lowest point of the model sits above its origin                 | Move the model so its base rests at height zero                                                                                                  |
| The piece looks tiny or huge      | No dimensions were added, or the units were wrong at export         | For an Easy Render model, add its width, depth or height in the Size tab; for other files, check the scale in Blender, apply it and export again |
| The finish differs between phones | The USDZ and the GLB were made from different versions of the model | Make the USDZ from the current GLB and test both again                                                                                           |
| The wrong colour opens            | The QR code or button points at the default variant                 | Map each variant to its own model and link                                                                                                       |
| The camera never finds the floor  | Low light, a plain glossy floor, or a phone without AR support      | Test in daylight on a textured floor, and keep the photos as the fallback                                                                        |

To read a file before you ship it, drop the GLB into the [Easy Render 3D viewer](/3d-viewer). It opens the model in the browser without uploading it, so you can see which way it faces and whether its base sits flat.

## How does a shopper get back to the product page?

The return trip is where furniture AR loses people. Both native viewers open outside the page, so the shopper has to find their way back to the right product, with the right variant, to buy.

Quick Look and Scene Viewer each offer a way to help. Quick Look can show a banner with your own call to action, such as Add to basket, set in the link to the USDZ. Scene Viewer takes a `title` for the model and a `link` that adds a button back to a page you choose.

Whatever your platform supports, test that the shopper can close the viewer, add the piece to the basket and pay without loading the model again. If that takes more than one tap from the camera view, fix it before you add AR to the next product.

## What AR cannot tell a shopper

AR shows a model, not the piece itself. Light in the room changes how a finish looks, a phone screen shifts colours, and the model is only as faithful as the file behind it.

Before you publish a model, turn it round and compare its back and base with the real piece. How each method gets to a model is in [how to make a 3D model](/learn/how-to-make-a-3d-model).

Keep the original photos, the written dimensions and the materials list on the page for every buyer, as [furniture product page best practices](/learn/furniture-product-page-best-practices) sets out. AR adds to them. It never replaces them.

## FAQ

### Do the original photos and measurements still matter?

Yes. AR shows how a piece might look in a room, but the photos and the measured width, depth and height are what a buyer checks before ordering. Keep them linked to the selected variant, with a unit on every value, and keep them visible to shoppers whose phone cannot open AR at all.

### Can I test furniture AR on a desktop browser?

Partly. A computer shows whether the browser model loads, whether the product name is right and whether the QR code opens the correct page. Placing the piece on a floor needs a real phone, so repeat the camera checks on one iPhone with Safari and one Android phone with Chrome before you show AR to shoppers.

### Which file does each phone need for AR?

An iPhone or iPad needs a USDZ, which AR Quick Look opens from Safari. An Android phone with ARCore needs a GLB or glTF, which Scene Viewer or Chrome's WebXR opens. Keep one master GLB, make the USDZ from it, and test both after every change so the two files never show different finishes.

### What should shoppers see if their phone cannot open AR?

The same product page, with nothing missing. Keep the original photos, the dimensions and the product options visible, and show the browser 3D viewer if the phone can load it. Then check that a shopper can still pick a variant and add it to the basket without ever opening the camera view.
