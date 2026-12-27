# furniture-store-seo

## Intent and goals

Fecha: 2027-01-19 (martes), pendiente del visto bueno de Jorge

- Topic: stores
- Título EN propuesto: `Furniture store SEO: how to get your products found`
- Descripción EN propuesta: `Furniture store SEO you can do yourself: category pages, variant URLs, filters, image names, product markup, 3D models and local search, with sources.`

| Idioma     | Keyword                                  | Volumen / KD                                            | Slug                        |
| ---------- | ---------------------------------------- | ------------------------------------------------------- | --------------------------- |
| en         | furniture store seo                      | 100 / 0 (US)                                            | furniture-store-seo         |
| en         | seo for furniture stores                 | 150 / 0 (US)                                            | (misma página)              |
| en         | digital marketing for furniture business | 200 / 0 (US), apoyo: la intención es más amplia que SEO | (misma página)              |
| es         | seo para tiendas de muebles              | 40 / sin dato (ES)                                      | seo-para-tiendas-de-muebles |
| es         | marketing para tiendas de muebles        | 50 / sin dato (ES), apoyo                               | (misma página)              |
| de         | seo möbelhaus                            | 10 / sin dato (DE)                                      | seo-moebelhaus              |
| fr         | seo magasin de meubles                   | sin dato                                                | seo-magasin-de-meubles      |
| it         | seo negozio di arredamento               | sin dato                                                | seo-negozio-di-arredamento  |
| pt (pt-PT) | seo para lojas de móveis                 | sin dato                                                | seo-para-lojas-de-moveis    |

**Intención.** La busca quien lleva una tienda de muebles y quiere hacerlo por su cuenta, o al menos saber qué pedirle a una agencia. En la SERP mandan agencias y directorios. La guía va para el dueño: qué tocar primero, dónde está escrito y cómo saber si funciona.

**Límite con la guía que ya existe.** `furniture-product-page-best-practices` cubre qué tiene que ver el comprador en la ficha: medidas, acabados, galería, entrega. Esta cubre cómo llega hasta ella: categorías, direcciones, filtros, imágenes, datos estructurados, feed y búsqueda local. Si un punto trata de convencer, se enlaza la otra.

**Objetivos del lector y cómo los mide**

1. Que Google encuentre e indexe las fichas que se venden y no miles de páginas de filtros. Medida: informe de páginas de Search Console, URLs indexadas frente a fichas y categorías del sitemap.
2. Que cada acabado pueda salir con su foto, precio y disponibilidad. Medida: informe "Merchant listings" sin errores y una URL propia por variante.
3. Saber qué búsquedas traen a la tienda. Medida: informe de rendimiento por página y por tipo "Web" e "Image", comparando 28 días con los 28 anteriores.

## Methods

### 1. Ordenar el catálogo como busca la gente

Cuatro ejes en muebles: tipo (cómoda), estancia (dormitorio), material (nogal) y medida (60 cm de ancho). No todos merecen página.

| Página                                      | ¿Indexable?                            | Regla propuesta (nuestra)              |
| ------------------------------------------- | -------------------------------------- | -------------------------------------- |
| Tipo: "chests of drawers"                   | Sí, siempre                            | Enlazada desde el menú                 |
| Estancia: "bedroom furniture"               | Sí                                     | Agrupa tipos, no repite sus textos     |
| Tipo + material: "walnut chests of drawers" | Solo si hay búsquedas y surtido propio | Dirección fija, título y texto propios |
| Tipo + ancho: "chests under 60 cm wide"     | Solo en los casos con demanda clara    | Igual que la anterior                  |
| Tipo + material + color + precio + orden    | No                                     | Es un filtro, no una página            |

- Comprobar la demanda antes de crear la página: Search Console, sugerencias de Google y lo que preguntan en la tienda.
- Google avisa de que crear una página por cada variación de búsqueda, con la intención de manipular el ranking, va contra su norma de "scaled content abuse".
- Enlaces: menú a categorías, categorías a subcategorías y de ahí a todas las fichas, con `<a href>` real. Googlebot, en general, no usa el buscador interno.
- Google mira los enlaces, no la estructura de la dirección, para entender qué página importa más. Enlaza las piezas principales desde la portada y las guías.

**Coste.** Es trabajo de días, no de horas, y falla si dos páginas compiten por lo mismo. Con menos de unas decenas de productos, basta con tipo y estancia.

### 2. Cerrar los filtros antes de que se multipliquen

Un ejemplo calculado: material (6 valores), color (8), ancho (5), estilo (6) y precio (5), con un solo valor o ninguno por filtro, dan **15.876** direcciones. Con cuatro formas de ordenar, 63.504. Una sola categoría.

Google documenta dos caminos:

| Camino             | Cómo                                                                          | Cuándo                                            |
| ------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------- |
| Impedir el rastreo | `robots.txt` contra los parámetros de filtro, o filtros en el fragmento (`#`) | No necesitas esas páginas en Google. Es lo normal |
| Permitirlo bien    | Parámetros con `&`, orden fijo, 404 si no hay resultados                      | Alguna combinación debe salir en Google           |

- `rel="canonical"` y `nofollow` también sirven, pero Google los describe como menos eficaces a largo plazo.
- No mezcles: si `robots.txt` bloquea una página, Google no puede leer su canonical. Las páginas de tipo + material que sí quieres deben tener una dirección propia fuera del patrón bloqueado.
- La paginación no es un filtro: cada página lleva su dirección, enlaza a la siguiente y no usa la primera como canonical.

**Riesgo.** Una regla de `robots.txt` mal escrita bloquea el catálogo. Se prueba con tres fichas y tres categorías en la inspección de URLs antes de darla por buena.

### 3. Una dirección por acabado y una canonical por mueble

La ficha existente ya cuenta que cada variante necesita dirección propia. Aquí se cierra lo que falta: qué canonical poner.

| Diseño de la tienda                  | Direcciones                                | Canonical                                            |
| ------------------------------------ | ------------------------------------------ | ---------------------------------------------------- |
| Una ficha con selector (lo habitual) | `/chests/alder-tall-chest?material=walnut` | La dirección sin parámetro, para todas las variantes |
| Una ficha por acabado                | `/chests/alder-tall-chest-walnut` y `-oak` | Cada una a sí misma. No hay canonical del grupo      |

- Los fragmentos no sirven: Google trata `/chest#walnut` y `/chest#oak` como la misma página.
- La dirección de la variante tiene que abrir con su foto, precio y stock ya seleccionados y permitir añadirla a la cesta.
- La misma dirección en enlaces internos, sitemap y canonical.
- La canonical es una señal fuerte, no una orden. El sitemap es una señal débil.

**Cuál elegir.** Un selector si el mueble es el mismo y cambia el acabado. Fichas separadas si la gente busca el acabado por su nombre y tienes fotos y texto propios de cada una; cuesta más mantenerlas.

### 4. Título, dirección y texto de la ficha

- Título: tipo, material y rasgo que distingue, y la marca al final. Ejemplo: "Tall walnut chest of drawers, 60 cm wide | Example Furniture". Google no fija un máximo de caracteres; recorta según el ancho de la pantalla.
- Evita la plantilla que solo cambia una palabra entre cientos de fichas.
- Dirección con palabras: `/chests/alder-tall-chest`, no `/product/3243`.
- Medidas en texto, no solo en un dibujo: lo que se marca en los datos estructurados tiene que estar visible en la página.

### 5. Imágenes que Google pueda leer

| Qué                 | Cómo                                                                                                     | Ejemplo                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Etiqueta            | `<img src>`; Google no indexa imágenes de fondo de CSS                                                   | `srcset` con `src` de respaldo                            |
| Nombre de archivo   | Corto y descriptivo; es una pista ligera                                                                 | `alder-tall-chest-walnut-front.jpg`                       |
| Texto alternativo   | Lo que se ve, sin lista de palabras clave                                                                | "Tall walnut chest with twelve small drawers, front view" |
| Dirección           | La misma imagen, la misma URL en ficha, categoría y feed                                                 | Un solo archivo, varios tamaños en `srcset`               |
| Traducción          | Nombre de archivo y alt en el idioma de la página                                                        | `comoda-alta-nogal-frente.jpg`                            |
| Datos estructurados | Varias imágenes, con al menos 50.000 píxeles (ancho por alto) y proporciones 16:9, 4:3 y 1:1             | Lista en `image`                                          |
| Sitemap de imágenes | Solo para las que Google no encontraría, por ejemplo las cargadas con JavaScript. Hasta 1.000 por página | `<image:image>` y `<image:loc>`                           |

Google retiró de su documentación `<image:title>`, `<image:caption>`, `<image:geo_location>` y `<image:license>`: no hace falta escribirlos.

### 6. Datos estructurados: `ProductGroup` con sus variantes

- Página donde se compra: marcado de "merchant listing". Página donde no se compra: "product snippet".
- Obligatorio en cada `Product`: `name`, `image` y `offers` con precio mayor que cero y moneda.
- `variesBy` admite seis atributos: color, talla, material, estampado, edad y género. En muebles se usan sobre todo `material`, `color` y `size`.
- `sku` único por variante y sin espacios. `productGroupID` único por mueble.
- Envío y devoluciones, mejor una vez en `Organization` que repetidos en cada oferta.
- El marcado va en el HTML inicial. Generarlo con JavaScript puede hacer los rastreos de Shopping menos frecuentes y fiables.
- `width`, `height` y `depth` son propiedades válidas de `Product` en schema.org. La página de Google sobre merchant listings **no las lista** entre las que usa: ponlas por claridad, sin esperar un resultado enriquecido.

Ejemplo comprobado (ver First-hand data):

```json
{
  "@context": "https://schema.org/",
  "@type": "ProductGroup",
  "name": "Alder tall chest of drawers",
  "description": "Tall chest with twelve small drawers, 60 cm wide, 40 cm deep and 130 cm high, in solid walnut or solid oak.",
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
      "description": "Tall chest with twelve small drawers in solid walnut, 60 x 40 x 130 cm.",
      "material": "Walnut",
      "color": "Brown",
      "image": [
        "https://www.example.com/img/alder-tall-chest-walnut-front.jpg",
        "https://www.example.com/img/alder-tall-chest-walnut-side.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "subjectOf": {
        "@type": "3DModel",
        "encoding": {
          "@type": "MediaObject",
          "contentUrl": "https://www.example.com/models/alder-tall-chest-walnut.glb"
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
      "description": "Tall chest with twelve small drawers in solid oak, 60 x 40 x 130 cm.",
      "material": "Oak",
      "color": "Beige",
      "image": ["https://www.example.com/img/alder-tall-chest-oak-front.jpg"],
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

El marcado correcto no garantiza nada: Google dice que hace posible el resultado enriquecido, no que vaya a salir. Tampoco es obligatorio para aparecer en las respuestas con IA.

### 7. El modelo 3D: qué dice Google hoy y qué no dice

| Dónde               | Qué dice                                                | Límites                                                                                                 |
| ------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Datos estructurados | `subjectOf` con un `3DModel` y su `encoding.contentUrl` | Solo glTF: `.gltf` o `.glb`. Un modelo por producto. Documentado desde marzo de 2024                    |
| Merchant Center     | Atributo opcional `virtual_model_link`                  | Archivo de hasta 15 MB, texturas de hasta 2K. Hogar y calzado. Google revisa el modelo, hasta 2 semanas |
| Resultados          | Vista 3D en fichas gratuitas y AR en ellas              | En anuncios de Shopping puede salir el 3D, no la AR                                                     |

- **Países: las páginas de Google no coinciden.** La especificación y la página del atributo dicen solo Estados Unidos. La página "Display your products in 3D" dice EE. UU., Canadá, Australia, Japón e India. Ninguna incluye la UE. Una tienda que solo vende en España debe saber que ese escaparate no está anunciado para ella.
- **Lo que no dice:** ninguna de las páginas leídas afirma que un modelo 3D mejore la posición en Google. La guía lo escribe así, sin rodeos. El motivo que da Google para el marcado es unir un modelo con un producto concreto cuando la página enseña varios.
- **Entonces, para qué ponerlo:** para que el comprador gire la pieza en la ficha. Y si ya tienes el GLB, enlazarlo en el marcado cuesta una línea por producto.
- El modelo tiene que estar en una dirección pública que Google pueda abrir.

Dónde entra Easy Render, en una frase: a partir de una foto del mueble genera el GLB que piden esos dos campos, y si el dueño añade el ancho, el fondo o el alto, el archivo sale a tamaño real. La vista previa es gratis; el precio, con `{{renderCredits}}`.

### 8. Feed de Merchant Center

- Google no lo exige para salir en la búsqueda, sí para la pestaña Shopping.
- Campos que en muebles se olvidan: `item_group_id` (el mismo para todos los acabados), `material` (nogal/latón: uno principal y hasta dos más, separados por `/`), `product_length`, `product_width` y `product_height`.
- `item_group_id` es obligatorio en las fichas gratuitas para todas las variantes, y en general en Brasil, Francia, Alemania, Japón, Reino Unido y EE. UU.
- Precio y disponibilidad iguales en feed, ficha y datos estructurados.

### 9. Si hay tienda física

1. Verificar y completar el perfil de empresa: dirección, horario con festivos, categoría y fotos.
2. Una página por tienda con dirección, horario, cómo llegar y qué muebles están expuestos. No una página por ciudad donde no hay tienda.
3. Marcado con el tipo más concreto: `FurnitureStore`, que existe en schema.org como subtipo de `Store`. Obligatorios: `name` y `address`.
4. `InStoreOnly` como disponibilidad si la pieza solo se vende allí.
5. Contestar reseñas.

Google resume la posición local en relevancia, distancia y notoriedad, y dice que no se puede pagar por ella. La distancia no la cambias. La demanda local existe: en España, "tienda de muebles sevilla" y "tienda de muebles cordoba" tienen 200 búsquedas al mes cada una con dificultad 0, y "tienda de muebles barcelona" 150 con dificultad 9.

### 10. Medir y decidir

| Qué mirar                        | Dónde                                                     | Qué hacer                             |
| -------------------------------- | --------------------------------------------------------- | ------------------------------------- |
| Fichas que no se indexan         | Informe de páginas                                        | Revisar enlaces internos y canonical  |
| Páginas de filtros indexadas     | Informe de páginas                                        | Volver al paso 2                      |
| Errores de marcado               | "Merchant listings" y "Product snippets"                  | Corregir por plantilla, no por ficha  |
| Muchas impresiones y pocos clics | Rendimiento, por página                                   | Reescribir el título                  |
| Búsqueda por imagen              | Rendimiento, tipo "Image"; en "Web", el filtro multimodal | Revisar archivo, alt y foto principal |

Cambia una plantilla cada vez y apunta la fecha. Tras publicar, Google puede tardar varios días en volver a rastrear.

**Orden para quien empieza:** filtros y canonical, luego títulos y categorías, luego marcado y feed, luego local, y el 3D en las piezas que más dudas generan.

| Bloque               | Esfuerzo                            | Cuándo falla                                          |
| -------------------- | ----------------------------------- | ----------------------------------------------------- |
| Filtros y canonical  | Medio, con ayuda técnica            | La plataforma no deja tocar `robots.txt` o plantillas |
| Categorías y títulos | Alto, texto a mano                  | Textos iguales con una palabra cambiada               |
| Marcado              | Bajo si lo hace el tema o un plugin | Dos plugines escriben dos `Product` distintos         |
| Local                | Bajo                                | Perfil abandonado u horario falso                     |
| Modelos 3D           | Medio, por pieza                    | Archivo pesado o dirección privada                    |

Los esfuerzos son criterio nuestro, no medidas.

## Errors

| Síntoma                                                   | Causa                                                                            | Arreglo                                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Miles de URLs rastreadas y fichas nuevas sin indexar      | Filtros combinables abiertos al rastreo                                          | Bloquear los parámetros en `robots.txt` o pasarlos al fragmento                 |
| Solo sale el acabado roble                                | Las variantes cambian con `#` o sin cambiar la dirección                         | Parámetro o ruta por variante, con su foto y precio preseleccionados            |
| Google elige otra canonical                               | Enlaces internos, sitemap y canonical apuntan a direcciones distintas            | Usar la misma dirección en los tres                                             |
| El resultado enriquecido no aparece y la prueba da válido | El marcado lo hace posible, no lo garantiza                                      | Comprobar que lo marcado se ve en la página y esperar al rastreo                |
| "Unparsable structured data"                              | Una coma de más en el JSON                                                       | Pasar el bloque por un validador; `python3 -m json.tool` indica línea y columna |
| La foto principal no sale en Google Images                | Está como fondo de CSS                                                           | Ponerla en `<img src>`                                                          |
| Dos precios distintos en Google                           | Feed, ficha y marcado se actualizan en momentos distintos                        | Un solo origen para los tres                                                    |
| Categoría de nogal vacía indexada                         | Se quedó sin producto                                                            | `noindex` mientras esté vacía, o 404 si desaparece                              |
| El 3D no sale en Google                                   | País o categoría fuera del programa, archivo de más de 15 MB o dirección privada | Revisar los límites del paso 7; en la UE no está anunciado                      |
| Páginas de ciudad sin visitas                             | No hay tienda en esa ciudad ni contenido propio                                  | Dejar una página por tienda real                                                |

## First-hand data

**1. El ejemplo de datos estructurados se comprobó en local** (24-dic-2026). Marca, precios, medidas y direcciones son inventados (`example.com`).

- `node -e 'JSON.parse(...)'`: correcto. `json.load` de Python: correcto.
- Script propio que compara cada propiedad con la página de su tipo en schema.org (`ProductGroup`, `Product`, `Offer`, `3DModel`, `QuantitativeValue`): 55 propiedades, 0 fuera de su tipo. `Brand` y `MediaObject` no se contrastaron con su propia página.
- Reglas de Google comprobadas: `sku` y URL de oferta únicos por variante; `name`, `image`, precio mayor que cero y moneda en todas; modelo con sufijo `.glb`.
- Prueba de rotura: con una coma repetida, `python3 -m json.tool` responde `Expecting property name enclosed in double quotes: line 37 column 32 (char 1550)`. Sirve para la fila de errores.

**2. Cuántas direcciones crea un filtro.** Producto de (valores + 1) por filtro: 7 × 9 × 6 × 7 × 6 = 15.876; por 4 órdenes, 63.504. Si se pueden marcar varios valores a la vez, 2^30 = 1.073.741.824.

**3. Los modelos de muestra del repo caben en los límites de Google** (`apps/web/public/showcase/`, leídos en local):

| Archivo           | Bytes     | Textura mayor |
| ----------------- | --------- | ------------- |
| clay-vase.glb     | 308.468   | 1024 × 1024   |
| coffee-table.glb  | 326.872   | 1024 × 1024   |
| vase.glb          | 400.792   | 1024 × 1024   |
| swivel-chair.glb  | 680.936   | 1024 × 1024   |
| bedside-table.glb | 1.302.804 | 1024 × 1024   |
| table.glb         | 4.013.804 | 2048 × 2048   |

Límites de Google: 15 MB y texturas de hasta 2K. No se han enviado a Merchant Center.

**4. Peso por formato** de una misma imagen (`table-angles.png`, 2048 × 2048, sharp 0.35.5; calidad 80 en JPEG y WebP, 50 en AVIF):

| Ancho | JPEG   | WebP   | AVIF   |
| ----- | ------ | ------ | ------ |
| 480   | 17.723 | 7.262  | 5.486  |
| 800   | 36.188 | 14.378 | 9.811  |
| 1200  | 68.564 | 27.424 | 16.984 |

Las escalas de calidad no equivalen entre formatos y es una sola imagen sobre fondo liso: vale como ejemplo, no como ahorro prometido.

**Pendiente**

- PENDIENTE: pasar el ejemplo por el Rich Results Test de Google y guardar la captura. Lo hace una persona.
- PENDIENTE: capturas de Search Console con datos de demostración o de una tienda que dé permiso. No se usan cifras de nuestra cuenta.
- PENDIENTE: comprobar en Shopify, WooCommerce y PrestaShop qué marcado escribe el tema por defecto y si incluye el `3DModel`. Hacen falta tiendas de prueba.
- PENDIENTE: confirmar con el soporte de Merchant Center la lista de países de `virtual_model_link`.

## Sources

Todas leídas el 24-dic-2026. La fecha entre paréntesis es la que muestra la página.

**Google Search Central**

1. Introducción a Product: https://developers.google.com/search/docs/appearance/structured-data/product (10-dic-2025). Diferencia entre product snippets y merchant listings. Leído 24-dic-2026.
2. Merchant listings: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing (8-sep-2026). "Currently only models in glTF format are supported"; "Specify at most one 3DModel value". Leído 24-dic-2026.
3. Variantes: https://developers.google.com/search/docs/appearance/structured-data/product-variants (8-sep-2026). Una canonical por grupo en fichas únicas; valores de `variesBy`. Leído 24-dic-2026.
4. Imágenes: https://developers.google.com/search/docs/appearance/google-images (2-mar-2026). "Google doesn't index CSS images." Leído 24-dic-2026.
5. Sitemaps de imágenes: https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps (10-dic-2025). Hasta 1.000 imágenes por `<url>`; etiquetas retiradas. Leído 24-dic-2026.
6. Canonical: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls (10-jul-2026). Señal fuerte frente a señal débil; no usar `robots.txt` para canonicalizar. Leído 24-dic-2026.
7. Filtros: https://developers.google.com/crawling/docs/faceted-navigation (18-dic-2025). Pueden crear "infinite URL spaces". Leído 24-dic-2026.
8. Direcciones: https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites (10-dic-2025). Fragmentos, parámetros y canonical de variantes. Leído 24-dic-2026.
9. Estructura del sitio: https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure (10-dic-2025). Enlaces entre categorías y fichas. Leído 24-dic-2026.
10. Paginación: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading (10-dic-2025). Leído 24-dic-2026.
11. Títulos: https://developers.google.com/search/docs/appearance/title-link (10-dic-2025). Sin límite de longitud. Leído 24-dic-2026.
12. Normas de datos estructurados: https://developers.google.com/search/docs/appearance/structured-data/sd-policies. Google "does not guarantee" que aparezcan. Leído 24-dic-2026.
13. Negocio local: https://developers.google.com/search/docs/appearance/structured-data/local-business (8-sep-2026). Usar el subtipo más concreto. Leído 24-dic-2026.
14. Datos de producto en Google: https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google (10-dic-2025). El feed es obligatorio para la pestaña Shopping. Leído 24-dic-2026.
15. Funciones con IA: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide. "Structured data isn't required for generative AI search". Leído 24-dic-2026.
16. Novedades de la documentación: https://developers.google.com/search/updates (11-dic-2026). 25-mar-2024: se añade `3DModel`. Leído 24-dic-2026.

**Google Merchant Center, Search Console y perfil de empresa**

17. Especificación de datos: https://support.google.com/merchants/answer/7052112?hl=en. `virtual_model_link`: "available only in the US", 15 MB, 2K; `item_group_id`, `material`, medidas. Leído 24-dic-2026.
18. Atributo 3D: https://support.google.com/merchants/answer/13674896?hl=en. Formatos, revisión de hasta 2 semanas, solo EE. UU. Leído 24-dic-2026.
19. 3D y AR en Google: https://support.google.com/merchants/answer/13675100?hl=en. EE. UU., Canadá, Australia, Japón e India; AR solo en fichas gratuitas. Leído 24-dic-2026.
20. Informe de rendimiento: https://support.google.com/webmasters/answer/7576553?hl=en. Tipos Web, multimodal e Image. Leído 24-dic-2026.
21. Informes de tienda: https://support.google.com/webmasters/answer/12660034?hl=en. Product snippets, Merchant listings y Merchant opportunities. Leído 24-dic-2026.
22. Posición local: https://support.google.com/business/answer/7091?hl=en. "There's no way to request or pay for a better local ranking". Leído 24-dic-2026.

**schema.org**

23. https://schema.org/Product (`width`, `height`, `depth`, `material`, `subjectOf`), https://schema.org/ProductGroup, https://schema.org/3DModel, https://schema.org/FurnitureStore y https://schema.org/QuantitativeValue. Leído 24-dic-2026.

**Fuera de la guía:** una página de Merchant Center (13671720) dice que los productos con imagen 3D tienen un 50 % más de interacción. No da estudio, muestra ni fecha: no se cita. La página 6324500 devolvió un 404.

## SERP gaps

SERP US de "furniture store seo" (pack de Ahrefs). Abiertas hoy: #1, #2, #3, #5, #6, #7 y #8. No abiertas: #9 (therankgeniuses.com no respondió) y los tres vídeos de YouTube del #10.

| Pos. | Página                    | Qué cubre                                                                               | Qué le falta                                                                    |
| ---- | ------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 1    | seopital.co (30-ene-2025) | Palabras clave, on-page, local, contenido, enlaces y KPI. Nombra marcado y 3D de pasada | Aún habla de "Google My Business"; sin ejemplo de marcado, variantes ni filtros |
| 2    | top-seos.com              | Directorio de agencias; dos resultados al abrirlo                                       | No enseña nada                                                                  |
| 3    | santhyainfotech.com       | Lista general: palabras clave, velocidad, UX, local                                     | Consejos que valen para cualquier tienda                                        |
| 5    | blueport.com              | Ficha de producto: textos, encabezados, nombres de imagen, alt, canonical en una línea  | Sin acabados, filtros ni datos estructurados con ejemplo                        |
| 6    | smithersofstamford.com    | Experiencia de un dueño de tienda; recomienda a su agencia                              | Cuenta resultados, no pasos                                                     |
| 7    | en.site-ok.com            | Página de venta con planes de precio                                                    | Es una oferta                                                                   |
| 8    | inboundblogging.com       | Lista de agencias; se pone la primera                                                   | No enseña a hacerlo                                                             |

Recuento en el HTML de las siete: `ProductGroup` y "Merchant" aparecen 0 veces en todas. Ninguna cita la documentación de Google Search Central por su nombre.

Hueco: ninguna explica qué hacer con acabados, filtros y canonical, que es lo propio de una tienda de muebles. Ninguna dice qué documenta Google sobre 3D ni en qué países. Tres de las siete venden servicios o listan agencias, y la #6 recomienda la suya; una guía para el dueño, con fuentes y un ejemplo que se puede copiar, no está.

Las SERP de España y Alemania no están en el pack: PENDIENTE mirarlas antes de localizar.

## Creatives

**Hero.** `/blog/illustrations/furniture-store-seo/hero.webp`. Objeto: cómoda alta de cajones pequeños en nogal. Prompt (estilo A2):

> Dark, technical 3D render, 16:9, 1280x720. A single tall, narrow chest with twelve small drawers in two columns, simple round wooden knobs and short tapered legs, seen at a slight three-quarter angle, split vertically in two: the left half in real walnut with visible straight grain and a satin finish; the right half in matte grey clay covered by a fine white wireframe mesh that follows the same drawers and knobs. White rim light, charcoal-to-black radial gradient background, dark glossy floor with a soft contact shadow. One accent colour only, the warm brown of the walnut. All drawers closed, drawer fronts blank. No text, UI, numbers, logos, measurements or people.

Pie: "Illustration, not an easyrender result: a walnut chest, half in its material and half as a mesh."

1. **Diagrama `furniture-url-map`** (nuevo): portada, tipo, tipo + material y ficha con dos acabados; al lado, los filtros con una barrera. Marca qué se indexa y a dónde apunta la canonical. Fuente: pasos 1 a 3. Distinto de `finish-variant-sync`, que enseña lo que cambia en la ficha.
2. **Diagrama `filter-url-count`** (nuevo): cinco filtros que se multiplican hasta 15.876. Fuente: cálculo de First-hand data.
3. **Imagen real `product-image-ratios`**: render nuevo en Blender de `apps/web/public/showcase/table.glb`, visto desde arriba en ángulo, con los tres recortes que pide Google (16:9, 4:3 y 1:1). La vista lateral y la ambientada de esa mesa ya están usadas; esta no aparece en `apps/web/lib/blog/images.ts`.
4. **Captura real `jsonld-parse-error`**: terminal con la coma de más y el mensaje de `json.tool`, y debajo el bloque corregido. Fuente: prueba de First-hand data, sin rutas ni usuario.
5. **Captura real `rich-results-test`**: el ejemplo en la prueba de Google. PENDIENTE: la hace una persona.
6. **Tabla `google-3d-requirements`** en HTML: formato, peso, texturas, países, fichas gratuitas y anuncios. Fuente: paso 7.

## Outline and FAQ

Intro (40-60 palabras, respuesta directa): el SEO de una tienda de muebles empieza por tres decisiones: qué categorías merecen página, qué hacer con los filtros y cómo dar una dirección a cada acabado. Después van las imágenes, los datos de producto y la búsqueda local.

1. **Which pages does a furniture store need?** Tipo, estancia, material y medida: cuáles se indexan.
2. **What should you do with filters?** El cálculo y los dos caminos de Google.
3. **How do you handle finishes and canonical URLs?** Una ficha con selector o una por acabado.
4. **What should a product title and URL say?** Fórmula con ejemplo y lo que hay que evitar.
5. **How do you get furniture photos into Google Images?** Etiqueta, nombre, alt, proporciones y sitemap.
6. **Which product data should you add?** `ProductGroup` completo, listo para copiar, y campos del feed.
7. **Does a 3D model help furniture SEO?** Lo que Google documenta, dónde y lo que no dice.
8. **How do you show up for local searches?** Perfil, página de tienda y `FurnitureStore`.
9. **What goes wrong, and how do you fix it?** Tabla de errores.
10. **How do you know it is working?** Informes y qué decidir con cada uno.

**FAQ**

- How long does SEO take for a furniture store? (Sin plazo inventado: Google habla de varios días para rastrear; el efecto en ventas no se promete.)
- Do I need a separate page for every colour or wood? (Una dirección sí, una ficha separada no siempre.)
- Do 3D models improve Google rankings? (Google no lo dice en las páginas leídas; explica dónde puede mostrarlos.)
- Can I do furniture store SEO without an agency? (Qué puede hacer el dueño y qué pide ayuda técnica.)
- Do I need Merchant Center if I have product markup? (No para la búsqueda; sí para la pestaña Shopping.)

**Enlaces**

- Enlaza a: `furniture-product-page-best-practices` (qué va dentro de la ficha), `furniture-photography` (las fotos), `compress-glb` (bajar el peso del modelo), `3d-models-for-ecommerce` (por qué piezas empezar) y la página de producto `/ecommerce`.
- Deben enlazarla: puestos el 26-dic-2026, ver "SEO e interlinking (fase 4)".
- No repetir: la lista de medidas, el orden de la galería, los 500 × 500 píxeles de Merchant Center y los tamaños de Shopify. Ya están en `furniture-product-page-best-practices`.

## SEO e interlinking (fase 4)

26-dic-2026. Las búsquedas salen de una herramienta que solo da resultados de EE. UU. y sin posiciones. **Las páginas de resultados de España y Alemania siguen sin verse**: lo de abajo sobre otros idiomas es orientativo.

**Búsquedas y qué sale**

| Búsqueda                                 | Qué sale                                                                        | Para esta guía                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| furniture store seo                      | Guías de agencias (Embarque, LinkGraph, WebFX, SeoProfy) y páginas de servicio  | Keyword principal. Encaja y es alcanzable                    |
| seo for furniture stores                 | Casi las mismas páginas                                                         | La misma página, con la frase en la descripción              |
| digital marketing for furniture business | Listas de anuncios, redes, correo y SEO (WebFX, LocaliQ, Cylindo, Plytix)       | Otra intención. Solo una pregunta en la FAQ, no una sección  |
| es, de                                   | Ranktracker, Shopify y artículos generales de SEO para tiendas online           | Pocas guías propias del sector en lo que se ve desde EE. UU. |
| fr, it, pt                               | Artículos generales de Shopify y de herramientas; en pt, casi todo es de Brasil | Igual                                                        |

Embarque (30-mar-2026), abierta entera: trata filtros y canonical por encima, y no menciona `robots.txt`, acabados, `ProductGroup`, Merchant Center ni 3D. SeoProfy devolvió un 403 y no se ha leído. Lo que ellas sí tienen y esta guía no: enlaces desde otras webs, y la búsqueda local al principio.

**Propuestas para el inglés** (aplicadas, salvo lo que se indica en "Extensión")

- Título y H1: `Furniture store SEO: what to fix first, and how`.
- Descripción con "SEO for furniture stores".
- Apertura que manda a la búsqueda local a quien vende sobre todo en su tienda física.
- H2 con las palabras que se buscan: "canonical URLs", "local SEO", "your SEO".
- FAQ: cambiar "Do 3D models improve Google rankings?", que repite su sección, por una sobre marketing digital.
- Un punto sobre enlaces en la parte local, con la página de Google sobre "prominence" como fuente.

**Extensión.** Se queda entera: cada sección resuelve una tarea distinta y ninguna sobra. De la tabla de errores salen dos filas que repetían lo ya dicho; se conservan la del acabado roble y la frase sobre texturas, porque dicen qué hacer.

**Reparto entre páginas**

| Página                                  | Su trabajo                                           | Roce                                                                                                                  |
| --------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `furniture-store-seo`                   | que Google encuentre categorías, fichas y tienda     |                                                                                                                       |
| `furniture-product-page-best-practices` | qué ve el comprador en la ficha                      | Las dos piden una dirección por acabado y citan la misma página de Google. Allí se prueba; aquí se elige la canonical |
| `3d-models-for-ecommerce`               | si el 3D compensa, archivos y por qué piezas empezar | Ninguno: no habla de Google como buscador                                                                             |
| `furniture-photography`                 | cómo hacer las fotos                                 | Solo el margen alrededor de la pieza; aquí, por el recorte cuadrado                                                   |
| `product-photography-for-ecommerce`     | equipo, luz y requisitos de Amazon y Shopify         | El mismo consejo de dejar margen, en una frase                                                                        |
| `shopify-3d-models`                     | subir el modelo a Shopify                            | Ninguno                                                                                                               |
| `augmented-reality-in-retail`           | tipos de AR y ejemplos                               | Los países de `virtual_model_link` salen en las dos. El detalle es de esta guía                                       |

**Slugs y H1 propuestos.** Se confirman los cinco slugs del brief.

| Idioma | Slug                          | H1                                                  |
| ------ | ----------------------------- | --------------------------------------------------- |
| en     | `furniture-store-seo`         | Furniture store SEO: what to fix first, and how     |
| es     | `seo-para-tiendas-de-muebles` | SEO para tiendas de muebles: por dónde empezar      |
| de     | `seo-moebelhaus`              | SEO für Möbelhäuser und Möbelshops: so fängst du an |
| fr     | `seo-magasin-de-meubles`      | SEO pour magasin de meubles : par où commencer      |
| it     | `seo-negozio-di-arredamento`  | SEO per negozi di arredamento: da dove iniziare     |
| pt-PT  | `seo-para-lojas-de-moveis`    | SEO para lojas de móveis: por onde começar          |

- es y de: son las frases con demanda medida en la tabla de arriba. En alemán, "Möbelhaus" suena a tienda grande; por eso el H1 añade "Möbelshops".
- it: "arredamento" y "mobili" se usan las dos. El slug lleva la primera, y "negozio di mobili" entra en la descripción y en un enlace.
- fr, it y pt: sin datos de demanda. Son la forma natural, no una keyword comprobada.

**Enlaces hacia esta guía**, tres por idioma, puestos el 26-dic-2026, siempre como último párrafo de la sección:

- `furniture-product-page-best-practices`, "How do you make the finish selector change everything?": dirección principal y filtros.
- `3d-models-for-ecommerce`, "3D models for furniture stores: where to start": cómo llega la gente a la ficha.
- `furniture-photography`, "What should you check before publishing?": nombre de archivo y texto alternativo.

**Enlaces que salen, para traducir**

| en                                             | es                                    | de                                         | fr                                      | it                                           | pt                                              |
| ---------------------------------------------- | ------------------------------------- | ------------------------------------------ | --------------------------------------- | -------------------------------------------- | ----------------------------------------------- |
| `/learn/furniture-product-page-best-practices` | `/es/guias/ficha-de-producto-muebles` | `/de/ratgeber/produktseite-moebel`         | `/fr/guides/fiche-produit-meuble`       | `/it/guide/scheda-prodotto-arredamento`      | `/pt/guias/ficha-de-produto-de-moveis`          |
| `/learn/furniture-photography`                 | `/es/guias/fotografia-de-muebles`     | `/de/ratgeber/moebelfotografie-onlineshop` | `/fr/guides/photographier-des-meubles`  | `/it/guide/fotografare-mobili-per-ecommerce` | `/pt/guias/fotografar-moveis-para-venda-online` |
| `/learn/compress-glb`                          | `/es/guias/comprimir-glb`             | `/de/ratgeber/glb-komprimieren`            | `/fr/guides/compresser-glb`             | `/it/guide/comprimere-glb`                   | `/pt/guias/comprimir-glb`                       |
| `/learn/how-to-make-a-3d-model`                | `/es/guias/como-hacer-un-modelo-3d`   | `/de/ratgeber/3d-modell-erstellen`         | `/fr/guides/comment-faire-un-modele-3d` | `/it/guide/come-creare-un-modello-3d`        | `/pt/guias/como-criar-um-modelo-3d`             |
| `/learn/3d-models-for-ecommerce`               | `/es/guias/modelos-3d-para-ecommerce` | `/de/ratgeber/3d-modelle-fuer-onlineshops` | `/fr/guides/modeles-3d-e-commerce`      | `/it/guide/modelli-3d-ecommerce`             | `/pt/guias/modelos-3d-para-ecommerce`           |
| `/ecommerce`                                   | `/es/ecommerce`                       | sin publicar                               | sin publicar                            | sin publicar                                 | sin publicar                                    |

La página de tiendas solo está publicada en inglés y español (`apps/web/lib/seo/routes.ts`). En los otros cuatro idiomas, la frase del botón enlaza a la guía de Shopify, que sí explica cómo se ve el modelo en la ficha: `/de/ratgeber/3d-modelle-shopify`, `/fr/guides/modeles-3d-shopify`, `/it/guide/modelli-3d-shopify`, `/pt/guias/modelos-3d-shopify`. El texto del enlace cambia: ya no es "nuestra página para tiendas".

Los enlaces internos de la página (`#...`) se rehacen con el encabezado traducido.

## Depth gate

26-dic-2026, revisor independiente (`claude-opus-5-6`). Primer veredicto: FAIL con ocho puntos: aviso de `noindex` antes de la regla y no después; qué filtros usa cada plataforma; regla por categoría con barra final e idiomas; el JSON vale para una ficha con selector y no para una por acabado; `material`, `item_group_title` y 500 × 500 en el feed; dónde se atasca el dueño la primera tarde; la fila del acabado único, que contradecía la canonical; y etiquetas de criterio propio. Aplicados los ocho: **PASS**.

Los parámetros de WooCommerce y PrestaShop se confirmaron en su código público, no en una tienda real.

Sin comprobar: el ejemplo de datos en la prueba de resultados enriquecidos de Google (la guía lo dice) y ninguna tienda real de las tres plataformas.

## Native review

26-dic-2026. Cada idioma lo revisó un agente distinto del que lo escribió (`claude-opus-5-6`).

| Idioma | Veredicto | Lo principal que cambió                                                              |
| ------ | --------- | ------------------------------------------------------------------------------------ |
| es     | PASS      | Encabezados como se busca en español; "primera línea `Disallow`"                     |
| de     | PASS      | `noindex` antes de la regla, sin ambigüedad; `item_group_id` obligatorio en Alemania |
| fr     | PASS      | "Fermer les filtres à Google"; "proéminence" explicada                               |
| it     | PASS      | Una advertencia que se leía como instrucción ("Aggiungi un secondo gruppo")          |
| pt-PT  | PASS      | "abuso de doorways, ou páginas de passagem"; nombres de Google en los dos idiomas    |

De las revisiones salieron dos cambios para los seis idiomas: "la primera línea `Disallow`" y la remisión a la sección de filtros, con `noindex` primero, en la tabla de fallos.

Sin confirmar en una cuenta real: varios nombres de los informes de Search Console en es, de, fr, it y pt-PT. El texto lo resuelve dando las dos variantes o describiendo el informe.
