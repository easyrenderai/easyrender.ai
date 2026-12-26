# lidar-vs-photo

## Intent and goals

- Fecha: 2027-01-26 (calendario de dos por semana, pendiente del sí de Jorge)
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
- Enlazan aquí: puestos el 26-dic-2026, ver «SEO e interlinking».

**Mantenimiento.** Revisar la lista de aparatos cada septiembre u octubre, tras la presentación de Apple.

## SEO e interlinking (fase 4)

26-dic-2026. Las búsquedas salen de una herramienta que solo da resultados de EE. UU. y sin posiciones, y que no muestra ni el fragmento destacado ni "Otras preguntas". **Las páginas de resultados de España, Alemania, Francia, Italia y Portugal siguen sin verse**: lo de otros idiomas es orientativo.

**Búsquedas y qué sale**

| Búsqueda                 | Qué sale                                                                                                | Qué parte de la guía responde                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| lidar scanner iphone     | Fichas de App Store primero; después qué es y cómo se usa (Engadget, BGR, How-To Geek, MakeUseOf)       | La lista y "Which app do you open?"               |
| iphone lidar             | Qué es, para qué sirve y cómo se usa                                                                    | "What does the LiDAR scanner actually measure?"   |
| which iphones have lidar | La lista de Apple, Coolblue, KnowYourMobile, RoomSketcher y un hilo sobre el 16e                        | La apertura y la tabla de aparatos                |
| iphone 3d scanner        | Apps y pruebas de apps; también "con cualquier iPhone, sin LiDAR"                                       | Los pasos con Reality Composer y la FAQ sin LiDAR |
| es, fr, it               | "Qué modelos lo tienen" y "para qué sirve" (Applesfera, Phonandroid, Presse-citron, TechRadar, Fastweb) | La tabla y la sección del sensor                  |
| de                       | Casi todo fichas de App Store e iphone-ticker.de                                                        | La app y los pasos del escaneo                    |

**Qué puede ganar.** La mayoría busca una app, una lista o saber para qué sirve el sensor, no un modelo 3D. Contra App Store y Apple no se gana. Lo que sí está al alcance es la pregunta de los modelos: de lo leído, Engadget acaba en el 17 Pro e iGeeksBlog en el 15 Pro, y ninguno pone al lado los que NO lo llevan. La segunda baza es la decisión entre escanear, hacer muchas fotos o usar una. Es tráfico informativo: pocos lectores vienen a subir una foto.

**Propuestas para el inglés** (sin aplicar; texto exacto en el informe)

- A. Título que empieza por los modelos, no por la comparación.
- B. Descripción con la app y "scan an object".
- C. Apertura: primera frase que sirva sola como respuesta, y sin decir que todos los iPad Pro lo llevan.
- D. H2 del sensor: qué hace, con una frase que resuma los usos.
- E. "Which app do you open?" pasa de H3 a H2 y sube.
- F. La simulación pasa a un H2 propio sobre precisión, después de los pasos.
- G. H2 de los pasos con "3D scan".
- H. FAQ: una sobre el iPhone 16 y 17, y "How do I use the LiDAR scanner on my iPhone?" en lugar de la de precisión.
- I. Comprobar el modelo con la página de Apple que nombra el sensor en cada iPhone.

**Orden propuesto:** lista, qué hace el sensor, funciones de Apple, app, elegir método, pasos, precisión, una sola foto, errores, FAQ.

**Reparto entre páginas**

| Página                               | Su trabajo                                         | Roce                                                                                 |
| ------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `lidar-vs-photo`                     | qué aparatos lo llevan, qué hace y cuándo escanear |                                                                                      |
| `how-to-make-a-3d-model`             | los cinco métodos; el 3 es LiDAR en dos párrafos   | Ninguno si aquel no crece: la lista y los pasos van aquí                             |
| `how-to-make-a-3d-model-from-photos` | qué foto usar y cómo revisar el modelo             | Los dos eligen entre LiDAR, muchas fotos y una. Allí en cuatro casos; aquí con tabla |
| `/compare/polycam`                   | elegir app por precio y exportación                | La FAQ "Can I make a model without LiDAR?". Aquí no se comparan apps ni precios      |
| `/compare/photogrammetry-software`   | elegir programa para muchas fotos                  | El cristal y los espejos salen en las dos FAQ                                        |

**Slugs, títulos y descripciones.** Se confirman los slugs del brief.

| Idioma | Slug                            | Título (H1)                                                              |
| ------ | ------------------------------- | ------------------------------------------------------------------------ |
| en     | `lidar-scanner-iphone-vs-photo` | iPhone LiDAR scanner: which models have it, when to use it (propuesta A) |
| es     | `lidar-iphone-o-foto`           | LiDAR en el iPhone: qué modelos lo tienen y para qué sirve               |
| de     | `lidar-iphone-oder-foto`        | LiDAR im iPhone: welche Modelle es haben, wie du 3D scannst              |
| fr     | `lidar-iphone-ou-photo`         | LiDAR sur iPhone : quels modèles l’ont et à quoi ça sert                 |
| it     | `lidar-iphone-o-foto`           | LiDAR su iPhone: quali modelli ce l’hanno e a cosa serve                 |
| pt-PT  | `lidar-iphone-ou-fotografia`    | LiDAR no iPhone: que modelos o têm e para que serve                      |

- es: `Lista de iPhone y iPad con LiDAR, qué mide el sensor y cuándo conviene escanear un objeto en 3D con el móvil, hacer muchas fotos o usar una sola.`
- de: `Welche iPhones und iPads LiDAR haben, was der Sensor misst und wann du mit dem Handy in 3D scannst, viele Fotos machst oder ein Foto reicht.`
- fr: `La liste des iPhone et iPad avec LiDAR, ce que mesure le capteur, et quand scanner un objet en 3D, prendre plusieurs photos ou en utiliser une seule.`
- it: `L’elenco di iPhone e iPad con LiDAR, che cosa misura il sensore e quando fare la scansione 3D di un oggetto, scattare molte foto o usarne una sola.`
- pt-PT: `A lista de iPhones e iPads com LiDAR, o que mede o sensor e quando digitalizar um objeto em 3D, tirar muitas fotografias ou usar uma só.`

En es, fr, it y pt la segunda pregunta es para qué sirve; en alemán, cómo escanear con el móvil, que es donde está su demanda secundaria. Si el inglés no aplica D, la sección del sensor tiene que contestar igualmente "para qué sirve" en las traducciones, porque el título lo promete.

**Enlaces hacia esta guía**, tres por idioma, puestos el 26-dic-2026 en guías ya fechadas antes del 26 de enero:

- `how-to-make-a-3d-model`, "Method 3: LiDAR scanning on a phone": última frase, con la lista de aparatos.
- `how-to-make-a-3d-model-from-photos`, sección de una foto o muchas: última frase del párrafo del LiDAR.
- `3d-furniture-models-home-staging`, "Where does a model made from a photo fit in?": párrafo nuevo, para quien tiene delante la pieza del cliente. Sustituye a `3d-models-for-ecommerce`, que ya recibió enlaces de las dos guías anteriores.

En el método 3 se ha cambiado la fuente: la nota de prensa del iPad Pro es de marzo de 2020, anterior al primer iPhone con LiDAR. Ahora se citan las dos listas de Apple, la de iPhone y la de iPad, en cada idioma. No se dejó solo el enlace a esta guía porque hasta el 26 de enero sale como texto y la frase se quedaría sin fuente.

**Enlaces internos que salen, para traducir**

| en                                          | es                                                    | de                                                 | fr                                                 | it                                         | pt                                                     |
| ------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------ |
| `/learn/how-to-make-a-3d-model`             | `/es/guias/como-hacer-un-modelo-3d`                   | `/de/ratgeber/3d-modell-erstellen`                 | `/fr/guides/comment-faire-un-modele-3d`            | `/it/guide/come-creare-un-modello-3d`      | `/pt/guias/como-criar-um-modelo-3d`                    |
| `/learn/how-to-make-a-3d-model-from-photos` | `/es/guias/como-crear-un-modelo-3d-a-partir-de-fotos` | `/de/ratgeber/3d-modell-aus-fotos-erstellen`       | `/fr/guides/creer-un-modele-3d-a-partir-de-photos` | `/it/guide/creare-un-modello-3d-da-foto`   | `/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias` |
| `/compare/polycam`                          | `/es/comparativas/polycam`                            | no existe                                          | no existe                                          | no existe                                  | no existe                                              |
| `/compare/photogrammetry-software`          | `/es/comparativas/software-de-fotogrametria`          | `/de/vergleich/vergleich-photogrammetrie-software` | `/fr/comparatifs/logiciel-de-photogrammetrie`      | `/it/confronti/software-di-fotogrammetria` | `/pt/comparacoes/software-de-fotogrametria`            |
| `/pricing`                                  | `/es/precios`                                         | `/de/preise`                                       | `/fr/tarifs`                                       | `/it/prezzi`                               | `/pt/precos`                                           |
| `/#try`                                     | `/es#try`                                             | `/de#try`                                          | `/fr#try`                                          | `/it#try`                                  | `/pt#try`                                              |

Esta guía no enlaza a `/3d-viewer`. La comparación con Polycam solo existe en inglés y español: en de, fr, it y pt, esa frase enlaza a la de programas de fotogrametría o se quita.

**Enlaces a Apple por idioma.** En las direcciones de soporte cambia el código: `es-es`, `de-de`, `fr-fr`, `it-it`, `pt-pt`. Todas abren y están en su idioma.

| Página                      | Inglés                                                                             | Traducciones                                                        |
| --------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| iPhone con LiDAR            | `support.apple.com/en-gb/guide/iphone/aside/iphc07537a89/ios`                      | `support.apple.com/{código}/guide/iphone/aside/iphc07537a89/ios`    |
| iPad con LiDAR              | `support.apple.com/en-gb/guide/ipad/aside/ipad8a95fdc0/ipados`                     | `support.apple.com/{código}/guide/ipad/aside/ipad8a95fdc0/ipados`   |
| Datos del iPhone            | `support.apple.com/guide/iphone/get-information-about-your-iphone-iph3dd5fc7e/ios` | `support.apple.com/{código}/guide/iphone/iph3dd5fc7e/ios`           |
| Identificar el modelo       | `support.apple.com/en-us/108044`                                                   | `support.apple.com/{código}/108044`                                 |
| Especificaciones del 18 Pro | `www.apple.com/iphone-18-pro/specs/`                                               | `www.apple.com/{es,de,fr,it,pt}/iphone-18-pro/specs/`               |
| Reality Composer            | `apps.apple.com/us/app/reality-composer/id1462358802`                              | `apps.apple.com/{es,de,fr,it,pt}/app/reality-composer/id1462358802` |

La documentación y los vídeos de developer.apple.com, el estudio y la guía de Rutgers se enlazan en inglés en todos los idiomas.

**Fuentes, comprobadas el 26-dic-2026.** Lo citado de Apple y de Rutgers coincide con el texto. La página del estudio en PMC pide una verificación de navegador a los lectores automáticos: las cifras se han comprobado en la copia de Europe PMC, y falta abrir a mano el enlace público. RoomSketcher devolvió un 403 y no se ha leído.

## Depth gate

26-dic-2026. Revisor independiente (`claude-opus-5-6`), que no escribió la guía. Primera lectura: **FAIL**, seis puntos. Aplicados los seis con el texto propuesto: **PASS**, como indicó el revisor.

1. La simulación a 25 cm no puede ser un solo instante: la mesa no cabe en un encuadre. Dicho en el texto, en la tabla y en el pie; la parte de 250 cm sí lo es.
2. Dos frases sin fuente (la luz y el alcance): cambiadas por lo que dicen Apple y el estudio.
3. Escaneo: cómo empezar y terminar la captura, dónde queda el archivo, menús de Blender para el GLB y aviso de que no hemos hecho estos pasos en un teléfono.
4. Lista de aparatos: iPhone SE, iPad Pro de 10,5 y 9,7 pulgadas, y cómo comprobar un iPad.
5. La tabla de decisión no cubría una pieza con veta con un iPhone Pro ni una pieza pequeña con detalle.
6. El uso de la cámara (enfoque con poca luz y retratos en modo Noche), que faltaba.

También, de lo no bloqueante: el estudio midió 14 cajas, no muebles, y la app Medidas entra en la FAQ.

La prueba real con tres piezas no se hizo: la sección se quitó y la guía no da tiempos ni resultados.

## Native review

26-dic-2026. Cada idioma lo revisó un agente distinto del que lo escribió (`claude-opus-5-6`).

| Idioma | Veredicto | Lo principal que cambió                                                                                      |
| ------ | --------- | ------------------------------------------------------------------------------------------------------------ |
| es     | PASS      | Unas 35 frases que sonaban traducidas; "estampado" en vez de "dibujo"; "indicador circular" en vez de "dial" |
| de     | PASS      | "ohne Muster" en vez de "schlicht"; el modo área ya no se lee como una superficie plana; título nuevo        |
| fr     | PASS      | Título nuevo; "un mode qui capture une zone sans en faire le tour" en vez de "mode zone"                     |
| it     | PASS      | "liscio e in tinta unita" en la primera mención; "modellatore 3D" en vez de "artista 3D"                     |
| pt-PT  | PASS      | "peça opaca" en vez de "maciça"; nombres de Apple explicados en portugués                                    |

De las revisiones salieron cambios para los seis idiomas: el escaneo de objetos pide un iPhone Pro desde el 12 o un iPad Pro desde 2021 (el iPad Pro de 2020 lleva LiDAR, pero no Object Capture), y una línea sobre la tabla dice qué cuenta como "Pro".

Sin comprobar: los pasos de Reality Composer en un teléfono y los nombres de sus botones fuera del inglés; la página pública del estudio en PMC, que hay que abrir a mano.
