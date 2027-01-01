---

group: "glb-vs-usdz"
topic: formats
title: "Da GLB a USDZ: quale file serve a ogni dispositivo?"
description: "Il GLB serve al visualizzatore web e all’AR su Android, lo USDZ apre AR Quick Look su iPhone. Come ricavare lo USDZ dal GLB e tenere allineati i due file."
date: 2026-12-10
updated: 2026-12-10
author: Jorge Rodríguez
authorType: person
keyword: "glb to usdz"
cta: "Vuoi il GLB e lo USDZ da una sola foto del prodotto? Caricala e controlla l’anteprima gratuita delle angolazioni prima che venga costruito qualcosa."
---

Usa il GLB per il visualizzatore 3D della scheda prodotto e per l’AR su Android, e lo USDZ per AR Quick Look su iPhone e iPad. Un negozio che offre l’AR su entrambi i telefoni ha bisogno dei due file. Ricava lo USDZ dallo stesso GLB master, metti SKU e revisione nel nome di entrambi e controlla ognuno sul suo dispositivo.

![Illustrazione di un vaso per piante ottagonale sfaccettato con la parte alta a cupola, la metà sinistra in una calda finitura di terracotta e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/glb-vs-usdz/hero.webp "Illustrazione, non un risultato di Easy Render: un vaso disegnato per metà nella sua finitura e per metà come la mesh che contengono entrambi i file.")

## Qual è la differenza tra GLB e USDZ?

I due file contengono lo stesso tipo di dati: una mesh, i suoi materiali e le immagini delle texture. Cambiano per chi ha scritto lo standard, per come è impacchettato il file e per quali dispositivi lo aprono senza aiuto.

| Aspetto                | GLB                                                                | USDZ                                                        |
| ---------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------- |
| Standard               | glTF 2.0 binario, di Khronos                                       | Un pacchetto di OpenUSD, il formato nato in Pixar           |
| Come è impacchettato   | Intestazione da 12 byte, un blocco JSON, poi un blocco binario     | Uno zip senza compressione, ogni file allineato a 64 byte   |
| Immagini delle texture | PNG e JPEG nella specifica di base                                 | PNG, JPEG, EXR e AVIF                                       |
| Si apre da solo in     | Visualizzatori web, Scene Viewer su Android                        | AR Quick Look su iPhone, iPad e Apple Vision Pro            |
| Modifica               | JSON leggibile, ricostruito dalla maggior parte degli strumenti 3D | Sola lettura: lo spacchetti, lo modifichi e lo rimpacchetti |

La riga del GLB viene dalla [specifica glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), che fissa anche gli assi: +Y è l’alto, il fronte guarda verso +Z e le distanze sono in metri. La riga dello USDZ viene dalla [specifica USDZ](https://openusd.org/release/spec_usdz.html). Per una spiegazione completa di ciascun file leggi [che cos’è un file GLB](/it/guide/file-glb) e [che cos’è un file USDZ](/it/guide/file-usdz).

## Quale file serve a ogni parte della scheda prodotto?

Pensa alla scheda prodotto come a più punti in cui chi compra può incontrare il modello. Ognuno legge un formato.

| Dove lo vede chi compra                           | File        | Che cosa lo legge                        |
| ------------------------------------------------- | ----------- | ---------------------------------------- |
| Visualizzatore 3D nella pagina, qualsiasi browser | GLB         | Un visualizzatore come model-viewer      |
| AR su un telefono Android                         | GLB         | Google Scene Viewer                      |
| AR su iPhone o iPad                               | USDZ        | Apple AR Quick Look                      |
| Un file inviato a un iPhone con Messaggi o Mail   | USDZ        | Quick Look dentro l’app                  |
| Media del prodotto su Shopify                     | Uno dei due | Shopify converte, così esistono entrambi |

Le fonti concordano su questa divisione. La [documentazione di Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) di Google indica glTF 2.0 e GLB come formati supportati. La [pagina di Apple su AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) dice che Safari, Messaggi, Mail, News e Note usano Quick Look per mostrare i file USDZ.

## Ti servono sempre tutti e due i file?

No. Decidi in base alle esperienze che offre la pagina, poi consegna solo ciò che serve a quelle.

- **Un visualizzatore 3D e niente AR:** basta il GLB.
- **AR su entrambi i telefoni dalla tua pagina:** un GLB, più uno USDZ tuo oppure un visualizzatore che lo costruisce. La [documentazione di model-viewer](https://modelviewer.dev/docs/) spiega che senza `ios-src` genera al volo uno USDZ quando si preme il pulsante AR.
- **Un negozio Shopify:** la [pagina di Shopify sui tipi di media del prodotto](https://help.shopify.com/it/manual/products/product-media/product-media-types) accetta GLB e USDZ e converte i file in modo che esistano entrambe le versioni.
- **Un modello da mandare a chi usa un iPhone:** lo USDZ, perché si apre direttamente dal messaggio.
- **Un embed su un portfolio o su una pagina ospitata:** il GLB. Le [alternative a Sketchfab per pubblicare modelli 3D](/it/guide/alternative-a-sketchfab) confrontano dove ospitarlo e come ciascuna apre l’AR.

Il nostro verdetto: tieni il GLB come file che gestisci, e tratta lo USDZ come una copia ricavata da quello. Quando è una piattaforma a costruire lo USDZ per te, apri comunque quella copia su un iPhone una volta per prodotto.

## Come tieni allineati il GLB e lo USDZ?

La maggior parte delle differenze nasce da due file modificati in momenti diversi. La soluzione è una regola, non uno strumento: un GLB master per ogni revisione del prodotto e uno USDZ ricavato da lì, mai modificato a mano.

![Un GLB master con SKU e revisione nel nome alimenta il visualizzatore della scheda prodotto e l’AR su Android, e a ogni revisione viene convertito una volta in uno USDZ con lo stesso nome per l’AR su iPhone e iPad, seguito da tre controlli sulla coppia](diagram:glb-usdz-pairing "Un master, una copia. I controlli in basso sono quelli dei passaggi più avanti in questa guida.")

1. **Dai a entrambi i file SKU e revisione nel nome**, per esempio `oak-stool-r3.glb` e `oak-stool-r3.usdz`, così in un elenco di file una copia vecchia salta all’occhio.
2. **Riconverti dopo ogni modifica** al master, anche un piccolo ritocco di colore, e sostituisci i due file nello stesso caricamento.
3. **Conservali uno accanto all’altro** nella stessa cartella o nella stessa scheda del prodotto, così nessuno aggiorna uno e dimentica l’altro.

Easy Render segue la stessa regola. Conserva un GLB per ogni modello finito e costruisce lo USDZ da quel GLB quando lo scarichi, sul tuo dispositivo, scrivendo le texture in PNG o JPEG. I due file descrivono sempre lo stesso modello, con la stessa geometria e le stesse texture.

## Che cosa è cambiato convertendo un GLB in USDZ?

Abbiamo preso il GLB della sedia girevole della nostra vetrina, l’abbiamo convertito in USDZ con Blender 5.2.3 LTS e abbiamo riaperto entrambi i file in scene nuove. Poi abbiamo elencato che cosa c’è dentro l’archivio USDZ.

| File              | Peso su disco  | Triangoli alla riapertura | Immagini delle texture all’interno |
| ----------------- | -------------- | ------------------------- | ---------------------------------- |
| swivel-chair.glb  | 680.936 byte   | 24.268                    | 1024 px e 512 px                   |
| swivel-chair.usdz | 1.518.243 byte | 24.268                    | 1024 px e 512 px, non compresse    |

La geometria e le due immagini sono arrivate intatte. Lo USDZ è uscito poco più del doppio, perché l’archivio conserva i file senza compressione, come richiede la specifica, e il solo livello della mesh occupava 1.299.385 byte.

In ogni conversione vale la pena controllare un dettaglio: un convertitore può copiare ogni immagine nel formato che aveva dentro il GLB. La specifica USDZ elenca PNG, JPEG, EXR e AVIF, quindi apri l’elenco dell’archivio e verifica che le immagini siano di uno di questi formati prima che il file arrivi su un telefono.

## Come controlli che i due file mostrino lo stesso prodotto?

Calcola una quindicina di minuti per prodotto la prima volta e cinque quando hai una routine. L’obiettivo è semplice da misurare: su ogni dispositivo chi compra vede la stessa forma, la stessa finitura e la stessa variante.

1. **Leggi il GLB.** Trascinalo nel visualizzatore 3D gratuito di Easy Render e annota il numero di triangoli, il numero di texture e il peso del file.
2. **Leggi lo USDZ nello stesso visualizzatore.** Apre anche gli USDZ, quindi puoi confrontare i numeri fianco a fianco. Un numero di triangoli diverso vuol dire che i file vengono da master diversi.
3. **Elenca l’archivio.** Copia lo USDZ, rinomina la copia in `.zip` e aprila. Verifica che le immagini siano PNG o JPEG e che un livello USD venga per primo.
4. **Apri la pagina su un iPhone e su un telefono Android.** Tocca il pulsante AR su ciascuno e guarda il fronte, la finitura alla luce del giorno e il colore della variante selezionata.
5. **Scrivilo.** Una riga per SKU con la revisione, la data e i telefoni usati.

Se manca lo USDZ, il convertitore 3D gratuito di Easy Render ne scrive uno da un GLB nel tuo browser, senza caricare il file.

## Che cosa va storto con una coppia GLB e USDZ?

| Sintomo                                          | Causa probabile                                              | Soluzione                                                                |
| ------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| L’iPhone mostra il colore della stagione scorsa  | Lo USDZ è stato ricavato da una revisione vecchia            | Riconverti dal master attuale e sostituisci i due file                   |
| Quick Look apre la forma senza colore            | Immagini delle texture in un formato che lo USDZ non prevede | Converti con texture PNG o JPEG ed elenca di nuovo l’archivio            |
| Il modello guarda di lato su un solo dispositivo | Gli assi sono cambiati in una conversione                    | Riconverti dal master; glTF vuole +Y in alto e il fronte verso +Z        |
| In AR si apre la variante sbagliata              | La pagina punta ancora al file di un’altra variante          | Collega i due file allo SKU della variante, non solo al prodotto         |
| L’AR su Android è lenta o rifiuta il modello     | Il GLB è più pesante di quanto consiglia Scene Viewer        | Punta a 100.000 triangoli, texture da 2048 px e circa 10 MB, poi riprova |
| Nessun pulsante AR su iPhone                     | Manca `ar` o `quick-look` non è in `ar-modes`                | Aggiungi `ar` e tieni `quick-look` nell’elenco                           |

Per il file troppo pesante, [come comprimere un GLB](/it/guide/comprimere-glb) confronta i metodi con risultati misurati. Se la domanda riguarda il formato di consegna e non i dispositivi, [GLB o glTF](/it/guide/glb-vs-gltf) spiega la versione a un file e quella a tre file dello stesso modello.

## Da dove parte un negozio?

Se non hai ancora un modello, parti da [come creare un modello 3D](/it/guide/come-creare-un-modello-3d), che confronta scansione, modellazione e costruzione a partire da una foto.

Easy Render segue la strada della foto: controlli l’anteprima gratuita delle angolazioni con un account gratuito, senza carta, e il modello finito arriva come GLB e USDZ, con l’AR inclusa e OBJ, FBX e BLEND come esportazioni aggiuntive. Quanto costa un modello lo trovi nei [prezzi di Easy Render](/it/prezzi). Per il caricamento su Shopify, [come aggiungere modelli 3D a Shopify](/it/guide/modelli-3d-shopify) ti guida nella schermata dei media del prodotto.

## FAQ

### Lo USDZ ha una qualità più alta del GLB?

Nessuno dei due formati ha di per sé una qualità più alta: entrambi conservano una mesh, materiali fisicamente basati e immagini delle texture, quindi lo stesso modello può apparire identico in tutti e due. Le differenze nascono dalla conversione: formato delle texture, assi e impostazioni dei materiali. Confronta i due file sui loro dispositivi invece di fidarti del nome.

### Un telefono Android può aprire un file USDZ?

Non nel visualizzatore AR di Google. Scene Viewer indica glTF 2.0 e GLB come formati che carica, quindi a chi usa Android serve il GLB. Una pagina che offre l’AR su entrambi i tipi di telefono serve il GLB ad Android e lo USDZ a iPhone, cosa che model-viewer gestisce con un solo tag.

### Posso riconvertire uno USDZ in GLB?

Sì: Blender importa USDZ ed esporta GLB, e il convertitore 3D di Easy Render legge uno USDZ nel browser e scrive un GLB. Consideralo un salvataggio d’emergenza, non una routine. Ogni conversione può cambiare assi o materiali, quindi tieni un GLB master e ricava lo USDZ da quello.

### Quale file devo caricare su Shopify?

Carica il GLB master. Shopify accetta GLB e USDZ come media del prodotto e converte i file in modo che esistano entrambe le versioni, per il suo visualizzatore e per l’AR. Poi apri la scheda prodotto su un iPhone e tocca una volta il pulsante AR, così vedi lo USDZ convertito prima dei tuoi clienti.
