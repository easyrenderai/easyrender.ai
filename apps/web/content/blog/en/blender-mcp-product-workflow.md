---

group: "blender-mcp-product-workflow"
topic: automation
title: "Blender MCP: stage a product model with Claude"
description: "Use Blender MCP with Claude to place a product model in a scene copy, frame it, light it and render a still, with the mesh and materials left untouched."
date: 2026-12-13
updated: 2026-12-13
author: Jorge Rodríguez
authorType: person
keyword: "blender mcp"
cta: "Make the product model first: upload one photo and review the free angle preview before you open Blender."
---

Blender MCP connects Claude to an open Blender session, so it can read the scene and run changes you ask for. For product work, make and approve the 3D model first, save the GLB locally, then ask Claude to import it into a copy of your scene, place it, add a camera and light, and render a still you check.

![Illustration of a desk spotlight on a round base, its painted slate-grey half beside a half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/blender-mcp-product-workflow/hero.webp "Illustration, not an Easy Render result: a desk spotlight drawn half in its painted finish and half as the clay and wireframe model a scene is built around.")

## What is Blender MCP, and which connector should you use?

MCP, the Model Context Protocol, is how Claude calls tools in another program. A Blender connector has two parts: an add-on that runs inside Blender and a server that Claude talks to. Claude sees a list of tools, and every change it makes goes through one of them.

Two connectors are worth knowing in December 2026. Blender Lab publishes one in [Claude's connector directory](https://claude.com/connectors/blender), listed since April 2026 with an Anthropic verified badge, and it needs its add-on installed. The community project [MCP for Blender](https://github.com/ahujasid/blender-mcp) is open source, and its README says it is not made by or affiliated with the Blender Foundation.

| Question           | Blender Lab connector                                     | Community MCP for Blender                                   |
| ------------------ | --------------------------------------------------------- | ----------------------------------------------------------- |
| Who publishes it   | Blender Lab                                               | An independent developer                                    |
| How you add it     | Add to Claude from the directory, then install the add-on | `uvx mcp-for-blender`, then enable its add-on in Blender    |
| Reading the scene  | `get_objects_summary`, `get_object_detail_summary`        | `get_scene_info`                                            |
| Changing the scene | `execute_blender_code` (Python in the open session)       | `execute_blender_code`                                      |
| Seeing the result  | Window and area screenshots, `render_viewport_to_path`    | `look`, for viewport, camera and render views               |
| Extra services     | Search over the bundled Python API and user manual        | Asset libraries and 3D generation through outside providers |

The Blender Lab tool names come from its [published tool list](https://projects.blender.org/lab/blender_mcp/raw/branch/main/readme_tools.rst), which also has background tools that open a `.blend` file without the interface. For product staging the official connector is enough: you bring the model, and Claude only needs to read, run Python and look.

Shopify has a similar naming problem, with several servers behind one name. If the model ends up in your store, [this comparison of Shopify's MCP servers](/learn/shopify-mcp) tells you which one to add and how the GLB gets onto the product.

## Where does the product model come from?

The scene connector arranges a model; it does not decide what your product looks like. Make that model from the product photo first and approve it before Blender is involved. Keeping those two jobs apart means a scene request can never quietly change the product.

With Easy Render, the photo becomes a private preview with an angle sheet, free with a free account, no card. You check the views, approve the paid build, and download a GLB. The same steps are tools on the [Easy Render MCP server](/mcp), so Claude can run them in the same conversation that later drives Blender.

| Step                   | Easy Render MCP tool                            | What you check                                |
| ---------------------- | ----------------------------------------------- | --------------------------------------------- |
| Preview from the photo | `create_render` with `image_url` or `upload_id` | The render ID comes back and stays private    |
| Wait for the views     | `get_render`, every 5 to 15 seconds             | `hasSheet` is true, then look at the sheet    |
| Build after approval   | `render_3d` with `max_credits`                  | The ceiling matches what you approved         |
| Get a Blender file     | `get_render` with `export_format: "blend"`      | A signed link that works for about 10 minutes |

A standard build is {{renderCredits}} credits, and `get_credits` returns the live quote before you approve anything. `get_render` also exports OBJ or FBX if your pipeline needs them. In Claude Code, `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp` adds the server, and `/mcp` signs you in, per [the Claude Code MCP guide](https://code.claude.com/docs/en/mcp).

![Who does what: the product model comes from a photo and arrives as a file, you open a copy of the scene, and Claude with a Blender connector lists objects, places, frames, lights and renders](diagram:blender-mcp-handoff "Diagram, not a screenshot: the model is made and approved first, then Claude edits only the scene around it.")

For a plain shelf or box with known sizes, Claude can also write the script that builds the model. [Making 3D models with Claude or ChatGPT](/learn/can-chatgpt-make-3d-models) has a prompt to paste and the sizes we measured in the result.

## How do you set up a safe first test?

`execute_blender_code` runs any Python Claude writes inside your session, with your file permissions. The community README tells you to save your work before using it, and notes that its socket has no authentication, so anyone who can reach the port can run code in Blender. Treat every connector the same way until you know it.

1. **Work on a copy.** Duplicate the scene file as `scene-test-01.blend` and close the master. Turn on **Save Versions** in Preferences so each save keeps a backup.
2. **Put the model in a plain folder.** Download the GLB with your browser or your own script into a folder such as `~/products/TABLE-OAK-01/`. Claude then only needs a file path, never your API key.
3. **Start the connector and list the scene.** Ask Claude to list every object before it changes anything. If the list does not match what you see in the Outliner, stop there.
4. **Keep one connector per session.** The community project warns to run only one instance of its server. Mixing two Blender connectors in one chat makes it hard to know which add-on received a call.

On the community connector, setting `BLENDER_MCP_SAFE_MODE=1` makes it check scripts before they run and block file, network and process access. Turn it off only for a step that needs it, such as an import from a folder.

## What happens when the GLB lands in Blender?

We imported a public Easy Render model, an oak dining table, into Blender 5.2.3 LTS with **File → Import → glTF 2.0**. It arrived as an empty called `world` holding one mesh called `geometry_0`, with 11,890 triangles, one material and one 2048 × 2048 texture.

glTF defines +Y as up, as the [Khronos glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units) states, and Blender works with Z up. The importer handled the conversion: the table stood upright with no rotation to fix.

Rename the mesh before anything else. "The product" is ambiguous to an assistant once the scene holds a floor, a camera and lights, so give the mesh its SKU, here `TABLE-OAK-01`, and use that name in every instruction.

## What should the first instructions say?

Give Claude one operation per message and ask it to report what it changed. These are the instructions behind the render below, each run as Python in the open session, the same way `execute_blender_code` runs it.

1. "Import `~/products/TABLE-OAK-01/table.glb` and rename the mesh to `TABLE-OAK-01`. Do not apply, scale or edit it."
2. "Add a large floor plane at the product's lowest point, with a matte grey material, roughness 0.6."
3. "Add an empty at the centre of the product, half way up. Add a camera 35 degrees round from the front, slightly above, with a 50 mm lens and a Track To constraint on the empty."
4. "Add an area light high on the front left as the key and a weaker, larger one on the right as fill, both aimed at the empty."
5. "Render with Cycles at 1280 × 720, 96 samples, denoising on, Standard view transform, to `~/products/TABLE-OAK-01/still-01.png`."

![Blender render of an oak dining table model on a grey floor, seen from a three-quarter angle above, lit from the front left](/blog/figures/blender-mcp-product-workflow/table-staged-render.webp "Real Easy Render GLB of an oak table, rendered in Blender 5.2.3 LTS in Cycles. The floor, lights and camera were added by a Python script; the mesh and texture are as delivered.")

After each step, look before you continue. Ask for a viewport screenshot, or read the Outliner yourself, and compare the object list with what you expected. A step that adds three objects when you asked for one is a reason to undo, not to carry on.

The light and the 96 samples are a starting point. To choose them yourself, [render the product in Blender by hand](/learn/3d-product-rendering) with one light and check the shadow at full size.

## What should Claude never change?

The product file is the approved result, so the scene work must leave it alone. Put the rule in the first message, and check it at the end against numbers you wrote down at import.

| Check          | How to read it                                  | What it should show                 |
| -------------- | ----------------------------------------------- | ----------------------------------- |
| Triangle count | Statistics overlay, or ask Claude to count them | The same as at import (11,890 here) |
| Materials      | Material Properties of the product mesh         | The same names and one texture      |
| Modifiers      | Modifier Properties                             | None added to the product           |
| Object name    | Outliner                                        | Still the SKU                       |
| Master file    | File browser                                    | Unchanged date, never opened        |

If you want a different finish on the product, change it where the model was made and re-download it. In Blender, change the floor, the light or the camera, which is what a staging scene is for.

## What goes wrong, and how do you fix it?

| Symptom                                       | Likely cause                                     | Fix                                                    |
| --------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------ |
| Claude cannot reach Blender                   | Add-on not started, or the app was not restarted | Start the server from the add-on, then reopen Claude   |
| The first command fails, the next works       | A connection that is still opening               | Repeat the first read; the community README notes this |
| Claude edits the floor instead of the product | The request said "the product", not a name       | Rename the mesh to its SKU and use that name           |
| The product sinks into the floor              | Floor placed at the origin, not the lowest point | Ask for the floor at the product's lowest point        |
| The render is black or blown out              | Light power set for a different scene size       | Ask for lights relative to the product's bounding box  |
| Import from a folder is refused               | Safe mode blocks file access                     | Allow that step only, then turn safe mode back on      |
| Two connectors answer in one chat             | Both add-ons enabled                             | Keep one Blender connector per session                 |

## How do you know it is worth it?

Measure the scene work separately from the model. Count the messages to an accepted still, the undo steps, and how many stills match your shot list on the first render. If a new product needs as many messages as the first one did, write the instructions down as a fixed script instead.

The staging also pays off when the same model goes elsewhere. A clean GLB export from the staged file is covered in [how to export GLB from Blender](/learn/blender-export-glb), and [the 3D file formats guide](/learn/3d-file-formats) helps you choose between GLB, OBJ and FBX for the next tool, and [OBJ vs FBX](/learn/obj-vs-fbx) covers what each handoff file carries.

If you would rather run the model step inside an automation, [the n8n AI agent with MCP](/learn/n8n-ai-agent-3d-mcp) puts the approval gate in a workflow, and [automating a 3D product catalog in n8n](/learn/n8n-batch-3d-catalog) runs it for a whole range. To decide how the model should be made in the first place, start with [how to make a 3D model](/learn/how-to-make-a-3d-model).

## FAQ

### Which MCP makes the product model?

In this workflow the model comes from a product photo, through its own service, and the Blender connector only edits the scene around it. The community connector can also call outside 3D generators with their own keys and terms. Check which tool Claude is about to call before you approve anything that spends credits or uploads a photo.

### Can I try it with a GLB I already have?

Yes. Import a known GLB into a copy of a scene with the glTF importer, note its triangle count and material names, then ask Claude to list the scene objects. If Claude reports the same object and the same numbers, it is targeting the right model and you can move on to placement.

### Does Blender need my API key?

No. Download the model to a local folder with your browser or your own script, and give Claude only the file path. The code Claude runs inside Blender should never contain a key, because that code is visible in the chat and the connector can run it with your file permissions.

### Should the first run edit my master scene?

No. Duplicate the scene file, close the master and work on the copy with saved versions turned on. Give Claude one named product and one operation at a time, check the object list and a screenshot after each step, and save the accepted result under a new name.
