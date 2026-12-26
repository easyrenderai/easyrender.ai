---

group: "shopify-mcp"
topic: automation
title: "Shopify MCP: qué servidor elegir y cómo conectar Claude"
description: "Compara los MCP oficiales de Shopify, conecta Claude o ChatGPT a tu tienda en modo de solo lectura y entiende por qué los modelos 3D se suben a mano."
date: 2026-12-31
updated: 2026-12-31
author: Jorge Rodríguez
authorType: person
keyword: "shopify mcp"
cta: "Elige un producto que tenga fotos pero no modelo 3D y revisa sus nueve vistas antes de conectar nada a tu tienda."
---

El MCP de Shopify que necesitas para gestionar tu tienda es el conector oficial, que se instala desde Claude, ChatGPT u otra aplicación compatible. Lee los datos de la tienda y solo los cambia si apruebas el acceso de escritura. No admite archivos 3D, así que esos los subes tú.

![Ilustración de un timbre de mostrador, con la mitad izquierda en latón pulido sobre una base de madera oscura y la derecha en arcilla gris bajo una malla alámbrica blanca, sobre fondo oscuro](/blog/illustrations/shopify-mcp/hero.webp "Ilustración, no un resultado de Easy Render: un timbre de mostrador dibujado mitad en latón pulido y mitad como malla.")

## ¿Qué servidor MCP de Shopify necesitas?

MCP es el estándar que permite a un asistente de IA usar las herramientas de otro servicio. Shopify tiene varios servidores basados en él, y a todos se les llama «el MCP de Shopify». Elige según lo que quieras hacer.

| Qué quieres hacer                                                           | Qué usar                                                                                                                               | ¿Puede cambiar tu tienda?                                                                              |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Consultar o editar tu tienda desde un chat                                  | El [conector de Shopify](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools) para Claude, ChatGPT, Gemini y otros | Sí, cuando apruebas el acceso de escritura                                                             |
| Crear un tema o una app con una herramienta de IA                           | Dev MCP, incluido en el [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit)                                                  | El Dev MCP no: consulta documentación y revisa código. El toolkit completo sí, a través de Shopify CLI |
| Que un agente de compras busque en una tienda                               | El [endpoint UCP de la propia tienda](https://shopify.dev/docs/apps/build/storefront-mcp), `/api/ucp/mcp`                              | No, se limita al catálogo, el carrito y el pago                                                        |
| Que un agente de compras busque en muchas tiendas                           | [Shop MCP](https://shopify.dev/docs/agents/shop-mcp), en `https://mcp.shop.com/`                                                       | No                                                                                                     |
| Que cada cliente consulte sus pedidos y devoluciones con la sesión iniciada | [Customer Accounts MCP](https://shopify.dev/docs/apps/build/customer-accounts-mcp)                                                     | No, solo gestiona las solicitudes de ese cliente                                                       |
| Alojar el servidor y guardar las credenciales por tu cuenta                 | Un proyecto de la comunidad, como [GeLi2001/shopify-mcp](https://github.com/GeLi2001/shopify-mcp)                                      | Sí, incluidos reembolsos y borrados                                                                    |

**Si la tienda es tuya, quédate con la primera fila.** Para una pregunta suelta de vez en cuando, [Sidekick](https://help.shopify.com/es/manual/ai-powered-tools/sidekick) ya está en tu panel de control y no hay que conectar nada. El conector compensa cuando quieres usar Shopify y otro servicio en la misma conversación.

Dos direcciones que aún circulan en guías antiguas dan problemas. Shopify [retiró las herramientas de catálogo y carrito](https://shopify.dev/docs/apps/build/storefront-mcp) de `/api/mcp`, y `mcp.shopify.com`, si te conectas a ella directamente, [solo crea y configura tiendas nuevas](https://shopify.dev/docs/api/shopify-mcp). Si tu tienda ya está en marcha, instala el conector desde la ficha de Shopify en tu asistente.

## ¿Qué puede hacer el conector en tu panel de control de Shopify?

Busca, crea y actualiza productos, cambia su estado, gestiona el inventario, las colecciones y los descuentos, y consulta pedidos y clientes. Cuando no hay una herramienta específica, puede recurrir a la Admin API, la interfaz de programación de Shopify para los datos de la tienda. También responde preguntas sobre tus informes y puede editar temas, pero no eliminarlos.

La [página de Shopify sobre el conector para Claude](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude) también enumera lo que no hace, ni siquiera con acceso de escritura:

- **Dinero:** reembolsos, cancelaciones de pedidos, captura de pagos y tarjetas de regalo.
- **Cuenta:** tu plan, los pagos, los impuestos y los dominios.
- **Archivos:** nada que pase de 20 MB, ni vídeos, ni modelos 3D.
- **Lotes grandes:** cambia los elementos de uno en uno, así que una tarea larga puede quedarse a medias.

El 26 de diciembre de 2026 le preguntamos al servidor que figura en el [conector de Shopify para Claude](https://claude.com/es/marketplace/plugins/shopify) qué herramientas ofrece, sin iniciar sesión. Respondió con 21. La que ejecuta cambios con la Admin API, `graphql_mutation`, está marcada como destructiva, y `upload_file` devuelve un enlace a **Contenido > Archivos** en lugar de aceptar el archivo.

El MCP de Shopify sigue en [acceso anticipado](https://shopify.dev/docs/api/shopify-mcp), y Shopify avisa de que los nombres de las herramientas pueden cambiar. Ese mismo día, la ficha de Claude mostraba 25, así que mira la lista en tu aplicación antes de escribir instrucciones que dependan del nombre de una herramienta.

## Cómo conectar Claude o ChatGPT a Shopify en modo de solo lectura

Empieza con acceso de solo lectura. Basta para todo el proceso 3D de esta guía, porque el único cambio en la tienda lo haces tú a mano.

1. **Instálalo desde el asistente.** El conector no está en la App Store de Shopify. En el navegador del ordenador, abre la ficha de Shopify en Claude, o la [página de instalación del plugin de Shopify en ChatGPT](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt), y conecta tu tienda.
2. **Limita los permisos del usuario, si tu plan permite añadir empleados.** Una herramienta conectada [solo puede hacer lo que tenga permitido su usuario](https://help.shopify.com/es/manual/ai-powered-tools/connecting-ai-tools/authorizing-access). A partir del plan Grow, usa uno que pueda instalar aplicaciones y ver productos, pero no pedidos ni clientes. [El plan Basic no incluye cuentas de empleado](https://help.shopify.com/en/manual/your-account/users/users-plan-requirements), así que ahí te conectas como propietario.
3. **Aprueba la lectura y rechaza la escritura.** Shopify muestra el acceso que pide la herramienta. Si ya incluye la escritura, entra con un usuario que no pueda editar productos y seguirá en solo lectura. En Basic, rechaza la solicitud o, en Claude, pon las herramientas que cambian datos en **Preguntar siempre**. Para reducir el acceso más adelante, tendrás que desinstalar el conector y volver a instalarlo.
4. **Una tienda por conversación.** Si cambias de tienda, abre un chat nuevo, porque el de antes puede seguir conectado a la otra tienda.
5. **Añade la herramienta 3D como segundo conector.** En Claude, [añade un conector personalizado](https://support.claude.com/es/articles/11176164-usa-conectores-para-ampliar-las-capacidades-de-claude) con la dirección `https://easyrender.ai/api/mcp` e inicia sesión con una cuenta gratuita, sin tarjeta. La [página de MCP de Easy Render](/es/mcp) explica la configuración para Codex, Cursor y VS Code.
6. **Haz que cada herramienta de pago pida permiso.** En Claude, abre la pestaña **Permisos** del conector y pon en **Preguntar siempre** todas las que gastan créditos: `render_3d`, las que crean o redibujan una hoja de ángulos, las que aumentan la resolución y las que crean vistas de producto, las retocan o las convierten en modelo. Las [instrucciones de Claude](https://support.claude.com/es/articles/13345190-comienza-con-claude-cowork) avisan de que la opción aún no ha llegado a todas las cuentas y de que en Team y Enterprise manda la configuración de la organización.

Todo lo que lee el asistente sale de Shopify y pasa a regirse por las condiciones del proveedor de IA. Es otra razón para dejar fuera los datos de tus clientes.

## ¿Puede un agente añadir un modelo 3D a un producto de Shopify?

Puede hacer casi todo, menos subir el archivo. El agente busca los productos, pide la vista previa y crea el modelo que apruebes. Tú añades el archivo al producto, un solo paso en el panel de control.

![Diagrama de quién hace cada paso para añadir un modelo 3D a un producto de Shopify, en tres carriles: el agente, tú y el panel de control de Shopify](diagram:shopify-mcp-steps "Diagrama: el agente solo lee tu tienda. Todos los cambios en el panel de control de Shopify los haces tú.")

La primera vez, hazlo con un solo producto, a ser posible con una foto clara y una forma sencilla, como una mesa auxiliar.

### 1. Busca los productos sin modelo

Pega esto en un chat con los dos conectores activados:

> Haz una lista de mis productos activos que no tengan ningún elemento multimedia de tipo MODEL_3D. Recorre todas las páginas de resultados. De cada uno dame el título, el ID de producto y un enlace público a la primera foto, de 1600 píxeles de ancho como máximo. No cambies nada.

El ancho importa. Shopify acepta fotos de hasta 20 MB, mientras que Easy Render lee enlaces a fotos de hasta 4 MiB, y el [campo de imagen de Shopify](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image) puede devolver una copia más pequeña.

### 2. Pide una vista previa gratis y decide

> Crea una sola vista previa privada a partir de la foto de la mesa auxiliar de roble. Usa como clave de idempotencia su ID de producto seguido de «-v1». Avísame cuando esté lista la hoja de ángulos y detente ahí. No generes ningún modelo.

El agente llama a `create_render` y después consulta `get_render` cada 5 a 15 segundos hasta que `hasSheet` sea `true`. La clave sirve por si se corta el chat: si la repites con la misma foto, el mismo nombre y la misma nota, recibes la misma vista previa en lugar de empezar otra.

Ahora abre el render en tu Biblioteca de easyrender.ai, con la misma cuenta, y compara las nueve vistas con la pieza real. Cuenta las patas, mira la parte trasera y compara el acabado. Si alguna vista no coincide, para aquí: todavía no has gastado nada.

### 3. Crea el modelo y revísalo

> Genera el modelo 3D de ese render en calidad estándar. Mi límite es de {{renderCredits}} créditos. Si cuesta más, detente y dímelo.

El agente envía tu límite como `max_credits` en `render_3d`. Si el precio lo supera, el servidor responde `budget_exceeded` y no empieza a generar el modelo. La [guía de agentes 3D en n8n](/es/guias/agente-ia-n8n-modelos-3d-mcp) explica cómo exigir esa misma aprobación en un flujo automatizado.

Abre el modelo terminado en tu Biblioteca, gíralo para ver la trasera y la base, y añade su ancho, fondo o alto en la pestaña **Tamaño**. El GLB y la realidad aumentada usarán ese tamaño. Deja la descarga del GLB para el final y ponle el SKU como nombre, por ejemplo `ST45-OAK.glb`.

### 4. Súbelo a una copia en borrador

La primera vez, ensaya con una copia. Así compruebas cómo se ve el 3D en tu tema antes que ningún cliente.

1. Abre el producto, elige **Más acciones > Duplicar producto** y [pon la copia en estado de borrador](https://help.shopify.com/es/manual/products/add-update-products).
2. En la sección **Multimedia** de la copia, haz clic en el icono de añadir que hay junto a las fotos, elige **Subir nuevo** y selecciona el GLB. Los [pasos de Shopify para añadir multimedia](https://help.shopify.com/es/manual/products/product-media/add-media) sirven también para los modelos 3D.
3. Deja una foto en primer lugar. El primer elemento es el que aparece en las colecciones, el carrito y el pago.
4. Guarda los cambios.

Un archivo no puede estar en borrador. El borrador es un estado del producto, así que un modelo añadido a un producto activo puede verse en tu tienda en cuanto Shopify lo procese. No pongas nunca en borrador un producto a la venta solo para hacer una prueba, porque [los clientes dejan de tener acceso a él](https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus).

![Diagrama que compara un producto de Shopify en borrador y otro activo con las mismas fotos y el mismo modelo 3D: del borrador los clientes no ven nada, y en el activo el modelo puede verse en cuanto Shopify lo procesa](diagram:shopify-draft-vs-active "Diagrama: el estado es del producto, y el archivo depende del producto en el que esté.")

### 5. Comprueba el resultado y publícalo

> Vuelve a leer la copia en borrador. Dime su estado y, para cada elemento multimedia, el tipo y el estado de procesamiento. No cambies nada.

Deberías ver el producto en `DRAFT`, las mismas fotos que antes y un elemento `MODEL_3D` en `READY`. Después abre la vista previa de la copia en el ordenador y en el móvil. Si el modelo no aparece, comprueba [si tu tema muestra modelos 3D](/es/guias/modelos-3d-shopify).

Para terminar, abre el producto original, haz clic en el icono de añadir de su sección Multimedia, elige **Seleccionar existente** y marca el mismo archivo. Comprueba que la primera sigue siendo una foto, guarda y archiva la copia. Con los siguientes productos puedes saltarte la copia y subir el modelo directamente al original.

## ¿Cuándo conviene que el agente añada el archivo por ti?

Cuando tienes decenas de modelos. Ve a **Contenido > Archivos**, donde puedes [subir hasta 200 archivos de una vez](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/file-uploads), y pide al agente que relacione cada nombre de archivo con su SKU. Esa página indica también el tope: una tienda con el plan Basic admite 250 vídeos y modelos 3D en total.

Para esto el conector necesita acceso de escritura, que puedes añadir más adelante sin reinstalarlo, y un usuario que pueda editar productos y archivos. La [referencia de fileUpdate de Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate) describe el cambio: el ID del archivo y, en `referencesToAdd`, el del producto. Añade el modelo sin tocar las fotos, siempre que el archivo ya esté en `READY`.

La guía que el servidor de Shopify entrega a los agentes da la misma instrucción. También les pide que nunca añadan por su URL un archivo ya subido, porque así se crea una segunda copia.

Pruébalo con un producto en borrador y comprueba el resultado antes de aprobar el resto. Trabaja en grupos de diez y pide al agente que lleve una tabla con el SKU, el archivo y el resultado, para saber por dónde seguir si se corta.

| Tu caso                             | La mejor vía                                                | Por qué                                                         |
| ----------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------- |
| Uno o dos productos                 | A mano en el panel de control, sin conector                 | Se tarda más en conectarlo que en subir el archivo              |
| Unos pocos, y no sabes cuáles       | Conector en solo lectura y subida a mano                    | El agente encuentra los que faltan y no puede cambiar la tienda |
| Decenas de GLB terminados           | Subida en lote a Archivos y después el agente con escritura | Te ahorra ir producto por producto                              |
| Cientos, y se repite cada temporada | Un desarrollador con la Admin API                           | Un script reintenta, deja registro y se salta lo ya hecho       |

## ¿Cómo sube un desarrollador el GLB con la Admin API?

Estos pasos corresponden a la versión 2026-10 de la Admin API. La [guía de Shopify sobre archivos multimedia](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) pide los permisos `read_products`, `write_products` y `write_files`.

| Paso                  | Llamada                          | Campos que importan                                                                                                    |
| --------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1. Reservar espacio   | `stagedUploadsCreate`            | `resource: MODEL_3D`, `httpMethod: POST`, `filename`, `mimeType: "model/gltf-binary"`, `fileSize` en bytes, como texto |
| 2. Enviar el archivo  | `POST` multipart a la `url`      | Cada par devuelto en `parameters`, como campo del formulario, y `file` al final                                        |
| 3. Añadir al producto | `productUpdate`                  | `product: { id }` y `media: [{ originalSource, mediaContentType: MODEL_3D, alt }]`                                     |
| 4. Confirmar          | Consultar `media` en el producto | `mediaContentType` y `status`, hasta que devuelva `READY`                                                              |

En el paso 3, `originalSource` es el `resourceUrl` que recibiste en el paso 1. Lee `userErrors` después de cada mutación, y `mediaErrors` si el estado pasa a `FAILED`.

Evita dos llamadas en código nuevo. `productCreateMedia` está [obsoleta](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia), y `productSet` interpreta `files` como la lista completa, así que enviar solo el GLB quita las fotos del producto.

Para un script en tu propio ordenador, Shopify CLI hace las mismas llamadas con `shopify store auth` y `shopify store execute`. [Las mutaciones están desactivadas](https://shopify.dev/docs/api/shopify-cli/store/store-execute) hasta que añades `--allow-mutations`, de modo que un script con errores no puede cambiar la tienda sin querer.

## ¿Qué puede fallar y cómo se arregla?

| Síntoma                                                | Causa                                                                                                                | Solución                                                                           |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| El asistente sabe GraphQL, pero no ve tus productos    | Has instalado el Dev MCP                                                                                             | Instala el conector de la tienda                                                   |
| No hay herramientas de catálogo en `/api/mcp`          | La guía que seguiste es anterior a su retirada                                                                       | El conector para gestionar la tienda, `/api/ucp/mcp` para un agente de compras     |
| El chat no acepta el `.glb`                            | El conector no admite archivos 3D                                                                                    | Súbelo en la sección **Multimedia** del producto                                   |
| `create_render` rechaza la foto                        | El archivo pasa de 4 MiB o el enlace exige iniciar sesión                                                            | Pide el enlace público de la foto a 1600 píxeles de ancho                          |
| `preview_limit`                                        | Has usado todas las vistas previas gratis del día                                                                    | Revisa las que ya tienes y sigue mañana                                            |
| `budget_exceeded`                                      | El modelo cuesta más que tu límite                                                                                   | Comprueba el precio y aprueba tú un límite nuevo                                   |
| Han desaparecido las fotos del producto                | Un script envió `productSet` solo con el archivo nuevo                                                               | Recupéralas con **Seleccionar existente** y cambia el script a `productUpdate`     |
| Hay dos copias del modelo en Archivos                  | El archivo se subió otra vez o se añadió por su URL                                                                  | Usa **Seleccionar existente**, o `fileUpdate` con el ID del archivo que ya tienes  |
| El modelo está en `READY`, pero los clientes no lo ven | El tema no muestra 3D o el producto no está en la tienda online                                                      | Prueba el tema con la copia en borrador y revisa los canales de venta del producto |
| Una variante no admite el modelo                       | [Las variantes solo aceptan imágenes](https://help.shopify.com/es/manual/products/product-media/add-images-variants) | Añádelo al producto e indica el acabado en el texto alternativo                    |

El peso del archivo no suele dar problemas. Shopify acepta GLB y USDZ de [hasta 500 MB y optimiza los que pasan de 15 MB](https://help.shopify.com/es/manual/products/product-media/product-media-types). Tres modelos de nuestra propia galería pesan 0,3 MB (un jarrón de barro), 0,7 MB (una silla giratoria) y 4 MB (una mesa), así que Shopify dejaría su geometría y sus materiales como están.

## ¿Cómo sabes que ha funcionado?

Comprueba tres cosas después de cada sesión:

1. **Cobertura.** Pregunta cuántos productos activos siguen sin modelo 3D antes de empezar y al terminar. La diferencia debe coincidir con los modelos que has añadido.
2. **Efectos secundarios.** Si el conector tenía acceso de escritura, pregunta qué productos han cambiado hoy y compáralos con tu lista.
3. **Gasto.** Consulta tu saldo de Easy Render con `get_credits`. Tiene que haber bajado justo lo que cuestan los modelos que aprobaste.

Si aún te faltan los modelos, [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara los métodos. Y si hay que retocar el archivo antes de subirlo, [Blender MCP](/es/guias/blender-mcp-flujo-producto) conecta el mismo asistente con Blender.

## Preguntas frecuentes

### ¿Hay un servidor MCP oficial de Shopify?

Sí, hay varios. Para gestionar tu tienda, instala el conector de Shopify, que funciona en Claude, ChatGPT, Gemini, Copilot, Perplexity y otros asistentes. El Dev MCP ayuda a los programadores con la documentación y la revisión de código, y Shop MCP y el endpoint UCP de cada tienda atienden a los agentes que usan los compradores.

### ¿Es gratis el conector MCP de Shopify?

Shopify no cobra ningún extra por el conector, según sus páginas de ayuda para Claude y ChatGPT. Sigues pagando tu plan de Shopify y, si usas una suscripción de pago, también el asistente. Un segundo servicio en el mismo chat, como una herramienta 3D, tiene sus propios precios, así que míralos antes de aprobar la creación de un modelo.

### ¿Qué ha pasado con el Storefront MCP de Shopify?

Shopify retiró sus herramientas de catálogo y carrito de la dirección `/api/mcp`. Los agentes de compras usan ahora Shop MCP o el endpoint `/api/ucp/mcp` de la tienda, que sigue el Universal Commerce Protocol. Ninguno edita productos, así que para gestionar tu propia tienda tienes que instalar el conector de Shopify en tu asistente.

### ¿Puede Claude publicar o eliminar productos de mi tienda?

Con acceso de escritura puede crear productos y ponerlos como activos, en borrador o archivados. La lista de acciones bloqueadas de Shopify no menciona la eliminación de productos, así que da por hecho que puede. Para evitar ambas cosas, aprueba solo la lectura, o haz que las herramientas que cambian datos pregunten antes y lee cada solicitud.

### ¿Puedo subir un archivo GLB con el conector de Shopify?

No, las páginas de ayuda de Shopify para Claude y ChatGPT dicen que el conector no admite vídeos ni modelos 3D. Sube el GLB en la sección Multimedia del producto, o en la página Archivos si tienes muchos. Una vez allí, el agente puede consultar su estado de procesamiento y, con acceso de escritura, añadirlo al producto.
