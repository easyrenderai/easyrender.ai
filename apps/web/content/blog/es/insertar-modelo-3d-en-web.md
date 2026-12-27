---

group: "embed-3d-model"
topic: stores
title: "Cómo insertar un modelo 3D en tu página web"
description: "Inserta un modelo 3D en tu web con un script y una etiqueta: el código para copiar, qué permiten WordPress, Wix, Squarespace y Webflow, y qué revisar."
date: 2027-01-07
updated: 2027-01-07
author: Jorge Rodríguez
authorType: person
keyword: "insertar modelo 3d en web"
cta: "¿Aún no tienes el GLB? Sube una foto del producto y mira gratis sus nueve vistas antes de tocar tu página."
---

Para insertar un modelo 3D en tu web, sube el archivo GLB a una dirección pública con https y pega dos fragmentos de código: un script que carga el visor y una etiqueta que le indica dónde está tu archivo. Los copias de esta página y cambias cuatro cosas. Pruébalos antes en una página en borrador.

![Ilustración de un marco de fotos de roble vacío, de pie sobre su apoyo trasero, con una mitad en roble y la otra en arcilla gris bajo una malla blanca, sobre fondo oscuro](/blog/illustrations/embed-3d-model/hero.webp "Ilustración, no un resultado de Easy Render: un marco de fotos de roble vacío, mitad en madera acabada y mitad en malla 3D.")

## ¿Qué necesitas antes de empezar?

Comprueba tres cosas antes de copiar nada. Si falta una, empieza por ahí.

- **Un archivo GLB que se abra bien.** Arrástralo al [visor 3D gratuito](/es/visor-3d), gíralo y mira las texturas y el peso. Si ahí se ve mal, en tu página también se verá mal. [Qué es un archivo GLB](/es/guias/archivo-glb) explica el formato y sus fallos más habituales.
- **Una página que admita scripts.** En una web propia puedes editar el HTML. En un creador de webs depende del plan, y [la tabla de más abajo](#como-se-anade-un-modelo-3d-en-wordpress-wix-squarespace-o-webflow) te dice cuál necesitas.
- **Un sitio para el archivo.** Necesita una dirección pública que lleve al archivo en sí, no a una página para compartirlo.

Si solo tienes una foto del producto, primero te hace falta el modelo. Easy Render crea un GLB a partir de una [foto de producto](/es/ecommerce), y ves nueve vistas antes de pagar, con una cuenta gratuita y sin tarjeta. [Cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara esa vía con las demás.

Si vendes en Shopify, sigue mejor la guía para [añadir modelos 3D a Shopify](/es/guias/modelos-3d-shopify); si usas WooCommerce, la del [visor 3D para WooCommerce](/es/guias/visor-3d-woocommerce).

## ¿Cómo pruebas el modelo antes de tocar tu web?

Empieza con una página que no tenga nada más. Si el modelo funciona ahí y luego falla en tu web, ya sabes que el archivo está bien y que el problema es la web.

Crea una carpeta nueva y copia dentro tu GLB con el nombre `model.glb`. Abre un editor de texto sencillo, pega esto y guárdalo en la misma carpeta como `test.html`. Si usas TextEdit en un Mac, elige antes **Formato > Convertir a texto sin formato**.

```html Guárdalo como test.html, junto a model.glb
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Prueba del modelo 3D</title>
  <script type="module"
    src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
  </script>
  <style>
    body { margin: 0; }
    model-viewer {
      width: 100%;
      max-width: 640px;
      height: auto;
      aspect-ratio: 1 / 1;
    }
  </style>
</head>
<body>
  <model-viewer
    src="model.glb"
    alt="Mi modelo 3D"
    camera-controls
  ></model-viewer>
</body>
</html>
```

**No la abras con doble clic.** Lo probamos en Chromium y en el motor de Safari y no apareció ningún modelo, porque los navegadores no dejan que una página abierta así lo cargue. La página tiene que llegar desde un servidor web, y tu ordenador puede hacer de servidor.

1. Abre Terminal en un Mac o PowerShell en Windows. Escribe `cd` y un espacio, arrastra la carpeta a la ventana y pulsa Intro.
2. Ejecuta la línea de abajo. En Windows, escribe `py` en lugar de `python3`. Necesita Python, un programa gratuito que quizá tu ordenador te proponga instalar. Hicimos estos pasos en un Mac, no en Windows.
3. Abre `http://localhost:8000/test.html` en el navegador. Cuando termines, pulsa Ctrl+C en la terminal.

```bash Ejecútalo dentro de la carpeta
python3 -m http.server
```

**Ha funcionado si** el modelo aparece y gira cuando lo arrastras. Si prefieres no usar la terminal, sáltate esta página y pega los dos fragmentos siguientes en una página en borrador de tu web.

## ¿Qué código HTML inserta un modelo 3D en tu página?

El visor es [model-viewer](https://modelviewer.dev/), un componente gratuito de Google que lee archivos GLB y glTF. Necesita dos fragmentos de código, y el segundo lleva la dirección de tu archivo, así que [sube antes el GLB](#donde-se-aloja-el-archivo-glb).

Si tu web la lleva otra persona, envíale esta página y el archivo.

### Fragmento 1: el script y el tamaño, una vez por página

```html Pégalo una vez por página, encima del primer modelo
<script type="module"
  src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
</script>
<style>
  model-viewer {
    width: 100%;
    max-width: 640px;
    height: auto;
    aspect-ratio: 1 / 1;
  }
</style>
```

No quites `type="module"`: sin eso, el visor no arranca. Deja también el número de versión, para que una versión nueva no cambie tu página sin avisar. Si tienes servidor propio, los autores de model-viewer dicen que lo más seguro es [alojar tú el script](https://modelviewer.dev/docs/faq.html).

La parte de `style` fija el tamaño. Si la quitas, el visor se queda en 300 × 150 píxeles, como en la primera imagen de abajo.

![Una ficha de producto donde el visor 3D es un recuadro pequeño en la esquina de su hueco](/blog/illustrations/embed-3d-model/no-size.webp "Ilustración de la regla del tamaño, una captura real de nuestra página de prueba: sin la parte de estilo, el visor mide 300 × 150 píxeles.")
![La misma ficha de producto con el visor 3D a todo el ancho de su columna](/blog/illustrations/embed-3d-model/with-size.webp "Ilustración de la regla del tamaño, una captura real de la misma página: con la parte de estilo, el visor llena su columna.")

### Fragmento 2: la etiqueta, donde quieres que salga el modelo

```html Pégalo donde quieres que salga el modelo
<model-viewer
  src="/models/oak-frame.glb"
  poster="/models/oak-frame.webp"
  alt="Marco de fotos de roble vacío, de pie"
  camera-controls
  ar
></model-viewer>
```

Aquí tienes ese archivo en el mismo visor, funcionando en esta página. El nuestro gira solo y empieza un poco de lado; con la etiqueta de arriba, el modelo empieza de frente y espera a que alguien lo arrastre.

![Modelo 3D interactivo de un marco de fotos de roble vacío con un apoyo trasero](/blog/models/oak-frame.glb "Hecho con un script de Blender, no con Easy Render: el marco de roble del código de arriba, en el mismo visor que vas a pegar.")

Cambia cuatro cosas y deja el resto como está:

1. **`src`:** la dirección completa de tu GLB, empezando por `https://`. La forma corta de arriba solo sirve si el archivo está en la misma web que la página.
2. **`poster`:** la dirección completa de la imagen de espera, una imagen fija del modelo que se ve mientras carga el GLB. ¿Todavía no la tienes? Borra esa línea por ahora.
3. **`alt`:** qué es el objeto, para quien usa un lector de pantalla.
4. **`max-width`,** en el fragmento 1: el ancho máximo que quieres que ocupe el visor en tu página.

**Ha funcionado si** ves primero la imagen de espera, después el modelo, y este gira al arrastrarlo. En el móvil, desliza el dedo hacia arriba sobre el visor y comprueba que la página sigue bajando.

Las otras dos palabras activan funciones. `camera-controls` permite girar y ampliar el modelo. `ar` añade un botón de realidad aumentada (RA), que lo muestra en la habitación en los móviles compatibles, según [la documentación](https://modelviewer.dev/docs/); para esta guía no hemos probado ese botón en móviles reales.

La guía de [realidad aumentada para muebles](/es/guias/realidad-aumentada-muebles) recoge qué revisar en un iPhone y en un Android.

## ¿Dónde se aloja el archivo GLB?

Lo más sencillo es tu propia web, en el mismo dominio que la página, porque así no hay permisos que configurar. En el administrador de archivos de tu hosting, crea una carpeta `models` junto a los demás archivos de la web y sube ahí el GLB. Su dirección será `https://www.example.com/models/oak-frame.glb`.

Ponle un nombre sin espacios ni acentos, como `oak-frame.glb`, y recuerda que en muchos servidores `Oak-Frame.glb` es otro archivo.

Antes de usar una dirección, ábrela en una ventana privada. El navegador debería descargar el archivo. Si sale una página de vista previa con un botón de descarga, es un enlace para compartir y al visor no le sirve.

Si el archivo está en otro dominio, ese servidor tiene que dar permiso a tu web para leerlo. Ese permiso se llama CORS, y son los navegadores los que lo exigen.

Esta línea lo comprueba, con tu web y tu archivo. Escribe la dirección de tu web tal como sale en el navegador, con `www` o sin `www`. En Windows, escribe `curl.exe` en lugar de `curl`.

```bash Ejecútalo en una terminal, con tus dos direcciones
curl -sI -H "Origin: https://www.example.com" https://files.example.com/frame.glb
```

Busca un `200` en la primera línea, y otra línea que empiece por `access-control-allow-origin` seguida de `*` o de tu web. Si falta la segunda, envía esto a quien lleve ese servidor:

> Por favor, añade la cabecera `Access-Control-Allow-Origin: https://www.example.com` a los archivos .glb de la carpeta /models/. Mi web tiene que cargarlos desde otro dominio.

En Amazon S3 lo configuras tú, en el apartado CORS del bucket, y las [preguntas frecuentes de model-viewer](https://modelviewer.dev/docs/faq.html) traen el texto que hay que pegar. Si no puedes tocar el servidor, usa la página con iframe que explicamos más abajo, porque así la página y el archivo van juntos.

## ¿Cómo evitas que la página vaya lenta?

Medimos una página con un jarrón de barro envejecido de 14.590 triángulos, en Chromium, desde un servidor en nuestro propio ordenador. Tus cifras serán otras, pero las proporciones sirven: el visor pesa casi tanto como el modelo.

| Qué descarga el navegador   | Peso       | Cuándo                                 |
| --------------------------- | ---------- | -------------------------------------- |
| Script del visor comprimido | 289 kB     | Al abrir la página                     |
| Imagen de espera            | 52 kB      | Al abrir la página                     |
| GLB                         | 308 kB     | Cuando el visitante se acerca al visor |
| **Total**                   | **649 kB** |                                        |

![El orden de las peticiones: la página, el script del visor y la imagen de espera se piden al abrir la página, y el GLB solo cuando el visitante baja hasta cerca del visor](diagram:embed-request-order "Diagrama: qué pide el navegador y cuándo. Quien no baja hasta el visor nunca descarga el modelo.")

Con el visor muy abajo en la página, abrirla supuso descargar 341 kB, y el GLB solo se pidió cuando bajamos hasta él. Es lo que hace el visor [por defecto](https://modelviewer.dev/docs/), así que no tienes que añadir nada. Si el visor está arriba del todo, se carga todo de una vez.

Evita `loading="eager"`, que descarga el modelo desde el primer momento.

Tres costumbres ayudan a que siga así:

- **Saca la imagen de espera del propio visor.** Abre tu página de prueba, haz una captura del modelo antes de girarlo y recórtala en cuadrado. Así coincide con la primera vista y nada salta cuando el modelo ocupa su lugar.
- **Aligera antes un GLB pesado.** [Cómo comprimir un GLB](/es/guias/comprimir-glb) explica cómo hacerlo sin perder los detalles que la gente amplía.
- **Pon un solo visor por ficha de producto.** En una página con muchos productos, enseña fotos y deja el 3D para la ficha de cada uno.

## ¿Cómo se añade un modelo 3D en WordPress, Wix, Squarespace o Webflow?

No hemos probado estas cinco plataformas con una cuenta propia. Esta parte sale de la documentación de cada empresa, leída el 24 de diciembre de 2026, así que revisa tu plan antes de pagar uno superior.

| Plataforma              | Qué hacer                                                  | Dónde va el código                                                                                                                                                                                                                                                                                       | Dónde va el GLB                                                                                                                                                                                                                                                                                                               |
| ----------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WordPress en tu hosting | Pega los dos fragmentos                                    | Un [bloque HTML personalizado](https://wordpress.org/documentation/article/custom-html/): pulsa **Editar HTML** y pega los dos fragmentos en el panel HTML, no en los de CSS o JavaScript. Tu usuario necesita el permiso `unfiltered_html`; si no, WordPress quita los scripts y los iframes al guardar | GLB no está en la [lista por defecto de WordPress](https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php). Súbelo con el administrador de archivos de tu hosting o admítelo con un plugin                                                                                                              |
| WordPress.com           | Pega los dos fragmentos, con un plan de pago               | Un [bloque HTML personalizado](https://wordpress.com/es/support/editor-wordpress/bloques/bloque-html-personalizado/). El plan no basta: las funciones de alojamiento tienen que estar activas, y para eso hay que instalar al menos un plugin                                                            | No está entre los [tipos de archivo aceptados](https://wordpress.com/es/support/tipos-de-archivos-aceptados/). Un plugin puede añadir más tipos                                                                                                                                                                               |
| Wix                     | Pega los dos fragmentos en el iframe del propio Wix        | **Agregar elementos > Código incrustado > Incrustaciones populares > Incrustar HTML**, con los dos fragmentos en el mismo cuadro. Wix [muestra tu código en un iframe](https://support.wix.com/es/article/wix-editor-embedding-a-site-or-a-widget), solo con direcciones https                           | Su biblioteca multimedia admite [archivos .glb de hasta 25 MB](https://support.wix.com/es/article/wix-media-supported-media-file-types-and-file-sizes). Copia la dirección con [**Más acciones > Copiar URL**](https://support.wix.com/es/article/wix-media-recuperar-la-url-de-un-archivo-en-el-administrador-de-multimedia) |
| Squarespace             | Pega los dos fragmentos, con el plan Core, Plus o Advanced | Un [bloque de código](https://support.squarespace.com/hc/es/articles/206543167-Bloques-de-c%C3%B3digo) con **Modo** en HTML. Si no lo ves con la sesión iniciada, pulsa **Vista previa en modo seguro**                                                                                                  | [La mayoría de los tipos de archivo, hasta 20 MB](https://support.squarespace.com/hc/es/articles/205813928). La página de ayuda no menciona el GLB                                                                                                                                                                            |
| Webflow                 | Pega los dos fragmentos y aloja el GLB en otro sitio       | Un [elemento de inserción de código](https://webflow.com/es/updates/increased-custom-code-character-limit), **Code Embed** en inglés. [El plan gratuito no incluye código personalizado](https://webflow.com/es/pricing)                                                                                 | GLB no está entre [los archivos que admite](https://developers.webflow.com/data/docs/working-with-assets), así que el otro servidor necesita CORS                                                                                                                                                                             |

En Wix y en Squarespace, las páginas que leímos no dicen si la dirección de un archivo subido admite otros dominios. Compruébala con la línea de `curl` antes de montar la página con ella.

En WordPress, un plugin como [3D Viewer](https://es.wordpress.org/plugins/3d-viewer/) puede sustituir a los dos fragmentos, aunque tampoco lo hemos probado.

En las cinco, sigue este orden: una página en borrador, después una publicada pero sin enlaces que lleven a ella, luego una ventana privada y por último tu móvil.

### ¿Cuándo conviene usar una página con iframe?

Un iframe es una ventana dentro de tu página que muestra otra página. Úsalo cuando tu creador de webs admite un iframe o una dirección web pero no un script, o cuando el servidor de tu GLB no da el permiso CORS.

Sube `test.html` y `model.glb` a la misma carpeta de cualquier hosting con https. La página y el archivo comparten dominio, así que no hace falta ningún permiso. Después pega esto en tu creador de webs, con tu propia dirección:

```html Pégalo en tu creador de webs, con la dirección de tu página
<iframe
  src="https://files.example.com/frame/test.html"
  title="Marco de fotos de roble en 3D"
  allow="xr-spatial-tracking; fullscreen"
  style="width: 100%; max-width: 640px; aspect-ratio: 1 / 1; border: 0"
></iframe>
```

Hay dos condiciones. El hosting tiene que dejar que otras webs muestren sus páginas en un iframe; si no, verás un recuadro vacío. Y si añades `ar` a esa página, la línea `allow` importa: según la documentación, la RA dentro del navegador necesita [ese permiso y https](https://modelviewer.dev/examples/augmentedreality/index.html).

Si no tienes hosting ni ganas de mantener uno, un visor alojado te da el iframe ya hecho, con las normas y la marca de ese servicio. [Nuestra comparativa de alternativas a Sketchfab](/es/guias/alternativas-sketchfab) te ayuda a elegir.

## ¿Por qué no se ve el modelo 3D?

Empieza por lo que ve el visitante y mira después la consola del navegador, que es donde salen los mensajes de error.

- **Chrome o Edge:** haz clic derecho en la página, elige **Inspeccionar** y abre la pestaña **Consola** (**Console** si el panel sale en inglés).
- **Safari:** activa **Mostrar funciones para desarrolladores web** en **Ajustes > Avanzado** y elige **Desarrollo > Mostrar consola de JavaScript**.
- **Firefox:** pulsa Ctrl+Mayús+K, o Cmd+Opción+K en un Mac.

Recarga la página con la consola abierta. Estropeamos a propósito una página de prueba en Chromium 158 y en el motor de Safari 17.6, un fallo cada vez, y estos son los mensajes, que salen en inglés. No probamos Firefox, así que ahí el texto puede ser otro.

### Ves una imagen fija que nunca gira

La imagen de espera cargó y el GLB no. Es fácil que se te pase, porque la página parece terminada.

| Mensaje en Chromium      | Mensaje en Safari        | Qué ha pasado                                       | Solución                                                                                     |
| ------------------------ | ------------------------ | --------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `blocked by CORS policy` | `Load failed`            | El GLB está en otro dominio sin permiso             | Añade la cabecera o lleva el archivo a tu propio dominio                                     |
| `responded with 404`     | `responded with 404`     | No hay ningún archivo en esa dirección              | Abre la dirección del `src` directamente en el navegador. Revisa la carpeta y las mayúsculas |
| `Unexpected token '<'`   | `Unrecognized token '<'` | La dirección devuelve una página web, no el archivo | Cambia el enlace para compartir por la dirección directa del GLB                             |

Si no hay ningún error, lo más probable es que el modelo haya cargado y solo le falte `camera-controls` en la etiqueta, que es lo que permite arrastrarlo.

### No ves nada

Lo más habitual es que el script no haya arrancado, así que no hay ni visor ni imagen de espera. Si tu etiqueta no lleva `poster`, los fallos de la tabla anterior también dejan un hueco vacío.

| Mensaje en Chromium                           | Mensaje en Safari             | Qué ha pasado                                      | Solución                                                                             |
| --------------------------------------------- | ----------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `Unexpected token 'export'`                   | `Unexpected keyword 'export'` | Falta `type="module"`                              | Copia otra vez el fragmento 1 entero                                                 |
| `Expected a JavaScript-or-Wasm module script` | No lo anotamos                | Tu servidor envía el script como texto sin formato | Usa la dirección de Google del fragmento 1 o sirve el archivo como `text/javascript` |
| Un error que menciona `file`                  | `Load failed`                 | Abriste la página con doble clic                   | Usa el servidor local de la prueba de arriba                                         |

Si no hay ningún mensaje, haz clic derecho en la página, elige **Ver código fuente de la página** (**Mostrar código fuente de la página** en Safari) y busca `model-viewer`. Si no aparece, tu web ha quitado el código.

### Ves un visor diminuto

Falta la parte de `style` del fragmento 1, o tu web la ha quitado. Pon el tamaño en la propia etiqueta: `style="width: 100%; height: auto; aspect-ratio: 1 / 1"`.

### El código desaparece al guardar

Tu usuario o tu plan no admiten scripts.

- **WordPress:** pide a un administrador que guarde el bloque.
- **WordPress.com:** comprueba que las funciones de alojamiento están activas, no solo el plan de pago.
- **En los demás:** si los iframes se quedan y los scripts no, usa la página con iframe.

### Sigue saliendo el modelo antiguo

El navegador guardó una copia del archivo anterior con el mismo nombre. Sube el nuevo como `oak-frame-v2.glb` y cambia el `src`. Es más rápido que pedir a cada visitante que vacíe la caché.

### A ti te funciona, pero a tus visitantes no

El archivo o la página solo se abren con tu sesión iniciada, o alguna dirección empieza por `http://` en lugar de `https://`. Abre en una ventana privada tanto la página como la dirección del GLB.

Una cosa que puedes descartar es el tipo de archivo que tu servidor declara para el GLB. El oficial es [model/gltf-binary](https://www.iana.org/assignments/media-types/model/gltf-binary), pero en nuestra prueba el modelo cargó en los dos motores aunque el servidor enviara otro. Mira antes los mensajes de arriba.

### ¿Cómo te enteras antes que un cliente?

Cuando un GLB falla, la imagen de espera sigue en su sitio y nadie avisa. Este script añade una línea de texto debajo de cada visor cuyo modelo no carga. Usa el [evento de error](https://modelviewer.dev/docs/) del propio visor.

```html Pégalo una vez, después del último modelo de la página
<script>
  document.querySelectorAll('model-viewer').forEach((viewer) => {
    viewer.addEventListener('error', (event) => {
      if (event.detail.type !== 'loadfailure') return;
      const note = document.createElement('p');
      note.textContent = 'La vista en 3D no está disponible en este momento.';
      viewer.after(note);
    });
  });
</script>
```

Para comprobar que funciona, cambia una letra del `src` en una página en borrador. La línea debería salir debajo de la imagen.

## Preguntas frecuentes

### ¿Cómo inserto un visor de modelos 3D en mi web?

Sube el GLB a una dirección pública con https, pega una vez el script de model-viewer y pon su etiqueta donde quieras que salga el modelo. Indica tu archivo en `src` y dale un ancho al visor en la parte de estilo. Pruébalo en un borrador y en una ventana privada antes de publicar.

### ¿Puedo insertar un GLB sin escribir código?

No tienes que escribirlo, pero sí pegarlo. Los dos fragmentos de esta guía están listos para copiar y solo cambias cuatro valores. Si tu creador de webs no admite ningún código, usa un visor alojado que te dé un enlace y lleva a la gente a esa página.

### ¿Necesito un archivo USDZ para el iPhone?

Para mostrar el modelo en la página, no: basta con el GLB. Para la RA en un iPhone, la documentación dice que el visor crea un USDZ a partir de tu GLB al pulsar el botón, y te deja poner el tuyo con `ios-src`. [Qué es un archivo USDZ](/es/guias/archivo-usdz) explica cuándo compensa.

### ¿Pueden los visitantes cambiar el tamaño del modelo en RA?

Sí, por defecto pueden agrandarlo o reducirlo con dos dedos, según la documentación del visor. Añade `ar-scale="fixed"` a la etiqueta para impedirlo y mantener el tamaño guardado en el archivo. Revisa antes ese tamaño, porque un archivo guardado con las unidades equivocadas también se verá mal en la habitación.

### ¿Un modelo 3D hace más lenta mi página?

Añade peso, pero casi la mitad puede esperar si el visor está más abajo. En nuestra prueba, la página necesitó 341 kB para el visor y su imagen de espera, y el modelo, de 308 kB, solo se pidió al acercarnos a él. Comprime el GLB y pon un solo visor por página.
