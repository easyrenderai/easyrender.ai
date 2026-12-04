# shoe-photography

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-14 (Europe/Madrid).
- Rutas propuestas: `/learn/shoe-photography` y `/es/guias/fotografia-de-calzado`.
- EN-US: `shoe photography` (300); ES-ES: `fotografia de calzado` (60). Estimación del calendario; ND significa sin dato.
- Categoría: Fotografía de producto. Objetivo: Negocio.
- Intención y alcance: Orden de galería por dudas de calzado; lateral, suela, cierre y textura, sin duplicar guía de ángulos general.

## Methods and outline

- ¿Cómo fotografías las cuatro vistas útiles?
- ¿Cómo mantienes consistencia entre pares?

## First-hand evidence

- Disponible: Guion de galería con control por SKU. Captura de calzado real pendiente.
- Prueba editorial: Secuencia propia de lateral, talón, suela y detalle. Marcar qué dudas responde cada imagen en la ficha.

## Sources

- [Zalando · shoes image guide](https://partner.zalando.com/university/article/shoes-image-guide)
- [Shopify · product photography](https://help.shopify.com/en/manual/products/product-media/product-photography)
- [GS1 · product image specification](https://www.gs1.org/standards/gs1-product-image-specification-standard/current-standard)

## SERP and internal linking

- Guía relacionada: `/learn/product-photography-for-ecommerce` y `/es/guias/fotografia-de-producto-para-ecommerce`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/shoe-photography/hero.webp`.
- Brief visual: Una zapatilla de lona cruda con suela estriada y costuras visibles. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Secuencia propia de lateral, talón, suela y detalle. Marcar qué dudas responde cada imagen en la ficha.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

Rubric: docs/blog/prompts/07-native-review.md plus the language QA checklist of 06-translation.md, against the English source and the `es` block of the diagrams. Model: Claude Opus 5.5, independent subagent.

- Rubric: natural shoe-retail Spanish (puntera, contrafuerte, tirador, caña, ante, charol, parrilla), tú throughout, «100 %» and Spanish thousands, links to /es guides and /es/precios, hero caption says illustration, diagram `es` words correct.
- Facts spot-checked: Shopify product photography page (digital zoom only crops and reduces quality; keep camera and tripod fixed and move the product; images no larger than 200 KB) and the GS1 Product Image Specification PDF (centre front view at 15° elevation preferred): supported.
- Changed: Easy Render paragraph said «Solo pagas … créditos» and repeated «gratuita»; now «solo necesitas una cuenta gratuita, sin tarjeta» and credits are spent («se gastan»), as in the tone guide.
- Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

Rubric: docs/blog/prompts/03-depth-gate.md. Reviewer: fresh Claude session, did not write the draft.

1 Methods ✓ views table, preparation, camera height and lens, lighting per material, colourway control.
2 Goals ✓ aligned colourways (toe on the same spot in a row), marketplace sizes.
3 Errors ✓ seven rows.
4 Own point of view ✗ then fixed: the draft had no Easy Render number. Added the upload check from packages/harness/src/guardrails.ts (at least 400 px per side, under 800 px flagged as low resolution, frames up to 4:1) as export advice for the profile shot.
5 Sourced data ✗ then fixed: the 200 KB Shopify figure had no link (added; confirmed on the Shopify page). Google Merchant Center's 500 x 500 minimum applies from 31 January 2027 per the page; the sentence now says so. Checked: GS1 view numbers 1 front, 2 left, 3 top, 7 back, 8 right, 9 bottom and the 15° preferred elevation (from the GS1 PDF), Shopify digital zoom and fixed tripod, Zalando whole shoe toe to heel and sole to shaft, no fixed direction.
6 No padding ✓
7 Originality ✓ material-by-material lighting table, shoot order by view across colourways.
8 Comparisons ✓ (tables are decision aids, no vendor comparison).
9 Tone ✓
10 Claims ✓ (the "returns problem" line is about generative retouching, not about Easy Render).
11 Creatives ✓ hero, two diagrams. No real shoe photo yet: the brief lists a real shoe capture as pending; not blocking under the guide rules (tests pass), but a real shoot would strengthen it.
12 Own output ✓
Changes: three edits (Google date, Shopify link, Easy Render photo-check paragraph).
Verdict: PASS
