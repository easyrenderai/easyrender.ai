# sketchfab

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-06 (Europe/Madrid).
- Rutas propuestas: `/compare/sketchfab` y `/es/comparativas/alternativas-sketchfab`.
- EN-US: `sketchfab alternative` (80); ES-ES: `alternativa a sketchfab` (0–10). Estimación del calendario; ND significa sin dato.
- Categoría: Comparativas. Objetivo: Negocio y autoridad.
- Intención y alcance: Comparar publicación, acceso y embed de un archivo propio; no es una comparativa de generación 3D.

## Methods and outline

- ¿Qué opción encaja con cada uso?
- ¿Cómo haces una comparación con el mismo archivo?

## First-hand evidence

- Disponible: Comparación basada en documentación de herramientas. Queda probar subidas con el mismo GLB en las opciones seleccionadas.
- Prueba editorial: Probar el mismo GLB en al menos tres opciones. Tabla al inicio de embed, acceso, formatos y controles de visualización.

## Sources

- [Sketchfab · viewer API](https://sketchfab.com/developers/viewer)
- [Vectary · sharing](https://help.vectary.com/documentation/sharing-exporting-embedding/sharing)
- [p3d.in · account FAQ](https://p3d.in/faq/account)
- [model-viewer · documentation](https://modelviewer.dev/docs/)

## SERP and internal linking

- Guía relacionada: `/models` y `/es/modelos`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/sketchfab/hero.webp`.
- Brief visual: Un ventilador de mesa antiguo con rejilla circular y base robusta. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Probar el mismo GLB en al menos tres opciones. Tabla al inicio de embed, acceso, formatos y controles de visualización.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/alternativas-sketchfab.md`, plus the `es` block of `diagrams/sketchfab.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- Register tú, natural Spanish, numbers in Spanish format (100.000 triángulos), links to `/es/` guides and `/es/visor-3d`. Exports (GLB, USDZ, OBJ, FBX, BLEND) match `services/model-export` and the repo.
- Sources spot-checked: Sketchfab plans page (Basic 10 uploads/month and 100 MB; private and password sharing paid; embed header/links/logo removal and glTF/USDZ conversion download listed). Supported. The p3d.in FAQ renders client-side and could not be read with WebFetch or curl; its facts were left as written (EN reviewer to confirm in a browser if needed).
- Changed: ungrammatical «Quitar ... aparecen» sentence rewritten; «sin sesión» to «sin iniciar sesión» (body and diagram); «cuenta con ese plan» to «cuenta con pagar ese plan»; «en el suelo y derecha» (ambiguous) to «apoyada en el suelo y en vertical»; added «con una cuenta gratuita y sin tarjeta» to the free preview; the room button named as in the product, «Verlo en tu casa».
- `bunx vitest run lib/blog lib/seo`: 2976 passed.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/sketchfab.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ self-hosting with model-viewer as five steps with attributes; same-file test protocol.
2 Goals ✓ each test has a pass condition; results kept in a dated sheet per option.
3 Errors ✓ six rows.
4 Own point of view ✗ → fixed. The draft had verdicts but no Easy Render number. Added the showcase vase GLB (400,792 bytes, 16,708 triangles, two textures, read from `apps/web/public/showcase/vase.glb`) as a reference test file.
5 Sourced data ✓ opened the Sketchfab plans page (Basic 10 uploads/month, 100 MB, private sharing paid, embed customisation paid, related models), the p3d.in account FAQ via curl (Basic 100 MB and 1024 px, branded embed, Premium for commercial and e-commerce embeds) and Google Scene Viewer (100,000 triangles, 2048 px, 10 MB). All supported; this also closes the p3d.in check the ES reviewer could not run.
6 No padding ✓
7 Originality ✓ top results (AlternativeTo, G2, Capterra, Tripo) are lists; none has the same-file test, the Fab migration or the iframe sandbox fix.
8 Comparisons ✓ job table with criteria and a verdict per case.
9 Tone ✓
10 Claims ✓ embed is the reader's own model-viewer or platform media, not an Easy Render embed promise.
11 Creatives ✓
12 Own output ✓ exports (GLB, USDZ, OBJ, FBX, BLEND) match `packages/mcp/src/protocol.ts`.

Changed: one paragraph with the vase numbers (EN only; the ES file does not have it yet, optional for parity).

Verdict: PASS
