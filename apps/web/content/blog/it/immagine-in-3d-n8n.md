---

group: "n8n-image-to-3d-workflow"
topic: automation
title: "Da immagine a 3D in n8n: un workflow con l'API"
description: "Collega n8n a un'API da immagine a 3D: crea l'anteprima, salva l'ID del job, approva la generazione e scarica il GLB con polling limitato e retry sicuri."
date: 2026-11-26
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "n8n immagine in 3d"
cta: "Prova una foto di prodotto con l'anteprima gratuita, poi collega il risultato verificato al tuo workflow n8n."
---

Per integrare la generazione da immagine a 3D in n8n, crea un'anteprima con un nodo HTTP Request, salva l'ID del job e interroga sempre quello stesso job. Dopo la verifica, autorizza la generazione a pagamento e scarica il GLB finito. Tieni separati creazione, attesa, approvazione e consegna, così un timeout non riavvia il lavoro né spende crediti due volte.

![Illustrazione di un barattolo esagonale con coperchio a cupola, un lato in terracotta e il resto in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/n8n-image-to-3d-workflow/hero.webp "Illustrazione, non un risultato di Easy Render: un barattolo esagonale disegnato in parte in terracotta e in parte come modello di argilla e reticolo.")

> **Salva l'ID prima di aggiungere automazioni.** Se sai quale job appartiene alla foto, puoi riprenderlo. Se l'unica traccia è una cella di output vuota, una nuova esecuzione può creare lavoro inutile.

![Schema concettuale del workflow: creare l'anteprima, leggere lo stato con l'ID salvato, attendere in un ciclo con scadenza, verificare il risultato, autorizzare la generazione e scaricare il modello](/blog/figures/n8n-image-to-3d-workflow/polling-diagram-it.webp "Schema originale dell'architettura, non uno screenshot né un'esecuzione completata.")

## Quale metodo di collegamento scegliere?

Usa REST quando la sequenza è fissa. Usa un agente quando qualcuno deve interpretare una richiesta o scegliere tra più strumenti. Un nodo della community può accorciare la configurazione, ma non deve essere lui a decidere se puoi realizzare il workflow completo.

| Metodo                           | Quando conviene                                       | Cosa verificare prima di scegliere                          |
| -------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------- |
| HTTP Request integrato           | Sequenza esplicita con input e output visibili        | Credenziale, struttura del body e rami per stato            |
| Nodo della community             | Operazioni supportate con configurazione più semplice | Possibilità di installarlo e operazioni coperte             |
| Client MCP collegato a un agente | Richieste che richiedono la scelta di uno strumento   | Trasporto supportato, strumenti consentiti, limiti di spesa |

Questa guida usa il [nodo HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) e l'API REST di Easy Render, senza bisogno di un'integrazione nel marketplace. Nodi e impostazioni compaiono con i nomi dell'interfaccia inglese di n8n. Per una selezione conversazionale, collega un agente al server MCP di Easy Render, come spiega la guida al [client MCP in n8n](/it/guide/client-mcp-n8n).

## Cosa ti serve prima di aggiungere il primo nodo?

Scegli una foto nitida di un ventilatore da tavolo. L'API accetta JPEG, PNG o WebP fino a 4 MiB.

Per un'immagine pubblica in HTTPS usa `image_url`. Per un file privato, invialo a `POST /api/uploads` e associa l'`id` restituito a `upload_id` in `POST /api/renders`.

Crea una chiave API nella sezione Connessioni del tuo account. Un workflow di anteprima ha bisogno di `write` per creare e di `read` per controllare.

Aggiungi `spend` solo alla credenziale usata per un'operazione a pagamento già approvata. Salva la chiave in n8n come credenziale Header Auth: `Authorization` è il nome dell'header e `Bearer YOUR_API_KEY` il suo valore.

| Valore da salvare    | Esempio                | Da dove arriva                          |
| -------------------- | ---------------------- | --------------------------------------- |
| Record di origine    | `FAN-DESK-01`          | Il tuo catalogo                         |
| Revisione della foto | `front-v1`             | La tua gestione dei file sorgente       |
| Chiave di creazione  | `FAN-DESK-01-front-v1` | Chiave stabile per questo input preciso |
| `render_id`          | L'`id` restituito      | Risposta dell'anteprima                 |
| Tetto approvato      | Un intero approvato    | Preventivo attuale più la tua decisione |

Durante un retry, lo stesso URL della foto deve continuare a puntare agli stessi byte. Se la sorgente cambia, crea di proposito una nuova revisione. Prima di provare il collegamento, usa la guida per [creare un modello 3D da foto](/it/guide/creare-un-modello-3d-da-foto) per eliminare i problemi evitabili nell'input.

## Passo 1: come crei un'anteprima?

Aggiungi un Manual Trigger e un nodo Edit Fields per il tuo record di origine. Poi configura il primo HTTP Request come segue, associando al campo immagine l'URL accessibile della tua foto.

| Impostazione HTTP Request | Valore                                                 |
| ------------------------- | ------------------------------------------------------ |
| Method                    | `POST`                                                 |
| URL                       | `https://easyrender.ai/api/renders`                    |
| Authentication            | La tua credenziale Header Auth                         |
| Header                    | `Idempotency-Key` con la chiave di creazione salvata   |
| Body content type         | JSON                                                   |
| Campo del body            | `image_url` associato dal record di origine            |
| Campo del body            | `name` associato dal nome del prodotto                 |
| Campo del body            | `isPublic` impostato sul booleano `false`              |
| Response format           | JSON. Solo il body, per i percorsi dei campi qui sotto |

Salva l'`id` restituito prima di proseguire. Con header e stato della risposta disattivati, è l'`id` del body in output.

Se attivi l'opzione della risposta completa, adatta le associazioni a `body.id`. Non mescolare le due forme di risposta tra un nodo e l'altro.

La chiave di creazione va da 1 a 128 caratteri ASCII stampabili, senza spazi. Riusarla con lo stesso identico input recupera lo stesso render.

Un input diverso produce un conflitto. Questo contratto di idempotenza vale per la creazione dell'anteprima, non per ogni POST del servizio: tieni la chiave stabile dopo una risposta persa.

## Passo 2: come attendi senza ricominciare?

Aggiungi un [nodo Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/) con un intervallo di tempo, seguito da `GET https://easyrender.ai/api/renders/{saved_render_id}`. Un intervallo di 15 secondi e una scadenza del workflow di 20 minuti sono valori iniziali ragionevoli da provare, non tempi di generazione promessi. Registra la scadenza prima di entrare nel ciclo.

| Stato restituito                      | Ramo del workflow                                          |
| ------------------------------------- | ---------------------------------------------------------- |
| `drafting`                            | Attendi, poi GET sull'ID esistente                         |
| `preview_ready`                       | Ferma il ciclo dell'anteprima e chiedi la verifica         |
| `rendering`                           | Continua il polling limitato della generazione autorizzata |
| `ready` e `hasModel=true`             | Scarica il modello                                         |
| `failed`                              | Salva l'errore e ferma questo tentativo                    |
| Scadenza raggiunta o stato imprevisto | Salva ID e stato per la riconciliazione                    |

Interroga il singolo render, non solo l'endpoint dell'elenco. Il [contratto dell'API](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md) spiega che l'elenco non fa avanzare i job. Un URL che compare in una risposta, inoltre, non dimostra che il file corrispondente sia pronto.

## Passo 3: cosa deve approvare esattamente chi verifica?

Apri il visualizzatore del proprietario su `https://easyrender.ai/r/{saved_render_id}`. Controlla `hasSheet` prima di trattare un'immagine come tavola delle angolazioni: l'asset dell'anteprima può essere ancora la foto di origine. Se richiedi una tavola o una revisione a pagamento, autorizzala a parte e registra il suo costo nello stesso record di prodotto.

Ricarica il render e chiama `GET /api/credits`. Lega la decisione all'ID del render, alla revisione della sorgente e ai crediti consentiti. L'addebito residuo della generazione è `max(0, renderCredits - credits)`, non un prezzo fisso presunto copiato nel workflow.

Dopo l'approvazione, invia `POST https://easyrender.ai/api/renders/{saved_render_id}/render` con il campo JSON `maxCredits` impostato sull'intero autorizzato. Una scadenza o un'approvazione rifiutata devono portare a un ramo di arresto. Non collegare nessuna delle due condizioni all'azione a pagamento come proseguimento predefinito.

Il costo in crediti di ogni modello è indicato sulla [pagina prezzi di Easy Render](/it/prezzi), la stessa fonte da cui l'API calcola il preventivo.

## Cosa abbiamo verificato in n8n?

Abbiamo fatto passare sei risposte di esempio in un nodo Code di n8n 2.48.5. Nel caso dell'anteprima ha restituito una richiesta di verifica. Per un job scaduto o uno stato pronto senza modello, ha conservato l'elemento per la riconciliazione.

| Stato di esempio     | Decisione                     |
| -------------------- | ----------------------------- |
| Anteprima in corso   | Attendi sull'ID salvato       |
| Anteprima pronta     | Chiedi la verifica            |
| Scadenza superata    | Salva per la riconciliazione  |
| Pronto senza modello | Salva per la riconciliazione  |
| Pronto con modello   | Consenti il passo di download |
| Fallito              | Ferma il tentativo            |

Questa prova controlla l'instradamento con risposte di esempio prima di spendere qualsiasi credito. Poi esegui gli stessi rami dalla tua istanza n8n, con le tue credenziali e un budget di generazione approvato. Puoi [importare il test locale](/blog/figures/n8n-image-to-3d-workflow/polling-test-workflow.json) o [controllare i sei risultati](/blog/figures/n8n-image-to-3d-workflow/polling-test-result.json).

## Passo 4: come scarichi il GLB?

Dopo `ready` e `hasModel=true`, richiedi `/api/renders/{saved_render_id}/model?download=1` con la credenziale del proprietario. Scegli una risposta di tipo file e un campo di output come `model`. Invia quell'output binario al passo di archiviazione o di caricamento sul negozio che hai scelto.

La [scheda del formato di Khronos](https://www.khronos.org/gltf/) spiega perché GLB è adatto a consegnare un modello. Tieni distinte tre destinazioni: la pagina del visualizzatore del proprietario, l'endpoint di download autenticato e il file caricato sul negozio, che non sono link intercambiabili.

Gli URL dei modelli privati richiedono l'autenticazione. Per Shopify, dopo aver scaricato il file usa la sua [sequenza di caricamento ed elaborazione dei media](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media). Non mettere mai una chiave API in un URL per renderlo accessibile al negozio.

## Quali errori devi gestire in modo esplicito?

| Sintomo                      | Causa da verificare                          | Recupero                                                             |
| ---------------------------- | -------------------------------------------- | -------------------------------------------------------------------- |
| HTTP 401                     | Chiave errata, scaduta o revocata            | Correggi la credenziale. Conserva l'ID del job                       |
| HTTP 403                     | Scope mancante o tetto della chiave esaurito | Leggi il codice di errore e i limiti autorizzati della chiave        |
| HTTP 402                     | Crediti dell'account insufficienti           | Ferma la spesa e chiedi una decisione sul budget                     |
| HTTP 409 in creazione        | Chiave riusata con un input diverso          | Recupera la vecchia richiesta o crea di proposito una nuova versione |
| HTTP 429                     | Limite di frequenza o di concorrenza         | Leggi `Retry-After` e ritarda la richiesta successiva                |
| Timeout del POST a pagamento | Esito sconosciuto                            | Controlla il job salvato. Non ripetere l'azione alla cieca           |
| Il file contiene JSON        | Risposta di errore salvata come modello      | Controlla stato e content type prima di archiviare                   |

Per il ritmo delle richieste, [n8n documenta la gestione dei rate limit](https://docs.n8n.io/integrations/builtin/handle-rate-limits.md). Evita un Retry On Fail generico sui nodi a pagamento: letture sicure e modifiche dall'esito incerto richiedono percorsi di recupero diversi, anche quando entrambe mostrano un'esecuzione in rosso.

## Come provi il flusso prima di usare un catalogo?

Prova prima la lettura della credenziale e la creazione dell'anteprima con una sola foto. Verifica che il record contenga l'ID restituito e che una nuova esecuzione con la stessa chiave di creazione non crei un altro render. Fermati alla verifica finché non hai un budget esplicito per la generazione.

Poi controlla i rami con risposte di prova rappresentative: `drafting`, `preview_ready`, `ready`, `failed` e un errore di rate limit. Queste prove convalidano il tuo instradamento. Chiudi con un'esecuzione autenticata dalla foto al GLB scaricato, entro un budget approvato, prima che una pianificazione alimenti il workflow.

Questa guida non indica un tempo di completamento per la generazione. Imposta la scadenza del polling in base ai tempi che osservi sul tuo account e conserva l'ID salvato quando la scadenza passa.

Per scegliere il metodo di base, leggi [come creare un modello 3D](/it/guide/come-creare-un-modello-3d). Passa ai lotti, come in [automatizzare un catalogo 3D con n8n](/it/guide/automatizzare-catalogo-prodotti-n8n), solo dopo che un modello accettato ha raggiunto la sua destinazione; per testi e immagini delle schede c'è la guida alle [schede prodotto con n8n](/it/guide/schede-prodotto-n8n).

## FAQ

### Creare un render avvia anche il modello a pagamento?

No, creare un render non avvia il modello a pagamento. La creazione dell'anteprima restituisce un ID di render e fa partire la fase di anteprima. La generazione 3D a pagamento è un'azione separata, con una propria autorizzazione: salva l'ID, controlla il risultato disponibile e verifica il costo prima di procedere. Così puoi mettere in pausa il workflow senza perdere progressi.

### Posso usare una foto che non è pubblicata online?

Invia la foto all'endpoint di caricamento autenticato e passa l'`id` restituito come `upload_id` alla creazione dell'anteprima. Il riferimento al caricamento appartiene al suo proprietario e scade dopo un'ora. Crea l'anteprima entro quel tempo e salva il nuovo `id` del render per il polling e il recupero.

### n8n riceve subito il modello finito?

No. Creazione e generazione restituiscono le informazioni del job mentre l'elaborazione continua. Interroga l'ID del render salvato e pretendi sia uno stato pronto sia la disponibilità del modello prima di scaricare. Se il workflow arriva alla scadenza, conserva il job per controlli successivi invece di considerare la scadenza una prova che la generazione sia fallita.

### Posso automatizzare il download di USDZ con lo stesso endpoint?

L'endpoint del modello in questa procedura restituisce GLB. Il contratto REST non definisce un endpoint di conversione in USDZ, quindi aggiungere un'estensione all'URL non ne crea uno. Usa il flusso di esportazione supportato dal visualizzatore oppure un passo di conversione provato a parte quando la tua destinazione richiede proprio USDZ.
