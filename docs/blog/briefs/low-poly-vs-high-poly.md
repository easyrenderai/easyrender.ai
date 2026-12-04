# low-poly-vs-high-poly

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-16 (Europe/Madrid).
- Rutas propuestas: `/learn/low-poly-vs-high-poly` y `/es/guias/low-poly-vs-high-poly`.
- EN-US: `low poly vs high poly` (150); ES-ES: `low poly vs high poly` (10). Estimación del calendario; ND significa sin dato.
- Categoría: Formatos y optimización. Objetivo: Autoridad.
- Intención y alcance: Elegir densidad de malla por silueta y vistas del destino. Diferenciar de la guía de peso, que cubre qué ocupa bytes.

## Methods and outline

- ¿Qué detalle debe seguir siendo geometría?
- ¿Cómo eliges un objetivo de polígonos?

## First-hand evidence

- Disponible: Originales públicos comparados sin inferir calidad: coffee-table.glb 16.228 triángulos y bedside-table.glb 69.910. Ambos usan un material.
- Prueba editorial: Comparador giratorio del mismo modelo con distintas mallas. Medir triángulos y peso y revisar silueta y detalle.

- [Capturas y mediciones de Blender](../drafts/evidence/README.md).

## Sources

- [Blender · Decimate modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html)
- [Khronos · glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
- [model-viewer · documentation](https://modelviewer.dev/docs/)

## SERP and internal linking

- Guía relacionada: `/learn/glb-file` y `/es/guias/como-hacer-un-modelo-3d`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/low-poly-vs-high-poly/hero.webp`.
- Brief visual: Un recipiente de cobre de borde curvo, mitad superficie y mitad malla. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Comparador giratorio del mismo modelo con distintas mallas. Medir triángulos y peso y revisar silueta y detalle.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

Rubric: docs/blog/prompts/07-native-review.md plus the language QA checklist of 06-translation.md, against the English source and the `es` block of the diagrams. Model: Claude Opus 5.5, independent subagent.

- Rubric: tú throughout, Spanish number format, Blender names given with the Spanish UI equivalent where useful (Diezmar), links to /es guides and /es/precios, AR said to be included, hero caption says illustration, diagram `es` words correct.
- Facts spot-checked: Google Scene Viewer requirements (100,000 triangles recommended, 30,000-50,000 ideal, 2048 × 2048, 10 MB, error over 15 MB) and the Apple forums thread 693867 (100K polygons, one 2048 set, still recommended so older devices load well): supported.
- Changed: the opening said «en tu móvil más lento» (your own phone); now «en el móvil más lento que quieras cubrir», as the English and the FAQ; «el visor curva la luz» reworded.
- Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

Rubric: docs/blog/prompts/03-depth-gate.md. Reviewer: fresh Claude session, did not write the draft.

1 Methods ✓ Decimate Collapse, Planar, Un-Subdivide, glTF Transform simplify, normal bake with cage.
2 Goals ✓ outline, open time, smooth turning, surface, each with a measure.
3 Errors ✓ six rows.
4 Own point of view ✓ coffee table 16,228 to 8,114 triangles, 1,687,180 to 863,068 B (matches docs/blog/drafts/evidence/blender-measurements.json); showcase counts 16,228 and 69,910 verified from the GLBs.
5 Sourced data ✓ checked: Scene Viewer (100,000 triangles, 30,000 to 50,000 ideal, 2048 px, 10 MB, over 15 MB an error), Apple forums thread (engineer confirms the listed 100K polygons and 2048 textures, sized for devices down to iPhone 7), Shopify 3D brief (about 4 MB, 15 MB maximum, no polygon count).
6 No padding ✓
7 Originality ✓ measured halving with paired renders; outline, light, colour decision rule.
8 Comparisons ✓ goal table with "keep the lighter file when" per row.
9 Tone ✓
10 Claims ✓ AR included.
11 Creatives ✓
12 Own output ✓
Changes: none. Viewer stats (triangles, materials, textures, file size) confirmed in components/viewer/file-viewer.tsx.
Verdict: PASS
