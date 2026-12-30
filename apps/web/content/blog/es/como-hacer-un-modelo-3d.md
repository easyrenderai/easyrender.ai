---

group: how-to-make-a-3d-model
topic: making
title: "Cómo hacer un modelo 3D: cinco métodos"
description: "Cómo hacer un modelo 3D de cinco formas, de Blender a una sola foto: qué pide cada método, cuánto tiempo lleva, dónde falla y cómo elegir el tuyo."
date: 2026-11-15
updated: 2026-11-30
keyword: como hacer un modelo 3d
author: Jorge Rodríguez
authorType: person
cta: Si tienes una foto nítida de una silla, una lámpara o un aparador, puedes verla desde todos los ángulos antes de decidir si merece la pena generar un modelo.
---

Puedes hacer un modelo 3D de cinco maneras: construirlo en un programa como Blender, escanearlo con fotogrametría o con el LiDAR del móvil, generarlo con IA a partir de una foto, o encargárselo a un artista 3D. Cuál encaja depende de si el objeto existe, de si lo tienes a mano y del tiempo del que dispones.

![Ilustración de un caballo de ajedrez de nogal, con la cara y el frente en madera tallada y la parte de atrás en arcilla gris mate con una malla blanca, sobre un fondo oscuro](/blog/illustrations/how-to-make-a-3d-model/hero.webp "Ilustración, no un resultado de Easy Render: un caballo de ajedrez dibujado mitad en nogal y mitad como modelo de arcilla con su malla.")

> **Empieza por lo que tienes.** Una foto lleva a la imagen a 3D; un objeto que puedes rodear lleva al escaneo. Si las medidas y la geometría oculta tienen que ser exactas, modela a partir de medidas reales.

## ¿Qué método te conviene?

Si el objeto aún no existe, modélalo en un programa o encárgaselo a un artista. Si existe y lo tienes delante, escanéalo. Si solo tienes una foto o un dibujo, usa imagen a 3D.

![Árbol de decisión: si el objeto aún no existe, modélalo en un programa o encárgaselo a un artista; si existe pero solo tienes una foto, usa IA de imagen a 3D; si lo tienes delante, LiDAR para formas grandes y sencillas y fotogrametría para superficies con detalle](diagram:method-decision-tree "Las tres preguntas detrás de la tabla de abajo. Un artista 3D también es la respuesta cuando el modelo tiene que ser exacto.")

A grandes rasgos, la fidelidad sigue al esfuerzo. Un artista que trabaja con medidas da el modelo más exacto. Un modelo generado a partir de una foto es el más rápido de conseguir, y los lados que la foto no enseña se deducen de esa imagen.

| Método                   | Qué necesitas                                     | Tu tiempo                                             | Ideal para                                       | Ojo con                                             |
| ------------------------ | ------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| Modelar en un programa   | Semanas de práctica, fotos de referencia, medidas | Un día o más por pieza, cuando ya manejas el programa | Objetos que aún no existen                       | Proporciones, texturas y mapeado UV                 |
| Fotogrametría            | El objeto delante, de 20 a más de 100 fotos       | Una o dos horas de fotos, más el procesado            | Detalle real de la superficie                    | Superficies blancas lisas, cristal, metal pulido    |
| LiDAR con el móvil       | Un iPhone Pro o iPad Pro y el objeto delante      | Unos minutos dando vueltas a la pieza                 | Formas grandes y sencillas, como un sofá         | Menos detalle: patas torneadas, asientos de rejilla |
| IA a partir de una foto  | Una foto nítida                                   | Revisar la vista previa y el modelo                   | La foto del proveedor de una pieza que no tienes | La foto enseña un solo lado                         |
| Encargar a un artista 3D | Fotos, medidas y presupuesto                      | Redactar el encargo y revisar borradores              | Modelos exactos, o uno en varios tamaños         | El tiempo de encargo y de entrega                   |

Nada de esto cubre la impresión 3D. Esta guía trata de modelos para pantallas, fichas de producto y realidad aumentada. Una pieza para imprimir necesita un modelo CAD hecho con medidas reales, que es otro trabajo.

Sea cual sea el método, apunta al mismo objetivo. Para una ficha de producto o la realidad aumentada en el móvil, el [Scene Viewer de Google](https://developers.google.com/ar/develop/scene-viewer) recomienda como mucho 100.000 triángulos, mejor entre 30.000 y 50.000, texturas de 2048 píxeles como máximo y un archivo de 10 MB o menos.

## Método 1: modelarlo tú en un programa

Blender es gratis, de código abierto, y exporta GLB, FBX, OBJ y USD. SketchUp resulta más cómodo para muebles y edificios, porque [empujas y estiras caras planas](https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d) hasta convertirlas en volúmenes. [Tinkercad](https://www.tinkercad.com/help-center/what-is-tinkercad), gratis y en el navegador, es el sitio más sencillo para aprender las formas básicas.

Cuenta con semanas de práctica antes de que una silla modelada por ti se vea bien. Lo más difícil al empezar son las proporciones y las texturas. El mapeado UV, que despliega una superficie en plano para pintarle una imagen encima, es donde más gente se atasca.

Para una pieza sencilla, como una mesa auxiliar, el flujo queda así:

1. Reúne referencias: una foto de frente, otra de perfil y las medidas reales.
2. Encaja los volúmenes principales con cajas y cilindros: tablero, patas y faldón.
3. Bisela un poco los cantos, para que las esquinas capten la luz como la madera de verdad.
4. Despliega los UV y añade materiales: una textura de madera en el tablero y un acabado metálico en los tiradores, si los hay.
5. Aplica la escala y la rotación del objeto, para que el archivo exportado conserve el tamaño que modelaste.
6. Revísala desde todos los lados, también por debajo, y expórtala como GLB.

![Una mesa auxiliar modelada en tres fases: cajas y cilindros en bruto para el tablero y las patas, las mismas formas con los cantos biselados y, por último, con textura de madera antes de exportar](diagram:blockout-side-table "Los pasos 2 a 6 aplicados a una mesa sencilla. Dibujado para esta guía.")

Dos ajustes salvan la mayoría de los primeros modelos. En Blender, Objeto, Aplicar, Todas las transformaciones antes de exportar evita que la mesa llegue girada o con otro tamaño a un visor. Y una textura de cuadros antes de la definitiva enseña al momento dónde se estira un desplegado UV.

## Método 2: fotogrametría

La fotogrametría construye un modelo a partir de muchas fotos solapadas. La [guía de Polycam](https://learn.poly.cam/hc/en-us/articles/27425185907348-How-to-Use-Object-Mode) pide al menos 20, con cerca de un 70 % de solape entre tomas, hechas en anillos a distintas alturas y con luz suave y uniforme. Los objetos con mucho detalle necesitan 100 o más.

![Una lámpara de pie rodeada de posiciones de cámara a tres alturas, baja, media y alta mirando hacia abajo, con dos tomas vecinas cuyos encuadres se solapan](diagram:photogrammetry-rings "Cómo se hace una captura de fotogrametría: anillos a varias alturas, y cada foto comparte cerca del 70 % del encuadre con la siguiente, como pide la guía de Polycam.")

Una captura que sale bien sigue siempre las mismas reglas:

1. Usa luz suave y pareja: un día nublado en exterior, o una habitación sin sol directo.
2. Bloquea la exposición del móvil, para que el brillo no cambie entre fotos.
3. Haz un anillo bajo, uno medio y uno alto mirando hacia abajo, avanzando un paso cada vez.
4. Que el objeto ocupe mucho encuadre: [RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide) pide que llene al menos la mitad de cada imagen.
5. No muevas nunca el objeto durante la sesión. Muévete tú.

RealityScan empieza a procesar a partir de 20 imágenes y admite hasta 300. Su guía resume bien el límite principal: lo que no se ve en varias imágenes no aparecerá en el modelo.

RealityScan y Polycam lo hacen en el móvil, y el programa libre [Meshroom](https://alicevision.org/) lo hace en el ordenador. Captura bien el detalle real de la superficie. Se resiste a las superficies blancas lisas, al cristal y al metal pulido, porque necesita textura visible para encajar una foto con la siguiente.

Cuándo compensa montar esta captura, frente a una sola foto, lo explicamos en [software de fotogrametría o IA con una foto](/es/comparativas/software-de-fotogrametria).

## Método 3: escaneo LiDAR con el móvil

Los iPhone Pro desde el [iPhone 12 Pro](https://support.apple.com/es-es/guide/iphone/aside/iphc07537a89/ios), y los [iPad Pro recientes](https://support.apple.com/es-es/guide/ipad/aside/ipad8a95fdc0/ipados), llevan un sensor LiDAR que mide la profundidad de forma directa. Aplicaciones como Polycam lo usan para construir un modelo mientras das la vuelta al objeto. Para saber si el tuyo lo lleva, mira la [lista de iPhone y iPad con LiDAR](/es/guias/lidar-iphone-o-foto).

El LiDAR es rápido y se defiende bien con formas grandes y sencillas, como un sofá. Registra menos detalle que la fotogrametría, así que las patas torneadas y los asientos de rejilla salen deformes.

Camina despacio, a la misma distancia, y con la habitación bien iluminada: la profundidad la da el sensor, pero el color sale de la cámara. Un sofá pegado a la pared hay que separarlo antes, o su respaldo simplemente no aparece.

## Método 4: generarlo con IA

Las herramientas de IA hacen un modelo a partir de una foto, lo que se llama imagen a 3D, o a partir de una descripción escrita, texto a 3D. La imagen a 3D conserva el aspecto de un producto real. El texto a 3D se lo inventa, lo cual vale para un concepto y no para algo que vendes.

El método es el mismo en todas las herramientas: una foto nítida del objeto entero sobre un fondo liso, y una revisión de los lados ocultos antes de quedarte con el resultado. Cada paso está en [cómo generar un modelo 3D a partir de fotos](/es/guias/como-crear-un-modelo-3d-a-partir-de-fotos).

Si el objeto solo existe en papel, la guía para [pasar de un boceto a un modelo 3D](/es/guias/boceto-a-modelo-3d) explica qué vista dibujar, cómo escanearla y cuándo es mejor calcar a mano que usar IA.

Un asistente de chat es otro caso. [¿Puede ChatGPT hacer modelos 3D?](/es/guias/chatgpt-modelos-3d) repasa las tres formas en que puede ayudarte y por qué un script va mejor con una estantería sencilla que con una butaca tapizada.

![Un jarrón de gres mate en su foto de catálogo, de frente y sobre fondo blanco](/showcase/vase.jpg "La foto de partida.")
![El modelo 3D que Easy Render generó a partir de esa foto, un jarrón de gres claro en un visor que se puede girar](/showcase/vase.glb "El modelo que Easy Render generó a partir de ella, pasando por una hoja de ángulos gratis, con las texturas comprimidas para esta página: 16.708 triángulos. Gíralo y mira la parte de atrás, que la foto nunca enseñó.")

Easy Render es una de estas [herramientas de imagen a 3D](/es/imagen-a-3d). Primero dibuja una hoja gratis con nueve vistas, ocho alrededor del objeto cada 45 grados y una desde arriba, y luego construye el modelo a partir de esas vistas. Un modelo terminado cuesta {{renderCredits}} créditos ({{renderPrice}}). [Sube una foto](/try)

Modela un objeto cada vez, como muebles, decoración o fachadas, no habitaciones enteras. Meshy y Tripo también convierten imágenes en modelos 3D y añaden texto a 3D, cada una con sus precios. Las comparamos en [alternativa a Meshy para fotos de producto](/es/comparativas/meshy) y [alternativa a Tripo para fotos de producto](/es/comparativas/tripo), y repasamos otros en [generadores de modelos 3D con IA](/es/guias/mejores-generadores-3d-ia).

Para comparar herramientas, pasa la misma foto por dos de ellas y juzga cinco cosas a la vez:

1. La trasera y la base: ¿verosímiles o claramente inventadas?
2. Los recuentos: patas, puertas, cajones, tiradores.
3. La textura a pantalla completa.
4. El archivo: triángulos y peso frente al presupuesto de arriba.
5. El coste por modelo terminado, y si puedes ver una vista previa antes de pagar.

## Método 5: encargárselo a un artista 3D

Un artista modela el objeto a partir de tus fotos y tus medidas. Es la elección correcta cuando el modelo tiene que ser exacto, por ejemplo un sofá que se vende en tres anchos, o cuando necesitas un modelo muy cuidado para una campaña.

Un buen encargo ahorra casi todas las idas y venidas. Incluye esto:

- Fotos de todos los lados y primeros planos de cada material y acabado.
- Las medidas, tomadas con cinta métrica.
- Los formatos: GLB y USDZ para una ficha de producto.
- El presupuesto técnico: de 30.000 a 50.000 triángulos, texturas de 2048 píxeles o menos, y los menos materiales que admita la pieza.
- El archivo fuente, como el .blend, para poder hacer cambios después.

En Fiverr y Upwork hay modeladores de producto. Pide un modelo de muestra, o uno anterior de la misma categoría, antes de encargar un catálogo entero. Coste, plazos y cuándo conviene un artista frente a partir de una foto están en [¿modelador 3D o IA?](/es/comparativas/modelador-3d-o-ia).

Los precios publicados, con las horas que hay detrás, están en [cuánto cuesta un modelo 3D](/es/guias/cuanto-cuesta-un-modelo-3d).

## ¿Cuánto cuesta un modelo 3D?

El software gratis cuesta tiempo. Un artista presupuesta por modelo, según la complejidad. Las aplicaciones de escaneo y las herramientas de IA cobran por modelo o por suscripción, a menudo después de un nivel gratis o de una vista previa gratis.

En Easy Render, cada crédito cuesta {{creditPrice}} y pagas según usas, desde {{paygMinCredits}} créditos. El plan Pro cuesta {{proPrice}} al mes por {{proCredits}} créditos, y los créditos no caducan. Las dos opciones, y lo que cuesta un modelo en créditos, están en la [página de precios de Easy Render](/es/precios).

## ¿Cómo se revisa un modelo terminado?

Sea cual sea el método, abre el modelo en un visor y mira por debajo y por detrás, que es donde se esconden los errores. Después repasa siempre la misma lista:

1. Gíralo despacio a pantalla completa y párate en la trasera y en la base.
2. Cuenta las piezas frente a la pieza real.
3. Amplía las texturas, porque un tejido que se ve bien en miniatura puede estar borroso de cerca.
4. Lee los triángulos y el peso del archivo, y compáralos con el presupuesto de arriba.
5. Ábrelo en el móvil con datos, no con wifi, y prueba la realidad aumentada en un iPhone y en un Android.

Para un primer vistazo, arrastra el GLB al [visor 3D de Easy Render](/es/visor-3d), que lo abre en el navegador. Las fichas de producto suelen necesitar dos archivos: GLB para la web y Android, y USDZ para la realidad aumentada en dispositivos de Apple.

Qué formato pide cada sitio lo explica [formatos de archivo 3D](/es/guias/formatos-de-archivo-3d), y [qué es un archivo USDZ](/es/guias/archivo-usdz) cubre la parte de Apple. Si el GLB pesa demasiado, [cómo comprimir un archivo GLB](/es/guias/comprimir-glb) enseña a reducirlo sin rehacerlo.

## Un ejemplo práctico: una lámpara de pie, de tres maneras

Toma una lámpara de pie con pantalla de lino y pie de latón. En Blender, quien empieza puede encajar los volúmenes del pie y la pantalla en una tarde. Que el lino parezca lino lleva bastante más.

La fotogrametría se atasca con el latón pulido, que refleja la habitación y confunde el encaje de las fotos. Quien escanea por oficio apaga el brillo de las partes relucientes con un spray mate temporal, algo que no harías con una pieza de tu almacén.

La imagen a 3D, a partir de una foto de catálogo limpia, acierta la forma general y el color de la pantalla. Revisa el pie fino desde todos los lados en la vista previa antes de generar el modelo.

Nuestro veredicto para esa lámpara: imagen a 3D si solo tienes la foto del proveedor, fotogrametría con el latón tapado si la tienes en el almacén, y un artista si es la lámpara sobre la que gira toda tu campaña.

## ¿Qué falla con cada método?

Cada método falla a su manera, y cada fallo tiene una causa habitual. Esta es la lista con la que contrastar un mal resultado.

| Método          | Qué ves                                    | Causa                                           | Solución                                                          |
| --------------- | ------------------------------------------ | ----------------------------------------------- | ----------------------------------------------------------------- |
| Programa        | El modelo llega girado o con otro tamaño   | No se aplicaron la escala ni la rotación        | Aplica todas las transformaciones y vuelve a exportar             |
| Programa        | La veta de la madera se estira en una cara | Un desplegado UV deficiente                     | Revísalo con una textura de cuadros y despliega esa cara otra vez |
| Fotogrametría   | Agujeros en un tablero blanco liso         | No hay nada que emparejar entre fotos           | Fotografíalo en un día nublado, o elige otro método               |
| Fotogrametría   | Falta la base o se funde con el suelo      | Nunca se fotografió la parte de abajo           | Acéptalo, o haz una segunda sesión con la pieza tumbada           |
| LiDAR           | Las patas finas salen deformes o no salen  | Son más finas de lo que resuelve el sensor      | Usa fotogrametría para esa pieza                                  |
| IA con una foto | La trasera no se parece a la pieza         | La foto nunca enseñó ese lado                   | Usa una foto de tres cuartos o añade una nota sobre la trasera    |
| Artista         | El modelo llega tarde o mal                | Un encargo sin medidas, formatos ni presupuesto | Manda fotos, medidas, formatos y triángulos desde el principio    |

## ¿Cuáles son los límites de cada método?

Los escaneos se pierden lo que la cámara no vio, como la parte de abajo de un sofá que apoya plano en el suelo. Los que construyes tú piden tiempo de aprendizaje, y los de un artista, tiempo de encargo.

Los cinco métodos hacen un objeto cada vez, y una habitación amueblada entera es otro trabajo. Para vender muebles y decoración, [modelos 3D para ecommerce](/es/guias/modelos-3d-para-ecommerce) compara las vías para un catálogo, y [cómo vender muebles vintage online](/es/guias/vender-muebles-vintage) cubre las piezas únicas.

## Preguntas frecuentes

### ¿Hace falta aprender Blender para hacer un modelo 3D?

No: las aplicaciones de escaneo y la imagen a 3D producen un modelo sin modelar a mano. Sigue haciendo falta buen ojo, porque revisar la trasera, las texturas y las piezas finas es lo que separa un modelo aprovechable de uno raro. Blender compensa si a menudo necesitas modelos exactos y editables de cosas que aún no existen.

### ¿Cuánto se tarda en hacer un modelo 3D?

Varía más por el método que por el objeto. La imagen a 3D y los escaneos con el móvil te quitan menos tiempo, y la fotogrametría pide una o dos horas de fotos más el procesado. Modelar una silla en Blender puede llevar un día cuando ya manejas el programa, tras semanas de aprendizaje. Los artistas fijan sus plazos.

### ¿Se puede hacer un modelo 3D con una sola foto?

Sí, con una herramienta de imagen a 3D, y los lados que la cámara no vio se deducen de esa imagen. Revisa la trasera y los detalles finos en la vista previa, sobre todo donde la foto no llegaba. Funciona mejor con una foto nítida de tres cuartos de un solo objeto sobre un fondo liso.

### ¿Es lo mismo que hacer un modelo para impresión 3D?

No. Un modelo para pantallas y realidad aumentada tiene que verse bien, y uno para imprimir necesita medidas exactas y una forma cerrada e imprimible. La imagen a 3D y casi todos los escaneos dan lo primero. Para una pieza impresa, usa un programa CAD y medidas reales.

### ¿Cuántos triángulos debe tener un modelo 3D?

Para una ficha de producto o la realidad aumentada en el móvil, apunta a entre 30.000 y 50.000, el rango ideal que da el Scene Viewer de Google, y quédate por debajo de su límite recomendado de 100.000. Nuestros modelos de muestra van de 14.590 triángulos en un jarrón a 69.910 en una mesilla con cajones.
