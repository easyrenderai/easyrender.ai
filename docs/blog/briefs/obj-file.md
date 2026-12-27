# obj-file

## Intent and goals

- Fecha: 2027-01-28 (calendario de dos por semana, pendiente del sí de Jorge)
- Tema: formats
- Título EN propuesto: `OBJ file: what it is, how to open it, why it looks grey`
- Descripción EN propuesta: `An OBJ file stores a 3D shape as plain text. See what each line means, which files must travel with it, and how to fix a grey model.`

| Idioma     | Palabra clave                                                | Volumen/KD                                  | Slug           |
| ---------- | ------------------------------------------------------------ | ------------------------------------------- | -------------- |
| en         | what is an obj file                                          | US 200/4 («obj file» a secas: sin dato)     | `obj-file`     |
| es         | archivo obj (secundaria: que es un archivo obj, 10/sin dato) | ES 40/0                                     | `archivo-obj`  |
| de         | obj datei (secundaria: was ist eine obj datei, 20/sin dato)  | DE 250/0                                    | `obj-datei`    |
| fr         | fichier obj                                                  | FR 100/0                                    | `fichier-obj`  |
| it         | file obj                                                     | IT 100/3                                    | `file-obj`     |
| pt (pt-PT) | ficheiro obj                                                 | sin dato en pt-PT (BR «arquivo obj»: 100/0) | `ficheiro-obj` |

**Intención.** Informativa: alguien ha recibido un `.obj`, no sabe qué es o lo ha abierto y lo ve gris.

**Frontera con las guías que ya existen** (cada una se queda con su consulta):

| Página            | Pregunta que contesta                                         | Qué no hace `obj-file`                                                         |
| ----------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `obj-file` (esta) | He RECIBIDO un OBJ: ¿qué es, cómo lo abro, por qué está gris? |                                                                                |
| `obj-vs-fbx`      | ¿Cuál de los dos ENVÍO y cómo lo exporto?                     | No compara con FBX ni repite los pasos de exportación (Path Mode Copy): enlaza |
| `3d-file-formats` | ¿Qué formato elijo entre todos?                               | No lleva tabla de formatos: enlaza                                             |
| `/3d-converter`   | «glb to obj» (US 1400/1), «obj to glb» (US 300/0)             | No optimiza para esas consultas: enlaza a la herramienta                       |
| `/3d-viewer`      | «obj viewer» (US 900/54)                                      | La cita como una de las formas de abrirlo                                      |

**Objetivos del lector**

1. Abrir el OBJ con su color. Se mide: la superficie muestra la textura, no un gris liso ni magenta.
2. Saber qué archivo falta antes de escribir al proveedor. Se mide: cada nombre tras `mtllib` y `map_Kd` existe en la carpeta, escrito igual.
3. Dejarlo al tamaño correcto. Se mide: el alto en el programa coincide con el alto real de la pieza.

## Methods

**1. Leer el archivo sin programa 3D (2 minutos)**

1. Haz una copia y ábrela con un editor de texto. Con archivos de muchos MB, mira solo las primeras líneas (`head -n 20 clay-vase.obj`).
2. Reconoce las líneas:

| Línea    | Qué guarda                                          | Ejemplo real del jarrón         |
| -------- | --------------------------------------------------- | ------------------------------- |
| `v`      | Posición de un vértice: x, y, z                     | `v -0.057315 0.377969 0.035796` |
| `vt`     | Coordenada de la textura                            | `vt 0.198217 0.337333`          |
| `vn`     | Dirección de la superficie, para la luz             | `vn 0.0415 -0.9708 -0.2361`     |
| `f`      | Una cara: v/vt/vn de cada esquina, contando desde 1 | `f 1/1/1 2/2/1 3/3/1`           |
| `mtllib` | Nombre del archivo de materiales                    | `mtllib clay-vase.mtl`          |
| `usemtl` | Material de las caras que siguen                    | `usemtl Material_0`             |

3. Busca `mtllib`. Abre ese MTL y busca `map_Kd`: es el nombre de la imagen de color.
4. Comprueba que los dos nombres existen en la carpeta.

**2. Abrirlo**

| Vía       | Pasos                                                                     | Cuándo conviene                     | Contrapartida                                                              |
| --------- | ------------------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------- |
| Navegador | `/3d-viewer`: arrastrar a la vez OBJ, MTL e imágenes                      | Ver qué ha llegado, sin instalar    | Solo en inglés y español; si sueltas únicamente el OBJ sale en gris neutro |
| Blender   | `File → Import → Wavefront (.obj)`: Scale 1.0, Forward Axis -Z, Up Axis Y | Medir, corregir y volver a exportar | Hay que instalarlo                                                         |
| Mac       | Vista Previa, que incluye OBJ en su lista de formatos                     | Un vistazo                          | PENDIENTE comprobar si enseña la textura (ver First-hand data)             |
| Windows   | 3D Viewer solo si ya estaba instalado                                     | Equipos que lo conservan            | Microsoft lo retiró de su tienda el 1-jul-2026                             |

**3. Recuperar el color**

1. Descomprime todo el ZIP antes de abrir nada. Dentro del ZIP las rutas pueden no resolverse.
2. Pon OBJ, MTL e imágenes juntos y vuelve a importar.
3. Si `map_Kd` lleva una ruta del ordenador de otra persona (`C:\Users\...`), deja solo el nombre de la imagen.
4. Si no hay línea `map_Kd`, el MTL no apunta a ninguna textura: pide la imagen y otra exportación.
5. Si tienes la imagen y no el MTL, en Blender conecta una `Image Texture` al `Base Color` del material. Funciona si el OBJ tiene líneas `vt`.

**4. Ponerlo a escala**

1. Pregunta en qué unidad se exportó: el archivo no lo dice.
2. Importa y mira `Dimensions` en Blender. 1 unidad del archivo entra como 1 metro.
3. Si estaba en centímetros, reimporta con `Scale` 0.01; en milímetros, 0.001.

**5. Cuándo pedir un GLB en su lugar.** Para web o AR, o si solo quieres un archivo. El OBJ encaja cuando el programa de destino no abre GLB o hace falta la malla en texto. La tabla completa está en `3d-file-formats`.

**Contrapartidas del OBJ**

- A favor: texto legible, soporte muy amplio, sin software de pago.
- En contra: varios archivos que se separan, sin unidades, sin animación ni esqueleto, y más peso en disco (medición abajo).

## Errors

| Síntoma                                  | Causa                                                 | Arreglo                                                  |
| ---------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------- |
| Se ve gris liso                          | Falta el MTL o tiene otro nombre que el de `mtllib`   | Juntar los archivos y restaurar el nombre original       |
| Se ve magenta en Blender                 | El MTL está, pero falta la imagen de `map_Kd`         | Poner la imagen al lado con el nombre exacto, reimportar |
| Gris aunque OBJ y MTL están juntos       | El MTL no tiene `map_Kd`: la textura no se exportó    | Pedir la imagen y reexportar con las texturas en disco   |
| Mide 40 metros                           | Se exportó en centímetros y el programa lee metros    | Importar con Scale 0.01                                  |
| Aparece tumbado                          | El programa de origen usa otro eje vertical           | Cambiar Up Axis y Forward Axis al importar               |
| La textura sale como manchas sin sentido | Faltan las líneas `vt` o la imagen es de otra versión | Buscar `vt` en el OBJ; pedir la pareja correcta          |
| Se ve con facetas                        | No hay `vn` o el sombreado es plano                   | En Blender, Shade Smooth o Shade Auto Smooth             |
| No hay animación                         | El formato no la contiene                             | Pedir GLB o FBX                                          |

## First-hand data

**Lo que existe**

- Modelo de partida: `apps/web/public/showcase/clay-vase.glb`, 308.468 bytes, 14.590 triángulos, 8.406 vértices, 1 textura WebP de 1024×1024.

**Experimentos hechos el 24-dic-2026** (Blender 5.2.3 LTS, sin interfaz; todo en local)

1. _Exportación directa._
   `Blender -b --factory-startup -P convert.py -- clay-vase.glb clay-vase.obj`, con `bpy.ops.wm.obj_export(path_mode='COPY', forward_axis='NEGATIVE_Z', up_axis='Y')`.
   Resultado: OBJ de 1.484.923 bytes y MTL de 237 bytes **sin `map_Kd`**. La imagen seguía empaquetada en la sesión de Blender y no se escribió.
2. _Con la textura guardada antes como PNG._ OBJ de 1.484.923 bytes, MTL de 234 bytes con `map_Kd clay-vase-color.png` y PNG de 899.037 bytes. Las tres piezas en ZIP: 1.366.491 bytes.

Primeras líneas del OBJ:

```
# Blender 5.2.3 LTS
# www.blender.org
mtllib clay-vase.mtl
o geometry_0
v -0.057315 0.377969 0.035796
v -0.050067 0.376298 0.043942
v -0.054349 0.377203 0.039469
```

MTL completo:

```
# Blender 5.2.3 LTS MTL File: 'None'
# www.blender.org

newmtl Material_0
Ns 0.000000
Ka 1.000000 1.000000 1.000000
Ks 0.500000 0.500000 0.500000
Ke 0.000000 0.000000 0.000000
Ni 1.500000
d 1.000000
illum 2
map_Kd clay-vase-color.png
```

| Tipo de línea | Número | Bytes   | Parte del OBJ |
| ------------- | ------ | ------- | ------------- |
| `f`           | 14.590 | 684.058 | 46,1 %        |
| `vn`          | 14.583 | 372.041 | 25,1 %        |
| `v`           | 8.406  | 252.204 | 17,0 %        |
| `vt`          | 8.406  | 176.526 | 11,9 %        |

3. _Abrir el mismo OBJ tres veces en Blender, misma cámara y luz (Cycles)._

| Carpeta            | Qué se ve                         | Mensaje de Blender          |
| ------------------ | --------------------------------- | --------------------------- |
| OBJ + MTL + PNG    | Barro claro con sus marcas        | Ninguno                     |
| Solo OBJ           | Gris liso; la forma está completa | `cannot read from MTL file` |
| OBJ + MTL, sin PNG | Magenta                           | `Cannot load image file`    |

En los tres casos: 14.590 triángulos y 0,35 × 0,40 × 0,35 m. Solo cambia el color.
4. _Sin MTL en three.js 0.187._ `OBJLoader` carga los 14.590 triángulos con un material blanco (`ffffff`). El tono, gris o blanco, lo pone cada programa.
5. _Unidades._ Una caja escrita a mano, pensada como 40 × 45 × 35 cm: 17 líneas y 172 bytes, 8 `v` y 6 `f`. Blender la abre como 40 × 45 × 35 **metros**; con Scale 0.01 da 0,40 × 0,45 × 0,35 m. Sirve como ejemplo mínimo en la guía.
6. _Miniatura de Quick Look, macOS 14.6.1 (`qlmanage -t`)._ Con el conjunto completo sale una silueta blanca, sin textura ni sombreado; con el OBJ solo, un modelo gris sombreado. Es la miniatura, no la app Vista Previa.

Guardado en `docs/blog/drafts/evidence/obj-file/`: el tríptico en WebP y los scripts `export_png2.py` (exporta con la textura en disco), `reopen.py` (abre las tres carpetas) y `units.py` (la caja). Los OBJ se regeneran con esos scripts.

**PENDIENTE antes de redactar**

- PENDIENTE (quien redacte, 5 min, Mac): abrir las tres carpetas en Vista Previa y anotar versión de macOS y qué se ve.
- PENDIENTE (quien redacte, 10 min): soltar las tres carpetas en `/3d-viewer` en local y capturar el resultado.
- PENDIENTE (opcional, alguien con Windows 11): qué se ofrece al hacer doble clic en un `.obj`.

## Sources

Todas leídas el 24-dic-2026.

- Library of Congress, OBJ: https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml. Texto plano; «first used by Wavefront Technologies around 1990»; sin animación ni esqueletos; tipo de medio `model/obj`; el color por vértice es una convención posterior. Leído 24-dic-2026.
- Library of Congress, MTL: https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml. «companion file for one or more Wavefront OBJ files»; la mayoría de programas lo espera en la misma carpeta. Leído 24-dic-2026.
- Copia de la especificación OBJ: https://paulbourke.net/dataformats/obj/. `v`, `vt`, `vn`, `f v/vt/vn`, numeración desde 1; «If a material name is not specified, a white material is used». En el texto no aparece ninguna unidad de longitud. Leído 24-dic-2026.
- Copia de la especificación MTL: https://paulbourke.net/dataformats/mtl/. `newmtl`, `Kd`, `map_Kd`, `d`, `illum`. Leído 24-dic-2026.
- Manual de Blender (fuente oficial): https://projects.blender.org/blender/blender-manual/raw/branch/main/manual/files/import_export/obj.rst. «There is no support for armatures, lights, cameras, empty objects, parenting, or transformations»; opciones Scale, Forward/Up Axis y Path Mode. `docs.blender.org` devolvió 403: comprobar a mano la URL pública antes de enlazarla. Leído 24-dic-2026.
- Apple, formatos de Vista Previa: https://support.apple.com/en-gb/guide/preview/prvwenxw4tm2/mac. Incluye «Wavefront OBJ (.obj)». Leído 24-dic-2026.
- Microsoft, funciones retiradas: https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features. 3D Viewer «was removed from the Microsoft Store on July 1, 2026»; 3D Builder, sin soporte desde julio de 2024 y retirado. Leído 24-dic-2026.
- Microsoft, recursos: https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features-resources. Lo ya instalado sigue funcionando. Leído 24-dic-2026.

## SERP gaps

El paquete trae la SERP de DE «obj datei»; no hay SERP de EN para «what is an obj file».

| Resultado                                         | Estado                                             | Cubre                                       | Le falta                            |
| ------------------------------------------------- | -------------------------------------------------- | ------------------------------------------- | ----------------------------------- |
| #3 de.wikipedia.org                               | Abierto                                            | Estructura, cubo de ejemplo                 | Abrirlo, gris, unidades, pesos      |
| #4 3d-scantech.com/de                             | Abierto                                            | Estructura, unidades de pasada, comparación | Arreglo del modelo gris             |
| #5 adobe.com (leída la versión EN)                | Abierto                                            | Qué es, MTL, ventajas                       | Archivo real, unidades, gris, pesos |
| #6 bechtle-plm.de                                 | Abierto                                            | Glosario breve, SOLIDWORKS                  | MTL, unidades                       |
| #8 meshy.ai/de (visor OBJ)                        | Abierto                                            | Abre el `.obj` suelto en gris               | Cómo recuperar el color             |
| #7 free3d.com                                     | No abre (403)                                      |                                             |                                     |
| #9 chip.de                                        | No abre                                            |                                             |                                     |
| #10 Chrome Web Store                              | No abierto (redirige a un aviso de consentimiento) |                                             |                                     |
| makeuseof.com (EN, búsqueda propia, sin posición) | Abierto                                            | Abrir y convertir                           | No menciona el MTL ni las unidades  |

**Hueco:** ninguna página abierta enseña un OBJ real junto a lo que se ve al faltar cada archivo, ni la prueba de unidades. Tampoco vimos que avisaran de la retirada de 3D Viewer.

## Creatives

1. **Hero.** `/blog/illustrations/obj-file/hero.webp`. Objeto: rompecabezas de madera entrelazada (burr puzzle). Pie: `Illustration, not an easyrender result: ...`. Prompt:
   `Dark, technical 3D render, 16:9, 1280x720. An interlocking wooden burr puzzle, assembled, three-quarter view, split in two down the middle: the left half in real oiled walnut and maple with visible end grain, the right half in matte grey clay with a fine white wireframe mesh. White rim light, charcoal-to-black radial gradient background, dark glossy floor with contact shadow, one accent colour taken from the warm walnut. No text, UI, numbers, logos, measurements or people.`
2. **Render real, tríptico.** El jarrón abierto con todo, sin MTL y sin PNG. Fuente: `docs/blog/drafts/evidence/obj-file/vase-obj-three-states.webp` (1920×640). La toma es nueva; `clay-vase` ya sale en otras guías con cuatro vistas y con frontal y trasera, así que hay que confirmar contra `images.ts` que la cámara no coincide. Si coincide, repetir desde arriba con `reopen.py`.
3. **Captura real.** El OBJ en un editor de texto, primeras 12 líneas. Fuente: el OBJ que genera `export_png2.py`.
4. **Diagrama nuevo `obj-links`.** OBJ → `mtllib` → MTL → `map_Kd` → PNG, con el síntoma si se rompe cada enlace. No repetir `glb-anatomy`.
5. **Diagrama de barras.** Reparto de bytes por tipo de línea. Fuente: tabla del experimento.
6. **Captura real.** Blender con la caja de 172 bytes a 40 m y, al lado, con Scale 0.01.

## Outline and FAQ

Respuesta inicial (40-60 palabras): el OBJ guarda la forma en texto; el color va en un MTL y en imágenes aparte; si falta uno, sale gris.

- **What is an OBJ file?** Definición y origen, con LoC.
- **What is inside an OBJ file?** Primeras líneas reales y tabla de líneas.
- **Which files must come with an OBJ?** Cadena OBJ, MTL, imagen y diagrama.
- **How do you open an OBJ file?** Navegador, Blender, Mac y Windows, con el cambio de 2026.
- **Why does my OBJ look grey or pink?** Tríptico y arreglo.
- **Why is my OBJ the wrong size?** Caja de 172 bytes.
- **How big is an OBJ file?** Bytes por línea; GLB de 308.468 frente a ZIP de 1.366.491, aclarando que la textura pasó de WebP a PNG.
- **What goes wrong with an OBJ, and how do you fix it?** Tabla de errores.
- **When should you ask for a GLB instead?** Criterio breve y enlace.

FAQ (respuestas de 40-60 palabras)

1. Can I open an OBJ file without the MTL?
2. Does an OBJ file store units?
3. Can I edit an OBJ file in a text editor?
4. Can an OBJ file hold colour without a texture? (`Kd`, y color por vértice como convención posterior)
5. Can I delete the MTL file?

«Can an OBJ carry animation?» ya está en dos guías: aquí basta una frase, no una FAQ.

**Enlaces**

- Salen a: `obj-vs-fbx` (desde «Which files must come with an OBJ?»), `3d-file-formats` y `glb-file` (desde «When should you ask for a GLB instead?»), `import-furniture-models-into-sketchup` (desde el tamaño).
- Página de producto: `/3d-viewer` y `/3d-converter` en EN y ES. En DE, FR, IT y PT esas herramientas no existen: enlazar `/learn`.
- Enlazan aquí: puestos el 26-dic-2026, ver «SEO e interlinking».

## SEO e interlinking (fase 4)

26-dic-2026. Las búsquedas salen de una herramienta que solo da resultados de EE. UU. y sin posiciones, y que no muestra ni el fragmento destacado ni "Otras preguntas". **Las páginas de resultados de España, Alemania, Francia, Italia y Portugal siguen sin verse**: lo de otros idiomas es orientativo.

**Búsquedas y qué sale**

| Búsqueda                            | Qué sale                                                                                                               | Qué parte de la guía responde                  |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| what is an obj file                 | Definiciones: Adobe, Lenovo, FileInfo, fileformat.com, Library of Congress, Wikipedia, MakeUseOf                       | La apertura y la primera sección               |
| obj file                            | Referencias del formato: Wikipedia, Library of Congress y apuntes de universidades                                     | "What is inside an OBJ file?"                  |
| how to open obj file                | Listas de programas (FileInfo, FilExt, Adobe) y visores de otras herramientas (Meshy, Tripo)                           | "How do you open an OBJ file?"                 |
| obj gris, sin textura, falta el mtl | Solo foros e incidencias: Autodesk, SketchUp, Sweet Home 3D, Blender, Roblox                                           | "Why does my OBJ look grey, white or pink?"    |
| what is an mtl file                 | Library of Congress, FileInfo, fileformat.com, Virtuall                                                                | La tabla de archivos y una FAQ (propuesta G)   |
| es, de, fr, it, pt                  | FileInfo, fileformat.com, Lenovo y Hyper3D traducidos; en alemán, giga.de. Casi todos juntan "qué es" y "cómo abrirlo" | Apertura, tabla de archivos y sección de abrir |

**Qué puede ganar.** "obj file" a secas es difícil: domina la referencia técnica. La baza es el modelo gris: ahí solo salen foros, y ninguna de las cinco páginas leídas (Adobe, FileInfo, Hyper3D, MakeUseOf, giga.de) explica por qué pasa. La segunda es Windows: Hyper3D todavía recomienda Paint 3D y FileInfo aún enseña 3D Builder, los dos retirados de la tienda. Es tráfico informativo: quien llega tiene un archivo, no una foto que subir.

**Primera pregunta:** qué es, en dos frases. Después, qué debe acompañarlo, cómo abrirlo y por qué sale gris.

**Orden: se mantiene.** Quien busca "what is" o "how to open" no pide las líneas `v` y `f`. Quien busca "obj file" a secas a veces sí, y para él basta un enlace interno desde la primera sección. Subir una pantalla de anatomía retrasaría lo único que nadie más resuelve.

**Propuestas para el inglés** (sin aplicar; texto exacto en el informe)

- A. Título en forma de pregunta, como el de `glb-file`.
- B. Descripción que termina en recuperar el color.
- C. Apertura que también dice cómo abrirlo y usa la palabra "textures".
- D. Primera sección: la definición con la Library of Congress pasa delante de la tabla, con un salto a la anatomía.
- E. H2 del color con "no texture", que es como se busca. El borrador dice casi siempre "picture".
- F. Windows: añadir que Paint 3D y 3D Builder tampoco están en la tienda.
- G. FAQ "What is an MTL file?" en lugar de "Can I delete the MTL file?".
- H. FAQ nueva sobre los `.obj` de Visual Studio, que no son modelos 3D.
- I. Cierre: el texto invita a soltar un OBJ en el visor, pero el botón de la caja sube una foto.

**Reparto entre páginas**

| Página            | Su trabajo                                              | Roce                                                                                        |
| ----------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `obj-file`        | He recibido un OBJ: qué es, abrirlo, recuperar el color |                                                                                             |
| `obj-vs-fbx`      | Voy a enviar uno: cuál y cómo exportarlo                | Su tabla de errores trata el gris en una fila, desde el lado de quien exporta. No ampliarla |
| `3d-file-formats` | Elegir entre todos los formatos                         | Ninguno si aquí no entra tabla de formatos ni STL                                           |
| `glb-file`        | Qué es un GLB y cómo revisarlo                          | La sección "When should you ask for a GLB instead?" se queda en un párrafo y enlaza         |
| `/3d-viewer`      | "obj viewer"                                            | No usar "OBJ viewer" en título, H2 ni ancla                                                 |
| `/3d-converter`   | "glb to obj", "obj to glb"                              | El H3 sigue siendo "Save it as one file", sin "OBJ to GLB"                                  |

**Slugs, títulos y descripciones.** Se confirman los slugs del brief.

| Idioma | Slug           | Título (H1)                                                            |
| ------ | -------------- | ---------------------------------------------------------------------- |
| en     | `obj-file`     | What is an OBJ file? How to open it and fix a grey model (propuesta A) |
| es     | `archivo-obj`  | Archivo OBJ: qué es, cómo abrirlo y por qué se ve gris                 |
| de     | `obj-datei`    | Was ist eine OBJ-Datei? Öffnen und graue Modelle reparieren            |
| fr     | `fichier-obj`  | Fichier OBJ : le comprendre, l’ouvrir, corriger le gris                |
| it     | `file-obj`     | File OBJ: cos’è, come aprirlo e perché appare grigio                   |
| pt-PT  | `ficheiro-obj` | Ficheiro OBJ: o que é, como o abres e porque fica cinzento             |

- en: `What an OBJ file is, how to open it on Windows, Mac or in a browser, which files must come with it, and how to get the colour back if it looks grey.`
- es: `Qué es un archivo OBJ, cómo abrirlo en Windows, Mac o el navegador, qué archivos deben acompañarlo y cómo recuperar el color si el modelo sale gris.`
- de: `Was eine OBJ-Datei ist, wie du sie unter Windows, am Mac oder im Browser öffnest, was dazugehört und wie die Farbe zurückkommt, wenn alles grau ist.`
- fr: `Ce qu’est un fichier OBJ, comment l’ouvrir sous Windows, sur Mac ou dans le navigateur, quels fichiers l’accompagnent et que faire si le modèle est gris.`
- it: `Cos’è un file OBJ, come aprirlo su Windows, Mac o nel browser, quali file devono accompagnarlo e come recuperare il colore se il modello è grigio.`
- pt-PT: `O que é um ficheiro OBJ, como o abrir no Windows, no Mac ou no navegador, que ficheiros o acompanham e como recuperar a cor se o modelo ficar cinzento.`

El alemán va en pregunta porque "was ist eine obj datei" es su secundaria. Los demás empiezan por su palabra clave.

**Enlaces hacia esta guía**, tres por idioma, puestos el 26-dic-2026. Hasta el 28 de enero salen como texto y las frases se entienden igual:

- `obj-vs-fbx`, "What goes wrong, and how do you fix it?": última frase del cierre, para quien recibió el archivo.
- `3d-file-formats`, "What does each format actually store?": párrafo propio tras el del OBJ, con el ancla "what an OBJ file is…".
- `import-furniture-models-into-sketchup`, "What goes wrong when importing furniture into SketchUp?": párrafo propio, para quien solo tiene un OBJ y necesita un GLB.

Sustituye a `glb-file`, que el brief proponía y ya recibió enlaces de guías anteriores.

**Enlaces internos que salen, para traducir**

| en                                             | es                                          | de                                            | fr                                            | it                                       | pt                                      |
| ---------------------------------------------- | ------------------------------------------- | --------------------------------------------- | --------------------------------------------- | ---------------------------------------- | --------------------------------------- |
| `/learn/glb-file`                              | `/es/guias/archivo-glb`                     | `/de/ratgeber/glb-datei`                      | `/fr/guides/fichier-glb`                      | `/it/guide/file-glb`                     | `/pt/guias/ficheiro-glb`                |
| `/learn/obj-vs-fbx`                            | `/es/guias/obj-vs-fbx`                      | `/de/ratgeber/obj-vs-fbx`                     | `/fr/guides/obj-vs-fbx`                       | `/it/guide/obj-vs-fbx`                   | `/pt/guias/obj-vs-fbx`                  |
| `/learn/3d-file-formats`                       | `/es/guias/formatos-de-archivo-3d`          | `/de/ratgeber/3d-dateiformate`                | `/fr/guides/formats-de-fichiers-3d`           | `/it/guide/formati-file-3d`              | `/pt/guias/formatos-de-ficheiros-3d`    |
| `/learn/import-furniture-models-into-sketchup` | `/es/guias/importar-muebles-3d-en-sketchup` | `/de/ratgeber/moebel-in-sketchup-importieren` | `/fr/guides/importer-des-meubles-3d-sketchup` | `/it/guide/importare-mobili-3d-sketchup` | `/pt/guias/importar-moveis-3d-sketchup` |
| `/learn/how-to-make-a-3d-model`                | `/es/guias/como-hacer-un-modelo-3d`         | `/de/ratgeber/3d-modell-erstellen`            | `/fr/guides/comment-faire-un-modele-3d`       | `/it/guide/come-creare-un-modello-3d`    | `/pt/guias/como-criar-um-modelo-3d`     |
| `/3d-viewer`                                   | `/es/visor-3d`                              | texto, sin enlace                             | texto, sin enlace                             | texto, sin enlace                        | texto, sin enlace                       |
| `/3d-converter`                                | `/es/convertidor-3d`                        | texto, sin enlace                             | texto, sin enlace                             | texto, sin enlace                        | texto, sin enlace                       |
| no hace falta                                  | no hace falta                               | `/de/preise`                                  | `/fr/tarifs`                                  | `/it/prezzi`                             | `/pt/precos`                            |

**Visor y convertidor en de, fr, it y pt.** Esas páginas solo existen en inglés y español. Las traducciones dan la dirección como texto, en formato de código, con el aviso de que está en inglés, igual que las guías anteriores, y copian los botones en inglés, que es lo que verá el lector. En español los botones son **Convertir a** y **Convertir a GLB**.

**de**

- Paso 1: `Öffne den kostenlosen 3D-Viewer von Easy Render unter easyrender.ai/3d-viewer. Die Seite ist auf Englisch, du ziehst dort aber nur deine Dateien hinein.`
- Imagen que falta: `Fehlt ein Bild, meldet der Viewer **Not found among the files you dropped** und nennt den Dateinamen.`
- Un solo archivo: `Öffne den kostenlosen 3D-Konverter unter easyrender.ai/3d-converter (Seite auf Englisch) und zieh die OBJ, die MTL und die Bilder zusammen hinein. Wähl unter **Convert to** das Format **GLB** und klick auf **Convert to GLB**. Die neue Datei landet mit der Farbe in deinem Download-Ordner.`
- Precio: `Was ein Modell aus einem Foto kostet, zeigen die [Easy-Render-Preise](/de/preise).`

**fr**

- Paso 1: `Ouvre easyrender.ai/3d-viewer, la visionneuse 3D gratuite d’Easy Render. La page est en anglais, mais tu n’as qu’à y déposer tes fichiers.`
- Imagen que falta: `S’il manque une image, la visionneuse affiche **Not found among the files you dropped** et donne son nom.`
- Un solo archivo: `Ouvre easyrender.ai/3d-converter, le convertisseur 3D gratuit (page en anglais), et déposes-y ensemble l’OBJ, le MTL et les images. Sous **Convert to**, choisis **GLB**, puis clique sur **Convert to GLB**. Le nouveau fichier arrive dans ton dossier de téléchargements, couleur comprise.`
- Precio: `Le prix d’un modèle créé à partir d’une photo est indiqué dans les [tarifs d’Easy Render](/fr/tarifs).`

**it**

- Paso 1: `Apri il visualizzatore 3D gratuito di Easy Render su easyrender.ai/3d-viewer. La pagina è in inglese, ma devi solo trascinarci i tuoi file.`
- Imagen que falta: `Se manca un’immagine, il visualizzatore scrive **Not found among the files you dropped** e ne indica il nome.`
- Un solo archivo: `Apri il convertitore 3D gratuito su easyrender.ai/3d-converter (pagina in inglese) e trascinaci insieme l’OBJ, l’MTL e le immagini. Sotto **Convert to** scegli **GLB**, poi fai clic su **Convert to GLB**. Il nuovo file arriva nella cartella dei download, con il colore dentro.`
- Precio: `Quanto costa un modello creato da una foto è scritto nei [prezzi di Easy Render](/it/prezzi).`

**pt**

- Paso 1: `Abre o visualizador 3D gratuito do Easy Render em easyrender.ai/3d-viewer. A página está em inglês, mas só tens de arrastar para lá os teus ficheiros.`
- Imagen que falta: `Se faltar uma imagem, o visualizador mostra **Not found among the files you dropped** e diz o nome dela.`
- Un solo archivo: `Abre o conversor 3D gratuito em easyrender.ai/3d-converter (página em inglês) e arrasta para lá o OBJ, o MTL e as imagens, tudo junto. Em **Convert to**, escolhe **GLB** e clica em **Convert to GLB**. O ficheiro novo vai para a pasta das transferências, já com a cor.`
- Precio: `O custo de um modelo feito a partir de uma fotografia está nos [preços do Easy Render](/pt/precos).`

La frase del precio va al final de "When should you ask for a GLB instead?". Hace falta: `guide-limits.test.ts` exige un enlace a una página de producto, y sin visor ni convertidor esas cuatro versiones se quedarían sin ninguno.

**Fuentes, comprobadas el 26-dic-2026.** Las ocho abren y dicen lo que se cita, incluida la página pública del manual de Blender que antes daba 403. En las traducciones cambia el código de idioma:

- Apple: `support.apple.com/{es-es,de-de,fr-fr,it-it,pt-pt}/guide/preview/prvwenxw4tm2/mac`. Todas nombran el OBJ.
- Microsoft: `learn.microsoft.com/{es-es,de-de,fr-fr,it-it,pt-pt}/windows/whats-new/deprecated-features` y `…/deprecated-features-resources`. La segunda ya recoge la retirada de julio en los cinco idiomas; la primera abre, sin leer su traducción.
- Blender: `docs.blender.org/manual/{es,de,fr,it,pt}/5.2/files/import_export/obj.html`. Abren; puede haber partes sin traducir.
- Library of Congress y Paul Bourke: en inglés en todos los idiomas.
- Para la propuesta H: `learn.microsoft.com/en-us/cpp/build/reference/dot-obj-files-as-linker-input`.

## Depth gate

Pendiente: se rellena en la fase 3.

## Depth gate (guía 10)

26 dic 2026, revisor independiente: FAIL con seis puntos, todos aplicados tal como los propuso (PASS condicionado a ello).

1. Volver a importar en la misma escena de Blender deja el modelo rosa: el paso final empieza en un archivo nuevo.
2. Imágenes en una subcarpeta: se dejan donde están; para el visor se copian junto al OBJ.
3. Cómo abrir un OBJ o un MTL en un editor de texto y cómo ver las extensiones antes de renombrar.
4. **Shade Smooth** no corrige un OBJ con líneas `vn` planas; pestaña de material vacía: **New**.
5. «Otros programas usan blanco, gris o negro» no tenía pruebas suficientes: «otros colores», también en el diagrama.
6. Tras convertir, abrir el GLB y mirar el color.

También entraron los puntos menores. Sin comprobar: Windows, si Vista Previa muestra la textura, y abrir un OBJ en el móvil (no se afirma nada).

## Native review

26 dic 2026. Un agente independiente por idioma (Opus 5.6), distinto del que escribió.

| Idioma | Slug           | Veredicto |
| ------ | -------------- | --------- |
| es     | `archivo-obj`  | PASS      |
| de     | `obj-datei`    | PASS      |
| fr     | `fichier-obj`  | PASS      |
| it     | `file-obj`     | PASS      |
| pt     | `ficheiro-obj` | PASS      |

Los títulos y descripciones finales son los de cada guía: en francés y portugués cambiaron en la revisión respecto a la tabla de SEO.

Sin confirmar en pantalla: los menús de Windows (extensiones y Bloc de notas), «Abrir con > Otra» en Finder y las etiquetas de Blender, que salen de sus archivos de idioma.
