# glb-vs-usdz

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-10 (Europe/Madrid).
- Rutas propuestas: `/learn/glb-vs-usdz` y `/es/guias/glb-vs-usdz`.
- EN-US: `glb vs usdz` (10); ES-ES: `glb vs usdz` (0–10). Estimación del calendario; ND significa sin dato.
- Categoría: Formatos y optimización. Objetivo: Negocio y autoridad.
- Intención y alcance: Elección por destino y comprobación; sin conversor, paso a paso de exportación duplicado ni promesa de visualización universal.

## Methods and outline

- ¿Qué archivo necesita cada parte de la ficha?
- ¿Cómo compruebas que son la misma variante?

## First-hand evidence

- Disponible: Se verificó estructura de GLB en la biblioteca. QA móvil de USDZ pendiente.
- Prueba editorial: Probar el mismo modelo en un visor web y en un iPhone compatible. Tabla por contexto de visualización y entrega.

## Sources

- [Khronos · glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [OpenUSD · USDZ specification](https://openusd.org/release/spec_usdz.html)
- [Apple · Quick Look](https://developer.apple.com/quick-look-gallery/)
- [model-viewer · documentation](https://modelviewer.dev/docs/)

## SERP and internal linking

- Guía relacionada: `/learn/usdz-file` y `/es/guias/archivo-usdz`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/glb-vs-usdz/hero.webp`.
- Brief visual: Una maceta facetada con dos marcos de visualización sin texto. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Probar el mismo modelo en un visor web y en un iPhone compatible. Tabla por contexto de visualización y entrega.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/glb-vs-usdz.md`, plus the `es` block of `diagrams/glb-vs-usdz.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- Easy Render facts checked in the repo: one stored GLB, USDZ built in the browser at download (`components/model-view.tsx`, three USDZExporter); the 3D viewer opens USDZ and the converter writes it (`lib/viewer/formats.ts`, `export.ts`). Match. Numbers in Spanish format (680.936 bytes, 24.268).
- Sources spot-checked: USDZ spec (PNG, JPEG, EXR, AVIF; zero compression; 64-byte alignment) and Apple AR Quick Look page (Safari, Messages, Mail, News, Notes). Supported.
- Changed: description «El GLB mueve el visor web» (calque of «runs») to «sirve para»; Shopify media-types link pointed at the Spanish help page; added «con una cuenta gratuita y sin tarjeta» to the free preview.
- `bunx vitest run lib/blog lib/seo`: 2976 passed.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/glb-vs-usdz.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ pairing rule and the five-step check with the viewer, the archive listing and two phones.
2 Goals ✓ same shape, finish and variant on every device, recorded per SKU.
3 Errors ✓ six rows.
4 Own point of view ✓ measured Blender conversion of the swivel chair; re-read `apps/web/public/showcase/swivel-chair.glb`: 680,936 bytes, 24,268 triangles. Easy Render's USDZ is built in the browser from the stored GLB with three's USDZExporter, which writes PNG or JPEG (`components/model-view.tsx`, `USDZExporter.js`): matches.
5 Sourced data ✓ opened the USDZ spec (zero compression, 64-byte alignment, PNG/JPEG/EXR/AVIF, read-only, USD layer first), Shopify media types (GLB and USDZ, converted so both exist) and Apple AR Quick Look (Safari, Messages, Mail, News, Notes; iPhone, iPad, Vision Pro). All supported.
6 No padding ✓
7 Originality ✓ top results are converter pages and forum threads; none measures a conversion or gives the pairing and naming rule.
8 Comparisons ✓ format and per-place tables, verdict stated.
9 Tone ✓
10 Claims ✓ AR included.
11 Creatives ✓
12 Own output ✗ → fixed. «Blender copied the images in their original WebP format» told the reader that our own GLB carries WebP textures that a Blender conversion leaves in an unsupported format. Rephrased generically (a converter may keep the GLB's image format; list the archive and check for PNG, JPEG, EXR or AVIF). The ES file has the same sentence and needs the same change.

Verdict: PASS
