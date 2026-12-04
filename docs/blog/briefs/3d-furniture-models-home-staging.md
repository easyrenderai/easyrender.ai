# 3d-furniture-models-home-staging

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-08 (Europe/Madrid).
- Rutas propuestas: `/learn/3d-furniture-models-home-staging` y `/es/guias/modelos-3d-muebles-home-staging`.
- EN-US: `3d furniture models for home staging` (Sin medir); ES-ES: `modelos 3d de muebles para home staging` (Sin medir). Estimación del calendario; ND significa sin dato.
- Categoría: Interiorismo y arquitectura. Objetivo: Autoridad.
- Intención y alcance: Colocar un activo de mobiliario en una escena preexistente usando medidas verificadas por separado. No promete generar estancias.

## Methods and outline

- ¿Cómo preparas el objeto?
- ¿Cómo revisas la colocación?

## First-hand evidence

- Disponible: Hay modelos reales en biblioteca. Se comprobó la importación en Blender de tres activos, no su colocación en una escena de staging final.
- Prueba editorial: Integrar un modelo del catálogo en una escena ya creada. Enseñar sombra, escala y posición con referencia medida.

## Sources

- [Blender · Asset Browser](https://docs.blender.org/manual/en/latest/editors/asset_browser.html)
- [Blender · units](https://docs.blender.org/manual/en/latest/scene_layout/scene/properties.html#units)
- [Khronos · glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

## SERP and internal linking

- Guía relacionada: `/models` y `/es/modelos`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/3d-furniture-models-home-staging/hero.webp`.
- Brief visual: Una consola estrecha con bandeja y patas finas de metal, en un suelo oscuro. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Integrar un modelo del catálogo en una escena ya creada. Enseñar sombra, escala y posición con referencia medida.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

File: `apps/web/content/blog/es/modelos-3d-muebles-home-staging.md`, plus the `es` block of `diagrams/3d-furniture-models-home-staging.tsx`. Rubric `07-native-review.md` + QA list of `06-translation.md`.

- Register tú, local terms (rodapié, piso en obra, teclado numérico). Blender ES UI names checked against the Spanish manual 5.2: «Objeto ‣ Definir origen», «Origen al cursor 3D», «Captor de sombras», «Explorador de recursos»: match. Scaling to the spec sheet is the user's own step, not a size claim about Easy Render.
- Sources spot-checked: NAR 2025 Profile of Home Staging (83 % of buyers' agents, living room 37 % / primary bedroom 34 % / kitchen 23 %, 1.266 responses, February 2025). Supported.
- Changed: «Asociación Nacional de Realtors» (half-translated) to the proper name plus an explanation; «agentes de compradores» to «agentes que representan a compradores»; «cortar una puerta» (calque) to «tapar el paso de una puerta»; removed a trailing space.
- `bunx vitest run lib/blog lib/seo`: 2976 passed.

Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

File: `apps/web/content/blog/en/3d-furniture-models-home-staging.md`. Rubric `03-depth-gate.md`.

1 Methods ✓ Blender preparation and placement as steps with menu paths and settings.
2 Goals ✓ side view, Top view and spec-sheet tolerance; revision rounds and time to a second style.
3 Errors ✓ seven rows.
4 Own point of view ✓ our own Cycles render of the showcase table GLB (96 samples, 6 cm lift), matching the note in `lib/blog/images.ts`.
5 Sourced data ✓ opened NAR 2025 Profile of Home Staging (83 %, 1,266 responses, February 2025, 37/34/23 %), SketchUp for Web import list (DAE yes, glTF no, zipped textures) and SketchUp desktop glTF import (File > Import). All supported.
6 No padding ✓
7 Originality ✓ top results are model marketplaces and staging services; none teaches orientation, origin and uniform scaling, or shows the floor-contact test.
8 Comparisons ✓ the program table says which file each one opens.
9 Tone ✓
10 Claims ✓ sizes come from the spec sheet, a step the stager does to any model; no virtual staging or whole-room claim for Easy Render.
11 Creatives ✓
12 Own output ✓ the Easy Render model is said to take the same preparation as any library model, phrased generically. Converter facts (GLB to OBJ with MTL and textures, in the browser) match `lib/viewer/export.ts`.

Changed: nothing.

Verdict: PASS
