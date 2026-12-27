---

group: "3d-product-rendering"
topic: making
title: "Rendering di prodotto: costo per immagine e guida a Blender"
description: "Quanto costa un rendering di prodotto in quattro listini pubblici, quando conviene una foto e come fare il tuo primo rendering in Blender, passo passo."
date: 2027-02-02
updated: 2027-02-02
author: Jorge Rodríguez
authorType: person
keyword: "rendering prodotto"
cta: "Non hai ancora un modello 3D per il rendering? Carica una foto del prodotto e guarda l’anteprima gratuita da ogni lato, con un account gratuito e senza carta."
---

Il rendering di prodotto crea un’immagine fissa del tuo prodotto da un modello 3D, senza fotocamera. In quattro listini pubblici costa da 1 € a 250 £ per immagine su sfondo neutro, e tutti e quattro indicano a parte il prezzo del modello 3D. Se il modello ce l’hai già, puoi fare l’immagine tu in Blender, che è gratuito.

![Illustrazione di un paio di cuffie ad archetto, metà nei materiali finiti e metà in argilla grigia sotto un reticolo bianco](/blog/illustrations/3d-product-rendering/hero.webp "Illustrazione, non un risultato di Easy Render: cuffie ad archetto, metà finite e metà mesh 3D.")

Hai già un modello? Vai direttamente ai [passaggi in Blender](#come-si-fa-il-rendering-di-un-prodotto-in-blender).

## Che cos’è il rendering di prodotto?

È l’ultimo passaggio di una catena. Prima qualcuno costruisce il prodotto come modello 3D, con i suoi materiali; poi dispone le luci e una camera e ne ricava un’immagine. Quest’ultima parte puoi ripeterla quante volte vuoi, senza ricostruire il prodotto.

Gli studi la chiamano anche visualizzazione di prodotto o CGI di prodotto. Visualizzazione è la parola più ampia: può comprendere animazioni e visualizzatori 3D.

| Che cosa ordini   | Che cosa ricevi                       | A che cosa serve                       |
| ----------------- | ------------------------------------- | -------------------------------------- |
| Modello 3D        | Un file, per esempio un GLB           | AR, visualizzatore 3D e tutti i render |
| Render            | Una sola immagine fissa, JPG o PNG    | Schede prodotto, cataloghi, pubblicità |
| Visualizzatore 3D | Il modello sulla tua pagina, che gira | Far guardare il prodotto da ogni lato  |

La differenza conta quando chiedi un prezzo. «Un render» è una sola immagine, e parte da un modello che qualcuno deve costruire o che esiste già.

## Quanto costa un rendering di prodotto?

Abbiamo letto questi listini il 26 dicembre 2026. Sono prezzi di partenza o fasce di prezzo pubblicati, ognuno nella sua valuta. Nessuno comprende le imposte.

| Studio                                                                        | Sfondo neutro, per immagine                                        | Il modello 3D è compreso?                                         | In una scena, per immagine       |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------- | -------------------------------- |
| [Navir](https://navir.studio/3d-product-rendering-cost), Regno Unito          | Da 250 £ la prima vista, da 120 £ ogni vista in più                | No: da 450 £ a prodotto, una volta sola, se hai i file CAD        | Da 750 £                         |
| [Render Roll](https://renderroll.com/uk/product-rendering-cost/), Regno Unito | Da 90 £ per tre immagini di un prodotto semplice, circa 30 £ l’una | No: da 150 £ per uno semplice                                     | Su preventivo                    |
| [Marjoram Studio](https://www.marjoramstudio.com/pricing/), Polonia           | Da 35 € a 150 €                                                    | È una voce a parte: da 35 € a 350 €                               | Da 140 € a 470 €                 |
| [Lampyre](https://www.lampyre.net/en/tarifs/), Francia                        | Da 1 € a 5 €                                                       | No: il modello deve esistere già. Da 25 € a 50 € per uno semplice | Da 5 € a 10 €, rifinita con l’IA |

Quattro listini sono esempi, non il prezzo di mercato. Per uno sguardo più ampio, il fornitore 3Dstudio.co ha pubblicato [un suo studio sui prezzi pubblicati](https://3dstudio.co/blog/3d-rendering-cost-study-2026/), raccolti a ottobre 2026.

Per un’immagine di prodotto indica una mediana di 260 €, e metà delle sue fonti sta tra 163 € e 370 €. Il dato si basa su otto fonti appena, quindi prendilo come un’indicazione di massima.

### Come si calcola il costo reale per immagine?

Somma tutto quello che pagherai per un prodotto, poi dividi per le immagini che userai. Ecco il conto con i prezzi di partenza di Navir, i più alti dei quattro, imposte escluse.

1. **Scrivi il costo una tantum.** Il modello: 450 £, se puoi mandare i file CAD, cioè i disegni tecnici digitali del tuo produttore.
2. **Aggiungi la prima vista:** 250 £.
3. **Aggiungi le altre viste.** Per quattro immagini te ne servono altre tre: 3 × 120 £ = 360 £.
4. **Fai la somma:** 450 £ + 250 £ + 360 £ = 1.060 £.
5. **Dividi per il numero di immagini:** 1.060 £ ÷ 4 = 265 £ l’una.

| Immagini dello stesso prodotto | Totale  | Per immagine |
| ------------------------------ | ------- | ------------ |
| 1                              | 700 £   | 700 £        |
| 4                              | 1.060 £ | 265 £        |
| 10                             | 1.780 £ | 178 £        |

È il modello a rendere cara un’immagine sola; su dieci, il suo costo si divide. Fai lo stesso conto con ogni preventivo, e usa il numero di immagini che pubblicherai davvero. Se hai già un modello utilizzabile, salta il punto 1.

Alcune offerte mettono tutto insieme. Marjoram Studio propone un progetto pilota per l’arredamento a 450 €, imposte escluse: un pezzo in quattro tessuti, con il suo modello e una sola angolazione, quindi quattro immagini a 112,50 € l’una. Per il prezzo del solo modello, vedi [quanto costa il modello 3D di un prodotto](/it/guide/costo-modello-3d-prodotto).

### Che cosa chiedere allo studio?

Due prezzi «per immagine» possono nascondere lavori molto diversi. Manda lo stesso messaggio a ogni studio, compila le parti tra parentesi quadre e confronta le risposte riga per riga.

```text Messaggio per uno studio di rendering
Buongiorno,
vorrei un preventivo per dei rendering di prodotto.

Prodotto: [nome, misure, materiali]
Posso mandarvi: [foto / file CAD / un modello 3D / un campione]
Immagini: [numero] viste su [sfondo bianco / una scena], [pixel] px
Colori o finiture: [numero]

Potreste indicarmi separatamente il prezzo di:
1. Modello 3D, e se il file mi viene consegnato
2. Prima immagine e ogni vista in più
3. Ogni colore in più
4. Modifiche: quante revisioni sono comprese e quanto costano le successive
5. IVA o altre imposte

Mi confermate anche:
- quali file riceverò (JPG, PNG con sfondo trasparente)
- dove posso usare le immagini, e per quanto tempo
- se c'è un ordine minimo
- la data di consegna, calcolata da quando avrete tutto il mio materiale

Grazie e buon lavoro.
```

Se uno studio ti risponde con un totale unico, chiedi quali delle cinque righe comprende. È la riga che manca a far salire il prezzo più avanti.

## Quando conviene una foto?

Quando hai il prodotto in mano, ti servono poche immagini e non ne cambierai i colori. Un esempio pubblicato: il fotografo [Martin Edwards](https://martinedwards.photography/pricing/), nel Regno Unito, chiede 35 £ più IVA britannica per ogni immagine su sfondo bianco, per ordini da una a cinque. Quattro immagini costano quindi 140 £, imposte escluse.

Per quattro render con il loro modello, i listini qui sopra vanno dai 29-70 € di Lampyre, per un prodotto semplice, alle 1.060 £ di Navir. Quindi non dare per scontato che una delle due strade costi meno: chiedi entrambi i totali e confronta anche i lavori di esempio.

Per i listini di altri fotografi, vedi [quanto costa la fotografia di prodotto](/it/guide/prezzi-fotografia-prodotti).

| La tua situazione                                          | Comincia da                                   |
| ---------------------------------------------------------- | --------------------------------------------- |
| Hai il pezzo e ti servono poche immagini                   | Una foto                                      |
| Ogni pezzo è unico: vintage, fatto a mano, pietra naturale | Una foto proprio di quel pezzo                |
| Vendi su Etsy                                              | Una foto vera, con accanto dei render se vuoi |
| Il prodotto non è ancora stato realizzato                  | Un render, da disegni o file CAD              |
| Una sola forma in tanti colori o finiture                  | Un render, perché il modello si riusa         |
| Vuoi anche l’AR o un visualizzatore 3D                     | Un modello 3D, e i render che ne ricavi       |

**Etsy chiede una foto.** Ogni inserzione deve avere [almeno una foto non modificata dell’articolo reale](https://help.etsy.com/hc/it/articles/115015663347) su uno sfondo reale. Non deve essere per forza la prima immagine. Etsy dice che possono esserci eccezioni a seconda di ciò che vendi, e ha norme a parte per stampa su richiesta, articoli su misura, realizzati su ordinazione e digitali.

**Google chiede il prodotto esatto.** Le sue [regole per l’immagine principale](https://support.google.com/merchants/answer/6324350?hl=it) non parlano di render 3D. Rifiutano però mockup (Google li chiama «simulazioni») e illustrazioni che non mostrano il prodotto fisico, e chiedono un’immagine diversa per ogni colore o finitura. Ferramenta (utensili e materiali edili), veicoli e ricambi, e software possono usare un’immagine generica.

Quindi un render per Google deve corrispondere a quello che spedisci: stessa forma, stesso colore, stessa finitura. La dimensione minima è di 500 × 500 pixel per tutti i prodotti dal 31 gennaio 2027, e Google consiglia 1500 × 1500 o più.

Se l’immagine è stata creata con l’IA generativa, conserva nel file i metadati che lo dichiarano, perché Google li richiede. Chiedilo allo studio, dato che alcuni rifiniscono le scene con l’IA.

## Come si fa il rendering di un prodotto in Blender?

Ti servono Blender, che è gratuito ([la sua licenza riguarda il programma, non le tue opere](https://docs.blender.org/manual/it/latest/getting_started/about/license.html)), e un modello 3D del tuo prodotto in GLB. Alla fine avrai un JPG quadrato su bianco, con un’ombra morbida, pronto da caricare. Noi abbiamo usato Blender 5.2.3; in un’altra versione qualche nome può cambiare.

Qui trovi i nomi dell’interfaccia in italiano e, tra parentesi, quelli in inglese; le voci che Blender non traduce restano in inglese. Le schede a destra sono icone: fermaci sopra il puntatore per leggerne il nome. Scrivi i decimali con il punto, come nei passaggi.

Quando premi un tasto, tieni il puntatore sulla vista 3D, la grande area al centro. Su un portatile Mac, trascina due dita sul trackpad per ruotare la vista, e avvicinale o allontanale per lo zoom; con il mouse, premi la rotella e trascina per ruotare, e falla girare per lo zoom.

### 1. Importa il prodotto

1. Apri Blender e chiudi la finestra di benvenuto. Fai clic sul cubo, premi `X` e conferma per eliminarlo, fai lo stesso con la luce e tieni la camera.
2. Scegli **File > Importa (Import) > glTF 2.0 (.glb/.gltf)**, seleziona il tuo file e importalo. Non fare ancora clic sul modello: se è arrivato in più parti, ora sono tutte selezionate, e un clic ne lascerebbe una sola.
3. Scegli **Vista > Punto di vista > Fronte (View > Viewpoint > Front)**, poi **Vista > Zoom alla selezione (Frame Selected)**, così il prodotto riempie lo schermo. Se ne vedi il retro, premi `R`, poi `Z`, scrivi 180 e premi `Invio`. Le posizioni della luce, più sotto, valgono con il prodotto rivolto verso di te.
4. Premi `N`, apri la scheda **Elemento (Item)** e leggi **Dimensioni (Dimensions)**, in metri. Se il modello ha più parti, è la misura di una sola: apri il GLB nel nostro visualizzatore su `easyrender.ai/3d-viewer` (pagina in inglese), che mostra le misure del prodotto intero.
5. Se la misura è sbagliata, premi `S`, scrivi per quanto va moltiplicata, per esempio 0.1, e premi `Invio`. Poi scegli di nuovo **Vista > Zoom alla selezione**.
6. Premi `Z` e scegli **Material Preview** per vedere i colori.

### 2. Aggiungi il pavimento

1. Scegli **Aggiungi > Mesh > Piano (Add > Mesh > Plane)**. Nel piccolo pannello che si apre in basso a sinistra, imposta **Dimensione (Size)** a 10 m.
2. Il pavimento è ancora selezionato: visto di fronte, è la linea arancione. Se il prodotto galleggia o sprofonda, cambia **Posizione Z (Location Z)** del pavimento nella scheda **Elemento** finché si toccano. Per selezionare il pavimento più avanti, fai clic su **Piano (Plane)** nell’elenco in alto a destra.

### 3. Posiziona la camera

1. Nella scheda **Uscita (Output)**, a destra, imposta **Risoluzione X (Resolution X)** e **Y** a 2000.
2. Fai clic sulla camera. Nella sua scheda **Dati (Data)** imposta **Lunghezza Focale (Focal Length)** a 85 mm. Un obiettivo più lungo, da più lontano, deforma meno il prodotto: nella nostra prova il padiglione vicino delle cuffie appariva alto 1,17 volte quello lontano a 85 mm, e 1,79 volte a 24 mm.
3. Dalla vista frontale, scegli tre volte **Vista > Navigazione > Orbita a Destra (View > Navigation > Orbit Right)** e una volta **Orbita in Alto (Orbit Up)**: ogni volta la vista gira di 15°, così arrivi vicino all’angolazione delle nostre immagini (38° di lato e 9° dall’alto). Poi scegli **Vista > Allinea Vista > Allinea Camera Attiva alla Vista (View > Align View > Align Active Camera to View)**.
4. Nel pannello laterale apri la scheda **Vista (View)** e spunta **Camera to View**. Allontanati con lo zoom fino ad avere un po’ d’aria intorno al prodotto; per centrarlo, tieni premuto `Shift` mentre ruoti la vista. Poi togli la spunta, così la camera resta ferma.
5. Per tornare a guardare dalla camera più avanti, scegli **Vista > Camere > Camera Attiva (View > Cameras > Active Camera)**.

### 4. Aggiungi la luce

1. Scegli **Aggiungi > Luce > Area (Add > Light > Area)**. Nella scheda **Elemento** imposta **Posizione X (Location X)** a 0 e prendi Y e Z dalla tabella. La luce finisce davanti al prodotto e più in alto, a sinistra della camera.
2. Nella scheda **Dati (Data)** della luce, imposta **Dimensione (Size)** e **Potenza (Power)** dalla stessa riga.
3. **Puntala sul prodotto.** La luce è ancora selezionata, quindi tieni premuto `Shift`, fai clic sul prodotto e scegli **Oggetto > Traccia (Object > Track) > Track to Constraint**. Se hai perso la selezione, fai prima clic su **Area** nell’elenco in alto a destra.
4. Nella scheda **Mondo (World)** imposta **Colore (Color)** su bianco e **Intensità (Strength)** a 1. Il mondo è tutto ciò che circonda la scena: così ottieni lo sfondo bianco, e luce da ogni lato.

| Lato più lungo del prodotto | Posizione Y | Posizione Z | Dimensione | Potenza |
| --------------------------- | ----------- | ----------- | ---------- | ------- |
| 0,2 m                       | -0.36 m     | 0.44 m      | 0.4 m      | 5 W     |
| 0,3 m                       | -0.54 m     | 0.66 m      | 0.6 m      | 10 W    |
| 0,5 m                       | -0.9 m      | 1.1 m       | 1 m        | 28 W    |
| 1 m                         | -1.8 m      | 2.2 m       | 2 m        | 113 W   |
| 2 m                         | -3.6 m      | 4.4 m       | 4 m        | 454 W   |

Abbiamo regolato questi valori su cuffie larghe 0,21 m e verificato la regola a cinque volte quella misura; le altre righe sono calcolate. Valgono per un prodotto appoggiato al centro della scena. Una luce più piccola dà [un’ombra più dura](https://docs.blender.org/manual/it/latest/render/lights/light_object.html), quindi cambia una cosa alla volta.

### 5. Imposta il rendering

1. Nella scheda **Render** imposta **Motore di Rendering (Render Engine)** su **Cycles** e **Dispositivo (Device)** su **Elaborazione su GPU (GPU Compute)**, per usare la tua scheda grafica.
2. Se **Dispositivo** appare in grigio, scegli **Modifica > Preferenze > Sistema (Edit > Preferences > System)**. Sotto **Dispositivi Render Cycles (Cycles Render Devices)** scegli il tipo offerto dalla tua scheda grafica, poi spunta la scheda. Se non ne hai una, lascia **CPU**: funziona, solo più lentamente.
3. Sotto **Campionatura > Render (Sampling > Render)** imposta **Max Samples** a 64 e lascia attiva **Riduzione Rumore (Denoise)**.
4. Apri **Gestione Colore (Color Management)** e imposta **Vista (View)** su **Standard**. Con il valore predefinito, **AgX**, lo sfondo bianco esce grigio.
5. Fai clic sul pavimento. Nella scheda **Oggetto (Object)** apri **Visibilità (Visibility)** e spunta **Cattura Ombre (Shadow Catcher)**. Il pavimento sparisce dall’immagine e lascia solo la sua ombra.

### 6. Fai il render, controlla e salva

1. Scegli **Render > Renderizza Immagine (Render Image)** o premi `F12`. L’immagine si apre in una finestra a parte.
2. Guardala al 100%, accanto a una foto del prodotto vero. Controlla la sagoma, il colore, i riflessi e l’ombra sotto la base.
3. Se un lato chiaro si perde nello sfondo, abbassa la **Potenza** della luce e rifai il render. Un prodotto bianco può richiedere 0: il mondo bianco continua a illuminarlo.
4. Nella finestra dell’immagine scegli **Immagine > Salva Come (Image > Save As)**. Imposta il formato **JPEG**, scegli una cartella e salva.
5. Apri il JPG fuori da Blender e controlla che sia quello giusto. Poi salva la scena con **File > Salva (Save)**, per usare la stessa luce con il prossimo prodotto.

Prima di pubblicarla, falla approvare a qualcuno che conosce il prodotto. Se vuoi che sia un agente IA a preparare la scena, vedi [come usare Blender MCP con Claude](/it/guide/blender-mcp-claude).

## Che cosa cambia la luce in un rendering?

Quasi tutto nell’atmosfera, e niente nel prodotto. Abbiamo illuminato due volte le stesse cuffie, con la stessa camera e gli stessi materiali.

![Le stesse cuffie in due render: luminose su sfondo bianco, e scure su un pavimento nero con una luce dietro](/blog/illustrations/3d-product-rendering/two-lights.webp "Illustrazione: le stesse cuffie e la stessa camera con due schemi di luce. Blender 5.2.3, Cycles, 64 campioni con Riduzione Rumore.")

|                 | Chiara e uniforme                                     | Scura e drammatica                                                                                       |
| --------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Sfondo          | Bianco, e il mondo bianco schiarisce le ombre         | Pavimento quasi nero che sfuma nel nero                                                                  |
| Luce principale | Quella della tabella: grande il doppio del prodotto   | Stesso posto, metà di quella dimensione, 1,6 volte la potenza                                            |
| Controluce      | Nessuno                                               | Grande quanto il prodotto, 0,8 volte la potenza della tabella                                            |
| Che cosa vedi   | Ogni parte è leggibile, con un’ombra chiara e morbida | Ombre profonde, un bordo luminoso sull’archetto, la grana della pelle e il metallo spazzolato in risalto |
| Usala per       | Schede prodotto e cataloghi                           | Una copertina, una campagna, un dettaglio                                                                |

![Schema: il set chiaro e quello scuro visti dall’alto, con la camera, le luci e un cartoncino nero intorno alle cuffie](diagram:light-setup "Schema: i due set visti dall’alto, in proporzione. Il cartoncino nero serve solo a dare al metallo qualcosa da riflettere.")

**Il tuo prodotto ha parti in metallo?** In una scena bianca il metallo riflette il bianco e sembra piatto. Fai come noi nell’immagine chiara:

1. Aggiungi un piano con **Dimensione (Size)** pari al lato più lungo del prodotto. Nella scheda **Materiale (Material)** fai clic su **Nuovo (New)** e scegli un **Colore Base (Base Color)** nero.
2. Mettilo a sinistra dell’inquadratura. Per un prodotto da 0,2 m usa **Posizione (Location)** X -0.13, Y -0.25 e Z 0.1 m, e moltiplica tutti e tre i valori se è più grande. Poi puntalo sul prodotto, come hai fatto con la luce.
3. Guarda dalla camera. Se il piano si vede, spostalo più a sinistra.
4. In **Oggetto > Visibilità > Visibilità Raggio (Object > Visibility > Ray Visibility)** togli la spunta da **Ombra (Shadow)**, così non scurisce il pavimento.

Per provare la versione scura sulla stessa scena:

1. Fai clic sul pavimento e togli la spunta da **Cattura Ombre (Shadow Catcher)**. Nella sua scheda **Materiale** fai clic su **Nuovo** e scegli un **Colore Base** quasi nero; il nostro è 0.02 in rosso, verde e blu.
2. Nella scheda **Mondo** imposta **Intensità (Strength)** a 0. Il pavimento sfuma così nel nero, senza la linea dell’orizzonte.
3. Dimezza la **Dimensione** della luce principale. Per le nostre cuffie, la sua **Potenza** è passata da 5 W a 8 W.
4. Aggiungi una seconda luce ad area dietro il prodotto, della sua stessa grandezza. Imposta **Posizione Y** e **Z** al doppio del lato più lungo del prodotto, quindi 0.4 m per le nostre cuffie, e **Potenza** a 4 W. Puntala allo stesso modo.
5. Sotto **Gestione Colore** riporta **Vista (View)** su **AgX**, che ammorbidisce i punti più luminosi.

Le stesse idee valgono con una fotocamera: vedi [come illuminare le foto di prodotto](/it/guide/illuminazione-fotografia-prodotto).

## Quanti campioni servono per un rendering di prodotto?

Usane 16 con **Riduzione Rumore (Denoise)** per una bozza e 64, sempre con **Riduzione Rumore**, per l’immagine finale. I campioni (samples) sono quante volte Blender calcola ogni punto dell’immagine: aumentarli dà [un’immagine più pulita e un’attesa più lunga](https://docs.blender.org/manual/it/latest/render/cycles/render_settings/sampling.html).

![Tre primi piani del bordo di una stessa ombra: granuloso a 16 campioni, quasi pulito a 256, liscio a 16 con Riduzione Rumore](/blog/illustrations/3d-product-rendering/shadow-samples.webp "Illustrazione: la stessa ombra ingrandita, a 16 campioni, a 256 campioni e a 16 campioni con Riduzione Rumore. Blender 5.2.3, Cycles.")

| Campioni | Riduzione Rumore | Tempo  | Il bordo dell’ombra             |
| -------- | ---------------- | ------ | ------------------------------- |
| 16       | No               | 1,3 s  | Grana evidente, irregolare      |
| 256      | No               | 10,4 s | Quasi pulito                    |
| 16       | Sì               | 5,5 s  | Pulito, leggermente ammorbidito |
| 64       | Sì               | 7,1 s  | Pulito                          |
| 256      | Sì               | 14,9 s | Pulito, sembra uguale a 64      |

È l’immagine scura a 2000 × 2000 pixel su un Apple M3 Max, con il suo chip grafico: il valore centrale di tre prove, con **Noise Threshold** disattivato perché i campioni restino fissi. I tuoi tempi saranno diversi, quindi confronta una riga con l’altra. Giudica l’ombra al 100%, perché la grana si vede prima lì.

## Come si ottiene uno sfondo bianco puro in Blender?

Tieni il mondo bianco e **Vista (View)**, sotto **Gestione Colore (Color Management)**, su **Standard**. Questa impostazione, che in inglese si chiama «view transform», è il modo in cui Blender trasforma la luce calcolata nei colori del tuo schermo, e cambia anche il bianco. In un file immagine il bianco puro vale 255.

![Le stesse cuffie con tre impostazioni di Vista: uno sfondo grigio, uno grigio chiarissimo e uno bianco](/blog/illustrations/3d-product-rendering/white-background.webp "Illustrazione: una sola scena, tre impostazioni di Vista. Lo sfondo vale 197 con AgX, 239 con Khronos PBR Neutral e 255 con Standard.")

| Vista (View)            | Sfondo bianco, su 255 | A che cosa serve, secondo Blender                                    |
| ----------------------- | --------------------- | -------------------------------------------------------------------- |
| AgX, quella predefinita | 197                   | Risultati fotografici, con colori accesi più morbidi                 |
| Khronos PBR Neutral     | 239                   | Conservare il colore proprio del materiale, per immagini di prodotto |
| Standard                | 255                   | Nessuna conversione in più                                           |

Gli usi vengono dal [manuale di Blender](https://docs.blender.org/manual/it/latest/render/color_management/displays_views.html). **Standard** può bruciare le parti chiare, quindi tieni la luce abbastanza bassa da vederne i dettagli. Qualunque scelta tu faccia, mantienila per tutto il catalogo.

**È bianco fino al bordo?** Apri il JPG in un programma di fotoritocco e fai clic sugli angoli e sui bordi con il contagocce. Nel nostro gli angoli in alto valgono 255, quelli in basso da 248 a 250, e il bordo 219 dove arriva l’ombra.

Se un canale di vendita vuole il bianco puro ovunque, fai clic sul pavimento, vai in **Oggetto > Visibilità > Mostra in (Show In)** e togli la spunta da **Renders**. Poi imposta **Esposizione (Exposure)** a 0.1 sotto **Gestione Colore** e rifai il render. A quel punto il nostro JPG dava 255 fino ai bordi, ma il prodotto non aveva più l’ombra.

**Ti serve lo sfondo trasparente?** Così potrai mettere il prodotto su un altro colore più avanti, ombra compresa.

1. Lascia il pavimento su **Cattura Ombre (Shadow Catcher)**.
2. Nella scheda **Render** apri **Film** e spunta **Trasparente (Transparent)**.
3. Fai il render, scegli **Immagine > Salva Come (Image > Save As)** e salva in **PNG** con colore **RGBA**.

Per una scheda prodotto su bianco usa il JPG. Quando abbiamo messo il nostro PNG sul bianco, l’ombra è risultata molto più scura: 60 nel punto più scuro, contro 126 nel JPG. Etsy [non supporta i PNG trasparenti](https://help.etsy.com/hc/it/articles/115015663347): quelle parti appaiono nere.

Con una fotocamera il problema è un altro, e lo trovi in [come fare foto di prodotto con sfondo bianco](/it/guide/foto-prodotto-sfondo-bianco).

## Come si comincia se hai solo una foto?

Prima ti serve il modello. [Come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le strade per averne uno. Con Easy Render parti da una sola foto del prodotto.

1. **Fai clic su [Carica una foto](/it#try)** e scegline una nitida. L’anteprima parte da sola, entro un limite giornaliero.
2. **Crea il tuo account gratuito** per vedere il risultato. Non serve la carta.
3. **Controlla le nove viste.** Se qualcosa non va, usa **Correggi le viste** o **Correggi una vista**; prima vedi quanto costa.
4. **Fai clic su Crea il modello 3D.** Costa {{renderCredits}} crediti, che ti vengono restituiti se la creazione non riesce. I piani sono nella [pagina dei prezzi](/it/prezzi).
5. **Scrivi la larghezza, la profondità o l’altezza reale nella scheda Dimensioni**, in centimetri, e fai clic su **Salva dimensioni**. Il file che scarichi usa quella misura, così le dimensioni sono giuste anche in Blender.
6. **Scaricalo.** Per i passaggi qui sopra prendi il GLB. Trovi anche USDZ, OBJ, FBX e BLEND.

## Che cosa va storto e come si rimedia?

| Che cosa vedi                                    | Causa probabile                                                                        | Rimedio                                                                                                                                    |
| ------------------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Lo sfondo bianco è grigio                        | **Vista (View)** è su AgX, o il mondo è sotto 1                                        | Imposta **Vista** su **Standard** e l’**Intensità (Strength)** del mondo a 1                                                               |
| Si vedono il pavimento e la linea dell’orizzonte | **Cattura Ombre (Shadow Catcher)** è disattivato, o il motore è EEVEE, che non ce l’ha | Imposta **Cycles**, poi spunta **Cattura Ombre** sul pavimento                                                                             |
| Il prodotto galleggia                            | Non tocca il pavimento, o il pavimento è nascosto                                      | Guarda di fronte e correggi **Posizione Z (Location Z)** del pavimento                                                                     |
| C’è grana nell’ombra                             | Troppo pochi campioni, con **Riduzione Rumore (Denoise)** disattivata                  | Attiva **Riduzione Rumore**, o aumenta **Max Samples**                                                                                     |
| Un prodotto chiaro sparisce nel bianco           | Troppa luce                                                                            | Abbassa la **Potenza (Power)** della luce, fino a 0 per un prodotto bianco                                                                 |
| Il metallo sembra bianco e piatto                | Riflette una scena bianca                                                              | Metti un piano nero alla sua sinistra, fuori dall’inquadratura, senza la spunta su **Visibilità Raggio > Ombra (Ray Visibility > Shadow)** |
| La forma sembra stirata                          | Un obiettivo corto, molto vicino                                                       | **Lunghezza Focale (Focal Length)** a 85 mm, e la camera più lontana                                                                       |
| Il metallo sembra vernice                        | **Metallico (Metallic)** è a 0                                                         | Nella scheda **Materiale (Material)** portalo a 1                                                                                          |
| Pelle o tessuto sembrano plastica                | **Rugosità (Roughness)** è troppo bassa                                                | Alzala. La nostra pelle a 0.10 sembrava verniciata, a 0.44 giusta e a 0.70 gessosa                                                         |
| Ogni prodotto ha una tonalità diversa            | La luce o l’impostazione **Vista** sono cambiate da un’immagine all’altra              | Parti per ogni prodotto dalla stessa scena salvata                                                                                         |

Nella scheda **Materiale** un campo può mostrare un nome al posto di un numero. Vuol dire che il modello porta con sé una texture per quel valore, quindi lascialo com’è e controlla prima la luce.

## FAQ

### Rendering 3D e modellazione 3D sono la stessa cosa?

No, sono due lavori. La modellazione costruisce la forma e i materiali del prodotto e ti dà un file; il rendering aggiunge a quel file luce e camera e ti dà un’immagine. Modelli una volta e fai tutti i render che ti servono, ed è per questo che gli studi indicano due prezzi distinti.

### Quanto tempo ci vuole per un rendering di prodotto?

Con uno studio servono giorni: Navir parla di circa una settimana per i progetti standard, e Marjoram Studio di 5-10 giorni lavorativi. In Blender le nostre immagini hanno richiesto da 7 a 11 secondi l’una con il chip grafico, e quella scura circa 41 con il processore. Il tempo vero lo passerai sul modello e sulla luce.

### Posso usare un render 3D come immagine principale del prodotto?

Dipende dal canale: Etsy vuole almeno una foto non modificata nell’inserzione, anche se non al primo posto, con alcune eccezioni. Google chiede un’immagine dell’articolo esatto e non parla di render. Per ogni altro marketplace leggi le regole attuali sulle immagini prima di ordinare, e tieni pronta una foto vera.

### Il rendering 3D costa meno della fotografia di prodotto?

Dipende dal listino. Per quattro immagini, imposte escluse, il fotografo citato sopra chiede 140 £, mentre i render con il loro modello partono da 29 € per un prodotto semplice con Lampyre e da 1.060 £ con Navir. Un modello può servire anche per tanti colori e viste, quindi confronta il totale delle immagini che ti servono.
