---

group: "3d-file-formats"
topic: formats
title: "Qué formato 3D elegir para web, RA o edición"
description: "Compara formatos 3D por uso: GLB para la web, USDZ para RA en iPhone, formatos de edición para artistas y cómo comprobar que las texturas llegan bien."
date: 2026-11-22
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "formatos de archivo 3d"
cta: "¿Tu visor pide GLB o USDZ? Sube la foto del producto y revisa antes la vista previa gratis."
---

Usa GLB para un visor web de producto y para la realidad aumentada (RA) en Android, y USDZ para AR Quick Look en iPhone y iPad. Reserva OBJ para formas estáticas, FBX para esqueletos y animaciones entre programas, y guarda siempre el archivo editable. Después abre una exportación en la aplicación de destino y compárala con una referencia.

![Ilustración de una pila de discos mecanizados, con la mitad izquierda en gris sólido y la derecha bajo una malla blanca de alambre, sobre fondo oscuro](/blog/illustrations/3d-file-formats/hero.webp "Ilustración, no un resultado de Easy Render: una pila de discos dibujada mitad como superficie acabada y mitad como su malla, como un mismo modelo guardado en dos formatos.")

## ¿Qué formato 3D conviene para cada uso?

Elige el formato según dónde se va a abrir el archivo, no según lo que tu programa exporta por defecto. Un archivo que se abre puede haber perdido por el camino las texturas, la animación o la orientación.

| Uso                                   | Formato que envías                 | Qué compruebas al entregarlo                    |
| ------------------------------------- | ---------------------------------- | ----------------------------------------------- |
| Visor de producto en una web          | GLB                                | Cargan las texturas y la primera vista es buena |
| RA en Android con Scene Viewer        | GLB                                | Triángulos, tamaño de textura y peso            |
| AR Quick Look en iPhone y iPad        | USDZ                               | Se abre desde Safari en un dispositivo real     |
| Forma estática para otro programa 3D  | OBJ con su MTL y sus texturas      | Rutas relativas, normales y ejes                |
| Esqueleto y animación entre programas | FBX, si ambos programas lo admiten | Esqueleto, nombres de clips y materiales        |
| Seguir editando tu modelo             | El proyecto nativo, como un BLEND  | Texturas externas guardadas al lado             |
| Revisar o editar a mano un glTF       | glTF con su BIN y sus imágenes     | Todo viaja junto en una carpeta                 |

La mayoría de las fichas de producto necesitan dos archivos: un GLB para el navegador y Android, y un USDZ para los dispositivos de Apple. El resto es para quien vaya a seguir trabajando el modelo.

## ¿Qué guarda de verdad cada formato?

Las diferencias que importan son tres: los materiales, la animación y si el archivo viaja solo. La tabla resume lo que dicen las especificaciones y el manual de Blender.

| Formato | Materiales y texturas                               | Animación               | ¿Un solo archivo?          |
| ------- | --------------------------------------------------- | ----------------------- | -------------------------- |
| GLB     | PBR metálico-rugosidad, imágenes dentro del archivo | Sí, también esqueletos  | Sí                         |
| glTF    | Igual que GLB, con las imágenes aparte              | Sí                      | No: .gltf, .bin e imágenes |
| USDZ    | Materiales USD, imágenes PNG, JPEG, EXR o AVIF      | Sí                      | Sí, un archivo zip         |
| OBJ     | Materiales básicos en un archivo MTL aparte         | No                      | No: .obj, .mtl e imágenes  |
| FBX     | Se convierten a ranuras de material más simples     | Sí, es su uso principal | Puede llevar las texturas  |
| STL     | Ninguno, solo la forma                              | No                      | Sí                         |

GLB es la versión binaria de glTF 2.0. La [especificación de glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fija las convenciones: metros como unidad, el eje +Y hacia arriba y materiales PBR descritos por color base, metalizado y rugosidad. Por esas reglas fijas un mismo GLB se ve muy parecido en todos los visores.

USDZ es el formato de RA de Apple y se basa en USD, de Pixar. La [especificación USDZ de OpenUSD](https://openusd.org/release/spec_usdz.html) lo define como un zip sin compresión ni cifrado en el que cada archivo empieza en un múltiplo de 64 bytes. Además es de solo lectura: para editarlo, primero hay que desempaquetarlo.

OBJ es texto plano con geometría y materiales básicos. El [manual de Blender sobre OBJ](https://docs.blender.org/manual/en/latest/files/import_export/obj.html) enumera lo que no guarda: esqueletos, luces, cámaras, objetos vacíos, jerarquías ni transformaciones. Los materiales van en un archivo MTL que apunta a las imágenes por su ruta.

Si un proveedor te acaba de enviar uno, empieza por [qué es un archivo OBJ y qué archivos deben acompañarlo](/es/guias/archivo-obj).

FBX se usa sobre todo para pasar animaciones de personajes entre programas. El [manual de Blender sobre FBX](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html) advierte de que su modelo de materiales es fijo y más simple, así que los nodos de Blender se convierten al exportar y al importar. Cuándo enviar un OBJ y cuándo un FBX lo detalla [OBJ o FBX](/es/guias/obj-vs-fbx).

## ¿Qué formato acepta cada plataforma?

Cada destino pone sus propios límites, y esos límites deciden los ajustes de exportación más que el nombre del formato. Estas son las cifras publicadas por tres destinos habituales, consultadas el 30 de noviembre de 2026.

| Destino                           | Formato        | Límites publicados                                                         |
| --------------------------------- | -------------- | -------------------------------------------------------------------------- |
| Multimedia de producto en Shopify | GLB            | Unos 4 MB recomendados, 15 MB como máximo                                  |
| Google Scene Viewer (Android)     | glTF 2.0 o GLB | Hasta 100.000 triángulos, texturas de 2048 px, 10 MB, un mapa UV por malla |
| AR Quick Look de Apple            | USDZ           | iOS 12, iPadOS 12 o visionOS 1 y posteriores                               |

La página de Shopify sobre [cómo encargar un modelo 3D a un profesional](https://help.shopify.com/es/manual/products/product-media/expert-3d-model) da los tamaños del GLB. Los [requisitos de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) añaden que lo ideal son entre 30.000 y 50.000 triángulos y que solo se reproduce la primera animación del archivo. La [galería de Quick Look de Apple](https://developer.apple.com/quick-look-gallery/) indica las versiones del sistema.

## ¿Cómo preparas una entrega que se pueda comprobar?

Antes de exportar, pregunta qué importador y qué versión usará la otra persona. «Blender 4.5» o «Unity con glTFast» te dice mucho más que «un programa 3D».

1. Envía primero un modelo real, con una imagen de cómo debe verse y el eje que va hacia arriba.
2. Pon todos los archivos externos en la misma carpeta: el BIN y las imágenes del glTF, o el MTL y las imágenes del OBJ.
3. Si hay animación, nombra un clip y su rango de fotogramas para que se pueda comprobar ese movimiento exacto.
4. Pide que lo abran en un equipo que nunca haya tenido acceso a tu carpeta de trabajo.
5. Compáralo con luz neutra, de frente, por detrás y desde abajo.

Que el archivo se abra es solo la primera comprobación. Los materiales pueden llegar planos y faltar clips sin que la aplicación muestre ningún error.

## ¿Qué pasó al quitar un archivo?

Exportamos el mismo jarrón de Easy Render como GLB y como glTF con archivos separados, y reabrimos cada versión en una escena limpia de Blender. Después borramos de la carpeta del glTF un recurso cada vez.

| Prueba                           | Resultado en Blender               |
| -------------------------------- | ---------------------------------- |
| GLB reabierto por separado       | Cargaron la geometría y la textura |
| glTF con sus recursos BIN y WebP | Cargaron la geometría y la textura |
| glTF sin la textura WebP         | Cargó la geometría, sin la textura |
| glTF sin el búfer BIN            | Falló la importación               |

![GLB del jarrón reabierto en Blender](/blog/figures/3d-file-formats/blender-reopen.jpg "Reabrimos una exportación del jarrón de Easy Render en una escena limpia de Blender y renderizamos esta vista de comprobación.")

La lección va de empaquetado, no de calidad. Un glTF está tan completo como la carpeta con la que viaja, mientras que un GLB lleva dentro el búfer y las imágenes. En otra prueba, una mesilla exportada como FBX conservó su textura, y el OBJ de la misma escena salió con un MTL que no apuntaba a ninguna imagen.

## ¿Qué falla después de convertir y cómo se arregla?

| Síntoma                            | Causa probable                                         | Solución                                                 |
| ---------------------------------- | ------------------------------------------------------ | -------------------------------------------------------- |
| Superficies grises o blancas       | Faltan las rutas de las texturas o el material         | Envía las imágenes con rutas relativas o exporta en GLB  |
| El objeto aparece tumbado          | Un origen con Z arriba leído como Y arriba, o al revés | Ajusta el eje vertical al exportar y vuelve a exportar   |
| Solo se abre en un dispositivo     | Una extensión que el otro visor no lee                 | Exporta una versión sin esa extensión                    |
| El glTF no abre tras enviarlo      | Se quedó atrás el archivo BIN                          | Envía la carpeta completa o pásate a GLB                 |
| Falta un clip de animación         | Formato sin animación o clip no exportado              | Usa GLB o FBX y exporta el clip por su nombre            |
| El metal o la madera se ven planos | Se perdieron los mapas de rugosidad y metalizado       | Revisa qué mapas lee el importador y vuelve a hornearlos |

El problema de ejes es el más frecuente. Blender trabaja con Z hacia arriba y glTF con Y hacia arriba, y los exportadores de OBJ y FBX te dejan elegir, así que una pareja de ajustes equivocada deja el modelo boca arriba.

## ¿Cómo conviertes entre formatos sin perder trabajo?

Convierte siempre desde el archivo más completo que tengas, nunca desde una copia ya convertida. Al pasar de GLB a OBJ se pierden los mapas de metalizado y rugosidad, y volver a GLB no los recupera.

Blender importa y exporta GLB, glTF, OBJ, FBX y USD, así que cubre casi todas las conversiones. Para una prueba rápida sin instalar nada, el [convertidor 3D de Easy Render](/es/convertidor-3d) guarda el modelo abierto como GLB, glTF, OBJ, PLY o USDZ en el navegador. El [visor 3D online](/es/visor-3d) abre diez formatos para revisar el resultado antes de enviarlo.

Si partes de la foto de un producto, [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara los métodos. Easy Render te da un GLB y un USDZ de cada modelo terminado, con OBJ, FBX y BLEND como exportaciones adicionales.

Para cada formato de entrega, lee [qué es un archivo GLB](/es/guias/archivo-glb) y [qué es un archivo USDZ](/es/guias/archivo-usdz). Si dudas entre empaquetar o separar los archivos, consulta [GLB frente a glTF](/es/guias/glb-vs-gltf), y para aligerar el archivo, [cómo comprimir un GLB](/es/guias/comprimir-glb).

## Preguntas frecuentes

### ¿Qué formato 3D es mejor para una ficha de producto?

GLB para el visor web y la RA en Android, más un USDZ si quieres AR Quick Look en iPhone y iPad. El GLB reúne en un archivo la geometría, los materiales y las texturas, y el navegador lo carga directamente. Mantenlo ligero: Shopify recomienda unos 4 MB y Scene Viewer, como máximo 100.000 triángulos y texturas de 2048 píxeles.

### ¿Un GLB siempre lleva las texturas dentro?

Puede llevar las imágenes dentro, pero un exportador también puede escribir referencias a imágenes externas, como permite la especificación glTF. Para comprobarlo, copia solo el GLB en una carpeta vacía, desconecta la red y ábrelo. Si alguna superficie sale gris, vuelve a exportar con las imágenes integradas en el archivo.

### ¿OBJ admite animación?

No. OBJ guarda geometría estática, coordenadas de textura, normales y un enlace a un archivo de materiales MTL, y el manual de Blender no recoge soporte para esqueletos, cámaras ni transformaciones. Si la otra persona necesita esqueleto y clips, envía GLB o FBX y pídele que reproduzca un clip concreto para confirmar el movimiento.

### ¿Tengo que guardar el proyecto original?

Sí: guarda el proyecto nativo, sus texturas externas y los ajustes de exportación que usaste. GLB, USDZ y OBJ son archivos de entrega, y cada conversión puede dejar algo por el camino. Cuando haya que cambiar el modelo, edita el original, exporta con los mismos ajustes y repite la misma comprobación en la aplicación de destino.
