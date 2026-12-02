---

group: usdz-file
topic: formats
title: "Qué es un archivo USDZ: AR Quick Look"
description: Un archivo USDZ es el formato 3D que iPhone y iPad abren en RA. Qué contiene, cómo abrirlo y crearlo, y por qué a veces sale más grande o más pequeño.
date: 2026-11-15
updated: 2026-12-02
keyword: archivo usdz
author: Jorge Rodríguez
authorType: person
cta: Elige una foto nítida de una sola pieza, una mesita de roble o una lámpara de pie, y revisa todos los ángulos antes de gastar un crédito.
---

Un archivo USDZ es un modelo 3D en el formato Universal Scene Description de Pixar, USD, dentro de un zip sin comprimir. Apple lo usa para AR Quick Look: un iPhone o un iPad puede abrirlo desde Safari, Archivos, Mail o Mensajes y colocar el objeto en la habitación a través de la cámara. Android no abre USDZ.

![Ilustración de una lámpara de mesa en forma de seta, encendida, junto a un móvil tumbado; la mitad izquierda de la lámpara brilla con luz cálida y la derecha es arcilla gris mate con una malla blanca, sobre fondo oscuro](/blog/illustrations/usdz-file/hero.webp "Ilustración, no un resultado de Easy Render: una lámpara dibujada mitad encendida, mitad como malla de arcilla, junto a un móvil.")

> **Elige el formato según el dispositivo.** Usa USDZ para Quick Look de Apple y conserva una versión GLB para la web y Android. Prueba el archivo exportado en el teléfono de verdad.

## ¿Qué hay dentro de un archivo USDZ?

USD es el formato de escena que Pixar creó para la producción de cine. La [especificación USDZ](https://openusd.org/release/spec_usdz.html) describe un archivo zip sin ninguna compresión que guarda capas USD y las imágenes que usan. Cada archivo de dentro empieza en un múltiplo de 64 bytes, así que el dispositivo puede leerlo en su sitio, sin descomprimir nada.

![Un archivo USDZ dibujado como un zip guardado sin compresión, con una capa USD que lleva la malla y los materiales y las imágenes de textura a las que apunta](diagram:usdz-anatomy "Lo que describe la especificación USDZ. Como nada va comprimido, un iPhone lee cada parte directamente del archivo.")

Las capas USD tienen dos codificaciones: .usda es texto que puedes leer y .usdc es binario. Las texturas suelen ser PNG o JPEG. Cuáles lleva un USDZ depende de la herramienta que lo escribió, y esa elección decide casi todo el peso del archivo.

Apple [presentó USDZ con ARKit 2](https://www.apple.com/newsroom/2018/06/apple-unveils-arkit-2/) en la WWDC de junio de 2018, para iOS 12, junto con AR Quick Look. Desde entonces es el formato que esperan los dispositivos de Apple para la realidad aumentada desde una página web o un mensaje.

## ¿Qué decide el peso de un archivo USDZ?

Dos decisiones de la herramienta que lo escribe. La geometría escrita como texto, en .usda, ocupa varias veces más bytes que la misma malla en binario .usdc, porque cada número va escrito con todas sus cifras. Las texturas son la otra mitad: un PNG sin pérdida de una textura fotográfica suele pesar varias veces más que un JPEG de la misma imagen.

Entre los tipos de imagen que admite la especificación están PNG y JPEG, pero no WebP. Así que un GLB con texturas WebP ve sus imágenes convertidas al pasar a USDZ, y el formato que elija el conversor decide cuánto crecen.

| Elección en el exportador | Archivo más ligero                                 | Archivo más pesado                 |
| ------------------------- | -------------------------------------------------- | ---------------------------------- |
| Geometría                 | Binario .usdc                                      | Texto .usda                        |
| Formato de textura        | JPEG, salvo que el modelo necesite transparencias  | PNG                                |
| Tamaño de textura         | 1024 o 2048 píxeles                                | 4096 píxeles                       |
| Malla                     | Simplificada a lo que enseña una pantalla de móvil | Cada triángulo de un escaneo denso |

Ninguna de estas opciones es un error, porque Quick Look lee las dos codificaciones y los dos formatos de imagen. El peso sí importa: un archivo de varios megas tarda más en enviarse por Mensajes y en cargar con datos móviles.

## ¿Cómo se revisa lo que hay dentro de un USDZ?

Un USDZ es un zip, así que `unzip -l mesita.usdz` lista cada archivo de dentro con su tamaño. Ves al momento si la geometría es .usda o .usdc y si las texturas son PNG o JPEG. Como la especificación pide no comprimir, los tamaños que salen son los reales.

Después descomprime una copia y abre la capa .usda principal en un editor de texto. `metersPerUnit` y `upAxis` dicen con qué tamaño aparecerá el modelo y hacia dónde queda arriba, y una línea de anclaje dice si Quick Look lo coloca en una superficie horizontal, como el suelo, o en una vertical, como una pared.

Lo que debes pedirle a un exportador: geometría binaria .usdc, texturas JPEG salvo que el modelo necesite transparencias y texturas de 2048 píxeles o menos. Compara el resultado con el peso del GLB y ábrelo en Quick Look en un Mac antes de subirlo a una página.

## Visor USDZ: ¿cómo se abre un archivo USDZ?

Depende del dispositivo:

- iPhone y iPad: pulsa el archivo en Safari, Archivos, Mail o Mensajes. Quick Look lo abre con una vista de objeto y una vista de realidad aumentada.
- Mac: selecciónalo en el Finder y pulsa la barra espaciadora para una vista previa de Quick Look.
- Windows y Android: no hay un visor de serie. [Blender 3.5 y posteriores](https://developer.blender.org/docs/release_notes/3.5/pipeline_assets_io/) importan USDZ, así que puedes abrirlo ahí.

La [página de Quick Look de Apple](https://developer.apple.com/augmented-reality/quick-look/) cita Safari, Mensajes, Mail, News y Notas entre las apps que abren USDZ, desde iOS 12 o iPadOS 12. Si necesitas el mismo modelo en Android o en un navegador, usa su versión GLB. [Qué es un archivo GLB](/es/guias/archivo-glb) cubre ese lado, y cuándo conviene entregarlo como un solo archivo o como glTF separado lo explica [GLB frente a glTF](/es/guias/glb-vs-gltf).

## ¿Cómo funciona AR Quick Look en una página web?

La página enlaza el USDZ con `rel="ar"` alrededor de una imagen de previsualización, y Safari añade a esa imagen una pequeña insignia de RA. La [guía de WebKit](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) enseña el código. Al pulsar la imagen, el modelo se abre en la habitación, sin instalar ninguna aplicación.

El montaje tiene cuatro detalles, y si falta uno, deja de funcionar:

1. Sirve el USDZ por HTTPS con el tipo de contenido `model/vnd.usdz+zip`, que es el que busca Safari.
2. Envuelve una imagen de previsualización en un enlace al archivo: `<a rel="ar" href="mesita.usdz"><img src="mesita.jpg"></a>`.
3. Deja dentro del enlace un único hijo, un `img` o un `picture`, y nada más.
4. Comprueba la compatibilidad con `a.relList.supports("ar")` y, donde dé falso, muestra un enlace de descarga normal.

El componente de código abierto [model-viewer](https://modelviewer.dev/) de Google resuelve los dos sistemas con un solo fragmento de código: muestra un GLB en la página y entrega a los iPhone un USDZ para Quick Look.

![Dos caminos hacia AR Quick Look en un iPhone, una página de Safari con una imagen de previsualización con insignia de RA o un archivo USDZ pulsado en Mensajes, Mail o Archivos, y los dos abren la vista de objeto y la vista de RA](diagram:quick-look-path "Los dos caminos acaban en las mismas dos vistas.")

AR Quick Look coloca el modelo con el tamaño guardado en el archivo. Si ese tamaño no se midió nunca, el objeto puede verse más grande o más pequeño que el real, y el comprador puede hacer el gesto de pellizco para cambiarle el tamaño de todos modos.

Easy Render escribe en los archivos que sirve el ancho, el fondo o el alto que añades en la pestaña Tamaño del modelo. Así, el GLB y el USDZ que descargas llevan ese tamaño, y Quick Look coloca la pieza con él.

## ¿Cómo se crea un archivo USDZ?

Hay cuatro caminos habituales, y cambian en dónde funcionan y en qué hacen bien.

| Herramienta                    | Funciona en           | Hace bien                                                      | Ojo con                                               |
| ------------------------------ | --------------------- | -------------------------------------------------------------- | ----------------------------------------------------- |
| Reality Converter de Apple     | Mac                   | Revisar los materiales antes de exportar                       | Solo Mac                                              |
| Blender 3.5 y posteriores      | Mac, Windows, Linux   | Editar el modelo antes de exportar                             | Algunos materiales de Blender salen más planos en USD |
| El exportador USDZ de three.js | Cualquier navegador   | Sin servidor, y el USDZ siempre coincide con su GLB            | Revisa el peso y los materiales en Quick Look         |
| Shopify                        | El admin de tu tienda | Convertir cada modelo subido para que existan un GLB y un USDZ | Decide Shopify el resultado, no tú                    |

Reality Converter [convierte archivos como OBJ, glTF, FBX y USD](https://developer.apple.com/videos/play/wwdc2022/10141/) a USDZ. En Blender, ve a Archivo, Exportar, Universal Scene Description y dale al archivo la extensión .usdz. La guía [de GLB a USDZ](/es/guias/glb-vs-usdz) cuenta qué cambia en la conversión y cómo comprobar que los dos archivos muestran lo mismo.

Nuestro veredicto: si editas modelos, exporta desde Blender y revisa el resultado en Quick Look en un Mac. Si vendes en Shopify, sube el GLB y deja que haga el USDZ. Si montas tu propia web, una exportación en el navegador mantiene un solo archivo de origen, así que compara su peso con el del GLB.

Para probar la vía del navegador sin escribir código, el [convertidor 3D de Easy Render](/es/convertidor-3d), gratis, lee un GLB, escribe un USDZ y lo descarga. El archivo se convierte en tu dispositivo y no se sube a ningún servidor.

Si partes de una foto, algunas herramientas de imagen a 3D exportan el USDZ junto al GLB, y te ahorras la conversión. Los pasos están en [cómo generar un modelo 3D a partir de fotos](/es/guias/como-crear-un-modelo-3d-a-partir-de-fotos).

Easy Render te entrega los dos archivos en cada modelo terminado. La realidad aumentada está incluida: abre la pieza en el móvil y mírala en tu casa.

## Un ejemplo práctico: una mesita de roble en un iPhone

Envíate por Mensajes el USDZ de una mesita de roble y púlsalo. Quick Look abre primero la vista de objeto, donde puedes girarla con un dedo. Pasa a realidad aumentada, apunta la cámara al suelo y la mesa aparece en el punto que pulses.

Da la vuelta a su alrededor y mira dónde se apoyan las patas en el suelo. Un modelo cuya base queda un poco desplazada parecerá flotar.

![Una mesa redonda de madera maciza como modelo 3D en un visor, que se puede girar para revisar las patas desde todos los lados](/showcase/coffee-table.glb "Una mesa redonda de madera maciza que Easy Render modeló a partir de una sola foto, mostrada aquí desde su GLB: 16.228 triángulos. Su USDZ sale de este mismo GLB, así que los dos coinciden siempre. Gírala y mira dónde tocan el suelo las patas.")

Luego comprueba la veta bajo tu propia lámpara, que es más cálida que la luz de estudio de la foto original.

## ¿Qué falla en un USDZ y cómo se arregla?

Casi todos los problemas de un USDZ están en cómo se sirve el archivo o en lo que escribió el conversor. Esta es la lista para revisar, de lo que ves a lo que tienes que cambiar.

| Síntoma                                                          | Causa                                                                           | Solución                                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Al pulsar el enlace se descarga el archivo en vez de abrir la RA | El enlace no lleva `rel="ar"`, o el archivo se sirve con otro tipo de contenido | Añade `rel="ar"` y sirve el archivo como `model/vnd.usdz+zip`                 |
| La imagen de previsualización no lleva la insignia de RA         | El enlace tiene más de un hijo, o el dispositivo tiene un iOS anterior al 12    | Deja un solo `img` o `picture` dentro del enlace y prueba en un iPhone actual |
| La pieza se ve enorme o diminuta                                 | El modelo se exportó con unidades equivocadas                                   | Revisa la escala en Blender, aplícala y vuelve a exportar                     |
| La pieza flota sobre el suelo                                    | La base del modelo queda por encima de su origen                                | Lleva el origen a la base en Blender y vuelve a exportar                      |
| Los colores salen más planos que en Blender                      | Un montaje de material que no se traduce a USD                                  | Revísalo en Quick Look en un Mac y simplifica el material                     |
| Las curvas se ven facetadas                                      | El GLB de origen no tenía normales                                              | Añade normales suavizadas al GLB antes de convertirlo                         |
| El archivo pesa demasiado para enviarlo                          | Geometría escrita como texto y texturas en PNG                                  | Exporta con geometría binaria y texturas JPEG, y compara los pesos            |

## De GLB a USDZ: ¿conviene tener los dos?

Los dos, si el modelo va a una ficha de producto. El GLB cubre la web y Android, y el USDZ cubre la realidad aumentada en dispositivos de Apple. Shopify, por ejemplo, acepta los dos como contenido multimedia del producto y genera por su cuenta el que falte.

La [guía para hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) explica de dónde salen ambos archivos, sea cual sea el método. Para una tienda, [modelos 3D para ecommerce](/es/guias/modelos-3d-para-ecommerce) explica con qué productos compensa.

## Preguntas frecuentes

### ¿Se puede abrir un archivo USDZ en Android?

No de forma nativa, porque la realidad aumentada de Android usa Scene Viewer de Google, que lee archivos glTF y GLB y no USDZ. Para mostrar el mismo modelo en Android, usa una versión GLB. Si solo tienes el archivo de Apple, Blender 3.5 o posterior puede importar el USDZ y exportar un GLB, aunque conviene revisar los materiales después.

### ¿Se puede convertir un USDZ a GLB?

Sí. Importa el USDZ en Blender 3.5 o posterior y expórtalo como glTF 2.0 en el formato binario GLB. Revisa el resultado en un visor, porque USD y glTF describen las superficies de forma distinta y algunos ajustes de material, como una capa transparente sobre una madera lacada, pueden no pasar exactamente igual de un formato a otro.

### ¿Por qué un modelo USDZ se ve del tamaño equivocado en realidad aumentada?

AR Quick Look usa el tamaño guardado en el archivo. Sin medidas, o exportado con unidades equivocadas, un modelo puede verse mucho más grande o más pequeño que la pieza. En Easy Render, añade su ancho, fondo o alto en la pestaña Tamaño y descárgalo de nuevo; en otro modelo, aplica la escala en Blender y vuelve a exportarlo.

### ¿Por qué un USDZ pesa más que el GLB del que sale?

Casi siempre por lo que escribe el conversor. La geometría en texto ocupa varias veces más bytes que en binario, y USDZ no incluye WebP entre sus tipos de imagen, así que una textura WebP ligera se convierte, a menudo en un PNG mucho más pesado. Exportar la geometría en .usdc binario y las texturas en JPEG devuelve el peso a su sitio.

### ¿USDZ y USD son lo mismo?

USDZ es un paquete de USD. Una escena USD puede ser un archivo de texto (.usda), un archivo binario (.usdc) o varios archivos que se referencian entre sí. USDZ mete esas capas y sus texturas en un solo archivo sin comprimir, y por eso es fácil de enviar por mensaje y de abrir en un iPhone.
