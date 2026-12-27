---

group: "label-ai-product-images"
topic: photography
title: "How to label AI product images: metadata and rules"
description: "Which AI product images need a visible label, which metadata value to write, what the EU, Google, Amazon, Etsy and Meta ask, and how to check the file."
date: 2027-02-09
updated: 2027-02-09
author: Jorge Rodríguez
authorType: person
keyword: "ai image metadata"
cta: "Start from one real photo of your product and compare it with the free preview from every side, with a free account and no card."
---

To label an AI product image, write its Digital Source Type in the file's metadata: `compositeSynthetic` for a real product on a generated background, `trainedAlgorithmicMedia` for an image a model drew whole. Add a visible label when AI drew the product or a realistic person. Then check the file your shop serves.

![Blank leather luggage tag, half in tan leather with a brass buckle and half in grey clay under a white wireframe](/blog/illustrations/label-ai-product-images/hero.webp "Illustration, not an Easy Render result: a blank luggage tag, half finished in leather and half 3D mesh.")

This is not legal advice. It is what the official pages said when we read them in December 2026, plus our own test of what happens to the tag when you export.

Find your image here. The value goes inside the file; the label is what a shopper reads on the page.

| How the image was made                                   | Value to write                                                                                                         | Visible label?                                                                   |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Photo you cropped or retouched by hand, no generative AI | None needed. `humanEdits` describes it                                                                                 | No                                                                               |
| Photo sharpened or cleaned of noise by software          | None needed. `algorithmicallyEnhanced` describes it                                                                    | No                                                                               |
| Real product, generated background                       | `compositeSynthetic`. For Google Shopping, see [the note below](#what-do-google-amazon-etsy-and-meta-ask-of-ai-images) | Optional, if nothing misleads about the product                                  |
| Real photo with an area filled or extended by AI         | `compositeWithTrainedAlgorithmicMedia`                                                                                 | Optional for the surroundings. Yes, to be safe, if AI redrew part of the product |
| New view of the product, redrawn by AI from a real photo | `trainedAlgorithmicMedia`                                                                                              | Yes, to be safe                                                                  |
| Whole image made from a text prompt                      | `trainedAlgorithmicMedia`                                                                                              | Yes, to be safe                                                                  |
| Realistic person made by AI, next to the product         | `compositeSynthetic` if the product comes from your photo; `trainedAlgorithmicMedia` if AI drew it all                 | Yes. Amazon also asks for its own keyword                                        |
| Any AI image where the product looks different or better | None: don't publish it                                                                                                 | A label doesn't fix it                                                           |

![Decision path: did generative AI change the product or only its surroundings, and what to write and show](diagram:ai-label-decision "Diagram: what AI changed in the picture decides the value in the file and the label on the page.")

## What metadata should AI-generated product images carry?

One field: **Digital Source Type**. It says how an image was made, and it belongs to the IPTC standard, the one news agencies use to describe photos. IPTC publishes [a closed list of values](https://cv.iptc.org/newscodes/digitalsourcetype/), so you pick one instead of writing your own words.

In the file, the value is a full address: `http://cv.iptc.org/newscodes/digitalsourcetype/` followed by the code. "AI generated" typed by hand is not on the list. Some editors show the name instead of the code, so here are both.

| Code                                   | IPTC's name for it                         | Use it for                                                    |
| -------------------------------------- | ------------------------------------------ | ------------------------------------------------------------- |
| `trainedAlgorithmicMedia`              | Created using Generative AI                | The model drew the whole image                                |
| `compositeSynthetic`                   | Composite including generative AI elements | Several elements put together, at least one of them generated |
| `compositeWithTrainedAlgorithmicMedia` | Edited using Generative AI                 | A photo changed with a tool such as Generative Fill           |
| `algorithmicallyEnhanced`              | Algorithmically-altered media              | Sharpening or noise reduction; the content stays the same     |
| `humanEdits`                           | Human-edited media                         | Retouching with tools that generate nothing                   |

Two cases cause most of the doubts.

**A real photo with a generated background.** Two values can fit. IPTC gives "a photo augmented using a generative tool" as its example of `compositeWithTrainedAlgorithmicMedia`, and a mix with at least one generated element as `compositeSynthetic`. For a shop we would write the second, because it describes the mix and both Google pages below name it.

**A new view redrawn from a real photo.** You upload the front of a lamp and the tool gives you its back. We use `trainedAlgorithmicMedia`: your photo was the reference, but the model drew every pixel. This is our reading; [IPTC's guidance](https://iptc.org/std/photometadata/documentation/userguide/) doesn't include that example.

## Do you have to label AI product images by law?

In the European Union, only some of them. [Article 50 of the AI Act](https://publications.europa.eu/resource/celex/02024R1689-20260727) has applied since 2 August 2026 and splits the work in two.

| Who                                               | What they must do                                             |
| ------------------------------------------------- | ------------------------------------------------------------- |
| The provider: the company that offers the AI tool | Mark what comes out of it in a way software can detect        |
| The deployer: whoever uses the tool for work      | Tell people that an image is artificial when it's a deep fake |

**You are probably the deployer.** It means a person or business using AI under its own authority, outside private life. If an agency makes your ad and you don't decide whether or how it uses AI, the Commission says you aren't one (example under point 14 of its guidelines).

**A shop outside the EU can be covered too.** It is when it foresees that its AI images will be seen in the Union. The guidelines count posting a deep fake on the open internet as an example; channels you can't foresee or control don't count (point 13).

Fines go up to €15 million or 3% of worldwide turnover (Article 99). For small and medium businesses the limit is the lower of the two.

### When is a product photo a "deep fake"?

The law's definition includes objects: AI content that resembles something existing and would falsely appear authentic or truthful. For the Commission, something that could plausibly exist counts too, so a product nobody has made isn't automatically safe (point 113).

The [Commission's guidelines](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations) name consumer goods among those objects, and they give advertising examples. The table follows [their full text](https://publications.europa.eu/resource/oj/C_202606005).

| Image                                                                               | What the guidelines say                                                                                                 | Where                               |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| AI image that makes the product look different, more appealing or of better quality | It is a deep fake if it can mislead about the product                                                                   | Examples after point 116            |
| Real product, such as a car, on an AI background                                    | It isn't, if the ad doesn't mislead about the product or its use                                                        | Examples after point 116            |
| Colour correction, extended or replaced backgrounds for looks, rescaling            | Likely to have only a minor impact; it depends on the case                                                              | Point 116                           |
| Realistic AI image that is true to the product                                      | No example. Realism makes a deep fake more likely but doesn't decide it                                                 | Point 114                           |
| Realistic AI person showing a product                                               | Counts as a person, even if invented. A video of a synthetic influencer testing a real product is listed as a deep fake | Point 113; examples after point 124 |

A redrawn view of your product falls in the fourth row. You don't need to intend to deceive for an image to count (point 114), so we would label it.

The guidelines are not binding: only the EU's Court of Justice has the last word. They also remind you that misleading advertising stays illegal with or without a label (point 129). This is not legal advice, so take a doubtful case to a lawyer.

## Where does the AI label go on a product page?

On the image or right next to it, where nobody has to look for it. The metadata doesn't replace it, because shoppers can't see it (point 117), and a line buried in your terms or behind a menu doesn't count as clear (point 142).

Copy the one that fits:

```text Visible labels to copy
Made whole by AI:            AI-generated image
New view from a real photo:  View generated with AI from a real photo of this product
Real product, new scene:     Real product, AI-generated background
Person made by AI:           The person in this image is AI-generated
```

The wording is ours, not an official formula. Say it in the alt text too, so that people using a screen reader get the same information.

![Product page on a phone: a walnut pepper mill with the note Real product, AI-generated background right below the picture](diagram:visible-label-example "Illustration of an example layout: for a real product on a generated background, a note under the image is enough.")

**If the label is optional,** words under the image are enough.

**If the image may count as a deep fake,** put the label on the image, or have the page show it on top. The Commission's [page about its free icons](https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content) asks for that, and for the icon to stay visible when the image is shared or downloaded. The icons are optional and don't prove by themselves that you comply.

**Google Shopping accepts AI labels.** It rejects promotional text on photos, but says that [AI labels you add yourself](https://support.google.com/merchants/answer/17231950?hl=en) don't break that rule. Keep them away from the corners and edges, where they can be trimmed.

**Merchant Center has a setting too.** In your product's details, open **Manage images** and choose **Manage AI label** in the image's menu. Google then shows a label on ads aimed at the EU and at a few other places, such as California and New York.

**Amazon is different.** Its guide doesn't allow text on product images, colour swatches aside. There, use a real photo instead of an image that would need the label.

**Mind the thumbnail.** When the law asks for the label, it's due the first time someone sees the image (point 143), and in a shop that can be the category page. The easy way out is a real photo as the main image, with the generated ones further down the gallery.

## What do Google, Amazon, Etsy and Meta ask of AI images?

These are rules of each platform. They apply even when the law asks nothing of you.

| Platform                                                                                                     | What it asks                                                                                                                                        | Type                       |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| [Google Merchant Center](https://support.google.com/merchants/answer/14743464?hl=en)                         | The `TrainedAlgorithmicMedia` tag in every image created with generative AI. Don't remove the tag your tool wrote                                   | Required                   |
| [Google Search](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata) | Reads Digital Source Type and supports four AI values                                                                                               | Recommended                |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881), US page                        | The keyword `contains-synthetic-performer` in the `dc:subject` field if a photorealistic person was made entirely by AI                             | Required in that case      |
| Amazon, US page                                                                                              | Every image represents the product accurately. The main one has a pure white background, with few exceptions                                        | Required                   |
| [Etsy](https://help.etsy.com/hc/en-us/articles/115015663347)                                                 | At least one unedited photo of the real item, against a real background, in each listing. Some types of item have exceptions                        | Required                   |
| Etsy, same page                                                                                              | If you edited photos with AI, say so in the description                                                                                             | Recommended                |
| [Meta](https://www.meta.com/en-gb/help/artificial-intelligence/355108217670024/), ads                        | Adds its own "AI info" to images created or significantly edited with AI, generated backgrounds included. Resizing or colour correction don't count | Automatic, not on every ad |

**Google's two pages don't match.** Google Search supports four values. Merchant Center asks for `TrainedAlgorithmicMedia`, and its list of tags to keep adds `CompositeSynthetic` and `AlgorithmicMedia`, which is for images made by a formula. It doesn't say what happens with `compositeWithTrainedAlgorithmicMedia`.

**For a Merchant Center feed,** follow the rule to the letter when AI drew the image: `trainedAlgorithmicMedia`.

For a real product on a generated background, Google doesn't say whether that rule applies. `compositeSynthetic` describes the image and is on its list of tags to keep, but Google doesn't confirm that it's enough. If a rejected product would hurt you, use `trainedAlgorithmicMedia` in the feed copy, or ask Merchant Center support.

If your tool already wrote a value, leave it: Google asks you not to remove these tags.

## How do you check and write AI metadata in an image?

Check first: your tool may have written the value already.

### Without code

**To check,** open IPTC's free reader, [Get IPTC Photo Metadata](https://getpmd.iptc.org/getiptcpmd.html). Paste the address of an image or choose one from your computer, and look for **Digital Source Type** in the list. IPTC also has [an extension for Chrome and Firefox](https://iptc.org/standards/photo-metadata/browser-extensions/) that reads an image with a right click.

**To write,** IPTC points to a panel for Adobe software that [covers its photo standard](https://iptc.org/standards/photo-metadata/custom-metadata-panel/), and it suggests using it in Bridge. These are IPTC's steps:

1. In the Creative Cloud app, go to **Stock and Marketplace**, then **Plugins**, and search for "Custom Metadata".
2. In Bridge, open **Window > Extensions > Custom Metadata** and select your image.
3. Find **Digital Source Type** and choose the value from its list.

Then run the finished file through the reader. If the field is empty or shows a different value, don't upload it yet.

No Adobe? Send the next section to whoever prepares your images or runs your shop.

### With a script

Save this as `label.xmp` and change the last word of the address if your case is another one:

```xml label.xmp
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic"/>
  </rdf:RDF>
</x:xmpmeta>
```

For Amazon's keyword, replace the closing `/>` of that block with these lines:

```xml Amazon's keyword for AI people
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:subject><rdf:Bag><rdf:li>contains-synthetic-performer</rdf:li></rdf:Bag></dc:subject>
    </rdf:Description>
```

For a finished WebP, Google's [webpmux](https://developers.google.com/speed/webp/docs/webpmux) adds it without touching the picture. The second line reads it back:

```bash Label a WebP and read it back
webpmux -set xmp label.xmp product.webp -o product-labelled.webp
webpmux -get xmp product-labelled.webp -o check.xmp
```

For a JPEG, write it in the same save that resizes it, here with Python and Pillow:

```python Resize a JPEG and label it
from pathlib import Path
from PIL import Image, ImageOps

label = Path("label.xmp").read_bytes()
photo = ImageOps.exif_transpose(Image.open("product.jpg"))
photo.thumbnail((1600, 1600))
photo.save("product-labelled.jpg", quality=90, xmp=label,
           icc_profile=photo.info.get("icc_profile"))

print(Image.open("product-labelled.jpg").info["xmp"].decode())
```

We ran these blocks on a test image, and the value came back whole. They replace any other XMP data in the file, such as a credit line, so add yours to `label.xmp` if you need it.

Some generators also sign the file with Content Credentials (C2PA). Saving it again can remove that signature, and you can't write it back by hand. Google asks you not to remove it, so keep the original and use the tool's own export when you can.

## Why does the AI tag disappear when you export?

Because many tools drop metadata when they resize or convert, unless you ask them not to. We drew a plain table, wrote `trainedAlgorithmicMedia` in the file and passed it through five common tools. Four lost it with their default settings.

| Tool            | By default | How to keep it                                                              |
| --------------- | ---------- | --------------------------------------------------------------------------- |
| sharp (Node)    | Lost       | Add `.keepMetadata()`                                                       |
| Pillow (Python) | Lost       | Pass `xmp=` when you save a JPEG or WebP, as above                          |
| cwebp           | Lost       | Add `-metadata all`, or `-metadata xmp` to leave out the camera's EXIF data |
| ffmpeg          | Lost       | `-map_metadata 0` didn't keep it either. Write the value afterwards         |
| sips (macOS)    | Kept       | Nothing to do                                                               |

It is a default, and [sharp](https://sharp.pixelplumbing.com/api-output/) and [cwebp](https://developers.google.com/speed/webp/docs/cwebp) both document it. Keeping the tag added less than 1 KB to each file.

![Path of an image from generator to product page: exports can lose the tag, so it is written in the last step](diagram:metadata-export-path "Diagram: resizing and converting can drop the tag, so write it last and read it again on the published page.")

This order keeps it:

1. Finish the edits.
2. Resize and convert.
3. Write the value, as the last thing that touches the file.
4. Upload it.
5. Copy the image's address from the live product page and paste it in the IPTC reader.

Step 5 matters because your shop may convert the image again. On WordPress it depends on the server: its documentation says the GD image library [always strips profiles](https://developer.wordpress.org/reference/hooks/image_strip_meta/) when it resizes, while the code for Imagick, the other library, [protects XMP](https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/).

## What should you consider before using AI to update product page imagery?

Answer these five before you change a whole catalogue:

1. **What will change, the surroundings or the product?** If it's the product, take a photo. [Which edits are safe](/learn/ai-product-photography#which-ai-edits-are-safe-for-a-product-listing) goes one by one.
2. **Do you have a real photo** of the same item and finish to compare with? If not, [start there](/learn/product-photography-for-ecommerce).
3. **Where will it be published?** Each destination has its row above.
4. **Does your export keep the tag?** Try one file before you make a hundred, from any generator, ours included.
5. **Who approves it, and where is it noted?** Keep the original, the published version, the date, the value and the tool with its model. For Easy Render, the [models page](/models) lists them.

If the same photo will also become a 3D model, read [how to make a 3D model](/learn/how-to-make-a-3d-model) before you take it, because the angle matters.

## How much daily quality control does AI-generated product imagery need?

No official figure exists. It depends on how many new images come in that day, not on the size of your catalogue. This is the routine we suggest:

- **One by one:** main images, colour variants, and every image where AI drew the product. Use [this visual check](/learn/ai-product-photography#how-do-you-check-an-ai-image-before-you-publish-it).
- **A sample:** images where the same recipe changed only the background.
- **All of them, by script:** the metadata value is there, and so is the label where it's due.

For the sample, look at 59 random images if you want a 95% chance of catching a fault that affects one in 20. For one in 50 you need 149. With small batches it's simpler to look at everything, and one bad image is enough to stop the batch.

## What goes wrong with AI labels, and how do you fix it?

| What you see                                          | Likely cause                                       | What to do                                            |
| ----------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------- |
| The file had the value and the published one doesn't  | A resize, a conversion or your shop removed it     | Write it last, then read the image from the live page |
| A reader says "no data", but you did write it         | It only looks at EXIF, and this field lives in XMP | Use IPTC's reader                                     |
| The field says "AI generated"                         | Someone typed free text                            | Replace it with the full address of the value         |
| Every image in the batch says it was made whole by AI | One value applied to everything                    | Set it by type of image, with the first table         |
| Google rejects the main image for text over it        | Promotional text or a watermark on the photo       | Remove it. An AI label may stay, away from the edges  |
| The value vanished when you removed the location      | All the metadata was deleted                       | Remove the private data only and keep the AI value    |

## FAQ

### Does removing the background count as AI-generated?

Not by itself: the guidelines list deleting a background among the standard edits that AI tools don't have to mark (point 92). If the tool then generates a new background, use `compositeSynthetic`. A [white background](/learn/white-background-product-photography) that was in front of your camera needs no AI value at all.

### Do I need to label AI images I made before August 2026?

The guidelines say deep fakes made before 2 August 2026 don't have to be labelled retroactively, though they encourage it if the effort is reasonable (point 154). Platform rules are separate: Google Merchant Center asks for the metadata in all images created with generative AI and mentions no exception for older ones.

### Can I publish an inaccurate AI image if I label it?

No, because the label says how the picture was made and doesn't make it true. If the colour, the shape or the number of parts is wrong, the shopper is still misled about what they're buying. Amazon also requires every image to represent the product accurately, so use a real photo instead.

### Do I have to label AI images if my shop is outside the EU?

It can be necessary. The guidelines cover a business in another country that foresees its AI images being used in the Union, and they count posting a deep fake on the open internet as an example (point 13). Your own country may have rules that we don't cover here, and platform rules apply wherever you sell.
