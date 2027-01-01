---

group: "glb-vs-usdz"
topic: formats
title: "De GLB a USDZ: qué pide cada dispositivo y cómo convertir"
description: "El GLB sirve para el visor web y la RA en Android; el USDZ, para AR Quick Look en iPhone. Cómo pasar de GLB a USDZ y comprobar que muestran lo mismo."
date: 2026-12-10
updated: 2026-12-10
author: Jorge Rodríguez
authorType: person
keyword: "glb a usdz"
cta: "¿Quieres el GLB y el USDZ a partir de una foto del producto? Súbela y revisa gratis la vista previa de ángulos."
---

Usa el GLB para el visor 3D de la ficha y la realidad aumentada (RA) en Android, y el USDZ para AR Quick Look en iPhone y iPad. Si ofreces RA en los dos móviles, necesitas los dos archivos. Convierte el mismo GLB maestro a USDZ, pon el SKU y la revisión en ambos nombres y pruébalos en su dispositivo.

![Ilustración de una maceta octogonal facetada con remate en cúpula, con la mitad izquierda en un acabado terracota y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/glb-vs-usdz/hero.webp "Ilustración, no un resultado de Easy Render: una maceta dibujada mitad con su acabado y mitad como la malla que llevan los dos archivos.")

## ¿En qué se diferencian el GLB y el USDZ?

Los dos guardan el mismo tipo de contenido: una malla, sus materiales y las imágenes de textura. Cambian quién escribió el estándar, cómo se empaqueta el archivo y qué dispositivos lo abren sin ayuda.

| Aspecto                | GLB                                                          | USDZ                                                             |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| Estándar               | glTF 2.0 binario, de Khronos                                 | Un paquete de OpenUSD, el formato que creó Pixar                 |
| Cómo se empaqueta      | Cabecera de 12 bytes, un bloque JSON y un bloque binario     | Un zip sin compresión, con cada archivo alineado a 64 bytes      |
| Imágenes de textura    | PNG y JPEG en la especificación base                         | PNG, JPEG, EXR y AVIF                                            |
| Se abre por sí solo en | Visores web y Scene Viewer en Android                        | AR Quick Look en iPhone, iPad y Apple Vision Pro                 |
| Edición                | JSON legible que reconstruyen casi todas las herramientas 3D | Solo lectura: se desempaqueta, se edita y se vuelve a empaquetar |

La fila del GLB sale de la [especificación de glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), que además fija los ejes: +Y hacia arriba, el frente mirando a +Z y las distancias en metros. La del USDZ sale de la [especificación de USDZ](https://openusd.org/release/spec_usdz.html). Si quieres ver el USDZ por dentro, lee [qué es un archivo USDZ](/es/guias/archivo-usdz).

## ¿Qué archivo necesita cada parte de la ficha?

Piensa en la ficha como varios sitios donde el cliente se encuentra con el modelo. Cada uno lee un formato.

| Dónde lo ve el cliente                             | Archivo    | Qué lo lee                           |
| -------------------------------------------------- | ---------- | ------------------------------------ |
| Visor 3D en la ficha, cualquier navegador          | GLB        | Un visor como model-viewer           |
| RA en un móvil Android                             | GLB        | Scene Viewer de Google               |
| RA en un iPhone o iPad                             | USDZ       | AR Quick Look de Apple               |
| Un archivo enviado por Mensajes o Mail a un iPhone | USDZ       | Quick Look dentro de la app          |
| Medios de producto en Shopify                      | Cualquiera | Shopify convierte para tener los dos |

Las fuentes coinciden en este reparto. La [documentación de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) de Google enumera glTF 2.0 y GLB como sus formatos. La [página de AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) de Apple explica que Safari, Mensajes, Mail, News y Notas usan Quick Look para mostrar archivos USDZ.

## ¿Necesitas siempre los dos archivos?

No. Decide según lo que ofrece la ficha y entrega solo lo que eso necesita.

- **Un visor 3D sin RA:** te basta con el GLB.
- **RA en los dos móviles desde tu propia web:** un GLB y, además, tu propio USDZ o un visor que lo genere. La [documentación de model-viewer](https://modelviewer.dev/docs/) indica que, sin `ios-src`, crea un USDZ al momento cuando se pulsa el botón de RA. Si prefieres una página alojada a tu propia web, compara las [alternativas a Sketchfab](/es/guias/alternativas-sketchfab).
- **Una tienda en Shopify:** su [página de medios de producto](https://help.shopify.com/es/manual/products/product-media/product-media-types) acepta GLB y USDZ y convierte los archivos para que existan las dos versiones.
- **Un modelo que mandas a alguien con iPhone:** el USDZ, porque se abre directamente desde el mensaje.

Nuestro veredicto: el GLB es el archivo que gestionas y el USDZ es una copia que sacas de él. Aunque la plataforma te genere el USDZ, ábrelo una vez por producto en un iPhone.

## ¿Cómo mantienes el GLB y el USDZ al día?

Casi todos los desajustes vienen de dos archivos editados en momentos distintos. La solución es una norma, no una herramienta: un GLB maestro por revisión del producto y un USDZ sacado de él, que nunca se toca a mano.

![Un GLB maestro con el SKU y la revisión en el nombre alimenta el visor de la ficha y la RA en Android, y se convierte una vez por revisión en un USDZ con el mismo nombre para la RA en iPhone y iPad, con tres comprobaciones de la pareja debajo](diagram:glb-usdz-pairing "Un maestro y una copia. Las comprobaciones de abajo son las de los pasos que vienen más adelante.")

1. **Pon el SKU y la revisión en los dos nombres**, por ejemplo `taburete-roble-r3.glb` y `taburete-roble-r3.usdz`, para que una copia vieja salte a la vista en cualquier listado.
2. **Convierte tras cada cambio** del maestro, aunque sea un retoque de color, y sustituye los dos archivos en la misma subida.
3. **Guárdalos juntos**, en la misma carpeta o en la misma ficha, para que nadie actualice uno y olvide el otro.

Easy Render sigue esa misma norma. Guarda un único GLB por modelo terminado y genera el USDZ a partir de ese GLB cuando lo descargas, en tu propio dispositivo, con las texturas en PNG o JPEG. Los dos archivos describen siempre el mismo modelo, con la misma geometría y las mismas texturas.

## ¿Qué cambió al convertir un GLB en USDZ?

Cogimos el GLB de la silla giratoria de nuestros ejemplos, lo convertimos a USDZ con Blender 5.2.3 LTS y abrimos los dos archivos en escenas vacías. Después listamos lo que hay dentro del archivo USDZ.

| Archivo           | Peso en disco   | Triángulos al reabrir | Imágenes de textura dentro      |
| ----------------- | --------------- | --------------------- | ------------------------------- |
| swivel-chair.glb  | 680.936 bytes   | 24.268                | 1024 px y 512 px                |
| swivel-chair.usdz | 1.518.243 bytes | 24.268                | 1024 px y 512 px, sin comprimir |

La geometría y las dos imágenes llegaron enteras. El USDZ pesa algo más del doble, porque el paquete guarda los archivos sin compresión, como exige la especificación, y solo la capa con la malla ocupaba 1.299.385 bytes.

Hay un detalle que conviene revisar en cualquier conversión: un conversor puede copiar cada imagen en el formato que tenía dentro del GLB. La especificación de USDZ admite PNG, JPEG, EXR y AVIF, así que lista el contenido del archivo y comprueba que las imágenes están en uno de esos formatos antes de que el archivo llegue a un móvil.

## ¿Cómo compruebas que los dos archivos muestran el mismo producto?

La primera vez cuenta con unos quince minutos por producto, y con cinco cuando ya tengas rutina. El objetivo se mide fácil: en cualquier dispositivo, el cliente ve la misma forma, el mismo acabado y la misma variante.

1. **Lee el GLB.** Arrástralo al [visor 3D gratuito de Easy Render](/es/visor-3d) y apunta los triángulos, el número de texturas y el peso.
2. **Lee el USDZ en el mismo visor.** También abre USDZ, así que comparas las cifras una junto a otra. Si los triángulos no coinciden, los archivos vienen de maestros distintos.
3. **Lista el paquete.** Haz una copia del USDZ, cámbiale la extensión a `.zip` y ábrela. Comprueba que las imágenes son PNG o JPEG y que lo primero es una capa USD.
4. **Abre la ficha en un iPhone y en un Android.** Pulsa el botón de RA en cada uno y fíjate en el frente, en el acabado con luz de día y en el color de la variante elegida.
5. **Apúntalo.** Una fila por SKU con la revisión, la fecha y los móviles que usaste.

Si te falta el USDZ, el [convertidor 3D gratuito de Easy Render](/es/convertidor-3d) lo genera a partir del GLB en tu navegador, sin subir el archivo a ningún sitio.

## ¿Qué suele fallar con la pareja GLB y USDZ?

| Síntoma                                          | Causa probable                                        | Solución                                                                 |
| ------------------------------------------------ | ----------------------------------------------------- | ------------------------------------------------------------------------ |
| El iPhone enseña el color de la temporada pasada | El USDZ salió de una revisión anterior                | Vuelve a convertir desde el maestro actual y sustituye los dos archivos  |
| Quick Look abre la forma sin su color            | Texturas en un formato que la lista de USDZ no recoge | Convierte con texturas PNG o JPEG y vuelve a listar el paquete           |
| El modelo sale de lado en un solo dispositivo    | Los ejes cambiaron en una conversión                  | Reconvierte desde el maestro; glTF espera +Y arriba y el frente hacia +Z |
| En la RA se abre otra variante                   | La ficha apunta todavía al archivo de otra variante   | Asocia los dos archivos al SKU de la variante, no solo al producto       |
| La RA de Android va lenta o rechaza el modelo    | El GLB pesa más de lo que recomienda Scene Viewer     | Apunta a 100.000 triángulos, texturas de 2048 px y unos 10 MB            |
| No aparece el botón de RA en el iPhone           | Falta `ar` o se quitó `quick-look` de `ar-modes`      | Añade `ar` y deja `quick-look` en la lista                               |

Para el archivo pesado, nuestra guía para [comprimir un GLB](/es/guias/comprimir-glb) compara los métodos con resultados medidos. Si la duda es de empaquetado y no de dispositivos, [GLB frente a glTF](/es/guias/glb-vs-gltf) explica la versión de un archivo y la de tres del mismo modelo.

## ¿Por dónde empieza una tienda?

Si todavía no tienes el modelo, empieza por [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d), que compara el escaneo, el modelado y la creación a partir de una foto.

Easy Render va por la ruta de la foto: revisas gratis la vista previa de ángulos, con una cuenta gratuita y sin tarjeta, y el modelo terminado llega en GLB y USDZ, con la RA incluida y OBJ, FBX y BLEND como exportaciones adicionales. Para la subida en sí, [cómo añadir modelos 3D a Shopify](/es/guias/modelos-3d-shopify) recorre la pantalla de medios de producto.

## Preguntas frecuentes

### ¿El USDZ tiene más calidad que el GLB?

Ninguno de los dos formatos tiene más calidad por sí mismo: los dos guardan una malla, materiales físicos e imágenes de textura, así que el mismo modelo puede verse igual en ambos. Las diferencias vienen de la conversión, como el formato de las texturas, los ejes o los materiales. Compara los dos en su dispositivo de destino.

### ¿Un móvil Android puede abrir un USDZ?

No con el visor de RA de Google. Scene Viewer solo enumera glTF 2.0 y GLB entre los formatos que carga, así que los clientes con Android necesitan el GLB. Una ficha con RA para los dos tipos de móvil sirve el GLB a Android y el USDZ al iPhone, algo que model-viewer resuelve con una sola etiqueta.

### ¿Puedo convertir un USDZ de nuevo en GLB?

Sí: Blender importa USDZ y exporta GLB, y el convertidor 3D de Easy Render lee un USDZ en el navegador y escribe un GLB. Úsalo como rescate, no como rutina. Cada conversión puede cambiar ejes o materiales, así que conserva un GLB maestro y saca siempre el USDZ de él.

### ¿Qué archivo subo a Shopify?

Sube el GLB maestro. Shopify acepta GLB y USDZ como medios de producto y convierte los archivos para que existan las dos versiones, para su visor y para la RA. Después abre la ficha en un iPhone y pulsa una vez el botón de RA, para ver el USDZ convertido antes que tus clientes.
