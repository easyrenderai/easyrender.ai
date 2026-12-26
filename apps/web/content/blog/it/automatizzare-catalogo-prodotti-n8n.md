---

group: "n8n-batch-3d-catalog"
topic: automation
title: "Automatizzare un catalogo 3D con n8n senza duplicati"
description: "Trasforma le righe del catalogo in modelli 3D approvati con n8n: versioni per SKU, job ripresi, tetto di spesa e consegna senza pagare due volte."
date: 2026-12-09
updated: 2026-12-09
author: Jorge Rodríguez
authorType: person
keyword: "automatizzare catalogo prodotti n8n"
cta: "Verifica una foto del catalogo con l’anteprima gratuita prima di autorizzare i prodotti che vuoi costruire in 3D."
---

Per automatizzare un catalogo 3D in n8n, dai a ogni riga uno stato salvato, invece di generare quando la cella del modello è vuota. Salva SKU, revisione della foto, chiave di idempotenza, ID del render e decisione di revisione. Prenota una riga alla volta, riprendi i job salvati, limita i crediti per lotto e registra che cosa accetta il negozio.

![Illustrazione di tre scatole impilate, la metà sinistra di ognuna verde salvia e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/n8n-batch-3d-catalog/hero.webp "Illustrazione, non un risultato di Easy Render: tre scatole impilate disegnate per metà a colori e per metà come modello in argilla con reticolo, come righe in attesa in una coda.")

## Quale strada fa per il tuo catalogo: un ciclo in n8n o l’API catalogo?

Entrambe le strade trasformano i prodotti del negozio in file GLB. Cambiano il punto in cui avviene la revisione e chi tiene la coda. Scegli prima la strada, perché decide quali campi salvi e con quali permessi crei la chiave API.

| Strada                           | Sceglila quando                                                       | Che cosa conservi                                           |
| -------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------- |
| Ciclo n8n, una revisione a pezzo | Qualcuno controlla ogni anteprima prima della costruzione a pagamento | Revisione della foto, ID del render, tetto approvato        |
| API catalogo, un’approvazione    | Il titolare approva in anticipo una lista di prodotti e un totale     | Lista dei prodotti, ID del negozio, tetto totale di crediti |
| Solo consegna                    | I modelli esistono e devono solo arrivare alle schede prodotto        | ID del render, ID del prodotto, ID del file nel negozio     |

Il ciclo in n8n è il punto di partenza più sicuro per un nuovo fornitore o una nuova famiglia di prodotti, quando vuoi vedere ogni anteprima. L’API catalogo si adatta a una linea di cui ti fidi già, come tavoli in rovere in nuove finiture.

Per un solo prodotto, parti dal [flusso passo passo da immagine a 3D in n8n](/it/guide/immagine-in-3d-n8n) e torna qui quando gira senza errori.

## Che cosa deve salvare ogni riga del catalogo?

Tieni l’identità del prodotto separata dallo stato dell’automazione. Una nuova foto dello stesso vaso in ceramica è una nuova revisione della sorgente, non un nuovo prodotto, e richiede una sua revisione. Questi campi stanno nella tua tabella, non nella richiesta che mandi all’API.

| Campo             | Che cosa contiene                            | Regola                                              |
| ----------------- | -------------------------------------------- | --------------------------------------------------- |
| `sku`             | Il prodotto                                  | Mai riusato per un prodotto diverso                 |
| `source_version`  | La foto esatta che vuoi modellare            | Cambia quando cambia il file della foto             |
| `image_url`       | JPEG, PNG o WebP pubblico in HTTPS           | Al massimo 4 MiB, mai un link privato               |
| `idempotency_key` | L’identità di creazione di questa revisione  | Costruita una volta, per esempio `VASE-01-photo-v3` |
| `render_id`       | Il job creato dal servizio                   | Salvato prima che succeda qualsiasi altra cosa      |
| `state`           | Lo stato della tua coda                      | claimed, previewing, in_review, building...         |
| `approved_by`     | Chi ha approvato questa revisione della foto | Vuoto finché una persona non decide                 |
| `media_id`        | L’ID del file restituito dal negozio         | Salvato prima che la riga conti come consegnata     |

Tieni lo stato del servizio in una colonna separata dal tuo `state`. Un render può essere `preview_ready` sul servizio mentre la tua riga dice `rejected`, e sono vere entrambe le cose.

Se vendi anche ai negozi, gli stessi SKU valgono per [il foglio di calcolo della tua line sheet](/it/guide/line-sheet-catalogo-ingrosso), con misure, prezzi all’ingrosso e un link 3D per ogni pezzo.

## Come eviti che due esecuzioni prendano lo stesso prodotto?

Una cella di un foglio di calcolo non è un blocco. Due esecuzioni pianificate possono leggere entrambe "vuoto" e creare entrambe del lavoro. Tieni la coda in una [Data table](https://docs.n8n.io/data/data-tables/) di n8n o nel tuo database, dove un aggiornamento può controllare lo stato precedente nello stesso passaggio.

1. **Fai girare un’esecuzione alla volta.** Avvia il workflow con un trigger Schedule e, su n8n self-hosted, limita le esecuzioni di produzione con il [controllo della concorrenza](https://docs.n8n.io/hosting/scaling/concurrency-control/) (`N8N_CONCURRENCY_PRODUCTION_LIMIT=1`). Le esecuzioni manuali di prova non rientrano in quel limite, quindi non premere Execute mentre la pianificazione è attiva.
2. **Prenota prima di chiamare.** Passa la riga da `new` a `claimed` con l’ID dell’esecuzione, poi rileggila. Se la lettura mostra un altro ID di esecuzione, salta la riga.
3. **Elabora una riga per passata.** Metti [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/) davanti alle chiamate API con una dimensione del lotto pari a 1. Alzala solo dopo una settimana di esecuzioni senza duplicati e senza righe bloccate.

Il nodo Data Table ha le operazioni **If Row Exists**, **Update** e **Upsert**, che coprono la prenotazione. n8n limita per impostazione predefinita tutte le data table di un’istanza a 200 MiB, molto più di quanto serva a una coda di catalogo fatta di campi di testo.

![Flusso di una riga del catalogo: prenotare, riprendere un render salvato o creare un’anteprima, revisionare, costruire, consegnare, con i campi salvati sulla riga](diagram:catalog-row-states "Schema, non uno screenshot: il percorso di una riga e i campi salvati dopo ogni passaggio, così un crash non fa mai ripartire la riga da capo.")

## Passo per passo: come si muove una riga nella coda?

Usa il nodo HTTP Request con una credenziale di tipo header che invia `Authorization: Bearer` e la tua chiave API. Ogni passaggio scrive sulla riga prima che parta il successivo.

1. **Prima riprendi.** Se `render_id` è valorizzato, chiama `GET /api/renders/{id}` e prosegui dal suo `status`. Un `media_id` vuoto non è mai un motivo per creare un nuovo render.
2. **Crea l’anteprima.** Senza `render_id`, chiama `POST /api/renders` con il JSON `{image_url, name}` e l’header `Idempotency-Key` impostato sulla chiave salvata. Scrivi subito sulla riga l’`id` restituito.
3. **Attendi e leggi.** Un nodo Wait di 10 secondi, poi `GET /api/renders/{id}`, in un ciclo con un numero fisso di tentativi. Fermati su `preview_ready`, `ready` o `failed`.
4. **Metti in attesa di revisione.** Imposta `state` su `in_review` e chiudi l’esecuzione. Un passaggio di revisione separato, come un modulo o una colonna del foglio compilata da una persona, scrive la decisione.
5. **Costruisci solo ciò che è approvato.** Chiama `POST /api/renders/{id}/render` con `{"maxCredits": N}`, dove N è il tetto approvato dalla persona. Interroga lo stesso ID finché non risulta `ready` con `hasModel: true`.
6. **Scarica il GLB.** `GET /api/renders/{id}/model` con la stessa credenziale e il formato di risposta impostato su File. Il link è privato, quindi funziona solo con la tua chiave. Un GLB è la forma binaria in un solo file del [formato glTF di Khronos](https://www.khronos.org/gltf/), quindi un file porta mesh e texture.

Se la chiamata di creazione va in timeout, ripetila con la stessa chiave e la stessa immagine. L’API restituisce il render già creato per quella chiave, oppure HTTP 409 `idempotency_conflict` se l’input è cambiato. Non creare mai una chiave nuova perché una risposta è andata persa.

## Che cosa approva il revisore?

Il revisore approva una revisione della foto, non lo SKU per sempre. Guarda la foto sorgente accanto all’anteprima, la tavola delle angolazioni con le viste previste, e controlla forma, proporzioni e lati nascosti prima che si spenda un credito.

Una tavola delle angolazioni reale, e cosa contare in ogni riquadro, è in [come creare un modello 3D da una foto](/it/guide/creare-un-modello-3d-da-foto).

Salva la decisione insieme alla `source_version` a cui si riferisce. Se la foto cambia dopo l’approvazione, l’approvazione non vale più e la riga torna a `new`. Questa sola regola evita la maggior parte delle costruzioni sbagliate in un lotto di catalogo.

## Come tieni il lotto dentro il budget?

Leggi il preventivo aggiornato prima di ogni passaggio a pagamento. `GET /api/credits` restituisce il saldo e i costi attuali. Ogni render restituisce `renderCredits` e i `credits` già registrati, e la differenza è quanto costa ancora la sua costruzione.

Oggi una costruzione standard costa {{renderCredits}} crediti, e i [prezzi di Easy Render](/it/prezzi) elencano i piani e le qualità di costruzione superiori. Per decidere quanto approvare per lotto, [quanto costa il modello 3D di un prodotto](/it/guide/costo-modello-3d-prodotto) conta anche tentativi scartati e tempo di revisione.

Approva un totale per il lotto, poi prenota i crediti su quel totale nella tua tabella. Una riga in costruzione e una riga la cui chiamata di costruzione è andata in timeout senza risposta contano entrambe come spese finché non hai letto il loro stato finale. Altrimenti due passate possono vedere lo stesso margine residuo.

| Voce di crediti  | Da contare quando                            | Da liberare quando                              |
| ---------------- | -------------------------------------------- | ----------------------------------------------- |
| Totale approvato | Il titolare approva il lotto                 | Il titolare modifica il lotto per iscritto      |
| Prenotati        | Una riga prenota una costruzione a pagamento | Quel render risulta `ready` o `failed`          |
| Spesi            | Il render mostra i crediti addebitati        | Mai, un rimborso è una riga a parte             |
| Sconosciuti      | Una chiamata di costruzione non ha risposto  | Una lettura di quell’ID del render lo chiarisce |

Dai all’automazione una chiave API sua, con un limite di crediti. Quel limite è un tetto complessivo su quanto la chiave può spendere: i rimborsi tornano al saldo dell’account, non alla chiave, quindi una chiave può fermarsi anche con il saldo positivo.

Anche le anteprime hanno un limite giornaliero, che cresce con il saldo di un account a pagamento. Oltre quel limite, l’API risponde 429 `preview_limit` finché le anteprime precedenti non escono dalle ultime 24 ore.

Con un HTTP 429, aspetta i secondi indicati da `Retry-After` nella risposta.

La [guida di n8n sui limiti di frequenza](https://docs.n8n.io/integrations/builtin/handle-rate-limits/) spiega che il nodo HTTP Request non rispetta quell’header da solo, e Retry On Fail consente al massimo cinque tentativi a 5 secondi di distanza. Usa invece Loop Over Items con un nodo Wait, e non lasciare mai che un nuovo tentativo ripeta una chiamata a pagamento.

## Quando l’API catalogo è lo strumento migliore per i lotti?

Quando il titolare può approvare lista e totale in un colpo solo, l’API catalogo tiene la coda sul server. Chiama `GET /api/catalog/quote?items=N` per il conteggio esatto, mostra il preventivo, poi invia una sola volta a `POST /api/catalog`. La chiave ha bisogno dei permessi `write`, `spend` e `share`.

| Campo        | Valore                                                              |
| ------------ | ------------------------------------------------------------------- |
| `platform`   | `shopify`, `woocommerce`, `prestashop` o `other`                    |
| `store`      | Un ID stabile del negozio di destinazione                           |
| `maxCredits` | Il totale approvato dal titolare per questo invio                   |
| `items`      | Fino a 100 per richiesta: `externalId`, `title`, `imageUrl`, `note` |

La deduplicazione la fa il server. Un prodotto il cui `externalId` è già in coda, in costruzione o pronto in quel negozio viene saltato, e tornano in coda solo gli elementi nuovi, falliti o in `needs_info`. Se il preventivo aggiornato supera `maxCredits`, la chiamata fallisce con 409 `quote_changed` e non entra niente in coda.

Interroga `GET /api/catalog?platform=...&store=...` da un trigger Schedule. Ogni lettura fa avanzare la coda, prenota i prodotti prima di avviarli e trattiene i crediti per le bozze ancora in attesa di costruzione.

Fermati e intervieni su `needs_credits` e `needs_info`, e mantieni `platform` e `store` identici in ogni chiamata. I modelli del catalogo ricevono link di condivisione per l’uso nel negozio, quindi scegli il ciclo in n8n quando le anteprime devono restare private.

## Come arrivano i file al negozio?

Generare il modello e collegarlo a una scheda prodotto sono due passaggi, e il secondo può fallire da solo. Su Shopify, la [guida ai contenuti multimediali](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) carica un modello 3D con `stagedUploadsCreate` e `fileCreate`, poi aspetta che `fileStatus` sia `READY` prima di collegarlo con `productSet`.

Fai attenzione a quest’ultima chiamata. `productSet` scrive l’elenco completo dei file del prodotto, quindi inviare solo il nuovo modello può far sparire gli altri contenuti. Leggi prima i file esistenti, oppure collega con `fileUpdate` e `referencesToAdd`, e salva l’ID del file restituito come `media_id`.

Se il caricamento fallisce, ripetilo con il GLB che hai già. Il render è fatto e pagato. [Come aggiungere modelli 3D su Shopify](/it/guide/modelli-3d-shopify) spiega la parte del tema, e il [visualizzatore 3D su WooCommerce](/it/guide/visualizzatore-3d-woocommerce) spiega la strada con il plugin.

## Che cosa rompe i lotti del catalogo, e come si rimedia?

| Sintomo                                       | Causa                                             | Soluzione                                                       |
| --------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------- |
| Lo stesso SKU viene costruito due volte       | Pianificazioni sovrapposte, nessuna prenotazione  | Limite di concorrenza a 1 e prenotazione prima di ogni chiamata |
| Un’anteprima viene sostituita da una nuova    | Cella del modello vuota usata come "non iniziato" | Controlla `render_id` e `state` prima di creare                 |
| Il modello finisce sul prodotto sbagliato     | Righe abbinate per posizione                      | Abbina solo su `sku` e sull’ID del prodotto nel negozio         |
| La spesa supera il totale approvato           | Costruzioni in timeout escluse dalla prenotazione | Conta come spese le costruzioni sconosciute finché non le leggi |
| Ogni passata ripete lo stesso errore          | `needs_credits` o 422 trattati come temporanei    | Ferma la riga e sistema i crediti o la foto                     |
| Modello pronto, scheda prodotto vuota         | Caricamento o collegamento falliti                | Ripeti la consegna con il GLB salvato, non un nuovo render      |
| Una nuova foto riusa una vecchia approvazione | Approvazione salvata per SKU                      | Salva l’approvazione per `source_version`                       |
| La chiamata di creazione restituisce 409      | Stessa chiave, immagine o input diversi           | Ripristina l’input originale, o apri una nuova revisione        |

## Come sai se il lotto ha funzionato?

Prima del primo lotto vero, prova tre righe: un prodotto valido, uno con un’immagine oltre i 4 MiB e uno con un `render_id` già salvato. La riga non valida deve fermarsi con il suo errore, quella salvata deve riprendere senza un nuovo render e quella valida deve arrivare a `in_review`.

Poi misura quattro numeri per lotto dalla tua tabella: modelli revisionati consegnati per SKU e revisione unici, render duplicati (l’obiettivo è zero), righe che hanno richiesto l’intervento di una persona e crediti spesi per modello accettato. Ognuno arriva da dati che salvi già, e nessuno richiede stime.

Per testi e immagini della scheda intorno al modello, [schede prodotto con n8n](/it/guide/schede-prodotto-n8n) unisce i due rami per SKU. Se preferisci lasciare a un assistente la scelta del passo successivo, il [client MCP in n8n con un agente IA](/it/guide/client-mcp-n8n) mostra dove mettere il punto di approvazione.

La documentazione dell’API da immagine a 3D elenca tutti gli endpoint usati qui. [Come creare un modello 3D](/it/guide/come-creare-un-modello-3d) spiega di che cosa ha bisogno ogni foto di prodotto prima di entrare in coda.

## FAQ

### Basta una cella del modello vuota per scegliere il lavoro nuovo?

No. Il prodotto può essere ancora in anteprima, in attesa di revisione o di consegna a costruzione finita. Salva l’ID del render e il tuo stato prima di qualsiasi altra cosa, e manda una riga verso la creazione solo quando non ha un ID del render né un tentativo in sospeso per la revisione attuale della foto.

### Posso elaborare tutto il catalogo in parallelo?

Parti con un’esecuzione e una riga per passata. Le esecuzioni in parallelo richiedono una prenotazione atomica di ogni riga e una prenotazione condivisa dei crediti che includa le costruzioni dall’esito ancora sconosciuto. Aggiungere processi senza entrambe può costruire due volte un prodotto o superare il totale approvato, anche se ogni chiamata invia il suo tetto.

### L’API catalogo rende pubblici i miei modelli?

L’invio al catalogo richiede il permesso share perché crea link ai modelli da usare nelle schede del negozio. Approvalo insieme alla lista dei prodotti e al totale. Quando le anteprime devono restare private e ogni prodotto richiede una revisione propria, usa il ciclo in n8n, dove i render via API sono privati per impostazione predefinita.

### Devo generare di nuovo se il caricamento nel negozio fallisce?

No. La costruzione è già finita ed è stata addebitata, quindi tieni il suo ID del render e ripeti il download o il caricamento. Salva l’ID del file e lo stato di elaborazione che restituisce il negozio, così distingui un trasferimento fallito da un collegamento in sospeso senza pagare un secondo modello della stessa foto.
