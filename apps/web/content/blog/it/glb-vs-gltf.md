---

group: "glb-vs-gltf"
topic: formats
title: "GLB o glTF per consegnare un modello 3D?"
description: "GLB o glTF messi a confronto su un modello reale: peso di ogni pacchetto, cosa si rompe se manca un file e cosa inviare a un negozio online."
date: 2026-11-25
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "glb vs gltf"
cta: "Parti da una foto del prodotto, controlla gratis l'anteprima delle angolazioni e scarica il modello finito in un unico GLB."
---

GLB e glTF sono lo stesso formato 3D in due confezioni. Un GLB è un unico file binario con dentro scena, geometria e immagini, mentre un glTF è un file JSON leggibile che rimanda a un .bin e a immagini separate. Invia un GLB quando il modello deve viaggiare in un solo file, e un glTF quando devi modificare o mettere in cache le singole parti.

![Illustrazione di un vaso arrotondato, con la metà sinistra smaltata e la destra in argilla grigia opaca sotto una mesh bianca a fil di ferro, su fondo scuro](/blog/illustrations/glb-vs-gltf/hero.webp "Illustrazione, non un risultato di Easy Render: un vaso disegnato metà smaltato, metà come mesh di argilla e fil di ferro.")

## Che differenza c'è tra GLB e glTF?

Entrambi seguono la [specifica glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) del Khronos Group. La descrizione della scena è lo stesso JSON in tutti e due: nodi, mesh, materiali e gli accessor che indicano dove inizia ogni elenco di numeri. Cambia solo la confezione.

In un pacchetto .gltf, il JSON indica le sue risorse con un URI. Un'esportazione tipica è fatta da `modello.gltf`, un `modello.bin` con i dati dei vertici e un'immagine per texture. Il JSON può anche contenere quei dati come testo base64: resta un solo file, ma la parte binaria pesa circa un terzo in più.

Un GLB mette lo stesso JSON e i dati binari in un unico contenitore. Inizia con un'intestazione di 12 byte: la parola glTF, la versione 2 e la lunghezza totale in byte. Seguono un blocco JSON e un blocco binario, ciascuno riempito fino a un multiplo di 4 byte.

Ogni pacchetto ha perfino il suo tipo di contenuto, `model/gltf+json` e `model/gltf-binary`. Se il server li invia, browser e visualizzatori riconoscono il file prima di leggerlo.

| Pacchetto        | File                           | Leggibile in un editor di testo | Si rompe quando                                | Ideale per                                   |
| ---------------- | ------------------------------ | ------------------------------- | ---------------------------------------------- | -------------------------------------------- |
| GLB              | 1                              | No, è binario                   | Il file arriva troncato                        | Caricamenti, email, schede prodotto e AR     |
| glTF separato    | 3 o più: .gltf, .bin, immagini | Sì, il JSON                     | Un .bin o un'immagine manca o viene rinominato | Modifica, debug, cache per singole parti     |
| glTF incorporato | 1                              | Sì, in mezzo a tanto base64     | Il file arriva troncato                        | Strumenti che chiedono un solo file di testo |

## Cosa è cambiato esportando lo stesso vaso?

Abbiamo esportato due volte lo stesso vaso in gres in Blender 5.2.3, una come glTF Binary e una come glTF Separate. Il vaso ha 16.708 triangoli e una texture colore WebP da 1024 pixel. Tra le due esportazioni non è cambiato nient'altro.

| File della consegna           | GLB (byte)     | glTF separato (byte) |
| ----------------------------- | -------------- | -------------------- |
| JSON della scena              | Dentro il file | 2.124                |
| Buffer della geometria (.bin) | Dentro il file | 1.702.680            |
| Texture colore WebP           | Dentro il file | 28.466               |
| Totale                        | 1.732.772      | 1.733.270            |

Il pacchetto separato pesava 498 byte in più, meno dello 0,03%. La differenza sono i nomi dei file scritti nel JSON, meno l'intestazione e il riempimento del GLB. La confezione da sola non rende un modello più leggero o più pesante.

Nota che il 98% di quei byte è geometria. Se un file è troppo pesante per una pagina, il pacchetto non è la leva giusta: servono interventi su geometria o texture, come la compressione Draco o Meshopt o texture più piccole.

A crescere è la variante incorporata. Il base64 scrive ogni 3 byte come 4 caratteri, quindi i 1.731.146 byte di buffer e immagine di questo vaso diventerebbero circa 2,31 MB di testo.

![Il vaso in gres riaperto in Blender dalla sua esportazione glTF separata, con i file BIN e WebP accanto al JSON](/blog/figures/glb-vs-gltf/vase-gltf-render.jpg "Esportazione glTF separata del vaso riaperta in Blender. I file BIN e WebP si trovano accanto al JSON.")

## Cosa si rompe se a un glTF manca un file?

Abbiamo tolto un file alla volta da copie dell'esportazione separata e riaperto ogni copia in una nuova sessione di Blender.

| Copia aperta        | Cosa ha fatto Blender                                            |
| ------------------- | ---------------------------------------------------------------- |
| Il GLB da solo      | Ha caricato geometria e immagine                                 |
| glTF con BIN e WebP | Ha caricato geometria e immagine                                 |
| glTF senza il WebP  | Ha caricato la geometria, con un'immagine vuota di 0 per 0 pixel |
| glTF senza il BIN   | Si è fermato con un errore di risorsa mancante su `vase.bin`     |

La texture mancante è il caso pericoloso. Blender ha aperto il vaso senza protestare, e solo l'immagine di 0 per 0 pixel rivelava che i pixel non c'erano più. Un cliente vedrebbe un vaso grigio uniforme e nessun avviso.

Il buffer mancante, invece, si nota subito. Il JSON dice dove si trova ogni vertice ma non ne contiene nessuno, quindi l'importazione si ferma.

Un GLB non può perdere un pezzo in questo modo, perché è un solo file. Può però arrivare troncato dopo un download interrotto, ed è per questo che un visualizzatore attento confronta la lunghezza dell'intestazione con i byte arrivati.

## Come provi una consegna prima di inviarla?

1. Copia solo i file da inviare in una cartella nuova e vuota. Per un GLB è un file solo, per un glTF sono il .gltf, il .bin e ogni immagine.
2. Apri quella copia su un altro computer o con un altro utente, così nessuna texture della tua cartella di lavoro viene caricata per sbaglio.
3. Trascina i file in un visualizzatore che mostra cosa ha caricato, come la [Babylon.js Sandbox](https://sandbox.babylonjs.com/). Per un glTF, trascina il .gltf insieme al suo .bin e alle immagini.
4. Passa il [validatore glTF di Khronos](https://github.com/KhronosGroup/glTF-Validator) sugli stessi file. Segnala gli URI che non riesce a caricare e i dati che violano la specifica.
5. Confronta i numeri con l'originale. Il vaso deve mostrare 16.708 triangoli e una texture da 1024 per 1024 in entrambi i pacchetti.

## Quale pacchetto conviene inviare?

| Destinazione                                    | Invia            | Perché                                                                  |
| ----------------------------------------------- | ---------------- | ----------------------------------------------------------------------- |
| Scheda prodotto su Shopify o WooCommerce        | GLB              | Un solo caricamento, niente da tenere insieme                           |
| AR su Android con Scene Viewer                  | GLB              | Un solo indirizzo apre tutto il modello                                 |
| Email o cartella condivisa                      | GLB              | Allegati e sincronizzazione possono perdere o rinominare i file sciolti |
| Uno sviluppatore che ritocca i materiali        | glTF separato    | Il JSON si legge e le immagini si cambiano una alla volta               |
| Il tuo server, un prodotto in più finiture      | glTF separato    | Un solo buffer di geometria in cache, un'immagine per finitura          |
| Uno strumento che accetta un solo file di testo | glTF incorporato | Un solo file con JSON leggibile                                         |

Il nostro parere: invia un GLB, a meno che qualcuno non ti chieda esplicitamente i file separati. Quasi tutte le schede prodotto e i negozi si aspettano un solo file, e un file unico non ha percorsi da rompere. Come caricarlo passo per passo lo spiega [come aggiungere modelli 3D ai prodotti Shopify](/it/guide/modelli-3d-shopify).

Le finiture sono l'unico vero vantaggio dei file separati sul web. Quattro finiture di una sedia in rovere possono condividere un solo buffer di geometria e cambiare solo la texture. Chi torna sulla pagina scarica il buffer una volta e ogni nuova finitura come una piccola immagine.

## Come si passa da GLB a glTF e viceversa?

Non si perde nulla in nessuna delle due direzioni, perché il contenuto è lo stesso. Due metodi funzionano bene.

- In Blender: importa il file, poi File, Esporta, glTF 2.0, e sotto Formato scegli glTF Binary (.glb) o glTF Separate (.gltf + .bin + texture). Il [manuale di Blender sul glTF](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) descrive tutte le altre opzioni.
- Da riga di comando: [glTF Transform](https://gltf-transform.dev/cli) reimpacchetta un file con `gltf-transform copy modello.glb modello.gltf`, e fa il contrario scambiando i due nomi.

Dopo la conversione, apri il risultato nello stesso visualizzatore dell'originale e confronta i numeri. Una nuova esportazione può rinominare le texture, quindi controlla il codice della pagina che punta ancora ai vecchi nomi.

## Cosa va storto con ciascun pacchetto?

| Sintomo                                        | Causa                                                           | Soluzione                                                                    |
| ---------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Modello grigio dopo il caricamento             | Un .gltf caricato senza le sue immagini                         | Carica il GLB, oppure tutti i file con la loro cartella                      |
| Texture visibile in locale, assente sul server | Maiuscole e minuscole diverse, come Image_0.WEBP e Image_0.webp | Copia il nome esatto nel JSON: quasi tutti i server distinguono le maiuscole |
| Texture assente dopo averla rinominata         | Il JSON punta ancora al vecchio nome                            | Rinominala anche nel JSON, oppure esporta di nuovo                           |
| Un file con spazi nel nome non si carica       | L'URI è stato scritto senza codifica                            | Usa nomi senza spazi, oppure %20 nell'URI                                    |
| Il negozio rifiuta il file come non valido     | Un GLB troncato durante il trasferimento                        | Scaricalo di nuovo e confronta il numero di byte                             |

Se non hai ancora un modello, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta modellazione, scansione e il percorso da una sola foto. Per la realtà aumentata su iPhone ti serve anche uno USDZ, e [cos'è un file USDZ](/it/guide/file-usdz) spiega cosa contiene.

Easy Render consegna ogni modello finito come un unico GLB, più uno USDZ per la realtà aumentata su iPhone, quindi non ci sono file sciolti da tenere insieme. Puoi esportarlo anche in OBJ, FBX e BLEND. L'anteprima delle angolazioni è gratuita con un account gratuito, mentre il modello finito costa crediti, come indicano i [prezzi di Easy Render](/it/prezzi).

## FAQ

### Un GLB pesa meno di un glTF?

Non di per sé: nella nostra prova lo stesso vaso pesava 1.732.772 byte come GLB e 1.733.270 byte come glTF separato, 498 byte di differenza. L'eccezione è il glTF incorporato, perché il testo base64 fa pesare la parte binaria un terzo in più. Per alleggerire un file, comprimi geometria o texture.

### Un GLB può dipendere da file esterni?

Sì, perché la specifica permette a un GLB di puntare a immagini o buffer esterni con un URI, anche se quasi tutti gli esportatori includono tutto. Copia il GLB da solo in una cartella vuota e aprilo offline. Se sparisce una texture, il file dipendeva da qualcosa rimasto indietro, e conviene esportarlo di nuovo con tutto incorporato.

### Quale pacchetto carico in un negozio online?

Carica un GLB, perché le piattaforme di e-commerce e i visualizzatori AR si aspettano un file per modello, e il GLB porta con sé geometria e texture. I file glTF sciolti dipendono da percorsi che un modulo di caricamento non conserva. Per la realtà aumentata su iPhone, aggiungi uno USDZ creato dallo stesso GLB.

### Perché lo stesso modello appare diverso in due visualizzatori?

I visualizzatori possono differire per illuminazione, tone mapping o supporto di materiali ed estensioni. Confronta i due pacchetti nello stesso visualizzatore con le stesse impostazioni per isolare la causa. Se la texture manca solo dopo aver spostato l'esportazione, controlla il suo URI e il percorso dell'immagine consegnata.
