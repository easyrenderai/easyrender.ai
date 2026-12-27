# sketch-to-3d-model

## Intent and goals

- Fecha: sin asignar (la decide Jorge)
- Tema: making
- Título EN propuesto: `Sketch to 3D model: from a furniture drawing to a GLB`
- Descripción EN propuesta: `Turn a furniture or decor sketch into a 3D model: what the drawing must show, how to scan it, and when to trace it, use AI or use CAD.`

| Idioma     | Palabra clave                                                                                                      | Volumen/KD      | Slug                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------ | --------------- | ------------------------- |
| en         | sketch to 3d model (secundarias: sketch to 3d 150/sin dato, drawing to 3d model 90/2, 2d drawing to 3d model 70/0) | US 150/sin dato | `sketch-to-3d-model`      |
| es         | dibujo a 3d (secundaria: convertir dibujo en 3d, 0)                                                                | ES 10/sin dato  | `boceto-a-modelo-3d`      |
| de         | zeichnung in 3d umwandeln (secundaria: skizze in 3d umwandeln, 10/sin dato)                                        | DE 50/0         | `skizze-in-3d-modell`     |
| fr         | transformer un dessin en 3d (secundaria: croquis en 3d, 10/sin dato)                                               | FR 10/sin dato  | `croquis-en-modele-3d`    |
| it         | da disegno a 3d (secundaria: schizzo 3d, 0)                                                                        | IT 10/sin dato  | `da-schizzo-a-modello-3d` |
| pt (pt-PT) | esboço para modelo 3d                                                                                              | sin dato        | `esboco-para-modelo-3d`   |

En francés no usar «dessin en 3d» (600/0): quien lo busca quiere dibujos con ilusión óptica. El volumen está en EN y, algo, en DE; los otros cuatro idiomas salen por la regla de publicar en seis, no por tráfico.

**Intención.** Práctica: tengo un boceto de un mueble o de un objeto y quiero verlo en 3D.

**Frontera.** `how-to-make-a-3d-model` compara todos los métodos desde cero y `furniture-model-from-photo` parte de una pieza que existe. Esta guía parte de un dibujo de algo que todavía no existe. Un plano técnico con cotas es otro trabajo (CAD): se dice pronto y se da la salida.

**Objetivos del lector**

1. Preparar un dibujo que se entienda como volumen. Se mide: otra persona cuenta las mismas patas, cajones y baldas que el autor.
2. Elegir ruta: IA, calcar o CAD. Se mide: responde si necesita cotas exactas y si va a fabricar con el archivo.
3. Obtener un modelo con las proporciones del dibujo. Se mide: ancho dividido entre alto en la vista frontal, dibujo frente a modelo.

## Methods

**1. Preparar el dibujo**

1. Una sola pieza por hoja, completa y sin recortar.
2. Vista de tres cuartos: enseña frente, lado y tapa a la vez.
3. Contornos cerrados y trazo oscuro sobre papel blanco. Borra líneas de construcción, cotas y flechas.
4. Dibuja todas las patas. Si hay hueco debajo, que se vea.
5. Escribe los materiales aparte, no encima del dibujo: `oiled oak frame, woven cord seat`.
6. Si la trasera es distinta, haz otro dibujo para tu propia revisión.

**2. Digitalizarlo**

1. Escáner a 300 ppp: un A4 da 2480 × 3508 px.
2. Con iPhone: `Notes → Attachment → Scan Documents`, ajusta las esquinas y pulsa `Keep Scan`. Corrige la perspectiva; una foto torcida cambia las proporciones.
3. Recorta al dibujo con algo de margen. Deja 800 px o más en el lado corto.
4. Sube el contraste sin perder líneas finas.

**3. Ruta A: IA, con Easy Render**

1. Sube el dibujo como si fuera la foto y describe material y color en la caja de texto (`Describe it (optional)`).
2. Sale una vista previa gratis: la hoja de nueve vistas. El dibujo se trata como el diseño de un objeto macizo y se dibuja sombreado, sin trazos ni papel, manteniendo proporciones y partes.
3. Revisa las nueve: patas, cajones, huecos, trasera. La trasera es una propuesta, porque el dibujo no la enseña.
4. Si algo no coincide, corrige la hoja antes de generar.
5. Genera el modelo (token `{{renderCredits}}`). Si la generación falla, se devuelven los créditos.
6. Añade el tamaño real: escribes ancho, fondo o alto, y GLB, USDZ y AR lo usan.
7. Descarga GLB o USDZ, u OBJ, FBX y BLEND para seguir editando.

**4. Ruta B: calcar en Blender**

1. Vista frontal (`Numpad 1`). `Add → Image → Reference…` y elige el dibujo de frente.
2. En las propiedades de la imagen: `Depth: Front` y `Opacity` baja, para ver la malla a través.
3. Ajusta `Size` hasta que la pieza mida lo real. `Size` es el lado más largo de la imagen, en metros: tamaño real × píxeles del lado largo ÷ píxeles que ocupa la pieza. PENDIENTE (quien redacte, 2 min): el manual no dice que `Size` sea el lado más largo; comprobarlo midiendo un cubo de tamaño conocido sobre la imagen.
4. Con dos dibujos, frente y lado, pon uno en cada vista ortográfica.
5. Modela con cajas y cilindros sobre las líneas; después, biseles y materiales.

Sirve con dibujo de frente o de lado. Un tres cuartos a mano no se calca en vista ortográfica: úsalo solo como guía visual.

**5. Ruta C: calcar en SketchUp**

1. `File → Import`, `Use As Image`. El primer clic fija una esquina y el segundo, la escala.
2. `Camera → Standard Views → Top` y `Parallel Projection`. Traza encima y usa `Push/Pull`.
3. Recorta antes la imagen: SketchUp reduce las de más de 1024 × 1024 px.
4. `Match Photo` solo con piezas de ángulos rectos dibujadas en perspectiva correcta, desde una esquina a unos 45°.

**6. Ruta D: plano con cotas, en CAD**

- Fusion: `Insert → Canvas`; después, en `Canvases`, clic derecho y `Calibrate`: dos puntos y su distancia.
- FreeCAD: `Image Plane` y `Calibrate`, también con dos puntos.
- Aquí el dibujo es un fondo: las medidas se escriben, no se calcan. Es la ruta para fabricar.

**Qué elegir**

| Ruta        | Tiempo                     | Coste                                               | Calidad                          | Cuándo falla                                |
| ----------- | -------------------------- | --------------------------------------------------- | -------------------------------- | ------------------------------------------- |
| A. IA       | PENDIENTE de medir         | Vista previa gratis; modelo con `{{renderCredits}}` | Para enseñar, vender o ver en AR | Cotas exactas o fabricación                 |
| B. Blender  | PENDIENTE de medir         | Programa gratis, tu tiempo                          | La que sepas modelar             | Sin experiencia, o solo con un tres cuartos |
| C. SketchUp | PENDIENTE de medir         | Según plan: leer el precio el día de redactar       | Buena en muebles rectos          | Curvas y tapizados                          |
| D. CAD      | Más largo; sin dato propio | Según programa                                      | Medida exacta                    | Bocetos sin cotas                           |

## Errors

| Síntoma                                  | Causa                               | Arreglo                                                                        |
| ---------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------ |
| Sale una pata de menos o de más          | Una pata estaba tapada o sin cerrar | Redibujar las cuatro patas, con hueco entre ellas                              |
| Un hueco aparece macizo                  | No se distingue vacío de panel      | Dibujar lo que se ve detrás, o decirlo en la descripción                       |
| El material no es el que querías         | El dibujo solo tiene líneas         | Describir material y color en una frase                                        |
| Aparecen cotas o flechas como relieve    | Iban dentro del dibujo              | Borrarlas y volver a escanear                                                  |
| La pieza sale más ancha o más baja       | Foto del papel en ángulo            | Escanear en plano o corregir la perspectiva                                    |
| Dos piezas unidas                        | Varios dibujos en la misma hoja     | Recortar y subir una por una                                                   |
| La trasera no es la que imaginabas       | El boceto no la enseña              | Revisar la vista trasera de la hoja y corregir antes de generar                |
| En Blender la imagen desaparece al girar | Está limitada a una vista           | Revisar `Show In: Orthographic / Perspective` y desactivar `Only Axis Aligned` |
| En SketchUp el dibujo se ve borroso      | Superaba 1024 × 1024 px             | Recortar a la pieza antes de importar                                          |

## First-hand data

**Lo que existe en el código** (leído el 24-dic-2026)

- `packages/harness/src/sheet.ts`: `VIEWS` son nueve vistas (front, front-right, right, back-right, back, back-left, left, front-left, top). `DRAWING_RULE` pide tratar un dibujo como «the design of a real, solid, physical object», sin contornos, trazos ni textura de papel, y mantener proporciones y partes. La descripción del usuario se añade como guía de material y color.
- No hay en el repo ninguna generación documentada a partir de un boceto real. No escribir «probamos».

**Experimento hecho el 24-dic-2026: material de control**

- `Blender -b --factory-startup -P simple.py -- salida/` (Blender 5.2.3 LTS) crea una mesita de 6 cajas, 50 × 40 × 55 cm, y la dibuja a línea de frente y en tres cuartos, a 1200 × 1200 px. El GLB: 72 triángulos y 9.312 bytes.
- Son dibujos hechos desde un modelo, **no bocetos a mano**. Sirven porque se conoce la medida exacta: ancho/alto real 0,909.
- Comprobación aritmética de la escala (sin medir en la ventana de Blender): en el dibujo de frente la mesita ocupa 804 × 884 px, proporción 0,910. Con la fórmula del paso B3, 0,50 × 1200 ÷ 804 = 0,746 m de `Size`; el valor exacto de la cámara era 0,75.
- Etiquetas de Blender verificadas en local: `Add → Image → Reference…`, `Background…`, `Mesh Plane…`, `Empty Image`.
- Archivos: `docs/blog/drafts/evidence/sketch-to-3d-model/` (`side-front.webp`, `side-quarter.webp`, `side-table.glb`, `simple.py`).

**PENDIENTE antes de redactar: la prueba con bocetos**

PENDIENTE. Necesita créditos y el visto bueno de Jorge, y a alguien que dibuje a mano. Los dibujos deben ser del equipo, con permiso para publicarlos.

| Boceto                                                                          | Qué se comprueba                                           |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1. Silla en tres cuartos, tinta limpia, cuatro patas y respaldo de barrotes     | El caso bueno: patas, barrotes, huecos                     |
| 2. Aparador en tres cuartos, a lápiz, con cajones y materiales descritos aparte | Lápiz frente a tinta; si la descripción decide el material |
| 3. La misma silla del 1, solo de frente                                         | Qué cambia al no enseñar el lado                           |

Protocolo:

1. Escanear a 300 ppp y guardar el original sin retocar. Anotar píxeles y tipo de trazo.
2. Subir cada uno dos veces: sin descripción y con una frase de material.
3. En cada hoja, contar por vista patas, barrotes, cajones y tiradores. Anotar cuántas de las nueve coinciden con el dibujo.
4. Generar solo la mejor hoja de cada boceto. Anotar créditos, minutos, triángulos y bytes.
5. Medir ancho/alto en la vista frontal del modelo y compararlo con el dibujo 3, el único frontal.
6. Guardar todas las hojas, también las descartadas. Si aparece un fallo del producto, va a Jorge y no a la guía.

PENDIENTE (quien redacte, sin créditos): calcar el boceto 3 en Blender y en SketchUp con cronómetro, y anotar minutos y triángulos. Rellena la tabla «Qué elegir».

## Sources

Todas leídas el 24-dic-2026.

- Manual de Blender, imágenes de referencia (fuente oficial): https://projects.blender.org/blender/blender-manual/raw/branch/main/manual/modeling/empties.rst. `Depth: Front` con opacidad baja para modelar sobre una referencia; «Blends the image with the background». `docs.blender.org` devolvió 403: comprobar a mano la URL pública antes de enlazarla. Leído 24-dic-2026.
- SketchUp, imágenes 2D: https://help.sketchup.com/en/sketchup/importing-and-using-2d-images. Pasos de «Tracing an Image». Leído 24-dic-2026.
- SketchUp, tamaño de imagen: https://help.sketchup.com/en/sketchup/importing-and-exporting-image-files. Reduce las de más de 1024 × 1024 px. Leído 24-dic-2026.
- SketchUp, Match Photo: https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo. «works best with structures made mostly of right angles». Leído 24-dic-2026.
- Autodesk Fusion: https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-INSERT-CANVAS.htm y https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-SCALE-CANVAS.htm. «choose two points and specify the distance between them». Leído 24-dic-2026.
- FreeCAD: https://wiki.freecad.org/Std_Import. `Image Plane` y calibración con dos puntos. Leído 24-dic-2026.
- Apple, escanear con Notas: https://support.apple.com/en-us/108963. `Scan Documents`, ajustar esquinas, `Keep Scan`. Leído 24-dic-2026.

## SERP gaps

SERP de US «drawing to 3d model».

| Resultado       | Estado        | Cubre                                                                                          | Le falta                                  |
| --------------- | ------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------- |
| #2 neural4d.com | Abierto       | Página de herramienta; JPG y PNG                                                               | Escala, trasera, calcar                   |
| #3 the3dai.com  | Abierto       | Los mejores consejos: un objeto, contornos cerrados, tres cuartos; ejemplos de butaca y jarrón | Ruta sin IA y revisión para muebles       |
| #6 meshy.ai     | Abierto       | Un sujeto claro con contraste                                                                  | Ejemplo de mueble, dibujo y modelo juntos |
| #7 figuro.io    | Abierto       | Portada de un modelador web                                                                    | No trata el dibujo                        |
| #8 printpal.io  | Abierto       | Enfoque de impresión 3D                                                                        | Muebles, web, AR                          |
| #4 Reddit       | No abre       |                                                                                                |                                           |
| #9 canva.com    | No abre (403) |                                                                                                |                                           |

**Hueco:** ninguno de los abiertos explica cuándo NO usar IA, cómo calcar en Blender o SketchUp, qué hacer con un plano con cotas, ni cómo comprobar proporciones y patas.

## Creatives

1. **Hero.** `/blog/illustrations/sketch-to-3d-model/hero.webp`. Objeto: mecedora de fresno claro. Pie: `Illustration, not an easyrender result: ...`. Prompt:
   `Dark, technical 3D render, 16:9, 1280x720. A rocking chair with a spindle back, three-quarter view, split in two down the middle: the left half in real pale ash wood with visible grain, the right half in matte grey clay with a fine white wireframe mesh. White rim light, charcoal-to-black radial gradient background, dark glossy floor with contact shadow, one accent colour taken from the pale honey tone of the ash. No text, UI, numbers, logos, measurements or people.`
2. **Láminas de dibujo.** La misma mesita de frente y en tres cuartos, para explicar qué enseña cada vista. Fuente: `side-front.webp` y `side-quarter.webp`. Pie: dibujo a línea generado en Blender, no un boceto a mano.
3. **Captura real.** Blender con `side-front.png` como referencia y la malla encima, con `Depth` y `Opacity` visibles. Se hace en local, sin créditos.
4. **Imagen real.** PENDIENTE: boceto 1, su hoja de nueve vistas y el modelo, en fila. Fuente: la prueba.
5. **Diagrama nuevo `sketch-route`.** ¿Lleva cotas? ¿Se va a fabricar? ¿Sabes modelar? Salidas: CAD, calcar, IA. No repetir `method-decision-tree`.
6. **Lámina bien y mal.** Un dibujo listo y otro con contornos abiertos, cotas encima y dos piezas. Dibujada por el equipo.

## Outline and FAQ

Respuesta inicial (40-60 palabras): dibuja una pieza en tres cuartos con contornos cerrados, escanéala en plano y elige: IA para verla pronto, calcar si sabes modelar, CAD si hay cotas y se va a fabricar.

- **Can you turn a sketch into a 3D model?** Sí, por tres rutas; qué da cada una.
- **What must the drawing show?** Vista, contornos, patas, materiales; láminas.
- **How do you scan a drawing for 3D?** 300 ppp, Notas, recorte.
- **How do you turn a sketch into 3D with AI?** Pasos con Easy Render.
- **How do you model over a drawing in Blender or SketchUp?** Calcar y escala con la fórmula.
- **What if you have a technical drawing with dimensions?** CAD: otro trabajo.
- **Which route should you pick?** Tabla y diagrama.
- **What happened with three sketches?** PENDIENTE de la prueba; si no se hace, se quita.
- **How do you check the model against the sketch?** Conteo de partes y ancho/alto.
- **What goes wrong, and how do you fix it?** Tabla de errores.

FAQ (respuestas de 40-60 palabras)

1. Can I use a pencil sketch, or does it need ink? (responder con el resultado de la prueba: PENDIENTE)
2. Do I need to draw the back of the furniture?
3. Can AI read the dimensions written on my drawing? (orientar la respuesta a la función de tamaño real: escribes ancho, fondo o alto)
4. Can I send the model to a workshop to build the piece?
5. Which file should I download to keep editing?

**Enlaces**

- Salen a: `how-to-make-a-3d-model` (desde «Which route should you pick?»), `furniture-model-from-photo` (si la pieza ya existe), `import-furniture-models-into-sketchup` (tras descargar el GLB), `/compare/3d-modeler-vs-ai` (si se piensa en contratar).
- Página de producto: `/pricing`, en los seis idiomas.
- Deben enlazar aquí: `how-to-make-a-3d-model`, sección «Method 4: Generate it with AI»; `3d-modeling-cost`, FAQ «What changes if I already have CAD files?»; `furniture-model-from-photo`, sección «What must the photo show for each type of furniture?».

## Depth gate

Pendiente: se rellena en la fase 3.
