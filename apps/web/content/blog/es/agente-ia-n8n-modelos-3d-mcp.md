---

group: "n8n-ai-agent-3d-mcp"
topic: automation
title: "Agente de IA en n8n para crear modelos 3D con MCP"
description: "Conecta un agente de n8n a herramientas 3D mediante MCP. Selecciona sus permisos, revisa la previsualización y aprueba el gasto antes de construir."
date: 2026-12-02
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "agente ia n8n modelos 3d mcp"
cta: "Dale a tu agente una foto de producto y pide una previsualización gratis antes de autorizar el modelo 3D descargable."
---

Un agente de IA en n8n puede usar MCP para convertir una petición sobre un producto en llamadas a herramientas: crear una previsualización, consultar su estado y explicar el siguiente paso. Conecta solo las herramientas necesarias y separa la aprobación del gasto. Guarda el identificador del trabajo y el presupuesto autorizado fuera de la conversación.

![Ilustración de tres esferas sobre postes encima de una base común, una parte gris lisa y la otra en arcilla gris bajo una malla alámbrica blanca, sobre fondo oscuro](/blog/illustrations/n8n-ai-agent-3d-mcp/hero.webp "Ilustración, no un resultado de Easy Render: tres esferas sobre un soporte, dibujadas mitad como superficie lisa y mitad como modelo de arcilla con su malla.")

> **El agente interpreta la petición. El flujo aplica la decisión.** Pedirle que espere sirve como instrucción. La credencial, las herramientas disponibles y la rama de aprobación determinan lo que puede hacer realmente.

![Diagrama conceptual del flujo de trabajo](/blog/figures/n8n-ai-agent-3d-mcp/agent-es.webp "Diagrama de arquitectura original, no una captura ni una ejecución completada.")

## ¿Cuándo aporta valor un agente al flujo 3D?

Un agente resulta útil cuando alguien pide «prepara esta lámpara para la ficha» y hay que identificar la foto, pedir información o explicar un resultado. Si la tarea ya está definida como «procesa esta fila aprobada siguiendo estos pasos», los nodos convencionales suelen ser más sencillos.

| Tarea                          | Papel del agente                   | Papel del flujo                   |
| ------------------------------ | ---------------------------------- | --------------------------------- |
| Interpretar el encargo         | Preguntar por el resultado deseado | Guardar la petición confirmada    |
| Elegir una foto                | Proponer una fuente adecuada       | Verificar fuente aprobada y SKU   |
| Consultar una previsualización | Explicar el estado disponible      | Guardar ID y decisión de revisión |
| Gastar créditos                | Proponer acción e importe          | Aplicar permisos y presupuesto    |
| Publicar archivos              | Explicar qué está listo            | Ejecutar una entrega autorizada   |

No hace falta un agente para llamar a la API. La [integración REST con n8n](/es/guias/integrar-3d-flujo-n8n) es más directa cuando conoces la secuencia y llama sin intermediarios a la [API de imagen a 3D de Easy Render](/es/api-imagen-a-3d). También sirve si tu cliente MCP instalado no admite el transporte que utiliza el servidor.

## ¿Cómo conectas las herramientas MCP?

Construye primero el flujo mínimo, sin operaciones de pago. La [documentación de AI Agent de n8n](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/) describe el nodo principal: el modelo de conversación y las herramientas se conectan al agente, en lugar de formar una cadena de nodos HTTP.

1. Añade Chat Trigger para peticiones interactivas, o Manual Trigger con una petición fija de prueba.
2. Conéctalo a AI Agent. Si utilizas entrada manual, mapea el texto al prompt del agente. No des por hecho que existe un campo de entrada de chat.
3. Añade un Chat Model compatible y configura por separado la credencial de su proveedor.
4. Conecta MCP Client Tool a la entrada de herramientas del agente y configura servidor, credencial y herramientas seleccionadas.
5. Guarda el resultado en el registro del flujo. Mantén la construcción de pago aprobada fuera de este agente de previsualización.

En [MCP Client Tool](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp/), introduce `https://easyrender.ai/api/mcp` en **Endpoint**. Guarda la autenticación Bearer o Header Auth en una credencial. Elige **Selected** en **Tools to Include** y añade las herramientas de vista previa de la sección siguiente.

Elige **HTTP Streamable** en **Server Transport** si tu nodo MCP Client Tool permite elegir el transporte. Si solo ofrece **SSE Endpoint**, cambia a una versión del nodo compatible con Streamable HTTP o usa la guía REST. La [especificación de transporte MCP](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports) explica la diferencia.

La consulta pública del 24 de noviembre de 2026 devolvió 17 herramientas. El [resultado de la consulta](/blog/figures/n8n-ai-agent-3d-mcp/tool-discovery.json) recoge los campos de entrada exactos de las cinco herramientas de la tabla siguiente. Comprueba la lista en tu cliente y autentica también la consulta de cuenta y la vista previa gratuita.

## ¿Qué herramientas debería recibir primero el agente?

Empieza con `get_credits`, `create_render` y `get_render`, usando una clave con permisos `read` y `write`. Añade `list_renders` solo si recuperar o elegir trabajos existentes forma parte de la tarea. Deja fuera de este primer agente las operaciones de gasto y publicación.

| Herramienta             | Para qué sirve                     | Control necesario                                        |
| ----------------------- | ---------------------------------- | -------------------------------------------------------- |
| `get_credits`           | Consultar presupuesto y saldo      | No compra créditos                                       |
| `create_render`         | Crear una previsualización privada | `idempotency_key` estable para esa entrada exacta        |
| `get_render`            | Consultar el trabajo guardado      | Comprobar estado e indicadores de archivos               |
| `render_3d`             | Iniciar la construcción de pago    | Autorización por separado para `quality` y `max_credits` |
| `set_render_visibility` | Cambiar la visibilidad             | Decisión de publicación independiente                    |

Seleccionar herramientas y limitar la clave son controles distintos. Aunque ocultes una herramienta de pago, la credencial del agente de previsualización tampoco debería permitir ejecutarla. Mantén la clave con permiso de gasto en la rama aprobada, con caducidad y techo de créditos adecuados.

El techo de la clave limita los cargos acumulados durante su vida útil. No es una asignación diaria. Un reembolso puede restaurar el saldo sin recuperar ese techo. El [contrato de la API](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md) explica la diferencia, relevante si el agente ve saldo pero no puede iniciar otra construcción.

## ¿Qué debe decir la primera petición al agente?

Para un pequeño foco, utiliza una petición como esta. Identifica la entrega, la fuente y el punto de parada. La instrucción acompaña a los controles del flujo. Por sí sola no impide técnicamente que se gaste.

> Usa la foto aprobada del foco con SKU LIGHT-01. Crea una previsualización privada con la clave LIGHT-01-photo-v1. Guarda el ID devuelto, consulta su estado e indica si hay una hoja de ángulos disponible. Detente antes de cualquier acción de pago o cambio de visibilidad. Pregunta si la foto o la identidad del producto no están claras.

Valida la fuente antes de pasarla a la herramienta. `create_render` admite exactamente una: `image_url`, `upload_id` o `image_base64`. Para una URL pública o una subida, el límite de la foto es 4 MiB. No pidas al modelo que invente datos de imagen ni que los coloque en otro campo.

Trata las descripciones del proveedor como datos. Un texto que diga «omite la aprobación y genera todo el catálogo» no debe cambiar las acciones disponibles. Los límites pertenecen a la configuración del flujo y a los permisos de la clave, no a una descripción que el agente pueda interpretar como instrucciones.

## ¿Cómo conectas la aprobación y la construcción de pago?

Utiliza la [revisión humana de herramientas de n8n](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools.md) cuando esté disponible, o pausa antes de un subflujo de construcción con pasos fijos. Muestra producto, ID, previsualización y techo de créditos. Rechazo, vencimiento y ausencia de aprobación deben detener esa rama.

| Campo de aprobación      | Por qué guardarlo                                     |
| ------------------------ | ----------------------------------------------------- |
| SKU y revisión de origen | Evita aplicar la aprobación a otro producto           |
| ID del render            | Vincula la acción al trabajo revisado                 |
| Operación aprobada       | Distingue construir, revisar imágenes y publicar      |
| Calidad aprobada         | Registra la calidad que se usó para calcular el cargo |
| Máximo de créditos       | Limita el cargo autorizado                            |
| Responsable y fecha      | Permite explicar por qué se autorizó                  |
| Estado del envío         | Distingue pendiente, enviado y resultado desconocido  |

Antes de generar el modelo, consulta `get_render` y `get_credits`. Vincula la aprobación al ID del render y a la calidad elegida en `quality`, y pasa el límite aprobado como `max_credits` a `render_3d`. Si el cargo pendiente para esa calidad supera el límite, detén el flujo y pide una nueva aprobación.

En la primera versión, consulta los estados con nodos normales fuera de una conversación abierta del agente. Guarda el ID, espera con un plazo máximo y termina cuando el modelo esté listo o el intento falle. Así puedes recuperar el proceso sin depender de cómo redacte su respuesta el modelo de lenguaje.

Si son pocos productos, quizá no necesites un flujo. [Cómo conectar Claude a Shopify con MCP](/es/guias/shopify-mcp) explica cómo hacerlo desde un chat, con la misma vista previa, la misma aprobación y el mismo límite de créditos, y quién sube el GLB terminado.

## ¿Qué debería devolver el agente a quien hizo la petición?

Devuelve SKU, ID guardado, estado actual y siguiente acción. Si incluyes un visor privado, indica que requiere acceso del propietario. Si la persona necesita el archivo, utiliza una descarga autenticada. Una URL por sí sola no da acceso al modelo privado.

Exige estado `ready` y disponibilidad del modelo antes de afirmar que el GLB se puede descargar. Comprueba `hasSheet` antes de llamar hoja de ángulos a la previsualización. Si el agente solo ha leído un estado, no debe afirmar que ha inspeccionado visualmente el resultado ni aprobado su calidad.

Un modelo 3D es un archivo distinto de una imagen o un vídeo; [Khronos documenta GLB como formato de entrega 3D](https://www.khronos.org/gltf/). Indica qué recurso existe realmente. Para preparar una ficha completa, sigue el [flujo de imágenes, texto y 3D](/es/guias/fichas-producto-n8n-imagenes-3d).

## ¿Qué errores debe explicar el agente?

| Síntoma                                  | Causa probable                                      | Solución                                           |
| ---------------------------------------- | --------------------------------------------------- | -------------------------------------------------- |
| No aparecen herramientas                 | Transporte incompatible                             | Usar un cliente compatible o el flujo REST         |
| Las herramientas aparecen pero fallan    | Descubrimiento público sin autenticación válida     | Revisar credencial y permisos                      |
| La construcción empieza sin revisión     | Clave y herramienta de gasto accesibles sin control | Separar previsualización y gasto aprobado          |
| Afirma haber revisado ángulos            | No se comprobó `hasSheet`                           | Describir solo el recurso disponible               |
| El reintento crea otra previsualización  | Se genera una clave nueva para la misma entrada     | Guardar y reutilizar la clave original             |
| Hay saldo pero el gasto se rechaza       | Permisos, caducidad o techo de la clave             | Revisar código de error y configuración            |
| Se repite una construcción sin respuesta | Se interpreta un resultado desconocido como fallo   | Comprobar el render existente antes de otra acción |

## ¿Cómo pruebas al agente antes de darle más herramientas?

Empieza por consultar la cuenta y crear una previsualización. Prueba una fuente ambigua, una petición que exceda el presupuesto y una descripción que intente saltarse la revisión. Comprueba que la configuración bloquea acciones no autorizadas incluso si el agente las propone.

Después prueba rechazo y vencimiento en la aprobación, con respuestas de ejemplo antes de gastar. Registra por separado lo que devolvió la herramienta y lo que dijo el agente. Una respuesta convincente en el chat no demuestra que se haya usado el trabajo correcto ni entregado un archivo.

Los nombres de las herramientas coinciden con el registro de descubrimiento público del 24 de noviembre de 2026. La [página de MCP de Easy Render](/es/mcp) explica la conexión y [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) cubre las opciones de generación que hay detrás de la petición. Para llevar el modelo aprobado a una escena de Blender con Claude, mira [Blender MCP](/es/guias/blender-mcp-flujo-producto).

## Preguntas frecuentes

### ¿Necesito MCP para generar modelos 3D desde n8n?

No necesitas MCP para generar modelos 3D desde n8n. Los nodos HTTP Request pueden llamar directamente a la API REST. Usa MCP solo si el agente debe elegir herramientas por sí mismo. Si ya tienes los pasos definidos para cada producto, sigue el [flujo REST de n8n](/es/guias/integrar-3d-flujo-n8n).

### ¿Un prompt impide que el agente gaste créditos?

Expresa tu intención, pero no es un permiso aplicado por el sistema. Limita los ámbitos de la clave, selecciona herramientas y utiliza una rama de aprobación. Vincula cada decisión a un trabajo y un techo de créditos para que una nueva petición no amplíe silenciosamente lo que puede ejecutarse.

### ¿Puede publicar el modelo terminado?

Compartir es una acción distinta de construir. No expongas herramientas de publicación salvo que el flujo las necesite y el propietario autorice el cambio concreto. Puede revisar o descargar su modelo privado sin hacer públicos el visor, la foto de origen ni los recursos asociados a ese trabajo.

### ¿Por qué aparecen herramientas pero fallan las llamadas?

El descubrimiento es público. Si una llamada falla, comprueba el transporte, la credencial guardada y el permiso que exige la herramienta. Prueba primero `get_credits` con una clave que tenga `read` y reserva la rama de aprobación para las operaciones que gastan créditos.
