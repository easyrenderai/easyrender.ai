---

group: "chatgpt-3d-model"
topic: making
title: "Can ChatGPT make 3D models? What works today"
description: "Yes, by three routes: code, a reference picture or a connected 3D tool. What ChatGPT, Claude and Gemini can do today, plus a prompt to paste."
date: 2027-01-05
updated: 2027-01-05
author: Jorge Rodríguez
authorType: person
keyword: "can chatgpt make 3d models"
cta: "Your product already exists, so skip the script: upload one photo of it and look at the nine free views."
---

Yes, ChatGPT can make 3D models by three routes: writing code that builds the shape, drawing a reference picture for an image-to-3D tool, or calling a 3D tool you connect. Code suits simple objects with known sizes. For a product that already exists, start from a photo.

![Illustration of a wooden spinning top standing on its tip, one half in turned maple and the other half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/chatgpt-3d-model/hero.webp "Illustration, not an Easy Render result: a wooden spinning top, half finished and half 3D mesh.")

## Can ChatGPT make a 3D model you can open elsewhere?

It can, but the route decides what you receive. Code gives you a script, and the 3D file appears only when a program runs it. A drawing is a flat picture that another tool has to turn into a model, while a connected tool returns the model itself.

Two questions pick the route:

- **Can you describe it with cylinders, boxes and sizes?** Ask for code.
- **Does it exist, and can you photograph it?** Use a connected tool, or upload the photo to an image-to-3D tool yourself.

If both answers are no, the object is still an idea. That is what the drawing is for. If you have already drawn it by hand, see [how to scan a drawing and take it to 3D](/learn/sketch-to-3d-model).

![One request to an assistant splits into three routes: code that a program runs to make a 3D file, a reference picture that an image-to-3D tool turns into a model, and a connected 3D tool that returns the model](diagram:assistant-3d-routes "Diagram, not a screenshot: the same request, and what you hold at the end of each route.")

Whichever you choose, use one test for success. The file opens in a viewer outside the chat, it turns, and its triangle count is above zero. A picture of a stool passes none of those.

## What can ChatGPT, Claude and Gemini do today?

This table comes from each company's own pages, read on 26 December 2026. "Not found" means those pages don't mention it, not that it is impossible. Plans and exports change often, so open the linked page before you pay for one.

|                             | ChatGPT                                                                                                                                                               | Claude                                                                                                                                                                | Gemini                                                                                                                                                                                                                                                                                                            |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3D you can turn on screen   | Yes, in Space (Plus, Pro, Business, Enterprise), whose pages can hold [a 3D model you can explore](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) | Yes, in 3D Builds. It also makes [HTML and React pages](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude), which can hold a 3D scene | Yes, [interactive models in the chat](https://workspaceupdates.googleblog.com/2026/08/generate-interactive-simulations-and-models-in-the-Gemini-app.html)                                                                                                                                                         |
| Built-in 3D file export     | Not found                                                                                                                                                             | [3D Builds](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds), in beta on Pro, Max and Ultra: STL, 3MF and STEP                      | Not confirmed today. In February 2026 Google said [Deep Think](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/) could turn a sketch into a file for 3D printing; its [current model page](https://support.google.com/gemini/answer/18648722) doesn't list Deep Think |
| Reference pictures          | Yes, [on all plans](https://help.openai.com/en/articles/11084440-images-in-chatgpt)                                                                                   | Not found                                                                                                                                                             | Yes, [up to four per prompt](https://support.google.com/gemini/answer/14286560), or ten with AI Pro or Ultra                                                                                                                                                                                                      |
| Ready-made 3D tools         | Plugins, such as [Meshy 3D](https://chatgpt.com/plugins/meshy), with a Meshy account                                                                                  | Connectors, such as [Blender's](https://claude.com/marketplace/plugins/blender), which needs an add-on in Blender                                                     | Not found in Google's [list of connected apps](https://support.google.com/gemini/table/17434654)                                                                                                                                                                                                                  |
| Your own tool, added by URL | [Business and Enterprise/Edu](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), on the web                                      | [All plans](https://support.claude.com/en/articles/11175166), with one custom connector on Free                                                                       | [Personal accounts](https://support.google.com/gemini/answer/17209137), 18 or over, in the US, in English, with History on                                                                                                                                                                                        |

We haven't run the three side by side, so this guide doesn't rank them. The table tells you which doors are open on your plan. The next section works with any assistant that writes code.

## How do you get a 3D file from code?

You need two programs: the assistant, which writes the script, and Blender, which runs it. Blender is [free and open source](https://github.com/blender/blender), and you install it from [blender.org](https://www.blender.org/download/). The assistant never touches your computer here, because you copy its script into a file and run it yourself.

1. **Pick an object made of simple shapes.** A stool, a shelf, a box or a plain pot works. An upholstered armchair doesn't, because nobody can describe its folds in numbers.
2. **Ask with sizes, units and a floor.** Paste this and change the object: `Write a Blender 5.2 Python script that builds a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards. Use metres. One oak material. Put the lowest point exactly at Z = 0. Export a GLB to the path given after "--". Print triangle count, bounding box, lowest point and file size.`
3. **Read the script before you run it.** It should create shapes and write one file. If it downloads something, deletes folders or asks for a key, don't run it. Ours ran to 265 lines, so if you can't follow yours, ask the assistant to explain each line that reads, writes or downloads anything.
4. **Save it as plain text.** Make an empty folder and save the script there as `stool.py`. In TextEdit on a Mac, choose **Format > Make Plain Text** first.
5. **Open a terminal in that folder.** Open Terminal on a Mac or PowerShell on Windows, type `cd` and a space, drag the folder onto the window and press Enter.
6. **Run it.** On a Mac: `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
7. **Check five numbers:** triangles above zero, width and depth 0.320 m or slightly more because the legs can stick out (ours: 0.320 and 0.342), height 0.450 m, and lowest point 0. Then drag the GLB into [our free 3D viewer](/3d-viewer), which runs in your browser, turn it round and look underneath.
8. **Send back one correction at a time,** using one of the two messages below.

If the script stops with an error, send all of it, not a summary, with your exact Blender version. Those two things fixed ours, and you can word the message like this:

> The script stopped and made no file. I'm on Blender 5.2.3 LTS. Fix the cause, change nothing else and send me the whole script again. This is everything the terminal printed: (paste it here)

If it runs but a number is wrong, say what you expected and what you got. This one is a template, so put your own numbers in it:

> The lowest point is -0.0018 m and it should be 0. Cut the feet flat at Z = 0 and keep the top of the seat at 0.450 m. Change nothing else. Print the five numbers again.

After three rounds without passing the five checks, change route.

On Windows, start the command with `& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"` and keep the rest the same. Check that path against your own install. We only ran it on a Mac.

In the command, `--background` means no window opens, and `--factory-startup` ignores your saved startup scene, so the result doesn't depend on your setup.

### What if you don't have Blender?

First ask the assistant to run the code itself and give you the GLB. ChatGPT [can run Python](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt) and Claude [can create files](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude), but neither page mentions GLB and we haven't tested it. If no download appears, use a web page.

Three.js, a library that draws 3D in the browser, has [an exporter that writes GLB files](https://threejs.org/docs/pages/GLTFExporter.html). The page loads Three.js from the internet, so you need a connection.

1. **Ask for the page.** `Write one HTML page that uses Three.js to build a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards, lowest point at zero. Work in metres. Let me turn it with the mouse, and add a button that downloads it as a GLB with GLTFExporter, binary set to true.`
2. **Save the answer as plain text, named** `stool.html` and open it in your browser.
3. **Press the button** and open the GLB in a separate viewer.

This prompt worked first time for us in Chromium, also in one attempt and with the same model as the Blender test below. The stool turned, and the button downloaded a GLB of 0.320 × 0.342 × 0.450 m, with 4,128 triangles and 95,560 bytes.

On Claude Pro, Max or Ultra, 3D Builds needs no code from you, but it exports STL, 3MF or STEP, not GLB. Turn on file creation under **Settings > Capabilities**, ask for 3D Builds by name and give the sizes, then use **Share > Export**. Anthropic says a first design [usually takes several minutes](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds).

### Which kind of code should you ask for?

| Ask for            | You get                                                    | Use it for                                           | It fails when                                                                                                         |
| ------------------ | ---------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Blender Python     | GLB, FBX, OBJ or a Blender file                            | An object with a material that goes on a web page    | You don't have Blender, or the shape is organic                                                                       |
| An OpenSCAD script | A solid you change by editing numbers, saved as STL or OFF | Technical parts whose sizes will change              | You want product looks: [its own site](https://openscad.org/about.html) says it focuses on CAD, not the artistic side |
| A Three.js page    | A scene in the browser                                     | A quick demo, or a model without installing anything | You forget to ask for the export button                                                                               |

GLB is the format to ask for if the model is going on a web page, since it keeps shape and material in one file. [What a GLB file holds](/learn/glb-file) covers how to open and check one.

## What happened when we ran this prompt?

We gave the prompt from step 2, word for word, to Claude Opus 5.6 in Claude Code, and told it to answer in one go without running or looking up anything. It was one attempt, not ChatGPT or Gemini, so it doesn't compare assistants. We ran each script in Blender 5.2.3 LTS on a Mac.

Round 1 stopped with `RuntimeError: internal error setting the array` and made no file. The script read a list twice that can only be read once. We pasted the whole error and the Blender version, and round 2 replaced one line with two and passed all five checks.

| Check            | Asked for        | Round 1                        | Round 2                                    |
| ---------------- | ---------------- | ------------------------------ | ------------------------------------------ |
| File             | A GLB            | None, it stopped with an error | 105,088 bytes                              |
| Seat width       | 0.320 m          | No file                        | 0.320 m                                    |
| Depth, with legs | Not stated       | No file                        | 0.342 m                                    |
| Height           | 0.450 m          | No file                        | 0.450 m                                    |
| Lowest point     | 0                | No file                        | 0.000 m                                    |
| Triangles        | Not stated       | No file                        | 2,864                                      |
| Material         | One oak material | No file                        | One, with a grain texture nobody asked for |

![Illustration of a round three-legged oak stool with splayed, tapered legs, rendered from the model the round 2 script made](/blog/illustrations/chatgpt-3d-model/stool.webp "Illustration, not an Easy Render result: the stool from round 2, built by a script and rendered in Blender.")

In this run every size we wrote came out exact, including the 30 mm seat, and changing one takes a single number. The surface is another matter. The script drew its own wood grain, so the model looks like oak in general and not like your stool, with its own knots, wear and joints.

![Interactive 3D model of a round three-legged oak stool made by a Python script](/blog/models/chatgpt-stool.glb "Made with code, not with Easy Render: the round 2 stool, 2,864 triangles and one texture drawn by the script. Drag to turn it and look underneath.")

### Why does the prompt mention the floor?

An earlier, simpler script, also written by Claude, left the legs 1.8 mm under the floor. Each leg ended in a flat disc, and tilting the leg pushed the inner edge of that disc down. Lifting the whole stool fixed the floor but left it 2 mm too tall, so check the height again after any correction.

![Illustration of the end of a stool leg in two states, first with its inner edge below the floor line, then with that edge touching the floor](/blog/illustrations/chatgpt-3d-model/stool-foot.webp "Illustration, not an Easy Render result: a leg from the earlier script, 1.8 mm under the floor and then touching it, with the floor cut open to show the end.")

## When is a reference picture enough?

Use a drawn picture when the object is still an idea and you want to see it in 3D before anyone builds it. The picture is only the input. You still need an image-to-3D tool to turn it into a model.

1. **Ask for one whole object.** `One product photo of a round three-legged oak stool, three-quarter view from slightly above, the whole object in frame, plain light background, soft even light, no text.`
2. **Ask for the other sides by editing that picture.** `Show the same stool from the back. Keep the legs, the seat edge and the wood exactly the same.` Starting a new picture each time gives you a new stool each time.
3. **Compare the parts that carry the design.** Count the legs, then check handles, seams and thickness across the views.
4. **If the views disagree, keep only the best one.** Views that contradict each other tell the 3D tool to build two objects at once.
5. **Upload it to the 3D tool and look at every side of the preview** before you pay for the build.

Don't do this for a product you already sell. A drawn picture invents the details your customer will check, such as the stitching or the shape of a handle. Photograph the real one instead: [how to make a 3D model](/learn/how-to-make-a-3d-model) compares that with scanning and modelling by hand.

## How do you connect a 3D tool to ChatGPT or Claude?

A connected tool does the 3D work and hands the result back to the conversation. In ChatGPT, look under **Settings > Plugins**. In Claude, open the connectors page and choose **Add custom connector** for a tool that isn't listed.

1. **Connect one 3D tool, not three.** With several, you can't tell which one made the file or spent your credits.
2. **Give it the photo of the real product** and ask only for a preview: `Make a preview from this photo. Do not start a paid build. Show me every view and the cost.`
3. **Look at all the views.** Compare them with the product in front of you, starting with the back and the underside.
4. **Approve the cost yourself.** Some tools charge for each generation. Meshy's guide says [every generation spends Meshy credits](https://docs.meshy.ai/en/webapp/plugins/chatgpt/introduction), and that ChatGPT may ask you first. Its free plan allows [10 downloads a month, without textures](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan).
5. **Open the final file outside the chat.** That is the only proof that you have a model and not a description of one.

Easy Render is one option for this route. Its [MCP server](/mcp), the address an assistant connects to, takes a product photo and returns a free sheet of nine views, with a free account, no card. If your assistant can't upload the photo you attached, give it a public https link to the image.

Building the model is a separate step that costs {{renderCredits}} credits. Ask the assistant to send that number as `max_credits` when it builds, and the server refuses the build if it would cost more.

To add it in Claude, paste `https://easyrender.ai/api/mcp` as a custom connector. That works on every plan, though on Team and Enterprise an owner adds it.

In ChatGPT, use **Plugins > + > Add custom MCP server**. Its current help page lists only Business and Enterprise/Edu, so on another plan upload the photo on the website instead.

If your model is finished and you want help placing and lighting it, connect Blender instead. [Staging a product model with Blender MCP](/learn/blender-mcp-product-workflow) has the setup and the instructions to paste.

## Which route fits your object?

For a simple shape with exact sizes, use code. For a product you can photograph, use a connected tool or [turn the photo into a 3D model](/learn/how-to-make-a-3d-model-from-photos) on an image-to-3D site. Use a drawn picture only when there is nothing to photograph.

|                            | Code                               | Drawn picture, then 3D                    | Connected 3D tool                         |
| -------------------------- | ---------------------------------- | ----------------------------------------- | ----------------------------------------- |
| Sizes                      | The ones you write                 | Not in the picture, so you add them later | Not in the photo, so you add them later   |
| Likeness to a real product | Right sizes, invented surface      | Limited by a picture that was invented    | Starts from the real photo                |
| Changing it later          | Easy: edit a number and run again  | Edit the mesh, or start again             | Edit the mesh, or start again             |
| What you pay               | The assistant's plan and your time | The plan plus the 3D tool                 | The plan plus the 3D tool                 |
| Stop when                  | Three rounds fail the five checks  | The views show different objects          | The preview doesn't look like the product |

If you end up needing a 3D tool, choose it with your own hardest product, not with its gallery. [How to test AI 3D model generators](/learn/best-ai-3d-model-generators) gives you a fair way to compare them.

## What goes wrong, and how do you fix it?

| What you see                                               | Why                                                                           | What to do                                                                             |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| You asked for a 3D model and got a picture                 | "3D model" was read as a drawing style                                        | Name the file and the program: "a Blender script that exports a GLB"                   |
| The script stops with an error and there is no file        | A mistake in the code, as in our round 1, or code for another Blender version | Paste the whole error and your exact Blender version                                   |
| The object is 450 metres tall                              | Millimetres were typed as metres                                              | Write "use metres" and have the script print the size                                  |
| The legs sink into the floor                               | Tilted legs dip at the edge, 1.8 mm in our earlier script                     | Ask for feet cut flat at the floor, and check the height again                         |
| It looks right in front and broken behind                  | Faces are missing or point inwards                                            | Look from behind and below, then ask it to close the shape and recalculate the normals |
| The colour disappears after export                         | The format holds only the shape, as STL does                                  | Export a GLB for the web. In Claude's 3D Builds, 3MF keeps the colours                 |
| Front, side and back drawings show different objects       | Each picture was made from nothing                                            | Edit the first picture instead of asking for a new one                                 |
| The assistant says the file is ready, but there is no link | It described the result, or couldn't write the file where it runs             | Ask for the download. If none comes, run the script yourself                           |

## FAQ

### Can ChatGPT export an STL or GLB file?

We found no built-in STL or GLB export in the OpenAI help pages we read on 26 December 2026. The documented route is a plugin: Meshy 3D lists both formats and needs a Meshy account. Without one, ask for a script and run it yourself; ChatGPT may run it for you, but we haven't tested that.

### Can Claude make 3D models?

Yes, Claude writes scripts like the one in this guide, and its 3D Builds feature designs objects in the chat. That feature is in beta on Pro, Max and Ultra, and exports STL, 3MF and STEP. We haven't tested 3D Builds, so the numbers here come only from the scripts.

### Can Gemini make 3D models?

Yes, on screen: Google says the Gemini app generates interactive models, such as a DNA structure you can rotate and zoom. In February 2026 it also said Deep Think could turn a sketch into a file for 3D printing, but its current model page doesn't list Deep Think. For a GLB, ask for a script and run it yourself.

### Is code-made 3D good enough for a product page?

It can be for plain geometric items, such as a shelf or a box, where the sizes matter most. It isn't for anything a customer judges by its surface, because the code invents that part. Our script drew an oak grain, but not the grain of any real stool, so start from a photo if the look sells the product.

### Can ChatGPT turn a photo into a 3D model?

Yes, if you connect a tool that does it. The Meshy plugin, for example, accepts an attached image. Without a connected tool, you can ask for code that copies the shape in your photo, but that rebuilds it from simple forms and leaves out the real surface.
