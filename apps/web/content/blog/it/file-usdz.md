---

group: usdz-file
topic: formats
title: "Cos'è un file USDZ e come funziona AR Quick Look su iPhone"
description: "Un file USDZ è il formato 3D che iPhone e iPad aprono in AR: cosa contiene, come aprirlo e crearlo, e perché a volte appare più grande o più piccolo."
date: 2026-11-17
updated: 2026-12-02
keyword: file usdz
author: Jorge Rodríguez
authorType: person
cta: Scegli una foto nitida di un solo pezzo, un tavolino in rovere o una lampada da terra, e controlla ogni angolazione prima di spendere un credito.
---

Un file USDZ è un modello 3D nel formato Universal Scene Description di Pixar, USD, chiuso in un archivio zip non compresso. Apple lo usa per AR Quick Look: un iPhone o un iPad apre uno USDZ da Safari, File, Mail o Messaggi e mette l'oggetto nella stanza attraverso la fotocamera. Android non apre gli USDZ.

![Illustrazione di una lampada da tavolo a fungo accesa accanto a un telefono appoggiato in piano; la metà sinistra della lampada è illuminata di luce calda, la destra è in argilla grigia opaca con una maglia bianca in wireframe, su sfondo scuro](/blog/illustrations/usdz-file/hero.webp "Illustrazione, non un risultato di Easy Render: una lampada disegnata metà accesa, metà come maglia in argilla e wireframe, accanto a un telefono.")

> **Scegli il formato in base al dispositivo.** Usa lo USDZ per Quick Look di Apple e tieni una versione GLB per il web e Android. Prova il file esportato sul telefono vero.

## Cosa c'è dentro un file USDZ?

USD è il formato di scena che Pixar ha creato per la produzione cinematografica. La [specifica USDZ](https://openusd.org/release/spec_usdz.html) descrive un archivio zip senza alcuna compressione che contiene i livelli USD e le immagini che usano. Ogni file al suo interno inizia a un multiplo di 64 byte, così il dispositivo lo legge sul posto senza estrarre nulla.

![Un file USDZ disegnato come archivio zip salvato senza compressione, con un livello USD che contiene mesh e materiali e le immagini di texture a cui rimanda](diagram:usdz-anatomy "Quello che descrive la specifica USDZ. Dato che nulla è compresso, un iPhone legge ogni parte direttamente dall'archivio.")

I livelli USD hanno due codifiche: .usda è testo leggibile, .usdc è binario. Le texture di solito sono PNG o JPEG. Quali contiene uno USDZ dipende dallo strumento che l'ha scritto, e quella scelta decide quasi tutto il peso del file.

Apple [ha presentato lo USDZ con ARKit 2](https://www.apple.com/newsroom/2018/06/apple-unveils-arkit-2/) alla WWDC di giugno 2018, per iOS 12, insieme ad AR Quick Look. Da allora è il formato che i dispositivi Apple si aspettano per la realtà aumentata aperta da una pagina web o da un messaggio.

## Cosa decide il peso di un file USDZ?

Due scelte dello strumento che lo scrive. La geometria scritta come testo, in .usda, occupa diverse volte i byte della stessa mesh in binario .usdc, perché ogni numero è scritto per esteso in cifre. Le texture sono l'altra metà: un PNG senza perdita di una texture fotografica pesa di solito diverse volte un JPEG della stessa immagine.

Tra i tipi di immagine che la specifica elenca ci sono PNG e JPEG, ma non WebP. Quindi un GLB con texture WebP vede le sue immagini convertite nel passaggio a USDZ, e il formato scelto dal convertitore decide quanto crescono.

| Scelta nell'esportatore  | File più leggero                                           | File più pesante                      |
| ------------------------ | ---------------------------------------------------------- | ------------------------------------- |
| Geometria                | Binario .usdc                                              | Testo .usda                           |
| Formato delle texture    | JPEG, a meno che il modello non serva trasparenza          | PNG                                   |
| Dimensione delle texture | 1024 o 2048 pixel                                          | 4096 pixel                            |
| Mesh                     | Semplificata a quello che mostra lo schermo di un telefono | Ogni triangolo di una scansione densa |

Nessuna di queste è un errore, perché Quick Look legge entrambe le codifiche ed entrambi i formati di immagine. Il peso però conta: un file di diversi megabyte è più lento da mandare con Messaggi e da caricare con i dati mobili.

## Come controlli cosa c'è dentro uno USDZ?

Uno USDZ è uno zip, quindi `unzip -l tavolino.usdz` elenca ogni file al suo interno con la sua dimensione. Vedi subito se la geometria è .usda o .usdc e se le texture sono PNG o JPEG. Visto che la specifica chiede di non comprimere, le dimensioni elencate sono quelle reali.

Poi estrai una copia e apri il livello .usda principale in un editor di testo. `metersPerUnit` e `upAxis` dicono con che dimensione apparirà il modello e qual è l'alto, e una riga di ancoraggio dice se Quick Look lo appoggia su una superficie orizzontale, come il pavimento, o verticale, come una parete.

Cosa chiedere a un esportatore: geometria binaria .usdc, texture JPEG a meno che il modello non serva trasparenza, e texture da 2048 pixel o meno. Confronta il risultato con il peso del GLB e aprilo in Quick Look su un Mac prima di metterlo in una pagina.

## Visualizzatore USDZ: come si apre un file USDZ?

Dipende dal dispositivo:

- iPhone e iPad: tocca il file in Safari, File, Mail o Messaggi. Quick Look lo apre con una vista Oggetto e una vista AR.
- Mac: selezionalo nel Finder e premi la barra spaziatrice per l'anteprima di Quick Look.
- Windows e Android: non c'è un visualizzatore integrato. [Blender dalla versione 3.5](https://developer.blender.org/docs/release_notes/3.5/pipeline_assets_io/) importa gli USDZ, quindi puoi aprirlo lì.

La [pagina di Apple su Quick Look](https://developer.apple.com/augmented-reality/quick-look/) cita Safari, Messaggi, Mail, News e Note tra le app che aprono gli USDZ, da iOS 12 o iPadOS 12. Se ti serve lo stesso modello su Android o in un browser, usa la sua versione GLB. [Cos'è un file GLB](/it/guide/file-glb) copre quel lato, e quando consegnarlo come file unico o come glTF separato lo spiega [GLB o glTF per consegnare un modello 3D](/it/guide/glb-vs-gltf).

## Come funziona AR Quick Look in una pagina web?

Una pagina collega lo USDZ con `rel="ar"` attorno a un'immagine di anteprima, e Safari aggiunge a quell'immagine un piccolo simbolo AR. La [guida di WebKit](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) mostra il codice. Toccando l'immagine il modello si apre nella stanza, senza app da installare.

Il meccanismo ha quattro dettagli, e se ne manca uno smette di funzionare:

1. Pubblica lo USDZ in HTTPS con il tipo di contenuto `model/vnd.usdz+zip`, quello che Safari cerca.
2. Racchiudi un'immagine di anteprima in un collegamento al file: `<a rel="ar" href="tavolino.usdz"><img src="tavolino.jpg"></a>`.
3. Lascia nel collegamento un solo elemento figlio, un `img` o un `picture`, e nient'altro.
4. Verifica il supporto con `a.relList.supports("ar")` e, dove risulta falso, mostra un normale link per scaricare il file.

Il componente open source [model-viewer](https://modelviewer.dev/) di Google gestisce entrambi i sistemi con un solo frammento di codice: mostra un GLB nella pagina e passa agli iPhone uno USDZ per Quick Look.

![Due strade verso AR Quick Look su iPhone, una pagina Safari con un'immagine di anteprima con il simbolo AR oppure un file USDZ toccato in Messaggi, Mail o File, ed entrambe aprono la vista Oggetto e la vista AR](diagram:quick-look-path "Le due strade finiscono nelle stesse due viste.")

AR Quick Look mette il modello nella stanza con la dimensione salvata nel file. Se quella dimensione non è mai stata misurata, l'oggetto può apparire più grande o più piccolo di quello vero, e chi compra può comunque ridimensionarlo con due dita.

Con Easy Render, la larghezza, la profondità o l'altezza che inserisci nella scheda Dimensioni finiscono nei file che scarichi, GLB e USDZ, e Quick Look apre il pezzo a quella grandezza.

## Come si crea un file USDZ?

Ci sono quattro strade comuni, che cambiano per dove girano e per cosa fanno bene.

| Strumento                      | Gira su             | Fa bene                                                       | Attenzione a                                         |
| ------------------------------ | ------------------- | ------------------------------------------------------------- | ---------------------------------------------------- |
| Reality Converter di Apple     | Mac                 | Controllare i materiali prima di esportare                    | Solo Mac                                             |
| Blender dalla 3.5              | Mac, Windows, Linux | Modificare il modello prima di esportare                      | Alcuni materiali di Blender escono più piatti in USD |
| L'esportatore USDZ di three.js | Qualsiasi browser   | Nessun server, e lo USDZ corrisponde sempre al suo GLB        | Controlla peso e materiali in Quick Look             |
| Shopify                        | L'admin del negozio | Convertire ogni modello caricato così che esistano GLB e USDZ | Il risultato lo decide Shopify, non tu               |

Reality Converter [converte in USDZ file come OBJ, glTF, FBX e USD](https://developer.apple.com/videos/play/wwdc2022/10141/). In Blender usa File, Esporta, Universal Scene Description e dai al file l'estensione .usdz.

Il nostro verdetto: se modifichi modelli, esporta da Blender e controlla il risultato in Quick Look su un Mac. Se vendi su Shopify, carica il GLB e lascia che faccia lo USDZ. Se costruisci il tuo sito, un'esportazione nel browser tiene un solo file sorgente, quindi confronta il suo peso con quello del GLB.

Per provare la strada del browser senza scrivere codice, il convertitore 3D gratuito di Easy Render (per ora in inglese e spagnolo) legge un GLB, scrive uno USDZ e lo scarica. Il file viene convertito sul tuo dispositivo e non viene mai caricato.

Se parti da una foto, alcuni strumenti da immagine a 3D esportano lo USDZ accanto al GLB, così salti la conversione. I passi sono in [come creare un modello 3D da una foto](/it/guide/creare-un-modello-3d-da-foto).

Easy Render ti dà entrambi i file per ogni modello finito. L'anteprima delle angolazioni non costa nulla con un account gratuito, mentre il modello finito costa crediti, come indicano i [prezzi di Easy Render](/it/prezzi).

La realtà aumentata è inclusa: apri il pezzo sul telefono e guardalo nella tua stanza.

## Un esempio: un tavolino in rovere su iPhone

Inviati con Messaggi lo USDZ di un tavolino in rovere e toccalo. Quick Look apre prima la vista Oggetto, dove lo giri con un dito. Passa ad AR, inquadra il pavimento, e il tavolino compare nel punto che tocchi.

Giraci intorno e guarda dove le gambe toccano il pavimento. Un modello con la base un po' fuori posto sembrerà sospeso.

![Un tavolino rotondo in legno massello come modello 3D in un visualizzatore, da girare per controllare le gambe da ogni lato](/showcase/coffee-table.glb "Un tavolino rotondo in legno massello che Easy Render ha modellato da una sola foto, mostrato qui dal suo GLB: 16.228 triangoli. Il suo USDZ nasce da questo stesso GLB, quindi i due coincidono sempre. Giralo e guarda dove le gambe toccano terra.")

Poi controlla la venatura sotto la tua lampada, che è più calda della luce da studio della foto originale.

## Cosa va storto con uno USDZ e come si sistema?

Quasi tutti i problemi di uno USDZ stanno in come viene servito il file o in cosa ha scritto il convertitore. Questa è la lista da controllare, da quello che vedi a quello che devi cambiare.

| Sintomo                                                    | Causa                                                                             | Soluzione                                                              |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Toccando il link il file si scarica invece di aprire la AR | Il link non ha `rel="ar"`, o il file è servito con il tipo di contenuto sbagliato | Aggiungi `rel="ar"` e servi il file come `model/vnd.usdz+zip`          |
| Nessun simbolo AR sull'immagine di anteprima               | Il link contiene più di un figlio, o il dispositivo ha un iOS precedente al 12    | Lascia nel link un solo `img` o `picture` e prova su un iPhone recente |
| Il pezzo sembra enorme o minuscolo                         | Il modello è stato esportato con unità sbagliate                                  | Controlla la scala in Blender, applicala ed esporta di nuovo           |
| Il pezzo galleggia sopra il pavimento                      | La base del modello sta sopra la sua origine                                      | Porta l'origine alla base in Blender, poi esporta di nuovo             |
| I colori sono più piatti che in Blender                    | Un'impostazione di materiale che non si traduce in USD                            | Controlla in Quick Look su un Mac e semplifica il materiale            |
| Le curve sembrano sfaccettate                              | Il GLB di partenza non aveva le normali                                           | Aggiungi normali smussate al GLB prima di convertirlo                  |
| Il file è troppo pesante da mandare                        | Geometria scritta come testo, texture in PNG                                      | Esporta con geometria binaria e texture JPEG, poi confronta i pesi     |

## Da GLB a USDZ: conviene tenerli tutti e due?

Tutti e due, se il modello va in una scheda prodotto. Il GLB copre il web e Android, lo USDZ la realtà aumentata sui dispositivi Apple. Shopify, per esempio, accetta entrambi come contenuti multimediali del prodotto e crea da solo quello che manca.

Come tenerli allineati, con un GLB master e uno USDZ ricavato da quello a ogni modifica, è spiegato in [GLB o USDZ: quale file serve a ogni dispositivo](/it/guide/glb-vs-usdz).

La [guida su come creare un modello 3D](/it/guide/come-creare-un-modello-3d) spiega da dove arrivano i due file, qualunque metodo tu usi. Per un negozio, [modelli 3D per l'e-commerce](/it/guide/modelli-3d-ecommerce) spiega per quali prodotti conviene.

## FAQ

### Si può aprire un file USDZ su Android?

Non in modo nativo, perché la realtà aumentata di Android usa Scene Viewer di Google, che legge file glTF e GLB e non USDZ. Per mostrare lo stesso modello su Android, usane una versione GLB. Se hai solo il file Apple, Blender dalla versione 3.5 può importare lo USDZ ed esportare un GLB, ma dopo conviene controllare i materiali.

### Si può convertire uno USDZ in GLB?

Sì. Importa lo USDZ in Blender 3.5 o successivo, poi esportalo come glTF 2.0 nel formato binario GLB. Controlla il risultato in un visualizzatore, perché USD e glTF descrivono le superfici in modo diverso e alcune impostazioni dei materiali, come la vernice trasparente di un legno laccato, potrebbero non passare identiche da un formato all'altro.

### Perché un modello USDZ appare della dimensione sbagliata in AR?

AR Quick Look usa la dimensione salvata nel file. Se il modello è stato esportato con unità sbagliate, o scalato nell'editor senza applicare la scala, può apparire molto più grande o più piccolo del pezzo vero. Aprilo in Blender, applica la scala, controlla le dimensioni ed esportalo di nuovo.

### Perché uno USDZ pesa più del GLB da cui nasce?

Di solito per quello che scrive il convertitore. La geometria scritta come testo occupa diverse volte i byte del binario, e lo USDZ non elenca il WebP tra i suoi tipi di immagine, quindi una texture WebP leggera viene convertita, spesso in un PNG molto più pesante. Esportare la geometria in .usdc binario e le texture in JPEG riporta giù il peso.

### USDZ e USD sono la stessa cosa?

USDZ è un pacchetto di USD. Una scena USD può essere un file di testo (.usda), un file binario (.usdc) o più file che si richiamano a vicenda. USDZ riunisce quei livelli e le loro texture in un solo file non compresso: per questo è facile da mandare in un messaggio e da aprire su iPhone.
