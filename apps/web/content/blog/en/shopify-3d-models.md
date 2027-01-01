---

group: "shopify-3d-models"
topic: stores
title: "How to add 3D models to Shopify products"
description: "Add 3D models to Shopify products: the formats and size limits Shopify accepts, the upload steps, the theme check and how shoppers open the model in AR."
date: 2026-11-20
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "shopify 3d models"
cta: "Upload one product photo, check the free angle preview, then add the GLB to a draft Shopify product."
---

To add 3D models to Shopify products, upload a GLB or USDZ file in the Media section of the product in Shopify admin. Shopify accepts files up to 500 MB and optimizes any model over 15 MB. Your theme has to support 3D media, and a clear photo should stay first in the gallery.

![An open shipping box drawn half in green card and half as matte grey clay with a white wireframe mesh, on a dark background](/blog/illustrations/shopify-3d-models/hero.webp "Illustration, not an Easy Render result: an open shipping box drawn in green card on one side and as a clay-and-wireframe mesh on the other.")

## What does Shopify accept for 3D models?

Shopify’s [product media types page](https://help.shopify.com/en/manual/products/product-media/product-media-types) sets the rules, which we checked on 30 November 2026. They fit in one table, so keep it next to you while you prepare the files.

| Media    | Formats                                    | Limit per file                               | Note                                         |
| -------- | ------------------------------------------ | -------------------------------------------- | -------------------------------------------- |
| 3D model | GLB, USDZ                                  | 500 MB                                       | Files over 15 MB are optimized automatically |
| Image    | PNG, JPEG, WebP, HEIC, GIF, TIFF, BMP, SVG | 20 MB, up to 5000 × 5000 px or 25 megapixels | PNG, then JPEG, suit most product photos     |
| Video    | MP4, MOV, WebM                             | 1 GB, up to 10 minutes and 4K                | Served to shoppers as MP4 or HLS             |

A product holds up to 250 media items in total, images, videos and 3D models together, according to [Shopify’s guide to adding media](https://help.shopify.com/en/manual/products/product-media/add-media). The first item is the featured media, which shows on collection pages, in the cart and at checkout.

Shopify’s [developer documentation on product media](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) says it serves 3D models as GLB for the web and as USDZ for AR on iOS. A GLB is the file browsers display, and a [USDZ file](/learn/usdz-file) is Apple’s format for AR on iPhone and iPad.

## What should you check before upload?

Pick one existing product with clear photos and a model you have already opened yourself. Open the GLB in a standalone viewer and turn it to the back and the underside. Check orientation, surfaces and textures, then write down the file size.

Orientation is the usual surprise. The [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) sets +Y as up and has the front of a model face +Z, so a file exported with another convention lies on its back in the viewer.

![The swivel chair GLB that Easy Render built, reopened in Blender in a plain grey view](/blog/figures/shopify-3d-models/chair-inspection.webp "The swivel chair GLB that Easy Render built, reopened in Blender in a plain grey view to check its shape and orientation before upload.")

Weight decides how long a shopper waits. Shopify optimizes anything over 15 MB, but if you [compress the GLB](/learn/compress-glb) yourself first, you choose what changes and can compare the result with the original.

| What you check                                | Where to check it                     |
| --------------------------------------------- | ------------------------------------- |
| Orientation and textures of your source GLB   | Standalone model viewer before upload |
| File size against the 15 MB optimization line | Your file manager before upload       |
| Whether processing finished                   | Media section of the draft product    |
| Thumbnail and gallery position                | Theme preview for the product         |

## How do you add the model in Shopify admin?

1. In Shopify admin, open **Products** and choose a product. For the first test, duplicate it and set the copy to **Draft**, because a product in Draft stops being on sale.
2. In the **Media** section, click **Upload new** and select the GLB or USDZ file, or drag it onto the section. In the Shopify mobile app, the plus icon in the same section adds media.
3. Wait for processing to finish, then save the product.
4. Drag a clear photo to the first position. That featured item appears in collections, the cart and checkout, where a rotating model does not help.
5. Open the product preview, select the model in the gallery and turn it to the back and the underside.

If the upload is rejected, check the format and the size against the table above before anything else. Then reopen the file in your viewer, because a GLB that fails to open there will not process in Shopify either.

If you don't know which products still lack a model, an AI assistant can list them for you. [Which Shopify MCP server to connect](/learn/shopify-mcp) explains how to do that with read-only access; the GLB itself still goes in by hand, with the steps above.

## Does your theme show 3D models?

The upload can work and the storefront can still show nothing. Shopify’s [product media page](https://help.shopify.com/en/manual/products/product-media) says you need a theme that supports 3D models and videos, and that older versions of some themes need an update.

Check the theme’s feature list for product media or 3D models before you blame the file. A custom or heavily edited product template may only render images, so test that template rather than the theme’s default one.

| What happens                                 | Where to look                                                      |
| -------------------------------------------- | ------------------------------------------------------------------ |
| Upload rejected                              | Format and file limits                                             |
| Admin preview works but no viewer appears    | Product media support in the theme and its version                 |
| Viewer works but AR does not open            | The device, the browser and the processed AR file                  |
| Shoppers see the model before the lead photo | The order in the Media section                                     |
| The model opens but the finish changed       | Compare the processed model with the source under similar lighting |
| Model is slow on a phone                     | Transfer size and time until the model can be turned               |

## How do shoppers open it in AR?

On an iPhone or iPad, a supported theme hands the model to [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/), Apple’s viewer for USDZ. On Android, AR goes through Google’s Scene Viewer where the theme offers it.

Test the round trip, not only the opening. A shopper who opens AR should land back on the product page with the variant they chose, without reloading. To see how other shops label the AR button, look at these [augmented reality examples from retailers](/learn/augmented-reality-in-retail).

| Session                               | Expected result                                                     |
| ------------------------------------- | ------------------------------------------------------------------- |
| Desktop, visitor preview if available | Lead photo appears and the 3D item can rotate                       |
| Phone, fresh session                  | The model loads after selection and the reader can return to photos |
| Compatible Apple device               | Quick Look opens where enabled and returns to the listing           |

## What if you have photos but no model?

Most catalogues start with photos only. [How to make a 3D model](/learn/how-to-make-a-3d-model) compares the routes, from a 3D artist to photogrammetry to a model built from one product photo.

Easy Render builds a model from one photo. The angle preview is free with a free account, and a finished model costs {{renderCredits}} credits, as the [Easy Render pricing page](/pricing) lists. Every finished model downloads as GLB and USDZ, with OBJ, FBX and BLEND as extra exports, so the GLB or the USDZ can go into the Media section.

For a whole catalogue, the Easy Render Shopify app works differently: it builds models from your product photos and adds a View in your room button and a QR code through a theme block. Access is by invitation and needs an Online Store 2.0 theme, as [Easy Render for online stores](/ecommerce) explains.

Shopify has no built-in dimensions field for products, so neither route brings the piece's size with it. Add its width, depth or height in the render's Size tab before you download the files or publish the model, and the GLB, the USDZ and AR use that size.

What 3D adds to a product page, and where photos still do the work, is in [3D models for ecommerce](/learn/3d-models-for-ecommerce).

## FAQ

### Which 3D file formats does Shopify accept?

Shopify accepts GLB and USDZ for 3D models, up to 500 MB per file, and optimizes files over 15 MB automatically. Images go up to 20 MB and videos up to 1 GB. A product holds up to 250 media items in total, counting images, videos and 3D models together.

### Does every Shopify theme display 3D?

No. Shopify says you need a theme that supports 3D models and videos, and some older theme versions need an update first. A custom product template may also render only images, so preview a draft on a phone and check that the model opens from the gallery and returns to the photos.

### Should I replace the hero photo with a model?

Keep a clear photo first and place the model after the pictures that explain the product most quickly. The first item also shows in collections, the cart and checkout. On a phone, select the model, rotate it and confirm that you can return to the photos without reloading the page.

### Why does my model look different after upload?

Shopify optimizes the geometry and textures of files over 15 MB while aiming to keep their look. Compare the processed model with your source under similar light. If something changed, compress the file yourself to below 15 MB, so you decide what is simplified, and upload it again.
