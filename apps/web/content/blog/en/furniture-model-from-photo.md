---

group: "furniture-model-from-photo"
topic: making
title: "3D furniture model from a photo: sofas, chairs, tables"
description: "Make a 3D furniture model from one photo: what the shot must show for sofas, chairs and tables, which materials need care, and how to check legs and backs."
date: 2026-11-27
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "3d furniture model from photo"
cta: "Got a three-quarter shot of a chair, sofa or table with every leg in view? Upload it and count the legs in the free preview."
---

To make a 3D furniture model from a photo, shoot the whole piece from a three-quarter angle with every leg, the floor beneath it and the top of the backrest in view. Check the generated angles for leg count, the back and the frame under the seat before you build. Then inspect wood, fabric or metal in neutral light.

![Illustration of a low bench, the left half in pale wood and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/furniture-model-from-photo/hero.webp "Illustration, not an Easy Render result: a bench drawn half in pale wood and half as its wireframe mesh, with one solid leg at each end.")

## Why is furniture harder than other products?

A vase or a lamp is mostly one closed shape. Furniture is a set of parts with air between them: four legs, a stretcher, a gap under the seat, slats in a backrest. The photo has to show where each part starts and where the background shows through.

Furniture also has a back that buyers care about. A sofa that will stand in the middle of a room, or a dining chair seen from behind at the table, has to look finished from every side. A single photo shows at most two faces, so the rest is predicted, and that is what you review.

The general method for any object is in [how to turn a photo into a 3D model](/learn/how-to-make-a-3d-model-from-photos). This guide covers what changes for sofas, chairs, tables and cabinets. If the piece is still only a drawing, see how to [turn a furniture sketch into a 3D model](/learn/sketch-to-3d-model) instead.

## What must the photo show for each type of furniture?

| Piece        | The photo must show                                          | What to check in the preview                           |
| ------------ | ------------------------------------------------------------ | ------------------------------------------------------ |
| Sofa         | Both arms, the full seat depth and all visible feet          | The back panel, the number of cushions, foot spacing   |
| Armchair     | One arm in profile, the seat front and the backrest top      | Arm shape on the hidden side, how the back is finished |
| Dining chair | All four legs, the stretchers and the backrest slats         | Leg count, stretcher position, slat count              |
| Table        | The top edge, every leg or base, and the floor under the top | Leg spacing, apron depth, the underside of the top     |
| Sideboard    | The front, one side and the plinth or feet                   | Door and drawer count, handles, the back panel         |
| Shelving     | Every shelf edge and the uprights                            | Shelf count, open or closed back                       |

The column on the right is your review list. Write it down before you look at the preview, so you count what the product really has instead of accepting what looks plausible.

## How do you photograph furniture for a 3D model?

1. **Shoot at three-quarters.** Turn the piece about 30 to 45 degrees so the front and one side show, which gives the depth a front view hides.
2. **Put the camera at seat or table height.** From too high, the legs shorten and the gap under the seat closes up.
3. **Use a longer lens or step back.** Shopify's [guide to briefing a 3D modeller](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) suggests a 50 mm lens for large items like furniture, which keeps the far legs from shrinking.
4. **Clear the outline.** Remove throws, loose cushions and plants that cover arms, legs or the back edge.
5. **Leave floor under the legs.** A strip of visible floor shows where each foot ends.
6. **Pick a background that contrasts with the legs.** Black metal legs vanish against a dark wall, pale oak against a white one.

Keep the other photos you take, especially a straight rear view. They are not used to build the model, but they are what you compare the predicted back against. Lighting and backdrop setups are covered in [furniture photography for online stores](/learn/furniture-photography).

![Source photo and 3D preview of the coffee table](/blog/figures/furniture-model-from-photo/coffee-table-photo-model.jpg "Reference photo at left and a still of the exported Easy Render model at right: the round top and the slab supports read from the same three-quarter angle.")

## Which furniture materials need extra care?

Each material fails in its own way, so check each one with a specific question rather than a general "does it look right".

| Material                  | What to check in the model                                                |
| ------------------------- | ------------------------------------------------------------------------- |
| Solid wood                | Grain runs along each leg and rail, and the tone matches in neutral light |
| Upholstery and bouclé     | Seams sit where they do on the product, and the weave is not stretched    |
| Cane, rattan, woven seats | The pattern keeps its rhythm across the panel                             |
| Tubular metal             | Bends are smooth curves with no kinks or flat spots                       |
| Glass tops                | The edge is visible and the base shows through where it should            |
| Marble and stone          | The veining is continuous across edges and the surface sheen matches      |

Real wood grain follows the length of each part, so a leg with grain running across it reads as wrong to a buyer at once. Real tube frames have limits too: Xometry's [tube bending design tips](https://www.xometry.com/resources/tube/tube-bending-design-tips/) advise a bend radius of at least twice the tube diameter, so a cantilever chair frame should show wide, even curves.

Shine is the other common giveaway. In the [glTF 2.0 material model](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), a surface is either metal or not, and painted or lacquered metal behaves like a non-metal. A walnut top that looks like brushed steel needs its metallic value set back to 0.

## How do you check legs, backs and undersides?

Turn the model slowly through a full circle, then look at it from floor level and from above. Most furniture problems hide in those two views.

- **Legs.** Count them, then check that every foot touches the same floor plane and that matching legs have the same thickness.
- **Stretchers and aprons.** Confirm they join the legs at the heights shown in your photos.
- **Backs.** Compare the back of a sofa or chair with your rear reference photo: fabric, panel or exposed frame.
- **Undersides.** Look under seats and tabletops from a low angle, which is where a buyer's phone will be in AR.
- **Openings.** Check that gaps between slats, under a sideboard or inside a shelf stay open.

If the preview gets one of these wrong, fix the photo rather than hoping the build corrects it. A brighter background behind dark legs, or a lower camera, usually changes the result more than a second attempt with the same shot.

## How do you build it with Easy Render?

1. Upload the three-quarter photo with the whole piece in frame.
2. Open the free angle preview and run the review list from the table above.
3. If every leg and the back look right, confirm the build: a standard model costs {{renderCredits}} credits, as listed on the [Easy Render pricing page](/pricing).
4. Download the GLB and the USDZ, and open the GLB in the [online 3D viewer](/3d-viewer) before it goes on a product page.

To see the piece in a room on a phone, [augmented reality for furniture](/learn/augmented-reality-furniture) explains what to test on iPhone and Android. To stage it in a rendered room, [3D furniture models for home staging](/learn/3d-furniture-models-home-staging) covers orientation, size and light, and [furniture product page best practices](/learn/furniture-product-page-best-practices) covers the page it sells from.

## Verify one sample in its own viewer

We opened the public coffee table GLB in Blender. It contains 16,228 triangles and the file in the showcase is 326,872 bytes, well under Google's [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) recommendation of 100,000 triangles for Android AR.

| Check              | Accept when                                                       |
| ------------------ | ----------------------------------------------------------------- |
| Silhouette         | The round top and the supports read clearly from the store camera |
| Reference photos   | They confirm the details that matter to the buyer                 |
| Destination viewer | It opens the actual delivery file and shows its material          |

Keep the original photo, the variant ID, the approved preview and the exported file together. When the product changes, for a new fabric or a new leg finish, you can repeat exactly the same checks. Other routes to a model, from scanning to hiring a modeller, are compared in [how to make a 3D model](/learn/how-to-make-a-3d-model).

## FAQ

### Should I photograph the back of the furniture separately?

Yes, keep a straight rear view as a reference. The model is built from your main three-quarter shot, so the back is predicted from it. The rear photo lets you check whether the back is fabric, a panel or an exposed frame, and where the legs attach, before you publish.

### What if a thin chair leg blends into the background?

Change the background or the light so the leg's edge stands out. Dark metal legs need a pale wall, light wood a darker one, and a strip of floor should show beneath every foot. Check the leg is clearly separated in the photo itself, because the preview can only follow edges the camera captured.

### Which angle works best for a sofa or a table?

A three-quarter view from about seat or table height. It shows the front, one side and the depth of the piece, keeps all the legs visible and shows the floor underneath. A straight front view hides the depth, and a high angle shortens the legs and closes the gap under the seat.

### Which file do I send to the shop?

Send the format the store's viewer accepts, usually GLB, and add a USDZ for AR on iPhone and iPad. Test the delivered file itself, not your working copy. Keep the reference photos and the variant ID with the model, then check orientation, materials and that the upload landed on the right product variant.
