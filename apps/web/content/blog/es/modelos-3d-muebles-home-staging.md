---

group: "3d-furniture-models-home-staging"
topic: making
title: "Modelos 3D de muebles para home staging: cómo colocarlos"
description: "Lleva modelos 3D de muebles a una escena de home staging: orienta y mide cada pieza, apóyala en el suelo, iguala la luz y revísala desde la cámara final."
date: 2026-12-08
updated: 2026-12-08
author: Jorge Rodríguez
authorType: person
keyword: "modelos 3d de muebles para home staging"
cta: "¿Vas a ambientar con el sofá del cliente o una lámpara de catálogo? Sube su foto y revisa gratis los ángulos antes de generar el modelo."
---

Para usar modelos 3D de muebles en home staging, abre cada pieza en tu programa de escenas y mira hacia dónde apunta. Pon su origen en el suelo, escálala a las medidas de la ficha técnica y apóyala en el plano del suelo. Iguala la luz de la estancia y revísala desde la cámara final y desde un segundo ángulo.

![Ilustración de una consola estrecha, con la mitad izquierda de tablero beis y patas oscuras y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/3d-furniture-models-home-staging/hero.webp "Ilustración, no un resultado de Easy Render: una consola dibujada mitad acabada y mitad como malla desnuda, el objeto que se coloca en una escena de una estancia.")

## ¿Por qué ambientar una vivienda con modelos 3D de muebles?

El home staging ayuda al comprador a entender una estancia. En el [informe de 2025 sobre home staging de la National Association of Realtors](https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market), la asociación de agentes inmobiliarios de Estados Unidos, el 83 % de los agentes que representan a compradores dijo que el staging facilitaba que el comprador se imaginara viviendo allí. La encuesta reunió 1.266 respuestas válidas en febrero de 2025.

El mismo informe ordena las estancias que esos agentes consideran más importantes: el salón (37 %), el dormitorio principal (34 %) y la cocina (23 %). Si ambientas escenas con modelos 3D, son las estancias para las que conviene montar primero una biblioteca de muebles.

Los modelos compensan cuando ambientas la misma estancia en varios estilos, cuando el piso está vacío o en obra, o cuando el cliente quiere ver sus propios muebles en la casa nueva. Con una biblioteca bien preparada, la segunda y la tercera versión de un salón son un cambio de piezas, no una escena nueva.

## ¿Qué archivo abre tu programa de escenas?

Las escenas de home staging suelen montarse en Blender o en SketchUp. Los muebles suelen llegar en GLB, la versión binaria de glTF, que guarda la malla, los materiales y las texturas en un solo archivo.

| Programa                           | Archivo que importas                   | Dónde                                                     |
| ---------------------------------- | -------------------------------------- | --------------------------------------------------------- |
| Blender                            | GLB                                    | Archivo → Importar → glTF 2.0                             |
| SketchUp Pro o Studio, escritorio  | GLB                                    | Archivo → Importar, con el tipo de archivo GLB            |
| SketchUp para web, con suscripción | DAE (COLLADA), comprimido con texturas | El panel de importación; glTF no está en su lista         |
| Un programa que pide OBJ           | OBJ con su MTL y sus texturas          | Convierte antes el GLB e importa los tres archivos juntos |

La ayuda de SketchUp documenta la [importación de GLB en escritorio](https://help.sketchup.com/es/sketchup/working-gltf-files) y la [lista de importación de SketchUp para web](https://help.sketchup.com/es/sketchup-web/file-management).

Para un programa que solo lee OBJ, el [convertidor 3D de Easy Render](/es/convertidor-3d) pasa un GLB a OBJ con su archivo de materiales y sus texturas de color en el navegador, sin subirlo. La ruta completa de SketchUp está en [cómo importar un mueble 3D en SketchUp](/es/guias/importar-muebles-3d-en-sketchup).

## ¿Cómo preparas un mueble antes de colocarlo?

Prepara cada pieza una vez, en su propio archivo, y guarda el resultado como la versión con la que ambientas. Los pasos usan Blender 5.2, donde los hemos probado, pero las comprobaciones sirven en cualquier programa. Si prefieres pedírselo a Claude, la guía de [Blender MCP](/es/guias/blender-mcp-flujo-producto) explica cómo importar el GLB en una copia de la escena y colocarlo.

1. **Revisa las unidades.** En Propiedades → Escena → Unidades, deja el sistema en Métrico y la escala de unidades en 1. La [especificación de glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define todas las distancias en metros, así que con escala 1 las cifras que escribes son las reales. El [manual de Blender](https://docs.blender.org/manual/es/5.2/scene_layout/scene/properties.html) aclara que la escala de unidades solo cambia cómo se muestran los valores.
2. **Importa y comprueba el frente.** La especificación de glTF dice que el frente de un modelo mira hacia +Z, y el importador de Blender lo deja de pie, con la altura en su eje Z. Pulsa el 1 del teclado numérico para la vista frontal: tienes que ver el frente del sofá, no su lateral. Si no, gíralo sobre Z y aplica la rotación con Ctrl+A.
3. **Pon el origen en el suelo.** Mueve la pieza para que su punto más bajo quede en Z = 0, lleva el cursor 3D al origen del mundo y usa Objeto → Definir origen → [Origen al cursor 3D](https://docs.blender.org/manual/es/5.2/scene_layout/object/origin.html). A partir de ahí, una posición cero significa «apoyado en el suelo».
4. **Dale las medidas de la ficha técnica.** Abre el panel N, lee el ancho en Elemento → Dimensiones y escala de forma uniforme por el ancho medido dividido entre ese valor. La escala uniforme conserva las proporciones del modelo; después aplica la escala con Ctrl+A.
5. **Ponle nombre y márcalo como recurso.** Renombra el objeto con el producto y el acabado, haz clic derecho y elige Marcar como recurso (_Mark as Asset_). El [Explorador de recursos](https://docs.blender.org/manual/es/5.2/editors/asset_browser.html) te deja arrastrarlo después a cualquier escena, como una copia anexada.

Las medidas salen de la ficha del fabricante o de tu metro, nunca de calcular a ojo en el visor. Si escribes 210 cm para un sofá que mide 196 cm, el salón que enseñas tiene un sofá que no existe.

Si el mueble es un GLB de Easy Render descargado después de añadir su ancho, fondo o alto en la pestaña Tamaño, llega ya a ese tamaño. Entonces el paso 4 no pide escalar: solo comprobar el ancho en Dimensiones.

## ¿Cómo colocas la pieza para que parezca real?

Casi todo lo que hace que un mueble parezca pegado encima ocurre donde toca el suelo. Una pieza que flota unos centímetros proyecta una sombra que empieza lejos de sus patas, y el ojo nota ese hueco antes que la tela.

![Dos renders en Blender de la misma mesa auxiliar redonda de madera sobre un suelo gris con una luz solar: a la izquierda flota un poco y la sombra empieza lejos de las patas, a la derecha las patas se apoyan en el suelo y tocan su sombra](/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp "Dos renders en Cycles del GLB de la mesa auxiliar de Easy Render en Blender 5.2.3, con la misma cámara y luz. Izquierda: una copia elevada 6 cm, con la sombra separada de las patas. Derecha: el punto más bajo en cero y la sombra unida a las patas donde tocan el suelo.")

Esa comparación la hemos renderizado nosotros: la misma mesa auxiliar de Easy Render, una luz solar, Cycles a 256 muestras, una vez elevada 6 cm y otra apoyada en el suelo. La diferencia está donde las patas tocan el suelo y en ningún otro sitio.

![Seis pasos de colocación en orden: orientar, fijar el origen, medidas de la ficha técnica, colocar en la estancia, igualar la luz y revisar desde las cámaras, cada uno con la comprobación que lo cierra](diagram:staging-placement-flow "Esquema: el orden en que colocamos un mueble 3D en una escena. Cada paso termina con una comprobación, así que un error se detecta donde empieza.")

1. **Apóyala en el plano del suelo.** Con el origen en el suelo, pon la Z de la posición a la altura del suelo. Comprueba desde una vista lateral que ninguna pata se hunde.
2. **Sepárala de las paredes y de otros muebles.** Pasa a la vista superior y revisa el hueco con el rodapié, el radiador y la pieza de al lado. Un mueble real casi nunca está pegado a la pared.
3. **Iguala la luz.** Coloca la luz principal donde está la ventana o la lámpara y ajusta su suavidad: un ángulo solar pequeño da sombras nítidas y una ventana con el cielo cubierto, sombras suaves.
4. **Compón sobre una foto si la estancia es real.** En Cycles, un plano de suelo marcado como [captor de sombras](https://docs.blender.org/manual/es/5.2/render/cycles/object_settings/object_data.html) solo recibe sombras, así que la pieza puede ir sobre una foto de la estancia vacía con su propia sombra.
5. **Revisa desde la cámara final y una más.** Un sofá que queda bien desde el ángulo del anuncio puede tapar el paso de una puerta vista desde el pasillo.

## ¿Qué falla al ambientar con muebles 3D?

| Síntoma                                           | Causa                                                    | Solución                                                                   |
| ------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------- |
| La pieza parece flotar                            | Origen fuera del suelo, o una pequeña elevación olvidada | Lleva el origen a la base, pon Z a la altura del suelo y mira de lado      |
| El sofá parece demasiado grande                   | Escalado a ojo, o en un solo eje                         | Vuelve a escalar de forma uniforme al ancho de la ficha y aplica la escala |
| Mira hacia la pared                               | No se comprobó el frente al importar                     | Gíralo sobre Z en la vista frontal y aplica la rotación                    |
| Las sombras van hacia el lado contrario           | La luz principal no está donde la ventana                | Lleva la luz principal al lado de la ventana                               |
| La madera parece de plástico                      | Una luz demasiado dura para el material                  | Suaviza primero la luz; revisa el material en un estudio neutro            |
| Una pata desaparece dentro de la alfombra         | La alfombra es más gruesa que el plano del suelo         | Eleva la pieza el grosor de la alfombra, solo donde se apoya en ella       |
| El segundo render enseña un choque con una puerta | La colocación se revisó desde una sola cámara            | Revisa cada pieza en la vista superior antes de renderizar                 |

Corrige las tres primeras en el archivo del mueble, no en la escena. Un recurso corregido queda corregido en todas las estancias donde lo uses.

## ¿Cómo sabes si el home staging funciona?

Ponte objetivos que puedas comprobar antes de enseñar nada al cliente. Cada pieza tiene que apoyar en el suelo en la vista lateral, quedar dentro de la estancia en la vista superior y coincidir con la ficha técnica dentro de tu margen, por ejemplo un centímetro por medida.

En la parte de negocio, cuenta las rondas de cambios por estancia y el tiempo que tardas en entregar un segundo estilo del mismo salón. Una biblioteca de recursos preparados debería reducir las dos cosas, porque cambiar de estilo pasa a ser cambiar piezas ya orientadas, medidas y apoyadas.

## ¿Dónde encaja un modelo hecho desde una foto?

A menudo solo hay una foto: el sillón del cliente, un aparador vintage, una lámpara del catálogo de un proveedor. Easy Render convierte una foto de producto en un GLB y un USDZ, con OBJ, FBX y BLEND como exportaciones adicionales, y los archivos pasan por los mismos pasos de preparación que cualquier modelo de biblioteca.

Revisas una hoja de ángulos gratis, con una cuenta gratuita, sin tarjeta, y solo gastas {{renderCredits}} créditos cuando generas el modelo. Cómo tiene que ser la foto está en [cómo crear un modelo 3D de un mueble desde una foto](/es/guias/modelo-3d-mueble-desde-foto), y el resto de caminos, de la fotogrametría a un artista 3D, se comparan en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

Si tienes delante la pieza del cliente y un iPhone Pro a mano, un escaneo recoge la trasera real en vez de deducirla. Mira [cuándo escanear con LiDAR y cuándo basta una foto](/es/guias/lidar-iphone-o-foto).

Si editas la pieza en Blender y tienes que enviarla en GLB, [cómo exportar un GLB desde Blender con texturas](/es/guias/exportar-glb-blender) explica los ajustes de exportación.

## Preguntas frecuentes

### ¿Puedo usar muebles de una biblioteca online para ambientar?

Sí, si la licencia cubre renders comerciales y el modelo tiene detalle suficiente para la distancia de tu cámara. Ábrelo primero solo y comprueba su frente, su origen y sus medidas con la ficha del fabricante. Los modelos de biblioteca vienen de muchos autores, así que cuenta con preparar cada uno antes de añadirlo a la tuya.

### ¿Necesito medidas exactas de todas las piezas?

De las piezas que definen cómo se lee una estancia, sí: sofás, camas, mesas de comedor y armarios. Sácalas de la ficha técnica o con un metro y escala el modelo de forma uniforme al ancho. Los accesorios pequeños, como jarrones o cojines, solo tienen que resultar creíbles junto a las piezas medidas.

### ¿Cómo enseño al cliente dos estilos del mismo salón?

Deja la estancia, las cámaras y las luces en un solo archivo y los muebles de cada estilo en su propia colección. Cambia de colección y renderiza desde las mismas cámaras, para que lo único que cambie entre las dos imágenes sean los muebles y no la luz ni el encuadre.

### ¿Renderizo en Cycles o en EEVEE?

Usa EEVEE mientras colocas muebles y ajustas la cámara, porque responde rápido. Renderiza las imágenes finales en Cycles cuando importan las sombras de contacto y la luz que rebota en el suelo, que con muebles es casi siempre. Compara un fotograma en los dos antes de lanzar todas las estancias.
