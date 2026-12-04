# jewelry-photography

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-07 (Europe/Madrid).
- Rutas propuestas: `/learn/jewelry-photography` y `/es/guias/fotografia-de-joyas`.
- EN-US: `jewelry photography` (800); ES-ES: `fotografia de joyas` (60). Estimación del calendario; ND significa sin dato.
- Categoría: Fotografía de producto. Objetivo: Autoridad.
- Intención y alcance: Control de reflejos y profundidad de campo en metal, con dos montajes comparables.

## Methods and outline

- ¿Cómo consigues un reflejo uniforme?
- ¿Qué detalles merecen su propia foto?

## First-hand evidence

- Disponible: Pendiente captura propia de una misma joya con fuente visible y difusa. Sin experiencia de primera mano atribuida al texto.
- Prueba editorial: Fotografiar la misma pieza con luz directa y difusa. Anotar reflejos distrayentes y mostrar detalle aprovechable.

## Sources

- [GIA · gem and jewelry photography](https://www.gia.edu/gem-photography)
- [Shopify · product photography](https://help.shopify.com/en/manual/products/product-media/product-photography)
- [GS1 · product image specification](https://www.gs1.org/standards/gs1-product-image-specification-standard/current-standard)

## SERP and internal linking

- Guía relacionada: `/learn/product-photography-for-ecommerce` y `/es/guias/fotografia-de-producto-para-ecommerce`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/jewelry-photography/hero.webp`.
- Brief visual: Un pendiente de plata con piedra verde, pulido y con reflejos definidos. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Fotografiar la misma pieza con luz directa y difusa. Anotar reflejos distrayentes y mostrar detalle aprovechable.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/fotografia-de-joyas.md`, plus the `es` blocks of `diagrams/jewelry-photography.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- Reads as written in Spain: «a un palmo», «papel vegetal», «cartón pluma», «contraste» for the hallmark, Photoshop ES menu names (Alinear/Fusionar capas automáticamente, Apilar imágenes), iOS «Control de macro» in Ajustes > Cámara. Tú throughout; settings and numbers match EN.
- Sources spot-checked: Apple iPhone guide es-ES (macro to 2 cm, switches to ultra gran angular, «Control de macro») and Merchant Center image rules es (500 x 500 minimum, 1500 x 1500 recommended, 64 MP / 16 MB, AI metadata). Both supported.
- Diagram words correct and short enough for their boxes. Preview with free account, no card; price by token.
- Changed: nothing; no blocking or stylistic issue worth an edit.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/jewelry-photography.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ light set, camera settings, phone settings, Photoshop focus stack with menu paths.
2 Goals ✓ sharp at 100 %, colour checked against the piece in daylight, channel size rules.
3 Errors ✓ seven rows.
4 Own point of view ✗ → fixed. No Easy Render number in the draft. Added the photo checks from `packages/harness/src/guardrails.ts` (refused under 400 px on the short side or beyond 4:1, warned under 800 px or out of focus) and the export advice that follows.
5 Sourced data ✓ opened GIA gem photography (diffused light on polished metal, dark background for light pieces, one colour temperature), Apple iPhone guide (2 cm, auto switch to Ultra Wide, Macro Control), Merchant Center image rules (500 x 500, 1500 x 1500 recommended, 64 MP / 16 MB, AI metadata) and Shopify photography guide (digital zoom crops; about 200 KB). All supported. The 200 KB figure had no inline link: linked it.
6 No padding ✓
7 Originality ✓ top results (Shopify, Adorama, Nikon, Photoroom) do not give the Photoshop stack steps, iOS Macro Control or Merchant Center's AI-metadata rule.
8 Comparisons ✓ equipment and views tables state what each item is for.
9 Tone ✓
10 Claims ✓
11 Creatives ✓
12 Own output ✓

Changed: inline link for the Shopify 200 KB figure; one paragraph with the photo checks (EN only; the ES file can mirror it).

Verdict: PASS
