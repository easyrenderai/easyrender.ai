# Shopify App Store listing assets

| Asset                                                                | Status                                                                                                                                                         |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App icon, 1200 x 1200                                                | Done: `app-icon-1200.png` (the easyrender sphere on carbon).                                                                                                   |
| Screenshots of the embedded app and of the "View in your room" block | Not made. They have to be taken from the app running in a Shopify admin and on a product page of a development store; the app does not render outside Shopify. |
| Screencast: install, buy a pack, generate, view in AR                | Not made. Same requirement, plus a real phone for the AR step.                                                                                                 |

Listing text, reviewer instructions and the self-review checklist are in the submission pack.

## Shot list

Everything below is taken on the free development store, after the app is deployed and a test pack
was bought (#383). Shopify's rules for listing images: 1600 x 900 (16:9), three to six desktop
images, at least one of the app's own interface, each one a different view or state, no browser
window or desktop background, no logo-only image, no prices, reviews, statistics or promised
results, no personal data, and alt text on each.

Prepare the store first: four to six active products with clean product photos (furniture works
best, for example a wooden table, a swivel chair, a coffee table and a clay vase), so the grid shows
every state at once. Leave one product without a photo for the "Needs attention" state.

Publish those products to the Online Store sales channel (Shopify also ticks Shop when it manages
taxes): Active is not enough. With no product in that channel, Shopify sends the app's theme editor
link (`template=product`) to the Home page template instead, so the block cannot be added to the
product page, and shots 4 and 5 are not possible.

| #   | Shot                                                                                                                                   | Where                                              | Alt text                                                          |
| --- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | The product grid with mixed states: two Ready, one Building with its stage line, one Missing. Filter on "All".                         | The app in the Shopify admin                       | Every product and whether it has a 3D model, in the Shopify admin |
| 2   | Missing products ticked with "Select all missing", the Generate button visible. Crop above the credit packs, so no price shows.        | The app in the Shopify admin                       | Pick the products to turn into 3D models                          |
| 3   | A product mid-build, its line reading "Building the 3D model" (the real pipeline stage).                                               | The app, filter "In progress"                      | Each product shows the real step it is on                         |
| 4   | The theme editor on the product template with the "View in your room" block selected in the block list.                                | Online Store > Themes > Customize, product page    | Add the View in your room block to the product page               |
| 5   | A storefront product page with the "View in your room" button and the QR code next to the photos.                                      | The dev store's storefront (password page removed) | Shoppers see the product in 3D and open it in their room          |
| 6   | Optional, mobile: the 3D model on the phone AR page (`/ar/<id>`), or the model placed in a room through AR Quick Look or Scene Viewer. | A real phone, scanned from shot 5                  | The product in the shopper's room, at its real size               |

Crop the Shopify admin chrome to the app frame where it helps, but keep enough of the admin for a
reviewer to see the app is embedded. Capture at 2x and scale to 1600 x 900.

## Review screencast

In English, about three to five minutes, one take on the development store, showing the expected
result of every step. The app needs no easyrender sign-up, so the reviewer needs no login of ours.

1. Install the app from the Dev Dashboard install link and accept the scopes (`read_products`,
   `write_products`).
2. The app opens inside the admin straight on the product grid, with a balance of 0 credits.
3. Buy the smallest credit pack: the Shopify approval page, approve, back in the app with the new
   balance (on a development store the charge is a test and nothing is billed).
4. Tick two products and click Generate: the button shows the credits it spends, and the rows move
   to Building with their stage, then to Ready.
5. Theme editor: add the "View in your room" block to the product template and save.
6. Open the product page on the storefront: the button and the QR code show.
7. Scan the QR code with a phone and place the model in the room. This step needs a real phone: film
   the phone or screen-record it.
8. Optional, only once Shopify has confirmed it in writing (#382): "Use an existing Easy Render
   account", sign in in the new tab, and back in the app the balance is that account's.

Uninstalling is not part of the screencast: it removes the store's link and is checked once in #385.
