# line-sheet

## Intent and goals

- Fecha: sin asignar (la decide Jorge)
- Topic: `stores`
- Título EN: `Wholesale line sheet: free template and what to include`
- Descripción EN: `Free line sheet template in Excel, no email asked, plus the columns a wholesale buyer needs, a filled example, order terms and a 3D link for each piece.`

| Idioma     | Keyword principal   | Volumen/KD | Slug                            |
| ---------- | ------------------- | ---------- | ------------------------------- |
| en         | line sheet          | 800/2 (US) | `line-sheet`                    |
| es         | line sheet          | 30/0 (ES)  | `line-sheet-catalogo-mayorista` |
| de         | line sheet          | sin dato   | `line-sheet-grosshandel`        |
| fr         | line sheet          | 90/0 (FR)  | `line-sheet`                    |
| it         | line sheet          | 150/0 (IT) | `line-sheet-catalogo-ingrosso`  |
| pt (pt-PT) | catálogo por grosso | sin dato   | `catalogo-por-grosso`           |

Secundarias EN (US): line sheet template 250/0, wholesale line sheet 200/0, what is a line sheet 200/3, product line sheet 150/1, line sheet example 150/1, wholesale product catalog 150/0, how to make a line sheet 20/0. El potencial de tráfico de "line sheet" es 40 y el de "wholesale line sheet", 250: conviene que la guía responda a las dos.

Secundarias por mercado: ES linesheet 30/0, catalogo mayorista 10/sin dato, crear catalogo de productos 100/1; DE produktkatalog erstellen 150/0; FR linesheet 50/0, catalogue grossiste 20/sin dato, créer un catalogue produit 100/1; IT linesheet 100/1, creare catalogo prodotti 50/0. No optimizar para "crear catálogo de productos": en España ese resultado son herramientas de diseño (Canva, Flipsnack, Venngage), otra intención.

### Qué término usa cada mercado

| Idioma | Término en la guía                                                        | Precio de venta recomendado           | Pedido mínimo              | En qué se apoya                                                                                                      |
| ------ | ------------------------------------------------------------------------- | ------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| en     | line sheet                                                                | MSRP / RRP                            | MOQ, opening order minimum | Todos los resultados abiertos                                                                                        |
| es     | "line sheet", explicado como catálogo mayorista con precios y condiciones | precio de venta recomendado           | cantidad mínima de pedido  | Shopify ES usa "catálogo", "listas de precios" y "precio mayorista"; no usa "line sheet". PENDIENTE: revisión nativa |
| de     | Line Sheet, explicado como Großhandelskatalog mit Preisen                 | UVP (unverbindliche Preisempfehlung)  | Mindestbestellmenge        | WISEPIM DE usa "Line Sheet", "Orderliste" y "Großhandelskatalog"; Shopify DE usa "Preisliste"                        |
| fr     | line sheet, explicado como fiche de collection avec prix de gros          | prix de vente conseillé               | minimum de commande        | WISEPIM FR usa las dos; The Baltic Club FR usa "linesheet"                                                           |
| it     | line sheet, explicado como catalogo per l'ingrosso                        | prezzo al pubblico consigliato        | ordine minimo              | 2Slides IT usa "catalogo per l'ingrosso"; Shopify IT usa "listino prezzi" y MOQ                                      |
| pt     | catálogo por grosso; "line sheet" una sola vez, como término inglés       | preço de venda ao público recomendado | valor mínimo de encomenda  | Shopify pt-PT usa "catálogo de produtos por grosso". PENDIENTE: revisión nativa                                      |

### Intención

Quien busca quiere saber qué es, qué campos lleva y copiar un formato. No quiere un manual de venta mayorista. La guía da el archivo, explica cada columna y añade lo que falta en los resultados: los datos propios del mueble (medida montada, medida embalada, bultos, peso, acabado) y un QR por pieza.

### Objetivos del lector y cómo los mide

1. **Que la tienda pueda pedir sin preguntar.** Medida: preguntas recibidas antes del primer pedido, por tema (medidas, plazo, portes, mínimos). Cada pregunta repetida señala una columna o condición que falta.
2. **Que ningún pedido se corrija después.** Medida: pedidos devueltos a borrador por referencia, acabado o precio equivocados, entre pedidos recibidos.
3. **Saber qué piezas interesan.** Medida: visitas a la dirección de cada QR por referencia y feria, comparadas con las unidades pedidas de esa referencia.

## Methods

### 1. Decidir qué documento hace falta

| Documento        | Responde a                                      | Lleva precio mayorista | Cuándo usarlo                          |
| ---------------- | ----------------------------------------------- | ---------------------- | -------------------------------------- |
| Line sheet       | Qué puedo pedir, a cuánto y con qué condiciones | Sí                     | Tienda interesada, feria, reposición   |
| Catálogo         | Por qué me interesa la marca                    | Mejor en hoja aparte   | Primer contacto, prensa, interioristas |
| Lista de precios | Cuánto cuesta cada referencia                   | Sí                     | Cliente que ya conoce la colección     |
| Hoja de pedido   | Qué quiero y cuántas unidades                   | Sí, con total          | Cierre del pedido                      |

Indie Retail Academy distingue así las dos primeras: la line sheet dice cómo comprar y el catálogo, por qué.

### 2. Preparar la tabla maestra (el archivo descargable)

Una fila por combinación vendible de pieza y acabado. La hoja de cálculo es la fuente; el PDF se genera desde ella. Unidades fijas: centímetros, kilogramos, una sola moneda.

La fila de ejemplo es **EJEMPLO INVENTADO: ni la pieza ni los precios existen**. El archivo debe llevar la palabra `EXAMPLE` en la columna A de esa fila.

| Col. | Cabecera EN              | Obligatoria | Qué se escribe                                                    | Fila de ejemplo                     |
| ---- | ------------------------ | ----------- | ----------------------------------------------------------------- | ----------------------------------- |
| A    | Status                   | Sí          | `active`, `last units`, `discontinued`                            | `EXAMPLE`                           |
| B    | Photo                    | Sí          | Una foto del acabado de esa fila, fondo liso                      | foto de tres cuartos                |
| C    | SKU                      | Sí          | Código único por acabado; no se reutiliza                         | `EX-ST45-OAK`                       |
| D    | Product name             | Sí          | El mismo nombre que en la factura                                 | Example side table 45               |
| E    | Collection               | No          | Familia o temporada                                               | Example collection                  |
| F    | Material and finish      | Sí          | Material, acabado y código de muestra                             | Solid oak, matt oil, finish O1      |
| G    | Assembled W × D × H (cm) | Sí          | Siempre en ese orden; mejor tres columnas en el archivo           | 45 × 45 × 50                        |
| H    | Net weight (kg)          | Sí          | Pieza sin embalaje                                                | 6.9                                 |
| I    | Assembly                 | Sí          | `assembled`, `flat-packed`, minutos si se han medido              | flat-packed                         |
| J    | Cartons per unit         | Sí          | Número de bultos por unidad                                       | 1                                   |
| K    | Packed W × D × H (cm)    | Sí          | Por bulto; una línea por cada bulto                               | 52 × 52 × 18                        |
| L    | Gross weight (kg)        | Sí          | Por bulto, con embalaje                                           | 8.4                                 |
| M    | Packed volume (m³)       | Fórmula     | ancho × fondo × alto / 1.000.000                                  | 0.049                               |
| N    | Case pack                | Sí          | Unidades por caja de venta                                        | 1                                   |
| O    | MOQ                      | Sí          | Mínimo por referencia                                             | 4                                   |
| P    | Lead time                | Sí          | Días laborables desde qué momento                                 | 20 working days from deposit        |
| Q    | Wholesale price          | Sí          | Por unidad, sin IVA, moneda en la cabecera                        | €92.00                              |
| R    | Recommended retail price | Sí          | Decir si incluye IVA                                              | €219.00 incl. VAT                   |
| S    | 3D and AR page           | Recomendada | Enlace corto de la pieza; el PDF lo muestra como QR y como enlace | `https://example.com/p/EX-ST45-OAK` |
| T    | GTIN                     | No          | Solo si la pieza ya tiene código                                  | vacío                               |
| U    | Notes                    | No          | Uso interior, cuidado, piezas de recambio                         | Indoor use                          |

Comprobaciones de la fila, que la guía puede mostrar como cálculo:

- Volumen: 52 × 52 × 18 / 1.000.000 = 0,048672 m³, que se muestra como 0,049.
- Pedido mínimo de esa referencia: 4 × 92 = 368 €.
- Margen de la tienda: comparar 92 con 219 mezcla un precio sin IVA y otro con IVA. Con un IVA del 21 %, 219 / 1,21 = 180,99 €. El margen bruto teórico antes de portes es (180,99 − 92) / 180,99 = 49 %. Es aritmética del ejemplo, no una recomendación de margen.

### 3. Escribir el bloque de condiciones

Va en la primera página o en la última, siempre en el mismo sitio, y como segunda pestaña del archivo.

| Campo EN                | Qué se decide                          | Texto de ejemplo inventado            |
| ----------------------- | -------------------------------------- | ------------------------------------- |
| Valid from / until      | Caducidad de precios                   | 1 February to 31 July                 |
| Currency and VAT        | Moneda e impuesto                      | EUR, prices exclude VAT               |
| Opening order minimum   | Primer pedido                          | €500                                  |
| Reorder minimum         | Reposición                             | €250                                  |
| Payment                 | Depósito, plazo y medio                | 50% deposit, balance before dispatch  |
| Delivery term and place | Incoterm, edición y lugar              | DAP buyer's warehouse, Incoterms 2020 |
| Freight                 | Quién paga y desde qué importe         | Quoted per order                      |
| Lead time starts        | Hecho que inicia el plazo              | On receipt of deposit                 |
| Damage claims           | Plazo, fotos y embalaje                | Within 5 working days, with photos    |
| Returns                 | Qué se acepta                          | Faulty or wrong items                 |
| Manufacturer details    | Nombre, dirección postal y electrónica | Example Studio, postal address, email |
| How to order            | Un solo canal                          | Reply with the order form             |
| Contact                 | Persona y teléfono                     | Name, email, phone                    |

Tres decisiones que la guía debe explicar, con enlace a la fuente y la aclaración de que no es asesoría legal:

- **Plazo de pago en la UE.** La Directiva 2011/7/UE limita el plazo contractual entre empresas a 60 días naturales, salvo pacto expreso que no sea manifiestamente abusivo. Cada país puede ser más estricto.
- **Precio de venta.** Se escribe "recommended". El Reglamento (UE) 2022/720 permite recomendar un precio o fijar un máximo mientras no funcione como precio fijo o mínimo.
- **Datos del fabricante.** El Reglamento (UE) 2023/988 pide a quien vende a distancia mostrar nombre, dirección postal y electrónica del fabricante, identificación del producto con imagen y advertencias. Si la line sheet los trae, la tienda no tiene que pedirlos.

### 4. Elegir quién paga y arriesga el transporte

| Regla         | Qué asume el fabricante                      | Cuándo conviene                                                      | Cuándo falla                                    |
| ------------- | -------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------- |
| EXW + lugar   | Poner la mercancía a disposición en su local | Tienda local que recoge; la ICC lo recomienda para ventas nacionales | La tienda no tiene transportista                |
| DAP + destino | Llevarla hasta el destino pactado            | Marca pequeña que quiere dar un precio con entrega                   | Bulto sin medir: el porte se calcula mal        |
| DDP + destino | Lo anterior, con aduana e impuestos          | Cliente extranjero que quiere un único precio                        | El fabricante no puede gestionar la importación |

En envíos de carga en EE. UU., la clase NMFC depende de densidad, manipulación, apilado y responsabilidad, y va de 50 a 500. Por eso las columnas K, L y M no son opcionales.

### 5. Montar la página y el PDF

1. A4 para Europa y Letter para EE. UU., en vertical. Entre 4 y 6 piezas por página, el rango en el que coinciden Wholesale In a Box y Brandboom.
2. Cada ficha en el mismo orden: foto, nombre y SKU, acabado, medida montada, medida embalada y bultos, MOQ, plazo, precio mayorista, precio recomendado y QR.
3. Fotos con el mismo ángulo y la misma escala aparente. Una foto por acabado o una fila de muestras con código.
4. Dos versiones: PDF para enviar, menor de 10 MB (límite que aconseja PluckyReach; Wholesale In a Box propone 2 a 5 MB), y PDF para imprimir a 300 ppp.
5. Nombre con marca, colección, moneda y fecha: `brand-line-sheet-EUR-2027-02.pdf`. En el pie de cada página, la validez y el número de página.
6. Abrir el PDF en un teléfono y leer el precio más pequeño sin ampliar.

### 6. Añadir un QR por pieza a su página 3D y AR

1. Preparar la página de la pieza. Con Easy Render: subir una foto, revisar gratis la hoja de nueve ángulos con cuenta gratuita y sin tarjeta, y construir el modelo por {{renderCredits}} créditos. Escribir el ancho, el fondo o el alto en la pestaña Size para que GLB, USDZ y AR usen esa medida.
2. Poner el modelo público o compartido por enlace. El destinatario tiene que poder abrirlo.
3. Usar una dirección propia y corta por SKU, como `/p/EX-ST45-OAK`, que redirija a la página. Así el PDF ya enviado sigue valiendo si cambia el destino.
4. En papel, QR de 20 mm o más, con cuatro módulos blancos libres por cada lado. En el PDF, el mismo QR es además un enlace pulsable, porque quien lo lee en el móvil no puede escanear su propia pantalla.
5. Escribir al lado qué abre: `Scan to see it in 3D`.

El detalle de impresión pertenece a la guía `ar-qr-code`; aquí basta con el tamaño, el blanco y el enlace.

### Formatos: cuándo usar cada uno

| Formato               | A favor                                         | En contra                              | Úsalo si                                      |
| --------------------- | ----------------------------------------------- | -------------------------------------- | --------------------------------------------- |
| Hoja de cálculo       | Se filtra, se importa y no hay que copiar datos | Fea, y el precio se edita por error    | La tienda carga las referencias en su sistema |
| PDF                   | Se ve igual en todas partes y se imprime        | Caduca y no se corrige una vez enviado | Feria o correo de presentación                |
| Página web con acceso | Siempre actual                                  | Hay que mantenerla y dar acceso        | Hay pedidos cada semana                       |
| Marketplace mayorista | Trae compradores y cobra                        | Reglas y comisión de un tercero        | Se busca alcance, no solo un documento        |

## Errors

| Síntoma                                   | Causa                                       | Arreglo                                                                           |
| ----------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------- |
| La tienda pregunta si el precio lleva IVA | Dos precios sin etiqueta                    | Cabeceras `Wholesale, ex VAT` y `Recommended retail, incl. VAT`                   |
| El porte real supera el presupuestado     | Se dio la medida montada o faltaba un bulto | Medir y pesar cada bulto cerrado; una línea por bulto                             |
| Llega el acabado equivocado               | Un SKU para varios colores                  | Un SKU por acabado, el mismo en pedido, etiqueta y factura                        |
| El pedido llega con precios antiguos      | PDF sin validez ni versión                  | Fechas en cada página y versión en el nombre                                      |
| La tienda pide una sola unidad            | MOQ solo en las condiciones                 | MOQ en la ficha y mínimo de pedido en la hoja de pedido                           |
| Disputa por el plazo de entrega           | "4 weeks" sin punto de partida              | Decir desde cuándo cuenta: depósito, confirmación o fecha de temporada            |
| La tienda dice que se le impone el precio | Escrito como precio obligatorio             | `Recommended retail price`; la tienda fija el suyo                                |
| El QR abre una página de error            | Modelo privado o dirección cambiada         | Compartir por enlace, usar redirección propia y probar con un teléfono sin sesión |
| El PDF no llega o tarda en abrir          | Fotos a tamaño de cámara                    | Exportar una versión de envío menor de 10 MB                                      |

## First-hand data

Lo que existe:

- Cálculo local de QR con el paquete `qrcode` 1.5.4 del repo. Una dirección corta de 27 caracteres (`https://example.com/p/T-014`), nivel M, da versión 3 y 29 × 29 módulos. A 20 mm de símbolo, cada módulo mide 0,690 mm y hacen falta 2,8 mm de blanco por lado: el hueco en la ficha es de 25,5 mm.
- La misma prueba con una dirección de 107 caracteres con parámetros de campaña sube a 45 × 45 módulos y 0,444 mm por módulo a 20 mm. Es el argumento para la dirección corta por SKU.
- Modelos propios para las fotos de la página de muestra: `apps/web/public/showcase/coffee-table.glb` (326.872 bytes, 16.228 triángulos) y `table.glb` (4.013.804 bytes, 11.890 triángulos).
- La función de nueve fotos de producto desde una foto existe en `packages/core/src/product-views.ts` y entrega un ZIP: sirve para la columna Photo.
- Recuento de los resultados abiertos: siete explican los campos; solo CandleScience pide medidas y peso neto, y ninguno pide bultos ni medida embalada.

PENDIENTE antes de redactar:

- **PENDIENTE (redactor):** crear `line-sheet-template.xlsx` con tres pestañas (`Line sheet`, `Order terms`, `Order form`), la fila EXAMPLE, la fórmula de la columna M y listas desplegables en Status y Assembly. Abrirlo en Excel, Numbers y Google Sheets, y anotar el resultado. Ubicación propuesta: `apps/web/public/blog/`, enlazado desde la guía.
- **PENDIENTE (redactor):** exportar una página A4 de muestra y anotar su peso en versión envío y versión impresión.
- **PENDIENTE (Jorge):** enseñar la plantilla a una tienda o fabricante real y anotar qué columna falta o sobra. No publicar sus precios.
- **PENDIENTE (persona nativa):** término en ES y pt-PT.

## Sources

Las citas literales se leyeron con una herramienta que resume la página. Volver a abrirla antes de entrecomillar en la guía.

1. https://www.wholesaleinabox.com/growingsteadyblog/wholesale-line-sheet-101-guide: 4 a 6 productos por página, 5 a 15 páginas y archivo de 2 a 5 MB para correo. Leído 24-dic-2026.
2. https://www.brandboom.com/resources/how-to-make-a-line-sheet: 4 a 6 por página; precio mayorista y recomendado en la misma moneda; case pack, MOQ y ventana de entrega. Leído 24-dic-2026.
3. http://publications.europa.eu/resource/celex/32011L0007 (Directiva 2011/7/UE): art. 3(5), 60 días naturales; art. 3(3)(b), interés a los 30 días si no se fijó plazo; art. 6, mínimo de 40 € por costes de cobro. Texto completo leído 24-dic-2026.
4. http://publications.europa.eu/resource/celex/32022R0720 (Reglamento 2022/720): art. 4(a), precio máximo o recomendado permitido si no equivale a uno fijo o mínimo. Texto completo leído 24-dic-2026.
5. http://publications.europa.eu/resource/celex/32023R0988 (Reglamento 2023/988): art. 9(5) y 9(6), tipo, lote o serie y datos del fabricante; art. 19, datos en la oferta a distancia. Aplicable desde el 13 de diciembre de 2024. Texto completo leído 24-dic-2026.
6. https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/: EXW pone la mercancía a disposición en el local del vendedor y se aconseja para ventas nacionales; DAP y DDP llegan a destino. Leído 24-dic-2026.
7. https://www.nmfta.org/nmfc/: cuatro factores de la clase de carga y rango de 50 a 500. Leído 24-dic-2026.
8. https://www.qrcode.com/en/howto/code.html (DENSO WAVE): margen de cuatro módulos en todos los lados. Leído 24-dic-2026.
9. https://www.shopify.com/pt/blog/negocio-por-grosso: usa "catálogo de produtos por grosso" y "valor mínimo de encomenda". Leído 24-dic-2026.
10. https://wisepim.com/de/blog/line-sheet-vorlage-grosshandel y https://wisepim.com/fr/blog/line-sheet-vente-en-gros-modele: término y columnas en alemán y francés. Leído 24-dic-2026.

Fuentes añadidas en la segunda ronda, abiertas el 26-dic-2026:

11. https://academy.iccwbo.org/incoterms/article/incoterms-2020-exw-or-ddp/: aconseja FCA en vez de EXW y DAP en vez de DDP; en EXW la carga y el despacho de exportación son del comprador; en FCA, en el local del vendedor, carga el vendedor; en DAP y DDP descarga el comprador. Lleva aviso de que son opiniones del autor, no de la ICC.
12. https://www.irishstatutebook.ie/eli/1990/act/13/schedule/enacted/en/html (Convenio CMR, texto completo): art. 30, daño visible en la entrega y oculto por escrito en siete días, sin domingos ni festivos.
13. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1115-20260918 (EUDR consolidado): art. 2(15), 2(15b), 4(7), 5(3), 38 y anexo I. Cruzado con el anexo del Reglamento 995/2010, http://publications.europa.eu/resource/celex/32010R0995, que ya incluía los muebles de madera de 9403 y no los asientos de 9401: por eso el 30-jun-2027 solo vale para asientos.
14. https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm: venta a empresa de otro país de la UE sin IVA si el cliente tiene un NIF-IVA válido, con excepciones.
15. https://www.trade-tariff.service.gov.uk/subheadings/9403600000-80 (arancel del Reino Unido): 9403 60, "Other wooden furniture".
16. https://www.candlescience.com/how-to-create-a-wholesale-line-sheet-for-your-candle-or-soap-business/ y https://en.wikipedia.org/wiki/Line_sheet: medidas y peso neto; origen en la moda.

Ayuda de Canva (Bulk Create) y de Adobe (Data Merge): 403. La guía describe la combinación de datos sin nombrar pasos ni planes.

No se pudieron abrir y no se usa ningún dato suyo: ayuda y blog de Faire (403) y la página de GTIN de GS1 (403). Por eso la guía no explica las reglas del GTIN.

## SERP gaps

| Resultado              | Abierto               | Campos que enumera                                                                                                                    | Qué le falta                                                             |
| ---------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Wikipedia              | Sí                    | Empresa, variantes, tallas, colores, material, disponibilidad, SKU, precio mayorista, mínimo, envío, devoluciones                     | Ejemplo, plantilla; se limita a moda                                     |
| linesheet.io           | Sí                    | Es la página de un software de moda                                                                                                   | No explica campos                                                        |
| wholesaleinabox.com    | Sí                    | Portada, sobre la marca, 1 o 2 fotos, nombre, número, MSRP, precio mayorista, variantes, mínimos, plazo, pago, portes, hoja de pedido | Medidas, bultos, peso, QR; la plantilla llega con un minicurso           |
| indieretailacademy.com | Sí                    | Producto, precio, cantidad, pedido mínimo, umbral de portes pagados, contacto                                                         | Medidas, plazo, embalaje, archivo directo                                |
| brandboom.com          | Sí                    | Imagen por color, SKU, nombre, materiales, colores, tallas, mayorista, MSRP, case pack, MOQ, entrega; condiciones completas           | Medidas, bultos, archivo, QR                                             |
| pluckyreach.com        | Sí                    | SKU, nombre, mayorista, SRP, tallas, colores, tejido, MOQ, origen, entrega, cuidado, pago                                             | No se vio el archivo anunciado; el QR solo aparece como enlace en ferias |
| labels.io              | Sí                    | Foto, nombre, código, mayorista, RRP, tallas, colores, MOQ, fecha límite, moneda, plazos, devoluciones                                | Medidas, embalaje, archivo                                               |
| candlescience.com      | Sí                    | Nombre, descripción, materiales, medidas y peso neto, mayorista, recomendado, variantes, MOQ, plazos, transportistas, devoluciones    | Medida embalada, bultos, archivo, QR                                     |
| Pinterest              | Sin contenido legible |                                                                                                                                       |                                                                          |
| Etsy                   | No (403)              |                                                                                                                                       | Plantillas de pago                                                       |
| couturehomeandbody.com | No (429)              |                                                                                                                                       | Plantilla de pago                                                        |

Huecos que cubre esta guía:

1. Columnas para muebles y decoración: medida montada y embalada, bultos, peso bruto, montaje, código de acabado.
2. Un archivo que se descarga sin dar el correo, con fila de ejemplo.
3. Condiciones con la norma europea enlazada.
4. Un QR por pieza a su vista 3D y AR, con dirección propia que se puede corregir.
5. Aviso sobre comparar un precio sin IVA con otro que lo incluye.

## Creatives

1. **Hero:** `/blog/illustrations/line-sheet/hero.webp`. PENDIENTE de generar. Prompt: `Dark, technical 3D render, 16:9, 1280x720. A round wicker basket with two handles, split in two vertically: the left half in natural woven willow, the right half in matte grey clay with a fine white wireframe mesh following the weave. White rim light, charcoal-to-black radial gradient background, dark glossy floor with a contact shadow, warm willow brown as the only accent colour. No text, no UI, no numbers, no logos, no measurements, no people.` Pie: `Illustration, not an easyrender result: ...`
2. **Página de muestra real:** captura del PDF hecho con la plantilla, con datos marcados como ejemplo. Fuente: archivo propio. PENDIENTE.
3. **Render real:** `coffee-table.glb` en vista frontal recta, fondo liso, para la ficha de la página de muestra. No está en `images.ts`: hoy hay vistas de tres cuartos, contacto con el suelo y borde. Render local en Blender. PENDIENTE.
4. **Render real:** `table.glb` visto desde un extremo, para la segunda ficha. Comprobar que no coincide con las vistas laterales ya usadas. PENDIENTE.
5. **Diagrama `line-sheet-anatomy`:** una ficha con foto, identificación, medidas montadas, medidas embaladas, precios y QR. Gris, sin cifras. Nombre libre hoy.
6. **Captura de la hoja de cálculo** con las columnas A a L y la fila EXAMPLE. Fuente: archivo propio. PENDIENTE.
7. **Descargable:** `line-sheet-template.xlsx`.

## Outline and FAQ

1. **What is a wholesale line sheet?** Respuesta en 40 a 60 palabras y tabla frente a catálogo, lista de precios y hoja de pedido.
2. **What should each product row include?** Tabla de columnas, fila de ejemplo y descarga.
3. **Which measurements does a furniture buyer need?** Montada, embalada, bultos y peso, con la fórmula de volumen.
4. **How do you write the order terms?** Bloque de condiciones, pago, precio recomendado y datos del fabricante.
5. **Who pays for delivery?** EXW, DAP y DDP con un caso por regla.
6. **How do you lay out the PDF?** Piezas por página, dos versiones y prueba en el teléfono.
7. **How do you add a 3D and AR view to each piece?** Página, dirección propia, QR y enlace pulsable.
8. **What goes wrong with line sheets?** Tabla de errores.
9. **How do you know it works?** Preguntas, pedidos corregidos y visitas por SKU.

FAQ:

1. Is a line sheet the same as a catalog?
2. Should wholesale prices include VAT?
3. How do I make a line sheet in Excel?
4. How often should I update a line sheet?
5. Can I use one line sheet for several countries?

**Enlaces**

- Enlaza a: `furniture-product-page-best-practices` (medidas de la pieza y de sus cajas), `n8n-batch-3d-catalog` (tabla maestra por SKU), `ar-qr-code` cuando se publique (impresión del QR). Página de producto: `/ecommerce`.
- Deben enlazarla:
  - `n8n-batch-3d-catalog`, sección "What should each catalog row store?": la misma tabla alimenta la line sheet.
  - `furniture-product-page-best-practices`, sección "How do you show dimensions a shopper can use?", punto sobre separar la pieza de sus cajas.
  - `product-photography-angles`, donde habla de qué fotos enseñar: una foto coherente por referencia. El redactor elige la frase.

## Depth gate

```
Verdict: BACK TO STAGE 2
Date and session: 26-dic-2026, sesión independiente que no escribió el borrador
1 Methods ✗ falta cómo pasar la hoja a PDF, cómo crear el QR, cómo usar la hoja de pedido y qué hacer con tapizados
2 Goals ✗ la medida del objetivo 3 no funciona como está escrita
3 Errors ✓ ocho entradas concretas
4 Own point of view ✓ cálculo del QR, margen con y sin IVA, volumen montado frente a embalado
5 Sourced data ✗ los enlaces abiertos respaldan lo que se cita, salvo el recuento de guías; "most sheets mislead" no tiene fuente
6 No padding ✗ una FAQ y un cierre de sección repiten lo ya dicho
7 Originality ✓ medida embalada, bultos y peso por SKU; Excel directo sin correo; condiciones con normas de la UE; cálculo del margen con IVA; QR a 3D por pieza
8 Comparisons ✗ EXW, DAP y DDP omiten el despacho de exportación y el DAP choca con el ejemplo
9 Tone ✓ con las frases por retocar de abajo
10 Claims ✗ "share it by link" no existe para quien usa la web
11 Creatives ✗ la captura de la plantilla no es una captura y el diagrama de entrega asigna mal la frontera
12 Own output ✓
Items to fix: B1 a B12
```

**Bloquea**

- **B1. DAP con porte aparte.** "DAP buyer's warehouse, Incoterms 2020" y, debajo, "Quoted per order". Con DAP el fabricante paga el transporte hasta el destino, así que la tienda leerá 92 € como precio entregado. La propia guía dice de DAP "You want to quote one delivered price". Decidir una base: precio de lista en fábrica y porte cotizado aparte, o DAP con el porte incluido desde un importe. Cambiar guía y pestaña `Order terms`. Además se pide "the exact place" y el ejemplo no da ninguno.
- **B2. EXW, DAP y DDP sin exportación.** "Avoid it when: The shop has no carrier of its own" deja fuera el motivo principal: con EXW la carga y el despacho de exportación son del comprador (ICC Academy, la misma página que ya se enlaza, propone FCA). Con DAP el fabricante sí despacha la exportación. Tampoco se dice quién asume el riesgo en el viaje. En el diagrama, "Border and import" aparece entero como "Shop" en DAP: el paso debe ser solo importación.
- **B3. Daños.** "Within 5 working days, with photos" y "Yours has to be shorter" no bastan. En transporte internacional por carretera (CMR, art. 30) el daño visible se anota al recibir y el oculto se comunica por escrito en 7 días, sin domingos ni festivos. Falta: revisar y anotar en el albarán antes de firmar, y después el plazo para el daño oculto. Cambiar también la plantilla.
- **B4. Compartir por enlace.** "Make it public or share it by link" y "Share it by link" (tabla de errores). En la web solo existe "Show in public gallery" (`render-view.tsx`); `isLinkShared` solo lo activa la sincronización de tiendas (`catalog.ts`). Decir que hay que publicarlo y que entonces sale en la galería pública, algo que importa con una colección sin presentar.
- **B5. De la hoja al PDF.** "The spreadsheet is the master and the PDF comes from it, so a price changes in one place" no es cierto con los pasos dados: "lay out the pages in a design tool" obliga a copiar cada precio. Enseñar el traspaso (importar datos en Canva, combinación de datos en InDesign; comprobar plan y pasos) y una vía rápida para quien lo envía esta semana: imprimir la pestaña a PDF.
- **B6. Tapizados.** "Use one row for each piece and finish a shop can buy" no sirve para una silla con 40 telas. El sector usa grupos de precio por tela. Añadir la regla: una fila por grupo de precio y el código de tela en el pedido, con sitio para él en la hoja de pedido.
- **B7. Origen y código aduanero.** "This is every column" no incluye país de origen ni código HS, y la guía habla de DDP y de exportar. Añadir ambos a tabla y plantilla, el HS como opcional para envíos fuera de la UE.
- **B8. Madera y EUDR.** "Three of those lines touch EU rules", con roble en los ejemplos y fecha del 29-dic-2026. El Reglamento 2023/1115 se aplica desde el 30-dic-2026 a empresas grandes y medianas y a micro y pequeñas ya cubiertas por el EUTR; al resto, desde el 30-jun-2027 (web de la Comisión, leída hoy). El anexo I incluye muebles de madera (9403) y asientos de madera (ex 9401). Añadir un punto con enlace, revisado contra el texto vigente.
- **B9. Recuento.** "We compared seven line sheet guides": según este brief son seis guías y Wikipedia, que la frase anterior ya cita aparte. Corregir la cifra y nombrarlas.
- **B10. QR y visitas.** No se dice con qué crear el QR ni en qué formato exportarlo (SVG o PDF, nivel M). "Your short addresses count them" es falso si la redirección no registra visitas: decir cómo activarlo. "point to the price or the minimum, not to the piece" es una deducción sin prueba; dejarla en hipótesis.
- **B11. Hoja de pedido.** Se promete como una de las tres pestañas y no se explica. Contar que avisa de "Below MOQ", suma bultos, kilos y m³ y compara con el mínimo. Explicar también que la fila del segundo bulto deja precio y MOQ vacíos. Avisar de que hay que borrar las dos líneas inventadas del pedido.
- **B12. Imagen de la plantilla.** El alt "The line sheet template open as a spreadsheet" describe un dibujo hecho con las mismas filas (comentario en `images.ts`), no el archivo abierto. Hacer una captura real y, de paso, probar el archivo en Excel, Numbers y Google Sheets, pendiente en este brief.

**Mejoras opcionales**

- "density needs both figures" se lee como montada y embalada. Es volumen embalado y peso bruto. Y la clase NMFC es de carga fraccionada (LTL).
- Peso volumétrico: con divisor 5.000 (DHL Express), el bulto de 52 × 52 × 18 factura 9,7 kg, no 8,4. Es el mejor argumento para medir cajas.
- "Margin is where most sheets mislead": quitar "most sheets" o aportar dato (item 5).
- Relleno (item 6): la FAQ "How do I make a line sheet in Excel?" repite la tabla de columnas; "Fix the VAT label and the carton sizes first, because both change what the order costs" repite, y la etiqueta no cambia el coste.
- Frases con tono de máquina: "The format comes from fashion, and it shows", "A catalog makes a shop want the range; a line sheet lets it buy", "Do the sums before the buyer does", "One detail bites with heavy pieces".
- El límite de 60 días solo afecta a ventas a crédito; el ejemplo cobra antes de enviar. Decirlo.
- Pedir el NIF-IVA y validarlo en ventas dentro de la UE; la hoja de pedido ya tiene la casilla. El precio recomendado con IVA cambia de un país a otro.
- Contacto y marca en cada página: ni los pasos ni la página de muestra los llevan. La pestaña de condiciones tiene fila `Contact` y la tabla de la guía no.
- "A sample page made from the template": la plantilla no genera esa página. Mejor "laid out with the template's four example products".
- Diagrama de la ficha: falta el plazo de entrega. "The two sizes sit apart" no encaja con dos cajas contiguas. El alt del diagrama de entrega habla de "three lines" y son tres tarjetas.
- La fórmula de m³ llega a la fila 43. Con más filas, el volumen del pedido sale corto sin avisar.
- Un correo breve de envío a la tienda ayudaría a quien lo manda esta semana.

**Comprobado**

- Abiertos hoy: Wikipedia, linesheet.io, Wholesale In a Box, Indie Retail Academy y Brandboom (cinco primeros resultados legibles en EE. UU., Ahrefs 18-dic-2026; Pinterest omitido), más Plucky Reach, Labels y CandleScience. Ninguno pide bultos ni medida embalada.
- Plantilla: 25 columnas, fila de ejemplo y cálculos coinciden con la guía (0,049 m³, 368 €, 33,6 kg, 0,195 m³). Revisada con openpyxl, no abierta en Excel.
- Los cuatro QR de la página de muestra se leen y llevan a la dirección de su SKU.
- `claims.md` no está en este equipo y la guía de tono no tiene sección 5c: se usaron los prompts, el README y la 5b.

### Ronda 2

```
Verdict: BACK TO STAGE 2
Date and session: 26-dic-2026, segunda pasada de la misma sesión independiente
1 Methods ✗ las dos vías a PDF fallan si se siguen tal cual (N1 y N2)
2 Goals ✓
3 Errors ✓ nueve entradas concretas
4 Own point of view ✓ QR medido, margen con IVA, FCA como base única
5 Sourced data ✗ la regla del IVA omite una condición que su propia fuente pone (N3)
6 No padding ✓
7 Originality ✓ medida embalada y bultos, Excel directo, hoja de pedido que comprueba mínimos, normas de la UE, QR a 3D
8 Comparisons ✓ EXW, FCA, DAP y DDP con criterios y recomendación
9 Tone ✓
10 Claims ✓
11 Creatives ✓
12 Own output ✓
Items to fix: N1, N2, N3
```

**Bloquea (tres arreglos cortos)**

- **N1. La vía rápida pierde las condiciones.** "select the rows you filled in and print only that selection to PDF" deja fuera la pestaña `Order terms`: la tienda recibe precios sin validez, mínimo de pedido ni base FCA. Tampoco dice que la selección empiece en la cabecera. Pedir que se seleccione desde la fila de cabecera y que se envíe también `Order terms` en PDF.
- **N2. La importación no funciona con la plantilla tal cual.** "the tool repeats it for every row" tiene tres fallos: la segunda línea de una pieza con dos bultos sale como otra ficha, sin foto ni precio; las fotos pegadas en las celdas no se importan (InDesign pide la ruta del archivo, con `@` en la cabecera; Canva, imágenes subidas); y Canva crea una página por fila, no "four to six products per page". Decir que se prepare una copia con una fila por pieza y los dos bultos en ella, que las fotos se enlazan aparte y que la herramienta debe admitir varios registros por página, como InDesign.
- **N3. IVA dentro de la UE.** "says not to charge VAT if the customer has a valid EU VAT number, with some exceptions" omite que la mercancía tiene que salir hacia otro país de la UE, condición que sí está en la página enlazada. Pesa más con FCA, porque el transporte lo pone la tienda y el fabricante necesita la prueba. Añadir la condición y guardar la prueba del transporte (art. 45 bis del Reglamento de Ejecución 282/2011).

**Los 12 puntos de la ronda 1**

- Resueltos: B1, B2, B3, B4, B6, B7, B8, B10 y B11.
- B5: sustituido por N1 y N2.
- B9: cerrado por decisión. Siete guías, leídas por el editor SEO y ya nombradas. No repetí ese recuento.
- B12: cerrado por decisión. Alt y pie son honestos: "drawn from the same rows as the file".

**Mejoras opcionales**

- Daños con FCA: el riesgo del viaje es de la tienda, que reclama a su propio transportista; con DAP es del fabricante. Una frase lo aclara junto a "Ask the shop to tell you sooner than that".
- EUDR: "the business that first puts the piece on the EU market" también describe al operador posterior (downstream operator), que el párrafo siguiente excluye. Mejor "with wood that no due diligence statement covers yet". Con un fabricante de fuera de la UE, el operador puede ser la tienda que importa.
- Hoja de pedido: si se borran antes las filas EXAMPLE de `Line sheet`, las dos líneas del pedido pierden la marca y muestran "SKU not found". Decir que se vacíen primero.
- La nota de la plantilla sigue diciendo "One row per piece and finish"; falta "or price group".
- QR: indicar nivel M. Con nivel L, la dirección larga da menos módulos que los 45 × 45 citados.

**Comprobado**

- Incoterms: tabla, diagrama y pie coinciden entre sí y con la ICC.
- EUDR contra el texto consolidado de 18-sep-2026: fechas (art. 38), datos que guarda la tienda (art. 5.3), anexo I y excepción de los asientos para los pequeños. La guía lo cuenta bien: los muebles de 9403 estaban en el anexo del EUTR y los asientos de 9401 no.
- Hoja de pedido contra sus fórmulas: suma las unidades por SKU para el MOQ, compara con el mínimo de primer pedido o reposición y suma bultos, kilos y m³. La fórmula de volumen llega ya a la fila 313.
- Los cuatro QR de la página de muestra se leen.
- Pruebas del blog: 21 fallos, todos por traducciones que aún no existen.

### Ronda 3

```
Verdict: PASS
Date and session: 26-dic-2026, tercera pasada de la misma sesión independiente, solo sobre los pasajes cambiados
1 Methods ✓ N1 y N2 resueltos
2 Goals ✓
3 Errors ✓
4 Own point of view ✓
5 Sourced data ✓ N3 resuelto
6 No padding ✓
7 Originality ✓
8 Comparisons ✓
9 Tone ✓
10 Claims ✓
11 Creatives ✓
12 Own output ✓
Items to fix: ninguno
```

Los puntos 2, 3, 4, 6 a 12 se mantienen de la ronda 2, salvo los pasajes cambiados, que se releyeron. También se comprobó la nota nueva de la plantilla.

**Opcional, no bloquea**

- Fusión de datos: InDesign lee CSV o TXT, no el `.xlsx`, y la cabecera de la columna de fotos empieza por `@`. Convendría decirlo junto a "put each file's path in the photo column".
- IVA cuando recoge la tienda: el art. 45 bis del Reglamento de Ejecución 282/2011 pide, para la presunción de transporte, una declaración escrita del comprador además de los documentos. Se puede añadir a "Keep the transport documents as proof".
- FAQ "How do I make a line sheet in Excel?": empieza por "Delete the rows marked EXAMPLE", sin decir que antes se vacían las dos líneas de la hoja de pedido.

**Queda fuera de esta revisión:** abrir la plantilla en Excel de escritorio. Los 21 fallos de las pruebas del blog son por traducciones que aún no existen.

## Revisión nativa (fase 6b)

26-dic-2026, un subagente independiente por idioma que no había escrito el texto, con Opus 5.6 (`claude-opus-5-6`).

| Idioma | Slug                            | Veredicto | Cambios locales                                                                    |
| ------ | ------------------------------- | --------- | ---------------------------------------------------------------------------------- |
| es     | `line-sheet-catalogo-mayorista` | PASS      | Recargo de equivalencia y tope de 60 días de la Ley 3/2004                         |
| de     | `line-sheet-grosshandel`        | PASS      | IVA 19 %, margen 50 %; § 438 HGB y § 6a UStG                                       |
| fr     | `line-sheet`                    | PASS      | IVA 20 %, margen 50 %; daños ocultos en 48 horas (L133-3) y tope de pago (L441-10) |
| it     | `line-sheet-catalogo-ingrosso`  | PASS      | IVA 22 %, margen 49 %; fabricante de ejemplo en Cantù                              |
| pt     | `catalogo-por-grosso`           | PASS      | IVA 23 %, margen 48 %                                                              |

Las tres sugerencias opcionales de la ronda 3 están aplicadas en los seis idiomas. Después de los veredictos solo cambió el enlace arancelario de `pt` (ahora TARIC), una frase sin fuente que se quitó en `fr` y la frase del margen con recargo en `es`.
