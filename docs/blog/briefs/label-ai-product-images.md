# label-ai-product-images

## Intent and goals

Fecha: sin asignar (la decide Jorge)

- Topic: photography
- Título EN propuesto: `How to label AI-generated product images in your store`
- Descripción EN propuesta: `What the EU AI Act, Google, Amazon, Etsy and Meta ask of AI product images, which metadata to write, and how to check that it survives export.`

| Idioma     | Keyword                                  | Volumen / KD                                                                | Slug                                  |
| ---------- | ---------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------- |
| en         | ai image metadata                        | 40 / 0 (US)                                                                 | label-ai-generated-product-images     |
| en         | ai generated image metadata              | 0 / sin dato (US)                                                           | (misma página)                        |
| en         | ai generated product images              | 200 / 67 (US), apoyo: la intención principal es de `ai-product-photography` | (misma página)                        |
| es         | etiquetar imágenes de producto con ia    | sin dato                                                                    | etiquetar-imagenes-de-producto-con-ia |
| de         | ki bilder kennzeichnungspflicht          | 300 / 31 (DE)                                                               | ki-produktbilder-kennzeichnen         |
| de         | ki bilder kennzeichnen                   | 100 / sin dato (DE)                                                         | (misma página)                        |
| fr         | image générée par ia mention obligatoire | 40 / sin dato (FR)                                                          | mention-image-generee-par-ia          |
| it         | etichettare immagini prodotto ia         | sin dato                                                                    | etichettare-immagini-prodotto-ia      |
| pt (pt-PT) | rotular imagens de produto com ia        | sin dato                                                                    | rotular-imagens-de-produto-com-ia     |

**Intención.** Quien vende online ya usa imágenes hechas o editadas con IA y quiere saber tres cosas: si la ley le obliga a avisar, qué le pide cada plataforma y qué dato escribir en el archivo. En alemán y francés la búsqueda es legal ("Pflicht", "obligatoire"), así que esas versiones abren con la ley. En inglés manda la búsqueda de metadatos.

Tres preguntas que la guía contesta con esas mismas palabras:

1. "What metadata should AI-generated product images carry?"
2. "What should I consider before using AI to update product page imagery?"
3. "How much daily quality control does AI-generated product imagery need?"

**Objetivos del lector y cómo los mide**

1. Clasificar cada imagen del catálogo en una de cuatro clases. Medida: cero imágenes sin clase en su hoja de catálogo.
2. Que el archivo publicado conserve el dato de IA. Medida: descarga la imagen desde la ficha, no desde su disco, y lee `DigitalSourceType`.
3. Saber qué imágenes llevan aviso visible. Medida: cada imagen que puede confundir sobre el producto tiene aviso junto a ella, o se ha retirado.

**Aviso obligatorio en la guía:** "This is not legal advice." En la intro y al cerrar la parte legal.

## Methods

### 1. Separar las tres capas antes de tocar nada

| Capa           | Qué es                                    | Quién la fija                                 |
| -------------- | ----------------------------------------- | --------------------------------------------- |
| Ley            | Artículo 50 del Reglamento (UE) 2024/1689 | La UE; se aplica desde el 2 de agosto de 2026 |
| Plataforma     | Condición para publicar allí              | Google Merchant Center, Amazon, Etsy, Meta    |
| Buena práctica | Lo que evita una duda del comprador       | La tienda                                     |

Conviene no mezclarlas. Una imagen puede no necesitar aviso legal y sí necesitar el metadato de Google.

### 2. Saber a quién obliga la ley

| Apartado               | A quién                                                                                                       | Qué pide                                                                                                                                                                      | Desde cuándo                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 50(2)                  | Proveedor: quien ofrece el sistema que genera                                                                 | Marca legible por máquina y detectable en la salida                                                                                                                           | 2 ago 2026; los sistemas ya en el mercado antes de esa fecha tenían hasta el 2 dic 2026 (art. 111(4)) |
| 50(4), primer párrafo  | Responsable del despliegue ("deployer"): quien usa la IA bajo su autoridad, salvo uso personal no profesional | Decir que la imagen es artificial o está manipulada, si es un "deep fake"                                                                                                     | 2 ago 2026, sin aplazamiento                                                                          |
| 50(4), segundo párrafo | Deployer                                                                                                      | Solo texto sobre asuntos de interés público. Las descripciones de producto quedan fuera en el ejemplo de la Comisión, salvo afirmaciones de salud, seguridad o sostenibilidad | 2 ago 2026                                                                                            |
| 50(5)                  | Ambos                                                                                                         | Aviso claro y distinguible, a más tardar en la primera exposición, y accesible                                                                                                | 2 ago 2026                                                                                            |

- La tienda que usa una herramienta de IA para sus fotos es, en general, deployer. La empresa que ofrece el generador con su nombre es proveedor.
- Si la tienda encarga el anuncio a una agencia y no decide si se usa IA ni cómo, la Comisión no la considera deployer (punto 250).
- Alcance: también una tienda de fuera de la UE si el resultado del sistema se usa en la Unión (art. 2(1)(c)).
- Qué cambió en 2026: el Reglamento (UE) 2026/1744 ("Digital Omnibus on AI", DO 24-jul-2026) añadió el plazo hasta el 2-dic-2026 para el 50(2). No retrasó el 50(4).
- Multas: hasta 15 M€ o el 3 % de la facturación mundial, la mayor de las dos; para pymes, la menor (art. 99).

### 3. Decidir si la imagen es un "deep fake" de producto

Suena a vídeo falso de un político, pero la definición incluye objetos, y las directrices de la Comisión ponen ejemplos de publicidad.

| Caso                                                                  | Lectura según las directrices C/2026/6005            | Qué hacer                                                      |
| --------------------------------------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| Imagen generada que hace ver el producto distinto o mejor que el real | Ejemplo expreso de deep fake                         | No publicarla. Etiquetarla no arregla un producto mal mostrado |
| Imagen generada, realista, fiel al producto                           | Caso a caso. El fotorrealismo por sí solo no decide  | Aviso visible por prudencia y metadato                         |
| Producto real sobre fondo generado que no confunde sobre el producto  | Ejemplo expreso de lo que NO es deep fake            | Metadato si la plataforma lo pide; nota visible opcional       |
| Color, ruido, recorte, extender o cambiar fondo con fin estético      | "Likely to have only a minor impact", según contexto | Comprobar que el color sigue siendo el del producto            |

- No hace falta intención de engañar: la prueba es objetiva (punto 114).
- El metadato no sustituye al aviso visible. El deployer no puede apoyarse en la marca legible por máquina (punto 117), y el aviso no vale escondido en condiciones o menús (punto 142).
- Las imágenes generadas antes del 2-ago-2026 no hay que etiquetarlas con efecto retroactivo; la Comisión anima a hacerlo (punto 154).
- Las directrices no son vinculantes: la interpretación última es del Tribunal de Justicia de la UE. Hay que decirlo en la guía.

### 4. Escribir el aviso visible

- Dónde: pegado a la imagen (pie o superposición), visible sin abrir nada, y también en el texto alternativo.
- Textos cortos propuestos (nuestros, no oficiales): "AI-generated image", "Real product, AI-generated background".
- La UE publica tres iconos gratuitos y opcionales: básico, "Fully AI-Generated" y "Partially AI-Modified". Usarlos no prueba por sí solo que cumples. La Comisión resume que el icono va incrustado en la imagen o en una superposición equivalente de la página, y que debe seguir visible al compartirla o descargarla.
- Coste: minutos por plantilla si el aviso es un campo de la imagen; horas si se incrusta a mano en cada archivo. Un aviso incrustado choca con la norma de Merchant Center contra textos superpuestos en la imagen principal: ponlo en la página, no dentro del archivo del feed.

### 5. Elegir el valor de `DigitalSourceType`

El campo es de IPTC, va en el bloque XMP y su valor es una dirección completa: `http://cv.iptc.org/newscodes/digitalsourcetype/<código>`.

| Cómo se hizo la imagen                                                    | Código                                 | Nota                                                                                                       |
| ------------------------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Foto de cámara sin edición                                                | `digitalCapture`                       | No es IA                                                                                                   |
| Foto con retoque humano, sin herramientas generativas                     | `humanEdits`                           | Sustituye a `minorHumanEdits`, retirado                                                                    |
| Foto con enfoque o reducción de ruido por algoritmo                       | `algorithmicallyEnhanced`              | No cambia el contenido principal                                                                           |
| Foto real con zona rellenada, fondo generado o ampliada con IA generativa | `compositeWithTrainedAlgorithmicMedia` | IPTC: "Edited using Generative AI"                                                                         |
| Montaje de varios elementos, al menos uno generado                        | `compositeSynthetic`                   | Merchant Center lo nombra                                                                                  |
| Imagen creada entera por un modelo, a partir de texto                     | `trainedAlgorithmicMedia`              | "Created using Generative AI"                                                                              |
| Vista nueva redibujada entera por un modelo a partir de una foto real     | `trainedAlgorithmicMedia`              | Interpretación nuestra: la foto fue la referencia, pero ningún píxel es de cámara. IPTC no da este ejemplo |
| Render 3D hecho a mano, sin IA                                            | `digitalCreation`                      | No es IA                                                                                                   |

**Desajuste que hay que contar.** Google Search documenta los cuatro valores de IA, incluido `compositeWithTrainedAlgorithmicMedia`. La página de Merchant Center nombra tres: `TrainedAlgorithmicMedia`, `CompositeSynthetic` y `AlgorithmicMedia`. Para una foto real con fondo generado que va a un feed, `compositeSynthetic` está en las dos listas y su definición encaja. Qué hace Merchant Center con el cuarto valor: PENDIENTE (preguntar a su soporte).

IPTC añadió además cuatro campos en 2025.1: AI System Used, AI System Version Used, AI Prompt Information y AI Prompt Writer Name. Son opcionales. No pongas en el prompt nada que no quieras público: la imagen se puede descargar.

### 6. Escribirlo y leerlo

ExifTool es la herramienta de referencia y conoce el campo como `XMP-iptcExt:DigitalSourceType`. Comando propuesto, **sin ejecutar por nosotros (PENDIENTE)**:

```
exiftool -XMP-iptcExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia" product.jpg
exiftool -XMP-iptcExt:DigitalSourceType product.jpg
```

Sí hemos ejecutado la escritura con `sharp` (`withXmp`) y la lectura buscando el valor en el archivo: ver First-hand data.

### 7. Conseguir que sobreviva a la exportación

Es donde se pierde. Redimensionar o convertir a WebP borra el dato en muchas herramientas si no se pide lo contrario.

| Herramienta           | Por defecto                                                | Para conservarlo                     |
| --------------------- | ---------------------------------------------------------- | ------------------------------------ |
| sharp (Node)          | Se pierde                                                  | `.keepMetadata()`                    |
| Pillow (Python)       | Se pierde                                                  | `xmp=im.info.get("xmp")` en `save()` |
| cwebp                 | Se pierde                                                  | `-metadata all`                      |
| ffmpeg                | Se pierde                                                  | No probado: usar otra herramienta    |
| sips (macOS)          | Se conserva                                                | Nada                                 |
| WordPress con Imagick | Su código protege los perfiles IPTC y XMP al redimensionar | Nada, según el código. No probado    |
| WordPress con GD      | La documentación dice que GD siempre borra los perfiles    | Cambiar a Imagick                    |

Orden recomendado: exporta, convierte y **escribe el metadato en el último paso**, sobre el archivo que se sube. Después descarga el archivo desde la ficha publicada y vuelve a leerlo, porque el CDN puede recodificarlo.

### 8. Cumplir lo que pide cada plataforma

| Plataforma                         | Qué pide hoy                                                                                                                                                         | Tipo                    |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Google Merchant Center             | Metadato de IA en toda imagen creada con IA generativa; no borrarlo. Títulos y descripciones con IA, en `structured_title` y `structured_description`                | Obligatorio             |
| Amazon (guía de imágenes, EE. UU.) | Solo nombra a personas fotorrealistas generadas enteras: palabra clave `contains-synthetic-performer` en `dc:subject`. Toda imagen debe representar bien el producto | Obligatorio en ese caso |
| Etsy                               | Al menos una foto real sin editar del artículo, sobre fondo real. IA permitida en el resto si es fiel                                                                | Obligatorio             |
| Etsy                               | Contar en la descripción que hay imágenes editadas                                                                                                                   | Recomendación           |
| Meta (anuncios)                    | Añade ella misma "AI info" si detecta creación o edición importante con IA, también de terceros                                                                      | Automático              |

### 9. Qué pensar antes de usar IA en las fotos de una ficha (pregunta 2)

Cinco comprobaciones, en este orden:

1. ¿Qué va a cambiar, el fondo o el producto? Si cambia el producto, haz una foto.
2. ¿Tienes una foto real del mismo artículo y acabado para comparar?
3. ¿Dónde se publica? Cada destino tiene su fila en la tabla anterior.
4. ¿Tu cadena de exportación conserva el metadato? Pruébalo con un archivo antes de hacer cien.
5. ¿Quién aprueba y dónde queda escrito? Guarda original, versión publicada, herramienta, fecha y valor IPTC.

### 10. Cuánto control de calidad al día (pregunta 3)

No hay cifra oficial. Depende de cuántas imágenes nuevas entran, no del tamaño del catálogo. Rutina propuesta (nuestra):

- **Todas, una a una:** la imagen principal, la de cada variante y cualquiera en la que la IA haya redibujado el producto. Se compara con la foto real: forma, número de piezas, color, material, texto y logo.
- **Muestra:** imágenes en las que solo cambió el fondo con la misma receta.
- **Automático en todas:** que exista `DigitalSourceType` y que el aviso visible esté donde toca.

Tamaño de la muestra, por cálculo (muestra al azar, fallos independientes): imágenes que hay que mirar para tener un 95 % de probabilidad de ver al menos un fallo.

| Si falla una de cada | Hay que mirar |
| -------------------- | ------------- |
| 10                   | 29            |
| 20                   | 59            |
| 50                   | 149           |
| 100                  | 299           |

Con lotes pequeños sale más barato mirarlas todas. Si aparece un fallo, se para el lote y se revisa entero.

**Coste y límites de cada vía**

| Vía                             | Tiempo                           | Cuándo falla                          |
| ------------------------------- | -------------------------------- | ------------------------------------- |
| Metadato con script al exportar | Una tarde de montaje; luego nada | Si el CMS o el CDN recodifica después |
| Metadato a mano                 | Un minuto por imagen             | Catálogos de cientos: se olvida       |
| Solo aviso visible              | Rápido                           | No cumple con Merchant Center         |
| Solo metadato                   | Rápido                           | El comprador no lo ve                 |

Los tiempos son estimaciones de trabajo, no medidas: el redactor los quita o los mide.

## Errors

| Síntoma                                                                    | Causa                                                     | Arreglo                                                                                            |
| -------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| La imagen salió del generador con el dato y en la web no está              | El paso de redimensionar o convertir a WebP lo borró      | Activar la opción de conservar metadatos o escribirlo en el último paso; leer el archivo publicado |
| El lector de EXIF dice "sin datos" en una imagen etiquetada                | El campo va en XMP y ese lector solo mira EXIF            | Leer con una herramienta que muestre XMP                                                           |
| El valor está escrito como "AI generated" y ninguna plataforma lo reconoce | Texto libre en lugar de la dirección del vocabulario IPTC | Usar `http://cv.iptc.org/newscodes/digitalsourcetype/...` completa                                 |
| Foto real con fondo generado marcada como creada entera con IA             | Se aplicó un solo valor a todo el lote                    | Asignar el valor por tipo de imagen, con la tabla del paso 5                                       |
| Foto recortada o con fondo borrado marcada como IA                         | Se confunde edición con generación                        | `humanEdits` o `algorithmicallyEnhanced` si no intervino una herramienta generativa                |
| El aviso está en las condiciones de venta                                  | Se trató como texto legal                                 | Moverlo junto a la imagen, visible en la primera exposición                                        |
| La imagen lleva aviso, pero el producto tiene otro color                   | Se creyó que el aviso cubre el error                      | Retirarla. La norma de prácticas comerciales desleales se aplica igual                             |
| Etsy pide una foto real del artículo                                       | Todas las imágenes del anuncio están editadas con IA      | Añadir una foto sin editar sobre fondo real; no tiene que ser la primera                           |
| El texto "AI" está pintado dentro de la imagen principal del feed          | Aviso incrustado en el archivo                            | Archivo limpio con metadato en el feed y aviso en la página                                        |
| Se borran todos los metadatos para quitar el GPS                           | Limpieza completa por privacidad                          | Borrar solo la ubicación y los datos privados; conservar la procedencia de IA                      |

## First-hand data

**Lo que hay.** Prueba local del 24-dic-2026 con una imagen propia: una mesa simple de rectángulos marrones sobre blanco, 1600×1600, generada desde un SVG. No usa ninguna foto ni servicio externo. Se escribió `trainedAlgorithmicMedia` en XMP y se pasó por cinco herramientas.

Receta para repetirla (la carpeta de trabajo es temporal):

```js
// sharp 0.35.5, libvips 8.18.7. xmp = paquete XMP con Iptc4xmpExt:DigitalSourceType
await sharp(Buffer.from(svg)).withXmp(xmp).jpeg({ quality: 90 }).toFile('test.jpg');
await sharp('test.jpg').resize(800).webp().toFile('sharp-default.webp');
await sharp('test.jpg').resize(800).keepMetadata().webp().toFile('sharp-keep.webp');
```

```python
# Pillow 11.3.0
im.save('pil-default.webp', quality=85)
im.save('pil-xmp.webp', quality=85, xmp=im.info.get('xmp'))
```

```
sips -Z 800 test.jpg --out sips-resize.jpg
sips -s format png test.jpg --out sips-convert.png
cwebp -quiet -q 85 test.jpg -o cwebp-default.webp
cwebp -quiet -q 85 -metadata all test.jpg -o cwebp-all.webp
ffmpeg -loglevel error -y -i test.jpg -vf scale=800:-1 ffmpeg-resize.jpg
```

Lectura: búsqueda de `digitalsourcetype/<código>` en los bytes de cada archivo.

| Archivo                                      | Bytes                   | Valor leído             |
| -------------------------------------------- | ----------------------- | ----------------------- |
| test.jpg (original)                          | 21.787                  | trainedAlgorithmicMedia |
| sharp-default.jpg / .webp                    | 7.634 / 1.882           | ninguno                 |
| sharp-keep.jpg / .webp / .avif               | 8.252 / 2.498 / 1.610   | trainedAlgorithmicMedia |
| pil-default.jpg / .webp / .png               | 16.187 / 5.520 / 13.556 | ninguno                 |
| pil-xmp.jpg / .webp                          | 16.615 / 5.942          | trainedAlgorithmicMedia |
| cwebp-default.webp                           | 5.520                   | ninguno                 |
| cwebp-all.webp                               | 5.942                   | trainedAlgorithmicMedia |
| sips-resize.jpg / convert.png / convert.heic | 19.568 / 42.102 / 7.443 | trainedAlgorithmicMedia |
| ffmpeg-resize.jpg                            | 7.567                   | ninguno                 |

Resultado: con sus opciones por defecto, cuatro de las cinco herramientas borran el dato (sharp, Pillow, cwebp y ffmpeg). El dato pesa poco: 422 bytes de diferencia en el WebP de cwebp. Versiones: cwebp 1.6.0, ffmpeg 8.1.1, sips-306, macOS 14.6.1.

El tamaño de la muestra del paso 10 sale de `ceil(ln(0,05) / ln(1 - p))`, calculado en local.

**Pendiente**

- PENDIENTE: ejecutar los dos comandos de ExifTool y pegar su salida. No está instalado en este equipo; hace falta permiso para descargarlo de exiftool.org.
- PENDIENTE: subir `test.jpg` a una tienda de prueba de Shopify y a un WordPress con GD y otro con Imagick, descargar la imagen servida y leer el dato. Hace falta una persona con acceso.
- PENDIENTE: revisión jurídica de la parte de ley (pasos 2 y 3) y de los términos oficiales en DE, FR, ES, IT y PT, tomados de la versión del Reglamento en cada idioma.

## Sources

Todas leídas el 24-dic-2026.

**Ley y Comisión Europea**

1. Reglamento (UE) 2024/1689, texto consolidado a 27-jul-2026: http://publications.europa.eu/resource/celex/02024R1689-20260727. Art. 50(2): "marked in a machine-readable format"; 50(4): "shall disclose that the content has been artificially generated or manipulated"; 50(5); art. 3(3), 3(4), 3(60); art. 2(1); art. 99; art. 111(4); art. 113, aplicación el 2-ago-2026. El consolidado es documental; el texto auténtico es el del Diario Oficial. Leído 24-dic-2026.
2. Reglamento (UE) 2026/1744, DO 24-jul-2026: http://publications.europa.eu/resource/celex/32026R1744. Añade el art. 111(4), plazo del 2-dic-2026 para el 50(2). Leído 24-dic-2026.
3. Directrices de la Comisión C/2026/6005: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C_202606005 (leídas en http://publications.europa.eu/resource/oj/C_202606005). Puntos 92, 113, 114, 116, 117, 142, 154, 237 y 250; "These Guidelines are non-binding". Leído 24-dic-2026.
4. Página de las directrices: https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations. "Article 50 of the AI Act applies from 2 August 2026." Leído 24-dic-2026.
5. Código de prácticas: https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content. Publicado el 10-jun-2026, voluntario; la Comisión lo considera "an adequate voluntary tool". Leído 24-dic-2026.
6. Iconos de la UE: https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content. Tres iconos, uso opcional. Leído 24-dic-2026.

**Plataformas**

7. Google Merchant Center, contenido con IA: https://support.google.com/merchants/answer/14743464?hl=en. "All images created using generative AI must contain meta data". Leído 24-dic-2026.
8. Google Merchant Center, `image_link`: https://support.google.com/merchants/answer/6324350?hl=en. Los usuarios pueden recibir la imagen original con sus metadatos: quitar los privados, no los de IA. Leído 24-dic-2026.
9. Google Search, metadatos de imagen: https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata. Lista los cuatro valores de IA. Leído 24-dic-2026.
10. Amazon, Product image guide: https://sellercentral.amazon.com/help/hub/reference/external/G1881. `contains-synthetic-performer`. Leído 24-dic-2026.
11. Etsy, requisitos de imagen (5-nov-2026): https://www.etsy.com/legal/policy/listing-image-requirements/253962679005. Una foto sin editar por anuncio. Leído 24-dic-2026.
12. Etsy, Seller Handbook (22-oct-2026): https://www.etsy.com/seller-handbook/article/1522733284810. Contarlo en la descripción es recomendación. Leído 24-dic-2026.
13. Meta, etiquetas en anuncios: https://www.meta.com/en-gb/help/artificial-intelligence/355108217670024/. Etiqueta imágenes "created or significantly edited"; no por cambiar tamaño o color. Leído 24-dic-2026.

**Metadatos y herramientas**

14. IPTC, vocabulario: https://cv.iptc.org/newscodes/digitalsourcetype/. Definiciones de los valores y valores retirados. Leído 24-dic-2026.
15. IPTC, guía de metadatos: https://iptc.org/std/photometadata/documentation/userguide/. El campo va solo en XMP; cuatro campos de IA nuevos en 2025.1. Leído 24-dic-2026.
16. C2PA, especificación técnica (consultada solo la parte de `digitalSourceType`): la página leída es la versión 2.2 y declara como actual https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html (PENDIENTE: abrir la 2.5 antes de enlazarla). Reutiliza los valores de IPTC dentro de un manifiesto firmado; para una imagen hecha con IA pone de ejemplo `trainedAlgorithmicMedia`. Leído 24-dic-2026.
17. ExifTool: https://exiftool.org/ (13.71, 23-dic-2026) y https://exiftool.org/TagNames/XMP.html (`DigitalSourceType`). Leído 24-dic-2026.
18. sharp: https://sharp.pixelplumbing.com/api-output/. "By default all metadata will be removed". Leído 24-dic-2026.
19. cwebp: https://developers.google.com/speed/webp/docs/cwebp. `-metadata`: por defecto, `none`. Leído 24-dic-2026.
20. WordPress: https://developer.wordpress.org/reference/hooks/image_strip_meta/ ("GD always strips profiles by default") y https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/ (protege `iptc` y `xmp`). Leído 24-dic-2026.

**No se pudieron abrir:** la página de EUR-Lex del Reglamento (devolvió una respuesta vacía; se usó la Oficina de Publicaciones de la UE) y las páginas de Meta en facebook.com/business/help y transparency.meta.com. Etsy menciona una ley de California sobre personas sintéticas: no se leyó la ley, así que queda fuera de la guía.

## SERP gaps

SERP US de "ai image metadata" (pack de Ahrefs). Abiertas hoy: #2, #3, #6, #7, #8 y #9. No abierta: #4 (Reddit devolvió una página vacía).

| Pos. | Página                                      | Qué cubre                                                                                   | Qué le falta                                                                                            |
| ---- | ------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 2    | promptingpixels.com/metadata                | Visor de prompts y ajustes de Stable Diffusion, ComfyUI y Midjourney                        | Nada sobre tiendas, IPTC ni obligaciones                                                                |
| 3    | github.com/Xypher7/ai-image-metadata-editor | Editor en HTML del formato Automatic1111                                                    | Su descripción no menciona `DigitalSourceType`                                                          |
| 6    | exifreader.com/ai-metadata-remover          | Quita marcas de IA; avisa de riesgos legales y nombra la norma de la UE para agosto de 2026 | La describe en futuro, no cita artículos ni separa proveedor y deployer. Enseña a quitar, no a escribir |
| 7    | numonic.ai/tools/metadata-inspector         | Visor por herramienta; avisa de que las redes borran metadatos                              | Nada de fichas de producto ni de qué valor usar                                                         |
| 8    | wedetect.ai/metadata-checker                | Lee EXIF, C2PA e IPTC `DigitalSourceType`                                                   | Solo lectura; no explica los valores                                                                    |
| 9    | paraben.com (blog forense)                  | Cómo sospechar de una imagen por sus metadatos                                              | Punto de vista forense, no de quien publica                                                             |

Hueco: ninguna de las seis dice qué valor corresponde a una foto real editada con IA, ni enseña qué exportación lo borra, ni junta ley, plataforma y buena práctica para un vendedor. La página de Google sobre Merchant Center se enlaza como fuente; no aparece en esta lista.

Las SERP de Alemania y Francia no están en el pack: PENDIENTE mirarlas antes de localizar, porque allí la búsqueda es legal.

## Creatives

**Hero.** `/blog/illustrations/label-ai-product-images/hero.webp`. Objeto: etiqueta de equipaje de piel, sin texto. Prompt (estilo A2):

> Dark, technical 3D render, 16:9, 1280x720. A single blank leather luggage tag with a short buckled strap, standing upright at a slight three-quarter angle, split vertically in two: the left half in real vegetable-tanned tan leather with visible grain, edge stitching and a small brass buckle; the right half in matte grey clay covered by a fine white wireframe mesh that follows the same shape. White rim light, charcoal-to-black radial gradient background, dark glossy floor with a soft contact shadow. One accent colour only, the warm tan of the leather. The tag face is completely blank. No text, UI, numbers, logos, measurements or people.

Pie: "Illustration, not an easyrender result: a blank leather tag, half in its material and half as a mesh."

1. **Diagrama `ai-label-decision`** (nuevo): tres preguntas en orden (¿intervino IA generativa?, ¿cambió el producto o solo el fondo?, ¿dónde se publica?) y cuatro salidas: nada, metadato, metadato y aviso, no publicar. Fuente: pasos 3, 5 y 8.
2. **Captura real `metadata-survival-terminal`**: terminal con la tabla de lectura de la prueba, nueve o diez líneas legibles. Fuente: se repite con la receta de First-hand data. Recortar nombre de usuario y rutas.
3. **Diagrama `metadata-export-path`** (nuevo): el archivo pasa por generar, redimensionar, convertir, CDN y ficha; se marca dónde se pierde el dato y dónde escribirlo. Fuente: paso 7.
4. **Captura real `visible-ai-label-example`**: ficha de ejemplo en HTML local con la nota "Real product, AI-generated background" bajo la imagen, a 375 px. Imagen: render nuevo en Blender de `apps/web/public/showcase/coffee-table.glb` en vista cenital sobre fondo de color. Esa vista no está en `apps/web/lib/blog/images.ts`; las del borde, el apoyo y la foto con modelo sí, y no se repiten. El fondo no será de IA: el pie dice "Example layout".
5. **Tabla visual `who-asks-what`**: ley, Google, Amazon, Etsy y Meta en filas; metadato, aviso visible y foto real en columnas. Fuente: paso 8. En HTML, no en imagen, para que se pueda leer y traducir.
6. Opcional: los tres iconos de la UE desde la página de la Comisión. Su página dice que cualquiera puede usarlos gratis y sin atribución. PENDIENTE: que una persona los descargue.

## Outline and FAQ

Intro (40-60 palabras, respuesta directa): escribe el valor IPTC que toca en cada imagen hecha con IA, compruébalo en el archivo publicado y añade un aviso visible cuando la imagen pueda pasar por una foto real del producto. "This is not legal advice."

1. **What metadata should AI-generated product images carry?** `DigitalSourceType` en XMP, con la tabla de valores.
2. **Do you have to label AI product images by law?** Artículo 50: proveedor, deployer, fechas y qué es un deep fake de producto.
3. **Which AI product images need a visible label?** Los cuatro casos con la lectura de la Comisión y dónde va el aviso.
4. **What do Google, Amazon, Etsy and Meta ask for?** Tabla: obligatorio, recomendado y automático.
5. **How do you write the metadata and check it?** Comandos y lectura.
6. **Why does the AI tag disappear when you export?** La prueba con cinco herramientas y el orden correcto.
7. **What should you consider before using AI to update product page imagery?** Las cinco comprobaciones.
8. **How much daily quality control does AI-generated product imagery need?** Qué se mira entero, qué por muestra y la tabla de cálculo.
9. **What goes wrong with AI labels, and how do you fix it?** Tabla de errores.

**FAQ**

- Does removing the background count as AI-generated? (No por sí solo: la Comisión pone borrar u ocultar fondos entre las ediciones estándar; si se genera uno nuevo, cambia el valor.)
- Do I need to label images I published before August 2026? (No con efecto retroactivo según las directrices; Google pide el metadato igualmente.)
- Is the metadata enough, or do shoppers need to see a label? (Son dos cosas distintas.)
- Does an AI label make an inaccurate product image acceptable? (No.)
- What is the difference between IPTC metadata and C2PA? (Un campo de texto que cualquiera puede escribir frente a un manifiesto firmado; C2PA usa los mismos valores IPTC.)

**Enlaces**

- Enlaza a: `ai-product-photography` (qué ediciones son seguras), `product-photography-for-ecommerce` (la galería real), `white-background-product-photography` (quitar el fondo sin generar) y la página de producto `/ecommerce`.
- Deben enlazarla:
  - `ai-product-photography`, sección "What do stores and marketplaces require for AI images?", tras el párrafo de IPTC, y la FAQ "How do I label AI images for customers?".
  - `jewelry-photography`, en el párrafo sobre retoque con una herramienta generativa que nombra los campos IPTC.
  - `furniture-product-page-best-practices`, sección "Which pictures does the gallery need, and in what order?".
- No repetir de `ai-product-photography`: la lista de ediciones seguras y la revisión visual paso a paso. Se enlazan.

## Depth gate

Pendiente: se rellena en la fase 3.
