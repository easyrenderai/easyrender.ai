// The images a guide may show, with their real pixel size. next/image needs width and height to
// reserve the space before the file loads, and a guide must never pass off a picture as easyrender
// output when it is not (decisiones/claims.md). So the list is closed: a path that is not here is
// rendered as plain text, which makes it obvious in review, and a test fails.
//
// Where they come from: public/showcase (see lib/showcase.ts), the input photos of the demo renders
// and the angle sheets the easyrender harness drew from them, unretouched; public/blog/figures/
// {guide}, made for one guide: crops of those assets, a texture copied byte for byte out of a
// showcase GLB, Blender renders of an unchanged showcase GLB (the comment above each entry says
// how it was made), and screenshots; public/blog/illustrations, the drawn heroes (see
// ILLUSTRATION_DIR). A crop's or render's caption says what it shows.
//
// The tests: media.test.ts checks every entry against the file on disk (it exists, at this size,
// under 300 KB) and that no file in those folders goes unlisted; guide-coverage.test.ts keeps every
// picture to one guide (SOURCES says what each figure is made from); guide-rules.test.ts checks
// the hero illustrations.

export type BlogImage = { width: number; height: number };

/** Match BlogPostView / CompareView: page gutters, TOC and its gap, then the media grid gap. */
export function blogImageLayout(nativeWidth: number, isGrid: boolean) {
  // Large artwork keeps filling the column. Smaller sources get two source pixels per CSS pixel.
  const maxWidth = nativeWidth < 1440 ? nativeWidth / 2 : undefined;
  const slot = (width: string) => (maxWidth ? `min(${maxWidth}px, ${width})` : width);
  const sizes = isGrid
    ? [
        `(min-width: 1280px) ${slot('376px')}`,
        `(min-width: 1152px) ${slot('392px')}`,
        `(min-width: 1024px) ${slot('calc(50vw - 184px)')}`,
        `(min-width: 640px) ${slot('calc(50vw - 32px)')}`,
        slot('calc(50vw - 22px)'),
      ]
    : [
        `(min-width: 1280px) ${slot('768px')}`,
        `(min-width: 1152px) ${slot('800px')}`,
        `(min-width: 1024px) ${slot('calc(100vw - 352px)')}`,
        `(min-width: 640px) ${slot('calc(100vw - 48px)')}`,
        slot('calc(100vw - 32px)'),
      ];
  return { maxWidth, sizes: sizes.join(', ') };
}

export const BLOG_IMAGES: Record<string, BlogImage> = {
  // Used by the comparison pages only; no guide shows the armchair (guide-coverage.test.ts).
  '/showcase/armchair.jpg': { width: 2048, height: 2048 },
  '/showcase/armchair-angles.jpg': { width: 1200, height: 1200 },
  // The dining table example: its catalogue photo and the angle sheet Easy Render drew from it.
  '/showcase/table.jpg': { width: 1000, height: 1000 },
  '/showcase/table-angles.png': { width: 2048, height: 2048 },
  '/showcase/vase.jpg': { width: 720, height: 720 },
  '/showcase/swivel-chair.jpg': { width: 720, height: 720 },
  '/showcase/bedside-table.jpg': { width: 720, height: 720 },
  '/showcase/vase-angles.jpg': { width: 1200, height: 1200 },
  // /showcase/bedside-table.glb in Blender 5.2.3 LTS, straight front and front three-quarter, same
  // light, mesh and texture unchanged.
  '/blog/figures/product-photography-for-ecommerce/bedside-front.webp': { width: 800, height: 800 },
  '/blog/figures/product-photography-for-ecommerce/bedside-three-quarter.webp': {
    width: 800,
    height: 800,
  },
  // The base colour texture inside /showcase/clay-vase.glb, copied out of the file unchanged.
  '/blog/figures/glb-file/clay-vase-texture.webp': { width: 1024, height: 1024 },
  // The angle sheet and model still of the vase sample, side by side; no source photo panel.
  '/blog/figures/n8n-product-pages-images-3d/angles-and-model.jpg': { width: 800, height: 400 },
  '/blog/figures/n8n-product-pages-images-3d/workflow-en.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-product-pages-images-3d/workflow-es.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-product-pages-images-3d/workflow-de.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-product-pages-images-3d/workflow-fr.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-product-pages-images-3d/workflow-it.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-product-pages-images-3d/workflow-pt.webp': { width: 1280, height: 720 },
  '/blog/figures/augmented-reality-furniture/desktop-en.webp': { width: 1000, height: 588 },
  '/blog/figures/augmented-reality-furniture/desktop-es.webp': { width: 1000, height: 588 },
  '/blog/figures/augmented-reality-furniture/phone-en.webp': { width: 780, height: 990 },
  '/blog/figures/augmented-reality-furniture/phone-es.webp': { width: 780, height: 990 },
  '/blog/figures/augmented-reality-furniture/desktop-de.webp': { width: 1000, height: 588 },
  '/blog/figures/augmented-reality-furniture/phone-de.webp': { width: 780, height: 990 },
  '/blog/figures/augmented-reality-furniture/desktop-it.webp': { width: 1000, height: 588 },
  '/blog/figures/augmented-reality-furniture/phone-it.webp': { width: 780, height: 990 },
  // A crop of /showcase/coffee-table.jpg: the rim of the top and the tops of the supports.
  '/blog/figures/furniture-photography/table-source.jpg': { width: 576, height: 288 },
  '/blog/figures/shopify-3d-models/chair-inspection.webp': { width: 960, height: 720 },
  // /showcase/swivel-chair.glb in Blender 5.2.3, rear three-quarter, mesh and texture unchanged.
  '/blog/figures/product-photography-angles/swivel-chair-rear-quarter.webp': {
    width: 600,
    height: 600,
  },
  '/blog/figures/3d-file-formats/blender-reopen.jpg': { width: 640, height: 480 },
  // /showcase/clay-vase.jpg on the left; /showcase/clay-vase.glb rendered in Blender 5.2.3 LTS
  // (Cycles, three-quarter camera) on the right. Mesh and texture untouched.
  '/blog/figures/3d-modeling-cost/clay-vase-source-and-review.webp': { width: 1280, height: 468 },
  '/blog/figures/white-background-product-photography/vase-edge.jpg': { width: 435, height: 474 },
  '/blog/figures/blender-export-glb/base-color-test.webp': { width: 1608, height: 600 },
  '/blog/figures/glb-vs-gltf/vase-gltf-render.jpg': { width: 640, height: 480 },
  '/blog/figures/furniture-model-from-photo/coffee-table-photo-model.jpg': {
    width: 1280,
    height: 545,
  },
  '/blog/figures/compress-glb/coffee-baseline-quarter.jpg': { width: 640, height: 480 },
  '/blog/figures/compress-glb/coffee-decimated-quarter.jpg': { width: 640, height: 480 },
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-de.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-en.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-es.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-fr.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-it.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-image-to-3d-workflow/polling-diagram-pt.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-en.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-es.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-pt.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-fr.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-de.webp': { width: 1280, height: 720 },
  '/blog/figures/n8n-ai-agent-3d-mcp/agent-it.webp': { width: 1280, height: 720 },

  '/blog/figures/product-photography-lighting/matte-setup.webp': { width: 1216, height: 510 },
  '/blog/figures/product-photography-lighting/gloss-setup.webp': { width: 1216, height: 510 },
  '/blog/figures/product-photography-lighting/texture-setup.webp': { width: 1216, height: 510 },

  '/blog/figures/woocommerce-3d-models/storefront-test.webp': { width: 800, height: 584 },
  // An Easy Render bedside table converted to OBJ and FBX by services/model-export, each reopened
  // from its own empty folder in Blender 5.2.3 and rendered with the same camera and light.
  '/blog/figures/obj-vs-fbx/reopen-pair.webp': { width: 1296, height: 600 },

  // /showcase/table.glb imported into Blender 5.2.3 LTS and rendered in Cycles in a scene set up by
  // a Python script (floor, two area lights, three-quarter camera). Mesh and texture untouched.
  '/blog/figures/blender-mcp-product-workflow/table-staged-render.webp': {
    width: 1280,
    height: 720,
  },
  // Renders made for one guide each in Blender 5.2.3 LTS from a Python script: the showcase GLB
  // imported unchanged and moved as a whole to stand on a shadow-catching floor, area or sun
  // lights, Cycles with denoising, composited on flat grey. Mesh, texture and colour untouched.
  //
  // /showcase/table.glb exported as GLB twice with the same default settings, the second time with
  // Decimate Collapse 0.5 (11,890 and 5,944 triangles counted in the reopened files), each export
  // reopened and rendered from the side with the same camera and light.
  '/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp': { width: 960, height: 540 },
  '/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp': { width: 960, height: 540 },
  // /showcase/clay-vase.glb from the front and from behind, same light.
  '/blog/figures/best-ai-3d-model-generators/clay-vase-front-back.webp': {
    width: 1288,
    height: 800,
  },
  // /showcase/swivel-chair.glb from the front, three-quarter, side and back.
  '/blog/figures/furniture-product-page-best-practices/swivel-chair-gallery.webp': {
    width: 1208,
    height: 1208,
  },
  // /showcase/coffee-table.glb, one sun light, same camera: a copy raised 6 cm on the left, the
  // lowest point at zero on the right.
  '/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp': {
    width: 1600,
    height: 600,
  },
  // /showcase/bedside-table.glb, three-quarter view, upright on the floor plane at zero.
  '/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp': {
    width: 1200,
    height: 800,
  },
  // Blender's own 3D view of a front drawing used as a reference image, with the first boxes of the
  // table over it (Depth: Front, Opacity 0.35). Drawn off screen by tracing_view.py.
  '/blog/figures/sketch-to-3d-model/tracing-view.webp': { width: 1600, height: 1000 },
  // A simulated still frame, not a scan: the points that fall on the side table of the sketch guide at
  // the densities of Luetzenburg et al., 2021, for 25 and 250 cm (points2.py, then density_plate.py).
  '/blog/figures/lidar-vs-photo/point-density.webp': { width: 1600, height: 1040 },
  // /showcase/clay-vase.glb from four three-quarter angles, 90 degrees apart.
  '/blog/figures/3d-models-for-ecommerce/clay-vase-model-views.webp': { width: 1618, height: 520 },
  // An A4 line sheet page and the first columns of its spreadsheet, both made from the same invented
  // rows as /blog/files/line-sheet-template-{locale}.xlsx, one file per language. The four photos on
  // them are Blender 5.2.3 LTS renders of /showcase/coffee-table.glb, table.glb (metalness set to
  // 0), clay-vase.glb and swivel-chair.glb, same camera height and light, mesh and texture unchanged.
  '/blog/figures/line-sheet/sample-page-en.webp': { width: 1588, height: 2246 },
  '/blog/figures/line-sheet/template-rows-en.webp': { width: 2056, height: 1056 },
  '/blog/figures/line-sheet/sample-page-es.webp': { width: 1588, height: 2246 },
  '/blog/figures/line-sheet/template-rows-es.webp': { width: 2056, height: 1056 },
  '/blog/figures/line-sheet/sample-page-de.webp': { width: 1588, height: 2246 },
  '/blog/figures/line-sheet/template-rows-de.webp': { width: 2056, height: 1056 },
  '/blog/figures/line-sheet/sample-page-fr.webp': { width: 1588, height: 2246 },
  '/blog/figures/line-sheet/template-rows-fr.webp': { width: 2056, height: 1056 },
  '/blog/figures/line-sheet/sample-page-it.webp': { width: 1588, height: 2246 },
  '/blog/figures/line-sheet/template-rows-it.webp': { width: 2056, height: 1056 },
  '/blog/figures/line-sheet/sample-page-pt.webp': { width: 1588, height: 2246 },
  '/blog/figures/line-sheet/template-rows-pt.webp': { width: 2056, height: 1056 },
  // /showcase/coffee-table.glb at its own proportions, 45 cm wide, next to a modelled 52 x 52 x 18 cm
  // carton, in Blender 5.2.3 LTS.
  '/blog/figures/line-sheet/assembled-and-packed.webp': { width: 1600, height: 900 },

  // Drawn illustrations, see ILLUSTRATION_DIR below.
  '/blog/illustrations/product-photography-lighting/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/woocommerce-3d-models/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/furniture-photography/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/shopify-3d-models/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/product-photography-angles/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/3d-file-formats/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/3d-modeling-cost/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/white-background-product-photography/hero.webp': {
    width: 1280,
    height: 720,
  },
  '/blog/illustrations/blender-export-glb/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/glb-vs-gltf/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/furniture-model-from-photo/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/compress-glb/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/n8n-image-to-3d-workflow/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/n8n-ai-agent-3d-mcp/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/n8n-product-pages-images-3d/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/how-to-make-a-3d-model-from-photos/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/product-photography-for-ecommerce/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/3d-models-for-ecommerce/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/sell-vintage-furniture-online/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/sell-vintage-furniture-online/courier-prep.webp': {
    width: 1500,
    height: 1008,
  },
  '/blog/illustrations/glb-file/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/how-to-make-a-3d-model/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/augmented-reality-furniture/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/usdz-file/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/furniture-product-page-best-practices/hero.webp': {
    width: 1280,
    height: 720,
  },
  '/blog/illustrations/3d-furniture-models-home-staging/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/import-furniture-models-into-sketchup/hero.webp': {
    width: 1280,
    height: 720,
  },
  '/blog/illustrations/sketchfab/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/glb-vs-usdz/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/obj-vs-fbx/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/n8n-batch-3d-catalog/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/blender-mcp-product-workflow/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/jewelry-photography/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/ai-product-photography/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/shoe-photography/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/low-poly-vs-high-poly/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/best-ai-3d-model-generators/hero.webp': { width: 1280, height: 720 },
  // A basket modelled and rendered in Blender 5.2.3 LTS, every rod a mesh.
  '/blog/illustrations/line-sheet/hero.webp': { width: 1920, height: 1080 },
  // A counter bell modelled and rendered in Blender 5.2.3 LTS, every part a lathe mesh.
  '/blog/illustrations/shopify-mcp/hero.webp': { width: 1920, height: 1080 },
  // A spinning top modelled and rendered in Blender 5.2.3 LTS, one lathe mesh.
  '/blog/illustrations/chatgpt-3d-model/hero.webp': { width: 1920, height: 1080 },
  // Blender renders of GLBs that scripts made, unaltered: prompt-blender.glb whole, then the leg end
  // of stool.glb and stool_v2.glb with the floor cut open (docs/blog/drafts/evidence/chatgpt-3d-model).
  '/blog/illustrations/chatgpt-3d-model/stool.webp': { width: 1600, height: 1200 },
  '/blog/illustrations/chatgpt-3d-model/stool-foot.webp': { width: 1600, height: 900 },
  // An oak tabletop frame built and rendered in Blender 5.2.3 LTS, the same object as oak-frame.glb.
  '/blog/illustrations/embed-3d-model/hero.webp': { width: 1280, height: 720 },
  // Real screenshots of size-no.html and size-yes.html in the evidence folder.
  '/blog/illustrations/embed-3d-model/no-size.webp': { width: 1600, height: 1067 },
  '/blog/illustrations/embed-3d-model/with-size.webp': { width: 1600, height: 1067 },
  // A beech tabletop easel with a blank card, built and rendered in Blender 5.2.3 LTS (easel.py).
  '/blog/illustrations/ar-qr-code/hero.webp': { width: 1280, height: 720 },
  // Real test images from docs/blog/drafts/evidence/ar-qr-code/test.py.
  '/blog/illustrations/ar-qr-code/margin-none.webp': { width: 1200, height: 1200 },
  '/blog/illustrations/ar-qr-code/margin-four.webp': { width: 1200, height: 1200 },
  '/blog/illustrations/ar-qr-code/curve-half.webp': { width: 1200, height: 1200 },
  '/blog/illustrations/ar-qr-code/curve-full.webp': { width: 1200, height: 1200 },
  '/blog/illustrations/augmented-reality-in-retail/hero.webp': { width: 1280, height: 720 },
  // /showcase/swivel-chair.glb in Blender 5.2.3, from above at 60 degrees, mesh and texture unchanged.
  '/blog/illustrations/augmented-reality-in-retail/chair-above.webp': { width: 1280, height: 960 },
  // A walnut wardrobe modelled and rendered in Blender 5.2.3 LTS (wardrobe.py).
  '/blog/illustrations/furniture-store-seo/hero.webp': { width: 1280, height: 720 },
  // /showcase/table.glb in Blender 5.2.3 LTS, from above at 55 degrees, mesh and texture unchanged:
  // one render cut to 16:9, 4:3 and 1:1 (table_above.py, then ratios.py).
  '/blog/illustrations/furniture-store-seo/image-ratios.webp': { width: 1920, height: 586 },
  // An ash rocking chair modelled and rendered in Blender 5.2.3 LTS (rocking_chair.py).
  '/blog/illustrations/sketch-to-3d-model/hero.webp': { width: 1280, height: 720 },
  // Line art of a modelled side table, not hand sketches: drawing_views.py and drawing_ready.py.
  '/blog/illustrations/sketch-to-3d-model/drawing-views.webp': { width: 1600, height: 860 },
  '/blog/illustrations/sketch-to-3d-model/drawing-ready.webp': { width: 1600, height: 900 },
  // A stone garden lantern modelled and rendered in Blender 5.2.3 LTS (stone_lantern.py).
  '/blog/illustrations/lidar-vs-photo/hero.webp': { width: 1280, height: 720 },
  // A six-piece burr puzzle modelled and rendered in Blender 5.2.3 LTS (burr_puzzle.py); its bars fit
  // without overlaps and come apart (burr_check.py).
  '/blog/illustrations/obj-file/hero.webp': { width: 1280, height: 720 },
  // /showcase/coffee-table.glb exported to OBJ and opened in Blender 5.2.3 LTS with all its files,
  // without the MTL and without the picture: same camera and light (three_states.py, join.py).
  '/blog/illustrations/obj-file/three-states.webp': { width: 1800, height: 672 },

  // Headphones modelled in Blender for this guide and rendered with its own steps: the same model,
  // camera and materials in all of them (docs/blog/drafts/evidence/3d-product-rendering).
  '/blog/illustrations/3d-product-rendering/hero.webp': { width: 1280, height: 720 },
  '/blog/illustrations/3d-product-rendering/two-lights.webp': { width: 1600, height: 800 },
  '/blog/illustrations/3d-product-rendering/white-background.webp': { width: 1800, height: 600 },
  '/blog/illustrations/3d-product-rendering/shadow-samples.webp': { width: 1800, height: 600 },

  // Bellows camera modelled in Blender for this guide (docs/blog/drafts/evidence/product-photography-cost).
  // Its worksheet is /blog/files/product-photo-cost-worksheet-{locale}.xlsx, one file per language.
  '/blog/illustrations/product-photography-cost/hero.webp': { width: 1280, height: 720 },

  // Leather luggage tag modelled in Blender for this guide (docs/blog/drafts/evidence/label-ai-product-images).
  '/blog/illustrations/label-ai-product-images/hero.webp': { width: 1280, height: 720 },

  // Style A2 heroes for the compare review pages. Same 16:9 1280x720 WebP convention
  // as the guides; they live under /compare/illustrations so they are not mixed
  // with blog heroes. Registered here so Markdown can render them.
  '/compare/illustrations/3d-modeler-vs-ai/hero.webp': { width: 1280, height: 720 },
  '/compare/illustrations/360-vs-3d/hero.webp': { width: 1280, height: 720 },
  '/compare/illustrations/photogrammetry-software/hero.webp': { width: 1280, height: 720 },
  '/compare/illustrations/meshy/hero.webp': { width: 1280, height: 720 },
  '/compare/illustrations/tripo/hero.webp': { width: 1280, height: 720 },
  '/compare/illustrations/meshy-vs-tripo/hero.webp': { width: 1280, height: 720 },
  '/compare/figures/meshy-vs-tripo/same-photo.jpg': { width: 1280, height: 545 },
  // Unedited screenshots of downloaded competitor GLBs in an external viewer.
  '/benchmarks/2026-11-15/meshy-viewer.jpg': { width: 1512, height: 750 },
  '/benchmarks/2026-11-15/tripo-viewer.jpg': { width: 1512, height: 750 },
};

// Illustrations in the house style, Style A2: a dark, technical 3D render of one object, half in
// its real material and half in matte grey clay with a fine white wireframe mesh, white rim light,
// charcoal-to-black radial gradient background, dark glossy floor with a contact shadow, and a
// single accent colour from the real material. 16:9, 1280x720 WebP. A different object in every
// guide, never the home demo objects (the armchair). Generated with an image model on request
// (prompt in the post's brief, docs/blog/PIPELINE.md) and never a product result: no text, no UI,
// no logos, no numbers or measurements. Every
// guide opens with one directly under its first paragraph, at least 1200 pixels wide, and it is
// also the guide's BlogPosting and Open Graph image (schemaImage below). Its caption says it is
// an illustration, so it cannot be mistaken for easyrender output. content.test.ts checks all of
// it, and that no illustration appears in two guides.
export const ILLUSTRATION_DIR = '/blog/illustrations/';

export const isIllustration = (src: string): boolean => src.startsWith(ILLUSTRATION_DIR);

// Diagrams drawn for the guides, as React components (components/blog/diagrams). They are
// rendered on the server as inline HTML and SVG on the site's colour tokens, so they read
// without JavaScript and follow the light or dark scheme. Written `![alt](diagram:name "caption")`.
// The size is the box the diagram is drawn for, kept only so a diagram parses like an image.
export const DIAGRAM_PREFIX = 'diagram:';

export const BLOG_DIAGRAMS: readonly string[] = [
  'photo-vs-photogrammetry',
  'image-to-3d-pipeline',
  'window-light-setup',
  'camera-height',
  'lens-distance',
  'store-files',
  'sideboard-photo-pick',
  'vintage-shot-list',
  'listing-title',
  'glb-anatomy',
  'method-decision-tree',
  'photogrammetry-rings',
  'blockout-side-table',
  'usdz-anatomy',
  'quick-look-path',
  'furniture-page-layout',
  'finish-variant-sync',
  'staging-placement-flow',
  'sketchup-import-routes',
  'component-insertion-point',
  'hosted-vs-self-hosted',
  'glb-usdz-pairing',
  'obj-fbx-packages',
  'catalog-row-states',
  'blender-mcp-handoff',
  'jewelry-light-setup',
  'jewelry-focus-stack',
  'ai-edit-risk',
  'ai-review-loop',
  'shoe-camera-positions',
  'shoe-camera-height',
  'geometry-or-texture',
  'silhouette-segments',
  'generator-fair-test',
  'line-sheet-anatomy',
  'delivery-terms-handover',
  'shopify-mcp-steps',
  'shopify-draft-vs-active',
  'assistant-3d-routes',
  'embed-request-order',
  'qr-print-anatomy',
  'qr-link-path',
  'retail-ar-types',
  'ar-pilot-loop',
  'furniture-url-map',
  'filter-url-count',
  'sketch-route',
  'scan-photos-or-one-photo',
  'obj-links',
  'light-setup',
  'photo-order-cost',
  'price-tiers',
  'ai-label-decision',
  'metadata-export-path',
  'visible-label-example',
];
const DIAGRAM_SIZE: BlogImage = { width: 720, height: 405 };

// The 3D models a guide may embed, from the same closed source: the GLBs in public/showcase are
// easyrender output from one photo (see lib/showcase.ts), with their textures compressed to WebP
// by glTF Transform for the web. Each one has a poster: a still of that same GLB in model-viewer,
// with the camera at `orbit`, captured in headless Chromium and not edited. The poster is in the
// server HTML, so a crawler or a reader without JavaScript sees the model and its caption; the
// viewer replaces it once it has loaded, from the same starting camera, so nothing jumps.
export type BlogModel = { poster: string; width: number; height: number; orbit: string };

export const BLOG_MODELS: Record<string, BlogModel> = {
  // A web copy of /showcase/table.glb (which the home page uses at full size): its 2048-pixel PNG
  // texture resized to 1024 and converted to WebP by glTF Transform 4.1.1, mesh unchanged, and the
  // Wood finish of the materials editor applied (FINISHES in packages/harness/src/glb.ts: roughness
  // 0.65, metalness 0). The original has no metallicFactor, which glTF reads as fully metallic.
  '/blog/models/table.glb': {
    poster: '/blog/models/table.webp',
    width: 960,
    height: 960,
    orbit: '30deg 75deg auto',
  },
  '/showcase/swivel-chair.glb': {
    poster: '/blog/models/swivel-chair.webp',
    width: 960,
    height: 960,
    orbit: '30deg 75deg auto',
  },
  '/showcase/bedside-table.glb': {
    poster: '/blog/models/bedside-table.webp',
    width: 960,
    height: 960,
    orbit: '-60deg 75deg auto',
  },
  '/showcase/clay-vase.glb': {
    poster: '/blog/models/clay-vase.webp',
    width: 960,
    height: 960,
    orbit: '30deg 75deg auto',
  },
  '/showcase/coffee-table.glb': {
    poster: '/blog/models/coffee-table.webp',
    width: 960,
    height: 960,
    orbit: '30deg 75deg auto',
  },
  '/showcase/vase.glb': {
    poster: '/blog/models/vase.webp',
    width: 960,
    height: 960,
    orbit: '30deg 75deg auto',
  },
  // Not easyrender output: a stool built by a Blender script an assistant wrote, an unchanged copy
  // of docs/blog/drafts/evidence/chatgpt-3d-model/prompt-blender.glb. Its caption says so.
  '/blog/models/chatgpt-stool.glb': {
    poster: '/blog/models/chatgpt-stool.webp',
    width: 960,
    height: 960,
    orbit: '-100deg 62deg auto',
  },
  // Not easyrender output: an empty oak frame built by a Blender script, wood grain included
  // (docs/blog/drafts/evidence/embed-3d-model/oak_frame.py). Its caption says so.
  '/blog/models/oak-frame.glb': {
    poster: '/blog/models/oak-frame.webp',
    width: 960,
    height: 960,
    orbit: '-35deg 72deg auto',
  },
};

const IMAGE = /!\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/;

/**
 * `![alt](/path "caption")`, or null when the line is not exactly one image. A path in BLOG_MODELS
 * is a 3D model: `model` holds its poster and `size` the poster's size. A `diagram:` path in
 * BLOG_DIAGRAMS is a drawn diagram, with `diagram` set to its name.
 */
export function parseImage(line: string): {
  alt: string;
  src: string;
  caption?: string;
  size: BlogImage | null;
  model?: BlogModel;
  diagram?: string;
} | null {
  const match = new RegExp(`^${IMAGE.source}$`).exec(line.trim());
  if (!match) return null;
  const src = match[2] as string;
  const model = BLOG_MODELS[src];
  const name = src.startsWith(DIAGRAM_PREFIX) ? src.slice(DIAGRAM_PREFIX.length) : null;
  if (name !== null) {
    const isKnown = BLOG_DIAGRAMS.includes(name);
    return {
      alt: match[1] as string,
      src,
      ...(match[3] ? { caption: match[3] } : {}),
      size: isKnown ? DIAGRAM_SIZE : null,
      ...(isKnown ? { diagram: name } : {}),
    };
  }
  return {
    alt: match[1] as string,
    src,
    ...(match[3] ? { caption: match[3] } : {}),
    size: model ? { width: model.width, height: model.height } : (BLOG_IMAGES[src] ?? null),
    ...(model ? { model } : {}),
  };
}

// Google asks for article images at least 1200 pixels wide, so smaller ones stay in the body only.
export const MIN_SCHEMA_WIDTH = 1200;

/**
 * The first known image of a post body wide enough for the BlogPosting and Open Graph image, or
 * null. Every guide opens with its illustration, so that is the one it finds.
 */
export function schemaImage(body: string): { src: string; width: number; height: number } | null {
  for (const line of body.split('\n')) {
    const image = parseImage(line);
    if (image?.size && !image.model && !image.diagram && image.size.width >= MIN_SCHEMA_WIDTH)
      return { src: image.src, ...image.size };
  }
  return null;
}
