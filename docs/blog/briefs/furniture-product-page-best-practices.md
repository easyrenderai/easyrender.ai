# furniture-product-page-best-practices

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-05 (Europe/Madrid).
- Rutas propuestas: `/learn/furniture-product-page-best-practices` y `/es/guias/ficha-de-producto-muebles`.
- EN-US: `furniture product page best practices` (ND); ES-ES: `ficha de producto de muebles` (ND). Estimación del calendario; ND significa sin dato.
- Categoría: Ecommerce y AR. Objetivo: Negocio.
- Intención y alcance: Diseño de una ficha que resuelve acabado, dimensiones, variantes y entrega; complementa el post de captura.

## Methods and outline

- ¿Qué debe quedar claro antes de añadir al carrito?
- ¿Cómo compruebas una variante?

## First-hand evidence

- Disponible: Se identificaron campos verificables a partir del catálogo y un diseño de ficha de ejemplo. No hay resultados de conversión asociados.
- Prueba editorial: Diseñar una ficha anotada con medidas reales, material, variantes, entrega y posición del visor 3D.

## Sources

- [Shopify · product media](https://help.shopify.com/en/manual/products/product-media)
- [Google Merchant Center · product data](https://support.google.com/merchants/answer/7052112)
- [GS1 · product image specification](https://www.gs1.org/standards/gs1-product-image-specification-standard/current-standard)

## SERP and internal linking

- Guía relacionada: `/learn/3d-models-for-ecommerce` y `/es/guias/modelos-3d-para-ecommerce`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/furniture-product-page-best-practices/hero.webp`.
- Brief visual: Una estantería modular con un estante extraíble y herrajes visibles. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Diseñar una ficha anotada con medidas reales, material, variantes, entrega y posición del visor 3D.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/ficha-de-producto-muebles.md`, plus the `es` blocks of `diagrams/furniture-product-page-best-practices.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- Native voice, tú throughout, local terms (ficha técnica, a pie de calle, subida a la estancia, faldón, somier, bultos): OK. Claims match EN; no size or fit promise about Easy Render; preview with free account and no card; price via token only.
- Links to `/es/guias/...` and `/es/visor-3d` resolve (guide-limits test green). Diagram words OK and fit.
- Sources spot-checked: Baymard 2026 survey (1.598 shoppers, 49 % / 42 % / 38 %) and Shopify variant images (one image per variant, no video or 3D per variant): both supported.
- Changed: «pantallazos» (means screenshots in Spain) to «pantallas»; repeated «sigue siendo»; «plantilla» to «tema de la tienda» (Shopify's own term); «Shopping» to «los anuncios de Shopping»; «gratis, con una cuenta gratuita, sin tarjeta» smoothed; FAQ «¿Por qué ficha empiezo?» (reads as «why») to «¿Qué ficha arreglo primero?».
- `bunx vitest run lib/blog lib/seo`: 2976 passed.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/furniture-product-page-best-practices.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ dimensions image, finish selector test, gallery order, all as steps with settings.
2 Goals ✓ add-to-basket and checkout completion before/after, returns tagged by reason, support questions per product.
3 Errors ✓ seven symptom/cause/fix rows.
4 Own point of view ✓ the table angle sheet (2048 px, nine cells: eight views and a finish close-up, checked against `/showcase/table-angles.png`) used as a gallery checklist.
5 Sourced data ✓ opened Baymard 2026 survey (1,598 shoppers, 49/42/38 %), Shopify variant images (one image, no video or 3D per variant), Merchant Center product data (500 x 500, up to 10 additional images), Shopify media types (2048 x 2048 recommended, 5000 x 5000 max). All supported.
6 No padding ✓
7 Originality ✓ top results (Salsify, Cylindo, Revalize, Adobe) do not cover the EU Consumer Rights Directive floor, per-finish URLs from Google's variant guidelines, or carton sizes for the delivery path.
8 Comparisons ✓ the furniture-type table states what each measurement decides.
9 Tone ✓
10 Claims ✓ dimensions are the seller's own; the 3D view is described as shape and construction, never size.
11 Creatives ✓ hero under the first paragraph; two diagrams and two crops each teach something.
12 Own output ✓

Changed: nothing.
Note for Jorge (not blocking this guide): the same top-row crop of `/showcase/table-angles.png` is also in `best-ai-3d-model-generators` (17-dic) as `table-sheet-top-row.jpg`, and `n8n-batch-3d-catalog` shows the whole sheet resized. Different files, so the test passes and the README allows crops, but it is the same picture in three guides.

Verdict: PASS
