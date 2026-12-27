---

group: "ai-product-photography"
topic: photography
title: "AI product photography: what to generate and check"
description: "AI product photography that stays true to the product: which edits are safe, how to check shape, colour and labels, and the store rules on AI images."
date: 2026-12-11
updated: 2026-12-11
author: Jorge Rodríguez
authorType: person
keyword: "ai product photography"
cta: "Start from one real product photo and review the free angle preview before you spend a credit."
---

AI product photography is safe to publish when the product itself stays real. Use AI for backgrounds, scenes, cleanup and upscaling, and treat anything that redraws the product, such as a new angle, colour or label, as a draft to check against a real photo. Keep the AI metadata in the file, because Google Merchant Center requires it.

![An apothecary bottle with a screw cap, its left half in terracotta orange and its right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/ai-product-photography/hero.webp "Illustration, not an Easy Render result: a bottle drawn half in its real finish and half as a wireframe, to show the line between the product you photographed and what a model redraws.")

## What can AI product photography do today?

Most tools offer the same handful of operations. Google's Product Studio, for example, can [change the background, remove it, increase resolution and turn an image into a short video](https://support.google.com/merchants/answer/13708167), and it generates four candidate scenes for each prompt you write.

Shopify's media editor does similar work inside the admin. Its [Shopify Magic media generation](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/shopify-magic/media-generation) replaces a background with a solid colour using automatic subject detection, changes backgrounds or lighting from a written prompt, and keeps a **Revert to original** button.

Other tools go further and draw the product itself: a side you never photographed, a different colour, a model wearing it. Those are the edits that need the most care, because the output is a prediction of what the product looks like.

Each of these starts from a photo of the real product. If you plan to pay for that one photo, [ask about minimum orders and booking fees](/learn/product-photography-cost#what-does-the-price-per-photo-leave-out) first, because they can cost more than the photo itself.

## Which AI edits are safe for a product listing?

Sort every edit by how much of the product it redraws. An edit that keeps the product pixels and changes what surrounds them is easy to check. An edit that redraws the product can change a stitch, a hinge or a letter, and those changes are hard to spot at a glance.

![A list of six AI edits from the safest to the riskiest: remove the background, upscale, new background or scene, relight or retouch, draw a side you did not shoot, change the colour or label, each with what to check](diagram:ai-edit-risk "Diagram of AI edits ordered by how much of the product they redraw. The first three keep the product as photographed; the last two need a real reference for every visible feature.")

| Edit                      | Main image?        | Where it fits best                  | What to check                               |
| ------------------------- | ------------------ | ----------------------------------- | ------------------------------------------- |
| Background removal        | Yes                | Main image, marketplace feeds       | Edges, gaps between legs or handles         |
| Upscaling                 | Yes                | Zoom images, large banners          | Text, fine texture, invented detail         |
| New background or scene   | Rarely             | Lifestyle images, ads, social posts | Shadow, contact with the floor, added props |
| Relighting and retouching | With care          | Any image, after a colour check     | Colour, gloss, material                     |
| A side you did not shoot  | Only after a check | Extra gallery views                 | Every feature against the real product      |
| New colour or label       | No                 | Mood images, clearly not a variant  | Shoot the real variant instead              |

Our rule of thumb: if a buyer could return the product because the picture showed something different, that picture needs a real reference. A new background rarely triggers that. A redrawn label or a recoloured fabric often does.

## How do you prepare a reference before generating?

The reference is what you judge every AI image against, so shoot it before you open any AI tool. It does not need to be beautiful, only true.

1. **Shoot one clean photo per variant.** Neutral light, the whole product in frame, a plain background. [Product photography lighting](/learn/product-photography-lighting) covers a one-light setup that works.
2. **Add the details AI gets wrong most.** A straight shot of the label, a close-up of the material and the back if it differs from the front.
3. **Write the facts down.** SKU, colour name, material and finish, and anything a buyer cannot see from the front, such as a zip on the back.
4. **Keep the reference with the outputs.** Save it next to the AI images under the same SKU, so whoever reviews the gallery later can compare them.

For a reference that can also become the main image, [white background product photography](/learn/white-background-product-photography) shows how to keep a pure white backdrop without losing pale edges.

## How do you check an AI image before you publish it?

Review one change per round, side by side with the reference, at the same size. The order below goes from the checks that catch most problems to the finer ones.

1. **Silhouette.** Put the candidate on a layer above the reference at 50 per cent opacity. Legs, handles and caps should line up, or differ only by the angle you asked for.
2. **Count the parts.** Buttons, drawer handles, straps, eyelets. A model can add a fourth leg or drop a pocket.
3. **Read the label letter by letter** at 100 per cent. Generated text often looks right at thumbnail size and wrong when zoomed.
4. **Compare colour on neutral ground.** Sample the same area in both images with an eyedropper and look at the numbers, not only the screen.
5. **Check the material.** Matte stays matte, brushed metal keeps its grain, and fabric keeps its weave.
6. **Look at the ground contact.** A product with no contact shadow, or a shadow that falls away from the light, looks pasted in.
7. **Shrink it.** View the image at the size of a category grid tile and check the product still reads as itself.

![A review loop: a real reference photo and an AI candidate are compared side by side at full size and as a thumbnail; a match is published with its AI metadata, a difference is redone or reshot](diagram:ai-review-loop "Diagram of the review loop. Every candidate is compared with a real photo of the same SKU before it is published, and a failed check sends it back with a note of what differed.")

When a candidate fails twice on the same detail, stop prompting and use a photograph for that view. Repeated generation rarely fixes a detail the model has never seen.

## How should you handle colour variants?

Shoot every colour you sell. Recolouring one photo looks fine on a flat shade, but it changes how a material reacts to light: dark navy velvet and pale grey velvet do not shade the same way, and a recoloured photo keeps the shading of the original.

Use one real source image per variant and name the files by SKU and colour. Before publishing, lay all variants side by side in one sheet and check that each one matches its swatch and its own reference. [Shoe photography](/learn/shoe-photography) shows the same routine across colourways.

## What do stores and marketplaces require for AI images?

Google Merchant Center states that [all images created using generative AI must carry metadata saying so](https://support.google.com/merchants/answer/6324350), and asks you not to remove embedded tags such as the IPTC DigitalSourceType property. The same page rejects placeholders, borders and watermarks, and products in the image that are not sold together with the main product.

The IPTC vocabulary separates the two cases you meet most. [Its definitions](https://cv.iptc.org/newscodes/digitalsourcetype/) describe "Created using Generative AI" for a fully generated image and "Edited using Generative AI" for inpainting or outpainting on a real photo. Pick the export settings in your editor that keep these fields.

[Which AI metadata value to write](/learn/label-ai-generated-product-images#what-metadata-should-ai-generated-product-images-carry) depends on how the image was made. A real product on a generated background is a case of its own, and some tools drop the field when they resize or convert the image.

Keep generated props out of the main image, because they read as products sold together with yours. A styled scene with a vase and a rug belongs further down the gallery, with a main image that shows only what is in the box.

## What goes wrong with AI product images, and how do you fix it?

| Symptom                               | Cause                                        | Fix                                                       |
| ------------------------------------- | -------------------------------------------- | --------------------------------------------------------- |
| Label text is garbled or misspelt     | The model redrew the lettering               | Mask the label so it is kept, or composite the real label |
| An extra leg, strap or handle appears | The model filled a side it had not seen      | Use a photo for that view, or regenerate with a reference |
| Colour shifts between gallery images  | Each image was generated or relit separately | Correct all images against the same grey reference        |
| Fabric or wood looks like plastic     | Upscaling or retouching smoothed the texture | Lower the strength, or upscale less                       |
| The product floats above the floor    | Background swap without a matching shadow    | Add a contact shadow, or choose a plain backdrop          |
| A pale halo around the edges          | Background removal left fringe pixels        | Refine the mask by hand on thin parts and corners         |
| The image is flagged after upload     | AI metadata stripped on export               | Re-export with the IPTC metadata kept                     |

## How does Easy Render use AI on a product photo?

Easy Render starts from your real photo rather than from a text prompt. From one photo it draws an angle sheet of the product, which you review for free with a free account and no card, and the same sheet becomes the 3D model once you approve it, for {{renderCredits}} credits.

The product photos tool turns that one photo into nine views on a white background, each 2000 by 2000 pixels. Every view is checked before it is kept: the object in frame and clear of the edges, a white backdrop, sharp detail and colours close to the photo.

A view that fails is drawn again, and you can correct any single view by describing what should change.

The [Easy Render models page](/models) lists which AI models draw the sheet and build the 3D file. For what to shoot first, read [product photography for ecommerce](/learn/product-photography-for-ecommerce), and for the 3D route itself, [how to make a 3D model](/learn/how-to-make-a-3d-model). Small, shiny products follow the same reference rule, as [jewelry photography](/learn/jewelry-photography) shows.

## FAQ

### Can I use AI product photos on Google Shopping?

Yes, as long as the image meets the normal image rules and keeps its AI metadata. Google Merchant Center asks that images made with generative AI say so in their metadata, such as the IPTC DigitalSourceType tag. Show only the product being sold in the main image, without borders, watermarks or props sold separately.

### Should my main product image be AI-generated?

Keep the main image as close to a photograph as you can: a real photo with the background removed or cleaned up is the safest choice. Use generated scenes and extra angles further down the gallery, after you have checked each one against a real reference of the same SKU.

### Can AI make several product photos from one picture?

Yes. Tools can draw extra angles, scenes and crops from a single photo. Sides the camera did not see are predicted, so compare each new view with the real product before you publish it, and photograph any view where a detail such as a label, a zip or a hinge does not match.

### How do I label AI images for customers?

Keep the AI metadata in the file and follow each marketplace's own disclosure rules. On your own store, we'd put a short note next to the image, such as "Real product, AI-generated background". [Which images need that label](/learn/label-ai-generated-product-images) depends on whether AI changed the surroundings or the product itself. Never label a generated view as a photograph.
