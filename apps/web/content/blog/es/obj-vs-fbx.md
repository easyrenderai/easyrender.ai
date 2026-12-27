---

group: "obj-vs-fbx"
topic: formats
title: "OBJ o FBX: qué lleva cada archivo y cuándo enviarlo"
description: "OBJ para una malla estática que abre cualquier programa 3D, FBX para esqueletos, animación y motores de juego. Ajustes, una prueba medida y la revisión."
date: 2026-12-12
updated: 2026-12-12
author: Jorge Rodríguez
authorType: person
keyword: "obj vs fbx"
cta: "¿Necesitas un modelo de producto para enviar en OBJ o FBX? Sube una foto y revisa gratis la vista previa antes de gastar créditos."
---

Envía OBJ cuando quien lo recibe necesita una malla estática con materiales sencillos que abra casi cualquier programa 3D. Envía FBX cuando la entrega lleva esqueleto, animación o una jerarquía de piezas, o cuando el destinatario trabaja con un motor de juego como Unity. En los dos casos, reabre la entrega desde una carpeta vacía antes de mandarla.

![Ilustración de un taburete de taller con un travesaño entre las patas, con la mitad izquierda pintada en azul claro y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/obj-vs-fbx/hero.webp "Ilustración, no un resultado de Easy Render: un taburete dibujado mitad con su pintura y mitad como la malla que llevan los dos formatos.")

## ¿Qué lleva cada formato?

El OBJ es una lista en texto plano de vértices y caras, con los materiales en un archivo MTL aparte. El [manual de OBJ de Blender](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html) lo describe como un formato de texto muy extendido con soporte básico de geometría y materiales, y enumera lo que deja fuera: esqueletos, luces, cámaras, vacíos, jerarquías y transformaciones.

El FBX es un formato binario de escena. La [página del manual de Blender sobre FBX](https://docs.blender.org/manual/en/5.2/files/import_export/fbx_legacy.html) dice que se usa mucho para pasar datos 3D entre programas, sobre todo personajes animados y escenas complejas, y cita Maya, 3ds Max, Cinema 4D, Unity y Unreal Engine entre los que lo leen.

| Lo que tienes que enviar               | OBJ                                             | FBX                                             |
| -------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| Malla, UV y normales                   | Sí                                              | Sí                                              |
| Materiales                             | En un archivo de texto MTL aparte               | Dentro del archivo, convertidos desde los nodos |
| Imágenes de textura                    | Archivos sueltos a los que apunta el MTL        | Sueltas o incrustadas en el FBX                 |
| Objetos padre e hijo, transformaciones | No                                              | Sí                                              |
| Esqueleto y animación                  | No; Blender puede escribir un OBJ por fotograma | Sí, incluida la animación horneada              |
| Qué puedes leer sin un programa 3D     | Todo: es texto                                  | Poco: Blender lo escribe en binario             |

![Una entrega en OBJ en tres partes, la geometría en texto, el archivo de materiales MTL y una carpeta de imágenes sueltas que tiene que ir a su lado, junto a una entrega en FBX como un único archivo binario con las imágenes dentro, que lleva malla, materiales, jerarquía, esqueleto y animación](diagram:obj-fbx-packages "Lo que desempaqueta quien lo recibe. Un OBJ son tres cosas que solo funcionan juntas; un FBX puede viajar en un solo archivo.")

## ¿Cuál deberías enviar?

Pregunta qué va a hacer con el modelo quien lo recibe y elige entre estos casos.

- **Un producto estático para un render o una escena 3D:** valen los dos. El OBJ es la opción segura si no sabes qué programa usará, porque casi todos lo importan. Si la escena es de SketchUp, envía el GLB: [cómo importar un GLB en SketchUp](/es/guias/importar-muebles-3d-en-sketchup) explica qué ediciones lo leen.
- **Un motor de juego:** FBX. El [manual de Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) lee los dos, pero explica que Unity usa FBX en su cadena interna de importación y lo considera la buena práctica.
- **Cualquier cosa con esqueleto o animación:** FBX, porque el OBJ no tiene ni esqueleto ni curvas de animación.
- **Una ficha de producto, una tienda o la RA:** ninguno de los dos. Envía un GLB, con un USDZ para el iPhone, como explica [GLB o USDZ](/es/guias/glb-vs-usdz).

Nuestro veredicto para muebles y decoración: OBJ para el interiorista o el infografista que te lo pide, FBX para motores y para todo lo que se mueve, y GLB para todo lo que ve el cliente.

## ¿Qué medimos con el mismo modelo?

Convertimos una mesita de noche de Easy Render, un GLB de 1.302.804 bytes, con el script de conversión que genera las descargas OBJ y FBX de Easy Render, ejecutado en local con Blender 5.2.3 LTS. Después movimos cada descarga a su propia carpeta vacía y la reabrimos en una escena nueva de Blender.

| Entrega        | Archivos que recibes                                 | Peso                                     | Al reabrirla                                |
| -------------- | ---------------------------------------------------- | ---------------------------------------- | ------------------------------------------- |
| OBJ, en un zip | `model.obj`, `model.mtl`, `textures/` con 2 imágenes | OBJ de 7.638.332 bytes; zip de 2.199.637 | 69.910 triángulos, mapa de color de 1024 px |
| FBX            | `model.fbx` con las imágenes dentro                  | 2.850.204 bytes                          | 69.910 triángulos, mapa de color de 1024 px |

El OBJ en texto es el archivo suelto más grande, casi el triple que el FBX, pero se comprime bien: el zip con todas las texturas pesó menos que el FBX. Mide el paquete completo que descarga el destinatario, no solo el archivo principal.

![Dos renders en Blender de la misma mesita de noche de madera oscura con dos cajones, con la misma cámara y luz, reabierta desde la entrega en OBJ a la izquierda y desde la entrega en FBX a la derecha](/blog/figures/obj-vs-fbx/reopen-pair.webp "Renders de las dos entregas reabiertas de una mesita de Easy Render. Izquierda: OBJ con su MTL y la carpeta de texturas. Derecha: FBX con las imágenes incrustadas. Mismos triángulos, mismo mapa de color.")

La orientación llegó de dos maneras distintas. El importador de OBJ puso la mesita en pie añadiendo un giro de 90 grados al objeto, mientras que el FBX llegó con el giro ya aplicado a la malla. Las dos se veían igual, pero un script que lea la rotación del objeto encontraría dos valores diferentes.

## ¿Cómo exportas un OBJ para que lleguen las texturas?

La mayoría de las entregas en OBJ que fallan han perdido el vínculo entre el MTL y las imágenes. La [especificación de MTL](https://paulbourke.net/dataformats/mtl/) define `map_Kd` como la línea que une una textura de color al material, y sin ella quien lo recibe ve un modelo gris o blanco. Los menús se citan con su nombre en la interfaz de Blender en inglés.

1. **Desempaqueta antes las imágenes.** Un modelo importado de un GLB guarda las texturas en la memoria de Blender. Usa **File → External Data → Unpack Resources** para que cada imagen sea un archivo real al que pueda apuntar el MTL.
2. **Exporta con materiales.** En **File → Export → Wavefront (.obj)**, deja marcado **Materials**. **PBR Extensions** añade al MTL los valores de rugosidad y metalizado.
3. **Pon Path Mode en Copy.** Según el manual, Copy copia cada imagen al exportar y la referencia con una ruta relativa, así que la carpeta funciona en cualquier ordenador.
4. **Ajusta los ejes del destinatario.** Blender usa Z hacia arriba; para un programa con Y hacia arriba, el manual indica **-Z Forward** y **Y Up**.
5. **Lee el MTL.** Ábrelo con un editor de texto y busca una línea `map_Kd` con una ruta relativa, como `textures/roble.jpg`.
6. **Comprime la carpeta** en un zip con el OBJ, el MTL y las imágenes, sin cambiar su estructura.

La primera vez, calcula unos diez minutos. Después es un ajuste guardado y un vistazo al MTL.

## ¿Cómo envías un FBX que se abra igual en otro programa?

1. **Pon Path Mode en Copy y activa Embed Textures** (el interruptor de al lado), para que las imágenes viajen dentro del archivo.
2. **Elige los ejes** del destinatario, igual que con el OBJ, y acuerda con él la unidad antes de exportar.
3. **Incluye solo lo que se entrega.** Activa **Selected Objects** y quita cámaras y luces si nadie las ha pedido.
4. **Si hay animación, deja Bake Animation activado** y revisa el primer y el último fotograma de un clip en el programa de destino.
5. **Sombreado suave:** el manual indica que **Normals Only** suele ser lo más preciso cuando el importador admite normales personalizadas.

## ¿Cómo revisas la entrega antes de mandarla?

El objetivo es que el destinatario abra el archivo una vez y siga trabajando. Lo mides con cuatro datos que comparas antes y después: triángulos, número de texturas, tamaño del mapa de color y si el modelo está de pie.

1. Copia la entrega en una carpeta vacía, o descomprímela allí, para que ningún archivo de tu disco disimule uno que falte.
2. Ábrela en una escena nueva del programa de destino, o en Blender si no lo tienes.
3. Compara triángulos y texturas con el original, comprueba que el modelo está de pie y mira al frente, y acerca la vista a un detalle que conozcas.
4. Para un vistazo rápido sin instalar nada, el [visor 3D gratuito de Easy Render](/es/visor-3d) abre archivos OBJ y FBX en el navegador.

El [manual de Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) recomienda la misma costumbre: volver a importar en tu programa 3D los FBX u OBJ exportados para comprobar que todo salió bien.

## ¿Qué suele fallar y cómo lo arreglas?

| Síntoma                                           | Causa probable                                      | Solución                                                                                  |
| ------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| El OBJ se abre gris o blanco                      | Falta el MTL o no tiene línea `map_Kd`              | Envía el MTL y las imágenes, y exporta con Path Mode en Copy                              |
| El MTL no tiene ninguna línea de textura          | Las imágenes estaban empaquetadas en la escena      | Desempaqueta los recursos a archivos y vuelve a exportar                                  |
| El modelo sale tumbado                            | El eje vertical no coincide entre los dos programas | Exporta con -Z Forward e Y Up para un programa con Y hacia arriba                         |
| El modelo sale 100 veces más grande o más pequeño | Centímetros en un lado, metros en el otro           | Acuerda la unidad con el destinatario y ajusta el factor de escala al exportar o importar |
| Ha desaparecido el esqueleto o la animación       | Se envió en OBJ                                     | Envía FBX con Bake Animation activado                                                     |
| El FBX llega sin texturas                         | Path Mode en Auto y las imágenes sin incrustar      | Pon Path Mode en Copy y activa Embed Textures                                             |
| Sombreado duro, con facetas                       | No se exportaron las normales ni el suavizado       | Exporta las normales; en FBX, prueba Smoothing en Normals Only                            |

Corrige una causa en cada exportación y vuelve a revisar en la carpeta vacía. Con dos cambios a la vez no sabrás cuál ha funcionado. Si el archivo te ha llegado ya hecho, mira [cómo abrir un OBJ y recuperar su color](/es/guias/archivo-obj).

## ¿Dónde encaja Easy Render?

Easy Render crea un modelo de producto a partir de una foto y lo entrega en GLB y USDZ, con OBJ, FBX y BLEND como descargas extra. El OBJ llega en un zip con el OBJ, el MTL y una carpeta de texturas, y el FBX lleva las imágenes dentro.

Si cambias el color en el editor de materiales, ese cambio se escribe en la textura de los dos, así que el destinatario ve el acabado que elegiste.

Si aún necesitas el modelo, [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara las rutas. Para el resto de formatos, lee [formatos de archivo 3D](/es/guias/formatos-de-archivo-3d), y [cómo exportar un GLB desde Blender](/es/guias/exportar-glb-blender) cubre la parte web de la misma entrega. El [convertidor 3D gratuito de Easy Render](/es/convertidor-3d) escribe un OBJ a partir de un GLB en tu navegador.

## Preguntas frecuentes

### ¿El FBX pesa siempre menos que el OBJ?

No: en nuestra prueba el FBX pesó 2,85 MB y el OBJ en texto 7,64 MB, pero el paquete OBJ comprimido con sus texturas se quedó en 2,20 MB. El peso depende de la malla, las texturas y las opciones de exportación. Compara el paquete completo que descarga el destinatario, con todas las imágenes.

### ¿Un OBJ puede llevar animación?

No como esqueleto ni como curvas de animación. Blender puede exportar un OBJ numerado por cada fotograma de un rango, lo que da al destinatario una secuencia de mallas estáticas y muchos archivos. Para un personaje, una pieza que se mueve o cualquier cosa con esqueleto, envía FBX, o GLB si la animación tiene que verse en la web.

### ¿Qué formato envío a Unity?

FBX. Unity lee OBJ y FBX, pero su manual dice que FBX es su cadena interna de importación y lo recomienda siempre que se pueda. Exporta con Path Mode en Copy y Embed Textures activado, acuerda con el destinatario los ejes y la unidad, y vuelve a importar el archivo una vez para revisarlo antes de entregarlo.

### ¿Uso OBJ o FBX en mi tienda online?

Ninguno de los dos. Los visores de las tiendas y la RA en Android leen GLB, y la RA del iPhone lee USDZ. Guarda OBJ y FBX para las entregas a interioristas, infografistas y estudios de videojuegos, y dale a la tienda un GLB hecho desde el mismo origen, para que todas las versiones muestren el mismo producto.
