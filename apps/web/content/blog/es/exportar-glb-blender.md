---

group: "blender-export-glb"
topic: formats
title: "Cómo exportar un GLB desde Blender con texturas"
description: "Exporta un GLB desde Blender con sus texturas: el material y los ajustes de exportación que funcionan, cómo reabrirlo y cómo arreglar el color perdido."
date: 2026-12-04
updated: 2026-12-04
author: Jorge Rodríguez
authorType: person
keyword: "exportar glb blender"
cta: "¿Aún no tienes la escena en Blender? Sube una foto del producto y revisa gratis los ángulos antes de generar el GLB."
---

Para exportar un GLB con texturas desde Blender, conecta los mapas de imagen a un **BSDF Principista** y ve a **Archivo → Exportar → glTF 2.0**. Elige **glTF Binario (.glb)** y reimporta el archivo en una escena nueva antes de enviarlo. Si el modelo se abre pero sale liso o blanco, revisa primero la conexión del **Color base**.

![Ilustración de un altavoz de estantería, con la mitad izquierda pintada en gris azulado y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/blender-export-glb/hero.webp "Ilustración, no un resultado de Easy Render: un altavoz dibujado mitad con su acabado pintado y mitad como la malla que lleva una exportación GLB.")

## ¿Qué preparas antes de exportar?

Un GLB guarda triángulos, materiales, texturas y animación, y nada que Blender solo calcule sobre la marcha. El [manual del exportador glTF de Blender](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) explica que los cuadriláteros y los n-gonos se convierten en triángulos, y que las curvas y otros datos que no son malla hay que convertirlos antes.

Si quien recibe el modelo te pide otro formato, [OBJ o FBX](/es/guias/obj-vs-fbx) explica qué conserva cada uno.

1. **Convierte lo que no sea malla.** Los textos, las curvas y las metabolas necesitan **Objeto → Convertir → Malla**, o no viajarán en el archivo.
2. **Aplica rotación y escala.** Pulsa **Ctrl+A → Todas las transformaciones** en cada objeto para que el archivo no arrastre un giro perdido o una escala de 0,01.
3. **Revisa la orientación de las caras.** En modo Edición, **Malla → Normales → Recalcular hacia fuera** (_Recalculate Outside_) corrige las caras invertidas que en un visor salen como manchas negras.
4. **Pon nombre a objetos y materiales.** Con nombres claros es más fácil revisar el archivo reimportado y leer el glTF si alguien lo inspecciona.
5. **Guarda una copia del `.blend`.** El GLB es un archivo de entrega. Conserva la escena editable para el siguiente cambio.

## ¿Qué ajustes de material se conservan al exportar?

Abre el espacio de trabajo **Sombreado** y selecciona el objeto. En el editor de nodos, comprueba que un **BSDF Principista** llega a la salida del material y revisa cada mapa con la tabla.

| Mapa                   | Dónde se conecta                                                  | Qué revisar                                                |
| ---------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- |
| Color base             | Textura de imagen a **Color base**                                | Que sea la imagen correcta y tenga coordenadas UV          |
| Normales               | Textura de imagen, nodo **Mapa de normales** y entrada **Normal** | Imagen en **Non-Color** y el nodo en espacio tangente      |
| Metalizado y rugosidad | Canal verde a Rugosidad, canal azul a Metalizado                  | Imagen en **Non-Color** y cada canal en su entrada         |
| Oclusión ambiental     | Canal rojo a un nodo **glTF Material Output**                     | Opcional: Blender no la muestra, pero el archivo la guarda |

El manual recomienda separar un mapa combinado con el nodo **Separar color** y llevar el verde a Rugosidad y el azul a Metalizado. Esa es la disposición de glTF, así que el exportador copia la imagen tal cual en lugar de reconstruirla.

Si el acabado depende de ruido procedural o de nodos que el exportador no interpreta, hornéalo primero en mapas de imagen y conéctalos como en la tabla. El [panel de horneado de Cycles](https://docs.blender.org/manual/en/5.2/render/cycles/baking.html) hornea color, normales y rugosidad. Prueba con un material antes de rehacerlos todos.

## ¿Qué ajustes de exportación conviene usar?

Abre **Archivo → Exportar → glTF 2.0 (.glb/.gltf)**. Estos son los ajustes que usamos en una primera exportación de un modelo de producto; entre paréntesis, el nombre en la interfaz en inglés.

| Sección         | Ajuste                                     | Valor para la primera exportación                 |
| --------------- | ------------------------------------------ | ------------------------------------------------- |
| Formato         | Formato (_Format_)                         | glTF Binario (.glb)                               |
| Incluir         | Objetos seleccionados (_Selected Objects_) | Activado, tras seleccionar todo lo que se entrega |
| Transformación  | Y hacia arriba (_+Y Up_)                   | Activado, es la convención de glTF                |
| Datos, Malla    | Aplicar modificadores (_Apply Modifiers_)  | Activado, para exportar la malla que ves          |
| Datos, Malla    | UV y Normales (_UVs_, _Normals_)           | Activados                                         |
| Datos, Material | Materiales (_Materials_)                   | Exportar                                          |
| Datos, Material | Imágenes (_Images_)                        | Automático, o JPEG para un archivo más ligero     |
| Compresión      | Draco                                      | Desactivada en la primera prueba                  |

Dos ajustes merecen una nota. Si eliges WebP para las imágenes, el manual avisa de que todas las texturas se guardan en WebP sin copia en PNG o JPEG, así que comprueba que tu visor lo lee. **Recordar ajustes de exportación** (_Remember Export Settings_) guarda el panel en el `.blend` y hace que la siguiente exportación sea idéntica.

## ¿Cómo exportas y compruebas el GLB?

1. **Selecciona lo que vas a entregar.** Incluye todas las mallas necesarias y repasa los detalles principales con la previsualización de materiales.
2. **Exporta en binario.** Usa los ajustes de la tabla y guarda el `.glb`.
3. **Abre solo el GLB.** Muévelo a una carpeta vacía, abre una escena nueva y usa **Archivo → Importar → glTF 2.0**. Revisa los dos lados, las costuras, los logotipos y las partes transparentes.
4. **Valida la estructura.** Arrastra el archivo al [validador glTF de Khronos](https://github.khronos.org/glTF-Validator/), que señala errores y avisos del propio archivo.
5. **Pruébalo en su destino.** Abre ese mismo archivo en el visor que verán tus clientes, con su propia iluminación.

El validador comprueba la estructura, no el aspecto, así que el paso 5 sigue haciendo falta. Para un vistazo rápido sin Blender, el [visor 3D online de Easy Render](/es/visor-3d) abre el GLB en el navegador sin subirlo a ningún sitio. Si es para una tienda, prueba primero con un producto en borrador, como explica [cómo añadir modelos 3D a Shopify](/es/guias/modelos-3d-shopify).

## ¿Por qué se abre el modelo pero no se ve la textura de color?

En Blender 5.2.3 LTS exportamos dos veces una silla de Easy Render. En la segunda exportación desconectamos solo la imagen del Color base en una copia del material.

Los dos archivos se abrieron por separado con 24.268 polígonos. El segundo seguía incluyendo una imagen, pero el material había perdido la referencia a la textura de color base.

![Dos renders en Blender de la misma silla, con la textura de color original a la izquierda y la copia de prueba a la derecha](/blog/figures/blender-export-glb/base-color-test.webp "Dos GLB reimportados en Blender con la misma cámara y luz. A la izquierda está la textura de color conectada. A la derecha, la copia de prueba con la imagen del Color base desconectada antes de exportar.")

| Archivo reabierto en su propia carpeta     | Imágenes integradas | Textura de color base conectada |
| ------------------------------------------ | ------------------- | ------------------------------- |
| Material original                          | 2                   | Sí                              |
| Copia con la entrada de color desconectada | 1                   | No                              |

Contar las imágenes integradas no demuestra que el mapa correcto esté conectado. Revisa el material del archivo reabierto y busca los detalles de la foto que esperas ver, o compara las referencias del JSON con la [especificación de materiales de glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#metallic-roughness-material).

## ¿Qué cambias si la exportación se ve distinta?

| Síntoma                                   | Qué revisar                                          | Qué probar                                                                   |
| ----------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------- |
| Una pieza sale blanca o lisa              | Falta la imagen de color o el material de la malla   | Vuelve a conectar el Color base y revisa la ranura de material               |
| El relieve parece invertido               | Convención del mapa de normales o conexiones         | Deja el espacio tangente; si el mapa es DirectX, invierte el canal verde (Y) |
| El material brilla o parece metal         | Canales de rugosidad y metalizado o espacio de color | Verde a Rugosidad, azul a Metalizado, los dos en Non-Color                   |
| El logo se desplaza o se repite           | Mapa UV elegido y nodo Mapeo                         | Confirma el mapa UV activo y prueba la transformación en el visor            |
| Falta una pieza                           | Selección, o una curva que nunca se convirtió        | Conviértela en malla, añádela a la selección y vuelve a exportar             |
| El modelo sale diminuto, enorme o tumbado | Escala o rotación sin aplicar                        | Aplica todas las transformaciones y deja activado Y hacia arriba             |
| El recorte de una etiqueta sale opaco     | Conexión del alfa                                    | Pasa el alfa por **Operar → Redondear**; el modo alfa pasa a ser `MASK`      |
| Se ve el interior de una pieza fina       | Ajuste de ocultación de caras traseras               | Desactiva _Backface Culling_ para que el material salga a dos caras          |

Cambia una sola cosa en cada exportación y, si fallan varios archivos, empieza por el más sencillo en el que ocurra. Las secciones del manual sobre [mapas de normales](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#normal-map) y [modos alfa](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#alpha-modes) explican los últimos casos con detalle.

## ¿Cuánto debería pesar el GLB?

Depende de su destino. La página de Shopify para [encargar un modelo 3D](https://help.shopify.com/es/manual/products/product-media/expert-3d-model) pide unos 4 MB y acepta 15 MB como máximo, y los [requisitos de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) recomiendan un máximo de 100.000 triángulos y texturas de 2048 píxeles, con 30.000 a 50.000 triángulos como rango ideal.

Exporta primero sin comprimir y comprueba que se ve bien; después reduce una copia. [Cómo comprimir un GLB](/es/guias/comprimir-glb) compara Draco, Meshopt y la reducción de texturas con resultados medidos. Para saber cuándo separar los archivos, lee [GLB frente a glTF](/es/guias/glb-vs-gltf), y [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) si aún no tienes el modelo.

## Preguntas frecuentes

### ¿El GLB incluye todas las texturas de mi escena de Blender?

La exportación binaria integra las imágenes a las que hacen referencia los materiales exportados. Blender puede dejar fuera un mapa si no interpreta sus nodos o si el mapa no llega a una entrada compatible. Abre el GLB por separado y comprueba que los materiales siguen mostrando los detalles que necesita tu visor.

### ¿Conviene activar la compresión antes de comprobar el primer archivo?

Empieza con una exportación que admita el visor de destino y revisa la geometría y los materiales. Prueba la compresión en una segunda copia y comprueba que el visor admite la extensión que utiliza. Compara el peso y el aspecto de los dos archivos en el dispositivo que usará el cliente.

### ¿Puedo usar el GLB como archivo de trabajo?

Guarda el archivo `.blend` y las texturas originales para poder hacer cambios. El GLB es el archivo de entrega y guarda los materiales en la representación de glTF. Conserva los ajustes de exportación junto al original y vuelve a exportar y comprobar cada vez que cambies la malla o sus materiales.
