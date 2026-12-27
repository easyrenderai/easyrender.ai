---

group: "sketch-to-3d-model"
topic: making
title: "De boceto a modelo 3D: convierte el dibujo de un mueble"
description: "Pasa el dibujo de un mueble a modelo 3D: qué vista dibujar, cómo escanearla y cuándo usar IA, calcar en Blender o SketchUp, o trabajar en CAD."
date: 2027-01-21
updated: 2027-01-21
author: Jorge Rodríguez
authorType: person
keyword: "dibujo a 3d"
cta: "¿Tienes el mueble en papel? Dibújalo de tres cuartos, escanéalo con el papel plano y mira gratis sus nueve vistas antes de retocar una sola línea."
---

Para pasar un dibujo a 3D, dibuja un solo mueble en una hoja limpia, escanéala bien plana y elige camino. Con una vista de tres cuartos, la IA te deja ver pronto la idea; con dibujos de frente y de lado, calcas en Blender o SketchUp y controlas la forma. Si alguien va a fabricarlo con ese archivo, usa CAD.

![Ilustración de una mecedora, con una mitad en madera de fresno claro y la otra en arcilla gris bajo una malla blanca](/blog/illustrations/sketch-to-3d-model/hero.webp "Ilustración, no un resultado de Easy Render: una mecedora de fresno claro, mitad acabada y mitad malla 3D.")

Esta guía es para un mueble que todavía no existe. Si puedes hacerle una foto, empieza por [crear el modelo 3D de un mueble desde una foto](/es/guias/modelo-3d-mueble-desde-foto). Si solo tienes la idea y ningún dibujo, [ChatGPT puede dibujarte una primera imagen de referencia](/es/guias/chatgpt-modelos-3d).

## ¿Qué dibujo necesitas?

Depende de quién lo vaya a leer. **Nuestro consejo: a la IA dale un dibujo de tres cuartos, y para calcar usa dibujos de frente y de lado, sin perspectiva.** El primero enseña tres caras en una sola imagen; los otros dos, que en dibujo técnico se llaman alzado y perfil, conservan las proporciones.

| Dibujo                     | Qué enseña                                                                         | Úsalo para                                      | No lo uses para                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------- |
| Vista de tres cuartos      | El frente, un lado y la parte de arriba a la vez, así que se ve cuánto fondo tiene | La IA, que deduce el volumen de una sola imagen | Calcar. El lado más lejano sale más pequeño, así que sus líneas no te dan medidas |
| De frente, sin perspectiva | Ancho, alto y dónde van las patas, los cajones y las baldas                        | Calcar y comprobar proporciones                 | La IA, si es lo único que le das. No dice nada del fondo                          |
| De lado, sin perspectiva   | Fondo, alto y la inclinación de un respaldo o de una pata                          | Calcar, junto con el de frente                  | La IA, si es lo único que le das                                                  |

![La misma mesa auxiliar dibujada dos veces: de frente, y de tres cuartos con el tablero, el frente y un lado a la vista](/blog/illustrations/sketch-to-3d-model/drawing-views.webp "Ilustración: una mesa auxiliar y dos dibujos. Los números cuentan las patas que enseña cada vista, dos frente a cuatro; en tu dibujo no los pongas. Los dos están hechos en Blender, no a mano.")

Si tienes diez minutos, haz dos dibujos: el de tres cuartos para la IA y uno rápido de frente. El de frente te servirá también de regla más adelante, cuando compruebes si el modelo ha respetado tus proporciones.

## ¿Qué tiene que enseñar el dibujo?

Todas las partes, cerradas y separadas unas de otras. Un dibujo puede quedar bonito y aun así no contar lo que un modelo 3D necesita, como la cuarta pata o el hueco bajo la balda.

1. **Un solo mueble por hoja,** entero y con algo de blanco alrededor.
2. **Contornos cerrados,** con trazo oscuro sobre papel blanco. Donde se juntan dos partes, dibuja la unión.
3. **Todas las patas.** Si una queda tapada por otra, gira un poco el mueble hasta que asome un trozo de cada una.
4. **Los huecos.** Dibuja lo que verías a través de ellos: la pata trasera, el canto de la balda, el suelo.
5. **Nada más.** Borra las líneas de construcción, las flechas, las notas y las medidas.
6. **Los materiales, en otro papel** y en una frase, como «estructura de roble al aceite, asiento de cuerda trenzada». Te hará falta si corriges las vistas.

Si la trasera importa y no es lisa, dibújala en una segunda hoja. Guárdala para ti, para compararla con la trasera del modelo.

![Dos dibujos de una mesa auxiliar: uno limpio y cerrado, y otro con líneas abiertas, medidas escritas y un taburete al lado](/blog/illustrations/sketch-to-3d-model/drawing-ready.webp "Ilustración: a un lado, un dibujo listo; al otro, uno que no lo está. Cierra las líneas, quita las medidas y deja un solo mueble en la hoja.")

### Haz antes dos comprobaciones en papel

No cuestan nada y encuentran los errores cuando todavía se arreglan con una goma.

**1. Que cuente otra persona.** Pregúntale a alguien que no conozca tu idea cuántas patas, cajones, puertas y baldas tiene, y qué partes están abiertas. Si un número no coincide con el tuyo, esa parte no se entiende: vuelve a dibujarla.

**2. Apunta la proporción.** Mide con una regla el dibujo de frente y divide el ancho entre el alto.

Pongamos una mesa auxiliar que debería medir 50 cm de ancho y 55 cm de alto: 50 ÷ 55 = 0,91. Si en tu dibujo mide 10 cm de ancho y 11 cm de alto, 10 ÷ 11 también da 0,91 y las proporciones están bien.

Si el dibujo da 1,05, has dibujado una mesa más ancha de lo que quieres. Corrígela ahora y guarda el número para el final.

## ¿Cómo se escanea un dibujo para pasarlo a 3D?

Con el papel plano, luz uniforme y guardado como imagen. Una foto hecha en ángulo alarga un lado del papel, y el mueble se deforma con él.

- **Escáner de sobremesa:** con 300 ppp (puntos por pulgada) basta. Una hoja A4 sale a unos 2480 × 3508 píxeles.
- **iPhone o iPad:** abre una nota en Notas, toca el botón de archivo adjunto y **Escanear Documentos**, arrastra las esquinas hasta los bordes del papel y toca **Conservar archivo escaneado**, como [explica Apple](https://support.apple.com/es-es/108963).
- **Android:** abre la aplicación Google Drive, toca **Cámara**, haz la foto, corrige los bordes en **Recortar y girar** y guárdala como `.jpg`. Los [pasos de Google](https://support.google.com/drive/answer/3145835?hl=es&co=GENIE.Platform%3DAndroid) también te dan la opción de `.pdf`, pero aquí necesitas una imagen.

Si acabas con un PDF, conviértelo en imagen antes de seguir. En un Mac, ábrelo en Vista Previa y elige **Archivo > Exportar**, con [JPEG o PNG](https://support.apple.com/es-es/guide/preview/prvw1012/mac) como formato. En cualquier otro equipo, abre el PDF de modo que el dibujo llene la pantalla y haz una captura.

Después recorta la imagen alrededor del mueble, con un poco de margen, deja al menos 800 píxeles en el lado corto y sube el contraste hasta que el papel se vea blanco sin perder la línea más fina. Mide otra vez el ancho y el alto, ahora en pantalla. Si la proporción ha cambiado, vuelve a escanear.

## ¿IA, Blender, SketchUp o CAD?

Responde a dos preguntas. ¿Alguien va a fabricar el mueble con este archivo? ¿Ya sabes modelar, o quieres aprender?

![Diagrama de decisión: las medidas exactas llevan al CAD, modelar tú lleva a calcar y ver pronto la idea lleva a la IA](diagram:sketch-route "Diagrama: dos preguntas deciden el camino, y la primera es si alguien va a fabricar con el archivo.")

| Camino             | Qué tienes que saber                                   | Qué consigues                                                                    | Elige otro si                                                 |
| ------------------ | ------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| IA                 | Escanear un dibujo y comparar vistas                   | Un modelo con texturas para enseñar, poner en una página o ver en una habitación | Necesitas medidas exactas o un archivo para fabricar          |
| Calcar en Blender  | Lo básico de modelado, o tener paciencia para aprender | Un modelo limpio, con cualquier curva que sepas construir                        | Nunca has abierto un programa 3D y lo necesitas esta semana   |
| Calcar en SketchUp | Dibujar caras y tirar de ellas hasta darles volumen    | Un modelo ordenado de un mueble recto: mesas, estanterías, armarios              | El mueble está tapizado o tiene muchas curvas                 |
| CAD                | Dibujo técnico por ordenador, con medidas escritas     | Un modelo con las medidas que has escrito                                        | Todavía estás cambiando la idea, o el dibujo no tiene medidas |

**La IA no es el camino si necesitas medidas exactas o un archivo para fabricar.** Un modelo generado le enseña al taller el aspecto: la forma, las proporciones y el material. Para construirlo, el taller necesita un plano acotado, es decir, con sus medidas, y ese plano sale de un programa de CAD o de alguien que lo dibuje.

Los caminos se pueden combinar. Usa la IA para decidir entre dos ideas y después calca la ganadora o dibújala en CAD. Los métodos para objetos que ya existen, como el escaneo, están en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

## ¿Cómo se convierte un dibujo en un modelo 3D con IA?

Sube el dibujo de tres cuartos donde subirías una foto y revisa las vistas antes de crear el modelo. Estos son los pasos en Easy Render, con una cuenta gratuita y sin tarjeta para la vista previa.

1. **Haz clic en Subir una foto** y elige el escaneo: JPEG, PNG, WebP o AVIF. La vista previa empieza en cuanto eliges el archivo.
2. **Crea tu cuenta gratuita** para ver el resultado. No hace falta tarjeta.
3. **Mira las nueve vistas:** ocho alrededor del mueble y una desde arriba. El dibujo se interpreta como el diseño de un objeto macizo, así que las vistas deberían enseñar un mueble con volumen y sombras, no trazos de lápiz.
4. **Vuelve a contar, vista por vista.** Usa los números de la comprobación en papel: patas, cajones, baldas, huecos.
5. **Mira la trasera.** Tu dibujo no la enseña, así que lo que ves es una propuesta. Compárala con tu segunda hoja, si la hiciste.
6. **Corrige antes de crear el modelo.** Con **Corregir una vista** haces clic en un punto y dices qué cambiar ahí. **Corregir las vistas** las redibuja todas, y en su cuadro de texto puedes decir el material, el color o qué hueco tiene que quedar abierto. Ves el coste en créditos antes de confirmar.
7. **Haz clic en Crear modelo 3D.** Cuesta {{renderCredits}} créditos, y se devuelven si la generación falla. Los planes están en la [página de precios](/es/precios).

También puedes cambiar el dibujo y subirlo otra vez, que es lo que haríamos nosotros con una parte que nunca se entendió en papel. Las vistas previas gratis tienen un límite diario, así que repasa antes el dibujo con la lista de arriba.

**Dale medidas.** Abre la pestaña **Tamaño** y escribe el ancho, el fondo o el alto en centímetros. Si sabes el alto, escribe ese: el modelo entero se escala a partir de él sin deformarse, y las descargas y la vista en realidad aumentada usan esa medida.

**Descárgalo.** GLB sirve para la web, Android y casi todos los programas 3D, y USDZ, para los dispositivos de Apple. En el menú junto al botón de descarga tienes también OBJ, FBX y BLEND, para seguir editando. Para SketchUp, sigue los pasos para [importar el GLB](/es/guias/importar-muebles-3d-en-sketchup).

## ¿Cómo se calca un dibujo en Blender?

Lleva el dibujo de frente al programa, ajusta su tamaño una sola vez y construye el modelo siguiendo las líneas. Blender es gratis, y su manual explica las [imágenes de referencia](https://docs.blender.org/manual/en/latest/modeling/empties.html), pensadas justo para esto. Aquí van los nombres del programa en español y, la primera vez, también en inglés.

1. **Ponte en la vista frontal** con el `1` del teclado numérico, o en **Vista > Punto de vista > Frontal (View > Viewpoint > Front)** si tu teclado no lo tiene.
2. **Añade el dibujo** sin salir de esa vista: **Agregar > Imagen > Referencia (Add > Image > Reference)**, y elige el archivo. Si no lo ves de frente, bórralo, vuelve a la vista frontal y añádelo otra vez.
3. **Haz que se vea el modelo a través del dibujo.** En la pestaña **Datos del objeto (Object Data)** de la imagen, pon **Profundidad (Depth)** en **Frontal (Front)**, marca la casilla **Opacidad (Opacity)** y baja su valor. Lo aconseja el propio manual.
4. **Ajusta el tamaño.** Calcula un número, que explicamos más abajo, y escríbelo en **Tamaño (Size)**, en la misma pestaña.
5. **Añade el dibujo de lado** igual que el otro, desde **Vista > Punto de vista > Derecha (Right)**, o con el `3` del teclado numérico. Calcula su propio **Tamaño**, con el fondo del mueble en lugar del ancho. Después pulsa `G` y muévelo hasta que las patas apoyen a la misma altura que en el dibujo de frente.
6. **Construye con cajas y cilindros** sobre las líneas: tablero, patas, balda. Deja los cantos redondeados y los materiales para el final.

![Vista frontal de Blender: dibujo a línea de una mesa auxiliar con el tablero y la pata izquierda ya cubiertos por cajas](/blog/figures/sketch-to-3d-model/tracing-view.webp "Blender 5.2, vista frontal: el dibujo por delante, con poca opacidad, y las primeras cajas construidas bajo sus líneas.")

**El número para Tamaño.** Multiplica el ancho que quieres por los píxeles del lado largo de la imagen y divide entre los píxeles que ocupa el mueble:

> Tamaño = ancho del mueble en metros × lado largo de la imagen en píxeles ÷ ancho del mueble en píxeles

En el dibujo de nuestra mesa auxiliar, la imagen mide 1200 × 1200 píxeles y la mesa ocupa 804 de un borde al otro. Debería tener 50 cm de ancho, así que 0,50 × 1200 ÷ 804 = 0,746. En los campos de Blender, escribe los decimales con punto: `0.746`.

Para saber esos píxeles, abre la imagen en cualquier editor que muestre el tamaño de la selección y arrastra un recuadro de un borde exterior del mueble al otro. El ancho del recuadro es el número que buscas.

Para comprobarlo, añade un cubo, pulsa `N` y pon sus **Dimensiones (Dimensions)** en 0,50 × 0,40 × 0,55 m. En la vista frontal, haz clic en el dibujo para seleccionarlo, pulsa `G` y muévelo hasta que su borde izquierdo y sus patas coincidan con el cubo. El borde derecho y el de arriba deberían coincidir también; si no, corrige primero **Tamaño**.

No calques así un dibujo de tres cuartos hecho a mano. Tenlo abierto junto al programa y úsalo solo para mirarlo.

## ¿Cómo se calca un dibujo en SketchUp?

Deja el dibujo de frente tumbado, como una hoja en el suelo, calca cada parte como una cara y tira de ella para darle volumen. Va bien con muebles hechos de tableros rectos.

1. **Recorta antes el dibujo.** SketchUp reduce las imágenes de más de [1024 × 1024 píxeles](https://help.sketchup.com/es/sketchup/importing-and-exporting-image-files), así que no gastes píxeles en papel en blanco.
2. **Impórtalo:** **Archivo > Importar (File > Import)** y después **Usar como imagen (Use As Image)**. Haz un clic para la primera esquina y otro para la opuesta.
3. **Míralo desde arriba, sin perspectiva:** **Cámara > Vistas estándar > Superior (Camera > Standard Views > Top)**, que en la barra de vistas se llama «Arriba», con la **Proyección paralela (Parallel Projection)** activada. Las dos cosas salen en los [pasos de SketchUp para trazar una imagen](https://help.sketchup.com/es/sketchup/importing-and-using-2d-images).
4. **Dale la medida.** Con la herramienta [Cinta métrica (Tape Measure)](https://help.sketchup.com/es/sketchup/scaling-your-model-or-parts-your-model), haz clic en los dos extremos de un ancho que conozcas, escribe el ancho real, pulsa Intro y acepta el cambio de tamaño.
5. **Calca las partes de una en una, como formas cerradas,** y dale a cada una su fondo real con [Empujar/Tirar (Push/Pull)](https://help.sketchup.com/es/sketchup/pushing-and-pulling-shapes-3d). Antes de calcar la siguiente, conviértela en un [grupo](https://help.sketchup.com/en/sketchup/grouping-geometry) con **Editar > Crear grupo (Edit > Make Group)**, para que las partes no se peguen entre sí.
6. **Añade lo que no se ve de frente.** Copia las patas delanteras para hacer las traseras.
7. **Pon el mueble de pie.** Has calcado el frente tumbado, así que selecciónalo todo y gíralo 90° con la herramienta [Rotar (Rotate)](https://help.sketchup.com/es/sketchup/flipping-mirroring-rotating-and-arrays).

SketchUp también puede partir de una imagen en perspectiva con [Adaptar fotografía (Match Photo)](https://help.sketchup.com/es/sketchup/matching-photo-model-or-model-photo). Pide ángulos rectos, una vista a unos 45° desde una esquina, dos puntos de fuga y una imagen sin recortar. Un boceto a mano alzada rara vez cumple las cuatro cosas, así que calca mejor el dibujo de frente.

## ¿Cómo se pasa un plano 2D con medidas a un modelo 3D?

En CAD, donde escribes cada medida y el dibujo solo hace de fondo. Un dibujo con medidas es un plano técnico: mandan los números, no las líneas.

- **Fusion:** **Insertar > Lienzo (Insert > Canvas)** coloca la [imagen sobre un plano](https://help.autodesk.com/cloudhelp/ESP/Fusion-Model/files/SLD-INSERT-CANVAS.htm): te pide la imagen y un plano, así que elige el frontal. Después haz clic derecho sobre ella en la carpeta **Lienzos (Canvases)**, elige [**Calibrar (Calibrate)**](https://help.autodesk.com/cloudhelp/ESP/Fusion-Model/files/SLD-SCALE-CANVAS.htm), marca dos puntos y escribe la distancia entre ellos.
- **FreeCAD:** **Archivo > Importar (File > Import)** convierte la imagen en un [plano de imagen](https://wiki.freecad.org/Std_Import). Haz doble clic sobre él en el árbol, elige el plano frontal (XZ), pulsa **Calibrar (Calibrate)**, marca dos puntos y escribe la medida.

Calibra con la medida más larga que haya escrita en el dibujo, porque un pequeño desvío se nota menos en una distancia grande. Después comprueba otra. Si no coinciden, fíate del número escrito y no de la línea.

Luego construye encima con un boceto del programa, que no es tu papel, sino un contorno plano dibujado en pantalla (FreeCAD lo llama croquis). Créalo en el mismo plano, traza el contorno de una parte, escribe sus medidas reales y dale volumen con [**Extrusión (Extrude)**](https://help.autodesk.com/cloudhelp/ESP/Fusion-Model/files/SLD-EXTRUDE-SOLID.htm) en Fusion o con **Extruir (Pad)** en FreeCAD. Repite con cada parte.

Si no te dedicas a esto y tienes que entregarle el mueble a un taller, puede que acabes antes [contratando a un modelador 3D](/es/comparativas/modelador-3d-o-ia). Pídele un plano acotado además del modelo.

## ¿Cómo compruebas que el modelo coincide con el boceto?

Con las mismas dos comprobaciones que hiciste en papel y en el mismo orden.

1. **Cuenta.** Dale al modelo una vuelta completa y cuenta patas, cajones, puertas, baldas y huecos. Mejor aún, pídeselo a quien contó en papel.
2. **Compara la proporción.** Abre el GLB en un visor que muestre sus medidas, como nuestro [visor 3D](/es/visor-3d), y divide el ancho del frente entre el alto. El frente puede ser cualquiera de las dos medidas de la base, así que mira el modelo para saber cuál es.

En la mesa auxiliar, el dibujo daba 0,91. Supongamos que el modelo mide 52 cm de ancho y 55 cm de alto: sale 0,95, cerca de un 4 % más ancho que el dibujo.

Que ese 4 % importe depende del uso. Para enseñar una idea, pon el modelo al lado del dibujo y decide a ojo. Para un mueble que tiene que llenar un hueco en una pared, no te fíes de una proporción: usa CAD.

## ¿Qué suele fallar y cómo se arregla?

Empieza por el papel, que es lo más fácil de cambiar. Las filas sobre el dibujo son consejos nuestros, no resultados de pruebas; las dos últimas salen de cómo funcionan Blender y SketchUp.

| Qué ves                                               | Qué mirar primero                                            | Solución                                                                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Sobra o falta una pata                                | Una pata estaba tapada o tenía el contorno abierto           | Gira el mueble en el dibujo hasta que se vean todas las patas y cierra cada una                                            |
| Un hueco sale macizo                                  | Nada en el dibujo dice que está vacío                        | Dibuja lo que se ve a través, o indica el hueco en **Corregir las vistas**                                                 |
| El material no es el que querías                      | El dibujo solo tiene líneas                                  | Di el material y el color en **Corregir las vistas**                                                                       |
| Aparecen notas o flechas sobre el mueble              | Estaban en el dibujo                                         | Bórralas y vuelve a escanear                                                                                               |
| El mueble sale más ancho o más bajo que en tu dibujo  | La foto del papel se hizo en ángulo                          | Escanea el papel plano, corrige las esquinas y comprueba la proporción                                                     |
| Al subir la imagen, sale el aviso de que parece vacía | Las líneas son demasiado tenues                              | Repásalas con un rotulador oscuro o sube el contraste                                                                      |
| Salen dos muebles pegados                             | Había dos dibujos en la misma hoja                           | Recórtalos y sube uno cada vez                                                                                             |
| La trasera no es como la imaginabas                   | La vista de tres cuartos no la enseña                        | Corrige la vista trasera antes de crear el modelo                                                                          |
| En Blender, el dibujo desaparece al girar             | La imagen está configurada para verse solo en algunas vistas | En **Mostrar en (Show In)**, activa **Perspectiva (Perspective)** y desactiva **Sólo alineada al eje (Only Axis Aligned)** |
| En SketchUp, las líneas se ven borrosas               | La imagen pasaba de 1024 × 1024 píxeles y se ha reducido     | Recórtala alrededor del mueble y vuelve a importarla                                                                       |

## Preguntas frecuentes

### ¿Vale un boceto a lápiz o tiene que estar a tinta?

Para calcar, el lápiz vale, porque solo necesitas ver las líneas. Para la IA, te aconsejamos el contorno más nítido que puedas: repasa las líneas definitivas con un rotulador oscuro, borra el resto y sube el contraste. Si las líneas son muy tenues, es posible que se rechace la imagen por parecer vacía.

### ¿Puede la IA leer las medidas escritas en mi dibujo?

Te aconsejamos borrarlas antes de escanear, para que solo queden las líneas del mueble. En Easy Render escribes el ancho, el fondo o el alto en la pestaña Tamaño, y los archivos usan esa medida. Si todas tienen que ser exactas, trabaja en CAD y escríbelas ahí una a una, con el dibujo de fondo.

### ¿Puedo pasar un boceto a modelo 3D gratis?

Sí, si lo modelas tú: Blender y FreeCAD son gratis, y en los dos puedes poner tu dibujo de fondo. Con IA, en Easy Render la vista previa de nueve vistas es gratis, con una cuenta y sin tarjeta, hasta un límite diario. Corregir una vista o crear el archivo 3D cuesta créditos.

### ¿Qué archivo descargo para seguir editando?

Para Blender, BLEND, o GLB si quieres un archivo que abran también otros programas. Para SketchUp, GLB si tienes un plan Pro o Studio en el ordenador, desde la versión 2024; deja FBX y OBJ para los programas que los pidan. Guarda una copia sin tocar y edita otra.
