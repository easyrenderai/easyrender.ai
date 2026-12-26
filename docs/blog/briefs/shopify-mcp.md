# shopify-mcp

## Intent and goals

- Fecha: sin asignar (la decide Jorge)
- Tema: automation
- Título EN: `Shopify MCP: what an agent can do in your store`
- Descripción EN: `The official Shopify MCP servers, what each one can read or change, and how to get a 3D model onto a draft product with a person approving.`

| Idioma     | Keyword                 | Volumen/KD   | Slug          |
| ---------- | ----------------------- | ------------ | ------------- |
| en         | shopify mcp server (US) | 400/0        | `shopify-mcp` |
| es         | shopify mcp (ES)        | 150/sin dato | `shopify-mcp` |
| de         | mcp server shopify (DE) | 0/sin dato   | `shopify-mcp` |
| fr         | shopify mcp (FR)        | 150/sin dato | `shopify-mcp` |
| it         | shopify mcp (IT)        | 100/sin dato | `shopify-mcp` |
| pt (pt-PT) | shopify mcp             | sin dato     | `shopify-mcp` |

Secundarias: mcp shopify (FR 150, ES 50, IT 30), best mcp servers for ecommerce (US 100/83: no es objetivo, solo contexto), servidor mcp (ES 150).

**Intención.** Entender y hacer. Quien busca ha leído "Shopify MCP" en varios sitios, ha encontrado servidores distintos con el mismo nombre y quiere saber cuál conecta y qué puede tocar en su tienda. Muchas guías siguen describiendo un servidor que Shopify ya retiró.

| Objetivo del lector                                        | Cómo lo mide                                                                                                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Elegir el servidor correcto para su caso                   | Escribe en una frase qué va a hacer (leer documentación, leer el catálogo como comprador, cambiar la tienda) y conecta uno solo                    |
| Conectar un agente sin dar más permiso del necesario       | En la pantalla de permisos hay una lista corta. Pide un cambio de prueba en un producto DRAFT y comprueba que la herramienta le pide permiso antes |
| Poner un modelo 3D en un producto sin publicarlo por error | El producto sigue en `DRAFT`, su media incluye un `Model3d` en `READY` y ningún producto activo ha cambiado                                        |

**Respuesta corta que debe dar la guía.** Shopify tiene un MCP oficial que lee y cambia la tienda (acceso anticipado, por conectores como el de Claude), otro para documentación y código (Dev MCP) y otros para agentes de compradores. El flujo del modelo 3D NO se completa solo con MCP oficiales: la subida del archivo GLB la hace una persona en el admin, o un desarrollador con la Admin API. Lo demás sí se puede pedir al agente.

## Methods

### A. Qué servidor es cada uno (24-dic-2026)

| Servidor                                                  | Para quién                          | Lee documentación             | Lee la tienda                             | Cambia el admin                                     |
| --------------------------------------------------------- | ----------------------------------- | ----------------------------- | ----------------------------------------- | --------------------------------------------------- |
| Shopify MCP, por el conector de Claude y otros            | Dueño de la tienda                  | Sí (busca en docs)            | Sí                                        | Sí, con los permisos aprobados                      |
| Dev MCP `@shopify/dev-mcp`, dentro del Shopify AI Toolkit | Quien programa temas o apps         | Sí, y valida código y GraphQL | No por sí mismo                           | No por sí mismo. El toolkit lo hace con Shopify CLI |
| MCP de la tienda en UCP, `https://{shop}/api/ucp/mcp`     | Agentes que compran                 | No                            | Catálogo público, carrito y pago          | No                                                  |
| Shop MCP, `https://mcp.shop.com/`                         | Agentes de compradores en todo Shop | No                            | Productos de muchas tiendas               | No                                                  |
| Customer Accounts MCP                                     | Clientes con sesión                 | No                            | Pedidos y devoluciones del propio cliente | No                                                  |
| Comunidad, por ejemplo `GeLi2001/shopify-mcp`             | Quien acepta mantener un token      | No                            | Sí                                        | Sí, incluidos borrar productos y reembolsos         |

Aclaración obligatoria: las herramientas de catálogo y carrito del antiguo Storefront MCP en `https://{shop}/api/mcp` se han retirado. Si una guía manda conectar ahí, está desfasada.

### B. Conectar con el permiso justo

1. Instala el conector oficial desde Claude (no desde la App Store). En la autorización, Shopify muestra la tienda y los permisos. Pide solo lectura si solo quieres un informe.
2. El conector nunca puede más que el usuario de Shopify que lo autoriza. Para probar, usa un usuario de equipo con acceso a productos y archivos y sin pedidos ni clientes.
3. Bajar el permiso después exige desinstalar y volver a instalar. Empieza por poco.
4. Trabaja con una tienda por conversación. Si cambias de tienda, abre otra.
5. En Claude Team y Enterprise, un administrador puede dejar las herramientas de escritura en "Always ask" y bloquear las que no se usan.
6. Conecta Easy Render como segundo conector: `https://easyrender.ai/api/mcp`. En Claude Code: `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp`. Usa cuenta gratis, sin tarjeta, para la vista previa.

### C. El flujo honesto: de producto sin 3D a borrador con modelo

| Paso                           | Quién                               | Cómo                                                                                                                                                           | Resultado que se comprueba                            |
| ------------------------------ | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 1. Buscar productos sin modelo | Agente, MCP de Shopify              | Consulta GraphQL de productos y su `media`. Filtra los que no tienen `MODEL_3D`                                                                                | Lista con ID, título, estado y URL de la primera foto |
| 2. Preparar un sitio seguro    | Agente, MCP de Shopify, con permiso | Usa un producto que aún no se vende (`DRAFT`). Si ya está activo, duplica con `productDuplicate` y `newStatus: DRAFT`                                          | El original no cambia. El duplicado está en `DRAFT`   |
| 3. Pedir la vista previa       | Agente, MCP de Easy Render          | `create_render` con `image_url` (foto pública HTTPS, JPEG/PNG/WebP/AVIF, hasta 4 MiB) y un `idempotency_key` fijo por producto                                 | Un ID de render guardado junto al ID del producto     |
| 4. Esperar                     | Agente                              | `get_render` cada 5 a 15 s hasta `hasSheet`                                                                                                                    | Hoja con nueve vistas                                 |
| 5. Mirar y decidir             | **Persona**                         | Compara las nueve vistas con el producto real. Dice sí o no y el máximo de créditos que acepta (token `{{renderCredits}}` en la guía, nunca un número escrito) | Aprobación por escrito para ese render                |
| 6. Construir                   | Agente, MCP de Easy Render          | `render_3d` con ese ID y `max_credits` igual al máximo aprobado. Si el coste supera el tope, no se ejecuta                                                     | `get_render` llega a `ready` y `hasModel`             |
| 7. Revisar el archivo          | **Persona**                         | Abre el modelo, añade ancho, fondo o alto si los conoce y descarga el GLB desde su cuenta                                                                      | GLB revisado, con nombre `sku-version.glb`            |
| 8. Subir el GLB                | **Persona, a mano**                 | Shopify admin → `Content` → `Files`, o `Products` → producto → `Media` → `Upload new`                                                                          | El archivo aparece en Files                           |
| 9. Unirlo al producto          | Agente, MCP de Shopify, con permiso | Busca el `Model3d` por nombre y fecha, espera `READY` y usa `fileUpdate` con `referencesToAdd: [ID del producto]`                                              | La media anterior sigue ahí y hay un `Model3d` más    |
| 10. Leer lo que quedó          | Agente, solo lectura                | Vuelve a pedir producto, estado y media                                                                                                                        | `status: DRAFT`, `Model3d` en `READY`                 |
| 11. Publicar                   | **Persona**                         | Vista previa del tema en ordenador y móvil, foto primero, modelo después. Luego `Active`                                                                       | El dueño decide cuándo se vende                       |

**Por qué falla el paso 8 por MCP.** La caja de subida del conector acepta archivos de hasta 20 MB, pero no vídeo ni modelos 3D. La guía interna del propio servidor de Shopify manda llevar los modelos por `Content` → `Files`.

**Cuidado con la palabra "borrador".** `DRAFT` es un estado del producto, no de la media. No existe "media en borrador": si unes el modelo a un producto `ACTIVE`, puede verse en la tienda. Y pasar a `DRAFT` un producto que se vende lo retira de la venta.

### D. Variante para desarrolladores: subir también el archivo (Admin API 2026-10)

Permisos: `read_products`, `write_products`, `write_files`.

1. `stagedUploadsCreate` con `resource: MODEL_3D`, `filename`, `mimeType: "model/gltf-binary"` y `fileSize` en bytes (obligatorio en 3D y vídeo).
2. `POST` multipart a la `url` devuelta, con todos los `parameters` en su orden y el archivo al final.
3. `fileCreate` con `originalSource: resourceUrl`, `contentType: MODEL_3D` y `alt`.
4. Consultar `fileStatus` hasta `READY`. Si sale `FAILED`, leer los errores del archivo y no seguir.
5. `fileUpdate` con `referencesToAdd: [productId]`. Añade sin sustituir.
6. Alternativa en una llamada: `productUpdate(product: {id}, media: [{originalSource, mediaContentType: MODEL_3D, alt}])`.

Con Shopify CLI: `shopify store auth --store tienda.myshopify.com --scopes read_products,write_products,write_files` y `shopify store execute`. Las mutaciones están apagadas salvo que se añada `--allow-mutations`.

No usar `productCreateMedia` en ejemplos nuevos: está obsoleta. No usar `productSet` con `files` para "añadir": sustituye la lista completa.

### E. Elegir

| Opción                           | Esfuerzo                                   | Va bien cuando                       | Falla cuando                                                            |
| -------------------------------- | ------------------------------------------ | ------------------------------------ | ----------------------------------------------------------------------- |
| Conector oficial y subida a mano | Sin código, un paso manual por producto    | Pocos productos, dueño que revisa    | Hay cientos: el conector cambia uno a uno y un lote largo puede pararse |
| Shopify CLI o Admin API          | Desarrollador, permisos y registro propios | Catálogo grande y repetible          | Nadie mantiene el script ni guarda qué ID ya se procesó                 |
| Todo a mano en el admin          | Nada que conectar                          | Uno o dos productos                  | Hay que buscar huecos en un catálogo entero                             |
| Servidor de la comunidad         | Token propio en un archivo local           | Desarrollador que ha leído el código | Se busca 3D: el README leído no ofrece subir modelos                    |

## Errors

| Síntoma                                                                | Causa                                                                             | Arreglo                                                                                      |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| El agente dice que la URL `/api/mcp` no tiene herramientas de catálogo | Guía antigua del Storefront MCP                                                   | Para un agente de compra, usar `/api/ucp/mcp`. Para gestionar la tienda, el conector oficial |
| El asistente responde sobre GraphQL, pero no ve productos              | Está conectado el Dev MCP, que es de documentación y validación                   | Instalar el conector de la tienda o usar el toolkit con Shopify CLI                          |
| No deja adjuntar el `.glb` en el chat                                  | El conector no acepta modelos 3D en su caja de subida                             | Subirlo en `Content` → `Files` y volver con el nombre del archivo                            |
| Hay dos copias del modelo en Files                                     | Se volvió a añadir por URL un archivo ya subido                                   | Unir el archivo existente por su ID con `fileUpdate`                                         |
| Las fotos desaparecen del producto                                     | Se usó `productSet.files` con solo el GLB                                         | Usar `referencesToAdd`. Si ocurre, volver a unir las fotos desde Files                       |
| El producto deja de venderse                                           | El agente pasó a `DRAFT` un producto activo                                       | Trabajar en un duplicado y prohibir cambios de estado en el encargo                          |
| El modelo está, pero no se ve en la tienda                             | `fileStatus` no es `READY`, el producto no está publicado o el tema no muestra 3D | Comprobar las tres cosas en ese orden                                                        |
| Una variante no deja elegir el modelo                                  | Shopify no admite 3D ni vídeo como media de variante                              | Ponerlo en el producto y nombrar la variante en el texto alternativo                         |
| La construcción devuelve `budget_exceeded`                             | El coste supera `max_credits`                                                     | Enseñar el coste y pedir otra aprobación. No subir el tope solo                              |
| El lote se queda a medias                                              | El conector cambia los elementos uno a uno                                        | Lotes cortos y una tabla con ID, paso y resultado para seguir donde quedó                    |

## First-hand data

**Leído en el repo (24-dic-2026)**

- `packages/mcp/src/index.ts`: `create_render` acepta una sola fuente de imagen (`image_url`, `upload_id` o `image_base64`); `render_3d` lleva `max_credits` y es la acción de pago; repetir la misma construcción en marcha o lista no vuelve a cobrar.
- `packages/mcp/src/images.ts`: foto por URL pública HTTPS, hasta 4 MiB.
- Permisos del servidor de Easy Render: `read`, `write`, `spend`, `share`. Sin sesión solo responde a `initialize`, `ping` y `tools/list`.
- `apps/web/public/showcase/`: tres GLB reales para poner los límites en escala: `clay-vase.glb` 308.468 bytes, `swivel-chair.glb` 680.936 bytes, `table.glb` 4.013.804 bytes. Los tres quedan por debajo de los 15 MB a partir de los cuales Shopify optimiza.
- `plugins/shopify/README.md`: la app de Shopify es por invitación. No presentarla como la vía de este flujo.

**Prueba hecha hoy: qué anuncia el servidor de Shopify**

- Petición anónima y de solo lectura `initialize` + `tools/list` a `https://setup.shopify.com/mcp`. Resultado: `shopify-mcp-server` 1.0.0, **21 herramientas**, entre ellas `graphql_schema`, `graphql_query`, `graphql_mutation` (marcada como destructiva), `upload_file`, `theme_publish` y `search_docs_chunks`.
- `upload_file` no recibe el archivo: devuelve un enlace a `Content` → `Files`.
- La ficha pública del conector en el marketplace de Claude enumera otras 25 herramientas (`get-product`, `update-product`, `upload-image`, `bulk-update-product-status` y más). La lista depende del cliente, la sesión y la fecha. La guía debe mandar al lector a mirar la suya, no copiar nombres.

**PENDIENTE antes de redactar**

- PENDIENTE: recorrido completo en una tienda de desarrollo. Hace falta: tienda dev de Shopify, Claude con los dos conectores, créditos de Easy Render y el visto bueno de Jorge. Apuntar por paso: herramienta llamada, permiso pedido, segundos y resultado leído.
- PENDIENTE: comprobar con sesión que el conector deja ejecutar `fileUpdate` con un `Model3d`. La documentación lo describe; no se ha ejecutado.
- PENDIENTE: comprobar si el conector acepta `fileCreate` con una URL pública de un GLB. La Admin API lo admite. Hasta probarlo, no aparece en la guía.
- PENDIENTE: capturas reales de los permisos, del `Model3d` en Files y del producto en `DRAFT`.

**Cambios al redactar (26-dic-2026)**

- El GLB se puede subir directamente en `Media` del producto (ayuda de Shopify, "add media"). El paso 9 (`fileUpdate`) sobra en el flujo principal y el conector puede quedarse en solo lectura. `fileUpdate` queda como opción para lotes subidos a Files, y pide escritura.
- Al duplicar un producto, Shopify no copia los modelos 3D ni los vídeos. Tras el ensayo en la copia, el archivo se añade al original con `Select existing`.
- Para desarrolladores basta `stagedUploadsCreate`, `POST` y `productUpdate` con `media` (Admin API 2026-10). `fileCreate` no hace falta.
- La ayuda de Shopify CLI ya no muestra los comandos; están en la referencia `shopify store auth` y `shopify store execute` de shopify.dev.
- Nueva petición anónima a `https://setup.shopify.com/mcp`: siguen siendo 21 herramientas. Su guía interna de archivos (`use_skill`, solo lectura) manda los modelos 3D a `Content` → `Files` y unirlos con `fileUpdate`, nunca por URL.
- El campo de imagen de la Admin API admite `maxWidth`: sirve para no pasar de los 4 MiB de `image_url`.

## Sources

Todas leídas el 24-dic-2026.

- https://shopify.dev/docs/api/shopify-mcp : acceso anticipado; expone consultas y mutaciones de la Admin API; la conexión directa a `mcp.shopify.com` solo crea y prepara tiendas nuevas, los conectores alojados gestionan una existente. Los nombres de las herramientas pueden cambiar.
- https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude : 20 MB por archivo; «video and 3D model files aren't supported»; cambia elementos de uno en uno; lista de lo que no puede hacer (reembolsos, plan, pagos, impuestos, dominios).
- https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/authorizing-access : acceso de lectura o escritura, limitado por los permisos del usuario; una tienda por conversación; para bajar el acceso hay que reinstalar.
- https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools : conectores para Claude, ChatGPT, Gemini, Copilot, Perplexity y otros; aconseja usar la integración oficial y no crear un token propio.
- https://help.shopify.com/en/manual/ai-powered-tools/shopify-cli-connector : `shopify store auth` y `shopify store execute`; mutaciones desactivadas por defecto.
- https://shopify.dev/docs/api/ai-toolkit : el Dev MCP corre en local, busca documentación y valida; «doesn't require authentication»; Node 18 o superior; telemetría activa por defecto con forma de desactivarla.
- https://shopify.dev/docs/apps/build/storefront-mcp : las herramientas de catálogo y carrito de `/api/mcp` «were removed»; sustitutos en UCP y Shop MCP.
- https://shopify.dev/docs/apps/build/customer-accounts-mcp : pedidos y devoluciones del cliente; pide dominio propio y acceso a datos protegidos.
- https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media : permisos, subida en dos fases, `Model3d` en GLB o USDZ hasta 500 MB, espera hasta `READY`, `referencesToAdd`.
- https://shopify.dev/docs/api/admin-graphql/latest/mutations/stagedUploadsCreate : `fileSize` obligatorio para vídeo y 3D.
- https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate : en vídeos y modelos solo cambia el texto alternativo y las referencias a productos.
- https://shopify.dev/docs/api/admin-graphql/latest/mutations/productDuplicate : copia un producto con sus imágenes y fija el estado con `newStatus`; el ejemplo oficial usa `DRAFT`.
- https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia : obsoleta; indica `productUpdate` o `productSet`.
- https://shopify.dev/docs/api/admin-graphql/latest/mutations/productSet : todo archivo que no va en `files` «is removed».
- https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus : `DRAFT` «isn't ready to sell and is unavailable to customers».
- https://help.shopify.com/en/manual/products/product-media/product-media-types : GLB y USDZ hasta 500 MB; a partir de 15 MB se optimiza; 250 medias por producto; sin 3D en variantes; el tema debe admitir 3D.
- https://github.com/GeLi2001/shopify-mcp : MIT, 254 estrellas, último push 5-abr-2026, 31 herramientas; el README no enumera subir modelos 3D; incluye borrar productos y reembolsos.
- https://claude.com/marketplace/plugins/shopify : conector hecho por Shopify, verificado, en la lista desde abril de 2026.
- https://support.claude.com/en/articles/11176164 : en Team y Enterprise se puede poner cada herramienta en permitir, preguntar o bloquear.
- https://modelcontextprotocol.io/specification/2025-06-18/server/tools : debe haber una persona «with the ability to deny tool invocations».

No se pudo abrir: `claude.ai/directory` (403). No se cita nada de ahí.

## SERP gaps

Búsqueda "shopify mcp server" (US).

| Resultado (abierto)             | Cubre                                                             | Le falta                                                                                                                     |
| ------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| shopify.dev, tres páginas       | Cada servidor por separado, con autoridad                         | Una tabla que los compare para un dueño de tienda y el recorrido de un archivo 3D                                            |
| gamut.so                        | Explicación general                                               | Describe como vivo el Storefront MCP en `/api/mcp` y dice que lo oficial no gestiona la tienda. Ambas cosas están desfasadas |
| semroi.net                      | Tabla de servidores al día, formas de conectar, seguridad         | Media, archivos y 3D                                                                                                         |
| github.com/GeLi2001/shopify-mcp | Instalación y herramientas                                        | Comparar con lo oficial, riesgo del token y archivos 3D                                                                      |
| chatarmin.com                   | Nueve MCP de ecommerce, revisado en octubre de 2026               | Se queda en qué es cada uno. Para la gestión señala Sidekick                                                                 |
| wearepresta.com                 | Contexto de comercio con agentes                                  | Pasos comprobables; reparte entre Storefront y Dev                                                                           |
| mcp.so, shopify-mcp-server-node | Ficha casi vacía                                                  | Todo lo práctico                                                                                                             |
| runnerai.com                    | Servidores lado a lado, lo que el conector no puede, lista previa | Qué hacer cuando el archivo no cabe por el conector                                                                          |
| flowhunt.io                     | Un servidor de la comunidad con token                             | Lo oficial y la fecha de sus datos                                                                                           |
| mcpserverfinder.com             | Copia del README de otro servidor                                 | Criterio para elegir                                                                                                         |

No abiertos: blog.datavessel.io, lobehub y la segunda ficha de mcp.so. No se opina sobre ellos.

**Hueco que cubre esta guía.** Ninguno de los abiertos dice que el conector rechaza modelos 3D, ni quién hace cada paso, ni la diferencia entre producto en borrador y media, ni cómo unir el archivo sin borrar las fotos.

## Creatives

1. **Hero** · `/blog/illustrations/shopify-mcp/hero.webp`, 1280×720. Objeto: timbre de mostrador de latón. Fuente: por generar.
   Prompt: `Dark, technical 3D render, 16:9, 1280x720. One brass shop counter bell, centred, seen from a three-quarter angle, split vertically in two: the left half in polished brass with a dark turned wood base, the right half in matte grey clay with a fine white wireframe mesh over the dome, plunger and base. White rim light from behind, charcoal-to-black radial gradient background, dark glossy floor with a soft contact shadow. The only accent colour is the warm brass. No text, no UI, no numbers, no logos, no measurements, no people.`
   Pie: "Illustration, not an easyrender result: a brass counter bell, half finished metal and half 3D mesh."
2. **Diagrama** `diagram:shopify-mcp-steps`, componente React en gris. Tres carriles (agente, persona, admin de Shopify) y los once pasos. Los tres pasos de persona destacan por forma, no solo por tono. Nuevo; no reutilizar `blender-mcp-handoff` ni los diagramas de n8n.
3. **Captura real** (PENDIENTE, tienda dev): pantalla de permisos del conector con la tienda y los accesos pedidos. Sin nombre de tienda real ni correo.
4. **Captura real** (PENDIENTE, tienda dev): producto en `Draft` con fotos y un modelo 3D en `Media`. Es la prueba de que el flujo acaba donde se dice.
5. **Bloque de código propio**: `stagedUploadsCreate`, `fileCreate` y `fileUpdate`, probado en la tienda dev antes de publicar.
6. **Render real** para el paso 5: nueve vistas de un producto nuevo del recorrido PENDIENTE. No usar jarrón, mesa ni silla ya publicados.

## Outline and FAQ

1. **Which Shopify MCP server do you need?** Tabla A y el aviso sobre `/api/mcp`.
2. **What can the official connector do in your admin?** Leer, cambiar, lo que rechaza y dónde ver la lista propia.
3. **How do you connect it without giving too much access?** Permisos, usuario de equipo, una tienda por conversación.
4. **Can an agent add a 3D model to a product?** Respuesta directa: casi todo; el archivo lo sube una persona o la Admin API.
5. **How does the full flow work, step by step?** Tabla C con aprobación y tope de créditos.
6. **How do developers upload the GLB with the Admin API?** Bloque D.
7. **What goes wrong, and how do you fix it?** Tabla de errores.
8. **When is it better to do it by hand?** Uno o dos productos, sin conector.

FAQ:

- Is there an official Shopify MCP server?
- Is Shopify MCP free? (El conector no tiene cargo extra de Shopify según su ayuda; el plan del asistente es aparte.)
- What happened to the Storefront MCP server?
- Can Claude publish or delete products in my store?
- Can I upload a GLB file through the Shopify connector?

**Enlaces**

- Desde esta guía: `shopify-3d-models` (en "How does the full flow work", al hablar de la media y del tema), `n8n-ai-agent-3d-mcp` (en la aprobación y el tope), `blender-mcp-product-workflow` (en "Which Shopify MCP server do you need", para quien retoca el modelo). Página de producto: `/mcp`.
- Hacia esta guía: `shopify-3d-models`, sección "How do you add the model in Shopify admin?"; `n8n-ai-agent-3d-mcp`, sección "How should approval and paid building work?"; `blender-mcp-product-workflow`, sección "What is Blender MCP, and which connector should you use?".

## Depth gate

```
Verdict: BACK TO STAGE 2
Date and session: 26-dic-2026, sesión independiente que no escribió el borrador
1 Methods ✗ cuatro pasos no se pueden seguir al pie de la letra: usuario limitado, solo lectura, dónde se ven las vistas y el modelo, y añadir media a un producto que ya tiene fotos (B1, B2, B3, B5); la protección de gasto cubre una sola herramienta (B4)
2 Goals ✓ cobertura, efectos secundarios y gasto, cada uno con su medida
3 Errors ✓ diez entradas concretas
4 Own point of view ✓ lista de herramientas leída del servidor de Shopify, tamaños de tres GLB propios, consejo de ensayar en una copia
5 Sourced data ✓ los datos con enlace coinciden con la página oficial; excepciones en B1 y B6
6 No padding ✓
7 Originality ✓ rechazo de 3D en el conector, estado borrador del producto frente al archivo, unir sin borrar fotos, quién hace cada paso
8 Comparisons ✗ la fila del Dev MCP dice "No" y enlaza a un toolkit que sí puede cambiar la tienda (B6)
9 Tone ✓
10 Claims ✓ sin precio escrito, sin "no account", sin ventas ni devoluciones; el tamaño va ligado a las medidas. claims.md no está en este equipo: revisado con el resumen de la rúbrica y el tono de voz
11 Creatives ✓ sobre el plan: hero bajo el primer párrafo, diagrama de carriles y segundo diagrama borrador/activo. Imágenes finales sin juzgar
12 Own output ✓
Items to fix: B1 a B6
```

**Bloquea**

- **B1. Usuario limitado (paso 2 de conexión).** "Sign in as a limited staff user." En Basic y Starter no hay usuarios de equipo, solo el dueño; empiezan en Grow. Además, un usuario con permiso solo para algunas apps no puede instalar otras. Decir qué hacer en Basic y qué permiso de instalación hace falta. Fuentes: `help.shopify.com/en/manual/your-account/users/users-plan-requirements` y `.../users/roles/permissions/store-permissions`.
- **B2. Solo lectura (paso 3 de conexión).** "Approve reading, decline writing." La ayuda no describe un selector: el conector pide un nivel y el dueño lo aprueba o lo rechaza. Falta qué hacer si la primera petición ya incluye escritura. La vía documentada es un usuario que no puede editar productos, porque el conector no puede superarlo. Fuente: `.../connecting-ai-tools/authorizing-access`.
- **B3. Dónde se miran las vistas y el modelo.** "Now look at the nine views next to the real piece" y "Open the finished model". La vista previa es privada y `result()` en `packages/mcp/src/protocol.ts` solo devuelve `links.page` si el render es público. La guía nunca nombra la Library de easyrender.ai, donde están las vistas, la pestaña Size y la descarga.
- **B4. Herramientas que gastan.** "set `render_3d`, which spends credits, to Always ask" deja sin proteger `start_render_sheet`, `redraw_render_sheet`, `redraw_render_sheet_tiles`, `upscale_image`, `create_product_views`, `polish_product_view` y `build_from_product_views` (`packages/mcp/src/extended-tools.ts`, permiso `spend`). La ayuda de Claude avisa de que "Always ask" solo vale para la herramienta elegida.
- **B5. Añadir media cuando ya hay fotos.** "click **Upload new** and select the GLB" y "click **Select existing** in its media". Con media en el producto, que es siempre el caso aquí, primero se pulsa el icono de añadir y luego se elige la opción. Fuente: `.../products/product-media/add-media`.
- **B6. Fila del Dev MCP.** "No, it looks up docs and checks code" es cierto del Dev MCP, pero el enlace lleva al AI Toolkit, cuya instalación recomendada incluye gestión de la tienda con Shopify CLI. Decirlo en la celda. Fuente: `shopify.dev/docs/api/ai-toolkit`, "Store management".

**Opcional**

- Tabla de la Admin API: añadir `httpMethod: POST` en el paso 1. El valor por defecto documentado de `StagedUploadInput` es `PUT` y el ejemplo de referencia con `MODEL_3D` envía `POST`; la guía de media lo omite.
- "the same key with the same photo returns the same preview": también deben coincidir nombre y nota, o responde `idempotency_conflict` (`packages/core/src/renders-draft.ts`).
- "3D files still go in by hand through the admin": acotar al conector, porque la guía enseña después la Admin API. Que el conector acepte un GLB por URL pública sigue sin probarse.
- Pasar a escritura no exige reinstalar: Shopify pide autorizar el aumento. Útil en la sección de lotes.
- `fileUpdate` pide además que el usuario pueda editar archivos.
- Decir cómo ver la copia en el móvil: `Preview` también está en la app de Shopify.

**Comprobado y correcto**

- Conector: 20 MB, sin vídeo ni 3D, cambios uno a uno, bloqueos de dinero y ajustes, reinstalar para bajar el acceso, chat nuevo al cambiar de tienda.
- Servidor de Shopify, petición anónima de solo lectura: 21 herramientas, `graphql_mutation` destructiva, `upload_file` devuelve un enlace. Su guía de archivos pide `fileUpdate` con `referencesToAdd` y nunca la URL. La ficha de Claude anuncia 25.
- Files: 200 archivos por subida; 250 vídeos y modelos 3D en Basic.
- Duplicar: opción de borrador; no copia modelos 3D ni vídeos. `Preview` en un borrador: lo confirman hilos de la comunidad con personal de Shopify, no la página de ayuda.
- Admin API 2026-10: `productUpdate` con `media`, `fileSize` como texto, `productSet.files` sustituye la lista, `productCreateMedia` obsoleta. CLI: mutaciones apagadas por defecto.
- Easy Render: `create_render`, `get_render`, `hasSheet`, `max_credits`, `budget_exceeded`, `preview_limit`, `get_credits`, 4 MiB, descarga del GLB por el dueño y medidas aplicadas al GLB y a la RA.
- El texto no afirma que hayamos hecho el recorrido completo en una tienda.

**Sin comprobar:** pantalla real de permisos del conector, `fileUpdate` con un `Model3d` por el conector y los nombres de botones dentro del admin (solo la ayuda). No se ha publicado el veredicto en el PR.

### Segunda ronda

```
Verdict: BACK TO STAGE 2
Date and session: 26-dic-2026, misma sesión independiente, solo los pasajes cambiados
B1 a B6: resueltos
1 Methods ✗ el nuevo H2 promete ChatGPT y los pasos solo sirven para Claude (B7)
8 Comparisons ✓
11 Creatives ✗ una etiqueta del segundo diagrama es falsa (B8)
Resto de puntos: sin cambios, ✓
Items to fix: B7 y B8
```

- **B7. ChatGPT en el H2, Claude en los pasos.** Paso 1: "In Claude, open its Shopify listing on a desktop browser and connect your store." Paso 3: "On Basic, set the tools that change data to **Always ask**." Falta dónde se instala en ChatGPT, y "Always ask" es un ajuste de Claude que se presenta como general. La frase del paso 3 la propuse yo en la primera ronda. Salida común a los dos: rechazar la petición. En el paso 5, la página `/mcp` a la que se manda al lector tampoco nombra ChatGPT (sin menciones en `messages/en.json` ni en los componentes): no prometer ahí su configuración. Fuentes: `.../connecting-ai-tools/shopify-plugin-for-chatgpt` y `.../connecting-ai-tools/authorizing-access`.
- **B8. Etiqueta del diagrama `shopify-draft-vs-active`.** "Files have no status of their own" es falso: el archivo tiene estado de proceso, y la propia guía manda esperar a `READY`. Lo que no tiene es estado de borrador. Corregir en los seis idiomas.

**Opcional:** en el paso 6, "make product views" deja fuera `polish_product_view` y `build_from_product_views`.

**Correcto en lo nuevo:** entrada y descripción, la frase de analíticas y temas (no puede borrar un tema), `httpMethod: POST`, ampliar el acceso sin reinstalar, permisos para `fileUpdate`, clave con foto, nombre y nota, y Library. Con B7 y B8 corregidos según el texto propuesto, el veredicto pasa a PASS sin otra ronda. Diagramas revisados en el código, no en pantalla.

B7, B8 y el punto opcional de la ronda 2 están aplicados con el texto propuesto (26-dic-2026). Según el veredicto, eso cuenta como `PASS`.

## Revisión nativa (fase 6b)

26-dic-2026, un subagente independiente por idioma que no había escrito el texto, con Opus 5.6 (`claude-opus-5-6`). El slug es `shopify-mcp` en los seis idiomas.

| Idioma | Veredicto | Sin confirmar                                                           |
| ------ | --------- | ----------------------------------------------------------------------- |
| es     | PASS      | Botones de Shopify vistos en extractos de su ayuda, no en un panel real |
| de     | PASS      | Botones de Shopify en alemán                                            |
| fr     | PASS      | "Charger un nouveau fichier" y "Sélectionner un fichier existant"       |
| it     | PASS      | Nada                                                                    |
| pt     | PASS      | Etiquetas en pt-PT; la guía las describe con palabras                   |

Después de los veredictos solo cambiaron el separador del diagrama en móvil (un punto medio en vez de dos puntos) y el campo `keyword` de `de`.
