---

group: "shopify-mcp"
topic: automation
title: "Shopify MCP server: which one you need and what it can do"
description: "Compare Shopify's official MCP servers, connect Claude or ChatGPT to your store with read-only access, and see why 3D models still need a manual upload."
date: 2026-12-31
updated: 2026-12-31
author: Jorge Rodríguez
authorType: person
keyword: "shopify mcp server"
cta: "Pick one product that has photos but no 3D model, and check its nine views before you connect anything to your store."
---

The Shopify MCP server for running your own store is Shopify's official connector, which you install from Claude, ChatGPT or another supported app. It reads your store, and changes it only if you approve write access. It doesn't accept 3D files, so you upload those yourself.

![Illustration of a brass shop counter bell, the left half in polished brass on a dark wood base and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/shopify-mcp/hero.webp "Illustration, not an Easy Render result: a shop counter bell drawn half in polished brass and half as bare mesh.")

## Which Shopify MCP server do you need?

MCP is the standard that lets an AI assistant use tools from another service. Shopify runs several servers built on it, and people call all of them "the Shopify MCP". Choose by what you want to do.

| You want to                                       | Use                                                                                                                                   | Can it change your store?                                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Ask about your store or edit it from a chat       | [Shopify's connector](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools) for Claude, ChatGPT, Gemini and others | Yes, once you approve write access                                                              |
| Build a theme or an app with an AI coding tool    | Dev MCP, part of the [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit)                                                    | Not the Dev MCP, which looks up docs and checks code. The full toolkit can, through Shopify CLI |
| Let a shopping agent search one store             | The [store's own UCP endpoint](https://shopify.dev/docs/apps/build/storefront-mcp), `/api/ucp/mcp`                                    | No, it covers catalog, cart and checkout                                                        |
| Let a shopping agent search across many stores    | [Shop MCP](https://shopify.dev/docs/agents/shop-mcp), at `https://mcp.shop.com/`                                                      | No                                                                                              |
| Give signed-in customers their orders and returns | [Customer Accounts MCP](https://shopify.dev/docs/apps/build/customer-accounts-mcp)                                                    | No, only that customer's own requests                                                           |
| Run the server and its credentials yourself       | A community project such as [GeLi2001/shopify-mcp](https://github.com/GeLi2001/shopify-mcp)                                           | Yes, including refunds and deletions                                                            |

**If you own the shop, take the first row.** If you only want to ask a question now and then, [Sidekick](https://help.shopify.com/en/manual/ai-powered-tools/sidekick) is already in your admin and needs no connection. The connector earns its place when one conversation has to use Shopify and another service together.

Two addresses in older guides cause trouble. Shopify [removed the catalog and cart tools](https://shopify.dev/docs/apps/build/storefront-mcp) from `/api/mcp`, and `mcp.shopify.com`, used as a direct connection, [only creates and sets up a new store](https://shopify.dev/docs/api/shopify-mcp). For a store you already run, install the connector from your assistant's own listing.

## What can the Shopify connector do in your admin?

It searches products, creates and updates them, sets their status, manages stock, collections and discounts, and looks up orders and customers. For anything without its own tool it can use the Admin API, Shopify's programming interface for store data. It also answers questions about your analytics and can edit themes, though it can't delete one.

[Shopify's page on the Claude connector](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude) also lists what it refuses, even with write access:

- **Money:** refunds, order cancellations, payment capture and gift cards.
- **Account:** your plan, payments, taxes and domains.
- **Files:** anything over 20 MB, and every video or 3D model.
- **Large batches:** it changes items one at a time, so a long run can stop partway.

On 26 December 2026 we asked the server listed for [Claude's Shopify connector](https://claude.com/marketplace/plugins/shopify) which tools it offers, without signing in. It announced 21. The one that runs Admin API changes, `graphql_mutation`, is marked as destructive, and `upload_file` returns a link to **Content > Files** instead of taking the file.

Shopify MCP is still in [early access](https://shopify.dev/docs/api/shopify-mcp), and Shopify warns that tool names may change. Claude's listing showed 25 tools that same day, so read the list in your own app before you write instructions around a name.

## How do you connect Claude or ChatGPT to Shopify with read-only access?

Start with read-only. It is enough for the whole 3D flow below, because the only change to your store is one you make by hand.

1. **Install from the assistant.** The connector is not in the Shopify App Store. In a desktop browser, open the Shopify listing in Claude, or the [Shopify plugin's install page in ChatGPT](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt), and connect your store.
2. **Limit the user, if your plan has staff accounts.** A connected tool [can only do what that user can do](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/authorizing-access). On Grow or higher, use one that can install apps and see products, but not orders or customers. [Basic has no staff users](https://help.shopify.com/en/manual/your-account/users/users-plan-requirements), so there you connect as the owner.
3. **Approve reading, decline writing.** Shopify shows the access the tool requests. If it already includes writing, a user who can't edit products keeps the connector read-only. On Basic, decline the request, or in Claude set the tools that change data to **Always ask**. To lower the access later, you have to uninstall the connector and install it again.
4. **Keep one store per conversation.** After switching stores, start a new chat, because the old one can keep using the previous connection.
5. **Add the 3D tool as a second connector.** In Claude, [add a custom connector](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) with the address `https://easyrender.ai/api/mcp` and sign in with a free account, no card. The [Easy Render MCP page](/mcp) has the setup for Codex, Cursor and VS Code.
6. **Make every paid tool ask first.** In Claude, open the connector's **Permissions** tab and set each tool that spends credits to **Always ask**: `render_3d`, and also the ones that start or redraw an angle sheet, upscale, or make, polish or build from product views. [Claude's instructions](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) note that the option is still reaching some accounts and that Team and Enterprise settings take precedence.

Whatever the assistant reads leaves Shopify and falls under the AI provider's terms. That is one more reason to leave customers out.

## Can an agent add a 3D model to a Shopify product?

It can do most of the work, but not the upload. The agent finds the products, requests the preview and builds the model you approve. You put the file on the product, which takes one step in the admin.

![Diagram of who does each step of adding a 3D model to a Shopify product, in three lanes: the agent, you and the Shopify admin](diagram:shopify-mcp-steps "Diagram: the agent only reads your store. You make every change in the Shopify admin.")

Use one product for the first run, ideally one with a clear photo and a simple shape, such as a side table.

### 1. Find the products without a model

Paste this into a chat with both connectors on:

> List my active products that have no media of type MODEL_3D. Go through every page of results. For each one give me the title, the product ID and a public link to the first photo, at most 1600 pixels wide. Do not change anything.

The width matters. Shopify accepts photos up to 20 MB, while Easy Render reads a photo link of up to 4 MiB, and [Shopify's image field](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image) can return a smaller copy.

### 2. Get a free preview and decide

> Create one private preview from the photo of the oak side table. Use its product ID plus "-v1" as the idempotency key. Tell me when the angle sheet is ready, then stop. Do not build anything.

The agent calls `create_render`, then checks `get_render` every 5 to 15 seconds until `hasSheet` is true. The key matters if the chat drops: the same key with the same photo, name and note returns the same preview instead of starting another.

Now open the render in your Library on easyrender.ai, signed in with the same account, and compare the nine views with the real piece. Count the legs, check the back, compare the finish. If a view is wrong, stop here, because nothing has been spent.

### 3. Build the model and check it

> Build that render in standard quality. My limit is {{renderCredits}} credits. If it costs more, stop and tell me.

The agent sends your limit as `max_credits` in `render_3d`. When the price is above it, the server answers `budget_exceeded` and does not start the build. [The n8n guide to 3D agents](/learn/n8n-ai-agent-3d-mcp) shows how to enforce the same approval in an automated workflow.

Open the finished model in your Library, turn it to the back and the underside, and add its width, depth or height in the **Size** tab. The GLB and the AR view then use that size. Download the GLB last and name it after the SKU, such as `ST45-OAK.glb`.

### 4. Upload it to a draft copy

The first time, rehearse on a copy, so you see how your theme shows 3D before any customer does.

1. Open the product, choose **More actions > Duplicate product** and [set the status to Draft](https://help.shopify.com/en/manual/products/add-update-products).
2. In the copy's **Media** section, click the add icon next to the photos, choose **Upload new** and select the GLB. [Shopify's steps for adding media](https://help.shopify.com/en/manual/products/product-media/add-media) cover 3D models too.
3. Keep a photo first. The first item is the one shown in collections, the cart and checkout.
4. Save.

There is no draft state for a file. Draft belongs to the product, so a model added to an active product can show in your store as soon as Shopify has processed it. Never set a product that is selling to Draft for a test, because [a draft is unavailable to customers](https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus).

![Diagram comparing a draft and an active Shopify product with the same photos and 3D model: customers see nothing of the draft, while in the active product the model can show as soon as Shopify has processed it](diagram:shopify-draft-vs-active "Diagram: the status belongs to the product. A file follows the product it is on.")

### 5. Read it back, then go live

> Read the draft copy again. Give me its status and, for each media item, the type and the processing status. Do not change anything.

You want the product in `DRAFT`, the same photos as before and one `MODEL_3D` item in `READY`. Then preview the copy on a computer and a phone. If the model doesn't appear, check [whether your theme shows 3D models](/learn/shopify-3d-models).

To finish, open the original product, click the add icon in its media, choose **Select existing** and pick the same file. Check that a photo is still first, save, and archive the copy. For the next products you can skip the copy and upload straight to the original.

## When should the agent attach the file for you?

When you have dozens of models. Go to **Content > Files**, where you can [upload up to 200 files at once](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/file-uploads), and ask the agent to match each file name to its SKU. That page also gives the ceiling: a Basic store holds 250 videos and 3D models in total.

For this the connector needs write access, which you can add later without reinstalling it, and a user who can edit products and files. [Shopify's reference for fileUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate) describes the change: the file's ID, plus the product's ID in `referencesToAdd`. It adds the model and leaves the photos in place, once the file is `READY`.

The guide that Shopify's server hands to agents gives the same instruction. It also tells them never to add an uploaded file by its URL, because that makes a second copy.

Try it on one draft product and read the result back before you approve the rest. Work in groups of ten, and have the agent keep a table with the SKU, the file and the result, so you know where to resume.

| Your case                                | Best route                                             | Why                                                   |
| ---------------------------------------- | ------------------------------------------------------ | ----------------------------------------------------- |
| One or two products                      | By hand in the admin, with no connector                | Connecting takes longer than the upload               |
| A handful, and you don't know which ones | Read-only connector, upload by hand                    | The agent finds the gaps and can't change the store   |
| Dozens of finished GLB files             | Bulk upload to Files, then the agent with write access | It removes the product-by-product clicks              |
| Hundreds, repeated every season          | A developer with the Admin API                         | A script can retry, log and skip what is already done |

## How do developers upload the GLB with the Admin API?

This follows the Admin API version 2026-10. [Shopify's media guide](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) asks for the scopes `read_products`, `write_products` and `write_files`.

| Step              | Call                          | Fields that matter                                                                                                      |
| ----------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1. Reserve space  | `stagedUploadsCreate`         | `resource: MODEL_3D`, `httpMethod: POST`, `filename`, `mimeType: "model/gltf-binary"`, `fileSize` in bytes, as a string |
| 2. Send the file  | Multipart `POST` to the `url` | Every returned `parameters` pair as a form field, then `file` last                                                      |
| 3. Add to product | `productUpdate`               | `product: { id }` and `media: [{ originalSource, mediaContentType: MODEL_3D, alt }]`                                    |
| 4. Confirm        | Query the product's `media`   | `mediaContentType` and `status`, until it reads `READY`                                                                 |

In step 3, `originalSource` is the `resourceUrl` you received in step 1. Read `userErrors` after every mutation, and `mediaErrors` if the status becomes `FAILED`.

Two calls to avoid in new code. `productCreateMedia` is [deprecated](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia), and `productSet` treats `files` as the complete list, so sending only the GLB removes the photos from the product.

For a script on your own computer, Shopify CLI runs the same calls with `shopify store auth` and `shopify store execute`. [Mutations stay off](https://shopify.dev/docs/api/shopify-cli/store/store-execute) until you add `--allow-mutations`, so a wrong script can't change the store by accident.

## What goes wrong, and how do you fix it?

| Symptom                                            | Cause                                                                                              | Fix                                                                               |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| The assistant knows GraphQL but can't see products | You installed the Dev MCP                                                                          | Install the store connector                                                       |
| No catalog tools at `/api/mcp`                     | The guide you followed predates the removal                                                        | The connector to manage the store, `/api/ucp/mcp` for a shopping agent            |
| The chat won't take the `.glb`                     | The connector doesn't accept 3D files                                                              | Upload it in the product's **Media** section                                      |
| `create_render` rejects the photo                  | The file is over 4 MiB, or the link needs a login                                                  | Ask for the public photo link at 1600 pixels wide                                 |
| `preview_limit`                                    | The day's free previews are used up                                                                | Review the ones you have and continue tomorrow                                    |
| `budget_exceeded`                                  | The build costs more than your limit                                                               | Check the price, then approve a new limit yourself                                |
| Photos vanished from the product                   | A script sent `productSet` with only the new file                                                  | Add them back with **Select existing**, then switch the script to `productUpdate` |
| Two copies of the model in Files                   | The file was uploaded again, or added by its URL                                                   | Use **Select existing**, or `fileUpdate` with the ID of the file you have         |
| The model is `READY` but customers don't see it    | The theme doesn't show 3D, or the product is not on the online store                               | Test the theme on the draft copy, then check the product's sales channels         |
| A variant won't take the model                     | [Variants accept images only](https://help.shopify.com/en/manual/products/product-media/add-media) | Add it to the product and name the finish in the alt text                         |

File size rarely causes trouble here. Shopify takes GLB and USDZ files [up to 500 MB and optimizes those over 15 MB](https://help.shopify.com/en/manual/products/product-media/product-media-types). Three models from our own showcase weigh 0.3 MB (a clay vase), 0.7 MB (a swivel chair) and 4 MB (a table), so Shopify would leave their geometry and materials as they are.

## How do you know it worked?

Check three things after each session:

1. **Coverage.** Ask for the number of active products without a 3D model before you start and after you finish. The difference should match the models you added.
2. **Side effects.** If the connector had write access, ask which products changed today and compare them with your list.
3. **Spend.** Ask for your Easy Render balance with `get_credits`. The drop should equal the builds you approved.

If you still need the models themselves, [how to make a 3D model](/learn/how-to-make-a-3d-model) compares the methods. For a file that needs retouching first, [Blender MCP](/learn/blender-mcp-product-workflow) connects the same assistant to Blender.

## FAQ

### Is there an official Shopify MCP server?

Yes, there are several. To run your own shop, install Shopify's connector, which works from Claude, ChatGPT, Gemini, Copilot, Perplexity and other assistants. The Dev MCP helps programmers with documentation and code checks, while Shop MCP and each store's UCP endpoint serve the agents that shoppers use.

### Is the Shopify MCP connector free?

Shopify charges no extra fee for the connector, according to its help pages for Claude and ChatGPT. You still pay for your Shopify plan, and for the assistant if you use a paid subscription. A second service in the same chat, such as a 3D tool, has its own prices, so check them before you approve a build.

### What happened to the Storefront MCP server?

Shopify removed its catalog and cart tools from the `/api/mcp` address. Shopping agents now use Shop MCP or the store's `/api/ucp/mcp` endpoint, which follows the Universal Commerce Protocol. None of these edits products, so if you want to manage your own store, install the Shopify connector in your assistant instead.

### Can Claude publish or delete products in my store?

With write access it can create products and set them to active, draft or archived. Shopify's list of blocked actions doesn't mention deleting products, so treat it as possible. Approve read-only access if you want neither, or set the tools that change data to ask first and read each request before you allow it.

### Can I upload a GLB file through the Shopify connector?

No, Shopify's help pages for the Claude and ChatGPT connectors say video and 3D model files aren't supported. Upload the GLB in the product's Media section, or on the Files page if you have many. Once it is there, the agent can read its processing status, and with write access it can attach it.
