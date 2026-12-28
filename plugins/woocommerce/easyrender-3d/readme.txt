=== easyrender 3D & AR ===
Contributors: easyrender
Tags: 3d, augmented reality, ar, 3d viewer, product
Requires at least: 6.0
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 0.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Turn your product photos into 3D models. Shoppers see each piece in their own room from a button or a QR code.

== Description ==

easyrender makes a 3D model from the main photo of each product and adds a "View in your room" button and a QR code to its page.

* Pick one product, a few, or the whole catalogue.
* The button states the number of products and the credits before anything is spent.
* A shopper on a phone taps the button and sees the piece in their room. A shopper on a computer scans the QR code.
* The size you typed in WooCommerce is the starting size of the model.
* A "3D" column in the Products list shows the state of each product.
* Use the shortcode `[easyrender_ar id="123"]` to show the button anywhere.

In English, Spanish, German, French, Italian and Portuguese.

= Credits =

The plugin is free. Each 3D model spends credits from your easyrender account. If a model fails, its credits are returned. See https://easyrender.ai/pricing.

== External services ==

This plugin connects to easyrender (https://easyrender.ai), the service that makes the 3D models. It does not work without it.

* When you open WooCommerce > 3D & AR, and every few minutes while models are being made, it sends your API key and your shop's domain to read the price, your balance and the state of your products.
* When you press the generate button, it sends the ID, name, main photo address and dimensions of the products you chose.
* On the page of a product with a finished model, the shopper's browser loads the QR code image from easyrender.ai. The button opens a page on easyrender.ai.
* When you delete the plugin, it asks the service to forget your shop's product list.

Terms: https://easyrender.ai/terms
Privacy: https://easyrender.ai/privacy

== Installation ==

1. Install and activate the plugin. WooCommerce has to be active.
2. Create an API key at https://easyrender.ai/connectors.
3. Open WooCommerce > 3D & AR, paste the key and save.
4. Choose products, or keep the whole catalogue, and press the button.

== Frequently Asked Questions ==

= Which photos does it use? =

The main photo of each published product. It has to be served over https. Products without one are skipped and counted.

= Can I try it with one product? =

Yes. Choose "Generate 3D" under the product's name in the Products list, or tick it in WooCommerce > 3D & AR.

= What happens if I run out of credits? =

The products you sent wait, and go on when you add credits.

== Changelog ==

= 0.2.0 =
* Pick products from the plugin page, from the Products list, or with a bulk action.
* The page shows your balance and links to add credits.
* The "3D ready" label opens the model.
* Declares compatibility with WooCommerce order tables (HPOS).

= 0.1.0 =
* First version.
