---

group: "sketchfab"
topic: stores
title: "Alternativas a Sketchfab: 4 formas de publicar un modelo 3D"
description: "Cuatro alternativas a Sketchfab para tu tienda: p3d.in, Vectary, Shopify y tu propia web con model-viewer, con sus límites, la RA y cómo probarlas."
date: 2026-12-06
updated: 2026-12-27
author: Jorge Rodríguez
authorType: person
keyword: "alternativa a sketchfab"
cta: "¿Todavía no tienes el modelo que vas a publicar? Sube una foto del producto y revisa gratis la vista previa de ángulos."
---

La mejor alternativa a Sketchfab depende de dónde tenga que vivir el modelo. Para una página alojada que compartir, mira p3d.in o Vectary; para una ficha que controlas, aloja el GLB tú mismo y muéstralo con model-viewer de Google. Prueba cada opción con el mismo archivo, sin iniciar sesión y en el móvil, antes de mover un catálogo.

![Ilustración de un ventilador de sobremesa con rejilla redonda y cinco aspas sobre una base circular, con la mitad izquierda pintada en verde salvia y la derecha en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/sketchfab/hero.webp "Ilustración, no un resultado de Easy Render: un ventilador dibujado mitad con su pintura y mitad como la malla que carga un visor.")

## ¿Por qué buscan las tiendas una alternativa a Sketchfab?

Sketchfab sigue siendo el sitio más conocido para publicar un modelo 3D, y su plan gratuito Basic da de sobra para un portafolio. La [página de planes de Sketchfab](https://sketchfab.com/plans) indica 10 subidas al mes y 100 MB por modelo en Basic, y deja el uso compartido privado y con contraseña para los planes de pago.

Para una tienda pesan más otras tres filas de esa misma tabla. Quitar del visor insertado la cabecera, los enlaces externos o el logotipo de Sketchfab figura en la tabla como tres funciones distintas.

Esas opciones no vienen en todos los planes. El 27 de diciembre de 2026 la página mostraba Pro a 15 dólares al mes y Premium a 79 por usuario al mes, ambos con pago anual. Sus preguntas frecuentes reservan las opciones avanzadas de inserción para Premium y Enterprise.

La página también explica que cada modelo sugiere otros modelos para seguir explorando, salvo que un miembro de pago muestre solo los suyos. Un cliente que acaba en la silla de otro vendedor es un cliente que se ha ido.

La parte de tienda también cambió. En octubre de 2024, Sketchfab anunció que [Fab sustituye a la Sketchfab Store](https://sketchfab.com/blogs/community/fab-publishing-portal-open-for-sketchfab-migration) para comprar y vender, mientras que sketchfab.com sigue sirviendo para subir modelos y compartirlos en público o en privado.

## ¿Qué opción encaja con cada uso?

Empieza por el trabajo que tiene que hacer el modelo, no por la marca. Una página alojada se comparte rápido en un correo o en un anuncio. Un archivo en tu propia web mantiene al cliente en la ficha y el archivo en tu dominio.

| Uso                                                 | Empieza por           | Por qué encaja                                             | Qué revisar antes                                 |
| --------------------------------------------------- | --------------------- | ---------------------------------------------------------- | ------------------------------------------------- |
| Portafolio o enlace para que opine un cliente       | Sketchfab Basic       | Páginas de modelo conocidas, iframe y Viewer API           | Límite de subidas y la franja de otros modelos    |
| Una página alojada sencilla con descargas           | p3d.in                | Página limpia, código de inserción y descarga del original | El uso comercial exige la cuenta Premium          |
| Una escena con estilo o una maqueta de configurador | Vectary               | Editor de escenas con enlace y código iframe               | Quién la ve y si los cambios están publicados     |
| Una ficha de producto en tu propia tienda           | model-viewer y un GLB | Sin página de terceros, RA desde el mismo archivo          | Alojamiento, imagen de espera y quién lo mantiene |
| Una ficha de producto en Shopify                    | Medios del producto   | Subes el GLB y el USDZ directamente al producto            | El peso y la versión convertida en el iPhone      |

Nuestro veredicto: para un portafolio, Sketchfab es difícil de mejorar. Para una tienda, pon el archivo en tu propia ficha o en los medios de producto de tu plataforma, porque así el visor queda junto al precio y al botón de compra.

## ¿Qué incluyen las opciones alojadas?

### p3d.in

Las [preguntas frecuentes de cuenta de p3d.in](https://p3d.in/faq/account) describen tres cuentas: Basic, que es gratuita, Plus y Premium. Basic limita las texturas a 1024 píxeles y los modelos a 100 MB, y su visor insertado lleva la marca de p3d.in.

Para una tienda, la fila que decide es el uso comercial. Solo lo permite Premium, y la propia FAQ dice que es la cuenta para insertar modelos en webs comerciales como tiendas online. Si el modelo vende un producto, cuenta con pagar ese plan.

### Vectary

Vectary es ante todo un editor de escenas, así que encaja mejor en una presentación cuidada que en un catálogo de productos sueltos. Su [documentación sobre compartir](https://help.vectary.com/documentation/sharing-exporting-embedding/sharing) indica que los proyectos son privados por defecto, visibles solo para ti y tu espacio de trabajo, hasta que activas **Share to Web**.

Hay dos detalles que despistan. La opción **Private link, restrict access** limita el enlace a los miembros del espacio de trabajo, y quien lo abre solo ve tus últimos cambios después de pulsar **Update all changes**. El código para insertar sale de **Copy iframe code**.

### El propio Sketchfab

Si te quedas, la [Viewer API de Sketchfab](https://sketchfab.com/developers/viewer) permite que tu web controle el visor insertado con JavaScript: mover la cámara, arrancarlo y pararlo o hacer capturas. Funciona dentro de un iframe, y si tu web aísla los iframes con sandbox tienes que permitir scripts, same-origin, ventanas emergentes y formularios.

### ¿Y si la plataforma cierra?

Pasa. [Modelry cerró en diciembre de 2026](https://www.cgtrader.com/blog/modelry-has-closed): su web y su aplicación ya no están, y los visores 3D y la RA que las tiendas tenían insertados dejan de funcionar. El aviso pide a los clientes que descarguen sus archivos GLB o USDZ y los añadan con las herramientas de su propia tienda.

Así que haz una pregunta a cada plataforma antes de subir un catálogo: ¿cómo saco todos mis archivos y en qué formato? Guarda esa copia en un sitio que controles.

## ¿Cómo publicas un GLB en tu propia web?

Alojarlo tú cambia la plataforma por dos piezas: el archivo en un alojamiento que controlas y un visor en la página. El más usado es model-viewer de Google, y su [documentación](https://modelviewer.dev/docs/) deja claro que el atributo `src` solo admite modelos glTF o GLB.

![Dos formas de publicar un modelo, una junto a otra: la página alojada, donde subes el archivo, la plataforma muestra su visor y compartes su enlace o su iframe, y tu propia web, donde el GLB está en tu alojamiento, un visor como model-viewer lo muestra y la RA sale del mismo archivo](diagram:hosted-vs-self-hosted "Las dos rutas. En una página alojada, el visor y sus reglas son de la plataforma; en tu web, el archivo, el visor y el mantenimiento son tuyos.")

1. **Sube el GLB** al almacenamiento de archivos de tu tienda o a un CDN y copia su URL pública.
2. **Añade el visor** con `src` apuntando a esa URL y `camera-controls` activado, para que el cliente pueda girarlo.
3. **Pon una imagen de espera.** El atributo `poster` muestra una imagen fija hasta que carga el modelo, y así la página no da saltos.
4. **Cárgalo tarde.** Con `loading="lazy"` el visor espera a acercarse a la pantalla, así que un modelo más abajo no frena la primera vista.
5. **Activa la RA.** El atributo `ar` añade el botón. El valor por defecto de `ar-modes` es `webxr scene-viewer quick-look` y, sin `ios-src`, model-viewer genera un USDZ al momento cuando se pulsa el botón.

El código de estos pasos, listo para copiar, está en [cómo insertar un modelo 3D en tu web](/es/guias/insertar-modelo-3d-en-web). También explica qué permiten WordPress, Wix, Squarespace y Webflow, y qué revisar si el modelo no aparece.

Calcula una tarde si conoces bien tu plantilla y un día si nunca la has tocado. Después queda el mantenimiento: actualizas el archivo y revisas la ficha tras cada cambio de plantilla o de librería.

## ¿Cómo comparas las opciones con el mismo archivo?

Elige el modelo de un producto real, no un cubo de ejemplo, con una textura que conozcas, un detalle fino como un logotipo y un peso parecido a la media de tu catálogo. Ábrelo primero en el [visor 3D gratuito de Easy Render](/es/visor-3d), que lo lee en tu navegador y te muestra triángulos, texturas y peso.

Como referencia, el GLB del jarrón del escaparate de Easy Render pesa 400.792 bytes, con 16.708 triángulos y dos imágenes de textura: muy por debajo de todos los límites de subida anteriores y dentro de lo que recomienda Scene Viewer. Con un archivo así, si la carga es lenta, el problema está en el alojamiento, no en el archivo.

| Prueba                | Cómo hacerla                                                   | Cuándo la das por buena                            |
| --------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| Acceso sin sesión     | Ventana privada y después otro dispositivo                     | El modelo se abre sin pedir que inicies sesión     |
| Carga en el móvil     | Datos móviles y cronómetro desde el toque hasta el primer giro | Lo giras antes de perder la paciencia              |
| Calidad de la textura | Acerca la vista al logotipo o a la costura que conoces         | Se lee igual que en tu propio visor                |
| Dentro de tu ficha    | Pega el código o el visor en una ficha en borrador             | Ningún enlace externo saca al cliente de la ficha  |
| RA en dos móviles     | Botón de RA en un iPhone y en un Android                       | La pieza aparece apoyada en el suelo y en vertical |
| Salida futura         | Busca la descarga del original y de las conversiones           | Puedes llevarte todos los archivos                 |

Apunta los resultados en una hoja por opción, con la fecha y el plan que probaste. Los límites y los planes cambian, y esa hoja es con lo que compararás el año que viene.

## ¿Qué suele fallar y cómo lo arreglas?

| Síntoma                                          | Causa probable                               | Solución                                                        |
| ------------------------------------------------ | -------------------------------------------- | --------------------------------------------------------------- |
| El visor insertado sale en blanco                | Tu web aísla los iframes con sandbox         | Permite scripts, same-origin, ventanas emergentes y formularios |
| Aparecen modelos de otros debajo del tuyo        | Contenido relacionado en una página gratuita | Pasa a un plan que lo oculte o aloja el archivo tú              |
| El enlace de Vectary enseña una versión antigua  | Guardaste los cambios pero no los publicaste | Pulsa **Update all changes** después de cada edición            |
| Las texturas se ven blandas en la página alojada | El plan limita la resolución de las texturas | Mira el límite antes de subir o aloja el archivo tú             |
| No sale el botón de RA en tu web                 | Falta el atributo `ar`                       | Añade `ar` y deja `quick-look` y `scene-viewer` en `ar-modes`   |
| El modelo tarda demasiado en el móvil            | Geometría pesada o texturas grandes          | Reduce una copia y vuelve a probar con el mismo cronómetro      |

Para la última fila, la [guía de Scene Viewer de Google](https://developers.google.com/ar/develop/scene-viewer) recomienda como máximo 100.000 triángulos, texturas de 2048 píxeles y unos 10 MB por modelo. Nuestra guía para [comprimir un GLB](/es/guias/comprimir-glb) explica cómo llegar ahí sin perder los detalles que el cliente mira de cerca.

## ¿Dónde encaja Easy Render?

Easy Render está un paso antes: crea el modelo que vas a publicar a partir de una foto. Revisas gratis la vista previa de ángulos, con una cuenta gratuita y sin tarjeta, y el modelo terminado llega como GLB y USDZ, con OBJ, FBX y BLEND como descargas extra. Ese GLB es el que subes a cualquiera de los servicios anteriores o el que enlazas desde model-viewer.

Un modelo terminado también puede tener su propia página pública con visor 3D y el botón «Verlo en tu casa», como cuenta nuestra guía de [realidad aumentada para muebles](/es/guias/realidad-aumentada-muebles).

Si vendes en Shopify, la ruta de medios de producto de [cómo añadir modelos 3D a Shopify](/es/guias/modelos-3d-shopify) deja el modelo en la propia ficha, y en WooCommerce lo explica [cómo añadir un visor 3D a WooCommerce](/es/guias/visor-3d-woocommerce). Si aún no sabes cómo vas a crear el modelo, empieza por [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d).

## Preguntas frecuentes

### ¿Sketchfab sigue siendo gratis?

Sí, el plan Basic es gratuito y, según la página de planes de Sketchfab, permite 10 subidas al mes y 100 MB por modelo. Compartir en privado o con contraseña exige un plan de pago. La compraventa de modelos pasó a Fab en 2024, y sketchfab.com sigue alojando subidas y enlaces públicos o privados.

### ¿Puedo mostrar un modelo 3D en mi tienda sin una plataforma de alojamiento?

Sí: sube el GLB a tu propio alojamiento y muéstralo con model-viewer, que solo necesita la URL del archivo y unos pocos atributos. En Shopify, los medios de producto aceptan GLB y USDZ directamente. En los dos casos el modelo se queda en tu ficha, no en una web ajena con sus propios enlaces.

### ¿Necesito un USDZ aparte para la RA en el iPhone?

Con model-viewer, no. Si falta `ios-src` y Quick Look está entre los modos de RA, el visor crea un USDZ a partir del GLB cuando el cliente pulsa el botón. Sube tu propio USDZ si quieres revisarlo antes de que lo vean tus clientes o si tu plataforma te pide los dos formatos.

### ¿Qué debo guardar antes de dejar una plataforma?

Guarda fuera de cualquier plataforma el GLB o el archivo original, sus texturas y una nota con los ajustes que usaste. La página de planes de Sketchfab incluye una función que descarga tus modelos con conversiones a glTF y USDZ. Comprueba qué plan la incluye y prueba una descarga antes de cerrar la cuenta.
