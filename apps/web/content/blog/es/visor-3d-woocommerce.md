---

group: "woocommerce-3d-models"
topic: stores
title: "Cómo añadir un visor 3D a WooCommerce"
description: "Añade un visor 3D a WooCommerce con un GLB propio, o crea los modelos desde las fotos y pon en cada ficha un botón Ver en tu habitación con código QR."
date: 2026-11-29
updated: 2026-12-28
author: Jorge Rodríguez
authorType: person
keyword: "visor 3d woocommerce"
cta: "Sube la foto de un producto de tu WooCommerce y revisa gratis su vista previa de ángulos antes de conectar el catálogo."
---

Puedes añadir un visor 3D a WooCommerce de dos formas. Si ya tienes un GLB, cárgalo con una extensión de visor o con un elemento model-viewer en la plantilla de producto. Si solo tienes fotos, el conector de Easy Render crea los modelos y añade a la ficha un botón Ver en tu habitación y un código QR.

![Un molinillo de café redondo dibujado mitad en su acabado crema y gris y mitad en arcilla gris mate con una malla blanca, sobre fondo oscuro](/blog/illustrations/woocommerce-3d-models/hero.webp "Ilustración, no un resultado de Easy Render: un molinillo de café dibujado con su acabado real por un lado y como malla de arcilla por el otro.")

> **Prueba qué puede hacer el cliente al cerrar el visor.** Debe poder elegir la variante y añadirla al carrito sin tener que buscar el botón de compra.

## ¿Qué integración encaja con tu tienda?

Parte de lo que ya tienes. Una tienda con archivos GLB terminados necesita una forma de mostrarlos; una tienda con solo fotos necesita antes los modelos.

| Punto de partida                                              | Integración                    | Qué revisar primero                                              |
| ------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------- |
| Ya tienes un GLB y quieres gestionar el visor desde WordPress | Una extensión de WooCommerce   | Qué archivos admite y dónde aparece el visor                     |
| Ya tienes un GLB y controlas la plantilla                     | Un visor web como model-viewer | Las URL públicas, la carga y la disposición en móvil             |
| Tienes fotos de producto y todavía ningún modelo              | El conector de Easy Render     | El número de productos y el total de créditos que marca el botón |

Las dos primeras vías ponen un modelo que gira dentro de la ficha. El conector deja la galería como está y añade un botón bajo el bloque de añadir al carrito, que abre el modelo en su propia página de 3D y realidad aumentada (RA).

[Arty 3D Viewer](https://woocommerce.com/document/arty-3dmodelviewer/) es un ejemplo documentado de extensión que admite GLB y permite configurar la posición y la altura del visor. Requiere una cuenta y una suscripción de Arty. Revisa las características de la extensión que elijas, sobre todo si las variantes tienen modelos distintos.

## Si ya tienes un archivo GLB

1. Escoge un producto que ya exista en una copia de pruebas de tu tienda. Conserva la [imagen principal y la galería de WooCommerce](https://woocommerce.com/document/adding-product-images-and-galleries/), con una foto de cada variante que importe.
2. Sube el GLB y asígnalo al producto en la extensión. Si controlas la plantilla, los [ejemplos de model-viewer](https://modelviewer.dev/examples/loading/) muestran cómo cargar el modelo y su imagen inicial. Aloja los archivos en URL HTTPS que abran sin sesión y configura el acceso entre orígenes si el GLB está en otro dominio.
3. Abre la ficha sin sesión. Gira el modelo, cambia de variante y añade la que has elegido al carrito. Repite la prueba en una pantalla estrecha y en los navegadores que vayas a admitir.

| Resultado esperado                                | Cómo comprobarlo                                                       |
| ------------------------------------------------- | ---------------------------------------------------------------------- |
| La foto se ve antes de cargar el modelo           | Conserva la galería y configura una imagen inicial en el visor         |
| Al cambiar de variante se abre el modelo correcto | Compara la referencia o el identificador de la variante con el archivo |
| Los botones de compra siguen a mano               | Cierra el visor y añade la variante desde la propia ficha              |

Revisa el archivo antes de asignarlo. Un GLB es un único archivo binario que lleva dentro la malla, las texturas y los materiales, y por eso lo prefieren los visores web. La diferencia con su versión en varios archivos está en [GLB frente a glTF](/es/guias/glb-vs-gltf).

El peso cuenta en el móvil. Un modelo de varios megas hace esperar a quien navega con datos, así que [comprime el GLB](/es/guias/comprimir-glb) y compara el resultado con el original antes de subirlo.

Si prefieres no alojar el GLB en tu servidor, las [alternativas a Sketchfab](/es/guias/alternativas-sketchfab) comparan los servicios que lo publican por ti y lo que permite cada uno.

Si aún no tienes modelo, [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara las vías, desde un artista 3D hasta un modelo generado a partir de una foto de producto.

## ¿Cómo funciona el conector de Easy Render?

El [conector de Easy Render para WooCommerce](/es/ecommerce) convierte las fotos de tus productos en modelos 3D. Cada producto con un modelo terminado recibe en su ficha un botón Ver en tu habitación y un código QR. Necesita WordPress 6.0 o posterior, PHP 7.4 o posterior, WooCommerce y fotos de producto servidas por HTTPS.

1. [Descarga el ZIP del plugin](/downloads/easyrender-3d.zip). Súbelo en **Plugins → Añadir nuevo → Subir plugin**, como explica la [documentación de plugins de WordPress](https://wordpress.org/documentation/article/manage-plugins/), y actívalo.
2. Abre **WooCommerce → 3D y RA** y pulsa **Conectar con Easy Render**. Inicia sesión o crea una cuenta gratis y confirma que es tu tienda.
3. Lee el botón antes de pulsarlo. La página cuenta los productos publicados que tienen una foto HTTPS y todavía no tienen modelo, pide el precio a Easy Render y muestra en el botón el número de productos y el total de créditos. Para empezar poco a poco, marca **Elegir productos** y escoge uno: el botón muestra entonces el precio de ese.
4. Púlsalo. Los productos salen en lotes de 100, y el clic lleva el total que has visto, así que una tanda que costara más se rechaza en lugar de cobrarse.
5. Sigue la nueva columna 3D de la lista de productos, donde cada producto muestra su estado.

El conector usa la foto principal de cada producto. Los productos sin foto HTTPS se saltan y se cuentan, así sabes cuántos necesitan una todavía.

El conector también envía las medidas de cada producto, la longitud, la anchura y la altura que WooCommerce guarda en Dimensiones, en la pestaña Envío de los datos del producto. Así, el modelo empieza con ese tamaño. Si luego cambias las medidas en WooCommerce, ajústalas en la pestaña Tamaño del modelo en Easy Render.

Los créditos se gastan cuando empieza a construirse cada modelo, nunca antes de tu clic. Un modelo terminado cuesta {{renderCredits}} créditos, como recoge la [página de precios de Easy Render](/es/precios). Mientras queda trabajo pendiente, una tarea en segundo plano revisa cada cinco minutos y copia el estado de cada producto en WooCommerce, así que puedes cerrar la página.

| Estado en la columna 3D  | Qué significa                                           | Qué hacer                                                        |
| ------------------------ | ------------------------------------------------------- | ---------------------------------------------------------------- |
| 3D listo                 | El modelo está terminado y el botón aparece en la ficha | Abre la ficha y comprueba el botón y el código QR                |
| En curso                 | El producto está en cola, en borrador o en construcción | Nada; la columna se actualiza sola                               |
| Esperando créditos       | La cuenta se quedó sin créditos durante la tanda        | Añade créditos desde el enlace de la página y el producto sigue  |
| Necesita una foto válida | La foto principal no sirvió para construir un modelo    | Cámbiala por una foto nítida del producto entero, con fondo liso |
| Falló, se reintentará    | La construcción falló y sus créditos se devolvieron     | Vuelve a pulsar el botón para enviar el producto otra vez        |

![Ficha de producto de WooCommerce con el tema Storefront: la foto del producto, el precio, el botón de añadir al carrito, un botón para verlo en tu habitación y un código QR](/blog/figures/woocommerce-3d-models/storefront-test.webp "Captura recortada de una ficha de WooCommerce con el tema Storefront y el conector activo: la galería y el carrito siguen en su sitio, y el botón y el código QR quedan bajo el bloque de añadir al carrito.")

## ¿Qué ve el comprador?

Ver en 3D abre el modelo dentro de la ficha, y el comprador lo gira y lo acerca. Solo se carga al pulsar, así que la página no va más lenta.

En el móvil, Ver en tu habitación abre la página de 3D y RA del modelo. Desde ahí, un iPhone o un iPad pasan a [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) y un Android a [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer), sin instalar ninguna app. En el ordenador, el comprador escanea el código QR para llevarse la misma página al móvil.

Para llevar la misma página a una etiqueta colgante o a una caja, crea un código para imprimir. En [cómo poner un QR de realidad aumentada en un producto](/es/guias/codigo-qr-realidad-aumentada) tienes qué dirección va dentro y cuánto blanco dejar alrededor.

Un producto sin modelo terminado no muestra ningún botón, así que un catálogo a medio procesar nunca enseña un control vacío. Para colocar el botón en otro sitio, como una pestaña de la ficha, usa el shortcode `[easyrender_ar id="123"]` con el ID del producto de WooCommerce.

Si desinstalas el plugin, el botón desaparece de las fichas y los modelos se quedan en tu cuenta de Easy Render. No hay que limpiar a mano nada de los datos de producto ni de la galería.

## Qué revisar antes de activarlo para los clientes

| Síntoma                                   | Qué revisar                                                             |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| El modelo devuelve un error 403           | Abre la URL del GLB en una ventana privada y revisa los permisos        |
| Desaparece la foto del producto           | Revisa la colocación del visor y recupera la galería en la plantilla    |
| La página se desplaza al cargar el visor  | Reserva una proporción fija para la imagen inicial y el visor           |
| El botón de RA no abre el visor del móvil | Comprueba el dispositivo, el navegador y la ruta de RA que usa el visor |

Abre un producto en un iPhone y en un Android antes de anunciarlo. La [documentación de RA de model-viewer](https://modelviewer.dev/examples/augmentedreality/) explica el paso al visor del móvil y el formato que usa cada teléfono. Mantén las fotos y las medidas escritas en la ficha, para que se pueda decidir desde cualquier dispositivo.

Si también vendes en Shopify, [cómo añadir modelos 3D a Shopify](/es/guias/modelos-3d-shopify) explica su galería de medios, los formatos que acepta y sus límites de tamaño.

## Preguntas frecuentes

### ¿Necesito un plugin de WooCommerce para añadir un visor 3D?

Usa un plugin si quieres gestionar los modelos desde WordPress sin tocar plantillas. Si controlas el tema, puedes añadir un visor web a la plantilla de producto y mantener tú las URL de los modelos, las imágenes iniciales y la relación con cada variante. Las dos opciones deben dejar la galería y el carrito utilizables en el móvil.

### ¿Puedo usar el mismo GLB en iPhone y en Android?

Un GLB funciona en un visor del navegador y sirve para Scene Viewer en Android. El iPhone pasa a Quick Look, que lee USDZ, y algunos visores generan ese archivo por ti. Easy Render entrega los dos archivos de cada modelo terminado, y las fotos originales siguen en la ficha para los dispositivos sin RA.

### ¿El conector de Easy Render cambia la galería del producto?

No, deja la galería, el precio y el carrito como están y añade un botón Ver en tu habitación y un código QR bajo el bloque de añadir al carrito. Los productos sin modelo terminado no muestran nada nuevo. También puedes colocar el botón en otro sitio con un shortcode y el ID del producto.

### ¿Qué reviso antes de procesar más productos?

Abre un producto terminado en un navegador sin sesión y comprueba el botón, el código QR y el modelo en el móvil. Lee el número de productos y el total de créditos del botón antes de cada tanda. Arregla primero los productos que necesitan una foto válida, porque esos se saltan.
