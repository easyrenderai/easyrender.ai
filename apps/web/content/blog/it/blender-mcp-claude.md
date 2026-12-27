---

group: "blender-mcp-product-workflow"
topic: automation
title: "Blender MCP: ambienta un modello di prodotto con Claude"
description: "Usa Blender MCP con Claude per inserire un modello di prodotto in una copia della scena, inquadrarlo, illuminarlo e renderizzarlo senza toccare la mesh."
date: 2026-12-13
updated: 2026-12-13
author: Jorge Rodríguez
authorType: person
keyword: "blender mcp"
cta: "Crea prima il modello del prodotto: carica una foto e controlla l’anteprima gratuita delle angolazioni prima di aprire Blender."
---

Blender MCP collega Claude a una sessione di Blender aperta, così può leggere la scena ed eseguire le modifiche che chiedi. Per un prodotto crea e approva prima il modello 3D, salva il GLB in locale, poi chiedi a Claude di importarlo in una copia della scena, posizionarlo, aggiungere camera e luce e fare un render da controllare.

![Illustrazione di un faretto da scrivania su una base rotonda, la metà verniciata grigio ardesia accanto a una metà in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/blender-mcp-product-workflow/hero.webp "Illustrazione, non un risultato di Easy Render: un faretto da scrivania disegnato per metà nella sua vernice e per metà come il modello in argilla e reticolo intorno a cui si costruisce una scena.")

## Che cos’è Blender MCP, e quale connettore conviene usare?

MCP, il Model Context Protocol, è il modo in cui Claude richiama gli strumenti di un altro programma. Un connettore per Blender ha due parti: un add-on che gira dentro Blender e un server con cui parla Claude. Claude vede un elenco di strumenti, e ogni modifica che fa passa da uno di questi.

A dicembre 2026 conviene conoscere due connettori. Blender Lab ne pubblica uno nella [directory dei connettori di Claude](https://claude.com/connectors/blender), presente da aprile 2026 con il badge di verifica di Anthropic, che richiede il suo add-on. Il progetto della community [MCP for Blender](https://github.com/ahujasid/blender-mcp) è open source, e il README dice che non è della Blender Foundation né affiliato a essa.

| Domanda              | Connettore di Blender Lab                                   | MCP for Blender della community                              |
| -------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| Chi lo pubblica      | Blender Lab                                                 | Uno sviluppatore indipendente                                |
| Come lo aggiungi     | Lo aggiungi a Claude dalla directory, poi installi l’add-on | `uvx mcp-for-blender`, poi attivi il suo add-on in Blender   |
| Lettura della scena  | `get_objects_summary`, `get_object_detail_summary`          | `get_scene_info`                                             |
| Modifica della scena | `execute_blender_code` (Python nella sessione aperta)       | `execute_blender_code`                                       |
| Vedere il risultato  | Screenshot di finestre e aree, `render_viewport_to_path`    | `look`, per viewport, camera e render                        |
| Servizi extra        | Ricerca nell’API Python e nel manuale inclusi               | Librerie di asset e generazione 3D tramite fornitori esterni |

I nomi degli strumenti di Blender Lab vengono dal suo [elenco pubblicato](https://projects.blender.org/lab/blender_mcp/raw/branch/main/readme_tools.rst), che comprende anche strumenti in background che aprono un file `.blend` senza interfaccia. Per ambientare un prodotto basta il connettore ufficiale: il modello lo porti tu, e a Claude serve solo leggere, eseguire Python e guardare.

Con Shopify succede qualcosa di simile: più server condividono lo stesso nome. Se il modello deve finire nel tuo negozio, il [confronto tra i server MCP di Shopify](/it/guide/shopify-mcp) ti dice quale scegliere e come aggiungere il GLB al prodotto.

## Da dove arriva il modello del prodotto?

Il connettore di scena sistema un modello; non decide che aspetto ha il tuo prodotto. Crea prima quel modello dalla foto del prodotto e approvalo prima di coinvolgere Blender. Tenere separati i due lavori vuol dire che una richiesta sulla scena non può mai cambiare il prodotto di nascosto.

Con Easy Render la foto diventa un’anteprima privata con una tavola delle angolazioni, gratuita con un account gratuito, senza carta. Controlli le viste, approvi la costruzione a pagamento e scarichi un GLB. Gli stessi passaggi sono strumenti del server MCP di Easy Render, quindi Claude può eseguirli nella stessa conversazione che poi guida Blender.

| Passaggio                       | Strumento MCP di Easy Render                  | Che cosa controlli                               |
| ------------------------------- | --------------------------------------------- | ------------------------------------------------ |
| Anteprima dalla foto            | `create_render` con `image_url` o `upload_id` | Torna l’ID del render, che resta privato         |
| Attesa delle viste              | `get_render`, ogni 5-15 secondi               | `hasSheet` è true, poi guarda la tavola          |
| Costruzione dopo l’approvazione | `render_3d` con `max_credits`                 | Il tetto corrisponde a ciò che hai approvato     |
| Un file per Blender             | `get_render` con `export_format: "blend"`     | Un link firmato che funziona per circa 10 minuti |

Una costruzione standard costa {{renderCredits}} crediti, e `get_credits` restituisce il preventivo aggiornato prima che tu approvi qualcosa. `get_render` esporta anche OBJ o FBX se la tua pipeline li richiede. In Claude Code, `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp` aggiunge il server e `/mcp` ti fa accedere, secondo [la guida MCP di Claude Code](https://code.claude.com/docs/en/mcp).

![Chi fa che cosa: il modello del prodotto nasce da una foto e arriva come file, tu apri una copia della scena, e Claude con un connettore Blender elenca gli oggetti, posiziona, inquadra, illumina e renderizza](diagram:blender-mcp-handoff "Schema, non uno screenshot: il modello viene creato e approvato prima, poi Claude modifica solo la scena che lo circonda.")

Per uno scaffale o una scatola semplice con misure note, Claude può anche scrivere lo script che costruisce il modello. [Creare modelli 3D con Claude o ChatGPT](/it/guide/chatgpt-modelli-3d) contiene un prompt da copiare e le misure che abbiamo verificato sul risultato.

## Come prepari una prima prova sicura?

`execute_blender_code` esegue qualsiasi codice Python scritto da Claude dentro la tua sessione, con i permessi dei tuoi file. Il README della community dice di salvare il lavoro prima di usarlo, e avverte che il suo socket non ha autenticazione, quindi chiunque raggiunga la porta può eseguire codice in Blender. Tratta ogni connettore allo stesso modo finché non lo conosci. Menu e pannelli di Blender sono indicati con i nomi dell’interfaccia inglese.

1. **Lavora su una copia.** Duplica il file di scena come `scene-test-01.blend` e chiudi il master. Attiva **Save Versions** nelle Preferences, così ogni salvataggio tiene un backup.
2. **Metti il modello in una cartella semplice.** Scarica il GLB con il browser o con un tuo script in una cartella come `~/products/TABLE-OAK-01/`. A Claude serve così solo un percorso di file, mai la tua chiave API.
3. **Avvia il connettore ed elenca la scena.** Chiedi a Claude di elencare ogni oggetto prima di cambiare qualcosa. Se l’elenco non corrisponde a ciò che vedi nell’Outliner, fermati lì.
4. **Tieni un connettore per sessione.** Il progetto della community avverte di eseguire una sola istanza del suo server. Mescolare due connettori Blender nella stessa chat rende difficile sapere quale add-on ha ricevuto una chiamata.

Sul connettore della community, impostare `BLENDER_MCP_SAFE_MODE=1` gli fa controllare gli script prima di eseguirli e blocca l’accesso a file, rete e processi. Disattivalo solo per un passaggio che ne ha bisogno, come un’importazione da una cartella.

## Che cosa succede quando il GLB arriva in Blender?

Abbiamo importato un modello pubblico di Easy Render, un tavolo da pranzo in rovere, in Blender 5.2.3 LTS con **File → Import → glTF 2.0**. È arrivato come un empty chiamato `world` che contiene una mesh chiamata `geometry_0`, con 11.890 triangoli, un materiale e una texture da 2048 × 2048.

glTF definisce +Y come alto, come stabilisce la [specifica glTF 2.0 di Khronos](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units), mentre Blender lavora con la Z in alto. L’importatore ha gestito la conversione: il tavolo era dritto, senza rotazioni da correggere.

Prima di tutto rinomina la mesh. Per un assistente "il prodotto" è ambiguo appena nella scena ci sono un pavimento, una camera e delle luci, quindi dai alla mesh il suo SKU, qui `TABLE-OAK-01`, e usa quel nome in ogni istruzione.

## Che cosa devono dire le prime istruzioni?

Dai a Claude un’operazione per messaggio e chiedigli di riferire che cosa ha cambiato. Queste sono le istruzioni dietro il render qui sotto, ciascuna eseguita come Python nella sessione aperta, come fa `execute_blender_code`.

1. "Importa `~/products/TABLE-OAK-01/table.glb` e rinomina la mesh in `TABLE-OAK-01`. Non applicarla, non scalarla e non modificarla."
2. "Aggiungi un grande piano come pavimento al punto più basso del prodotto, con un materiale grigio opaco, roughness 0,6."
3. "Aggiungi un empty al centro del prodotto, a metà altezza. Aggiungi una camera ruotata di 35 gradi rispetto al fronte, leggermente dall’alto, con un obiettivo da 50 mm e un vincolo Track To sull’empty."
4. "Aggiungi una luce ad area in alto davanti a sinistra come luce principale e una più debole e più grande a destra come riempimento, entrambe puntate sull’empty."
5. "Renderizza con Cycles a 1280 × 720, 96 campioni, denoising attivo, view transform Standard, in `~/products/TABLE-OAK-01/still-01.png`."

![Render di Blender del modello di un tavolo da pranzo in rovere su un pavimento grigio, visto di tre quarti dall’alto, illuminato da davanti a sinistra](/blog/figures/blender-mcp-product-workflow/table-staged-render.webp "GLB reale di Easy Render di un tavolo in rovere, renderizzato in Blender 5.2.3 LTS con Cycles. Pavimento, luci e camera sono stati aggiunti da uno script Python; mesh e texture sono come consegnate.")

Dopo ogni passaggio guarda prima di continuare. Chiedi uno screenshot della viewport, o leggi tu l’Outliner, e confronta l’elenco degli oggetti con ciò che ti aspettavi. Un passaggio che aggiunge tre oggetti quando ne hai chiesto uno è un motivo per annullare, non per andare avanti.

La luce e i 96 campioni sono un punto di partenza. Per sceglierli tu, [fai il rendering del prodotto a mano in Blender](/it/guide/rendering-prodotto) con una sola luce e controlla l’ombra al 100%.

## Che cosa Claude non deve mai cambiare?

Il file del prodotto è il risultato approvato, quindi il lavoro sulla scena non deve toccarlo. Metti la regola nel primo messaggio e verificala alla fine con i valori che hai annotato all’importazione.

| Controllo           | Come leggerlo                                     | Che cosa deve mostrare                   |
| ------------------- | ------------------------------------------------- | ---------------------------------------- |
| Numero di triangoli | Overlay Statistics, o chiedi a Claude di contarli | Lo stesso dell’importazione (qui 11.890) |
| Materiali           | Material Properties della mesh del prodotto       | Gli stessi nomi e una sola texture       |
| Modificatori        | Modifier Properties                               | Nessuno aggiunto al prodotto             |
| Nome dell’oggetto   | Outliner                                          | Ancora lo SKU                            |
| File master         | Esplora file                                      | Data invariata, mai aperto               |

Se vuoi una finitura diversa sul prodotto, cambiala dove è stato creato il modello e scaricalo di nuovo. In Blender cambia il pavimento, la luce o la camera, che è lo scopo di una scena di ambientazione. Per una stanza intera, [modelli 3D di mobili per l’home staging](/it/guide/modelli-3d-mobili-home-staging) spiega come appoggiare il pezzo a terra e adattare la luce.

## Che cosa va storto, e come lo risolvi?

| Sintomo                                           | Causa probabile                                         | Soluzione                                                     |
| ------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------- |
| Claude non raggiunge Blender                      | Add-on non avviato, o app non riavviata                 | Avvia il server dall’add-on, poi riapri Claude                |
| Il primo comando fallisce, il successivo funziona | Una connessione che si sta ancora aprendo               | Ripeti la prima lettura; lo segnala il README della community |
| Claude modifica il pavimento invece del prodotto  | La richiesta diceva "il prodotto", non un nome          | Rinomina la mesh con il suo SKU e usa quel nome               |
| Il prodotto affonda nel pavimento                 | Pavimento messo all’origine, non al punto più basso     | Chiedi il pavimento al punto più basso del prodotto           |
| Il render è nero o bruciato                       | Potenza delle luci pensata per una scena di altra scala | Chiedi luci proporzionate al bounding box del prodotto        |
| L’importazione da una cartella viene rifiutata    | La modalità sicura blocca l’accesso ai file             | Consenti solo quel passaggio, poi riattiva la modalità sicura |
| In una chat rispondono due connettori             | Entrambi gli add-on attivi                              | Tieni un solo connettore Blender per sessione                 |

## Come capisci se ne vale la pena?

Misura il lavoro sulla scena separatamente dal modello. Conta i messaggi fino a un’immagine accettata, i passaggi annullati e quante immagini corrispondono alla tua lista di inquadrature al primo render. Se un nuovo prodotto richiede tanti messaggi quanti il primo, scrivi le istruzioni come uno script fisso.

L’ambientazione ripaga anche quando lo stesso modello va altrove. Un’esportazione GLB pulita dal file ambientato è spiegata in [come esportare un GLB da Blender](/it/guide/esportare-glb-blender), e la guida ai [formati di file 3D](/it/guide/formati-file-3d) ti aiuta a scegliere tra GLB, OBJ e FBX per lo strumento successivo.

Se lo strumento successivo chiede uno dei due formati di scambio, [OBJ o FBX](/it/guide/obj-vs-fbx) spiega che cosa porta ogni file e quando inviarlo.

Se preferisci eseguire il passaggio del modello dentro un’automazione, il [client MCP in n8n](/it/guide/client-mcp-n8n) mette il punto di approvazione in un workflow. Per decidere come creare il modello in primo luogo, parti da [come creare un modello 3D](/it/guide/come-creare-un-modello-3d), e per i costi guarda i [prezzi di Easy Render](/it/prezzi).

Per un catalogo intero, [automatizzare un catalogo 3D con n8n](/it/guide/automatizzare-catalogo-prodotti-n8n) mette in coda i modelli approvati prima che arrivino in Blender, senza costruire due volte lo stesso prodotto.

## FAQ

### Quale MCP crea il modello del prodotto?

In questo flusso il modello nasce da una foto del prodotto, tramite un servizio a parte, e il connettore Blender modifica solo la scena intorno. Il connettore della community può anche richiamare generatori 3D esterni con le loro chiavi e condizioni. Controlla quale strumento sta per usare Claude prima di approvare qualcosa che spende crediti o carica una foto.

### Posso provarlo con un GLB che ho già?

Sì. Importa un GLB che conosci in una copia di una scena con l’importatore glTF, annota il numero di triangoli e i nomi dei materiali, poi chiedi a Claude di elencare gli oggetti della scena. Se Claude riporta lo stesso oggetto e gli stessi valori, sta puntando al modello giusto e puoi passare al posizionamento.

### Blender ha bisogno della mia chiave API?

No. Scarica il modello in una cartella locale con il browser o con un tuo script, e dai a Claude solo il percorso del file. Il codice che Claude esegue dentro Blender non deve mai contenere una chiave, perché quel codice è visibile nella chat e il connettore può eseguirlo con i permessi dei tuoi file.

### La prima prova deve modificare la mia scena master?

No. Duplica il file di scena, chiudi il master e lavora sulla copia con il salvataggio delle versioni attivo. Dai a Claude un solo prodotto con un nome e un’operazione per volta, controlla l’elenco degli oggetti e uno screenshot dopo ogni passaggio, e salva il risultato accettato con un nome nuovo.
