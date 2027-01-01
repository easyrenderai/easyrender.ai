---

group: "import-furniture-models-into-sketchup"
topic: formats
title: "Cómo importar un GLB en SketchUp: muebles 3D"
description: "Importa en SketchUp el GLB de un mueble: qué edición lo admite, los pasos, cómo revisar medidas y materiales y cómo convertirlo en un componente."
date: 2026-12-15
updated: 2026-12-15
author: Jorge Rodríguez
authorType: person
keyword: "importar glb en sketchup"
cta: "¿Necesitas en SketchUp un mueble del que solo tienes una foto? Súbela y revisa primero los ángulos gratis."
---

Para importar un GLB en SketchUp, usa la aplicación de escritorio con un plan Pro o Studio, desde la versión 2024: elige Archivo → Importar, selecciona el archivo y deja activado Conservar el origen del dibujo. Comprueba que está de pie y coincide con la ficha técnica, y conviértela en un componente con los ejes en la base.

![Ilustración de un banco bajo con respaldo, con la mitad izquierda tapizada en verde salvia y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/import-furniture-models-into-sketchup/hero.webp "Ilustración, no un resultado de Easy Render: un banco tapizado dibujado mitad con su tela y mitad como la malla que recibe SketchUp al importar.")

## ¿Qué SketchUp puede importar un mueble en GLB?

GLB es la versión binaria de glTF, el formato en el que hoy llegan casi todos los modelos de muebles: un solo archivo con la malla, los materiales y las texturas. SketchUp lo incorporó tarde, así que la respuesta depende de la edición y del plan.

Las [notas de la versión SketchUp Desktop 2024.0](https://help.sketchup.com/es/release-notes/sketchup-desktop-20240) anunciaron la importación y exportación de glTF y USDZ. La [tabla de formatos compatibles de SketchUp](https://help.sketchup.com/es/sketchup/using-sketchup-data-other-modeling-programs-or-tools) sitúa glTF y USDZ en los planes Pro y Studio, y COLLADA (.dae) y 3DS en Go, Pro y Studio.

| Tu SketchUp                          | Qué importa para un mueble                       | Ruta                                                       |
| ------------------------------------ | ------------------------------------------------ | ---------------------------------------------------------- |
| Escritorio, Pro o Studio, desde 2024 | GLB                                              | Archivo → Importar y el GLB                                |
| Escritorio anterior a 2024           | COLLADA (.dae), 3DS                              | Convierte antes el GLB a COLLADA                           |
| SketchUp para web, con suscripción   | .skp, .stl, .dwg, .dxf, .dae, .kmz, .3ds y otros | COLLADA comprimido con su carpeta de texturas              |
| SketchUp Free en el navegador        | .skp, .jpg, .png                                 | Abre el modelo en una copia de escritorio y guarda un .skp |

La columna de la web sale de la [página de gestión de archivos de SketchUp para web](https://help.sketchup.com/es/sketchup-web/file-management), donde no aparece glTF. Para un DAE, pide reunir las texturas en una carpeta, comprimir esa carpeta con el modelo en un zip e importar el zip.

![Tres rutas en SketchUp: escritorio Pro o Studio importa un GLB, SketchUp para web con suscripción admite un COLLADA comprimido con texturas y SketchUp Free solo un .skp; las tres acaban en Crear componente](diagram:sketchup-import-routes "Esquema: el archivo que admite cada SketchUp para un mueble. Las tres rutas terminan igual, con el modelo convertido en componente.")

## ¿Qué revisas en el GLB antes de importarlo?

Abre primero el GLB por separado, para saber cómo debe verse antes de que intervenga SketchUp. El [visor 3D online de Easy Render](/es/visor-3d) lo abre en el navegador sin subirlo; cualquier visor de glTF sirve.

1. **Míralo de pie y de frente.** La [especificación de glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define +Y como arriba y dice que el frente de un modelo mira hacia +Z, con todas las distancias en metros. Un mueble bien hecho se apoya sobre sus patas en el visor.
2. **Ten a mano sus medidas.** Ancho, fondo y alto de la ficha del fabricante. Compararás con ellas la pieza importada, no con el visor.
3. **Revisa el formato de las texturas.** El glTF básico contempla PNG y JPEG. Un GLB optimizado para la web puede llevar texturas WebP mediante una extensión; si SketchUp lo importa sin color, vuelve a exportarlo con texturas JPEG.
4. **Cuenta los triángulos.** Una pieza que colocas muchas veces se multiplica. El GLB de la mesilla de la imagen tiene 69.910 triángulos, así que ocho en una escena son unos 560.000.

![Una mesilla de madera marrón con dos cajones, de pie sobre un suelo gris, vista de tres cuartos con los frentes de los cajones a la derecha, renderizada en Blender](/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp "Render en Blender 5.2.3 del GLB de la mesilla de Easy Render, importado sin cambios: está de pie con el zócalo sobre el suelo, la referencia con la que comparar lo que enseña SketchUp tras importar.")

## ¿Cómo importas un GLB en SketchUp, paso a paso?

Estos pasos siguen la [guía de SketchUp para trabajar con archivos glTF](https://help.sketchup.com/es/sketchup/working-gltf-files) en la aplicación de escritorio.

1. **Empieza un archivo con una plantilla métrica.** En Ventana → Información del modelo → Unidades (_Model Info_), elige la unidad con la que trabajas con clientes: centímetros o milímetros para muebles. Compararás la pieza importada en esa unidad.
2. **Elige Archivo → Importar.** Selecciona el archivo `.glb` y abre Opciones.
3. **Deja activado Conservar el origen del dibujo.** Viene activado y usa el origen guardado en el archivo. Desactívalo solo si quieres colocar la pieza con el cursor.
4. **Pulsa Importar y colócala.** Dale una vuelta con la herramienta Orbitar, en un estilo sombreado con texturas.
5. **Comprueba las medidas.** Mide ancho, fondo y alto con la herramienta Cinta métrica (_Tape Measure_). Si no coinciden con la ficha, escala el modelo de forma uniforme con la herramienta Escala: arrastra una esquina y escribe el factor, que es el ancho de la ficha entre el ancho importado. Si el modelo viene de Easy Render con sus medidas añadidas en la pestaña Tamaño, ya entra a ese tamaño y este paso se queda en una comprobación.
6. **Comprueba la orientación.** Si la pieza está tumbada de espaldas, gírala 90 grados sobre el eje rojo con la herramienta Rotar. Si mira a la pared, gírala sobre el eje azul.

Guarda este archivo como original limpio de la pieza. Todo lo que viene después, de los componentes a los cambios de material, se hace sobre una copia.

## ¿Cómo conviertes el mueble en un componente reutilizable?

Un componente es lo que hace útil un mueble en SketchUp: lo colocas diez veces, editas uno y cambian los diez. La guía de SketchUp para [crear un componente básico](https://help.sketchup.com/es/sketchup/creating-basic-component) describe el cuadro de diálogo que se usa.

1. **Selecciona el modelo importado y elige Editar → Crear componente** (_Edit → Make Component_).
2. **Ponle nombre en Definición.** Usa producto y acabado, por ejemplo «Banco roble lino salvia», y añade el SKU en Descripción.
3. **Define los ejes del componente** (_Set Component Axes_). Pon el origen en una esquina trasera sobre el suelo, con el eje rojo a lo largo de la trasera y el azul hacia arriba. Esa esquina es el punto de inserción que encajas en la pared y el suelo.
4. **Elige Pegar a: Horizontal** (_Glue To_). La pieza se adhiere entonces a suelos y superficies horizontales al moverla.
5. **Deja marcado Reemplazar selección por componente** y pulsa Crear.

![Un aparador dibujado como una caja con los ejes del componente en su esquina trasera inferior: un eje a lo ancho, otro en profundidad y otro hacia arriba para el alto](diagram:component-insertion-point "Esquema: dónde fijar los ejes del componente de un mueble. Con el origen en la esquina trasera sobre el suelo, cada copia encaja en la pared y el suelo de un solo movimiento.")

## ¿Qué pasa con los materiales al importar?

El lector de glTF de SketchUp traduce el material PBR a los materiales de SketchUp. Según su página de ayuda, toma el color difuso del material, da un difuso blanco puro a los materiales con textura y extrae los valores y mapas de metalizado, rugosidad y oclusión ambiental, además de los mapas de normales y de emisión.

| Qué ves después de importar                      | Qué significa                                         | Qué hacer                                                    |
| ------------------------------------------------ | ----------------------------------------------------- | ------------------------------------------------------------ |
| La veta y la tela se ven como esperabas          | La textura de color base ha llegado                   | Nada; revísala una vez con un estilo con texturas            |
| La pieza sale blanca                             | La textura de color no se ha cargado                  | Revisa el formato de la textura; reexporta con texturas JPEG |
| Demasiado brillo o demasiado plano al renderizar | El motor lee la rugosidad o el metalizado a su manera | Ajusta el material en el motor de render, no en el original  |
| Colores más pálidos que en el visor              | Los dos programas iluminan la escena de otra forma    | Compara con luz neutra antes de tocar la textura             |

Cambia los materiales dentro del componente, para que todas las copias de la pieza en el modelo sigan el cambio.

## ¿Qué falla al importar muebles en SketchUp?

| Síntoma                                     | Causa                                                 | Solución                                                                |
| ------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------- |
| glTF no aparece entre los tipos de archivo  | Plan web o Go, o escritorio anterior a 2024           | Usa una copia de escritorio Pro o Studio, o pasa por COLLADA            |
| La pieza aparece lejos de los ejes          | El origen del archivo está lejos del modelo           | Importa de nuevo sin Conservar el origen del dibujo y colócala a mano   |
| Está tumbada de espaldas                    | Un paso de conversión cambió el eje vertical          | Gírala 90 grados sobre el eje rojo y crea después el componente         |
| Es mucho más grande o más pequeña           | Unidades mal leídas en una conversión, o escala a ojo | Escala de forma uniforme al ancho de la ficha con la herramienta Escala |
| Un DAE llega sin texturas en la versión web | Texturas fuera del zip o rutas erróneas               | Comprime juntos el modelo y su carpeta de texturas e importa el zip     |
| SketchUp va lento con muchas sillas         | Muchas copias de una malla densa                      | Usa componentes, oculta lo que no ve la cámara o simplifica la malla    |

Si necesitas COLLADA, expórtalo desde un programa que todavía lo genere. Blender 5.2, que usamos para la comprobación anterior, ya no incluye COLLADA en la [lista de formatos de importación y exportación](https://docs.blender.org/manual/es/5.2/files/import_export.html) de su manual.

Si el proveedor solo tiene un OBJ, [ábrelo, revisa su color y su tamaño y guárdalo como GLB](/es/guias/archivo-obj) antes de importarlo.

Para aligerar un archivo denso antes de importarlo, [cómo comprimir un GLB](/es/guias/comprimir-glb) compara la reducción de malla y de texturas con resultados medidos, y [low poly o high poly](/es/guias/low-poly-vs-high-poly), qué geometría conservar. [Qué formato 3D elegir](/es/guias/formatos-de-archivo-3d) explica dónde encajan GLB, USDZ, OBJ y FBX, y [OBJ o FBX](/es/guias/obj-vs-fbx), cuál de esos dos enviar.

## ¿Cómo sabes que la importación ha salido bien?

Haz tres comprobaciones en SketchUp antes de llevar la pieza a un proyecto:

1. **Medidas.** Ancho, fondo y alto medidos con la herramienta Cinta métrica coinciden con la ficha dentro de tu margen, por ejemplo un centímetro.
2. **Contacto.** La pieza se apoya en el plano del suelo con las patas tocándolo.
3. **Inserción.** Una copia nueva arrastrada desde el panel Componentes encaja en el suelo y la pared por su esquina trasera.

Si pasa las tres, la pieza está lista para un plano, una presentación al cliente o una estancia ambientada. Colocarla de forma creíble en una estancia renderizada se explica en [cómo usar modelos 3D de muebles en home staging](/es/guias/modelos-3d-muebles-home-staging).

## ¿De dónde sacas el GLB de un mueble del que solo tienes una foto?

En interiorismo es habitual tener el sofá del cliente o la foto de un proveedor y ningún modelo. Easy Render convierte una foto de producto en un GLB y un USDZ, con OBJ, FBX y BLEND como exportaciones adicionales. Revisas gratis la hoja de ángulos, con una cuenta gratuita, sin tarjeta, y solo gastas {{renderCredits}} créditos cuando generas el modelo.

El GLB pasa después por los mismos pasos de importación, medida y componente que cualquier otro archivo. Las demás formas de conseguir un modelo, de un artista 3D a la fotogrametría, se comparan en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

## Preguntas frecuentes

### ¿Todas las ediciones de SketchUp importan archivos GLB?

No. La importación de glTF llegó con SketchUp Desktop 2024.0, y SketchUp sitúa glTF en sus planes Pro y Studio. SketchUp para web no incluye glTF entre sus formatos de importación, así que en la web necesitas un COLLADA comprimido con sus texturas, o abrir antes el GLB en una copia de escritorio.

### ¿Puedo usar muebles de 3D Warehouse o de una biblioteca?

Sí, si la licencia permite tu uso. Importa el modelo primero en un archivo vacío y revisa medidas, orientación y número de triángulos antes de llevarlo a un proyecto de cliente. Los modelos de biblioteca vienen de muchos autores, así que cuenta con fijar los ejes del componente y renombrar cada uno.

### ¿Por qué el modelo llega con un tamaño equivocado?

Normalmente porque un paso de conversión leyó mal las unidades, o porque el modelo nunca se ajustó a la pieza real. glTF guarda metros, así que un paso que los lea como pulgadas o centímetros cambia el tamaño. Mide el ancho con la herramienta Cinta métrica, compáralo con la ficha y escala toda la pieza de forma uniforme.

### ¿Debo descomponer el modelo importado?

No, si vas a colocar el mueble más de una vez. Conviértelo en componente, para que todas las copias compartan una definición y un juego de materiales. Descompón solo cuando tengas que editar la geometría y vuelve a crear después el componente con los ejes en la base.
