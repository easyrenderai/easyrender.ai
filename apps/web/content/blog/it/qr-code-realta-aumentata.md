---

group: "ar-qr-code"
topic: stores
title: "QR code in realtà aumentata: come crearlo e stamparlo"
description: "Crea gratis un QR code per la realtà aumentata e stampalo bene: dimensioni, margine bianco, carta, che cosa aprono iPhone e Android e un link che dura."
date: 2027-01-12
updated: 2027-01-12
author: Jorge Rodríguez
authorType: person
keyword: "qr code realtà aumentata"
cta: "Al codice serve un modello da aprire. Carica la foto di un prodotto, guarda gratis le sue nove viste e stampa il codice quando il pezzo ti convince."
---

Un QR code per la realtà aumentata è un normale codice QR che contiene l’indirizzo di una pagina web con il tuo modello 3D e un pulsante AR. Usa un indirizzo breve che controlli tu, stampalo largo almeno 20 mm con un bordo bianco netto e provane uno sulla carta definitiva prima di ordinare gli altri.

![Illustrazione di un cavalletto da tavolo in faggio con un cartoncino bianco, la metà sinistra finita e la metà destra in argilla grigia sotto un reticolo bianco](/blog/illustrations/ar-qr-code/hero.webp "Illustrazione, non un risultato di Easy Render: un cavalletto con un cartoncino vuoto, il posto dove andrà il tuo codice.")

Se ti servono solo i quadratini, Chrome, Edge e Inkscape [li creano gratis](#come-si-crea-gratis-un-qr-code-per-la-realta-aumentata). Un generatore di codici QR però non crea la realtà aumentata: quella sta nella pagina che il codice apre.

## Che cosa apre un QR code per la realtà aumentata?

Una pagina web. Il codice contiene solo una riga di testo e al resto pensa la pagina, che mostra il modello, il nome del pezzo e un pulsante che apre la vista con la fotocamera. Per questo la pagina deve funzionare sul telefono prima che tu stampi qualsiasi cosa.

Che cosa apre il pulsante dipende dal telefono. Un iPhone o un iPad con iOS 12 o successivo usa [Quick Look di Apple](https://developer.apple.com/augmented-reality/quick-look/), e un telefono Android che supporta i servizi AR di Google usa [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer). La guida sulla [realtà aumentata per i mobili](/it/guide/realta-aumentata-mobili) spiega che cosa controllare quando si apre la fotocamera.

Alla tua pagina servono quattro cose:

- **Il modello**, nella stessa finitura del pezzo a cui si riferisce il codice.
- **Un pulsante AR** visibile senza scorrere la pagina.
- **Il nome, una foto e le misure**, per chi ha un telefono senza AR.
- **Nessun login.** Apri la pagina in una finestra privata. Se chiede una password, la chiederà anche ai clienti.

Se hai un sito tuo, la guida su [come inserire un modello 3D nel sito](/it/guide/inserire-modello-3d-sito-web) ti dà il codice per quella pagina, pulsante AR compreso. Per il file che serve all’iPhone, leggi [cos’è un file USDZ](/it/guide/file-usdz).

Se il modello non ce l’hai ancora, Easy Render lo crea dalla foto di un prodotto. Vedi nove viste prima di pagare, con un account gratuito e senza carta di credito, e spendi {{renderCredits}} crediti solo quando lo crei; i piani li trovi nei [prezzi di Easy Render](/it/prezzi). La guida su [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le altre strade.

### Se il tuo modello è in Easy Render

Ogni modello completato ha la sua pagina AR: `https://easyrender.ai/ar/` seguito dall’ID del modello, cioè l’ultima parte del suo indirizzo nella tua Libreria. Sul telefono mostra il pezzo con il pulsante **Guardalo a casa tua**. Sul computer mostra il modello e un codice QR che apre la stessa pagina sul telefono.

- **Chi può aprirla.** I modelli creati nell’app web nascono privati, quindi puoi aprirla solo tu. Attiva **Mostra nella galleria pubblica** e chiunque inquadri il codice vede il pezzo. I modelli creati con l’integrazione di un negozio si condividono tramite link, senza comparire nella galleria.
- **Le dimensioni.** Aggiungi la larghezza, la profondità o l’altezza nella scheda **Dimensioni**, e l’AR mostra il pezzo alle dimensioni reali che hai inserito.
- **Il codice.** Per la stampa creane uno con il tuo indirizzo breve, come spieghiamo qui sotto. Fallo puntare alla scheda prodotto e da lì metti un link alla pagina AR: chi compra vede prima foto, prezzo e misure, e con un tocco ha il pezzo nella stanza. Non hai ancora una scheda prodotto? Fallo puntare alla pagina AR.

## Quale indirizzo va messo nel codice?

Un tuo indirizzo breve, uno per ogni pezzo e finitura. Quello che è stampato non si modifica più, quindi usa un indirizzo che controlli tu e decidi in seguito quale pagina apre.

![Un codice stampato apre il tuo indirizzo breve, poi la scheda prodotto, che sui telefoni apre l’AR oppure mostra il modello 3D](diagram:qr-link-path "Schema: la carta conosce solo il tuo indirizzo breve. Cambi la pagina a cui porta e tutti i codici stampati la seguono.")

| Indirizzo nel codice                                      | Quando usarlo                                             | A che cosa fare attenzione                                                           |
| --------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Il tuo indirizzo breve**, `https://example.com/p/T-014` | Quasi sempre, e per tutto ciò che stampi più di una volta | Devi mantenere il dominio e l’elenco degli indirizzi                                 |
| L’indirizzo della scheda prodotto                         | Una sola tiratura piccola, con un indirizzo già corto     | Se rinomini il prodotto, il codice smette di funzionare                              |
| Un indirizzo di un servizio QR che conta le scansioni     | Vuoi i suoi dati e accetti le sue condizioni              | Chiedi che fine fanno i codici stampati se smetti di pagare                          |
| Un link diretto al file AR o al visualizzatore            | Le tue prove                                              | Funziona su un solo tipo di telefono, quindi agli altri servirebbe un secondo codice |

Si imposta così:

1. **Scegli lo schema.** `/p/` più lo SKU, il tuo codice per quel pezzo: `/p/T-014`. Dai a ogni finitura il suo SKU, così il cartellino del noce non apre mai il tavolo in rovere.
2. **Collegalo alla pagina con un reindirizzamento,** una regola che manda da un indirizzo a un altro. Su Shopify e WordPress puoi aggiungerlo tu, come vedi qui sotto. Su qualsiasi altro sito, chiedi a chi lo gestisce di reindirizzare `/p/T-014` alla tua pagina con un [302, quello temporaneo](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302).
3. **Metti i parametri di campagna nella destinazione, non nel codice.** Il testo `utm_`, che dice alle statistiche da dove arriva una visita, rende più fitto il codice stampato. Può aggiungerlo il reindirizzamento.
4. **Apri l’indirizzo breve da un telefono** su cui non hai fatto l’accesso al tuo negozio.

**Su Shopify,** vai su **Content > Menus > URL redirects** e scegli **Create URL redirect** (sono i nomi del pannello in inglese). Scrivi `/p/T-014` in **Redirect from** e l’indirizzo della pagina in **Redirect to**, poi salva. Il modulo non ti chiede se vuoi un 301 o un 302, quindi salta quella scelta.

[La guida di Shopify](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect) dice che al vecchio indirizzo non deve esserci una pagina attiva, quindi un `/p/T-014` mai usato va bene. Avverte anche che i browser tengono in memoria i reindirizzamenti 301: dopo una modifica, un telefono che ha già inquadrato il codice può aprire ancora per un po’ la pagina vecchia.

**Su WordPress** basta un plugin come [Redirection](https://redirection.me/support/create-redirects/): nei dettagli del reindirizzamento imposta il codice HTTP su 302. Se non puoi impostare nessun reindirizzamento, pubblica la pagina direttamente all’indirizzo breve e non rinominarla mai.

## Come si crea gratis un QR code per la realtà aumentata?

Creane uno veloce per provare la pagina, e un secondo per la stampa. I passaggi qui sotto vengono dalla documentazione di ogni programma, letta a dicembre 2026. Non li abbiamo eseguiti noi, quindi un menu può avere un nome leggermente diverso.

### Quello veloce, dal browser

- **Chrome:** apri la pagina, clicca sul menu con i tre puntini, poi su **Trasmetti, salva e condividi > Crea codice QR**. I passaggi aggiornati sono nella [guida di Google](https://support.google.com/chrome/answer/9979877?hl=it&co=GENIE.Platform%3DDesktop).
- **Edge:** clicca con il tasto destro in un punto vuoto della pagina e scegli **Crea codice QR per questa pagina**, come [spiega Microsoft](https://explore.microsoft.com/it-it/edge/features/qr-code-generator).

Leggi l’indirizzo nel riquadro prima di scaricare il codice. Se hai aperto il tuo indirizzo breve, il browser ha già seguito il reindirizzamento e nel riquadro c’è quello lungo. In Chrome, scrivici sopra l’indirizzo breve.

Entrambi salvano un PNG, un’immagine fatta di punti, che va bene per una prova a schermo. Non mandarlo in stampa. Ridimensionare un codice in un programma di grafica [ne deforma i quadratini](https://www.qrcode.com/en/howto/trouble.html), e Chrome [ci disegna anche il suo dinosauro al centro](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/views/qrcode_generator/qrcode_generator_bubble.cc).

### Quello per la stampa, in formato vettoriale

Un file vettoriale, come un SVG o un PDF, contiene forme invece di punti e resta nitido a ogni dimensione. [Inkscape](https://inkscape.org/it/) è gratuito e ne crea uno:

1. Apri **Estensioni > Rendering > Codice a barre / Codice QR > Codice QR**. In alcune versioni il sottomenu si chiama solo **Codice a barre**. È una delle [estensioni incluse in Inkscape](https://inkscape-manuals.readthedocs.io/en/latest/extensions.html).
2. Cancella l’indirizzo di esempio in **Testo** e incolla il tuo indirizzo breve, senza spazi né righe vuote alla fine. Lascia **Dimensione, in unità quadretto** su **Automatico**.
3. Imposta **Livello correzione errore** su **M** e lascia disattivato **Inverti codice QR**.
4. In **Tipo disegno** scegli **Forme**, poi **Quadrato**. I quadrati semplici sono la scelta sicura.
5. Clicca su **Applica**. Il risultato include già il bordo bianco: il [codice dell’estensione](https://gitlab.com/inkscape/extensions/-/blob/master/render_barcode_qrcode.py) aggiunge quattro quadrati su ogni lato.
6. Clicca sul codice con lo strumento freccia. Nella barra sopra il disegno passa ai mm, chiudi il lucchetto tra larghezza e altezza e imposta la larghezza sullo **spazio totale** della tabella nella prossima sezione.
7. Con il codice ancora selezionato, scegli **Modifica > Ridimensiona pagina alla selezione**. La pagina si riduce alle dimensioni del codice, così il file misura esattamente quanto stamperai.
8. Salva in SVG o PDF e metti lo SKU nel nome del file: `T-014-qr.svg`. Inseriscilo nella grafica del cartellino alla sua dimensione originale, senza deformarlo.

La correzione degli errori aggiunge informazioni di riserva che permettono al telefono di leggere un codice rovinato. Ha quattro livelli, L, M, Q e H, che recuperano circa il 7, il 15, il 25 e il 30 per cento. M è [quello scelto più spesso](https://www.qrcode.com/en/about/error_correction.html), secondo DENSO WAVE, l’azienda che ha creato il codice QR.

Passa a Q per scatole e cartellini che si consumeranno con lo sfregamento. Con il nostro indirizzo di 27 caratteri non costa nulla: M e Q danno entrambi 29 quadrati. Con un indirizzo più lungo di solito i quadrati aumentano, quindi prima accorcia l’indirizzo e poi alza il livello.

## Quanto deve essere grande un codice QR stampato, e quanto bianco gli serve?

Stampalo largo almeno 20 mm, più il bianco intorno. Il numero da tenere d’occhio è la dimensione di ogni quadratino, che in tipografia si chiama **modulo**. Più testo metti nel codice, più quadrati si dividono la stessa larghezza.

![Un’etichetta QR stampata con un quadrato indicato, un bordo bianco largo quattro quadrati su ogni lato e la linea di taglio all’esterno](diagram:qr-print-anatomy "Schema: misura il codice, poi aggiungi il bianco. La linea di taglio va fuori da entrambi.")

Il bordo bianco fa parte del codice: al telefono serve per capire dove comincia. La regola è [quattro moduli su ogni lato](https://www.qrcode.com/en/howto/code.html), completamente liberi: niente testo, cornici, foto o bordo del foglio.

Abbiamo generato i codici di tre indirizzi di esempio e calcolato i millimetri. Ogni cella riporta la misura di un quadrato, il bianco su ogni lato e lo spazio totale.

| Indirizzo e livello | Quadrati per lato | Codice largo 20 mm       | Codice largo 25 mm       | Codice largo 30 mm       |
| ------------------- | ----------------- | ------------------------ | ------------------------ | ------------------------ |
| 27 caratteri, M     | 29                | 0,69 / 2,8 / **25,5 mm** | 0,86 / 3,4 / **31,9 mm** | 1,03 / 4,1 / **38,3 mm** |
| 49 caratteri, M     | 33                | 0,61 / 2,4 / **24,8 mm** | 0,76 / 3,0 / **31,1 mm** | 0,91 / 3,6 / **37,3 mm** |
| 112 caratteri, M    | 45                | 0,44 / 1,8 / **23,6 mm** | 0,56 / 2,2 / **29,4 mm** | 0,67 / 2,7 / **35,3 mm** |
| 112 caratteri, H    | 57                | 0,35 / 1,4 / **22,8 mm** | 0,44 / 1,8 / **28,5 mm** | 0,53 / 2,1 / **34,2 mm** |

Per qualsiasi altro codice, conta i quadrati lungo un lato e dividi la larghezza per quel numero: ottieni la misura di un quadrato. Il bianco è di quattro quadrati per lato, quindi lo spazio totale è la larghezza più otto quadrati. Con 33 quadrati a 20 mm, un quadrato misura 0,61 mm e il totale è 24,8 mm.

Due limiti ti aiutano a leggere la tabella:

- **Gli scanner dei negozi.** GS1, l’organizzazione che gestisce i codici a barre dei prodotti, fissa [0,396 mm come quadrato minimo e 0,495 mm come obiettivo](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) per i codici letti in cassa. I telefoni non sono casse, ma noi lo usiamo come soglia minima. L’ultima riga a 20 mm sta sotto.
- **La tua stampante.** DENSO WAVE chiede [almeno quattro punti di stampa per quadrato](https://www.qrcode.com/en/howto/cell.html): 0,17 mm su una laser a 600 dpi, ma 0,5 mm su una stampante per etichette a 200 dpi. Su quest’ultima un codice da 112 caratteri a livello M è troppo fitto a 20 mm e va bene a 25 mm.

Abbiamo cercato una regola che leghi la dimensione alla distanza di lettura e non abbiamo trovato nessuna fonte primaria, quindi non te ne diamo una. Attacca la stampa di prova nel punto in cui starà e inquadrala da dove si fermeranno le persone.

### Che cosa è successo quando abbiamo tolto il bianco

Abbiamo creato 24 codici a schermo, li abbiamo sfocati leggermente e li abbiamo letti con due programmi: Vision di Apple e OpenCV, che è gratuito. Un codice non si leggeva nemmeno in condizioni normali, quindi abbiamo contato gli altri 23.

Non era una prova su carta né con le fotocamere dei telefoni. Usala per capire quali errori lasciano meno margine.

| Bianco su ogni lato | Sfondo                        | Letti da Vision | Letti da OpenCV |
| ------------------- | ----------------------------- | --------------- | --------------- |
| Nessuno             | Bianco                        | 23 su 23        | 23 su 23        |
| Nessuno             | Marrone kraft                 | 23 su 23        | 10 su 23        |
| Nessuno             | Scacchi bianchi e neri        | 23 su 23        | 3 su 23         |
| Nessuno             | Nero                          | 23 su 23        | 0 su 23         |
| 1 quadrato          | Nero                          | 23 su 23        | 19 su 23        |
| 2, 3 o 4 quadrati   | Bianco, kraft, scacchi e nero | 23 su 23        | 23 su 23        |

![Un codice QR senza bordo bianco, con i quadrati esterni che si confondono con lo sfondo nero](/blog/illustrations/ar-qr-code/margin-none.webp "Illustrazione della nostra prova di lettura: nessun bianco intorno al codice, su nero. Vision lo ha letto e OpenCV no.")
![Lo stesso codice QR con un bordo bianco largo quattro quadrati, su sfondo nero](/blog/illustrations/ar-qr-code/margin-four.webp "Illustrazione della nostra prova di lettura: lo stesso codice con quattro quadrati di bianco. Lo hanno letto entrambi i programmi.")

**Il nostro consiglio:** lascia quattro quadrati. Sul nostro schermo ne bastavano due, ma gli altri due assorbono un taglio storto o la cornice aggiunta da un grafico. Con qualunque programma tu abbia creato il codice, conta i quadrati bianchi nel file e aggiungi quelli che mancano.

## Quali colori e quale carta funzionano?

Stampalo nero su bianco, su carta opaca. Se il nero stona con la tua grafica, usa un blu, un verde o un marrone molto scuro, che anche la [guida ai colori di GS1](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) indica tra i colori adatti.

- **Non invertire i colori.** GS1 accetta un codice chiaro su fondo scuro per gli scanner dei negozi. Nella nostra prova a schermo Vision li ha letti tutti e 23 e OpenCV nessuno, quindi non contare sul fatto che ogni lettore lo accetti.
- **Tienilo scuro, anche se a schermo i toni chiari funzionano.** Giallo, azzurro pastello e grigio su bianco hanno superato la prova in entrambi i programmi. La [guida alla stampa di GS1](https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/) dice comunque di evitare quadrati rossi, arancioni, gialli e pastello, e le sfumature. Carta, inchiostro e luci del negozio tolgono contrasto che lo schermo conserva.
- **Evita i riflessi.** La stessa guida sconsiglia lamine, inchiostri metallizzati o molto lucidi e materiali trasparenti. Se la tua scatola è in kraft, metallizzata o trasparente, stampa un riquadro bianco opaco grande quanto lo spazio totale e metti lì il codice.
- **Metti il logo accanto al codice.** GS1 sconsiglia di inserire un logo all’interno, perché conta come un danno. Se non puoi farne a meno, non superare un quarto della larghezza del codice e alza il livello a H.

Quel limite per il logo viene dalla nostra prova a schermo, non da una norma. Un segno al centro che copriva il 15 o il 25 per cento della larghezza ha superato la prova in entrambi i programmi. Al 35 per cento, Vision ne ha letti 17 su 23 e OpenCV 11.

## Dove conviene mettere il codice?

Su una parte piana e opaca di ciò che chi compra ha già in mano o davanti a sé. Le dimensioni qui sotto sono i nostri punti di partenza: confermale con la tua prova.

| Posto                     | Parti da                             | A che cosa fare attenzione                                                                                |
| ------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Cartellino                | Da 20 a 25 mm, livello M o Q         | Tieni il foro e il cordino fuori dal bianco                                                               |
| Catalogo                  | Da 20 a 25 mm, livello M             | Stai lontano dalla piega centrale e prova con il catalogo aperto                                          |
| Cartoncino su un supporto | 30 mm, livello M                     | Inclinalo in modo che le lampade non ci si riflettano                                                     |
| Vetrina                   | Più grande: decidilo dal marciapiede | I riflessi, di giorno e di sera                                                                           |
| Scatola                   | 25 mm o più, livello Q               | Una sola faccia piana, lontano da pieghe, giunzioni e nastro adesivo. Prova dopo averla chiusa e spostata |

Per la vendita all’ingrosso, la guida alla [line sheet](/it/guide/line-sheet-catalogo-ingrosso) mostra dove sta il codice in una scheda prodotto.

**Scrivi a che cosa serve il codice.** Un quadrato da solo non dà a nessuno un motivo per tirare fuori il telefono. Metti accanto una riga breve, fuori dal bianco, e aggiungi l’indirizzo scritto per chi non può inquadrare il codice:

> Inquadra il codice e guarda questo tavolino a casa tua: example.com/p/T-014

### Si può mettere un codice QR su una superficie curva?

Meglio di no. Su un barattolo, la base di una lampada o la gamba di un tavolo, appendi piuttosto un cartoncino piatto. La curva stringe i quadrati ai lati, e guardandola di sbieco è ancora peggio.

Se deve stare per forza sulla curva, fai in modo che tutta l’etichetta, bianco compreso, non superi **metà del diametro**. Nella nostra prova a schermo tutti i codici di quella larghezza si leggevano di fronte, con entrambi i programmi.

Su un oggetto di 60 mm vuol dire un’etichetta di 30 mm, in cui stanno un codice da 20 mm e il suo bianco. Su un oggetto di 30 mm non ci sta nulla di utile, quindi appendi un cartoncino.

La vista frontale è il caso facile. Viste da 20 gradi di lato, le stesse etichette larghe metà del diametro si leggevano ancora con Vision, mentre OpenCV non ne ha letta nessuna delle 23. Di lato, entrambi i programmi leggevano tutti i codici solo fino a un ottavo del diametro, troppo stretto per quasi tutti gli oggetti.

![Un codice QR su un’etichetta curva larga metà del diametro dell’oggetto, visto di fronte e solo leggermente ristretto](/blog/illustrations/ar-qr-code/curve-half.webp "Illustrazione della nostra prova di lettura: un’etichetta larga metà del diametro, vista di fronte. L’hanno letta entrambi i programmi.")
![Un codice QR su un’etichetta larga quasi quanto il diametro dell’oggetto, visto di lato, con il bordo destro schiacciato in linee sottili](/blog/illustrations/ar-qr-code/curve-full.webp "Illustrazione della nostra prova di lettura: un’etichetta larga circa quanto il diametro, vista da 20 gradi di lato. Non l’ha letta nessuno dei due programmi.")

## Come provi il codice prima di stampare tutta la tiratura?

Stampane uno, sulla carta definitiva, alla dimensione definitiva, con la macchina che farà il lavoro. La prova con carta e telefoni non l’abbiamo fatta, quindi questa è la lista che seguiremmo, non un risultato. Le soglie le abbiamo scelte noi.

1. **Misuralo.** Controlla con un righello la larghezza del codice e il bianco sui quattro lati. **Superato se** lo scarto dai tuoi numeri è di mezzo millimetro al massimo e nulla tocca il bianco.
2. **Mettilo al suo posto.** Sul cartellino, sulla scatola chiusa, nel catalogo aperto o in vetrina, con la luce che avrà.
3. **Inquadralo dieci volte con un iPhone e dieci con un telefono Android,** da dove si fermeranno le persone. Usa la normale app della fotocamera e ricomincia ogni volta da capo. **Superato se** legge dieci volte su dieci con entrambi, ogni volta entro tre secondi.
4. **Inquadralo di lato,** a circa 20 gradi da sinistra e da destra. **Superato se** si legge senza avvicinarsi. Su una curva non saltare questo passaggio.
5. **Ripeti una volta con i dati mobili,** a Wi-Fi spento. **Superato se** il modello compare entro dieci secondi.
6. **Tocca il pulsante AR.** **Superato se** vedi il pezzo giusto, nella finitura giusta, con le dimensioni che gli hai dato.
7. **Prova un telefono senza AR,** o un computer. **Superato se** la pagina mostra comunque il modello o una foto, il nome e le misure.

Se il codice non supera la prova, cambia una cosa sola e ristampa, in quest’ordine: più bianco, un punto più piano, un indirizzo più corto, un codice più grande.

Copia questo registro e compila una riga per telefono:

| Data | SKU   | Carta e finitura | Codice / spazio totale | Telefono | Letture su 10 | Lettura più lenta | Pezzo e finitura giusti | Firma |
| ---- | ----- | ---------------- | ---------------------- | -------- | ------------- | ----------------- | ----------------------- | ----- |
|      | T-014 |                  | 20 / 25,5 mm           |          |               |                   |                         |       |
|      | T-014 |                  | 20 / 25,5 mm           |          |               |                   |                         |       |

Poi manda il file alla tipografia con questa nota. Al posto di 25,5 metti lo spazio totale del tuo codice:

> Codice QR in formato vettoriale. Da stampare a 25,5 × 25,5 mm, bordo bianco compreso, nero su bianco, finitura opaca. Vi chiedo di non ridimensionarlo, di non cambiarne i colori, di non rifilare dentro il bordo e di non sovrapporre nulla. Prima della tiratura inviatemi una prova sulla carta definitiva.

## Che cosa va storto, e come si rimedia?

| Che cosa vedi                               | Causa probabile                                               | Rimedio                                                              |
| ------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------- |
| La fotocamera ignora il codice              | Una foto, una cornice o il taglio invade il bianco            | Libera quattro quadrati su ogni lato                                 |
| Si legge a schermo e non su carta           | Un PNG ingrandito, o quadrati troppo piccoli per la stampante | Usa il file vettoriale e dai a ogni quadrato quattro punti di stampa |
| Si legge in mano e non in vetrina           | Pensato per una distanza minore, o un riflesso                | Stampalo più grande, inclinalo e prova di giorno e di sera           |
| Non si legge solo sotto le luci del negozio | Plastificazione lucida o lamina                               | Carta opaca, o un riquadro bianco opaco                              |
| Si legge di fronte e non di lato            | L’etichetta gira intorno a una curva                          | Un cartoncino piatto appeso                                          |
| Vedi una pagina di errore o un login        | La pagina è privata, rinominata o eliminata                   | Rendila pubblica, o fai puntare altrove l’indirizzo breve            |

## Come fai in modo che i codici stampati continuino a funzionare?

Tieni un elenco di tutti gli indirizzi che hai stampato e aprili uno per uno una volta al mese. Un cartellino può sopravvivere a due versioni del tuo sito.

| SKU   | Indirizzo stampato            | Oggi apre                     | Stampato su                    | Ultimo controllo |
| ----- | ----------------------------- | ----------------------------- | ------------------------------ | ---------------- |
| T-014 | `https://example.com/p/T-014` | Scheda del tavolino in rovere | Cartellino, catalogo primavera |                  |
| T-015 | `https://example.com/p/T-015` | Scheda del tavolino in noce   | Cartellino                     |                  |

- **Controlla da un telefono su cui non hai fatto l’accesso,** e confronta con lo SKU il pezzo e la finitura che vedi nella pagina.
- **Quando sostituisci una pagina,** cambia il reindirizzamento prima di eliminare quella vecchia.
- **Quando smetti di vendere un pezzo,** fai puntare il suo indirizzo a quello più simile che hai, e scrivilo nella pagina. Non dare mai un vecchio SKU a un prodotto nuovo.
- **Rinnova il dominio.** Se scade, tutti i codici stampati smettono di funzionare insieme.

## FAQ

### Serve un’app per inquadrare un QR code in realtà aumentata?

No, sulla maggior parte dei telefoni. Il codice lo legge la normale fotocamera: Apple lo spiega per [iPhone e iPad](https://support.apple.com/en-us/102680). La vista AR si apre poi in Quick Look su iPhone e in Scene Viewer sui telefoni Android che supportano i servizi AR di Google.

### Lo stesso codice QR funziona su iPhone e Android?

Sì, se il codice apre una pagina web e non un file. La pagina riconosce il telefono e apre il visualizzatore giusto, con un file USDZ per iPhone e un GLB per Android. Un link diretto a uno di quei file funziona solo da una parte, quindi tienilo per le tue prove.

### Mi serve un generatore di QR code speciale per la realtà aumentata?

No: il codice contiene solo un indirizzo web, quindi va bene qualsiasi generatore, compresi quelli di Chrome e Edge. I servizi AR a pagamento vendono altro: ospitano il modello e la pagina AR, e alcuni contano le scansioni. Se hai già una pagina con un pulsante AR, ti servono solo i quadratini.

### Posso cambiare la pagina che apre un codice QR già stampato?

Solo se l’indirizzo che contiene lo controlli tu. Il disegno dei quadrati non cambia più una volta su carta, ma puoi far puntare il tuo indirizzo breve a un’altra pagina quando vuoi. Se hai stampato un indirizzo lungo sul sito di qualcun altro, ti serve un codice nuovo.
