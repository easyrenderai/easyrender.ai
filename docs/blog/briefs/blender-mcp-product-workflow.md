# blender-mcp-product-workflow

## Intent and goals

- Fecha propuesta en el calendario: 2026-12-13 (Europe/Madrid).
- Rutas propuestas: `/learn/blender-mcp-product-workflow` y `/es/guias/blender-mcp-flujo-producto`.
- EN-US: `blender mcp` (3100); ES-ES: `blender mcp` (700). Estimación del calendario; ND significa sin dato.
- Categoría: Automatización y agentes. Objetivo: Negocio y autoridad.
- Intención y alcance: Separar generación del activo y edición de escena. Ejemplo reproducible con una copia y captura de escena.

## Methods and outline

- ¿Cómo preparas una prueba pequeña?
- ¿Qué incluyes en la primera instrucción?

## First-hand evidence

- Disponible: Importar GLB en Blender se comprobó en local. Conexión Claude–Blender y ejecución del flujo MCP pendiente.
- Prueba editorial: Grabar un flujo probado de Claude a Blender con un GLB existente. Documentar versiones, permisos y resultado.

## Sources

- [BlenderMCP · project documentation](https://github.com/ahujasid/mcp-for-blender)
- [Anthropic · Claude Code MCP](https://code.claude.com/docs/en/mcp)
- [Blender · glTF 2.0 import and export](https://docs.blender.org/manual/en/5.1/addons/import_export/scene_gltf2.html)

## SERP and internal linking

- Guía relacionada: `/mcp` y `/es/mcp`.
- Se consultó búsqueda web por tema durante la preparación. Pendiente documentar resultados exactos por mercado antes del visto bueno.

## Creatives

- Portada: `/blog/illustrations/blender-mcp-product-workflow/hero.webp`.
- Brief visual: Una lámpara de arquitecto con rótulas y base circular. Estilo A2, mitad material real y mitad arcilla gris con malla blanca. Fondo oscuro, sin texto ni marcas, 1280×720 WebP.
- Prueba visual: Grabar un flujo probado de Claude a Blender con un GLB existente. Documentar versiones, permisos y resultado.

## Editorial and technical review

- Estado: borradores EN/ES con fecha editorial. Pendientes revisión independiente, revisión nativa, medios requeridos y aprobación de publicación.

## Review (es-ES native language reviewer, 2026-12-02)

Rubric: docs/blog/prompts/07-native-review.md plus the language QA checklist of 06-translation.md, against the English source and the `es` block of the diagrams. Model: Claude Opus 5.5, independent subagent.

- Rubric: tú throughout, numbers in Spanish format, links to /es guides and /es/mcp, hero caption says illustration, diagram `es` words correct. Free preview phrased as free account, no card.
- Facts spot-checked: ahujasid/blender-mcp README (not affiliated with Blender Foundation, save work first, socket without authentication, BLENDER_MCP_SAFE_MODE, one server instance, first command may fail, `uvx mcp-for-blender`, `get_scene_info`, `look`) and the claude.com Blender connector listing (Blender Lab, April 2026, Anthropic verified, add-on required): all supported. MCP table matches `packages/mcp/src/index.ts` (image_url/upload_id, poll every 5-15 s, hasSheet, export_format blend, signed link about 10 minutes).
- Changed: English «build» replaced by the product's Spanish wording (creación del modelo 3D, «Crear el 3D», also in the diagram `es` note); «gratis con una cuenta gratuita» redundancy removed; «corre» (runs) replaced by «se ejecuta»; prompt «No la apliques» (meaningless) rewritten as «No apliques sus transformaciones»; key-light prompt clarified; H2 «¿Qué dicen…?» changed to «¿Qué deben decir…?»; «## FAQ» renamed «## Preguntas frecuentes» like every other Spanish guide; two small wording fixes.
- Verdict: PASS

## Review (English depth and editorial gate, 2026-12-02)

Rubric: docs/blog/prompts/03-depth-gate.md. Reviewer: fresh Claude session, did not write the draft.

1 Methods ✓ safe setup, import, five scene instructions with settings, final checks.
2 Goals ✓ messages to an accepted still, undo steps, first-render hit rate.
3 Errors ✓ seven rows.
4 Own point of view ✓ public oak table GLB: world empty, geometry_0, 11,890 triangles, one 2048 px PNG (verified by parsing public/showcase/table.glb); staged Cycles render.
5 Sourced data ✓ checked: claude.com connector page (Blender Lab, April 2026, Anthropic verified, add-on required), community README (not affiliated with the Blender Foundation, safe mode, one instance, socket without authentication, first command may fail), Blender Lab tool list (get_objects_summary, get_object_detail_summary, render_viewport_to_path, search tools).
6 No padding ✓
7 Originality ✓ product file kept out of scene edits, with a numeric check table; MCP tool chain from photo to .blend.
8 Comparisons ✓ connector table with a verdict (official connector is enough for staging).
9 Tone ✓
10 Claims ✓
11 Creatives ✓
12 Own output ✓ after edit: the paragraph that called the delivered mesh names "generic" and the error row pointing at geometry_0 now frame renaming as a scene step, not a property of our file.
Repo spot-check: create_render private with image_url or upload_id, poll 5 to 15 s, hasSheet, render_3d max_credits, get_render export_format obj/fbx/blend with a link valid about 10 minutes (packages/mcp/src/index.ts).
Note: the render caption says the scene was built by a Python script, which matches the brief (a live Claude to Blender session is still pending); no claim of a recorded MCP run.
Changes: two minimal edits for item 12 (line on renaming, one error-table cause).
Verdict: PASS
