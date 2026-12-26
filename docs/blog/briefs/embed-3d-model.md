# embed-3d-model

## Intent and goals

- Fecha: 2027-01-07
- Tema: stores
- Título EN: `How to embed a 3D model in your website`
- Descripción EN: `Put a GLB on your own page with one tag: hosting, CORS, poster and lazy loading, plus what WordPress, Wix, Squarespace and Webflow allow.`

| Idioma     | Keyword                               | Volumen/KD | Slug                             |
| ---------- | ------------------------------------- | ---------- | -------------------------------- |
| en         | embed 3d model in website (US)        | 70/0       | `embed-3d-model-in-website`      |
| es         | insertar modelo 3d en web             | sin dato   | `insertar-modelo-3d-en-web`      |
| de         | 3d modell in website einbinden (DE)   | 0/sin dato | `3d-modell-in-website-einbinden` |
| fr         | intégrer un modèle 3d sur un site web | sin dato   | `integrer-modele-3d-site-web`    |
| it         | inserire modello 3d in un sito web    | sin dato   | `inserire-modello-3d-sito-web`   |
| pt (pt-PT) | incorporar modelo 3d no site          | sin dato   | `incorporar-modelo-3d-no-site`   |

Secundarias: how do i embed a 3d model viewer on my website? (US 600/0), wordpress 3d model viewer (US 150/5), 3d viewer for website (US 40/sin dato), 3d viewer website (DE 30/sin dato).

**Intención.** Hacer. El lector tiene ya un archivo y una web, y quiere el código exacto que se pega y dónde. No busca una lista de visores.

**Respuesta corta que debe dar la guía.** Sube el GLB a un sitio público con HTTPS, carga el script `model-viewer` y pon la etiqueta con `src`, `poster`, `alt` y `camera-controls`. Si el archivo está en otro dominio, ese dominio tiene que permitirlo con CORS. En Wix, Squarespace, Webflow y WordPress cambia el plan que deja pegar código y dónde se aloja el archivo.

| Objetivo del lector                                | Cómo lo mide                                                                                            |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Ver el modelo girar en su propia página            | El evento `load` llega, la consola no tiene errores y se puede girar con ratón y dedo                   |
| No frenar la página                                | En la pestaña Network, el GLB no se pide hasta acercarse a él. Suma los kB de script, póster y modelo   |
| Saber antes de empezar si su plataforma lo permite | Marca tres casillas: puedo ejecutar JavaScript, puedo subir un GLB y conozco la URL directa del archivo |

## Methods

### A. La etiqueta exacta

Probada hoy en local con la versión 4.4.0. En producción, cambiar las rutas.

```html
<script type="module"
  src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js"></script>

<style>
  model-viewer { width: 100%; max-width: 640px; aspect-ratio: 1 / 1; height: auto; }
</style>

<model-viewer
  src="/models/vase.glb"
  poster="/models/vase-poster.webp"
  alt="Whitewashed clay vase with raised rings"
  camera-controls
  touch-action="pan-y"
  loading="lazy"
  ar
></model-viewer>
```

| Pieza                  | Para qué                                                     | Si falta                                      |
| ---------------------- | ------------------------------------------------------------ | --------------------------------------------- |
| `type="module"`        | El archivo es un módulo                                      | El script no arranca y la página queda vacía  |
| Versión fija en la URL | Mañana carga lo mismo que hoy                                | Un cambio de versión llega sin avisar         |
| Tamaño en CSS          | Reserva el hueco                                             | El visor sale a 300 × 150 px                  |
| `poster`               | Imagen mientras carga y si el modelo falla                   | Hueco blanco                                  |
| `alt`                  | Descripción para lector de pantalla                          | El modelo no se describe                      |
| `camera-controls`      | Girar y ampliar                                              | Se ve quieto                                  |
| `touch-action="pan-y"` | El dedo en vertical mueve la página. Es el valor por defecto | Con `none`, el visor atrapa el desplazamiento |
| `loading="lazy"`       | Pide el GLB cerca de la pantalla. `auto` hace lo mismo       | Con `eager` se descarga siempre               |
| `ar`                   | Botón de AR en móviles compatibles                           | Solo 3D en pantalla                           |

Opcionales: `ios-src="/models/vase.usdz"` si ya tienes un USDZ propio (sin él, se genera al pulsar en iPhone); `ar-scale="fixed"` para que el comprador no cambie el tamaño en AR; `reveal="manual"` para cargar solo al pulsar un botón.

Script propio o CDN: la documentación llama a alojarlo en tu servidor la opción más segura si controlas el hosting, y recomienda la CDN de Google para sitios pequeños.

### B. Alojar el archivo

1. Usa GLB, un solo archivo con las texturas dentro. Nombre sin espacios ni acentos: `vase-v2.glb`.
2. Ábrelo antes en un visor y comprueba tamaño y texturas. Si pesa de más, primero comprimir (guía `compress-glb`).
3. Súbelo a una URL directa con HTTPS. Al abrirla en una ventana privada debe descargar el archivo, no enseñar una página de vista previa.
4. Tipo de contenido: `model/gltf-binary`. Es el registrado en IANA. En nuestra prueba, el visor también cargó con otros tipos: corrígelo por orden y por otros programas, pero no busques ahí la causa de una página en blanco.
5. Otro dominio: el servidor del modelo debe responder `Access-Control-Allow-Origin` con tu dominio o `*`. Mismo dominio: no hace falta.
6. Caché: `Cache-Control: public, max-age=31536000, immutable` solo si cambias el nombre en cada versión. Con nombre fijo, una caché corta.
7. Comprobar cabeceras:
   `curl -sI -H "Origin: https://www.example.com" https://cdn.example.com/models/vase-v2.glb`
   Mirar cuatro líneas: `200`, `content-type`, `access-control-allow-origin` y `cache-control`.

### C. Póster y carga

1. Haz el póster con el mismo encuadre que el modelo, el mismo fondo y la misma proporción. Así no hay salto.
2. WebP, dos veces el ancho en pantalla como máximo. El póster se descarga siempre, también si el visor está lejos.
3. Visor principal en lo alto de la página: `loading="lazy"` basta, porque ya está visible. Más de uno: todos en `lazy`.
4. Páginas con muchos productos: foto en la lista y visor solo en la ficha.
5. Draco solo si ahorra más de lo que cuesta: el decodificador pasa de 100 KB, según la documentación.

### D. Por plataforma (24-dic-2026)

| Plataforma       | ¿Deja pegar el código?                                                                                                                        | ¿Dónde va el GLB?                                                                                                    | Aviso                                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| WordPress propio | Sí, bloque `Custom HTML`. El usuario necesita `unfiltered_html`; si no, WordPress quita `<script>` e `<iframe>` al guardar                    | GLB no está en la lista de tipos de WordPress. Se añade con el filtro `upload_mimes` o un plugin, o se sube por SFTP | Con un hosting que detecte el GLB como `application/octet-stream`, el filtro solo no basta (leído en el código, no ejecutado) |
| WordPress.com    | Plan de pago con "hosting features" activadas, que exige instalar al menos un plugin                                                          | No figura entre los tipos aceptados. Plugin de tipos MIME                                                            | Con plan gratis, `script` e `iframe` se eliminan                                                                              |
| Wix              | Sí, elemento HTML: un iframe aislado del resto de la página, solo HTTPS. El `Custom Element` pide plan Premium, dominio propio y sin anuncios | Media Manager: `.glb` y `.gltf` hasta 25 MB                                                                          | El iframe no se adapta solo: revisar el tamaño en móvil                                                                       |
| Squarespace      | Bloque `Code` en modo HTML. JavaScript e iframe piden Core, Plus o Advanced. 400 KB por bloque                                                | Archivo por el editor de enlaces, hasta 20 MB. La ayuda dice "most file types", no nombra GLB                        | Con la sesión abierta el código a veces no se ve: mirar en ventana privada                                                    |
| Webflow          | Código propio en los planes de pago; Starter no lo incluye                                                                                    | Assets admite imágenes, documentos y Lottie. GLB no está en la lista: alojar fuera y activar CORS                    | No renombrar a `.txt` para colarlo                                                                                            |

Orden de trabajo en todas: probar en un borrador, publicar en una página oculta, abrir en ventana privada y después en un móvil real.

### E. Etiqueta propia, iframe o servicio

| Opción                                           | Coste                                                                                                                                                        | Ventaja                                | Falla cuando                                                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------------------------------------------------------------------- |
| `model-viewer` y archivo propio                  | Hosting                                                                                                                                                      | Sin marca ajena, tú controlas la carga | La plataforma no deja ejecutar scripts                              |
| Página propia con el visor, insertada por iframe | Una página más                                                                                                                                               | Funciona donde solo se admite iframe   | AR: con WebXR el iframe necesita permiso `xr-spatial-tracking`      |
| Servicio con visor, como Sketchfab               | Basic gratis, 10 subidas al mes y 100 MB por modelo; Pro 15 USD al mes y Premium 79 USD por usuario al mes, en pago anual (sketchfab.com/plans, 24-dic-2026) | Sube y copia el código                 | Necesitas quitar su marca: según su web, es de Premium o Enterprise |
| Three.js a medida                                | Desarrollo y mantenimiento                                                                                                                                   | Configuradores                         | Solo quieres enseñar un producto                                    |

## Errors

| Síntoma                                                              | Causa                                                         | Arreglo                                                                          |
| -------------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Solo se ve la foto y nunca gira. Consola: "blocked by CORS policy"   | El GLB está en otro dominio sin `Access-Control-Allow-Origin` | Añadir la cabecera en el servidor del modelo o mover el archivo al mismo dominio |
| Solo se ve la foto. Consola: `404`                                   | Ruta relativa, mayúsculas o nombre distinto                   | Abrir la URL del `src` sola en el navegador                                      |
| Página vacía. Consola: `Unexpected token 'export'`                   | Falta `type="module"`                                         | Añadirlo a la etiqueta `script`                                                  |
| Página vacía. Consola: "Expected a JavaScript-or-Wasm module script" | El servidor manda el `.js` como `text/plain`                  | Servirlo como `text/javascript` o usar la CDN                                    |
| El visor sale diminuto                                               | No hay tamaño en CSS                                          | `width: 100%` y `aspect-ratio`                                                   |
| El código desaparece al guardar                                      | El plan o el usuario no admiten `script`                      | Revisar plan y permisos, o usar iframe si está permitido                         |
| WordPress no deja subir el archivo                                   | GLB no está entre los tipos admitidos                         | Filtro `upload_mimes`, plugin o SFTP                                             |
| Funciona en el editor, pero no en la web publicada                   | URL con `http://`, o archivo solo accesible con tu sesión     | HTTPS y prueba en ventana privada                                                |
| La página pesa mucho aunque nadie toca el 3D                         | `loading="eager"` o varios visores a la vez                   | `lazy`, y un visor por página                                                    |
| Sigue saliendo el modelo viejo                                       | Caché larga con el mismo nombre                               | Subir como `-v3.glb` y cambiar el `src`                                          |

## First-hand data

**Página local, hecha hoy**

- Archivo: `apps/web/public/showcase/clay-vase.glb` (308.468 bytes, 14.590 triángulos, 1 textura), copiado a una carpeta de prueba. Póster: `clay-vase.jpg`, 51.595 bytes. `@google/model-viewer` 4.4.0, misma versión que `apps/web/package.json`.
- Servidor propio de Python en `127.0.0.1:4601`, y un segundo en `:4602` para simular otro dominio. HTML y JS con gzip; GLB sin comprimir; `Cache-Control: no-store`. Navegador del panel de Claude, Chromium 156, macOS.

| Recurso                     | Sin comprimir | Transferido (cuerpo) |
| --------------------------- | ------------- | -------------------- |
| `model-viewer.min.js` 4.4.0 | 1.069.272     | 289.245 (gzip)       |
| `clay-vase.glb`             | 308.468       | 308.468              |
| Póster JPG                  | 51.595        | 51.595               |
| **Total sin el HTML**       | 1.429.335     | **649.308**          |

- El script pesa casi tanto como el modelo. Se paga una vez y luego sale de la caché.
- Mismo script en CDN: Google 291.810 bytes con gzip, sin brotli aunque se pida, `max-age=31536000`. jsDelivr 235.383 con brotli y 291.850 con gzip.
- GLB comprimido con `gzip -9`: 261.144 bytes, un 15 % menos. Merece la pena si el servidor lo hace solo.
- El modelo se dibujó sin pedir nada más a la red: ni decodificadores ni imagen de entorno.

**Carga diferida.** Con el visor 6.000 px más abajo, al abrir se pidieron el script y el póster, 340.840 bytes. El GLB solo se pidió al llegar a él.

**Qué pasa si algo está mal** (una carga por caso)

| Caso                                                       | Resultado                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| GLB como `application/octet-stream`                        | Carga bien                                                    |
| GLB como `text/plain`                                      | Carga bien                                                    |
| GLB como `text/html` con `X-Content-Type-Options: nosniff` | Carga bien                                                    |
| GLB en otro origen con `Access-Control-Allow-Origin: *`    | Carga bien                                                    |
| GLB en otro origen sin esa cabecera                        | No carga. Evento `error`, tipo `loadfailure`. Queda el póster |
| GLB que no existe                                          | Igual: `loadfailure` y póster. Consola: 404                   |
| Script `.js` como `text/plain`                             | No arranca nada: ni visor ni póster                           |
| Script sin `type="module"`                                 | No arranca nada: `Unexpected token 'export'`                  |
| Sin CSS de tamaño                                          | 300 × 150 px                                                  |

Mensaje exacto sin CORS: `Access to fetch at 'http://127.0.0.1:4602/clay-vase.glb' from origin 'http://127.0.0.1:4601' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`

Lo que enseña: el tipo MIME del modelo, que muchas guías señalan primero, no rompió el visor en Chromium. El del script sí. Y un fallo de CORS es silencioso: el visitante ve una foto y nadie se entera. Recomendar escuchar el evento `error`.

Nota de método: la primera pasada dio "no cargado" en casi todos los casos porque el panel no dibujaba la página en segundo plano. Se repitió forzando el dibujo antes de leer. La tabla es de la segunda pasada.

Guardado en `docs/blog/drafts/evidence/embed-3d-model/`: `server.py` y las páginas `index.html`, `nocors.html` y `lazy.html`. El modelo, el póster y el script se copian al lado para repetirlo.

**Repetición en dos navegadores (26-dic-2026).** Mismo servidor y mismo jarrón. Chromium 158 y el motor de Safari 17.6 en macOS (WKWebView). Los once casos dan el mismo resultado en los dos; Firefox no se ha probado.

| Caso                                                                  | Chromium 158                                  | Safari 17.6                             | Lo que ve el visitante |
| --------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------- | ---------------------- |
| Etiqueta correcta                                                     | Carga                                         | Carga                                   | El modelo              |
| GLB como `application/octet-stream`                                   | Carga                                         | Carga                                   | El modelo              |
| GLB como `text/html` con `nosniff`                                    | Carga                                         | Carga                                   | El modelo              |
| Otro dominio con CORS                                                 | Carga                                         | Carga                                   | El modelo              |
| Otro dominio sin CORS                                                 | `loadfailure`; "blocked by CORS policy"       | `loadfailure`; "Load failed"            | El póster quieto       |
| Nombre con otras mayúsculas (404)                                     | `loadfailure`; "responded with 404"           | igual                                   | El póster quieto       |
| La URL devuelve una página web, no el archivo (enlace de "compartir") | `loadfailure`; "Unexpected token '<'"         | `loadfailure`; "Unrecognized token '<'" | El póster quieto       |
| Script servido como `text/plain`                                      | "Expected a JavaScript-or-Wasm module script" | No arranca                              | Nada, hueco de 0 px    |
| Script sin `type="module"`                                            | "Unexpected token 'export'"                   | "Unexpected keyword 'export'"           | Nada                   |
| Sin tamaño en CSS                                                     | 300 × 150 px                                  | 300 × 150 px                            | Visor diminuto         |
| Página abierta con doble clic (`file://`), script y GLB al lado       | "blocked by CORS policy", origen `null`       | No arranca                              | Nada                   |

Lo nuevo frente a la primera pasada: el enlace de compartir que devuelve una página, y el doble clic sobre el archivo HTML. Son los dos tropiezos de quien prueba por primera vez.

**El código de la guía, tal como está escrito (26-dic-2026).** Extraído del texto y ejecutado en el motor de Safari 17.6 y en Chromium 158, con el marco de roble: la página `test.html` carga desde el servidor local; las dos piezas juntas cargan; la página dentro del iframe carga; el aviso de error añade su línea cuando falta el GLB. Con doble clic sobre `test.html`, el visor arranca y el modelo no llega (`Load failed` en Safari): hueco vacío. Los pasos de Windows no se han ejecutado.

**PENDIENTE antes de redactar**

- PENDIENTE: repetir la tabla de fallos en Firefox.
- PENDIENTE: iPhone y Android reales, con HTTPS, para el botón de AR.
- PENDIENTE: una página de prueba en cada plataforma. Hace falta una cuenta en Wix, Squarespace, Webflow y WordPress, con el plan que admite código. Anotar si la URL del GLB subido a Wix y a Squarespace trae CORS: la documentación leída no lo dice.
- PENDIENTE: subir un GLB a un WordPress local con `upload_mimes`. Aquí no hay PHP ni Docker.
- PENDIENTE: límite de caracteres del elemento `Code Embed` de Webflow. Su centro de ayuda no se pudo abrir.

## Sources

Todas leídas el 24-dic-2026.

- https://modelviewer.dev/docs/index.html : «Only glTF/GLB models are supported»; `auto` equivale a `lazy`; `poster`, `touch-action` por defecto `pan-y`; sin `ios-src` se genera el USDZ al pulsar.
- https://modelviewer.dev/docs/faq.html : por qué falla CORS y cómo configurarlo en S3; alojar el script uno mismo es «the safest option»; recomienda la CDN de Google y fijar versión.
- https://modelviewer.dev/examples/loading/index.html : póster con modelo no válido; el decodificador de Draco ocupa «more than 100KB».
- https://modelviewer.dev/examples/augmentedreality/index.html : WebXR exige HTTPS y, en un iframe, la política `xr-spatial-tracking`; uso de `ar-scale="fixed"`.
- https://registry.npmjs.org/@google%2Fmodel-viewer : última versión 4.4.0, publicada el 9-oct-2026; licencia Apache-2.0. Hay una 2.0.0-rc3 en la etiqueta `canary`: no usarla.
- https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js : 1.069.272 bytes; caché de un año.
- https://www.iana.org/assignments/media-types/model/gltf-binary : tipo registrado el 6-nov-2017.
- https://wordpress.org/documentation/article/custom-html/ : desde WordPress 7.0, paneles de HTML, CSS y JavaScript; sin `unfiltered_html` se eliminan `<script>` e `<iframe>`.
- https://developer.wordpress.org/reference/hooks/upload_mimes/ : filtro de tipos y extensiones admitidos.
- https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php : ningún tipo `model/` ni extensión `glb` en la lista; comprobación del tipo real en `wp_check_filetype_and_ext`.
- https://wordpress.com/support/wordpress-editor/blocks/custom-html-block/ : `script` e `iframe` piden plan de pago con hosting activado; «A paid plan alone is not enough».
- https://wordpress.com/support/accepted-filetypes/ : lista de tipos, sin GLB; otras extensiones, con plugin.
- https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget : solo HTTPS; los elementos son iframes y no se adaptan solos.
- https://support.wix.com/en/article/wix-editor-adding-a-custom-element-to-your-site : Premium, dominio conectado y sin anuncios.
- https://dev.wix.com/docs/develop-websites/articles/wix-editor-elements/other-elements/html-i-frame-element/working-with-the-html-iframe-element : entorno aislado, sin acceso al resto de la página.
- https://support.wix.com/en/article/wix-media-supported-media-file-types-and-file-sizes : 3D: `.gltf`, `.glb`, 25 MB.
- https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks : 400 KB; JavaScript e iframe en Core, Plus o Advanced; elegir HTML en `Mode`.
- https://support.squarespace.com/hc/en-us/articles/205813928-Upload-rename-and-delete-files-on-your-site : «Each file needs to be 20 MB or smaller».
- https://webflow.com/pricing : `Custom code` no está en Starter y sí en los planes de pago.
- https://developers.webflow.com/data/docs/working-with-assets : imágenes hasta 4 MB, documentos hasta 10 MB y Lottie; sin GLB.
- https://sketchfab.com/plans : precios, subidas y tamaño por plan.
- https://sketchfab.com/blogs/enterprise/news/getting-started-with-sketchfab : quitar la marca pide Premium o Enterprise (artículo de 2019).

No se pudo abrir: `help.webflow.com` (403). Lo de Webflow sale de su página de precios y de su documentación para desarrolladores.

## SERP gaps

Búsqueda "embed 3d model in website" (US).

| Resultado                    | Abierto                           | Cubre                                                                          | Le falta                                                                                     |
| ---------------------------- | --------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| modelviewer.dev              | Sí                                | La referencia completa                                                         | Plataformas, dónde alojar y qué mirar cuando falla                                           |
| Reddit, r/augmentedreality   | No: el sitio no permite el acceso | No se opina                                                                    |                                                                                              |
| sirv.com (26-nov-2026)       | Sí                                | Su script, opciones, AR, y una comparación breve con `model-viewer` y Three.js | Es la ayuda de su servicio: no explica otro hosting ni constructores de webs                 |
| forum.squarespace.com        | No: 403                           | No se opina                                                                    |                                                                                              |
| autodesk.com (clase de 2014) | No: 403                           | No se opina                                                                    |                                                                                              |
| forum.readymag.com           | Sí                                | Una duda real: visor pegado con rutas a archivos locales y versión 3.5.0       | Una respuesta que explique dónde subir el archivo. Terminan usando una secuencia de imágenes |
| sketchfab.com (2019)         | Sí                                | Subir, copiar el iframe y opciones de su visor                                 | Archivo propio, y datos recientes                                                            |
| vivid3d.ai                   | Sí                                | Tres métodos: servicio, `model-viewer` y JavaScript                            | Etiqueta sin `script`, sin CORS, sin límites de plataforma y sin medidas                     |

**Hueco que cubre esta guía.** Peso real transferido, qué falla de verdad y con qué mensaje, y una tabla de plataformas con plan, límite de archivo y fuente con fecha.

## Creatives

1. **Hero** · `/blog/illustrations/embed-3d-model/hero.webp`, 1280×720. Objeto: marco de fotos de roble, de pie y vacío. Fuente: por generar.
   Prompt: `Dark, technical 3D render, 16:9, 1280x720. One empty standing picture frame in oak with a simple back strut, centred, three-quarter angle, split vertically in two: the left half in natural oak with visible grain, the right half in matte grey clay with a fine white wireframe mesh along the mouldings and strut. The opening is empty and shows the dark background through it. White rim light from behind, charcoal-to-black radial gradient background, dark glossy floor with a soft contact shadow. The only accent colour is the warm oak. No text, no UI, no numbers, no logos, no measurements, no people.`
   Pie: "Illustration, not an easyrender result: an empty oak frame, half finished wood and half 3D mesh."
2. **Captura real**: consola con el error de CORS y, al lado, la página que solo enseña el póster. Fuente: `nocors.html` de la prueba, a capturar a 1600 px con un modelo distinto del jarrón.
3. **Captura real**: pestaña Network antes y después de bajar hasta el visor, con el GLB que aparece en la segunda. Fuente: `lazy.html` de la prueba.
4. **Diagrama** `diagram:embed-request-order`, React en gris: página, script, póster y GLB, y en qué momento se pide cada uno. No reutilizar `hosted-vs-self-hosted`, que ya usa la guía de Sketchfab.
5. **Visor en vivo** con el código de la guía al lado. Modelo: uno nuevo, no usado en otra guía. Los seis del escaparate ya están publicados. PENDIENTE: elegir un GLB o fabricar uno sencillo en Blender (coordinar con `stool_v2.glb`, reservado para `chatgpt-3d-model`).
6. **Capturas reales** (PENDIENTE, cuentas): el bloque de código de Wix, Squarespace, Webflow y WordPress con la etiqueta pegada. Interfaz en inglés y sin datos de la cuenta.

## Outline and FAQ

1. **What do you need before you start?** Tres casillas: GLB, URL directa y plan que admita código.
2. **What code do you paste?** Bloque A y tabla de atributos.
3. **Where should the GLB file live?** Alojamiento, CORS, tipo y caché, con el `curl`.
4. **How do you keep the page fast?** Póster, `lazy` y los pesos medidos.
5. **How do you add it in WordPress, Wix, Squarespace or Webflow?** Tabla D y orden de prueba.
6. **Should you use a hosted viewer instead?** Tabla E.
7. **Why does the model not show?** Tabla de errores, empezando por la consola.

FAQ:

- How do I embed a 3D model viewer on my website?
- Can I embed a GLB without writing code?
- Do I need a USDZ file for iPhone?
- Why do I see the picture but not the 3D model?
- Does a 3D model slow down my page?

Reglas para la redacción:

- El texto es genérico: el `model-viewer` del lector o la media de su plataforma. Ninguna frase nombra a Easy Render junto a "embed".
- Mención del producto solo al hablar de de dónde sale el GLB si solo hay una foto: vista previa gratis, cuenta gratis y sin tarjeta.
- El tamaño real se explica como función: si el archivo lleva su tamaño, `ar-scale="fixed"` lo mantiene.

**Enlaces**

- Desde esta guía: `compress-glb` (en "How do you keep the page fast"), `sketchfab` (en "Should you use a hosted viewer instead"), `woocommerce-3d-models` (en la fila de WordPress), `usdz-file` (en la FAQ del iPhone). Página de producto: `/ecommerce`. Herramienta gratis `/3d-viewer` para revisar el archivo, solo en las versiones en y es.
- Hacia esta guía: puestos el 26-dic-2026, ver la sección SEO.

## SEO

26-dic-2026. Buscado con una herramienta que solo da resultados de EE. UU. y sin posiciones. Para es, de, fr, it y pt es una aproximación, y no hay volúmenes con los que comparar.

**Slugs y H1 confirmados**

| Idioma | Keyword                               | Slug                             | H1                                             |
| ------ | ------------------------------------- | -------------------------------- | ---------------------------------------------- |
| en     | embed 3d model in website             | `embed-3d-model-in-website`      | How to embed a 3D model in your website        |
| es     | insertar modelo 3d en web             | `insertar-modelo-3d-en-web`      | Cómo insertar un modelo 3D en tu página web    |
| de     | 3d modell in website einbinden        | `3d-modell-in-website-einbinden` | 3D-Modell in deine Website einbinden           |
| fr     | intégrer un modèle 3d sur un site web | `integrer-modele-3d-site-web`    | Comment intégrer un modèle 3D sur ton site web |
| it     | inserire modello 3d in un sito web    | `inserire-modello-3d-sito-web`   | Come inserire un modello 3D nel tuo sito web   |
| pt-PT  | incorporar modelo 3d no site          | `incorporar-modelo-3d-no-site`   | Como incorporar um modelo 3D no teu site       |

**Qué sale en los resultados**

- "embed 3d model in website" y "how do i embed a 3d model viewer on my website": el artículo de web.dev sobre `model-viewer`, el codelab de Google y las páginas de Sketchfab para insertar. La guía encaja, y la primera pregunta de la FAQ contesta la segunda búsqueda.
- "wordpress 3d model viewer": casi todo son fichas de plugins. Quien busca eso quiere un plugin, así que para esta guía es secundaria.
- "3d viewer for website": mezcla de widgets, servicios y visores online. Secundaria.
- es, de, fr, it y pt: dominan las traducciones de web.dev y del codelab de Google.

**Reparto de búsquedas**

| Página                  | Se queda con                                                                   |
| ----------------------- | ------------------------------------------------------------------------------ |
| `embed-3d-model`        | insertar un GLB propio en una web o en un constructor de webs, y por qué falla |
| `sketchfab`             | alternativas a Sketchfab: elegir un servicio que aloja el modelo               |
| `woocommerce-3d-models` | visor 3D de producto en WooCommerce                                            |
| `shopify-3d-models`     | modelos 3D en productos de Shopify                                             |
| `compress-glb`          | bajar el peso de un GLB                                                        |
| `/3d-viewer`            | abrir y revisar un archivo 3D online, sin publicarlo                           |

**Enlaces hacia esta guía**, puestos en los seis idiomas el 26-dic-2026:

- `sketchfab`, sección "How do you publish a GLB on your own page?", después de los cinco pasos.
- `compress-glb`, sección "What should you check before publishing?", después de abrir el archivo en la página real.
- `glb-file`, sección "What is a GLB file used for?", donde habla de una web propia. Sustituye a `woocommerce-3d-models`: esta guía manda a los lectores de WooCommerce a la suya, y `glb-file` ya hablaba del código que se pega.

## Depth gate

26-dic-2026, revisor independiente (Opus 5.6). Ronda 1: ocho puntos bloqueantes, con la indicación de que cuenta como **PASS** si entran con su texto. Los ocho están aplicados.

- B1 subir el GLB antes de pegar el código, y cómo. B2 dirección completa en `src` y `poster`.
- B3 `curl.exe` en Windows y el mismo dominio, con `www`, en la prueba y en el mensaje al hosting.
- B4 panel HTML de WordPress 7. B5 menú de Wix y cómo copiar la dirección del archivo. B6 modo seguro de Squarespace y elemento `Code Embed` de Webflow.
- B7 lo que espera es casi la mitad, y solo si el visor está más abajo. B8 "motor de Safari", no la aplicación.
- Opcionales aplicados: plugin de WordPress como alternativa sin probar, y el nombre del menú en Safari.

Sin comprobar: cuentas en las cinco plataformas, AR en un móvil, Windows y Firefox. La guía lo dice.

## Revisión nativa (fase 6b)

26-dic-2026, un subagente independiente por idioma que no había escrito el texto, con Opus 5.6 (`claude-opus-5-6`).

| Idioma | Slug                             | Veredicto                                       | Sin confirmar                          |
| ------ | -------------------------------- | ----------------------------------------------- | -------------------------------------- |
| es     | `insertar-modelo-3d-en-web`      | PASS, tras poner el comando `curl` en una línea | Etiquetas de Edge                      |
| de     | `3d-modell-in-website-einbinden` | PASS                                            | Etiquetas de Edge, Firefox y Webflow   |
| fr     | `integrer-modele-3d-site-web`    | PASS                                            | Botón de WordPress 7 en hosting propio |
| it     | `inserire-modello-3d-sito-web`   | PASS                                            | Etiquetas de Edge                      |
| pt     | `incorporar-modelo-3d-no-site`   | PASS                                            | Etiquetas de Edge                      |

El revisor español encontró que el comando partido con `\` no funciona en PowerShell: está en una sola línea en los seis idiomas. En de, fr, it y pt la página de producto es la de precios, porque `/ecommerce` y `/3d-viewer` no están publicadas ahí.
