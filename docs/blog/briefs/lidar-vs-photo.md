# lidar-vs-photo

## Intent and goals

- Fecha: sin asignar (la decide Jorge)
- Tema: making
- Título EN propuesto: `LiDAR scanner on iPhone vs one photo: which to use`
- Descripción EN propuesta: `See which iPhones and iPads have LiDAR, what it captures well, and when to scan, take many photos or use one photo for a 3D model.`

| Idioma     | Palabra clave                                                               | Volumen/KD                    | Slug                            |
| ---------- | --------------------------------------------------------------------------- | ----------------------------- | ------------------------------- |
| en         | lidar scanner iphone (secundarias: lidar iphone 1000/7, iphone lidar 700/3) | US 1300/2                     | `lidar-scanner-iphone-vs-photo` |
| es         | lidar iphone (secundaria: escaner 3d movil 100/0)                           | ES 150/0                      | `lidar-iphone-o-foto`           |
| de         | lidar iphone (secundarias: 3d scan mit handy 250/0, 3d scan iphone 200/0)   | DE 250/0                      | `lidar-iphone-oder-foto`        |
| fr         | lidar iphone (secundaria: scanner un objet en 3d 150/0)                     | FR 700/0                      | `lidar-iphone-ou-photo`         |
| it         | lidar iphone (secundaria: scansione 3d oggetti 100/0)                       | IT 300/0                      | `lidar-iphone-o-foto`           |
| pt (pt-PT) | lidar iphone                                                                | sin dato en pt-PT (BR: 150/0) | `lidar-iphone-ou-fotografia`    |

**Intención.** Mixta: saber si mi iPhone tiene LiDAR y decidir si sirve para lo que quiero pasar a 3D. La guía contesta lo primero en el primer párrafo y dedica el resto a la decisión.

**Frontera.** `how-to-make-a-3d-model` (método 3) ya explica cómo pasear el móvil alrededor de un sofá. `/compare/polycam` compara aplicaciones y `/compare/photogrammetry-software`, programas y sus precios. Aquí no se repite nada de eso: solo modelos con sensor, qué hace cada función de Apple y la elección entre escanear, hacer varias fotos o una.

**Objetivos del lector**

1. Saber si su aparato tiene LiDAR. Se mide: encuentra su modelo en la lista o ve el sensor en las especificaciones de Apple.
2. Elegir método antes de capturar. Se mide: responde a cuatro preguntas (¿tengo la pieza delante?, ¿qué tamaño tiene?, ¿tiene partes finas o brillantes?, ¿necesito medidas?).
3. Comprobar el resultado. Se mide: alto del modelo frente a la cinta métrica, número de patas y huecos.

## Methods

**1. Mirar si el aparato tiene LiDAR** (listas de Apple, leídas el 24-dic-2026)

| Aparato | Con LiDAR                                                                                                                          |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| iPhone  | 12 Pro y 12 Pro Max; 13 Pro y Pro Max; 14 Pro y Pro Max; 15 Pro y Pro Max; 16 Pro y Pro Max; 17 Pro y Pro Max; 18 Pro y 18 Pro Max |
| iPad    | iPad Pro de 11" (2.ª a 4.ª generación, M4 y M5), de 12,9" (4.ª generación y posteriores) y de 13" (M4 y M5)                        |

En las especificaciones de iPhone Duo, iPhone Air, iPhone 17, 17e y 16, y en las de iPad Air, no figura el sensor. Que sea un modelo reciente o caro no basta: hay que mirar que sea Pro.

**2. Distinguir las cuatro funciones que se confunden**

| Función de Apple             | Para qué es                                          | Qué entrega                                              | Qué pide                                                                                  |
| ---------------------------- | ---------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Scene depth (ARKit)          | Medir la distancia de la cámara a lo que hay delante | Mapa de profundidad con su confianza                     | LiDAR                                                                                     |
| Scene reconstruction (ARKit) | Que la AR entienda el espacio                        | Malla aproximada del entorno                             | LiDAR                                                                                     |
| RoomPlan                     | Una habitación                                       | Paredes, puertas, ventanas y muebles reconocidos, en USD | LiDAR; una estancia de hasta 9 × 9 m; 50 lux o más                                        |
| Object Capture               | Un objeto                                            | Modelo con textura                                       | Muchas fotos; la captura guiada del ejemplo de Apple pide LiDAR, A14 o posterior e iOS 18 |

Idea que ordena la guía: el LiDAR mide distancias y no guarda color. La textura de un modelo escaneado sale de las fotos de la cámara.

**3. Elegir**

| Situación                                                         | Método                                         | Por qué                                                 | Contrapartida                                                             |
| ----------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------- |
| Una habitación, para plano o distribución                         | RoomPlan o una app de escaneo                  | Está hecho para eso                                     | Los muebles salen como volúmenes reconocidos, no como modelos de producto |
| Pieza grande y lisa, la tienes delante y necesitas su tamaño      | Object Capture con LiDAR                       | La profundidad ayuda donde la foto no encuentra detalle | Hay que poder rodearla y mover el móvil despacio                          |
| Pieza opaca, con dibujo o veta, y no tienes un iPhone Pro         | Varias fotos (fotogrametría)                   | Vale cualquier cámara digital                           | Muchas fotos con solape y proceso posterior                               |
| La pieza no está: catálogo del proveedor, vendida, en otra ciudad | Una foto                                       | Es lo único que hay                                     | Hay que revisar los lados que la foto no enseña                           |
| Muchas referencias que ya tienen foto de producto                 | Una foto                                       | No hay que volver a capturar cada pieza                 | Revisión pieza a pieza                                                    |
| Metal pulido, cristal o partes muy finas                          | Una foto o modelado manual                     | Apple aconseja evitar esos objetos al escanear          | Comparar con la pieza real antes de publicar                              |
| Pieza de ingeniería con tolerancias                               | Ninguno de los tres: CAD o escáner profesional | El error medido del LiDAR es de centímetros             | Coste y especialista                                                      |

**4. Si escaneas con Object Capture**

1. Luz difusa y pieza quieta. Si es lisa, colócala ante un fondo con textura.
2. Sigue el dial y muévete despacio; la captura es automática.
3. Haz tres pasadas. Si la pieza es rígida y tiene textura, gírala entre pasadas. Si es blanda, simétrica o lisa, no la gires: captura desde tres alturas.
4. Si no puedes rodearla, usa el modo área (iOS 18). Por encima de 6 pies (1,8 m) Apple avisa de menos detalle si no se procesa en Mac.
5. Mide la pieza con cinta y compara.

**5. Si partes de una foto con Easy Render**

1. Sube una foto de tres cuartos, con la pieza completa y 800 px o más en el lado corto.
2. Mira la vista previa gratis y la hoja de nueve vistas: patas, trasera, huecos.
3. Si es la pieza, genera el modelo (token `{{renderCredits}}`).
4. Añade el tamaño real: escribes ancho, fondo o alto, y GLB, USDZ y AR lo usan.

**Coste.** No escribir precios de aplicaciones salvo que se vuelvan a leer ese día. Para precios, enlazar a `/compare/polycam` y `/compare/photogrammetry-software`.

## Errors

| Síntoma                                   | Causa                                                                | Arreglo                                                 |
| ----------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------- |
| La app de escaneo no ofrece LiDAR         | El modelo no es Pro                                                  | Usar varias fotos o una sola                            |
| Faltan patas o salen a trozos             | Son más finas que la separación entre puntos                         | Acercarse, usar Object Capture o partir de una foto     |
| Agujeros en espejo, cristal o cromo       | La superficie no devuelve la luz como espera el sensor               | Cambiar de método; no insistir con más pasadas          |
| La forma se dobla o se duplica            | Movimiento rápido o pieza movida                                     | Repetir despacio y con la pieza fija                    |
| El sofá liso sale con bultos              | Poca textura para casar las fotos                                    | Object Capture con LiDAR, fondo con textura, luz difusa |
| La habitación sale abierta o torcida      | Espejo de cuerpo entero, cristal, techo alto o superficie muy oscura | Tapar el espejo, encender luces, una estancia cada vez  |
| El tamaño del modelo no cuadra            | Las fotos no llevaban profundidad                                    | Medir una dimensión y escalar                           |
| RoomPlan devuelve cajas en vez de mi mesa | Reconoce tipos de mueble, no reproduce el producto                   | Usar Object Capture o una foto para la pieza            |

## First-hand data

**Lo que existe**

- Hoja de nueve vistas a partir de una foto: `packages/harness/src/sheet.ts` (`VIEWS`).
- `apps/web/public/showcase/`: pares de foto y modelo ya hechos. Ojo: casi todas las imágenes están usadas en otras guías.

**Experimento hecho el 24-dic-2026: una simulación, no un escaneo**

- Pregunta: ¿cuántos puntos caen en una pata de 4 cm con la densidad que midió el estudio de _Scientific Reports_?
- Pieza: mesita sintética hecha con 6 cajas, 50 × 40 × 55 cm, patas de 4 cm (`docs/blog/drafts/evidence/sketch-to-3d-model/side-table.glb`).
- Comando: `Blender -b --factory-startup -P points2.py -- side-table.glb p2.json`. Rayos en cuadrícula sobre el frente, 16 posiciones de la cuadrícula.

| Distancia | Densidad del estudio | Separación calculada | Puntos en la mesita | Puntos en las patas |
| --------- | -------------------- | -------------------- | ------------------- | ------------------- |
| 25 cm     | 7.225 puntos/m²      | 1,2 cm               | 460 a 505           | 308 a 315           |
| 250 cm    | 150 puntos/m²        | 8,2 cm               | 6 a 12              | 6 a 7               |

- A 250 cm, en las 16 posiciones una de las dos patas delanteras se queda sin ningún punto.
- Límites que hay que escribir junto al gráfico: es un solo instante quieto. Un escaneo real se mueve, acumula puntos y los combina con la cámara, así que no predice el resultado final. La separación es un cálculo nuestro (1 / √densidad).
- Imagen y script: `docs/blog/drafts/evidence/lidar-vs-photo/`.

**PENDIENTE antes de redactar: la prueba real**

- PENDIENTE (Jorge o alguien del equipo con un iPhone Pro, media jornada). Easy Render consume créditos: necesita el visto bueno de Jorge.
- Tres piezas: un sofá o butaca liso y grande; una silla con patas finas; un objeto de decoración pequeño y brillante.
- Tres métodos por pieza: escaneo con app de LiDAR, Object Capture y una foto.
- Anotar en cada caso: modelo de iPhone, versión de iOS, app y versión, minutos de captura y de proceso, triángulos, bytes, alto del modelo frente a la cinta, patas correctas, huecos visibles.
- Publicar también los casos que salgan peor de los otros métodos. Si el fallo es de un modelo de Easy Render, va a Jorge, no a la guía.
- Sin esta prueba, la guía no puede decir «probamos» ni dar tiempos.

## Sources

Todas leídas el 24-dic-2026.

- Apple, iPhone con LiDAR: https://support.apple.com/en-gb/guide/iphone/aside/iphc07537a89/ios. Lista de 12 Pro a 18 Pro Max. Leído 24-dic-2026.
- Apple, iPad con LiDAR: https://support.apple.com/en-gb/guide/ipad/aside/ipad8a95fdc0/ipados. Solo iPad Pro. Leído 24-dic-2026.
- Apple, especificaciones: https://www.apple.com/iphone-18-pro/specs/ («LiDAR Scanner» en Sensors). Sin LiDAR en https://www.apple.com/iphone-duo/specs/, https://www.apple.com/iphone-air/specs/, https://www.apple.com/iphone-17/specs/ y https://www.apple.com/ipad-air/specs/. Leído 24-dic-2026.
- Apple, ejemplo de Object Capture: https://developer.apple.com/documentation/realitykit/scanning-objects-using-object-capture. Pide «A LiDAR Scanner», «An A14 Bionic chip or later» e iOS o iPadOS 18. Leído 24-dic-2026.
- Apple, fotos para Object Capture: https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture. Evitar objetos «very thin in one dimension, highly reflective, transparent, or translucent»; con profundidad calcula el tamaño real. Leído 24-dic-2026.
- Apple, WWDC23: https://developer.apple.com/videos/play/wwdc2023/10191/. El LiDAR ayuda con objetos de poca textura; tres pasadas; cuándo girar la pieza. Leído 24-dic-2026.
- Apple, WWDC24: https://developer.apple.com/wwdc24/10107/. Modo área y aviso por encima de 6 pies. Leído 24-dic-2026.
- Apple, RoomPlan: https://developer.apple.com/documentation/roomplan y https://developer.apple.com/videos/play/wwdc2022/10127/. Hasta 30 × 30 pies, mínimo 50 lux, menos de 5 minutos; espejos, cristal y superficies muy oscuras dan problemas. Leído 24-dic-2026.
- Apple, profundidad: https://developer.apple.com/documentation/arkit/arframe/scenedepth y https://developer.apple.com/documentation/arkit/displaying-a-point-cloud-using-scene-depth. «Devices require the LiDAR Scanner to access the scene's depth». Leído 24-dic-2026.
- Apple, app Medidas: https://support.apple.com/en-gb/guide/iphone/iphd8ac2cfea/ios. «Measurements are approximate»; mejor entre 0,5 y 3 m. Leído 24-dic-2026.
- Luetzenburg, Kroon y Bjørk, _Scientific Reports_, 2021, DOI 10.1038/s41598-021-01763-9, texto completo en https://www.ebi.ac.uk/europepmc/webservices/rest/PMC8593014/fullTextXML. ±1 cm en objetos de más de 10 cm de lado; detección en torno a 5 cm; hasta 5 m; 7.225 puntos/m² a 25 cm y 150 a 250 cm. **Medido en un iPhone 12 Pro: decirlo siempre; no extrapolar al 18 Pro.** Leído 24-dic-2026.

No se pudo abrir: el artículo en nature.com (redirige a un inicio de sesión); por eso se cita la copia de Europe PMC.

## SERP gaps

**US «lidar scanner iphone»**

| Resultado                      | Estado  | Cubre                                                                       | Le falta                                       |
| ------------------------------ | ------- | --------------------------------------------------------------------------- | ---------------------------------------------- |
| #4 App Store, 3D LiDAR Scanner | Abierto | Ficha de app; exporta USDZ y OBJ; dice funcionar también en modelos sin Pro | No explica cuándo interviene el sensor         |
| #6 Engadget (8-sep-2026)       | Abierto | Qué hace el sensor, modelos hasta el 17 Pro, app Medidas                    | 18 Pro, pruebas, objeto frente a foto          |
| #8 KIRI Engine (15-jun-2026)   | Abierto | Seis apps; lo publica un fabricante                                         | Pruebas y fuentes; elección por tipo de pieza  |
| #10 CompanyCam (1-mar-2026)    | Abierto | Obra y habitaciones                                                         | Lista hasta el 15 Pro; nada de muebles sueltos |
| #2 Reddit                      | No abre |                                                                             |                                                |

**FR «lidar iphone»**: ninguno leído. Coolblue da 403, ZDNet y Reddit no se pueden abrir; la ficha de App Store en francés y la tesis de DUMAS no se abrieron.

**Hueco:** nadie de los abiertos da la lista al día con lo que NO lleva LiDAR, separa las cuatro funciones de Apple, ni contesta qué hacer si la pieza no está delante.

## Creatives

1. **Hero.** `/blog/illustrations/lidar-vs-photo/hero.webp`. Objeto: farol de jardín de piedra. Pie: `Illustration, not an easyrender result: ...`. Prompt:
   `Dark, technical 3D render, 16:9, 1280x720. A Japanese-style stone garden lantern, three-quarter view, split in two down the middle: the left half in real weathered grey granite with traces of green moss, the right half in matte grey clay with a fine white wireframe mesh. White rim light, charcoal-to-black radial gradient background, dark glossy floor with contact shadow, one accent colour taken from the moss green. No text, UI, numbers, logos, measurements or people.`
2. **Imagen de datos propia.** Mesita a 25 y a 250 cm, puntos sobre negro. Fuente: `docs/blog/drafts/evidence/lidar-vs-photo/lidar-density-simulation.webp`. Pie: simulación a partir de las densidades de Luetzenburg et al., 2021.
3. **Diagrama nuevo `scan-photos-or-one-photo`.** Cuatro preguntas y tres salidas. No repetir `method-decision-tree` ni `photogrammetry-rings`.
4. **Foto real.** PENDIENTE: la trasera de un iPhone Pro con el sensor señalado, hecha por el equipo. No usar fotos de prensa de Apple.
5. **Capturas reales.** PENDIENTE: la misma silla con los tres métodos, misma cámara en Blender. Fuente: la prueba real.
6. **Tabla visual.** Modelos con y sin LiDAR, con fecha de lectura.

## Outline and FAQ

Respuesta inicial (40-60 palabras): lo llevan los iPhone Pro desde el 12 Pro y los iPad Pro recientes; sirve para habitaciones y piezas grandes que tienes delante; con piezas finas o brillantes, o si solo hay una foto, conviene otro método.

- **Which iPhones and iPads have a LiDAR scanner?** Lista, los que no y fecha.
- **What does the LiDAR scanner actually measure?** Distancia, no color; densidad y simulación.
- **Scene depth, RoomPlan or Object Capture: which one are you using?** Tabla de funciones.
- **Should you scan, take many photos or use one photo?** Tabla de decisión y diagrama.
- **How do you scan one piece of furniture well?** Pasos de Object Capture.
- **What if you only have a photo?** Pasos con Easy Render.
- **What did we get with the same three pieces?** PENDIENTE de la prueba real; si no se hace, se quita.
- **What goes wrong, and how do you fix it?** Tabla de errores.

FAQ (respuestas de 40-60 palabras)

1. Does the iPhone 17 have LiDAR? (No: solo 17 Pro y Pro Max)
2. How accurate is the iPhone LiDAR scanner?
3. Can you 3D scan an object without LiDAR?
4. What is the range of the iPhone LiDAR scanner?
5. Can LiDAR scan glass or mirrors?

**Enlaces**

- Salen a: `how-to-make-a-3d-model` (método 3), `how-to-make-a-3d-model-from-photos` (desde «What if you only have a photo?»), `/compare/polycam` y `/compare/photogrammetry-software` (desde la decisión).
- Página de producto: `/pricing`, en los seis idiomas.
- Deben enlazar aquí: `how-to-make-a-3d-model`, sección «Method 3: LiDAR scanning on a phone»; `how-to-make-a-3d-model-from-photos`, sección «How to make a 3D model from photos: one photo or many?»; `3d-models-for-ecommerce`, sección «Scan the product».

**Mantenimiento.** Revisar la lista de aparatos cada septiembre u octubre, tras la presentación de Apple.

## Depth gate

Pendiente: se rellena en la fase 3.
