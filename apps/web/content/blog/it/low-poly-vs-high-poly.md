---

group: "low-poly-vs-high-poly"
topic: formats
title: "Low poly o high poly per i visualizzatori 3D di prodotto"
description: "Low poly o high poly per un prodotto? Tieni la geometria dove disegna la sagoma, passa il resto nelle texture e prova i due file nel visualizzatore."
date: 2026-12-16
updated: 2026-12-16
author: Jorge Rodríguez
authorType: person
keyword: "low poly vs high poly"
cta: "Parti da una foto del prodotto, controlla l’anteprima gratuita delle angolazioni, poi prova il GLB finito in galleria e allo zoom massimo."
---

Per un visualizzatore 3D di prodotto, usa una mesh low poly che conservi la geometria ovunque cambi la sagoma: gambe, maniglie, bordi e aperture. Passa il rilievo poco profondo in una normal map e lascia la venatura nella texture di colore. Poi confronta le due versioni in galleria e allo zoom massimo, sul telefono più lento che supporti.

![Illustrazione di un contenitore con coperchio a dodici facce, la metà sinistra in terracotta calda e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/low-poly-vs-high-poly/hero.webp "Illustrazione, non un risultato di Easy Render: un contenitore sfaccettato disegnato per metà nel suo materiale finito e per metà come i pochi poligoni grandi che lo formano.")

## Che differenza c’è tra low poly e high poly?

Un modello 3D è una superficie fatta di poligoni piatti, e un visualizzatore di prodotto li disegna tutti a ogni fotogramma. High poly significa tante facce piccole, come quelle di una scultura digitale, di una scansione o di un export CAD. Low poly significa meno facce, più grandi, scelte in modo che la forma si legga ancora.

I due termini sono relativi. Una sedia da 20.000 triangoli è low poly accanto a una scansione da due milioni di triangoli e high poly accanto a un oggetto di un videogioco. Conta se il numero è adatto allo schermo, al dispositivo e alla distanza da cui guarderà chi compra.

In pratica un prodotto ha di solito entrambe le versioni. La versione high poly è la sorgente che conservi, quella low poly è il file di consegna che pubblichi. I dettagli passano dall’una all’altra attraverso le texture, ed è per questo che la scelta è meno drastica di quanto sembri.

## Quanti triangoli regge un visualizzatore di prodotto?

Nessuno standard fissa un numero unico, ma le piattaforme che aprono i modelli di prodotto pubblicano indicazioni. Queste sono le cifre che abbiamo trovato nella loro documentazione, verificate il 2 dicembre 2026.

| Destinazione                      | Indicazioni sulla geometria                                | Texture e file                            |
| --------------------------------- | ---------------------------------------------------------- | ----------------------------------------- |
| Google Scene Viewer               | 100.000 triangoli consigliati, da 30.000 a 50.000 l’ideale | 2048 × 2048 al massimo, 10 MB consigliati |
| Apple AR Quick Look               | 100.000 poligoni consigliati                               | Un solo set di texture da 2048 × 2048     |
| Contenuti 3D dei prodotti Shopify | Nessuna cifra pubblicata sui triangoli                     | GLB di circa 4 MB, al massimo 15 MB       |

I [requisiti dei file di Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=it) di Google indicano l’intervallo di triangoli e i 10 MB, e il suo validatore segnala come errore i file oltre i 15 MB.

Un ingegnere Apple ha confermato sui [forum per sviluppatori Apple](https://developer.apple.com/forums/thread/693867) che l’indicazione di 100.000 poligoni vale ancora per AR Quick Look, pensata perché anche gli iPhone meno recenti carichino bene il modello. Riduci il GLB e ricava lo USDZ da quello ridotto, come spiega [GLB o USDZ](/it/guide/glb-vs-usdz).

Il [brief di Shopify per un modello 3D](https://help.shopify.com/it/manual/products/product-media/expert-3d-model) fissa il peso del file ma non il numero di poligoni. Siccome geometria e texture si dividono quel budget, i triangoli che puoi permetterti lì dipendono da quanto pesano le tue immagini.

I nostri due modelli pubblici della vetrina stanno ampiamente dentro le indicazioni di Google e Apple. Il tavolino da caffè ha 16.228 triangoli e il comodino 69.910, ognuno con un solo materiale. Sono oggetti diversi, quindi nessuno dei due numeri è un obiettivo per il tuo.

## Quali dettagli devono restare geometria?

Fatti prima una domanda: questo dettaglio cambia la sagoma da qualche angolazione che chi compra può raggiungere? Se sì, deve restare nella mesh. Una texture può simulare una superficie, ma non può spostare un bordo sullo sfondo.

![Schema decisionale: un dettaglio che cambia la sagoma resta geometria; il rilievo che prende la luce va in una normal map; un motivo piatto resta nella texture di colore](diagram:geometry-or-texture "Dove deve stare un dettaglio. Prima la sagoma, poi la luce, poi il colore.")

Il rilievo che non tocca la sagoma, come una cucitura, una scanalatura intagliata o un’impuntura, va in una normal map. La [specifica glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) definisce quella mappa come una texture di normali in tangent space, così il visualizzatore piega la luce su una faccia piatta senza aggiungere un solo triangolo.

Un motivo puro, come la venatura del rovere, un tessuto stampato o le venature del marmo, non ha bisogno né dell’una né dell’altra. Vive nella texture del colore di base, e la sua nitidezza dipende dai pixel della texture, non dalla mesh.

Le parti tonde sono le prime a tradire il low poly. Un bordo circolare è disegnato come una serie di segmenti dritti, e quanti ne servono dipende da quanto appare grande sullo schermo.

![Tre contorni dello stesso bordo circolare disegnati con 8, 16 e 48 segmenti dritti](diagram:silhouette-segments "Lo stesso bordo con 8, 16 e 48 segmenti. A 8 si vedono gli angoli; oltre 16 il contorno cambia solo quando il visualizzatore ingrandisce.")

Spendi segmenti su ciò che chi compra vede di profilo: il bordo di una ciotola, la curva di un bracciolo, il piano di un tavolo rotondo. Il fondo piatto o l’interno di un cassetto che non si apre mai possono perdere gran parte delle facce. Vale anche quando devi [importare un GLB in SketchUp](/it/guide/importare-mobili-3d-sketchup) per una pianta.

## Come riduci un modello high poly passo per passo?

In Blender la riduzione la fa il modificatore Decimate, e il [manuale di Blender su Decimate](https://docs.blender.org/manual/it/latest/modeling/modifiers/generate/decimate.html) descrive le sue tre modalità. Il modificatore mostra il numero di facce rimaste, che è la cifra da annotare per ogni versione. Modificatori e opzioni sono indicati con i nomi dell’interfaccia inglese di Blender.

1. **Salva una copia.** Lascia intatto il file high poly. Ogni riduzione si fa su un duplicato.
2. **Parti da Collapse.** Aggiungi Decimate, scegli Collapse e parti da un Ratio di 0,5, che conserva metà delle facce. Attiva Symmetry per i prodotti simmetrici su un asse, così i due lati perdono dettaglio in modo uniforme.
3. **Proteggi la sagoma.** Metti i bordi di maniglie, cerchi e punte delle gambe in un vertex group, selezionalo nel modificatore e abbassa Factor. Quelle parti conservano così più triangoli.
4. **Usa Planar per i pannelli piatti.** Il fianco di un mobile o il piano di un tavolo si riducono meglio in modalità Planar. Alza Angle Limit poco alla volta e imposta Delimit su Seam e UVs, così le cuciture delle texture restano intatte.
5. **Controlla, poi applica.** Ruota il risultato in Material Preview accanto all’originale, applica il modificatore ed esporta il GLB low poly.

Un-Subdivide, la terza modalità, va bene solo per mesh costruite su una griglia regolare, come un modello suddiviso e mai modificato. Il manuale avverte che altre modifiche dopo la suddivisione danno risultati imprevisti.

Senza Blender, la [funzione simplify di glTF Transform](https://gltf-transform.dev/modules/functions/functions/simplify) fa lo stesso su un GLB da riga di comando. Punta a un rapporto obiettivo e si ferma prima se supera una soglia di errore, e la sua documentazione consiglia di eseguire prima un passaggio di weld.

## Come passi i dettagli dalla versione high poly alle texture?

Il bake copia ciò che la superficie high poly fa con la luce su un’immagine che la mesh low poly può indossare. In Blender è il pannello Bake di Cycles, documentato nel [manuale di Blender sul render baking](https://docs.blender.org/manual/it/latest/render/cycles/baking.html).

1. **Fai l’unwrap della mesh low poly.** Il bake richiede una mappa UV e un nodo Image Texture con un’immagine vuota come destinazione.
2. **Seleziona entrambi gli oggetti.** Seleziona il modello high poly, poi per ultimo quello low poly, così è l’oggetto attivo.
3. **Fai il bake del passaggio Normal.** Imposta Bake Type su Normal, Normal Space su Tangent e attiva Selected to Active.
4. **Sistema i bordi con una cage.** Se la superficie high poly sporge attraverso quella low poly, attiva Cage e alza Cage Extrusion finché spariscono gli artefatti sui bordi.

Il tangent space è l’impostazione predefinita di Blender ed è lo spazio che si aspetta il glTF, quindi l’immagine ottenuta può andare dritta nel materiale esportato. Collegala con un nodo Normal Map e imposta l’immagine su Non-Color, come spiega [come esportare un GLB da Blender](/it/guide/esportare-glb-blender).

## Che cosa è cambiato dimezzando i triangoli di un tavolo?

Abbiamo importato in Blender 5.2.3 il tavolo da pranzo di Easy Render e l’abbiamo esportato due volte con le stesse impostazioni GLB. La seconda copia aveva Decimate Collapse con Ratio a 0,5, che l’ha portata da 11.890 a 5.944 triangoli. Il file è sceso solo da 4.935.920 a 4.332.500 byte: quasi tutto il peso è una texture da 3,7 MB.

![Vista laterale dell’export del tavolo da pranzo con 11.890 triangoli: piano e fascia in legno scuro su quattro gambe squadrate](/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp "Render in Blender 5.2.3 dell’export di partenza, 11.890 triangoli, vista laterale.")
![La stessa vista laterale dopo la decimazione a 5.944 triangoli, con la stessa sagoma](/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp "L’export decimato, 5.944 triangoli, con la stessa camera e la stessa luce.")

Di lato, i due render sono difficili da distinguere. Il bordo del piano, la fascia, le gambe squadrate e la venatura del legno reggono, perché la venatura vive nella texture e le facce piatte e dritte conservano la forma con pochissimi triangoli.

Quel risultato vale per questa forma. Una sedia con sottili colonnine tornite ha meno margine, perché ogni colonnina ha bisogno del suo anello di segmenti per restare tonda, e lo stesso Ratio le appiattirebbe molto prima di toccare la seduta.

Su questo tavolo, dimezzare i triangoli ha cambiato appena il download, perché la texture è quasi tutto il file. Che cosa fare con la texture è spiegato in [come comprimere un file GLB](/it/guide/comprimere-glb).

## Come scegli tra le due versioni?

Fissa gli obiettivi prima di confrontare, e misura ognuno allo stesso modo per entrambi i file. Tre obiettivi coprono quasi tutte le schede prodotto: la sagoma regge, il modello si apre abbastanza in fretta e ruota senza scatti.

| Obiettivo                   | Come misurarlo                                                                | Tieni il file più leggero quando                    |
| --------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------- |
| La sagoma regge             | Stessa camera in formato galleria e allo zoom massimo, di fronte e di profilo | Non si vedono sfaccettature né spazi chiusi         |
| Si apre in fretta           | Tempo prima di poter ruotare il modello, sul telefono più lento che supporti  | È nettamente più veloce, non solo più piccolo       |
| Ruota in modo fluido        | Ruota per dieci secondi e osserva se salta dei fotogrammi                     | Ruotano bene entrambi, o solo lui                   |
| La superficie si legge bene | Confronta venature, cuciture ed etichette allo zoom massimo                   | Normal map e texture di colore portano il dettaglio |

Apri entrambi i file in un visualizzatore che mostri sotto il modello triangoli, materiali, texture e peso del file, così annoti numeri e aspetto in un solo posto. Poi ripeti la prova della sagoma nel visualizzatore che usa davvero il tuo negozio, con le sue luci.

Se lo pubblichi su una pagina ospitata, le [alternative a Sketchfab](/it/guide/alternative-a-sketchfab) indicano i limiti di file e texture di ogni piano.

Quando nessuno dei due vince con chiarezza, tieni quello più dettagliato e riduci solo le parti nascoste. Un po’ di geometria in più costa poco su un telefono moderno; un bordo visibilmente sfaccettato costa fiducia a ogni visita.

## Che cosa va storto quando riduci una mesh, e come si rimedia?

| Sintomo                                           | Causa probabile                                                 | Soluzione                                                            |
| ------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------- |
| Un bordo tondo mostra degli angoli                | Troppo pochi segmenti su una curva vista di profilo             | Alza il Ratio, o proteggi il bordo con un vertex group               |
| Le facce sembrano piatte e squadrate alla luce    | Normali mancanti o impostate su flat dopo la riduzione          | Shade Smooth, esporta le normali, ricontrolla nel visualizzatore     |
| L’apertura di una maniglia o uno spazio si chiude | Collapse ha unito i bordi intorno al foro                       | Riduci l’intensità lì con un vertex group, o decima per parti        |
| Le cuciture delle texture si rompono o si stirano | Cuciture UV dissolte dalla modalità Planar                      | Imposta Delimit su Seam e UVs e decima di nuovo                      |
| Il rilievo ottenuto con il bake sembra invertito  | Normal map fatta per l’altra convenzione del canale verde       | Inverti il canale verde dell’immagine delle normali                  |
| Il file pesa ancora dopo la riduzione             | Sono le texture, non i triangoli, a occupare quasi tutti i byte | Ridimensiona o converti le texture prima di tagliare altra geometria |

La riga delle normali conta più di quanto sembri. La specifica glTF dice che, quando un file non contiene normali, i visualizzatori devono calcolare normali piatte, quindi un file esportato senza appare sfaccettato con qualsiasi numero di triangoli.

Per la riga delle texture, [che cos’è un file GLB](/it/guide/file-glb) mostra come si dividono i byte di un file reale tra immagini e geometria.

## Dove entra un modello creato da una foto?

Se non hai ancora un modello, la sorgente può essere una foto del prodotto invece di una scultura digitale. Easy Render crea un GLB e un USDZ da quella foto, con OBJ, FBX e BLEND come esportazioni aggiuntive, e controlli gratis un’anteprima del prodotto da ogni lato prima di spendere {{renderCredits}} crediti per il file 3D.

L’anteprima richiede un account gratuito, senza carta. Una volta creato il GLB valgono gli stessi controlli: aprilo in un visualizzatore, guarda la sagoma dalle angolazioni che usa chi compra e provalo su un telefono, anche in realtà aumentata, che è inclusa.

[Come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta tutte le strade, e la [pagina dei prezzi di Easy Render](/it/prezzi) elenca i pacchetti di crediti.

## FAQ

### Esiste un limite standard di poligoni per un modello di prodotto low poly?

Non esiste uno standard unico. Scene Viewer di Google consiglia al massimo 100.000 triangoli, con un intervallo ideale tra 30.000 e 50.000, e anche l’indicazione di Apple per AR Quick Look è intorno ai 100.000 poligoni. Usa il limite più basso tra le tue destinazioni, poi confermalo con una prova sul telefono più lento che supporti.

### Che cosa conviene semplificare per primo in un modello high poly?

Parti dalle facce che nessuno vede di profilo: il fondo, il retro di un mobile appoggiato al muro, i pannelli piatti e gli interni nascosti. Usa Decimate Planar sulle zone piatte e Collapse altrove, proteggendo bordi, maniglie e punte delle gambe con un vertex group. Controlla la sagoma dopo ogni passaggio, non solo alla fine.

### Una normal map sostituisce la geometria sulla sagoma?

No, una normal map cambia solo il modo in cui la luce cade su una superficie, così una cucitura o una scanalatura si leggono come rilievo. Il bordo del modello sullo sfondo resta esattamente come lo disegna la mesh. Tutto ciò che cambia la sagoma da qualche angolazione, come una maniglia o un bordo, deve restare geometria.

### Un modello low poly si vede peggio in realtà aumentata?

No, se la sagoma regge alle distanze da cui guarda chi compra. In realtà aumentata le persone si avvicinano al prodotto, quindi prova la vista più ravvicinata, non solo la miniatura della galleria. Tieni texture dettagliate fino a 2048 pixel, la dimensione che consigliano sia Apple sia Google, e lascia la geometria in più sulle parti rivolte verso chi compra.
