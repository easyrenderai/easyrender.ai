---

group: "3d-file-formats"
topic: formats
title: "Formati di file 3D per web, AR e modifica"
description: "Formati di file 3D per uso: GLB per i visualizzatori web, USDZ per l'AR su iPhone, formati di modifica e come verificare che le texture arrivino."
date: 2026-11-22
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "formati file 3d"
cta: "Hai una foto del prodotto e un visualizzatore che vuole GLB o USDZ? Controlla prima l'anteprima gratuita delle angolazioni."
---

Usa GLB per un visualizzatore web e per l'AR su Android, USDZ per AR Quick Look su iPhone e iPad. Usa OBJ solo per forme statiche, FBX per rig e animazioni tra programmi di modifica, e conserva il file sorgente modificabile. Poi riapri un'esportazione nell'app di chi la riceve e confronta orientamento, materiali e movimento con un riferimento.

![Illustrazione di una pila di dischi lavorati, la metà sinistra in grigio pieno e la metà destra sotto un sottile reticolo bianco, su fondo scuro](/blog/illustrations/3d-file-formats/hero.webp "Illustrazione, non un risultato di Easy Render: una pila di dischi disegnata metà come superficie finita e metà come reticolo, come un modello salvato in due formati.")

## Quale formato di file 3D usare per ogni lavoro?

Scegli il formato in base a dove verrà aperto il file, non in base a ciò che il tuo programma esporta di default. Un file che si apre può comunque perdere per strada texture, animazioni o orientamento.

| Lavoro                                       | Formato da inviare                         | Cosa controllare alla consegna                    |
| -------------------------------------------- | ------------------------------------------ | ------------------------------------------------- |
| Visualizzatore di prodotto su una pagina web | GLB                                        | Le texture si caricano, il primo frame è corretto |
| AR su Android con Scene Viewer               | GLB                                        | Numero di triangoli, dimensione texture, peso     |
| AR Quick Look su iPhone e iPad               | USDZ                                       | Si apre da Safari su un dispositivo reale         |
| Forma statica per un altro programma 3D      | OBJ con i suoi file MTL e texture          | Percorsi relativi, normali e assi                 |
| Rig e animazione tra programmi               | FBX, se entrambi i programmi lo supportano | Rig, nomi delle clip e associazione dei materiali |
| Modificare in seguito il tuo modello         | Il progetto nativo, per esempio BLEND      | Texture esterne salvate accanto                   |
| Ispezionare o modificare a mano un glTF      | glTF, con il suo BIN e le immagini         | Tutti i file viaggiano insieme in una cartella    |

Alla maggior parte delle pagine prodotto servono due file: un GLB per il browser e Android, e un USDZ per i dispositivi Apple. Tutto il resto serve a chi continuerà a modificare il modello.

## Cosa contiene davvero ogni formato?

Le differenze che contano riguardano materiali, animazioni e la possibilità di viaggiare come file unico. La tabella riassume cosa dicono di ciascuno le specifiche e il manuale di Blender.

| Formato | Materiali e texture                                  | Animazione                  | Un solo file?             |
| ------- | ---------------------------------------------------- | --------------------------- | ------------------------- |
| GLB     | PBR metallic-roughness, immagini dentro il file      | Sì, anche skin e morph      | Sì                        |
| glTF    | Come GLB, immagini come file separati                | Sì                          | No: .gltf, .bin, immagini |
| USDZ    | Materiali USD, immagini PNG, JPEG, EXR o AVIF        | Sì                          | Sì, un archivio zip       |
| OBJ     | Materiali di base in un file MTL separato            | No                          | No: .obj, .mtl, immagini  |
| FBX     | Convertiti da e verso slot di materiale più semplici | Sì, è il suo uso principale | Può contenere le texture  |
| STL     | Nessuno, solo la forma                               | No                          | Sì                        |

GLB è il pacchetto binario di glTF 2.0. La [specifica glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fissa le convenzioni: metri per le distanze, +Y verso l'alto e materiali PBR descritti da colore di base, metallicità e rugosità. Sono queste regole fisse a far sì che lo stesso GLB appaia quasi identico nei diversi visualizzatori.

USDZ è il formato AR di Apple, costruito su USD di Pixar. La [specifica USDZ di OpenUSD](https://openusd.org/release/spec_usdz.html) lo definisce come un archivio zip non compresso e non cifrato, in cui ogni file inizia a un multiplo di 64 byte. È anche di sola lettura: per modificarlo devi prima estrarlo.

OBJ è testo semplice con geometria e materiali di base. Il [manuale di Blender su OBJ](https://docs.blender.org/manual/en/latest/files/import_export/obj.html) elenca ciò che non può contenere: armature, luci, telecamere, oggetti vuoti, gerarchie o trasformazioni. I materiali stanno in un file MTL separato che rimanda alle immagini tramite percorso.

Se un fornitore te ne ha appena mandato uno, guarda prima [che cos'è un file OBJ e quali file devono accompagnarlo](/it/guide/file-obj).

FBX si usa soprattutto per spostare animazioni di personaggi tra programmi. Il [manuale di Blender su FBX](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html) avverte che il suo modello di materiale è fisso e più semplice, quindi lo shading a nodi viene convertito sia in importazione sia in esportazione.

## Quale formato accetta ogni piattaforma?

Ogni destinazione fissa i propri limiti, e sono quei limiti a decidere le impostazioni di esportazione più del nome del formato. Questi sono i valori pubblicati per tre destinazioni comuni, consultati il 30 novembre 2026.

| Destinazione                  | Formato        | Limiti pubblicati                                                          |
| ----------------------------- | -------------- | -------------------------------------------------------------------------- |
| Contenuti prodotto di Shopify | GLB            | Circa 4 MB consigliati, 15 MB al massimo                                   |
| Google Scene Viewer (Android) | glTF 2.0 o GLB | Fino a 100.000 triangoli, texture da 2048 px, 10 MB, una mappa UV per mesh |
| Apple AR Quick Look           | USDZ           | iOS 12, iPadOS 12 o visionOS 1 e successivi                                |

La pagina di Shopify su come [assumere un esperto di modellazione 3D](https://help.shopify.com/it/manual/products/product-media/expert-3d-model) riporta i pesi del GLB. I [requisiti di Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) di Google aggiungono che l'intervallo ideale è tra 30.000 e 50.000 triangoli e che viene riprodotta solo la prima animazione del file. La [Quick Look gallery](https://developer.apple.com/quick-look-gallery/) di Apple elenca le versioni di sistema.

Se il modello supera quei triangoli, [low poly o high poly](/it/guide/low-poly-vs-high-poly) spiega quali dettagli tenere nella mesh e quali passare alle texture.

## Come rendi verificabile una consegna?

Prima di esportare, chiedi quale importatore e quale versione userà chi riceve il file. "Blender 4.5" o "Unity con glTFast" ti dicono molto più di "un programma 3D".

1. Invia prima un asset reale, con un'immagine di come dovrebbe apparire e l'asse verticale previsto.
2. Metti ogni file esterno nella stessa cartella: BIN e immagini per glTF, MTL e immagini per OBJ.
3. Per un rig, indica il nome di una clip e il suo intervallo di frame, così chi riceve può controllare proprio quel movimento.
4. Chiedi di aprirlo su un computer che non ha mai visto la tua cartella di lavoro.
5. Confrontalo con luce neutra, di fronte, da dietro e da sotto.

Un file che si apre è solo il primo controllo. I materiali possono arrivare piatti e le clip possono mancare, mentre il file si carica senza alcun errore.

## Cosa è cambiato quando abbiamo tolto un file?

Abbiamo esportato lo stesso vaso di Easy Render come GLB e come glTF con file separati, poi abbiamo reimportato ogni versione in una scena pulita di Blender. Infine abbiamo eliminato una risorsa alla volta dalla cartella del glTF.

| Prova                              | Risultato in Blender                 |
| ---------------------------------- | ------------------------------------ |
| GLB riaperto da solo               | Geometria e texture caricate         |
| glTF con le sue risorse BIN e WebP | Geometria e texture caricate         |
| glTF senza la texture WebP         | Geometria caricata, texture mancante |
| glTF senza il buffer BIN           | Importazione fallita                 |

![Il GLB esportato di un vaso riaperto in Blender](/blog/figures/3d-file-formats/blender-reopen.jpg "Abbiamo riaperto in una scena pulita di Blender un GLB esportato dal vaso di Easy Render e renderizzato questa vista di controllo.")

La lezione riguarda il confezionamento, non la qualità. Un glTF è completo solo quanto la cartella con cui viaggia, mentre un GLB porta dentro di sé buffer e immagini. In una seconda prova, un comodino esportato in FBX ha mantenuto la sua texture, mentre l'OBJ della stessa scena aveva un file MTL che non rimandava a nessuna immagine.

## Cosa va storto dopo una conversione e come lo correggi?

| Sintomo                          | Causa probabile                                           | Rimedio                                                          |
| -------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------- |
| Superfici grigie o bianche       | Percorsi delle texture mancanti o materiale non associato | Invia le immagini con percorsi relativi, oppure esporta GLB      |
| Oggetto sdraiato su un fianco    | Sorgente Z-up letta come Y-up, o il contrario             | Imposta l'asse verticale nell'esportatore e riesporta            |
| Si apre su un solo dispositivo   | Un'estensione che l'altro visualizzatore non legge        | Esporta una versione semplice senza quell'estensione             |
| Il glTF non si apre dopo l'invio | Il file BIN è rimasto indietro                            | Invia tutta la cartella, oppure passa a GLB                      |
| Manca una clip di animazione     | Formato senza animazione o clip non esportata             | Usa GLB o FBX ed esporta la clip con il suo nome                 |
| Metallo o legno sembrano piatti  | Mappe di rugosità e metallicità perse nella conversione   | Verifica quali mappe legge l'importatore, rifai il bake se serve |

Il problema degli assi è il più frequente. Blender lavora con Z verso l'alto, glTF con Y, e gli esportatori OBJ e FBX ti lasciano scegliere: una coppia di impostazioni sbagliata mette il modello sulla schiena.

## Come converti tra formati senza perdere lavoro?

Converti sempre dal file più ricco che hai, mai da una copia già convertita. Passando da GLB a OBJ perdi le mappe di metallicità e rugosità, e tornare a GLB non le riporta indietro.

Blender importa ed esporta GLB, glTF, OBJ, FBX e USD, e copre la maggior parte delle conversioni.

Per un controllo rapido senza installare nulla, il convertitore 3D online di Easy Render salva un modello aperto come GLB, glTF, OBJ, PLY o USDZ nel browser, e il visualizzatore 3D online di Easy Render apre dieci formati per controllare il risultato prima dell'invio. Entrambe le pagine sono in inglese.

Se parti da una foto del prodotto, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le strade possibili. Easy Render fornisce un GLB e un USDZ per ogni modello completato, con OBJ, FBX e BLEND come esportazioni aggiuntive; i costi sono sulla [pagina prezzi di Easy Render](/it/prezzi).

Per i dettagli dei due formati web, leggi [cos'è un file GLB](/it/guide/file-glb) e [cos'è un file USDZ](/it/guide/file-usdz), e il confronto [GLB vs glTF](/it/guide/glb-vs-gltf) per capire quando tenere separati i file. Tra i due formati di scambio, [OBJ o FBX](/it/guide/obj-vs-fbx) spiega che cosa porta ogni file e quando inviarlo.

## FAQ

### Qual è il formato di file 3D migliore per una pagina prodotto?

GLB per il visualizzatore web e per l'AR su Android, più USDZ se vuoi AR Quick Look su iPhone e iPad. GLB riunisce geometria, materiali e texture in un file che i browser caricano direttamente. Tienilo leggero: Shopify consiglia circa 4 MB e Scene Viewer suggerisce al massimo 100.000 triangoli e texture da 2048 pixel.

### Un GLB include sempre le texture?

Un GLB può contenere le immagini al suo interno, ma un esportatore può anche scrivere riferimenti a immagini esterne, come consente la specifica glTF. Per verificarlo, copia il solo GLB in una cartella vuota, scollega la rete e aprilo. Se una superficie diventa grigia, riesporta con le immagini incluse nel file.

### OBJ può contenere animazioni?

No. OBJ memorizza geometria statica, coordinate texture, normali e un collegamento a un file di materiale MTL, e il manuale di Blender non prevede armature, telecamere o trasformazioni. Se a chi riceve servono scheletro e clip, invia GLB o FBX e chiedigli di riprodurre una clip con nome per confermare frame e movimento.

### Devo conservare il file di progetto originale?

Sì: conserva il progetto nativo, le sue texture esterne e le impostazioni di esportazione usate. GLB, USDZ e OBJ sono file di consegna, e ogni conversione può perdere qualcosa. Quando il modello va cambiato, modifica la sorgente, esporta di nuovo con le stesse impostazioni e ripeti lo stesso controllo nell'app di chi lo riceve.
