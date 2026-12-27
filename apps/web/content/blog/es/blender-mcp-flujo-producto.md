---

group: "blender-mcp-product-workflow"
topic: automation
title: "Blender MCP: monta la escena de un producto con Claude"
description: "Usa Blender MCP con Claude para colocar un modelo de producto en una copia de tu escena, encuadrarlo, iluminarlo y renderizarlo sin tocar su malla."
date: 2026-12-13
updated: 2026-12-13
author: Jorge Rodríguez
authorType: person
keyword: "blender mcp"
cta: "Primero el modelo: sube una foto del producto y revisa gratis la hoja de ángulos antes de abrir Blender."
---

Blender MCP conecta Claude con una sesión abierta de Blender para que lea la escena y ejecute los cambios que pidas. Para trabajo de producto, aprueba antes el modelo 3D, guarda el GLB en tu equipo y pide a Claude que lo importe en una copia de la escena, lo coloque, añada cámara y luz y lo renderice.

![Ilustración de un foco de escritorio sobre una base redonda, con una mitad pintada en gris pizarra y la otra en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/blender-mcp-product-workflow/hero.webp "Ilustración, no un resultado de Easy Render: un foco de escritorio dibujado mitad con su acabado pintado y mitad como el modelo de arcilla y malla alrededor del que se monta una escena.")

## ¿Qué es Blender MCP y qué conector te conviene?

MCP, el Model Context Protocol, es la forma en que Claude usa herramientas de otro programa. Un conector de Blender tiene dos partes: un complemento que se ejecuta dentro de Blender y un servidor con el que habla Claude. Claude ve una lista de herramientas, y cada cambio que hace pasa por una de ellas.

En diciembre de 2026 hay dos conectores que conocer. Blender Lab publica uno en el [directorio de conectores de Claude](https://claude.com/connectors/blender), listado desde abril de 2026 con la insignia de verificado por Anthropic, y necesita su complemento instalado. El proyecto comunitario [MCP for Blender](https://github.com/ahujasid/blender-mcp) es de código abierto, y su README aclara que no tiene relación con la Blender Foundation.

| Pregunta          | Conector de Blender Lab                                  | MCP for Blender (comunidad)                                   |
| ----------------- | -------------------------------------------------------- | ------------------------------------------------------------- |
| Quién lo publica  | Blender Lab                                              | Un desarrollador independiente                                |
| Cómo se añade     | Desde el directorio de Claude, más su complemento        | `uvx mcp-for-blender` y activar su complemento en Blender     |
| Leer la escena    | `get_objects_summary`, `get_object_detail_summary`       | `get_scene_info`                                              |
| Cambiar la escena | `execute_blender_code` (Python en la sesión abierta)     | `execute_blender_code`                                        |
| Ver el resultado  | Capturas de ventana y de área, `render_viewport_to_path` | `look`, con vistas de visor, cámara y render                  |
| Servicios extra   | Búsqueda en la API de Python y el manual incluidos       | Bibliotecas de recursos y generación 3D con otros proveedores |

Los nombres de herramientas de Blender Lab salen de su [lista publicada de herramientas](https://projects.blender.org/lab/blender_mcp/raw/branch/main/readme_tools.rst), que también incluye herramientas en segundo plano que abren un `.blend` sin interfaz. Para montar escenas de producto, el conector oficial basta: tú pones el modelo y Claude solo necesita leer, ejecutar Python y mirar.

Con Shopify pasa algo parecido: varios servidores comparten nombre. Si el modelo va a acabar en tu tienda, la [comparativa de servidores MCP de Shopify](/es/guias/shopify-mcp) te dice cuál conectar y cómo llega el GLB al producto.

## ¿De dónde sale el modelo del producto?

El conector de escena coloca un modelo; no decide cómo es tu producto. Crea ese modelo a partir de la foto y apruébalo antes de que entre Blender. Al separar los dos trabajos, una petición sobre la escena nunca puede cambiar el producto sin que te enteres.

Con Easy Render, la foto se convierte en una previsualización privada con hoja de ángulos, gratis: solo necesitas una cuenta gratuita, sin tarjeta. Revisas las vistas, apruebas la creación del modelo 3D, que es de pago, y descargas un GLB. Los mismos pasos son herramientas del [servidor MCP de Easy Render](/es/mcp), así que Claude puede hacerlos en la misma conversación en la que después maneja Blender.

| Paso                        | Herramienta MCP de Easy Render                | Qué compruebas                                  |
| --------------------------- | --------------------------------------------- | ----------------------------------------------- |
| Previsualización de la foto | `create_render` con `image_url` o `upload_id` | Te devuelve el ID del render, que sigue privado |
| Esperar las vistas          | `get_render`, cada 5 a 15 segundos            | `hasSheet` está en true; entonces mira la hoja  |
| Crear el 3D tras aprobar    | `render_3d` con `max_credits`                 | El tope coincide con lo que aprobaste           |
| Un archivo para Blender     | `get_render` con `export_format: "blend"`     | Un enlace firmado que vale unos 10 minutos      |

Un modelo estándar cuesta {{renderCredits}} créditos, y `get_credits` te da el presupuesto en vivo antes de aprobar nada. `get_render` también exporta OBJ o FBX si tu flujo los necesita. En Claude Code, `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp` añade el servidor y `/mcp` inicia la sesión, según la [guía de MCP de Claude Code](https://code.claude.com/docs/en/mcp).

![Quién hace qué: el modelo sale de una foto y llega como archivo, tú abres una copia de la escena, y Claude con un conector de Blender lista objetos, coloca, encuadra, ilumina y renderiza](diagram:blender-mcp-handoff "Diagrama, no una captura: el modelo se crea y se aprueba primero, y después Claude solo edita la escena que lo rodea.")

Para una estantería o una caja sencilla con medidas conocidas, Claude también puede escribir el script que construye el modelo. [Crear modelos 3D con Claude o ChatGPT](/es/guias/chatgpt-modelos-3d) trae un prompt para copiar y las medidas que comprobamos en el resultado.

## ¿Cómo preparas una primera prueba segura?

`execute_blender_code` ejecuta cualquier Python que escriba Claude dentro de tu sesión, con tus permisos sobre los archivos. El README comunitario te pide guardar el trabajo antes de usarlo y avisa de que su socket no tiene autenticación: cualquiera que llegue al puerto puede ejecutar código en Blender. Trata igual cualquier conector hasta conocerlo.

1. **Trabaja sobre una copia.** Duplica la escena como `escena-prueba-01.blend` y cierra la maestra. Activa **Save Versions** en Preferencias para que cada guardado deje una copia de seguridad.
2. **Deja el modelo en una carpeta normal.** Descarga el GLB con el navegador o con tu propio script en una carpeta como `~/productos/MESA-ROBLE-01/`. Así Claude solo necesita una ruta, nunca tu clave de API.
3. **Arranca el conector y lista la escena.** Pide a Claude que liste todos los objetos antes de cambiar nada. Si la lista no coincide con lo que ves en el Outliner, para ahí.
4. **Un conector por sesión.** El proyecto comunitario avisa de que solo debe ejecutarse una instancia de su servidor. Con dos conectores de Blender en el mismo chat, cuesta saber qué complemento recibió cada llamada.

En el conector comunitario, `BLENDER_MCP_SAFE_MODE=1` revisa los scripts antes de ejecutarlos y bloquea el acceso a archivos, red y procesos. Desactívalo solo para el paso que lo necesite, como importar desde una carpeta.

## ¿Qué pasa cuando el GLB entra en Blender?

Importamos un modelo público de Easy Render, una mesa de comedor de roble, en Blender 5.2.3 LTS con **Archivo → Importar → glTF 2.0**. Llegó como un vacío llamado `world` con una malla dentro, `geometry_0`, de 11.890 triángulos, un material y una textura de 2048 × 2048.

glTF define +Y como arriba, según la [especificación glTF 2.0 de Khronos](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units), y Blender trabaja con Z arriba. El importador hizo la conversión: la mesa quedó de pie, sin ningún giro que corregir.

Cambia el nombre de la malla antes que nada. «El producto» es ambiguo para un asistente en cuanto la escena tiene suelo, cámara y luces. Ponle su SKU, aquí `MESA-ROBLE-01`, y úsalo en cada instrucción.

## ¿Qué deben decir las primeras instrucciones?

Dale a Claude una operación por mensaje y pídele que diga qué ha cambiado. Estas son las instrucciones detrás del render de abajo, cada una ejecutada como Python en la sesión abierta, igual que lo hace `execute_blender_code`.

1. «Importa `~/productos/MESA-ROBLE-01/mesa.glb` y cambia el nombre de la malla a `MESA-ROBLE-01`. No apliques sus transformaciones, no la escales ni la edites.»
2. «Añade un plano grande como suelo en el punto más bajo del producto, con un material gris mate de rugosidad 0,6.»
3. «Añade un vacío en el centro del producto, a media altura. Añade una cámara girada 35 grados desde el frente, algo por encima, con objetivo de 50 mm y una restricción Track To al vacío.»
4. «Añade una luz de área alta, delante a la izquierda, como luz principal y otra más débil y grande a la derecha como relleno, las dos apuntando al vacío.»
5. «Renderiza con Cycles a 1280 × 720, 96 muestras, eliminación de ruido activada y transformación de vista Standard, en `~/productos/MESA-ROBLE-01/foto-01.png`.»

![Render de Blender de un modelo de mesa de comedor de roble sobre un suelo gris, visto de tres cuartos desde arriba e iluminado desde la izquierda](/blog/figures/blender-mcp-product-workflow/table-staged-render.webp "GLB real de Easy Render de una mesa de roble, renderizado en Blender 5.2.3 LTS con Cycles. El suelo, las luces y la cámara los añadió un script de Python; la malla y la textura están tal como llegaron.")

Después de cada paso, mira antes de seguir. Pide una captura del visor o revisa tú el Outliner, y compara la lista de objetos con lo que esperabas. Un paso que añade tres objetos cuando pediste uno es motivo para deshacer, no para continuar.

La luz y las 96 muestras son un punto de partida. Si prefieres elegirlas tú, [haz el render del producto a mano en Blender](/es/guias/render-de-producto) con una sola luz y revisa la sombra a tamaño completo.

## ¿Qué no debe tocar Claude nunca?

El archivo del producto es el resultado aprobado, así que el trabajo de escena no lo toca. Pon la regla en el primer mensaje y compruébala al final con las cifras que apuntaste al importar.

| Comprobación         | Dónde se mira                                      | Qué debe mostrar                       |
| -------------------- | -------------------------------------------------- | -------------------------------------- |
| Número de triángulos | Superposición de estadísticas, o pídeselo a Claude | El mismo que al importar (aquí 11.890) |
| Materiales           | Propiedades de material de la malla del producto   | Los mismos nombres y una textura       |
| Modificadores        | Propiedades de modificadores                       | Ninguno añadido al producto            |
| Nombre del objeto    | Outliner                                           | Sigue siendo el SKU                    |
| Archivo maestro      | Explorador de archivos                             | Misma fecha, sin abrir                 |

Si quieres otro acabado en el producto, cámbialo donde se hizo el modelo y vuelve a descargarlo. En Blender cambia el suelo, la luz o la cámara, que para eso está una escena de presentación.

## ¿Qué falla y cómo se arregla?

| Síntoma                                        | Causa probable                                  | Solución                                                     |
| ---------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------ |
| Claude no conecta con Blender                  | Complemento sin arrancar o la app sin reiniciar | Arranca el servidor desde el complemento y reabre Claude     |
| Falla la primera orden y la siguiente funciona | La conexión aún se está abriendo                | Repite la primera lectura; el README comunitario lo menciona |
| Claude edita el suelo en vez del producto      | La petición decía «el producto», no un nombre   | Renombra la malla con su SKU y usa ese nombre                |
| El producto se hunde en el suelo               | Suelo en el origen y no en el punto más bajo    | Pide el suelo en el punto más bajo del producto              |
| El render sale negro o quemado                 | Potencia de luz pensada para otra escena        | Pide luces en relación con la caja que envuelve al producto  |
| Rechaza importar desde una carpeta             | El modo seguro bloquea el acceso a archivos     | Permite solo ese paso y vuelve a activar el modo seguro      |
| Responden dos conectores en el mismo chat      | Los dos complementos activados                  | Deja un solo conector de Blender por sesión                  |

## ¿Cómo sabes si te compensa?

Mide el trabajo de escena aparte del modelo. Cuenta los mensajes hasta una imagen aceptada, las veces que deshaces y cuántas imágenes cumplen tu lista de planos al primer render. Si un producto nuevo necesita tantos mensajes como el primero, convierte esas instrucciones en un script fijo.

La escena también te sirve cuando el mismo modelo va a otro sitio. Cómo sacar un GLB limpio del archivo montado está en [cómo exportar un GLB desde Blender](/es/guias/exportar-glb-blender), y la [guía de formatos de archivo 3D](/es/guias/formatos-de-archivo-3d) te ayuda a elegir entre GLB, OBJ y FBX para la siguiente herramienta.

Si prefieres que el paso del modelo vaya dentro de una automatización, el [agente de IA en n8n con MCP](/es/guias/agente-ia-n8n-modelos-3d-mcp) pone la aprobación en un flujo, y [automatizar tu catálogo 3D con n8n](/es/guias/automatizar-catalogo-3d-n8n) la repite en todo el catálogo sin duplicar trabajos. Para decidir cómo hacer el modelo desde el principio, empieza por [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

## Preguntas frecuentes

### ¿Qué MCP crea el modelo del producto?

En este flujo el modelo sale de una foto del producto, con su propio servicio, y el conector de Blender solo edita la escena. El conector comunitario también puede llamar a generadores 3D externos con sus propias claves y condiciones. Comprueba qué herramienta va a usar Claude antes de aprobar algo que gaste créditos o suba una foto.

### ¿Puedo probarlo con un GLB que ya tengo?

Sí. Importa un GLB conocido en una copia de la escena con el importador glTF, apunta su número de triángulos y los nombres de sus materiales, y pide a Claude que liste los objetos. Si Claude te da el mismo objeto y las mismas cifras, apunta al modelo correcto y puedes pasar a colocarlo.

### ¿Blender necesita mi clave de API?

No. Descarga el modelo a una carpeta local con el navegador o con tu propio script y dale a Claude solo la ruta del archivo. El código que Claude ejecuta dentro de Blender nunca debe llevar una clave, porque se ve en el chat y el conector lo ejecuta con tus permisos sobre los archivos.

### ¿La primera prueba debe tocar mi escena maestra?

No. Duplica el archivo de la escena, cierra la maestra y trabaja en la copia con las versiones guardadas activadas. Dale a Claude un producto con nombre y una operación cada vez, revisa la lista de objetos y una captura tras cada paso, y guarda el resultado aceptado con otro nombre.
