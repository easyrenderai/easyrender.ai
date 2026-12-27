---

group: "3d-product-rendering"
topic: making
title: "Render de producto: precio por imagen y pasos en Blender"
description: "Cuánto cuesta un render de producto en cuatro tarifas públicas, cuándo conviene más una foto y cómo hacer tu primer render en Blender, paso a paso."
date: 2027-02-02
updated: 2027-02-02
author: Jorge Rodríguez
authorType: person
keyword: "render de producto"
cta: "¿Aún no tienes un modelo 3D para hacer el render? Sube una foto de producto y revisa gratis todos sus lados, con una cuenta gratuita y sin tarjeta."
---

Un render de producto es una imagen fija que sale de un modelo 3D y no de una cámara. En cuatro tarifas públicas cuesta entre 1 € y 250 £ por imagen con fondo liso, y las cuatro cobran aparte el modelo 3D. Si ya tienes el modelo, puedes hacer el render en Blender, que es gratis.

![Ilustración de unos auriculares de diadema, mitad con sus materiales acabados y mitad en arcilla gris bajo una malla blanca](/blog/illustrations/3d-product-rendering/hero.webp "Ilustración, no un resultado de Easy Render: unos auriculares de diadema, mitad acabados y mitad en malla 3D.")

¿Ya tienes el modelo? Ve directo a [los pasos en Blender](#como-se-hace-un-render-de-producto-en-blender).

## ¿Qué es un render de producto?

Es el último paso de un proceso. Primero alguien construye el producto como modelo 3D, con sus materiales; después coloca las luces y una cámara y saca una imagen. Esa última parte se puede repetir tantas veces como quieras sin volver a construir el producto.

Los estudios también lo llaman infografía 3D, visualización de producto o CGI (imagen hecha por ordenador). Visualización es la palabra más amplia: puede incluir animaciones y visores 3D.

| Qué encargas | Qué recibes                             | Para qué sirve                                      |
| ------------ | --------------------------------------- | --------------------------------------------------- |
| Modelo 3D    | Un archivo, por ejemplo un GLB          | Realidad aumentada, un visor 3D y todos los renders |
| Render       | Una imagen fija, en JPG o PNG           | Fichas de producto, catálogos, anuncios             |
| Visor 3D     | El modelo en tu web, que se puede girar | Que el comprador lo mire por todos lados            |

La diferencia se nota cuando pides precio. «Un render» es una sola imagen, y necesita un modelo que alguien tiene que hacer o que ya existe.

## ¿Cuánto cuesta un render de producto?

Consultamos estas tarifas el 26 de diciembre de 2026. Son precios de partida u horquillas que publica cada estudio, en su propia moneda. Ninguna incluye impuestos.

| Estudio                                                                       | Fondo liso, por imagen                                                   | ¿Incluye el modelo 3D?                                             | En una escena, por imagen     |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ | ----------------------------- |
| [Navir](https://navir.studio/3d-product-rendering-cost), Reino Unido          | Desde 250 £ la primera vista y desde 120 £ cada vista adicional          | No: desde 450 £ por producto, una sola vez, si tienes archivos CAD | Desde 750 £                   |
| [Render Roll](https://renderroll.com/uk/product-rendering-cost/), Reino Unido | Desde 90 £ por tres imágenes de un producto sencillo, unas 30 £ cada una | No: desde 150 £ si es sencillo                                     | Bajo presupuesto              |
| [Marjoram Studio](https://www.marjoramstudio.com/pricing/), Polonia           | De 35 € a 150 €                                                          | Va aparte: de 35 € a 350 €                                         | De 140 € a 470 €              |
| [Lampyre](https://www.lampyre.net/en/tarifs/), Francia                        | De 1 € a 5 €                                                             | No: el modelo tiene que existir ya. De 25 € a 50 € si es sencillo  | De 5 € a 10 €, acabada con IA |

Cuatro tarifas son ejemplos, no el precio de mercado. Para una visión más amplia, el proveedor 3Dstudio.co publicó [su propio estudio de tarifas públicas](https://3dstudio.co/blog/3d-rendering-cost-study-2026/), con datos recogidos en octubre de 2026.

Para una imagen de producto da una mediana de 260 €, y la mitad de sus fuentes queda entre 163 € y 370 €. Esa cifra se apoya en solo ocho fuentes, así que tómala como una orientación.

### ¿Cómo se calcula el precio real por imagen?

Suma todo lo que vas a pagar por un producto y divídelo entre las imágenes que vas a usar. Este es el cálculo con los precios de partida de Navir, los más altos de las cuatro, sin impuestos.

1. **Apunta el gasto único.** El modelo: 450 £, si puedes enviar archivos CAD, los planos digitales con los que trabaja tu fabricante.
2. **Suma la primera vista:** 250 £.
3. **Suma las vistas adicionales.** Para cuatro imágenes te faltan tres: 3 × 120 £ = 360 £.
4. **Haz la suma:** 450 £ + 250 £ + 360 £ = 1.060 £.
5. **Divide entre el número de imágenes:** 1.060 £ ÷ 4 = 265 £ cada una.

| Imágenes del mismo producto | Total   | Por imagen |
| --------------------------- | ------- | ---------- |
| 1                           | 700 £   | 700 £      |
| 4                           | 1.060 £ | 265 £      |
| 10                          | 1.780 £ | 178 £      |

El modelo hace que un render suelto salga caro y que el décimo salga más barato. Haz la misma cuenta con cada presupuesto y usa el número de imágenes que de verdad vas a publicar. Si ya tienes un modelo que sirva, sáltate el paso 1.

Algunas ofertas lo incluyen todo. Marjoram Studio publica un encargo piloto de muebles por 450 € sin impuestos: una pieza en cuatro telas, con su modelo y un solo ángulo, es decir, cuatro imágenes a 112,50 € cada una. Para el precio del modelo solo, mira [cuánto cuesta un modelo 3D de producto](/es/guias/cuanto-cuesta-un-modelo-3d).

### ¿Qué hay que preguntarle al estudio?

Dos precios «por imagen» pueden esconder trabajos muy distintos. Envía el mismo mensaje a todos los estudios, rellena los corchetes y compara las respuestas línea a línea.

```text Mensaje para un estudio de renders
Hola:

Necesito presupuesto para unos renders de producto.

Producto: [nombre, medidas, materiales]
Os puedo enviar: [fotos / archivos CAD / un modelo 3D / una muestra]
Imágenes: [número] vistas en [fondo blanco / una escena], a [píxeles] px
Colores o acabados: [número]

¿Me podéis pasar el precio de cada cosa por separado?
1. El modelo 3D, y si me entregáis el archivo
2. La primera imagen y cada vista adicional
3. Cada color adicional
4. Los cambios: cuántas rondas entran y cuánto cuestan las siguientes
5. El IVA u otros impuestos

Confirmadme también, por favor:
- qué archivos recibiré (JPG, PNG con fondo transparente)
- dónde puedo usar las imágenes y durante cuánto tiempo
- si hay un pedido mínimo
- el plazo de entrega, contado desde que tengáis todo el material

Gracias y un saludo.
```

Si un estudio te contesta con un total, pregúntale cuáles de las cinco líneas cubre. La línea que falta es la que hace subir el precio después.

## ¿Cuándo es mejor una foto?

Cuando tienes el producto delante, necesitas pocas imágenes y no vas a cambiarle el color. Un ejemplo publicado: el fotógrafo [Martin Edwards](https://martinedwards.photography/pricing/), del Reino Unido, cobra 35 £ más el IVA británico por imagen en fondo blanco, en pedidos de una a cinco. Cuatro salen por 140 £ sin impuestos.

Con las tarifas de arriba, cuatro renders con su modelo cuestan entre 29 € y 70 € en Lampyre, para un producto sencillo, y 1.060 £ en Navir. No des por hecho que una de las dos vías es más barata: pide los dos totales y compara también las muestras.

Para ver tarifas de más fotógrafos, mira [cuánto cuesta la fotografía de producto](/es/guias/precio-fotografia-de-producto).

| Tu situación                                            | Empieza por                                  |
| ------------------------------------------------------- | -------------------------------------------- |
| Tienes la pieza y necesitas pocas imágenes              | Una foto                                     |
| Cada pieza es única: vintage, artesanía, piedra natural | Una foto de esa misma pieza                  |
| Vendes en Etsy                                          | Una foto real, y además renders si quieres   |
| El producto aún no está fabricado                       | Un render, a partir de planos o archivos CAD |
| Una misma forma en muchos colores o acabados            | Un render, porque el modelo se reutiliza     |
| También quieres realidad aumentada o un visor 3D        | Un modelo 3D, y los renders que salgan de él |

**Etsy pide una foto.** Cada anuncio necesita [al menos una foto sin editar del artículo real](https://help.etsy.com/hc/es/articles/115015663347), sobre un fondo real. No hace falta que sea la primera imagen. Etsy avisa de que puede haber excepciones según lo que vendas, y tiene normas propias para impresión bajo demanda y para artículos personalizados, hechos por encargo y digitales.

**Google pide el producto exacto.** Sus [normas para la imagen principal](https://support.google.com/merchants/answer/6324350?hl=es) no mencionan los renders 3D. Sí rechazan los prototipos y las ilustraciones que no muestren el producto físico, y piden una imagen distinta para cada color o acabado. En bricolaje (herramientas y materiales de construcción), vehículos y recambios, y software sí admiten una imagen genérica.

Por eso, un render para Google tiene que coincidir con lo que envías: misma forma, mismo color y mismo acabado. Desde el 31 de enero de 2027, el tamaño mínimo es de 500 × 500 píxeles para todos los productos, y Google recomienda 1500 × 1500 o más.

Si la imagen se ha creado con IA generativa, conserva en el archivo los metadatos que lo indican, porque Google los exige. Pregúntaselo al estudio, ya que algunos acaban sus escenas con IA.

## ¿Cómo se hace un render de producto en Blender?

Necesitas Blender, que es gratuito ([su licencia se aplica al programa, no a lo que creas con él](https://docs.blender.org/manual/es/latest/getting_started/about/license.html)), y un modelo 3D de tu producto en GLB. Al terminar tendrás un JPG cuadrado sobre blanco, con una sombra suave, listo para subir. Usamos Blender 5.2.3; en otra versión, algún nombre puede cambiar.

Damos el nombre de los menús en español y, entre paréntesis, en inglés. Las pestañas de la derecha son iconos: deja el puntero encima para leer el nombre. Escribe los decimales con punto, como aparecen en los pasos y en la tabla de la luz.

Mantén el puntero sobre la vista 3D, la zona grande del centro, cuando pulses una tecla. En un portátil Mac, dos dedos en el trackpad giran la vista y el gesto de pellizcar hace zoom; con ratón, pulsa la rueda y arrastra para girar, y hazla rodar para acercarte o alejarte.

### 1. Importa el producto

1. Abre Blender y cierra la ventana de bienvenida. Haz clic en el cubo, pulsa `X` y confirma para borrarlo. Haz lo mismo con la luz y deja la cámara.
2. Elige **Archivo > Importar > glTF 2.0 (.glb/.gltf)**, busca tu archivo e impórtalo. No hagas clic todavía en el modelo: si viene en varias partes, ahora están todas seleccionadas y un clic dejaría solo una.
3. Elige **Vista > Punto de vista > Frontal (View > Viewpoint > Front)** y después **Vista > Encuadrar lo seleccionado (Frame Selected)**, para que el producto llene la pantalla. Si lo ves de espaldas, pulsa `R`, luego `Z`, escribe 180 y pulsa `Intro`. Las posiciones de la luz, más abajo, solo valen si el producto te mira de frente.
4. Pulsa `N`, abre la pestaña **Elemento (Item)** y mira **Dimensiones**, en metros. Si el modelo tiene varias partes, eso es solo una de ellas: abre el GLB en nuestro [visor 3D](/es/visor-3d), que te da las medidas del producto entero.
5. Si el tamaño está mal, pulsa `S`, escribe por cuánto hay que multiplicarlo, por ejemplo 0.1, y pulsa `Intro`. Después vuelve a elegir **Vista > Encuadrar lo seleccionado**.
6. Pulsa `Z` y elige **Previsualización de materiales (Material Preview)** para ver los colores.

### 2. Ponle un suelo

1. Elige **Agregar > Malla > Plano (Add > Mesh > Plane)**. En el panel pequeño que se abre abajo a la izquierda, pon **Tamaño (Size)** en 10 m.
2. El suelo sigue seleccionado: de frente es la línea naranja. Si el producto flota o se hunde, cambia la **Posición Z (Location Z)** del suelo en la pestaña **Elemento** hasta que se toquen. Para volver a seleccionar el suelo más adelante, haz clic en **Plano** en la lista de arriba a la derecha.

### 3. Coloca la cámara

1. En la pestaña **Propiedades de salida (Output Properties)**, a la derecha, pon **Resolución X** e **Y** en 2000.
2. Haz clic en la cámara. En su pestaña **Propiedades de datos del objeto (Object Data Properties)**, pon **Distancia focal (Focal Length)** en 85 mm. Un objetivo más largo, desde más lejos, deforma menos la pieza: en nuestra prueba, la copa más cercana de los auriculares (la parte que cubre la oreja) medía en la imagen 1,17 veces la altura de la otra a 85 mm, y 1,79 veces a 24 mm.
3. Desde la vista frontal, elige tres veces **Vista > Navegación > Orbitar a derecha (Navigation > Orbit Right)** y una vez **Orbitar a arriba (Orbit Up)**: cada vez, la vista gira 15°, así que acabas cerca del ángulo de nuestras imágenes (38° hacia un lado y 9° hacia arriba). Después elige **Vista > Alinear vista > Alinear cámara activa a la vista (Align View > Align Active Camera to View)**.
4. En el panel lateral, abre la pestaña **Vista (View)** y marca **Cámara a la vista (Camera to View)**. Aleja el zoom hasta que quede algo de aire alrededor del producto; para centrarlo, mantén pulsada `Mayús` mientras giras la vista. Luego desmarca la casilla, para que la cámara no se mueva.
5. Para volver a mirar por la cámara más adelante, elige **Vista > Cámaras > Cámara activa (Cameras > Active Camera)**.

### 4. Añade la luz

1. Elige **Agregar > Luz > Área (Add > Light > Area)**. En la pestaña **Elemento**, pon **Posición X** en 0 y copia Y y Z de la tabla. La luz queda delante del producto y por encima, a la izquierda de la cámara.
2. En la pestaña **Propiedades de datos del objeto** de la luz, pon **Tamaño (Size)** y **Potencia (Power)** con los valores de la misma fila.
3. **Apúntala al producto.** La luz sigue seleccionada, así que mantén pulsada `Mayús`, haz clic en el producto y elige **Objeto > Rastreo > Restricción Apuntar (Object > Track > Track to Constraint)**. Si has perdido la selección, haz clic antes en **Área** en la lista de arriba a la derecha.
4. En la pestaña **Propiedades del entorno (World Properties)**, pon **Color** en blanco e **Intensidad (Strength)** en 1. Eso te da el fondo blanco y luz por todos los lados.

| Lado más largo del producto | Posición Y | Posición Z | Tamaño | Potencia |
| --------------------------- | ---------- | ---------- | ------ | -------- |
| 0.2 m                       | -0.36 m    | 0.44 m     | 0.4 m  | 5 W      |
| 0.3 m                       | -0.54 m    | 0.66 m     | 0.6 m  | 10 W     |
| 0.5 m                       | -0.9 m     | 1.1 m      | 1 m    | 28 W     |
| 1 m                         | -1.8 m     | 2.2 m      | 2 m    | 113 W    |
| 2 m                         | -3.6 m     | 4.4 m      | 4 m    | 454 W    |

Ajustamos estos valores con unos auriculares de 0,21 m de ancho y comprobamos la regla a cinco veces ese tamaño; las demás filas están calculadas. Valen para un producto colocado en el centro de la escena. Una luz más pequeña da [una sombra más dura](https://docs.blender.org/manual/es/latest/render/lights/light_object.html), así que cambia una sola cosa cada vez.

### 5. Ajusta el render

1. En la pestaña **Propiedades de procesamiento (Render Properties)**, pon **Motor de procesamiento (Render Engine)** en **Cycles** y **Dispositivo (Device)** en **GPU (GPU Compute)**, para usar tu tarjeta gráfica.
2. Si **Dispositivo** sale en gris, elige **Editar > Preferencias > Sistema (Edit > Preferences > System)**. En **Dispositivos para procesamiento con Cycles (Cycles Render Devices)**, elige el tipo que ofrezca tu tarjeta y márcala. Si no tienes tarjeta, deja **CPU**: funciona igual, solo que más despacio.
3. En **Muestreo > Procesar (Sampling > Render)**, pon **Muestras máx (Max Samples)** en 64 y deja activada **Reducción de ruido (Denoise)**.
4. Abre **Administración de color (Color Management)** y pon **Vista (View)** en **Estándar (Standard)**. Con el valor por defecto, **AgX**, el fondo blanco sale gris.
5. Haz clic en el suelo. En la pestaña **Propiedades de objetos (Object Properties)**, abre **Visibilidad (Visibility)** y marca **Captor de sombras (Shadow Catcher)**. El suelo desaparece de la imagen y solo queda su sombra.

### 6. Haz el render, revísalo y guárdalo

1. Elige **Procesar > Procesar imagen (Render > Render Image)** o pulsa `F12`. La imagen se abre en su propia ventana.
2. Mírala a tamaño completo, junto a una foto del producto real. Revisa el contorno, el color, el brillo y la sombra bajo la base.
3. Si un lado claro se funde con el fondo, baja la **Potencia** de la luz y repite el render. Un producto blanco puede necesitar 0: el entorno blanco lo sigue iluminando.
4. En la ventana de la imagen, elige **Imagen > Guardar como (Image > Save As)**. Pon el formato en **JPEG**, elige una carpeta y guarda.
5. Abre el JPG fuera de Blender y comprueba que es el bueno. Después guarda la escena con **Archivo > Guardar**, para usar la misma luz con el siguiente producto.

Antes de publicarlo, pide el visto bueno a alguien que conozca el producto. Si prefieres que un agente de IA te monte la escena, mira [cómo usar Blender MCP con un producto](/es/guias/blender-mcp-flujo-producto).

## ¿Qué cambia la luz en un render?

Casi todo el ambiente y nada del producto. Iluminamos los mismos auriculares dos veces, con la misma cámara y los mismos materiales.

![Los mismos auriculares en dos renders: claros sobre fondo blanco, y oscuros sobre un suelo negro con una luz detrás](/blog/illustrations/3d-product-rendering/two-lights.webp "Ilustración: los mismos auriculares y la misma cámara con dos juegos de luces. Blender 5.2.3, Cycles, 64 muestras con Reducción de ruido.")

|                | Clara y uniforme                                   | Oscura y dramática                                                                                  |
| -------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Fondo          | Blanco, y el entorno blanco rellena las sombras    | Suelo casi negro que se pierde en el negro                                                          |
| Luz principal  | La de la tabla: el doble de grande que el producto | En el mismo sitio, la mitad de grande y con 1,6 veces la potencia                                   |
| Contraluz      | No lleva                                           | Tan grande como el producto y con 0,8 veces la potencia de la tabla                                 |
| Qué se ve      | Todas las partes, con una sombra clara y suave     | Sombras profundas, un filo de luz en la diadema, y resaltan el grano del cuero y el metal cepillado |
| Para qué sirve | Fichas y catálogos                                 | Una portada, una campaña, un detalle                                                                |

![Diagrama: los dos montajes desde arriba, con la cámara, las luces y una cartulina negra en torno a los auriculares](diagram:light-setup "Diagrama: los dos montajes desde arriba, con sus proporciones. La cartulina negra solo está para que el metal la refleje.")

**¿Tu producto lleva metal?** En una escena blanca refleja blanco y se ve plano. Haz lo mismo que hicimos en la imagen clara, con un plano que hace de cartulina negra:

1. Agrega un plano con **Tamaño** igual al lado más largo del producto. En la pestaña **Propiedades de materiales (Material Properties)**, pulsa **Nuevo (New)** y elige un **Color base (Base Color)** negro.
2. Colócalo a la izquierda de lo que ve la cámara. Para un producto de 0,2 m, usa **Posición** X -0.13, Y -0.25 y Z 0.1 m, y multiplica los tres valores si es más grande. Después apúntalo al producto, como hiciste con la luz.
3. Mira por la cámara. Si el plano se ve, muévelo más a la izquierda.
4. En **Propiedades de objetos > Visibilidad > Visibilidad a los rayos (Ray Visibility)**, desmarca **Sombra (Shadow)**, para que no oscurezca el suelo.

Para probar la versión oscura en la misma escena:

1. Haz clic en el suelo y desmarca **Captor de sombras**. En su pestaña **Propiedades de materiales**, pulsa **Nuevo** y elige un **Color base** casi negro; el nuestro es 0.02 en rojo, verde y azul.
2. En **Propiedades del entorno**, pon **Intensidad** en 0. El suelo se pierde entonces en el negro, sin línea de horizonte.
3. Reduce a la mitad el **Tamaño** de la luz principal. En nuestros auriculares, su **Potencia** pasó de 5 W a 8 W.
4. Agrega una segunda luz de área detrás del producto, tan grande como él. Pon **Posición Y** y **Z** en el doble de su lado más largo, 0.4 m en nuestro caso, y **Potencia** en 4 W. Apúntala igual que la otra.
5. En **Administración de color**, vuelve a poner **Vista** en **AgX**, que suaviza las zonas más brillantes.

Las mismas ideas valen con una cámara: mira cómo [iluminar una foto de producto](/es/guias/iluminacion-fotografia-de-producto).

## ¿Cuántas muestras necesita un render de producto?

Usa 16 con **Reducción de ruido** para una prueba y 64 con **Reducción de ruido** para la imagen final. Las muestras son las veces que Blender calcula cada punto de la imagen: cuantas más pongas, [más limpia sale y más tarda](https://docs.blender.org/manual/es/latest/render/cycles/render_settings/sampling.html).

![Tres detalles del borde de una misma sombra: con grano a 16 muestras, casi limpio a 256 y liso a 16 con Reducción de ruido](/blog/illustrations/3d-product-rendering/shadow-samples.webp "Ilustración: la misma sombra, ampliada, con 16 muestras, con 256 y con 16 más Reducción de ruido. Blender 5.2.3, Cycles.")

| Muestras | Reducción de ruido | Tiempo | El borde de la sombra        |
| -------- | ------------------ | ------ | ---------------------------- |
| 16       | No                 | 1,3 s  | Mucho grano, irregular       |
| 256      | No                 | 10,4 s | Casi limpio                  |
| 16       | Sí                 | 5,5 s  | Limpio, algo suavizado       |
| 64       | Sí                 | 7,1 s  | Limpio                       |
| 256      | Sí                 | 14,9 s | Limpio, se ve igual que a 64 |

Son tiempos de la imagen oscura, a 2000 × 2000 píxeles, con el chip gráfico de un Apple M3 Max: el valor central de tres pruebas, con **Umbral de ruido (Noise Threshold)** desactivado para fijar las muestras. Los tuyos serán otros, así que compara unas filas con otras. Juzga la sombra a tamaño completo: el grano se nota antes ahí.

## ¿Cómo se consigue un fondo blanco puro en Blender?

Deja el entorno en blanco y **Vista**, dentro de **Administración de color**, en **Estándar**. Ese ajuste, la transformación de vista, es la forma en que Blender pasa la luz que ha calculado a los colores de tu pantalla, y también cambia el blanco. En un archivo de imagen, el blanco puro es 255.

![Los mismos auriculares con tres transformaciones de vista: fondo gris, fondo gris muy claro y fondo blanco](/blog/illustrations/3d-product-rendering/white-background.webp "Ilustración: una escena y tres transformaciones de vista. El fondo es 197 con AgX, 239 con Khronos PBR Neutral y 255 con Estándar.")

| Vista                     | Fondo blanco, sobre 255 | Para qué es, según Blender                                     |
| ------------------------- | ----------------------- | -------------------------------------------------------------- |
| AgX, el valor por defecto | 197                     | Resultados fotográficos, con los colores vivos más suaves      |
| Khronos PBR Neutral       | 239                     | Mantener el color propio del material, en imágenes de producto |
| Estándar                  | 255                     | Sin conversión añadida                                         |

Los usos salen del [manual de Blender](https://docs.blender.org/manual/es/latest/render/color_management/displays_views.html). **Estándar** puede quemar las zonas claras, así que deja la luz lo bastante baja como para ver detalle en ellas. Elijas la que elijas, usa la misma en todo el catálogo.

**¿Es blanco hasta el borde?** Abre el JPG en un editor de imágenes y haz clic en las esquinas y los bordes con el cuentagotas. En el nuestro, las esquinas de arriba daban 255; las de abajo, entre 248 y 250; y el borde, 219 donde llega la sombra.

Si un canal de venta pide blanco puro en todo el contorno, haz clic en el suelo, ve a **Propiedades de objetos > Visibilidad > Mostrar en (Show In)** y desmarca **Procesamiento (Renders)**. Después pon **Exposición (Exposure)** en 0.1 en **Administración de color** y repite el render. Nuestro JPG dio entonces 255 hasta los bordes, pero sin sombra.

**¿Necesitas el fondo transparente?** Así podrás poner el producto sobre otro color más adelante, con su sombra.

1. Deja el suelo como **Captor de sombras**.
2. En **Propiedades de procesamiento**, abre **Opciones de película (Film)** y marca **Transparencia (Transparent)**.
3. Haz el render, elige **Imagen > Guardar como** y guarda en **PNG** con color **RVAα (RGBA)**.

Para una ficha sobre blanco, usa el JPG. Cuando pusimos nuestro PNG sobre blanco, la sombra salió mucho más oscura: 60 en su punto más oscuro, frente a 126 en el JPG. Etsy [no admite PNG transparentes](https://help.etsy.com/hc/es/articles/115015663347): esas partes se ven negras.

Con una cámara el problema es otro, y lo explicamos en [fotografía de producto con fondo blanco](/es/guias/fotografia-producto-fondo-blanco).

## ¿Por dónde empiezas si solo tienes una foto?

Primero necesitas el modelo. [Cómo hacer un modelo 3D](/es/guias/como-hacer-un-modelo-3d) compara las formas de conseguirlo. Con Easy Render partes de una sola foto de producto.

1. **Haz clic en [Subir una foto](/es#try)** y elige una nítida. La vista previa empieza sola, hasta un límite diario.
2. **Crea tu cuenta gratuita** para ver el resultado. No hace falta tarjeta.
3. **Revisa las nueve vistas.** Si algo no está bien, usa **Corregir las vistas** o **Corregir una vista**; antes de aceptar ves lo que cuesta.
4. **Haz clic en Crear modelo 3D.** Cuesta {{renderCredits}} créditos, y te los devolvemos si la creación falla. Los planes están en la [página de precios](/es/precios).
5. **Escribe el ancho, el fondo o el alto reales en la pestaña Tamaño**, en centímetros, y haz clic en **Guardar tamaño**. La descarga los usa, así que en Blender las dimensiones ya salen bien.
6. **Descárgalo.** Quédate con el GLB para los pasos de arriba. También lo tienes en USDZ, OBJ, FBX y BLEND.

## ¿Qué suele fallar y cómo se arregla?

| Qué ves                                   | Causa probable                                                               | Solución                                                                                                      |
| ----------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| El fondo blanco sale gris                 | **Vista** está en AgX, o el entorno por debajo de 1                          | Pon **Vista** en **Estándar** y la **Intensidad** del entorno en 1                                            |
| Se ven el suelo y una línea de horizonte  | **Captor de sombras** está desactivado, o el motor es EEVEE, que no lo tiene | Pon **Cycles** y marca **Captor de sombras** en el suelo                                                      |
| El producto flota                         | No toca el suelo, o el suelo está oculto                                     | Míralo de frente y corrige la **Posición Z** del suelo                                                        |
| Grano en la sombra                        | Pocas muestras, con **Reducción de ruido** desactivada                       | Activa **Reducción de ruido** o sube **Muestras máx**                                                         |
| Un producto claro desaparece en el blanco | Demasiada luz                                                                | Baja la **Potencia** de la luz, hasta 0 si el producto es blanco                                              |
| El metal se ve blanco y plano             | Refleja una escena blanca                                                    | Pon un plano negro a su izquierda, fuera de la imagen, con **Visibilidad a los rayos > Sombra** desmarcada    |
| La pieza se ve estirada                   | Un objetivo corto, muy cerca                                                 | **Distancia focal** de 85 mm y la cámara más lejos                                                            |
| El metal parece pintura                   | **Metálico (Metallic)** está en 0                                            | En **Propiedades de materiales**, ponlo en 1                                                                  |
| El cuero o la tela parecen plástico       | **Rugosidad (Roughness)** es demasiado baja                                  | Súbela. El cuero de los auriculares parecía barnizado con 0.10, quedaba bien con 0.44 y parecía tiza con 0.70 |
| Cada producto sale con un tono distinto   | La luz o el ajuste **Vista** cambió de una imagen a otra                     | Empieza todos los productos desde la misma escena guardada                                                    |

En **Propiedades de materiales**, un campo puede mostrar un nombre en lugar de un número. Significa que el modelo trae su propia textura para eso, así que déjalo como está y revisa antes la luz.

## Preguntas frecuentes

### ¿Es lo mismo hacer un render que modelar en 3D?

No, son dos trabajos. Modelar es construir la forma y los materiales del producto, y te deja un archivo; el render le pone luz y cámara a ese archivo, y te deja una imagen. Modelas una vez y haces todos los renders que necesites, y por eso los estudios los cobran por separado.

### ¿Cuánto se tarda en hacer un render de producto?

Con un estudio, cuenta con días: Navir habla de una semana, más o menos, para proyectos estándar, y Marjoram Studio, de 5 a 10 días laborables. En Blender, cada imagen nos llevó de 7 a 11 segundos con el chip gráfico, y la oscura, unos 41 con el procesador. Tu tiempo se va en el modelo y la luz.

### ¿Puedo usar un render 3D como imagen principal del producto?

Depende del canal: Etsy exige al menos una foto sin editar en el anuncio, aunque no en primer lugar y con algunas excepciones. Google pide una imagen del artículo exacto y no menciona los renders. En cualquier otro marketplace, lee sus normas de imagen antes de encargar nada y ten a mano una foto real.

### ¿Sale más barato un render que una foto de producto?

Depende de la tarifa. Por cuatro imágenes sin impuestos, el fotógrafo de arriba cobra 140 £; los renders con su modelo empiezan en 29 € en Lampyre, para un producto sencillo, y en 1.060 £ en Navir. Un mismo modelo sirve además para muchos colores y vistas, así que compara el total de las imágenes que necesitas.
