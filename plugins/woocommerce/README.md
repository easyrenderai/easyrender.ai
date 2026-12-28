# easyrender 3D & AR for WooCommerce

Turns a store's whole catalogue into 3D models in one click, and puts "View in 3D" and "View in your room"
buttons and a QR code on every product page that has a model.

The plugin only sends products and shows results. All generation, credit spending and refunds happen
in easyrender through the catalogue API (`/api/catalog`, `/api/catalog/quote`).

## How it works

1. **WooCommerce > 3D & AR**: press **Connect with Easy Render** and approve the shop. A shop without https pastes an API key from https://easyrender.ai/connectors instead.
2. The page counts published products that have an https photo and no model yet, asks the API what
   that costs, and shows it on the button: "Generate 3D for 120 products (7,680 credits)". The price
   comes from the API, never from the plugin. The owner can also choose some products, on this page or in
   the Products list (the "Generate 3D" link under a product, or the bulk action). Both lists open this
   page with the products picked, so the price is always on the button before the click. The page shows the
   balance, how many models it covers and a link to add credits.
3. One click sends the products in batches of 100. The click carries the credits the owner saw, and the
   API refuses a run that would cost more.
4. easyrender drafts each product, then builds the 3D model and spends credits as each one starts. The
   page and a background job (WP-Cron, every 5 minutes while work is pending) copy the state onto each
   product (`_easyrender_state`, `_easyrender_render_id`).
5. A product with a finished model shows the buttons and QR on its page. "View in 3D" opens the model
   inside the page (`assets/frontend.js` adds a frame of `/embed/{id}` on the click, not before). They
   sit after the add-to-cart block, or anywhere with `[easyrender_ar id="123"]`. "View in your room" opens `https://easyrender.ai/ar/<id>`; on a phone
   that hands over to Android Scene Viewer or iPhone Quick Look. The QR code carries the same page from
   a computer to a phone.

The Products list has a "3D" column with each product's state (3D ready, In progress, Waiting for
credits, Needs a usable photo, Failed). Spanish, German, French, Italian and Portuguese are in `languages/` (`es_ES`, `es_MX`, `de_DE`,
`fr_FR`, `it_IT`, `pt_PT`; the `.mo` files are built from the `.po` files).

Products without an https photo are skipped and counted. Products with an unusable photo show up as
"need a usable photo"; products that failed are refunded and can be retried by clicking again.

## Install (until it is listed)

Download https://easyrender.ai/downloads/easyrender-3d.zip (built from this folder on every release by
`apps/web/lib/plugin-zip.ts`) and upload it under Plugins > Add New > Upload. Requires WordPress 6.0+, PHP 7.4+, WooCommerce.
Set `define( 'EASYRENDER_API_URL', 'https://...' );` in `wp-config.php` to point at another easyrender.

## Tests

```bash
php plugins/woocommerce/easyrender-3d/tests/run.php
```

These run the client, the product mapping and the shopper block with the WordPress functions stubbed, and
check that every text is translated and that the version numbers match. `plugins/e2e` drives the admin page,
the Products list and the product page in a real WordPress with WooCommerce, against a mock of the API. Not
yet verified: WP-Cron over time and AR on a real phone.

A new version changes the header and the constant in `easyrender-3d.php` and the stable tag and changelog in
`readme.txt` (the WordPress.org listing text).

## Not in this version

OAuth connect instead of a pasted key, variation images.
