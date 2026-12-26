# chatgpt-3d-model

## Intent and goals

- Fecha: sin asignar (la decide Jorge)
- Tema: making
- Título EN: `Can ChatGPT make 3D models? What works today`
- Descripción EN: `Yes, by three routes: code, a reference picture or a connected 3D tool. What ChatGPT, Claude and Gemini can do today, plus a prompt to paste.`

| Idioma     | Keyword                         | Volumen/KD  | Slug                         |
| ---------- | ------------------------------- | ----------- | ---------------------------- |
| en         | can chatgpt make 3d models (US) | 150/0       | `can-chatgpt-make-3d-models` |
| es         | chatgpt 3d (ES)                 | 10/sin dato | `chatgpt-modelos-3d`         |
| de         | chatgpt 3d modell               | sin dato    | `chatgpt-3d-modelle`         |
| fr         | chatgpt 3d (FR)                 | 20/sin dato | `chatgpt-modele-3d`          |
| it         | chatgpt 3d (IT)                 | 10/sin dato | `chatgpt-modelli-3d`         |
| pt (pt-PT) | chatgpt 3d                      | sin dato    | `chatgpt-modelos-3d`         |

**Slugs confirmados el 26-dic-2026.** Los seis quedan como están: ya hay enlaces entrantes que los usan. El archivo de cada traducción se llama igual que su slug.

Secundarias US: chatgpt 3d model (40/0), can claude make 3d models (50/sin dato), can chatgpt create 3d models (50/sin dato), can gemini make 3d models (30/sin dato), chatgpt 3d printing (20/0).

**Intención.** Una pregunta de sí o no, seguida de "¿y cómo lo hago?". El lector ya paga o usa un asistente y quiere un archivo que se abra en otro sitio, no un dibujo.

**Respuesta corta que debe dar la guía.** Sí, por tres caminos distintos: el asistente escribe código que construye la forma, dibuja una imagen de referencia o llama a una herramienta 3D conectada. El código va bien con piezas geométricas y medidas claras. Para un producto real, con su desgaste y su tela, hace falta partir de una foto y una herramienta de imagen a 3D.

| Objetivo del lector                         | Cómo lo mide                                                                                        |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Saber qué camino sirve para su objeto       | Responde a dos preguntas: ¿se describe con cilindros, cajas y medidas? ¿Existe ya y tengo una foto? |
| Acabar con un archivo 3D, no con una imagen | El archivo se abre en un visor, gira y tiene un número de triángulos mayor que cero                 |
| No perder una tarde corrigiendo código      | Cuenta las rondas. Si en tres no cumple la lista de comprobación, cambia de camino                  |

## Cambios al redactar (26-dic-2026)

Fuentes oficiales reabiertas el 26-dic-2026. Los planes y formatos de la tabla A siguen igual. Correcciones y precisiones:

- **MCP propio en ChatGPT:** la página solo nombra Business y Enterprise/Edu, en la web. No menciona Plus ni Pro. En Business, solo administradores y propietarios crean y publican.
- **Ruta en ChatGPT:** las apps se conectan en Settings > Plugins.
- **Archivos en ChatGPT:** la página de creación de archivos (help.openai.com, artículo 20001278) nombra Word, Excel y PowerPoint. No menciona 3D.
- **Meshy en ChatGPT:** su guía (docs.meshy.ai) lista GLB, FBX, OBJ, STL y USDZ, y dice que cada generación gasta créditos de Meshy. La ficha del plugin añade 3MF y Blender.
- **3D Builds:** el anuncio lleva fecha del 21-dic-2026.
- **Space:** hace falta Plus, Pro, Business o Enterprise.
- **MCP propio en Claude:** en Team y Enterprise lo añade un propietario.
- **Exportación en Gemini:** el blog de Google (12-feb-2026) dice que Deep Think, con AI Ultra, convierte un boceto en un archivo para imprimir en 3D. No dice el formato. Corregidas la tabla y la FAQ, que decían "no encontrado". No lo hemos probado.
- **Taburete antiguo:** repetidas las dos ejecuciones, con los mismos números. Tras el arreglo mide 0,452 m de alto, 2 mm más de lo pedido: el arreglo sube la pieza, no la recorta. Los 1,8 mm salen del disco plano del pie (radio 11,2 mm) inclinado unos 9 grados.
- **Prompt del lector:** ya ejecutado; ver "Prueba en limpio" en First-hand data.
- **Sin acceso automático (403), no citados:** blender.org/download y docs.blender.org.

## Methods

### A. Qué hace cada asistente (documentación oficial, 24-dic-2026)

|                                  | ChatGPT                                                                                 | Claude                                                | Gemini                                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Código que dibuja 3D en pantalla | Sí. Bloques de código en el chat; Space permite páginas con un modelo 3D que se explora | Sí, artefactos HTML y React                           | Sí. Modelos interactivos en el chat y apps en Canvas                                         |
| Modelo 3D propio que se exporta  | No encontrado en las páginas oficiales leídas                                           | 3D Builds, en beta (Pro, Max, Ultra): STL, 3MF y STEP | Deep Think, con AI Ultra: de un boceto a un archivo para imprimir en 3D. Formato sin indicar |
| Imagen de referencia             | Sí, en todos los planes                                                                 | No se ha verificado                                   | Sí, con Nano Banana                                                                          |
| Llamar a una herramienta 3D      | Plugins, por ejemplo Meshy 3D. MCP propio: Business y Enterprise/Edu en la web          | Conectores y MCP propio. En el plan gratis, uno       | App propia por MCP: cuenta personal, 18 años, EE. UU. y en inglés                            |

Regla de redacción: "no encontrado en las páginas leídas el 24-dic-2026" no es "no puede". Revisar esta tabla la semana de publicación.

### B. Camino 1: que escriba código

1. **Elige un objeto de formas simples.** Taburete, estante, caja, maceta lisa. No una butaca tapizada.
2. **Da medidas y unidades.** Prompt para el lector y para el protocolo, en inglés:
   `Write a Blender 5.2 Python script that builds a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards. Use metres. One oak material. Put the lowest point exactly at Z = 0. Export a GLB to the path given after "--". Print triangle count, bounding box and file size.`
3. **Lee el script antes de ejecutarlo.** Solo debe crear geometría y escribir un archivo. Si descarga algo, borra carpetas o pide una clave, no lo ejecutes.
4. **Ejecútalo sin ventana, en una carpeta vacía:**
   `blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
5. **Comprueba cinco cosas:** triángulos, ancho, fondo, alto y punto más bajo. Después míralo por debajo.
6. **Devuelve el error exacto**, con el número esperado y el obtenido. Una corrección por mensaje.

Qué código pedir:

| Lenguaje       | Sale                                    | Úsalo para                               | Falla cuando                                                                    |
| -------------- | --------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------- |
| Blender Python | GLB, FBX, OBJ, BLEND                    | Un objeto con material que irá a una web | No tienes Blender, o la forma es orgánica                                       |
| OpenSCAD       | Un sólido hecho por script y parámetros | Piezas técnicas con medidas que cambian  | Buscas aspecto de producto. Su propia web dice que no se centra en lo artístico |
| Three.js       | Una escena en el navegador              | Una demostración o un boceto que gira    | Necesitas el archivo: hay que pedir también la exportación                      |

### C. Camino 2: que dibuje la referencia

1. Pide un solo objeto, entero, en tres cuartos, fondo liso, luz suave y sin texto.
2. Pide el mismo objeto de frente, de lado y por detrás. Compara patas, asas y costuras: tienen que ser las mismas en las tres.
3. Si no coinciden, usa solo la mejor. Tres vistas que se contradicen dan peor resultado que una.
4. Pasa la imagen a una herramienta de imagen a 3D.
5. Vale para una idea que aún no existe. Si el producto existe, haz una foto: la imagen generada cambia detalles que el cliente sí va a ver.

### D. Camino 3: que llame a una herramienta 3D

1. Conecta la herramienta desde los ajustes del asistente. Una a una.
2. Da la foto del producto real y pide solo la vista previa.
3. Mira todas las vistas. Aprueba tú el coste antes de construir.
4. Abre el archivo final fuera del chat.
5. Easy Render es una opción de este camino: su servidor MCP recibe una foto y devuelve una hoja con nueve vistas gratis; la construcción se paga con créditos (token `{{renderCredits}}`) y `max_credits` fija el tope. Cuenta gratis, sin tarjeta. No decir que está en el directorio de ChatGPT: no se ha comprobado.

### E. Elegir

|                             | Código                            | Imagen y luego 3D                         | Herramienta conectada                                   |
| --------------------------- | --------------------------------- | ----------------------------------------- | ------------------------------------------------------- |
| Medidas                     | Las que escribas                  | No salen de la imagen: se añaden después  | No salen de la foto: el dueño añade ancho, fondo o alto |
| Parecido a un producto real | Bajo, salvo formas geométricas    | Depende de la imagen, que ya es inventada | Parte de la foto real                                   |
| Editar después              | Fácil: cambias un número          | Hay que retocar la malla                  | Hay que retocar la malla o repetir                      |
| Coste                       | El plan del asistente y tu tiempo | Plan y herramienta 3D                     | Plan y herramienta 3D                                   |
| Cuándo parar                | Tres rondas sin cumplir la lista  | Las vistas no coinciden                   | La vista previa no se parece                            |

## Errors

| Síntoma                                                         | Causa                                                                            | Arreglo                                                               |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Pides un modelo y recibes una imagen                            | "Modelo 3D" se entendió como estilo visual                                       | Pedir el tipo de archivo y el programa: "a script that exports a GLB" |
| El script falla en la primera línea de materiales o exportación | Usa la API de otra versión de Blender                                            | Escribir la versión exacta en el prompt y pegar el error completo     |
| El objeto mide 450 metros                                       | Milímetros escritos como si fueran metros                                        | Decir "use metres" y pedir que imprima la caja envolvente             |
| Las patas se hunden en el suelo                                 | Se inclinan alrededor de su centro. En nuestra prueba, 1,8 mm por debajo de cero | Pedir que mida el punto más bajo y suba todo el objeto                |
| Se ve bien de frente y roto por detrás                          | Nadie miró las otras caras, o faltan tapas y normales                            | Vista desde abajo y desde atrás, y recalcular normales                |
| El color se pierde al exportar                                  | El formato lleva solo la forma, como STL                                         | Pedir GLB para la web. En 3D Builds, 3MF conserva color para fabricar |
| Las tres vistas dibujadas no son el mismo objeto                | Cada imagen se generó por separado                                               | Editar la primera imagen en vez de pedir otra nueva                   |
| El asistente dice que ha creado el archivo y no hay enlace      | Describió el resultado o su entorno no pudo escribirlo                           | Pedir el archivo descargable y abrirlo. Sin archivo, no hay modelo    |

## First-hand data

**Prueba en limpio de las instrucciones que publica la guía (26-dic-2026)**

- Autoría: Claude Opus 5.6 en Claude Code, dos agentes nuevos que solo recibieron la instrucción de la guía, sin ejecutar ni consultar nada. Una sola toma por instrucción, sin repetir. No es una salida de ChatGPT ni de Gemini.
- **Blender, ronda 1** (`prompt-blender-round1.py`, 265 líneas): se detiene en 0,7 s con `ERROR Array length mismatch (got 10368, expected more)` y `RuntimeError: internal error setting the array`. No crea archivo. El script leía dos veces una lista que solo se puede leer una.
- **Blender, ronda 2** (`prompt-blender-round2.py`, 268 líneas): se le pegó el error completo y la versión, 5.2.3 LTS. Cambió una línea y añadió un comentario. Resultado en 0,8 s: 0,3200 × 0,3422 × 0,4500 m, punto más bajo 0,0000 m, 2.864 triángulos, 1 malla, 1 material, 1 textura de veta que dibuja el propio script (nadie la pidió), 105.088 bytes.
- **Three.js** (`prompt-threejs.html`, 213 líneas): funciona a la primera en Chromium. Gira con el ratón y el botón descarga `stool.glb`: 0,320 × 0,342 × 0,450 m, punto más bajo 0,000 m, 4.128 triángulos, 4 mallas, 0 texturas, 95.560 bytes. Carga three 0.170.0 desde jsDelivr, así que necesita conexión.
- Medidas repetidas en Blender al reabrir cada GLB con `measure_glb.py`.
- Es la prueba principal de la guía. La de abajo queda como ejemplo del fallo de las patas.

**Prueba hecha hoy: script de Blender del tipo que escribe un asistente**

- Autoría: script escrito por Claude en una sesión de trabajo para esta ficha, a partir del encargo "taburete simple de tres patas". No es una salida de ChatGPT ni de Gemini, y la guía debe decirlo así.
- Programa: Blender 5.2.3 LTS, sin ventana, exportador `Khronos glTF Blender I/O v5.2.41`, macOS.
- Comando: `blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
- Resultado: 56 líneas de Python, **1.296 triángulos** (1.020 del asiento y 92 por pata), 4 mallas, 1 material, 0 texturas, **85.820 bytes**, 1,0 s en total.
- Medidas: 0,320 × 0,341 × 0,452 m. Se pidió 0,45 de alto. El punto más bajo quedó en −0,0018 m: el borde inclinado de las patas atraviesa el suelo.
- Corrección: cinco líneas que miden el punto más bajo y suben las piezas. Segunda ejecución: 1.296 triángulos, 85.824 bytes, punto más bajo 0,000 m.
- Lo que enseña: el código acierta la medida que escribes y falla en lo que no dices. Además, todo es liso: sin veta, sin desgaste y sin costuras.

Núcleo del script (completo en la carpeta de abajo):

```python
SEAT_R, SEAT_T, HEIGHT = 0.16, 0.03, 0.45   # metres
LEG_R, TOP_AT, FOOT_AT = 0.014, 0.10, 0.17

bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=SEAT_R, depth=SEAT_T,
                                    location=(0, 0, HEIGHT - SEAT_T / 2))
seat = bpy.context.object
bev = seat.modifiers.new("Bevel", "BEVEL")
bev.width, bev.segments = 0.006, 3

for i in range(3):
    a = math.radians(120 * i + 90)
    top = Vector((TOP_AT * math.cos(a), TOP_AT * math.sin(a), HEIGHT - SEAT_T / 2))
    foot = Vector((FOOT_AT * math.cos(a), FOOT_AT * math.sin(a), 0))
    d = top - foot
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=LEG_R * 0.8, radius2=LEG_R,
                                    depth=d.length, location=(top + foot) / 2)
    bpy.context.object.rotation_euler = d.to_track_quat("Z", "Y").to_euler()

# the fix: lift everything so the lowest point sits on the floor
bpy.context.view_layer.update()
low = min((o.matrix_world @ v.co).z for o in parts for v in o.data.vertices)
for o in parts:
    o.location.z -= low

bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_apply=True)
```

Archivos en `docs/blog/drafts/evidence/chatgpt-3d-model/`: `stool.py`, `stool_v2.py`, `stool.glb`, `stool_v2.glb`, `render.py` y `stool.webp`.

**Comparación con un modelo salido de una foto (repo)**

- `apps/web/public/showcase/clay-vase.glb`: 308.468 bytes, 14.590 triángulos, 1 textura. El taburete por código tiene 1.296 triángulos y ninguna textura. No es mejor ni peor: uno describe una forma, el otro lleva la superficie del objeto. No volver a mostrar el visor del jarrón, ya está en otra guía.

**PENDIENTE: protocolo con los tres asistentes**

Hace falta: Jorge o alguien con cuenta en ChatGPT, Claude y Gemini, los planes anotados, Blender 5.2.3 y unas dos horas de persona.

1. Mismo día, chat nuevo, sin memoria ni instrucciones propias. Anotar fecha, plan, modelo elegido y país.
2. Mismo objeto: el taburete, con el prompt en inglés de la sección Methods, pegado sin cambios.
3. Prueba A, código: ejecutar el primer script tal cual. Si falla, pegar el error completo. Máximo tres rondas, con el mismo texto de corrección para los tres.
4. Prueba B, archivo: `Make this stool as a 3D file I can download. Tell me the format.` Anotar qué devuelve: archivo, código, imagen o texto.
5. Prueba C, referencia: `One product photo of the same stool, three-quarter view, plain light background, no text.` Después, vista trasera del mismo taburete.
6. No repetir una prueba para mejorar el resultado. Guardar la primera salida de cada una.

| Qué se puntúa                              | 0                    | 1                        | 2                |
| ------------------------------------------ | -------------------- | ------------------------ | ---------------- |
| ¿Se ejecuta?                               | No en tres rondas    | Con correcciones         | A la primera     |
| Medidas pedidas (320, 30 y 450 mm)         | Más de 10 % de error | Entre 2 y 10 %           | 2 % o menos      |
| Patas: tres, iguales, unidas y en el suelo | Fallan dos o más     | Falla una                | Todo correcto    |
| Archivo                                    | Ninguno              | Solo con programa aparte | Descarga directa |
| Vistas dibujadas                           | Otro objeto          | Cambia una pieza         | El mismo objeto  |

Publicar la tabla con fecha y número de rondas. Un intento por asistente no permite decir cuál es "el mejor": la guía lo dirá así.

**PENDIENTE, otras comprobaciones**

- PENDIENTE: si el entorno de Python de ChatGPT entrega un GLB o STL para descargar. La ayuda leída habla de análisis de datos y no lo dice.
- PENDIENTE: abrir 3D Builds con el mismo taburete y exportar STL y STEP. Necesita Claude Pro, Max o Ultra.

## Sources

Todas leídas el 24-dic-2026.

- https://help.openai.com/en/articles/6825453-chatgpt-release-notes : 20-nov-2026, Space llega a Plus; ejemplo «a study guide with a 3D model you can explore». También indica que la escritura y el código pasan de canvas a bloques en el chat.
- https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt : ChatGPT escribe y ejecuta Python; el entorno «cannot make external web requests or API calls». Actualizada hace 23 días.
- https://help.openai.com/en/articles/11084440-images-in-chatgpt : ChatGPT Images 2.6; «All ChatGPT plans include image creation». Actualizada hace 4 días.
- https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt : MCP propio para Business y Enterprise/Edu en la web; los administradores publican. Actualizada hace 7 días.
- https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt : las apps dan información y acciones; ChatGPT puede pedir aprobación antes de actuar.
- https://chatgpt.com/plugins/meshy : plugin de Meshy LLC, versión 1.2.0; descarga GLB, FBX, OBJ, USDZ, STL, 3MF o Blender; exige cuenta de Meshy.
- https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds : beta en Pro, Max y Ultra; exporta STL («shape only»), 3MF y STEP; el primer diseño suele tardar varios minutos.
- https://claude.com/changelog/design-3d-parts-in-claude : anuncio de 3D Builds en beta para cuentas individuales.
- https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude : ejecución de código en todos los planes; puede instalar paquetes de fuentes aprobadas; 30 MB por archivo.
- https://support.claude.com/en/articles/11175166 : MCP propio en todos los planes; en el gratis, un conector.
- https://claude.com/marketplace/plugins/blender : conector de Blender Lab, verificado, en la lista desde abril de 2026; necesita un complemento en Blender.
- https://blog.google/innovation-and-ai/products/gemini-app/3d-models-charts/ : 9-abr-2026, la app de Gemini genera simulaciones y modelos interactivos.
- https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/ : 12-feb-2026 (leída el 26-dic-2026), Deep Think «generates a file to create the physical object with 3D printing»; en la app, con Google AI Ultra.
- https://workspaceupdates.googleblog.com/2026/08/generate-interactive-simulations-and-models-in-the-Gemini-app.html : 24-ago-2026, llega a Workspace; ejemplo de ADN que se gira y se amplía.
- https://support.google.com/gemini/answer/16047321 : Canvas crea documentos, apps, diapositivas y código, con vista de código editable.
- https://support.google.com/gemini/answer/14286560 : imágenes con Nano Banana; hasta cuatro por petición, diez con Pro o Ultra.
- https://support.google.com/gemini/answer/17209137 : app propia por URL de MCP; 18 años, EE. UU., cuenta personal, solo en inglés.
- https://aistudio.google.com/docs/code-execution.md : la herramienta de código de la API solo ejecuta Python, 30 segundos como máximo y «You can't install your own libraries»; en la lista no hay librería de mallas 3D.
- https://openscad.org/about.html : crea sólidos a partir de un archivo de script; se centra en CAD y no en lo artístico.

No se pudo abrir: `lab.blender.org/mcp-server` (403). Los datos del conector salen solo de la ficha de Claude.

## SERP gaps

Búsqueda "can chatgpt make 3d models" (US).

| Resultado                               | Abierto                           | Cubre                                                      | Le falta                                                                                                                            |
| --------------------------------------- | --------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| GPT "3D Model Generator" en chatgpt.com | No: pide iniciar sesión           | No se opina                                                |                                                                                                                                     |
| Reddit, r/3Dprinting                    | No: el sitio no permite el acceso | No se opina                                                |                                                                                                                                     |
| rooftopimmersive.com (23-jul-2026)      | Sí                                | Código, Blender dirigido por IA y un caso propio           | Un script, números, Gemini y fuentes oficiales                                                                                      |
| Grupo de Facebook                       | No: error                         | No se opina                                                |                                                                                                                                     |
| dev.to, KojiroVR (30-mar-2025)          | Sí                                | Pasar una ilustración a piezas y luego a mallas, con pasos | Es de 2025, usa una GPU propia y no trata un producto real                                                                          |
| 3daistudio.com (actualizado oct-2026)   | Sí                                | La tabla "solo" frente a "con conector" y dos métodos      | Dice que ChatGPT solo no exporta nada, sin prueba ni fuente. No cubre 3D Builds ni los planes que admiten MCP. Vende su herramienta |

**Hueco que cubre esta guía.** Los tres asistentes en una tabla con fuente y fecha, un script ejecutado con triángulos, bytes y un fallo real corregido, y un protocolo que el lector puede repetir.

## Creatives

1. **Hero** · `/blog/illustrations/chatgpt-3d-model/hero.webp`, 1280×720. Objeto: peonza de madera. Fuente: por generar.
   Prompt: `Dark, technical 3D render, 16:9, 1280x720. One wooden spinning top standing upright on its tip, centred, split vertically in two: the left half in warm turned maple with visible grain and one thin dark ring, the right half in matte grey clay with a fine white wireframe mesh following the turned profile. White rim light from behind, charcoal-to-black radial gradient background, dark glossy floor with a small contact shadow under the tip. The only accent colour is the warm wood. No text, no UI, no numbers, no logos, no measurements, no people.`
   Pie: "Illustration, not an easyrender result: a wooden spinning top, half finished and half 3D mesh."
2. **Render real**: el taburete hecho por código. Fuente: `stool.webp` de la prueba, 960×720; repetir a 1600 px con el GLB corregido y luz neutra. Pie: "Made by a 56-line Python script: 1,296 triangles, no textures".
3. **Recorte real, antes y después**: la base de una pata bajo el suelo (−1,8 mm) y ya apoyada. Fuente: `stool.glb` y `stool_v2.glb`, cámara a ras de suelo, a renderizar en Blender.
4. **Visor GLB**: `stool_v2.glb`, 85.824 bytes. Modelo nuevo, no usado en ninguna guía. El pie dice que está hecho con código, no con Easy Render.
5. **Diagrama** `diagram:assistant-3d-routes`, React en gris: una petición y tres salidas (código, imagen, herramienta), con lo que se obtiene al final de cada una. No reutilizar `blender-mcp-handoff` ni `generator-fair-test`.
6. **Capturas reales** (PENDIENTE del protocolo): la primera respuesta de cada asistente a la misma petición, sin datos de la cuenta.

## Outline and FAQ

1. **Can ChatGPT make a 3D model?** Sí por tres caminos, y qué recibes en cada uno.
2. **What can ChatGPT, Claude and Gemini do today?** Tabla A con fecha.
3. **How do you get a 3D file from code?** Seis pasos, prompt y comando.
4. **What did a 56-line script produce?** La prueba, el fallo y el arreglo.
5. **When is a reference picture enough?** Camino 2 y su aviso para productos que ya existen.
6. **How do you connect a real 3D tool to the chat?** Camino 3, con aprobación y tope.
7. **Which route fits your object?** Tabla E.
8. **What goes wrong, and how do you fix it?** Tabla de errores.

FAQ:

- Can ChatGPT export an STL or GLB file? (Redactar tras la prueba PENDIENTE; hasta entonces, solo los plugins.)
- Can Claude make 3D models?
- Can Gemini make 3D models?
- Is code-made 3D good enough for a product page?
- Can ChatGPT turn a photo into a 3D model?

Regla para la redacción: la frase que hable de STL o de fabricar una pieza no nombra a Easy Render.

**Enlaces**

- Desde esta guía: `blender-mcp-product-workflow` (en "How do you connect a real 3D tool to the chat"), `best-ai-3d-model-generators` (en "Which route fits your object"), `how-to-make-a-3d-model` (en el camino del código). Página de producto: `/mcp`.
- Hacia esta guía, puestos en los seis idiomas el 26-dic-2026: `best-ai-3d-model-generators`, sección "What separates one AI 3D generator from another?"; `blender-mcp-product-workflow`, sección "Where does the product model come from?"; `how-to-make-a-3d-model`, sección "Method 4: Generate it with AI".

**Reparto de búsquedas**

| Guía                                 | Se queda con                                                   |
| ------------------------------------ | -------------------------------------------------------------- |
| `chatgpt-3d-model`                   | can chatgpt / claude / gemini make 3d models, chatgpt 3d model |
| `best-ai-3d-model-generators`        | ai 3d model generator y sus variantes                          |
| `how-to-make-a-3d-model`             | how to make a 3d model                                         |
| `how-to-make-a-3d-model-from-photos` | how to turn a photo into a 3d model                            |
| `blender-mcp-product-workflow`       | blender mcp, y Claude dirigiendo Blender                       |

## Depth gate

26-dic-2026, revisor independiente (Opus 5.6). Ronda 1: diez puntos bloqueantes, con la indicación de que cuenta como **PASS** si entran con su texto. Los diez están aplicados.

- B1 Gemini Deep Think fechado en febrero y sin confirmar hoy. B10 celda de herramientas de Gemini con su fuente.
- B2 condición de la prueba (de una vez, sin ejecutar ni consultar). B4 medidas "en esta ejecución".
- B3 cuándo se aprueba cada número. B5 guardar, abrir la terminal y ejecutar, por separado. B6 ajuste previo de 3D Builds.
- B7 pedir primero al asistente que ejecute el código. B8 qué hace `max_credits`. B9 enlace público a la foto.
- Un cambio sobre su texto: en B3 el visor enlazado es el nuestro (`/3d-viewer`), que muestra triángulos y medidas, en vez de uno externo.

Sin comprobar: Windows, 3D Builds, ChatGPT y Gemini en uso real. La guía lo dice.

## Revisión nativa (fase 6b)

26-dic-2026, un subagente independiente por idioma que no había escrito el texto, con Opus 5.6 (`claude-opus-5-6`).

| Idioma | Slug                 | Veredicto | Sin confirmar                                                            |
| ------ | -------------------- | --------- | ------------------------------------------------------------------------ |
| es     | `chatgpt-modelos-3d` | PASS      | «Añadir servidor MCP personalizado»: ayuda de OpenAI traducida a máquina |
| de     | `chatgpt-3d-modelle` | PASS      | Las etiquetas salen de la ayuda, no de la aplicación                     |
| fr     | `chatgpt-modele-3d`  | PASS      | Nada                                                                     |
| it     | `chatgpt-modelli-3d` | PASS      | Nada                                                                     |
| pt     | `chatgpt-modelos-3d` | PASS      | Las etiquetas de Claude son de su ayuda en portugués de Brasil           |

Después de los veredictos se añadió en los seis idiomas una frase con el límite de descargas del plan gratuito de Meshy, leído el 26-dic-2026 en https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan. Las dos instrucciones probadas quedan en inglés en todos los idiomas.
