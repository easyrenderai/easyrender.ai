---

group: "low-poly-vs-high-poly"
topic: formats
title: "Low poly o high poly en un visor 3D de producto"
description: "¿Low poly o high poly para un modelo de producto? Deja en la malla lo que dibuja el contorno, lleva el resto a texturas y prueba las dos versiones."
date: 2026-12-16
updated: 2026-12-16
author: Jorge Rodríguez
authorType: person
keyword: "low poly vs high poly"
cta: "Parte de una foto del producto, revisa gratis los ángulos y prueba el GLB terminado a tamaño de galería y con el zoom al máximo."
---

Para un visor 3D de producto, usa una malla low poly que conserve geometría donde cambia el contorno: patas, asas, bordes y huecos. El relieve suave va a un mapa de normales y la veta, a la textura de color. Luego compara las dos versiones a tamaño de galería y con el zoom al máximo, en el móvil más lento que quieras cubrir.

![Ilustración de un recipiente con tapa de doce caras, con la mitad izquierda en terracota y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/low-poly-vs-high-poly/hero.webp "Ilustración, no un resultado de Easy Render: un recipiente facetado dibujado mitad con su acabado y mitad como los pocos polígonos grandes que lo forman.")

## ¿Qué diferencia hay entre low poly y high poly?

Un modelo 3D es una superficie hecha de polígonos planos, y un visor de producto los dibuja todos en cada fotograma. High poly son muchas caras pequeñas, como las que deja una escultura digital, un escaneo o una exportación de CAD. Low poly son menos caras, más grandes, elegidas para que la forma se siga leyendo.

Son términos relativos. Una silla de 20.000 triángulos es low poly al lado de un escaneo de dos millones y high poly al lado de un objeto de videojuego. Lo que cuenta es si la cifra encaja con la pantalla, el dispositivo y la distancia desde la que mira el comprador.

En la práctica, un producto suele tener las dos versiones. La high poly es el original que guardas y la low poly es el archivo que publicas. El detalle pasa de una a otra a través de las texturas, y por eso la decisión es menos drástica de lo que parece.

## ¿Cuántos triángulos aguanta un visor de producto?

No hay una cifra estándar, pero las plataformas que abren modelos de producto publican recomendaciones. Estas son las que encontramos en su propia documentación, revisada el 2 de diciembre de 2026.

| Destino                | Geometría                                                 | Texturas y archivo                          |
| ---------------------- | --------------------------------------------------------- | ------------------------------------------- |
| Scene Viewer de Google | 100.000 triángulos recomendados, de 30.000 a 50.000 ideal | 2048 × 2048 como máximo, 10 MB recomendados |
| AR Quick Look de Apple | 100.000 polígonos recomendados                            | Un juego de texturas de 2048 × 2048         |
| Medios 3D de Shopify   | No publica cifra de triángulos                            | GLB de unos 4 MB, 15 MB como máximo         |

Los [requisitos de archivo de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) dan ese rango de triángulos y los 10 MB; su validador da error por encima de 15 MB. Un ingeniero de Apple confirmó en los [foros para desarrolladores de Apple](https://developer.apple.com/forums/thread/693867) que la recomendación de 100.000 polígonos sigue vigente en AR Quick Look, pensada para que también los iPhone antiguos carguen bien el modelo.

La [guía de modelos 3D de Shopify](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) fija el peso del archivo, pero no el número de polígonos. Como geometría y texturas comparten ese peso, los triángulos que te puedes permitir allí dependen de lo que ocupen tus imágenes.

Nuestros dos modelos públicos de muestra quedan muy por debajo de lo que piden Google y Apple. La mesa de centro tiene 16.228 triángulos y la mesita de noche, 69.910, cada una con un solo material. Son piezas distintas, así que ninguna de las dos cifras es un objetivo para la tuya.

## ¿Qué detalle debe seguir siendo geometría?

Hazte primero una pregunta: ¿este detalle cambia el contorno desde algún ángulo al que llegue el comprador? Si lo cambia, se queda en la malla. Una textura puede imitar una superficie, pero no puede mover un borde contra el fondo.

![Diagrama de decisión: lo que cambia el contorno se queda como geometría; el relieve que recoge luz va a un mapa de normales; el dibujo plano se queda en la textura de color](diagram:geometry-or-texture "Dónde debe ir cada detalle. Primero el contorno, luego la luz, luego el color.")

El relieve que no toca el contorno, como una costura, una ranura tallada o un pespunte, va en un mapa de normales. La [especificación glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) lo define como una textura de normales en espacio tangente: el visor cambia cómo cae la luz sobre una cara plana sin añadir ni un triángulo.

El dibujo puro, como la veta del roble, una tela estampada o las vetas del mármol, no necesita ninguna de las dos cosas. Vive en la textura de color base, y su nitidez depende de los píxeles de esa textura, no de la malla.

Las piezas redondas son las primeras en delatar una malla low poly. Un borde circular se dibuja con tramos rectos, y los que necesita dependen del tamaño con el que aparece en pantalla.

![Tres contornos del mismo borde redondo dibujados con 8, 16 y 48 tramos rectos](diagram:silhouette-segments "El mismo borde con 8, 16 y 48 segmentos. Con 8 se ven las esquinas; a partir de 16 el contorno solo cambia al acercar el zoom.")

Gasta segmentos en lo que el comprador ve de perfil: el borde de un cuenco, la curva de un reposabrazos, un tablero redondo. La parte de abajo o el interior de un cajón que nunca se abre pueden perder casi todas sus caras.

## ¿Cómo reduces un modelo high poly paso a paso?

En Blender la reducción la hace el modificador **Decimate** (Diezmar, si tienes Blender en español). El [manual de Blender sobre Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) describe sus tres modos, y el modificador muestra cuántas caras quedan, que es la cifra que debes apuntar en cada versión.

1. **Guarda una copia.** No toques el archivo high poly. Cada reducción se hace sobre un duplicado.
2. **Empieza por Collapse.** Añade Decimate, elige Collapse y empieza con **Ratio** en 0,5, que conserva la mitad de las caras. Activa **Symmetry** si el producto es simétrico en un eje, para que los dos lados pierdan detalle por igual.
3. **Protege el contorno.** Mete los bordes de asas, cantos y extremos de las patas en un grupo de vértices, elígelo en el modificador y baja **Factor**. Esas zonas conservarán más triángulos.
4. **Usa Planar en los paneles planos.** El lateral de un mueble o un tablero se reducen mejor en modo Planar. Sube **Angle Limit** poco a poco y marca **Delimit** en Seam y UVs para que las costuras de la textura sobrevivan.
5. **Revisa y aplica.** Gira el resultado en Material Preview junto al original, aplica el modificador y exporta el GLB low poly.

El tercer modo, Un-Subdivide, solo sirve para mallas en cuadrícula regular, como un modelo subdividido que nadie ha tocado después. El manual avisa de que cualquier edición posterior a la subdivisión da resultados inesperados.

Sin Blender, la [función simplify de glTF Transform](https://gltf-transform.dev/modules/functions/functions/simplify) hace lo mismo sobre un GLB desde la línea de comandos. Busca una proporción objetivo y se detiene antes si supera un umbral de error, y su documentación recomienda soldar los vértices (weld) primero.

## ¿Cómo pasas el detalle de la versión high poly a las texturas?

Hornear (bake) copia lo que hace la superficie high poly con la luz en una imagen que la malla low poly puede llevar puesta. En Blender se hace desde el panel de horneado de Cycles, que explica el [manual de Blender sobre el horneado](https://docs.blender.org/manual/en/latest/render/cycles/baking.html).

1. **Despliega las UV de la malla low poly.** Hornear exige un mapa UV y un nodo Image Texture con una imagen vacía como destino.
2. **Selecciona los dos objetos.** Primero el high poly y por último el low poly, para que quede como activo.
3. **Hornea el pase de normales.** Pon **Bake Type** en Normal, **Normal Space** en Tangent y activa **Selected to Active**.
4. **Arregla los bordes con una jaula.** Si la superficie high poly atraviesa la low poly, activa **Cage** y sube **Cage Extrusion** hasta que desaparezcan los fallos en los cantos.

El espacio tangente es el que Blender usa por defecto y el que espera glTF, así que la imagen horneada entra directamente en el material exportado. Conéctala con un nodo Normal Map y marca la imagen como Non-Color, como se explica en [cómo exportar un GLB desde Blender](/es/guias/exportar-glb-blender).

## ¿Qué cambió al quitar la mitad de los triángulos a una mesa?

Importamos la mesa de comedor de Easy Render en Blender 5.2.3 y la exportamos dos veces con los mismos ajustes de GLB. La segunda copia llevaba Decimate en Collapse con Ratio 0,5, que la dejó en 5.944 triángulos frente a los 11.890 originales. El archivo solo pasó de 4.935.920 a 4.332.500 bytes, porque casi todo su peso es una textura de 3,7 MB.

![Vista lateral de la exportación de la mesa de comedor con 11.890 triángulos: tablero y faldón de madera oscura sobre cuatro patas cuadradas](/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp "Render en Blender 5.2.3 de la exportación de referencia, 11.890 triángulos, vista lateral.")
![La misma vista lateral tras reducir la malla a 5.944 triángulos, con el mismo contorno](/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp "La exportación reducida, 5.944 triángulos, con la misma cámara y la misma luz.")

De lado, cuesta distinguir los dos renders. El canto del tablero, el faldón, las patas cuadradas y la veta de la madera se mantienen, porque la veta va en la textura y las caras planas y rectas conservan su forma con muy pocos triángulos.

Ese resultado es propio de esta forma. Una silla con barrotes torneados finos tiene menos margen, porque cada barrote necesita su propio anillo de segmentos para seguir siendo redondo, y la misma proporción los aplanaría mucho antes de tocar el asiento.

En esta mesa, quitar la mitad de los triángulos apenas cambió la descarga, porque la textura es casi todo el archivo. Qué hacer con la textura está en [cómo comprimir un GLB](/es/guias/comprimir-glb).

## ¿Cómo decides entre las dos versiones?

Fija los objetivos antes de comparar y mide cada uno igual en los dos archivos. Tres objetivos cubren casi cualquier ficha de producto: que el contorno aguante, que el modelo abra rápido y que gire sin tirones.

| Objetivo             | Cómo medirlo                                                               | Quédate con el archivo ligero si…            |
| -------------------- | -------------------------------------------------------------------------- | -------------------------------------------- |
| El contorno aguanta  | Misma cámara a tamaño de galería y con el zoom al máximo, frontal y perfil | No se ve ninguna arista ni un hueco cerrado  |
| Abre rápido          | Tiempo hasta poder girar el modelo, en el móvil más lento que cubras       | Es claramente más rápido, no solo más ligero |
| Gira con fluidez     | Gíralo diez segundos y fíjate en si salta                                  | Los dos giran bien, o solo lo hace él        |
| La superficie se lee | Compara veta, costuras y etiquetas con el zoom al máximo                   | Normales y color llevan el detalle           |

Abre los dos archivos en el [visor 3D de Easy Render](/es/visor-3d), que muestra triángulos, materiales, texturas y peso bajo el modelo, y así apuntas cifras y aspecto en el mismo sitio. Después repite la prueba del contorno en el visor que usa tu tienda, con su propia luz, o en la plataforma donde lo publiques, comparadas en [alternativas a Sketchfab](/es/guias/alternativas-sketchfab).

Si ninguno gana con claridad, quédate con el más detallado y reduce solo las partes ocultas. Un poco más de geometría apenas se nota en un móvil actual; un borde facetado a la vista resta confianza en cada visita.

## ¿Qué falla al reducir una malla y cómo se arregla?

| Síntoma                                     | Causa probable                                                | Solución                                                        |
| ------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| Un borde redondo muestra esquinas           | Quedan pocos segmentos en una curva que se ve de perfil       | Sube Ratio o protege el borde con un grupo de vértices          |
| Las caras se ven planas y a bloques con luz | Faltan normales o quedaron planas tras la reducción           | Sombreado suave, exporta las normales y revisa en el visor      |
| Se cierra el hueco de un asa o una holgura  | Collapse fundió las aristas alrededor del hueco               | Baja la fuerza ahí con un grupo de vértices o reduce por partes |
| Las costuras de textura se rompen o estiran | El modo Planar disolvió las costuras UV                       | Marca Delimit en Seam y UVs y vuelve a reducir                  |
| El relieve horneado parece hundido          | Mapa de normales hecho con la otra convención del canal verde | Invierte el canal verde de la imagen de normales                |
| El archivo sigue pesando tras reducir       | Las texturas, no los triángulos, ocupan casi todo             | Reduce o convierte las texturas antes de quitar más geometría   |

La fila de las normales importa más de lo que parece. La especificación glTF dice que, si un archivo no trae normales, el visor debe calcular normales planas, así que un archivo exportado sin ellas se ve facetado tenga los triángulos que tenga.

Si quieres ver cómo se reparten los bytes entre imágenes y geometría en un archivo real, lo tienes en [GLB frente a glTF](/es/guias/glb-vs-gltf).

## ¿Dónde encaja un modelo hecho a partir de una foto?

Si aún no tienes modelo, el punto de partida puede ser una foto del producto en lugar de una escultura digital. Easy Render genera un GLB y un USDZ a partir de esa foto, con OBJ, FBX y BLEND como exportaciones adicionales, y revisas gratis una vista previa del producto desde todos los lados antes de gastar {{renderCredits}} créditos en el archivo 3D.

La vista previa solo pide una cuenta gratuita, sin tarjeta. Con el GLB ya generado se aplican las mismas pruebas: ábrelo en un visor, mira el contorno desde los ángulos que usan los compradores y pruébalo en el móvil, también en realidad aumentada, que va incluida.

[Cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara todas las vías, y en la [página de precios](/es/precios) tienes los paquetes de créditos.

## Preguntas frecuentes

### ¿Hay un límite estándar de polígonos para un modelo low poly?

No existe un estándar único. El Scene Viewer de Google recomienda como máximo 100.000 triángulos, con un rango ideal de 30.000 a 50.000, y la recomendación de Apple para AR Quick Look también ronda los 100.000 polígonos. Usa el límite más bajo de tus destinos y confírmalo en el móvil más lento que quieras cubrir.

### ¿Qué simplifico primero en un modelo high poly?

Empieza por las caras que nadie ve de perfil: la parte de abajo, la trasera de un mueble pegado a la pared, los paneles planos y los interiores ocultos. Usa Decimate en modo Planar en las zonas planas y Collapse en el resto, protegiendo bordes, asas y patas con un grupo de vértices. Revisa el contorno después de cada paso.

### ¿Un mapa de normales sustituye a la geometría en el contorno?

No, un mapa de normales solo cambia cómo cae la luz sobre la superficie, así que una costura o una ranura se leen como relieve. El borde del modelo contra el fondo sigue siendo exactamente el que dibuja la malla. Todo lo que cambia el contorno desde algún ángulo, como un asa o un canto, tiene que seguir siendo geometría.

### ¿Un modelo low poly se ve peor en realidad aumentada?

No, si el contorno aguanta a la distancia desde la que mira el comprador. En realidad aumentada la gente se acerca mucho, así que prueba la vista más cercana y no solo la miniatura. Mantén las texturas en un máximo de 2048 píxeles, lo que recomiendan Apple y Google, y conserva geometría en las partes que miran al comprador.
