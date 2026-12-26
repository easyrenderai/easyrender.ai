---

group: "obj-file"
topic: formats
title: "Archivo OBJ: qué es, cómo abrirlo y por qué se ve gris"
description: "Qué es un archivo OBJ, cómo abrirlo en Windows, Mac o el navegador, qué archivos deben acompañarlo y cómo recuperar el color si el modelo sale gris."
date: 2027-01-28
updated: 2027-01-28
author: Jorge Rodríguez
authorType: person
keyword: "archivo obj"
cta: "¿No tienes ningún archivo 3D de la pieza? Sube una foto de producto y mira gratis todos sus ángulos antes de crear el modelo."
---

Un archivo OBJ guarda la forma de un modelo 3D en texto plano. El color va aparte: en un segundo archivo, el MTL, y en una o varias imágenes, las texturas. Tenlos siempre juntos y abre el OBJ en un visor web o en Blender; si falta alguno, el modelo sale gris, blanco o rosa.

![Ilustración de un puzle de barras de madera clara y oscura, mitad en madera y mitad en arcilla gris con malla blanca](/blog/illustrations/obj-file/hero.webp "Ilustración, no un resultado de Easy Render: un puzle de barras de madera encajadas, mitad con su acabado y mitad en malla 3D.")

## ¿Qué es un archivo OBJ y qué debe acompañarlo?

Un OBJ es un modelo 3D escrito como texto: una lista de puntos y las caras que los unen. La Biblioteca del Congreso de Estados Unidos lo describe como [texto plano, usado por primera vez por Wavefront Technologies hacia 1990](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml), con el [MTL como archivo de acompañamiento](https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml). No lleva animación ni esqueleto.

Suele viajar con otros dos archivos, todos en la misma carpeta. Cada uno llama al siguiente por su nombre, así que basta con que uno falte o cambie de nombre para romper la cadena. Si lo que quieres es entender sus líneas, ve a [qué hay dentro de un archivo OBJ](#que-hay-dentro-de-un-archivo-obj).

| Archivo                                | Qué guarda                                                      | Si falta                                                   |
| -------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------- |
| `table.obj`                            | La forma y el nombre del MTL                                    | No tienes modelo                                           |
| `table.mtl`                            | Los materiales: los colores lisos y los nombres de las imágenes | Ves la forma completa, en el gris o el blanco del programa |
| `table-color.png` o un JPG, la textura | La superficie: la veta de la madera, el tejido, un esmalte      | Ves la forma, sin su superficie                            |

![Diagrama: el OBJ llama al MTL, el MTL llama a la imagen y cada enlace roto da un síntoma distinto](diagram:obj-links "Diagrama: dos enlaces por nombre. Lo que ves en pantalla te dice cuál se ha roto.")

Algunos modelos no traen imagen porque solo usan colores lisos. Esos están completos con el OBJ y el MTL. También es normal recibir un OBJ suelto cuando solo hacía falta la forma.

## ¿Cómo se abre un archivo OBJ?

**Primero, descomprime.** Si te ha llegado en un ZIP, saca todo a una carpeta normal. En un Mac, haz doble clic en el ZIP; en Windows, haz clic derecho sobre él y elige **Extraer todo**.

| Quieres                                 | Ábrelo con                       | Funciona en              | Qué instalas             |
| --------------------------------------- | -------------------------------- | ------------------------ | ------------------------ |
| Ver qué te han enviado                  | Un visor web                     | Windows, Mac y Linux     | Nada                     |
| Medirlo, repararlo o volver a guardarlo | Blender, un programa 3D gratuito | Windows, Mac y Linux     | Blender                  |
| Echarle un vistazo en un Mac            | Vista Previa                     | Mac                      | Nada                     |
| Seguir con el Visor 3D de Microsoft     | Visor 3D (3D Viewer)             | Windows, si ya lo tienes | Ya no se puede descargar |

### En el navegador

1. Abre el [visor 3D gratuito de Easy Render](/es/visor-3d).
2. En tu carpeta, selecciona el OBJ, el MTL y todas las imágenes. Selecciona los archivos, no la carpeta ni el ZIP. Si las imágenes están en una subcarpeta, cópialas antes junto al OBJ.
3. Arrástralos todos a la vez.
4. Gira el modelo y lee el panel. Ahí tienes los triángulos, los materiales, las texturas y las medidas del modelo.

Si el MTL pide una imagen que no has soltado, el visor te dice cómo se llama. Si sueltas el OBJ solo, verás la forma en un color neutro, así que comprueba que habías seleccionado también el MTL. Los archivos no salen de tu dispositivo: los abre tu navegador y no se sube nada.

### En Blender

Los menús van con su nombre en español; entre paréntesis, el inglés cuando no es fácil de adivinar.

1. Abre Blender y borra el cubo con el que arranca: haz clic en él, pulsa `X` y confirma.
2. Elige **Archivo > Importar > Wavefront (.obj)**, busca tu OBJ y pulsa **Importar OBJ (Import Wavefront OBJ)**. Deja el MTL y las imágenes en la misma carpeta: Blender [lee por su cuenta el MTL que le corresponde](https://docs.blender.org/manual/es/5.2/files/import_export/obj.html).
3. **Cambia la vista a Previsualización de materiales (Material Preview).** Pulsa `Z` y elígela. Blender arranca en **Sólido (Solid)**, una vista de trabajo que no enseña las imágenes, y ahí hasta un modelo completo puede verse gris.
4. Para tenerlo todo en un solo archivo, elige **Archivo > Datos externos > Empacar recursos (File > External Data > Pack Resources)** y guarda. La imagen de color viaja entonces dentro del archivo de Blender, el `.blend`.

### En Windows

No busques la aplicación Visor 3D en Microsoft Store: Microsoft [la retiró el 1 de julio de 2026](https://learn.microsoft.com/es-es/windows/whats-new/deprecated-features). Paint 3D y 3D Builder, que otras guías siguen recomendando, tampoco están ya en la tienda. Si ya tenías el Visor 3D de Microsoft, [sigue funcionando](https://learn.microsoft.com/es-es/windows/whats-new/deprecated-features-resources), pero Windows 11 no lo traía instalado.

Usa el visor web para ver el modelo, y Blender para medirlo o cambiarlo.

### En un Mac

Haz clic derecho en el archivo y elige **Abrir con > Vista Previa**. Apple incluye el [OBJ entre los formatos 3D que abre Vista Previa](https://support.apple.com/es-es/guide/preview/prvwenxw4tm2/mac) en la versión actual de macOS. Si tu Mac es más antiguo, o si quieres comprobar el color, usa el visor web, que te dice qué imagen falta.

## ¿Por qué mi OBJ se ve gris, blanco o rosa, sin textura?

Porque el programa ha encontrado la forma, pero no el camino hasta el color. Para verlo claro, cogimos una mesa redonda de madera con todos sus archivos, fuimos quitando uno cada vez a propósito y abrimos cada carpeta en Blender 5.2.3.

![La misma mesa abierta tres veces en Blender: con su madera, en gris liso sin el MTL y en rosa fucsia sin la imagen](/blog/illustrations/obj-file/three-states.webp "Ilustración: renders de la misma mesa en Blender 5.2.3. Con todos los archivos, sin el MTL y sin la imagen. Los quitamos a propósito.")

| En la carpeta     | Qué enseña Blender  | Qué significa                                    |
| ----------------- | ------------------- | ------------------------------------------------ |
| OBJ, MTL e imagen | La madera y su veta | No falta nada                                    |
| Solo el OBJ       | Gris liso           | No encuentra el MTL                              |
| OBJ y MTL         | Rosa fucsia         | Ha encontrado el MTL, pero no la imagen que pide |

La forma fue idéntica las tres veces: 16.228 triángulos y el mismo tamaño. El rosa es la manera que tiene Blender de avisar de que falta una imagen. Otros programas usan otros colores, así que fíate de los nombres de los archivos y no del tono.

### Cómo recuperar el color

Antes de nada, haz una copia de la carpeta. Para leer estos archivos en Windows, abre el Bloc de notas, ve a **Archivo > Abrir** y elige que se vean todos los archivos, no solo los de texto. En un Mac, haz clic derecho en el archivo, elige **Abrir con > Otra** y busca TextEdit; con un doble clic podría abrirse otro programa.

Antes de cambiar ningún nombre, haz visibles las extensiones, es decir, lo que va detrás del punto. En Windows, elige [**Ver > Mostrar > Extensiones de nombre de archivo**](https://support.microsoft.com/es-es/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01) en la ventana de la carpeta. En un Mac, ve a [**Finder > Ajustes > Avanzado**](https://support.apple.com/es-es/guide/mac-help/mchlp2304/mac) y marca la casilla que muestra todas las extensiones.

Después sigue este orden y para en cuanto aparezca el color.

1. **Descarta que sea la vista.** En Blender, cambia a **Previsualización de materiales**.
2. **Junta los archivos** y vuelve a abrir el OBJ. El OBJ y el MTL van en la misma carpeta; si las imágenes venían en una subcarpeta, déjalas ahí. Si estabas trabajando dentro de un ZIP, descomprímelo.
3. **Comprueba el primer nombre.** Abre el OBJ con el editor de texto. Cerca del principio hay una línea como `mtllib table.mtl`. Tu MTL tiene que llamarse exactamente así; si no, cámbiale el nombre.
4. **Comprueba el segundo nombre.** Abre el MTL del mismo modo y busca `map_Kd`. El nombre que va detrás es el de la imagen de color. Esa imagen tiene que estar en la carpeta, con el nombre escrito igual y la misma extensión. Si la línea dice `textures/oak.jpg`, la imagen va en una subcarpeta llamada `textures`.
5. **Busca una ruta de otro ordenador.** `map_Kd C:\Users\Ana\Desktop\table-color.png` apunta a una carpeta del ordenador de Ana. Borra solo la ruta, para que la línea quede como `map_Kd table-color.png`, y guarda el MTL con **Archivo > Guardar**, sin cambiarle el nombre ni el formato.
6. **Vuelve a abrirlo desde cero.** En Blender, elige **Archivo > Nuevo > Genérico (File > New > General)**, borra el cubo e importa el OBJ. Si lo importas en la misma escena, un modelo rosa puede seguir saliendo rosa.

Probamos esa ruta equivocada con la mesa. Blender 5.2.3 y nuestro visor encontraron la imagen de todos modos, porque estaba al lado del modelo. Corrige la línea igualmente: otro programa puede no mirar ahí.

**¿No hay ninguna línea `map_Kd`?** Entonces el MTL no usa imagen de color. Si la pieza debería verse de madera o de tela, la textura se quedó fuera al exportar. Pídela con el mensaje de más abajo.

**¿Tienes la imagen, pero no el MTL?** Conéctala a mano en Blender:

1. Haz clic en el modelo y abre la pestaña **Propiedades de materiales (Material Properties)**, el icono redondo de la derecha. Si la pestaña está vacía, pulsa **Nuevo**.
2. Junto a **Color base (Base Color)**, haz clic en el punto pequeño y elige **Imagen (Image Texture)**.
3. Pulsa **Abrir**, elige la imagen y mira el modelo en **Previsualización de materiales**.
4. Si la imagen cae en su sitio, usa **Empacar recursos** y guarda, como antes. Si sale todo revuelto, es de otra versión del modelo.

Esto solo funciona si el OBJ tiene líneas que empiezan por `vt`, las que dicen dónde va la imagen.

### Guárdalo en un solo archivo

Cuando el color esté bien, guarda una copia en la que no se pueda perder nada. Abre el [convertidor 3D gratuito](/es/convertidor-3d), suelta juntos el OBJ, el MTL y las imágenes, elige **GLB** en **Convertir a** y pulsa **Convertir a GLB**. El archivo nuevo va a tu carpeta de descargas, con el color dentro.

Si falta una imagen, el convertidor se para y te dice cuál. Cuando termine, abre el GLB nuevo en el [visor 3D](/es/visor-3d) y comprueba el color antes de enviárselo a nadie.

Si has conectado el color, cambiado la escala o girado el modelo en Blender, guárdalo desde allí: **Archivo > Exportar > glTF 2.0**, con **glTF Binario (.glb)** como formato.

## ¿Qué hay que pedirle al proveedor?

Si un archivo no llegó nunca, ningún programa puede recuperarlo. Copia este mensaje y envíalo.

```text Mensaje para tu proveedor
Hola, gracias por el modelo 3D. Se abre bien, pero sale sin color.

¿Me lo podéis volver a enviar en un solo ZIP con esto?
- el archivo .obj
- el archivo .mtl de la misma exportación
- todas las imágenes que usa el .mtl (JPG o PNG), en la misma carpeta

Decidme también, por favor:
- en qué unidad lo exportasteis (mm, cm, m o pulgadas)
- la altura real de la pieza

Si tenéis el mismo modelo en GLB, enviádmelo también.

Gracias y un saludo.
```

Antes de contestar que ha llegado bien, guarda los archivos nuevos en una carpeta vacía, recién creada, y abre el OBJ desde ahí. Así ningún archivo antiguo de tu ordenador puede tapar lo que falta.

Si eres tú quien lo envía, [OBJ o FBX](/es/guias/obj-vs-fbx) explica cuál elegir y cómo exportarlo con sus imágenes.

## ¿Por qué mi OBJ no tiene el tamaño correcto?

Porque el archivo lleva números, pero no la unidad. Escribimos una caja de 40 × 45 × 35, pensada en centímetros, y la abrimos en Blender. Entró con 40 **metros** de ancho, porque Blender lee cada unidad como un metro.

1. Pregunta en qué unidad se exportó, o busca la altura real de la pieza en el catálogo.
2. En Blender, haz clic en el modelo, pulsa `N` y abre la pestaña **Elemento (Item)**. Mira **Dimensiones**; si no ves el modelo, elige **Vista > Encuadrar todo (View > Frame All)**. Si no has tocado los ajustes de importación, la altura es el valor Y, no el Z.
3. Si está mal, borra el modelo y vuelve a importarlo. En la ventana de importación, ajusta **Escala (Scale)** con esta tabla. Escribe los decimales con punto, como aparecen aquí.
4. Vuelve a mirar **Dimensiones** y compara la altura con la real.

| Se exportó en | Escala en Blender | Nuestra caja, de 40 de ancho, mide |
| ------------- | ----------------- | ---------------------------------- |
| Metros        | 1                 | 40 m                               |
| Centímetros   | 0.01              | 0,40 m                             |
| Milímetros    | 0.001             | 0,04 m                             |
| Pulgadas      | 0.0254            | 1,016 m                            |

Si la altura sigue sin cuadrar con ninguna de esas escalas, el modelo no se hizo con esas medidas. Impórtalo con **Escala** 1, divide la altura real, en metros, entre la que ves y usa el resultado como **Escala**. Para SketchUp, mira [cómo importar un mueble en 3D](/es/guias/importar-muebles-3d-en-sketchup).

**¿Sale tumbado?** El programa con el que se hizo usa otro eje vertical. En Blender, vuelve a importarlo con **Eje de avance (Forward Axis)** en Y y **Eje superior (Up Axis)** en Z; a partir de ahí, la altura se lee en Z.

En nuestro visor, usa el botón **Cambiar el eje vertical (Y / Z)**.

## ¿Qué hay dentro de un archivo OBJ?

Una lista de puntos y una lista de caras que los unen. Estas son unas pocas líneas del archivo de la mesa.

```text Líneas de coffee-table.obj
mtllib coffee-table.mtl
o geometry_0
v 0.247812 0.476056 -0.024269
v 0.247762 0.478024 -0.022470
v 0.249437 0.476314 -0.007009
vn 0.9892 0.1117 -0.0948
vt 0.958879 0.264526
f 1/1/1 2/2/1 3/3/1
```

| Línea    | Qué dice                                                                                                                                  | Cuántas hay en la mesa |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `mtllib` | «Mis materiales están en este archivo»                                                                                                    | 1                      |
| `usemtl` | «Las caras que siguen usan este material»                                                                                                 | 1                      |
| `v`      | Un punto: sus valores x, y, z                                                                                                             | 9.490                  |
| `vt`     | Qué parte de la imagen va en un punto                                                                                                     | 9.490                  |
| `vn`     | Hacia dónde mira la superficie, para calcular la luz                                                                                      | 16.050                 |
| `f`      | Una cara. `1/1/1` es punto 1, posición 1 en la imagen y dirección 1, y [se cuenta a partir de 1](https://paulbourke.net/dataformats/obj/) | 16.228                 |

El MTL es más corto. Esta es la parte que importa para el color.

```text Líneas de coffee-table.mtl
newmtl Material_0
d 1.000000
map_Kd coffee-table-color.png
```

`newmtl` abre un material y le pone nombre. `d` indica lo opaco que es, y 1 es opaco del todo. [`map_Kd`](https://paulbourke.net/dataformats/mtl/) enlaza la imagen de color, y una línea con `Kd` a secas sería un color liso, en cantidades de rojo, verde y azul.

### ¿Cuánto pesa un archivo OBJ?

Mucho para lo que guarda, porque cada número está escrito como texto. Exportamos la mesa desde un GLB con Blender 5.2.3 y pesamos cada archivo.

| Archivo                           | Peso            |
| --------------------------------- | --------------- |
| OBJ                               | 1.661.799 bytes |
| MTL                               | 239 bytes       |
| Imagen de color, PNG, 1024 × 1024 | 876.196 bytes   |
| Los tres juntos en un ZIP         | 1.370.537 bytes |
| El GLB del que partimos           | 326.872 bytes   |

Ojo al comparar las dos últimas filas. El GLB guarda su imagen en WebP y para el OBJ la pasamos a PNG, que pesa mucho más. Lo que sí queda claro es que el ZIP ayuda: el texto se comprime bien y los tres archivos no se separan.

## ¿Cuándo es mejor pedir un GLB?

Cuando solo quieres ver el modelo, ponerlo en una web o verlo en realidad aumentada. Un GLB [lleva la forma, los materiales y las imágenes en un solo archivo](/es/guias/archivo-glb), así que nada se queda por el camino. Pide OBJ si tu programa no abre GLB o si necesitas leer o editar la forma como texto.

Para los demás formatos que te puede ofrecer un proveedor, mira [qué formato 3D elegir](/es/guias/formatos-de-archivo-3d). Si no tiene ningún archivo 3D, [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara las formas de conseguirlo, también a partir de la foto de producto que ya tienes.

## ¿Qué suele fallar y cómo se arregla?

| Qué ves                                        | Causa probable                                           | Solución                                                                                                                                         |
| ---------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Todos los modelos salen grises en Blender      | La vista está en Sólido                                  | Pulsa `Z` y elige **Previsualización de materiales**                                                                                             |
| Gris o blanco liso                             | Falta el MTL, o su nombre no coincide con el de `mtllib` | Ponlo en la carpeta con ese nombre exacto                                                                                                        |
| Rosa fucsia en Blender                         | La imagen que nombra `map_Kd` no está                    | Ponla junto al MTL, escrita igual, empieza un archivo nuevo en Blender y vuelve a importar                                                       |
| Sin color, aunque el OBJ y el MTL están juntos | El MTL no tiene línea `map_Kd`                           | Pide la imagen y una exportación nueva                                                                                                           |
| La imagen cae donde no debe                    | Es de otra versión, o el OBJ no tiene líneas `vt`        | Busca `vt` en el OBJ y pide el OBJ y la imagen de la misma versión                                                                               |
| Mide 40 metros de ancho                        | Se exportó en centímetros y se ha leído en metros        | Vuelve a importar con **Escala** 0.01                                                                                                            |
| Sale tumbado                                   | Los dos programas usan ejes verticales distintos         | Vuelve a importar con **Eje de avance** Y y **Eje superior** Z                                                                                   |
| Se ven facetas planas en una curva             | El OBJ no tiene líneas `vn`, o las que tiene son planas  | En Blender, haz clic derecho en el modelo y elige **Sombrear suave (Shade Smooth)**. Si no cambia nada, pide una exportación con sombreado suave |
| Debería moverse y no se mueve                  | El OBJ no lleva animación                                | Pide un GLB o un FBX                                                                                                                             |

## Preguntas frecuentes

### ¿Puedo abrir un archivo OBJ sin el MTL?

Sí, porque la forma está entera en el OBJ: se abre completo y puedes girarlo, medirlo y editarlo. Lo que pierdes es el color, ya que el programa no sabe qué materiales ni qué imágenes usar. Si solo necesitas la forma, por ejemplo para comprobar proporciones, el MTL no te hace falta.

### ¿Qué es un archivo MTL?

Es el pequeño archivo de texto que le dice a un programa 3D qué colores e imágenes usa un OBJ. En nuestra mesa pesa 239 bytes y, aun así, es lo único que une la forma con su color. Déjalo en la misma carpeta que el OBJ, no cambies el nombre de ninguno de los dos y no lo borres.

### ¿Se puede editar un OBJ con un editor de texto?

Sí, y viene bien para arreglos pequeños, como corregir el nombre que va detrás de `mtllib`. Trabaja sobre una copia y guárdala como texto sin formato, con la misma extensión. Para cambiar la forma, usa un programa 3D: mover un punto a mano obliga a encontrarlo entre miles de líneas casi iguales.

### ¿Un OBJ puede tener color sin ninguna imagen?

Sí, de dos maneras: el MTL puede dar a cada material un color liso con una línea `Kd`, suficiente para metal pintado o plástico, y algunos programas escriben un color junto a cada punto del OBJ. Esto último es una costumbre posterior que no está en el formato original, así que no todos los programas lo leen.

### ¿Por qué ningún programa 3D abre mi archivo .obj?

Puede que no sea un modelo 3D. Las herramientas de programación como Visual Studio también crean archivos terminados en `.obj`, que guardan [código compilado para el enlazador](https://learn.microsoft.com/es-es/cpp/build/reference/dot-obj-files-as-linker-input). Abre una copia con un editor de texto: un modelo 3D tiene líneas legibles que empiezan por `v` y `f`; si solo ves caracteres sin sentido, ningún programa 3D te servirá.
