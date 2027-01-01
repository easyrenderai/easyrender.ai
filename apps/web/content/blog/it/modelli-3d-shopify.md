---

group: "shopify-3d-models"
topic: stores
title: "Come aggiungere modelli 3D ai prodotti Shopify"
description: "Modelli 3D su Shopify: formati e dimensioni accettati, passaggi per il caricamento, controllo del tema e apertura del modello in realtà aumentata."
date: 2026-11-20
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "modelli 3D Shopify"
cta: "Carica la foto di un prodotto, controlla gratis l’anteprima delle angolazioni e poi aggiungi il GLB a un prodotto Shopify in bozza."
---

Per aggiungere un modello 3D a un prodotto Shopify, carica un file GLB o USDZ nella sezione dei contenuti multimediali del prodotto, dal pannello di controllo. Shopify accetta file fino a 500 MB e ottimizza in automatico ogni modello oltre i 15 MB. Il tuo tema deve supportare i contenuti 3D, e una foto chiara deve restare la prima della galleria.

![Una scatola da spedizione aperta disegnata per metà in cartone verde e per metà in argilla grigia opaca con un reticolo bianco, su fondo scuro](/blog/illustrations/shopify-3d-models/hero.webp "Illustrazione, non un risultato di Easy Render: una scatola da spedizione aperta, disegnata in cartone verde da un lato e come superficie in argilla con reticolo dall'altro.")

## Che cosa accetta Shopify per i modelli 3D?

Le regole sono nella pagina di Shopify sui [tipi di contenuti multimediali dei prodotti](https://help.shopify.com/it/manual/products/product-media/product-media-types), che abbiamo controllato il 30 novembre 2026. Stanno in una tabella, quindi tienila a portata di mano mentre prepari i file.

| Contenuto  | Formati                                    | Limite per file                             | Nota                                                   |
| ---------- | ------------------------------------------ | ------------------------------------------- | ------------------------------------------------------ |
| Modello 3D | GLB, USDZ                                  | 500 MB                                      | I file oltre i 15 MB vengono ottimizzati in automatico |
| Immagine   | PNG, JPEG, WebP, HEIC, GIF, TIFF, BMP, SVG | 20 MB, fino a 5000 × 5000 px o 25 megapixel | PNG, poi JPEG, vanno bene per quasi tutte le foto      |
| Video      | MP4, MOV, WebM                             | 1 GB, fino a 10 minuti e 4K                 | Ai clienti arriva in MP4 o HLS                         |

Secondo la [guida di Shopify per aggiungere contenuti multimediali](https://help.shopify.com/it/manual/products/product-media/add-media), un prodotto può avere fino a 250 elementi in totale, tra immagini, video e modelli 3D. Il primo è il contenuto principale e compare nelle collezioni, nel carrello e al checkout.

La [documentazione per sviluppatori di Shopify sui contenuti dei prodotti](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) spiega che i modelli 3D vengono serviti come GLB sul web e come USDZ per la realtà aumentata su iOS. Il GLB è il file che mostrano i browser, mentre un [file USDZ](/it/guide/file-usdz) è il formato di Apple per la realtà aumentata su iPhone e iPad.

## Che cosa controllare prima del caricamento?

Scegli un prodotto esistente con foto chiare e un modello che hai già aperto tu. Apri il GLB in un visualizzatore indipendente e giralo fino a vedere il retro e la base. Controlla orientamento, superfici e texture, poi annota il peso del file.

L’orientamento è la sorpresa più comune. La [specifica glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fissa +Y come alto e fa guardare il fronte del modello verso +Z, quindi un file esportato con un’altra convenzione compare sdraiato nel visualizzatore.

![Il GLB della poltroncina girevole costruito da Easy Render, riaperto in Blender con una vista grigia neutra](/blog/figures/shopify-3d-models/chair-inspection.webp "Il GLB della poltroncina girevole costruito da Easy Render, riaperto in Blender con una vista grigia neutra per controllare forma e orientamento prima del caricamento.")

Il peso decide quanto aspetta il cliente. Shopify ottimizza tutto ciò che supera i 15 MB, ma se alleggerisci il file da solo prima, scegli tu che cosa cambia. La differenza tra un GLB e la sua versione in più file è spiegata in [GLB o glTF](/it/guide/glb-vs-gltf).

| Che cosa controlli                          | Dove lo controlli                                 |
| ------------------------------------------- | ------------------------------------------------- |
| Orientamento e texture del GLB originale    | Visualizzatore indipendente prima del caricamento |
| Peso del file rispetto alla soglia di 15 MB | Gestore dei file prima del caricamento            |
| Fine dell’elaborazione                      | Sezione dei contenuti del prodotto in bozza       |
| Miniatura e posizione nella galleria        | Anteprima del tema per il prodotto                |

## Come aggiungi il modello dal pannello di Shopify?

1. Nel pannello di controllo Shopify apri **Prodotti** e scegli un prodotto. Per la prima prova duplicalo e imposta la copia su **Bozza**: se mettessi in bozza l’originale, i clienti non potrebbero più acquistarlo.
2. Nella sezione dei contenuti multimediali carica il file GLB o USDZ con il pulsante di caricamento oppure trascinalo sulla sezione. Nell’app mobile di Shopify, l’icona + della stessa sezione aggiunge contenuti.
3. Aspetta che l’elaborazione finisca e salva il prodotto.
4. Trascina una foto chiara in prima posizione. Quel contenuto principale compare nelle collezioni, nel carrello e al checkout, dove un modello che gira non aiuta.
5. Apri l’anteprima del prodotto, seleziona il modello nella galleria e giralo fino al retro e alla base.

Se Shopify rifiuta il caricamento, confronta prima formato e peso con la tabella qui sopra. Poi riapri il file nel tuo visualizzatore, perché un GLB che lì non si apre non verrà elaborato nemmeno da Shopify.

Se non sai quali prodotti sono ancora senza modello, un assistente IA può farti l’elenco. [Quale server MCP di Shopify collegare](/it/guide/shopify-mcp) spiega come farlo in sola lettura; il GLB lo carichi comunque tu, con i passaggi qui sopra.

## Il tuo tema mostra i modelli 3D?

Il caricamento può riuscire e il negozio non mostrare comunque nulla. La [pagina di Shopify sui contenuti dei prodotti](https://help.shopify.com/it/manual/products/product-media) dice che serve un tema che supporti modelli 3D e video, e che le versioni vecchie di alcuni temi vanno aggiornate.

Cerca «contenuti multimediali» o «modelli 3D» tra le funzioni del tema prima di dare la colpa al file. Un modello di pagina prodotto personalizzato o molto modificato può mostrare solo immagini, quindi prova proprio quel modello e non quello predefinito del tema.

| Che cosa succede                                   | Dove guardare                                                 |
| -------------------------------------------------- | ------------------------------------------------------------- |
| Il caricamento viene rifiutato                     | Formato e limiti del file                                     |
| Si apre nel pannello ma manca nel negozio          | Supporto del tema per i contenuti 3D e la sua versione        |
| Il visualizzatore funziona, la realtà aumentata no | Il dispositivo, il browser e il file elaborato                |
| Il modello compare prima della foto principale     | L’ordine nella sezione dei contenuti                          |
| La finitura cambia quando si apre il modello       | Confronta l’originale e il file elaborato con una luce simile |
| Il modello è lento sullo smartphone                | Il peso scaricato e il tempo prima di poterlo girare          |

## Come aprono i clienti il modello in realtà aumentata?

Su iPhone e iPad un tema compatibile passa il modello ad [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/), il visualizzatore di Apple per l’USDZ. Su Android la realtà aumentata passa da Scene Viewer di Google, quando il tema la offre.

Prova tutto il percorso, non solo l’apertura. Chi apre la realtà aumentata deve tornare alla scheda con la variante scelta, senza ricaricare la pagina. Per vedere come altri negozi chiamano il pulsante AR, guarda questi [esempi di realtà aumentata nei negozi](/it/guide/realta-aumentata-retail).

| Sessione                              | Risultato atteso                                              |
| ------------------------------------- | ------------------------------------------------------------- |
| Computer, anteprima visitatore se c’è | Compare la foto principale e il modello si può girare         |
| Smartphone, sessione nuova            | Il modello si carica quando lo selezioni e si torna alle foto |
| Dispositivo Apple compatibile         | Quick Look si apre dove è attivo e riporta alla scheda        |

## E se hai le foto ma non il modello?

Quasi tutti i cataloghi partono solo dalle foto. [Come creare un modello 3D](/it/guide/come-creare-un-modello-3d) mette a confronto le strade, da un artista 3D alla fotogrammetria fino a un modello ricavato da una sola foto prodotto.

Easy Render costruisce un modello da una foto. L’anteprima delle angolazioni è gratuita con un account gratuito, e un modello completato costa {{renderCredits}} crediti, come riportano i [prezzi di Easy Render](/it/prezzi). Ogni modello completato si scarica in GLB e in USDZ, con OBJ, FBX e BLEND come esportazioni aggiuntive, quindi il GLB o l’USDZ va direttamente tra i contenuti del prodotto.

Per un catalogo intero, l’app di Easy Render per Shopify funziona in un altro modo: crea i modelli dalle foto dei prodotti e aggiunge, con un blocco del tema, un pulsante «View in your room» e un codice QR. L’accesso è su invito e richiede un tema Online Store 2.0.

Shopify non ha un campo per le dimensioni che Easy Render possa leggere. In entrambi i casi inserisci larghezza, profondità o altezza nella scheda Dimensioni del modello prima di scaricarlo o pubblicarlo, e il GLB, l’USDZ e la realtà aumentata useranno quella grandezza.

## Domande frequenti

### Quali formati di file 3D accetta Shopify?

Shopify accetta GLB e USDZ per i modelli 3D, fino a 500 MB per file, e ottimizza in automatico quelli oltre i 15 MB. Le immagini arrivano a 20 MB e i video a 1 GB. Un prodotto può avere fino a 250 contenuti in totale, contando insieme immagini, video e modelli 3D.

### Tutti i temi Shopify mostrano il 3D?

No. Shopify richiede un tema che supporti modelli 3D e video, e alcune versioni vecchie vanno prima aggiornate. Anche un modello di pagina prodotto personalizzato può mostrare solo immagini, quindi apri una bozza sullo smartphone e controlla che il modello si apra dalla galleria e che tu possa tornare alle foto.

### Devo sostituire la foto principale con il modello?

No. Lascia una foto chiara al primo posto e metti il modello dopo le immagini che spiegano il prodotto più in fretta. Il primo contenuto compare anche nelle collezioni, nel carrello e al checkout. Sullo smartphone seleziona il modello, giralo e controlla di tornare alle foto senza ricaricare la pagina.

### Perché il modello sembra diverso dopo il caricamento?

Shopify ottimizza geometria e texture dei file oltre i 15 MB cercando di conservarne l’aspetto. Confronta il modello elaborato con l’originale sotto una luce simile. Se qualcosa è cambiato, alleggerisci tu il file sotto i 15 MB, così decidi che cosa semplificare, e caricalo di nuovo.
