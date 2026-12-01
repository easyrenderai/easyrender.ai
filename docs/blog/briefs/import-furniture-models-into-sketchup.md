# import-furniture-models-into-sketchup

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-15 (Europe/Madrid).
- Rutas propuestas: `/learn/import-furniture-models-into-sketchup` y `/es/guias/importar-muebles-3d-en-sketchup`.
- EN-US: `import furniture models into SketchUp` (Sin medir); ES-ES: `importar muebles 3d en sketchup` (Sin medir). Estimación del calendario; ND significa sin dato.
- Categoría: Interiorismo y arquitectura. Objetivo: Autoridad.
- Intención y alcance: Instrucciones para importar una pieza en una edición de SketchUp compatible y colocarla como componente.

## Methods and outline

- ¿Cómo importas el archivo GLB?
- ¿Qué compruebas una vez importado?

## First-hand evidence

- Disponible: Documentación de importación GLB revisada. Falta confirmar variante de SketchUp y capturar sesión real.
- Prueba editorial: Validar edición de SketchUp, formato de entrada e importación real. Documentar el formato intermedio si hace falta.

## Sources

- [SketchUp · working with glTF](https://help.sketchup.com/en/sketchup/working-gltf-files)
- [SketchUp · importing models](https://help.sketchup.com/en/sketchup-education/importing-models-components-and-images)
- [Khronos · glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

## SERP and internal linking

- Guía relacionada: `/models` y `/es/modelos`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/import-furniture-models-into-sketchup/hero.webp`.
- Brief visual: Una chaise longue de líneas rectas con base baja y tapizado claro. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Validar edición de SketchUp, formato de entrada e importación real. Documentar el formato intermedio si hace falta.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

Rubric: docs/blog/prompts/07-native-review.md plus the language QA checklist of 06-translation.md, against the English source and the `es` block of the diagrams. Model: Claude Opus 5.5, independent subagent.

- Rubric: tú throughout, Spanish SketchUp UI names (Archivo → Importar, Medir, Escala, Rotar, Crear componente, Pegar a, Descomponer), Spanish help pages linked, numbers in Spanish format, links to /es guides and /es/visor-3d, hero caption says illustration, diagram `es` words correct. No fit or true-size claim about Easy Render.
- Facts spot-checked: help.sketchup.com/es release notes 2024.0 (glTF and USDZ import/export), SketchUp for Web file management (no glTF; DAE zipped with its texture folder; Free imports .skp, .jpg, .png), glTF help page (Preserve Drawing Origin on by default, material translation) and the Spanish Blender 5.2 import/export list (no COLLADA): all supported.
- Changed: «Preserve Drawing Origin» was the only English UI label in a Spanish-UI walkthrough; now «Conservar el origen del dibujo», the label SketchUp's Spanish help uses (text, error table and diagram `es` note); «Gira alrededor» replaced by the Orbitar tool; scale factor clarified as spec-sheet width divided by imported width; diagram alt «a lo hondo» replaced by «en profundidad».
- Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

Rubric: docs/blog/prompts/03-depth-gate.md. Reviewer: fresh Claude session, did not write the draft.

1 Methods ✓ edition table, pre-import checks, import steps, component setup, material mapping.
2 Goals ✓ size within tolerance, contact with the ground plane, insertion snap.
3 Errors ✓ six rows.
4 Own point of view ✓ coffee-table GLB, 16,228 triangles (verified), Blender reference render, eight-copies arithmetic.
5 Sourced data ✓ checked: 2024.0 release notes (glTF and USDZ import and export), supported-formats table (glTF and USDZ Pro and Studio; DAE and 3DS Go, Pro, Studio), SketchUp for Web file management (no glTF; Free imports .skp, .jpg, .png; zip the DAE with its texture folder), glTF help page (Preserve Drawing Origin on by default; textured materials get white diffuse; metalness, roughness, AO, normal and emission maps read), Blender 5.2 import/export list without COLLADA.
6 No padding ✓
7 Originality ✓ edition and plan routing table with SketchUp for Web; component axes at the back floor corner.
8 Comparisons ✓ verdict per edition.
9 Tone ✓
10 Claims ✓ size checks are against the user's spec sheet; nothing says an Easy Render model is to scale.
11 Creatives ✓
12 Own output ✓
Not run: a real SketchUp import (the brief lists it as pending); the guide does not claim one.
Changes: none.
Verdict: PASS
