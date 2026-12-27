---

group: "lidar-vs-photo"
topic: making
title: "LiDAR en el iPhone: qué modelos lo tienen y para qué sirve"
description: "Lista de iPhone y iPad con LiDAR, qué mide el sensor y cuándo conviene escanear un objeto en 3D con el móvil, hacer muchas fotos o usar una sola."
date: 2027-01-26
updated: 2027-01-26
author: Jorge Rodríguez
authorType: person
keyword: "lidar iphone"
cta: "¿Sin LiDAR, o con la pieza en otra parte? Sube la foto que ya tienes y mira sus nueve vistas antes de crear nada."
---

Los iPhone con LiDAR son los Pro y Pro Max, desde el iPhone 12 Pro hasta el iPhone 18 Pro Max. En el iPad, solo lo llevan algunos iPad Pro. Te sirve para escanear una habitación o una pieza grande y lisa que tengas delante; si solo tienes una imagen, parte de esa foto.

![Ilustración de un farol de jardín japonés de piedra, mitad en granito gris y mitad en arcilla gris con una malla blanca](/blog/illustrations/lidar-vs-photo/hero.webp "Ilustración, no un resultado de Easy Render: un farol de piedra para el jardín, mitad en granito y mitad en malla 3D.")

## ¿Qué iPhone y iPad tienen escáner LiDAR?

Consultamos las listas de Apple para [iPhone](https://support.apple.com/es-es/guide/iphone/aside/iphc07537a89/ios) y [iPad](https://support.apple.com/es-es/guide/ipad/aside/ipad8a95fdc0/ipados) el 26 de diciembre de 2026. Fíjate en la palabra Pro. Que sea nuevo o caro no basta: el iPhone Duo y el iPhone Air no llevan el sensor.

| Dispositivo                     | Con LiDAR                                                      | Sin LiDAR                                          |
| ------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| iPhone 18 y Duo                 | 18 Pro, 18 Pro Max                                             | iPhone Duo                                         |
| iPhone 17 y Air                 | 17 Pro, 17 Pro Max                                             | iPhone 17, 17e, iPhone Air                         |
| iPhone 12 a 16                  | El Pro y el Pro Max de cada año                                | Todos los demás: el normal, mini, Plus, SE y 16e   |
| iPhone 11 o anterior            | Ninguno                                                        | Todos, incluidos el 11 Pro y los SE más antiguos   |
| iPad Pro de 11 pulgadas o menos | 2.ª, 3.ª y 4.ª generación, M4, M5                              | 11 pulgadas de 1.ª generación, 10,5 y 9,7 pulgadas |
| iPad Pro más grande             | 12,9 pulgadas desde la 4.ª generación, 13 pulgadas con M4 o M5 | 12,9 pulgadas, de la 1.ª a la 3.ª generación       |
| Otros iPad                      | Ninguno                                                        | iPad Air, iPad mini, iPad                          |

**Para comprobar el que tienes en la mano:**

1. Abre **Ajustes**, toca **General** y después **Información**, y lee **Nombre de modelo**. Apple explica [dónde está](https://support.apple.com/es-es/guide/iphone/iph3dd5fc7e/ios).
2. Si pone Pro, búscalo en la tabla. Si solo ves un número, tócalo y busca el que salga en la [lista de modelos de iPhone](https://support.apple.com/es-es/108044) de Apple. En cada modelo con sensor, esa página indica que tiene «un escáner LiDAR». Para un iPad, usa la [lista de modelos de iPad](https://support.apple.com/es-es/108043), que también lo indica en cada uno que lo lleva.
3. Si tu modelo es posterior a esta guía, abre sus especificaciones en la web de Apple y lee el apartado **Sensores**. En la [página del iPhone 18 Pro](https://www.apple.com/es/iphone-18-pro/specs/) aparece ahí «Escáner LiDAR». Si en la del tuyo no sale, no tiene LiDAR.

## ¿Para qué sirve el LiDAR del iPhone?

Para medir distancias. La cámara lo usa para [enfocar más rápido con poca luz y para los retratos en modo Noche](https://www.apple.com/es/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/), y las apps, para medir, sacar el plano de una habitación o ayudar a construir el modelo 3D de un objeto.

**El LiDAR no ve el color.** Apple describe la [profundidad de la escena](https://developer.apple.com/documentation/arkit/arframe/scenedepth) como la distancia entre la cámara y lo que tiene delante, junto con lo fiable que es cada medida.

La veta de la madera o el tejido de un modelo escaneado salen de la cámara, que hace fotos normales mientras te mueves. El sensor emite su propia luz infrarroja, pero la cámara no puede, y por eso Apple pide [buena iluminación](https://developer.apple.com/videos/play/wwdc2023/10191/) para que los colores salgan bien.

## Scene depth, RoomPlan u Object Capture: ¿cuál necesitas?

Apple tiene cuatro funciones que la gente llama «LiDAR», y cada una te da algo distinto. No las vas a encontrar como botones en el móvil. Trabajan dentro de las apps, así que saber cómo se llaman te ayuda a elegir la app adecuada.

| Función                                            | En palabras sencillas                                | Qué obtienes                                                                                                                                                                             | Qué necesita                                                                                                               |
| -------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Scene depth (profundidad de la escena)             | ¿A qué distancia está cada cosa que veo?             | Distancias, no un modelo                                                                                                                                                                 | LiDAR                                                                                                                      |
| Scene reconstruction (reconstrucción de la escena) | ¿Qué forma tiene el espacio que me rodea?            | [Una malla de tu entorno](https://developer.apple.com/documentation/arkit/visualizing-and-interacting-with-a-reconstructed-scene): su forma en 3D, que se usa para la realidad aumentada | LiDAR                                                                                                                      |
| RoomPlan                                           | ¿Dónde están las paredes, las puertas y los muebles? | [Un plano 3D de la habitación](https://developer.apple.com/documentation/roomplan), con los muebles como simples cajas                                                                   | LiDAR                                                                                                                      |
| Object Capture (captura de objetos)                | ¿Cómo es este objeto en concreto?                    | Un modelo con color y textura                                                                                                                                                            | En el móvil, [un iPhone Pro desde el 12 o un iPad Pro desde 2021](https://developer.apple.com/videos/play/wwdc2023/10191/) |

**Para una habitación, busca RoomPlan. Para un mueble, busca Object Capture.** Ojo con una excepción: el iPad Pro de 2020 tiene LiDAR, pero Object Capture empieza en el modelo de 2021.

## ¿Qué app de escáner LiDAR usar en el iPhone?

**Para un solo objeto, Reality Composer.** Es de Apple, es gratis e incluye Object Capture. No la confundas con Reality Composer Pro, que es un programa para Mac.

Según su [página en el App Store](https://apps.apple.com/es/app/reality-composer/id1462358802), necesita iOS 17 o posterior. También se instala en móviles sin LiDAR, pero Object Capture necesita un iPhone Pro, del 12 Pro en adelante, o un iPad Pro desde 2021.

**Para una habitación, cualquier app que diga que usa RoomPlan.** Lee su descripción en el App Store antes de instalarla y busca tres cosas: la palabra RoomPlan o «escaneo de habitaciones», un iPhone con LiDAR entre los requisitos y un formato de exportación que puedas abrir. Si quieres comparar apps de escaneo, mira las [alternativas a Polycam](/es/comparativas/polycam).

Con cualquier otra app para objetos, fíjate en lo mismo: que ponga «Object Capture» y que exporte en USDZ o GLB, dos formatos de archivo 3D.

## ¿Escanear, hacer muchas fotos o usar una sola?

Responde a cuatro preguntas antes de coger el móvil.

1. ¿Tienes la pieza delante, con sitio para rodearla?
2. ¿Es grande y lisa, o pequeña y con mucho detalle?
3. ¿Tiene partes finas, brillantes o transparentes?
4. ¿Necesitas que la captura te dé las medidas?

![Cuatro casos: muchas fotos si hay veta, LiDAR para habitaciones y piezas lisas, y artista 3D o una foto para el resto](diagram:scan-photos-or-one-photo "Diagrama: busca tu pieza y lee el método que tiene debajo. Para una habitación necesitas un dispositivo con LiDAR.")

En esta tabla, «un Pro» es un iPhone Pro desde el 12 o un iPad Pro desde 2021.

| Tu caso                                                           | Qué elegiríamos                                  | Por qué                                                                                     | Qué te pide                                                               |
| ----------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Una habitación, para un plano o una distribución                  | Escanear con una app que use RoomPlan            | Está hecho para eso, y mide                                                                 | Ir habitación por habitación, con las luces encendidas                    |
| Una pieza grande y lisa que tienes delante                        | Escanear con Object Capture                      | La profundidad ayuda donde la cámara no encuentra detalles en los que fijarse               | Un iPhone Pro desde el 12 o un iPad Pro desde 2021, y sitio para rodearla |
| Necesitas que la captura te dé el tamaño                          | Escanear y comprobar con la cinta métrica        | El móvil mide la distancia; una foto, no                                                    | Una medida real con la que comparar                                       |
| Una pieza opaca, con veta o estampado                             | Escanearla si tienes un Pro; si no, muchas fotos | La veta o el estampado dan puntos en común entre las fotos, y vale cualquier cámara digital | Rodearla con el móvil, o muchas fotos solapadas y un programa             |
| Una pieza pequeña con mucho detalle                               | Muchas fotos                                     | En el estudio de 2021, el LiDAR fue menos preciso en superficies de menos de 10 cm          | Fotos de cerca y solapadas, y un programa                                 |
| Una pieza grande y lisa, y no tienes un Pro                       | Una foto                                         | Para encajar muchas fotos hace falta veta o estampado                                       | Revisar los lados que la foto no enseña y añadir una medida               |
| La pieza no está: foto del proveedor, ya vendida o en otra ciudad | Una foto                                         | No hay nada que escanear                                                                    | Revisar los lados que la foto no enseña                                   |
| Un catálogo que ya tiene buenas fotos                             | Una foto de cada pieza                           | No tienes que volver a colocar y capturar cada pieza                                        | Una revisión, pieza por pieza                                             |
| Cristal, espejo, metal pulido o partes muy finas                  | Un artista 3D, o una foto con revisión           | Apple aconseja no escanearlos                                                               | Comparar cada parte con la pieza real                                     |
| Una pieza que tiene que encajar en otra                           | Ninguno de los tres: dibujarla en CAD            | Necesita medidas exactas, no una captura                                                    | Alguien que trabaje en CAD                                                |

Si tienes la pieza delante, es grande y tienes un iPhone Pro, escanéala: así captas la trasera de verdad. Una sola foto es para cuando no puedes hacerlo, o cuando tienes muchas piezas y ya hay una foto de cada una.

Si vas a hacer muchas fotos, Apple pide que cada una [se solape al menos un 70 %](https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture) con la siguiente. Los programas que las convierten en un modelo están en nuestra [comparativa de software de fotogrametría](/es/comparativas/software-de-fotogrametria), y las demás formas de conseguir un modelo, en [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

## ¿Cómo se escanea un mueble en 3D con el iPhone?

Con Reality Composer y un iPhone Pro. No hemos encontrado ninguna página de Apple que explique esta app paso a paso. Los botones de los pasos 3, 4 y 7 salen de una [guía de laboratorio de la Universidad Rutgers](https://sites.rutgers.edu/landarch-labs/fabrication/models/), y los consejos de captura, de la [sesión de la propia Apple](https://developer.apple.com/videos/play/wwdc2023/10191/).

Apple actualizó la app por última vez en octubre de 2023, y nosotros no hemos hecho estos pasos en un móvil. Ponemos los botones en inglés, como salen en esa guía. La app también está en español, así que es posible que los veas con otro nombre: en ese caso, sigue las indicaciones de la pantalla.

1. **Prepara la pieza.** Sepárala de la pared hasta que puedas rodearla entera. Enciende una luz suave y uniforme. Si es de un solo color liso, ponla delante de algo estampado.
2. **Mide el alto con una cinta métrica** y apúntalo. Lo necesitarás al final.
3. **Abre Reality Composer y toca +.** Debajo de **3D Capture** (captura 3D), toca **Object Capture** (captura de objetos). Si no te sale la opción, comprueba que tienes un iPhone Pro desde el 12 o un iPad Pro desde 2021, y actualiza iOS y la app.
4. **Encuadra la pieza.** Ponla en el centro de la pantalla y ajusta la caja que la rodea hasta que quede entera dentro, patas incluidas. Después empieza la captura con el botón de la pantalla.
5. **Rodéala despacio.** El móvil hace las fotos solo. Un indicador circular te enseña qué lados llevas, así que sigue hasta que se complete.
6. **Da tres vueltas.** Si la pieza es rígida y tiene veta o un estampado que se vea bien, túmbala entre una vuelta y otra para capturar la parte de abajo. Si es blanda, lisa o simétrica, déjala como está y da las vueltas a tres alturas. Después de cada vuelta, la app debería dejarte seguir o terminar.
7. **Termina y guarda el modelo.** Acaba la captura y espera mientras el móvil construye el modelo. Ábrelo en el móvil, desde los archivos de Reality Composer, toca compartir y elige **3D Model Only** (solo el modelo 3D). Obtienes un archivo USDZ.

**¿No puedes rodearla entera?** Object Capture tiene también un [modo de área](https://developer.apple.com/videos/play/wwdc2024/10107/), que Apple añadió en 2024 para ese caso. No todas las apps lo ofrecen, así que búscalo en la descripción. Apple avisa de que las áreas de más de 1,8 m pueden perder detalle si no las procesa un Mac.

**¿Necesitas un GLB?** Es lo que te pedirá casi siempre una web o un móvil Android. La guía de Rutgers lo hace en Blender, que es gratis: **Archivo > Importar > Universal Scene Description** y después **Archivo > Exportar > glTF 2.0**, que guarda en GLB.

### Revisa el escaneo antes de usarlo

- **Alto:** compara el modelo con lo que mediste en el paso 2.
- **Recuento:** patas, cajones y brazos, frente a la pieza real.
- **Huecos:** mira debajo del asiento y entre los listones. Tienen que estar abiertos.
- **Trasera y parte de abajo:** dale la vuelta al modelo. Una zona vacía significa que la cámara nunca vio ese lado, así que da otra vuelta por ahí.

## ¿Qué precisión tiene el LiDAR del iPhone?

Alrededor de 1 cm en objetos con lados de más de 10 cm, según un [estudio de 2021 con el iPhone 12 Pro](https://pmc.ncbi.nlm.nih.gov/articles/PMC8593014/). Las superficies más pequeñas salieron menos precisas, y el límite para detectar un objeto estaba en torno a los 5 cm.

El estudio midió 14 cajas, no muebles, y ningún modelo posterior, así que comprueba una medida de tu escaneo con la cinta métrica.

El sensor mide puntos sueltos, y cuanto más te alejas, más separados quedan los puntos. El mismo estudio contó unos 7.225 puntos por metro cuadrado a 25 cm de distancia, y 150 cuando el móvil estaba a 250 cm.

Aplicamos esas dos densidades a un modelo 3D de una mesa auxiliar de 50 × 40 × 55 cm, con patas de 4 cm, vista de frente. Es una simulación con las cifras del iPhone 12 Pro, no un escaneo. A 25 cm la mesa no entra en un solo encuadre, así que esa columna suma varias posiciones.

| Simulación, cifras del iPhone 12 Pro      | A 25 cm   | A 250 cm |
| ----------------------------------------- | --------- | -------- |
| Separación entre puntos (cálculo nuestro) | 1,2 cm    | 8,2 cm   |
| Puntos en la mesa                         | 460 a 505 | 6 a 12   |
| Puntos en las dos patas delanteras        | 308 a 315 | 6 o 7    |

![El frente de una mesa auxiliar dibujado dos veces: lleno de puntos a 25 cm, y con 12 puntos y una pata vacía a 250 cm](/blog/figures/lidar-vs-photo/point-density.webp "Una simulación, no un escaneo: los puntos que caen en la mesa con las densidades medidas en un iPhone 12 Pro. El dibujo de 250 cm es un solo instante, sin mover el móvil; el de 25 cm necesita varios. A 250 cm, a la pata derecha no le llega ningún punto.")

A 250 cm, una de las dos patas delanteras se quedó sin ningún punto en las 16 posiciones que probamos. La separación entre puntos es el doble del ancho de la pata.

Esto no predice cómo quedará tu escaneo. En uno de verdad te mueves, se suman puntos desde muchas posiciones y se combinan con la cámara, y los modelos más nuevos pueden medir de otra forma. Lo que sí te dice es que te acerques a todo lo que sea fino.

## ¿Y si solo tienes una foto?

Entonces no se puede escanear, y es la IA la que propone los lados que la cámara no vio. Esa es la diferencia importante: un escaneo registra la trasera, y una foto te da una trasera que tienes que revisar.

Estos son los pasos en Easy Render, con una cuenta gratuita y sin tarjeta para la vista previa.

1. **Elige la foto.** Quédate con la que enseña la pieza entera desde una esquina, para que se vean el frente, un lateral y la parte de arriba. Te aconsejamos al menos 800 píxeles en el lado corto.
2. **Haz clic en [Subir una foto](/es#try)** y elige el archivo: JPEG, PNG, WebP o AVIF. La vista previa empieza sola. Hay un límite diario de vistas previas gratis, así que empieza por tu mejor foto.
3. **Crea tu cuenta gratuita** para ver el resultado.
4. **Mira las nueve vistas:** ocho alrededor de la pieza y una desde arriba. Empieza por la trasera y los lados que tu foto no enseña. Compáralos con otra foto, con la ficha del producto o con lo que te diga el proveedor.
5. **Cuenta** patas, cajones, tiradores y huecos.
6. **Corrige antes de crear el modelo.** **Corregir una vista** cambia el punto en el que haces clic. **Corregir las vistas** las redibuja todas, y en su cuadro de texto puedes indicar un material o una parte que falta. Las dos enseñan antes lo que cuestan.
7. **Haz clic en Crear modelo 3D.** Cuesta {{renderCredits}} créditos, y se devuelven si la generación falla. Los planes están en la [página de precios](/es/precios).

Una foto no lleva medidas, así que las añades tú. Abre la pestaña **Tamaño**, escribe el ancho, el fondo o el alto en centímetros y haz clic en **Guardar tamaño**. A partir de ahí, el GLB, el USDZ y la vista en realidad aumentada usan esa medida.

Elegir la foto es la mitad del trabajo. En [cómo generar un modelo 3D a partir de fotos](/es/guias/como-crear-un-modelo-3d-a-partir-de-fotos) tienes qué toma usar y qué revisar en cada lado.

## ¿Qué falla al escanear y cómo se arregla?

Las causas salen de las indicaciones de Apple y del estudio de 2021. Los arreglos son consejo nuestro.

| Qué ves                                  | Causa probable                                                                | Qué hacer                                                                                                                         |
| ---------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| La app no ofrece escanear con LiDAR      | Tu dispositivo no es un Pro, o la app necesita un iOS más reciente            | Mira **Nombre de modelo**, actualiza, o pasa a muchas fotos o a una sola                                                          |
| Faltan patas o salen rotas               | Son demasiado finas para los puntos que les llegaron                          | Da otra vuelta a la altura de las patas, lo más cerca que puedas con la pieza entera en pantalla; si siguen mal, cambia de método |
| Agujeros en un espejo, cristal o cromado | Las superficies brillantes y transparentes no se escanean bien                | Deja de escanear. Dar más vueltas no lo arregla                                                                                   |
| La captura se para todo el rato          | Te mueves demasiado rápido, o la pieza se salió del encuadre                  | Ve más despacio y mantén la pieza entera en pantalla                                                                              |
| La forma sale doblada o duplicada        | La pieza se movió o cambió de forma entre vueltas                             | Repite sin mover la pieza y, si es blanda, no la tumbes                                                                           |
| Un sofá liso sale con bultos             | En una superficie lisa, la cámara encuentra pocos detalles en los que fijarse | Usa Object Capture con LiDAR, luz suave y un fondo estampado                                                                      |
| Una habitación sale abierta o torcida    | Un espejo de cuerpo entero, cristal, un techo alto o superficies muy oscuras  | Tapa el espejo, enciende las luces y escanea las habitaciones de una en una                                                       |
| Te sale una caja en vez de tu mesa       | RoomPlan reconoce los muebles y los dibuja como cajas                         | Usa Object Capture o una foto para esa pieza                                                                                      |
| El alto no coincide con la cinta métrica | La app usó fotos sin profundidad, o la captura no es exacta                   | Escala el modelo al alto que mediste                                                                                              |

Para habitaciones, [Apple aconseja](https://developer.apple.com/videos/play/wwdc2022/10127/) un espacio de hasta unos 9 × 9 m, como mínimo la luz de un salón por la noche y escaneos de menos de cinco minutos.

## Preguntas frecuentes

### ¿El iPhone 16 o el 17 tienen LiDAR?

Solo las versiones Pro y Pro Max: 16 Pro, 16 Pro Max, 17 Pro y 17 Pro Max. En la lista de Apple no están el iPhone 16, 16 Plus, 16e, 17, 17e ni el iPhone Air, y tampoco el iPhone Duo. Con cualquiera de ellos puedes hacer un modelo 3D igualmente, a partir de muchas fotos o de una.

### ¿Cómo se usa el escáner LiDAR del iPhone?

Desde una app, porque el móvil no tiene un botón de LiDAR. Para un objeto, abre Reality Composer, la app gratuita de Apple, toca + y elige Object Capture; para una habitación, usa una app que diga que funciona con RoomPlan. Para medir algo rápido, abre Medidas, que ya viene en el móvil salvo que la hayas borrado.

### ¿Se puede escanear un objeto en 3D con el móvil sin LiDAR?

Sí: haz muchas fotos solapadas alrededor del objeto y procésalas en un programa de fotogrametría. Funciona mejor con piezas opacas que tengan algo de veta o estampado. Puede que después tengas que poner tú el tamaño, porque las fotos normales no guardan a qué distancia estaba el objeto.

### ¿Qué alcance tiene el LiDAR del iPhone?

Hasta 5 metros, según el estudio de 2021 con el iPhone 12 Pro. Es el máximo, no una buena distancia: los puntos se separan a medida que te alejas. Para su [app Medidas](https://support.apple.com/es-es/guide/iphone/iphd8ac2cfea/ios), Apple recomienda entre 0,5 y 3 metros. Con muebles, acércate todo lo que puedas mientras la pieza se vea entera en la pantalla.

### ¿El LiDAR puede escanear cristal o espejos?

No muy bien. Apple dice que los espejos de cuerpo entero y el cristal son difíciles para el sensor, y aconseja evitar lo reflectante o transparente en Object Capture. En una habitación, tapa el espejo antes de escanear. Para una mesa de cristal, busca un artista 3D o parte de una foto y compara cada parte con la mesa real.
