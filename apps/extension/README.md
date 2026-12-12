# Easy Render for Chrome

Right-click a product photo on any site and pick **Turn into 3D with Easy Render**. A tab opens on
`https://easyrender.ai/try` with that photo shown. The free preview starts when the shopper clicks,
then it follows the same flow as an upload: the result page, and a free account to see the sheet.
The toolbar button opens `/try` to upload a photo by hand.

There is no second UI and no login in the extension. The web app does the work, so the design
system, the six languages, BotID, the explicit-content screening and the preview limits apply
unchanged.

## What it does and does not touch

- **Permissions:** `contextMenus` only. No host permissions, no content scripts, no storage. The
  extension never reads a page; Chrome hands it the address of the image that was right-clicked.
- **The photo:** only its address goes to `/try?image=…`. The server fetches it itself, through the
  same checks as the API's `image_url` (public HTTPS address, JPEG/PNG/WebP/AVIF, 4 MiB). A
  `data:`, `blob:` or plain `http:` image opens `/try` without a photo, to upload by hand.
- **Nothing starts by itself:** opening `/try?image=…` only shows the photo. The preview starts on
  the click, so a link from another site cannot spend a preview.
- **Language:** the link carries `locale` when Chrome's interface language is one of the site's
  six, so `/try` opens in it; otherwise the visitor's saved choice or English applies.
- **Attribution:** the link carries `utm_source=chrome_extension`, `utm_medium=extension` and
  `utm_campaign=image_menu` or `toolbar`.

It lives outside the root Bun workspace, like `apps/desktop`, with its own `bun.lock`: it ships to
the Chrome Web Store, not to Vercel.

## Run it

```bash
cd apps/extension
bun install
bun run dev        # builds dist/ pointed at http://localhost:3000
bun run build      # builds dist/ pointed at https://easyrender.ai
bun run typecheck
bun run test
```

Open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick
`apps/extension/dist`. After a rebuild, press the reload icon on the extension's card.

## Publish

1. Bump `version` in `package.json` (the build writes it into the manifest).
2. `bun run pack` writes `release/easyrender-extension-<version>.zip`.
3. Upload it in the Chrome Web Store developer dashboard. The listing needs the screenshots, the
   privacy answers (no data collected by the extension) and the link to the privacy policy.

The texts are in `_locales/{en,es,de,fr,it,pt}/messages.json`; `src/manifest.test.ts` keeps the six
in step and the store summary under 132 characters.
