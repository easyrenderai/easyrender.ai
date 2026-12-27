# label-ai-product-images

## Intent and goals

Fecha: sin asignar (la decide Jorge)

- Topic: photography
- Título EN propuesto: `How to label AI-generated product images in your store`
- Descripción EN propuesta: `What the EU AI Act, Google, Amazon, Etsy and Meta ask of AI product images, which metadata to write, and how to check that it survives export.`

| Idioma     | Keyword                                  | Volumen / KD                                                                | Slug                                 |
| ---------- | ---------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------ |
| en         | ai image metadata                        | 40 / 0 (US)                                                                 | label-ai-generated-product-images    |
| en         | ai generated image metadata              | 0 / sin dato (US)                                                           | (misma página)                       |
| en         | ai generated product images              | 200 / 67 (US), apoyo: la intención principal es de `ai-product-photography` | (misma página)                       |
| es         | etiquetar imágenes generadas con ia      | sin dato                                                                    | etiquetar-imagenes-generadas-con-ia  |
| de         | ki bilder kennzeichnungspflicht          | 300 / 31 (DE)                                                               | ki-produktbilder-kennzeichnen        |
| de         | ki bilder kennzeichnen                   | 100 / sin dato (DE)                                                         | (misma página)                       |
| fr         | image générée par ia mention obligatoire | 40 / sin dato (FR)                                                          | mention-image-generee-par-ia         |
| it         | etichettare immagini generate con ia     | sin dato                                                                    | etichettare-immagini-generate-con-ia |
| pt (pt-PT) | rotular imagens geradas por ia           | sin dato                                                                    | rotular-imagens-geradas-por-ia       |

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

```
Verdict: BACK TO STAGE 2
Date and session: 27-dic-2026, independent depth editor (did not write the guide)
1 Methods ✗ Amazon's keyword is asked for but writing dc:subject is never taught. The person row says "One of the three AI values above" without saying which. The rest is taught as steps, and every code block ran.
2 Goals ✓ Right value, label where due, tag still in the live file; each has a check (IPTC reader, live address, 59/149 sample).
3 Errors ✓ Eight symptom, cause, fix rows. The Google "text over it" row is wrong (blocking point 1).
4 Own point of view ✓ Own export test (results.json), our reading of redrawn views, the wording of the labels, the order of work.
5 Sourced data ✗ Three statements do not hold as written: labels on Google images, shops outside the EU, and "the page gives no instruction" (points 1, 3 and 6). The rest matches its source.
6 No padding ✓ Long (about 3,200 words with tables). Optional cuts are below.
7 Originality ✓ Not in the pages read: a test of which export tools drop the tag, and a table that separates compositeSynthetic, compositeWithTrainedAlgorithmicMedia and trainedAlgorithmicMedia by product case. Read: fast.io, Google 14572008, deep-image.ai, craftshift, Photoroom, Orbitvu; sanity.io returned 410. They came from a web search tool, not from a live Google US SERP. craftshift covers two things we lack: Google's exception for AI labels and the Code's placement rule.
8 Comparisons ✓ Platform and export tables state criteria and a verdict per row.
9 Tone ✓ Second person, short paragraphs, no em dashes. Opening 55 words, FAQ answers 47 to 52.
10 Claims ✓ No size, fit, printing, price or performance claim. Two mentions of Easy Render, both neutral.
11 Creatives ✗ Hero right and in place; pepper mill right. The ai-label-decision diagram sends a real product with an AI person to "The visible label is optional" (point 2). Diagrams judged from source, not seen in a browser.
12 Own output ✓ Nothing on our own output or on whether we write the metadata.
Items to fix (blocking):
- 1 Visible label: Google allows self-applied AI labels on images (merchants/answer/17231950); the Commission's icon page and the Code of Practice (Section 2, 1.2.1 c) want the label in the image or shown over it. The guide says the opposite of the first and omits the second.
- 2 AI people: missing from the law table (guidelines 113 and examples after 124), wrong branch in the diagram, vague value, no steps for Amazon's dc:subject.
- 3 Outside the EU: point 13 includes posting on the globally accessible internet; the guide and FAQ leave it out.
- 4 Opening: "when shoppers could take it for a real photo" contradicts the "Optional" row for a real product on a generated background.
- 5 C2PA / Content Credentials: never mentioned; Google asks not to remove them and a Pillow save drops them.
- 6 compositeSynthetic in Merchant Center: say that Google does not confirm it is enough.
Non-blocking: Pillow xmp= does nothing for PNG (tested, 11.3.0); Amazon's list of formats has no WebP; no route for a reader without Adobe; "It is a deep fake" is firmer than the example; Article 99 not named for the fines.
Checked: regulation (Art. 2, 3, 50, 99, 111, 113), guidelines points 5, 10-17, 92, 111-131 and 141-155, Commission pages, Code of Practice PDF, IPTC vocabulary and guide, Google, Amazon, Etsy help and Meta pages. Not opened: the Etsy Seller Handbook article (its recommendation is also on the Etsy help page, which was read) and IPTC's reader with a file of ours.
PR comment: not posted, by instruction.
```

## Draft facts

Páginas abiertas de nuevo el 27-dic-2026 al escribir la guía en inglés, salvo las dos de Etsy.

**Correcciones al brief**

- Los puntos 237 y 250 no existen: las directrices acaban en el 155. El ejemplo de la agencia está bajo el punto 14. El de las descripciones de producto está en el apartado 6.2.1, tras el punto 131, y no se usa en la guía.
- El borrado de fondos del punto 92 es una excepción al 50(2), la marca que pone el proveedor. No es una regla para la tienda, y la guía lo dice así.
- Merchant Center nombra `TrainedAlgorithmicMedia` como la etiqueta para las imágenes creadas con IA generativa. `CompositeSynthetic` y `AlgorithmicMedia` aparecen entre los valores que no hay que borrar. Elegir `compositeSynthetic` para un producto real con fondo generado es criterio nuestro, no una instrucción de Google.
- Meta no explica en esa página cómo detecta la IA; "si detecta" era una deducción. Dice que etiqueta imágenes creadas o editadas con herramientas de terceros, que generar el fondo es una edición importante y que no todos los anuncios llevan "AI info".
- ffmpeg: la prueba repetida incluye `-map_metadata 0` y tampoco conserva el dato en JPEG ni en PNG (`docs/blog/drafts/evidence/label-ai-product-images/results.json`).

**Datos usados**

| Dato                                                                                                                                                                                                                                                                                                                                                                                                                   | URL                                                                                         | Leído                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Art. 50(2), 50(4) y 50(5); definiciones 3(4) y 3(60); aplicación desde el 2-ago-2026; multas del art. 99, la menor de las dos cifras para pymes                                                                                                                                                                                                                                                                        | https://publications.europa.eu/resource/celex/02024R1689-20260727                           | 27-dic-2026                                                           |
| Directrices C/2026/6005: no vinculantes (5), alcance fuera de la UE (13), agencia (ejemplo bajo el 14), edición estándar (92), bienes de consumo como objetos (113), sin intención y fotorrealismo (114), fondos y color (116) y ejemplos siguientes, marca legible por máquina insuficiente (117), publicidad engañosa (129), aviso claro (142), primera exposición (143), multas (152), sin efecto retroactivo (154) | https://publications.europa.eu/resource/oj/C_202606005                                      | 27-dic-2026                                                           |
| Página de la Comisión sobre las directrices                                                                                                                                                                                                                                                                                                                                                                            | https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations    | 27-dic-2026                                                           |
| Iconos de la UE: gratis, opcionales, no prueban el cumplimiento; texto alternativo recomendado                                                                                                                                                                                                                                                                                                                         | https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content   | 27-dic-2026                                                           |
| Merchant Center: metadato obligatorio, no borrarlo, tres valores                                                                                                                                                                                                                                                                                                                                                       | https://support.google.com/merchants/answer/14743464?hl=en                                  | 27-dic-2026                                                           |
| Merchant Center, `image_link`: texto añadido causa rechazo; quitar los datos privados y conservar los de IA                                                                                                                                                                                                                                                                                                            | https://support.google.com/merchants/answer/6324350?hl=en                                   | 27-dic-2026                                                           |
| Google Search: cuatro valores, entre las propiedades recomendadas                                                                                                                                                                                                                                                                                                                                                      | https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata | 27-dic-2026                                                           |
| Amazon (EE. UU.): `contains-synthetic-performer` en `dc:subject`, representar bien el producto, fondo blanco puro en la principal                                                                                                                                                                                                                                                                                      | https://sellercentral.amazon.com/help/hub/reference/external/G1881                          | 27-dic-2026                                                           |
| Meta: "AI info", ediciones importantes, sin etiqueta por tamaño o color                                                                                                                                                                                                                                                                                                                                                | https://www.meta.com/en-gb/help/artificial-intelligence/355108217670024/                    | 27-dic-2026                                                           |
| Etsy: una foto real sin editar por anuncio                                                                                                                                                                                                                                                                                                                                                                             | https://www.etsy.com/legal/policy/listing-image-requirements/253962679005                   | 24-dic-2026; el 27 respondió con un control antibots y no se insistió |
| Etsy: contar en la descripción que hay imágenes editadas, como recomendación                                                                                                                                                                                                                                                                                                                                           | https://www.etsy.com/seller-handbook/article/1522733284810                                  | 24-dic-2026; igual                                                    |
| IPTC: nombres y definiciones de los valores                                                                                                                                                                                                                                                                                                                                                                            | https://cv.iptc.org/newscodes/digitalsourcetype/                                            | 27-dic-2026                                                           |
| IPTC: ejemplos de cada valor (Generative Fill; montaje con un elemento de IA); el campo va solo en XMP                                                                                                                                                                                                                                                                                                                 | https://iptc.org/std/photometadata/documentation/userguide/                                 | 27-dic-2026                                                           |
| Lector de IPTC: por dirección o archivo. Con su imagen de referencia muestra "Digital Source Type"                                                                                                                                                                                                                                                                                                                     | https://getpmd.iptc.org/getiptcpmd.html                                                     | 27-dic-2026                                                           |
| Extensión de IPTC para Chrome y Firefox                                                                                                                                                                                                                                                                                                                                                                                | https://iptc.org/standards/photo-metadata/browser-extensions/                               | 27-dic-2026                                                           |
| Panel Custom Metadata de Adobe: instalación, Bridge recomendado, vista IPTC 2024.1. Lo dice IPTC; no se encontró una página de ayuda de Adobe que nombre este campo                                                                                                                                                                                                                                                    | https://iptc.org/standards/photo-metadata/custom-metadata-panel/                            | 27-dic-2026                                                           |
| Los campos de lista cerrada del panel se eligen en un desplegable                                                                                                                                                                                                                                                                                                                                                      | https://iptc.org/standards/photo-metadata/adobe-custom-metadata-panel-iptc-user-guide/      | 27-dic-2026                                                           |
| sharp borra los metadatos por defecto; `keepMetadata()`                                                                                                                                                                                                                                                                                                                                                                | https://sharp.pixelplumbing.com/api-output/                                                 | 27-dic-2026                                                           |
| cwebp: `-metadata`, por defecto `none`                                                                                                                                                                                                                                                                                                                                                                                 | https://developers.google.com/speed/webp/docs/cwebp                                         | 27-dic-2026                                                           |
| webpmux: `-set xmp` y `-get xmp`                                                                                                                                                                                                                                                                                                                                                                                       | https://developers.google.com/speed/webp/docs/webpmux                                       | 27-dic-2026                                                           |
| WordPress: GD siempre borra los perfiles                                                                                                                                                                                                                                                                                                                                                                               | https://developer.wordpress.org/reference/hooks/image_strip_meta/                           | 27-dic-2026                                                           |
| WordPress: el código de Imagick protege `xmp`                                                                                                                                                                                                                                                                                                                                                                          | https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/       | 27-dic-2026                                                           |

**Ejecutado por nosotros el 27-dic-2026:** los tres bloques de la guía (`label.xmp`, webpmux 1.6.0 y Pillow 11.3.0) sobre una imagen lisa de 1600 × 1600. El valor se leyó entero en el WebP y en el JPEG, y webpmux no cambió ningún píxel. El tamaño de la muestra, 59 y 149, sale de la fórmula del brief.

**Para una persona**

- Abrir las dos páginas de Etsy y confirmar la regla. Varios medios dicen que Etsy la hará cumplir desde principios de 2027; no está confirmado en su página y no se menciona en la guía.
- Probar el panel de Adobe en Bridge y mirar cómo nombra los valores.
- Revisión jurídica del apartado de ley y de la fila "vista nueva redibujada", que es criterio nuestro.

## SEO e interlinking (fase 4)

27-dic-2026. La herramienta de búsqueda solo da resultados de EE. UU., sin posiciones. Se buscó en cada idioma, pero **las páginas de resultados de Alemania, Francia, España, Italia y Portugal siguen sin ver**.

**Búsquedas y qué sale**

| Búsqueda                                                                   | Qué sale                                                             | Qué quiere el lector                                                                    | Qué parte de la guía responde                                                                                   |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| ai image metadata product images / how to add ai metadata, Merchant Center | Ayuda de Google, IPTC, Search Engine Land                            | El valor exacto y cómo escribirlo                                                       | La apertura, la primera tabla, "What metadata should…?" y "How do you check and write AI metadata in an image?" |
| do I have to label AI-generated product images                             | Google, eMarketer, soona, Nightjar, Rewarx, Shopware                 | Un sí o un no, por plataforma                                                           | La columna "Visible label?", la parte de ley y la tabla de plataformas                                          |
| EU AI Act product photos label                                             | Comisión, EUR-Lex, despachos                                         | Ejemplos de producto                                                                    | "When is a product photo a 'deep fake'?"                                                                        |
| ki bilder kennzeichnungspflicht (onlineshop)                               | IT-Recht Kanzlei, Händlerbund, e-recht24, t3n, cámaras de comercio   | Si hay obligación, qué pasa con el fondo generado y el texto del aviso                  | La parte de ley, la tabla de ejemplos y los avisos para copiar                                                  |
| image générée par ia mention obligatoire                                   | Lefebvre Dalloz, Asamblea Nacional, Journal du Net, Photoroom, blogs | Si es obligatorio hoy y qué frase poner. Varias páginas son anteriores a agosto de 2026 | Lo mismo                                                                                                        |
| etiquetar imágenes generadas con ia (tienda online)                        | Marketing4ecommerce, Ecija, Adsmurai, Meta, Wix                      | Si afecta a una ficha de producto. Las páginas se contradicen                           | La parte de ley y la tabla de plataformas                                                                       |
| immagini generate con ia obbligo etichetta                                 | Comisión, Agenda Digitale, MediaWorld, Punto Informatico (Etsy)      | Cuándo salta la obligación                                                              | La parte de ley y la fila de Etsy                                                                               |
| imagens geradas por ia obrigatório identificar                             | Ecija, Cuatrecasas, Comisión, DECO, Marketeer                        | Regla general. No salió ninguna página para tiendas                                     | La parte de ley y los ejemplos                                                                                  |

**Qué puede ganar.** Los despachos explican la ley, y Google su metadato. No salió ninguna página que junte el tipo de imagen, el aviso y el valor en una tabla, ni una prueba de qué exportación borra el dato. En Alemania compiten despachos y asociaciones: ahí la entrada es "Produktbilder", no la consulta general.

**Cambios hechos en el inglés**

- Título: "How to label AI product images: metadata and rules". La palabra "metadata" no estaba. Se va "AI-generated product images", cuya intención es de `ai-product-photography`.
- Descripción: ahora nombra la UE y las cuatro plataformas.
- Apertura: nombra el campo ("Digital Source Type") y se entiende fuera de la página.
- H2: "Where does the AI label go on a product page?", "What do Google, Amazon, Etsy and Meta ask of AI images?" y "How do you check and write AI metadata in an image?". Los anteriores no se entendían solos en el índice. **Las anclas cambian con ellos.**
- FAQ: "Do I need to label AI images I made before August 2026?".
- Precisión en "Google's two pages don't match": Merchant Center pide `TrainedAlgorithmicMedia`, y los otros dos valores están en su lista de etiquetas que no hay que borrar. "The safe choice" pasa a "we'd pick", porque `compositeSynthetic` es criterio nuestro (ver Draft facts).

Orden, tablas, resto de la FAQ y código quedan igual. Los dos H2 que son preguntas del encargo no se tocan.

**Recortes propuestos, sin aplicar**

- Tabla de errores: las filas "The label is in the terms of sale" y "The label is there, but the product has another colour" repiten el apartado del aviso y la cuarta pregunta de la FAQ.

**Reparto entre páginas**

| Página                                 | Su trabajo                                              | Roce                                                                                                                                                                                                |
| -------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label-ai-generated-product-images`    | Aviso, metadato, ley y reglas de plataforma             |                                                                                                                                                                                                     |
| `ai-product-photography`               | Qué generar y cómo revisarlo ("AI product photography") | Su apartado "What do stores and marketplaces require for AI images?" resume lo mismo en tres párrafos. Se queda corto y enlaza aquí. No llevar "AI product photography" a título ni H2 de esta guía |
| `white-background-product-photography` | Conseguir el fondo blanco                               | Ninguno                                                                                                                                                                                             |
| `product-photography-cost`             | Cuánto cuesta                                           | Ninguno                                                                                                                                                                                             |

**Slugs, títulos y descripciones.** Ningún slug existe ya. Cambian es, it y pt: "etiquetar imágenes con IA" también significa que la IA pone las etiquetas.

| Idioma | Palabra clave                            | Slug                                   | Título (H1)                                                |
| ------ | ---------------------------------------- | -------------------------------------- | ---------------------------------------------------------- |
| en     | ai image metadata                        | `label-ai-generated-product-images`    | How to label AI product images: metadata and rules         |
| es     | etiquetar imágenes generadas con ia      | `etiquetar-imagenes-generadas-con-ia`  | Imágenes de producto con IA: cuándo y cómo etiquetarlas    |
| de     | ki bilder kennzeichnungspflicht          | `ki-produktbilder-kennzeichnen`        | KI-Bilder im Shop: Wann gilt die Kennzeichnungspflicht?    |
| fr     | image générée par ia mention obligatoire | `mention-image-generee-par-ia`         | Image générée par IA : mention obligatoire en e-commerce ? |
| it     | etichettare immagini generate con ia     | `etichettare-immagini-generate-con-ia` | Immagini prodotto generate con IA: quando etichettarle     |
| pt-PT  | rotular imagens geradas por ia           | `rotular-imagens-geradas-por-ia`       | Imagens de produto geradas por IA: quando as rotular       |

- en: `Which AI product images need a visible label, which metadata value to write, what the EU, Google, Amazon, Etsy and Meta ask, and how to check the file.`
- es: `Qué imágenes hechas con IA necesitan un aviso visible según la UE, qué piden Google, Amazon, Etsy y Meta, y qué metadato escribir en el archivo.`
- de: `Welche KI-Produktbilder seit August 2026 einen sichtbaren Hinweis brauchen, was Google, Amazon, Etsy und Meta verlangen und was in die Datei gehört.`
- fr: `Quand la loi européenne impose une mention visible sur une image produit, ce que demandent Google, Amazon, Etsy et Meta, et quoi écrire dans le fichier.`
- it: `Quali immagini create con l'IA richiedono un avviso visibile per l'UE, cosa chiedono Google, Amazon, Etsy e Meta e quale metadato scrivere nel file.`
- pt-PT: `Que imagens criadas com IA precisam de um aviso visível segundo a UE, o que pedem Google, Amazon, Etsy e Meta, e que metadado escrever no ficheiro.`

**Alemán y francés: la ley antes, sin mover apartados**

1. Título y descripción empiezan por la obligación.
2. La apertura da primero la respuesta legal, con datos que ya están en la guía. Los dos códigos salen de la apertura y se quedan en la tabla que viene justo después. Propuesta para que el traductor la pula:
   - de: "KI-Produktbilder musst du in der EU nur in bestimmten Fällen kennzeichnen. Seit dem 2. August 2026 gilt die Pflicht für Deepfakes, also KI-Bilder, die etwas Bestehendem ähneln und fälschlich echt wirken; im Zweifel setzt du einen sichtbaren Hinweis neben das Bild. In die Datei schreibst du außerdem den Metadatenwert, den Google Merchant Center verlangt."
   - fr: "Dans l'UE, seules certaines images de produit générées par IA doivent porter une mention. Depuis le 2 août 2026, c'est le cas des hypertrucages, des images qui ressemblent à quelque chose d'existant et passent à tort pour authentiques ; dans le doute, place une mention à côté de l'image. Écris aussi dans le fichier la valeur exigée par Google Merchant Center."
3. En el párrafo de "This is not legal advice", una frase más con enlace a la sección de ley de la misma página: "[Was das Gesetz verlangt](#ancla) steht weiter unten" / "[Ce que la loi impose](#ancla) est expliqué plus bas". El ancla es el H2 traducido.
4. El H2 de ley lleva la palabra buscada: "Kennzeichnungspflicht" en alemán, "mention" y "obligatoire" en francés.

es, it y pt siguen el orden y la apertura del inglés.

**Ángulo y términos oficiales**, leídos en el Reglamento y en las directrices en cada idioma. La primera vez, el término con su explicación; después, palabras normales:

| Idioma | Deep fake                         | Deployer                     | Ángulo                                                                      |
| ------ | --------------------------------- | ---------------------------- | --------------------------------------------------------------------------- |
| es     | ultrafalsificación (deep fake)    | responsable del despliegue   | No todo lo hecho con IA se etiqueta: los artículos que salen se contradicen |
| de     | Deepfake                          | Betreiber                    | Pflicht, el fondo generado y el texto del aviso                             |
| fr     | hypertrucage (deep fake)          | déployeur                    | Qué es obligatorio hoy y qué frase poner                                    |
| it     | deep fake                         | deployer                     | Cuándo salta la obligación, y Etsy                                          |
| pt     | falsificação profunda (deep fake) | responsável pela implantação | Aplicado a una tienda; usar "rotular", como la Comisión                     |

"Betreiber" en alemán también es quien lleva la tienda: aclararlo en la primera mención.

**Enlaces oficiales en cada idioma**, abiertos el 27-dic-2026 salvo donde se dice:

| Página                                              | Versión local                                                                                                                                                                                                          |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reglamento y directrices (`publications.europa.eu`) | La misma dirección da el texto en el idioma del navegador. Comprobado en los cinco. No cambiar la URL                                                                                                                  |
| Comisión, directrices                               | `https://digital-strategy.ec.europa.eu/{es,de,it,pt}/policies/guidelines-ai-transparency-obligations`                                                                                                                  |
| Comisión, iconos                                    | `https://digital-strategy.ec.europa.eu/{es,de,it,pt}/policies/eu-icons-labelling-ai-generated-content`                                                                                                                 |
| Las dos de la Comisión en francés                   | **Sin confirmar:** el servidor respondió 429 y no se insistió. Abrirlas a mano; si no, enlazar la inglesa                                                                                                              |
| Merchant Center, contenido con IA                   | `https://support.google.com/merchants/answer/14743464?hl={es,de,fr,it,pt-PT}`. En portugués sale texto de Brasil                                                                                                       |
| Merchant Center, `image_link`                       | `https://support.google.com/merchants/answer/6324350?hl={es,de,fr,it}`; en pt se abrió con `hl=pt` y las otras guías usan `pt-PT`                                                                                      |
| Google Search                                       | `https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl={es,de,fr,it,pt-br}`. Es traducción automática de Google: los valores se copian del inglés. En pt se abrió con `hl=pt` |
| Meta                                                | `https://www.meta.com/{es-es,de-de,fr-fr,it-it,pt-pt}/help/artificial-intelligence/355108217670024/`. Se abrieron, pero solo se pudo leer el título. **Mirar a mano cómo se llama "AI info" en cada idioma**           |
| Amazon                                              | Seller Central de .de, .fr, .es y .it carga sin el texto del artículo: sin confirmar. Enlazar la de EE. UU. y decir que es la de EE. UU.                                                                               |
| Etsy                                                | No abierta: el 27-dic respondió con un control antibots. Enlazar la inglesa                                                                                                                                            |
| IPTC, sharp, webpmux, cwebp, WordPress              | En inglés                                                                                                                                                                                                              |

**Enlaces hacia esta guía**, puestos en inglés el 27-dic-2026. Los traductores ponen la misma frase en el mismo sitio. Hasta el 9 de febrero salen como texto, y las frases se leen bien así:

| Guía                                    | Sitio exacto                                                                                                                    | Ancla (texto)                       | Lleva a                         |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------- |
| `ai-product-photography`                | "What do stores and marketplaces require for AI images?": párrafo nuevo tras el de IPTC, antes de "Keep generated props…"       | Which AI metadata value to write    | Sección del metadato            |
| `ai-product-photography`                | FAQ "How do I label AI images for customers?": respuesta cambiada entera                                                        | Which images need that label        | Inicio                          |
| `jewelry-photography`                   | "What size and format do stores ask for?", último párrafo: segunda frase de tres                                                | its own metadata value              | Sección del metadato            |
| `furniture-product-page-best-practices` | "Which pictures does the gallery need…?": párrafo nuevo tras el de tamaños de archivo, antes de la imagen de la silla giratoria | A visible label next to the picture | Sección del aviso               |
| `product-photography-cost`              | "Where does AI fit in the budget?": segunda frase del párrafo "Keep a real photo for Etsy"                                      | their own rules for AI images       | Sección de plataformas          |
| `white-background-product-photography`  | "How much should you retouch?": párrafo nuevo al final                                                                          | write that in the file's metadata   | Sección de escribir el metadato |

La FAQ de `ai-product-photography` decía que una nota como "styled scene, product photographed separately" basta "for most catalogues". Chocaba con esta guía, y el ejemplo es ahora "Real product, AI-generated background". **Hay que cambiarla también en los cinco idiomas.**

| Archivo                                 | es                                 | de                                 | fr                          | it                            | pt                                 |
| --------------------------------------- | ---------------------------------- | ---------------------------------- | --------------------------- | ----------------------------- | ---------------------------------- |
| `ai-product-photography`                | `fotografia-de-producto-con-ia`    | `ki-produktfotografie`             | `photo-produit-ia`          | `fotografia-prodotto-ia`      | `fotografia-de-produto-com-ia`     |
| `jewelry-photography`                   | `fotografia-de-joyas`              | `schmuck-fotografieren`            | `photographie-bijoux`       | `fotografia-gioielli`         | `fotografia-de-joias`              |
| `furniture-product-page-best-practices` | `ficha-de-producto-muebles`        | `produktseite-moebel`              | `fiche-produit-meuble`      | `scheda-prodotto-arredamento` | `ficha-de-produto-de-moveis`       |
| `product-photography-cost`              | `precio-fotografia-de-producto`    | `produktfotografie-preise`         | `tarif-photo-produit`       | `prezzi-fotografia-prodotti`  | `preco-fotografia-de-produto`      |
| `white-background-product-photography`  | `fotografia-producto-fondo-blanco` | `produktfotos-weisser-hintergrund` | `photos-produit-fond-blanc` | `foto-prodotto-sfondo-bianco` | `fotografias-produto-fundo-branco` |

Las anclas inglesas son `#what-metadata-should-ai-generated-product-images-carry`, `#where-does-the-ai-label-go-on-a-product-page`, `#what-do-google-amazon-etsy-and-meta-ask-of-ai-images` y `#how-do-you-check-and-write-ai-metadata-in-an-image`. En cada idioma salen del H2 traducido: minúsculas, sin acentos y con guiones; la ß se queda. Los H3 no tienen ancla.

**Enlaces internos que salen, para traducir**

| en                                            | es                                                | de                                              | fr                                           | it                                        | pt                                               |
| --------------------------------------------- | ------------------------------------------------- | ----------------------------------------------- | -------------------------------------------- | ----------------------------------------- | ------------------------------------------------ |
| `/learn/ai-product-photography`               | `/es/guias/fotografia-de-producto-con-ia`         | `/de/ratgeber/ki-produktfotografie`             | `/fr/guides/photo-produit-ia`                | `/it/guide/fotografia-prodotto-ia`        | `/pt/guias/fotografia-de-produto-com-ia`         |
| `/learn/product-photography-for-ecommerce`    | `/es/guias/fotografia-de-producto-para-ecommerce` | `/de/ratgeber/produktfotografie-onlineshop`     | `/fr/guides/photographie-produit-e-commerce` | `/it/guide/fotografia-prodotto-ecommerce` | `/pt/guias/fotografia-de-produto-para-ecommerce` |
| `/learn/white-background-product-photography` | `/es/guias/fotografia-producto-fondo-blanco`      | `/de/ratgeber/produktfotos-weisser-hintergrund` | `/fr/guides/photos-produit-fond-blanc`       | `/it/guide/foto-prodotto-sfondo-bianco`   | `/pt/guias/fotografias-produto-fundo-branco`     |
| `/learn/how-to-make-a-3d-model`               | `/es/guias/como-hacer-un-modelo-3d`               | `/de/ratgeber/3d-modell-erstellen`              | `/fr/guides/comment-faire-un-modele-3d`      | `/it/guide/come-creare-un-modello-3d`     | `/pt/guias/como-criar-um-modelo-3d`              |
| `/models`                                     | `/es/modelos`                                     | no publicada                                    | no publicada                                 | no publicada                              | no publicada                                     |

En de, fr, it y pt se quita la frase de la página de modelos (punto 5 de "What should you consider…?"). El test pide un enlace a una página de producto: va a los precios, en el párrafo que enlaza a "how to make a 3D model", con una frase sin cifras del tipo "what each step costs is on the pricing page". Direcciones: `/de/preise`, `/fr/tarifs`, `/it/prezzi`, `/pt/precos`.

Dos enlaces llevan a una sección de la guía de fotos con IA:

| Idioma | Qué ediciones son seguras                                     | Cómo revisar una imagen                                  |
| ------ | ------------------------------------------------------------- | -------------------------------------------------------- |
| en     | `#which-ai-edits-are-safe-for-a-product-listing`              | `#how-do-you-check-an-ai-image-before-you-publish-it`    |
| es     | `#que-retoques-con-ia-son-seguros-en-una-ficha-de-producto`   | `#como-revisas-una-imagen-de-ia-antes-de-publicarla`     |
| de     | `#welche-ki-bearbeitungen-sind-fur-ein-produktangebot-sicher` | `#wie-prufst-du-ein-ki-bild-bevor-du-es-veroffentlichst` |
| fr     | `#quelles-retouches-par-ia-sont-sures-pour-une-fiche-produit` | `#comment-verifier-une-image-d-ia-avant-de-la-publier`   |
| it     | `#quali-modifiche-ia-sono-sicure-per-una-scheda-prodotto`     | `#come-controlli-un-immagine-ia-prima-di-pubblicarla`    |
| pt     | `#que-edicoes-com-ia-sao-seguras-numa-ficha-de-produto`       | `#como-verificas-uma-imagem-de-ia-antes-de-a-publicar`   |

**Dudas para una persona**

- Merchant Center pide literalmente `TrainedAlgorithmicMedia` para "all images created using generative AI". La guía recomienda `compositeSynthetic` para un producto real con fondo generado. Preguntar a su soporte.
- Etsy: la guía de precios dice "with some exceptions" (help.etsy.com, leído el 24-dic) y esta no menciona excepciones. Igualarlas cuando alguien abra las páginas.

### Precisiones del 27 de diciembre de 2026 (releídas en la fuente)

- Merchant Center: "All images created using generative AI must contain meta data indicating that the image was AI-generated by using the IPTC DigitalSourceType TrainedAlgorithmicMedia metadata tag". Los otros dos valores solo están en la lista de los que hay que conservar. No dice nada de un producto real sobre fondo generado.
- Etsy (https://help.etsy.com/hc/en-us/articles/115015663347): "at least one unedited photo of the actual item against a real background", con "some exceptions". No da fecha de aplicación.

### Después del Depth gate (27 de diciembre de 2026)

Los seis puntos bloqueantes están aplicados; con ellos la guía cuenta como PASS. También casi todos los no bloqueantes y los dos recortes de la tabla de errores.

- **Dónde va el aviso:** opcional, debajo de la foto; si la imagen puede ser un deep fake, sobre la imagen. Google acepta avisos de IA encima de la foto (support.google.com/merchants/answer/17231950). Amazon no admite texto en la foto.
- **Personas creadas con IA:** en la primera tabla, en la de ley y en el diagrama. Añadido el bloque con la palabra clave de Amazon; probado en JPEG y WebP.
- **Tiendas de fuera de la UE:** publicar un deep fake en la web abierta es uno de los ejemplos (punto 13).
- **Content Credentials (C2PA):** guardar otra vez el archivo puede quitar la firma.
- **Feed de Merchant Center:** Google no confirma que `compositeSynthetic` baste; se ofrece la opción estricta.
- La FAQ queda en cuatro preguntas. Las aperturas propuestas para de y fr dicen "junto a la imagen": ahora es "en la imagen o justo al lado".
- La recomendación de Etsy está en su página de ayuda, ya abierta: la duda sobre las excepciones queda resuelta.

**Semana de publicación:** reabrir Google, Amazon, Etsy y Meta. Etsy podría exigir ya la foto sin editar. Que un abogado lea la parte de ley y una persona pruebe los pasos de Adobe Bridge.

## Native review

27 dic 2026. Un revisor nativo por idioma, distinto de quien tradujo: es, de, fr, it y pt en PASS. Cada uno comparó la parte legal con el texto oficial en su idioma. Cambios tardíos del inglés, ya en los seis:

1. Etsy recomienda avisar en la descripción si las fotos se editaron con IA, no con cualquier edición.
2. Lo que podría existir de forma plausible también cuenta como deep fake (punto 113).
3. En la guía de joyas, el valor propio es para una foto editada con IA, no retocada a mano.
4. En la FAQ de la guía de fotografía con IA, la nota junto a la imagen se da como consejo.

**Sin confirmar:** el nombre que da Meta a "AI info". En pt está comprobado en su página; en es y de sale de un extracto y de las palabras clave; en fr e it se deja en inglés. Los menús de Bridge en cada idioma tampoco se han visto.

**Para el abogado:** el punto 13 (tiendas de fuera de la UE). El inglés dice "foresees"; el alemán oficial es algo más fuerte ("plant").

## Checks

- Los bloques XML, montados como dice la guía, se leen igual en un JPEG y en un WebP, con la palabra clave de Amazon.
- Las cifras de las filas de tabla, los códigos y los bloques de código coinciden con el inglés. En de y fr faltan dos códigos en el texto porque su apertura empieza por la ley.
- Con el reloj en el 9 de febrero, las seis páginas dan 200 a 375 y 1280 px, sin desbordes, imágenes rotas ni anclas muertas.
