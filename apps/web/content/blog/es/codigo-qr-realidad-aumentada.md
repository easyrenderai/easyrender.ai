---

group: "ar-qr-code"
topic: stores
title: "QR de realidad aumentada: cómo crearlo e imprimirlo"
description: "Crea gratis un QR de realidad aumentada e imprímelo para que se lea bien: tamaño, margen blanco, papel, qué abre cada móvil y cómo mantener el enlace."
date: 2027-01-12
updated: 2027-01-12
author: Jorge Rodríguez
authorType: person
keyword: "qr realidad aumentada"
cta: "El código necesita un modelo que abrir. Sube una foto del producto, mira gratis sus nueve vistas e imprime el código cuando la pieza te convenza."
---

Un QR de realidad aumentada es un código QR normal que guarda la dirección de una página web con tu modelo 3D y un botón de realidad aumentada (RA). Pon dentro una dirección corta tuya, imprímelo a 20 mm de ancho o más con un margen blanco limpio y prueba uno en el papel definitivo antes de encargar el resto.

![Ilustración de un pequeño caballete de mesa de haya con una tarjeta en blanco, la mitad izquierda acabada y la derecha en arcilla gris bajo una malla blanca](/blog/illustrations/ar-qr-code/hero.webp "Ilustración, no un resultado de Easy Render: un caballete con una tarjeta en blanco, el sitio donde irá tu código.")

Si solo necesitas el código, Chrome, Edge e Inkscape [lo hacen gratis](#como-se-crea-gratis-un-qr-de-realidad-aumentada). Lo que no hace un generador de QR es la RA: esa parte está en la página que abre el código.

## ¿Qué abre un QR de realidad aumentada?

Una página web. El código solo guarda una línea de texto, y la página hace lo demás: muestra el modelo, el nombre de la pieza y un botón que abre la cámara. Por eso la página tiene que funcionar en el móvil antes de que imprimas nada.

Lo que abre el botón depende del móvil. Un iPhone o un iPad con iOS 12 o posterior usa [Quick Look, de Apple](https://developer.apple.com/augmented-reality/quick-look/), y un Android compatible con los servicios de RA de Google usa [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer). En [realidad aumentada para muebles](/es/guias/realidad-aumentada-muebles) tienes qué comprobar cuando se abre la cámara.

Tu página necesita cuatro cosas:

- **El modelo**, con el mismo acabado que la pieza que lleva el código.
- **Un botón de RA** que se vea sin bajar por la página.
- **El nombre, una foto y las medidas**, para quien tenga un móvil sin RA.
- **Sin inicio de sesión.** Abre la página en una ventana privada. Si te pide una contraseña, también se la pedirá a tus clientes.

Si tienes web propia, en [cómo insertar un modelo 3D en tu página web](/es/guias/insertar-modelo-3d-en-web) está el código para montar esa página, con el botón de RA incluido. Sobre el archivo para iPhone, mira [qué es un archivo USDZ](/es/guias/archivo-usdz).

Si todavía no tienes el modelo, Easy Render lo crea a partir de una [foto de producto](/es/ecommerce). Ves nueve vistas antes de pagar, con una cuenta gratuita y sin tarjeta, y solo gastas {{renderCredits}} créditos cuando lo generas. [Cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara las otras opciones.

### Si tu modelo está en Easy Render

Cada modelo terminado tiene su propia página de RA: `https://easyrender.ai/ar/` seguido del ID del modelo, que es la última parte de su dirección en tu biblioteca. En el móvil muestra la pieza con un botón **Verlo en tu casa**. En el ordenador muestra el modelo y un código QR que abre la misma página en el móvil.

- **Quién puede abrirla.** Los modelos creados en la web empiezan siendo privados, así que solo puedes abrirla tú. Activa **Mostrar en la galería pública** y cualquiera que escanee verá la pieza. Los modelos creados desde una tienda conectada se comparten por enlace, sin aparecer en la galería.
- **El tamaño.** Añade el ancho, el fondo o el alto en la pestaña Tamaño y la RA mostrará la pieza a su tamaño real.
- **El código.** Para imprimir, haz uno con tu propia dirección corta, como explicamos abajo. Haz que abra tu ficha de producto y enlaza desde ahí la página de RA: el cliente ve primero las fotos, el precio y las medidas, y con un toque más ve la pieza en su casa. ¿Aún no tienes ficha? Que abra la página de RA.

## ¿Qué dirección va dentro del código?

Una dirección corta tuya, distinta para cada pieza y cada acabado. El papel no se puede editar, así que imprime una dirección que controles y decide más adelante qué página abre.

![Un código impreso abre tu dirección corta y después la ficha de producto, que abre la RA en el móvil o muestra el modelo 3D](diagram:qr-link-path "Diagrama: el papel solo conoce tu dirección corta. Si cambias la página que hay detrás, todos los códigos impresos la siguen.")

| Dirección dentro del código                           | Úsala si                                                       | Qué vigilar                                                                  |
| ----------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Tu dirección corta**, `https://example.com/p/T-014` | Casi siempre, y en todo lo que vayas a imprimir más de una vez | Tienes que conservar el dominio y la lista de direcciones                    |
| La dirección de la propia ficha de producto           | Es una sola tirada pequeña y la dirección ya es corta          | Si cambias el nombre del producto, el código deja de funcionar               |
| La dirección de un servicio de QR que cuenta escaneos | Quieres sus estadísticas y aceptas sus condiciones             | Pregunta qué pasa con los códigos impresos si dejas de pagar                 |
| Un enlace directo al archivo o al visor de RA         | Es solo para tus pruebas                                       | Funciona en un tipo de móvil, así que para los demás haría falta otro código |

Se prepara así:

1. **Elige el formato.** `/p/` más el SKU, tu referencia para esa pieza: `/p/T-014`. Dale a cada acabado su propio SKU, para que la etiqueta del nogal nunca abra la mesa de roble.
2. **Llévala a la página con una redirección,** una regla que envía de una dirección a otra. En Shopify y en WordPress la puedes añadir tú, como verás abajo. En cualquier otra web, pide a quien la lleve que redirija `/p/T-014` a tu página con un [302, que es la redirección temporal](https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status/302).
3. **Pon las etiquetas de campaña en el destino, no en el código.** El texto `utm_`, que le dice a tu analítica de dónde viene una visita, hace más denso el código impreso. Ese texto lo puede añadir la redirección.
4. **Abre la dirección corta en un móvil** que no tenga la sesión iniciada en tu tienda.

**En Shopify,** ve a **Contenido > Menús**, entra en los redireccionamientos de URL y elige **Crear redireccionamiento de URL**. Escribe `/p/T-014` en **Redireccionar desde**, pon la dirección de la página en el campo de destino y guarda. El formulario no te pregunta si es un 301 o un 302, así que ahí no tienes que elegir nada.

La [ayuda de Shopify](https://help.shopify.com/es/manual/online-store/menus-and-links/url-redirect) dice que la dirección antigua no puede ser una página activa, así que un `/p/T-014` sin usar sirve. También avisa de que los navegadores guardan en memoria las redirecciones 301: tras un cambio, un móvil que ya había escaneado el código puede seguir abriendo la página anterior durante un tiempo.

**En WordPress,** te sirve un plugin como [Redirection](https://redirection.me/support/create-redirects/): en los detalles de la redirección, pon el código HTTP en 302. Si no puedes crear redirecciones de ninguna manera, publica la página directamente en la dirección corta y no le cambies nunca el nombre.

## ¿Cómo se crea gratis un QR de realidad aumentada?

Haz uno rápido para probar la página y otro para la imprenta. Los pasos de abajo salen de la documentación de cada programa, leída en diciembre de 2026. No los hemos hecho nosotros, así que algún menú puede llamarse de forma un poco distinta.

### El rápido, desde el navegador

- **Chrome:** abre la página, haz clic en el menú de los tres puntos y elige **Enviar, guardar y compartir > Crear código QR**. La [ayuda de Google](https://support.google.com/chrome/answer/9979877?hl=es&co=GENIE.Platform%3DDesktop) tiene los pasos actualizados.
- **Edge:** haz clic derecho en una zona vacía de la página y elige **Crear código QR para esta página**, como [explica Microsoft](https://explore.microsoft.com/es-es/edge/features/qr-code-generator).

Lee la dirección del recuadro antes de descargarlo. Si has abierto tu dirección corta, el navegador ya ha seguido la redirección y en el recuadro sale la larga. En Chrome, borra esa y escribe la corta.

Los dos guardan un PNG, una imagen hecha de puntos, que sirve para una prueba en pantalla. No lo mandes a la imprenta. Cambiar el tamaño de un código en un programa de imagen [deforma sus cuadrados](https://www.qrcode.com/en/howto/trouble.html), y Chrome además [dibuja su dinosaurio en el centro](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/views/qrcode_generator/qrcode_generator_bubble.cc).

### El de imprenta, en un archivo vectorial

Un archivo vectorial, como un SVG o un PDF, guarda formas en lugar de puntos y se ve nítido a cualquier tamaño. [Inkscape](https://inkscape.org/es/) es gratuito y crea uno:

1. Abre **Extensiones > Generar > Código de barras/QR > Código QR**. En algunas versiones el submenú se llama solo **Código de barras**. Es una de las [extensiones que Inkscape trae de serie](https://inkscape-manuals.readthedocs.io/en/latest/extensions.html).
2. Borra la dirección de ejemplo de **Texto** y pega la tuya, la corta, sin espacios ni líneas vacías detrás. Deja **Tamaño en cuadrados de unidad** en Auto.
3. Pon **Nivel de corrección de errores** en **M** y deja sin marcar **Invertir código QR**.
4. En **Tipo de dibujo**, elige **Formas** y después **Cuadrado**. Los cuadrados sin adornos son la opción segura.
5. Haz clic en **Aplicar**. El resultado ya lleva el margen blanco: el [código de la extensión](https://gitlab.com/inkscape/extensions/-/blob/master/render_barcode_qrcode.py) añade cuatro cuadrados por cada lado.
6. Haz clic en el código con la herramienta de la flecha. En la barra que hay encima del dibujo, cambia las unidades a mm, cierra el candado entre el ancho y el alto, y pon en el ancho el **espacio total** de la tabla del apartado siguiente.
7. Con el código aún seleccionado, elige **Edición > Ajustar la página a la selección**. La página se encoge hasta el código, y el archivo mide justo lo que vas a imprimir.
8. Guárdalo como SVG o PDF, con el SKU en el nombre: `T-014-qr.svg`. Colócalo en el diseño de la etiqueta a su tamaño original, sin estirarlo.

La corrección de errores es información de reserva que permite leer un código dañado. Hay cuatro niveles, L, M, Q y H, que recuperan alrededor del 7, el 15, el 25 y el 30 %. El M es [el que más se elige](https://www.qrcode.com/en/about/error_correction.html), según DENSO WAVE, la empresa que creó el código QR.

Sube a Q en cajas y etiquetas que vayan a sufrir roces. Con nuestra dirección de 27 caracteres no pierdes nada: M y Q dan 29 cuadrados. Con una dirección más larga, el código suele crecer, así que primero acórtala y después sube el nivel.

## ¿Qué tamaño y cuánto margen blanco necesita un QR impreso?

Imprímelo a 20 mm de ancho o más, sin contar el margen blanco. La cifra que importa es lo que mide cada cuadradito, que en imprenta se llama **módulo**. Cuanto más texto metes, más cuadrados tienen que repartirse el mismo ancho.

![Etiqueta con un código QR impreso, un cuadrado señalado, un margen blanco de cuatro cuadrados por cada lado y la línea de corte por fuera](diagram:qr-print-anatomy "Diagrama: mide el código y súmale el blanco. La línea de corte va por fuera de los dos.")

El margen blanco es parte del código: el móvil lo usa para saber dónde empieza. La regla son [cuatro módulos por cada lado](https://www.qrcode.com/en/howto/code.html), sin nada impreso ahí: ni texto, ni marco, ni foto, ni el borde del papel.

Generamos códigos para tres direcciones de ejemplo y calculamos los milímetros. Cada celda da un cuadrado, el blanco de cada lado y el espacio total.

| Dirección y nivel | Cuadrados por lado | Código de 20 mm          | Código de 25 mm          | Código de 30 mm          |
| ----------------- | ------------------ | ------------------------ | ------------------------ | ------------------------ |
| 27 caracteres, M  | 29                 | 0,69 / 2,8 / **25,5 mm** | 0,86 / 3,4 / **31,9 mm** | 1,03 / 4,1 / **38,3 mm** |
| 49 caracteres, M  | 33                 | 0,61 / 2,4 / **24,8 mm** | 0,76 / 3,0 / **31,1 mm** | 0,91 / 3,6 / **37,3 mm** |
| 112 caracteres, M | 45                 | 0,44 / 1,8 / **23,6 mm** | 0,56 / 2,2 / **29,4 mm** | 0,67 / 2,7 / **35,3 mm** |
| 112 caracteres, H | 57                 | 0,35 / 1,4 / **22,8 mm** | 0,44 / 1,8 / **28,5 mm** | 0,53 / 2,1 / **34,2 mm** |

Con cualquier otro código, cuenta los cuadrados de un lado y divide el ancho entre ese número: eso mide un cuadrado. El blanco son cuatro cuadrados por cada lado, así que el espacio total es el ancho más ocho cuadrados. Con 33 cuadrados a 20 mm, cada uno mide 0,61 mm y el total es de 24,8 mm.

Dos límites te ayudan a leer la tabla:

- **Los lectores de caja.** GS1, la organización de los códigos de barras de producto, fija [0,396 mm como cuadrado mínimo y 0,495 mm como objetivo](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) para los códigos que se leen en la caja de una tienda. Un móvil no es un lector de caja, pero nosotros tomamos esa cifra como mínimo. La última fila a 20 mm se queda por debajo.
- **Tu impresora.** DENSO WAVE pide [al menos cuatro puntos de impresora por cuadrado](https://www.qrcode.com/en/howto/cell.html): 0,17 mm en una láser de 600 ppp, pero 0,5 mm en una impresora de etiquetas de 200 ppp. En esa impresora de etiquetas, un código de 112 caracteres con nivel M es demasiado fino a 20 mm y a 25 mm ya cumple.

Buscamos una regla que relacione el tamaño con la distancia de lectura y no encontramos ninguna fuente primaria, así que no te damos ninguna. Pega la copia de prueba en su sitio definitivo y escanéala desde donde vaya a estar la gente.

### Qué pasó cuando quitamos el blanco

Hicimos 24 códigos en pantalla, los desenfocamos un poco y los leímos con dos programas: Vision, de Apple, y OpenCV, que es gratuito. Uno falló incluso en condiciones normales, así que contamos los otros 23.

No es una prueba en papel ni con cámaras de móvil. Te sirve para ver qué errores se perdonan menos.

| Blanco por cada lado | Fondo                          | Los lee Vision | Los lee OpenCV |
| -------------------- | ------------------------------ | -------------- | -------------- |
| Nada                 | Blanco                         | 23 de 23       | 23 de 23       |
| Nada                 | Marrón kraft                   | 23 de 23       | 10 de 23       |
| Nada                 | Cuadros blancos y negros       | 23 de 23       | 3 de 23        |
| Nada                 | Negro                          | 23 de 23       | 0 de 23        |
| 1 cuadrado           | Negro                          | 23 de 23       | 19 de 23       |
| 2, 3 o 4 cuadrados   | Blanco, kraft, cuadros y negro | 23 de 23       | 23 de 23       |

![Un código QR sin margen blanco, con los cuadrados del borde fundidos con el fondo negro](/blog/illustrations/ar-qr-code/margin-none.webp "Ilustración de nuestra prueba de lectura: sin blanco alrededor del código, sobre negro. Vision lo leyó y OpenCV no.")
![El mismo código QR con un margen blanco de cuatro cuadrados, sobre fondo negro](/blog/illustrations/ar-qr-code/margin-four.webp "Ilustración de nuestra prueba de lectura: el mismo código con cuatro cuadrados de blanco. Lo leyeron los dos programas.")

**La decisión:** deja cuatro cuadrados. En nuestra pantalla bastaron dos, pero los otros dos compensan un corte torcido o el marco que añada quien diseñe la etiqueta. Uses la herramienta que uses, cuenta los cuadrados de blanco que hay en el archivo y añade los que falten.

## ¿Qué colores y qué papel funcionan?

Imprímelo en negro sobre blanco y en papel mate. Si el negro no pega con tu diseño, usa un azul, un verde o un marrón muy oscuros, que la [guía de color de GS1](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) también da por buenos.

- **No inviertas los colores.** GS1 acepta un código claro sobre fondo oscuro para los lectores de tienda. En nuestra prueba en pantalla, Vision leyó así los 23 y OpenCV ninguno, así que no cuentes con que todos los lectores lo acepten.
- **Que sea oscuro, aunque un tono pálido funcione en pantalla.** El amarillo, el azul pastel y el gris sobre blanco pasaron en los dos programas. Aun así, la [guía de impresión de GS1](https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/) pide evitar los cuadrados rojos, naranjas, amarillos o pastel, y los degradados. El papel, la tinta y la luz de la tienda se comen parte del contraste que la pantalla conserva.
- **Evita los brillos.** La misma guía desaconseja las películas metalizadas, las tintas metálicas o muy brillantes y los materiales transparentes. Si tu caja es kraft, metalizada o transparente, imprime un recuadro blanco mate del tamaño del espacio total y pon el código encima.
- **El logo, al lado del código.** GS1 desaconseja poner un logo dentro, porque cuenta como un daño en el código. Si no puedes evitarlo, que ocupe como mucho una cuarta parte del ancho del código, y sube el nivel a H.

Ese límite del logo sale de nuestra prueba en pantalla, no de una norma. Una marca en el centro que tapaba el 15 o el 25 % del ancho pasó en los dos programas. Con el 35 %, Vision leyó 17 de 23 y OpenCV, 11.

## ¿Dónde se coloca el código?

En una parte plana y mate de lo que el cliente ya tiene en la mano o delante. Los tamaños de abajo son nuestro punto de partida; que los confirme tu propia prueba.

| Sitio                   | Empieza con                         | Cuidado con                                                                                 |
| ----------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------- |
| Etiqueta colgante       | De 20 a 25 mm, nivel M o Q          | Que el agujero y el cordón no pisen el blanco                                               |
| Catálogo                | De 20 a 25 mm, nivel M              | El pliegue central: aléjalo de él y pruébalo con el catálogo abierto                        |
| Tarjeta en un expositor | 30 mm, nivel M                      | Los focos: inclínala para que no se reflejen                                                |
| Escaparate              | Más grande: decídelo desde la acera | Los reflejos, de día y de noche                                                             |
| Caja                    | 25 mm o más, nivel Q                | Una sola cara plana, lejos de pliegues, juntas y precinto. Pruébalo tras cerrarla y moverla |

Si vendes a tiendas, la [guía de la line sheet](/es/guias/line-sheet-catalogo-mayorista) enseña en qué parte de cada ficha va el código.

**Di para qué sirve el código.** Un QR solo, sin más, no le da a nadie un motivo para sacar el móvil. Escribe una frase corta al lado, fuera del blanco, y añade la dirección en texto para quien no pueda escanear:

> Escanea y mira esta mesa en tu casa: example.com/p/T-014

### ¿Se puede poner un código QR en una superficie curva?

Mejor no. En un tarro, la base de una lámpara o la pata de una mesa, cuelga una tarjeta plana. La curva estrecha los cuadrados de los lados, y más aún cuando alguien mira en ángulo.

Si tiene que ir en la curva, que la etiqueta entera, blanco incluido, no pase de **la mitad del diámetro**. En nuestra prueba en pantalla, todos los códigos de ese ancho se leyeron de frente, en los dos programas.

En un objeto de 60 mm te queda una etiqueta de 30 mm, donde entra un código de 20 mm con su blanco. En uno de 30 mm no entra nada útil, así que cuelga una tarjeta.

De frente es el caso fácil. Vistas desde 20 grados a un lado, esas mismas etiquetas de medio diámetro se siguieron leyendo en Vision, y las 23 fallaron en OpenCV. De lado, los dos programas solo leyeron todos los códigos hasta un octavo del diámetro, un ancho demasiado estrecho para casi cualquier objeto.

![Un código QR en una etiqueta curva que mide la mitad del diámetro del objeto, visto de frente y apenas estrechado](/blog/illustrations/ar-qr-code/curve-half.webp "Ilustración de nuestra prueba de lectura: una etiqueta que mide la mitad del diámetro, vista de frente. La leyeron los dos programas.")
![Un código QR en una etiqueta casi tan ancha como el diámetro del objeto, visto desde un lado, con el borde derecho comprimido en líneas finas](/blog/illustrations/ar-qr-code/curve-full.webp "Ilustración de nuestra prueba de lectura: una etiqueta más o menos tan ancha como el diámetro, vista desde 20 grados a un lado. No la leyó ninguno de los dos programas.")

## ¿Cómo pruebas el código antes de imprimir la tirada?

Imprime uno en el papel definitivo, al tamaño definitivo y en la máquina que hará el trabajo. La prueba en papel y con móviles no la hemos hecho nosotros: esta es la lista que seguiríamos, no un resultado. Los mínimos para darlo por bueno los hemos elegido nosotros.

1. **Mídelo.** Comprueba con una regla el ancho del código y el blanco de los cuatro lados. **Vale si** se desvía medio milímetro como mucho de tus cifras y nada toca el blanco.
2. **Ponlo en su sitio.** En la etiqueta, la caja cerrada, el catálogo abierto o el escaparate, con la luz que vaya a tener.
3. **Escanéalo diez veces con un iPhone y diez con un Android,** desde donde vaya a estar la gente. Usa la cámara normal y empieza de cero cada vez. **Vale si** se lee las diez veces con los dos, en tres segundos como mucho cada vez.
4. **Escanéalo de lado,** a unos 20 grados por la izquierda y por la derecha. **Vale si** se lee sin que te acerques más. Si la etiqueta va en una curva, no te saltes este paso.
5. **Repítelo una vez con datos móviles,** sin wifi. **Vale si** el modelo aparece en diez segundos como mucho.
6. **Pulsa el botón de RA.** **Vale si** sale la pieza correcta, en el acabado correcto y con el tamaño que le pusiste.
7. **Prueba con un móvil sin RA** o con un ordenador. **Vale si** la página sigue mostrando el modelo o una foto, el nombre y las medidas.

Si falla, cambia una sola cosa y vuelve a imprimir, en este orden: más blanco, un sitio más plano, una dirección más corta, un código más grande.

Copia esta hoja y rellena una línea por móvil:

| Fecha | SKU   | Papel y acabado | Código / espacio total | Móvil | Lecturas de 10 | Lectura más lenta | Pieza y acabado correctos | Firma |
| ----- | ----- | --------------- | ---------------------- | ----- | -------------- | ----------------- | ------------------------- | ----- |
|       | T-014 |                 | 20 / 25,5 mm           |       |                |                   |                           |       |
|       | T-014 |                 | 20 / 25,5 mm           |       |                |                   |                           |       |

Después manda el archivo a la imprenta con esta nota. Cambia 25,5 por el espacio total de tu código:

> Código QR en formato vectorial. Va impreso a 25,5 × 25,5 mm, margen blanco incluido. Negro sobre blanco, acabado mate. Por favor, no cambiéis el tamaño ni los colores, no cortéis dentro del margen y no pongáis nada encima. Enviadme una prueba en el papel definitivo antes de imprimir la tirada.

## ¿Qué suele fallar y cómo se arregla?

| Qué ves                                        | Causa probable                                                    | Solución                                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------- |
| La cámara no hace caso al código               | Una foto, un marco o el corte invaden el blanco                   | Despeja cuatro cuadrados por cada lado                                     |
| Se lee en pantalla y falla en papel            | Un PNG ampliado, o cuadrados demasiado pequeños para la impresora | Usa el archivo vectorial y dale a cada cuadrado cuatro puntos de impresora |
| Se lee en la mano y falla en el escaparate     | Está pensado para menos distancia, o hay un reflejo               | Imprímelo más grande, inclínalo y pruébalo de día y de noche               |
| Solo falla con las luces de la tienda          | Plastificado brillante o película metalizada                      | Papel mate, o un recuadro blanco mate                                      |
| Se lee de frente y falla de lado               | La etiqueta rodea una curva                                       | Una tarjeta plana colgada                                                  |
| Sale una página de error o de inicio de sesión | La página es privada, ha cambiado de nombre o se ha borrado       | Hazla pública o lleva la dirección corta a otro sitio                      |

## ¿Cómo mantienes vivos los códigos impresos?

Guarda una lista con todas las direcciones que has impreso y ábrelas todas una vez al mes. Una etiqueta puede durar más que dos versiones de tu web.

| SKU   | Dirección impresa             | Hoy abre                           | Impresa en                      | Última revisión |
| ----- | ----------------------------- | ---------------------------------- | ------------------------------- | --------------- |
| T-014 | `https://example.com/p/T-014` | Ficha de la mesa auxiliar de roble | Etiqueta, catálogo de primavera |                 |
| T-015 | `https://example.com/p/T-015` | Ficha de la mesa auxiliar de nogal | Etiqueta                        |                 |

- **Haz la revisión desde un móvil sin la sesión iniciada** y compara la pieza y el acabado de la página con el SKU.
- **Cuando sustituyas una página,** cambia la redirección antes de borrar la antigua.
- **Cuando dejes de vender una pieza,** lleva su dirección a la más parecida que tengas y dilo en la página. Nunca le des un SKU antiguo a un producto nuevo.
- **Renueva el dominio.** Si caduca, todos los códigos impresos dejan de funcionar a la vez.

## Preguntas frecuentes

### ¿Hace falta una app para escanear un QR de realidad aumentada?

En la mayoría de los móviles, no. La cámara normal lee el código: Apple lo explica para [iPhone y iPad](https://support.apple.com/es-es/102680). Después, la vista de RA se abre en Quick Look en un iPhone, y en Scene Viewer en los móviles Android compatibles con los servicios de RA de Google.

### ¿Sirve el mismo código QR para iPhone y Android?

Sí, si el código abre una página web y no un archivo. La página detecta el móvil y abre el visor que le toca, con un archivo USDZ en iPhone y un GLB en Android. Un enlace directo a uno de esos archivos solo sirve para uno de los dos móviles, así que déjalo para tus pruebas.

### ¿Necesito un generador especial de QR de realidad aumentada?

No: el código solo guarda una dirección web, así que sirve cualquier generador de QR, incluidos los de Chrome y Edge. Los servicios de RA de pago venden otra cosa: alojan el modelo y la página de RA, y algunos cuentan los escaneos. Si ya tienes una página con botón de RA, solo te falta el código.

### ¿Puedo cambiar adónde lleva un código QR ya impreso?

Solo si la dirección que lleva dentro la controlas tú. El dibujo de cuadrados no puede cambiar una vez impreso, pero puedes llevar tu dirección corta a otra página cuando quieras. Si imprimiste una dirección larga de una web que no es tuya, necesitas un código nuevo.
