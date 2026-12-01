---

group: "n8n-batch-3d-catalog"
topic: automation
title: "Automate a 3D product catalog in n8n without duplicates"
description: "Turn catalog rows into reviewed 3D models with n8n. Track SKU versions, resume jobs, cap spending and deliver files without paying twice for one product."
date: 2026-12-09
updated: 2026-12-09
author: Jorge Rodríguez
authorType: person
keyword: "n8n batch 3d product catalog"
cta: "Validate one catalog photo with the free preview before you authorize the products you want built in 3D."
---

To automate a 3D catalog in n8n, give every product row a saved state instead of generating whenever the model cell is empty. Store the SKU, the photo revision, an idempotency key, the render ID and the review decision. Claim one row at a time, resume saved jobs, cap the credits per batch and record what the store accepted.

![Illustration of three stacked storage boxes, the left half of each in sage green and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/n8n-batch-3d-catalog/hero.webp "Illustration, not an Easy Render result: three stacked boxes drawn half in colour and half as a clay and wireframe model, like rows waiting in a queue.")

## Which route fits your catalog: an n8n loop or the catalog API?

Both routes turn store products into GLB files. They differ in where the review happens and who keeps the queue. Pick the route first, because it decides which fields you store and which API key scopes you create.

| Route                     | Choose it when                                               | What you keep                               |
| ------------------------- | ------------------------------------------------------------ | ------------------------------------------- |
| n8n loop, one review each | Someone checks every preview before the paid build           | Photo revision, render ID, approved ceiling |
| Catalog API, one approval | The owner approves a list of products and one total up front | Item list, store ID, total credit ceiling   |
| Delivery only             | The models exist and only need to reach the product pages    | Render ID, product ID, store media ID       |

The n8n loop is the safer start for a new supplier or product family, where you want to see each preview. The catalog API suits a range you already trust, such as oak tables in new finishes. For a single product, start with [the step-by-step image to 3D workflow in n8n](/learn/n8n-image-to-3d-workflow) and come back when it runs cleanly.

## What should each catalog row store?

Keep the product identity apart from the automation state. A new photo of the same ceramic vase is a new source revision, not a new product, and it needs its own review. These fields live in your own table, not in the request you send to the API.

| Field             | What it holds                       | Rule                                        |
| ----------------- | ----------------------------------- | ------------------------------------------- |
| `sku`             | The product                         | Never reused for a different product        |
| `source_version`  | The exact photo you want modelled   | Changes when the photo file changes         |
| `image_url`       | Public HTTPS JPEG, PNG or WebP      | At most 4 MiB, never a private link         |
| `idempotency_key` | Creation identity for this revision | Built once, for example `VASE-01-photo-v3`  |
| `render_id`       | The job the service created         | Saved before anything else happens          |
| `state`           | Your queue state                    | claimed, previewing, in_review, building... |
| `approved_by`     | Who approved this photo revision    | Empty until a person decides                |
| `media_id`        | The file ID the store returned      | Saved before the row counts as delivered    |

Keep the service status in a separate column from your own `state`. A render can be `preview_ready` on the service while your row says `rejected`, and both are true.

## How do you stop two runs from taking the same product?

A spreadsheet cell is not a lock. Two scheduled executions can both read "empty" and both create work. Store the queue in an n8n [Data table](https://docs.n8n.io/data/data-tables/) or your own database, where an update can check the old state in the same step.

1. **Run one execution at a time.** Trigger the workflow on a Schedule, and on self-hosted n8n cap production runs with [concurrency control](https://docs.n8n.io/hosting/scaling/concurrency-control/) (`N8N_CONCURRENCY_PRODUCTION_LIMIT=1`). Manual test runs are not covered by that limit, so do not click Execute while the schedule is on.
2. **Claim before you call.** Change the row from `new` to `claimed` with the execution ID, then read it back. If the read shows another execution ID, skip the row.
3. **Process one row per pass.** Put [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/) in front of the API calls with a batch size of 1. Raise it only after a week of runs with no duplicate and no stuck row.

The Data Table node has **If Row Exists**, **Update** and **Upsert** operations, which cover the claim. n8n caps all data tables of an instance at 200 MiB by default, far more than a catalog queue of text fields needs.

![Flow of one catalog row: claim, resume a saved render or create a preview, review, build, deliver, with the fields saved on the row](diagram:catalog-row-states "Diagram, not a screenshot: the path of one row, and the fields saved after each step so a crash never starts the row again.")

## Step by step: how does one row move through the queue?

Use the HTTP Request node with a header credential that sends `Authorization: Bearer` and your API key. Each step writes to the row before the next one starts.

1. **Resume first.** If `render_id` is set, call `GET /api/renders/{id}` and continue from its `status`. An empty `media_id` is never a reason to create a new render.
2. **Create the preview.** With no `render_id`, call `POST /api/renders` with JSON `{image_url, name}` and the header `Idempotency-Key` set to the saved key. Write the returned `id` to the row at once.
3. **Wait and read.** A Wait node of 10 seconds, then `GET /api/renders/{id}`, in a loop with a fixed number of tries. Stop on `preview_ready`, `ready` or `failed`.
4. **Hold for review.** Set `state` to `in_review` and end the execution. A separate review step, such as a form or a sheet column a person fills, writes the decision.
5. **Build only what was approved.** Call `POST /api/renders/{id}/render` with `{"maxCredits": N}`, where N is the ceiling the person approved. Poll the same ID until `ready` with `hasModel: true`.
6. **Download the GLB.** `GET /api/renders/{id}/model` with the same credential and the response format set to File. The link is private, so it only works with your key. A GLB is the single-file, binary form of [the Khronos glTF format](https://www.khronos.org/gltf/), so one file carries mesh and textures.

If the create call times out, retry it with the same key and the same image. The API returns the render it already made for that key, or HTTP 409 `idempotency_conflict` if the input changed. Never build a new key because a response was lost.

## What does the reviewer approve?

The reviewer approves one photo revision, not the SKU forever. They look at the source photo next to the preview, the angle sheet of predicted views, and check shape, proportions and the hidden sides before any credit is spent.

![Product photo of a rectangular oak dining table on a white background, shot from the front](/blog/figures/n8n-batch-3d-catalog/table-source.webp "Real source photo of an Easy Render example, resized: the one picture the row sends to the API.")
![Angle sheet of the same oak table: eight predicted views around it and a close-up of the wood grain](/blog/figures/n8n-batch-3d-catalog/table-angle-sheet.webp "Real Easy Render angle sheet from that photo, resized: what the reviewer approves before the paid build.")

Store the decision with the `source_version` it refers to. If the photo changes after approval, the approval no longer applies, and the row goes back to `new`. That one rule prevents most wrong builds in a catalog run.

## How do you keep the batch inside its budget?

Read the live quote before every paid step. `GET /api/credits` returns your balance and current costs. Each render returns `renderCredits` and the `credits` already recorded on it, and the difference is what its build still costs. A standard build is {{renderCredits}} credits today, and the [Easy Render pricing page](/pricing) lists plans and the higher build qualities.

Approve a total for the batch, then reserve against it in your table. A row that is building, and a row whose build call timed out with no answer, both count as spent until you have read their final state. Otherwise two passes can each see the same remaining allowance.

| Credit bucket  | Count it from                        | Release it when                            |
| -------------- | ------------------------------------ | ------------------------------------------ |
| Approved total | The owner approves the batch         | The owner changes the batch in writing     |
| Reserved       | A row claims a paid build            | That render is read as `ready` or `failed` |
| Spent          | The render shows the credits charged | Never, a refund is its own ledger line     |
| Unknown        | A build call returned no answer      | A read of that render ID settles it        |

Give the automation its own API key with a credit limit. That limit is a lifetime ceiling on what the key may spend: refunds go back to the wallet, not to the key, so a key can stop while the balance is positive.

Previews also have a daily allowance, which grows with the balance a paying account holds. Past it, the API answers 429 `preview_limit` until earlier previews drop out of the last 24 hours.

For HTTP 429, wait for the `Retry-After` seconds the response sends. n8n's [rate limit guide](https://docs.n8n.io/integrations/builtin/handle-rate-limits/) notes that the HTTP Request node does not honour that header by itself, and Retry On Fail allows at most five tries 5 seconds apart. Use Loop Over Items with a Wait node instead, and never let a retry repeat a paid call.

## When is the catalog API the better batch tool?

When the owner can approve the list and the total in one go, the catalog API keeps the queue on the server. Call `GET /api/catalog/quote?items=N` for the exact count, show the quote, then submit once to `POST /api/catalog`. The key needs the `write`, `spend` and `share` scopes.

| Field        | Value                                                            |
| ------------ | ---------------------------------------------------------------- |
| `platform`   | `shopify`, `woocommerce`, `prestashop` or `other`                |
| `store`      | A stable ID for the destination store                            |
| `maxCredits` | The total the owner approved for this submission                 |
| `items`      | Up to 100 per request: `externalId`, `title`, `imageUrl`, `note` |

The server does the deduplication. A product whose `externalId` is already queued, building or ready in that store is skipped, and only new, failed or `needs_info` items are queued again. If the live quote exceeds `maxCredits`, the call fails with 409 `quote_changed` and nothing is queued.

Poll `GET /api/catalog?platform=...&store=...` from a Schedule trigger. Each read moves the queue forward, claims products before starting them and holds back credits for drafts still waiting to build.

Stop and act on `needs_credits` and `needs_info`, and keep `platform` and `store` identical on every call. Catalog models get share links for store use, so pick the n8n loop when previews must stay private.

## How do the files reach the store?

Generating the model and attaching it to a product page are two steps, and the second one fails on its own. On Shopify, [the media guide](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) uploads a 3D model with `stagedUploadsCreate` and `fileCreate`, then waits for `fileStatus` to be `READY` before attaching it with `productSet`.

Watch that last call. `productSet` writes the product's complete list of files, so sending only the new model can drop the other media. Read the existing files first, or attach with `fileUpdate` and `referencesToAdd`, and save the returned file ID as `media_id`.

If the upload fails, retry the upload with the GLB you already have. The render is done and paid for. [How to add 3D models to Shopify](/learn/shopify-3d-models) covers the theme side, and [3D models on WooCommerce](/learn/woocommerce-3d-models) covers the plugin route.

## What breaks catalog runs, and how do you fix it?

| Symptom                              | Cause                                        | Fix                                                 |
| ------------------------------------ | -------------------------------------------- | --------------------------------------------------- |
| The same SKU is built twice          | Overlapping schedules, no claim              | Concurrency limit of 1 and a claim before each call |
| A preview is replaced by a new one   | An empty model cell used as "not started"    | Check `render_id` and `state` before creating       |
| The model lands on the wrong product | Rows matched by position                     | Match on `sku` and the store product ID only        |
| Spend passes the approved total      | Timed-out builds left out of the reservation | Count unknown builds as spent until read            |
| Every pass retries the same error    | `needs_credits` or 422 treated as temporary  | Stop the row and fix credits or the photo           |
| Model ready, product page empty      | Upload or attach step failed                 | Retry delivery with the saved GLB, not a new render |
| A new photo reuses an old approval   | Approval stored per SKU                      | Store approval per `source_version`                 |
| The create call returns 409          | Same key, different image or input           | Restore the original input, or start a new revision |

## How do you know the run worked?

Before the first real batch, test three rows: one valid product, one with an image over 4 MiB, and one with a `render_id` already saved. The invalid row must stop with its error, the saved one must resume without a new render, and the valid one must reach `in_review`.

Then measure four numbers per batch from your own table: reviewed models delivered per unique SKU and revision, duplicate renders (the target is zero), rows that needed a person to fix them, and credits spent per accepted model. Each one comes from data you already store, and none needs a guess.

For the listing copy and images around the model, [building product pages with n8n](/learn/n8n-product-pages-images-3d) joins both branches by SKU. If you would rather let an assistant pick the next step, [an n8n AI agent with MCP](/learn/n8n-ai-agent-3d-mcp) shows where to put the approval gate.

The [image to 3D API page](/image-to-3d-api) lists every endpoint used here. [How to make a 3D model](/learn/how-to-make-a-3d-model) explains what each product photo needs before it enters the queue.

## FAQ

### Is an empty model cell enough to pick new work?

No. The product may still be in preview, waiting for review or waiting for delivery after the build finished. Save the render ID and your own state before anything else, and only send a row down the creation path when it has no render ID and no unsettled attempt for its current photo revision.

### Can I process the whole catalog in parallel?

Start with one execution and one row per pass. Parallel runs need an atomic claim on each row and a shared credit reservation that includes builds whose result is still unknown. Adding workers without both can build one product twice or pass the approved total, even when every call sends its own ceiling.

### Does the catalog API make my models public?

Catalog submission needs the share scope because it creates model links for use on store pages. Approve that together with the item list and the total. When previews must stay private and each product needs its own review, use the n8n loop, where API renders are private by default.

### Should I generate again when the store upload fails?

No. The build already finished and was charged, so keep its render ID and retry the download or the upload. Save the media ID and processing status the store returns, so you can tell a failed transfer from a pending attachment without paying for a second model of the same photo.
