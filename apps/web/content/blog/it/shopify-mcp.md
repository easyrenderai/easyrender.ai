---

group: "shopify-mcp"
topic: automation
title: "Shopify MCP: quale server ti serve e che cosa può fare"
description: "Confronta i server MCP ufficiali di Shopify, collega Claude o ChatGPT al negozio in sola lettura e vedi perché i modelli 3D si caricano ancora a mano."
date: 2026-12-31
updated: 2026-12-31
author: Jorge Rodríguez
authorType: person
keyword: "shopify mcp"
cta: "Scegli un prodotto che ha le foto ma non il modello 3D e controlla le sue nove viste prima di collegare qualsiasi cosa al tuo negozio."
---

Il server MCP di Shopify per gestire il tuo negozio è il connettore ufficiale, che installi da Claude, ChatGPT o un’altra app compatibile. Legge i dati del negozio e li modifica solo se approvi l’accesso in scrittura. Non accetta file 3D, quindi quelli li carichi tu.

![Illustrazione di un campanello da banco in ottone, la metà sinistra in ottone lucido su una base di legno scuro e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/shopify-mcp/hero.webp "Illustrazione, non un risultato di Easy Render: un campanello da banco disegnato per metà in ottone lucido e per metà come semplice reticolo.")

## Quale server MCP di Shopify ti serve?

MCP è lo standard che permette a un assistente IA di usare gli strumenti di un altro servizio. Shopify gestisce diversi server basati su questo standard, e tutti vengono chiamati «l’MCP di Shopify». Scegli in base a quello che vuoi fare.

| Che cosa vuoi fare                                             | Che cosa usare                                                                                                                                     | Può modificare il negozio?                                                                                          |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Fare domande sul negozio o modificarlo da una chat             | Il [connettore di Shopify](https://help.shopify.com/it/manual/ai-powered-tools/connecting-ai-tools) per Claude, ChatGPT, Gemini e altri assistenti | Sì, dopo che hai approvato l’accesso in scrittura                                                                   |
| Creare un tema o un’app con uno strumento IA per programmare | Dev MCP, incluso nello [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit)                                                               | Il Dev MCP no: consulta la documentazione e controlla il codice. Il toolkit completo sì, attraverso la Shopify CLI |
| Far cercare prodotti a un agente IA per lo shopping in un solo negozio      | L’[endpoint UCP del negozio](https://shopify.dev/docs/apps/build/storefront-mcp), `/api/ucp/mcp`                                                   | No, copre catalogo, carrello e checkout                                                                             |
| Far cercare prodotti a un agente IA per lo shopping in molti negozi         | [Shop MCP](https://shopify.dev/docs/agents/shop-mcp), all’indirizzo `https://mcp.shop.com/`                                                        | No                                                                                                                  |
| Mostrare ordini e resi ai clienti che hanno fatto l’accesso    | [Customer Accounts MCP](https://shopify.dev/docs/apps/build/customer-accounts-mcp)                                                                 | No, gestisce solo le richieste di quel cliente                                                                      |
| Gestire tu il server e le sue credenziali                      | Un progetto della community come [GeLi2001/shopify-mcp](https://github.com/GeLi2001/shopify-mcp)                                                   | Sì, compresi rimborsi ed eliminazioni                                                                               |

**Se il negozio è tuo, ti serve la prima riga.** Per una domanda ogni tanto c’è già [Sidekick](https://help.shopify.com/it/manual/ai-powered-tools/sidekick) nel pannello di controllo, senza niente da collegare. Il connettore diventa utile quando nella stessa conversazione ti servono Shopify e un altro servizio.

Due indirizzi che trovi nelle guide meno recenti creano confusione. Shopify ha [tolto gli strumenti per catalogo e carrello](https://shopify.dev/docs/apps/build/storefront-mcp) da `/api/mcp`, e `mcp.shopify.com`, usato come connessione diretta, [serve solo a creare e configurare un negozio nuovo](https://shopify.dev/docs/api/shopify-mcp). Se il negozio ce l’hai già, installa il connettore dalla scheda di Shopify nel tuo assistente.

## Che cosa può fare il connettore Shopify nel tuo pannello di controllo?

Cerca prodotti, li crea, li aggiorna e ne imposta lo stato, gestisce scorte, collezioni e sconti, consulta ordini e clienti. Quando manca uno strumento dedicato può usare l’Admin API, l’interfaccia di programmazione di Shopify per i dati del negozio. Risponde anche a domande sulle analisi del negozio e può modificare i temi, ma non eliminarli.

La [pagina di Shopify sul connettore per Claude](https://help.shopify.com/it/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude) elenca anche quello che non fa, nemmeno con l’accesso in scrittura:

- **Denaro:** rimborsi, annullamento degli ordini, acquisizione dei pagamenti e buoni regalo.
- **Account:** piano, pagamenti, imposte e domini.
- **File:** tutto ciò che supera i 20 MB, e qualsiasi video o modello 3D.
- **Lotti grandi:** modifica gli articoli uno alla volta, quindi un lavoro lungo può fermarsi a metà.

Il 26 dicembre 2026 abbiamo chiesto al server indicato per il [connettore Shopify di Claude](https://claude.com/it/marketplace/plugins/shopify) quali strumenti offre, senza effettuare l’accesso. Ne ha dichiarati 21. Quello che applica le modifiche con l’Admin API, `graphql_mutation`, è contrassegnato come distruttivo, mentre `upload_file` restituisce un link a **Contenuto > File** invece di accettare il file.

Shopify MCP è ancora in [accesso anticipato](https://shopify.dev/docs/api/shopify-mcp), e Shopify avverte che i nomi degli strumenti possono cambiare. Lo stesso giorno la scheda di Claude ne mostrava 25, quindi leggi l’elenco nella tua app prima di scrivere istruzioni basate su un nome.

## Come colleghi Claude o ChatGPT a Shopify in sola lettura?

Parti dalla sola lettura. Basta per tutto il percorso 3D che trovi più avanti, perché l’unica modifica al negozio la fai tu a mano.

1. **Installa dall’assistente.** Il connettore non è nello Shopify App Store. Da un browser desktop apri la scheda di Shopify in Claude, o la [pagina di installazione del plugin Shopify per ChatGPT](https://help.shopify.com/it/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt), e collega il tuo negozio.
2. **Limita l’utente, se il tuo piano prevede account staff.** Uno strumento collegato [può fare solo ciò che può fare quell’utente](https://help.shopify.com/it/manual/ai-powered-tools/connecting-ai-tools/authorizing-access). Dal piano Grow in su, usa un utente che può installare app e vedere i prodotti, ma non ordini e clienti. [Il piano Basic non include account staff](https://help.shopify.com/it/manual/your-account/users/users-plan-requirements), quindi lì ti colleghi come proprietario.
3. **Approva la lettura, rifiuta la scrittura.** Shopify mostra l’accesso richiesto dallo strumento. Se comprende già la scrittura, un utente che non può modificare i prodotti mantiene il connettore in sola lettura. Con Basic rifiuta la richiesta, oppure in Claude imposta su **Chiedi sempre** gli strumenti che modificano i dati. Per ridurre l’accesso in seguito devi disinstallare il connettore e installarlo di nuovo.
4. **Tieni un solo negozio per conversazione.** Dopo aver cambiato negozio apri una chat nuova, perché quella vecchia può continuare a usare la connessione precedente.
5. **Aggiungi lo strumento 3D come secondo connettore.** In Claude, [aggiungi un connettore personalizzato](https://support.claude.com/it/articles/11176164-usa-i-connettori-per-estendere-le-capacita-di-claude) con l’indirizzo `https://easyrender.ai/api/mcp` e accedi con un account gratuito, senza carta. La pagina MCP di Easy Render, in inglese, spiega la configurazione per Codex, Cursor e VS Code.
6. **Fai chiedere conferma a ogni strumento a pagamento.** In Claude, apri la scheda **Autorizzazioni** del connettore e imposta su **Chiedi sempre** ogni strumento che spende crediti: `render_3d`, ma anche quelli che avviano o ridisegnano una tavola delle angolazioni, aumentano la risoluzione, oppure creano le viste del prodotto, le rifiniscono o ne ricavano un modello. Le [istruzioni di Claude](https://support.claude.com/it/articles/13345190-iniziare-con-claude-cowork) precisano che l’opzione non è ancora arrivata su tutti gli account e che nei piani Team ed Enterprise prevalgono le impostazioni dell’organizzazione.

Quello che l’assistente legge esce da Shopify e ricade sotto i termini del fornitore di IA. È un motivo in più per lasciare fuori i dati dei clienti.

## Un agente può aggiungere un modello 3D a un prodotto Shopify?

Può fare quasi tutto, tranne il caricamento. L’agente trova i prodotti, richiede l’anteprima e crea il modello che approvi. Il file sul prodotto lo metti tu, con un solo passaggio nel pannello di controllo.

![Schema di chi fa ogni passaggio per aggiungere un modello 3D a un prodotto Shopify, in tre colonne: l’agente, tu e il pannello di controllo Shopify](diagram:shopify-mcp-steps "Schema: l’agente si limita a leggere il negozio. Tutte le modifiche nel pannello di controllo Shopify le fai tu.")

Per la prima prova usa un solo prodotto, meglio se con una foto chiara e una forma semplice, come un tavolino.

### 1. Trova i prodotti senza modello

Incolla questa richiesta in una chat con entrambi i connettori attivi:

> Elenca i miei prodotti attivi che non hanno contenuti multimediali di tipo MODEL_3D. Scorri tutte le pagine dei risultati. Per ciascuno dammi il titolo, l’ID del prodotto e un link pubblico alla prima foto, larga al massimo 1600 pixel. Non modificare nulla.

La larghezza conta. Shopify accetta foto fino a 20 MB, mentre da un link Easy Render accetta foto fino a 4 MiB, e il [campo immagine di Shopify](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image) può restituire una copia più piccola.

### 2. Richiedi l’anteprima gratuita e decidi

> Crea una sola anteprima privata dalla foto del tavolino in rovere. Come chiave di idempotenza usa l’ID del prodotto seguito da «-v1». Avvisami quando la tavola delle angolazioni è pronta, poi fermati. Non creare ancora il modello 3D.

L’agente chiama `create_render`, poi controlla `get_render` ogni 5-15 secondi finché `hasSheet` è true. La chiave serve se la chat si interrompe: con la stessa foto, lo stesso nome e la stessa nota, la stessa chiave restituisce la stessa anteprima invece di avviarne un’altra.

Ora apri il render nella tua Libreria su easyrender.ai, con lo stesso account, e confronta le nove viste con il pezzo vero. Conta le gambe, guarda il retro, confronta la finitura. Se una vista è sbagliata fermati qui, perché non hai ancora speso nulla.

### 3. Crea il modello e controllalo

> Crea il modello 3D da quel render, in qualità standard. Il mio tetto è di {{renderCredits}} crediti. Se costa di più, fermati e dimmelo.

L’agente invia il tuo tetto come `max_credits` in `render_3d`. Se il prezzo lo supera, il server risponde `budget_exceeded` e la creazione non parte. Quanto costa un modello lo trovi nei [prezzi di Easy Render](/it/prezzi), mentre la guida all’[agente IA in n8n per modelli 3D](/it/guide/client-mcp-n8n) mostra come imporre la stessa approvazione in un workflow automatico.

Apri il modello finito nella Libreria, giralo per controllare il retro e la parte di sotto, poi aggiungi larghezza, profondità o altezza nella scheda **Dimensioni**. Da quel momento il GLB e la realtà aumentata usano quelle misure. Scarica il GLB per ultimo e dagli il nome dello SKU, per esempio `ST45-OAK.glb`.

### 4. Caricalo su una copia in bozza

La prima volta fai una prova su una copia, così vedi come il tuo tema mostra il 3D prima che lo veda un cliente.

1. Apri il prodotto, scegli **Altre azioni > Duplica prodotto** e [imposta lo stato su Bozza](https://help.shopify.com/it/manual/products/add-update-products).
2. Nella sezione **Contenuti multimediali** della copia, clicca sull’icona per aggiungere file (è accanto alle foto), scegli **Carica nuovo** e seleziona il GLB. I [passaggi di Shopify per aggiungere contenuti multimediali](https://help.shopify.com/it/manual/products/product-media/add-media) valgono anche per i modelli 3D.
3. Lascia una foto al primo posto. Il primo elemento è quello che compare nelle collezioni, nel carrello e al checkout.
4. Salva.

Un file non ha uno stato di bozza. In bozza ci va il prodotto, quindi un modello aggiunto a un prodotto attivo può comparire nel negozio appena Shopify lo ha elaborato. Non mettere mai in bozza per una prova un prodotto che stai vendendo, perché [una bozza non è disponibile per i clienti](https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus).

![Schema che confronta un prodotto Shopify in bozza e uno attivo con le stesse foto e lo stesso modello 3D: della bozza i clienti non vedono nulla, mentre nel prodotto attivo il modello può comparire appena Shopify lo ha elaborato](diagram:shopify-draft-vs-active "Schema: lo stato è del prodotto. Un file segue il prodotto a cui è associato.")

### 5. Fai ricontrollare il risultato, poi pubblica

> Ricontrolla la copia in bozza. Dimmi il suo stato e, per ogni contenuto multimediale, il tipo e lo stato di elaborazione. Non modificare nulla.

Il risultato giusto è un prodotto in `DRAFT`, con le stesse foto di prima e un elemento `MODEL_3D` in `READY`. Poi guarda l’anteprima della copia al computer e sullo smartphone. Se il modello non compare, controlla [se il tuo tema mostra i modelli 3D](/it/guide/modelli-3d-shopify).

Per finire, apri il prodotto originale, clicca sull’icona per aggiungere file nei suoi contenuti multimediali, scegli **Seleziona esistente** e indica lo stesso file. Controlla che al primo posto ci sia ancora una foto, salva e archivia la copia. Dal prodotto successivo puoi saltare la copia e caricare direttamente sull’originale.

## Quando conviene che sia l’agente ad associare i file?

Quando hai decine di modelli. Vai in **Contenuto > File**, dove puoi [caricare fino a 200 file alla volta](https://help.shopify.com/it/manual/shopify-admin/productivity-tools/file-uploads), e chiedi all’agente di abbinare ogni nome di file al suo SKU. La stessa pagina indica il limite: con il piano Basic un negozio può contenere in tutto 250 tra video e modelli 3D.

Per farlo il connettore ha bisogno dell’accesso in scrittura, che puoi aggiungere in seguito senza reinstallarlo, e di un utente che possa modificare prodotti e file. La [documentazione di Shopify su fileUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate) descrive la modifica: l’ID del file, più l’ID del prodotto in `referencesToAdd`. Quando il file è `READY`, il modello viene aggiunto e le foto restano al loro posto.

La guida che il server di Shopify fornisce agli agenti dà la stessa indicazione. Dice anche di non aggiungere mai tramite URL un file già caricato, perché se ne crea una seconda copia.

Prova con un solo prodotto in bozza e fai ricontrollare il risultato prima di approvare il resto. Procedi a gruppi di dieci e fai tenere all’agente una tabella con SKU, file ed esito, così sai da dove riprendere.

| Il tuo caso                                | Soluzione migliore                                                  | Perché                                                      |
| ------------------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------- |
| Uno o due prodotti                         | A mano nel pannello di controllo, senza connettore                 | Collegarlo richiede più tempo del caricamento               |
| Pochi prodotti, ma non sai quali           | Connettore in sola lettura e caricamento a mano                    | L’agente trova quelli senza modello e non può toccare il negozio |
| Decine di file GLB già pronti              | Caricamento in blocco in File, poi l’agente con accesso in scrittura | Ti evita i clic prodotto per prodotto                       |
| Centinaia, da rifare a ogni stagione       | Uno sviluppatore con l’Admin API                                   | Uno script può riprovare, tenere un registro e saltare quello che è già fatto |

## Come caricano il GLB gli sviluppatori con l’Admin API?

I passaggi seguono la versione 2026-10 dell’Admin API. La [guida di Shopify ai contenuti multimediali](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) richiede gli ambiti `read_products`, `write_products` e `write_files`.

| Passaggio                  | Chiamata                         | Campi che contano                                                                                                             |
| -------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 1. Riserva lo spazio       | `stagedUploadsCreate`            | `resource: MODEL_3D`, `httpMethod: POST`, `filename`, `mimeType: "model/gltf-binary"`, `fileSize` in byte, come stringa      |
| 2. Invia il file           | `POST` multipart verso l’`url`   | Ogni coppia ricevuta in `parameters`, come campo del form, poi `file` per ultimo                                           |
| 3. Aggiungilo al prodotto  | `productUpdate`                  | `product: { id }` e `media: [{ originalSource, mediaContentType: MODEL_3D, alt }]`                                            |
| 4. Verifica                | Query sul campo `media` del prodotto | `mediaContentType` e `status`, finché non risulta `READY`                                                                 |

Nel passaggio 3, `originalSource` è il `resourceUrl` ricevuto nel passaggio 1. Leggi `userErrors` dopo ogni mutation, e `mediaErrors` se lo stato diventa `FAILED`.

Nel codice nuovo evita due chiamate. `productCreateMedia` è [deprecata](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia), e `productSet` considera `files` come l’elenco completo, quindi se invii solo il GLB toglie le foto dal prodotto.

Per uno script sul tuo computer, la Shopify CLI esegue le stesse chiamate con `shopify store auth` e `shopify store execute`. Le [mutation restano disattivate](https://shopify.dev/docs/api/shopify-cli/store/store-execute) finché non aggiungi `--allow-mutations`, così uno script sbagliato non può modificare il negozio per errore.

## Che cosa può andare storto, e come lo risolvi?

| Sintomo                                                | Causa                                                                                                                                   | Soluzione                                                                             |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| L’assistente conosce GraphQL ma non vede i prodotti    | Hai installato il Dev MCP                                                                                                               | Installa il connettore del negozio                                                    |
| Su `/api/mcp` non ci sono gli strumenti per il catalogo | La guida che hai seguito è precedente alla rimozione                                                                                   | Il connettore per gestire il negozio, `/api/ucp/mcp` per un agente IA per lo shopping   |
| La chat non accetta il `.glb`                          | Il connettore non accetta file 3D                                                                                                       | Caricalo nella sezione **Contenuti multimediali** del prodotto                        |
| `create_render` rifiuta la foto                        | Il file supera i 4 MiB, o il link richiede l’accesso                                                                                    | Chiedi il link pubblico alla foto, larga 1600 pixel                                   |
| `preview_limit`                                        | Hai finito le anteprime gratuite di oggi                                                                                             | Controlla quelle che hai e continua domani                                            |
| `budget_exceeded`                                      | Il modello costa più del tuo tetto                                                                                                  | Controlla il prezzo, poi approva tu un nuovo tetto                                    |
| Le foto sono sparite dal prodotto                      | Uno script ha inviato `productSet` con il solo file nuovo                                                                               | Rimettile con **Seleziona esistente**, poi passa lo script a `productUpdate`          |
| In File ci sono due copie del modello                  | Il file è stato caricato di nuovo, o aggiunto tramite URL                                                                               | Usa **Seleziona esistente**, o `fileUpdate` con l’ID del file che hai già             |
| Il modello è `READY` ma i clienti non lo vedono        | Il tema non mostra il 3D, o il prodotto non è pubblicato nel negozio online                                                             | Prova il tema sulla copia in bozza, poi controlla i canali di vendita del prodotto    |
| Una variante non accetta il modello                    | [Le varianti accettano solo immagini](https://help.shopify.com/it/manual/products/product-media/add-media)                              | Aggiungilo al prodotto e indica la finitura nel testo alternativo                     |

Il peso del file crea di rado problemi in questo percorso. Shopify accetta file GLB e USDZ [fino a 500 MB e ottimizza quelli oltre i 15 MB](https://help.shopify.com/it/manual/products/product-media/product-media-types). Tre modelli della nostra galleria pesano 0,3 MB (un vaso in argilla), 0,7 MB (una poltroncina girevole) e 4 MB (un tavolo), quindi Shopify ne lascerebbe intatti geometria e materiali.

## Come capisci se ha funzionato?

Controlla tre cose dopo ogni sessione:

1. **Copertura.** Chiedi quanti prodotti attivi sono senza modello 3D prima di iniziare e dopo aver finito. La differenza deve corrispondere ai modelli che hai aggiunto.
2. **Effetti collaterali.** Se il connettore aveva l’accesso in scrittura, chiedi quali prodotti sono cambiati oggi e confrontali con il tuo elenco.
3. **Spesa.** Chiedi il saldo di Easy Render con `get_credits`. Deve essere sceso esattamente del costo dei modelli che hai approvato.

Se ti mancano proprio i modelli, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) mette a confronto i metodi. Per un file da ritoccare prima del caricamento, [Blender MCP con Claude](/it/guide/blender-mcp-claude) collega lo stesso assistente a Blender.

## Domande frequenti

### Esiste un server MCP ufficiale di Shopify?

Sì, più di uno. Per gestire il tuo negozio installa il connettore di Shopify, che funziona da Claude, ChatGPT, Gemini, Copilot, Perplexity e altri assistenti. Il Dev MCP aiuta chi programma con documentazione e controllo del codice, mentre Shop MCP e l’endpoint UCP di ogni negozio servono agli agenti usati da chi compra.

### Il connettore MCP di Shopify è gratis?

Shopify non applica costi aggiuntivi per il connettore, secondo le sue pagine di assistenza per Claude e ChatGPT. Restano da pagare il piano Shopify e l’assistente, se usi un abbonamento. Un secondo servizio nella stessa chat, per esempio uno strumento 3D, ha i suoi prezzi, quindi controllali prima di approvare la creazione di un modello.

### Che fine ha fatto lo Storefront MCP?

Shopify ha tolto dall’indirizzo `/api/mcp` gli strumenti per catalogo e carrello. Ora gli agenti IA per lo shopping usano Shop MCP o l’endpoint `/api/ucp/mcp` del negozio, che segue lo Universal Commerce Protocol. Nessuno dei due modifica i prodotti, quindi per gestire il tuo negozio installa il connettore Shopify nel tuo assistente.

### Claude può pubblicare o eliminare prodotti nel mio negozio?

Con l’accesso in scrittura può creare prodotti e impostarli come attivi, in bozza o archiviati. L’elenco delle azioni bloccate da Shopify non parla dell’eliminazione di prodotti, quindi considerala possibile. Per evitare entrambe le cose approva la sola lettura, oppure imposta la richiesta di conferma per gli strumenti che modificano i dati e leggi ogni richiesta prima di consentirla.

### Posso caricare un file GLB con il connettore Shopify?

No, le pagine di assistenza di Shopify sul connettore per Claude e sul plugin per ChatGPT dicono che video e modelli 3D non sono supportati. Carica il GLB nella sezione Contenuti multimediali del prodotto, o nella pagina File se ne hai molti. Da lì l’agente può leggerne lo stato di elaborazione e, con l’accesso in scrittura, associarlo al prodotto.
