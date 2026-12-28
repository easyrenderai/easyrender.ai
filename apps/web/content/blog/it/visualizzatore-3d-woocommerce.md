---

group: "woocommerce-3d-models"
topic: stores
title: "Come aggiungere un visualizzatore 3D a WooCommerce"
description: "Aggiungi un visualizzatore 3D a WooCommerce con un GLB che hai già, oppure crea i modelli dalle foto con un pulsante per la realtà aumentata e un QR."
date: 2026-11-29
updated: 2026-12-28
author: Jorge Rodríguez
authorType: person
keyword: "visualizzatore 3D WooCommerce"
cta: "Carica la foto di un prodotto del tuo WooCommerce e controlla gratis l’anteprima delle angolazioni prima di collegare tutto il catalogo."
---

Puoi aggiungere un visualizzatore 3D a WooCommerce in due modi. Se hai già un file GLB, caricalo con un’estensione di visualizzazione o con un elemento model-viewer nel template del prodotto. Se hai solo le foto, il connettore di Easy Render crea i modelli e aggiunge alla scheda un pulsante «Guardalo a casa tua» e un codice QR.

![Un macinacaffè rotondo disegnato per metà nella sua finitura crema e grigia e per metà in argilla grigia opaca con un reticolo bianco, su fondo scuro](/blog/illustrations/woocommerce-3d-models/hero.webp "Illustrazione, non un risultato di Easy Render: un macinacaffè disegnato con la sua finitura reale da un lato e come superficie in argilla con reticolo dall’altro.")

> **Prova la mossa successiva di chi compra.** Chi chiude il visualizzatore deve poter scegliere l’opzione giusta e aggiungerla al carrello senza andare a caccia del pulsante.

## Quale soluzione fa per il tuo negozio?

Parti da quello che hai già. Un negozio con file GLB pronti ha bisogno di un modo per mostrarli, mentre un negozio che ha solo le foto ha bisogno prima dei modelli.

| Punto di partenza                                      | Integrazione                            | Che cosa controllare per primo                                           |
| ------------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------ |
| Un GLB pronto e un visualizzatore gestito da WordPress | Un’estensione per WooCommerce           | Quali file accetta e dove compare il visualizzatore                      |
| Un GLB pronto e un template che gestisci tu            | Un visualizzatore web come model-viewer | URL pubblici dei file, impaginazione su smartphone e caricamento         |
| Foto dei prodotti e ancora nessun modello              | Il connettore di Easy Render            | Il numero di prodotti e il totale di crediti sul pulsante, poi la scheda |

Le prime due strade mettono un modello che gira dentro la scheda prodotto. Il connettore lascia la galleria com’è e aggiunge un pulsante sotto il blocco del carrello, che apre il modello in una sua pagina 3D e di realtà aumentata.

La [documentazione di Arty per WooCommerce](https://woocommerce.com/document/arty-3dmodelviewer/) descrive un esempio di estensione che accetta il GLB e ti fa impostare posizione e altezza del visualizzatore. Richiede un account e un abbonamento Arty. Controlla l’estensione precisa che pensi di installare, soprattutto se il prodotto ha più varianti.

## Se hai già un GLB

1. Scegli un prodotto esistente su una copia di staging del negozio. Tieni in WooCommerce la sua [immagine principale e la galleria del prodotto](https://woocommerce.com/document/adding-product-images-and-galleries/), con una foto per ogni variante che conta.
2. Carica il GLB e collegalo al prodotto nell’estensione. Se il template lo gestisci tu, gli [esempi di model-viewer](https://modelviewer.dev/examples/loading/) mostrano come indicare il modello e un’immagine segnaposto. Metti i file su URL HTTPS che si aprono senza login al negozio e abilita l’accesso tra origini diverse se il modello sta su un altro dominio.
3. Apri il prodotto come un cliente non connesso. Gira il modello, cambia variante e aggiungi al carrello quella giusta. Ripeti la prova a larghezza di smartphone e nei browser che supporti.

| Comportamento atteso                                    | Che cosa controllare                                                      |
| ------------------------------------------------------- | ------------------------------------------------------------------------- |
| La foto normale compare prima che il modello si carichi | Lascia la foto del prodotto al suo posto e imposta un’immagine segnaposto |
| Cambiando variante si apre il modello giusto            | Confronta modelli ed etichette con lo SKU o l’ID della variante           |
| I comandi d’acquisto restano a portata di mano          | Chiudi il visualizzatore e aggiungi la variante dalla scheda              |

Controlla il file prima di collegarlo. Un GLB è un unico file binario che contiene mesh, texture e materiali, ed è per questo che i visualizzatori web lo preferiscono. [Che cos’è un file GLB](/it/guide/file-glb) spiega queste parti una per una.

Sullo smartphone il peso conta. Un modello di diversi megabyte fa aspettare chi naviga con i dati mobili, quindi [comprimi il GLB](/it/guide/comprimere-glb) e confronta il risultato con l’originale prima di caricarlo.

Se non hai ancora un modello, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) mette a confronto le strade, da un artista 3D fino a un modello ricavato da una sola foto del prodotto.

## Come funziona il connettore di Easy Render?

Il connettore di Easy Render per WooCommerce trasforma le foto dei tuoi prodotti in modelli 3D. Ogni prodotto con un modello completato riceve nella scheda un pulsante «Guardalo a casa tua» e un codice QR. Servono WordPress 6.0 o successivo, PHP 7.4 o successivo, WooCommerce e foto dei prodotti servite in HTTPS.

1. [Scarica lo ZIP del plugin](/downloads/easyrender-3d.zip). Caricalo da **Plugin → Aggiungi nuovo plugin → Carica plugin**, come spiega la [documentazione di WordPress sui plugin](https://wordpress.org/documentation/article/manage-plugins/), e attivalo.
2. Apri **WooCommerce → 3D e RA** e premi **Collega a Easy Render**. Accedi o crea un account gratuito e conferma che è il tuo negozio.
3. Leggi il pulsante prima di cliccarlo. La pagina conta i prodotti pubblicati che hanno una foto in HTTPS e ancora nessun modello, chiede il prezzo a Easy Render e mostra sul pulsante il numero di prodotti e il totale di crediti. Per iniziare in piccolo, seleziona **Scegli i prodotti** e prendine uno: il pulsante mostra allora il prezzo di quello.
4. Clicca. I prodotti partono a gruppi di 100 e il clic porta con sé il totale che hai visto, quindi un invio che costerebbe di più viene rifiutato invece di essere addebitato.
5. Segui la nuova colonna 3D nell’elenco dei prodotti, dove ogni prodotto mostra il suo stato.

Il connettore usa la foto principale di ogni prodotto. I prodotti senza una foto in HTTPS vengono saltati e contati, così sai quanti ne hanno ancora bisogno.

Con la foto il connettore invia anche le dimensioni del prodotto, cioè lunghezza, larghezza e altezza della scheda Spedizione di WooCommerce, così il modello parte a quella grandezza. Le misure cambiate dopo nel negozio non passano al modello: correggile nella scheda Dimensioni della sua pagina su Easy Render.

I crediti si spendono quando ogni modello inizia a essere costruito, mai prima del tuo clic. Un modello completato costa {{renderCredits}} crediti, come riportano i [prezzi di Easy Render](/it/prezzi). Finché c’è lavoro in sospeso, un processo in background controlla ogni cinque minuti e copia lo stato di ogni prodotto in WooCommerce, quindi puoi chiudere la pagina.

La tabella riporta l’etichetta che vedi e che cosa vuol dire.

| Stato nella colonna 3D      | Che cosa significa                                              | Che cosa fare                                                              |
| --------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 3D pronto                   | Il modello è completato e il pulsante compare nella scheda      | Apri la scheda e controlla il pulsante e il codice QR                      |
| In corso                    | Il prodotto è in coda, in bozza o in costruzione                | Niente: la colonna si aggiorna da sola                                     |
| In attesa di crediti        | L’account ha finito i crediti durante l’invio                   | Aggiungi crediti dal link della pagina e il prodotto riprende              |
| Serve una foto utilizzabile | La foto principale non è servita a costruire un modello         | Sostituiscila con una foto nitida del prodotto intero su una parete liscia |
| Non riuscito, si riproverà  | La costruzione non è riuscita e i crediti sono stati restituiti | Clicca di nuovo il pulsante per rimandare il prodotto                      |

![Scheda prodotto WooCommerce con il tema Storefront: la foto del prodotto, il prezzo, il pulsante del carrello, un pulsante View in your room e un codice QR](/blog/figures/woocommerce-3d-models/storefront-test.webp "Cattura ritagliata di una scheda prodotto WooCommerce con il tema Storefront e il connettore attivo: galleria e carrello restano dov’erano, e pulsante e codice QR stanno sotto il blocco del carrello.")

## Che cosa vede chi compra?

«Guarda in 3D» apre il modello dentro la scheda prodotto, dove il cliente lo ruota e lo ingrandisce. Si carica solo dopo il clic, quindi la pagina non rallenta.

Sullo smartphone, «Guardalo a casa tua» apre la pagina 3D e di realtà aumentata del modello. Da lì un iPhone o un iPad passano ad [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) e un telefono Android a [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer), senza installare nessuna app. Dal computer, chi compra inquadra il codice QR e porta la stessa pagina sul telefono.

Per aprire la stessa pagina da un cartellino o da una scatola, crea un codice pensato per la stampa. [Come mettere su un prodotto un codice QR per l’AR](/it/guide/qr-code-realta-aumentata) spiega quale indirizzo inserire e quanto bianco lasciare intorno.

Un prodotto senza un modello completato non mostra nessun pulsante, quindi un catalogo elaborato a metà non presenta mai un comando vuoto. Per mettere il pulsante altrove, per esempio in una scheda del prodotto, usa lo shortcode `[easyrender_ar id="123"]` con l’ID del prodotto WooCommerce.

Se disinstalli il plugin, il pulsante sparisce dalle schede e i modelli restano nel tuo account Easy Render. Non devi ripulire a mano niente nei dati dei prodotti o nella galleria.

## Che cosa controllare prima di attivarlo per i clienti?

| Sintomo                                            | Che cosa controllare                                                                  |
| -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Il caricamento del modello risponde 403            | Apri l’URL del modello in una finestra privata e verifica i permessi dell’host        |
| La foto del prodotto sparisce                      | Rivedi la posizione del visualizzatore e ripristina la galleria nel template          |
| La pagina salta quando si carica il visualizzatore | Riserva un rapporto d’aspetto fisso per l’immagine segnaposto e il visualizzatore     |
| Il pulsante AR non apre il visualizzatore mobile   | Controlla il dispositivo, il browser e se il visualizzatore supporta quel percorso AR |

Prima di annunciare la novità, apri un prodotto su un iPhone e su un telefono Android. La [documentazione AR di model-viewer](https://modelviewer.dev/examples/augmentedreality/) spiega il passaggio al visualizzatore del telefono e il formato che usa ciascuno. Lascia nella scheda le foto e le misure scritte, così chi compra può decidere da qualunque dispositivo.

Se vendi anche su Shopify, [come aggiungere modelli 3D a Shopify](/it/guide/modelli-3d-shopify) spiega la sua galleria dei contenuti, i formati che accetta e i limiti di peso dei file.

## FAQ

### Mi serve un plugin di WooCommerce per aggiungere un visualizzatore 3D?

Usa un plugin se vuoi gestire i modelli da WordPress senza toccare i template. Se il tema lo controlli tu, puoi aggiungere un visualizzatore web al template del prodotto e gestire da solo gli URL dei modelli, le immagini segnaposto e il legame con le varianti. In entrambi i casi galleria e carrello devono restare usabili sullo smartphone.

### Posso usare lo stesso GLB su iPhone e su Android?

Un GLB funziona in un visualizzatore nel browser e alimenta Scene Viewer su Android. L’iPhone passa a Quick Look, che legge l’USDZ, e alcuni visualizzatori creano quel file per te. Easy Render consegna entrambi i file per ogni modello completato, e le foto originali restano nella scheda per i dispositivi senza realtà aumentata.

### Il connettore di Easy Render cambia la galleria del prodotto?

No, lascia galleria, prezzo e carrello come sono e aggiunge un pulsante «Guardalo a casa tua» e un codice QR sotto il blocco del carrello. I prodotti senza un modello completato non mostrano niente di nuovo. Puoi anche spostare il pulsante altrove con uno shortcode e l’ID del prodotto.

### Che cosa devo controllare prima di elaborare altri prodotti?

Apri un prodotto completato in un browser non connesso e controlla pulsante, codice QR e modello sullo smartphone. Prima di ogni invio leggi sul pulsante il numero di prodotti e il totale di crediti. Sistema per primi i prodotti segnati come privi di una foto utilizzabile, perché quelli vengono saltati.
