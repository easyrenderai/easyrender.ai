---

group: "augmented-reality-furniture"
topic: stores
title: "Realidad aumentada para muebles: qué comprobar"
description: "Prueba un mueble en realidad aumentada en iPhone y Android antes que tus clientes: el QR, la orientación, el apoyo en el suelo y la vuelta a la ficha."
date: 2026-12-01
updated: 2026-12-01
author: Jorge Rodríguez
authorType: person
keyword: "realidad aumentada para muebles"
cta: "Empieza con una foto nítida de una mesa o una butaca, revisa su vista previa de ángulos gratis y prueba el modelo en dos móviles antes que tus clientes."
---

La realidad aumentada permite al comprador colocar el modelo 3D de una silla o una mesa en el suelo de su casa a través de la cámara del móvil. Antes de ofrecerla, prueba un producto de principio a fin: el código QR o el botón, el visor en iPhone y Android, cómo apoya la pieza y la vuelta a la ficha.

![Ilustración de una butaca con la mitad izquierda gris y maciza y la derecha en arcilla gris mate cubierta por una fina malla blanca, sobre un fondo oscuro](/blog/illustrations/augmented-reality-furniture/hero.webp "Ilustración, no un resultado de Easy Render: una butaca dibujada mitad como volumen macizo y mitad como modelo de arcilla con su malla.")

> **Entra por donde entrará el comprador.** Abre la ficha sin iniciar sesión, en el dispositivo que usaría un cliente, y sigue el mismo botón o código QR que verá él.

## ¿Qué le enseña la realidad aumentada al comprador?

Le enseña la pieza en su casa: la forma, el acabado y cómo queda junto al sofá que ya tiene. El móvil detecta el suelo, coloca el modelo encima, y el comprador lo rodea o lo desplaza con el dedo.

Si añades el ancho, el fondo o el alto de la pieza en la pestaña Tamaño de Easy Render, la realidad aumentada la muestra al tamaño real que has introducido. Sin esas medidas, el modelo se abre con un tamaño arbitrario, de alrededor de un metro en su lado más largo, y el comprador lo ajusta pellizcando la pantalla.

Si aún no sabes si es lo que necesita tu tienda, [la guía de realidad aumentada en tiendas](/es/guias/realidad-aumentada-en-tiendas) compara esta vista en casa con los otros tipos de RA que usan los comercios, con la fuente de cada ejemplo.

## ¿Qué visor se abre en cada móvil?

Cada plataforma tiene su visor nativo, y cada uno pide su archivo. [AR Quick Look](https://developer.apple.com/quick-look-gallery/), de Apple, abre archivos USDZ desde Safari en iPhone y iPad. [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer), de Google, abre GLB o glTF en los móviles Android compatibles con ARCore, los Servicios de Google Play para RA.

| Ruta del dispositivo              | Archivo que abre | Qué comprobar primero                                               |
| --------------------------------- | ---------------- | ------------------------------------------------------------------- |
| iPhone o iPad, Safari, Quick Look | USDZ             | Que se abre, conserva el acabado y mira hacia donde debe            |
| Android con ARCore, Scene Viewer  | GLB o glTF       | Que el modelo carga desde un enlace público, sin inicio de sesión   |
| Chrome en Android con WebXR       | GLB              | Que la sesión empieza dentro de la página y vuelve a ella al cerrar |
| Escritorio o un móvil sin RA      | Ninguno          | Que las fotos, las medidas escritas y la compra siguen a mano       |

Casi ninguna tienda llama a estos visores a mano. El componente libre [model-viewer](https://modelviewer.dev/examples/augmentedreality/) muestra un GLB en la página y, con `ar-modes="webxr scene-viewer quick-look"`, se lo pasa a la ruta que admita el móvil. En iPhone necesita un USDZ: o un archivo aparte indicado en `ios-src`, o uno que model-viewer crea a partir del GLB al pulsar el botón.

Así que prueba la configuración que vas a publicar de verdad. Un USDZ aparte puede quedarse desfasado tras editar el GLB, y uno convertido depende del conversor, como cuenta [de GLB a USDZ](/es/guias/glb-vs-usdz). [Qué es un archivo USDZ](/es/guias/archivo-usdz) explica la parte de Apple, y [GLB frente a glTF](/es/guias/glb-vs-gltf), los archivos de Android y la web.

## Paso 1: prueba la ficha en un ordenador

Abre la página del modelo en un ordenador y comprueba que el visor, el nombre del producto y el código QR corresponden a la ficha. Si hay variantes, cambia el color o el acabado en la tienda y vuelve a mirar. Un QR que siempre abre el roble aunque el cliente haya elegido nogal es el despiste más habitual.

![Navegador de escritorio con el modelo de una mesa de madera y un código QR al lado](/blog/figures/augmented-reality-furniture/desktop-es.webp "Una página pública de modelo de Easy Render en un navegador de escritorio. La mesa gira en 3D y el código QR abre la misma página en el móvil.")

Después escanea el QR con la cámara del móvil y lee la dirección antes de abrirla. Debe llevar el producto y la variante, y abrirse sin iniciar sesión, porque ni Quick Look ni Scene Viewer pueden cargar un archivo que esté detrás de un acceso.

El mismo enlace funciona en papel si vendes a tiendas. El tamaño de impresión y el margen blanco del código están en [cómo poner un QR por pieza en tu catálogo mayorista](/es/guias/line-sheet-catalogo-mayorista). Para una etiqueta, una caja o un escaparate, [cómo imprimir un QR de realidad aumentada](/es/guias/codigo-qr-realidad-aumentada) explica el tamaño, el papel y la prueba que conviene hacer antes.

## Paso 2: abre la página en el móvil

En el móvil, la página enseña primero el modelo en el navegador y un botón para abrir la cámara. Las páginas públicas de modelo de Easy Render funcionan así, con un botón Verlo en tu casa bajo el modelo, y la misma página responde al QR del escritorio.

![La misma mesa de madera en un navegador del tamaño de un móvil, con un botón Verlo en tu casa debajo](/blog/figures/augmented-reality-furniture/phone-es.webp "La página pública de modelo de Easy Render en un navegador del tamaño de un móvil, antes de que se abra el visor nativo de realidad aumentada.")

Comprueba que el botón aparece en un móvil con realidad aumentada y que, en uno sin ella, no aparece o lo sustituyen las fotos. Luego púlsalo en un iPhone con Safari y en un Android con Chrome, porque son las dos rutas que seguirán casi todos tus clientes.

## Paso 3: revisa la pieza cuando se abra la cámara

Elige un suelo despejado y con buena luz, y apunta lo que veas en cada dispositivo. Estas son las comprobaciones, en el orden en que te las vas a encontrar:

1. Apunta al suelo y espera a que el visor lo detecte. Una habitación oscura o un suelo liso y brillante pueden impedir que encuentre la superficie.
2. Coloca la pieza y compara su frente con la foto del producto. Debe mirarte a ti, no enseñarte un costado ni la trasera.
3. Mira las patas desde abajo. Todas deben tocar el suelo, sin hueco y sin hundirse en él.
4. Rodéala y busca una inclinación, un panel trasero que falta o un acabado que cambia con la luz de la habitación.
5. Cierra el visor y comprueba que vuelves a la misma ficha, con la misma variante elegida.

Anota el móvil, el navegador, la variante y lo que viste en cada prueba. Una grabación de pantalla corta de cualquier fallo te ahorra una ronda de suposiciones después.

## ¿Qué falla y por qué?

Casi todos los fallos de realidad aumentada vienen del archivo, no del móvil. La [especificación glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fija las reglas que sigue todo GLB: +Y es arriba, el frente del modelo mira hacia +Z y una unidad equivale a un metro.

| Qué ves                              | Causa habitual                                                    | Qué arreglar                                                                                                                                  |
| ------------------------------------ | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| La pieza aparece girada de lado      | El frente del modelo no miraba hacia +Z al exportarlo             | Gíralo en Blender, aplica la rotación y vuelve a exportar                                                                                     |
| Las patas flotan sobre el suelo      | El punto más bajo del modelo queda por encima de su origen        | Mueve el modelo para que la base quede a altura cero                                                                                          |
| La pieza sale diminuta o enorme      | Al modelo le faltan sus medidas, o las unidades se exportaron mal | En Easy Render, añade su ancho, fondo o alto en la pestaña Tamaño; en otro archivo, revisa la escala en Blender, aplícala y vuelve a exportar |
| El acabado cambia de un móvil a otro | El USDZ y el GLB salen de versiones distintas del modelo          | Genera el USDZ a partir del GLB actual y vuelve a probar los dos                                                                              |
| Se abre el color equivocado          | El QR o el botón apuntan a la variante por defecto                | Asigna a cada variante su propio modelo y su enlace                                                                                           |
| La cámara nunca encuentra el suelo   | Poca luz, un suelo liso y brillante, o un móvil sin RA            | Prueba de día sobre un suelo con textura, y deja las fotos como alternativa                                                                   |

Para revisar un archivo antes de publicarlo, arrastra el GLB al [visor 3D de Easy Render](/es/visor-3d). Lo abre en el navegador sin subirlo, así que ves hacia dónde mira y si la base apoya plana.

## ¿Cómo vuelve el comprador a la ficha?

La vuelta es donde la realidad aumentada para muebles pierde a la gente. Los dos visores nativos se abren fuera de la página, así que el comprador tiene que encontrar el camino de regreso al producto correcto, con la variante correcta, para comprar.

Quick Look y Scene Viewer ofrecen ayuda. Quick Look puede mostrar un banner con tu propia llamada a la acción, como Añadir a la cesta, definida en el enlace al USDZ. Scene Viewer acepta un `title` para el modelo y un `link` que añade un botón de vuelta a la página que elijas.

Sea lo que sea lo que admita tu plataforma, comprueba que el comprador puede cerrar el visor, añadir la pieza a la cesta y pagar sin volver a cargar el modelo. Si desde la cámara hace falta más de un toque, arréglalo antes de añadir la realidad aumentada al siguiente producto.

## Lo que la realidad aumentada no le dice al comprador

La realidad aumentada enseña un modelo, no la pieza. La luz de la habitación cambia cómo se ve un acabado, la pantalla del móvil altera los colores, y el modelo es tan fiel como el archivo que hay detrás.

Antes de publicar un modelo, gíralo y compara la trasera y la base con la pieza real. Cómo llega cada método a un modelo está en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

Mantén en la página, para todos los compradores, las fotos originales, las medidas escritas y la lista de materiales. La realidad aumentada se suma a ellas. Nunca las sustituye.

## Preguntas frecuentes

### ¿Siguen importando las fotos originales y las medidas?

Sí. La realidad aumentada enseña cómo podría quedar una pieza en una habitación, pero las fotos y el ancho, el fondo y el alto medidos son lo que el comprador revisa antes de pedir. Mantenlos ligados a la variante elegida, con la unidad en cada valor, y visibles para quien no pueda abrir la realidad aumentada.

### ¿Puedo probar la realidad aumentada de un mueble en el ordenador?

En parte. Un ordenador te dice si el visor del navegador carga, si el nombre del producto es el correcto y si el QR abre la página buena. Colocar la pieza en el suelo pide un móvil de verdad, así que repite las comprobaciones de cámara en un iPhone con Safari y en un Android con Chrome antes de enseñársela a tus clientes.

### ¿Qué archivo necesita cada móvil para la realidad aumentada?

Un iPhone o un iPad necesita un USDZ, que AR Quick Look abre desde Safari. Un Android con ARCore necesita un GLB o un glTF, que abren Scene Viewer o el WebXR de Chrome. Mantén un GLB maestro, genera el USDZ a partir de él y prueba los dos tras cada cambio, para que nunca enseñen acabados distintos.

### ¿Qué debe ver el comprador si su móvil no abre la realidad aumentada?

La misma [ficha de producto del mueble](/es/guias/ficha-de-producto-muebles), sin que falte nada. Deja visibles las fotos originales, las medidas y las opciones del producto, y enseña el visor 3D del navegador si el móvil puede cargarlo. Después comprueba que se puede elegir una variante y añadirla a la cesta sin abrir nunca la vista de cámara.
