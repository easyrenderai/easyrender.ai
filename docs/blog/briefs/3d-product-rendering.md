# 3d-product-rendering

## Intent and goals

- Fecha: 2027-02-02 (calendario de dos por semana)
- Topic: `making`
- Título EN: `3D product rendering: how it works and what it costs`
- Descripción EN: `How a 3D product render is made, with the light, camera and sample settings we tested, public prices per image, and when a photo is the better choice.`

| Idioma     | Keyword principal          | Volumen/KD | Slug                         |
| ---------- | -------------------------- | ---------- | ---------------------------- |
| en         | 3d product rendering       | 600/3 (US) | `3d-product-rendering`       |
| es         | render de producto         | 150/0 (ES) | `render-de-producto`         |
| de         | produktvisualisierung      | 300/0 (DE) | `3d-produktvisualisierung`   |
| fr         | rendu 3d produit           | sin dato   | `rendu-3d-produit`           |
| it         | rendering prodotto         | sin dato   | `rendering-prodotto`         |
| pt (pt-PT) | renderização 3D de produto | sin dato   | `renderizacao-3d-de-produto` |

Secundarias con dato:

- US: 3d product visualization 600/1, 3d product rendering services 450/0, what is 3d rendering 350/5, 3d product rendering cost 150/3, how much does 3d rendering cost 150/11, cgi product rendering 150/0, product rendering cost 90/sin KD.
- ES: precio render 3d 70/sin KD, cuanto cuesta un render 20/sin KD. DE: 3d produktvisualisierung 250/0. FR: visualisation 3d 150/0. IT: rendering 3d 800/1 (más amplia que producto).
- El KD bajo no dice que la página vaya a posicionar. Nuestro DR es 10.

**Intención.** Informativa con comparación de precios. Quien busca quiere saber qué es un render de producto, qué hace el estudio, cuánto cobra por imagen y si le compensa frente a una foto. La sección de precio es obligatoria: "3d product rendering cost" tiene su propia búsqueda.

**Límite con `3d-modeling-cost`.** Aquella guía pone precio al **modelo** (horas de modelado, coste por modelo aprobado). Esta pone precio a la **imagen** que sale de un modelo que ya existe. El modelo aparece aquí como una sola línea, "incluido o aparte", con enlace a la otra guía. No repetir su tabla de coste por modelo aprobado ni el salario del BLS.

**Fuera de alcance.** Habitaciones enteras, arquitectura, animación y configuradores. La página de servicio `/3d-product-rendering` no existe: la guía vive en `/learn/`.

| Objetivo del lector                              | Cómo lo mide                                                                                     |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Entender y repetir una imagen de producto básica | Saca dos imágenes del mismo modelo con dos luces y anota motor, muestras, resolución y tiempo    |
| Comparar presupuestos sin engañarse              | Cada oferta queda en una fila: precio, unidad, modelo incluido o no, revisiones, impuestos       |
| Decidir entre render y foto para un producto     | Calcula el coste total de N imágenes por las dos vías y comprueba la norma del canal donde vende |

## Methods

### A. Cómo se hace la imagen, paso a paso

Los ajustes marcados "prueba" son los de nuestro render local (ver First-hand data). Son un punto de partida para una butaca, no valores universales.

1. **Revisa el modelo.** Importa el GLB sin tocarlo, apóyalo en el suelo (punto más bajo a 0) y mira escala, texturas y materiales. Prueba: 24.268 triángulos, 1 material, 2 texturas (1024 y 512 px).
2. **Comprueba el material.** En Principled BSDF, `Roughness` va de 0,0 (reflejo nítido) a 1,0 (difuso). `Metallic` va de 0,0 (no metal) a 1,0 (metal). Una tela con `Roughness` bajo parece plástico.
3. **Pon un fondo curvo.** Un plano que sube en curva detrás del producto evita la línea del horizonte. Prueba clara: gris 0,8 y rugosidad 0,9. Prueba oscura: gris 0,06 y rugosidad 0,7.
4. **Coloca la cámara antes que la luz.** Prueba: 85 mm, perspectiva, 38° desde el frente, 8° de altura, a 4,3 veces la dimensión mayor. Una focal más larga encuadra menos escena, así que la cámara se aleja y la forma se deforma menos.
5. **Ilumina con luces de área y piensa en su tamaño.** Una luz grande da sombras suaves; una pequeña las endurece. Cambia una sola cosa por prueba: tamaño, posición o potencia.
6. **Elige motor.** Cycles traza la luz y es el más fiel. EEVEE rasteriza y sirve para probar encuadre y luz deprisa.
7. **Ajusta muestras y ruido.** Más muestras dan una imagen más limpia y tardan más. Empieza con 64 y OpenImageDenoise para pruebas; sube a 256 para la final y compara la sombra al 100 %.
8. **Decide la transformación de color.** `AgX` da aspecto fotográfico y apaga los blancos. `Khronos PBR Neutral` se acerca más al color base del material. `Standard` no comprime y puede quemar zonas claras. Se elige una y se mantiene en todo el catálogo.
9. **Fija el tamaño de salida.** `Resolution X, Y` en píxeles del destino. `Percentage` al 50 % para pruebas con las mismas proporciones. Final de la prueba: 1600 × 1200.
10. **Fondo blanco: usa transparencia.** Activa `Film > Transparent`, exporta PNG con alfa y compón sobre blanco 255. Un fondo "blanco" en la escena no sale blanco por sí solo (tabla B de datos propios). Al quitar el suelo se pierde la sombra de contacto: hay que añadirla o renderizarla aparte.
11. **Compara con el producto real.** Foto de referencia al lado: silueta, costuras, color y brillo. Aprueba una persona que conozca la pieza.

### B. Qué cambia entre las dos luces

|                | Clave alta (`A-high-key`)                                             | Clave baja (`B-low-key`)                                                                  |
| -------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Fondo          | Papel gris claro, mundo blanco a 0,8                                  | Papel casi negro, mundo a 0,06                                                            |
| Luz principal  | Cuadrada, 2,0 veces el producto, a 45° a la izquierda y 45° de altura | Cuadrada, 1,0 vez el producto, a 30° a la izquierda y 42° de altura                       |
| Segunda luz    | Relleno de 2,5 veces, a 60° a la derecha                              | Relleno de 2,0 veces, a 55° a la derecha, unas cinco veces más débil que la principal     |
| Contraluz      | No                                                                    | 0,8 veces, por detrás a la derecha                                                        |
| Lo que se ve   | Tela uniforme, sombra muy tenue, base oscura separada del suelo       | Lateral derecho más oscuro, sombra definida bajo el asiento, grano de la tela más marcado |
| Para qué sirve | Ficha y listado                                                       | Portada, campaña, detalle de textura                                                      |

### C. Cuándo gana una foto

- **El canal la exige.** Etsy pide al menos una foto sin editar del artículo real sobre un fondo real. Un render no cubre ese hueco.
- **Tienes la pieza y necesitas pocas imágenes.** Con precios publicados: una foto de Martin Edwards (UK) cuesta £35 + VAT en pedidos de 1 a 5. En Navir (UK) la primera imagen suma modelo desde £450 y vista desde £250, es decir, desde £700 sin impuestos.
- **El valor está en algo irrepetible:** pátina, veta única, desgaste, pieza de segunda mano.
- **El comprador debe ver lo que recibe.** Google pide que la imagen principal muestre el artículo exacto y rechaza ilustraciones y maquetas que no lo representen.

El render gana cuando el producto aún no existe, cuando hay muchos acabados sobre la misma forma o cuando harán falta más vistas más adelante.

### D. Cuánto cuesta la imagen: precios públicos

Todo leído el 24-dic-2026, en la moneda publicada, sin convertir. "Desde" es precio de entrada, no presupuesto.

| Empresa (país)                                 | Precio publicado                                                                                                   | Unidad                          | ¿Modelo incluido?                                                    | URL                                                       |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------- |
| Navir (UK)                                     | Desde £250; vista extra desde £120; variante desde £60; escena desde £750                                          | Imagen                          | No: desde £450 por producto, una vez                                 | https://navir.studio/3d-product-rendering-cost            |
| Render Roll (UK)                               | Desde £90 (3 imágenes) o £150 (6 imágenes), sin VAT                                                                | SKU sencillo                    | No: pide un modelo utilizable. Un producto estándar suma £90 por SKU | https://renderroll.com/uk/product-rendering-cost/         |
| Marjoram Studio (Polonia)                      | €35 a €150 neto; en escena €140 a €470                                                                             | Imagen                          | Aparte: modelo €35 a €350                                            | https://www.marjoramstudio.com/pricing/                   |
| Lampyre (Francia)                              | €1 a €5; en escena €5 a €10, sin IVA. La escena usa proceso con IA                                                 | Imagen                          | No: el modelo debe existir                                           | https://www.lampyre.net/en/tarifs/                        |
| Rapid Renders (operación en Sri Lanka)         | Desde $99 fondo blanco; escena $200 a $600                                                                         | Imagen                          | PENDIENTE: confirmar en la página antes de citar                     | https://rapidrenders.com/3d-rendering-pricing/            |
| 7CGI (país no declarado en las páginas leídas) | Paquete de entrada desde $150: 2 imágenes en blanco, 3 variantes de color y modelo para AR. Tres rondas de cambios | SKU sencillo                    | Sí                                                                   | https://7cgi.com/product-renderings/                      |
| Go3DViz (país no declarado; teléfono +1)       | Desde $195; escena desde $395; ángulo $195; color $95                                                              | Imagen                          | No: suma "CAD set-up"                                                | https://www.go3dviz.com/                                  |
| Shootify (US, Miami)                           | Desde $350                                                                                                         | Render a partir de un modelo 3D | No                                                                   | https://shootify.us/ecommerce-product-photography-prices/ |

Contexto con método: el estudio de 3Dstudio.co (octubre de 2026) da una mediana de **€260** por imagen de producto y una mitad central de €163 a €370, con solo **8 fuentes**. Lo publica un proveedor: citarlo como tal y no llamarlo "media del mercado".

**Ejemplo de reparto, con los precios "desde" de Navir, sin impuestos.** Fórmula: `(modelo + primera vista + (N - 1) × vista extra) / N`.

| Imágenes del mismo producto | Total  | Por imagen |
| --------------------------- | ------ | ---------- |
| 1                           | £700   | £700       |
| 4                           | £1.060 | £265       |
| 10                          | £1.780 | £178       |

La enseñanza de la sección: dos ofertas "por imagen" no se comparan hasta saber si incluyen modelo, revisiones, resolución, derechos e impuestos.

### E. Tres formas de conseguirlo

| Vía                                | Tiempo                                                                              | Coste                                          | Cuándo falla                                               |
| ---------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------- |
| Hacerlo en Blender                 | Segundos de cálculo por imagen en nuestra prueba; el trabajo está en material y luz | Programa gratuito, horas propias               | Sin nadie que sepa juzgar luz y material                   |
| Encargarlo                         | 7CGI: primeros borradores en 1 a 3 días laborables. Navir: alrededor de una semana  | Tabla D                                        | Encargo sin fotos de referencia ni medidas                 |
| Partir de una foto con Easy Render | Vista previa gratuita desde una foto; después, modelo de pago                       | Tokens `{{renderCredits}}` y `{{renderPrice}}` | Foto que no enseña bien la pieza: se cambia antes de pagar |

En la tercera vía el modelo se descarga en GLB, USDZ, OBJ, FBX o BLEND y se ilumina en Blender con los pasos de A.

## Errors

| Síntoma                                 | Causa                                                               | Arreglo                                                               |
| --------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| El fondo blanco sale gris               | La transformación `AgX` comprime los claros                         | `Film > Transparent` y componer sobre 255                             |
| El producto parece flotar               | Fondo recortado sin sombra de contacto                              | Renderizar o añadir la sombra bajo la base                            |
| Granos en la sombra                     | Pocas muestras en la zona menos iluminada                           | Subir muestras o activar OpenImageDenoise; revisar la sombra al 100 % |
| La tela parece plástico                 | `Roughness` demasiado bajo                                          | Subirlo y comparar con una foto de la tela                            |
| El metal sale gris y plano              | `Metallic` a 0, o nada alrededor que reflejar                       | `Metallic` a 1 y luces grandes o paneles que se reflejen              |
| La pieza se ve deformada                | Focal corta con la cámara muy cerca                                 | Focal más larga y cámara más lejos                                    |
| Cada SKU tiene otro tono                | Se cambió la transformación de color o la exposición entre imágenes | Una escena plantilla con esos ajustes bloqueados                      |
| Sombra dura y zonas negras en una ficha | Luz principal pequeña y sin relleno                                 | Luz mayor y relleno al lado contrario                                 |
| El presupuesto sube tras aceptar        | El precio por imagen no incluía modelo, cambios o impuestos         | Pedir cada línea por separado antes de comparar                       |
| Etsy sigue pidiendo una foto            | Solo hay imágenes generadas o editadas                              | Añadir una foto sin editar del artículo real                          |

## First-hand data

### Prueba hecha el 24-dic-2026: una butaca, dos luces

- Modelo: `apps/web/public/showcase/swivel-chair.glb` (680.936 bytes, 24.268 triángulos), sin modificar.
- Blender 5.2.3 LTS, macOS 14.6.1, Apple M3 Max (GPU de 30 núcleos, 36 GB), Metal.
- Cycles, 256 muestras fijas (muestreo adaptativo apagado), 12 rebotes, OpenImageDenoise, `AgX`, 1600 × 1200.
- Comando: `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P chair.py -- run4.py`

| Imagen              | Dispositivo | Tiempo (render y guardado) |
| ------------------- | ----------- | -------------------------- |
| `A-high-key.png`    | GPU         | 9,52 s                     |
| `B-low-key.png`     | GPU         | 11,10 s                    |
| `B-low-key-cpu.png` | CPU         | 85,37 s                    |

Guardado en `docs/blog/drafts/evidence/3d-product-rendering/`: `A-high-key.webp`, `B-low-key.webp`, `white-three-transforms.webp`, `shadow-crops.webp` y los scripts `chair.py`, `run4.py` y `run5.py`.

**Tabla A. Muestras, tiempo y ruido.** Misma cámara con una luz más pequeña y dura. La diferencia es el error cuadrático medio (0 a 255) contra la versión de 1024 muestras sin filtro, que también conserva algo de ruido.

| Muestras | Filtro | Tiempo GPU | Diferencia, imagen entera | Diferencia, sombra bajo la base |
| -------- | ------ | ---------- | ------------------------- | ------------------------------- |
| 16       | No     | 1,17 s     | 2,01                      | 4,47                            |
| 64       | No     | 2,53 s     | 0,85                      | 1,76                            |
| 256      | No     | 7,86 s     | 0,49                      | 0,84                            |
| 1024     | No     | 24,95 s    | referencia                | referencia                      |
| 16       | Sí     | 2,86 s     | 0,60                      | 0,73                            |
| 64       | Sí     | 3,94 s     | 0,46                      | 0,57                            |
| 256      | Sí     | 10,44 s    | 0,38                      | 0,50                            |

Lo que se ve en `shadow-crops.webp`: a 16 muestras el borde de la sombra tiene grano; a 256 está limpio; a 16 con filtro también se ve limpio. En la tela iluminada apenas se distinguen. Conclusión útil: **mirar la sombra, no la zona clara.** EEVEE con 64 muestras tardó 0,74 s.

**Tabla B. El mismo fondo "blanco" con tres transformaciones.** Luz de clave alta, 800 × 600, 64 muestras, `run5.py`. Valores RGB medios.

| Transformación        | Esquina superior izquierda | Esquina inferior derecha | Butaca (media) | Píxeles quemados en la butaca |
| --------------------- | -------------------------- | ------------------------ | -------------- | ----------------------------- |
| `AgX`                 | 198                        | 219                      | 173            | 0 %                           |
| `Khronos PBR Neutral` | 241                        | 251                      | 193            | 0 %                           |
| `Standard`            | 255                        | 255                      | 201            | 2,4 %                         |

Con `Film > Transparent` el fondo queda con alfa 0 y al componerlo sale blanco puro, pero sin sombra de suelo.

**Límites de la prueba.** Un producto, un equipo, una pasada por ajuste y el ordenador con otras tareas en marcha. Los tiempos orientan y no son un benchmark; el de CPU es el más sensible a esa carga.

### Datos del repo

- `packages/core/src/model-exports.ts`: GLB, USDZ, OBJ (ZIP), FBX y BLEND.
- `apps/web/content/blog/en/blender-mcp-product-workflow.md` ya enseña una mesa en Blender con Cycles a 96 muestras. No repetir su flujo ni su imagen.

### PENDIENTE antes de redactar

- PENDIENTE (Jorge): aprobar la pareja de luces a tamaño completo antes de usarla.
- PENDIENTE (redactor): repetir los tiempos con el equipo en reposo, tres pasadas, y publicar la mediana.
- PENDIENTE (redactor): reabrir las ocho páginas de precios el día de publicación, y confirmar qué incluye Rapid Renders.
- PENDIENTE (nativo): revisar los términos FR, IT y pt-PT, que no tienen volumen.

## Sources

Todas leídas el 24-dic-2026.

| Fuente                                                                                                                    | Hecho exacto                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blender Manual, Sampling: https://docs.blender.org/manual/en/latest/render/cycles/render_settings/sampling.html           | Más muestras: "a cleaner image at the cost of a longer render time". El umbral de ruido típico va de 0,1 a 0,001. OpenImageDenoise: "Typically provides the highest quality." Leído 24-dic-2026 |
| Blender Manual, Light Objects: https://docs.blender.org/manual/en/latest/render/lights/light_object.html                  | "Lights with larger size have softer shadows and specular highlights." Leído 24-dic-2026                                                                                                        |
| Blender Manual, Cameras: https://docs.blender.org/manual/en/latest/render/cameras.html                                    | "Longer focal lengths result in a smaller FOV (more zoom)." Leído 24-dic-2026                                                                                                                   |
| Blender Manual, Principled BSDF: https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/principled.html     | Roughness: 0,0 "gives a perfectly sharp reflection", 1,0 "gives a diffuse reflection". Leído 24-dic-2026                                                                                        |
| Blender Manual, Displays and Views: https://docs.blender.org/manual/en/latest/render/color_management/displays_views.html | AgX ofrece 16,5 pasos de rango dinámico. Khronos PBR Neutral está "designed specifically for PBR color accuracy". Leído 24-dic-2026                                                             |
| Blender Manual, Film: https://docs.blender.org/manual/en/latest/render/cycles/render_settings/film.html                   | Transparent: "Render the background transparent", para componer después. Leído 24-dic-2026                                                                                                      |
| Blender Manual, EEVEE: https://docs.blender.org/manual/en/latest/render/eevee/index.html                                  | EEVEE es rasterizado; "Cycles will always provide more physically accurate renders." Leído 24-dic-2026                                                                                          |
| Blender Manual, Output Format: https://docs.blender.org/manual/en/latest/render/output/properties/format.html             | Percentage es "useful for small test renders". Leído 24-dic-2026                                                                                                                                |
| Etsy Help: https://help.etsy.com/hc/en-us/articles/115015663347                                                           | "at least one unedited photo of the actual item against a real background". La página admite excepciones por tipo de artículo. Leído 24-dic-2026                                                |
| Google Merchant Center: https://support.google.com/merchants/answer/6324350                                               | "Your primary image must clearly display the exact item being sold." Leído 24-dic-2026                                                                                                          |
| 3Dstudio.co, estudio de precios: https://3dstudio.co/blog/3d-rendering-cost-study-2026/                                   | 376 precios, 130 fuentes, 29 países, octubre de 2026. Imagen de producto: mediana €260, 8 fuentes. Leído 24-dic-2026                                                                            |
| Listas de precios de la tabla D                                                                                           | Una URL por fila, leídas el 24-dic-2026. Martin Edwards: https://martinedwards.photography/pricing/                                                                                             |

No se pudo abrir: páginas legales de Etsy (403) y Adobe Substance (403). No se usa nada de ellas. No se encontró una norma oficial de Amazon sobre renders en la imagen principal, así que la guía no debe afirmar ni que se permiten ni que se prohíben.

## SERP gaps

Abiertas hoy:

| Resultado (US)                                        | Qué cubre                                                                               | Qué le falta                                        |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------- |
| rapidrenders.com, servicio (#1, DR 30)                | Venta del servicio, tipos de render, proceso y comparación con foto                     | Ajustes que se puedan repetir                       |
| go3dviz.com (#7, DR 34)                               | Portfolio y tarifas de partida                                                          | Es una portada: no explica el proceso               |
| londondynamics.com (#8, DR 45)                        | Definición, ventajas y proceso para ecommerce, con mención a cámara y luz               | Valores de luz, muestras o tiempo; precios          |
| maverickframe.com (#10, DR 53)                        | La más completa: tipos, proceso con aprobaciones, archivos que enviar, foto e IA, coste | Ajustes numéricos y dos luces sobre el mismo modelo |
| rapidrenders.com, precios (cost, DR 29)               | Tablas y tarifa propia                                                                  | Fuentes de los rangos de mercado                    |
| 7cgi.com (cost, DR 43)                                | Calculadora, factores y precio por SKU                                                  | País del estudio; comparación con listas ajenas     |
| quincemedia.com (cost, DR 41)                         | Precio por imagen, por qué baja la décima, render frente a foto                         | Enlaces a las tarifas que resume                    |
| cadcrowd.com (cost, DR 60)                            | Definición, factores y coste                                                            | Ajustes y separación clara entre modelo e imagen    |
| meprotech.in (cost, DR 6)                             | Precio de modelar                                                                       | La imagen: responde a otra pregunta                 |
| aldenstudios.com y omegarender.com (cost, DR 18 y 47) | Precios de visualización arquitectónica                                                 | Producto                                            |
| vibe3d.ai (cost)                                      | Listado amplio con programas, granjas y mano de obra                                    | Foco en producto                                    |

No abiertas: Adobe (403), Behance, Reddit, Unity, Modelry, Fibbl y Lumesa.

**Hueco que ocupamos.** Buscamos en el texto de las doce páginas abiertas "roughness", "area light" y un número de muestras: ninguna los da. Aportamos dos luces sobre el mismo modelo con script y tiempos, la prueba del fondo blanco, y una tabla de precios con país, unidad, modelo incluido o no, URL y fecha.

## Creatives

1. **Hero.** `/blog/illustrations/3d-product-rendering/hero.webp`. Objeto: auriculares over-ear. Fuente: generado. PENDIENTE (quien genera los heroes). Prompt:

   > Dark, technical 3D render, 16:9, 1280x720. One pair of over-ear headphones, three-quarter view, standing upright on a dark glossy floor, split vertically in two halves. Left half in its real materials: matte black headband, soft cognac leather ear cushion, fine brushed aluminium yoke. Right half in matte grey clay with a fine white wireframe mesh over the surface. White rim light along both edges, charcoal-to-black radial gradient background, soft contact shadow and a faint floor reflection. The only accent colour is the cognac leather. Sharp focus, realistic proportions, one object only. No text, no UI, no numbers, no logos, no measurements, no people, no cables.

   Pie: "Illustration, not an easyrender result: headphones shown half finished, half as a wireframe."
2. **Pareja de luces (imagen real).** `A-high-key.webp` y `B-low-key.webp` lado a lado. Fuente: render local propio. La butaca ya sale en otras dos guías; esta toma es nueva por luz, lente y altura. Pie con motor, muestras y tiempo.
3. **Fondo blanco en tres versiones (imagen real).** `white-three-transforms.webp`: `AgX`, `Khronos PBR Neutral` y `Standard`. Fuente: render local propio. Etiquetas en HTML, no dentro de la imagen.
4. **Recorte de la sombra (imagen real).** `shadow-crops.webp`: 16 muestras, 256 muestras y 16 con filtro, ampliado al doble. Fuente: render local propio.
5. **Diagrama SVG del set.** Planta con producto, cámara a 38°, luz principal, relleno y contraluz, para las dos luces. Fuente: posiciones de `chair.py`.
6. **Tabla de precios con fecha.** La tabla D en HTML. Fuente: páginas enlazadas.
7. **Gráfico de coste por imagen.** Barras de 1, 4 y 10 imágenes: £700, £265 y £178. Fuente: cálculo con la lista de Navir, rotulado "example".

## Outline and FAQ

1. **What is 3D product rendering?** Una imagen fija calculada desde un modelo 3D con material, luz y cámara. Diferencia entre modelo, render y visor interactivo.
2. **How is a product render made, step by step?** Los once pasos de A, con los ajustes de la prueba.
3. **What does lighting change?** Las dos luces sobre la misma butaca y para qué sirve cada una.
4. **How many samples do you need?** Tabla A y la regla de mirar la sombra.
5. **How do you get a truly white background?** Tabla B, transparencia y sombra de contacto.
6. **How much does 3D product rendering cost?** Tabla D, coste por imagen con 1, 4 y 10 vistas. Una frase y enlace a `3d-modeling-cost` para el modelo.
7. **When is a photo the better choice?** Etsy, pocas imágenes, pieza única y comprobación del artículo exacto.
8. **How do you start from a product photo?** Vista previa gratuita con cuenta gratuita y sin tarjeta, modelo de pago con tokens de precio, descarga y render en Blender.
9. **What goes wrong, and how do you fix it?** Seis filas de Errors.

FAQ:

- Is 3D rendering the same as 3D modeling?
- How long does a product render take? (Separar cálculo y encargo.)
- Can I use a 3D render as my main product image? (Etsy y Google con fuente; el resto, "check the channel's current rules".)
- Does the price per image include the 3D model?
- Can I render a product in Blender for free?

**Enlaces**

- Enlaza a: `3d-modeling-cost` (precio del modelo), `blender-mcp-product-workflow` (montar la escena con un agente), `white-background-product-photography` (el mismo problema con cámara). Página de producto: `/pricing`.
- Enlazan aquí: puestos el 26-dic-2026, ver «SEO e interlinking».
  - `3d-modeling-cost`, sección "What are you paying for?": distinguir el modelo de la imagen.
  - `blender-mcp-product-workflow`, sección "What should the first instructions say?": ajustes de luz y muestras.
  - `product-photography-lighting`, sección "Why does lighting matter for a 3D model too?": la misma luz, en digital.

## SEO e interlinking (fase 4)

26-dic-2026. Las búsquedas salen de una herramienta que solo da resultados de EE. UU. y sin posiciones, y que no muestra ni el fragmento destacado ni "Otras preguntas". **Las páginas de resultados de España, Alemania, Francia, Italia y Portugal siguen sin ver.**

**Búsquedas y qué sale**

| Búsqueda                               | Qué sale                                                                                              | Qué parte de la guía responde                           |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 3d product rendering                   | Explicaciones de marcas y estudios (Shopify, Adobe, Chaos, Dassault, ufo3d, cgifurniture) y servicios | La apertura y la primera sección                        |
| product rendering                      | Casi solo definiciones: Shopify, Autodesk, Chaos, Dassault                                            | La primera sección. Es la más difícil                   |
| 3d product rendering cost, price       | Blogs de quien vende renders: Twine, 7CGI, cgifurniture, Cad Crowd                                    | La tabla de tarifas y la cuenta por imagen              |
| how to render a product in blender     | Cursos, complementos de pago, foros y artículos sueltos                                               | Los seis pasos y la tabla de errores                    |
| render de producto, render 3d producto | Shopify, estudios traducidos (Maverick Frame), Tripo y Fiverr                                         | Precio y pasos                                          |
| produktrendering                       | Páginas suecas, neerlandesas e inglesas, y un servicio en alemán                                      | Confirma "Produktvisualisierung" como palabra principal |
| rendu 3d produit                       | Servicios (Fiverr, ComeUp, Innowise), Dassault y cursos                                               | Precio y foto o render                                  |
| rendering prodotto                     | Programas (SolidWorks, Onshape), Fiverr y Maverick Frame                                              | Precio y foto o render                                  |
| render de produto 3d                   | Páginas brasileñas y servicios                                                                        | Precio y pasos, en pt-PT                                |

**Qué puede ganar.** No "3d product rendering services": quien la busca quiere contratar y esta página no vende renders. "Product rendering" a secas también queda lejos. La baza es **el precio por imagen**: de las cuatro guías leídas, ninguna compara tarifas de estudios con nombre. Shopify da un rango en una línea, Twine da rangos casi sin fuente, y ufo3d y Render Roll publican los suyos. La segunda es **Blender**: Hyper3D da ajustes, pero no las muestras, ni cómo dejar el fondo blanco, ni una prueba medida.

**Primera pregunta:** qué es, en una sección corta que separa modelo, render y visor. Después, cuánto cuesta.

**Orden: precio antes que Blender, se mantiene.** El precio tiene búsquedas medidas en este brief y los pasos de Blender no, y lo necesita también quien no va a abrir Blender. "Foto o render" cierra esa decisión y va bien en medio. Quien llega por Blender necesita un salto al principio (propuesta D).

**Propuestas para el inglés** (sin aplicar; texto exacto en el informe)

- A. Título con las dos cosas que se pueden ganar: precio por imagen y Blender.
- B. Descripción que empieza por el precio.
- C. Apertura: los cuatro estudios dan aparte el precio del modelo; "usually" se queda corto.
- D. Salto a los pasos de Blender, bajo la portada.
- E. Cuatro H2: Blender como se busca, y "render" o "Blender" en luz, muestras y fondo blanco para no chocar con las guías de fotografía.
- F. Una frase con "product visualisation" y "CGI". El borrador no usa ninguna de las dos, y la primera es la secundaria con más búsquedas.
- G. Google exige conservar los metadatos que marcan una imagen creada con IA. Falta en la guía, y una de las cuatro tarifas termina sus escenas con IA.
- H. FAQ "Is 3D rendering cheaper than product photography?" en lugar de la de Blender gratis, que repite la apertura. La fuente de la licencia pasa al inicio de los pasos.
- I. Precisión: los £450 de Navir valen si hay archivos CAD, y la comparación de £140 con £1.060 es sin impuestos.
- J. Enlace a `product-photography-cost`, en el PR de esa guía.

**Reparto entre páginas**

| Página                                 | Su trabajo                                             | Roce                                                                                      |
| -------------------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `3d-product-rendering`                 | Precio de la **imagen** y cómo hacerla desde un modelo |                                                                                           |
| `3d-modeling-cost`                     | Precio del **modelo**                                  | Aquí el modelo es una columna y un enlace. Bien así                                       |
| `blender-mcp-product-workflow`         | Que un agente monte la escena                          | Aquí, a mano. No nombrar MCP en ningún H2                                                 |
| `white-background-product-photography` | Fondo blanco con cámara                                | El H2 actual no dice que es Blender (propuesta E)                                         |
| `product-photography-lighting`         | Luces reales                                           | El H2 actual sirve para las dos (propuesta E)                                             |
| `product-photography-cost`             | Precio de la **foto**, con quince estudios             | Aquí solo Martin Edwards. No añadir más fotógrafos ni usar "photography pricing" en un H2 |

**Slugs, títulos y descripciones.** Se confirman los seis slugs del brief.

| Idioma | Slug                         | Título (H1)                                                           |
| ------ | ---------------------------- | --------------------------------------------------------------------- |
| en     | `3d-product-rendering`       | 3D product rendering: price per image and Blender steps (propuesta A) |
| es     | `render-de-producto`         | Render de producto: precio por imagen y pasos en Blender              |
| de     | `3d-produktvisualisierung`   | 3D-Produktvisualisierung: Kosten pro Bild und Anleitung               |
| fr     | `rendu-3d-produit`           | Rendu 3D de produit : prix par image et étapes dans Blender           |
| it     | `rendering-prodotto`         | Rendering di prodotto: costo per immagine e guida a Blender           |
| pt-PT  | `renderizacao-3d-de-produto` | Renderização 3D de produto: preços e passos no Blender                |

- en: `What 3D product rendering costs per image in four public price lists, when a photo is the better choice, and how to render your own product in Blender.`
- es: `Cuánto cuesta un render de producto en cuatro tarifas públicas, cuándo conviene más una foto y cómo hacer tu primer render en Blender, paso a paso.`
- de: `Was eine 3D-Produktvisualisierung pro Bild kostet, laut vier Preislisten, wann ein Foto besser ist und wie du dein Produkt selbst in Blender renderst.`
- fr: `Ce que coûte un rendu 3D de produit dans quatre grilles tarifaires publiques, quand préférer une photo et comment faire ton premier rendu dans Blender.`
- it: `Quanto costa un rendering di prodotto in quattro listini pubblici, quando conviene una foto e come fare il tuo primo rendering in Blender, passo passo.`
- pt-PT: `Quanto custa a renderização 3D de um produto em quatro tabelas de preços públicas, quando compensa uma fotografia e como fazer a primeira no Blender.`

El alemán dice "Anleitung" porque "Blender-Schritte" suena traducido; Blender va en la descripción. En portugués, el texto debe usar también "render 3D", que es como lo dice la guía de Blender MCP.

**Enlaces hacia esta guía**, tres por idioma, puestos el 26-dic-2026. Son los tres del brief: siguen encajando y no habían recibido enlaces en las últimas guías. Hasta el 2 de febrero salen como texto y las frases se entienden igual:

- `3d-modeling-cost`, "What are you paying for?": párrafo propio al final. El modelo y la imagen se piden en líneas distintas.
- `blender-mcp-product-workflow`, "What should the first instructions say?": párrafo propio al final, para elegir a mano la luz y las muestras.
- `product-photography-lighting`, "Why does lighting matter for a 3D model too?": párrafo propio tras los dos fallos de luz.

**Enlaces internos que salen, para traducir**

| en                                            | es                                             | de                                              | fr                                        | it                                            | pt                                           |
| --------------------------------------------- | ---------------------------------------------- | ----------------------------------------------- | ----------------------------------------- | --------------------------------------------- | -------------------------------------------- |
| `/learn/3d-modeling-cost`                     | `/es/guias/cuanto-cuesta-un-modelo-3d`         | `/de/ratgeber/kosten-3d-modell-erstellen`       | `/fr/guides/prix-modelisation-3d-produit` | `/it/guide/costo-modello-3d-prodotto`         | `/pt/guias/custo-modelo-3d-de-produto`       |
| `/learn/blender-mcp-product-workflow`         | `/es/guias/blender-mcp-flujo-producto`         | `/de/ratgeber/blender-mcp-claude`               | `/fr/guides/blender-mcp-claude`           | `/it/guide/blender-mcp-claude`                | `/pt/guias/blender-mcp-claude`               |
| `/learn/product-photography-lighting`         | `/es/guias/iluminacion-fotografia-de-producto` | `/de/ratgeber/beleuchtung-produktfotografie`    | `/fr/guides/eclairage-photo-produit`      | `/it/guide/illuminazione-fotografia-prodotto` | `/pt/guias/iluminacao-fotografia-de-produto` |
| `/learn/white-background-product-photography` | `/es/guias/fotografia-producto-fondo-blanco`   | `/de/ratgeber/produktfotos-weisser-hintergrund` | `/fr/guides/photos-produit-fond-blanc`    | `/it/guide/foto-prodotto-sfondo-bianco`       | `/pt/guias/fotografias-produto-fundo-branco` |
| `/learn/how-to-make-a-3d-model`               | `/es/guias/como-hacer-un-modelo-3d`            | `/de/ratgeber/3d-modell-erstellen`              | `/fr/guides/comment-faire-un-modele-3d`   | `/it/guide/come-creare-un-modello-3d`         | `/pt/guias/como-criar-um-modelo-3d`          |
| `/#try`                                       | `/es#try`                                      | `/de#try`                                       | `/fr#try`                                 | `/it#try`                                     | `/pt#try`                                    |
| `/pricing`                                    | `/es/precios`                                  | `/de/preise`                                    | `/fr/tarifs`                              | `/it/prezzi`                                  | `/pt/precos`                                 |

Las siete existen en los seis idiomas, así que de, fr, it y pt no necesitan ningún arreglo. No añadir `/3d-viewer`, `/3d-converter` ni `/models`: solo existen en inglés y español.

**Botones de Easy Render**, copiados de `apps/web/messages`:

| en                | es                  | de                       | fr                 | it                 | pt                      |
| ----------------- | ------------------- | ------------------------ | ------------------ | ------------------ | ----------------------- |
| Upload a photo    | Subir una foto      | Foto hochladen           | Importer une photo | Carica una foto    | Carregar uma fotografia |
| Correct the views | Corregir las vistas | Ansichten korrigieren    | Corriger les vues  | Correggi le viste  | Corrigir as vistas      |
| Fix one view      | Corregir una vista  | Eine Ansicht korrigieren | Corriger une vue   | Correggi una vista | Corrigir uma vista      |
| Create 3D model   | Crear modelo 3D     | 3D-Modell erstellen      | Créer le modèle 3D | Crea il modello 3D | Criar o modelo 3D       |
| Size              | Tamaño              | Größe                    | Taille             | Dimensioni         | Tamanho                 |

**Fuentes, comprobadas el 26-dic-2026.** Las doce abren y los precios coinciden con la guía. La página de Martin Edwards rechazó una comprobación automática (403) y se leyó con otra herramienta: que alguien la abra a mano antes de publicar. En las traducciones cambia el idioma:

- Google: `support.google.com/merchants/answer/6324350?hl={es,de,fr,it,pt-PT}`, como en las demás guías.
- Etsy: `help.etsy.com/hc/{es,de,fr,it,pt}/articles/115015663347`.
- Blender: `docs.blender.org/manual/{es,de,fr,it,pt}/latest/…`. Abren; puede haber partes sin traducir.
- Lampyre: `www.lampyre.net/tarifs/` en francés. Navir, Render Roll, Marjoram, 3Dstudio.co y Martin Edwards, en inglés en todos los idiomas y con sus monedas sin convertir.

**Enlaces a estudios y `nofollow`.** `lib/blog/markdown.tsx` pone `noopener noreferrer` en todos los enlaces externos y no tiene forma de marcar uno como `nofollow`. Las otras guías enlazan igual a Meshy, Tripo o Brandboom. Google dice que un enlace editorial normal no necesita `rel`, y reserva `sponsored` para los pagados. Aquí son fuentes de un precio, así que no hace falta. Cambiaría si algún estudio pagara o hubiera afiliación.

## Depth gate

27 dic 2026, revisor independiente: FAIL con seis puntos, todos aplicados tal como los propuso (PASS condicionado a ello). Siguió los pasos por script en Blender 5.2.3 con otros dos modelos.

1. Tras importar, el producto era un punto en la pantalla y las medidas de un modelo en varias partes eran las de una sola: **Frame Selected**, visor para la medida total y cómo mover la vista en un portátil.
2. Cámara y luz: giros con **Orbit Right** y **Orbit Up**, alejar la cámara, y la luz ya está seleccionada.
3. El campo se llama **View** dentro de **Color Management**, no «View Transform».
4. La comparación con la foto usaba solo la tarifa más cara: ahora da los dos extremos.
5. Faltaba pulsar **Save size** en nuestra app.
6. Un producto blanco puede necesitar la luz a 0.

El objeto de prueba final son unos auriculares modelados para la guía, no la butaca de «First-hand data». Sin comprobar: Windows, un equipo sin tarjeta gráfica y los pasos hechos a mano con ratón.

## Native review

27 dic 2026. Un revisor nativo por idioma, distinto de quien tradujo: es, de, fr, it y pt en PASS. Cambios tardíos del inglés, ya en los seis: ángulo de la cámara explicado, confirmar al borrar el cubo, qué es «hardware» para Google, rango completo de Lampyre, pestañas de Blender con icono y qué es un archivo CAD.

Antes de publicar (semana del 2 de febrero): reabrir las cuatro tarifas y la de Martin Edwards (esta, a mano: rechazó un acceso automático). Opcional: añadir un estudio español con tarifa publicada.
