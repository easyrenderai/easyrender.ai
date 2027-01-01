---

group: "shopify-3d-models"
topic: stores
title: "Cómo añadir modelos 3D a productos de Shopify"
description: "Añade modelos 3D a Shopify: formatos y límites de tamaño que acepta, pasos de subida, cómo comprobar el tema y cómo abre el comprador el modelo en RA."
date: 2026-11-20
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "modelos 3d shopify"
cta: "Sube la foto de un producto, revisa gratis la vista previa de ángulos y añade después el GLB a un producto en borrador de Shopify."
---

Para añadir un modelo 3D a un producto de Shopify, sube un archivo GLB o USDZ en la sección Multimedia del producto, en el panel de control. Shopify acepta archivos de hasta 500 MB y optimiza cualquier modelo de más de 15 MB. Tu tema tiene que admitir medios 3D, y una foto clara debe seguir la primera en la galería.

![Una caja de envío abierta dibujada mitad en cartón verde y mitad en arcilla gris mate con una malla blanca, sobre fondo oscuro](/blog/illustrations/shopify-3d-models/hero.webp "Ilustración, no un resultado de Easy Render: una caja de envío abierta dibujada en cartón verde por un lado y como malla de arcilla por el otro.")

## ¿Qué acepta Shopify para los modelos 3D?

Las reglas están en la página de Shopify sobre [tipos de contenido multimedia de producto](https://help.shopify.com/es/manual/products/product-media/product-media-types), que revisamos el 30 de noviembre de 2026. Caben en una tabla, así que tenla a mano mientras preparas los archivos.

| Medio     | Formatos                                   | Límite por archivo                           | Nota                                                |
| --------- | ------------------------------------------ | -------------------------------------------- | --------------------------------------------------- |
| Modelo 3D | GLB, USDZ                                  | 500 MB                                       | Los archivos de más de 15 MB se optimizan solos     |
| Imagen    | PNG, JPEG, WebP, HEIC, GIF, TIFF, BMP, SVG | 20 MB, hasta 5000 × 5000 px o 25 megapíxeles | PNG y después JPEG sirven para casi todas las fotos |
| Vídeo     | MP4, MOV, WebM                             | 1 GB, hasta 10 minutos y 4K                  | Al comprador se le sirve en MP4 o HLS               |

Un producto admite hasta 250 elementos multimedia en total, entre imágenes, vídeos y modelos 3D, según la [guía de Shopify para añadir contenido multimedia](https://help.shopify.com/es/manual/products/product-media/add-media). El primero es el elemento destacado, el que aparece en las colecciones, en el carrito y en el pago.

La [documentación para desarrolladores de Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) indica que sirve los modelos 3D como GLB en la web y como USDZ para la RA en iOS. El GLB es el archivo que muestran los navegadores, y un [archivo USDZ](/es/guias/archivo-usdz) es el formato de Apple para la realidad aumentada (RA) en iPhone y iPad.

## ¿Qué debes comprobar antes de subir el archivo?

Elige un producto que ya exista, con fotos claras, y un modelo que hayas abierto tú. Abre el GLB en un visor independiente y gíralo hasta ver la trasera y la base. Revisa la orientación, las superficies y las texturas, y apunta el peso del archivo.

La orientación es la sorpresa habitual. La [especificación glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fija +Y como arriba y el frente del modelo mirando a +Z, así que un archivo exportado con otro criterio aparece tumbado en el visor.

![El GLB del sillón giratorio que generó Easy Render, abierto de nuevo en Blender con una vista gris neutra](/blog/figures/shopify-3d-models/chair-inspection.webp "El GLB del sillón giratorio que generó Easy Render, abierto de nuevo en Blender con una vista gris neutra para revisar la forma y la orientación antes de subirlo.")

El peso decide cuánto espera el comprador. Shopify optimiza todo lo que pase de 15 MB, pero si [comprimes el GLB](/es/guias/comprimir-glb) tú antes, eliges qué cambia y puedes compararlo con el original.

| Qué compruebas                             | Dónde lo compruebas                           |
| ------------------------------------------ | --------------------------------------------- |
| Orientación y texturas del GLB original    | Visor independiente antes de subirlo          |
| Peso del archivo frente al límite de 15 MB | El explorador de archivos antes de subirlo    |
| Si el procesamiento ha terminado           | Contenido multimedia del producto en borrador |
| Miniatura y posición en la galería         | Vista previa del tema de la tienda            |

## ¿Cómo añades el modelo en el panel de control de Shopify?

1. En el panel de control de Shopify, abre **Productos** y elige uno. Para la primera prueba, duplícalo y deja la copia en **Borrador**. No cambies el estado del original, porque dejaría de estar a la venta.
2. En la sección **Multimedia**, haz clic en **Subir nuevo** y elige el archivo GLB o USDZ, o arrástralo encima. En la app móvil de Shopify, el icono + de esa misma sección añade contenido.
3. Espera a que termine el procesamiento y guarda el producto.
4. Arrastra una foto clara a la primera posición. Ese elemento destacado sale en las colecciones, el carrito y el pago, donde un modelo que gira no ayuda.
5. Abre la vista previa del producto, selecciona el modelo en la galería y gíralo para ver la trasera y la base.

Si Shopify rechaza la subida, compara primero el formato y el peso con la tabla de arriba. Después vuelve a abrir el archivo en tu visor, porque un GLB que no se abre ahí tampoco se procesará en Shopify.

Si no sabes qué productos siguen sin modelo, un asistente de IA puede darte la lista. [Qué MCP de Shopify conectar](/es/guias/shopify-mcp) explica cómo hacerlo con acceso de solo lectura; el GLB lo sigues subiendo tú, con los pasos de arriba.

## ¿Tu tema muestra modelos 3D?

La subida puede funcionar y la tienda seguir sin enseñar nada. La [página de Shopify sobre contenido multimedia](https://help.shopify.com/es/manual/products/product-media) dice que necesitas un tema compatible con modelos 3D y vídeos, y que las versiones antiguas de algunos temas hay que actualizarlas.

Busca en las características del tema «contenido multimedia» o «modelos 3D» antes de culpar al archivo. Una plantilla de producto personalizada o muy retocada puede mostrar solo imágenes, así que prueba esa plantilla y no la del tema por defecto.

| Síntoma                                                 | Dónde revisar                                                     |
| ------------------------------------------------------- | ----------------------------------------------------------------- |
| La subida se rechaza                                    | Formato y límites de archivo                                      |
| Se abre en el panel de control, pero falta en la tienda | Compatibilidad del tema con medios 3D y su versión                |
| Funciona el visor, pero no se abre la RA                | El dispositivo, el navegador y el archivo procesado               |
| Sale el modelo antes que la foto principal              | El orden en el contenido multimedia                               |
| El acabado cambia al abrir el modelo                    | Compara el archivo original con el procesado bajo una luz similar |
| El modelo tarda en el móvil                             | El peso de descarga y cuánto tarda en poder girarse               |

## ¿Cómo abre el comprador el modelo en RA?

En un iPhone o un iPad, un tema compatible pasa el modelo a [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/), el visor de Apple para USDZ. En Android, la RA va por Scene Viewer de Google cuando el tema la ofrece.

Prueba el viaje completo, no solo la apertura. Quien abre la RA debe volver a la ficha con la variante que eligió, sin recargar la página. Para ver cómo llaman otras tiendas al botón de RA, mira estos [ejemplos de realidad aumentada en comercios](/es/guias/realidad-aumentada-en-tiendas).

| Sesión                         | Resultado esperado                                                   |
| ------------------------------ | -------------------------------------------------------------------- |
| Escritorio, sin iniciar sesión | Aparece la foto principal y el modelo se puede girar                 |
| Móvil, sesión nueva            | El modelo abre al seleccionarlo y se puede volver a las fotos        |
| Dispositivo Apple compatible   | Quick Look se abre donde esté habilitado y permite volver a la ficha |

## ¿Y si tienes fotos pero no modelo?

Casi todos los catálogos empiezan solo con fotos. [Cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara las vías, desde un artista 3D o la fotogrametría hasta un modelo generado a partir de una foto de producto.

Easy Render genera el modelo a partir de una foto. La vista previa de ángulos es gratis con una cuenta gratuita, y un modelo terminado cuesta {{renderCredits}} créditos, como recoge la [página de precios de Easy Render](/es/precios). Cada modelo terminado se descarga en GLB y en USDZ, con OBJ, FBX y BLEND como exportaciones adicionales, así que el GLB o el USDZ va directo al contenido multimedia.

Para un catálogo entero, la app de Easy Render para Shopify funciona de otra manera: crea los modelos a partir de las fotos de producto y añade un botón Ver en tu habitación y un código QR con un bloque del tema. El acceso es por invitación y necesita un tema Online Store 2.0, como explica [Easy Render para tiendas online](/es/ecommerce).

Shopify no tiene un campo de medidas que la app pueda leer, así que añade el ancho, el fondo o el alto de cada pieza en la pestaña Tamaño de Easy Render antes de descargar o publicar el modelo. Así, la realidad aumentada la muestra a ese tamaño.

Qué aporta el 3D a una ficha de producto, y dónde siguen mandando las fotos, está en [modelos 3D para ecommerce](/es/guias/modelos-3d-para-ecommerce). Si también vendes en WooCommerce, [cómo añadir un visor 3D a WooCommerce](/es/guias/visor-3d-woocommerce) cubre esa tienda.

## Preguntas frecuentes

### ¿Qué formatos de archivo 3D acepta Shopify?

Shopify acepta GLB y USDZ para los modelos 3D, hasta 500 MB por archivo, y optimiza solos los que pasan de 15 MB. Las imágenes llegan a 20 MB y los vídeos a 1 GB. Un producto admite hasta 250 elementos multimedia en total, contando imágenes, vídeos y modelos 3D.

### ¿Funciona en cualquier tema de Shopify?

No. Shopify pide un tema compatible con modelos 3D y vídeos, y algunas versiones antiguas necesitan actualizarse antes. Una plantilla de producto personalizada también puede mostrar solo imágenes, así que abre un borrador en el móvil y comprueba que el modelo se abre desde la galería y que puedes volver a las fotos.

### ¿Debo sustituir la foto principal por el modelo?

No. Deja una foto clara en primer lugar y coloca el modelo después de las imágenes que explican el producto más rápido. El primer elemento también sale en las colecciones, el carrito y el pago. En el móvil, selecciona el modelo, gíralo y comprueba que vuelves a las fotos sin recargar.

### ¿Por qué el modelo se ve distinto después de subirlo?

Shopify optimiza la geometría y las texturas de los archivos de más de 15 MB intentando conservar su aspecto. Compara el modelo procesado con el original bajo una luz parecida. Si algo ha cambiado, comprime tú el archivo por debajo de 15 MB, para decidir qué se simplifica, y vuelve a subirlo.
