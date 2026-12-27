---

group: 3d-models-for-ecommerce
topic: stores
title: "Modelos 3D para ecommerce: 4 formas de conseguirlos"
description: "Cuatro formas de conseguir modelos 3D para ecommerce, del artista 3D a la IA con una foto: qué pide cada una, qué archivos admite Shopify y dónde usarlos."
date: 2026-11-15
updated: 2026-12-27
keyword: "modelos 3d para ecommerce"
author: Jorge Rodríguez
authorType: person
cta: Elige una pieza con profundidad, un aparador o una butaca giratoria, y revisa todos los ángulos antes de decidir si el 3D merece la pena en tu tienda.
---

Un modelo 3D para ecommerce es un archivo, normalmente GLB o USDZ, que el comprador gira en la pantalla y, en el móvil, puede ver en su casa con realidad aumentada. Las tiendas los consiguen de cuatro maneras: con un artista 3D, a partir de los archivos CAD del fabricante, escaneando el producto o con IA a partir de una sola foto.

![Ilustración de un mocasín de piel marrón junto a su caja, con la puntera en piel real y el talón en arcilla gris mate con una malla blanca, sobre un fondo oscuro](/blog/illustrations/3d-models-for-ecommerce/hero.webp "Ilustración, no un resultado de Easy Render: un mocasín dibujado mitad en piel y mitad como modelo de arcilla con su malla, junto a su caja.")

> **Valida un producto antes de ampliar el catálogo.** Revisa el modelo dentro de tu tienda, en móvil y escritorio. Calcula el coste por modelo aceptado, contando descartes y correcciones.

## ¿Qué aporta un modelo 3D a una ficha de producto?

Una foto enseña el encuadre que elegiste tú. Un modelo 3D deja elegir al comprador: la parte de atrás de una librería, la parte de abajo de una mesa de centro, la forma del cojín de una butaca.

![Una butaca giratoria tapizada en gris en su foto de catálogo, vista desde atrás en tres cuartos](/showcase/swivel-chair.jpg "La foto de catálogo: una sola vista, desde atrás, elegida por el fotógrafo.")
![La misma butaca giratoria gris como modelo 3D en un visor, que el comprador puede girar para ver el frente y el asiento](/showcase/swivel-chair.glb "El modelo que Easy Render generó a partir de esa foto: el comprador elige la vista, frente y asiento incluidos.")

En iPhone y iPad, un archivo USDZ se abre en [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) y coloca el objeto en la habitación a través de la cámara. En Android, [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) de Google hace lo mismo con un GLB.

La realidad aumentada enseña cómo queda una pieza en una habitación. Si añades su ancho, fondo o alto en la pestaña Tamaño de Easy Render, la enseña con esas medidas.

## ¿Cómo sabes si el 3D merece la pena?

Decide qué quieres que cambie antes de pagar por un modelo. En una tienda de muebles puedes fijarte en las preguntas sobre la parte de atrás y la profundidad, o comprobar el uso del visor en las fichas que tienen modelo. Los motivos de devolución también conviene leerlos.

No publicamos cifras de conversión ni de devoluciones con 3D. Toma cualquier cifra que leas como una afirmación que debes probar en tu propio catálogo, con un método como este.

Elige entre cinco y diez productos que vayan a tener modelo y un grupo parecido que no. No toques precios, fotos ni textos en ninguno de los dos durante cuatro a seis semanas. Después compara los añadidos al carrito por visita de producto entre los dos grupos, y lee los motivos de devolución.

Si lo que quieres probar es la realidad aumentada, [este plan de prueba para tiendas](/es/guias/realidad-aumentada-en-tiendas) trae una regla de decisión y una tabla semanal para copiar. Qué mirar en el propio móvil lo explica [realidad aumentada para muebles](/es/guias/realidad-aumentada-muebles).

En tu propia web, [model-viewer](https://github.com/google/model-viewer/blob/master/packages/model-viewer/src/features/ar.ts) lanza eventos que puedes mandar a tu analítica. Un evento camera-change con origen user-interaction significa que el comprador giró el modelo. Un evento ar-status indica que una sesión de RA empieza o falla, y quick-look-button-tapped salta cuando un iPhone pasa a Quick Look.

## ¿Qué archivos necesita una tienda para el 3D?

GLB para la web y Android, y USDZ para la realidad aumentada en dispositivos de Apple. Casi todas las plataformas que admiten 3D aceptan uno de los dos o ambos.

Qué abre cada dispositivo, y cómo sacar un archivo del otro, está en [de GLB a USDZ](/es/guias/glb-vs-usdz). Para OBJ, FBX y los demás, mira [qué formato 3D elegir](/es/guias/formatos-de-archivo-3d).

![Un modelo de producto dividido en dos archivos: el GLB se abre en la ficha de producto en cualquier navegador y en RA en Android con Scene Viewer; el USDZ se abre en AR Quick Look en iPhone y iPad](diagram:store-files "Un modelo, dos archivos y tres sitios donde lo encuentra el comprador. En una web propia, model-viewer sirve los dos.")

### ¿Shopify admite modelos 3D?

[Shopify acepta modelos 3D como contenido multimedia del producto](https://help.shopify.com/es/manual/products/product-media/product-media-types), en GLB o USDZ y hasta 500 MB, en el mismo sitio donde subes las fotos. Si el archivo pasa de 15 MB, Shopify optimiza la geometría y las texturas al subirlo. Además convierte cada modelo para que exista una versión GLB y otra USDZ.

Cada paso, de la subida al tema, está en [cómo añadir modelos 3D a productos de Shopify](/es/guias/modelos-3d-shopify).

### WooCommerce y webs a medida

Las tiendas WooCommerce añaden el 3D con extensiones, como [Arty 3D Viewer](https://woocommerce.com/products/arty-3d-viewer/) del marketplace de WooCommerce. En una web que montas tú, el componente de código abierto [model-viewer](https://modelviewer.dev/) de Google muestra un GLB, y con ar-modes="webxr scene-viewer quick-look" cada móvil abre su propio visor de RA. La instalación completa está en [cómo añadir un visor 3D a WooCommerce](/es/guias/visor-3d-woocommerce).

### ¿Cuánto debe pesar un modelo de producto?

Shopify admite archivos grandes, pero el móvil del comprador no los quiere. Scene Viewer publica el límite más claro que conocemos, así que comparamos nuestros archivos con él.

| Límite     | Lo que recomienda Scene Viewer                                 | Cinco modelos de nuestro escaparate          |
| ---------- | -------------------------------------------------------------- | -------------------------------------------- |
| Triángulos | Hasta 100.000, idealmente de 30.000 a 50.000                   | De 14.590 a 69.910                           |
| Textura    | Como máximo 2048 × 2048                                        | Una textura de color de 1024 × 1024 cada uno |
| Materiales | Hasta 10                                                       | Uno cada uno                                 |
| Peso       | 10 MB; los modelos más grandes pueden dar una mala experiencia | De 308.468 a 1.302.804 bytes                 |

Scene Viewer también enumera las extensiones de glTF que admite. Un archivo que dependa de una que no esté en la lista, como las texturas WebP, puede no abrirse. Para la RA en Android, lo más seguro es un GLB con texturas PNG o JPEG. Ábrelo en un Android de verdad antes de enlazarlo desde una ficha.

## ¿Dónde más puedes usar el mismo modelo 3D?

Un mismo GLB también sirve fuera de tu ficha de producto. Esto es lo que acepta cada canal, consultado el 27 de diciembre de 2026.

| Canal                                   | Qué acepta                                                                                | Qué comprobar antes                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Ficha de producto en Amazon             | Tu modelo, subido con Image manager en Seller Central. Amazon no cobra por añadirlo       | Que la opción exista en tu país y tu categoría                                                           |
| Buscador de Google, con Merchant Center | Un enlace a un GLB o glTF en el feed de productos; 10 MB recomendados y 15 MB como máximo | Solo artículos para el hogar y calzado que se vendan en Estados Unidos, Canadá, Australia, Japón o India |
| Un correo o un chat                     | Un enlace a la página pública de tu modelo en Easy Render, con su visor y su botón de RA  | Que hayas hecho público el render                                                                        |

Las fuentes son la [página de Amazon sobre 3D y RA](https://sell.amazon.com/tools/3d-ar), escrita para vendedores de Estados Unidos, y la ayuda de Google sobre [dónde se ven los modelos 3D](https://support.google.com/merchants/answer/13675100) y [qué archivo acepta](https://support.google.com/merchants/answer/13674896).

Guarda una copia propia de cada archivo que pagues. [Modelry cerró en diciembre de 2026](https://www.cgtrader.com/blog/modelry-has-closed), y los visores 3D de Modelry que las tiendas tenían insertados dejan de funcionar. En [alternativas a Sketchfab](/es/guias/alternativas-sketchfab) comparamos un visor alojado con servir el archivo desde tu web.

## ¿Cómo se consiguen los modelos 3D de producto?

Hay cuatro vías. Las juzgamos con cuatro criterios: si necesitas tener el producto delante, cuánto tiempo tuyo exige, lo fieles que salen los lados ocultos y dónde falla.

### Contratar a un artista 3D

Un artista construye el modelo a partir de tus fotos, planos y medidas. No necesitas tener el producto delante, es la vía que más tiempo pide entre el encargo y la espera, y permite ajustar el resultado a las referencias facilitadas. Los presupuestos en Fiverr o Upwork varían según la complejidad de la pieza.

Veredicto: es la vía correcta cuando el modelo tiene que ser exacto, como un sofá que se vende en tres anchos, o para un producto estrella de una campaña.

### Usar los archivos CAD del fabricante

Si vendes diseños propios, es posible que la fábrica ya tenga archivos CAD o de SketchUp. Son exactos en la forma, pero casi nunca están listos para la web: suelen necesitar texturas reales y muchos menos triángulos para cargar bien en un móvil.

Veredicto: lo primero que conviene pedir si los diseños son tuyos. Cuenta con el trabajo de limpieza, porque un archivo de fábrica puede tener mucho más detalle que los 100.000 triángulos de Scene Viewer.

### Escanear el producto

Las aplicaciones de fotogrametría, como Polycam y [RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide), construyen un modelo a partir de muchas fotos solapadas. RealityScan empieza a procesar a partir de 20 imágenes y admite hasta 300. Necesitas tener la pieza y sitio para rodearla entera.

Veredicto: la mejor vía para piezas con textura que tienes en el almacén, como una silla de ratán o un aparador de roble. Falla con el cristal, los espejos y el metal pulido.

### Generarlo con IA a partir de una foto

Las herramientas de imagen a 3D, como Meshy, Tripo y Easy Render, parten de una sola imagen. Es la única vía cuando tienes la foto del proveedor y no tienes acceso a la pieza. La foto solo enseña un lado, así que revisas la parte de atrás en la vista previa antes de quedarte con el modelo.

![Cuatro renders del mismo modelo de jarrón de barro gris envejecido con anillos en relieve, girado un cuarto de vuelta entre uno y otro, sobre un suelo gris](/blog/figures/3d-models-for-ecommerce/clay-vase-model-views.webp "El modelo del jarrón de barro que Easy Render hizo a partir de una foto de producto, renderizado en Blender 5.2.3 desde cuatro lados, a un cuarto de vuelta. Los objetos redondos y mates como este son el caso fácil.")

Veredicto: la vía para un catálogo hecho con fotos de proveedor. Cada vía, con lo que necesita y dónde falla, está en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

Si dudas entre encargarlo o partir de una foto, lee [contratar a un modelador 3D o usar IA](/es/comparativas/modelador-3d-o-ia). Dos de las herramientas se comparan de cerca en [Meshy](/es/comparativas/meshy) y [Tripo](/es/comparativas/tripo), y el resto de generadores, en [generadores de modelos 3D con IA](/es/guias/mejores-generadores-3d-ia).

## De una foto de mueble a la ficha de Shopify

Prueba el flujo con un producto antes de procesar un catálogo. Los pasos de Shopify siguen su [documentación sobre el contenido multimedia de producto](https://help.shopify.com/es/manual/products/product-media/add-media).

1. Elige una foto nítida de tres cuartos con la pieza entera, incluidas las patas. Conserva por separado las medidas reales del producto.
2. Súbela a Easy Render y revisa la vista previa de ángulos. Comprueba la parte trasera, las patas y los huecos antes de generar el modelo completo.
3. Descarga el GLB. Gíralo y compara los detalles visibles con la foto original; descarta un modelo incorrecto aunque la generación haya terminado sin errores.
4. En Shopify, entra en Productos, selecciona el producto y añade el GLB en Multimedia con la opción de subir un archivo nuevo. Espera a que termine el procesamiento.
5. Comprueba que el tema admite contenido 3D. Abre la tienda en móvil y escritorio y revisa textura, giro y carga. Prueba la realidad aumentada por separado en un teléfono compatible.

Puedes girar el modelo de la butaca giratoria que aparece más arriba antes de generar el tuyo. Contiene 24.268 triángulos y ocupa 680.936 bytes, medidos sobre ese archivo el 2 de diciembre de 2026. Úsalo como archivo de referencia, y pasa igualmente cada modelo tuyo por las mismas comprobaciones.

## Calcula el coste por modelo utilizable

Registra cada intento, los créditos cobrados, los reembolsos y si el resultado supera la revisión del producto. Divide los créditos netos consumidos entre los modelos aceptados. Un modelo generado sin errores pero con las patas incorrectas cuenta como coste, no como resultado aceptado.

La generación completa estándar cuesta {{renderCredits}} créditos; consulta los [precios actuales](/es/precios) para tu moneda y plan. Las ediciones y otras operaciones pueden tener presupuestos separados. Si no aceptas ningún modelo, indica el gasto y cero modelos utilizables, sin calcular un coste por modelo.

Para comparar ese coste con encargar el modelo a un modelador, [cuánto cuesta un modelo 3D de producto](/es/guias/cuanto-cuesta-un-modelo-3d) desglosa cada vía.

Para automatizarlo, la [guía REST API](/es/api-imagen-a-3d) incluye ejemplos ejecutables en Python y TypeScript con consulta de estado. La [integración MCP](/es/mcp) permite usar el flujo desde agentes. Revisa primero un producto y después procesa los que superen el control de calidad.

## Modelos 3D para tiendas de muebles: por dónde empezar

Ordena tus productos antes de hacer un solo modelo. Puntúa cada uno con cuatro preguntas: ¿importan la parte de atrás o la profundidad?, ¿el precio es tan alto que el comprador duda?, ¿te piden más ángulos?, ¿las devoluciones mencionan el aspecto?

Empieza por los cinco que más puntúen. Suele tocar un aparador, una butaca giratoria o una lámpara de pie con una pantalla de forma marcada. Los artículos planos, como una lámina enmarcada o una alfombra, ganan poco con el 3D.

Después prueba antes de comprometerte. Pasa un mismo producto por dos vías, por ejemplo un escaneo con el móvil y un modelo de imagen a 3D de la misma lámpara de mesa, y compáralos en un teléfono. Eso te dice más que cualquier lista de funciones.

Para un catálogo grande, mira las opciones por lotes y el precio por modelo. Easy Render te deja subir un conjunto de fotos de catálogo a una biblioteca, revisar la vista previa gratis de cada una y generar solo las que te convenzan.

Un modelo solo ayuda a quien llega a la ficha. [Cómo hacer que encuentren tus muebles en Google](/es/guias/seo-para-tiendas-de-muebles) explica ese paso previo y qué dice Google sobre los modelos 3D.

## ¿Cómo se añade el 3D a una tienda, paso a paso?

Este es el orden que seguiríamos con un primer lote:

1. Elige cinco productos con las cuatro preguntas de arriba.
2. Haz cada modelo por la vía que le encaje.
3. Revisa cada modelo: número de patas y puertas, la parte de atrás y la textura a pantalla completa.
4. Ajusta cada archivo al límite: texturas de 2048 píxeles o menos, y geometría comprimida si tu visor lo admite.
5. Súbelo con las herramientas de tu plataforma, como el contenido multimedia de producto de Shopify.
6. Abre cada ficha en un iPhone y en un Android con datos móviles, y prueba la RA en los dos.
7. Mide durante cuatro a seis semanas como se explica arriba y decide el siguiente lote.

## Un ejemplo: un aparador de nogal

Pongamos que una tienda tiene tres fotos del proveedor de un aparador de nogal: frente, tres cuartos y un primer plano de los tiradores de latón. La de tres cuartos es la que hay que usar para imagen a 3D, porque enseña la profundidad y un costado.

![Tres fotos de proveedor de un aparador dibujadas como marcos: una vista de frente sin profundidad, una de tres cuartos que enseña el frente y un costado, marcada como la que hay que usar, y un primer plano de un tirador](diagram:sideboard-photo-pick "De las tres fotos, solo la de tres cuartos enseña el costado, así que la herramienta tiene menos profundidad que deducir. Es un dibujo para este ejemplo, no un anuncio real.")

Lo normal es que las puertas, las patas y la veta se lean bien. Compara los tiradores de latón con el primer plano, porque los herrajes pequeños son lo primero que pierde detalle con cualquier método, y mira de cerca la parte de atrás, que la herramienta no ha visto nunca.

Luego sube el GLB con las herramientas de tu plataforma y abre la ficha en un iPhone y en un Android antes de publicarla. En Shopify, el USDZ para iPhone se genera solo a partir de la misma subida.

## ¿Qué falla cuando una tienda añade 3D?

Casi todos los problemas aparecen solo en un móvil de verdad, y por eso existe el paso 6. Estos son los que hay que buscar, con su arreglo.

| Síntoma                              | Causa                                                                        | Arreglo                                                                                                                                                       |
| ------------------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No sale el botón de RA en un Android | Scene Viewer solo carga archivos por HTTPS, o el móvil no es compatible      | Sirve el GLB por HTTPS y prueba en un segundo móvil                                                                                                           |
| No hay RA en un iPhone desde tu web  | Falta el USDZ, o se sirve con un tipo de contenido incorrecto                | Añade el USDZ y sírvelo como model/vnd.usdz+zip, el tipo que [busca Safari](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) |
| La pieza flota sobre el suelo        | La base del modelo queda por encima de su origen                             | Lleva el origen a la base en Blender antes de exportar                                                                                                        |
| La ficha va lenta con datos móviles  | Texturas de 4096 píxeles o geometría sin comprimir                           | Texturas de 2048 o 1024, y compresión Draco o Meshopt si el visor la admite                                                                                   |
| El modelo se ve oscuro o sucio en RA | Sombras horneadas en la textura, algo que Scene Viewer desaconseja           | Usa una textura sin sombras horneadas y pon Metálico a 0 si el material no lo define                                                                          |
| El GLB no se abre en Scene Viewer    | Usa una extensión de glTF que Scene Viewer no recoge, como las texturas WebP | Exporta una versión sencilla con texturas PNG o JPEG                                                                                                          |

## ¿Cuáles son los límites del 3D en ecommerce?

Los productos transparentes y reflectantes, como un jarrón de cristal o una lámpara cromada, cuestan con todos los métodos.

El 3D no sustituye a las fotos. Las plataformas siguen usando imágenes fijas en los resultados de búsqueda, los anuncios y las cuadrículas de categoría, así que lo básico de la [fotografía de producto para ecommerce](/es/guias/fotografia-de-producto-para-ecommerce) sigue haciendo falta. Si haces parte de esas imágenes con IA, aquí tienes [qué generar y qué revisar](/es/guias/fotografia-de-producto-con-ia).

## Preguntas frecuentes

### ¿Necesito modelos 3D en mi tienda online?

No en todos los productos. El 3D ayuda sobre todo donde el comprador quiere ver la profundidad y la parte de atrás: sillas, sofás, aparadores, lámparas. En artículos planos o muy sencillos bastan unas buenas fotos. Empieza por unas pocas piezas en las que te pidan más ángulos y decide a partir de ahí.

### ¿Qué formato de archivo 3D necesita una tienda online?

Dos, casi siempre: GLB para la web y la RA en Android, y USDZ, el formato que iPhone y iPad abren en AR Quick Look. Shopify acepta los dos y convierte cada modelo para que existan ambas versiones. Si tu herramienta solo te da uno, Reality Converter en un Mac, o Blender, te sacan el otro.

### ¿Cuánto debe pesar un modelo 3D de producto?

Lo bastante poco para un móvil con datos. Scene Viewer de Google recomienda como máximo 10 MB, 100.000 triángulos y texturas de 2048 píxeles, con 30.000 a 50.000 triángulos como ideal. Shopify acepta archivos de hasta 500 MB y optimiza los que pasan de 15 MB, pero un archivo ligero sigue cargando antes para el comprador.

### ¿Cuánto cuesta un modelo 3D para ecommerce?

Depende de la vía. Los artistas presupuestan por modelo según la complejidad, las aplicaciones de escaneo suelen cobrar una suscripción y las de IA cobran por modelo o por mes. En Easy Render la vista previa es gratis y un modelo terminado cuesta {{renderCredits}} créditos ({{renderPrice}}). Los créditos se compran sueltos o con el plan Pro: {{proCredits}} al mes por {{proPrice}}.

### ¿El comprador puede ver un producto 3D en RA?

Sí, en la mayoría de los móviles recientes. iPhone y iPad abren un USDZ en AR Quick Look, y Android abre un GLB en Scene Viewer; en tu web, model-viewer ofrece las dos vías. Si añades el ancho, el fondo o el alto de la pieza en la pestaña Tamaño de Easy Render, la RA la muestra a ese tamaño.
