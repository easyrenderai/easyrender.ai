# ar-qr-code

## Intent and goals

- Fecha: 2027-01-12
- Topic: `stores`
- Título EN: `AR QR code: how to make and print one for your product`
- Descripción EN: `Make an AR QR code for free and print it so phones read it: size, white margin, paper, what iPhone and Android open, and how to keep the link working.`

| Idioma     | Keyword principal             | Volumen/KD      | Slug                            |
| ---------- | ----------------------------- | --------------- | ------------------------------- |
| en         | ar qr code                    | 100/0 (US)      | `ar-qr-code`                    |
| es         | qr realidad aumentada         | 10/0 (ES)       | `codigo-qr-realidad-aumentada`  |
| de         | ar qr code                    | 10/0 (DE)       | `qr-code-augmented-reality`     |
| fr         | qr code réalité augmentée     | 0/0 (FR)        | `qr-code-realite-augmentee`     |
| it         | qr code realtà aumentata      | 0/sin dato (IT) | `qr-code-realta-aumentata`      |
| pt (pt-PT) | código qr realidade aumentada | sin dato        | `codigo-qr-realidade-aumentada` |

Secundarias EN (US): qr code ar 70/0, 3d qr code 150/3, augmented reality packaging 150/0. "3d qr code" es ambigua (también se busca un QR con relieve): mencionarla una vez como mucho. El volumen fuera de EE. UU. es casi nulo; la guía se justifica por el uso del producto y por los enlaces internos.

### Intención

El lector ya tiene, o va a tener, un modelo 3D y quiere imprimir un código que lo abra en la cámara del cliente. Los resultados actuales venden un generador. Falta la parte de taller: cuánto mide, cuánto blanco lleva, en qué papel, qué abre cada teléfono y qué pasa cuando el enlace cambia.

La guía `augmented-reality-furniture` explica cómo probar una pieza en AR de principio a fin. Esta empieza antes, en el papel, y acaba cuando se abre la página. No repite la tabla de rutas por teléfono: la resume en dos frases y enlaza.

### Objetivos del lector y cómo los mide

1. **Que el código se lea a la primera en su sitio.** Medida: 10 intentos por teléfono con un iPhone y un Android, a la distancia real y con la luz real; anotar aciertos y segundos hasta que aparece el enlace.
2. **Que abra la pieza y el acabado correctos.** Medida: escanear cada código impreso y comparar el SKU de la etiqueta con el de la página, uno a uno, antes de repartir.
3. **Que siga funcionando dentro de un año.** Medida: lista de direcciones impresas revisada cada mes; cada una responde y llega a la página prevista.

## Methods

### 1. Elegir qué dirección va dentro

| Destino                               | A favor                                               | En contra                                          | Úsalo si                                 |
| ------------------------------------- | ----------------------------------------------------- | -------------------------------------------------- | ---------------------------------------- |
| Página con el modelo y un botón de AR | Sirve a cualquier teléfono; si no hay AR, se ve el 3D | Un toque más                                       | Casi siempre                             |
| Ficha de producto con vista 3D        | Precio y compra al lado                               | La AR queda más abajo en la página                 | Etiqueta en tienda y catálogo con precio |
| Enlace directo a Scene Viewer         | Abre la AR sin página intermedia                      | Es una ruta de Android y alarga mucho la dirección | Solo pruebas                             |
| Enlace directo a un USDZ              | Abre Quick Look                                       | Es una ruta de Apple                               | Solo pruebas                             |

Recomendación: un código para todos que apunte a una página. El teléfono decide desde ahí.

### 2. Usar una dirección propia y corta

1. Crear en el dominio propio una dirección por SKU: `https://example.com/p/T-014`.
2. Redirigirla con un 302 a la página de la pieza. MDN define el 302 como un cambio temporal, justo lo que hace falta cuando el destino puede cambiar.
3. Guardar en una tabla: SKU, dirección impresa, destino actual, dónde está impresa, fecha de revisión.
4. No meter parámetros de campaña en el código. Añadirlos en el destino de la redirección.

Motivo con datos: a nivel M, 27 caracteres dan 29 módulos por lado, 50 caracteres dan 33 y 107 caracteres con parámetros dan 45. Más módulos en el mismo papel son módulos más pequeños.

### 3. Elegir el nivel de corrección de errores

| Nivel | Recupera | Cuándo                                                |
| ----- | -------- | ----------------------------------------------------- |
| L     | 7 %      | Superficie limpia y protegida                         |
| M     | 15 %     | Opción general; DENSO WAVE dice que es el más elegido |
| Q     | 25 %     | Etiqueta que se toca o se ensucia                     |
| H     | 30 %     | Entorno duro; con direcciones largas crece mucho      |

Subir de nivel no es gratis. Con la dirección de 107 caracteres, M da 45 módulos y H da 57. A 20 mm, el módulo baja de 0,444 a 0,351 mm. Primero se acorta la dirección y después se sube el nivel.

### 4. Calcular el tamaño y el blanco

`módulo = ancho del símbolo / número de módulos` · `blanco por lado = 4 × módulo` · `hueco total = ancho del símbolo + 8 × módulo`

| Código            | Módulos | Símbolo de 20 mm: módulo / blanco / hueco | 25 mm                 | 30 mm                 |
| ----------------- | ------- | ----------------------------------------- | --------------------- | --------------------- |
| 27 caracteres, M  | 29      | 0,690 / 2,8 / 25,5 mm                     | 0,862 / 3,4 / 31,9 mm | 1,034 / 4,1 / 38,3 mm |
| 50 caracteres, M  | 33      | 0,606 / 2,4 / 24,8 mm                     | 0,758 / 3,0 / 31,1 mm | 0,909 / 3,6 / 37,3 mm |
| 107 caracteres, M | 45      | 0,444 / 1,8 / 23,6 mm                     | 0,556 / 2,2 / 29,4 mm | 0,667 / 2,7 / 35,3 mm |
| 107 caracteres, H | 57      | 0,351 / 1,4 / 22,8 mm                     | 0,439 / 1,8 / 28,5 mm | 0,526 / 2,1 / 34,2 mm |

Referencia: GS1 fija para el QR con GS1 Digital Link en caja un módulo mínimo de 0,396 mm y un objetivo de 0,495 mm. Es una norma de punto de venta, no de códigos para el móvil, pero da un suelo prudente. El código largo en H a 20 mm queda por debajo.

Regla para el lector: dejar libres cuatro módulos por cada lado alrededor de cualquier QR, venga de donde venga, y algo más si la pieza se corta o se pliega. Ese blanco no admite texto, marco, doblez ni troquel.

### 5. Ajustarlo a la impresora

- DENSO WAVE aconseja cuatro puntos o más por módulo. Un láser de 600 ppp con cuatro puntos da 0,17 mm: la impresora de oficina no es el límite a 20 mm.
- En térmica de 200 ppp, un punto mide 0,127 mm. Cuatro puntos son 0,51 mm y cinco, 0,64 mm. Un código de 33 módulos sale entonces a 16,8 o a 21,0 mm. Pedir justo 20 mm obliga a módulos desiguales.
- Entregar SVG o PDF vectorial. Si hace falta PNG, ampliar por un número entero y sin suavizado. DENSO WAVE señala el cambio de tamaño con programas de imagen como una de las tres causas de fallo.

### 6. Elegir color, papel y acabado

1. Módulos oscuros sobre fondo claro y liso. Negro sobre blanco es la opción segura.
2. Evitar módulos rojos, naranjas, amarillos o pastel, degradados y fondos transparentes. GS1 los desaconseja.
3. Papel y laminado mate. GS1 avisa contra tintas metálicas y brillantes.
4. Sin logotipo en el centro. GS1 lo trata como daño del código.
5. Zona plana. Una etiqueta curvada sobre una pata o un jarrón deforma los módulos.

### 7. Adaptarlo al sitio

| Sitio                 | Punto de partida                             | Qué decide                                                   | Prueba propia                       |
| --------------------- | -------------------------------------------- | ------------------------------------------------------------ | ----------------------------------- |
| Etiqueta colgante     | Símbolo de 20 a 25 mm, M o Q, cartón mate    | Se lee en la mano; el agujero y el cordón no tocan el blanco | Con la etiqueta colgada y girando   |
| Catálogo o line sheet | 20 a 25 mm, M, lejos del lomo                | Curva de la página y brillo del papel                        | Con el libro abierto, sin aplanarlo |
| Feria                 | 30 mm en tarjeta; más en panel               | Cola, luz de techo y datos móviles                           | Desde donde se para la gente        |
| Escaparate            | Medir desde la acera y ampliar hasta que lea | Reflejos, noche y cristal                                    | A mediodía y de noche, desde fuera  |
| Embalaje              | 25 mm o más, Q, cara plana                   | Roce, cinta y pliegues                                       | Después de cerrar y mover la caja   |

Distancia: no se encontró una fuente primaria para la regla de "10 a 1". La guía no debe darla como norma. Se dice la verdad: a más distancia, más tamaño, y el tamaño final sale de la prueba. Google aconseja unos 30 cm para el código de sus aparatos domésticos, y solo sirve como referencia de lectura en mano.

### 8. Escribir la llamada junto al código

- Decir qué abre y qué hacer: `Scan to see this table in your room`. No escribir solo `Scan me`.
- Añadir la dirección corta en texto para quien no pueda escanear.
- Un código por pieza y acabado. Si hay un código para toda la colección, la página debe pedir la pieza.

### 9. Preparar lo que se abre

| Teléfono                                       | Qué abre la página         | Archivo         | Si no puede                           |
| ---------------------------------------------- | -------------------------- | --------------- | ------------------------------------- |
| iPhone o iPad con iOS o iPadOS 12 o posterior  | AR Quick Look desde Safari | USDZ            | Modelo 3D en la página                |
| Android compatible con ARCore, 7.0 o posterior | Scene Viewer               | GLB o glTF      | Scene Viewer muestra el 3D sin cámara |
| Ordenador                                      | Nada que colocar           | GLB en el visor | Mostrar el modelo y el QR             |

Para la página propia, `model-viewer` pide HTTPS para WebXR, muestra el botón solo en aparatos capaces y puede generar el USDZ si no se da uno. Google recomienda modelos de hasta 10 MB y 100.000 triángulos para Scene Viewer; pesa más en una feria con mala cobertura.

Con Easy Render, cada modelo tiene su página de AR y un QR en SVG para imprimir. Se comparte por enlace o se hace público, se escribe la medida en la pestaña Size y se prueba desde un teléfono sin sesión iniciada.

### 10. Probar antes de imprimir la tirada

1. Imprimir una unidad en el papel, la impresora y el tamaño finales. Una pantalla no vale como prueba.
2. Medir con regla el símbolo y el blanco de los cuatro lados.
3. Escanear 10 veces con iPhone y 10 con Android, con la cámara del sistema, a la distancia y la luz reales.
4. Repetir con datos móviles y sin wifi.
5. Abrir la AR y comprobar pieza, acabado y medida.
6. Firmar la prueba con fecha, papel, tamaño y teléfonos. Solo entonces imprimir la tirada.

## Errors

| Síntoma                                                     | Causa                                                   | Arreglo                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------- |
| La cámara no reconoce el código junto a una foto o un marco | Invadido el blanco                                      | Cuatro módulos libres por lado y fondo liso                   |
| Lee en pantalla y falla en papel                            | Imagen ampliada con suavizado o módulos de pocos puntos | SVG, o módulos de cuatro puntos o más                         |
| Lee en la mano y falla en el escaparate                     | Tamaño pensado para otra distancia, o reflejo           | Ampliar, cambiar el ángulo y probar de día y de noche         |
| Falla solo con la luz de la tienda                          | Laminado brillante                                      | Papel mate                                                    |
| Falla en una pata o un jarrón                               | Superficie curva                                        | Tarjeta plana colgada                                         |
| El código es muy denso                                      | Dirección larga con parámetros                          | Dirección propia corta y redirección                          |
| Abre la pieza en otro color                                 | Un código para varias variantes                         | Un código por acabado y revisión por SKU                      |
| Abre una página de error meses después                      | Destino borrado, privado o servicio cerrado             | 302 en dominio propio y revisión mensual                      |
| Se abre el 3D sin cámara                                    | Android sin servicios de AR                             | Es la salida prevista: dejar visibles las fotos y las medidas |
| Colores invertidos y lectura irregular                      | Módulos claros sobre fondo oscuro                       | Volver a oscuro sobre claro                                   |

## First-hand data

### Experimento 1: cuántos módulos salen

Paquete `qrcode` 1.5.4 del repo, Node 24.14.0, `QRCode.create(url, { errorCorrectionLevel })`.

| Dirección                                                                      | Caracteres | L         | M          | Q         | H       |
| ------------------------------------------------------------------------------ | ---------- | --------- | ---------- | --------- | ------- |
| `https://easyrender.ai/ar/cm4x7k2p90001q8l3v5t6n1ab` (identificador inventado) | 50         | v3, 29    | **v4, 33** | v5, 37    | v6, 41  |
| `https://example.com/p/T-014`                                                  | 27         | no medido | v3, 29     | no medido | v4, 33  |
| Tienda de ejemplo con tres parámetros `utm_`                                   | 107        | no medido | v7, 45     | no medido | v10, 57 |

La tabla del paso 4 sale de dividir el ancho entre estos módulos.

### Experimento 2: qué pasa sin blanco

Cuatro códigos genéricos, dibujados a 8 píxeles por módulo sobre fondo blanco, negro y un patrón de cuadros, con un desenfoque leve. Dos lectores locales: Vision de Apple (macOS 14.6.1) y OpenCV 4.11.0.

| Blanco alrededor | Fondo                  | Vision   | OpenCV     |
| ---------------- | ---------------------- | -------- | ---------- |
| 0 módulos        | Negro o patrón         | 8 de 8   | **0 de 8** |
| 0 módulos        | Blanco                 | 4 de 4   | 4 de 4     |
| 4 módulos        | Negro, patrón o blanco | 12 de 12 | 12 de 12   |

Lectura honesta: el blanco no hace falta para todos los lectores, pero quien imprime no elige el lector del cliente. Con cuatro módulos leyeron los dos. Es una prueba digital, no de papel ni de teléfonos, y la guía tiene que decirlo.

Las imágenes de la prueba no están en el repo: si la figura se usa, se repite con estos mismos parámetros.

### Experimento 3: blanco, colores, logotipo y curva (26-dic-2026, sustituye al 2)

24 códigos (tres longitudes de dirección, cuatro productos, niveles M y H), 8 píxeles por módulo y desenfoque leve. Lectores: Vision de Apple (macOS 14.6.1) y OpenCV 4.11.0. Se cuentan los 23 que los dos leen en el caso normal; el otro falla en OpenCV incluso sin tocar nada. Es una prueba digital: ni papel, ni cámaras de móvil.

| Caso                                                      | Vision | OpenCV |
| --------------------------------------------------------- | ------ | ------ |
| 0 módulos de blanco, sobre blanco                         | 23     | 23     |
| 0 módulos, sobre negro                                    | 23     | 0      |
| 0 módulos, sobre cuadros                                  | 23     | 3      |
| 0 módulos, sobre color kraft                              | 23     | 10     |
| 1 módulo, sobre negro                                     | 23     | 19     |
| 2, 3 o 4 módulos, sobre cualquiera de los cuatro fondos   | 23     | 23     |
| Colores invertidos (claro sobre oscuro)                   | 23     | 0      |
| Amarillo, azul pastel o gris sobre blanco, negro en kraft | 23     | 23     |
| Tapado el centro: 15 % y 25 % del ancho                   | 23     | 23     |
| Tapado el centro: 35 % del ancho                          | 17     | 11     |

**Curva.** El código, con su blanco, pegado alrededor de un cilindro vertical. El arco es la parte de la vuelta que ocupa. `ancho máximo = diámetro × 3,14 × arco / 360`; 60 grados son 0,52 veces el diámetro.

| Arco       | Ancho sobre el diámetro | De frente: Vision / OpenCV | Desde 20 grados a un lado: Vision / OpenCV |
| ---------- | ----------------------- | -------------------------- | ------------------------------------------ |
| 15 grados  | 0,13                    | 23 / 23                    | 23 / 23                                    |
| 30 grados  | 0,26                    | 23 / 23                    | 23 / 8                                     |
| 45 grados  | 0,39                    | 23 / 23                    | 23 / 0                                     |
| 60 grados  | 0,52                    | 23 / 23                    | 23 / 0                                     |
| 75 grados  | 0,65                    | 23 / 20                    | 23 / 0                                     |
| 90 grados  | 0,79                    | 19 / 8                     | 23 / 0                                     |
| 120 grados | 1,05                    | 11 / 0                     | 0 / 0                                      |

Qué se puede decir: mejor una etiqueta plana. Si tiene que ir en curva, como mucho la mitad del diámetro, y probarlo también desde un lado, donde falla antes. Los colores pastel se leyeron en pantalla: eso no contradice a GS1, que habla de papel, luz y tinta.

Scripts y resultado: `docs/blog/drafts/evidence/ar-qr-code/` (`gen.cjs`, `test.py`, `vision.swift`, `results.txt`).

### Lo que existe en el repo

- Página de AR por modelo: `apps/web/app/(marketing)/(account)/ar/[id]/page.tsx`. En teléfono muestra un botón; en ordenador, el modelo y un QR.
- QR por modelo en SVG, nivel M: `apps/web/app/api/renders/[id]/qr/route.ts`.

### PENDIENTE antes de redactar

- **PENDIENTE (persona con impresora, iPhone y Android):** imprimir la tabla del paso 4 a 20, 25 y 30 mm en papel mate y brillante. Diez lecturas por teléfono a 30 cm, 1 m y 2 m. Anotar modelo de teléfono, versión, luz y aciertos. Sin esto no se publica ninguna distancia.
- **PENDIENTE (la misma persona):** prueba detrás de un cristal, de día y de noche.
- **PENDIENTE (persona con iPhone):** anotar qué navegador abre la cámara y qué ocurre si el enlace se abre dentro de otra aplicación.
- **PENDIENTE (Jorge):** elegir un modelo público propio para las capturas y la foto de la etiqueta. No usar la mesa de madera de la página de AR, ya mostrada en `augmented-reality-furniture`.

## Sources

Las citas literales se leyeron con una herramienta que resume la página, salvo los dos documentos de GS1, leídos completos en PDF. Volver a abrir antes de entrecomillar.

1. https://www.qrcode.com/en/howto/code.html (DENSO WAVE): "QR Code requires a four-module wide margin at all sides of a symbol." Leído 24-dic-2026.
2. https://www.qrcode.com/en/howto/cell.html: cuatro puntos o más por módulo; 0,17 mm en láser de 600 ppp y 0,50 mm en térmica de 200 ppp. Leído 24-dic-2026.
3. https://www.qrcode.com/en/about/error_correction.html: niveles L, M, Q y H; el M es el más elegido. Leído 24-dic-2026.
4. https://www.qrcode.com/en/about/version.html: versión 1 de 21 × 21 y cuatro módulos más por lado en cada versión. Leído 24-dic-2026.
5. https://www.qrcode.com/en/howto/trouble.html: deformación al cambiar de tamaño, margen invadido y poco contraste. Leído 24-dic-2026.
6. https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/ (GS1, versión 1.0.1, junio de 2026): la falta de blanco es una de las causas más comunes de fallo; mate, oscuro sobre claro, sin logotipo; el blanco debe sobrevivir al corte y al laminado. Leído 24-dic-2026.
7. https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10 (GS1, versión 1.0, febrero de 2025): tabla 2-2, módulo de 0,396 mm mínimo, 0,495 objetivo y 0,990 máximo; blanco de 4X; contraste mínimo del 30 % y aconsejado cerca del 50 %. Leído 24-dic-2026.
8. https://developer.apple.com/augmented-reality/quick-look/: USDZ en Safari, Mensajes, Mail, News y Notas; iOS y iPadOS 12 o posterior. Leído 24-dic-2026.
9. https://support.apple.com/en-us/102680 (14 de septiembre de 2026): escanear con Cámara o Lector de códigos y tocar el enlace. Leído 24-dic-2026.
10. https://developers.google.com/ar/develop/scene-viewer: Android 7.0 con ARCore, glTF o GLB, vista 3D cuando faltan los servicios de AR, 10 MB y 100.000 triángulos recomendados. Leído 24-dic-2026.
11. https://support.google.com/pixelphone/answer/16561572?hl=en: buena luz, sin sombras ni reflejos, código entero en pantalla. Leído 24-dic-2026.
12. https://support.google.com/googlehome/answer/9235302/: unos 30 cm y acercar despacio; se refiere a los aparatos Google Home. Leído 24-dic-2026.
13. https://modelviewer.dev/examples/augmentedreality/: HTTPS para WebXR, botón visible solo en aparatos con AR y USDZ automático. Leído 24-dic-2026.
14. https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302: redirección temporal a la dirección de `Location`. Leído 24-dic-2026.

No se pudo abrir la ficha de ISO/IEC 18004 (403): no se cita. El borrador GSCN 22-031 de GS1 se leyó y se descarta por ser borrador. No hay fuente primaria para la relación entre distancia y tamaño.

## SERP gaps

| Resultado          | Abierto         | Qué cubre                                                                                                            | Qué le falta                                                              |
| ------------------ | --------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| #1 ar-code.com     | No (403)        |                                                                                                                      |                                                                           |
| #3 Reddit          | No se pudo leer |                                                                                                                      |                                                                           |
| #6 trace3d.app     | Sí              | Definición de glosario                                                                                               | Todo lo relativo a impresión                                              |
| #7 business.ovr.ai | Sí              | Constructor de WebAR; las publicaciones gratuitas son temporales y los códigos siguen activos en el plan Pro         | Tamaño, blanco, papel, salida sin AR                                      |
| #8 YouTube         | No              |                                                                                                                      |                                                                           |
| #9 devar.ai        | Sí              | Dejar margen, oscuro sobre claro, tamaño según distancia, probar                                                     | Ninguna cifra ni nivel de corrección                                      |
| #10 linkutm.com    | Sí              | El más completo: tamaño del módulo según la dirección en códigos de 2,5 cm, niveles M y H, rutas de iPhone y Android | Blanco, contraste, papel, distancia; no imprimió, solo imágenes digitales |

Huecos que cubre esta guía:

1. Tabla única de caracteres, módulos, milímetros y blanco, con la fórmula.
2. Papel, tinta y curva, con fuente de GS1.
3. Un punto de partida por sitio y la prueba que lo confirma.
4. Vida del enlace: dirección propia, 302, registro y revisión.
5. Resultados con y sin blanco en dos lectores, y prueba en papel cuando se haga.

## Creatives

1. **Hero:** `/blog/illustrations/ar-qr-code/hero.webp`. PENDIENTE de generar. Prompt: `Dark, technical 3D render, 16:9, 1280x720. A small wooden tabletop easel holding a blank card, split in two vertically: the left half in warm beech wood with a plain matte off-white card, the right half in matte grey clay with a fine white wireframe mesh over both easel and card. The card is completely blank. White rim light, charcoal-to-black radial gradient background, dark glossy floor with a contact shadow, warm beech as the only accent colour. No text, no code, no UI, no numbers, no logos, no measurements, no people.` Pie: `Illustration, not an easyrender result: ...`
2. **Figura real de la prueba:** el mismo código sobre negro, sin blanco y con cuatro módulos, con el resultado de cada lector en el pie. Fuente: experimento 2. Usar un código genérico de `example.com`. PENDIENTE: exportar a WebP.
3. **Foto real:** etiqueta colgante impresa, con regla al lado, sobre una pieza propia. PENDIENTE: persona con impresora y cámara.
4. **Diagrama `qr-print-anatomy`:** símbolo, módulo, blanco y línea de corte. Gris, sin cifras. Nombre libre hoy.
5. **Diagrama `qr-link-path`:** papel, dirección propia, redirección, página y tres salidas (iPhone, Android, sin AR). Distinto de `quick-look-path`, que empieza en Safari.
6. **Capturas reales:** cámara de iPhone y de Android con el aviso del enlace. PENDIENTE. No usar las capturas `desktop-*` ni `phone-*` de `augmented-reality-furniture`.

## Outline and FAQ

1. **What does an AR QR code open?** Respuesta en 40 a 60 palabras: el código guarda una dirección; la AR la abre la página.
2. **Which link should go inside the code?** Página frente a enlace directo y dirección propia corta.
3. **How big should the code be?** Fórmula y tabla de 20, 25 y 30 mm.
4. **How much white space does it need?** Cuatro módulos, qué lo invade y figura de la prueba.
5. **Which error correction, colour and paper work?** M por defecto, oscuro sobre claro, mate.
6. **Where should you put it?** Etiqueta, catálogo, feria, escaparate y embalaje.
7. **What happens on each phone?** Resumen, salida sin AR y enlace a la guía de muebles.
8. **How do you test it before printing the run?** Seis pasos y hoja de prueba.
9. **What goes wrong, and how do you fix it?** Tabla de errores.
10. **How do you keep printed codes working?** Registro, 302 y revisión mensual.

FAQ:

1. Do shoppers need an app to open AR from a QR code?
2. Can one QR code work on iPhone and Android?
3. Can I put my logo in the middle of the code?
4. Can I change where a printed QR code goes?
5. What should someone see if their phone has no AR?

**Enlaces**

- Enlaza a: `augmented-reality-furniture` (qué ocurre al abrirse la cámara), `usdz-file` (Quick Look en una página web), `line-sheet` cuando se publique. Página de producto: `/ecommerce`.
- Deben enlazarla: puestos el 26-dic-2026, ver "SEO e interlinking (fase 4)".

## SEO e interlinking (fase 4)

26-dic-2026. Buscado con una herramienta que solo da resultados de EE. UU. y sin posiciones: vale para saber qué tipo de página sale, no en qué puesto. Para es, de, fr, it y pt es una aproximación.

**Búsquedas y qué sale**

| Búsqueda                             | Qué sale                                                                                                           | Qué quiere el lector                        |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| ar qr code                           | Casi todo, blogs de generadores de QR (Uniqode, Scanova, Bitly, Flowcode, QR TIGER) y una app con ese nombre       | Hacer uno, casi siempre con una herramienta |
| augmented reality qr code            | Los mismos blogs y la documentación de Microsoft para cascos de realidad mixta                                     | Qué es y cómo se hace                       |
| qr code for 3d model                 | Dos cosas: abrir un modelo con un QR (KeyShot, foro de Babylon.js) y, sobre todo, imprimir en 3D un QR con relieve | Dividida; solo la primera es nuestra        |
| la misma idea en es, de, fr, it y pt | Las traducciones de QR TIGER, y luego guías generales para crear un QR y material de escuelas                      | Hacer uno                                   |

Domina el generador, seguido del artículo que explica qué es y acaba vendiendo uno. Los ejemplos de marketing van dentro de esos artículos. De las páginas abiertas (Uniqode, QR TIGER y KeyShot), ninguna da el tamaño de impresión ni el blanco.

**Decisiones**

- Título, descripción y un H2 dicen ahora cómo hacer el código, y que es gratis. Antes solo hablaban de imprimir.
- No se persigue "3d qr code" ni el QR impreso en 3D: es otra búsqueda.
- No se hace una lista de generadores. La guía da dos caminos gratuitos: navegador e Inkscape.

**Reparto entre páginas**

| Página                        | Su trabajo                                                             |
| ----------------------------- | ---------------------------------------------------------------------- |
| `ar-qr-code`                  | hacer, imprimir y mantener el código que abre la AR                    |
| `augmented-reality-furniture` | comprobar la AR en el teléfono, desde que se abre la página            |
| `line-sheet`                  | montar el catálogo mayorista; del QR, solo su sitio y su tamaño mínimo |
| `usdz-file`                   | el archivo que abre un iPhone                                          |
| `embed-3d-model`              | poner el modelo en una página web                                      |
| `augmented-reality-in-retail` | ejemplos de tiendas y qué tipo de AR elegir; del QR, una fila y enlace |

**Slugs y H1 propuestos**

| Idioma | Slug                            | H1                                                     |
| ------ | ------------------------------- | ------------------------------------------------------ |
| en     | `ar-qr-code`                    | AR QR code: how to make and print one for your product |
| es     | `codigo-qr-realidad-aumentada`  | QR de realidad aumentada: cómo crearlo e imprimirlo    |
| de     | `qr-code-augmented-reality`     | AR-QR-Code erstellen und richtig drucken               |
| fr     | `qr-code-realite-augmentee`     | QR code en réalité augmentée : le créer et l’imprimer  |
| it     | `qr-code-realta-aumentata`      | QR code in realtà aumentata: come crearlo e stamparlo  |
| pt-PT  | `codigo-qr-realidade-aumentada` | Código QR de realidade aumentada: criar e imprimir     |

**Enlaces hacia esta guía**, tres por idioma, puestos el 26-dic-2026:

- `augmented-reality-furniture`, sección "Step 1: Test the product page on a computer", en el párrafo del enlace en papel.
- `line-sheet`, en el párrafo de los cuatro módulos de blanco.
- `woocommerce-3d-models`, sección "What does the shopper see?", después del QR en pantalla.

`usdz-file` se descarta como origen: no habla de códigos QR.

**Fuentes.** Abiertas las 18 el 26-dic-2026, con los dos PDF de GS1 leídos en texto. Todas apoyan su frase salvo un matiz: la ayuda de Shopify dice que los navegadores guardan las redirecciones 301, pero no dice en ningún sitio que las suyas lo sean.

## Depth gate

Pendiente: se rellena en la fase 3.

## Depth gate

26-dic-2026, revisor independiente (`claude-opus-5-6`). Primer veredicto: FAIL con siete puntos (pasos de Inkscape incompletos, fórmula del tamaño ambigua, nivel Q, quién pone la redirección, destino del código de Easy Render, una celda sobre Scene Viewer y dos límites sin su origen). Aplicados los siete, y también los cuatro puntos menores del texto: **PASS**. El nombre del menú de Inkscape, `Edit > Resize Page to Selection`, está en su código fuente (`share/ui/menus.ui`).

Sin comprobar: los pasos de Chrome, Edge e Inkscape no se han ejecutado, y no hay prueba en papel ni con teléfonos. La guía lo dice.

## Revisión nativa (fase 6b)

26-dic-2026, un subagente independiente por idioma que no había escrito el texto, con Opus 5.6 (`claude-opus-5-6`).

| Idioma | Slug                            | Veredicto | Sin confirmar            |
| ------ | ------------------------------- | --------- | ------------------------ |
| es     | `codigo-qr-realidad-aumentada`  | PASS      | Ruta del menú de Shopify |
| de     | `qr-code-augmented-reality`     | PASS      | Etiquetas de Shopify     |
| fr     | `qr-code-realite-augmentee`     | PASS      | Etiquetas de Shopify     |
| it     | `qr-code-realta-aumentata`      | PASS      | Etiquetas de Shopify     |
| pt     | `codigo-qr-realidade-aumentada` | PASS      | Etiquetas de Shopify     |

El francés cambió el título por "QR code de réalité augmentée : le créer et l’imprimer". El submenú actual de Inkscape es "Barcode / QR Code": va primero en los seis idiomas.
