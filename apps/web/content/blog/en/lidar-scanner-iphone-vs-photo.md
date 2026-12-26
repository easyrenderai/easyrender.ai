---

group: "lidar-vs-photo"
topic: making
title: "iPhone LiDAR scanner: which models have it, when to use it"
description: "See which iPhones and iPads have a LiDAR scanner, what it does, which app to open, and when to scan an object, take many photos or use just one."
date: 2027-01-26
updated: 2027-01-26
author: Jorge Rodríguez
authorType: person
keyword: "lidar scanner iphone"
cta: "No LiDAR, or the piece isn't in front of you? Upload the photo you already have and look at its nine views before you build anything."
---

The iPhones with a LiDAR scanner are the Pro and Pro Max models from the iPhone 12 Pro to the iPhone 18 Pro Max. On iPad, only some iPad Pro models have it. Scan with it when a room or a large, plain piece is in front of you; if all you have is a picture, start from one photo.

![Illustration of a Japanese-style stone garden lantern, half in grey granite and half in grey clay under a white wireframe](/blog/illustrations/lidar-vs-photo/hero.webp "Illustration, not an Easy Render result: a stone garden lantern, half granite and half 3D mesh.")

## Which iPhones and iPads have a LiDAR scanner?

We read Apple's lists for [iPhone](https://support.apple.com/en-gb/guide/iphone/aside/iphc07537a89/ios) and [iPad](https://support.apple.com/en-gb/guide/ipad/aside/ipad8a95fdc0/ipados) on 26 December 2026. The word to look for is Pro. A new or expensive model isn't enough: the iPhone Duo and the iPhone Air don't have the sensor.

| Device                       | With LiDAR                                             | Without LiDAR                                       |
| ---------------------------- | ------------------------------------------------------ | --------------------------------------------------- |
| iPhone 18 and Duo            | 18 Pro, 18 Pro Max                                     | iPhone Duo                                          |
| iPhone 17 and Air            | 17 Pro, 17 Pro Max                                     | iPhone 17, 17e, iPhone Air                          |
| iPhone 12 to 16              | Pro and Pro Max of each year                           | Every other model: standard, mini, Plus, SE and 16e |
| iPhone 11 or older           | None                                                   | All, the 11 Pro and the older SE included           |
| iPad Pro, 11-inch or smaller | 2nd, 3rd and 4th generation, M4, M5                    | 11-inch 1st generation, 10.5-inch and 9.7-inch      |
| iPad Pro, larger             | 12.9-inch from the 4th generation, 13-inch with M4, M5 | 12.9-inch, 1st to 3rd generation                    |
| Other iPads                  | None                                                   | iPad Air, iPad mini, iPad                           |

**To check the one in your hand:**

1. Open **Settings**, tap **General**, then **About**, and read **Model Name**. Apple shows [where it is](https://support.apple.com/guide/iphone/get-information-about-your-iphone-iph3dd5fc7e/ios).
2. If it says Pro, find it in the table. If you see only a number, tap it and look it up in Apple's [list of iPhone models](https://support.apple.com/en-us/108044). Under each model that has the sensor, that page says "There's a LiDAR Scanner". On an iPad, use the [list of iPad models](https://support.apple.com/en-us/108043), which names the LiDAR Scanner under each one that has it.
3. For a model newer than this guide, open its tech specs on Apple's site and read the **Sensors** section. The [iPhone 18 Pro page](https://www.apple.com/iphone-18-pro/specs/) says "LiDAR Scanner" there. If yours doesn't, it has no LiDAR.

## What does the LiDAR scanner on an iPhone do?

It measures distance. The camera uses it [to focus faster in low light and for Night mode portraits](https://www.apple.com/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/), and apps use it to measure, to plan a room and to help build a 3D model of an object.

**LiDAR has no colour.** Apple describes [scene depth](https://developer.apple.com/documentation/arkit/arframe/scenedepth) as the distance between the camera and what is in front of it, together with how sure the phone is of each distance.

The wood grain or the fabric on a scanned model comes from the camera, which takes ordinary pictures while you move. The sensor sends out its own infrared light, but the camera can't, so Apple asks for [good lighting](https://developer.apple.com/videos/play/wwdc2023/10191/) to get the colours right.

## Scene depth, RoomPlan or Object Capture: which one do you need?

Apple has four functions that people call "LiDAR", and they give you different things. You won't find them as buttons on your phone. They work inside apps, so knowing the name helps you pick the right app.

| Function             | In plain words                            | What you get                                                                                                                                       | What it needs                                                                                                                      |
| -------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Scene depth          | How far away is each thing I see?         | Distances, not a model                                                                                                                             | LiDAR                                                                                                                              |
| Scene reconstruction | What shape is the space around me?        | [A mesh of your surroundings](https://developer.apple.com/documentation/arkit/visualizing-and-interacting-with-a-reconstructed-scene), used for AR | LiDAR                                                                                                                              |
| RoomPlan             | Where are the walls, doors and furniture? | [A 3D plan of the room](https://developer.apple.com/documentation/roomplan), with the furniture as plain boxes                                     | LiDAR                                                                                                                              |
| Object Capture       | What does this one object look like?      | A model with colour and texture                                                                                                                    | On the phone, [an iPhone Pro from the 12 on, or an iPad Pro from 2021 on](https://developer.apple.com/videos/play/wwdc2023/10191/) |

**For a room, look for RoomPlan. For a piece of furniture, look for Object Capture.** One surprise: the 2020 iPad Pro has LiDAR, but Object Capture starts with the 2021 model.

## Which LiDAR scanner app should you use on an iPhone?

**For one object, Reality Composer.** It is Apple's own app, it is free, and it includes Object Capture. Don't mix it up with Reality Composer Pro, which is a Mac program.

Its [App Store page](https://apps.apple.com/us/app/reality-composer/id1462358802) asks for iOS 17 or later. It also installs on phones without LiDAR, but Object Capture needs an iPhone Pro from the 12 on, or an iPad Pro from 2021 on.

**For a room, any app that says it uses RoomPlan.** Read its App Store description before you install it, and look for three things: the word RoomPlan or "room scan", a LiDAR iPhone among the requirements, and an export format you can open. If you want to compare scanning apps, see [Polycam alternatives](/compare/polycam).

The same reading works for any other object app: look for "Object Capture", and for USDZ or GLB as the export.

## Should you scan, take many photos or use one photo?

Answer four questions before you pick up the phone.

1. Is the piece in front of you, with space to walk round it?
2. Is it large and plain, or small and full of detail?
3. Does it have thin, shiny or transparent parts?
4. Do you need its measurements from the capture?

![Four cases: many photos for grain, a LiDAR scan for rooms and plain pieces, a 3D artist or one photo for the rest](diagram:scan-photos-or-one-photo "Diagram: find your piece and read the method under it. For a room, you need a device with LiDAR.")

In this table, a Pro device is an iPhone Pro from the 12 on or an iPad Pro from 2021 on.

| Your case                                                | Our pick                                              | Why                                                                             | What it asks of you                                                                   |
| -------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| A room, for a plan or a layout                           | Scan with a RoomPlan app                              | It is made for that, and it measures                                            | One room at a time, with the lights on                                                |
| A large, plain piece in front of you                     | Scan with Object Capture                              | Depth helps where a smooth surface gives the camera nothing to hold on to       | An iPhone Pro from the 12 on, or an iPad Pro from 2021 on, and space to walk round it |
| You need the size from the capture                       | Scan, then check with a tape                          | The phone measures distance; a photo doesn't                                    | One real measurement to compare with                                                  |
| A solid piece with grain or pattern                      | Scan it if you have a Pro device; if not, many photos | The pattern gives the camera something to match, and any digital camera will do | Walking round it with the phone, or many overlapping photos and a program             |
| A small piece with a lot of detail                       | Many photos                                           | In the 2021 study, LiDAR was less precise on surfaces under 10 cm               | Close, overlapping photos and a program                                               |
| A large, plain piece, and no Pro device                  | One photo                                             | Many photos need grain or pattern to line up                                    | Checking the sides the photo doesn't show, and adding a measurement                   |
| The piece isn't here: a supplier's photo, sold, far away | One photo                                             | There is nothing to scan                                                        | Checking the sides the photo doesn't show                                             |
| A catalogue that already has good photos                 | One photo of each piece                               | You don't have to set up and capture every piece again                          | A review, piece by piece                                                              |
| Glass, mirror, polished metal or very thin parts         | A 3D artist, or one photo with a check                | Apple advises against scanning them                                             | Comparing every part with the real piece                                              |
| A part made to fit another part                          | None of the three: CAD                                | It needs exact measurements, not a capture                                      | Someone who works in CAD                                                              |

If the piece is in front of you, it is large and you have a Pro iPhone, scan it. It captures the back that is really there. One photo is for when you can't do that, or when you have many pieces and a photo of each.

For the many-photos route, Apple asks for [at least 70% overlap](https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture) between one photo and the next. The programs are in our [photogrammetry software comparison](/compare/photogrammetry-software), and the other ways to get a model are in [how to make a 3D model](/learn/how-to-make-a-3d-model).

## How do you 3D scan a piece of furniture with an iPhone?

With Reality Composer on a Pro iPhone. Apple doesn't publish a step-by-step page for this app that we could find. The buttons in steps 3, 4 and 7 come from a [Rutgers University lab guide](https://sites.rutgers.edu/landarch-labs/fabrication/models/), and the capture advice from [Apple's own session](https://developer.apple.com/videos/play/wwdc2023/10191/).

Apple last updated the app in October 2023, and we haven't run these steps on a phone ourselves. If a button has another name on yours, follow the instructions on the screen.

1. **Prepare the piece.** Pull it away from the wall until you can walk all the way round. Turn on soft, even light. If it is one plain colour, put it in front of something with a pattern.
2. **Measure its height with a tape** and write it down. You will need it at the end.
3. **Open Reality Composer and tap +.** Under **3D Capture**, tap **Object Capture**. If the option isn't there, check that you have an iPhone Pro from the 12 on or an iPad Pro from 2021 on, and update iOS and the app.
4. **Frame the piece.** Put it in the middle of the screen and adjust the box until it covers the whole piece, legs included. Then start the capture with the button on the screen.
5. **Walk round it slowly.** The phone takes the pictures by itself. A dial shows which sides you have covered, so keep going until it is full.
6. **Do three rounds.** Turn a rigid piece with a visible pattern on its side between rounds, to capture the underside. Leave a soft, plain or symmetrical piece where it is, and do the rounds at three heights. After each round, the app should let you go on or finish.
7. **Finish and save the model.** Finish the capture and wait while the phone builds the model. Open the file from the Reality Composer files on the phone, tap share and choose **3D Model Only**. You get a USDZ file.

**Can't walk all the way round?** Object Capture also has an [area mode](https://developer.apple.com/videos/play/wwdc2024/10107/), added in 2024 for that case. Not every app offers it, so look for it in the description. Apple warns that areas over 6 feet, about 1.8 m, can lose detail unless a Mac processes them.

**Need a GLB?** A website or an Android phone will usually ask for one. The Rutgers guide does it in Blender, which is free: **File > Import > Universal Scene Description**, then **File > Export > glTF 2.0**, which writes GLB.

### Check the scan before you use it

- **Height:** compare the model with the tape measurement from step 2.
- **Count:** legs, drawers and arms, against the real piece.
- **Gaps:** look under the seat and between the slats. They should be open.
- **Back and underside:** turn it over. An empty patch means the camera never saw that side, so do another round there.

## How accurate is the iPhone LiDAR scanner?

About 1 cm on objects with sides longer than 10 cm, in a [2021 study of the iPhone 12 Pro](https://pmc.ncbi.nlm.nih.gov/articles/PMC8593014/). Smaller surfaces came out less precise, and the limit for detecting an object was around 5 cm. The study measured 14 boxes, not furniture, and no newer models, so check one dimension of your scan with a tape measure.

The distances are points, and the further away you stand, the more the points spread out. The same study measured about 7,225 points per square metre at 25 cm and 150 at 250 cm.

We put those two densities on a computer model of a side table, 50 × 40 × 55 cm with legs 4 cm thick, seen from the front. It is a simulation with the iPhone 12 Pro figures, not a scan. At 25 cm the whole table doesn't fit in one frame, so that column adds up several positions.

| Simulation, iPhone 12 Pro figures    | At 25 cm   | At 250 cm |
| ------------------------------------ | ---------- | --------- |
| Gap between points (our calculation) | 1.2 cm     | 8.2 cm    |
| Points on the table                  | 460 to 505 | 6 to 12   |
| Points on the two front legs         | 308 to 315 | 6 or 7    |

![The front of a side table drawn twice: covered in dots at 25 cm, and with 12 dots and one empty leg at 250 cm](/blog/figures/lidar-vs-photo/point-density.webp "A simulation, not a scan: the points that land on the table at the densities measured on an iPhone 12 Pro. The 250 cm side is one still instant; the 25 cm side needs several. At 250 cm the right leg gets none.")

At 250 cm, one of the two front legs got no point at all in any of the 16 positions we tried. The gap between points is twice the width of the leg.

This doesn't predict your finished scan. A real one moves, adds up points from many positions and combines them with the camera, and newer models may measure differently. What it does tell you is to get close to anything thin.

## What if you only have one photo?

Then a scan isn't possible, and AI proposes the sides the camera didn't see. That is the important difference: a scan records the back, and a photo gives you a back to check.

These are the steps on Easy Render, with a free account and no card for the preview.

1. **Choose the photo.** Take the one that shows the whole piece from a corner, so you see the front, a side and the top. Our advice is at least 800 pixels on the short side.
2. **Click [Upload a photo](/#try)** and pick the file: JPEG, PNG, WebP or AVIF. The preview starts by itself. There is a daily limit on free previews, so begin with your best photo.
3. **Create your free account** to see the result.
4. **Look at the nine views:** eight around the piece and one from above. Start with the back and the sides your photo doesn't show. Compare them with another picture, the product sheet or the supplier.
5. **Count** legs, drawers, handles and gaps.
6. **Correct before you build.** **Fix one view** changes the spot you click. **Correct the views** redraws them all, and its text box is where you name a material or a missing part. Both show their cost first.
7. **Click Create 3D model.** It costs {{renderCredits}} credits, and they come back if the build fails. The plans are on the [pricing page](/pricing).

A photo has no measurements in it, so you add them. Open the **Size** tab, type the width, depth or height in centimetres and click **Save size**. The GLB, the USDZ and the AR view then use that measurement.

Choosing the photo is half the work. [How to make a 3D model from photos](/learn/how-to-make-a-3d-model-from-photos) shows which shot to use and what to check on each side.

## What goes wrong, and how do you fix it?

The causes come from Apple's guidance and the 2021 study. The fixes are our advice.

| What you see                       | Likely cause                                                      | What to do                                                                                                           |
| ---------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| The app doesn't offer a LiDAR scan | Your device isn't a Pro, or the app needs a newer iOS             | Check **Model Name**, update, or use many photos or one                                                              |
| Legs are missing or broken         | They are too thin for the points that reached them                | Add a round at leg height, as close as you can with the whole piece on screen; if they still fail, change the method |
| Holes in a mirror, glass or chrome | Shiny and see-through surfaces don't scan well                    | Stop scanning. More rounds won't help                                                                                |
| The capture keeps stopping         | You are moving too fast, or the piece left the frame              | Slow down and keep the whole piece on screen                                                                         |
| The shape is bent or doubled       | The piece moved or changed shape between rounds                   | Don't turn soft pieces; repeat with it still                                                                         |
| A smooth sofa comes out lumpy      | A plain surface gives the camera few details to match             | Use Object Capture with LiDAR, soft light and a patterned background                                                 |
| A room comes out open or crooked   | A full-height mirror, glass, a high ceiling or very dark surfaces | Cover the mirror, turn on the lights, scan one room at a time                                                        |
| You got a box and not your table   | RoomPlan recognises furniture and draws it as boxes               | Use Object Capture or a photo for the piece                                                                          |
| The height doesn't match the tape  | The app used photos without depth, or the capture is off          | Scale the model to the height you measured                                                                           |

For rooms, [Apple's advice](https://developer.apple.com/videos/play/wwdc2022/10127/) is a space of up to about 9 × 9 m, at least the light of a living room at night, and scans of under five minutes.

## FAQ

### Does the iPhone 16 or 17 have LiDAR?

Only the Pro and Pro Max versions do: 16 Pro, 16 Pro Max, 17 Pro and 17 Pro Max. Apple's list leaves out the iPhone 16, 16 Plus, 16e, 17, 17e and iPhone Air, and the iPhone Duo too. You can still make a 3D model with any of them, from many photos or from one.

### How do I use the LiDAR scanner on my iPhone?

Through an app, because the phone has no LiDAR button. For one object, open Reality Composer, Apple's free app, tap + and choose Object Capture; for a room, use an app that says it works with RoomPlan. For a quick length, open Apple's Measure app, which is already on the phone unless you deleted it.

### Can you 3D scan an object without LiDAR?

Yes: take many overlapping photos all the way round the object and process them in a photogrammetry program. It works best on solid pieces with some grain or pattern. You may have to set the size yourself afterwards, because ordinary photos don't record how far away the object was.

### What is the range of the iPhone LiDAR scanner?

Up to 5 metres, according to the 2021 study of the iPhone 12 Pro. That is the maximum, not a good distance: the points spread out as you move away. For its [Measure app](https://support.apple.com/en-gb/guide/iphone/iphd8ac2cfea/ios), Apple recommends 0.5 to 3 metres; for furniture, stay as close as you can while the whole piece fits on the screen.

### Can LiDAR scan glass or mirrors?

Not well: Apple says full-height mirrors and glass are difficult for the sensor, and tells you to avoid reflective or transparent objects in Object Capture. In a room, cover the mirror before you scan. For a glass table, ask a 3D artist, or start from a photo and compare every part with the real table.
