---

group: "glb-vs-gltf"
topic: formats
title: "GLB frente a glTF: cuándo elegir cada uno"
description: "GLB vs glTF con un modelo real: cuánto pesa cada paquete, qué se rompe si falta un archivo y cuál enviar a una tienda online o a un desarrollador."
date: 2026-11-25
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "glb vs gltf"
cta: "Parte de una foto de producto, revisa gratis la vista previa de ángulos y descarga el modelo terminado en un solo GLB."
---

GLB y glTF son el mismo formato 3D en dos paquetes. Un GLB es un único archivo binario con la escena, la geometría y las imágenes dentro, mientras que un glTF es un JSON legible que apunta a un .bin y a imágenes aparte. Envía un GLB cuando el modelo tenga que viajar en un solo archivo, y glTF cuando necesites editar o cachear las piezas.

![Ilustración de un jarrón redondeado, con la mitad izquierda esmaltada y la derecha en arcilla gris mate bajo una malla blanca de alambre, sobre fondo oscuro](/blog/illustrations/glb-vs-gltf/hero.webp "Ilustración, no un resultado de Easy Render: un jarrón dibujado mitad esmaltado, mitad como malla de arcilla y alambre.")

## ¿Qué diferencia hay entre GLB y glTF?

Los dos siguen la [especificación glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) del Khronos Group. La descripción de la escena es el mismo JSON en ambos: nodos, mallas, materiales y los accesores que indican dónde empieza cada lista de números. Solo cambia el envoltorio.

En un paquete .gltf, el JSON nombra sus recursos con una URI. Una exportación típica es `modelo.gltf`, un `modelo.bin` con los datos de los vértices y una imagen por textura. El JSON también puede llevar esos datos dentro como texto base64, lo que deja un solo archivo pero hace que la parte binaria pese alrededor de un tercio más.

Un GLB mete ese mismo JSON y los datos binarios en un único contenedor. Empieza con una cabecera de 12 bytes: la palabra glTF, la versión 2 y la longitud total en bytes. Después vienen un bloque JSON y un bloque binario, cada uno rellenado hasta un múltiplo de 4 bytes.

Cada paquete tiene incluso su propio tipo de contenido, `model/gltf+json` y `model/gltf-binary`. Si el servidor los envía, el navegador y el visor reconocen el archivo antes de leerlo.

| Paquete         | Archivos                       | Se lee en un editor de texto | Se rompe cuando                          | Mejor para                               |
| --------------- | ------------------------------ | ---------------------------- | ---------------------------------------- | ---------------------------------------- |
| GLB             | 1                              | No, es binario               | El archivo llega cortado                 | Subidas, correo, fichas de producto y RA |
| glTF separado   | 3 o más: .gltf, .bin, imágenes | Sí, el JSON                  | Falta o se renombra un .bin o una imagen | Editar, depurar y cachear por partes     |
| glTF incrustado | 1                              | Sí, entre mucho base64       | El archivo llega cortado                 | Herramientas que piden un solo texto     |

## ¿Qué cambió al exportar el mismo jarrón?

Exportamos el mismo jarrón de gres dos veces en Blender 5.2.3, una como glTF binario y otra como glTF separado. El jarrón tiene 16.708 triángulos y una textura de color WebP de 1024 píxeles. Entre las dos exportaciones no cambiamos nada más.

| Archivo de la entrega     | GLB (bytes)        | glTF separado (bytes) |
| ------------------------- | ------------------ | --------------------- |
| JSON de la escena         | Dentro del archivo | 2.124                 |
| Búfer de geometría (.bin) | Dentro del archivo | 1.702.680             |
| Textura de color WebP     | Dentro del archivo | 28.466                |
| Total                     | 1.732.772          | 1.733.270             |

El paquete separado pesó 498 bytes más, menos de un 0,03 %. Esa diferencia son los nombres de archivo escritos en el JSON, menos la cabecera y el relleno del GLB. El envoltorio, por sí solo, no hace un modelo más ligero ni más pesado.

Fíjate en que el 98 % de esos bytes es geometría. Si un archivo pesa demasiado para una página, el paquete no es la palanca correcta: [cómo comprimir un GLB](/es/guias/comprimir-glb) explica los cambios de geometría y textura que sí lo reducen.

La variante incrustada es la que crece. Base64 escribe cada 3 bytes como 4 caracteres, así que los 1.731.146 bytes de búfer e imagen de este jarrón pasarían a ocupar unos 2,31 MB de texto.

![El jarrón de gres reabierto en Blender desde su exportación glTF separada, con los archivos BIN y WebP junto al JSON](/blog/figures/glb-vs-gltf/vase-gltf-render.jpg "Exportación glTF separada del jarrón reabierta en Blender, con el BIN y el WebP junto al JSON.")

## ¿Qué se rompe si a un glTF le falta un archivo?

Quitamos un archivo cada vez de copias de la exportación separada y abrimos cada copia en una sesión limpia de Blender.

| Copia abierta       | Qué hizo Blender                                                  |
| ------------------- | ----------------------------------------------------------------- |
| El GLB solo         | Cargó la geometría y la imagen                                    |
| glTF con BIN y WebP | Cargó la geometría y la imagen                                    |
| glTF sin el WebP    | Cargó la geometría, con una imagen vacía de 0 por 0 píxeles       |
| glTF sin el BIN     | Se detuvo con un error de recurso ausente que nombraba `vase.bin` |

La textura que falta es el caso peligroso. Blender abrió el jarrón sin protestar, y solo la imagen de 0 por 0 píxeles delataba que los píxeles ya no estaban. Un comprador vería un jarrón gris liso y ningún aviso.

El búfer que falta, en cambio, se nota enseguida. El JSON dice dónde está cada vértice pero no guarda ninguno, así que la importación se para.

Un GLB no puede perder una pieza así, porque es un solo archivo. Sí puede llegar cortado por una descarga fallida, y por eso un buen visor compara la longitud de la cabecera con los bytes que han llegado.

## ¿Cómo pruebas una entrega antes de enviarla?

1. Copia solo los archivos que vas a enviar en una carpeta nueva y vacía. Para un GLB es uno solo; para glTF, el .gltf, el .bin y todas las imágenes.
2. Abre esa copia en otro ordenador o con otro usuario, para que no se cuele ninguna textura de tu carpeta de trabajo.
3. Arrastra los archivos a un visor que diga qué ha cargado. El [visor 3D de Easy Render](/es/visor-3d), gratuito, acepta un .gltf junto con su .bin y sus imágenes, nombra cualquier archivo que no encuentre y muestra triángulos, texturas y peso bajo el modelo.
4. Pasa el [validador de glTF de Khronos](https://github.com/KhronosGroup/glTF-Validator) por los mismos archivos. Señala las URI que no puede cargar y los datos que incumplen la especificación.
5. Compara los recuentos con el original. El jarrón debe dar 16.708 triángulos y una textura de 1024 por 1024 en los dos paquetes.

## ¿Qué paquete conviene enviar?

| Destino                                             | Envía           | Por qué                                                                     |
| --------------------------------------------------- | --------------- | --------------------------------------------------------------------------- |
| Ficha de producto en Shopify o WooCommerce          | GLB             | Una sola subida, nada que mantener junto                                    |
| RA en Android con Scene Viewer                      | GLB             | Una sola dirección abre el modelo entero                                    |
| Correo o una carpeta compartida                     | GLB             | Los adjuntos y la sincronización pueden perder o renombrar archivos sueltos |
| Un desarrollador que retoca materiales              | glTF separado   | El JSON se lee y las imágenes se cambian una a una                          |
| Tu propio servidor, un producto en varios acabados  | glTF separado   | Un búfer de geometría en caché y una imagen por acabado                     |
| Una herramienta que solo admite un archivo de texto | glTF incrustado | Un solo archivo con JSON legible                                            |

Nuestra recomendación: envía un GLB salvo que alguien te pida los archivos por separado. Casi todas las fichas y tiendas esperan un solo archivo, y un solo archivo no tiene rutas que romper.

Los acabados son la única ventaja real de los archivos separados en la web. Cuatro acabados de una silla de roble pueden compartir un único búfer de geometría y cambiar solo la textura, así que quien vuelve a la página descarga el búfer una vez y cada acabado nuevo como una imagen pequeña.

## ¿Cómo se pasa de GLB a glTF y al revés?

No se pierde nada en ninguna dirección, porque el contenido es el mismo. Tienes tres caminos, de más a menos preparación.

- En Blender: importa el archivo y ve a Archivo, Exportar, glTF 2.0; en Formato elige glTF binario (.glb) o glTF separado (.gltf + .bin + texturas). El [manual de glTF de Blender](https://docs.blender.org/manual/en/5.1/addons/import_export/scene_gltf2.html) recoge el resto de opciones.
- Desde la línea de comandos: [glTF Transform](https://gltf-transform.dev/cli) reempaqueta un archivo con `gltf-transform copy modelo.glb modelo.gltf`, y al revés intercambiando los dos nombres.
- En el navegador: el [convertidor 3D de Easy Render](/es/convertidor-3d) genera un GLB, o un glTF en un solo JSON con los datos incrustados, en tu propio dispositivo.

Después de convertir, abre el resultado en el mismo visor que el original y compara los recuentos. Una reexportación puede renombrar las texturas, así que revisa cualquier código de la página que siga apuntando a los nombres antiguos.

## ¿Qué falla con cada paquete?

| Síntoma                                          | Causa                                                             | Solución                                                                           |
| ------------------------------------------------ | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Modelo gris después de subirlo                   | Un .gltf subido sin sus imágenes                                  | Sube el GLB, o todos los archivos con su carpeta                                   |
| La textura se ve en local y falta en el servidor | Cambian mayúsculas y minúsculas, como Image_0.WEBP e Image_0.webp | Copia el nombre exacto en el JSON: casi todos los servidores distinguen mayúsculas |
| Falta la textura tras renombrarla                | El JSON sigue apuntando al nombre antiguo                         | Renómbrala también en el JSON, o vuelve a exportar                                 |
| Falla un archivo con espacios en el nombre       | La URI se escribió sin codificar                                  | Usa nombres sin espacios, o %20 dentro de la URI                                   |
| La tienda rechaza la subida por no válida        | Un GLB cortado durante la transferencia                           | Descárgalo de nuevo y compara el número de bytes                                   |

Si todavía no tienes modelo, la [guía para hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara modelar, escanear y partir de una sola foto. Para situar GLB y glTF frente a OBJ, FBX o USDZ, consulta los [formatos de archivo 3D](/es/guias/formatos-de-archivo-3d). Cómo abrir y revisar un GLB paso a paso está en [qué es un archivo GLB](/es/guias/archivo-glb).

Easy Render entrega cada modelo terminado como un único GLB, más un USDZ para la realidad aumentada en iPhone, así que no hay archivos sueltos que mantener juntos. También puedes exportarlo a OBJ, FBX y BLEND. La vista previa de ángulos es gratis con una cuenta gratuita, y el modelo terminado se paga con créditos.

## Preguntas frecuentes

### ¿Un GLB pesa menos que un glTF?

No por sí mismo: en nuestra prueba el mismo jarrón pesó 1.732.772 bytes como GLB y 1.733.270 bytes como glTF separado, 498 bytes de diferencia. La excepción es el glTF incrustado, porque el texto base64 hace que la parte binaria pese un tercio más. Para aligerar un archivo, comprime la geometría o las texturas.

### ¿Un GLB puede depender de archivos externos?

Puede, porque la especificación permite que un GLB apunte a imágenes o búferes externos con una URI, aunque casi todos los exportadores lo meten todo dentro. Copia el GLB solo en una carpeta vacía y ábrelo sin conexión. Si desaparece una textura, dependía de algo que se quedó atrás, y conviene exportarlo de nuevo con todo incrustado.

### ¿Qué paquete subo a una tienda online?

Sube un GLB, porque las plataformas de tienda y los visores de RA esperan un archivo por modelo, y el GLB lleva consigo su geometría y sus texturas. Los archivos glTF sueltos dependen de rutas que un formulario de subida no conserva. Para la RA en iPhone, añade un USDZ hecho a partir del mismo GLB.

### ¿Por qué el mismo modelo se ve distinto en dos visores?

Los visores pueden diferir en la iluminación, el mapeo de tonos o la compatibilidad con materiales y extensiones. Compara los dos paquetes en el mismo visor y con los mismos ajustes para acotar la causa. Si la textura solo falta después de mover la exportación, revisa su URI y la ruta de la imagen entregada.
