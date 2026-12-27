---

group: "chatgpt-3d-model"
topic: making
title: "¿Puede ChatGPT hacer modelos 3D? Lo que funciona hoy"
description: "Sí, de tres formas: con código, con una imagen o con una herramienta 3D conectada. Qué hacen hoy ChatGPT, Claude y Gemini, y un prompt para copiar."
date: 2027-01-05
updated: 2027-01-05
author: Jorge Rodríguez
authorType: person
keyword: "chatgpt 3d"
cta: "Si tu producto ya existe, ahórrate el script: sube una foto y mira gratis sus nueve vistas."
---

Sí, ChatGPT puede hacer modelos 3D de tres formas: escribe el código que construye la pieza, dibuja una imagen de referencia para una herramienta de imagen a 3D o usa una herramienta 3D que tú le conectes. El código va bien con objetos sencillos de medidas conocidas. Si el producto ya existe, parte de una foto.

![Ilustración de una peonza de madera de pie sobre la punta, con una mitad en arce torneado y la otra en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/chatgpt-3d-model/hero.webp "Ilustración, no un resultado de Easy Render: una peonza de madera, mitad acabada y mitad malla 3D.")

## ¿Puede ChatGPT hacer un modelo 3D que se abra en otro programa?

Puede, pero lo que recibes depende del camino. Con el código te llevas un script, y el archivo 3D solo aparece cuando un programa lo ejecuta. Una imagen es plana y otra herramienta tiene que convertirla en modelo; una herramienta conectada, en cambio, te devuelve el modelo.

Dos preguntas te dicen cuál te conviene:

- **¿Puedes describirlo con cilindros, cajas y medidas?** Pide código.
- **¿Existe y puedes hacerle una foto?** Usa una herramienta conectada o sube tú la foto a una de imagen a 3D.

Si has contestado que no a las dos, el objeto todavía es una idea. Para eso sirve la imagen. Si ya lo has dibujado a mano, mira [cómo escanear el dibujo y llevarlo a 3D](/es/guias/boceto-a-modelo-3d).

![Una misma petición al asistente se divide en tres caminos: código que un programa ejecuta para crear un archivo 3D, una imagen de referencia que otra herramienta convierte en modelo y una herramienta 3D conectada que devuelve el modelo](diagram:assistant-3d-routes "Diagrama, no una captura: la misma petición y lo que tienes al final de cada camino.")

Elijas el que elijas, la prueba es la misma. El archivo se abre en un visor fuera del chat, gira y tiene más de cero triángulos. El dibujo de un taburete no cumple ninguna de esas tres condiciones.

## ¿Qué pueden hacer hoy ChatGPT, Claude y Gemini?

Esta tabla sale de las páginas de cada empresa, consultadas el 26 de diciembre de 2026. «No consta» quiere decir que esas páginas no lo mencionan, no que sea imposible. Los planes y los formatos cambian a menudo, así que abre la página enlazada antes de pagar.

|                                        | ChatGPT                                                                                                                                                                                                    | Claude                                                                                                                                                             | Gemini                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3D que puedes girar en pantalla        | Sí, en ChatGPT Espacio (Space en inglés), con Plus, Pro, Business o Enterprise: sus páginas pueden llevar [un modelo 3D que se explora](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) | Sí, en 3D Builds. También crea [páginas HTML y React](https://support.claude.com/es/articles/12111783-create-and-edit-files-with-claude), donde cabe una escena 3D | Sí, [modelos interactivos en el chat](https://workspaceupdates.googleblog.com/2026/08/generate-interactive-simulations-and-models-in-the-Gemini-app.html)                                                                                                                                                                                         |
| Exportar un archivo 3D sin añadir nada | No consta                                                                                                                                                                                                  | [3D Builds](https://support.claude.com/es/articles/19151300-get-started-with-claude-3d-builds), en beta en Pro, Max y Ultra: STL, 3MF y STEP                       | Sin confirmar a día de hoy. En febrero de 2026 Google dijo que [Deep Think](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/) podía convertir un boceto en un archivo para impresión 3D; su [página actual de modelos](https://support.google.com/gemini/answer/18648722?hl=es) no incluye Deep Think |
| Imágenes de referencia                 | Sí, [en todos los planes](https://help.openai.com/es-es/articles/11084440-images-in-chatgpt)                                                                                                               | No consta                                                                                                                                                          | Sí, [hasta cuatro por petición](https://support.google.com/gemini/answer/14286560?hl=es), o diez con AI Pro o Ultra                                                                                                                                                                                                                               |
| Herramientas 3D listas para conectar   | Complementos, como [Meshy 3D](https://chatgpt.com/plugins/meshy), con cuenta de Meshy                                                                                                                      | Conectores, como [el de Blender](https://claude.com/marketplace/plugins/blender), que necesita un complemento en Blender                                           | No consta en la [lista de aplicaciones conectadas](https://support.google.com/gemini/table/17434654?hl=es) de Google                                                                                                                                                                                                                              |
| Tu propia herramienta, con su URL      | [Business y Enterprise/Edu](https://help.openai.com/es-es/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), en la web                                                                           | [Todos los planes](https://support.claude.com/es/articles/11175166), con un solo conector personalizado en el gratuito                                             | [Cuentas personales](https://support.google.com/gemini/answer/17209137), con 18 años o más, en EE. UU., en inglés y con el Historial activado                                                                                                                                                                                                     |

No hemos probado los tres con el mismo encargo, así que aquí no hay ranking. La tabla te dice con qué cuentas según tu plan. Lo que viene ahora vale para cualquier asistente que escriba código.

## ¿Cómo se consigue un archivo 3D a partir de código?

Necesitas dos programas: el asistente, que escribe el script, y Blender, que lo ejecuta. Blender es [gratis y de código abierto](https://github.com/blender/blender), y se descarga de [blender.org](https://www.blender.org/download/). El asistente no toca tu ordenador en ningún momento: copias el script en un archivo y lo ejecutas tú.

1. **Elige un objeto de formas simples.** Un taburete, una estantería, una caja o una maceta lisa. Una butaca tapizada no, porque nadie sabe describir sus pliegues con números.
2. **Pide medidas, unidades y suelo.** Pega esto y cambia el objeto: `Write a Blender 5.2 Python script that builds a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards. Use metres. One oak material. Put the lowest point exactly at Z = 0. Export a GLB to the path given after "--". Print triangle count, bounding box, lowest point and file size.` Está en inglés porque es la versión que probamos; el resto se lo puedes pedir en español.
3. **Lee el script antes de ejecutarlo.** Solo debería crear formas y escribir un archivo. Si descarga algo, borra carpetas o pide una clave, no lo ejecutes. El nuestro tenía 265 líneas: si no entiendes el tuyo, pídele al asistente que te explique cada línea que lea, escriba o descargue algo.
4. **Guárdalo como texto sin formato.** Crea una carpeta vacía y guarda ahí el script con el nombre `stool.py`. En TextEdit, en un Mac, elige antes **Formato > Convertir a texto sin formato**.
5. **Abre un terminal en esa carpeta.** Abre Terminal en un Mac o PowerShell en Windows, escribe `cd` y un espacio, arrastra la carpeta a la ventana y pulsa Intro.
6. **Ejecútalo.** En un Mac: `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
7. **Comprueba cinco números:** más de cero triángulos, ancho y fondo de 0,320 m o algo más, porque las patas pueden sobresalir (los nuestros: 0,320 y 0,342), alto de 0,450 m y punto más bajo en 0. Después arrastra el GLB a [nuestro visor 3D gratuito](/es/visor-3d), que funciona en el navegador, gíralo y míralo por debajo.
8. **Pide las correcciones de una en una,** con uno de los dos mensajes de abajo.

Si el script se para con un error, pégalo entero, sin resumirlo, junto con tu versión exacta de Blender. Con esas dos cosas se arregló el nuestro. El mensaje puede ser este:

> El script se ha parado y no ha creado ningún archivo. Uso Blender 5.2.3 LTS. Corrige la causa, no cambies nada más y mándame otra vez el script completo. Esto es todo lo que ha salido en el terminal: (pégalo aquí)

Si se ejecuta pero falla un número, di cuál esperabas y cuál te ha salido. Este mensaje es una plantilla, así que pon tus cifras:

> El punto más bajo está en -0.0018 m y debería ser 0. Corta el extremo de las patas en horizontal, a la altura Z = 0, y deja la parte de arriba del asiento a 0.450 m. No cambies nada más. Vuelve a imprimir los cinco números.

Si después de tres rondas no salen bien los cinco, cambia de camino.

En Windows, empieza el comando por `& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"` y deja el resto igual. Comprueba que esa ruta coincide con tu instalación. Nosotros solo lo hemos ejecutado en un Mac.

En el comando, `--background` hace que no se abra ninguna ventana y `--factory-startup` ignora la escena de inicio que tengas guardada, para que el resultado no dependa de tu configuración.

### ¿Y si no tienes Blender?

Pide primero al asistente que ejecute él mismo el código y te dé el GLB. ChatGPT [puede ejecutar Python](https://help.openai.com/es-es/articles/8437071-data-analysis-with-chatgpt) y Claude [puede crear archivos](https://support.claude.com/es/articles/12111783-create-and-edit-files-with-claude), pero ninguna de las dos páginas menciona el GLB y no lo hemos probado. Si no aparece ninguna descarga, recurre a una página web.

Three.js, una biblioteca que dibuja 3D en el navegador, tiene [un exportador que escribe archivos GLB](https://threejs.org/docs/pages/GLTFExporter.html). La página carga Three.js desde internet, así que necesitas conexión.

1. **Pide la página.** `Write one HTML page that uses Three.js to build a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards, lowest point at zero. Work in metres. Let me turn it with the mouse, and add a button that downloads it as a GLB with GLTFExporter, binary set to true.`
2. **Guarda la respuesta como texto sin formato, con el nombre** `stool.html`, y ábrela en el navegador.
3. **Pulsa el botón** y abre el GLB en otro visor.

A nosotros este prompt nos funcionó a la primera en Chromium, también en un solo intento y con la misma IA que la prueba de Blender de más abajo. El taburete giraba y el botón descargó un GLB de 0,320 × 0,342 × 0,450 m, con 4.128 triángulos y 95.560 bytes.

En Claude Pro, Max o Ultra, con 3D Builds no tienes que tocar código, pero exporta STL, 3MF o STEP, no GLB. Activa la creación de archivos en **Configuración > Capacidades**, pide 3D Builds por su nombre, da las medidas y usa **Compartir > Exportar**. Anthropic dice que el primer diseño [suele tardar varios minutos](https://support.claude.com/es/articles/19151300-get-started-with-claude-3d-builds).

### ¿Qué tipo de código conviene pedir?

| Pide                    | Recibes                                                               | Úsalo para                                     | Falla cuando                                                                                                                        |
| ----------------------- | --------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Python para Blender     | GLB, FBX, OBJ o un archivo de Blender                                 | Un objeto con material que va a una página web | No tienes Blender o la forma es orgánica                                                                                            |
| Un script de OpenSCAD   | Un sólido que cambias editando números y que se guarda como STL u OFF | Piezas técnicas cuyas medidas van a cambiar    | Buscas aspecto de producto: [su propia web](https://openscad.org/about.html) dice que se centra en el CAD, no en la parte artística |
| Una página con Three.js | Una escena en el navegador                                            | Una demo rápida o un modelo sin instalar nada  | Se te olvida pedir el botón de exportar                                                                                             |

Si el modelo va a una página web, pide GLB, que guarda la forma y el material en un solo archivo. [Qué lleva dentro un archivo GLB](/es/guias/archivo-glb) explica cómo abrirlo y revisarlo.

## ¿Qué pasó cuando probamos este prompt?

Le dimos el prompt del paso 2, palabra por palabra, a Claude Opus 5.6 en Claude Code, y le pedimos que contestara de una sola vez, sin ejecutar ni consultar nada. Fue un solo intento y no usamos ChatGPT ni Gemini, así que no sirve para comparar asistentes. Ejecutamos cada script en Blender 5.2.3 LTS, en un Mac.

La ronda 1 se paró con `RuntimeError: internal error setting the array` y no creó ningún archivo. El script leía dos veces una lista que solo se puede leer una. Pegamos el error completo y la versión de Blender, y la ronda 2 cambió una línea por dos y superó las cinco comprobaciones.

| Comprobación         | Lo que pedimos       | Ronda 1                       | Ronda 2                                             |
| -------------------- | -------------------- | ----------------------------- | --------------------------------------------------- |
| Archivo              | Un GLB               | Ninguno, se paró con un error | 105.088 bytes                                       |
| Ancho del asiento    | 0,320 m              | Sin archivo                   | 0,320 m                                             |
| Fondo, con las patas | Sin indicar          | Sin archivo                   | 0,342 m                                             |
| Alto                 | 0,450 m              | Sin archivo                   | 0,450 m                                             |
| Punto más bajo       | 0                    | Sin archivo                   | 0,000 m                                             |
| Triángulos           | Sin indicar          | Sin archivo                   | 2.864                                               |
| Material             | Un material de roble | Sin archivo                   | Uno, con una textura de veta que nadie había pedido |

![Ilustración de un taburete redondo de roble con tres patas inclinadas que se estrechan hacia abajo, renderizado a partir del modelo que creó el script de la ronda 2](/blog/illustrations/chatgpt-3d-model/stool.webp "Ilustración, no un resultado de Easy Render: el taburete de la ronda 2, creado con un script y renderizado en Blender.")

En esta prueba, todas las medidas que escribimos salieron exactas, incluidos los 30 mm del asiento, y para cambiar una basta con tocar un número. La superficie es otra historia. El script se inventó la veta, así que el modelo parece roble en general, no tu taburete, con sus nudos, sus marcas de uso y sus ensamblajes.

![Modelo 3D interactivo de un taburete redondo de roble con tres patas, creado con un script de Python](/blog/models/chatgpt-stool.glb "Hecho con código, no con Easy Render: el taburete de la ronda 2, con 2.864 triángulos y una textura dibujada por el script. Arrastra para girarlo y míralo por debajo.")

### ¿Por qué el prompt habla del suelo?

Un script anterior y más sencillo, también de Claude, dejó las patas 1,8 mm por debajo del suelo. Cada una acababa en un disco plano y, al inclinarla, el borde interior del disco bajaba. Subir todo el taburete lo arregló, pero quedó 2 mm más alto de la cuenta: vuelve a medir el alto después de cada corrección.

![Ilustración del extremo de una pata de taburete en dos momentos: primero con el borde interior por debajo de la línea del suelo y después con ese borde apoyado](/blog/illustrations/chatgpt-3d-model/stool-foot.webp "Ilustración, no un resultado de Easy Render: una pata del script anterior, 1,8 mm por debajo del suelo y luego apoyada, con el suelo cortado para que se vea el extremo.")

## ¿Cuándo basta con una imagen de referencia?

Usa una imagen generada cuando el objeto todavía es una idea y quieres verlo en 3D antes de que alguien lo fabrique. La imagen es solo el punto de partida: aún te hace falta una herramienta de imagen a 3D que la convierta en modelo.

1. **Pide un solo objeto, entero.** `Una foto de producto de un taburete redondo de roble con tres patas, vista de tres cuartos y un poco desde arriba, el objeto entero en el encuadre, fondo claro y liso, luz suave y uniforme, sin texto.`
2. **Para los otros lados, edita esa misma imagen.** `Enséñame el mismo taburete por detrás. Deja exactamente iguales las patas, el canto del asiento y la madera.` Si empiezas de cero, cada vez te saldrá un taburete distinto.
3. **Compara las partes que definen el diseño.** Cuenta las patas y repasa asas, costuras y grosores en todas las vistas.
4. **Si las vistas no coinciden, quédate solo con la mejor.** Con vistas que se contradicen, la herramienta 3D intenta construir dos objetos a la vez.
5. **Súbela a la herramienta 3D y revisa todos los lados de la vista previa** antes de pagar por el modelo.

No lo hagas con un producto que ya vendes. Una imagen generada se inventa justo los detalles en los que se va a fijar tu cliente, como las costuras o la forma de un asa. Haz una foto del producto real: [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara esa opción con escanear y con modelar a mano.

## ¿Cómo conectas una herramienta 3D a ChatGPT o Claude?

La herramienta conectada hace el trabajo en 3D y te devuelve el resultado en la conversación. En ChatGPT, mira en **Configuración > Complementos**. En Claude, abre la página de conectores y elige **Añadir conector personalizado** si la herramienta no está en la lista.

1. **Conecta una herramienta 3D, no tres.** Con varias, no sabrás cuál ha creado el archivo ni cuál ha gastado tus créditos.
2. **Dale la foto del producto real** y pide solo una vista previa: `Haz una vista previa a partir de esta foto. No generes ningún modelo de pago. Enséñame todas las vistas y el coste.`
3. **Mira todas las vistas.** Compáralas con el producto delante, empezando por la parte de atrás y la base.
4. **Aprueba tú el coste.** Algunas herramientas cobran por cada generación. La guía de Meshy dice que [cada generación consume créditos de Meshy](https://docs.meshy.ai/es/webapp/plugins/chatgpt/introduction) y que ChatGPT puede pedirte antes que confirmes. Su plan gratuito permite [10 descargas al mes, sin texturas](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan).
5. **Abre el archivo final fuera del chat.** Es la única prueba de que tienes un modelo y no la descripción de uno.

Easy Render es una opción para este camino. Su [servidor MCP](/es/mcp), la dirección a la que se conecta el asistente, recibe una foto de producto y devuelve gratis una hoja con nueve vistas, con una cuenta gratuita y sin tarjeta. Si tu asistente no puede subir la foto que has adjuntado, pásale un enlace https público a la imagen.

Crear el modelo es un paso aparte que cuesta {{renderCredits}} créditos. Pide al asistente que envíe ese número como `max_credits` al crearlo, y el servidor lo rechazará si va a costar más.

Para añadirlo en Claude, pega `https://easyrender.ai/api/mcp` como conector personalizado. Funciona en todos los planes, aunque en Team y Enterprise lo añade un propietario.

En ChatGPT, entra en **Complementos > + > Añadir servidor MCP personalizado**. Su página de ayuda solo nombra hoy Business y Enterprise/Edu, así que, si tienes otro plan, sube la foto en nuestra web.

Si ya tienes el modelo y lo que buscas es ayuda para colocarlo e iluminarlo, conecta Blender. En [montar la escena de un producto con Blender MCP](/es/guias/blender-mcp-flujo-producto) tienes la configuración y las instrucciones para pegar.

## ¿Qué camino le va a tu objeto?

Para una forma sencilla con medidas exactas, código. Para un producto que puedes fotografiar, una herramienta conectada o una web de imagen a 3D que [convierta la foto en un modelo 3D](/es/guias/como-crear-un-modelo-3d-a-partir-de-fotos). La imagen generada, solo cuando no hay nada que fotografiar.

|                               | Código                                           | Imagen generada y luego 3D                | Herramienta 3D conectada                 |
| ----------------------------- | ------------------------------------------------ | ----------------------------------------- | ---------------------------------------- |
| Medidas                       | Las que escribes                                 | No están en la imagen: las añades después | No están en la foto: las añades después  |
| Parecido con el producto real | Medidas correctas, superficie inventada          | El que permita una imagen ya inventada    | Parte de la foto real                    |
| Cambiarlo después             | Fácil: cambias un número y lo vuelves a ejecutar | Retocas la malla o empiezas de nuevo      | Retocas la malla o empiezas de nuevo     |
| Qué pagas                     | El plan del asistente y tu tiempo                | El plan y la herramienta 3D               | El plan y la herramienta 3D              |
| Cuándo parar                  | Tres rondas sin pasar las comprobaciones         | Las vistas enseñan objetos distintos      | La vista previa no se parece al producto |

Si al final necesitas una herramienta 3D, elígela con tu producto más difícil, no por su galería. En [cómo probar generadores de modelos 3D con IA](/es/guias/mejores-generadores-3d-ia) tienes una forma justa de compararlos.

## ¿Qué suele fallar y cómo se arregla?

| Qué ves                                                  | Por qué                                                                               | Qué hacer                                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Pediste un modelo 3D y te ha dado una imagen             | Entendió «modelo 3D» como un estilo de dibujo                                         | Nombra el archivo y el programa: «un script de Blender que exporte un GLB»          |
| El script se para con un error y no hay archivo          | Un fallo en el código, como en nuestra ronda 1, o código para otra versión de Blender | Pega el error completo y tu versión exacta de Blender                               |
| El objeto mide 450 metros de alto                        | Los milímetros se escribieron como metros                                             | Escribe «usa metros» y pide que el script imprima el tamaño                         |
| Las patas se hunden en el suelo                          | Al inclinarse, el borde de la pata baja: 1,8 mm en nuestro script anterior            | Pide que las patas acaben planas a ras de suelo y vuelve a medir el alto            |
| Por delante está bien y por detrás, roto                 | Faltan caras o miran hacia dentro                                                     | Míralo por detrás y por debajo, y pide que cierre la forma y recalcule las normales |
| El color desaparece al exportar                          | El formato solo guarda la forma, como el STL                                          | Exporta un GLB para la web. En 3D Builds, de Claude, el 3MF conserva los colores    |
| El frente, el lateral y la trasera son objetos distintos | Cada imagen se generó desde cero                                                      | Edita la primera imagen en vez de pedir otra                                        |
| Dice que el archivo está listo, pero no hay enlace       | Describió el resultado o no pudo escribir el archivo en su entorno                    | Pide la descarga. Si no llega, ejecuta tú el script                                 |

## Preguntas frecuentes

### ¿Puede ChatGPT exportar un archivo STL o GLB?

En las páginas de ayuda de OpenAI que leímos el 26 de diciembre de 2026 no consta que exporte STL o GLB por sí solo. La vía documentada es un complemento: Meshy 3D ofrece los dos formatos y pide cuenta de Meshy. Sin él, pide un script y ejecútalo tú; quizá ChatGPT pueda ejecutarlo, pero no lo hemos probado.

### ¿Puede Claude hacer modelos 3D?

Sí. Claude escribe scripts como el de esta guía y, con 3D Builds, diseña objetos en el propio chat. Esa función está en beta en los planes Pro, Max y Ultra, y exporta STL, 3MF y STEP. No hemos probado 3D Builds, así que las cifras de esta página salen solo de los scripts.

### ¿Puede Gemini hacer modelos 3D?

Sí, en pantalla: según Google, la aplicación genera modelos interactivos, como una estructura de ADN que puedes girar y ampliar. En febrero de 2026 también dijo que Deep Think podía convertir un boceto en un archivo para impresión 3D, pero su página actual de modelos no lo incluye. Si quieres un GLB, pide un script y ejecútalo tú.

### ¿Un modelo 3D hecho con código sirve para una ficha de producto?

Puede servir para piezas geométricas y lisas, como una estantería o una caja, donde mandan las medidas. No sirve si el cliente se fija en la superficie, porque el código se la inventa. Nuestro script dibujó una veta de roble, pero no la de un taburete real. Si lo que vende es el aspecto, parte de una foto.

### ¿Puede ChatGPT convertir una foto en un modelo 3D?

Sí, si le conectas una herramienta que lo haga. El complemento de Meshy, por ejemplo, acepta una imagen adjunta. Sin ninguna conectada, puedes pedirle código que imite la forma de tu foto, pero la reconstruirá con figuras simples y dejará fuera la superficie real.
