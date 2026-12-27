---

group: "chatgpt-3d-model"
topic: making
title: "ChatGPT può creare modelli 3D? Che cosa funziona oggi"
description: "Sì, in tre modi: codice, immagine di riferimento o strumento 3D collegato. Che cosa fanno oggi ChatGPT, Claude e Gemini, con un prompt da copiare."
date: 2027-01-05
updated: 2027-01-05
author: Jorge Rodríguez
authorType: person
keyword: "chatgpt 3d"
cta: "Il tuo prodotto esiste già, quindi lo script non ti serve: carica una foto e guarda le nove viste gratuite."
---

Sì, ChatGPT può creare modelli 3D in tre modi: scrive il codice che costruisce la forma, disegna un’immagine di riferimento per uno strumento da immagine a 3D oppure usa uno strumento 3D che colleghi tu. Il codice va bene per oggetti semplici di cui conosci le misure. Per un prodotto che esiste già, parti da una foto.

![Illustrazione di una trottola di legno in piedi sulla punta, una metà in acero tornito e l’altra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/chatgpt-3d-model/hero.webp "Illustrazione, non un risultato di Easy Render: una trottola di legno, metà finita e metà mesh 3D.")

## ChatGPT può creare un modello 3D che si apre anche altrove?

Può farlo, ma che cosa ricevi dipende dalla strada. Con il codice hai uno script, e il file 3D nasce solo quando un programma lo esegue. Un disegno è un’immagine piatta che un altro strumento deve trasformare in modello, mentre uno strumento collegato ti restituisce il modello vero e proprio.

Per scegliere la strada bastano due domande:

- **Riesci a descriverlo con cilindri, parallelepipedi e misure?** Chiedi il codice.
- **Esiste, e puoi fotografarlo?** Usa uno strumento collegato, oppure carica tu la foto in uno strumento da immagine a 3D.

Se rispondi no a entrambe, l’oggetto è ancora un’idea. È lì che serve il disegno. Se l’hai già disegnato a mano, guarda [come scansionare il disegno e portarlo in 3D](/it/guide/da-schizzo-a-modello-3d).

![Una richiesta a un assistente si divide in tre strade: il codice che un programma esegue per creare un file 3D, un’immagine di riferimento che uno strumento da immagine a 3D trasforma in modello e uno strumento 3D collegato che restituisce il modello](diagram:assistant-3d-routes "Schema, non uno screenshot: la stessa richiesta, e che cosa ti ritrovi in mano alla fine di ogni strada.")

Qualunque sia la strada, la prova da superare è la stessa. Il file si apre in un visualizzatore fuori dalla chat, si può ruotare e il numero di triangoli è maggiore di zero. L’immagine di uno sgabello non supera nessuno dei tre controlli.

## Che cosa sanno fare oggi ChatGPT, Claude e Gemini?

Questa tabella viene dalle pagine ufficiali di ogni azienda, lette il 26 dicembre 2026. "Non trovato" vuol dire che quelle pagine non ne parlano, non che sia impossibile. Piani ed esportazioni cambiano spesso, quindi apri il link prima di pagare un abbonamento.

|                                        | ChatGPT                                                                                                                                                                         | Claude                                                                                                                                                                    | Gemini                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3D da ruotare sullo schermo            | Sì, in Space (Plus, Pro, Business, Enterprise), le cui pagine possono contenere [un modello 3D da esplorare](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) | Sì, in 3D Builds. Crea anche [pagine HTML e React](https://support.claude.com/it/articles/12111783-create-and-edit-files-with-claude), che possono contenere una scena 3D | Sì, [modelli interattivi nella chat](https://workspaceupdates.googleblog.com/2026/08/generate-interactive-simulations-and-models-in-the-Gemini-app.html)                                                                                                                                                                                     |
| Esportazione 3D integrata              | Non trovata                                                                                                                                                                     | [3D Builds](https://support.claude.com/it/articles/19151300-get-started-with-claude-3d-builds), in beta sui piani Pro, Max e Ultra: STL, 3MF e STEP                       | Non confermata oggi. A febbraio 2026 Google diceva che [Deep Think](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/) poteva trasformare uno schizzo in un file per la stampa 3D; la [pagina attuale dei modelli](https://support.google.com/gemini/answer/18648722?hl=it) non elenca Deep Think |
| Immagini di riferimento                | Sì, [su tutti i piani](https://help.openai.com/it-it/articles/11084440-images-in-chatgpt)                                                                                       | Non trovato                                                                                                                                                               | Sì, [fino a quattro per prompt](https://support.google.com/gemini/answer/14286560?hl=it), o dieci con AI Pro o Ultra                                                                                                                                                                                                                         |
| Strumenti 3D già pronti                | Plugin, come [Meshy 3D](https://chatgpt.com/plugins/meshy), con un account Meshy                                                                                                | Connettori, come [quello di Blender](https://claude.com/it/marketplace/plugins/blender), che richiede un add-on in Blender                                                | Non trovati nell’[elenco delle app connesse](https://support.google.com/gemini/table/17434654?hl=it) di Google                                                                                                                                                                                                                               |
| Un tuo strumento, aggiunto tramite URL | [Business ed Enterprise/Edu](https://help.openai.com/it-it/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), sul web                                                 | [Tutti i piani](https://support.claude.com/it/articles/11175166), con un solo connettore personalizzato su Free                                                           | [Account personali](https://support.google.com/gemini/answer/17209137), dai 18 anni, negli Stati Uniti, in inglese e con l’impostazione Cronologia (History) attiva                                                                                                                                                                          |

Non abbiamo messo alla prova i tre assistenti uno accanto all’altro, quindi questa guida non fa classifiche. La tabella ti dice quali strade sono aperte con il tuo piano. La prossima sezione vale per qualsiasi assistente che scrive codice.

## Come ottieni un file 3D dal codice?

Ti servono due programmi: l’assistente, che scrive lo script, e Blender, che lo esegue. Blender è [gratuito e open source](https://github.com/blender/blender), e lo installi da [blender.org](https://www.blender.org/download/). L’assistente non tocca mai il tuo computer, perché sei tu a copiare lo script in un file e a eseguirlo.

1. **Scegli un oggetto fatto di forme semplici.** Uno sgabello, uno scaffale, una scatola o un vaso liscio vanno bene. Una poltrona imbottita no, perché nessuno sa descriverne le pieghe con i numeri.
2. **Indica misure, unità e livello del pavimento.** Incolla questo testo e cambia l’oggetto: `Write a Blender 5.2 Python script that builds a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards. Use metres. One oak material. Put the lowest point exactly at Z = 0. Export a GLB to the path given after "--". Print triangle count, bounding box, lowest point and file size.` È in inglese perché è la versione che abbiamo provato; tutto il resto puoi chiederlo in italiano.
3. **Leggi lo script prima di eseguirlo.** Deve creare forme e scrivere un solo file. Se scarica qualcosa, cancella cartelle o chiede una chiave di accesso, non eseguirlo. Il nostro era di 265 righe: se il tuo non ti è chiaro, chiedi all’assistente di spiegarti ogni riga che legge, scrive o scarica qualcosa.
4. **Salvalo come solo testo.** Crea una cartella vuota e salva lì lo script con il nome `stool.py`. In TextEdit, su Mac, scegli prima **Formato > Converti in formato solo testo**.
5. **Apri un terminale in quella cartella.** Apri Terminale su Mac o PowerShell su Windows, scrivi `cd` e uno spazio, trascina la cartella nella finestra e premi Invio.
6. **Eseguilo.** Su Mac: `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
7. **Controlla cinque numeri:** triangoli sopra lo zero, larghezza e profondità di 0,320 m o poco più, perché le gambe possono sporgere (nel nostro caso 0,320 e 0,342), altezza di 0,450 m e punto più basso a 0. Poi trascina il GLB nel nostro visualizzatore 3D gratuito (`easyrender.ai/3d-viewer`), una pagina in inglese che funziona nel browser, ruotalo e guardalo da sotto.
8. **Chiedi una correzione alla volta,** con uno dei due messaggi qui sotto.

Se lo script si ferma con un errore, invialo tutto, non un riassunto, insieme alla versione esatta di Blender. Per sistemare il nostro sono bastate queste due cose. Puoi scrivere così:

> Lo script si è fermato e non ha creato nessun file. Uso Blender 5.2.3 LTS. Correggi la causa, non cambiare altro e rimandami lo script intero. Questo è tutto ciò che è apparso nel terminale: (incollalo qui)

Se lo script arriva in fondo ma un numero è sbagliato, scrivi che cosa ti aspettavi e che cosa hai ottenuto. Questo è solo un esempio, quindi mettici i tuoi numeri:

> Il punto più basso è a -0.0018 m e dovrebbe essere a 0. Taglia i piedi in piano a Z = 0 e lascia la parte superiore della seduta a 0.450 m. Non cambiare altro. Lo script deve stampare di nuovo i cinque numeri.

Se dopo tre tentativi i cinque controlli non tornano ancora, cambia strada.

Su Windows, inizia il comando con `& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"` e lascia il resto uguale. Verifica che il percorso corrisponda alla tua installazione. Noi l’abbiamo eseguito solo su Mac.

Nel comando, `--background` fa lavorare Blender senza aprire finestre e `--factory-startup` ignora la scena iniziale che hai salvato, così il risultato non dipende dalle tue impostazioni.

### E se non hai Blender?

Per prima cosa chiedi all’assistente di eseguire lui il codice e di darti il GLB. ChatGPT [può eseguire Python](https://help.openai.com/it-it/articles/8437071-data-analysis-with-chatgpt) e Claude [può creare file](https://support.claude.com/it/articles/12111783-create-and-edit-files-with-claude), ma nessuna delle due pagine cita il GLB e noi non l’abbiamo provato. Se non compare nessun download, usa una pagina web.

Three.js, una libreria che disegna in 3D nel browser, ha [un esportatore che scrive file GLB](https://threejs.org/docs/pages/GLTFExporter.html). La pagina carica Three.js da internet, quindi ti serve una connessione.

1. **Chiedi la pagina.** `Write one HTML page that uses Three.js to build a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards, lowest point at zero. Work in metres. Let me turn it with the mouse, and add a button that downloads it as a GLB with GLTFExporter, binary set to true.`
2. **Salva la risposta come solo testo, con il nome** `stool.html`, e aprila nel browser.
3. **Premi il pulsante** e apri il GLB in un visualizzatore a parte.

A noi questo prompt ha funzionato al primo colpo in Chromium, anche qui con una prova sola e con lo stesso modello di IA della prova con Blender più sotto. Lo sgabello girava, e il pulsante ha scaricato un GLB di 0,320 × 0,342 × 0,450 m, con 4.128 triangoli e 95.560 byte.

Con Claude Pro, Max o Ultra, 3D Builds non ti chiede codice, ma esporta STL, 3MF o STEP, non GLB. Attiva la creazione di file in **Impostazioni > Funzionalità**, nomina 3D Builds nella richiesta e indica le misure, poi usa **Condividi > Esporta**. Secondo Anthropic un primo progetto [richiede di solito diversi minuti](https://support.claude.com/it/articles/19151300-get-started-with-claude-3d-builds).

### Che tipo di codice conviene chiedere?

| Chiedi              | Ottieni                                                            | Usalo per                                               | Non va bene se                                                                                                                    |
| ------------------- | ------------------------------------------------------------------ | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Python per Blender  | GLB, FBX, OBJ o un file di Blender                                 | Un oggetto con un materiale, destinato a una pagina web | Non hai Blender, o la forma è organica                                                                                            |
| Uno script OpenSCAD | Un solido che modifichi cambiando i numeri, salvato come STL o OFF | Parti tecniche con misure che cambieranno               | Conta l’aspetto del prodotto: [il sito ufficiale](https://openscad.org/about.html) dice che punta sul CAD, non sul lato artistico |
| Una pagina Three.js | Una scena nel browser                                              | Una demo veloce, o un modello senza installare niente   | Dimentichi di chiedere il pulsante di esportazione                                                                                |

Se il modello va su una pagina web, il formato da chiedere è il GLB, perché riunisce forma e materiale in un solo file. [Che cosa contiene un file GLB](/it/guide/file-glb) spiega come aprirne uno e controllarlo.

## Che cosa è successo quando abbiamo provato questo prompt?

Abbiamo dato il prompt del passaggio 2, parola per parola, a Claude Opus 5.6 in Claude Code, chiedendogli di rispondere in una volta sola, senza eseguire né cercare niente. È una prova sola, e non con ChatGPT o Gemini, quindi non confronta gli assistenti. Abbiamo eseguito ogni script in Blender 5.2.3 LTS su un Mac.

Il primo tentativo si è fermato con `RuntimeError: internal error setting the array` e non ha creato nessun file. Lo script leggeva due volte una lista che si può leggere una volta sola. Abbiamo incollato l’errore completo e la versione di Blender: il secondo tentativo ha sostituito una riga con due e ha superato tutti e cinque i controlli.

| Controllo                  | Richiesto                 | Primo tentativo                     | Secondo tentativo                               |
| -------------------------- | ------------------------- | ----------------------------------- | ----------------------------------------------- |
| File                       | Un GLB                    | Nessuno, si è fermato con un errore | 105.088 byte                                    |
| Larghezza della seduta     | 0,320 m                   | Nessun file                         | 0,320 m                                         |
| Profondità, gambe comprese | Non indicata              | Nessun file                         | 0,342 m                                         |
| Altezza                    | 0,450 m                   | Nessun file                         | 0,450 m                                         |
| Punto più basso            | 0                         | Nessun file                         | 0,000 m                                         |
| Triangoli                  | Non indicati              | Nessun file                         | 2.864                                           |
| Materiale                  | Un solo materiale, rovere | Nessun file                         | Uno, con una venatura che nessuno aveva chiesto |

![Illustrazione di uno sgabello rotondo in rovere a tre gambe, rastremate e inclinate verso l’esterno, renderizzata dal modello creato dallo script del secondo tentativo](/blog/illustrations/chatgpt-3d-model/stool.webp "Illustrazione, non un risultato di Easy Render: lo sgabello del secondo tentativo, costruito da uno script e renderizzato in Blender.")

In questa prova ogni misura che abbiamo scritto è risultata esatta, compresi i 30 mm della seduta, e per cambiarne una basta un numero. La superficie è un’altra storia. Lo script ha disegnato da sé la venatura, quindi il modello sembra rovere in generale, non il tuo sgabello, con i suoi nodi, i segni d’uso e gli incastri.

![Modello 3D interattivo di uno sgabello rotondo in rovere a tre gambe creato da uno script Python](/blog/models/chatgpt-stool.glb "Fatto con il codice, non con Easy Render: lo sgabello del secondo tentativo, 2.864 triangoli e una texture disegnata dallo script. Trascina per ruotarlo e guardalo da sotto.")

### Perché il prompt parla del punto più basso?

Uno script precedente e più semplice, scritto anche quello da Claude, lasciava le gambe 1,8 mm sotto il pavimento. Ogni gamba finiva con un disco piatto e, inclinandola, il bordo interno del disco scendeva. Alzare tutto lo sgabello ha risolto il contatto con il pavimento ma l’ha lasciato 2 mm troppo alto, quindi ricontrolla l’altezza dopo ogni correzione.

![Illustrazione dell’estremità di una gamba dello sgabello in due stati, prima con il bordo interno sotto la linea del pavimento, poi con quel bordo che tocca il pavimento](/blog/illustrations/chatgpt-3d-model/stool-foot.webp "Illustrazione, non un risultato di Easy Render: una gamba dello script precedente, 1,8 mm sotto il pavimento e poi appoggiata, con il pavimento in sezione per mostrarne l’estremità.")

## Quando basta un’immagine di riferimento?

Usa un’immagine disegnata quando l’oggetto è ancora un’idea e vuoi vederlo in 3D prima che qualcuno lo costruisca. L’immagine è solo il punto di partenza. Per trasformarla in un modello serve comunque uno strumento da immagine a 3D.

1. **Chiedi un solo oggetto, intero.** `Una foto di prodotto di uno sgabello rotondo in rovere a tre gambe, vista di tre quarti leggermente dall’alto, oggetto intero nell’inquadratura, sfondo chiaro e uniforme, luce morbida e omogenea, nessun testo.`
2. **Chiedi gli altri lati modificando quell’immagine.** `Mostra lo stesso sgabello da dietro. Mantieni identici le gambe, il bordo della seduta e il legno.` Se ogni volta parti da un’immagine nuova, ogni volta avrai uno sgabello nuovo.
3. **Confronta le parti che definiscono l’oggetto.** Conta le gambe, poi controlla maniglie, cuciture e spessori in tutte le viste.
4. **Se le viste non coincidono, tieni solo la migliore.** Con viste che si contraddicono, è come se chiedessi allo strumento 3D di costruire due oggetti insieme.
5. **Caricala nello strumento 3D e guarda ogni lato dell’anteprima** prima di pagare la costruzione.

Non farlo per un prodotto che vendi già. Un’immagine disegnata inventa proprio i dettagli che il cliente controllerà, come le cuciture o la forma di una maniglia. Fotografa quello vero: [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta questa strada con la scansione e la modellazione a mano.

## Come colleghi uno strumento 3D a ChatGPT o Claude?

Uno strumento collegato fa il lavoro in 3D e riporta il risultato nella conversazione. In ChatGPT, vai in **Impostazioni > Plugin**. In Claude, apri la pagina dei connettori e scegli **Aggiungi connettore personalizzato** se lo strumento non è nell’elenco.

1. **Collega un solo strumento 3D, non tre.** Con più strumenti non sai quale ha creato il file o speso i tuoi crediti.
2. **Dagli la foto del prodotto vero** e chiedi solo un’anteprima: `Crea un’anteprima da questa foto. Non avviare nessuna costruzione a pagamento. Mostrami tutte le viste e il costo.`
3. **Guarda tutte le viste.** Confrontale con il prodotto che hai davanti, cominciando dal retro e da sotto.
4. **Approva tu il costo.** Alcuni strumenti fanno pagare ogni generazione. La guida di Meshy dice che [ogni generazione spende crediti Meshy](https://docs.meshy.ai/it/webapp/plugins/chatgpt/introduction) e che ChatGPT potrebbe chiederti prima una conferma. Il piano gratuito consente [10 download al mese, senza texture](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan).
5. **Apri il file finale fuori dalla chat.** È l’unica prova che hai un modello e non la sua descrizione.

Easy Render è una delle opzioni per questa strada. Il suo server MCP, cioè l’indirizzo a cui si collega un assistente, riceve la foto di un prodotto e restituisce una tavola gratuita con nove viste, con un account gratuito, senza carta. Se il tuo assistente non riesce a caricare la foto che hai allegato, dagli un link https pubblico all’immagine.

Costruire il modello è un passaggio a parte e costa {{renderCredits}} crediti; i piani sono nella [pagina dei prezzi di Easy Render](/it/prezzi). Chiedi all’assistente di indicare quel numero come `max_credits` quando avvia la costruzione: se costasse di più, il server la rifiuta.

Per aggiungerlo in Claude, incolla `https://easyrender.ai/api/mcp` come connettore personalizzato. Funziona con ogni piano, ma su Team ed Enterprise deve aggiungerlo un proprietario dell’organizzazione.

In ChatGPT, usa **Plugin > + > Aggiungi server MCP personalizzato**. La pagina di aiuto attuale cita solo Business ed Enterprise/Edu, quindi con un altro piano carica la foto direttamente sul sito.

Se il modello è già pronto e vuoi una mano per posizionarlo e illuminarlo, collega invece Blender. [Ambientare un modello di prodotto con Blender MCP](/it/guide/blender-mcp-claude) contiene la configurazione e le istruzioni da incollare.

## Quale strada conviene per il tuo oggetto?

Per una forma semplice con misure esatte, usa il codice. Per un prodotto che puoi fotografare, usa uno strumento collegato o [trasforma la foto in un modello 3D](/it/guide/creare-un-modello-3d-da-foto) su un sito da immagine a 3D. Usa un’immagine disegnata solo quando non c’è niente da fotografare.

|                              | Codice                                        | Immagine disegnata, poi 3D               | Strumento 3D collegato                |
| ---------------------------- | --------------------------------------------- | ---------------------------------------- | ------------------------------------- |
| Misure                       | Quelle che scrivi tu                          | Non sono nell’immagine: le aggiungi dopo | Non sono nella foto: le aggiungi dopo |
| Somiglianza al prodotto vero | Misure giuste, superficie inventata           | Limitata da un’immagine inventata        | Parte dalla foto vera                 |
| Modifiche successive         | Facili: cambi un numero e riesegui lo script  | Modifichi la mesh, o ricominci           | Modifichi la mesh, o ricominci        |
| Che cosa paghi               | Il piano dell’assistente e il tuo tempo       | Il piano più lo strumento 3D             | Il piano più lo strumento 3D          |
| Fermati quando               | Tre tentativi non superano i cinque controlli | Le viste mostrano oggetti diversi        | L’anteprima non somiglia al prodotto  |

Se alla fine ti serve uno strumento 3D, sceglilo provandolo con il tuo prodotto più difficile, non guardando la sua galleria. [Come provare i generatori 3D con IA](/it/guide/migliori-generatori-3d-ia) ti dà un metodo imparziale per confrontarli.

## Che cosa può andare storto, e come si risolve?

| Che cosa vedi                                                     | Perché                                                                                           | Che cosa fare                                                                           |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Hai chiesto un modello 3D e hai ricevuto un’immagine              | "Modello 3D" è stato inteso come stile di disegno                                                | Indica il file e il programma: "uno script per Blender che esporta un GLB"              |
| Lo script si ferma con un errore e non c’è nessun file            | Un errore nel codice, come nel nostro primo tentativo, o codice per un’altra versione di Blender | Incolla l’errore completo e la versione esatta di Blender                               |
| L’oggetto è alto 450 metri                                        | I millimetri sono stati scritti come metri                                                       | Scrivi "usa i metri" e chiedi che lo script mostri le misure                            |
| Le gambe affondano nel pavimento                                  | Le gambe inclinate scendono da un lato, di 1,8 mm nel nostro script precedente                   | Chiedi piedi tagliati in piano al livello del pavimento, e ricontrolla l’altezza        |
| Davanti sembra giusto e dietro è rotto                            | Mancano delle facce, o puntano verso l’interno                                                   | Guardalo da dietro e da sotto, poi chiedi di chiudere la forma e ricalcolare le normali |
| Il colore sparisce dopo l’esportazione                            | Il formato contiene solo la forma, come l’STL                                                    | Esporta un GLB per il web. In 3D Builds di Claude, il 3MF conserva i colori             |
| I disegni di fronte, di lato e da dietro mostrano oggetti diversi | Ogni immagine è stata creata da zero                                                             | Modifica la prima immagine invece di chiederne una nuova                                |
| L’assistente dice che il file è pronto, ma non c’è il link        | Ha descritto il risultato, o non ha potuto scrivere il file nel suo ambiente                     | Chiedi il download. Se non arriva, esegui tu lo script                                  |

## FAQ

### ChatGPT può esportare un file STL o GLB?

Nelle pagine di aiuto di OpenAI lette il 26 dicembre 2026 non abbiamo trovato un’esportazione STL o GLB integrata. La strada documentata è un plugin: Meshy 3D elenca entrambi i formati e richiede un account Meshy. Altrimenti chiedi uno script ed eseguilo tu; forse ChatGPT può eseguirlo per te, ma non l’abbiamo provato.

### Claude può creare modelli 3D?

Sì, Claude scrive script come quello di questa guida, e la sua funzione 3D Builds progetta oggetti direttamente nella chat. È in beta sui piani Pro, Max e Ultra ed esporta STL, 3MF e STEP. Non abbiamo provato 3D Builds, quindi i numeri che leggi qui vengono solo dagli script.

### Gemini può creare modelli 3D?

Sì, sullo schermo: Google dice che l’app Gemini genera modelli interattivi, come la struttura del DNA da ruotare e ingrandire. A febbraio 2026 diceva anche che Deep Think poteva trasformare uno schizzo in un file per la stampa 3D, ma la pagina attuale dei modelli non lo elenca. Per un GLB, chiedi uno script ed eseguilo tu.

### Un modello 3D fatto con il codice va bene per una scheda prodotto?

Può andare bene per oggetti geometrici e semplici, come uno scaffale o una scatola, dove contano soprattutto le misure. Non per ciò che il cliente giudica dalla superficie, perché quella parte il codice la inventa. Il nostro script ha disegnato una venatura di rovere, ma non quella di uno sgabello vero: se è l’aspetto a vendere, parti da una foto.

### ChatGPT può trasformare una foto in un modello 3D?

Sì, se colleghi uno strumento che lo fa. Il plugin di Meshy, per esempio, accetta un’immagine allegata. Senza uno strumento collegato puoi chiedere del codice che imiti la forma nella foto, ma così la ricostruisci con forme semplici e perdi la superficie vera del prodotto.
