---

group: "sketch-to-3d-model"
topic: making
title: "Da schizzo a modello 3D: trasforma il disegno di un mobile"
description: "Dal disegno di un mobile al modello 3D: quale vista disegnare, come scansionarla e quando usare l’IA, ricalcare in Blender o SketchUp, o passare al CAD."
date: 2027-01-21
updated: 2027-01-21
author: Jorge Rodríguez
authorType: person
keyword: "da disegno a 3d"
cta: "Disegna il tuo mobile di tre quarti, scansiona il foglio in piano e guarda il mobile in nove viste nell’anteprima gratuita prima di cambiare anche una sola linea."
---

Per passare da schizzo a modello 3D, disegna un solo mobile su un foglio pulito, scansionalo in piano e scegli la strada. Con l’IA vedi presto l’idea da un disegno di tre quarti; per controllare la forma, ricalca vista frontale e laterale in Blender o SketchUp. Se qualcuno costruirà il mobile dal file, usa il CAD (disegno tecnico al computer).

![Illustrazione di una sedia a dondolo, metà in frassino chiaro e metà in argilla grigia sotto un reticolo bianco](/blog/illustrations/sketch-to-3d-model/hero.webp "Illustrazione, non un risultato di Easy Render: una sedia a dondolo in frassino chiaro, metà finita e metà reticolo 3D.")

Questa guida è per un mobile che non esiste ancora. Se puoi fotografarlo, parti da [come ottenere il modello 3D di un mobile da una foto](/it/guide/modello-3d-mobile-da-foto). Se hai solo l’idea e nessun disegno, [ChatGPT può disegnare una prima immagine di riferimento](/it/guide/chatgpt-modelli-3d).

## Quale disegno ti serve?

Dipende da chi lo deve leggere. **Il nostro consiglio: dai all’IA un disegno di tre quarti e ricalca da una vista frontale e una laterale.** Il primo mostra tre facce in una sola immagine; le altre due, disegnate dritte e senza prospettiva, conservano larghezze e altezze.

| Disegno             | Cosa mostra                                                        | Usalo per                                       | Non usarlo per                                                                               |
| ------------------- | ------------------------------------------------------------------ | ----------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Vista di tre quarti | Il fronte, un fianco e il piano insieme, quindi la profondità c’è  | L’IA, che ricava il volume da una sola immagine | Ricalcare. Il lato lontano è disegnato più piccolo, quindi dalle sue linee non ricavi misure |
| Vista frontale      | Larghezza, altezza e posizione di gambe, cassetti e ripiani        | Ricalcare e controllare le proporzioni          | L’IA, se è l’unico disegno. Non dice nulla della profondità                                  |
| Vista laterale      | Profondità, altezza e inclinazione di uno schienale o di una gamba | Ricalcare, insieme alla vista frontale          | L’IA, se è l’unico disegno                                                                   |

![Lo stesso tavolino disegnato due volte: in vista frontale e di tre quarti, con piano, fronte e fianco visibili](/blog/illustrations/sketch-to-3d-model/drawing-views.webp "Illustrazione: un tavolino, due disegni. I numeri contano le gambe visibili in ogni vista, due contro quattro; sul tuo disegno non metterli. Entrambi sono stati disegnati in Blender, non a mano.")

Se hai dieci minuti, fai due disegni: quello di tre quarti per l’IA e una vista frontale veloce. Quella frontale ti farà anche da righello più avanti, quando controllerai se il modello ha mantenuto le proporzioni.

## Cosa deve mostrare il disegno?

Ogni parte, chiusa e separata da quella accanto. Un disegno può essere bello e tralasciare comunque qualcosa che serve a un modello 3D, come la quarta gamba o il vuoto sotto il ripiano.

1. **Un solo mobile per foglio,** intero, con un po’ di bianco intorno.
2. **Contorni chiusi,** con una linea scura su carta bianca. Dove due parti si incontrano, disegna la giunzione.
3. **Tutte le gambe.** Se una si nasconde dietro un’altra, gira un po’ il mobile finché non si vede almeno un pezzetto di ognuna.
4. **I vuoti.** Disegna quello che ci vedresti attraverso: la gamba dietro, il bordo del ripiano, il pavimento.
5. **Nient’altro.** Cancella linee di costruzione, frecce, appunti e misure.
6. **I materiali su un altro foglio,** in una frase, per esempio "struttura in rovere oliato, seduta in corda intrecciata". Ti servirà se correggi le viste.

Se il retro conta e non è liscio, disegnalo su un secondo foglio. Tienilo per te, per confrontarlo con il retro del modello.

![Due disegni di un tavolino: uno pulito a linee chiuse, l’altro con linee aperte, misure scritte e uno sgabello accanto](/blog/illustrations/sketch-to-3d-model/drawing-ready.webp "Illustrazione: pronto da una parte, non pronto dall’altra. Chiudi le linee, togli le misure e lascia un solo mobile sul foglio.")

### Fai prima due controlli sulla carta

Non costano nulla e trovano gli errori quando basta ancora una gomma per correggerli.

**1. Fai contare qualcun altro.** Chiedi a una persona che non conosce la tua idea quante gambe, cassetti, ante e ripiani vede, e quali parti sono aperte. Se un numero non coincide con il tuo, quella parte non è chiara: ridisegnala.

**2. Scrivi il rapporto.** Misura la vista frontale con un righello e dividi la larghezza per l’altezza.

Prendi un tavolino che dovrà essere largo 50 cm e alto 55 cm: 50 ÷ 55 = 0,91. Se il tuo disegno è largo 10 cm e alto 11 cm, anche 10 ÷ 11 fa 0,91 e le proporzioni sono giuste.

Se invece il disegno dà 1,05, hai disegnato un tavolino più largo di quello che vuoi. Correggilo adesso e tieni da parte il numero per la fine.

## Come si scansiona un disegno per il 3D?

In piano, con luce uniforme e salvandolo come immagine. In una foto scattata di sbieco un lato del foglio sembra più lungo, e il mobile cambia forma insieme al foglio.

- **Scanner piano:** 300 dpi bastano. Un foglio A4 diventa un’immagine di circa 2480 × 3508 pixel.
- **iPhone o iPad:** apri una nota in Note, tocca il pulsante Allegato e poi **Scansiona documenti**, trascina gli angoli fino ai bordi del foglio e tocca **Salva la scansione**, come [spiega Apple](https://support.apple.com/it-it/108963).
- **Android:** apri l’app Google Drive, tocca **Fotocamera**, scatta la foto, correggi i bordi in **Ritaglia e Ruota** e salva. I [passaggi di Google](https://support.google.com/drive/answer/3145835?hl=it&co=GENIE.Platform%3DAndroid) ti lasciano scegliere `.jpg` al posto di `.pdf`: scegli `.jpg`.

Se ti ritrovi con un PDF, trasformalo in un’immagine prima di andare avanti. Su Mac aprilo con l’app Anteprima e scegli **File > Esporta**, con [JPEG o PNG](https://support.apple.com/it-it/guide/preview/prvw1012/mac) come formato. Altrove, apri il PDF in modo che il disegno riempia lo schermo e fai uno screenshot.

Poi ritaglia intorno al mobile con un po’ di margine, lascia almeno 800 pixel sul lato corto e alza il contrasto finché la carta è bianca e la linea più sottile si vede ancora. Misura di nuovo larghezza e altezza sullo schermo. Se il rapporto è cambiato, rifai la scansione.

## Meglio l’IA, Blender, SketchUp o il CAD?

Rispondi a due domande. Qualcuno costruirà il mobile da questo file? Sai già modellare in 3D, o vuoi imparare?

![Schema di scelta: le misure esatte portano al CAD, modellare da te porta a ricalcare, vedere presto l’idea porta all’IA](diagram:sketch-route "Schema: due domande decidono la strada, e la prima è se qualcuno costruirà il mobile da questo file.")

| Strada                | Cosa devi saper fare                                       | Cosa ottieni                                                               | Scegline un’altra se                                           |
| --------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------- |
| IA                    | Scansionare un disegno e confrontare le viste              | Un modello con texture da mostrare, mettere su una pagina o vedere in casa | Ti servono misure esatte, o un file da cui produrre il mobile  |
| Ricalcare in Blender  | Le basi della modellazione, o avere pazienza per impararle | Un modello pulito, con tutte le curve che sai costruire                    | Non hai mai aperto un programma 3D e ti serve questa settimana |
| Ricalcare in SketchUp | Disegnare facce e tirarle fino a farne dei solidi          | Un modello ordinato di un mobile a linee dritte: tavoli, scaffali, armadi  | Il mobile è imbottito o pieno di curve                         |
| CAD                   | Lavorare con misure digitate                               | Un modello con le misure che hai scritto tu                                | Stai ancora cambiando idea, o il disegno non ha misure         |

In CAD ogni parte nasce da una misura che digiti. **L’IA è la strada sbagliata se ti servono misure esatte o un file da cui produrre il mobile.** Un modello generato dà al laboratorio l’aspetto: la forma, le proporzioni, il materiale.

Per costruirlo, al laboratorio serve un disegno quotato, cioè con le misure scritte sopra. Quello esce dal CAD o dalle mani di chi lo disegna.

Puoi anche combinarle. Usa l’IA per decidere tra due idee, poi ricalca la vincente o disegnala in CAD. Le strade per gli oggetti che esistono già, come la scansione, sono in [come creare un modello 3D](/it/guide/come-creare-un-modello-3d).

## Come trasformi un disegno in un modello 3D con l’IA?

Carica il disegno di tre quarti dove caricheresti una foto e controlla le viste prima di creare il modello. Questi sono i passaggi su Easy Render, con un account gratuito e senza carta per l’anteprima.

1. **Fai clic su Carica una foto** e scegli la scansione: JPEG, PNG, WebP o AVIF. L’anteprima parte appena scegli il file.
2. **Crea il tuo account gratuito** per vedere il risultato. Non serve la carta.
3. **Guarda le nove viste:** otto intorno al mobile e una dall’alto. Il disegno viene letto come il progetto di un oggetto solido, quindi le viste dovrebbero mostrare un mobile con le sue ombre e non tratti di matita.
4. **Conta di nuovo, vista per vista.** Usa i numeri del controllo sulla carta: gambe, cassetti, ripiani, vuoti.
5. **Guarda il retro.** Il tuo disegno non lo mostra, quindi quello che vedi è una proposta. Confrontalo con il secondo foglio, se l’hai fatto.
6. **Correggi prima di creare il modello.** Con **Correggi una vista** fai clic su un punto e dici cosa cambiare lì. **Correggi le viste** le ridisegna tutte, e nel suo campo di testo puoi indicare il materiale, il colore o un vuoto che deve restare aperto. Vedi il costo in crediti prima di confermare.
7. **Fai clic su Crea il modello 3D.** Costa {{renderCredits}} crediti, che ti vengono restituiti se la creazione non riesce. I piani sono nella [pagina dei prezzi](/it/prezzi).

Puoi anche cambiare il disegno e caricarlo di nuovo: è quello che faremmo noi se una parte non è mai stata chiara sulla carta. Le anteprime gratuite hanno un limite giornaliero, quindi controlla prima il disegno con l’elenco qui sopra.

**Dagli una misura.** Apri la scheda **Dimensioni** e scrivi larghezza, profondità o altezza in centimetri. Se conosci l’altezza, scrivi quella: tutto il modello si ridimensiona in proporzione, e i file da scaricare e la realtà aumentata (AR) usano quella misura.

**Scaricalo.** Il GLB serve per il web, Android e quasi tutti i programmi 3D, l’USDZ per i dispositivi Apple. Il menu accanto al pulsante di download offre anche OBJ, FBX e BLEND, per continuare a modificarlo. Per SketchUp, segui i passaggi per [importare il GLB](/it/guide/importare-mobili-3d-sketchup).

## Come si ricalca un disegno in Blender?

Porta la vista frontale nel programma, imposta la sua misura una volta sola e costruisci il modello seguendo le linee. Blender è gratuito, e il suo manuale (in inglese) descrive le [immagini di riferimento](https://docs.blender.org/manual/en/latest/modeling/empties.html) proprio per questo. Qui trovi i nomi dell’interfaccia in italiano e, tra parentesi, quelli in inglese.

1. **Passa alla vista frontale** con `1` del tastierino numerico, o con **Vista > Punto di vista > Fronte (View > Viewpoint > Front)** se la tua tastiera non ce l’ha.
2. **Aggiungi il disegno** senza uscire da quella vista: **Aggiungi > Immagine > Riferimento (Add > Image > Reference)**, poi scegli il file. Se non è rivolto verso di te, eliminalo, torna alla vista frontale e aggiungilo di nuovo.
3. **Fai trasparire il modello.** Nella scheda **Dati Oggetto (Object Data)** dell’immagine imposta **Profondità (Depth)** su **Fronte (Front)**, spunta la casella **Opacità (Opacity)** e abbassa il valore. Lo consiglia il manuale stesso.
4. **Imposta la misura.** Calcola un solo numero, spiegato qui sotto, e scrivilo in **Dimensione (Size)**, al singolare, nella stessa scheda: è la grandezza dell’immagine.
5. **Aggiungi la vista laterale** allo stesso modo, da **Vista > Punto di vista > Destra (View > Viewpoint > Right)**, o `3` del tastierino. Calcola la sua **Dimensione (Size)** con la profondità del mobile al posto della larghezza. Poi premi `G` e spostala finché i piedi sono alla stessa altezza di quelli della vista frontale.
6. **Costruisci con cubi e cilindri** sopra le linee: piano, gambe, ripiano. Lascia per ultimi gli spigoli arrotondati e i materiali.

![Vista frontale in Blender: il disegno a linee di un tavolino, con piano e gamba sinistra già coperti da parallelepipedi](/blog/figures/sketch-to-3d-model/tracing-view.webp "Blender 5.2, vista frontale: il disegno in primo piano con opacità bassa e i primi parallelepipedi costruiti sotto le sue linee.")

**Il numero per Dimensione (Size).** Moltiplica la larghezza che vuoi per i pixel del lato lungo dell’immagine e dividi per i pixel occupati dal mobile:

> Dimensione (Size) = larghezza del mobile in metri × lato lungo dell’immagine in pixel ÷ larghezza del mobile in pixel

Nel disegno del nostro tavolino l’immagine è di 1200 × 1200 pixel, e il tavolino ne occupa 804 da un bordo all’altro. Dovrà essere largo 50 cm, quindi 0,50 × 1200 ÷ 804 = 0,746. Nei campi di Blender i decimali si scrivono con il punto: digita `0.746`.

Per leggere quei pixel, apri l’immagine in un programma che mostri le dimensioni di una selezione e traccia un riquadro da un bordo esterno del mobile all’altro. La larghezza del riquadro è il numero che ti serve.

Per verificare, aggiungi un cubo, premi `N` e imposta le sue **Dimensioni (Dimensions)**, al plurale, a 0,50 × 0,40 × 0,55 m. Nella vista frontale seleziona il disegno, premi `G` e spostalo finché bordo sinistro e piedi combaciano con il cubo. Devono combaciare anche il bordo destro e il piano; se non è così, correggi prima **Dimensione (Size)**.

Non ricalcare così una vista di tre quarti disegnata a mano. Tienila aperta accanto al programma e usala per guardare.

## Come si ricalca un disegno in SketchUp?

Stendi a terra la vista frontale, ricalca ogni parte come una faccia e tirala fino a farne un solido. Va bene per i mobili fatti di pannelli dritti.

I comandi sono quelli dell’interfaccia in inglese, con il nome italiano tra parentesi quando SketchUp lo pubblica. Alcune pagine collegate della sua guida sono ancora in inglese, anche nella versione italiana.

1. **Ritaglia prima il disegno.** SketchUp riduce ogni immagine sopra i [1024 × 1024 pixel](https://help.sketchup.com/it/sketchup/importing-and-exporting-image-files), quindi non sprecarli in carta bianca.
2. **Importalo:** **File > Import (Importa)**, poi **Use As Image**, l’opzione per usarlo come immagine. Fai clic una volta per il primo angolo e un’altra per quello opposto.
3. **Guardalo dritto dall’alto:** **Camera (Telecamera) > Standard Views (Viste standard) > Top (Dall’alto)**, con **Parallel Projection (Proiezione parallela)** attiva. Entrambe sono nei [passaggi di SketchUp per ricalcare](https://help.sketchup.com/it/sketchup/importing-and-using-2d-images).
4. **Imposta la misura.** Con lo [strumento Tape Measure (Metro a nastro)](https://help.sketchup.com/it/sketchup/scaling-your-model-or-parts-your-model) fai clic sui due estremi di una larghezza che conosci, digita quella vera, premi Invio e accetta il ridimensionamento.
5. **Ricalca una parte alla volta come forma chiusa** e dalle la sua profondità vera con [Push/Pull (Spingi/tira)](https://help.sketchup.com/it/sketchup/pushing-and-pulling-shapes-3d). Prima di ricalcare la successiva, trasformala in un [gruppo](https://help.sketchup.com/it/sketchup/grouping-geometry) con **Edit (Modifica) > Make Group (Crea gruppo)**, così le parti non si attaccano tra loro.
6. **Aggiungi quello che la vista frontale nasconde.** Copia le gambe davanti per fare quelle dietro.
7. **Metti in piedi il mobile.** Hai ricalcato il fronte da sdraiato, quindi seleziona tutto e giralo di 90° con lo [strumento Rotate (Ruota)](https://help.sketchup.com/it/sketchup/flipping-mirroring-rotating-and-arrays).

SketchUp può partire anche da un’immagine in prospettiva, con [Match Photo (Corrispondenza foto)](https://help.sketchup.com/it/sketchup/matching-photo-model-or-model-photo). Chiede angoli retti, una vista a circa 45° da uno spigolo, due punti di fuga e un’immagine non ritagliata. Uno schizzo a mano libera raramente li ha tutti e quattro, quindi ricalca la vista frontale.

## Come trasformi un disegno 2D quotato in un modello 3D?

In CAD, dove digiti ogni misura e usi il disegno solo come sfondo. Un disegno quotato è un disegno tecnico: i numeri contano più delle linee.

- **Fusion:** **Inserisci > Area grafica (Insert > Canvas)** mette l’[immagine su un piano](https://help.autodesk.com/cloudhelp/ITA/Fusion-Model/files/SLD-INSERT-CANVAS.htm): ti chiede l’immagine e un piano, quindi scegli quello frontale. Poi fai clic destro sull’immagine nella cartella **Aree grafiche (Canvases)**, scegli [**Calibra (Calibrate)**](https://help.autodesk.com/cloudhelp/ITA/Fusion-Model/files/SLD-SCALE-CANVAS.htm), fai clic su due punti e digita la distanza che li separa.
- **FreeCAD:** **File > Importa (Import)** trasforma l’immagine in un [piano immagine](https://wiki.freecad.org/Std_Import) (pagina in inglese). Fai doppio clic sul suo nome nell’elenco degli oggetti, scegli il piano frontale (XZ), premi **Calibra (Calibrate)**, indica due punti e inserisci la misura.

Calibra sulla misura più lunga scritta sul disegno, perché su una distanza grande un piccolo scarto pesa meno. Poi controllane una seconda. Se non concordano, fidati del numero scritto e non della linea.

Poi costruisci sopra l’immagine. Inizia uno schizzo sullo stesso piano, disegna il contorno di una parte, digita le sue misure vere e trasformalo in un solido con [**Estrudi (Extrude)**](https://help.autodesk.com/cloudhelp/ITA/Fusion-Model/files/SLD-EXTRUDE-SOLID.htm) in Fusion o **Estrusione (Pad)** in FreeCAD. Ripeti per ogni parte.

Se non è il tuo mestiere e devi consegnare il mobile a un laboratorio, [affidarti a un modellatore 3D](/it/confronti/modellatore-3d-o-ai) può essere la via più breve. Chiedi un disegno quotato oltre al modello.

## Come controlli il modello rispetto allo schizzo?

Con gli stessi due controlli che hai fatto sulla carta, nello stesso ordine.

1. **Conta.** Fai fare al modello un giro completo e conta gambe, cassetti, ante, ripiani e vuoti. Meglio ancora, chiedilo alla persona che ha contato sulla carta.
2. **Confronta il rapporto.** Apri il GLB in un visualizzatore che ne mostri le misure, come il nostro su `easyrender.ai/3d-viewer` (pagina in inglese), e dividi la larghezza del fronte per l’altezza. Il fronte può essere l’una o l’altra delle due misure a terra: guarda il modello per capire quale.

Per il tavolino, il disegno dava 0,91. Mettiamo che il modello misuri 52 cm di larghezza e 55 cm di altezza: fa 0,95, circa il 4% più largo del disegno.

Se quel 4% conta dipende dall’uso. Per mostrare un’idea, metti il modello accanto al disegno e decidi a occhio. Per un mobile che deve riempire una nicchia nel muro non affidarti a un rapporto: usa il CAD.

## Cosa va storto, e come si rimedia?

Parti dalla carta, perché è la cosa più facile da cambiare. Le righe sul disegno sono consigli nostri, non risultati di prove; le ultime due dipendono da come funzionano Blender e SketchUp.

| Cosa vedi                                                 | Cosa controllare per primo                               | Rimedio                                                                                           |
| --------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Una gamba in più o in meno                                | Una gamba era nascosta o aveva il contorno aperto        | Gira il mobile nel disegno finché si vedono tutte le gambe, e chiudi ognuna                       |
| Un vuoto diventa pieno                                    | Nel disegno niente dice che lì è vuoto                   | Disegna quello che ci si vede attraverso, o indica il vuoto in **Correggi le viste**              |
| Il materiale è sbagliato                                  | Il disegno è fatto solo di linee                         | Indica materiale e colore in **Correggi le viste**                                                |
| Sul mobile compaiono appunti o frecce                     | Erano sul disegno                                        | Cancellali e rifai la scansione                                                                   |
| Il mobile è più largo o più basso di come l’hai disegnato | Il foglio è stato fotografato di sbieco                  | Scansionalo in piano, correggi gli angoli e controlla il rapporto                                 |
| Al caricamento leggi che l’immagine sembra vuota          | Le linee sono troppo chiare                              | Ripassale con una penna scura o alza il contrasto                                                 |
| Due mobili attaccati                                      | Due disegni sullo stesso foglio                          | Ritaglia e caricane uno alla volta                                                                |
| Il retro non è come lo immaginavi                         | La vista di tre quarti non lo mostra                     | Correggi la vista posteriore prima di creare il modello                                           |
| In Blender il disegno sparisce quando giri la vista       | L’immagine è impostata per apparire solo in alcune viste | In **Mostra in (Show In)** attiva **Prospettiva (Perspective)** e disattiva **Only Axis Aligned** |
| In SketchUp le linee sono sfocate                         | L’immagine superava 1024 × 1024 pixel ed è stata ridotta | Ritaglia intorno al mobile e importala di nuovo                                                   |

## FAQ

### Va bene uno schizzo a matita o serve l’inchiostro?

Per ricalcare la matita va bene, perché ti basta vedere le linee. Per l’IA il nostro consiglio è darle il contorno più chiaro possibile: ripassa le linee definitive con una penna scura, cancella il resto e alza il contrasto. Se le linee sono molto chiare, il caricamento può essere rifiutato come immagine vuota.

### L’IA legge le misure scritte sul mio disegno?

Ti consigliamo di cancellarle prima della scansione, così restano solo le linee del mobile. Su Easy Render scrivi larghezza, profondità o altezza nella scheda Dimensioni, e i file le usano. Se ogni misura deve essere esatta, lavora in CAD e scrivile lì una per una, con il disegno come sfondo.

### Posso trasformare uno schizzo in un modello 3D gratis?

Sì, se modelli tu: Blender e FreeCAD sono gratuiti, ed entrambi possono tenere il tuo disegno come sfondo. Con l’IA, su Easy Render l’anteprima a nove viste è gratuita, con un account e senza carta, fino a un limite giornaliero. Correggere una vista o creare il file 3D costa crediti.

### Quale file scarico per continuare a modificarlo?

Per Blender prendi il BLEND, o il GLB se vuoi un file che si apra anche in altri programmi. Per SketchUp usa il GLB se hai un piano Pro o Studio sul desktop, versione 2024 o successiva, e lascia FBX e OBJ ai programmi che li chiedono. Conserva una copia intatta e modificane una seconda.
