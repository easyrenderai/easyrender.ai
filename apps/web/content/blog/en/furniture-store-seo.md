---

group: "furniture-store-seo"
topic: stores
title: "Furniture store SEO: what to fix first, and how"
description: "SEO for furniture stores you can do yourself: category pages, filters, finishes, photos, product data and local search, with Google's own sources."
date: 2027-01-19
updated: 2027-01-19
author: Jorge Rodríguez
authorType: person
keyword: "furniture store seo"
cta: "Take the piece whose shape is hardest to explain in photos, upload one picture and check its nine free views before you build a 3D model."
---

Furniture store SEO (search engine optimisation, the work of being found on Google) starts with three decisions: which category pages deserve to exist, what happens to your filters, and which address each finish gets. Photos and product data come next. If most of your sales happen in a showroom, begin with [local search](#how-do-you-do-local-seo-for-a-furniture-showroom).

![Illustration of a wardrobe with ribbed doors, one half in walnut and the other half in grey clay under a white wireframe](/blog/illustrations/furniture-store-seo/hero.webp "Illustration, not an Easy Render result: a walnut wardrobe, half finished and half 3D mesh.")

You can do most of this yourself, and we mark the parts that need a developer. The guide is about how a buyer reaches the product page. What the page has to show once they are there, from measurements to delivery, is in our guide to [furniture product pages](/learn/furniture-product-page-best-practices).

## What should you do first?

Start by looking, not by changing things. One afternoon tells you which of the problems below you have, and one week is enough to deal with the first ones.

**One afternoon, on your own:**

1. Open [Google Search Console](https://support.google.com/webmasters/answer/9008080?hl=en), Google's free tool that shows how your shop does in search, and verify that the site is yours. If it asks for a tag or a file you can't add, send that screen to whoever looks after your site. A new account takes a few days to show data.
2. Search Google for `site:yourshop.com`, with your own address. If you see pages with a `?` and a list of filters, go to [the filter section](#what-should-you-do-with-filters) first.
3. Open one product, change the finish and watch the address bar. Write down whether the address changes.
4. List your category pages and mark each one with the table in the next section. If Search Console has no data yet, use the other two places and come back to the third next week.
5. Rewrite the titles of your ten best sellers.
6. If you have a showroom, check the address, the opening hours and the category in your Google Business Profile, the free listing that appears on Maps.

**One week, with help where it says so:**

| Day | What you do                                                                                                                | Who can do it                                                   |
| --- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1   | Create or merge category pages, and link them in the menu                                                                  | You, in the shop's admin                                        |
| 2   | Close the filters and test the result. If filter pages are already in Google, ask for `noindex` today and close them later | A developer, or you if your platform has a setting for it       |
| 3   | Give each finish its address and check the canonical                                                                       | You check it. A developer changes the template                  |
| 4   | Rename the main photos and write their descriptions                                                                        | You                                                             |
| 5   | Add or correct the product data, then test it                                                                              | You, if your theme or a plugin writes it. Otherwise a developer |
| 6   | Fill in the Merchant Center product list                                                                                   | You, with an export from your shop                              |
| 7   | Write the page for your showroom and reply to reviews                                                                      | You                                                             |

If you hire someone for the week, ask them to check four things:

- Filter addresses are closed to Google.
- Each finish has its own address.
- The canonical matches your menus and your sitemap.
- Price and stock are in the product data.

The order and the days are our judgement, for a shop with one or two hundred products. With thirty products and no filters, skip day 2.

## Which category pages does a furniture store need?

One for each type of furniture, one for each room, and a few combinations that people really search for. Everything else is a filter.

Buyers describe furniture in four ways: type (chest of drawers), room (bedroom), material (walnut) and measurement (under 60 cm wide). The table decides which mixes become a page. The rules are ours, not Google's.

| Page                                            | Should it exist?                  | Test it must pass                                                                |
| ----------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------- |
| Type: "chests of drawers"                       | Yes, always                       | You sell more than two or three                                                  |
| Room: "bedroom furniture"                       | Yes                               | It gathers types and links to them. It doesn't repeat their texts                |
| Type and material: "walnut chests of drawers"   | Only if it passes both tests      | People search for it, and you have at least five pieces to show                  |
| Type and measurement: "chests under 60 cm wide" | Rarely, for a need you hear often | The same two tests                                                               |
| Type and colour and price and order             | No                                | It is a filter. Leave it for people already in the shop                          |
| A category that has become empty                | Not for now                       | Hide it from Google with `noindex` until stock returns, or remove it if it won't |

The last row follows [Google's advice for shops](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites). `noindex` is a tag that asks Google to leave a page out of its results. Look for it in the category's settings, or ask your developer.

**How to know if people search for it.** Look in three places: the **Queries** tab of the Performance report in Search Console, the suggestions Google shows while you type, and the questions customers ask you in the shop. If none of the three mentions it, don't build the page.

**What to write on it.** A name people use, two or three sentences only you could write (widths you stock, woods, delivery time), and links to the pieces. If you can swap "walnut" for "oak" and the text still works, it isn't finished.

Don't go further and make a page for every phrase. Google's spam policies name [many pages made mainly to manipulate rankings](https://developers.google.com/search/docs/essentials/spam-policies) as an abuse, however they are written.

### Link the pages you want found

Google looks at the links between pages, not at the folders in the address, to work out [which pages matter most](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) in a shop. Three habits cover it:

- Menu to categories, categories to subcategories, and from there to every product. Google generally doesn't type in your search box.
- Link your best pieces from the home page and from your articles.
- Ask your developer one question: are these real links (`<a href>`), or buttons that only work with a script? Google follows the first kind.

![Map of a shop with home, type, type and material and product pages open to Google, and filter addresses behind a barrier](diagram:furniture-url-map "Diagram: the pages Google should reach, the filters it can skip, and the main address that both finishes point to.")

## What should you do with filters?

Keep them for your customers and stop Google from visiting them. Each filter can add its own piece to the address, such as `?filter_color=green`, and that piece is called a parameter. Every combination is a new address.

### Count your own

Take one category, "chests of drawers", where the buyer can pick one value or none in each filter. Add one to the values of each filter, for "none", and multiply.

| Filter   | Values | Plus "none" | Running total |
| -------- | ------ | ----------- | ------------- |
| Material | 6      | 7           | 7             |
| Colour   | 8      | 9           | 63            |
| Width    | 5      | 6           | 378           |
| Style    | 6      | 7           | 2,646         |
| Price    | 5      | 6           | **15,876**    |

That is 15,876 addresses for one category, counting the page with no filter. Add four ways to sort the list and it becomes 63,504. Put your own numbers in the second column.

![Five filters multiplied one after another until one category reaches 15,876 addresses, and 63,504 with sorting](diagram:filter-url-count "Diagram: five ordinary filters turn one category into 15,876 addresses, and four sort orders make it 63,504.")

Google calls this [faceted navigation](https://developers.google.com/crawling/docs/faceted-navigation) and describes two costs: its crawler (the program that visits your pages) opens a very large number of useless addresses, and has less time left for your new ones.

### Pick one of two ways

| Way                       | How it works                                                                                                                | Choose it when                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Keep Google out           | A rule in `robots.txt`, or filters written after a `#`, which Google generally ignores                                      | You don't need filter pages in Google. This is most shops |
| Let Google in, with order | `&` between parameters, filters always in the same order, and a "not found" answer (404) when a combination has no products | You have a reason to want those pages in results          |

Google also mentions the canonical tag and `nofollow` links for this, and says they are generally less effective in the long term.

### A robots.txt example

**First, are your filter pages already in Google?** If the `site:` search showed some, don't add the rule yet, because [a blocked page can stay in the results](https://support.google.com/webmasters/answer/7440203?hl=en). Ask your developer to put `noindex` on addresses that carry a filter, and never on the category itself.

Google has to visit each page [to read the `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing), and it says that may take months. Add the rule when they have dropped out.

`robots.txt` is a small text file at `yourshop.com/robots.txt`. It tells crawlers which addresses they may visit. In this example the filters start with `filter_` and the order uses `sort`:

```text robots.txt: lines to add for filters
User-agent: *
Disallow: /*?*filter_
Disallow: /*?*sort=
```

**Read this before you copy it.** One wrong line here can hide your whole catalogue from Google. Save a copy of the old file, change the words to match your own addresses, and have a developer look at it if you aren't sure.

In [Google's reading of the file](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec), `*` stands for any characters and capitals count. So the first `Disallow` line means "any address that has a `?` and, somewhere after it, `filter_`". There are three traps:

- **The finish and the filter share a name.** If a product uses `?material=walnut` and the filter does too, a rule against `material=` blocks your finishes. Start the rule with the category instead, copied exactly from the address bar: `Disallow: /chests?*material=`, or `Disallow: /chests/?*material=` if yours ends in a slash. You need one line for each category and each language.
- **The page you want is itself a filter.** "Walnut chests of drawers" needs its own address, such as `/chests/walnut`, with no `?`. The rules above can't touch it.
- **You add a second group.** If the file already has rules under `User-agent: *`, put the new lines there. Google follows only the most specific group, so a new one for `Googlebot` would make it ignore the rest.

Open `yourshop.com/robots.txt` before you write anything. Your platform may have done part of the work:

| Platform    | What filters and order look like                                                                                                                                            | What to do                                                                                                                                                                                                                                  |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shopify     | [`filter.p` or `filter.v`](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering), and `sort_by`                                     | The default file [already blocks sorted lists](https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt). Look for a line with `filter` before you add one. Shopify says editing is for people who know code and SEO   |
| WooCommerce | [`filter_`, `min_price`, `max_price`, `rating_filter` and `orderby`](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-query.php) | Keep the first `Disallow` line, change `sort=` to `orderby=`, and add one line each for `min_price=`, `max_price=` and `rating_filter=`                                                                                                     |
| PrestaShop  | [`q` and `order`](https://github.com/PrestaShop/PrestaShop/blob/develop/classes/Tools.php)                                                                                  | The file its button generates blocks both. The button [replaces the file you had](https://docs.prestashop-project.org/v.9-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls), so add your own lines afterwards |

### Test it before you trust it

**On paper, before you publish.** Write down one address of each kind and decide what should happen. We ran these through the rules above:

| Address                                      | What it is              | Google may visit? |
| -------------------------------------------- | ----------------------- | ----------------- |
| `/chests`                                    | Category                | Yes               |
| `/chests?page=2`                             | Second page of the list | Yes               |
| `/chests/walnut`                             | Type and material page  | Yes               |
| `/chests/alder-tall-chest?material=walnut`   | A product in one finish | Yes               |
| `/chests?filter_material=walnut`             | Filter                  | No                |
| `/chests?page=2&filter_color=green&sort=new` | Filters and order       | No                |

**In Search Console, right after you publish:**

1. Open the [robots.txt report](https://support.google.com/webmasters/answer/6062598?hl=en) and check that Google has fetched the new version with no errors. Google can keep the old copy for up to 24 hours.
2. Paste three products, three categories, one finish and one photo into **URL inspection** and press **Test live URL**. None may say it is blocked by `robots.txt`.
3. Paste two filter addresses. Both should be blocked.
4. If a product or a photo is blocked, put the old file back first and look for the mistake afterwards.


## How do you handle finishes and canonical URLs?

Give every finish an address you can open directly, and tell Google which one is the main address. That message is the canonical: a line in the page's code that says "of all these similar pages, treat this one as the original".

| How your shop shows finishes | Addresses                                                  | Canonical                                                            |
| ---------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------- |
| One page with a selector     | `/chests/alder-tall-chest?material=walnut`                 | The address without the parameter, for every finish                  |
| One page for each finish     | `/chests/alder-tall-chest-walnut` and the same with `-oak` | Each page names itself                                               |
| The finish goes after a `#`  | `/chests/alder-tall-chest#walnut`                          | No canonical fixes this. Google sees one page, so change the address |
| The address never changes    | `/chests/alder-tall-chest`                                 | The same problem. Ask for an address for each finish                 |

The first two rows are what Google asks for in its [product variant guidelines](https://developers.google.com/search/docs/appearance/structured-data/product-variants). It also wants the address of a finish to open with the right photo, price and stock already chosen, and to let the buyer add it to the basket.

**Which one should you choose?** Our rule: a selector when the piece is the same and only the wood or fabric changes. Separate pages when people search for that finish by name and you have different photos and text for each. Separate pages take more work to keep up to date.

With a selector, the address you ask Google to treat as the main one has no finish in it. That is why the type and material category matters: it is the natural page for someone who searches for walnut.

**How to check it.** Open a finish, right-click, choose **View page source** and search for `canonical`. Then use that same address in your menus, in the canonical and in the sitemap, the file that lists the pages you want found.

Google treats the canonical as [a strong signal and the sitemap as a weak one](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), so it can still choose another address. Changing the canonical usually means changing the theme, which is a developer's job.

The pages of a long list are not duplicates. `/chests?page=2` needs [its own canonical](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading), not one that points to page 1.

## What should a product title and address say?

Our formula, not Google's: type, material, the detail that sets the piece apart, and your shop's name at the end. Look in the product's settings for a box called SEO title or meta title.

| Instead of                                     | Write                                                       | Why                                                          |
| ---------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| Alder, Example Furniture                       | Tall walnut chest of drawers, 60 cm wide, Example Furniture | Nobody searches for a model name they don't know             |
| Chest drawers walnut chest bedroom cheap chest | Tall walnut chest of drawers with 12 small drawers          | A list of words reads as spam                                |
| `/product/3243`                                | `/chests/alder-tall-chest`                                  | The words in the address may help Google understand the page |

Google sets [no maximum length for a title](https://developers.google.com/search/docs/appearance/title-link), but it cuts what doesn't fit the screen. Put the type and the material first. Avoid one template where only a word changes across hundreds of products.

Don't change the addresses of products that already sell just to make them prettier. If you must, ask for a permanent redirect, which sends visitors and Google from the old address to the new one.

## How do you get furniture photos into Google Images?

Put each photo in the page as a normal image, give the file a name that says what it is, and describe it in the alt text. Alt text is the short description that screen readers read aloud, and Google uses it too.

| What            | Do this                                                                               | Example                                                       | Who       |
| --------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------- |
| File name       | Short and descriptive, before you upload it                                           | `alder-tall-chest-walnut-front.jpg`                           | You       |
| Alt text        | Say what is in the photo, with no list of keywords                                    | "Tall walnut chest with twelve small drawers, from the front" | You       |
| Image tag       | `<img src>`. Google doesn't index images set as a CSS background                      | Check the big banner on category pages                        | Developer |
| Address         | One photo, one address, on the product, the category and the product list             | Don't upload the same file three times                        | You       |
| Shapes          | Three crops for the product data: 16:9, 4:3 and 1:1, each with at least 50,000 pixels | 1600 × 900, 1200 × 900 and 1200 × 1200                        | You       |
| Other languages | Translate the file name and the alt text                                              | `comoda-alta-nogal-frente.jpg`                                | You       |

The rows come from Google's [image guide](https://developers.google.com/search/docs/appearance/google-images) and its [merchant listing page](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing). Google says the file name is only a very light clue. If you have an hour, spend it on the alt text of your best sellers.

![A wooden table seen from above, cropped three times: a wide 16:9 image, a 4:3 image and a square](/blog/illustrations/furniture-store-seo/image-ratios.webp "Illustration: one render of a table in the three shapes Google asks for, 16:9, 4:3 and 1:1. The whole table stays in each.")

Leave space around the piece when you shoot, or the square crop will cut a leg. How to light it and which angles to take is in our [furniture photography guide](/learn/furniture-photography).

## Which product data should you add?

Structured data is a block of code, invisible to the buyer, that tells Google in a fixed format what the page sells. For a piece with several finishes the format is `ProductGroup`: one group, and one `Product` inside it for each finish.

Your theme or a plugin may already write some of it. Before you add anything, paste one of your products into Google's [Rich Results Test](https://search.google.com/test/rich-results) and see what is already there. Two plugins that write two different prices are worse than none.

### An example to copy

It describes an invented chest in walnut and oak. Change every name, code, price and `example.com` address, and keep the punctuation. It goes inside `<script type="application/ld+json">` in the page's HTML, which is a developer's job unless your plugin has a box for it.

```json ProductGroup: one chest, two finishes
{
  "@context": "https://schema.org/",
  "@type": "ProductGroup",
  "name": "Alder tall chest of drawers",
  "description": "Tall chest with twelve drawers, in walnut or oak.",
  "url": "https://www.example.com/chests/alder-tall-chest",
  "productGroupID": "ALDER-TALL",
  "brand": { "@type": "Brand", "name": "Example Furniture" },
  "variesBy": ["https://schema.org/material"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "ALDER-TALL-WAL",
      "mpn": "AT12-W",
      "name": "Alder tall chest of drawers, walnut",
      "description": "Solid walnut, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Walnut",
      "image": [
        "https://www.example.com/img/alder-chest-walnut-16x9.jpg",
        "https://www.example.com/img/alder-chest-walnut-4x3.jpg",
        "https://www.example.com/img/alder-chest-walnut-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "subjectOf": {
        "@type": "3DModel",
        "encoding": {
          "@type": "MediaObject",
          "contentUrl": "https://www.example.com/3d/alder-walnut.glb"
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=walnut",
        "price": 1290.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition"
      }
    },
    {
      "@type": "Product",
      "sku": "ALDER-TALL-OAK",
      "mpn": "AT12-O",
      "name": "Alder tall chest of drawers, oak",
      "description": "Solid oak, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Oak",
      "image": [
        "https://www.example.com/img/alder-chest-oak-16x9.jpg",
        "https://www.example.com/img/alder-chest-oak-4x3.jpg",
        "https://www.example.com/img/alder-chest-oak-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=oak",
        "price": 1090.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/BackOrder",
        "itemCondition": "https://schema.org/NewCondition"
      }
    }
  ]
}
```

We checked that the block opens without errors and that every property exists on [schema.org](https://schema.org/ProductGroup), the shared dictionary behind it. We haven't run it through Google's test, so do that with your own version before you publish.

**This block is for one page with a selector.** If each finish has its own page, delete the group's `url` line and repeat the group on every page. Describe in full the finish that page sells, and list the others with only their address, as in [Google's multi-page example](https://developers.google.com/search/docs/appearance/structured-data/product-variants).

Five rules to keep when you change it:

- `name`, `image` and `offers`, with a price and a currency, are the ones Google requires on each finish.
- `sku` is your own code for one finish. It can't repeat or contain spaces.
- `productGroupID` is the same idea for the whole piece.
- The price, the stock and the measurements must also be visible on the page. Google's [general rules](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) don't allow marking up what the buyer can't see.
- `width`, `depth` and `height` are valid on schema.org, but Google's merchant listing page doesn't list them. Add them for clarity and expect nothing from them.

Correct data makes a richer result possible, with price and stock under your link. Google says it doesn't guarantee one.

### The product list for Google Shopping

A feed is a list of your products that you send to Google Merchant Center, Google's free service for shops. You don't need it to appear in search results. You do need it for [the Shopping tab](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google).

These are the fields we would check first in a furniture feed, with the rules from Google's [product data specification](https://support.google.com/merchants/answer/7052112?hl=en):

- **`item_group_id` and `item_group_title`:** the same code and the same name for all the finishes of a piece. Free listings require the code for every product with variants.
- **`material`:** the finish itself, so `walnut` on one product and `oak` on the other. The slash is for one piece made of several materials, such as `walnut/brass`.
- **`image_link`:** the photo of that finish, at least 500 × 500 pixels. Google enforces that size from 31 January 2027.
- **`product_length`, `product_width` and `product_height`:** in cm or inches, and the same unit in all three.

Keep the price and the stock equal in the feed, on the page and in the structured data. Merchant Center can also [correct them from your page](https://support.google.com/merchants/answer/3246284?hl=en) when they differ.

## Does a 3D model help furniture SEO?

**Not in any way Google documents.** None of the Google pages we read for this guide says that a 3D model improves your position. What they do explain is where a model can appear and what file it needs.

| Where           | What Google documents                                                                                  | Limits                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Structured data | A `3DModel` linked to the product with `subjectOf`, as in the example above                            | A `.glb` or `.gltf` file, and one model for each product                         |
| Merchant Center | An optional field, `virtual_model_link`                                                                | Home goods and shoes only, up to 15 MB. Google's review may take up to two weeks |
| Free listings   | The 3D view, and augmented reality (AR), which places the piece in the room through the phone's camera | Only in the countries below                                                      |
| Shopping ads    | The 3D view                                                                                            | No AR                                                                            |

**In which countries?** Google's own pages disagree. The product data specification and [the page about the field](https://support.google.com/merchants/answer/13674896?hl=en) say the United States only. The guide to [showing products in 3D](https://support.google.com/merchants/answer/13675100?hl=en) says the United States, Canada, Australia, Japan and India.

None of the three includes the European Union or the United Kingdom. If you sell only there, don't count on Google showing your model. The pages also disagree on textures, the images that cover the model, so stay at 2K, the strictest limit of the two.

So make a 3D model for the person who is already on your page and wants to see the back, or the piece in their room. If you have the file, linking it in the structured data is a few more lines.

The sample models on our own site weigh between 0.3 and 4 MB, well under Google's limit. If yours is heavier, here is [how to compress a GLB](/learn/compress-glb).

Easy Render makes that GLB file [from one photo of the piece](/learn/how-to-make-a-3d-model). With a free account and no card you see nine views first, and the model costs {{renderCredits}} credits. If you add the width, depth or height in the Size tab, the file carries those measurements.

To choose which pieces to start with, read [3D models for online shops](/learn/3d-models-for-ecommerce). To see how the 3D and AR button goes on a product page, open [our page for stores](/ecommerce).

## How do you do local SEO for a furniture showroom?

With a complete Business Profile and one good page for each showroom you really have. Google says local results depend mainly on [relevance, distance and prominence](https://support.google.com/business/answer/7091?hl=en), and that nobody can pay for a better place. You can't change the distance, so work on the other two.

1. **Verify the profile** and fill in the address, the hours with holidays, the category and recent photos.
2. **Write one page for each showroom:** address, hours, how to get there, parking, and which pieces people can sit on or open today.
3. **Ask for the right data type.** Google wants the most specific one, and schema.org has [`FurnitureStore`](https://schema.org/FurnitureStore). The name and the address are required.
4. **Mark pieces sold only in the shop** as `InStoreOnly` in the `availability` line of the example above.
5. **Reply to reviews,** the good ones too. Google says helpful replies can help your business stand out.
6. **Ask for links you have earned,** from the makers you stock or a designer you work with. Google says prominence also depends on how many websites link to you and how many reviews you have.

Don't make a page for every town around you. Google's spam policies describe pages for different cities that funnel people to one place as [doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies). One honest page that says which towns you deliver to is enough.

## What goes wrong, and how do you fix it?

These are the causes we would check first. The same symptom can have others.

| What you see                                                       | Likely cause                                                                                                                                    | Fix                                                                                                                                                             |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thousands of known addresses, and new products missing from Google | Google is visiting your filter combinations                                                                                                     | Follow [the filter section](#what-should-you-do-with-filters) in order, `noindex` first if those pages are in Google, and link new products from their category |
| Products disappear after a `robots.txt` change                     | A rule also matches products or finishes                                                                                                        | Put the old file back, then test each rule on paper                                                                                                             |
| Only one finish appears in Google                                  | With a selector this can be normal, because the main address has no finish. Or the finish doesn't change the address, or changes it after a `#` | Give each finish its address and its own entry in the product data. If people search for that finish by name, give it its own page                              |
| Search Console says Google chose a different canonical             | Menus, sitemap and canonical name different addresses                                                                                           | Use one address in all three                                                                                                                                    |
| The data is valid but there is no richer result                    | Valid data makes it possible, not certain                                                                                                       | Check that everything in it is visible on the page, then wait for the next visit                                                                                |
| "Unparsable structured data"                                       | A missing or extra comma, or a curly quote pasted from a document                                                                               | Test the block again after every change and paste it as plain text                                                                                              |
| Google shows an old price                                          | The feed, the page and the data are updated at different times                                                                                  | Take all three from the same source                                                                                                                             |
| The 3D model doesn't appear on Google                              | Country or product type outside the programme, over 15 MB, or a private file                                                                    | Check the table in the 3D section and open the file's address in a private window                                                                               |

## How do you know your SEO is working?

Our routine: look once a month, on the same day, and write down three numbers: products you sell, products Google has indexed (stored, so they can appear in results), and clicks. Compare the last 28 days with the 28 before, and with the same weeks last year if you have them, because furniture has seasons.

| What to check                                        | Where                                                            | If the answer is bad, do this                                                        |
| ---------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Are the products you sell in Google?                 | **URL inspection** for your ten best sellers and five new pieces | Not found: link it from its category. Another canonical: compare the three addresses |
| Are filter pages in Google?                          | Search for `site:yourshop.com` and look for `?`                  | Go back to the filter section                                                        |
| Does the product data have errors?                   | **Merchant listings** and **Product snippets**                   | Fix the template or the plugin, not one product at a time                            |
| Is a page seen a lot and clicked little?             | **Performance**, **Pages** tab                                   | Rewrite its title, then wait a few weeks before you judge it                         |
| Do people search for something you have no page for? | **Performance**, **Queries** tab                                 | Run it through the category table                                                    |
| Do photos bring anyone?                              | **Performance**, search type **Image**                           | Start with the alt text and the lead photo of your best sellers                      |

Search Console also has a Page indexing report. Google says a site with [fewer than 500 pages](https://support.google.com/webmasters/answer/7440203?hl=en) probably doesn't need it, so a small shop can stay with the first two rows.

If everything looks right, change nothing that month. When you do change something, change one template at a time and note the date, or you won't know what worked.

**When you talk to an agency,** ask which of these tables they would start with and why. Google advises giving [read access only](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) while they audit, and says no one can guarantee first place.

## FAQ

### How long does SEO take for a furniture store?

Google gives ranges, not a deadline. It says some changes take effect in [a few hours and others in several months](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), and suggests waiting a few weeks before you judge. A new visit to a changed page can take [from a few days to a few weeks](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

### Is SEO the same as digital marketing for a furniture business?

No, SEO is one part of it. Digital marketing for a furniture business also covers paid ads, email and social media, and this guide leaves those out. We would start with the category and product pages, because most of what you do elsewhere ends up sending people to them.

### Can I do furniture store SEO without an agency?

Yes, most of it: titles, category texts, photo names, alt text, the Business Profile and the monthly check need no code. Ask a developer for `robots.txt`, canonicals, real links and structured data. Google itself says a small local business can probably do [much of the work](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) alone.

### Do I need Merchant Center if I have product markup?

Not to appear in normal search results, but you do need it for the Shopping tab. Google recommends using both, because it can check one against the other. If time is short, get the markup right first and send the product list later, with the same prices and stock as your pages.
