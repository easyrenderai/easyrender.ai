---

group: glb-file
topic: formats
title: "Qué es un archivo GLB: cómo abrirlo, revisarlo y usarlo"
description: "Un archivo GLB es un modelo 3D en glTF 2.0 binario: qué lleva dentro, cómo abrirlo en cualquier dispositivo, cómo aligerarlo y dónde se usa."
date: 2026-11-14
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "archivo glb"
cta: "Sube una foto nítida de una lámpara de mesa o de una silla y revisa gratis todos los ángulos antes de que se construya ningún GLB."
---

Un archivo GLB es un modelo 3D en la versión binaria de glTF 2.0, el formato abierto del Khronos Group. Un solo .glb lleva la forma, los materiales, las texturas y la animación, si la tiene, y se carga en la web sin archivos aparte. Es el formato habitual del 3D en fichas de producto y de la realidad aumentada en Android.

![Ilustración de una tetera de celadón, con la mitad izquierda en su esmalte real y la derecha en arcilla gris mate bajo una malla blanca de alambre cuyos paneles UV se despegan del cuerpo, sobre fondo oscuro](/blog/illustrations/glb-file/hero.webp "Ilustración, no un resultado de Easy Render: una tetera dibujada mitad esmaltada, mitad como malla de alambre con sus paneles UV despegándose.")

> **Revisa el archivo en el visor donde se va a ver.** Comprueba las texturas, la orientación y la carga en el móvil antes de añadir un modelo a tu ficha de producto. Un GLB puede ser válido y aun así no parecerse a tu producto.

## ¿Qué hay dentro de un archivo GLB?

Un modelo glTF puede venir como un archivo de texto .gltf, con las imágenes de textura aparte y un .bin para la geometría. Un GLB mete todo eso en un solo archivo binario, más fácil de subir, enviar por correo y alojar. La [especificación glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define los dos, y [GLB frente a glTF](/es/guias/glb-vs-gltf) compara cuándo conviene cada paquete.

La estructura es sencilla. Una cabecera de 12 bytes guarda la palabra glTF, el número de versión 2 y la longitud total del archivo. Después vienen dos bloques: uno JSON que describe la escena y otro binario con la geometría y las imágenes.

Comprobamos esos tres campos de la cabecera en cada modelo que entregamos. Si un archivo no empieza por glTF, no es de la versión 2 o declara una longitud distinta de la real, se descarta por dañado antes de que nadie lo descargue, igual que cualquiera de menos de 20.000 bytes.

![El GLB del jarrón de barro de esta página dibujado en proporción a sus bytes: un bloque JSON de 1,4 KB y después un bloque binario con 85 KB de índices de triángulos, 164 KB de posiciones de vértices y coordenadas de textura y una textura WebP de 50 KB, con el mismo modelo como tres archivos glTF separados debajo](diagram:glb-anatomy "Dentro del GLB del jarrón de barro que verás más abajo, leído del propio archivo: 301 KB en total. Con una textura WebP de 1024 píxeles, la mayoría de los bytes son geometría.")

Las cifras del diagrama cuadran al byte, y merece la pena conocer la cuenta. El jarrón tiene 14.590 triángulos, y cada uno indica sus tres esquinas con 2 bytes cada una: 87.540 bytes de índices. Sus 8.406 vértices guardan una posición y una coordenada de textura en 20 bytes cada uno: 168.120 bytes.

## ¿Cuánto pesan los GLB reales y en qué se van los bytes?

Leímos así cada modelo de nuestra galería. Los seis son una sola malla con un solo material y una textura de color WebP de 1024 píxeles, empaquetados para la web. El sillón de bouclé, el sillón giratorio, el jarrón de gres y las dos mesas llevan además mapas de rugosidad y de metalicidad de 512 píxeles para describir sus acabados.

| Modelo                 | Peso del archivo (bytes) | Triángulos | Textura (bytes) | % de geometría |
| ---------------------- | ------------------------ | ---------- | --------------- | -------------- |
| Jarrón de barro        | 308.448                  | 14.590     | 51.354          | 83 %           |
| Jarrón de gres         | 400.792                  | 16.708     | 116.214         | 71 %           |
| Mesa de centro redonda | 326.872                  | 16.228     | 38.038          | 88 %           |
| Sillón giratorio       | 680.936                  | 24.268     | 218.394         | 68 %           |
| Sillón de bouclé       | 622.804                  | 25.879     | 142.236         | 77 %           |
| Mesilla de noche       | 1.302.804                | 69.910     | 55.770          | 96 %           |

Se suele decir que lo que más pesa en un GLB son las texturas. Es verdad en un archivo con PNG de 4096 píxeles. Con una textura WebP de 1024 píxeles, como aquí, la geometría sin comprimir ocupa entre el 68 % y el 96 % de cada archivo, y el número de triángulos decide el peso.

## ¿Qué describen los materiales de un GLB?

Los materiales siguen el modelo PBR de metalicidad y rugosidad. El PBR, o renderizado basado en la física, describe una superficie por su color base, lo metálica que es y lo rugosa que es. Por eso el mismo GLB se ve muy parecido en cualquier visor que siga el estándar.

![La única imagen de textura dentro del GLB del jarrón de barro: la superficie del jarrón cortada en piezas y extendida en plano, con anillos de barro encalado, el borde y la base](/blog/figures/glb-file/clay-vase-texture.webp "La textura de color base de ese GLB, copiada del archivo sin cambios, de 1024 por 1024 píxeles. Las coordenadas de textura le dicen al visor qué pieza envuelve cada parte del jarrón.")

Cada valor que un material deja sin definir toma uno por defecto de la especificación, y uno de ellos pilla por sorpresa a mucha gente. Un metálico sin definir vale 1, totalmente metálico, así que un material que solo fija el color base se dibuja como metal rugoso.

Así, el barro, la madera o la tela pueden verse más oscuros o con un tono extraño. La comprobación es un solo ajuste: pon Metálico a 0 en el material de Blender y vuelve a exportar. La haríamos con cualquier GLB antes de subirlo a una ficha de producto, lo haya hecho quien lo haya hecho.

## ¿Por qué un GLB puede verse facetado?

Las normales de vértice son las direcciones, una por esquina, que usa el visor para sombrear con suavidad una superficie curva. En glTF son opcionales, así que un archivo puede llevar solo posiciones y coordenadas de textura.

La especificación prevé ese caso: si no hay normales, los visores tienen que calcular normales planas. En una malla densa las facetas son pequeñas, pero con una luz lateral baja una superficie curva puede mostrar paneles planos apenas visibles.

Las normales cuestan 12 bytes por vértice, tres números de 4 bytes, así que una malla de 8.000 vértices lleva unos 96.000 bytes de normales. En Blender, aplica Objeto, Sombrear suave y exporta con la casilla Normales marcada para que el archivo lleve normales suaves. `gltf-transform inspect` te dice si un archivo tiene el atributo NORMAL.

## ¿Cómo se abre un archivo GLB?

Necesitas un visor, no un convertidor. Estos abren archivos GLB sin configurar nada:

- En el navegador: arrastra el archivo al [Babylon.js Sandbox](https://sandbox.babylonjs.com/), al [editor de model-viewer](https://modelviewer.dev/editor/) o al [visor 3D gratuito de Easy Render](/es/visor-3d), que muestra los triángulos, las texturas y el peso bajo el modelo.
- En Blender: [Archivo, Importar, glTF 2.0](https://docs.blender.org/manual/es/latest/addons/scene_gltf2.html) (.glb/.gltf).
- En código: three.js y Babylon.js cargan GLB directamente, y Unity lo lee con el [paquete glTFast](https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.0/manual/index.html).
- En Android: [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=es) de Google abre un GLB enlazado desde una página web, en 3D o en realidad aumentada.

Los iPhone y los iPad no abren archivos GLB en AR Quick Look. La realidad aumentada (RA) de Apple usa USDZ, así que las tiendas que quieren RA en los dos sistemas guardan los dos archivos.

![Un jarrón de barro envejecido como archivo GLB, abierto en model-viewer de Google y listo para girar](/showcase/clay-vase.glb "Un GLB real de Easy Render de un jarrón de barro envejecido, abierto en model-viewer, el componente enlazado arriba. El archivo pesa 301 KB: una malla de 14.590 triángulos y una textura WebP de 1024 píxeles, empaquetada con glTF Transform.")

Cuando lo tengas abierto, gíralo despacio. Mira por debajo, por detrás y de cerca los detalles finos, como las asas o las costuras.

Para ver qué lleva dentro sin un visor, ejecuta `gltf-transform inspect` de [glTF Transform](https://gltf-transform.dev/cli) sobre el archivo. Lista cada malla, textura y extensión, con su número de vértices y su tamaño, para que compares tu archivo con la tabla de arriba.

## ¿Para qué se usa un archivo GLB?

En las fichas de producto, Shopify acepta archivos GLB como contenido multimedia del producto. En una web propia, el componente de código abierto [model-viewer](https://modelviewer.dev/) de Google muestra un GLB con un fragmento corto de código, con giro y zoom incluidos.

Fuera del comercio electrónico, el GLB es habitual en el 3D para la web, los videojuegos y las apps de realidad aumentada, porque es compacto, abierto y lo lee casi cualquier programa 3D. Blender lo exporta, y también la mayoría de las herramientas de escaneo y de IA.

Para la RA en Android, el archivo tiene que respetar los límites de Scene Viewer, que recomienda como máximo 10 MB, 100.000 triángulos y texturas de 2048 píxeles. Todos los archivos de la tabla anterior cumplen.

## ¿Cómo se reduce el peso de un GLB?

Para ver qué hace cada comando, los probamos con una copia de la mesilla de noche, el modelo con más triángulos de la tabla anterior, con glTF Transform 4.5. El número de triángulos no cambia salvo que simplifiques.

| Versión de la mesilla de noche                                                | Peso (bytes) | Triángulos |
| ----------------------------------------------------------------------------- | ------------ | ---------- |
| Tal como se muestra en esta web                                               | 1.287.432    | 69.910     |
| Geometría comprimida con Meshopt (`gltf-transform meshopt`)                   | 422.480      | 69.910     |
| Geometría comprimida con Draco (`gltf-transform draco`)                       | 235.776      | 69.910     |
| Simplificada a la mitad de triángulos (`gltf-transform simplify --ratio 0.5`) | 710.072      | 34.954     |

Draco dio el archivo más pequeño, un 82 % más ligero. Meshopt quitó un 67 %, y en el jarrón de barro bajó el archivo de 308.448 a 135.740 bytes. Simplificar por sí solo ahorró menos que cualquiera de los dos, porque los triángulos que quedaban seguían guardados sin comprimir.

Que pese menos tiene un precio. El visor tiene que admitir la compresión: model-viewer y three.js descodifican las dos, pero la documentación de Scene Viewer no recoge ninguna de las dos extensiones. Revisa el archivo comprimido en todos los visores donde se vaya a abrir antes de subirlo a una página.

Nuestra recomendación según el destino:

- Tu propia web con model-viewer: Meshopt o Draco en la geometría y texturas WebP, y después revisa que los bordes no se hayan redondeado.
- RA en Android con Scene Viewer: un GLB sin extensiones de compresión, con texturas JPEG o PNG de 2048 píxeles como máximo, simplificado solo si pasa de 100.000 triángulos.
- Shopify: sube el archivo sin comprimir, porque Shopify optimiza por su cuenta todo lo que pase de 15 MB.

Si tu archivo pesa por las texturas y no por la malla, [cómo comprimir un GLB](/es/guias/comprimir-glb) explica paso a paso cómo reducir cada parte sin perder el detalle útil.

## ¿Cómo se consigue un GLB desde Blender, un escaneo o una foto?

En Blender, ve a Archivo, Exportar, glTF 2.0 y elige glTF binario (.glb) en Formato, para que las texturas viajen dentro del archivo. Marca Normales y UV en el apartado Malla, y elige JPEG para las imágenes salvo que el modelo necesite transparencia.

Las apps de escaneo y las herramientas de IA suelen ofrecer el GLB como descarga directa. Si exportas desde Blender, [cómo exportar un GLB desde Blender](/es/guias/exportar-glb-blender) repasa cada ajuste para que las texturas no se queden por el camino.

Las formas de conseguir el modelo, desde modelarlo a mano hasta partir de una sola foto, se comparan en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d). Para el catálogo de una tienda, [modelos 3D para ecommerce](/es/guias/modelos-3d-para-ecommerce) explica qué camino conviene a cada producto.

Easy Render, por ejemplo, genera el modelo a partir de una sola foto y entrega un GLB y un USDZ de cada modelo terminado. Los pasos están en [cómo generar un modelo 3D a partir de fotos](/es/guias/como-crear-un-modelo-3d-a-partir-de-fotos). El modelo conserva la forma y los materiales, no las medidas.

## GLB a USDZ: ¿necesitas los dos?

Para la realidad aumentada en iPhone y iPad, sí. Reality Converter de Apple, una app gratuita para Mac, convierte un GLB en USDZ, y las versiones recientes de Blender exportan USDZ directamente. [Qué es un archivo USDZ](/es/guias/archivo-usdz) cubre la parte de Apple, incluido por qué un USDZ puede salir más grande que el GLB del que parte.

| Archivo | Qué lleva dentro                                          | Se abre en                                        | Úsalo para                                          |
| ------- | --------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------- |
| GLB     | Un solo archivo binario: geometría, materiales y texturas | Navegadores, Blender y Scene Viewer en Android    | Fichas de producto, 3D en la web y RA en Android    |
| glTF    | Un .gltf en JSON, un .bin e imágenes de textura aparte    | Los mismos visores, si los archivos siguen juntos | Editar e inspeccionar, porque el JSON se puede leer |
| USDZ    | Un zip sin comprimir con capas USD y sus imágenes         | Quick Look en iPhone, iPad y Mac                  | RA en dispositivos de Apple                         |

## ¿Qué falla en un GLB y cómo se arregla?

Casi todos los problemas de un GLB vienen de unas pocas causas. Esta es la lista que repasamos, de lo que ves a lo que tienes que cambiar.

| Síntoma                                     | Causa                                                                               | Solución                                                               |
| ------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| El modelo se ve gris liso                   | Un .gltf guardado sin sus texturas, o una exportación con las imágenes desactivadas | Exporta de nuevo como .glb binario, para que las texturas vayan dentro |
| El archivo pesa decenas de megas            | Texturas de 4096 píxeles, o demasiadas texturas                                     | Baja las texturas a 2048 o 1024 y comprime la geometría                |
| Las superficies curvas se ven facetadas     | No hay normales de vértice, así que el visor dibuja normales planas                 | Sombrear suave en Blender y exporta con normales                       |
| El barro o la tela se ven oscuros o teñidos | Metálico sin definir, así que se aplica el valor por defecto, totalmente metálico   | Pon Metálico a 0 y exporta de nuevo                                    |
| Manchas negras, o partes vistas por dentro  | Caras orientadas al revés                                                           | En Blender, recalcula las normales hacia fuera                         |
| Se abre en un visor y falla en otro         | Una extensión glTF que el segundo visor no admite, como Draco o las texturas WebP   | Exporta una versión sin extensiones para ese visor                     |
| Una subida dice que el archivo no es válido | Una descarga cortada, así que la longitud declarada no coincide                     | Descárgalo de nuevo y compara el peso del archivo                      |

## ¿Qué no te dice un archivo GLB?

glTF mide en metros, pero un modelo solo tiene el tamaño correcto si quien lo hizo lo fijó bien. Un modelo generado a partir de una foto no tiene un tamaño medido, así que mantén las medidas en el texto de la ficha.

Un GLB tampoco dice nada de la calidad del modelo. Un archivo puede pasar el [validador de glTF](https://github.khronos.org/glTF-Validator/) y tener aun así la pata de una silla derretida o una textura borrosa, algo que solo detectas al revisarlo en un visor.

## Preguntas frecuentes

### ¿GLB y glTF son lo mismo?

Son el mismo formato en dos paquetes. glTF puede ser un archivo de texto .gltf con las texturas y la geometría en archivos aparte, mientras que GLB, la versión binaria, lo mete todo en uno solo. Los dos siguen el estándar glTF 2.0 del Khronos Group, y casi todas las herramientas que leen uno también leen el otro.

### ¿Se puede abrir un archivo GLB en un iPhone?

No de forma nativa en AR Quick Look, que usa USDZ. Sí puedes ver un GLB en el navegador del iPhone con un visor web como el Babylon.js Sandbox. Para la realidad aumentada en Apple, convierte el GLB a USDZ con Reality Converter en un Mac, o pide a tu herramienta los dos archivos.

### ¿Cómo se convierte un GLB a otro formato?

Ábrelo en Blender, que importa GLB y exporta FBX, OBJ, USD y USDZ, entre otros. Cada conversión puede perder información: OBJ, por ejemplo, no admite materiales de metalicidad y rugosidad, así que un tirador de latón puede verse plano después. Revisa el archivo convertido en un visor antes de usarlo en cualquier sitio donde lo vaya a ver un cliente.

### ¿Por qué mi archivo GLB pesa tanto?

Normalmente por texturas grandes, o por la geometría sin comprimir cuando las texturas ya son pequeñas. En nuestras pruebas, la compresión Draco dejó un modelo de 69.910 triángulos en 235.776 bytes, desde 1.287.432. Baja las texturas a 2048 o 1024 píxeles, comprime la geometría con glTF Transform y comprueba en un visor que las superficies siguen bien.

### ¿Por qué mi GLB se ve gris o sin texturas?

Casi siempre porque las texturas no se exportaron: un modelo .gltf reempaquetado sin sus archivos de textura, o una herramienta que solo exporta geometría, da una forma gris lisa. Vuelve a exportarlo como .glb binario para que las texturas vayan dentro. Si se ve bien en el Babylon.js Sandbox pero no en una app, el problema es esa app.
