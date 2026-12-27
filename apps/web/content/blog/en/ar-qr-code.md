---

group: "ar-qr-code"
topic: stores
title: "AR QR code: how to make and print one for your product"
description: "Make an AR QR code for free and print it so phones read it: size, white margin, paper, what iPhone and Android open, and how to keep the link working."
date: 2027-01-12
updated: 2027-01-12
author: Jorge Rodríguez
authorType: person
keyword: "ar qr code"
cta: "The code needs a model to open. Upload one product photo, look at its nine free views, and print the code once the piece looks right."
---

An AR QR code is an ordinary QR code that holds the address of a web page with your 3D model and an AR button. Put a short address you control inside it, print it at least 20 mm wide with a clear white border, and test one on the final paper before you order the rest.

![Illustration of a beech tabletop easel with a blank card, left half finished, right half grey clay under a white wireframe](/blog/illustrations/ar-qr-code/hero.webp "Illustration, not an Easy Render result: an easel with a blank card, the place where your code will go.")

If you only need the squares, Chrome, Edge and Inkscape [make them for free](#how-do-you-make-an-ar-qr-code-for-free). A QR generator doesn't make the AR, though: that lives on the page the code opens.

## What does an AR QR code open?

A web page. The code holds only a line of text, and the page does the rest: it shows the model, the name of the piece and a button that opens the camera view. That is why the page has to work on a phone before you print anything.

What the button opens depends on the phone. An iPhone or iPad with iOS 12 or later uses [Apple's Quick Look](https://developer.apple.com/augmented-reality/quick-look/), and an Android phone that supports Google's AR services uses [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer). [Augmented reality for furniture](/learn/augmented-reality-furniture) covers what to check once the camera opens.

Your page needs four things:

- **The model**, in the finish the printed piece has.
- **An AR button** the shopper can see without scrolling.
- **The name, a photo and the measurements**, for anyone whose phone has no AR.
- **No login.** Open the page in a private window. If it asks for a password, shoppers will see that too.

If you have your own site, [embedding a 3D model in your website](/learn/embed-3d-model-in-website) gives you the code for that page, AR button included. For the iPhone file, see [what a USDZ file is](/learn/usdz-file).

If you don't have the model yet, Easy Render makes it from one [product photo](/ecommerce). You see nine views before you pay, with a free account, no card, and you spend {{renderCredits}} credits only when you build it. [How to make a 3D model](/learn/how-to-make-a-3d-model) compares the other routes.

### If your model is in Easy Render

Each finished model has its own AR page: `https://easyrender.ai/ar/` followed by your model ID, the last part of the model's address in your Library. On a phone it shows the piece with a **View in your room** button. On a computer it shows the model and a QR code that opens the same page on a phone.

- **Who can open it.** Models made in the web app start private, so only you can. Turn on **Show in public gallery** and anyone who scans can see the piece. Models made through a store integration are shared by link, without appearing in the gallery.
- **The size.** Add the width, depth or height in the Size tab, and AR shows the piece at its real size.
- **The code.** For print, make one with your own short address, as below. Point it at your product page and link from there to the AR page: the shopper sees the photos, the price and the measurements first, and the piece in the room is one tap away. No product page yet? Point it at the AR page.

## Which address should go inside the code?

Your own short address, one per piece and finish. Paper can't be edited, so print an address you control and decide later which page it opens.

![A printed code opens your own short address, then the product page, which opens AR on phones or shows the 3D model](diagram:qr-link-path "Diagram: the paper only knows your short address. Change the page behind it and every printed code follows.")

| Address inside the code                               | Use it when                                              | What to watch                                                         |
| ----------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| **Your short address**, `https://example.com/p/T-014` | Almost always, and for anything you print more than once | You have to keep the domain and the list of addresses                 |
| The product page's own address                        | One short run, and the address is already short          | Rename the product and the code breaks                                |
| An address from a QR service that counts scans        | You want its figures and accept its terms                | Ask what happens to printed codes if you stop paying                  |
| A direct link to the AR file or viewer                | Your own tests                                           | It works on one kind of phone, so the others would need a second code |

Set it up like this:

1. **Choose the pattern.** `/p/` plus the SKU, your code for that piece: `/p/T-014`. Give each finish its own SKU, so the walnut tag never opens the oak table.
2. **Send it to the page with a redirect,** a rule that forwards one address to another. On Shopify and WordPress you can add it yourself, as below. On any other site, ask whoever manages it to redirect `/p/T-014` to your page with a [302, the temporary kind](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302).
3. **Put campaign tags on the destination, not in the code.** The `utm_` text that tells your analytics where a visit came from makes the printed code denser. The redirect can add it.
4. **Open the short address on a phone** that isn't signed in to your shop.

**On Shopify,** go to **Content > Menus > URL redirects** and choose **Create URL redirect**. Put `/p/T-014` in **Redirect from** and the page's address in **Redirect to**, then save. The form doesn't ask for a 301 or a 302, so skip that choice.

[Shopify's help](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect) says the old address must not be a live page, so an unused `/p/T-014` qualifies. It also warns that browsers keep 301 redirects in memory: after a change, a phone that scanned before may still open the old page for a while.

**On WordPress,** a plugin such as [Redirection](https://redirection.me/support/create-redirects/) does the job: in the details of the redirect, set the HTTP code to 302. If you can't set redirects at all, publish the page itself at the short address and never rename it.

## How do you make an AR QR code for free?

Make a quick one to test the page, and a second one for the printer. The steps below come from each program's own documentation, read in December 2026. We didn't run them ourselves, so a menu may have a slightly different name.

### The quick one, from your browser

- **Chrome:** open the page, click the three-dot menu, then **Cast, save, and share > Create QR code**. [Google's help](https://support.google.com/chrome/answer/9979877?hl=en&co=GENIE.Platform%3DDesktop) has the current steps.
- **Edge:** right-click an empty spot on the page and choose **Create QR code for this page**, as [Microsoft describes](https://explore.microsoft.com/en-us/edge/features/qr-code-generator).

Read the address in the box before you download. If you opened your short address, the browser has already followed the redirect and the box holds the long one. In Chrome, type the short address over it.

Both save a PNG, a picture made of dots, which is fine for a test on screen. Don't send it to a printer. Resizing a code in an image program [distorts its squares](https://www.qrcode.com/en/howto/trouble.html), and Chrome also [draws its dinosaur in the middle](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/views/qrcode_generator/qrcode_generator_bubble.cc).

### The one for print, as a vector file

A vector file, such as SVG or PDF, stores shapes instead of dots and stays sharp at any size. [Inkscape](https://inkscape.org/) is free and makes one:

1. Open **Extensions > Render > Barcode / QR Code > QR Code**. Some versions call the submenu just **Barcode**. It is one of [Inkscape's built-in extensions](https://inkscape-manuals.readthedocs.io/en/latest/extensions.html).
2. Delete the sample address in **Text** and paste your short one, with no space or empty line after it. Leave **Size** on Auto.
3. Set **Error correction level** to **M**, and leave **Invert QR code** off.
4. Under **Drawing type**, choose **Shapes**, then **Square**. Plain squares are the safe choice.
5. Click **Apply**. The result already includes the white border: the [extension's code](https://gitlab.com/inkscape/extensions/-/blob/master/render_barcode_qrcode.py) adds four squares on each side.
6. Click the code with the arrow tool. In the bar above the drawing, switch the units to mm, close the padlock between width and height, and set the width to the **total space** from the table in the next section.
7. With the code still selected, choose **Edit > Resize Page to Selection**. The page shrinks to the code, so the file measures exactly what you will print.
8. Save as SVG or PDF, and name the file with the SKU: `T-014-qr.svg`. Place it in your tag design at its original size, without stretching it.

Error correction is spare information that lets a phone read a damaged code. There are four levels, L, M, Q and H, which recover about 7, 15, 25 and 30 percent. M is [the one chosen most often](https://www.qrcode.com/en/about/error_correction.html), according to DENSO WAVE, the company behind the QR code.

Go up to Q for boxes and tags that will be rubbed. With our 27-character address it costs nothing: M and Q both give 29 squares. A longer address usually grows, so shorten it first and raise the level second.

## How big should a printed QR code be, and how much white does it need?

Print it 20 mm wide or more, plus the white. The number to watch is the size of each small square, which printers call a **module**. The more text you put inside, the more squares have to share the same width.

![A printed QR label with one square marked, a white border four squares wide on every side, and the cut line outside it](diagram:qr-print-anatomy "Diagram: measure the code, then add the white. The cut line goes outside both.")

The white border is part of the code: a phone uses it to find where the code starts. The rule is [four modules on every side](https://www.qrcode.com/en/howto/code.html), with nothing printed there: no text, frame, photo or edge of the paper.

We generated codes for three example addresses and worked out the millimetres. Each cell gives one square, the white on each side, and the total space.

| Address and level | Squares across | Code 20 mm wide          | Code 25 mm wide          | Code 30 mm wide          |
| ----------------- | -------------- | ------------------------ | ------------------------ | ------------------------ |
| 27 characters, M  | 29             | 0.69 / 2.8 / **25.5 mm** | 0.86 / 3.4 / **31.9 mm** | 1.03 / 4.1 / **38.3 mm** |
| 49 characters, M  | 33             | 0.61 / 2.4 / **24.8 mm** | 0.76 / 3.0 / **31.1 mm** | 0.91 / 3.6 / **37.3 mm** |
| 112 characters, M | 45             | 0.44 / 1.8 / **23.6 mm** | 0.56 / 2.2 / **29.4 mm** | 0.67 / 2.7 / **35.3 mm** |
| 112 characters, H | 57             | 0.35 / 1.4 / **22.8 mm** | 0.44 / 1.8 / **28.5 mm** | 0.53 / 2.1 / **34.2 mm** |

For any other code, count the squares along one side and divide the width by that number: that is one square. The white is four squares on each side, so the total space is the width plus eight squares. With 33 squares at 20 mm, one square is 0.61 mm and the total is 24.8 mm.

Two limits help you read the table:

- **Shop scanners.** GS1, the body behind product barcodes, sets [0.396 mm as the smallest square and 0.495 mm as the target](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) for codes read at a till. Phones aren't tills, but we use it as our floor. The last row at 20 mm falls below it.
- **Your printer.** DENSO WAVE asks for [at least four printer dots per square](https://www.qrcode.com/en/howto/cell.html): 0.17 mm on a 600 dpi laser, but 0.5 mm on a 200 dpi label printer. On that label printer, a 112-character code at level M is too fine at 20 mm and passes at 25 mm.

We looked for a rule that links size to scanning distance and found no primary source, so we don't give one. Tape your test print where it will live and scan it from where people will stand.

### What happened when we removed the white

We made 24 codes on screen, blurred them slightly and read them with two programs: Apple's Vision and OpenCV, a free one. One code failed even under normal conditions, so we counted the other 23.

This was not paper and not phone cameras. Use it to see which mistakes leave the least room for error.

| White on each side | Background                     | Vision read | OpenCV read |
| ------------------ | ------------------------------ | ----------- | ----------- |
| None               | White                          | 23 of 23    | 23 of 23    |
| None               | Kraft brown                    | 23 of 23    | 10 of 23    |
| None               | Black and white checks         | 23 of 23    | 3 of 23     |
| None               | Black                          | 23 of 23    | 0 of 23     |
| 1 square           | Black                          | 23 of 23    | 19 of 23    |
| 2, 3 or 4 squares  | White, kraft, checks and black | 23 of 23    | 23 of 23    |

![A QR code with no white border, its outer squares merging with a black background](/blog/illustrations/ar-qr-code/margin-none.webp "Illustration from our reading test: no white around the code, on black. Vision read it and OpenCV did not.")
![The same QR code with a white border four squares wide, on a black background](/blog/illustrations/ar-qr-code/margin-four.webp "Illustration from our reading test: the same code with four squares of white. Both programs read it.")

**The decision:** leave four squares. Two were enough on our screen, but the other two absorb a crooked cut or a designer's frame. Whatever tool made your code, count the white squares in its file and add the ones that are missing.

## Which colours and paper work?

Print it black on white, on matte paper. If black clashes with your design, use a very dark blue, green or brown, which [GS1's colour guide](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) also lists as good colours.

- **Don't swap the colours.** GS1 accepts a light code on a dark background for shop scanners. In our screen test Vision read all 23 that way and OpenCV read none, so don't rely on every reader accepting it.
- **Keep it dark, even if pale looks fine on screen.** Yellow, pastel blue and grey on white passed in both programs. [GS1's printing guide](https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/) still tells you to avoid red, orange, yellow and pastel squares, and gradients. Paper, ink and shop light take away contrast that a screen keeps.
- **Avoid shine.** The same guide advises against foils, metallic and very glossy inks, and see-through materials. If your box is kraft, metallic or clear, print a white matte patch the size of the total space and put the code on it.
- **Leave the logo beside the code.** GS1 advises against any logo inside, because it counts as damage. If you can't avoid it, keep it to a quarter of the code's width at most and raise the level to H.

That logo limit comes from our screen test, not from a standard. A mark in the centre covering 15 or 25 percent of the width passed in both programs. At 35 percent, Vision read 17 of 23 and OpenCV read 11.

## Where should you put the code?

On a flat, matte part of whatever the shopper already holds or stands in front of. The sizes below are our starting points, so let your own test confirm them.

| Place           | Start with                          | Look out for                                                                     |
| --------------- | ----------------------------------- | -------------------------------------------------------------------------------- |
| Hang tag        | 20 to 25 mm, level M or Q           | Keep the hole and the string out of the white                                    |
| Catalogue       | 20 to 25 mm, level M                | Keep away from the fold in the middle, and test with the book open               |
| Card on a stand | 30 mm, level M                      | Tilt it so the lamps don't reflect in it                                         |
| Shop window     | Larger: decide it from the pavement | Reflections, by day and by night                                                 |
| Box             | 25 mm or more, level Q              | One flat face, away from folds, seams and tape. Test after closing and moving it |

For wholesale, the [line sheet guide](/learn/line-sheet) shows where the code sits on a product card.

**Say what the code does.** A bare square gives nobody a reason to lift a phone. Write a short line next to it, outside the white, and add the address in text for anyone who can't scan:

> Scan to see this table in your room: example.com/p/T-014

### Can you put a QR code on a curved surface?

Better not. On a jar, a lamp base or a table leg, hang a flat card instead. A curve squeezes the squares at the sides, and it gets worse when someone looks from an angle.

If it must go on the curve, keep the whole label, white included, no wider than **half the diameter**. In our screen test every code at that width read from the front, in both programs.

On a 60 mm object that leaves a 30 mm label, which fits a 20 mm code and its white. On a 30 mm object nothing useful fits, so hang a card.

The front view is the easy case. Seen from 20 degrees to one side, the same half-diameter labels still read in Vision and all 23 failed in OpenCV. Both programs read every code from the side only up to an eighth of the diameter, which is too narrow for most objects.

![A QR code on a curved label half as wide as the object's diameter, seen from the front and only slightly narrowed](/blog/illustrations/ar-qr-code/curve-half.webp "Illustration from our reading test: a label half as wide as the diameter, seen from the front. Both programs read it.")
![A QR code on a label about as wide as the object's diameter, seen from one side, with the right edge squeezed into thin lines](/blog/illustrations/ar-qr-code/curve-full.webp "Illustration from our reading test: a label about as wide as the diameter, seen from 20 degrees to one side. Neither program read it.")

## How do you test the code before printing the run?

Print one, on the final paper, at the final size, on the machine that will do the job. We haven't done the paper and phone test ourselves, so this is the checklist we would follow, not a result. The pass marks are our choice.

1. **Measure it.** Check the code's width and the white on all four sides with a ruler. **Pass:** within half a millimetre of your numbers, and nothing touching the white.
2. **Put it in place.** On the tag, the closed box, the open catalogue or the window, in the light it will have.
3. **Scan it ten times with an iPhone and ten with an Android phone,** from where people will stand. Use the normal camera app and start again each time. **Pass:** ten out of ten on both, each within three seconds.
4. **Scan it from the side,** about 20 degrees left and right. **Pass:** it reads without moving closer. On a curve, don't skip this one.
5. **Repeat once on mobile data,** with Wi-Fi off. **Pass:** the model appears within ten seconds.
6. **Tap the AR button.** **Pass:** the right piece, in the right finish, at the size you gave it.
7. **Try a phone without AR,** or a computer. **Pass:** the page still shows the model or a photo, the name and the measurements.

If it fails, change one thing and print again, in this order: more white, flatter place, shorter address, bigger code.

Copy this record and fill in one line per phone:

| Date | SKU   | Paper and finish | Code / total space | Phone | Reads out of 10 | Slowest read | Right piece and finish | Signed |
| ---- | ----- | ---------------- | ------------------ | ----- | --------------- | ------------ | ---------------------- | ------ |
|      | T-014 |                  | 20 / 25.5 mm       |       |                 |              |                        |        |
|      | T-014 |                  | 20 / 25.5 mm       |       |                 |              |                        |        |

Then send the printer the file with this note. Change 25.5 to the total space of your own code:

> QR code in vector format. Print it 25.5 × 25.5 mm, white border included. Black on white, matte. Please don't resize it, recolour it, trim into the border or place anything on top. Send one proof on the final paper before the run.

## What goes wrong, and how do you fix it?

| What you see                                    | Likely cause                                          | Fix                                                        |
| ----------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------- |
| The camera ignores the code                     | A photo, frame or cut edge is inside the white        | Clear four squares on every side                           |
| It reads on screen and fails on paper           | An enlarged PNG, or squares too small for the printer | Use the vector file and give each square four printer dots |
| It reads in your hand and fails in the window   | Made for a shorter distance, or a reflection          | Print it bigger, tilt it, and test by day and by night     |
| It fails only under the shop lights             | Glossy laminate or foil                               | Matte paper, or a white matte patch                        |
| It reads from the front and fails from the side | The label goes round a curve                          | A flat hanging card                                        |
| You see an error page or a login                | The page is private, renamed or deleted               | Make it public, or point the short address somewhere else  |

## How do you keep printed codes working?

Keep a list of every address you have printed, and open each one once a month. A tag can outlive two versions of your website.

| SKU   | Printed address               | Opens today            | Printed on            | Last checked |
| ----- | ----------------------------- | ---------------------- | --------------------- | ------------ |
| T-014 | `https://example.com/p/T-014` | Oak side table page    | Tag, spring catalogue |              |
| T-015 | `https://example.com/p/T-015` | Walnut side table page | Tag                   |              |

- **Check it from a phone that isn't signed in,** and compare the piece and finish on the page with the SKU.
- **When you replace a page,** change the redirect before you delete the old one.
- **When you stop selling a piece,** send its address to the closest one you have, and say so on the page. Never give an old SKU to a new product.
- **Renew the domain.** If it lapses, every printed code stops at once.

## FAQ

### Do shoppers need an app to scan an AR QR code?

No, on most phones. The normal camera reads the code: Apple explains it for [iPhone and iPad](https://support.apple.com/en-us/102680). The AR view then opens in Quick Look on an iPhone, and in Scene Viewer on Android phones that support Google's AR services.

### Can one QR code work on both iPhone and Android?

Yes, if the code opens a web page and not a file. The page detects the phone and opens the right viewer, with a USDZ file for iPhone and a GLB for Android. A direct link to one of those files works on one side only, so keep it for your own tests.

### Do I need a special AR QR code generator?

No: the code only holds a web address, so any QR generator works, including the ones in Chrome and Edge. Paid AR services sell something else: they host the model and the AR page, and some count the scans. If you already have a page with an AR button, you only need the squares.

### Can I change where a printed QR code goes?

Only if the address inside is one you control. The pattern of squares can't change once it is on paper, but you can send your short address to another page whenever you want. If you printed a long address on someone else's website, you need a new code.
