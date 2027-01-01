---

group: "compress-glb"
topic: formats
title: "Come comprimere un GLB senza perdere i dettagli utili"
description: "Comprimere un GLB passo per passo: capisci se pesano geometria o texture, riduci quella parte e controlla il file più leggero nello stesso visualizzatore."
date: 2026-11-28
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "comprimere glb"
cta: "Trasforma una foto di prodotto in un GLB, controlla prima l'anteprima gratuita delle angolazioni e comprimi il file finito con i passaggi di questa guida."
---

Per comprimere un GLB senza perdere i dettagli utili, scopri prima che cosa lo rende pesante. Riduci le texture se dominano le immagini, oppure semplifica e comprimi la geometria se domina la mesh. Esporta una copia, confronta i due file nello stesso visualizzatore e tieni quello più leggero solo se bordi e dettagli di superficie reggono ancora.

![Illustrazione di una tastiera compatta, la metà sinistra nella vera plastica e la metà destra in argilla grigia opaca sotto un reticolo bianco che si semplifica verso il bordo, su fondo scuro](/blog/illustrations/compress-glb/hero.webp "Illustrazione, non un risultato di Easy Render: una tastiera disegnata metà in plastica e metà come mesh di argilla che perde triangoli verso un lato.")

## Che cosa rende pesante un file GLB?

Un GLB contiene due tipi di dati pesanti: geometria e immagini. La geometria è l'elenco di vertici e triangoli, salvato come numeri semplici se non si usa un'estensione di compressione. Le immagini sono le texture, di solito file JPEG, PNG o WebP dentro il GLB.

In un'esportazione tipica la geometria non compressa costa circa 100 byte per triangolo. Nelle nostre prove con Blender 5.2.3, un vaso in gres conteneva 1.702.680 byte di geometria per 16.708 triangoli, circa 102 byte ciascuno. Togliendo 8.114 triangoli a un tavolino abbiamo risparmiato 824.112 byte, ancora circa 102 byte per triangolo.

Questa regola pratica è utile prima ancora di aprire qualsiasi strumento. Un modello da 100.000 triangoli porta da solo circa 10 MB di geometria, cioè già tutto il budget che [Scene Viewer di Google](https://developers.google.com/ar/develop/scene-viewer) consiglia per l'AR su Android.

Le texture sono il caso opposto. Lo stesso vaso aveva una sola texture di colore WebP da 1024 pixel e 28.466 byte, meno del 2% del file. Un PNG da 4096 pixel della stessa superficie può pesare diversi megabyte, e allora dominano le immagini.

| Parte del GLB               | Da cosa dipende il peso                      | Primo intervento tipico                        |
| --------------------------- | -------------------------------------------- | ---------------------------------------------- |
| Geometria                   | Numero di triangoli, circa 100 byte ciascuno | Semplificare, poi compressione Draco o Meshopt |
| Texture di colore           | Dimensione in pixel e formato dell'immagine  | Ridurre a 2048 o 1024, poi WebP o JPEG         |
| Mappe di rugosità e normali | Numero di mappe e loro dimensione in pixel   | Ridurle più della mappa di colore              |
| Animazione                  | Keyframe al secondo e nodi animati           | Ricampionare l'animazione o toglierla          |

## Come scopri che cosa domina nel tuo file?

Prima di cambiare qualsiasi cosa, apri il file in uno strumento che ne elenca le parti. Il visualizzatore 3D gratuito di Easy Render, una pagina in inglese, mostra sotto il modello triangoli, vertici, materiali, texture e peso del file, e apre anche i file compressi.

Da riga di comando, `gltf-transform inspect model.glb` di [glTF Transform](https://gltf-transform.dev/cli) stampa ogni mesh e ogni texture con il suo peso. Somma i pesi delle texture e confrontali con il totale.

La nostra regola: se le texture superano metà del file, parti da loro. Altrimenti parti dalla geometria, perché il lavoro sulle texture sposterebbe appena il numero.

## Che cosa è cambiato semplificando un modello?

Abbiamo importato il nostro tavolino in Blender 5.2.3 e lo abbiamo esportato due volte con le stesse impostazioni GLB. Applicando un Decimate con rapporto 0,5, i triangoli sono scesi da 16.228 a 8.114. Le due esportazioni sono passate da 1.687.180 a 863.068 byte, circa il 49% in meno.

Questi sono i pesi delle due esportazioni da Blender. Il GLB sul nostro sito usa una codifica preparata a parte, quindi è un riferimento diverso.

![Esportazione di partenza del tavolino](/blog/figures/compress-glb/coffee-baseline-quarter.jpg "Esportazione di partenza: 16.228 triangoli, riaperta in Blender.")
![Stessa inquadratura dopo la decimazione](/blog/figures/compress-glb/coffee-decimated-quarter.jpg "Esportazione decimata: 8.114 triangoli, renderizzata con la stessa telecamera e le stesse luci.")

Dimezzare i triangoli ha quasi dimezzato il file, a conferma che la parte pesante era la geometria. Il piano rotondo ha mantenuto il suo profilo, quindi questo modello aveva triangoli in eccesso. Una sedia con colonnine sottili avrebbe meno margine, perché ogni colonnina ha bisogno dei suoi triangoli per restare tonda.

## Come semplifichi la geometria in Blender?

1. Apri il GLB e salva una copia modificabile del progetto.
2. Seleziona l'oggetto, aggiungi un modificatore Decimate e scegli Collapse. Nel nostro confronto abbiamo usato un rapporto di 0,5.
3. Ruota il risultato e controlla bordo e sostegni. Applica il modificatore sulla copia di consegna prima di esportare.
4. Esporta un nuovo GLB con le stesse impostazioni di quello di partenza. Riapri entrambi i file nel visualizzatore di destinazione e confronta peso e geometria.

Il [manuale di Blender sul modificatore Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) spiega le altre due modalità. Collapse va bene per la maggior parte dei modelli di prodotto, perché toglie triangoli prima dove la superficie è piatta. Quali dettagli proteggere e quali passare a una normal map è spiegato in [low poly o high poly](/it/guide/low-poly-vs-high-poly).

Lo stesso passaggio funziona da riga di comando con `gltf-transform simplify model.glb out.glb --ratio 0.5`. La semplificazione riduce solo il numero di triangoli. Ognuno continua a costare i suoi 100 byte finché non comprimi anche la geometria.

## Come comprimi la geometria che resta?

Due estensioni glTF salvano i vertici in molti meno byte. Draco, `KHR_draco_mesh_compression`, produce i file più piccoli. Meshopt, `EXT_meshopt_compression`, pesa un po' di più ma si decodifica più in fretta sui telefoni.

In glTF Transform basta un comando per ciascuna: `gltf-transform draco model.glb out.glb` oppure `gltf-transform meshopt model.glb out.glb`. Le nostre misure su un comodino da 69.910 triangoli sono nella guida su [cos'è un file GLB](/it/guide/file-glb), dove Draco ha tolto l'82% del peso.

Entrambe richiedono un visualizzatore in grado di decodificarle. model-viewer di Google e three.js le leggono tutte e due, mentre la documentazione di Scene Viewer non ne elenca nessuna. Quando un file deve aprirsi ovunque, tieni una copia semplice accanto a quella compressa.

## Come riduci le texture senza perdere la venatura?

Prima ridimensiona, poi cambia formato. Su uno schermo di telefono una texture da 4096 pixel raramente mostra più dettagli di una da 2048, e il file scende a circa un quarto. In glTF Transform: `gltf-transform resize model.glb out.glb --width 2048 --height 2048`.

Poi converti le immagini con `gltf-transform webp out.glb small.glb`, che scrive l'estensione `EXT_texture_webp`. Per foto di legno, tessuto o pietra WebP è di solito molto più leggero di PNG. Tieni PNG solo per le mappe che richiedono una trasparenza gestita dal visualizzatore.

Il peso del file è solo metà del costo di una texture. Una volta caricata, la texture viene decodificata nella memoria grafica a 4 byte per pixel, qualunque fosse il suo formato.

| Dimensione texture | Decodificata in memoria | Con le mipmap (circa un terzo in più) |
| ------------------ | ----------------------- | ------------------------------------- |
| 1024 × 1024        | 4 MB                    | 5,3 MB                                |
| 2048 × 2048        | 16 MB                   | 21,3 MB                               |
| 4096 × 4096        | 64 MB                   | 85,3 MB                               |

La texture del nostro vaso pesava 28.466 byte su disco e 4 MB una volta decodificata. L'[estensione KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu) mantiene le texture compresse anche nella memoria grafica, e conta sui telefoni meno recenti quando una pagina mostra più modelli.

## Come scegli la prossima ottimizzazione?

| Cosa domina                               | Primo intervento                                                    | Come verificarlo                                         |
| ----------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------- |
| Dati delle immagini                       | Riduci le dimensioni delle texture o scegli una codifica supportata | Controlla venatura e materiale nel visualizzatore finale |
| Buffer della mesh                         | Decima una nuova copia e confrontala con la sorgente                | Esamina sagome, buchi e sostegni sottili                 |
| Più oggetti ripetono gli stessi materiali | Unisci i materiali identici in una copia di consegna                | Confronta il risultato visivo e il peso reale scaricato  |
| Un visualizzatore web rifiuta il file     | Verifica le estensioni supportate prima di toccare la geometria     | Riapri sulla pagina e sul dispositivo di destinazione    |

Se vuoi un solo comando per un primo passaggio veloce, `gltf-transform optimize model.glb out.glb --texture-compress webp` concatena diversi di questi passi. Controlla il risultato con la stessa cura di uno manuale.

## Cosa controlli prima di pubblicare?

| Sintomo                            | Prossima azione                                                       |
| ---------------------------------- | --------------------------------------------------------------------- |
| Le etichette diventano sfocate     | Ripristina la risoluzione delle texture prima di toccare la geometria |
| I bordi cambiano vicino alle gambe | Riduci l'intensità della decimazione                                  |
| Il nuovo file non si apre          | Controlla le estensioni richieste e l'output del validatore           |
| Le curve appaiono sfaccettate      | Esporta di nuovo con le normali, oppure semplifica meno               |

Passa il nuovo file nel [glTF Validator](https://github.com/KhronosGroup/glTF-Validator), poi aprilo sulla pagina reale e su un telefono. Ruotalo lentamente e guarda i dettagli che chi compra ingrandirebbe, come una maniglia, una cucitura o un'etichetta stampata.

Se la tua pagina non ha ancora un visualizzatore, la guida per [mostrare un modello 3D sulla tua pagina](/it/guide/inserire-modello-3d-sito-web) ti dà il codice da incollare e spiega i messaggi di errore del browser quando il modello non si carica.

Il confezionamento non è un passo di compressione. Un GLB e lo stesso modello in file glTF separati pesano quasi uguale, come mostra con un vaso il confronto [GLB vs glTF](/it/guide/glb-vs-gltf). Per scegliere il formato giusto per ogni destinazione, leggi la guida ai [formati di file 3D](/it/guide/formati-file-3d).

Se stai ancora scegliendo come ottenere un modello, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le strade possibili. Easy Render crea un GLB e un USDZ da una foto di prodotto, oltre a OBJ, FBX e BLEND, con un'anteprima gratuita delle angolazioni prima di spendere crediti sul modello finito; il costo è sulla [pagina prezzi di Easy Render](/it/prezzi).

## FAQ

### Quanto deve essere piccolo un GLB?

Parti dal limite di caricamento della destinazione e scegli un budget di download per la pagina e il dispositivo reali. Confronta il tempo prima che il modello diventi interattivo e la visibilità dei dettagli che contano. La nostra esportazione ridotta misurava meno di un megabyte, ma altri prodotti e altre texture richiedono una prova propria.

### Meno triangoli significano sempre meno byte?

Il numero di triangoli dice quanta geometria c'è, mentre anche le texture e la codifica dei buffer incidono sul peso. Se le immagini occupano la maggior parte dei byte, lavora prima su quelle. Confronta i download completi prima e dopo, con le stesse impostazioni di esportazione, ed esaminali nello stesso visualizzatore.

### Meglio Draco o Meshopt?

Usa Draco quando conta soprattutto il download più piccolo e tutti i visualizzatori che ti interessano sanno decodificarlo. Usa Meshopt quando il modello deve aprirsi in fretta sui telefoni, perché si decodifica più velocemente. Nessuno dei due è letto da ogni visualizzatore, quindi tieni una copia non compressa per le piattaforme che chiedono un GLB semplice.

### Conviene sovrascrivere il file sorgente?

No: conserva la sorgente e una nota delle impostazioni di esportazione. Prova un file di consegna separato, così puoi recuperare i dettagli senza rifare il lavoro di modellazione originale. Verifica il GLB compresso nel visualizzatore di destinazione reale per confermare che texture e dettagli appaiano nitidi e integri.
