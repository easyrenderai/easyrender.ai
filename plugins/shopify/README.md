# easyrender 3D & AR for Shopify

A merchant installs the app, buys credits through Shopify, and clicks one button to generate a 3D model
of every product in the catalogue. No easyrender sign-up is needed; an existing easyrender customer may
connect their account and use the credits on it. Finished models show "View in 3D" and "View in your room"
buttons and a QR code on the product page. "View in 3D" opens the model inside the page (a frame of
`easyrender.ai/embed/{id}`); scanning the code or tapping the button opens the model in AR on the
shopper's phone.

## How it is built

- **Embedded page and server: `apps/web`, not a separate app.** The app URL is
  `https://easyrender.ai/shopify` (`apps/web/app/(embedded)/shopify`, `apps/web/components/shopify-app.tsx`). It uses
  shadcn components like the rest of the site and App Bridge for the session token. There is no second
  server to host.
- **Auth:** Shopify managed installation with token exchange. The page sends its App Bridge session
  token (a JWT signed with the app secret); the server verifies it, swaps it for an offline Admin API
  token and stores that token AES-256-GCM encrypted (`ShopifyShop` table). No redirect OAuth flow. The
  token expires after about an hour, which Shopify requires of new public apps: opening the app swaps it
  again, and a webhook renews it with the stored refresh token. Shops saved with an old token that never
  expires get a new one the next time they open the app.
- **In the admin frame:** `apps/web/proxy.ts` lets only `admin.shopify.com` and the shop in the address
  frame the page, and nobody frame `/shopify/connect` (`apps/web/lib/embedded.ts`). The page runs no
  analytics or ads and sets no visitor id, so it asks for no consent. Only error reports (Sentry) remain.
- **Paying:** the first time the app opens, the shop gets its own easyrender account (`User.shopifyShop`
  is the shop's domain). It starts with no credits, has a random `.invalid` address that receives no
  mail, and nobody can sign in to it. App Store apps may not make a merchant sign up elsewhere, so this
  is the default. It is found again by the domain after a reinstall, so bought credits survive an
  uninstall. The price is shown on the button before the click, and the click carries it, so a run
  that would cost more is refused.
- **Existing easyrender customers (#382):** "Use an existing Easy Render account" opens
  `easyrender.ai/shopify/connect` in a new tab (the iframe cannot sign in). Connecting moves the store
  account's unspent credits and its packs to that account through the ledger, and that account pays
  from then on. It is refused while models are being made, because their 3D builds are paid from the
  store account. The link is only shown while the store pays from its own account, and nothing in the
  app sells credits outside Shopify. Whether Shopify allows spending credits bought off Shopify inside
  an App Store install is still to be confirmed in writing before submission.
- **Buying credits:** inside the app, through Shopify billing (`packages/core/src/shopify-billing.ts`).
  Each pack is a one-time app purchase (`appPurchaseOneTimeCreate`; Shopify App Pricing has no one-time
  purchases). Packs and prices come from the pay-as-you-go rule in `pricing.ts`. The merchant approves the
  charge on a Shopify page; the credits are granted once, through the ledger, when Shopify reports the
  charge active. The app reads the charge back from Shopify (on the `app_purchases_one_time/update`
  webhook and each time the page opens) and never trusts a payload. Development stores are not billed by
  Shopify, so a test charge credits at most one pack per easyrender account, and all test charges together
  at most 20 packs a day (every development store has its own account). The app has no link to buy
  credits on easyrender.ai: requirement 1.2 of the App Store rules bars off-platform billing.
- **The work:** the shared catalogue queue (`packages/core/src/catalog.ts`) with platform `shopify` and
  the shop's domain as the store: free draft, then the paid 3D build, refund on failure.
- **Showing it:** when a model is ready the server writes the product metafield
  `easyrender.render_id`. The theme app extension (`extensions/easyrender-ar`) reads it in Liquid and
  renders the button and QR. Once a model is ready, the app links to the theme editor on the product
  template with the "View in your room" block to add (`themeEditorUrl`); the merchant still has to save.
- **Deleted models:** a product whose render was deleted is offered again, at the usual price. That is
  only decided by a database read that worked: if the read fails, the page shows an error and no price.
- **Webhooks** (`/api/shopify/webhooks`, signed with the app secret): `app/uninstalled` and `shop/redact`
  forget the shop's token, its link to a connected account and its product list (the store account,
  with its credits, ledger and renders, is kept); `customers/data_request` and `customers/redact` return 200 because
  no shopper data is stored.

## Setting it up

The app lives in the Shopify Dev Dashboard (dev.shopify.com, organization Easy Render), not the old
Partner dashboard.

1. Dev Dashboard > Apps > Create app. Use the URL, scopes and webhooks API version from
   `shopify.app.toml`, then release the first version. An app needs a released version before it can
   be installed.
2. App Settings holds the client ID and client secret. Put the client ID in `shopify.app.toml`
   (`client_id`, it is public). Set `SHOPIFY_API_KEY` (client ID) and `SHOPIFY_API_SECRET` (client
   secret) in the Vercel project. They are already in `.env.example` and `turbo.json`. Never commit the
   secret.
3. From this folder run `shopify app deploy`. That registers the URLs, scopes, webhooks and the theme
   extension as a new app version. In CI, create a service account with the App development
   permission and pass its token as `SHOPIFY_SERVICE_ACCOUNT_TOKEN` with `--allow-updates`.
4. Install on a development store (Dev Dashboard > the app > Install app), open the app, buy a pack
   (a test charge on a development store), generate, then add the "View in your room" block to the
   product template in the theme editor.

The API version is pinned in `packages/core/src/shopify.ts` and `shopify.app.toml` (`2026-07`).

## Verified and not verified

Tested in `packages/core` (unit and against a scratch Postgres, with Shopify's API faked): session
token verification (signature, audience, expiry, issuer, shop domain, `alg: none`), webhook HMAC, link
state, encrypted token storage, token exchange and renewal, the product listing, the price of a
whole-catalogue run, the stale-price refusal, queueing, writing the metafield once, and uninstall
cleanup. Live smoke test of the routes in `next dev`: security headers on `/shopify`, App Bridge tags in
the head, 401 for bad tokens, webhook signature accepted and refused.

**Run on a real development store (pilot, November 2026):** the app was installed from the Dev
Dashboard, opened inside the Shopify admin (App Bridge session token, token exchange), linked to an
easyrender account, listed the store's products through the Admin GraphQL API, generated models for
two products, wrote the `easyrender.render_id` metafield, and the "View in your room" block showed
the button and the QR code on the product page. The AR page and the GLB it loads were served with the
right content type.

**Theme check (25 Nov 2026):** `@shopify/theme-check-node` 4.0.2 on `plugins/shopify/extensions/easyrender-ar`
reports no errors. Its one finding is a `RemoteAsset` warning for the QR image served from
`easyrender.ai`, which is expected (the code is generated per product and cannot be a theme asset).

**Not verified:**
- Tokens that expire, the renewal in a webhook, the frame policy per shop and the theme editor link: tested
  with Shopify faked, not yet on a development store.
- The store's own account (no sign-up) and connecting an existing account afterwards (credits and packs
  move to it). Tested in `packages/core` against a scratch Postgres with Shopify faked, not yet on a
  development store.
- AR opening on a real phone from the product page. The AR page is covered by its own checks (device
  detection, a generated USDZ and a `rel="ar"` link in an emulated iPhone), but not in real iOS Safari
  or Android Chrome.
- The `app/uninstalled` cleanup against a real uninstall (it is tested in `packages/core` with
  Shopify's API faked; a real uninstall would also remove the link to the easyrender account).
- "View in 3D" in the theme block: the same script runs on real WooCommerce and PrestaShop shops, not yet
  on a Shopify store.
- A live storefront: the dev-store products were not published to the Online Store.

## Not in this version

- **Monthly plans through Shopify App Pricing** (the rest of #14). Only credit packs are billed by
  Shopify so far.
- Uploading the GLB/USDZ into product media (#9) so Shopify's own viewer and the Shop app show it.
- Auto-drafting new and changed products via webhooks (#13), a batch approval grid (#12), a bulk
  operation for very large catalogues (#11): products are read page by page, up to 5,000.
