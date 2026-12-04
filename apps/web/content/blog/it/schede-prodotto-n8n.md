---

group: "n8n-product-pages-images-3d"
topic: automation
title: "Schede prodotto con n8n: testi, immagini e 3D"
description: "Crea bozze di schede prodotto con n8n, unendo dati di catalogo verificati, immagini e un modello 3D. Approva separatamente spese e pubblicazione."
date: 2026-11-18
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "schede prodotto con n8n"
cta: "Carica la foto di un prodotto e controlla l’anteprima gratuita prima di creare il modello 3D."
---

Per creare schede prodotto con n8n, collega un record di prodotto verificato a due flussi separati, uno per il testo e uno per le immagini, poi riunisci i risultati per SKU. Genera le immagini, controllale, crea il modello 3D approvato e salva una bozza nello shop. Tieni l’approvazione della spesa e la pubblicazione come passaggi espliciti, con traccia di cosa è stato accettato.

![Illustrazione di una lampada da tavolo con paralume color pesca e base in terracotta, la metà sinistra a colori e la destra in argilla grigia opaca sotto un reticolo bianco, su sfondo scuro](/blog/illustrations/n8n-product-pages-images-3d/hero.webp "Illustrazione, non un risultato di Easy Render: una lampada da tavolo disegnata metà a colori, metà come superficie in argilla con reticolo.")

> **Una scheda finita richiede più di una descrizione.** Tieni insieme i dati del prodotto, i file delle immagini, il modello 3D e lo stato di pubblicazione. Una generazione riuscita è solo un passo verso una scheda approvata.

![Due rami producono testo e immagini e si ricongiungono per SKU e versione dei dati](/blog/figures/n8n-product-pages-images-3d/workflow-it.webp "Schema di architettura originale, non uno screenshot né un’esecuzione completata.")

## Cosa deve consegnare questo flusso?

Per una lampada da scrivania in ceramica, il risultato è un pacchetto da controllare: un testo corretto, una selezione di viste, un file GLB e l’identificativo di una bozza nello shop. Il GLB è un contenitore binario per un modello 3D, descritto nella [documentazione glTF di Khronos](https://www.khronos.org/gltf/). Un video del prodotto che ruota è un’altra consegna.

| Consegna              | Fonte di riferimento                   | Controllo di accettazione                                  |
| --------------------- | -------------------------------------- | ---------------------------------------------------------- |
| Titolo e descrizione  | Dati del fornitore e regole editoriali | Nessun materiale, misura o certificazione inventati        |
| Immagini del prodotto | Set di viste accettato                 | Stesso prodotto, stessa finitura e stessa variante ovunque |
| File 3D interattivo   | Generazione approvata                  | Il file si apre, ruota e corrisponde al pezzo accettato    |
| Bozza della scheda    | Associazione tra SKU e prodotto        | Prodotto e variante giusti, ancora non pubblicati          |
| Registro del processo | Identificativi e approvazioni salvati  | Un’altra esecuzione può riprendere il lavoro               |

Il [modello di workflow n8n da immagine a Shopify](https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/) mostra la parte del testo. Aggiungere il 3D richiede uno stato dell’operazione, un controllo e una consegna dei file propri. Usa quel modello come punto di partenza per collegare il ramo del testo al tuo shop.

## Come deve essere il pacchetto della scheda?

Parti da un oggetto noto, così puoi verificare che tipo di file deve consegnare ogni fase. Questo vaso della galleria Easy Render li ha tutti e tre: l’immagine originale, una tavola delle viste generata e il modello esportato. Usa questi file come riferimento quando configuri il flusso.

![Tavola delle viste generata e una vista dello stesso modello di vaso](/blog/figures/n8n-product-pages-images-3d/angles-and-model.jpg "File di esempio già esistenti di Easy Render. A sinistra le viste generate, a destra un’immagine statica del modello.")

| Campo da controllare     | Esempio                                                          |
| ------------------------ | ---------------------------------------------------------------- |
| Identificativo d’esempio | `VASE-DEMO-01`                                                   |
| Immagine di riferimento  | [Apri la foto originale](/showcase/vase.jpg)                     |
| Viste da controllare     | [Apri la tavola delle viste generata](/showcase/vase-angles.jpg) |
| Modello per la galleria  | [Apri il GLB d’esempio](/showcase/vase.glb)                      |
| Stato della scheda       | Bozza d’esempio                                                  |

**Controlla che tutti e tre i file siano assegnati allo stesso SKU.** Apri il modello a parte e tieni a portata di mano la foto originale quando controlli forma e finitura. L’esempio usa file esistenti per mostrare cosa deve ricevere chi controlla.

## Cosa ha superato un’esecuzione locale di n8n?

Con n8n 2.48.5 abbiamo mescolato di proposito l’ordine dei file di tre SKU di prova. Il flusso ha unito i record per SKU e versione dei dati, ha scaricato i due GLB pubblici approvati e ne ha verificato l’intestazione binaria e la lunghezza dichiarata. Ha messo in attesa il terzo SKU perché il suo modello veniva da una versione dei dati precedente.

| SKU             | Versione dei dati       | Risultato                     |
| --------------- | ----------------------- | ----------------------------- |
| `VASE-DEMO-01`  | `v2`                    | Bozza con GLB da 400.792 byte |
| `TABLE-DEMO-01` | `v3`                    | Bozza con GLB da 326.872 byte |
| `CHAIR-DEMO-01` | Dati `v3`, modello `v2` | In attesa di controllo        |

Questa esecuzione verifica come si uniscono i rami e come vengono controllati i file prima di spendere qualsiasi credito. [Importa il flusso di esempio](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-workflow.json) nella tua istanza e confronta la tua esecuzione con il [risultato registrato](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-result.json).

## Quali informazioni devono arrivare dal tuo catalogo?

Crea un record di ingresso con `sku`, `source_version`, `name`, `material`, `dimensions`, `image_url` e `locale`. Lascia vuoti i dati sconosciuti e aggiungi campi di approvazione separati per immagini, spesa per il 3D e pubblicazione. Un solo campo `approved` diventa troppo vago quando possono partire più azioni.

| Campo                | Valore d’esempio                  | Perché conta                                        |
| -------------------- | --------------------------------- | --------------------------------------------------- |
| `sku`                | `LAMP-CERAMIC-01`                 | Collega testo, immagini e modello                   |
| `source_version`     | `photo-v2`                        | Distingue una foto nuova da un nuovo tentativo      |
| `material`           | Ceramica confermata dal fornitore | Evita che un’ipotesi visiva diventi un’affermazione |
| `dimensions`         | Scheda del fornitore verificata   | Tiene le misure indipendenti da un modello generato |
| `publication_status` | `draft`                           | Separa la creazione dei file dalla messa online     |

Per il ramo del testo, chiedi al modello linguistico che hai scelto di restituire titolo, descrizione, punti elenco, testo alternativo e `missing_facts`. Digli di usare solo i campi forniti per le specifiche. Manda a controllo qualsiasi dato obbligatorio mancante invece di lasciarlo completare al modello.

### Cosa devono contenere il prompt e la risposta del testo?

Passa il record validato al nodo di generazione del testo che hai scelto, con l’istruzione qui sotto. Tieni la sua credenziale API separata da quella del servizio visivo. Se la risposta non si può interpretare o non corrisponde ai campi richiesti, mandala a un passaggio di modifica prima che arrivi allo shop.

> Scrivi una bozza di scheda prodotto nella lingua richiesta usando solo i dati forniti. Restituisci title, description, bullets, alt_text e missing_facts. Non dedurre dalla foto materiale, misure, compatibilità o certificazioni. Lascia fuori dal testo le specifiche mancanti ed elencale in missing_facts. Non pubblicare nulla.

| Campo di uscita | Tipo                    | Esempio dal record della lampada                      |
| --------------- | ----------------------- | ----------------------------------------------------- |
| `title`         | Testo                   | Lampada da scrivania in ceramica                      |
| `description`   | Testo                   | Lampada in ceramica per scrivania o tavolino.         |
| `bullets`       | Elenco di testi         | Corpo in ceramica, solo se confermato dal fornitore   |
| `alt_text`      | Testo                   | Vista frontale della lampada da scrivania in ceramica |
| `missing_facts` | Elenco di nomi di campo | `dimensions`, `bulb_compatibility` se mancano         |

Trattalo come uno schema da validare, non come la promessa che il modello lo rispetterà sempre. Con questo esempio, la compatibilità delle lampadine, sconosciuta, resta fuori dalla bozza. Pretendi tutti e cinque i campi, array per i due elenchi e uno SKU di origine invariato prima di unire il ramo del testo ai risultati visivi.

## Come generi immagini e 3D dallo stesso prodotto?

Per le chiamate API usa il nodo integrato [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) di n8n. Salva la chiave in una credenziale con intestazione `Authorization` e valore `Bearer YOUR_API_KEY`. Il segnaposto si sostituisce dentro la credenziale, mai in un export condiviso del flusso o in un record di prodotto.

1. Leggi `GET https://easyrender.ai/api/credits`. Prima dell’approvazione mostra il costo attuale del set di viste, il saldo del conto e il prodotto richiesto. La creazione del set di viste è a pagamento ed è separata dall’anteprima gratuita.
2. Dopo l’approvazione, chiama `POST /api/product-views` con un JSON che contiene `image_url`, `name` e un eventuale `prompt`. Salva subito l’`id` restituito come `view_set_id`.
3. Interroga `GET /api/product-views/{id}` con quell’identificativo salvato. Per partire vanno bene un’attesa di 15 secondi e una scadenza fissa. Rispetta le risposte sui limiti di frequenza. Fermati su `failed` e controlla le singole viste prima di accettare il set.
4. Scarica le immagini accettate da `GET /api/product-views/{id}/views/{view}`, usando ogni identificativo di vista restituito. Usa la stessa credenziale API e salva le risposte come file.
5. Chiama `POST /api/product-views/{id}/render` solo quando il set è pronto e accettato. Salva il suo `renderId`. Questa chiamata crea o riutilizza una bozza. Non avvia la generazione 3D a pagamento.
6. Leggi quel render e approva il costo residuo, calcolato come `max(0, renderCredits - credits)`. Invia `POST /api/renders/{id}/render` con l’intero approvato in `maxCredits`.
7. Interroga finché `status` è `ready` e `hasModel` è `true`, poi scarica `GET /api/renders/{id}/model?download=1` come file.

Questi percorsi e campi sono nello [schema dell’API pubblicata](https://easyrender.ai/api/openapi.json). L’attuale richiesta REST del set di viste non espone il campo `maxCredits` della generazione 3D. Fai rispettare l’autorizzazione nel flusso e usa una chiave dedicata con un tetto di crediti.

Per un primo test senza un set di viste a pagamento, parti dall’anteprima gratuita dell’API da immagine a 3D di Easy Render (pagina in inglese e spagnolo). Il flusso chiama `POST /api/renders`, si ferma per il controllo e tiene separata la generazione successiva. Scegli questa strada quando vuoi solo valutare un prodotto prima di pianificare l’intero pacchetto della scheda.

La guida [da immagine a 3D con n8n](/it/guide/immagine-in-3d-n8n) costruisce questa strada nodo per nodo, con interrogazioni limitate e nuovi tentativi sicuri. Se una persona deve invece descrivere il compito in chat, il server MCP di Easy Render offre la stessa anteprima e la stessa generazione come strumenti per agenti.

## Come tieni allineati il ramo del testo e quello visivo?

Porta lo stesso `sku` e la stessa `source_version` in entrambi i rami. Salva accanto `view_set_id`, `render_id` e la revisione del testo. Unisci per questi identificativi, non per posizione in un elenco: una richiesta di immagini lenta non deve attaccare il modello di una lampada alla descrizione del prodotto successivo.

| Stato del testo              | Stato visivo           | Azione successiva                                  |
| ---------------------------- | ---------------------- | -------------------------------------------------- |
| Pronto                       | Ancora in elaborazione | Salvare il testo e aspettare l’operazione in corso |
| Mancano dati del fornitore   | Pronto                 | Chiedere i dati e tenere i file                    |
| Approvato                    | Approvato              | Comporre una bozza nello shop                      |
| Approvato                    | Rifiutato              | Tenere il testo e rivedere solo la parte visiva    |
| Versione precedente dei dati | Versione attuale       | Controllare la discrepanza prima di unire          |

Non presentare le viste generate come foto aggiuntive della lampada vera. Tieni la fotografia originale a disposizione di chi controlla e scrivi didascalie adatte a ogni file. Per preparare la foto di partenza, segui la guida su [come creare un modello 3D da una foto](/it/guide/creare-un-modello-3d-da-foto).

## Come arrivano i file a Shopify o a un altro CMS?

Scarica il modello privato da n8n con autenticazione, poi carica il file attraverso il flusso media supportato dalla piattaforma. Tieni la credenziale Easy Render sulla richiesta di download e usa quella dello shop per il caricamento.

La [guida Shopify per i media](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) separa caricamento, elaborazione e associazione al prodotto. Segui quell’ordine per la versione API del tuo shop. Salva gli identificativi di file e prodotto restituiti e verifica che l’elaborazione sia finita prima di segnare il pacchetto come consegnato.

Parti da un prodotto in bozza o da una modifica non pubblicata. Controlla le immagini, il caricamento del modello e la variante nel tema reale. La guida ai [modelli 3D per l’e-commerce](/it/guide/modelli-3d-ecommerce) spiega come verificare che il file elaborato funzioni nel negozio.

## Cosa si rompe più spesso in questa automazione?

| Sintomo                                               | Causa probabile                                             | Soluzione                                                     |
| ----------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------- |
| Il testo inventa un materiale                         | L’analisi dell’immagine trattata come dato del fornitore    | Limitare le specifiche ai campi verificati                    |
| Il set di viste parte due volte                       | POST a pagamento ripetuto dopo una risposta persa           | Salvare l’esito come incerto e verificare prima di reinviare  |
| Modello sbagliato su un prodotto                      | Rami uniti per posizione nell’elenco                        | Unire per SKU e versione dei dati                             |
| Shopify non riesce a prendere il modello              | Endpoint privato passato come media pubblico                | Scaricare con autenticazione, poi caricare il file            |
| La generazione non parte mai                          | Bozza delle viste scambiata per una generazione finita      | Approvare e chiamare l’operazione di generazione separata     |
| L’interrogazione si ferma, l’operazione continua      | Scadenza del flusso scambiata per un errore dell’operazione | Salvare l’ID e riprendere i controlli più tardi               |
| Un’immagine vecchia sopravvive a una nuova esecuzione | Nessun tracciamento delle revisioni dei media               | Salvare l’ID del media di destinazione e la versione dei dati |

## Come capisci se conviene estendere il flusso?

Fai passare una lampada per tutti i rami e confronta la bozza finale con il suo record di ingresso. Annota il tempo di controllo, il numero di correzioni manuali e i crediti netti usati. Poi elabora un piccolo gruppo di prodotti diversi prima di lasciare che una pianificazione alimenti il flusso senza supervisione.

La nostra implementazione separa l’ID del set di viste, l’ID del render e la disponibilità del modello finale. Usali come tre punti di controllo e conta come risultato i pacchetti prodotto controllati e consegnati.

Per un metodo di produzione più ampio, usa la [guida su come creare un modello 3D](/it/guide/come-creare-un-modello-3d). Per cataloghi più grandi, salva gli ID delle operazioni e gli importi approvati per SKU, così un nuovo tentativo riprende un prodotto preciso senza ripetere la spesa. La coda completa è in [automatizzare un catalogo 3D con n8n](/it/guide/automatizzare-catalogo-prodotti-n8n).

## FAQ

### n8n può creare una scheda prodotto completa da una foto?

Può coordinare il lavoro, ma la foto non basta a verificare le specifiche del prodotto. Fornisci dati di catalogo affidabili, scegli i servizi per testo e immagini, controlla i loro risultati e crea una bozza nello shop. Tieni misure, materiali e approvazione della pubblicazione separati da ciò che un modello di immagini deduce sull’oggetto.

### Le immagini e il modello 3D sono gratuiti?

L’anteprima gratuita e il set di viste a pagamento sono due strade diverse. Un set di viste prodotto consuma crediti, e la generazione 3D successiva ha un proprio costo residuo; i prezzi aggiornati sono nella [pagina dei prezzi di Easy Render](/it/prezzi). Leggi il preventivo del conto prima di approvare ogni operazione e metti in conto anche i costi del modello linguistico e dell’hosting di n8n.

### Serve un nodo Easy Render nativo in n8n?

No, non ti serve un nodo Easy Render nativo in n8n. Il nodo HTTP Request usa le funzioni integrate e il contratto REST pubblicato. Parti dal nodo integrato, poi valuta un nodo Easy Render dedicato in base alle tue operazioni esatte e alla sua disponibilità nella tua installazione.

### Il flusso pubblica i prodotti in automatico?

Solo se aggiungi e autorizzi quel passaggio. Questa ricetta finisce con una bozza controllata nello shop e gli identificativi dei media salvati. Tenere separata la pubblicazione ti permette di controllare insieme variante, testo e file prima di toccare una scheda online, e di ripetere la consegna senza rigenerare la parte visiva.
