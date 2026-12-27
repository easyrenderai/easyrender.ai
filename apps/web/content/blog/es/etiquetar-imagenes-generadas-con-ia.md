---

group: "label-ai-product-images"
topic: photography
title: "Imágenes de producto con IA: cuándo y cómo etiquetarlas"
description: "Qué imágenes hechas con IA necesitan un aviso visible según la UE, qué piden Google, Amazon, Etsy y Meta, y qué metadato escribir en el archivo."
date: 2027-02-09
updated: 2027-02-09
author: Jorge Rodríguez
authorType: person
keyword: "etiquetar imágenes generadas con ia"
cta: "Parte de una foto real de tu producto y compárala con la vista previa gratuita desde todos los ángulos, con una cuenta gratuita y sin tarjeta."
---

Para etiquetar una imagen de producto con IA, escribe en sus metadatos el Digital Source Type: `compositeSynthetic` si es un producto real sobre un fondo generado y `trainedAlgorithmicMedia` si la IA dibujó la imagen entera. Añade un aviso visible cuando haya dibujado el producto o una persona realista. Después, comprueba el archivo que se ve en tu tienda.

![Etiqueta de equipaje sin texto, mitad en cuero marrón con hebilla de latón y mitad en arcilla gris bajo una malla blanca](/blog/illustrations/label-ai-product-images/hero.webp "Ilustración, no un resultado de Easy Render: una etiqueta de equipaje sin texto, mitad acabada en cuero y mitad en malla 3D.")

Esto no es asesoramiento jurídico. Es lo que decían las páginas oficiales cuando las leímos en diciembre de 2026, más nuestra propia prueba de lo que le pasa al dato cuando exportas.

Busca aquí tu imagen. El valor va dentro del archivo; el aviso es lo que lee en la página quien compra.

| Cómo se hizo la imagen                                                   | Qué valor escribir                                                                                                                 | ¿Aviso visible?                                                                             |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Foto recortada o retocada a mano, sin IA generativa                      | No hace falta. `humanEdits` la describe                                                                                            | No                                                                                          |
| Foto a la que un programa dio nitidez o quitó ruido                      | No hace falta. `algorithmicallyEnhanced` la describe                                                                               | No                                                                                          |
| Producto real, fondo generado                                            | `compositeSynthetic`. Para Google Shopping, lee [la nota de más abajo](#que-piden-google-amazon-etsy-y-meta-a-las-imagenes-con-ia) | Opcional, si nada engaña sobre el producto                                                  |
| Foto real con una zona rellenada o ampliada con IA                       | `compositeWithTrainedAlgorithmicMedia`                                                                                             | Opcional si solo cambia el entorno. Sí, por prudencia, si la IA redibujó parte del producto |
| Vista nueva del producto, redibujada por la IA a partir de una foto real | `trainedAlgorithmicMedia`                                                                                                          | Sí, por prudencia                                                                           |
| Imagen creada entera a partir de un texto                                | `trainedAlgorithmicMedia`                                                                                                          | Sí, por prudencia                                                                           |
| Persona realista creada con IA, junto al producto                        | `compositeSynthetic` si el producto sale de tu foto; `trainedAlgorithmicMedia` si la IA lo dibujó todo                             | Sí. Amazon pide además su propia palabra clave                                              |
| Cualquier imagen de IA en la que el producto se ve distinto o mejor      | Ninguno: no la publiques                                                                                                           | Un aviso no lo arregla                                                                      |

![Camino de decisión: si la IA generativa cambió el producto o solo su entorno, y qué escribir y mostrar en cada caso](diagram:ai-label-decision "Diagrama: lo que la IA cambió en la imagen decide el valor del archivo y el aviso de la página.")

## ¿Qué metadatos deben llevar las imágenes de producto generadas con IA?

Un solo campo: **Digital Source Type** (tipo de fuente digital). Dice cómo se hizo una imagen y pertenece al estándar IPTC, el que usan las agencias de noticias para describir sus fotos. IPTC publica [una lista cerrada de valores](https://cv.iptc.org/newscodes/digitalsourcetype/), así que eliges uno en vez de escribirlo con tus palabras.

En el archivo, el valor es una dirección completa: `http://cv.iptc.org/newscodes/digitalsourcetype/` seguida del código. Un «generado con IA» escrito a mano no está en la lista. Algunos editores muestran el nombre en inglés en lugar del código, así que aquí tienes los dos.

| Código                                 | Nombre que le da IPTC                      | Úsalo para                                                       |
| -------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------- |
| `trainedAlgorithmicMedia`              | Created using Generative AI                | La IA dibujó la imagen entera                                    |
| `compositeSynthetic`                   | Composite including generative AI elements | Varios elementos juntos, al menos uno de ellos generado          |
| `compositeWithTrainedAlgorithmicMedia` | Edited using Generative AI                 | Una foto cambiada con una herramienta como el Relleno generativo |
| `algorithmicallyEnhanced`              | Algorithmically-altered media              | Dar nitidez o quitar ruido; el contenido no cambia               |
| `humanEdits`                           | Human-edited media                         | Retoque con herramientas que no generan nada                     |

Casi todas las dudas vienen de dos casos.

**Una foto real con un fondo generado.** Pueden encajar dos valores. IPTC pone como ejemplo de `compositeWithTrainedAlgorithmicMedia` una foto completada con una herramienta generativa, y de `compositeSynthetic`, una mezcla con al menos un elemento generado. En una tienda escribiríamos el segundo, porque describe la mezcla y lo nombran las dos páginas de Google que verás más abajo.

**Una vista nueva redibujada a partir de una foto real.** Subes la foto de frente de una lámpara y la herramienta te da la parte de atrás. Nosotros usamos `trainedAlgorithmicMedia`: tu foto fue la referencia, pero la IA dibujó cada píxel. Es nuestra lectura; [la guía de IPTC](https://iptc.org/std/photometadata/documentation/userguide/) no incluye ese ejemplo.

## ¿Es obligatorio por ley etiquetar las imágenes de producto con IA?

En la Unión Europea, solo algunas. El [artículo 50 del Reglamento de Inteligencia Artificial](https://publications.europa.eu/resource/celex/02024R1689-20260727) se aplica desde el 2 de agosto de 2026 y reparte el trabajo en dos.

| Quién                                                                 | Qué tiene que hacer                                                                          |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| El proveedor: la empresa que ofrece la herramienta de IA              | Marcar lo que sale de ella de forma que un programa pueda detectarlo                         |
| El responsable del despliegue: quien usa la herramienta en su trabajo | Avisar de que una imagen es artificial cuando se trata de una ultrafalsificación (deep fake) |

**Lo más probable es que el responsable del despliegue seas tú.** Es la persona o empresa que usa la IA bajo su propia autoridad, fuera de su vida privada. Si una agencia te hace el anuncio y tú no decides si usa IA ni cómo, la Comisión dice que no lo eres (ejemplo del punto 14 de sus directrices).

**A una tienda de fuera de la UE también le puede afectar.** Ocurre cuando prevé que sus imágenes de IA se verán en la Unión. Las directrices ponen como ejemplo publicar un deep fake en internet, a la vista de todo el mundo; los canales que no puedes prever ni controlar no cuentan (punto 13).

Las multas llegan a 15 millones de euros o al 3 % de la facturación mundial (artículo 99). Para las pymes, el límite es la menor de las dos cifras.

### ¿Cuándo es un «deep fake» una foto de producto?

La ley lo llama «ultrafalsificación» e incluye los objetos: contenido de IA que se parece a algo que existe y que puede hacer creer, por error, que es auténtico o verídico. Para la Comisión también cuenta lo que podría existir de verdad, así que un producto que nadie ha fabricado no se libra sin más (punto 113).

Las [directrices de la Comisión](https://digital-strategy.ec.europa.eu/es/policies/guidelines-ai-transparency-obligations) citan los bienes de consumo entre esos objetos y dan ejemplos de publicidad. La tabla sigue [su texto completo](https://publications.europa.eu/resource/oj/C_202606005).

| Imagen                                                                                   | Qué dicen las directrices                                                                                                                             | Dónde                                 |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Imagen de IA que hace que el producto parezca distinto, más atractivo o de mejor calidad | Es un deep fake si puede inducir a error sobre el producto                                                                                            | Ejemplos tras el punto 116            |
| Producto real, como un coche, sobre un fondo de IA                                       | No lo es, si el anuncio no engaña sobre el producto ni sobre su uso                                                                                   | Ejemplos tras el punto 116            |
| Corrección de color, fondos ampliados o sustituidos por estética, cambio de escala       | Es probable que tenga solo un impacto menor; depende del caso                                                                                         | Punto 116                             |
| Imagen realista de IA, fiel al producto                                                  | Sin ejemplo. El realismo hace más probable que sea un deep fake, pero no lo decide                                                                    | Punto 114                             |
| Persona realista de IA que enseña un producto                                            | Cuenta como persona, aunque sea inventada. El vídeo de un influencer creado con IA que prueba un producto real figura entre los ejemplos de deep fake | Punto 113; ejemplos tras el punto 124 |

Una vista redibujada de tu producto entra en la cuarta fila. Una imagen puede contar como deep fake aunque no quieras engañar a nadie (punto 114), así que nosotros le pondríamos el aviso.

Las directrices no son vinculantes: solo el Tribunal de Justicia de la UE tiene la última palabra. También recuerdan que la publicidad engañosa sigue siendo ilegal, con aviso o sin él (punto 129). Esto no es asesoramiento jurídico, así que consulta un caso dudoso con un abogado.

## ¿Dónde va el aviso de IA en la ficha de producto?

En la imagen o justo al lado, donde nadie tenga que buscarlo. Los metadatos no lo sustituyen, porque quien compra no los ve (punto 117), y una línea perdida en las condiciones o detrás de un menú no cuenta como aviso claro (punto 142).

Copia el que encaje:

```text Avisos visibles para copiar
Hecha entera con IA:             Imagen generada con IA
Vista nueva desde una foto real: Vista generada con IA a partir de una foto real de este producto
Producto real, escena nueva:     Producto real, fondo generado con IA
Persona creada con IA:           La persona de esta imagen está generada con IA
```

El texto es nuestro, no una fórmula oficial. Ponlo también en el texto alternativo, para que quien usa un lector de pantalla reciba la misma información.

![Ficha de producto en un móvil: un molinillo de nogal con la nota «Producto real, fondo generado con IA» bajo la imagen](diagram:visible-label-example "Ilustración de una ficha de ejemplo: para un producto real sobre un fondo generado basta una nota bajo la imagen.")

**Si el aviso es opcional,** basta con un texto bajo la imagen.

**Si la imagen puede contar como deep fake,** pon el aviso en la propia imagen o haz que la página lo muestre encima. Lo pide la [página de la Comisión sobre sus iconos gratuitos](https://digital-strategy.ec.europa.eu/es/policies/eu-icons-labelling-ai-generated-content), y también que el icono siga visible cuando alguien comparta o descargue la imagen. Los iconos son opcionales y no demuestran por sí solos que cumples.

**Google Shopping acepta los avisos de IA.** Rechaza el texto promocional sobre las fotos, pero dice que [las etiquetas de IA que añades tú](https://support.google.com/merchants/answer/17231950?hl=es) no incumplen esa norma. Déjalas lejos de las esquinas y los bordes, donde se pueden recortar.

**Merchant Center tiene además un ajuste.** En los detalles del producto, abre **Gestionar imágenes** y elige **Gestionar etiqueta de IA** en el menú de la imagen. Google muestra entonces una etiqueta en los anuncios dirigidos a la UE y a algunos lugares más, como California y Nueva York.

**Amazon es distinto.** Su guía no permite texto en las imágenes de producto, salvo en las muestras de color. Ahí, usa una foto real en vez de una imagen que necesitaría el aviso.

**Cuidado con la miniatura.** Cuando la ley exige el aviso, tiene que estar la primera vez que alguien ve la imagen (punto 143), y en una tienda esa vez puede ser la página de categoría. La salida fácil es una foto real como imagen principal y las generadas más abajo en la galería.

## ¿Qué piden Google, Amazon, Etsy y Meta a las imágenes con IA?

Son normas de cada plataforma. Se aplican aunque la ley no te exija nada.

| Plataforma                                                                                                              | Qué pide                                                                                                                                                                                  | Tipo                                 |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| [Google Merchant Center](https://support.google.com/merchants/answer/14743464?hl=es)                                    | La etiqueta `TrainedAlgorithmicMedia` en todas las imágenes creadas con IA generativa. No quites la que escribió tu herramienta                                                           | Obligatorio                          |
| [Buscador de Google](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl=es) | Lee el Digital Source Type y admite cuatro valores de IA                                                                                                                                  | Recomendado                          |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881), página de EE. UU.                         | La palabra clave `contains-synthetic-performer` en el campo `dc:subject` si una persona fotorrealista está hecha por completo con IA                                                      | Obligatorio en ese caso              |
| Amazon, página de EE. UU.                                                                                               | Que cada imagen represente bien el producto. La principal lleva fondo blanco puro, con pocas excepciones                                                                                  | Obligatorio                          |
| [Etsy](https://help.etsy.com/hc/es/articles/115015663347)                                                               | Al menos una foto sin editar del artículo real, sobre un fondo real, en cada anuncio. Algunos tipos de artículo tienen excepciones                                                        | Obligatorio                          |
| Etsy, misma página                                                                                                      | Si editaste fotos con IA, dilo en la descripción                                                                                                                                          | Recomendado                          |
| [Meta](https://www.meta.com/es-es/help/artificial-intelligence/355108217670024/), anuncios                              | Añade su propia etiqueta, «Información sobre IA», a las imágenes creadas con IA o muy cambiadas con ella, incluidos los fondos generados. Cambiar el tamaño o corregir el color no cuenta | Automático, no en todos los anuncios |

**Las dos páginas de Google no coinciden.** El buscador admite cuatro valores. Merchant Center pide `TrainedAlgorithmicMedia`, y su lista de etiquetas que hay que conservar añade `CompositeSynthetic` y `AlgorithmicMedia`, que es para imágenes creadas con una fórmula. No dice qué pasa con `compositeWithTrainedAlgorithmicMedia`.

**Para un feed de Merchant Center,** sigue la norma al pie de la letra cuando la IA dibujó la imagen: `trainedAlgorithmicMedia`.

Con un producto real sobre un fondo generado, Google no aclara si se aplica esa norma. `compositeSynthetic` describe la imagen y está en su lista de etiquetas que conservar, pero Google no confirma que baste. Si no te puedes permitir que te rechacen un producto, usa `trainedAlgorithmicMedia` en la copia del feed o pregunta al soporte de Merchant Center.

Si tu herramienta ya escribió un valor, déjalo: Google pide que no quites estas etiquetas.

## ¿Cómo compruebas y escribes los metadatos de IA de una imagen?

Primero comprueba: puede que tu herramienta ya haya escrito el valor.

### Sin código

**Para comprobar,** abre el lector gratuito de IPTC, [Get IPTC Photo Metadata](https://getpmd.iptc.org/getiptcpmd.html). Pega la dirección de una imagen o elige una de tu ordenador, y busca **Digital Source Type** en la lista. IPTC tiene también [una extensión para Chrome y Firefox](https://iptc.org/standards/photo-metadata/browser-extensions/) que lee una imagen con el botón derecho.

**Para escribir,** IPTC remite a un panel para los programas de Adobe que [cubre su estándar de fotografía](https://iptc.org/standards/photo-metadata/custom-metadata-panel/), y aconseja usarlo en Bridge. Estos son los pasos de IPTC, con los menús en inglés:

1. En la aplicación Creative Cloud, ve a **Stock and Marketplace**, luego a **Plugins**, y busca «Custom Metadata».
2. En Bridge, abre **Window > Extensions > Custom Metadata** y selecciona tu imagen.
3. Busca **Digital Source Type** y elige el valor de su lista.

Después pasa el archivo terminado por el lector. Si el campo está vacío o muestra otro valor, no lo subas todavía.

¿No tienes Adobe? Envía el apartado siguiente a quien prepara tus imágenes o lleva tu tienda.

### Con un script

Guarda esto como `label.xmp` y cambia la última palabra de la dirección si tu caso es otro:

```xml label.xmp
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic"/>
  </rdf:RDF>
</x:xmpmeta>
```

Para la palabra clave de Amazon, sustituye el `/>` que cierra ese bloque por estas líneas:

```xml Palabra clave de Amazon para personas creadas con IA
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:subject><rdf:Bag><rdf:li>contains-synthetic-performer</rdf:li></rdf:Bag></dc:subject>
    </rdf:Description>
```

En un WebP ya terminado, [webpmux](https://developers.google.com/speed/webp/docs/webpmux), de Google, lo añade sin tocar la imagen. La segunda línea lo vuelve a leer:

```bash Etiqueta un WebP y léelo de nuevo
webpmux -set xmp label.xmp product.webp -o product-labelled.webp
webpmux -get xmp product-labelled.webp -o check.xmp
```

En un JPEG, escríbelo al guardar la copia con el tamaño nuevo, aquí con Python y Pillow:

```python Cambia el tamaño de un JPEG y etiquétalo
from pathlib import Path
from PIL import Image, ImageOps

label = Path("label.xmp").read_bytes()
photo = ImageOps.exif_transpose(Image.open("product.jpg"))
photo.thumbnail((1600, 1600))
photo.save("product-labelled.jpg", quality=90, xmp=label,
           icc_profile=photo.info.get("icc_profile"))

print(Image.open("product-labelled.jpg").info["xmp"].decode())
```

Ejecutamos estos bloques con una imagen de prueba y el valor se leyó completo. Sustituyen cualquier otro dato XMP del archivo, como el nombre del autor, así que añade los tuyos a `label.xmp` si los necesitas.

Algunos generadores firman además el archivo con Content Credentials (C2PA), unas credenciales que cuentan su origen. Si lo guardas otra vez, esa firma se puede perder, y no puedes reescribirla a mano. Google pide que no la quites, así que conserva el original y usa la exportación de la propia herramienta siempre que puedas.

## ¿Por qué desaparece el dato de IA al exportar?

Porque muchas herramientas descartan los metadatos al cambiar el tamaño o el formato, salvo que les pidas lo contrario. Dibujamos una mesa sencilla, escribimos `trainedAlgorithmicMedia` en el archivo y lo pasamos por cinco herramientas habituales. Cuatro lo perdieron con los ajustes por defecto.

| Herramienta     | Por defecto | Cómo conservarlo                                                                      |
| --------------- | ----------- | ------------------------------------------------------------------------------------- |
| sharp (Node)    | Se pierde   | Añade `.keepMetadata()`                                                               |
| Pillow (Python) | Se pierde   | Pasa `xmp=` al guardar un JPEG o un WebP, como arriba                                 |
| cwebp           | Se pierde   | Añade `-metadata all`, o `-metadata xmp` para dejar fuera los datos EXIF de la cámara |
| ffmpeg          | Se pierde   | Tampoco lo conservó con `-map_metadata 0`. Escribe el valor después                   |
| sips (macOS)    | Se conserva | No tienes que hacer nada                                                              |

Es un ajuste por defecto, y tanto [sharp](https://sharp.pixelplumbing.com/api-output/) como [cwebp](https://developers.google.com/speed/webp/docs/cwebp) lo documentan. Conservar el dato sumó menos de 1 KB a cada archivo.

![Camino de una imagen del generador a la ficha: al exportar se puede perder el dato, así que se escribe en el último paso](diagram:metadata-export-path "Diagrama: redimensionar y convertir puede borrar el dato, así que escríbelo al final y vuelve a leerlo en la página publicada.")

Con este orden se conserva:

1. Termina los retoques.
2. Cambia el tamaño y el formato.
3. Escribe el valor, como último cambio del archivo.
4. Súbelo.
5. Copia la dirección de la imagen desde la ficha ya publicada y pégala en el lector de IPTC.

El paso 5 importa porque tu tienda puede volver a convertir la imagen. En WordPress depende del servidor: su documentación dice que la biblioteca de imágenes GD [siempre borra los perfiles](https://developer.wordpress.org/reference/hooks/image_strip_meta/) al cambiar el tamaño, mientras que el código para Imagick, la otra biblioteca, [protege el XMP](https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/).

## ¿Qué conviene valorar antes de usar IA en las imágenes de una ficha de producto?

Responde a estas cinco preguntas antes de cambiar un catálogo entero:

1. **¿Qué va a cambiar, el entorno o el producto?** Si es el producto, haz una foto. En [qué retoques son seguros](/es/guias/fotografia-de-producto-con-ia#que-retoques-con-ia-son-seguros-en-una-ficha-de-producto) los tienes uno a uno.
2. **¿Tienes una foto real** del mismo artículo y acabado para comparar? Si no, [empieza por ahí](/es/guias/fotografia-de-producto-para-ecommerce).
3. **¿Dónde se va a publicar?** Cada destino tiene su fila más arriba.
4. **¿Tu exportación conserva el dato?** Prueba con un archivo antes de hacer cien, venga del generador que venga, el nuestro incluido.
5. **¿Quién la aprueba y dónde queda apuntado?** Guarda el original, la versión publicada, la fecha, el valor y la herramienta con su modelo de IA. Los de Easy Render están en la [página de modelos](/es/modelos).

Si la misma foto va a servir también para un modelo 3D, lee [cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) antes de hacerla, porque el ángulo importa.

## ¿Cuánto control de calidad diario necesitan las imágenes de producto hechas con IA?

No existe una cifra oficial. Depende de cuántas imágenes nuevas entren ese día, no del tamaño de tu catálogo. Esta es la rutina que proponemos:

- **Una a una:** las imágenes principales, las variantes de color y todas aquellas en las que la IA dibujó el producto. Usa [esta revisión visual](/es/guias/fotografia-de-producto-con-ia#como-revisas-una-imagen-de-ia-antes-de-publicarla).
- **Una muestra:** las imágenes en las que la misma receta cambió solo el fondo.
- **Todas, con un script:** que el valor esté en los metadatos y que haya aviso donde toca.

Para la muestra, mira 59 imágenes al azar si quieres un 95 % de probabilidad de detectar un fallo que afecte a una de cada 20. Para una de cada 50 necesitas 149. Con lotes pequeños es más sencillo mirarlo todo, y una sola imagen mala basta para parar el lote.

## ¿Qué falla al etiquetar imágenes con IA y cómo se arregla?

| Lo que ves                                                          | Causa probable                                           | Qué hacer                                                   |
| ------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------- |
| El archivo tenía el valor y el publicado no                         | Lo borró un cambio de tamaño, una conversión o tu tienda | Escríbelo al final y lee la imagen de la página publicada   |
| Un lector dice que no hay datos, pero tú lo escribiste              | Solo mira el EXIF, y este campo está en el XMP           | Usa el lector de IPTC                                       |
| En el campo pone «generado con IA»                                  | Alguien escribió texto libre                             | Cámbialo por la dirección completa del valor                |
| Todas las imágenes del lote figuran como hechas por completo con IA | Se aplicó un único valor a todo                          | Ponlo según el tipo de imagen, con la primera tabla         |
| Google rechaza la imagen principal por llevar texto encima          | Texto promocional o marca de agua sobre la foto          | Quítalo. Un aviso de IA puede quedarse, lejos de los bordes |
| El valor desapareció al quitar la ubicación                         | Se borraron todos los metadatos                          | Quita solo los datos privados y conserva el valor de IA     |

## Preguntas frecuentes

### ¿Quitar el fondo cuenta como imagen generada con IA?

Por sí solo, no: las directrices incluyen borrar un fondo entre las ediciones estándar que las herramientas de IA no tienen que marcar (punto 92). Si después la herramienta genera un fondo nuevo, usa `compositeSynthetic`. Un [fondo blanco](/es/guias/fotografia-producto-fondo-blanco) que estaba delante de tu cámara no necesita ningún valor de IA.

### ¿Tengo que etiquetar las imágenes de IA que hice antes de agosto de 2026?

Según las directrices, los deep fakes creados antes del 2 de agosto de 2026 no tienen que etiquetarse con carácter retroactivo, aunque animan a hacerlo si el esfuerzo es razonable (punto 154). Las normas de las plataformas van aparte: Google Merchant Center pide los metadatos en todas las imágenes creadas con IA generativa, sin mencionar excepciones para las antiguas.

### ¿Puedo publicar una imagen de IA inexacta si la etiqueto?

No, porque el aviso cuenta cómo se hizo la imagen, pero no la hace fiel al producto. Si el color, la forma o el número de piezas están mal, quien compra sigue llevándose una idea falsa de lo que va a recibir. Amazon exige además que cada imagen represente bien el producto, así que usa una foto real.

### ¿Tengo que etiquetar las imágenes de IA si mi tienda está fuera de la UE?

Puede que sí. Las directrices incluyen a la empresa de otro país que prevé que sus imágenes de IA se usen en la Unión, y ponen como ejemplo publicar un deep fake en internet, en abierto (punto 13). Tu país puede tener normas que aquí no tratamos, y las de cada plataforma se aplican vendas donde vendas.
