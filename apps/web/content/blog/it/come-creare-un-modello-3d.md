---

group: how-to-make-a-3d-model
topic: making
title: "Come creare un modello 3D: cinque metodi a confronto"
description: "Come creare un modello 3D in cinque modi, da Blender alla scansione all’IA: cosa serve, quanto tempo chiede, dove fallisce e come scegliere."
date: 2026-11-16
updated: 2026-12-02
keyword: come creare un modello 3d
author: Jorge Rodríguez
authorType: person
cta: Se hai una foto nitida di una sedia, di una lampada o di una madia, puoi vederla da ogni angolazione prima di decidere se vale la pena farne un modello.
---

Puoi creare un modello 3D in cinque modi: costruirlo in un programma come Blender, scansionare l'oggetto con la fotogrammetria, scansionarlo con il sensore LiDAR del telefono, generarlo con l'IA da una foto oppure incaricare un artista 3D. Quale ti conviene dipende da tre cose: se l'oggetto esiste, se lo hai a disposizione e quanto tempo hai.

![Illustrazione di un cavallo degli scacchi in noce, con il muso e il fronte in legno intagliato e il retro in argilla grigia opaca con un reticolo bianco, su fondo scuro](/blog/illustrations/how-to-make-a-3d-model/hero.webp "Illustrazione, non un risultato di Easy Render: un cavallo degli scacchi disegnato metà in noce e metà come modello in argilla con il suo reticolo.")

> **Parti da ciò che hai.** Una foto porta all'image-to-3D; un oggetto a cui puoi girare intorno porta alla scansione. Se misure e geometria nascosta devono essere esatte, modella partendo da misure reali.

## Quale metodo scegliere?

Se l'oggetto non esiste ancora, modellalo in un programma o incarica un artista. Se esiste ed è davanti a te, scansionalo. Se hai solo una foto o un disegno, usa il metodo da immagine a 3D.

![Albero decisionale: se l'oggetto non esiste ancora, modellalo in un programma o incarica un artista; se esiste ma hai solo una foto, usa l'IA da immagine a 3D; se ce l'hai davanti, LiDAR per forme grandi e semplici e fotogrammetria per superfici ricche di dettaglio](diagram:method-decision-tree "Le tre domande dietro la tabella qui sotto. Un artista 3D è la risposta anche quando il modello deve essere esatto.")

Il metodo incide sulla fedeltà del risultato. Un artista lavora sui riferimenti che gli fornisci; l'IA da una foto richiede meno preparazione, ma deve stimare il retro dell'oggetto.

| Metodo                     | Cosa ti serve                                         | Ideale per                                             | Attenzione a                                      |
| -------------------------- | ----------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------- |
| Modellarlo in un programma | Pratica con il software e foto di riferimento         | Oggetti che non esistono ancora                        | Proporzioni, texture e mappatura UV               |
| Fotogrammetria             | L'oggetto a disposizione, da 20 a 100 foto o più      | Il dettaglio reale della superficie                    | Superfici bianche lisce, vetro, metallo lucidato  |
| LiDAR sul telefono         | Un iPhone Pro o un iPad Pro, l'oggetto a disposizione | Forme grandi e semplici, come un divano                | Meno dettaglio: gambe tornite, sedute intrecciate |
| IA da una foto             | Una foto nitida                                       | La foto del fornitore di un pezzo che non puoi toccare | Il retro è una stima da controllare               |
| Incaricare un artista 3D   | Foto di riferimento e un budget                       | Modelli curati nei dettagli o con più varianti         | Il tempo per il brief e per la realizzazione      |

Questa guida riguarda modelli da visualizzare sullo schermo, nelle schede prodotto e in realtà aumentata. Un pezzo da stampare in 3D richiede un modello CAD costruito su misure reali, che è un altro lavoro.

Qualunque sia il metodo, punta allo stesso obiettivo. Per una scheda prodotto o la realtà aumentata sul telefono, lo [Scene Viewer di Google](https://developers.google.com/ar/develop/scene-viewer) consiglia al massimo 100.000 triangoli, idealmente tra 30.000 e 50.000, texture fino a 2048 pixel e un file di 10 MB o meno.

## Metodo 1: modellalo tu in un programma

Blender è gratuito, open source ed esporta GLB, FBX, OBJ e USD. SketchUp è più accessibile per mobili ed edifici, perché [spingi e tiri le forme piane](https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d) fino a farle diventare solidi. [Tinkercad](https://www.tinkercad.com/help-center/what-is-tinkercad), un'app gratuita che gira nel browser, permette di esercitarsi con le forme di base.

Metti in conto settimane di pratica prima che una sedia modellata da te risulti convincente. Per chi comincia, le parti difficili sono le proporzioni e le texture. La mappatura UV, che distende una superficie in piano per poterci applicare un'immagine, è il punto in cui quasi tutti si bloccano.

Per un pezzo semplice come un tavolino, il flusso di lavoro è questo:

1. Raccogli i riferimenti: una foto frontale e una laterale.
2. Abbozza le forme principali con parallelepipedi e cilindri: piano, gambe, fascia sotto il piano.
3. Smussa appena gli spigoli, così gli angoli prendono la luce come il legno vero.
4. Aggiungi i materiali: una texture di legno sul piano, una finitura metallica sulle eventuali maniglie.
5. Applica scala e rotazione dell'oggetto, così il file esportato conserva le dimensioni che hai modellato.
6. Controllalo da ogni lato, sotto compreso, poi esportalo in GLB.

![Un tavolino modellato in tre fasi: parallelepipedi e cilindri grezzi per piano e gambe, le stesse forme con gli spigoli smussati, poi con una texture di legno prima dell'esportazione](diagram:blockout-side-table "I passi da 2 a 6 su un tavolino semplice. Disegnato per questa guida.")

Due impostazioni salvano quasi tutti i primi modelli. In Blender, Oggetto, Applica, Tutte le trasformazioni prima di esportare evita che il tavolino arrivi ruotato o della misura sbagliata in un visualizzatore. E una texture a scacchi prima di quella definitiva mostra subito dove una mappatura UV si deforma.

## Metodo 2: la fotogrammetria

La fotogrammetria costruisce un modello da molte foto sovrapposte. [La guida di Polycam](https://learn.poly.cam/hc/en-us/articles/27425185907348-How-to-Use-Object-Mode) ne chiede almeno 20, con circa il 70% di sovrapposizione tra uno scatto e l'altro, scattate girando intorno all'oggetto ad altezze diverse con luce morbida e uniforme. Per gli oggetti ricchi di dettagli ne servono 100 o più.

![Una lampada da terra circondata da posizioni della fotocamera a tre altezze, bassa, media e alta rivolta verso il basso, con due scatti vicini le cui inquadrature si sovrappongono](diagram:photogrammetry-rings "Come si scatta per la fotogrammetria: anelli a più altezze, e ogni foto condivide circa il 70% dell'inquadratura con la successiva, come chiede la guida di Polycam.")

[RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide) inizia l'elaborazione dopo 20 immagini e ne accetta fino a 300, e chiede che l'oggetto riempia almeno metà di ogni inquadratura. Non spostare mai l'oggetto durante la sessione: muoviti tu, con l'esposizione bloccata, così la luminosità non cambia tra uno scatto e l'altro.

Puoi usarla dal telefono con RealityScan e Polycam oppure dal computer con il programma open source [Meshroom](https://alicevision.org/). La fotogrammetria riproduce bene i dettagli della superficie. Fatica con superfici bianche lisce, vetro e metallo lucidato, perché ha bisogno di una trama visibile per far corrispondere una foto alla successiva.

## Metodo 3: scansione LiDAR con il telefono

Gli iPhone Pro dall'[iPhone 12 Pro](https://support.apple.com/it-it/guide/iphone/aside/iphc07537a89/ios) in poi, e i [modelli recenti di iPad Pro](https://support.apple.com/it-it/guide/ipad/aside/ipad8a95fdc0/ipados), hanno un sensore LiDAR che misura direttamente la profondità. App come Polycam lo usano per costruire un modello mentre giri intorno all'oggetto. Per sapere se il tuo ce l'ha, guarda l'[elenco di iPhone e iPad con LiDAR](/it/guide/lidar-iphone-o-foto).

Il LiDAR è rapido e gestisce bene le forme grandi e semplici, come un divano. Registra meno dettaglio della fotogrammetria, quindi gambe tornite e sedute intrecciate possono risultare irregolari.

## Metodo 4: generalo con l'IA

Gli strumenti di IA creano un modello da una foto, il cosiddetto image-to-3D, o da una descrizione scritta, il text-to-3D. Il primo conserva l'aspetto di un prodotto reale. Il secondo inventa un oggetto: è utile per un concept, ma non per riprodurre un prodotto in vendita.

Il metodo è lo stesso in ogni strumento: una foto nitida dell'oggetto intero su uno sfondo semplice, poi il controllo dei lati nascosti prima di tenere il risultato. Ogni passo è in [come creare un modello 3D da una foto](/it/guide/creare-un-modello-3d-da-foto).

Se l'oggetto esiste solo sulla carta, la guida per [passare da uno schizzo a un modello 3D](/it/guide/da-schizzo-a-modello-3d) spiega quale vista disegnare, come scansionarla e quando ricalcare a mano è meglio che usare l'IA.

Un assistente di chat è un caso a parte. [ChatGPT può creare modelli 3D?](/it/guide/chatgpt-modelli-3d) spiega i tre modi in cui può aiutarti e perché uno script va meglio per uno scaffale semplice che per una poltrona imbottita.

Per scegliere quali strumenti provare, [modellazione 3D con IA: i generatori da provare](/it/guide/migliori-generatori-3d-ia) li confronta per input, formati, anteprima e licenza.

![Un vaso in gres opaco nella sua foto di catalogo, frontale su fondo bianco](/showcase/vase.jpg "L'unica foto.")
![Il modello 3D che Easy Render ha costruito da quella foto, un vaso in gres chiaro in un visualizzatore che si può ruotare](/showcase/vase.glb "Il modello che Easy Render ne ha ricavato, passando per una tavola delle angolazioni gratuita, con le texture compresse per questa pagina: 16.708 triangoli. Ruotalo e controlla il retro, che la foto non ha mai mostrato.")

Easy Render è uno di questi strumenti. Disegna prima una tavola gratuita di nove viste, otto intorno all'oggetto a passi di 45 gradi e una dall'alto, poi costruisce il modello da quelle viste, e un modello finito costa {{renderCredits}} crediti ({{renderPrice}}). Modella oggetti singoli, come mobili, complementi d'arredo e facciate di edifici, non stanze intere. [Carica una foto](/try)

Anche Meshy e Tripo trasformano immagini in modelli 3D e aggiungono il text-to-3D, ognuno con i suoi prezzi. Prova la stessa foto in due strumenti prima di sceglierne uno per un catalogo, e confronta retro, numero di gambe e ante, texture a tutto schermo e peso del file. Un confronto più da vicino è in [alternativa a Meshy](/it/confronti/meshy) e [alternativa a Tripo](/it/confronti/tripo).

## Metodo 5: incarica un artista 3D

Un artista modella l'oggetto a partire dalle tue foto e dai riferimenti che gli fornisci. È la scelta giusta quando servono più varianti dello stesso prodotto o un modello molto curato per una campagna pubblicitaria.

Prepara un buon brief: foto da ogni lato, primi piani di ogni materiale, formato e limite di peso richiesti dalla piattaforma di destinazione. Per una scheda prodotto, chiedi sia il GLB sia lo USDZ. Su Fiverr e Upwork trovi modellatori di prodotto, e conviene chiedere una prova prima di affidare un catalogo intero.

I prezzi pubblicati, con le ore di lavoro, sono in [quanto costa un modello 3D](/it/guide/costo-modello-3d-prodotto).

## Quanto costa un modello 3D?

Anche con un software gratuito devi mettere in conto il tempo di lavoro. Un artista fa un preventivo a modello, in base alla complessità. App di scansione e strumenti di IA fanno pagare a modello o in abbonamento, spesso dopo un piano gratuito o un'anteprima gratis.

Su Easy Render i crediti costano {{creditPrice}} l'uno e si comprano a consumo, da {{paygMinCredits}} crediti. Il piano Pro costa {{proPrice}} al mese per {{proCredits}} crediti, e i crediti non scadono. Entrambe le opzioni, e quanti crediti costa un modello, sono nella [pagina prezzi di Easy Render](/it/prezzi).

## Come si controlla un modello finito?

Qualunque sia il metodo, apri il modello in un visualizzatore e guarda sotto e dietro, dove si nascondono gli errori. Ingrandisci le texture a tutto schermo, perché un tessuto che in miniatura sembra a posto può essere sfocato da vicino. Poi caricalo su un telefono in rete mobile, per capire se il file è troppo pesante.

Per le schede prodotto di solito servono due file: il GLB per il web e Android, lo USDZ per la realtà aumentata sui dispositivi Apple. [GLB o glTF per consegnare un modello 3D](/it/guide/glb-vs-gltf) spiega quale variante usare, e [cos'è un file USDZ](/it/guide/file-usdz) spiega il formato usato da Apple.

## Un esempio: una lampada da terra, in tre modi

Prendi una lampada da terra con paralume in lino e stelo in ottone. In Blender, chi comincia può abbozzare stelo e paralume in un pomeriggio. Riprodurre in modo convincente la trama del lino richiede molto più tempo.

La fotogrammetria fatica con l'ottone lucidato, che riflette la stanza e confonde la corrispondenza tra le foto. Chi scansiona per mestiere opacizza le parti lucide con uno spray opacizzante temporaneo, cosa che su un pezzo da vendere non faresti.

Il metodo da immagine a 3D, partendo da uno scatto di catalogo pulito, coglie la forma generale e il colore del paralume. Controlla lo stelo sottile da ogni lato nell'anteprima prima di costruire il modello.

## Cosa va storto con ciascun metodo?

Ogni metodo sbaglia a modo suo, e ogni errore ha una causa abituale. Questa è la lista con cui confrontare un risultato sbagliato.

| Metodo         | Cosa vedi                                          | Causa                                                       | Soluzione                                                                |
| -------------- | -------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| Programma      | Il modello arriva ruotato o della misura sbagliata | Scala e rotazione dell'oggetto non sono mai state applicate | Applica tutte le trasformazioni, poi esporta di nuovo                    |
| Programma      | La venatura del legno si allunga su una faccia     | Uno sviluppo UV fatto male                                  | Controlla con una texture a scacchi e sviluppa di nuovo quella faccia    |
| Fotogrammetria | Buchi in un piano di tavolo bianco liscio          | Il software non trova niente da abbinare tra le foto        | Scatta in una giornata nuvolosa, o scegli un altro metodo per quel pezzo |
| Fotogrammetria | La base manca o si fonde con il pavimento          | Il fondo non è mai stato fotografato                        | Accettalo, o fai una seconda sessione con il pezzo coricato              |
| LiDAR          | Le gambe sottili escono bitorzolute o mancano      | Sono più sottili di quanto il sensore distingue             | Usa la fotogrammetria per quel pezzo                                     |
| IA da una foto | Il retro non corrisponde al pezzo                  | La foto non ha mai mostrato quel lato                       | Usa una foto di tre quarti, o aggiungi una nota sul retro                |
| Artista        | Il modello arriva in ritardo o sbagliato           | Un incarico senza misure, formati né budget                 | Manda subito foto, misure, formati e un budget di triangoli              |

## Quali sono i limiti di ciascun metodo?

Le scansioni perdono ciò che la fotocamera non poteva vedere, come la parte inferiore di un divano appoggiato sul pavimento. Se costruisci i modelli da solo, devi imparare a usare il software; se incarichi un artista, devi considerare i tempi di realizzazione.

Qui ci occupiamo di oggetti singoli. Il modello 3D da una foto non ricostruisce stanze arredate per intero. Per vendere mobili e complementi d'arredo, [come aggiungere modelli 3D ai prodotti Shopify](/it/guide/modelli-3d-shopify) porta il file fino alla scheda, e [vendere mobili vintage online](/it/guide/vendere-mobili-vintage) è dedicato ai pezzi unici.

## FAQ

### Bisogna imparare Blender per creare un modello 3D?

No: sia le app di scansione sia il metodo da immagine a 3D producono un modello senza alcuna modellazione.

Devi comunque saper valutare il risultato, perché controllare retro, texture e parti sottili è ciò che separa un modello utilizzabile da uno con errori evidenti. Imparare Blender conviene se ti servono spesso modelli dettagliati e modificabili di cose che non esistono ancora.

### Quanto tempo ci vuole per creare un modello 3D?

Dipende più dal metodo che dall'oggetto. Con l'IA da una foto devi soprattutto scegliere lo scatto e controllare il risultato. La fotogrammetria richiede una serie di scatti e la successiva elaborazione. Se modelli in Blender, contano la complessità del pezzo e la tua esperienza con il programma. Gli artisti indicano i propri tempi di consegna.

### Si può creare un modello 3D da una sola foto?

Sì, con uno strumento da immagine a 3D, che stima i lati che la fotocamera non ha visto. Il risultato conserva la forma generale e i materiali di un prodotto reale, mentre il retro e i dettagli fini sono stime da controllare. Funziona meglio con uno scatto nitido a tre quarti di un solo oggetto, su sfondo semplice.

### A cosa serve un modello creato da una foto?

Serve a mostrare l'aspetto di un oggetto sullo schermo: puoi ruotarlo, guardare i fianchi e controllare il retro. Easy Render esporta GLB e USDZ per il web e la realtà aumentata, e OBJ, FBX e BLEND per chi continua a modificare il modello. Prima di usarlo, confronta il retro e i fianchi con il prodotto.

### In che formato deve essere un modello 3D?

GLB per il web, Android e la maggior parte degli strumenti 3D, e USDZ per la realtà aumentata su iPhone e iPad. Per le schede prodotto tienili entrambi. Se una piattaforma o un'altra app chiede qualcos'altro, converti il GLB in Blender invece di rifare il modello da zero con un altro metodo.
