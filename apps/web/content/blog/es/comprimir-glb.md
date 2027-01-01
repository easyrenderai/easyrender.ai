---

group: "compress-glb"
topic: formats
title: "Cómo comprimir un GLB y conservar el detalle"
description: "Comprimir un GLB paso a paso: averigua si pesan la geometría o las texturas, reduce esa parte y revisa el archivo más ligero en el mismo visor."
date: 2026-11-28
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "comprimir glb"
cta: "Convierte una foto de producto en un GLB, revisa antes la vista previa gratuita de ángulos y comprime el archivo terminado con los pasos de esta guía."
---

Para comprimir un GLB sin perder el detalle útil, averigua primero qué lo hace pesado. Reduce las texturas si mandan las imágenes, o simplifica y comprime la geometría si manda la malla. Exporta una copia, compara los dos archivos en el mismo visor y quédate con el ligero solo si los bordes y los detalles aguantan.

![Ilustración de un teclado compacto, con la mitad izquierda en plástico real y la derecha en arcilla gris mate bajo una malla blanca que se simplifica hacia el borde, sobre fondo oscuro](/blog/illustrations/compress-glb/hero.webp "Ilustración, no un resultado de Easy Render: un teclado dibujado mitad en plástico, mitad como malla de arcilla que pierde triángulos hacia un lado.")

## ¿Qué hace que un GLB pese tanto?

Un GLB guarda dos tipos de datos pesados: geometría e imágenes. La geometría es la lista de vértices y triángulos, guardada como números sin comprimir salvo que se use una extensión de compresión. Las imágenes son las texturas, normalmente archivos JPEG, PNG o WebP dentro del GLB.

La geometría sin comprimir cuesta unos 100 bytes por triángulo en una exportación típica. En nuestras pruebas con Blender 5.2.3, un jarrón de gres llevaba 1.702.680 bytes de geometría para 16.708 triángulos, unos 102 bytes por triángulo. Quitar 8.114 triángulos a una mesa de centro ahorró 824.112 bytes, otra vez unos 102 bytes por triángulo.

Esa regla sirve antes de abrir ninguna herramienta. Un modelo de 100.000 triángulos lleva unos 10 MB solo de geometría, que es ya todo el presupuesto que [Scene Viewer de Google](https://developers.google.com/ar/develop/scene-viewer) recomienda para la realidad aumentada en Android.

Las texturas son el caso contrario. Ese mismo jarrón tenía una única textura de color WebP de 1024 píxeles y 28.466 bytes, menos del 2 % del archivo. Un PNG de 4096 píxeles de la misma superficie puede pesar varios megas, y entonces mandan las imágenes.

| Parte del GLB                 | Qué decide su peso                            | Primer arreglo                                      |
| ----------------------------- | --------------------------------------------- | --------------------------------------------------- |
| Geometría                     | Número de triángulos, unos 100 bytes cada uno | Simplificar y después comprimir con Draco o Meshopt |
| Textura de color              | Tamaño en píxeles y formato de imagen         | Bajar a 2048 o 1024 y pasar a WebP o JPEG           |
| Mapas de rugosidad y normales | Cuántos mapas hay y su tamaño en píxeles      | Reducirlos más que el mapa de color                 |
| Animación                     | Fotogramas clave por segundo y nodos animados | Remuestrear la animación o quitarla                 |

## ¿Cómo sabes qué parte pesa más en tu archivo?

Abre el archivo en una herramienta que liste sus partes antes de cambiar nada. El [visor 3D de Easy Render](/es/visor-3d), gratuito, muestra triángulos, vértices, materiales, texturas y peso bajo el modelo, y también abre archivos comprimidos.

Desde la línea de comandos, `gltf-transform inspect modelo.glb` de [glTF Transform](https://gltf-transform.dev/cli) lista cada malla y cada textura con su tamaño. Suma lo que pesan las texturas y compáralo con el total.

Nuestra regla: si las texturas son más de la mitad del archivo, empieza por ellas. Si no, empieza por la geometría, porque el trabajo con las texturas apenas moverá la cifra. Qué geometría puedes quitar sin que se note lo explica [low poly o high poly](/es/guias/low-poly-vs-high-poly).

## ¿Qué cambió al simplificar un modelo?

Importamos nuestra mesa de centro en Blender 5.2.3 y la exportamos dos veces con los mismos ajustes de GLB. Aplicar un Decimate con proporción 0,5 redujo 16.228 triángulos a 8.114. Las dos exportaciones pasaron de 1.687.180 a 863.068 bytes, en torno a un 49 % menos.

Estos son los pesos de las dos exportaciones de Blender. El GLB de nuestra web usa una codificación preparada aparte, así que es otra referencia.

![Exportación de referencia](/blog/figures/compress-glb/coffee-baseline-quarter.jpg "Exportación de referencia de 16.228 triángulos, abierta en Blender.")
![Misma cámara tras simplificar](/blog/figures/compress-glb/coffee-decimated-quarter.jpg "Exportación simplificada de 8.114 triángulos, con la misma cámara y luces.")

La mitad de triángulos casi partió el archivo por la mitad, lo que confirma que la geometría era la parte pesada. El tablero redondo conservó su contorno, así que a este modelo le sobraban triángulos. Una silla con barrotes finos tendría menos margen, porque cada barrote necesita sus triángulos para seguir siendo redondo.

## ¿Cómo se simplifica la geometría en Blender?

1. Abre el GLB y guarda una copia editable del proyecto.
2. Selecciona el objeto, añade un modificador Decimate y elige Collapse. En nuestra comparación usamos una proporción de 0,5.
3. Gira el resultado y revisa el borde y los apoyos. Aplica el modificador en la copia de entrega antes de exportar.
4. Exporta un GLB nuevo con los mismos ajustes que la referencia. Vuelve a abrir los dos archivos en el visor de destino y compara peso y geometría.

El [manual de Blender sobre el modificador Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) explica los otros dos modos. Collapse va bien para casi cualquier modelo de producto, porque quita triángulos primero donde la superficie es plana.

Lo mismo se hace desde la línea de comandos con `gltf-transform simplify modelo.glb salida.glb --ratio 0.5`. Simplificar solo reduce cuántos triángulos hay. Cada uno sigue costando sus 100 bytes hasta que también comprimes la geometría.

## ¿Cómo se comprime la geometría que queda?

Dos extensiones de glTF guardan los vértices en muchos menos bytes. Draco, `KHR_draco_mesh_compression`, da los archivos más pequeños. Meshopt, `EXT_meshopt_compression`, pesa algo más pero se descomprime más rápido en el móvil.

En glTF Transform son un comando cada una: `gltf-transform draco modelo.glb salida.glb` o `gltf-transform meshopt modelo.glb salida.glb`. Nuestras mediciones en una mesita de noche de 69.910 triángulos están en [qué es un archivo GLB](/es/guias/archivo-glb), donde Draco le quitó al archivo un 82 % de su peso.

Las dos necesitan un visor capaz de descomprimirlas. El model-viewer de Google y three.js leen ambas, mientras que la documentación de Scene Viewer no recoge ninguna. Si un archivo tiene que abrirse en todas partes, guarda una copia sin comprimir junto a la comprimida.

## ¿Cómo se reducen las texturas sin perder la veta?

Primero cambia el tamaño y después el formato. Una textura de 4096 píxeles rara vez muestra más detalle en la pantalla de un móvil que una de 2048, y el archivo baja a una cuarta parte. En glTF Transform: `gltf-transform resize modelo.glb salida.glb --width 2048 --height 2048`.

Luego convierte las imágenes con `gltf-transform webp salida.glb ligero.glb`, que escribe la extensión `EXT_texture_webp`. WebP suele pesar mucho menos que PNG en fotos de madera, tela o piedra. Deja PNG solo para los mapas que necesiten una transparencia que el visor sepa mostrar.

El peso del archivo es solo la mitad del coste de una textura. Una vez cargada, se descomprime en la memoria gráfica a 4 bytes por píxel, venga en el formato que venga.

| Tamaño de textura | Descomprimida en memoria | Con mipmaps (un tercio más) |
| ----------------- | ------------------------ | --------------------------- |
| 1024 × 1024       | 4 MB                     | 5,3 MB                      |
| 2048 × 2048       | 16 MB                    | 21,3 MB                     |
| 4096 × 4096       | 64 MB                    | 85,3 MB                     |

La textura del jarrón pesaba 28.466 bytes en disco y 4 MB una vez descomprimida. La [extensión KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu) mantiene las texturas comprimidas también en la memoria gráfica, algo que se nota en móviles antiguos con varios modelos en la misma página.

## ¿Qué optimización conviene probar después?

| Qué domina                        | Primer cambio                                                            | Cómo comprobarlo                                      |
| --------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------- |
| Datos de imagen                   | Reducir las dimensiones de la textura o usar una codificación compatible | Revisar la veta y el material en el visor de destino  |
| Búferes de malla                  | Simplificar una copia nueva y compararla con el original                 | Revisar siluetas, huecos y apoyos finos               |
| Varios objetos repiten materiales | Unir los materiales idénticos en una copia de entrega                    | Comparar el resultado visual y el peso real           |
| Un visor web rechaza el archivo   | Comprobar qué extensiones admite antes de tocar la geometría             | Volver a abrirlo en la página y el dispositivo reales |

Si quieres un solo comando para una primera pasada, `gltf-transform optimize modelo.glb salida.glb --texture-compress webp` encadena varios de estos pasos. Revisa el resultado con el mismo cuidado que uno hecho a mano.

## ¿Qué revisar antes de publicar?

| Síntoma                               | Siguiente paso                                                   |
| ------------------------------------- | ---------------------------------------------------------------- |
| Las etiquetas se emborronan           | Recupera la resolución de la textura antes de tocar la geometría |
| Cambian los bordes cerca de las patas | Reduce la intensidad de la simplificación                        |
| El archivo nuevo no se abre           | Revisa las extensiones requeridas y el informe del validador     |
| Las curvas se ven facetadas           | Exporta de nuevo con normales, o simplifica menos                |

Pasa el [validador de glTF de Khronos](https://github.com/KhronosGroup/glTF-Validator) por el archivo nuevo y ábrelo después en la página real y en un móvil. Gíralo despacio y mira los detalles en los que haría zoom un comprador, como un tirador, una costura o una etiqueta impresa.

Si tu página todavía no tiene visor, la guía para [poner un modelo 3D en tu propia página](/es/guias/insertar-modelo-3d-en-web) te da el código que hay que pegar y explica los mensajes de error del navegador cuando el modelo no carga.

Cambiar de paquete no comprime nada. Un GLB y el mismo modelo en archivos glTF separados pesan casi lo mismo, como muestra [GLB frente a glTF](/es/guias/glb-vs-gltf) con un jarrón.

Si todavía estás eligiendo cómo conseguir el modelo, la [guía para hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara los caminos. Easy Render genera un GLB y un USDZ a partir de una foto de producto, además de OBJ, FBX y BLEND, con una vista previa de ángulos gratuita antes de gastar créditos en el modelo terminado.

## Preguntas frecuentes

### ¿Cuánto debería pesar un GLB?

Parte del límite de subida del destino y fija un presupuesto de descarga para la página y el dispositivo reales. Compara cuánto tarda en poder girarse y si se ven los detalles que importan. Nuestra exportación simplificada quedó por debajo de un mega, pero cada producto y cada textura necesitan su propia prueba.

### ¿Menos triángulos significa siempre menos bytes?

El número de triángulos dice cuánta geometría hay, pero las texturas y la codificación de los búferes también cuentan en el peso. Si las imágenes son la mayor parte de los bytes, empieza por ellas. Compara las descargas completas de antes y después con los mismos ajustes de exportación y en el mismo visor.

### ¿Uso Draco o Meshopt?

Usa Draco cuando lo que más importa es la descarga más pequeña y todos los visores de destino pueden descomprimirlo. Usa Meshopt cuando el modelo tiene que abrirse rápido en el móvil, porque se descomprime antes. Ninguno lo lee cualquier visor, así que guarda una copia sin comprimir para las plataformas que pidan un GLB sencillo.

### ¿Sobrescribo el archivo original?

No: guarda el original y una nota con los ajustes de exportación. Prueba un archivo de entrega aparte, para poder recuperar el detalle sin repetir el modelado. Revisa el GLB comprimido en el visor real de destino para confirmar que texturas y detalles se ven nítidos y completos.
