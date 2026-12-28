# easyrender 3D & AR for PrestaShop

Turns a PrestaShop catalogue into 3D models in one click, and puts "View in 3D" and "View in your room"
buttons and a QR code on each product page. "View in 3D" opens the model inside the page. A shopper on a phone taps the button and sees the product in their
own room (Android Scene Viewer, iPhone Quick Look). A shopper on a computer scans the QR code.

The module holds no generation logic. It sends products to the shared easyrender catalogue API
(`/api/catalog`, the same one the WooCommerce plugin and the Shopify app use), copies the states
back, and shows the AR links. Credits are the only unit and are charged by easyrender.

## Install

1. Download https://easyrender.ai/downloads/easyrender3d.zip (built from this folder on every release by
   `apps/web/lib/plugin-zip.ts`).
2. Back office, Modules, Module Manager, Upload a module.
3. Open the module's Configure page, press **Connect with Easy Render** and approve the shop. A shop without https pastes an API key made at https://easyrender.ai/connectors instead.
4. The button reads "Generate 3D for N products (C credits)". The price is shown before anything is charged.
   Keep the whole catalogue or choose some products first; the page shows the balance, how many models
   it covers and a link to add credits. Click it. Products are sent in batches of 100 and the page follows their progress.
5. A product page shows the buttons and QR code once its model is ready.

Optional: the Configure page shows a background-sync URL. Call it from a cron job (every 5 to 10
minutes) so finished models appear on product pages even when nobody has the Configure page open.

Needs PrestaShop 1.7.7 or later (including 8.x) and photos served over https. Products without an
https cover photo are skipped and counted on the page. Spanish, German, French, Italian and
Portuguese strings are in `translations/`.

## How it works

- `classes/Easyrender3dClient.php`: HTTP client for `quote`, `submit`, `status`, `forget`.
- `classes/Easyrender3dRunner.php`: picks the products that need a model, prices the run, sends
  batches with `maxCredits` (the credits the owner saw), and copies API states onto products.
- `classes/Easyrender3dPrestaShop.php`: the PrestaShop parts: the product query, the
  `easyrender3d_product` table, and the cron token.
- `controllers/admin/AdminEasyrender3dAjaxController.php`: answers the Configure page (PrestaShop
  checks the admin token). `controllers/front/cron.php`: the token-protected sync URL.
- `hookDisplayProductAdditionalInfo`: the buttons and QR code, only for products with a ready model.

## Tests

`php plugins/prestashop/easyrender3d/tests/run.php` covers the client and the runner (batching,
picking, price guard, state mapping, links, translations) with PrestaShop left out. CI runs it with `php -l` on every file.

`plugins/e2e` installs the module on real PrestaShop shops (1.7.8 and 8.1) and drives the Configure
page, the cron URL and the product page, against a mock of the API.

**Not verified:** PrestaShop's own validator, and AR on a real phone.
