---

group: "woocommerce-3d-models"
topic: stores
title: "How to add a 3D product viewer to WooCommerce"
description: "Add a 3D product viewer to WooCommerce from a GLB you have, or build models from product photos and add a View in your room button with a QR code."
date: 2026-11-29
updated: 2026-12-28
author: Jorge Rodríguez
authorType: person
keyword: "woocommerce 3d product viewer"
cta: "Upload one WooCommerce product photo and check its free angle preview before you connect the whole catalogue."
---

Add a 3D product viewer to WooCommerce in one of two ways. If you already have a GLB, load it with a viewer extension or a model-viewer element in your product template. If you only have photos, the Easy Render connector builds the models and adds a View in your room button and a QR code.

![A round coffee grinder drawn half in its cream and grey finish and half as matte grey clay with a white wireframe mesh, on a dark background](/blog/illustrations/woocommerce-3d-models/hero.webp "Illustration, not an Easy Render result: a coffee grinder drawn in its real finish on one side and as a clay-and-wireframe mesh on the other.")

> **Test the buyer’s next action.** A shopper should be able to leave the viewer, select the right option and add it to the cart without hunting for the button.

## Which setup fits your store?

Start from what you already have. A store with finished GLB files needs a way to show them, while a store with only photos needs the models first.

| Starting point                              | Integration                       | What to verify first                                                    |
| ------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------- |
| An existing GLB and an admin-managed viewer | A WooCommerce viewer extension    | Upload support and where the viewer appears                             |
| An existing GLB and a template you maintain | A web viewer such as model-viewer | Public asset URLs, mobile layout and loading                            |
| Product photos and no models yet            | The Easy Render connector         | The product count and credit total on the button, then the product page |

The first two routes put a rotating model inside the product page. The connector keeps your gallery as it is and adds a button under the add-to-cart block, which opens the model on its own 3D and AR page. Embedding a model from a hosting site is a fourth route, compared in [Sketchfab alternatives for publishing 3D models](/learn/sketchfab).

[Arty’s WooCommerce documentation](https://woocommerce.com/document/arty-3dmodelviewer/) gives one example of an extension that accepts GLB and lets you set the viewer position and height. It requires an Arty account and subscription. Check the exact extension you plan to install, especially if the product has several variants.

## If you already have a GLB

1. Pick an existing product on a staging copy of your store. Keep its [main image and product gallery](https://woocommerce.com/document/adding-product-images-and-galleries/) in WooCommerce, including a photo for each relevant variant.
2. Upload the GLB and attach it to the product in your extension. If you maintain the template, the [model-viewer examples](https://modelviewer.dev/examples/loading/) show how to supply a model and a poster. Host the files at HTTPS URLs that load without a store login, and allow cross-origin access if the model lives on another host.
3. Open the product as a signed-out shopper. Rotate the model, switch variants and add the intended variant to the cart. Repeat at a phone width and on the browsers you support.

| Expected behavior                                | What to check                                                    |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| The regular photo appears before the model loads | Leave the product photo in place and set a poster for the viewer |
| The correct model opens after switching variants | Test models and labels against the actual SKU or variant ID      |
| The main buying controls stay reachable          | Close the viewer and add the variant from the page               |

Check the file before you attach it. A GLB is one binary file that carries the mesh, the textures and the materials, which is why web viewers prefer it. [What a GLB file is](/learn/glb-file) walks through those parts.

Weight matters on a phone. A model of several megabytes keeps a shopper on mobile data waiting, so [compress the GLB](/learn/compress-glb) and compare the result with the original before you upload it.

If you have no model yet, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares the routes, from a 3D artist to a model built from one product photo.

## How does the Easy Render connector work?

The [Easy Render WooCommerce connector](/ecommerce) turns your product photos into 3D models. Each product with a finished model gets a View in your room button and a QR code on its page. It needs WordPress 6.0 or later, PHP 7.4 or later, WooCommerce and product photos served over HTTPS.

1. [Download the plugin ZIP](/downloads/easyrender-3d.zip). Upload it under **Plugins → Add New → Upload Plugin**, as the [WordPress plugin documentation](https://wordpress.org/documentation/article/manage-plugins/) describes, and activate it.
2. Open **WooCommerce → 3D & AR** and press **Connect with Easy Render**. Sign in or create a free account, and confirm that it’s your shop.
3. Read the button before you click it. The page counts the published products that have an HTTPS photo and no model yet, asks Easy Render for the price, and shows the product count and the credit total on the button. To start small, tick **Choose products** and pick one: the button then shows the price of that one.
4. Click it. Products go out in batches of 100, and the click carries the total you saw, so a run that would cost more is refused instead of charged.
5. Follow the new 3D column in the Products list, where each product shows its state.

The connector uses each product’s main photo. Products without an HTTPS photo are skipped and counted, so you know how many still need one.

It also sends the length, width and height from each product's Shipping tab, so the model starts at the product's size in AR and in the downloads. A product without them gets a model at an arbitrary size: fill them in before the run, or add them later in the render's Size tab.

Credits are spent as each model starts building, never before your click. A finished model costs {{renderCredits}} credits, as the [Easy Render pricing page](/pricing) lists. While work is pending, a background job checks every five minutes and copies each product’s state into WooCommerce, so you can close the page.

| State in the 3D column | What it means                                             | What to do                                                         |
| ---------------------- | --------------------------------------------------------- | ------------------------------------------------------------------ |
| 3D ready               | The model is finished and the button shows on the product | Open the product page and check the button and the QR code         |
| In progress            | The product is queued, drafting or building               | Nothing; the column updates by itself                              |
| Waiting for credits    | The account ran out of credits during the run             | Add credits and the product goes on; the page links to them        |
| Needs a usable photo   | The main photo could not be used to build a model         | Replace it with a sharp photo of the whole product on a plain wall |
| Failed, will retry     | The build failed and its credits were refunded            | Click the button again to send the product once more               |

![WooCommerce product page on the Storefront theme with the product photo, the price, the add-to-cart button, a View in your room button and a QR code](/blog/figures/woocommerce-3d-models/storefront-test.webp "Cropped capture of a WooCommerce product page on the Storefront theme with the connector active: the gallery and the cart stay where they were, and the button and QR code sit under the add-to-cart block.")

## What does the shopper see?

View in 3D opens the model inside the product page, where the shopper turns it and zooms in. It loads only after the click, so the page doesn’t get slower.

On a phone, View in your room opens the model’s 3D and AR page. From there an iPhone or iPad hands over to [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) and an Android phone to [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer), with no app to install. On a computer, the shopper scans the QR code to carry the same page to a phone.

To put the same page on a hang tag or a box, make a code for print. [Putting an AR QR code on a product](/learn/ar-qr-code) explains which address goes inside and how much white to leave around it.

A product without a finished model shows no button, so a catalogue that is half processed never shows an empty control. To place the button somewhere else, such as a product tab, use the shortcode `[easyrender_ar id="123"]` with the WooCommerce product ID.

If you uninstall the plugin, the button disappears from your product pages and the models stay in your Easy Render account. Nothing in your product data or gallery has to be cleaned up by hand.

## What to check before enabling it for customers

| Symptom                                     | Check                                                                      |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| The model fetch returns 403                 | Open the model URL in a private window and inspect its host permissions    |
| The product photo disappears                | Review the placement and restore the WooCommerce gallery in the template   |
| The page shifts when the viewer loads       | Reserve a fixed aspect ratio for the poster and viewer                     |
| The AR button never opens the mobile viewer | Check the device, the browser and whether the viewer supports its AR route |

Open one product on an iPhone and on an Android phone before you announce the feature. [Model-viewer’s AR documentation](https://modelviewer.dev/examples/augmentedreality/) describes the handoff and the format each phone uses. Keep the photos and the written dimensions on the page, so shoppers on any device can still decide.

If you also sell on Shopify, [adding 3D models to Shopify](/learn/shopify-3d-models) covers its media gallery, the formats it accepts and its file limits.

## FAQ

### Do I need a WooCommerce plugin to add a 3D viewer?

Use a plugin if you want to manage models from WordPress without editing templates. If you own the theme, you can add a web viewer to the product template and maintain its model URLs, posters and variant mapping yourself. Both options should keep the original gallery and the cart usable on a phone.

### Can I use the same GLB on iPhone and Android?

A GLB works in a browser viewer and feeds Android’s Scene Viewer. An iPhone hands over to Quick Look, which reads USDZ, and some viewers generate that file for you. Easy Render delivers both files for every finished model, and the original photos stay on the page for devices without AR.

### Does the Easy Render connector change my product gallery?

No, it leaves the gallery, the price and the cart as they are and adds a View in your room button and a QR code under the add-to-cart block. Products without a finished model show nothing new. You can also place the button elsewhere with a shortcode and the product ID.

### What should I check before processing more products?

Open one finished product in a signed-out browser and check the button, the QR code and the model on a phone. Read the product count and the credit total on the button before each run. Fix the products marked as needing a usable photo first, because those are skipped.
