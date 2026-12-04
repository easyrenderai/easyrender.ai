# ai-product-photography

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-11 (Europe/Madrid).
- Rutas propuestas: `/learn/ai-product-photography` y `/es/guias/fotografia-de-producto-con-ia`.
- EN-US: `ai product photography` (700); ES-ES: `fotografia de producto con ia` (0–10). Estimación del calendario; ND significa sin dato.
- Categoría: Fotografía de producto. Objetivo: Negocio.
- Intención y alcance: Guía para revisar entregables visuales de IA con hechos de producto y referencias, sin competir con una herramienta.

## Methods and outline

- ¿Qué cambios puedes revisar con facilidad?
- ¿Cómo manejas las variantes?

## First-hand evidence

- Disponible: No se generaron imágenes para este borrador. Comparación de originales y resultados aún por capturar.
- Prueba editorial: Mismo producto antes y después. Incluir ejemplos aceptados y descartados por alteración de material, color o etiqueta.

## Sources

- [Google Merchant Center · Product Studio](https://support.google.com/merchants/answer/13708167)
- [Google Merchant Center · image link](https://support.google.com/merchants/answer/6324350)
- [Shopify · product photography](https://help.shopify.com/en/manual/products/product-media/product-photography)

## SERP and internal linking

- Guía relacionada: `/learn/product-photography-for-ecommerce` y `/es/guias/fotografia-de-producto-para-ecommerce`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/ai-product-photography/hero.webp`.
- Brief visual: Una botella de vidrio ámbar con etiquetas ausentes y contorno limpio. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Mismo producto antes y después. Incluir ejemplos aceptados y descartados por alteración de material, color o etiqueta.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/fotografia-de-producto-con-ia.md`, plus the `es` blocks of `diagrams/ai-product-photography.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- Register tú, natural Spanish («vara de medir», «cuentagotas», «recortado y pegado»). Product-views facts checked in `packages/harness/src/packshot.ts`: nine views, 2000 px per side. Match.
- Sources spot-checked: Merchant Center image rules es (AI images must keep metadata such as IPTC DigitalSourceType) and Product Studio help es (four candidate scenes per prompt; image-to-video only in Australia, Canada, US, India, Japan and UK).
- Changed: localised the Product Studio sentence so a reader in Spain is not promised image-to-video («solo en algunos países que no incluyen España»); fixed «si un cliente podría» to «si un cliente pudiera».
- `bunx vitest run lib/blog lib/seo`: 2976 passed.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/ai-product-photography.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ reference shoot, seven-step check, variant rule.
2 Goals ✓ each check has a pass condition (overlay, part count, eyedropper values, thumbnail).
3 Errors ✓ seven rows.
4 Own point of view ✓ product views: nine views, 2000 px each, per-view checks (`packages/harness/src/packshot.ts`, `guardrails.ts` LIMITS): matches.
5 Sourced data ✓ opened Product Studio (background change, removal, resolution, video; four images per generation), Shopify Magic media generation (subject detection, prompt edits, Revert to original), Merchant Center image rules (AI metadata, IPTC DigitalSourceType, products not sold together) and the IPTC vocabulary (trainedAlgorithmicMedia «Created using Generative AI», compositeWithTrainedAlgorithmicMedia «Edited using Generative AI», inpainting or outpainting). All supported.
6 No padding ✓
7 Originality ✓ top results (Shopify, Adobe, Photoroom, Instant) do not give the redraw-risk ladder, the overlay check or the IPTC labels per case.
8 Comparisons ✓ edit table with a verdict per edit.
9 Tone ✓
10 Claims ✓
11 Creatives ✓
12 Own output ✓ «a view that fails is drawn again» describes the check, not a defect.

Changed: nothing.

Verdict: PASS
