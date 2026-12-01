---

group: "n8n-batch-3d-catalog"
topic: automation
title: "Automatiza tu catálogo 3D con n8n sin duplicar trabajos"
description: "Convierte las filas de tu catálogo en modelos 3D revisados con n8n: versiones de foto, trabajos que se reanudan y un tope de gasto, sin pagar dos veces."
date: 2026-12-09
updated: 2026-12-09
author: Jorge Rodríguez
authorType: person
keyword: "automatizar catalogo 3d n8n"
cta: "Valida una foto del catálogo con la previsualización gratis antes de autorizar los productos que quieres construir en 3D."
---

Para automatizar un catálogo 3D con n8n, dale a cada producto un estado guardado en vez de generar cuando la celda del modelo esté vacía. Guarda el SKU, la versión de la foto, una clave de idempotencia, el ID del render y la revisión. Reserva las filas de una en una, reanuda lo empezado y limita los créditos del lote.

![Ilustración de tres cajas apiladas, con la mitad izquierda de cada una en verde salvia y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/n8n-batch-3d-catalog/hero.webp "Ilustración, no un resultado de Easy Render: tres cajas apiladas, mitad en color y mitad como modelo de arcilla y malla, como filas esperando en una cola.")

## ¿Qué camino te conviene: un bucle en n8n o la API de catálogo?

Los dos caminos convierten productos de tu tienda en archivos GLB. Cambia dónde se revisa cada modelo y quién lleva la cola. Elige primero el camino, porque de él dependen los campos que guardas y los permisos que das a la clave de API.

| Camino                            | Elígelo cuando                                                    | Qué guardas                                      |
| --------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------ |
| Bucle en n8n, revisión a revisión | Alguien mira cada previsualización antes de generar el 3D de pago | Versión de la foto, ID del render, tope aprobado |
| API de catálogo, una aprobación   | El dueño aprueba una lista de productos y un total por adelantado | Lista de artículos, ID de tienda, tope total     |
| Solo entrega                      | Los modelos ya existen y falta subirlos a las fichas              | ID del render, ID del producto, ID del archivo   |

El bucle en n8n es el inicio más seguro con un proveedor o una familia de producto nuevos, donde quieres ver cada previsualización. La API de catálogo encaja con una gama que ya conoces. Para un solo producto, empieza por [cómo integrar 3D en un flujo de n8n](/es/guias/integrar-3d-flujo-n8n) y vuelve cuando funcione sin sustos.

## ¿Qué tiene que guardar cada fila del catálogo?

Separa la identidad del producto del estado de la automatización. Una foto nueva del mismo jarrón de cerámica es una versión nueva de la fuente, no un producto nuevo, y necesita su propia revisión. Estos campos viven en tu tabla, no en la petición que envías a la API.

| Campo             | Qué guarda                              | Regla                                            |
| ----------------- | --------------------------------------- | ------------------------------------------------ |
| `sku`             | El producto                             | Nunca se reutiliza para otro producto            |
| `source_version`  | La foto exacta que quieres modelar      | Cambia cuando cambia el archivo de la foto       |
| `image_url`       | JPEG, PNG o WebP público en HTTPS       | Máximo 4 MiB, nunca un enlace privado            |
| `idempotency_key` | La identidad de creación de esa versión | Se crea una vez, por ejemplo `JARRON-01-foto-v3` |
| `render_id`       | El trabajo que creó el servicio         | Se guarda antes que cualquier otra cosa          |
| `state`           | El estado de tu cola                    | reservada, en_previsualizacion, en_revision...   |
| `approved_by`     | Quién aprobó esa versión de la foto     | Vacío hasta que decide una persona               |
| `media_id`        | El ID de archivo que devolvió la tienda | Se guarda antes de dar la fila por entregada     |

Guarda el estado del servicio en una columna distinta de tu `state`. Un render puede estar en `preview_ready` en el servicio mientras tu fila dice `rechazada`, y las dos cosas son ciertas.

## ¿Cómo evitas que dos ejecuciones cojan el mismo producto?

Una celda de hoja de cálculo no es un bloqueo. Dos ejecuciones programadas pueden leer «vacío» a la vez y crear trabajo las dos. Lleva la cola en una [tabla de datos de n8n](https://docs.n8n.io/data/data-tables/) o en tu propia base de datos, donde una actualización puede comprobar el estado anterior en el mismo paso.

1. **Una ejecución cada vez.** Lanza el flujo con un Schedule y, en n8n autoalojado, limita las ejecuciones de producción con el [control de concurrencia](https://docs.n8n.io/hosting/scaling/concurrency-control/) (`N8N_CONCURRENCY_PRODUCTION_LIMIT=1`). Las pruebas manuales quedan fuera de ese límite, así que no pulses Execute con la programación activa.
2. **Reserva antes de llamar.** Pasa la fila de `nueva` a `reservada` con el ID de la ejecución y léela otra vez. Si aparece otro ID de ejecución, salta esa fila.
3. **Una fila por pasada.** Pon [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/) delante de las llamadas a la API con un tamaño de lote de 1. Súbelo solo tras una semana sin duplicados ni filas atascadas.

El nodo Data Table tiene las operaciones **If Row Exists**, **Update** y **Upsert**, que cubren la reserva. n8n limita por defecto a 200 MiB el total de tablas de datos de una instancia, mucho más de lo que ocupa una cola de catálogo con campos de texto.

![Recorrido de una fila del catálogo: reserva, reanudación de un render guardado o creación de la previsualización, revisión, generación y entrega, con los campos que se guardan en la fila](diagram:catalog-row-states "Diagrama, no una captura: el camino de una fila y los campos que se guardan tras cada paso para que un fallo nunca la empiece de nuevo.")

## Paso a paso: ¿cómo avanza una fila por la cola?

Usa el nodo HTTP Request con una credencial de cabecera que envíe `Authorization: Bearer` y tu clave de API. Cada paso escribe en la fila antes de que empiece el siguiente.

1. **Primero, reanuda.** Si hay `render_id`, llama a `GET /api/renders/{id}` y sigue desde su `status`. Un `media_id` vacío nunca es motivo para crear otro render.
2. **Crea la previsualización.** Sin `render_id`, llama a `POST /api/renders` con el JSON `{image_url, name}` y la cabecera `Idempotency-Key` con la clave guardada. Escribe en la fila el `id` que te devuelve, en el acto.
3. **Espera y lee.** Un nodo Wait de 10 segundos y después `GET /api/renders/{id}`, en un bucle con un número fijo de intentos. Para en `preview_ready`, `ready` o `failed`.
4. **Deja la fila en revisión.** Pon `state` en `en_revision` y termina la ejecución. Un paso de revisión aparte, como un formulario o una columna que rellena una persona, escribe la decisión.
5. **Construye solo lo aprobado.** Llama a `POST /api/renders/{id}/render` con `{"maxCredits": N}`, donde N es el tope que aprobó la persona. Consulta el mismo ID hasta que esté `ready` con `hasModel: true`.
6. **Descarga el GLB.** `GET /api/renders/{id}/model` con la misma credencial y el formato de respuesta en File. El enlace es privado y solo funciona con tu clave. Un GLB es la versión binaria de un solo archivo del [formato glTF de Khronos](https://www.khronos.org/gltf/), así que lleva malla y texturas juntas.

Si la llamada de creación se queda sin respuesta, repítela con la misma clave y la misma imagen. La API te devuelve el render que ya creó con esa clave, o un 409 `idempotency_conflict` si cambió la entrada. Nunca generes una clave nueva porque se perdió una respuesta.

## ¿Qué aprueba la persona que revisa?

Quien revisa aprueba una versión de la foto, no el SKU para siempre. Compara la foto original con la previsualización (la hoja de ángulos con las vistas predichas) y comprueba forma, proporciones y caras ocultas antes de gastar un solo crédito.

![Foto de producto de una mesa de comedor rectangular de roble sobre fondo blanco, tomada de frente](/blog/figures/n8n-batch-3d-catalog/table-source.webp "Foto original real de un ejemplo de Easy Render, reducida: la única imagen que la fila envía a la API.")
![Hoja de ángulos de la misma mesa de roble: ocho vistas predichas alrededor y un detalle de la veta de la madera](/blog/figures/n8n-batch-3d-catalog/table-angle-sheet.webp "Hoja de ángulos real de Easy Render a partir de esa foto, reducida: lo que se aprueba antes de generar el modelo de pago.")

Guarda la decisión junto a la `source_version` a la que se refiere. Si la foto cambia después de aprobarla, la aprobación deja de valer y la fila vuelve a `nueva`. Esa regla evita la mayoría de modelos generados por error en un catálogo.

## ¿Cómo mantienes el lote dentro del presupuesto?

Lee el presupuesto en vivo antes de cada paso de pago. `GET /api/credits` te da el saldo y los costes actuales. Cada render devuelve `renderCredits` y los `credits` ya registrados en él, y la diferencia es lo que aún cuesta generar su modelo. Hoy un modelo de calidad estándar cuesta {{renderCredits}} créditos, y en los [precios de Easy Render](/es/precios) tienes los planes y las calidades superiores.

Aprueba un total para el lote y descuenta de él en tu tabla. Una fila que se está construyendo y otra cuya llamada de generación no devolvió respuesta cuentan como gastadas hasta que leas su estado final. Si no, dos pasadas pueden ver el mismo saldo disponible.

| Partida        | Cuenta desde                            | Se libera cuando                            |
| -------------- | --------------------------------------- | ------------------------------------------- |
| Total aprobado | El dueño aprueba el lote                | El dueño cambia el lote por escrito         |
| Reservado      | Una fila reserva una generación de pago | Ese render se lee como `ready` o `failed`   |
| Gastado        | El render muestra los créditos cobrados | Nunca, un reembolso es una línea aparte     |
| Desconocido    | Una generación no devolvió respuesta    | Una lectura de ese ID de render lo resuelve |

Dale a la automatización su propia clave de API con límite de créditos. Ese límite es un techo de por vida de lo que puede gastar la clave: los reembolsos vuelven al saldo, no a la clave, así que una clave puede pararse con saldo positivo.

Las previsualizaciones también tienen un cupo diario, que crece con el saldo de una cuenta de pago. Pasado ese cupo, la API responde 429 `preview_limit` hasta que las previsualizaciones anteriores salen de las últimas 24 horas.

Ante un 429, espera los segundos que indica la cabecera `Retry-After`. La [guía de límites de n8n](https://docs.n8n.io/integrations/builtin/handle-rate-limits/) avisa de que el nodo HTTP Request no respeta esa cabecera por sí solo, y Retry On Fail admite como mucho cinco intentos separados 5 segundos.

Usa Loop Over Items con un nodo Wait y no dejes nunca que un reintento repita una llamada de pago.

## ¿Cuándo es mejor la API de catálogo?

Cuando el dueño puede aprobar la lista y el total de una vez, la API de catálogo lleva la cola en el servidor. Llama a `GET /api/catalog/quote?items=N` con la cifra exacta, enseña el presupuesto y envía una sola vez a `POST /api/catalog`. La clave necesita los permisos `write`, `spend` y `share`.

| Campo        | Valor                                                             |
| ------------ | ----------------------------------------------------------------- |
| `platform`   | `shopify`, `woocommerce`, `prestashop` u `other`                  |
| `store`      | Un ID estable de la tienda de destino                             |
| `maxCredits` | El total que aprobó el dueño para este envío                      |
| `items`      | Hasta 100 por petición: `externalId`, `title`, `imageUrl`, `note` |

El servidor se encarga de no duplicar. Un producto cuyo `externalId` ya está en cola, en construcción o listo en esa tienda se salta, y solo vuelven a la cola los nuevos, los fallidos y los `needs_info`. Si el presupuesto en vivo supera `maxCredits`, la llamada falla con 409 `quote_changed` y no se encola nada.

Consulta `GET /api/catalog?platform=...&store=...` desde un Schedule. Cada lectura hace avanzar la cola, reserva los productos antes de empezarlos y aparta créditos para los borradores que aún esperan su generación.

Para y resuelve `needs_credits` y `needs_info`, y repite los mismos `platform` y `store` en cada llamada. Los modelos del catálogo reciben enlaces compartidos para usarlos en la tienda, así que elige el bucle en n8n si las previsualizaciones tienen que ser privadas.

## ¿Cómo llegan los archivos a la tienda?

Generar el modelo y asociarlo a la ficha son dos pasos, y el segundo puede fallar solo. En Shopify, la [guía de archivos multimedia](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) sube un modelo 3D con `stagedUploadsCreate` y `fileCreate`, y espera a que `fileStatus` sea `READY` antes de asociarlo con `productSet`.

Ojo con esa última llamada. `productSet` escribe la lista completa de archivos del producto, así que enviar solo el modelo nuevo puede quitar el resto. Lee antes los archivos existentes, o asocia con `fileUpdate` y `referencesToAdd`, y guarda el ID que te devuelve como `media_id`.

Si la subida falla, repite la subida con el GLB que ya tienes. El render está terminado y pagado. [Cómo añadir modelos 3D en Shopify](/es/guias/modelos-3d-shopify) cubre la parte del tema, y el [visor 3D en WooCommerce](/es/guias/visor-3d-woocommerce) cubre la vía del plugin.

## ¿Qué rompe un lote de catálogo y cómo se arregla?

| Síntoma                                    | Causa                                            | Solución                                                |
| ------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------- |
| El mismo SKU se construye dos veces        | Programaciones solapadas, sin reserva            | Concurrencia 1 y reserva antes de cada llamada          |
| Una previsualización se sustituye          | La celda vacía se toma como «sin empezar»        | Mira `render_id` y `state` antes de crear               |
| El modelo acaba en otro producto           | Filas emparejadas por posición                   | Empareja solo por `sku` e ID de producto en la tienda   |
| El gasto supera el total aprobado          | Generaciones sin respuesta fuera de la reserva   | Cuenta como gastado lo desconocido hasta leerlo         |
| Cada pasada repite el mismo error          | `needs_credits` o un 422 tratados como pasajeros | Para la fila y corrige créditos o la foto               |
| Modelo listo y ficha vacía                 | Falló la subida o la asociación                  | Repite la entrega con el GLB guardado, sin render nuevo |
| Una foto nueva hereda una aprobación vieja | La aprobación se guarda por SKU                  | Guarda la aprobación por `source_version`               |
| La creación devuelve 409                   | Misma clave, otra imagen u otra entrada          | Recupera la entrada original o crea una versión nueva   |

## ¿Cómo sabes que el lote ha funcionado?

Antes del primer lote real, prueba tres filas: un producto válido, uno con una imagen de más de 4 MiB y uno con `render_id` ya guardado. La fila inválida tiene que pararse con su error, la guardada tiene que reanudarse sin render nuevo y la válida tiene que llegar a `en_revision`.

Después mide cuatro cifras por lote con tu propia tabla: modelos revisados y entregados por SKU y versión únicos, renders duplicados (el objetivo es cero), filas que necesitaron una persona y créditos gastados por modelo aceptado. Todas salen de datos que ya guardas, ninguna pide suponer nada.

Para el texto y las imágenes que acompañan al modelo, las [fichas de producto con n8n](/es/guias/fichas-producto-n8n-imagenes-3d) unen las dos ramas por SKU. Si prefieres que un asistente decida el siguiente paso, el [agente de IA en n8n con MCP](/es/guias/agente-ia-n8n-modelos-3d-mcp) muestra dónde poner la aprobación.

La [API de imagen a 3D](/es/api-imagen-a-3d) recoge todos los endpoints de esta guía. [Cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) explica qué necesita cada foto de producto antes de entrar en la cola.

## Preguntas frecuentes

### ¿Basta una celda de modelo vacía para elegir trabajo nuevo?

No. El producto puede estar aún en previsualización, esperando revisión o pendiente de entrega con el modelo ya generado. Guarda el ID del render y tu propio estado antes que nada, y manda una fila a crear solo cuando no tenga ID de render ni ningún intento sin resolver para su versión de foto actual.

### ¿Puedo procesar todo el catálogo en paralelo?

Empieza con una ejecución y una fila por pasada. Las ejecuciones en paralelo necesitan una reserva atómica por fila y un descuento de créditos compartido que incluya las generaciones cuyo resultado aún no conoces. Sin esas dos cosas, puedes construir un producto dos veces o pasarte del total aprobado aunque cada llamada lleve su propio tope.

### ¿La API de catálogo hace públicos mis modelos?

El envío de catálogo necesita el permiso `share` porque crea enlaces del modelo para usarlos en las fichas de la tienda. Apruébalo junto con la lista de artículos y el total. Si las previsualizaciones tienen que ser privadas y cada producto necesita su revisión, usa el bucle en n8n, donde los renders de la API son privados por defecto.

### ¿Tengo que generar otra vez si falla la subida a la tienda?

No. El modelo ya se generó y ya se cobró, así que guarda su ID de render y repite la descarga o la subida. Apunta el ID del archivo y el estado de procesado que te devuelve la tienda, para distinguir una transferencia fallida de una asociación pendiente sin pagar un segundo modelo de la misma foto.
