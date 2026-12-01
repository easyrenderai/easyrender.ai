# obj-vs-fbx

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-12 (Europe/Madrid).
- Rutas propuestas: `/learn/obj-vs-fbx` y `/es/guias/obj-vs-fbx`.
- EN-US: `obj vs fbx` (100); ES-ES: `obj vs fbx` (0–10). Estimación del calendario; ND significa sin dato.
- Categoría: Formatos y optimización. Objetivo: Autoridad.
- Intención y alcance: Comparar el intercambio entre herramientas y el contenido del paquete de archivos; no capta la intención de conversión.

## Methods and outline

- ¿Qué acompañas con cada formato?
- ¿Cómo revisas el paquete en destino?

## First-hand evidence

- Disponible: Blender 5.2.3, exportaciones de mesita: OBJ 7.638.334 B más MTL 237 B, FBX 2.835.228 B; la prueba se limita a esas opciones y activos.
- Prueba editorial: Abrir OBJ y FBX del mismo activo. Comparar geometría, dependencias de texturas y comportamiento al reimportar.

## Sources

- [Blender · Wavefront OBJ](https://docs.blender.org/manual/en/latest/files/import_export/obj.html)
- [Blender · FBX](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html)
- [Blender · glTF 2.0 import and export](https://docs.blender.org/manual/en/5.1/addons/import_export/scene_gltf2.html)

## SERP and internal linking

- Guía relacionada: `/learn/glb-file` y `/es/guias/como-hacer-un-modelo-3d`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/obj-vs-fbx/hero.webp`.
- Brief visual: Un taburete de taller con travesaños visibles y patas de acero. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Abrir OBJ y FBX del mismo activo. Comparar geometría, dependencias de texturas y comportamiento al reimportar.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

Rubric: docs/blog/prompts/07-native-review.md plus the language QA checklist of 06-translation.md, against the English source and the `es` block of the diagrams. Model: Claude Opus 5.5, independent subagent.

- Rubric: sounds native, tú throughout, local terms (interiorista, infografista), numbers in Spanish format (1.302.804 bytes, 2,85 MB), links to /es guides and /es/visor-3d, /es/convertidor-3d, hero caption says illustration, diagram `es` words correct, FAQ fits Spanish queries. No banned claims.
- Facts spot-checked: Blender 5.2 OBJ manual (plain text, basic geometry and materials; no armatures, lights, cameras, empties, parenting or transformations; Path Mode Copy) and the MTL spec (`map_Kd`): both supported. Easy Render export facts match `services/model-export/convert.py` (OBJ zip with MTL and textures/, FBX with embedded textures, tint baked into the texture) and `packages/mcp/src/index.ts`.
- Changed: `acordad` (vosotros) replaced by tú in three places (FBX step 2, error table, Unity FAQ); calque «para que nada de tu disco tape un hueco» rewritten; «La primera vez cuenta con diez minutos» made unambiguous; the note on English menu names reworded.
- Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

Rubric: docs/blog/prompts/03-depth-gate.md. Reviewer: fresh Claude session, did not write the draft.

1 Methods ✓ OBJ and FBX export steps with real Blender settings (Unpack Resources, Path Mode Copy, Embed Textures, axes, Normals Only).
2 Goals ✓ receiver opens it once; measured by triangles, texture count, colour-map size and upright position.
3 Errors ✓ seven symptom, cause, fix rows.
4 Own point of view ✓ bedside-table GLB (1,302,804 B, 69,910 triangles, checked in public/showcase) through the export script; package-size lesson.
5 Sourced data ✓ checked: Blender OBJ manual (no armatures, lights, cameras, empties, parenting, transforms; Copy; -Z Forward Y Up; one OBJ per frame), Blender FBX manual (widely used, Normals Only), Unity manual (FBX internal import chain and best practice; reimport to check).
6 No padding ✓
7 Originality ✓ measured package sizes (zip smaller than FBX) and the two importers' different orientation handling.
8 Comparisons ✓ per-case verdicts for render, engine, rigged, store.
9 Tone ✓
10 Claims ✓
11 Creatives ✓ hero under the first paragraph, package diagram, reopen pair.
12 Own output ✓
Repo spot-check: OBJ zip with MTL and textures/, FBX with embedded images, BLEND, tint baked into the texture (services/model-export/convert.py); viewer opens OBJ and FBX, converter writes OBJ (lib/viewer).
Changes: none.
Verdict: PASS
