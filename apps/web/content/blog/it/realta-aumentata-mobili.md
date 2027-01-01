---

group: "augmented-reality-furniture"
topic: stores
title: "Realtà aumentata per mobili: che cosa testare"
description: "Testa un mobile in realtà aumentata su iPhone e Android prima dei clienti: link del QR, orientamento, appoggio a terra e ritorno alla scheda prodotto."
date: 2026-12-01
updated: 2026-12-01
author: Jorge Rodríguez
authorType: person
keyword: "realtà aumentata mobili"
cta: "Parti da una foto nitida di un tavolo o di una poltrona, controlla l’anteprima gratuita delle angolazioni e prova il modello finito su due telefoni prima dei tuoi clienti."
---

La realtà aumentata permette a chi compra di posare il modello 3D di una sedia o di un tavolo sul proprio pavimento, attraverso la fotocamera del telefono. Prima di offrirla, prova un prodotto dall’inizio alla fine: il codice QR o il pulsante, il visualizzatore su iPhone e Android, l’appoggio a terra e il ritorno alla scheda prodotto.

![Illustrazione di una poltrona, la metà sinistra grigio pieno e la metà destra in argilla grigia opaca coperta da un sottile reticolo bianco, su fondo scuro](/blog/illustrations/augmented-reality-furniture/hero.webp "Illustrazione, non un risultato di Easy Render: una poltrona disegnata per metà come forma piena e per metà come superficie in argilla con reticolo.")

> **Parti da dove parte chi compra.** Apri la scheda prodotto come ospite, sul dispositivo che userebbe un cliente, e segui lo stesso pulsante o lo stesso codice QR che vedrà lui.

## Che cosa mostra a chi compra la realtà aumentata per i mobili?

Mostra il pezzo nella sua stanza: la forma, la finitura e l’effetto accanto al divano che ha già. Il telefono trova il pavimento, ci posa il modello, e il cliente ci gira intorno o lo sposta con un dito.

La grandezza dipende dalle misure. Se aggiungi la larghezza, la profondità o l’altezza del pezzo nella scheda Dimensioni di Easy Render, chi compra lo vede alle dimensioni reali che hai inserito. Senza misure la grandezza è arbitraria, e il cliente la regola stringendo o allargando due dita.

Se non sai ancora se questo tipo di AR fa per il tuo negozio, [la guida alla realtà aumentata nel retail](/it/guide/realta-aumentata-retail) lo confronta con gli altri tipi usati dai negozi, con la fonte di ogni esempio.

## Quale visualizzatore si apre su ogni telefono?

Ogni piattaforma ha il suo visualizzatore nativo, e ognuno vuole il suo file. [AR Quick Look](https://developer.apple.com/quick-look-gallery/) di Apple apre i file USDZ da Safari su iPhone e iPad. [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) di Google apre file GLB o glTF sui telefoni Android che supportano ARCore, cioè i Google Play Services per AR.

| Percorso sul dispositivo                  | File che apre | Che cosa controllare per primo                                      |
| ----------------------------------------- | ------------- | ------------------------------------------------------------------- |
| iPhone o iPad, Safari, Quick Look         | USDZ          | Il file si apre, mantiene la finitura ed è girato dal verso giusto  |
| Telefono Android con ARCore, Scene Viewer | GLB o glTF    | Il modello si carica da un link pubblico, senza login di mezzo      |
| Chrome su Android con WebXR               | GLB           | La sessione parte dentro la pagina e, chiusa, torna alla pagina     |
| Computer o telefono senza AR              | Nessuno       | Foto, misure scritte e comandi d’acquisto restano a portata di mano |

Quasi nessun negozio richiama questi visualizzatori a mano. Il componente open source [model-viewer](https://modelviewer.dev/examples/augmentedreality/) mostra un GLB nella pagina e, con `ar-modes="webxr scene-viewer quick-look"`, lo passa al percorso che il telefono supporta. Su iPhone gli serve un USDZ: un file separato indicato in `ios-src`, oppure uno che model-viewer crea dal GLB quando si tocca il pulsante.

Quindi prova la configurazione che pubblichi davvero. Un USDZ separato può allontanarsi dal GLB dopo una modifica, e uno convertito dipende dal convertitore. [Cos’è un file USDZ](/it/guide/file-usdz) spiega il lato Apple, e [che cos’è un file GLB](/it/guide/file-glb) descrive il file che leggono Android e il web.

## Passo 1: prova la scheda prodotto dal computer

Apri dal computer la pagina del modello e controlla che modello nel browser, nome del prodotto e codice QR corrispondano alla scheda. Se il prodotto ha varianti, cambia colore o finitura nel negozio e guarda di nuovo. Un codice QR che apre sempre il rovere standard quando il cliente ha scelto il noce è la svista più comune.

![Browser desktop con il modello di un tavolo in legno e un codice QR accanto](/blog/figures/augmented-reality-furniture/desktop-it.webp "Una pagina pubblica di un modello Easy Render in un browser desktop. Il tavolo gira in 3D e il codice QR apre la stessa pagina sul telefono.")

Poi inquadra il codice QR con la fotocamera del telefono e leggi l’indirizzo prima di aprirlo. Deve contenere il prodotto e la variante, e deve aprirsi senza login, perché né Quick Look né Scene Viewer riescono a caricare un file che ne sta dietro.

Lo stesso link funziona anche su carta se vendi ai negozi. La dimensione di stampa e il margine bianco del codice sono spiegati in [come fare un catalogo per l’ingrosso con un codice QR per pezzo](/it/guide/line-sheet-catalogo-ingrosso). Per cartellini, scatole o vetrine, [come stampare un codice QR per la realtà aumentata](/it/guide/qr-code-realta-aumentata) spiega quali dimensioni e quale carta scegliere e come fare una prova prima della tiratura.

## Passo 2: apri la pagina sul telefono

Sul telefono la pagina mostra prima il modello nel browser e un pulsante per aprire la fotocamera. Le pagine pubbliche dei modelli di Easy Render funzionano così, con un pulsante «Guardalo a casa tua» sotto il modello, e la stessa pagina risponde al codice QR del computer.

![Lo stesso tavolo in legno in un browser delle dimensioni di un telefono, con il pulsante Guardalo a casa tua sotto](/blog/figures/augmented-reality-furniture/phone-it.webp "La pagina pubblica del modello Easy Render in un browser delle dimensioni di un telefono, prima che si apra il visualizzatore AR nativo.")

Controlla che il pulsante compaia su un telefono che supporta la realtà aumentata e che resti nascosto, o lasci il posto alle foto, su uno che non la supporta. Poi toccalo su un iPhone con Safari e su un telefono Android con Chrome, perché sono i due percorsi che seguirà la maggior parte dei clienti.

## Passo 3: controlla il pezzo quando si apre la fotocamera

Scegli un pavimento libero e ben illuminato, e prendi nota di ogni dispositivo che provi. Questi sono i controlli, nell’ordine in cui li incontri:

1. Punta il telefono verso il pavimento e aspetta che il visualizzatore lo trovi. Una stanza buia o un pavimento lucido e uniforme possono impedirgli di trovare una superficie.
2. Posa il pezzo e confronta il suo fronte con la foto del prodotto. Deve guardare verso di te, non mostrare il fianco o il retro.
3. Guarda i piedi da vicino al pavimento. Devono toccare tutti terra, senza spazi sotto e senza affondare.
4. Giraci intorno e cerca un’inclinazione, un pannello posteriore mancante o una finitura che cambia con la luce della stanza.
5. Chiudi il visualizzatore e controlla di tornare alla stessa scheda prodotto, con la stessa variante ancora selezionata.

Per ogni prova annota telefono, browser, variante e che cosa hai visto. Una breve registrazione dello schermo di ogni difetto ti risparmia un giro di supposizioni più avanti.

## Che cosa va storto, e perché?

Quasi tutti i difetti in realtà aumentata vengono dal file, non dal telefono. La [specifica glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fissa le regole che ogni GLB segue: l’alto è +Y, il fronte del modello guarda verso +Z e un’unità corrisponde a un metro.

| Che cosa vedi                               | Causa più frequente                                                      | Che cosa correggere                                                                                                                               |
| ------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Il pezzo compare girato di lato             | Il fronte del modello non guardava verso +Z al momento dell’esportazione | Ruotalo in Blender, applica la rotazione ed esporta di nuovo                                                                                      |
| I piedi galleggiano sopra il pavimento      | Il punto più basso del modello sta sopra la sua origine                  | Sposta il modello in modo che la base poggi all’altezza zero                                                                                      |
| Il pezzo sembra minuscolo o enorme          | Il modello non ha misure, o le unità erano sbagliate in esportazione     | Per un modello Easy Render aggiungi le misure nella scheda Dimensioni; per gli altri controlla la scala in Blender, applicala ed esporta di nuovo |
| La finitura cambia da un telefono all’altro | USDZ e GLB sono nati da versioni diverse del modello                     | Crea l’USDZ dal GLB attuale e prova di nuovo entrambi                                                                                             |
| Si apre il colore sbagliato                 | Il codice QR o il pulsante puntano alla variante predefinita             | Collega ogni variante al suo modello e al suo link                                                                                                |
| La fotocamera non trova mai il pavimento    | Poca luce, pavimento lucido e uniforme o telefono senza AR               | Prova alla luce del giorno su un pavimento con texture e tieni le foto come alternativa                                                           |

Per leggere un file prima di pubblicarlo, aprilo in un visualizzatore 3D sul computer. Guarda da che parte è girato e se la base appoggia piatta prima di provarlo sul telefono. Se la finitura cambia tra iPhone e Android, [GLB o USDZ](/it/guide/glb-vs-usdz) spiega come tenere allineati i due file.

## Come torna chi compra alla scheda prodotto?

Il viaggio di ritorno è il punto in cui la realtà aumentata per i mobili perde gente. Entrambi i visualizzatori nativi si aprono fuori dalla pagina, quindi chi compra deve ritrovare il prodotto giusto, con la variante giusta, per acquistarlo.

Quick Look e Scene Viewer offrono ciascuno un aiuto. Quick Look può mostrare un banner con un tuo invito all’azione, come Aggiungi al carrello, impostato nel link all’USDZ. Scene Viewer accetta un `title` per il modello e un `link` che aggiunge un pulsante per tornare a una pagina scelta da te.

Qualunque cosa supporti la tua piattaforma, prova che chi compra possa chiudere il visualizzatore, aggiungere il pezzo al carrello e pagare senza ricaricare il modello. Se dalla vista della fotocamera serve più di un tocco, sistemalo prima di aggiungere la realtà aumentata al prossimo prodotto.

## Che cosa la realtà aumentata non può dire a chi compra?

La realtà aumentata mostra un modello, non il pezzo vero. La luce della stanza cambia l’aspetto di una finitura, lo schermo del telefono sposta i colori e il modello è fedele quanto il file da cui nasce.

Prima di pubblicare un modello, giralo e confronta retro e base con il pezzo vero. Come ogni metodo arriva a un modello è in [come creare un modello 3D](/it/guide/come-creare-un-modello-3d).

Easy Render consegna per ogni modello completato sia il GLB sia l’USDZ, con OBJ, FBX e BLEND come esportazioni aggiuntive, e la sua pagina pubblica porta già il pulsante per la realtà aumentata. Quanto costa un modello è nei [prezzi di Easy Render](/it/prezzi).

Tieni nella pagina, per ogni cliente, le foto originali, le misure scritte e l’elenco dei materiali. La realtà aumentata si aggiunge a queste informazioni e non le sostituisce mai. Che cosa deve contenere il resto della pagina è in [scheda prodotto per mobili](/it/guide/scheda-prodotto-arredamento).

## FAQ

### Le foto originali e le misure servono ancora?

Sì. La realtà aumentata mostra come potrebbe stare un pezzo in una stanza, ma le foto e la larghezza, la profondità e l’altezza misurate sono ciò che chi compra controlla prima di ordinare. Tienile legate alla variante selezionata, con l’unità di misura su ogni valore, e visibili per chi ha un telefono che non apre la realtà aumentata.

### Posso provare la realtà aumentata per mobili da un browser desktop?

In parte. Dal computer vedi se il modello nel browser si carica, se il nome del prodotto è giusto e se il codice QR apre la pagina corretta. Per posare il pezzo sul pavimento serve un telefono vero, quindi ripeti i controlli della fotocamera su un iPhone con Safari e su un Android con Chrome prima di mostrarla ai clienti.

### Quale file serve a ogni telefono per la realtà aumentata?

Un iPhone o un iPad hanno bisogno di un USDZ, che AR Quick Look apre da Safari. Un telefono Android con ARCore ha bisogno di un GLB o di un glTF, che aprono Scene Viewer o WebXR in Chrome. Tieni un solo GLB principale, ricava da lì l’USDZ e prova entrambi dopo ogni modifica, così le finiture non divergono mai.

### Che cosa deve vedere chi ha un telefono che non apre la realtà aumentata?

La stessa scheda prodotto, senza che manchi niente. Lascia visibili le foto originali, le misure e le opzioni del prodotto, e mostra il visualizzatore 3D nel browser se il telefono riesce a caricarlo. Poi controlla che chi compra possa comunque scegliere una variante e aggiungerla al carrello senza mai aprire la fotocamera.
