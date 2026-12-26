---

group: "embed-3d-model"
topic: stores
title: "How to embed a 3D model in your website"
description: "Embed a 3D model in your website with one script and one tag: the code to copy, what WordPress, Wix, Squarespace and Webflow allow, and what to fix."
date: 2027-01-07
updated: 2027-01-07
author: Jorge Rodríguez
authorType: person
keyword: "embed 3d model in website"
cta: "No GLB yet? Upload one product photo and look at its nine free views before you touch your page."
---

To embed a 3D model in your website, upload the GLB file to a public https address and paste two pieces of code: a script that loads a viewer, and a tag that points it at your file. You copy both from this page and change four things. Test them on a draft page first.

![Illustration of an empty oak picture frame standing on its strut, one half in oak and the other half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/embed-3d-model/hero.webp "Illustration, not an Easy Render result: an empty oak picture frame, half finished wood and half 3D mesh.")

## What do you need before you start?

Check three things before you copy any code. If one is missing, fix that first.

- **A GLB file that opens.** Drag it into the [free 3D viewer](/3d-viewer), turn it round and look at the textures and the file size. A file that looks wrong there will look wrong on your page. [What a GLB file is](/learn/glb-file) covers the format and its usual faults.
- **A page that accepts scripts.** On your own site you can edit the HTML. On a website builder it depends on the plan, and [the table below](#how-do-you-add-a-3d-model-to-wordpress-wix-squarespace-or-webflow) tells you which.
- **A place for the file.** It needs a public address that ends in the file itself, not in a share page.

If all you have is a photo of the product, you need the model first. Easy Render builds a GLB from one [product photo](/ecommerce), and you see nine views of it before you pay, with a free account, no card. [How to make a 3D model](/learn/how-to-make-a-3d-model) compares that with the other routes.

On Shopify, follow [adding 3D models to Shopify](/learn/shopify-3d-models) instead, and on WooCommerce, [the WooCommerce 3D viewer guide](/learn/woocommerce-3d-models).

## How do you test the model before touching your site?

Start with a page that holds nothing else. If the model works here and later fails on your site, you know the file is fine and the site is the problem.

Make a new folder and copy your GLB into it with the name `model.glb`. Then open a plain text editor, paste this and save it in the same folder as `test.html`. In TextEdit on a Mac, choose **Format > Make Plain Text** first.

```html Save this as test.html, next to model.glb
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>3D model test</title>
  <script type="module"
    src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
  </script>
  <style>
    body { margin: 0; }
    model-viewer {
      width: 100%;
      max-width: 640px;
      height: auto;
      aspect-ratio: 1 / 1;
    }
  </style>
</head>
<body>
  <model-viewer
    src="model.glb"
    alt="My 3D model"
    camera-controls
  ></model-viewer>
</body>
</html>
```

**Don't open it with a double-click.** We tried it in Chromium and in Safari's engine, and no model appeared, because browsers don't let a page opened that way load the model. The page has to come from a web server, and your computer can act as one.

1. Open Terminal on a Mac or PowerShell on Windows. Type `cd` and a space, drag the folder onto the window and press Enter.
2. Run the line below. On Windows, type `py` instead of `python3`. It needs Python, a free program that your computer may offer to install. We ran these steps on a Mac, not on Windows.
3. Open `http://localhost:8000/test.html` in your browser. Press Ctrl+C in the terminal when you finish.

```bash Run this inside the folder
python3 -m http.server
```

**It worked if** the model appears and turns when you drag it. If you would rather not use a terminal, skip this page and paste the two pieces below into a draft page of your site.

## What HTML code embeds a 3D model in your page?

The viewer is [model-viewer](https://modelviewer.dev/), a free component from Google that reads GLB and glTF files. It needs two pieces, and the second one needs your file's address, so [put the GLB online first](#where-should-the-glb-file-live).

If someone else maintains your site, send them this page and the file.

### Piece 1: the script and the size, once per page

```html Paste once per page, above the first model
<script type="module"
  src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
</script>
<style>
  model-viewer {
    width: 100%;
    max-width: 640px;
    height: auto;
    aspect-ratio: 1 / 1;
  }
</style>
```

Keep `type="module"`: without it, the viewer never starts. Keep the version number too, so a new release never changes your page by surprise. If you run your own server, model-viewer's makers call [hosting the script yourself](https://modelviewer.dev/docs/faq.html) the safest option.

The style part sets the size. Leave it out and the viewer shrinks to 300 × 150 pixels, as in the first picture below.

![A product page where the 3D viewer is a small box in the corner of its space](/blog/illustrations/embed-3d-model/no-size.webp "Illustration of the size rule, a real screenshot of our test page: without the style part, the viewer is 300 × 150 pixels.")
![The same product page with the 3D viewer filling the width of its column](/blog/illustrations/embed-3d-model/with-size.webp "Illustration of the size rule, a real screenshot of the same page: with the style part, the viewer fills its column.")

### Piece 2: the tag, where the model should appear

```html Paste where the model should appear
<model-viewer
  src="/models/oak-frame.glb"
  poster="/models/oak-frame.webp"
  alt="Empty oak picture frame on a stand"
  camera-controls
  ar
></model-viewer>
```

Here is that file in the same viewer, running on this page. Ours turns by itself and starts at an angle; the tag above starts from the front and waits for someone to drag it.

![Interactive 3D model of an empty oak picture frame with a strut at the back](/blog/models/oak-frame.glb "Made with a Blender script, not with Easy Render: the oak frame from the code above, in the same viewer you are about to paste.")

Change four things and leave the rest:

1. **`src`:** the full address of your GLB, starting with `https://`. The short form above works only when the file is on the same site as the page.
2. **`poster`:** the full address of a still picture of the model, shown while the GLB loads. No picture yet? Delete the line for now.
3. **`alt`:** what the object is, for people who use a screen reader.
4. **`max-width`,** in piece 1: the widest the viewer should get on your page.

**It worked if** you see the poster first, then the model, and it turns when you drag. On a phone, swipe up over the viewer and check that the page still scrolls.

The other two words switch things on. `camera-controls` lets people turn and zoom the model. `ar` adds a button that shows it in the room on phones that support it, according to [the documentation](https://modelviewer.dev/docs/); we haven't tested that button on real phones for this guide. [Augmented reality for furniture](/learn/augmented-reality-furniture) lists what to check on an iPhone and an Android phone.

## Where should the GLB file live?

The simplest place is your own site, in the same domain as the page, because then there are no permissions to set. In your hosting's file manager, make a folder called `models` beside your site's other files and upload the GLB there. Its address is then `https://www.example.com/models/oak-frame.glb`.

Name the file without spaces or accents, such as `oak-frame.glb`, and remember that `Oak-Frame.glb` is a different file on many servers.

Before you use an address, open it in a private window. The browser should download the file. If it shows a preview page with a download button, that is a share link, and the viewer can't use it.

If the file lives on another domain, that server has to say your site may read it. The permission is called CORS, and browsers enforce it.

This line checks it, with your own site and file. Write your site exactly as the browser shows it, with or without `www`. On Windows, type `curl.exe` instead of `curl`.

```bash Run in a terminal, with your two addresses
curl -sI -H "Origin: https://www.example.com" https://files.example.com/frame.glb
```

Look for `200` in the first line, and for a line that starts with `access-control-allow-origin` followed by `*` or your site. If the second one is missing, send this to whoever runs that server:

> Please add the header `Access-Control-Allow-Origin: https://www.example.com` to the .glb files in the /models/ folder. My website needs to load them from another domain.

On Amazon S3 you set it yourself, in the bucket's CORS section, and [model-viewer's FAQ](https://modelviewer.dev/docs/faq.html) has the text to paste. If you can't change the server at all, use the iframe page described below, because it keeps the page and the file together.

## How do you keep the page fast?

We measured one page with an aged clay vase of 14,590 triangles, in Chromium, from a server on our own computer. Your numbers will differ, but the proportions are useful: the viewer weighs almost as much as the model.

| What the browser downloads | Size       | When                              |
| -------------------------- | ---------- | --------------------------------- |
| Viewer script, compressed  | 289 kB     | When the page opens               |
| Poster                     | 52 kB      | When the page opens               |
| GLB                        | 308 kB     | When the visitor nears the viewer |
| **Total**                  | **649 kB** |                                   |

![The order of requests: the page, the viewer script and the poster are asked for when the page opens, and the GLB only when the visitor scrolls near the viewer](diagram:embed-request-order "Diagram: what the browser asks for and when. A visitor who never scrolls to the viewer never downloads the model.")

With the viewer far down the page, opening it cost 341 kB, and the GLB was requested only when we scrolled to it. That is the viewer's [default behaviour](https://modelviewer.dev/docs/), so you don't have to add anything. If the viewer is at the top of the page, everything loads at once.

Avoid `loading="eager"`, which downloads the model at once.

Three habits keep it that way:

- **Make the poster from the viewer itself.** Open your test page, take a screenshot of the model before you turn it, and crop it to a square. It then matches the first view, so nothing jumps when the model takes over.
- **Shrink a heavy GLB first.** [Compressing a GLB](/learn/compress-glb) shows how to do it without losing the details people zoom in on.
- **Use one viewer per product page.** On a page that lists many products, show photos and keep the 3D for each product's own page.

## How do you add a 3D model to WordPress, Wix, Squarespace or Webflow?

We haven't tried these five with an account. This part comes from each company's own documentation, read on 24 December 2026, so check your plan before you pay for an upgrade.

| Platform                  | What to do                                         | Where the code goes                                                                                                                                                                                                                                                                    | Where the GLB goes                                                                                                                                                                                                                                                                           |
| ------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WordPress on your hosting | Paste both pieces                                  | A [Custom HTML block](https://wordpress.org/documentation/article/custom-html/): click **Edit HTML** and paste both pieces in the HTML panel, not the CSS or JavaScript ones. Your user needs the `unfiltered_html` permission, or WordPress removes scripts and iframes when you save | GLB isn't in [WordPress's default list](https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php). Upload it with your host's file manager, or allow it with a plugin                                                                                                    |
| WordPress.com             | Paste both pieces, on a paid plan                  | A [Custom HTML block](https://wordpress.com/support/wordpress-editor/blocks/custom-html-block/). The plan isn't enough: hosting features must be active, which means installing at least one plugin                                                                                    | Not in its [accepted file types](https://wordpress.com/support/accepted-filetypes/). A plugin can add more types                                                                                                                                                                             |
| Wix                       | Paste both pieces into Wix's own iframe            | **Add Elements > Embed Code > Popular Embeds > Embed HTML**, both pieces in the same box. Wix [shows your code in an iframe](https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget), https addresses only                                                         | Its media library takes [.glb files up to 25 MB](https://support.wix.com/en/article/wix-media-supported-media-file-types-and-file-sizes). Get the address with [**More Actions > Copy URL**](https://support.wix.com/en/article/wix-media-retrieving-the-url-of-a-file-in-the-media-manager) |
| Squarespace               | Paste both pieces, on Core, Plus or Advanced       | A [code block](https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks) with **Mode** set to HTML. If you don't see it while logged in, click **Preview in Safe Mode**                                                                                                 | [Most file types, up to 20 MB](https://support.squarespace.com/hc/en-us/articles/205813928-Upload-rename-and-delete-files-on-your-site). The page doesn't name GLB                                                                                                                           |
| Webflow                   | Paste both pieces, and host the GLB somewhere else | A [Code Embed element](https://webflow.com/updates/increased-custom-code-character-limit). [The free plan doesn't include custom code](https://webflow.com/pricing)                                                                                                                    | GLB isn't among [the files it accepts](https://developers.webflow.com/data/docs/working-with-assets), so the other server needs CORS                                                                                                                                                         |

For Wix and Squarespace, the pages we read don't say whether an uploaded file's address allows other domains. Run the `curl` check on it before you build the page around it.

On WordPress, a plugin such as [3D Viewer](https://wordpress.org/plugins/3d-viewer/) can replace both pieces, and we haven't tested it either.

On all five, work in this order: a draft page, then a published page nobody links to, then a private window, then your phone.

### When should you use an iframe page instead?

An iframe is a window in your page that shows another page. Use it when your builder accepts an iframe or a web address but not a script, or when the server with your GLB won't give the CORS permission.

Upload `test.html` and `model.glb` to the same folder of any web hosting with https. The page and the file now share a domain, so no permission is needed. Then paste this in your builder, with your own address:

```html Paste in your builder, with your page's address
<iframe
  src="https://files.example.com/frame/test.html"
  title="Oak picture frame in 3D"
  allow="xr-spatial-tracking; fullscreen"
  style="width: 100%; max-width: 640px; aspect-ratio: 1 / 1; border: 0"
></iframe>
```

Two conditions apply. The hosting must let other sites show its pages in a frame, or you get an empty box. If you add `ar` to that page, the `allow` line matters: the documentation says AR inside the browser needs [that permission and https](https://modelviewer.dev/examples/augmentedreality/index.html).

If you have no hosting and no wish to look after any, a hosted viewer gives you a ready-made iframe, with that service's rules and branding. [Our comparison of Sketchfab and its alternatives](/learn/sketchfab) helps you choose one.

## Why doesn't the 3D model show?

Start from what a visitor sees, then read the browser's console, where the error messages go.

- **Chrome or Edge:** right-click the page, choose **Inspect** and open the **Console** tab.
- **Safari:** turn on the features for web developers in **Settings > Advanced**, then choose **Develop > Show JavaScript Console**.
- **Firefox:** press Ctrl+Shift+K, or Cmd+Option+K on a Mac.

Reload the page with the console open. We broke a test page on purpose in Chromium 158 and in the engine of Safari 17.6, one fault at a time, and these are the messages. We didn't test Firefox, so its wording may differ.

### You see a still picture that never turns

The poster loaded and the GLB didn't. This is the easy one to miss, because the page looks finished.

| Message in Chromium      | Message in Safari        | What happened                                   | Fix                                                                         |
| ------------------------ | ------------------------ | ----------------------------------------------- | --------------------------------------------------------------------------- |
| `blocked by CORS policy` | `Load failed`            | The GLB is on another domain without permission | Add the header, or move the file to your own domain                         |
| `responded with 404`     | `responded with 404`     | No file at that address                         | Open the `src` address on its own. Check the folder and the capital letters |
| `Unexpected token '<'`   | `Unrecognized token '<'` | The address returns a web page, not the file    | Replace the share link with the direct address of the GLB                   |

If there is no error, the model probably loaded and only needs `camera-controls` in its tag, which is what lets people drag it.

### You see nothing at all

Most often the script didn't start, so there is no viewer and no poster either. If your tag has no poster, the faults in the table above also leave an empty space.

| Message in Chromium                           | Message in Safari             | What happened                              | Fix                                                                       |
| --------------------------------------------- | ----------------------------- | ------------------------------------------ | ------------------------------------------------------------------------- |
| `Unexpected token 'export'`                   | `Unexpected keyword 'export'` | `type="module"` is missing                 | Copy piece 1 again, whole                                                 |
| `Expected a JavaScript-or-Wasm module script` | Not recorded                  | Your server sends the script as plain text | Use the Google address in piece 1, or serve the file as `text/javascript` |
| An error that mentions `file`                 | `Load failed`                 | You opened the page with a double-click    | Use the local server from the test above                                  |

If there is no message, right-click the page, choose **View Page Source** (**Show Page Source** in Safari) and search for `model-viewer`. If it isn't there, your site removed the code.

### You see a tiny viewer

The style part of piece 1 is missing, or your site removed it. Put the size in the tag itself: `style="width: 100%; height: auto; aspect-ratio: 1 / 1"`.

### The code vanished when you saved

Your user or your plan doesn't allow scripts.

- **WordPress:** ask an administrator to save the block.
- **WordPress.com:** check that hosting features are active, not only the paid plan.
- **Elsewhere:** if iframes survive and scripts don't, use the iframe page.

### You see the old model

The browser kept a copy of the old file under the same name. Upload the new one as `oak-frame-v2.glb` and change the `src`. Renaming is quicker than asking every visitor to empty their cache.

### It works for you but not for visitors

The file or the page needs your login, or an address starts with `http://` instead of `https://`. Open both the page and the GLB's address in a private window.

One thing to rule out: the file type your server reports for the GLB. The official one is [model/gltf-binary](https://www.iana.org/assignments/media-types/model/gltf-binary), but in our test the model still loaded in both engines when the server sent the wrong one. Look at the messages above first.

### How do you find out before a customer does?

A GLB that fails leaves the poster in place, so nobody reports it. This script adds a line of text under any viewer whose model doesn't load. It uses the viewer's own [error event](https://modelviewer.dev/docs/).

```html Paste once, after the last model on the page
<script>
  document.querySelectorAll('model-viewer').forEach((viewer) => {
    viewer.addEventListener('error', (event) => {
      if (event.detail.type !== 'loadfailure') return;
      const note = document.createElement('p');
      note.textContent = 'The 3D view is not available right now.';
      viewer.after(note);
    });
  });
</script>
```

To check that it works, change one letter in the `src` of a draft page. The line should appear under the picture.

## FAQ

### How do I embed a 3D model viewer on my website?

Upload the GLB to a public https address, then paste the model-viewer script once and its tag where the model should appear. Set the tag's `src` to your file and give the viewer a width in the style part. Try it on a draft page, in a private window, before you publish.

### Can I embed a GLB without writing code?

You don't have to write any, but you do have to paste some. The two pieces in this guide are ready to copy, and you change four values. If your builder accepts no code at all, use a hosted viewer that gives you a link, and send people to that page.

### Do I need a USDZ file for iPhone?

Not to show the model on the page, where a GLB is enough. For AR on an iPhone, the documentation says the viewer makes a USDZ from your GLB when the button is pressed, and lets you supply your own with `ios-src`. [What a USDZ file is](/learn/usdz-file) explains when that is worth it.

### Can visitors change the size of the model in AR?

Yes, by default they can pinch it larger or smaller, according to the viewer's documentation. Add `ar-scale="fixed"` to the tag to stop that and keep the size stored in the file. Check that size first, because a file saved with the wrong units will appear wrong in the room too.

### Does a 3D model slow down my page?

It adds weight, but almost half can wait if the viewer is further down. In our test the page needed 341 kB for the viewer and its poster, and the 308 kB model was requested only when we scrolled near it. Compress the GLB and use one viewer per page.
