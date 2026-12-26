---

group: "furniture-store-seo"
topic: stores
title: "SEO para tiendas de muebles: por dónde empezar"
description: "SEO para tiendas de muebles que puedes hacer tú: categorías, filtros, acabados, fotos, datos de producto y búsqueda local, con fuentes de Google."
date: 2027-01-19
updated: 2027-01-19
author: Jorge Rodríguez
authorType: person
keyword: "seo para tiendas de muebles"
cta: "Elige el mueble cuya forma más cuesta explicar con fotos, sube una imagen y revisa gratis sus nueve vistas antes de generar el modelo 3D."
---

El SEO para tiendas de muebles, el trabajo de que te encuentren en Google, empieza por tres decisiones: qué categorías merecen una página, qué pasa con los filtros y qué dirección web (URL) tiene cada acabado. Después van las fotos y los datos de producto. Si vendes sobre todo en tu tienda física, empieza por la [búsqueda local](#como-hacer-seo-local-para-una-tienda-de-muebles).

![Ilustración de un armario con puertas acanaladas, una mitad en nogal y la otra en arcilla gris bajo una malla blanca](/blog/illustrations/furniture-store-seo/hero.webp "Ilustración, no un resultado de Easy Render: un armario de nogal, mitad acabado y mitad malla 3D.")

Casi todo lo puedes hacer tú, y avisamos de lo que necesita un desarrollador. Esta guía trata de cómo llega el comprador a la ficha. Lo que tiene que encontrar en ella, de las medidas a la entrega, está en nuestra guía sobre la [ficha de producto de muebles](/es/guias/ficha-de-producto-muebles).

## ¿Qué conviene hacer primero?

Empieza mirando, sin cambiar nada. En una tarde sabrás cuáles de los problemas de esta guía tienes, y en una semana puedes resolver los primeros.

**Una tarde, por tu cuenta:**

1. Abre [Google Search Console](https://support.google.com/webmasters/answer/9008080?hl=es), la herramienta gratuita de Google que muestra cómo le va a tu tienda en el buscador, y sigue los pasos para verificar que la web es tuya. Si te pide una etiqueta o un archivo que no sabes añadir, manda esa pantalla a quien lleve tu web. Una cuenta nueva tarda unos días en mostrar datos.
2. Busca en Google `site:yourshop.com`, cambiando `yourshop.com` por la dirección de tu tienda. Si salen páginas con un `?` y una lista de filtros, ve primero a [la sección de filtros](#que-hacer-con-los-filtros).
3. Abre un producto, cambia el acabado y mira la barra de direcciones. Apunta si la dirección cambia o no.
4. Haz una lista de tus categorías y clasifica cada una con la tabla de la sección siguiente. Si Search Console aún no tiene datos, usa los otros dos sitios que indicamos allí y vuelve a Search Console la semana que viene.
5. Reescribe los títulos de tus diez productos más vendidos.
6. Si tienes tienda física, revisa la dirección, el horario y la categoría en tu Perfil de Empresa en Google, la ficha gratuita que sale en Maps.

**Una semana, con ayuda donde se indica:**

| Día | Qué haces                                                                                                                                                                  | Quién puede hacerlo                                              |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 1   | Crear o unir categorías y enlazarlas en el menú                                                                                                                            | Tú, en el panel de la tienda                                     |
| 2   | Cerrar los filtros a Google y probar el resultado. Si ya hay páginas de filtros en Google, pide hoy el `noindex`, que las saca de los resultados, y ciérralos más adelante | Un desarrollador, o tú si tu plataforma tiene un ajuste para eso |
| 3   | Dar a cada acabado su dirección y revisar la canonical, la que Google debe tratar como principal                                                                           | Tú lo revisas. Un desarrollador cambia la plantilla              |
| 4   | Cambiar el nombre de las fotos principales y escribir su descripción                                                                                                       | Tú                                                               |
| 5   | Añadir o corregir los datos de producto y probarlos                                                                                                                        | Tú, si los escribe el tema o un plugin. Si no, un desarrollador  |
| 6   | Rellenar la lista de productos para Google Shopping, en Merchant Center                                                                                                    | Tú, con un archivo exportado de tu tienda                        |
| 7   | Escribir la página de tu tienda física y contestar reseñas                                                                                                                 | Tú                                                               |

Si contratas a alguien para esa semana, pídele que compruebe cuatro cosas:

- Las direcciones de los filtros están cerradas a Google.
- Cada acabado tiene su propia dirección.
- La canonical coincide con los menús y con el sitemap, la lista de páginas que lee Google.
- El precio y el stock están en los datos de producto.

El orden y los días son criterio nuestro, para una tienda con cien o doscientos productos. Si tienes treinta y ningún filtro, sáltate el día 2.

## ¿Qué categorías necesita una tienda de muebles?

Una por cada tipo de mueble, una por cada estancia y unas pocas combinaciones que la gente busque de verdad. Todo lo demás es un filtro.

Quien busca un mueble lo describe de cuatro formas: por tipo (cómoda), por estancia (dormitorio), por material (nogal) y por medida (menos de 60 cm de ancho). La tabla decide qué mezclas merecen una página. Las reglas son nuestras, no de Google.

| Página                                              | ¿Debe existir?                                | Prueba que tiene que pasar                                                              |
| --------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------- |
| Tipo: «cómodas»                                     | Sí, siempre                                   | Vendes más de dos o tres                                                                |
| Estancia: «muebles de dormitorio»                   | Sí                                            | Reúne varios tipos y los enlaza. No repite sus textos                                   |
| Tipo y material: «cómodas de nogal»                 | Solo si pasa las dos pruebas                  | La gente lo busca y tienes al menos cinco piezas que enseñar                            |
| Tipo y medida: «cómodas de menos de 60 cm de ancho» | Pocas veces, si es algo que te piden a menudo | Las mismas dos pruebas                                                                  |
| Tipo y color y precio y orden                       | No                                            | Es un filtro. Déjalo para quien ya está en la tienda                                    |
| Una categoría que se ha quedado vacía               | De momento, no                                | Ocúltala en Google con `noindex` hasta que vuelva el stock, o quítala si no va a volver |

La última fila sigue [los consejos de Google para tiendas](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites?hl=es). `noindex` es una etiqueta que le pide a Google que deje una página fuera de sus resultados. Búscala en los ajustes de la categoría o pídesela a tu desarrollador.

**Cómo saber si la gente lo busca.** Mira en tres sitios: la pestaña **Consultas** del informe Rendimiento de Search Console, las sugerencias que muestra Google mientras escribes y lo que te preguntan los clientes en la tienda. Si no aparece en ninguno de los tres, no crees la página.

**Qué escribir en ella.** Un nombre que la gente use, dos o tres frases que solo podrías escribir tú (anchos que tienes, maderas, plazo de entrega) y enlaces a las piezas. Si puedes cambiar «nogal» por «roble» y el texto sigue valiendo, no está terminado.

No vayas más allá ni hagas una página para cada búsqueda posible. Las políticas de spam de Google consideran un abuso [crear muchas páginas con el fin principal de manipular el posicionamiento](https://developers.google.com/search/docs/essentials/spam-policies?hl=es), da igual cómo estén escritas.

### Enlaza las páginas que quieres que encuentren

Para saber [qué páginas importan más](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure?hl=es) en una tienda, Google mira los enlaces entre ellas, no las carpetas de la dirección. Con tres costumbres lo tienes cubierto:

- Del menú a las categorías, de las categorías a las subcategorías y de ahí a todos los productos. Google, por lo general, no escribe nada en el buscador de tu tienda.
- Enlaza tus mejores piezas desde la portada y desde tus artículos.
- Hazle una pregunta a tu desarrollador: ¿son enlaces de verdad (`<a href>`) o botones que solo funcionan con un script? Google sigue los primeros.

![Mapa de una tienda con portada, tipo, tipo y material y producto abiertos a Google, y los filtros tras una barrera](diagram:furniture-url-map "Diagrama: las páginas a las que Google debe llegar, los filtros que se puede saltar y la dirección principal a la que apuntan los dos acabados.")

## ¿Qué hacer con los filtros?

Déjalos para tus clientes y evita que Google los visite. Cada filtro puede añadir un trozo a la dirección, como `?filter_color=green`, y ese trozo se llama parámetro. Cada combinación es una dirección nueva.

Las direcciones de ejemplo de esta guía están en inglés, igual que el código: `chests` son cómodas, `walnut` es nogal, `oak` es roble y `green` es verde. `alder-tall-chest` es una cómoda alta inventada, el modelo Alder.

### Cuenta las tuyas

Piensa en una categoría, «cómodas», donde el cliente puede elegir un valor o ninguno en cada filtro. Suma uno a los valores de cada filtro, por el «ninguno», y multiplica.

| Filtro   | Valores | Con «ninguno» | Total acumulado |
| -------- | ------- | ------------- | --------------- |
| Material | 6       | 7             | 7               |
| Color    | 8       | 9             | 63              |
| Ancho    | 5       | 6             | 378             |
| Estilo   | 6       | 7             | 2646            |
| Precio   | 5       | 6             | **15.876**      |

Son 15.876 direcciones para una sola categoría, contando la página sin filtros. Si añades cuatro formas de ordenar la lista, pasan a ser 63.504. Pon tus propios números en la segunda columna.

![Cinco filtros multiplicados uno tras otro hasta 15.876 direcciones en una categoría, y 63.504 al sumar el orden](diagram:filter-url-count "Diagrama: cinco filtros normales convierten una categoría en 15.876 direcciones, y cuatro formas de ordenar la llevan a 63.504.")

Google lo llama [navegación por facetas](https://developers.google.com/crawling/docs/faceted-navigation?hl=es) y describe dos costes: su rastreador (el programa que visita tus páginas) abre una cantidad enorme de direcciones inútiles y le queda menos tiempo para las nuevas que sí te interesan.

### Elige uno de estos dos caminos

| Camino                    | Cómo funciona                                                                                                                                      | Elígelo cuando                                                                  |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| No dejar entrar a Google  | Una regla en `robots.txt`, o filtros escritos después de un `#`, que Google no suele tener en cuenta                                               | No necesitas páginas de filtros en Google. Es el caso de casi todas las tiendas |
| Dejarlo entrar, con orden | `&` entre los parámetros, los filtros siempre en el mismo orden y una respuesta de «no encontrado» (404) cuando una combinación no tiene productos | Tienes un motivo para querer esas páginas en los resultados                     |

Google también menciona para esto la etiqueta canonical y los enlaces `nofollow` (con una marca que pide no seguirlos), y dice que suelen ser menos eficaces a largo plazo.

### Un ejemplo de robots.txt

**Antes de nada, ¿tus páginas de filtros ya están en Google?** Si la búsqueda con `site:` te enseñó alguna, no añadas la regla todavía, porque [una página bloqueada puede seguir en los resultados](https://support.google.com/webmasters/answer/7440203?hl=es). Pide a tu desarrollador que ponga `noindex` en las direcciones que llevan un filtro, y nunca en la propia categoría.

Google tiene que visitar cada página [para leer el `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=es), y avisa de que puede tardar meses. Añade la regla cuando esas páginas hayan desaparecido de los resultados.

`robots.txt` es un pequeño archivo de texto que está en `yourshop.com/robots.txt`. Les dice a los rastreadores qué direcciones pueden visitar. En este ejemplo los filtros empiezan por `filter_` y el orden usa `sort`:

```text robots.txt: líneas para los filtros
User-agent: *
Disallow: /*?*filter_
Disallow: /*?*sort=
```

**Lee esto antes de copiarlo.** Una línea mal escrita aquí puede ocultar todo tu catálogo a Google. Guarda una copia del archivo anterior, cambia las palabras para que coincidan con tus direcciones y, si no lo ves claro, que lo revise un desarrollador.

En [la forma en que Google lee el archivo](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec?hl=es), `*` equivale a cualquier serie de caracteres y las mayúsculas cuentan. Así que la primera línea `Disallow` significa «cualquier dirección que tenga un `?` y, en algún punto después, `filter_`». Hay tres trampas:

- **El acabado y el filtro se llaman igual.** Si un producto usa `?material=walnut` y el filtro también, una regla contra `material=` bloquea tus acabados. Empieza la regla por la categoría, copiada tal cual de la barra de direcciones: `Disallow: /chests?*material=`, o `Disallow: /chests/?*material=` si la tuya acaba en barra. Necesitas una línea por cada categoría y cada idioma.
- **La página que quieres es, a su vez, un filtro.** «Cómodas de nogal» necesita su propia dirección, como `/chests/walnut`, sin `?`. Las reglas de arriba no la tocan.
- **Añades un segundo grupo.** Si el archivo ya tiene reglas bajo `User-agent: *`, pon ahí las líneas nuevas. Google solo sigue el grupo más específico, así que uno nuevo para `Googlebot` haría que ignorase el resto.

Abre `yourshop.com/robots.txt` antes de escribir nada. Puede que tu plataforma ya haya hecho parte del trabajo:

| Plataforma  | Cómo son los filtros y el orden                                                                                                                                           | Qué hacer                                                                                                                                                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shopify     | [`filter.p` o `filter.v`](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering), y `sort_by`                                      | El archivo predeterminado [ya bloquea las listas ordenadas](https://help.shopify.com/es/manual/promoting-marketing/seo/editing-robots-txt). Busca una línea con `filter` antes de añadir otra. Shopify dice que editarlo es para quien sabe de código y de SEO |
| WooCommerce | [`filter_`, `min_price`, `max_price`, `rating_filter` y `orderby`](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-query.php) | Deja la primera línea `Disallow`, cambia `sort=` por `orderby=` y añade una línea para cada uno de estos: `min_price=`, `max_price=` y `rating_filter=`                                                                                                        |
| PrestaShop  | [`q` y `order`](https://github.com/PrestaShop/PrestaShop/blob/develop/classes/Tools.php)                                                                                  | El archivo que genera su botón bloquea los dos. El botón [sustituye el archivo que tenías](https://docs.prestashop-project.org/v.9-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls), así que añade tus líneas después           |

### Pruébalo antes de fiarte

**Sobre el papel, antes de publicar.** Apunta una dirección de cada clase y decide qué tiene que pasar con ella. Nosotros pasamos estas por las reglas de arriba:

| Dirección                                    | Qué es                     | ¿Puede visitarla Google? |
| -------------------------------------------- | -------------------------- | ------------------------ |
| `/chests`                                    | Categoría                  | Sí                       |
| `/chests?page=2`                             | Segunda página de la lista | Sí                       |
| `/chests/walnut`                             | Página de tipo y material  | Sí                       |
| `/chests/alder-tall-chest?material=walnut`   | Un producto en un acabado  | Sí                       |
| `/chests?filter_material=walnut`             | Filtro                     | No                       |
| `/chests?page=2&filter_color=green&sort=new` | Filtros y orden            | No                       |

**En Search Console, justo después de publicar:**

1. Abre el [informe de robots.txt](https://support.google.com/webmasters/answer/6062598?hl=es) y comprueba que Google ha obtenido la versión nueva sin errores. Puede conservar la copia anterior hasta 24 horas.
2. Pega, una a una, las direcciones de tres productos, tres categorías, un acabado y una foto en **Inspección de URLs** y pulsa **Probar URL publicada**. Ninguna puede salir como bloqueada por `robots.txt`.
3. Pega dos direcciones de filtros. Las dos tienen que salir bloqueadas.
4. Si hay un producto o una foto bloqueados, recupera primero el archivo anterior y busca el fallo después.

## ¿Qué hacer con los acabados y la URL canónica?

Da a cada acabado una dirección que se pueda abrir directamente y dile a Google cuál es la principal. Ese mensaje es la canonical, o URL canónica: una línea en el código de la página que dice «de todas estas páginas parecidas, trata esta como la original».

| Cómo enseña tu tienda los acabados | Direcciones                                             | Canonical                                                                            |
| ---------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Una sola ficha con selector        | `/chests/alder-tall-chest?material=walnut`              | La dirección sin el parámetro, para todos los acabados                               |
| Una ficha por acabado              | `/chests/alder-tall-chest-walnut` y la misma con `-oak` | Cada ficha se señala a sí misma                                                      |
| El acabado va después de un `#`    | `/chests/alder-tall-chest#walnut`                       | Ninguna canonical lo arregla. Google ve una sola página, así que cambia la dirección |
| La dirección no cambia nunca       | `/chests/alder-tall-chest`                              | El mismo problema. Pide una dirección para cada acabado                              |

Las dos primeras filas son lo que pide Google en sus [directrices sobre variantes de producto](https://developers.google.com/search/docs/appearance/structured-data/product-variants?hl=es). También quiere que la dirección de un acabado se abra con su foto, su precio y su stock ya elegidos, y que desde ahí se pueda añadir al carrito.

**¿Cuál eliges?** Nuestra regla: un selector cuando la pieza es la misma y solo cambia la madera o la tela, y fichas separadas cuando la gente busca ese acabado por su nombre y tienes fotos y textos distintos para cada uno. Mantener al día las fichas separadas da más trabajo.

Con un selector, la dirección que le pides a Google que trate como principal no lleva ningún acabado. Por eso importa la categoría de tipo y material: es la página natural para quien busca nogal.

**Cómo comprobarlo.** Abre un acabado, haz clic con el botón derecho, elige **Ver código fuente de la página** y busca `canonical`. Después usa esa misma dirección en los menús, en la canonical y en el sitemap, el archivo con la lista de páginas que quieres que encuentren.

Para Google, la canonical es [una señal clara y el sitemap, una débil](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=es), así que aun así puede elegir otra dirección. Cambiar la canonical suele exigir tocar el tema, y eso es trabajo de un desarrollador.

Las páginas de una lista larga no son duplicados. `/chests?page=2` necesita [su propia canonical](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading?hl=es), no una que apunte a la página 1.

## ¿Qué poner en el título y la dirección de un producto?

Nuestra fórmula, que no es de Google: tipo, material, el detalle que distingue la pieza y, al final, el nombre de tu tienda. Busca en los ajustes del producto una casilla llamada título SEO o meta título.

| En lugar de                                           | Escribe                                               | Por qué                                                                  |
| ----------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------ |
| Alder, Muebles Ejemplo                                | Cómoda alta de nogal, 60 cm de ancho, Muebles Ejemplo | Nadie busca un nombre de modelo que no conoce                            |
| Cómoda nogal cajonera cómoda dormitorio cómoda barata | Cómoda alta de nogal con 12 cajones pequeños          | Una lista de palabras parece spam                                        |
| `/product/3243`                                       | `/chests/alder-tall-chest`                            | Las palabras de la dirección pueden ayudar a Google a entender la página |

Google [no pone un límite de longitud al título](https://developers.google.com/search/docs/appearance/title-link?hl=es), pero corta lo que no cabe en la pantalla. Pon primero el tipo y el material. Evita la plantilla en la que solo cambia una palabra a lo largo de cientos de productos.

No cambies la dirección de los productos que ya se venden solo para que quede más bonita. Si no hay más remedio, pide una redirección permanente, que lleva a los visitantes y a Google de la dirección antigua a la nueva.

## ¿Cómo llevar las fotos de tus muebles a Google Imágenes?

Pon cada foto en la página como una imagen normal, dale al archivo un nombre que diga qué es y descríbela en el texto alternativo. Ese texto es la descripción corta que leen en voz alta los lectores de pantalla, y Google también lo usa.

| Qué                | Haz esto                                                                                        | Ejemplo                                                           | Quién         |
| ------------------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------- |
| Nombre del archivo | Corto y descriptivo, antes de subirlo                                                           | `comoda-alta-nogal-frente.jpg`                                    | Tú            |
| Texto alternativo  | Di qué se ve en la foto, sin una lista de palabras clave                                        | «Cómoda alta de nogal con doce cajones pequeños, vista de frente» | Tú            |
| Etiqueta de imagen | `<img src>`. Google no indexa las imágenes puestas como fondo con CSS                           | Revisa el banner grande de las categorías                         | Desarrollador |
| Dirección          | Una foto, una dirección: la misma en el producto, en la categoría y en la lista de productos    | No subas el mismo archivo tres veces                              | Tú            |
| Proporciones       | Tres recortes para los datos de producto: 16:9, 4:3 y 1:1, cada uno con al menos 50.000 píxeles | 1600 × 900, 1200 × 900 y 1200 × 1200                              | Tú            |
| Otros idiomas      | Traduce el nombre del archivo y el texto alternativo                                            | `commode-haute-noyer-face.jpg`, en francés                        | Tú            |

Las filas salen de la [guía de imágenes](https://developers.google.com/search/docs/appearance/google-images?hl=es) de Google y de su [página sobre fichas de comerciantes](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing?hl=es). Google dice que el nombre del archivo es solo una pista muy ligera. Si tienes una hora, dedícala al texto alternativo de lo que más vendes.

![Una mesa de madera vista desde arriba en tres recortes: uno ancho de 16:9, uno de 4:3 y uno cuadrado](/blog/illustrations/furniture-store-seo/image-ratios.webp "Ilustración: un render de una mesa en las tres proporciones que pide Google, 16:9, 4:3 y 1:1. La mesa sale entera en las tres.")

Deja aire alrededor del mueble al hacer la foto, o el recorte cuadrado se comerá una pata. Cómo iluminarlo y qué ángulos hacer está en nuestra [guía de fotografía de muebles](/es/guias/fotografia-de-muebles).

## ¿Qué datos de producto tienes que añadir?

Los datos estructurados son un bloque de código, invisible para el comprador, que le dice a Google en un formato fijo qué vende la página. Para una pieza con varios acabados el formato es `ProductGroup`: un grupo y, dentro, un `Product` por cada acabado.

Puede que tu tema o un plugin ya escriba una parte. Antes de añadir nada, pega uno de tus productos en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results?hl=es) de Google y mira qué hay ya. Dos plugins que escriben dos precios distintos son peores que ninguno.

### Un ejemplo para copiar

El ejemplo describe una cómoda inventada en nogal y en roble, con los textos en inglés. Cambia cada nombre, descripción, código, precio y dirección de `example.com` por los tuyos, y conserva la puntuación. Va dentro de `<script type="application/ld+json">` en el HTML de la página, trabajo de un desarrollador salvo que tu plugin tenga una casilla para eso.

```json ProductGroup: una cómoda, dos acabados
{
  "@context": "https://schema.org/",
  "@type": "ProductGroup",
  "name": "Alder tall chest of drawers",
  "description": "Tall chest with twelve drawers, in walnut or oak.",
  "url": "https://www.example.com/chests/alder-tall-chest",
  "productGroupID": "ALDER-TALL",
  "brand": { "@type": "Brand", "name": "Example Furniture" },
  "variesBy": ["https://schema.org/material"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "ALDER-TALL-WAL",
      "mpn": "AT12-W",
      "name": "Alder tall chest of drawers, walnut",
      "description": "Solid walnut, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Walnut",
      "image": [
        "https://www.example.com/img/alder-chest-walnut-16x9.jpg",
        "https://www.example.com/img/alder-chest-walnut-4x3.jpg",
        "https://www.example.com/img/alder-chest-walnut-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "subjectOf": {
        "@type": "3DModel",
        "encoding": {
          "@type": "MediaObject",
          "contentUrl": "https://www.example.com/3d/alder-walnut.glb"
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=walnut",
        "price": 1290.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition"
      }
    },
    {
      "@type": "Product",
      "sku": "ALDER-TALL-OAK",
      "mpn": "AT12-O",
      "name": "Alder tall chest of drawers, oak",
      "description": "Solid oak, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Oak",
      "image": [
        "https://www.example.com/img/alder-chest-oak-16x9.jpg",
        "https://www.example.com/img/alder-chest-oak-4x3.jpg",
        "https://www.example.com/img/alder-chest-oak-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=oak",
        "price": 1090.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/BackOrder",
        "itemCondition": "https://schema.org/NewCondition"
      }
    }
  ]
}
```

Comprobamos que el bloque se abre sin errores y que todas las propiedades existen en [schema.org](https://schema.org/ProductGroup), el diccionario común en el que se basa. No lo hemos pasado por la prueba de Google, así que hazlo tú con tu versión antes de publicarla.

**Este bloque es para una sola ficha con selector.** Si cada acabado tiene su propia ficha, borra la línea `url` del grupo y repite el grupo en todas. Describe entero el acabado que vende esa ficha y, de los demás, pon solo la dirección, como en [el ejemplo de Google para varias páginas](https://developers.google.com/search/docs/appearance/structured-data/product-variants?hl=es).

Cinco reglas que respetar cuando lo cambies:

- `name`, `image` y `offers`, con precio y moneda, son los que Google exige en cada acabado.
- `sku` es tu propio código para un acabado. No se puede repetir ni llevar espacios.
- `productGroupID` es lo mismo, pero para la pieza completa.
- El precio, el stock y las medidas también tienen que verse en la página. Las [normas generales](https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=es) de Google no permiten marcar lo que el comprador no puede ver.
- `width`, `depth` y `height` (ancho, fondo y alto) son válidos en schema.org, pero la página de Google sobre fichas de comerciantes no los incluye. Ponlos por claridad y no esperes nada de ellos.

Unos datos correctos hacen posible un resultado más completo, con el precio y el stock debajo de tu enlace. Google dice que no lo garantiza.

### La lista de productos para Google Shopping

Un feed es una lista de tus productos que envías a Google Merchant Center, el servicio gratuito de Google para tiendas, donde también lo verás como «fuente de datos». No lo necesitas para salir en los resultados de búsqueda. Sí lo necesitas para [la pestaña Shopping](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google?hl=es).

Estos son los campos que revisaríamos primero en un feed de muebles, con las reglas de la [especificación de datos de producto](https://support.google.com/merchants/answer/7052112?hl=es) de Google:

- **`item_group_id` e `item_group_title`:** el mismo código y el mismo nombre para todos los acabados de una pieza. Las fichas gratuitas, los productos que Google enseña sin cobrarte, exigen el código en todo producto con variantes.
- **`material`:** el acabado en sí, o sea, `nogal` en un producto y `roble` en el otro. La barra es para una pieza hecha de varios materiales, como `nogal/latón`.
- **`image_link`:** la foto de ese acabado, de al menos 500 × 500 píxeles. Google exige ese tamaño a partir del 31 de enero de 2027.
- **`product_length`, `product_width` y `product_height`:** en centímetros o pulgadas, y la misma unidad en los tres.

El precio y el stock tienen que ser iguales en el feed, en la página y en los datos estructurados. Merchant Center también puede [corregirlos a partir de tu página](https://support.google.com/merchants/answer/3246284?hl=es) cuando no coinciden.

## ¿Un modelo 3D ayuda al SEO de tus muebles?

**Google no documenta que ayude.** Ninguna de las páginas de Google que leímos para esta guía dice que un modelo 3D mejore tu posición. Lo que sí explican es dónde puede aparecer un modelo y qué archivo hace falta.

| Dónde                | Qué documenta Google                                                                                           | Límites                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Datos estructurados  | Un `3DModel` unido al producto con `subjectOf`, como en el ejemplo de arriba                                   | Un archivo `.glb` o `.gltf`, y un modelo por producto                                                     |
| Merchant Center      | Un campo opcional, `virtual_model_link`                                                                        | Solo artículos para el hogar y calzado, hasta 15 MB. La revisión de Google puede tardar hasta dos semanas |
| Fichas gratuitas     | La vista 3D y la realidad aumentada (RA), que coloca la pieza en la habitación a través de la cámara del móvil | Solo en los países de aquí abajo                                                                          |
| Anuncios de Shopping | La vista 3D                                                                                                    | Sin RA                                                                                                    |

**¿En qué países?** Las propias páginas de Google no se ponen de acuerdo: la especificación de datos de producto y [la página de ese campo](https://support.google.com/merchants/answer/13674896?hl=es) dicen que solo en Estados Unidos. La guía para [mostrar productos en 3D](https://support.google.com/merchants/answer/13675100?hl=es) dice Estados Unidos, Canadá, Australia, Japón e India.

Ninguna de las tres incluye la Unión Europea ni el Reino Unido. Si solo vendes en España, no cuentes con que Google enseñe tu modelo. Tampoco coinciden en las texturas, las imágenes que recubren el modelo, así que quédate en 2K, el límite más estricto de los dos.

Por tanto, haz el modelo 3D para quien ya está en tu ficha y quiere ver la trasera, o la pieza en su habitación. Si ya tienes el archivo, enlazarlo en los datos estructurados son unas pocas líneas más.

Los modelos de muestra de nuestra web pesan entre 0,3 y 4 MB, muy por debajo del límite de Google. Si el tuyo pesa más, aquí tienes [cómo comprimir un GLB](/es/guias/comprimir-glb).

Easy Render hace ese archivo GLB [a partir de una foto de la pieza](/es/guias/como-hacer-un-modelo-3d). Con una cuenta gratuita y sin tarjeta ves primero nueve vistas, y el modelo cuesta {{renderCredits}} créditos. Si añades el ancho, el fondo o el alto en la pestaña Tamaño, el archivo lleva esas medidas.

Para elegir por qué piezas empezar, lee [modelos 3D para ecommerce](/es/guias/modelos-3d-para-ecommerce). Para ver cómo queda el botón de 3D y RA en una ficha, abre [nuestra página para tiendas](/es/ecommerce).

## ¿Cómo hacer SEO local para una tienda de muebles?

Con un Perfil de Empresa completo y una buena página por cada tienda física real. Google dice que los resultados locales dependen sobre todo de [la relevancia, la distancia y la prominencia](https://support.google.com/business/answer/7091?hl=es) (lo conocida que es la empresa), y que no se puede pagar por un puesto mejor. La distancia no la cambias, así que trabaja las otras dos.

1. **Verifica el perfil** y rellena la dirección, el horario con los festivos, la categoría y fotos recientes.
2. **Escribe una página por tienda:** dirección, horario, cómo llegar, aparcamiento y qué piezas se pueden probar o abrir allí hoy.
3. **Pide el tipo de dato correcto.** Google quiere el más específico, y schema.org tiene [`FurnitureStore`](https://schema.org/FurnitureStore). El nombre y la dirección son obligatorios.
4. **Marca las piezas que solo vendes en la tienda física** como `InStoreOnly` en la línea `availability` del ejemplo de arriba.
5. **Contesta las reseñas,** también las buenas. Google dice que las respuestas útiles pueden ayudar a que tu empresa destaque.
6. **Pide enlaces que te hayas ganado,** a los fabricantes con los que trabajas o a un interiorista con el que colabores. Google dice que la prominencia también depende de cuántas webs te enlazan y cuántas reseñas tienes.

No hagas una página para cada pueblo de alrededor. Las políticas de spam de Google llaman [abuso de páginas puerta](https://developers.google.com/search/docs/essentials/spam-policies?hl=es) a las páginas para distintas ciudades que llevan a la gente a un mismo sitio. Basta con una página sincera que diga a qué localidades entregas.

## ¿Qué suele fallar y cómo lo arreglas?

Estas son las causas que miraríamos primero. El mismo síntoma puede tener otras.

| Qué ves                                                                                          | Causa probable                                                                                                                                       | Arreglo                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Miles de direcciones conocidas y productos nuevos que no salen en Google                         | Google está visitando tus combinaciones de filtros                                                                                                   | Sigue en orden [la sección de filtros](#que-hacer-con-los-filtros), con el `noindex` primero si esas páginas ya están en Google, y enlaza los productos nuevos desde su categoría |
| Desaparecen productos después de cambiar `robots.txt`                                            | Una regla también coincide con productos o acabados                                                                                                  | Recupera el archivo anterior y prueba cada regla sobre el papel                                                                                                                   |
| Solo sale un acabado en Google                                                                   | Con un selector puede ser normal, porque la dirección principal no lleva acabado. O el acabado no cambia la dirección, o la cambia después de un `#` | Da a cada acabado su dirección y su propia entrada en los datos de producto. Si la gente busca ese acabado por su nombre, dale una ficha propia                                   |
| «Duplicada: Google ha elegido una versión canónica diferente a la del usuario» en Search Console | El menú, el sitemap y la canonical dan direcciones distintas                                                                                         | Usa una sola dirección en los tres                                                                                                                                                |
| Los datos son válidos, pero no sale un resultado más completo                                    | Unos datos válidos lo hacen posible, no seguro                                                                                                       | Comprueba que todo lo que dicen se ve en la página y espera a la próxima visita de Google                                                                                         |
| «Datos estructurados que no se pueden analizar»                                                  | Falta o sobra una coma, o hay una comilla tipográfica pegada desde un documento                                                                      | Prueba el bloque otra vez después de cada cambio y pégalo como texto sin formato                                                                                                  |
| Google enseña un precio antiguo                                                                  | El feed, la página y los datos se actualizan en momentos distintos                                                                                   | Saca los tres de la misma fuente                                                                                                                                                  |
| El modelo 3D no sale en Google                                                                   | País o tipo de producto fuera del programa, más de 15 MB o un archivo privado                                                                        | Revisa la tabla de la sección 3D y abre la dirección del archivo en una ventana de incógnito                                                                                      |

## ¿Cómo saber si tu SEO funciona?

Nuestra rutina: míralo una vez al mes, el mismo día, y apunta tres números: productos que vendes, productos que Google ha indexado (guardado, para que puedan salir en los resultados) y clics. Compara los últimos 28 días con los 28 anteriores y, si los tienes, con las mismas semanas del año pasado, porque los muebles tienen temporadas.

| Qué revisar                                           | Dónde                                                                                                   | Si la respuesta es mala, haz esto                                                          |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| ¿Están en Google los productos que vendes?            | **Inspección de URLs**, con tus diez más vendidos y cinco piezas nuevas                                 | No se encuentra: enlázalo desde su categoría. Otra canonical: compara las tres direcciones |
| ¿Hay páginas de filtros en Google?                    | Busca `site:yourshop.com` y fíjate en si sale algún `?`                                                 | Vuelve a la sección de filtros                                                             |
| ¿Tienen errores los datos de producto?                | Apartado **Shopping**: informes de fichas de comerciantes (o de comercios) y de fragmentos de productos | Corrige la plantilla o el plugin, no los productos de uno en uno                           |
| ¿Hay una página que se ve mucho y recibe pocos clics? | **Rendimiento**, pestaña **Páginas**                                                                    | Reescribe el título y espera unas semanas antes de juzgarlo                                |
| ¿Buscan algo para lo que no tienes página?            | **Rendimiento**, pestaña **Consultas**                                                                  | Pásalo por la tabla de categorías                                                          |
| ¿Traen visitas las fotos?                             | **Rendimiento**, con el filtro de tipo de búsqueda en imágenes                                          | Empieza por el texto alternativo y la foto principal de lo que más vendes                  |

Search Console tiene además un informe de **Indexación de páginas**. Google dice que una web con [menos de 500 páginas](https://support.google.com/webmasters/answer/7440203?hl=es) probablemente no lo necesita, así que a una tienda pequeña le bastan las dos primeras filas.

Si todo está bien, ese mes no toques nada. Cuando cambies algo, cambia una plantilla cada vez y apunta la fecha, o no sabrás qué ha funcionado.

**Cuando hables con una agencia,** pregúntale por cuál de estas tablas empezaría y por qué. Google aconseja dar [solo acceso de lectura](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=es) mientras hacen la auditoría, y dice que nadie puede garantizarte el primer puesto.

## Preguntas frecuentes

### ¿Cuánto tarda el SEO en una tienda de muebles?

Google da rangos, no un plazo. Dice que unos cambios se notan en [horas y otros, en varios meses](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es), y recomienda esperar unas semanas antes de juzgar. Volver a visitar una página que has cambiado puede llevarle [desde unos días hasta unas semanas](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=es).

### ¿El SEO es lo mismo que el marketing para tiendas de muebles?

No, es una parte. El marketing digital para tiendas de muebles incluye también anuncios de pago, correo y redes sociales, que esta guía deja fuera. Nosotros empezaríamos por las categorías y las fichas de producto, porque casi todo lo que haces en otros canales acaba llevando a la gente hasta ellas.

### ¿Puedo hacer el SEO de mi tienda de muebles sin una agencia?

Sí, casi todo: los títulos, los textos de categoría, las fotos, el Perfil de Empresa y la revisión mensual no necesitan código. Pide a un desarrollador `robots.txt`, las canonical, los enlaces de verdad y los datos estructurados. La propia Google dice que una pequeña empresa local probablemente pueda hacer [la mayor parte del trabajo](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=es) sola.

### ¿Necesito Merchant Center si ya tengo datos estructurados?

Para salir en los resultados normales, no, pero sí para la pestaña Shopping. Google recomienda usar los dos, porque puede contrastar uno con otro. Si vas justo de tiempo, deja bien primero los datos estructurados y envía la lista de productos más adelante, con los mismos precios y stock que tus páginas.
