# product-photography-cost

## Intent and goals

- Fecha: 2027-02-04 (calendario propuesto, dos por semana)
- Topic: `photography`
- Título EN: `Product photography pricing: what nine studios charge`
- Descripción EN: `What product photography costs per photo, per product and per day, from public price lists, plus a worksheet for your real cost per approved image.`

| Idioma     | Keyword principal              | Volumen/KD     | Slug                            |
| ---------- | ------------------------------ | -------------- | ------------------------------- |
| en         | product photography pricing    | 500/8 (US)     | `product-photography-cost`      |
| es         | tarifas fotografia de producto | 30/sin KD (ES) | `precio-fotografia-de-producto` |
| de         | produktfotografie preise       | 100/0 (DE)     | `produktfotografie-preise`      |
| fr         | tarif photo produit            | 0/sin KD (FR)  | `tarif-photo-produit`           |
| it         | prezzi fotografia prodotti     | sin dato       | `prezzi-fotografia-prodotti`    |
| pt (pt-PT) | preço fotografia de produto    | sin dato       | `preco-fotografia-de-produto`   |

Secundarias con dato:

- US: product photography cost 200/0, how to price product photography 150/4, amazon product photography 600/1.
- DE: produktfotografie kosten 70/0. ES: fotografia de producto precio 20/0. FR: photo produit prix 0/sin KD.
- Contexto sin intención de precio: FR photographe packshot 200/0, IT still life fotografia 450/0.
- Sin volumen encontrado: product photography rates, how much does product photography cost.

**Intención.** Comercial. Quien vende muebles, decoración o producto físico tiene un presupuesto delante, o va a pedirlo, y quiere saber si es razonable y qué falta en él. La keyword principal habla de "pricing": el título y la entrada dicen "pricing", y el H2 de la tabla recoge "cost" (cambiado el 27-dic-2026).

**Límite con otras guías.** `product-photography-for-ecommerce` enseña a hacer las fotos. `ai-product-photography` dice qué edición con IA es segura. `3d-modeling-cost` pone precio al modelo 3D y ya usa una tabla de 160 entre 3: no repetirla. Aquí solo se habla del coste de la **foto aprobada**.

| Objetivo del lector                         | Cómo lo mide                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------- |
| Comparar presupuestos en la misma unidad    | Todas las ofertas quedan en "coste por imagen aprobada", sin impuestos y en su moneda |
| Encontrar lo que falta en la tarifa         | Las diez líneas de la hoja están rellenas o marcadas "incluido"                       |
| Elegir vía: por foto, por día, en casa o IA | Calcula el punto de equilibrio y lo compara con su número de fotos                    |

## Methods

### A. Hoja de cálculo: coste por imagen aprobada

1. **Cuenta imágenes, no productos.** `imágenes = productos × vistas`. Añade detalles y variantes.
2. **Busca el tramo.** Aplica el precio del tramo que corresponde a tu pedido completo.
3. **Compara con el pedido mínimo.** Paga el mayor: mínimo o imágenes por precio.
4. **Suma cuota de sesión y extras.** Transparencias, maniquí invisible, reflejos, nombres de archivo, urgencia.
5. **Suma los envíos.** Ida, vuelta, seguro y embalaje.
6. **Pon precio a tus horas.** Lista de tomas, embalaje, revisión y subida.
7. **Añade las repeticiones que pagas tú.** Separa las que corrige el estudio dentro del precio.
8. **Divide por las imágenes aprobadas,** no por las encargadas.
9. **Deja el impuesto aparte.** Compara neto con neto y apunta el IVA, VAT o sales tax en otra línea.

| Entrada                                | Qué escribir                                        |
| -------------------------------------- | --------------------------------------------------- |
| Productos (P) y vistas (V)             | Imágenes encargadas = P × V                         |
| Precio por imagen (p)                  | El del tramo de tu pedido                           |
| Pedido mínimo (M)                      | 0 si no hay                                         |
| Cuota de sesión (S)                    | Reserva, preparación o estudio                      |
| Extras (E)                             | Retoque especial, transparencia, urgencia, derechos |
| Envíos (T)                             | Ida, vuelta y embalaje                              |
| Horas propias (h) y coste por hora (c) | Coste interno, no salario neto                      |
| Repeticiones de pago (R)               | Imágenes repetidas × precio, más su envío           |
| Imágenes aprobadas (A)                 | Las que publicas                                    |
| Impuestos                              | Línea aparte                                        |

Fórmula: `coste por imagen aprobada = (S + max(M, P × V × p) + E + T + h × c + R) / A`

En la vía por día, `max(M, P × V × p)` se cambia por `días × tarifa diaria`. En casa, por `equipo repartido entre las imágenes que hará + consumibles`.

### B. Ejemplo resuelto

Rotular en la guía: **"Example. The studio prices are published; the other inputs are ours."**

12 productos, 3 vistas: 36 imágenes. Lista de pro-ducto (Alemania), neto, sin 19 % de IVA.

| Línea                              | Cuenta                             | Importe      | Origen                              |
| ---------------------------------- | ---------------------------------- | ------------ | ----------------------------------- |
| Fotos con recorte y retoque        | 36 × 14,90 €                       | 536,40 €     | Publicado                           |
| Envío de ida                       | 1 paquete                          | 15,00 €      | Supuesto                            |
| Devolución                         | 2 paquetes de hasta 10 kg × 8,90 € | 17,80 €      | Publicado                           |
| Horas propias                      | 5 h × 25 €                         | 125,00 €     | Supuesto                            |
| Repeticiones por un cambio nuestro | 4 × 14,90 €                        | 59,60 €      | Precio publicado, cantidad supuesta |
| Envío de las repeticiones          | 7,50 € de ida + 6,90 € de vuelta   | 14,40 €      | Ida supuesta, vuelta publicada      |
| **Total**                          |                                    | **768,20 €** |                                     |
| Imágenes aprobadas                 | 34 de 36                           |              | Supuesto                            |
| **Coste por imagen aprobada**      | 768,20 / 34                        | **22,59 €**  |                                     |

La tarifa dice 14,90 € y el coste real del ejemplo es 22,59 €: un 52 % más. Es el resultado de estos supuestos, no una regla del sector.

### C. Listas de precios públicas

Leídas en la web de cada empresa el 24-dic-2026. Moneda publicada, sin conversión.

| Empresa (lugar)                                          | Precio y unidad                                                                                                    | Qué incluye o qué va aparte                                                                                              | URL                                                                                         |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| **ProductPhotography.com** (US, Las Vegas)               | Por foto en blanco: $59 (1 a 9), $49 (10 a 29), $45 (30 a 49), $39 (50 a 69), $36 (70 a 99), $33 (100 o más)       | Preparación, color y retoque menor. Transparencia +$9, maniquí +$30, mano +$35, urgencia $20 por foto con mínimo de $200 | https://www.productphotography.com/seamless-white-background/                               |
| **soona** (US)                                           | $39 por foto + $149 de estudio por reserva para no miembros                                                        | Un retoque ligero. Edición premium desde $9 por foto. Las cuotas de $13 y $49 al mes quitan los $149                     | https://soona.co/pricing                                                                    |
| **Shootify** (US, Miami)                                 | Por foto en blanco, producto sencillo: $48 (1 a 10), $39 (11 a 70), $36 (71 a 299), $34 (300 o más)                | Estilismo. Retoque +$5, nombre de archivo +$1, urgencia +50 % (+100 % con menos de 11 fotos)                             | https://shootify.us/ecommerce-product-photography-prices/                                   |
| **Lars Miller Media** (US, sur de Florida)               | $90 por imagen en blanco, mínimo 10. Con estilismo desde $400                                                      | Edición y licencia web, redes y marketing. Anuncios de pago, embalaje e impresión aparte                                 | https://larsmillermedia.com/product-photography-pricing/                                    |
| **Neil van Niekerk** (US, Nueva Jersey)                  | Sesión $200 + $65 por foto de un artículo; +$35 por ángulo                                                         | Uso ilimitado. Cristal o reflejos: sesión $250 y $90 por foto                                                            | https://neilvn.com/product-photography-pricing/                                             |
| **Névé Studios** (UK, Hampshire)                         | £36 por imagen con menos de 11, hasta £9.75 con 170 o más, + VAT                                                   | Mínimo £200 + VAT. Devolución asegurada £20 + VAT. Joyería y textil, el doble                                            | https://neve.studio/faq/                                                                    |
| **Martin Edwards** (UK)                                  | Por imagen: £35 (1 a 5), £32 (6 a 10), £28 (11 a 20), £24 (21 a 30), £20 (31 a 40), + VAT. Día de estudio £700     | Fondo sencillo y edición básica. Retoque extra £60 por hora                                                              | https://martinedwards.photography/pricing/                                                  |
| **dijitul** (UK, Mansfield)                              | Desde £25 + VAT por imagen. Medio día £295, día £495                                                               | Licencia incluida. Desplazamiento aparte                                                                                 | https://dijitulmedia.co.uk/product-photography/                                             |
| **Studio Essex** (UK, Tiptree)                           | £145 la hora, £495 medio día, £900 día, sin VAT                                                                    | Anuncia hasta 10, 40 y 100 productos. Edición en 24 h £120                                                               | https://www.studioessex.co.uk/services/product-photography                                  |
| **3W FOTO** (Alemania, Leipzig)                          | Desde 12 € por imagen recortada, neto                                                                              | Mínimo 150 €. Incluye recorte, retoque, color, PNG y JPG                                                                 | https://www.3wfoto.de/preise/                                                               |
| **product picture** (Alemania)                           | 8 € estándar, 13 € premium, neto                                                                                   | Precios a partir de 100 fotos. Menos de 5: +60 € de preparación. Envío aparte                                            | https://productpicture.de/produktfotografie-kosten/                                         |
| **pro-ducto** (Alemania)                                 | 14,90 € foto sencilla con recorte y retoque; 22,90 € foto estándar; estudio 125 € la hora, neto                    | Devolución 6,90 € (5 kg), 8,90 € (10 kg), 13,90 € (20 kg), 16,90 € (30 kg)                                               | https://pro-ducto.com/preise-und-leistungen/gesamtpreisliste-fotografie-und-bildbearbeitung |
| **Vivra Estudio** (España, Madrid)                       | Fondo blanco: 19 € (menos de 15), 16 € (15 a 40), 12 € (más de 40), sin IVA. Bodegón de 36 € a 22 €                | Desplazamiento y procesado. Cristal, metal y comida pueden variar                                                        | https://vivraestudio.com/fotografia-producto-precios/                                       |
| **RN Fotógrafos** (España, Mérida)                       | 15 € (10 a 25), 10 € (26 a 50), 8,50 € (51 a 100), 6,50 € (101 a 500), 4,50 € (501 a 1.000), 3,50 € (más), sin IVA | Mínimo 150 €. Posproducción y archivo web. Desplazamiento 0,25 € por km                                                  | https://rnfotografos.es/tarifas/                                                            |
| **Marszal Studio** (Polonia, Varsovia; página en alemán) | 9 € por packshot, neto; retoque premium +9 €                                                                       | Una ronda de cambios y uso ilimitado. El cliente paga el mensajero en ambos sentidos                                     | https://marszalstudio.pl/de/produktfotografie-preise/                                       |

Una frase obligatoria en la guía: son listas que se publican, no una muestra del mercado. No calcular media ni mediana con ellas.

### D. El mismo pedido en cada lista

36 imágenes sencillas en blanco, solo tarifa: sin envíos, extras ni impuestos.

| Estudio                  | Cuenta          | Total         |
| ------------------------ | --------------- | ------------- |
| Shootify                 | 36 × $39        | $1,404        |
| soona, sin cuota mensual | 36 × $39 + $149 | $1,553        |
| ProductPhotography.com   | 36 × $45        | $1,620        |
| Lars Miller Media        | 36 × $90        | $3,240        |
| Martin Edwards           | 36 × £20        | £720 + VAT    |
| dijitul, precio "desde"  | 36 × £25        | £900 + VAT    |
| 3W FOTO, precio "desde"  | 36 × 12 €       | 432 € neto    |
| pro-ducto                | 36 × 14,90 €    | 536,40 € neto |
| RN Fotógrafos            | 36 × 10 €       | 360 € sin IVA |
| Vivra Estudio            | 36 × 16 €       | 576 € sin IVA |

Supuesto: el precio del tramo se aplica a todas las fotos del pedido. PENDIENTE confirmar con Martin Edwards y RN, cuyas páginas no lo aclaran.

### E. ¿Por foto o por día?

Punto de equilibrio: `imágenes = tarifa diaria / precio por imagen`.

- dijitul: £495 / £25 = 19,8. Desde **20 imágenes** aprobadas, el día sale a menos por foto.
- Martin Edwards: £700 / £20 = **35 imágenes**.
- Studio Essex: £900 entre 100 productos son £9 por producto **solo si** se llega al máximo que anuncia. Con 40 productos en ese día son £22.50.

El día no garantiza un número de fotos terminadas. Pedir por escrito cuántas finales incluye y si la edición va dentro.

### F. Comparar las vías

| Vía                    | Qué pagas                    | Cuándo conviene                                        | Cuándo falla                                                                |
| ---------------------- | ---------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------- |
| Por foto               | Tramo + mínimo + extras      | Productos parecidos y lista cerrada                    | Pocas fotos: el mínimo manda                                                |
| Por producto o paquete | Número fijo de vistas        | Marketplace con galería fija                           | Pagas vistas que no usas                                                    |
| Por día                | Tiempo de estudio            | Muchas piezas preparadas y un guion                    | Llegar sin ordenar: pagas la espera                                         |
| En casa                | Equipo + horas               | Novedades frecuentes y piezas grandes, caras de enviar | Nadie cuenta las horas                                                      |
| IA desde una foto      | Generación + revisión humana | Vistas y fondos a partir de una buena foto real        | La imagen no coincide con el producto: se descarta y cuenta como repetición |

**En casa.** No dar un presupuesto de equipo sin fuente. Usar la hoja: equipo dividido entre las imágenes previstas, más horas por coste interno. El lector pone sus cifras.

**IA con Easy Render.** Las "product views" son nueve fotos de producto a partir de una sola, en un ZIP, y cada una se puede pulir. En la hoja entran como `precio del juego / vistas aprobadas`, más el tiempo de revisión. **Precio solo mediante token.** Hoy no hay token para este producto en `apps/web/lib/blog/posts.ts`: PENDIENTE (desarrollo) crear, por ejemplo, `{{productViewsCredits}}`. Hasta entonces, enlazar a `/pricing` sin cifra. `{{renderCredits}}` es el precio del modelo 3D y no sirve aquí.

## Errors

| Síntoma                                            | Causa                                           | Arreglo                                                |
| -------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------ |
| La factura supera "precio × fotos"                 | Pedido mínimo, cuota de sesión o extras         | Pedir el total cerrado con esas líneas visibles        |
| El presupuesto barato acaba siendo el caro         | Se comparó tarifa, no imagen aprobada           | Pasar los dos por la misma hoja                        |
| Dos ofertas parecen iguales y difieren en el total | Una es neta y otra lleva impuesto               | Comparar neto con neto                                 |
| Cada foto pequeña cuesta mucho                     | Pedido por debajo del mínimo o del primer tramo | Agrupar referencias en un envío                        |
| Un cargo por cristal, espejo o metal               | La tarifa era de producto mate sencillo         | Declarar material y mandar una foto con el móvil antes |
| Las fotos no sirven para anuncios o embalaje       | La licencia cubría solo web y redes             | Pedir usos, países y plazo por escrito                 |
| Hay que repetir media tanda                        | No se aprobó una foto de muestra                | Aprobar una pieza y su encuadre antes del resto        |
| La devolución no estaba prevista                   | Nadie preguntó por el envío de vuelta           | Apuntar ida, vuelta, seguro y quién embala             |
| El día de estudio rinde poco                       | Piezas sin limpiar ni ordenar                   | Preparar lista de tomas y agrupar por tamaño y luz     |

## First-hand data

### Hecho el 24-dic-2026

- **Quince listas de precios** abiertas en la web de cada empresa: cinco de US, cuatro de UK, tres de Alemania, dos de España y una de Polonia.
- **Mismo pedido en diez listas** (tabla D). Es cálculo propio con precios publicados.
- **Ejemplo completo** (tabla B): `36 × 14,90 + 15 + 17,80 + 125 + 59,60 + 14,40 = 768,20`; `768,20 / 34 = 22,59`. Comprobado con Python.
- **Observación de las listas:** las cuotas y mínimos cambian el orden. En soona, una sola foto sin cuota mensual son $39 + $149 = $188; con 36 fotos salen a $43.14 cada una.

### En el repo

- `packages/core/src/product-views.ts`: nueve fotos por juego, entregadas en ZIP.
- `packages/harness/src/pricing.ts`: precio de las product views. No copiar la cifra.
- `apps/web/content/blog/en/ai-product-photography.md`, sección "How does Easy Render use AI on a product photo?": describe el producto; enlazar, no repetir.

### PENDIENTE antes de redactar

- PENDIENTE (desarrollo): token de precio para product views.
- PENDIENTE (Jorge): si tiene facturas reales de fotografía propias y quiere usarlas, un caso real sustituiría los supuestos del ejemplo. Solo con su permiso.
- PENDIENTE (redactor): publicar la hoja como descarga (CSV o Google Sheet) y probar la fórmula con el ejemplo. Debe dar 22,59.
- PENDIENTE (redactor): reabrir las quince páginas el día de publicación y poner la fecha en la tabla. La de Martin Edwards no muestra fecha de actualización.
- PENDIENTE (nativo): revisar los términos IT y pt-PT.

## Sources

Todas leídas el 24-dic-2026.

| Fuente                                                                                                 | Hecho exacto                                                                                                          |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| ProductPhotography.com: https://www.productphotography.com/seamless-white-background/                  | $59 por foto de 1 a 9; $33 a partir de 100. Leído 24-dic-2026                                                         |
| soona: https://soona.co/pricing                                                                        | $39 por foto; "Studio pass" de $149 por reserva para no miembros. Leído 24-dic-2026                                   |
| Shootify: https://shootify.us/ecommerce-product-photography-prices/                                    | Producto sencillo en blanco: $48, $39, $36 y $34 según tramo. Leído 24-dic-2026                                       |
| Lars Miller Media: https://larsmillermedia.com/product-photography-pricing/                            | "$90 per finished image with a ten-image minimum." Leído 24-dic-2026                                                  |
| Névé Studios: https://neve.studio/faq/                                                                 | £36 + VAT con menos de 11 imágenes, £9.75 + VAT desde 170; mínimo £200 + VAT; devolución £20 + VAT. Leído 24-dic-2026 |
| pro-ducto: https://pro-ducto.com/preise-und-leistungen/gesamtpreisliste-fotografie-und-bildbearbeitung | 14,90 € por foto sencilla; devolución de 6,90 € a 16,90 € según peso. Leído 24-dic-2026                               |
| product picture: https://productpicture.de/produktfotografie-kosten/                                   | "Die Listenpreise gelten ab 100 Fotos pro Auftrag." Leído 24-dic-2026                                                 |
| Marszal Studio: https://marszalstudio.pl/de/produktfotografie-preise/                                  | "Den Kurier beauftragen Sie selbst, in beide Richtungen." Leído 24-dic-2026                                           |
| RN Fotógrafos: https://rnfotografos.es/tarifas/                                                        | "Encargo mínimo 150€." Leído 24-dic-2026                                                                              |
| Resto de listas de la tabla C                                                                          | Una URL por fila, leídas el 24-dic-2026                                                                               |
| Etsy Help: https://help.etsy.com/hc/en-us/articles/115015663347                                        | Pide al menos una foto sin editar del artículo real sobre fondo real, con posibles excepciones. Leído 24-dic-2026     |
| Google Merchant Center: https://support.google.com/merchants/answer/6324350                            | "Your primary image must clearly display the exact item being sold." Leído 24-dic-2026                                |

Son fuentes primarias para el precio de cada empresa, no para "el mercado". No se pudo abrir la ficha del BLS sobre fotógrafos (403): no citar salario. Cronoshare devolvió 503. No se usan rangos de blogs sin fuente.

## SERP gaps

Resultados US para "product photography pricing". Abiertos hoy:

| Resultado                       | Qué cubre                                                                                        | Qué le falta                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| larsmillermedia.com (#2, DR 26) | Tarifa propia, calculadora, modelos de precio y consejos para ahorrar                            | Rangos de mercado sin fuente; otros países                                                                |
| nightjar.so (#4, DR 56)         | El mejor en método: "approved image", categorías de coste, dos tarifas y cálculo de 100 imágenes | Solo dos listas de estudio; nada de UK, Alemania o España; ejemplo sin repeticiones ni envíos con importe |
| shopify.com (#7, DR 97)         | Rangos por día y por imagen, factores y modelos de precio                                        | Sin fuente para los rangos, ni tarifas concretas ni hoja                                                  |
| productai.photo (#8, DR 57)     | Resumen de 22 tarifas de US y Europa, mínimos y extras                                           | No enlaza las tarifas por nombre: el lector no puede comprobarlas                                         |
| shootify.us (#9, DR 18)         | Tarifa propia muy detallada                                                                      | Es una sola empresa                                                                                       |

No abiertos: Reddit (#3) y YouTube (#10).

**Hueco que ocupamos.** Quince tarifas con nombre, país, unidad, inclusiones, URL y fecha; el mismo pedido calculado en diez; y una hoja que incluye envío, repeticiones y horas. No decir que somos los primeros en usar "coste por imagen aprobada": Nightjar ya lo hace.

## Creatives

1. **Hero.** `/blog/illustrations/product-photography-cost/hero.webp`. Objeto: cámara antigua de fuelle plegable. Fuente: generado. PENDIENTE (quien genera los heroes). Prompt:

   > Dark, technical 3D render, 16:9, 1280x720. One vintage folding bellows camera, opened, three-quarter view, resting on a dark glossy floor, split vertically in two halves. Left half in its real materials: worn black leatherette body, deep red leather bellows with crisp folds, aged nickel lens ring. Right half in matte grey clay with a fine white wireframe mesh over the surface. White rim light along both edges, charcoal-to-black radial gradient background, soft contact shadow and a faint floor reflection. The only accent colour is the deep red bellows. Sharp focus, realistic proportions, one object only. No text, no UI, no numbers, no logos, no engraved lettering, no measurements, no people.

   Pie: "Illustration, not an easyrender result: a folding camera shown half finished, half as a wireframe."
2. **Captura de una lista de precios real (imagen real).** Recorte de los tramos de ProductPhotography.com, con URL y fecha en el pie. PENDIENTE (redactor): hacer la captura y comprobar que solo muestra lo necesario para citar.
3. **Captura de la hoja rellena (imagen real).** El ejemplo de 22,59 €, con entradas publicadas y supuestas en columnas distintas. PENDIENTE (redactor): crear la hoja y capturarla.
4. **Gráfico "de la tarifa al coste real".** Cascada por imagen aprobada: fotos 15,78 €, envío y devolución 0,96 €, horas 3,68 €, repeticiones con su envío 2,18 €. Fuente: tabla B; las partes redondeadas suman 22,60 €, así que el total rotulado es 22,59 € con nota de redondeo.
5. **Tabla de quince tarifas.** HTML, ordenada por país. Fuente: tabla C.
6. **Gráfico de tramos.** Precio por foto según tamaño del pedido, un panel por moneda y sin convertir: ProductPhotography.com, Martin Edwards y RN Fotógrafos. Fuente: tabla C.
7. **Diagrama de decisión SVG.** Número de imágenes, tamaño de la pieza y frecuencia, hacia foto, día, en casa o IA. Fuente: tabla F.

## Outline and FAQ

1. **How much does product photography cost?** Respuesta en 40 a 60 palabras: ejemplos con nombre y moneda, y la idea de imagen aprobada. Sin media inventada.
2. **What do studios publish on their price lists?** Tabla de las quince, por país.
3. **What does the same 36-photo order cost?** Tabla D, solo tarifa.
4. **What does the price leave out?** Mínimos, cuota, retoque, envío, derechos, urgencia e impuestos.
5. **How do you work out your cost per approved image?** Entradas, fórmula y ejemplo de 22,59 €.
6. **Is it better to pay per photo or per day?** Punto de equilibrio con dijitul y Martin Edwards.
7. **When does in-house photography pay off?** La hoja con equipo y horas propias. Enlace a la guía de ecommerce.
8. **Where does AI fit in the budget?** Una buena foto real, vistas adicionales, revisión humana. Product views con token.
9. **What should you ask before you accept a quote?** Lista: fotos finales, retoque, mínimo, muestra, repeticiones, devolución, derechos, impuestos.

FAQ:

- How much should I pay per product photo?
- Why do studios charge a minimum order?
- Does the price include retouching and usage rights?
- Who pays for shipping products to the studio?
- Can AI replace a product photo shoot? (Etsy pide una foto real sin editar; la vista generada parte de una foto real.)

**Enlaces**

- Enlaza a: `product-photography-for-ecommerce` (hacerlo en casa), `ai-product-photography` (qué revisar en una imagen con IA), `product-photography-angles` (decidir cuántas vistas), `3d-product-rendering` cuando se publique (precio de un render). Página de producto: `/pricing`.
- Enlazan aquí: puestos en inglés el 27-dic-2026, ver «SEO e interlinking».
  - `product-photography-for-ecommerce`, sección "What equipment do you need for ecommerce product photography?": comparar equipo propio con encargo.
  - `ai-product-photography`, sección "What can AI product photography do today?": el coste de la foto tradicional.
  - `product-photography-angles`, sección "How many photos should a product page have?": cada vista multiplica el presupuesto.
  - `3d-modeling-cost`, sección "Which costs do teams forget?", punto "Re-shoots".

## SEO e interlinking (fase 4)

27-dic-2026. La herramienta de búsqueda solo da resultados de EE. UU., sin posiciones. **Las páginas de resultados de España, Alemania, Francia, Italia y Portugal siguen sin ver.**

**Búsquedas y qué sale**

| Búsqueda                                                      | Qué sale                                                                 | Qué parte de la guía responde                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------- |
| product photography pricing                                   | Shopify, HoneyBook, Shotkit, soona, Snappr, Twine: guías de rangos       | El título, la apertura y la tabla de nueve tarifas |
| product photography cost per photo                            | Casi las mismas páginas                                                  | La misma tabla y la primera pregunta               |
| how much does product photography cost, day rate vs per image | Las mismas, más Squareshot                                               | "When is a day rate cheaper?"                      |
| how to price product photography                              | Guías para fotógrafos que fijan sus tarifas (HoneyBook, Format, Jotform) | Ninguna. No perseguirla: es otro lector            |

**Qué puede ganar.** Shopify y Twine dan rangos sin tarifas de estudios, y Snappr solo las suyas. Ninguna de las tres trae una hoja sin correo. Snappr es la más parecida: ejemplo de 120 fotos, lo que falta en el presupuesto y precio por día. Nos separan las nueve tarifas con nombre y fecha, la hoja y el coste por imagen aprobada.

**Cambios hechos en el inglés**

- Título: "Product photography pricing: what nine studios charge". La palabra clave no estaba en él.
- H2 de la tabla: "How much does product photography cost? Nine price lists". Recoge "cost", que sale del título, y es la pregunta que se busca.
- H2 de las vías: "Should you pay per photo, per day or do it yourself?". El anterior no se entendía solo en el índice.
- H3: "What do product photos cost if you take them yourself?".

Descripción, apertura, orden, FAQ, precios y sumas quedan igual.

**Reparto entre páginas**

| Página                                 | Su trabajo                                  | Roce                                                                        |
| -------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------- |
| `product-photography-cost`             | Cuánto cuesta y cómo revisar un presupuesto |                                                                             |
| `product-photography-for-ecommerce`    | Hacer las fotos en casa                     | Ninguno mientras aquí no entren lista de equipo ni ajustes                  |
| `white-background-product-photography` | Conseguir el fondo blanco                   | "On white" solo describe la foto de las tarifas. No llevarlo a título ni H2 |
| `3d-product-rendering`                 | Precio del render                           | Allí, un solo fotógrafo como ejemplo, con enlace aquí                       |

**Slugs, títulos y descripciones.** Se confirman los seis slugs del brief.

| Idioma | Slug                            | Título (H1)                                                  |
| ------ | ------------------------------- | ------------------------------------------------------------ |
| en     | `product-photography-cost`      | Product photography pricing: what nine studios charge        |
| es     | `precio-fotografia-de-producto` | Tarifas de fotografía de producto: qué cobran nueve estudios |
| de     | `produktfotografie-preise`      | Produktfotografie-Preise: neun Studios im Vergleich          |
| fr     | `tarif-photo-produit`           | Tarif photo produit : les prix de neuf studios comparés      |
| it     | `prezzi-fotografia-prodotti`    | Prezzi della fotografia di prodotto: nove studi a confronto  |
| pt-PT  | `preco-fotografia-de-produto`   | Preço da fotografia de produto: nove estúdios comparados     |

- en: `What 36 product photos cost in nine public price lists, what the price per photo leaves out, and a free worksheet to check your own quote in minutes.`
- es: `Cuánto cuestan 36 fotos de producto en nueve tarifas públicas, qué deja fuera el precio por foto y una hoja de cálculo gratis para revisar tu presupuesto.`
- de: `Was 36 Produktfotos laut neun öffentlichen Preislisten kosten, was im Preis pro Foto fehlt und eine kostenlose Tabelle, mit der du dein Angebot prüfst.`
- fr: `Ce que coûtent 36 photos produit dans neuf grilles tarifaires publiques, ce que le prix par photo oublie et un tableur gratuit pour vérifier ton devis.`
- it: `Quanto costano 36 foto di prodotto in nove listini pubblici, che cosa resta fuori dal prezzo per foto e un foglio di calcolo gratis per il tuo preventivo.`
- pt-PT: `Quanto custam 36 fotografias de produto em nove tabelas públicas, o que fica fora do preço por foto e uma folha de cálculo grátis para o teu orçamento.`

**Enlaces hacia esta guía**, puestos en inglés el 27-dic-2026. Los traductores ponen la misma frase en el mismo sitio. Hasta el 4 de febrero salen como texto:

- `product-photography-for-ecommerce`, "What equipment do you need…?": párrafo nuevo tras la lista del equipo.
- `ai-product-photography`, "What can AI product photography do today?": párrafo nuevo al final.
- `product-photography-angles`, "How many photos should a product page have?": párrafo nuevo tras "five to seven".
- `3d-modeling-cost`, "Which costs do teams forget?": segunda frase del punto "Re-shoots".
- `3d-product-rendering`, "When is a photo the better choice?": párrafo nuevo tras la comparación con los cuatro renders ("For four renders with their model…"), para no cortarla.

**Enlaces internos que salen, para traducir**

| en                                            | es                                                | de                                              | fr                                           | it                                          | pt                                               |
| --------------------------------------------- | ------------------------------------------------- | ----------------------------------------------- | -------------------------------------------- | ------------------------------------------- | ------------------------------------------------ |
| `/learn/product-photography-angles`           | `/es/guias/angulos-fotografia-de-producto`        | `/de/ratgeber/perspektiven-produktfotografie`   | `/fr/guides/angles-photo-produit`            | `/it/guide/angolazioni-fotografia-prodotto` | `/pt/guias/angulos-de-fotografia-de-produto`     |
| `/learn/ai-product-photography`               | `/es/guias/fotografia-de-producto-con-ia`         | `/de/ratgeber/ki-produktfotografie`             | `/fr/guides/photo-produit-ia`                | `/it/guide/fotografia-prodotto-ia`          | `/pt/guias/fotografia-de-produto-com-ia`         |
| `/learn/product-photography-for-ecommerce`    | `/es/guias/fotografia-de-producto-para-ecommerce` | `/de/ratgeber/produktfotografie-onlineshop`     | `/fr/guides/photographie-produit-e-commerce` | `/it/guide/fotografia-prodotto-ecommerce`   | `/pt/guias/fotografia-de-produto-para-ecommerce` |
| `/learn/white-background-product-photography` | `/es/guias/fotografia-producto-fondo-blanco`      | `/de/ratgeber/produktfotos-weisser-hintergrund` | `/fr/guides/photos-produit-fond-blanc`       | `/it/guide/foto-prodotto-sfondo-bianco`     | `/pt/guias/fotografias-produto-fundo-branco`     |
| `/learn/how-to-make-a-3d-model`               | `/es/guias/como-hacer-un-modelo-3d`               | `/de/ratgeber/3d-modell-erstellen`              | `/fr/guides/comment-faire-un-modele-3d`      | `/it/guide/come-creare-un-modello-3d`       | `/pt/guias/como-criar-um-modelo-3d`              |
| `/learn/3d-product-rendering`                 | `/es/guias/render-de-producto`                    | `/de/ratgeber/3d-produktvisualisierung`         | `/fr/guides/rendu-3d-produit`                | `/it/guide/rendering-prodotto`              | `/pt/guias/renderizacao-3d-de-produto`           |
| `/pricing`                                    | `/es/precios`                                     | `/de/preise`                                    | `/fr/tarifs`                                 | `/it/prezzi`                                | `/pt/precos`                                     |

Dos llevan a una sección concreta, y el ancla cambia con el idioma:

| Idioma | En la guía de ángulos                                 | En la guía de IA                                         |
| ------ | ----------------------------------------------------- | -------------------------------------------------------- |
| en     | `#how-many-photos-should-a-product-page-have`         | `#how-do-you-check-an-ai-image-before-you-publish-it`    |
| es     | `#cuantas-fotos-debe-tener-una-ficha-de-producto`     | `#como-revisas-una-imagen-de-ia-antes-de-publicarla`     |
| de     | `#wie-viele-fotos-braucht-eine-produktseite`          | `#wie-prufst-du-ein-ki-bild-bevor-du-es-veroffentlichst` |
| fr     | `#combien-de-photos-mettre-sur-une-fiche-produit`     | `#comment-verifier-une-image-d-ia-avant-de-la-publier`   |
| it     | `#quante-foto-deve-avere-una-pagina-prodotto`         | `#come-controlli-un-immagine-ia-prima-di-pubblicarla`    |
| pt     | `#quantas-fotografias-deve-ter-uma-pagina-de-produto` | `#como-verificas-uma-imagem-de-ia-antes-de-a-publicar`   |

## Depth gate

FAIL con seis puntos, todos aplicados el 27 de diciembre de 2026; con ellos cuenta como PASS.

1. Alemania: €432 no era un precio para 36 fotos ("ab" de 3W FOTO es su escalón más bajo). Ahora €536.40 en la apertura y "By quote" en la tabla.
2. Se había dejado fuera la lista más cara: Lars Miller Media, USD 90 por foto. Ya está en el texto y en la FAQ.
3. La hoja se explica por sus pestañas y celdas (**Your order**, **Example**, **Session fee**).
4. Qué hacer si aún no se sabe cuántas fotos se repetirán: dos cuentas, €19.28 y €24.65 en el ejemplo.
5. Fotos con IA: la hoja ya divide entre las aprobadas; se corrigió la instrucción que dividía dos veces.
6. El Agente necesita créditos y una foto de menos de 4 MB: dicho en los pasos.

También: total de soona con fondo blanco puro, orden de los dos párrafos de escalones y dos recortes. Las sumas y los escalones se rehicieron y están bien.

**Semana de publicación:** reabrir las listas de precios y actualizar la fecha "27 December 2026" en los seis idiomas, en el diagrama de escalones y en la hoja.

## Native review

27 dic 2026. Un revisor nativo por idioma, distinto de quien tradujo: es, de, fr, it y pt en PASS. Cambios tardíos del inglés, ya en los seis: la jornada de Martin Edwards compensa a partir de 36 fotos, y RN Fotógrafos no indica el fondo, así que la apertura y la FAQ ya no dicen "sobre fondo blanco".

Las etiquetas de las hojas en es, de, fr, it y pt se cambiaron con sus propuestas. En italiano, la celda que cita la guía pasó a "Costo fisso di sessione" en los dos sitios.

## Checks

- Precios releídos en las webs de los estudios el 27 de diciembre de 2026.
- Hojas: 720 resultados recalculados en Apple Numbers iguales a los de una cuenta aparte. No abiertas en Excel ni en Google Sheets.
- Con el reloj en el 4 de febrero, las seis páginas dan 200 a 375 y 1280 px, sin desbordes, imágenes rotas ni anclas muertas.
- Las cifras de las 45 filas de tabla coinciden con el inglés.
