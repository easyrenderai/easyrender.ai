---

group: "lidar-vs-photo"
topic: making
title: "LiDAR su iPhone: quali modelli ce l’hanno e a cosa serve"
description: "L’elenco di iPhone e iPad con LiDAR, che cosa misura il sensore e quando fare la scansione 3D di un oggetto, scattare molte foto o usarne una sola."
date: 2027-01-26
updated: 2027-01-26
author: Jorge Rodríguez
authorType: person
keyword: "lidar iphone"
cta: "Non hai il LiDAR, o il mobile è altrove? Carica la foto che hai già e guarda le sue nove viste prima di creare il modello 3D."
---

Gli iPhone con scanner LiDAR sono i Pro e i Pro Max, dall’iPhone 12 Pro all’iPhone 18 Pro Max. Tra gli iPad ce l’hanno solo alcuni iPad Pro. Usa il LiDAR per scansionare una stanza o un mobile grande, liscio e in tinta unita che hai davanti; se hai soltanto un’immagine, parti da una foto.

![Illustrazione di una lanterna da giardino giapponese in pietra, metà in granito e metà in argilla grigia con reticolo bianco](/blog/illustrations/lidar-vs-photo/hero.webp "Illustrazione, non un risultato di Easy Render: una lanterna da giardino in pietra, metà in granito e metà in reticolo 3D.")

## Quali iPhone e iPad hanno lo scanner LiDAR?

Abbiamo letto gli elenchi di Apple per [iPhone](https://support.apple.com/it-it/guide/iphone/aside/iphc07537a89/ios) e [iPad](https://support.apple.com/it-it/guide/ipad/aside/ipad8a95fdc0/ipados) il 26 dicembre 2026. La parola da cercare è Pro. Non basta che il modello sia nuovo o costoso: l’iPhone Duo e l’iPhone Air non hanno il sensore.

| Dispositivo                   | Con LiDAR                                          | Senza LiDAR                                         |
| ----------------------------- | -------------------------------------------------- | --------------------------------------------------- |
| iPhone 18 e Duo               | 18 Pro, 18 Pro Max                                 | iPhone Duo                                          |
| iPhone 17 e Air               | 17 Pro, 17 Pro Max                                 | iPhone 17, 17e, iPhone Air                          |
| Da iPhone 12 a iPhone 16      | Il Pro e il Pro Max di ogni anno                   | Tutti gli altri: modello base, mini, Plus, SE e 16e |
| iPhone 11 o precedenti        | Nessuno                                            | Tutti, compresi l’11 Pro e gli SE meno recenti      |
| iPad Pro da 11" o più piccoli | 2ª, 3ª e 4ª generazione, M4, M5                    | 11" di 1ª generazione, 10,5" e 9,7"                 |
| iPad Pro più grandi           | 12,9" dalla 4ª generazione in poi, 13" con M4 e M5 | 12,9" dalla 1ª alla 3ª generazione                  |
| Altri iPad                    | Nessuno                                            | iPad Air, iPad mini, iPad                           |

**Per controllare quello che hai in mano:**

1. Apri **Impostazioni**, tocca **Generali**, poi **Info**, e leggi **Nome modello**. Apple mostra [dove si trova](https://support.apple.com/it-it/guide/iphone/iph3dd5fc7e/ios).
2. Se c’è scritto Pro, cercalo nella tabella. Se vedi solo un numero, toccalo e cercalo nell’[elenco dei modelli di iPhone](https://support.apple.com/it-it/108044) di Apple. Quella pagina riporta «scanner LiDAR» sotto ogni modello che ha il sensore. Per un iPad usa l’[elenco dei modelli di iPad](https://support.apple.com/it-it/108043), che fa lo stesso.
3. Se il modello è più recente di questa guida, apri le specifiche tecniche sul sito di Apple e leggi la sezione **Sensori**. Nella [pagina di iPhone 18 Pro](https://www.apple.com/it/iphone-18-pro/specs/) c’è scritto «Scanner LiDAR». Se nella tua non c’è, il telefono non ha il LiDAR.

## A cosa serve il LiDAR su iPhone?

Misura le distanze. La fotocamera lo usa [per mettere a fuoco più in fretta con poca luce e per i ritratti in modalità Notte](https://www.apple.com/it/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/). Le app lo usano per misurare, per ricavare la pianta di una stanza e come aiuto per costruire il modello 3D di un oggetto.

**Il LiDAR non vede i colori.** Apple descrive la [profondità della scena](https://developer.apple.com/documentation/arkit/arframe/scenedepth) come la distanza tra la fotocamera e ciò che ha davanti, con l’indicazione di quanto il telefono è sicuro di ogni misura.

La venatura del legno o il tessuto di un modello scansionato vengono dalla fotocamera, che scatta normali foto mentre ti muovi. Il sensore emette una propria luce infrarossa, la fotocamera no: per questo Apple chiede una [buona illuminazione](https://developer.apple.com/videos/play/wwdc2023/10191/), così i colori risultano fedeli.

## Profondità della scena, RoomPlan o Object Capture: quale ti serve?

Apple ha quattro funzioni che spesso vengono chiamate tutte «LiDAR», e ognuna ti dà una cosa diversa. Sul telefono non le trovi come pulsanti, perché lavorano dentro le app. Se ne conosci il nome, scegli più facilmente l’app giusta.

| Funzione                                         | In parole semplici                     | Cosa ottieni                                                                                                                                                                                        | Cosa richiede                                                                                                                                   |
| ------------------------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Profondità della scena (scene depth)             | Quanto è lontana ogni cosa che vedo?   | Distanze, non un modello                                                                                                                                                                            | LiDAR                                                                                                                                           |
| Ricostruzione della scena (scene reconstruction) | Che forma ha lo spazio intorno a me?   | [Una mesh, cioè un reticolo 3D, di ciò che hai intorno](https://developer.apple.com/documentation/arkit/visualizing-and-interacting-with-a-reconstructed-scene), usata per la realtà aumentata (AR) | LiDAR                                                                                                                                           |
| RoomPlan                                         | Dove sono pareti, porte e mobili?      | [Una pianta 3D della stanza](https://developer.apple.com/documentation/roomplan), con i mobili ridotti a semplici scatole                                                                           | LiDAR                                                                                                                                           |
| Object Capture                                   | Che aspetto ha questo singolo oggetto? | Un modello con colore e texture                                                                                                                                                                     | Sul telefono o sul tablet, [un iPhone Pro dal 12 in poi o un iPad Pro dal 2021 in poi](https://developer.apple.com/videos/play/wwdc2023/10191/) |

**Per una stanza cerca RoomPlan. Per un mobile cerca Object Capture.** Una sorpresa: l’iPad Pro del 2020 ha il LiDAR, ma Object Capture parte dal modello del 2021.

## Quale app usare per lo scanner LiDAR su iPhone?

**Per un solo oggetto, Reality Composer.** È un’app di Apple, è gratuita e include Object Capture. Non confonderla con Reality Composer Pro, che è un programma per Mac.

Secondo la sua [pagina sull’App Store](https://apps.apple.com/it/app/reality-composer/id1462358802), richiede iOS 17 o versioni successive. Si installa anche sui telefoni senza LiDAR, ma Object Capture ha bisogno di un iPhone Pro, dal 12 in poi, oppure di un iPad Pro, dal 2021 in poi.

**Per una stanza, qualsiasi app che dica di usare RoomPlan.** Prima di installarla leggi la descrizione sull’App Store e cerca tre cose: la parola RoomPlan o «scansione della stanza», un iPhone con LiDAR tra i requisiti e un formato di esportazione che sai aprire.

Lo stesso vale per qualsiasi altra app dedicata agli oggetti: cerca «Object Capture» e, tra i formati di esportazione, USDZ o GLB, due tipi di file 3D.

## Meglio scansionare, scattare molte foto o usarne una?

Rispondi a quattro domande prima di prendere in mano il telefono.

1. Il mobile o l’oggetto è davanti a te, con lo spazio per girarci intorno?
2. È grande e liscio, senza venature né motivi, o piccolo e pieno di dettagli?
3. Ha parti sottili, lucide o trasparenti?
4. Ti servono le misure direttamente dalla scansione?

![Quattro casi: molte foto per le venature, LiDAR per stanze e pezzi lisci, un modellatore 3D o una foto per il resto](diagram:scan-photos-or-one-photo "Schema: trova il tuo pezzo e leggi il metodo scritto sotto. Per una stanza ti serve un dispositivo con LiDAR.")

In questa tabella, un dispositivo Pro è un iPhone Pro dal 12 in poi o un iPad Pro dal 2021 in poi.

| Il tuo caso                                                  | La nostra scelta                                           | Perché                                                                                                            | Cosa ti chiede                                                                             |
| ------------------------------------------------------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Una stanza, per una pianta o per disporre i mobili           | Scansione con un’app RoomPlan                              | È fatta per questo, e prende le misure                                                                            | Una stanza alla volta, con le luci accese                                                  |
| Un pezzo grande e liscio che hai davanti                     | Scansione con Object Capture                               | La profondità aiuta dove una superficie liscia non dà appigli alla fotocamera                                     | Un iPhone Pro dal 12 in poi o un iPad Pro dal 2021 in poi, e lo spazio per girarci intorno |
| Le misure devono venire dalla scansione                      | Scansione, poi un controllo con il metro                   | Il telefono misura le distanze, una foto no                                                                       | Una misura reale con cui fare il confronto                                                 |
| Un pezzo opaco con venature o un motivo                      | Scansione se hai un dispositivo Pro, altrimenti molte foto | Il disegno dà alla fotocamera punti da riconoscere da una foto all’altra, e va bene qualsiasi fotocamera digitale | Girarci intorno con il telefono, oppure molte foto sovrapposte e un programma              |
| Un pezzo piccolo con molti dettagli                          | Molte foto                                                 | In uno studio del 2021 il LiDAR era meno preciso sulle superfici sotto i 10 cm                                    | Foto ravvicinate e sovrapposte, e un programma                                             |
| Un pezzo grande e liscio, ma nessun dispositivo Pro          | Una foto                                                   | Per allineare molte foto servono venature o un motivo                                                             | Controllare i lati che la foto non mostra e aggiungere una misura                          |
| Il pezzo non è qui: foto del fornitore, già venduto, lontano | Una foto                                                   | Non c’è niente da scansionare                                                                                     | Controllare i lati che la foto non mostra                                                  |
| Un catalogo che ha già buone foto                            | Una foto per ogni pezzo                                    | Non devi preparare e scansionare di nuovo ogni pezzo                                                              | Un controllo, pezzo per pezzo                                                              |
| Vetro, specchi, metallo lucidato o parti molto sottili       | Un modellatore 3D, oppure una foto da controllare          | Apple sconsiglia di scansionarli                                                                                  | Confrontare ogni parte con il pezzo reale                                                  |
| Una parte che deve incastrarsi in un’altra                   | Nessuno dei tre: CAD, il disegno tecnico al computer       | Servono misure esatte, non una scansione                                                                          | Qualcuno che lavori in CAD                                                                 |

Se il pezzo è davanti a te, è grande e hai un iPhone Pro, scansionalo: così registri il retro com’è davvero. Una sola foto serve quando non puoi farlo, o quando hai molti pezzi e una foto di ciascuno.

Per chi sceglie molte foto, Apple chiede [almeno il 70% di sovrapposizione](https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture) tra uno scatto e il successivo. I programmi che le uniscono in un modello sono nel nostro [confronto tra software di fotogrammetria](/it/confronti/software-di-fotogrammetria), e le altre strade per arrivare a un modello in [come creare un modello 3D](/it/guide/come-creare-un-modello-3d).

## Come si fa la scansione 3D di un mobile con l’iPhone?

Con Reality Composer su un iPhone Pro. Non abbiamo trovato una pagina di Apple che spieghi l’app passo per passo. I pulsanti dei passi 3, 4 e 7 vengono da una [guida di laboratorio della Rutgers University](https://sites.rutgers.edu/landarch-labs/fabrication/models/), i consigli di ripresa da [un video di Apple per sviluppatori](https://developer.apple.com/videos/play/wwdc2023/10191/).

L’ultimo aggiornamento dell’app è di ottobre 2023, e noi non abbiamo provato questi passi su un telefono. La guida riporta i nomi in inglese, ma l’app è anche in italiano: se sul tuo telefono un pulsante si chiama in un altro modo, segui le istruzioni sullo schermo.

1. **Prepara il pezzo.** Allontanalo dalla parete quanto basta per girarci tutto intorno. Accendi una luce morbida e uniforme. Se è in tinta unita, mettilo davanti a uno sfondo con un motivo.
2. **Misura l’altezza con il metro** e annotala. Ti servirà alla fine.
3. **Apri Reality Composer e tocca +.** Sotto **3D Capture** (acquisizione 3D) tocca **Object Capture** (acquisizione di un oggetto). Se l’opzione non c’è, controlla di avere un iPhone Pro dal 12 in poi o un iPad Pro dal 2021 in poi, e aggiorna iOS e l’app.
4. **Inquadra il pezzo.** Mettilo al centro dello schermo e regola il riquadro finché lo contiene tutto, gambe comprese. Poi avvia la ripresa con il pulsante sullo schermo.
5. **Giraci intorno lentamente.** Il telefono scatta le foto da solo. Un indicatore circolare mostra quali lati hai già coperto: continua finché non è pieno.
6. **Fai tre giri.** Se il pezzo è rigido e ha un motivo visibile, tra un giro e l’altro coricalo su un fianco per riprendere la parte inferiore. Se è morbido, liscio o simmetrico, lascialo dov’è e fai i giri a tre altezze diverse. Dopo ogni giro l’app dovrebbe lasciarti continuare o finire.
7. **Finisci e salva il modello.** Chiudi la ripresa e aspetta che il telefono costruisca il modello. Apri il file tra quelli di Reality Composer sul telefono, tocca Condividi e scegli **3D Model Only** (solo il modello 3D). Ottieni un file USDZ.

**Non riesci a girarci intorno del tutto?** Object Capture ha anche una [modalità area](https://developer.apple.com/videos/play/wwdc2024/10107/), aggiunta nel 2024 proprio per questo; non tutte le app la offrono, quindi cercala nella descrizione. Apple avverte che le aree oltre 1,8 m circa possono perdere dettaglio, a meno che a elaborarle non sia un Mac.

**Ti serve un GLB?** Di solito lo chiedono i siti web e i telefoni Android. La guida di Rutgers lo ricava in Blender, che è gratuito: **File > Importa (Import) > Universal Scene Description**, poi **File > Esporta (Export) > glTF 2.0**, che salva in GLB.

### Controlla la scansione prima di usarla

- **Altezza:** confronta il modello con la misura del passo 2.
- **Numero delle parti:** gambe, cassetti e braccioli, rispetto al pezzo reale.
- **Vuoti:** guarda sotto la seduta e tra le doghe. Devono essere aperti.
- **Retro e parte inferiore:** capovolgi il modello. Se manca una zona, la fotocamera non ha mai visto quel lato: fai un altro giro lì.

## Quanto è preciso lo scanner LiDAR dell’iPhone?

Circa 1 cm su oggetti con lati più lunghi di 10 cm, secondo uno [studio del 2021 sull’iPhone 12 Pro](https://pmc.ncbi.nlm.nih.gov/articles/PMC8593014/). Le superfici più piccole erano meno precise, e il limite per rilevare un oggetto era intorno ai 5 cm.

Lo studio ha misurato 14 scatole, non mobili, e nessun modello più recente: controlla con il metro almeno una misura della tua scansione.

Ogni distanza misurata è un punto, e più ti allontani più i punti si diradano. Lo stesso studio ha misurato circa 7.225 punti per metro quadrato a 25 cm e 150 a 250 cm.

Abbiamo applicato queste due densità al modello al computer di un tavolino di 50 × 40 × 55 cm con gambe spesse 4 cm, visto di fronte. È una simulazione con i dati dell’iPhone 12 Pro, non una scansione. A 25 cm il tavolino non entra tutto in un’inquadratura, quindi quella colonna somma più posizioni.

| Simulazione, dati dell’iPhone 12 Pro  | A 25 cm      | A 250 cm  |
| ------------------------------------- | ------------ | --------- |
| Distanza tra i punti (nostro calcolo) | 1,2 cm       | 8,2 cm    |
| Punti sul tavolino                    | da 460 a 505 | da 6 a 12 |
| Punti sulle due gambe anteriori       | da 308 a 315 | 6 o 7     |

![Il fronte di un tavolino disegnato due volte: coperto di punti a 25 cm, con 12 punti e una gamba vuota a 250 cm](/blog/figures/lidar-vs-photo/point-density.webp "Una simulazione, non una scansione: i punti che cadono sul tavolino con le densità misurate su un iPhone 12 Pro. La parte a 250 cm è un solo istante, a telefono fermo; quella a 25 cm ne richiede diversi. A 250 cm la gamba destra non riceve nessun punto.")

A 250 cm, in tutte le 16 posizioni che abbiamo provato, una delle due gambe anteriori non ha ricevuto nemmeno un punto. La distanza tra i punti è il doppio della larghezza della gamba.

Questo non dice come verrà la tua scansione. Una vera scansione si muove, somma punti da molte posizioni e li combina con la fotocamera, e i modelli più recenti possono misurare in modo diverso. Una cosa però te la dice: avvicinati a tutto ciò che è sottile.

## E se hai solo una foto?

Allora non puoi scansionare, e i lati che la fotocamera non ha visto li propone l’IA. La differenza che conta è questa: una scansione registra il retro, una foto ti dà un retro da controllare.

Ecco i passi su Easy Render, con un account gratuito e senza carta per l’anteprima.

1. **Scegli la foto.** Prendi quella che mostra il pezzo intero di tre quarti, così si vedono il fronte, un fianco e il piano. Il nostro consiglio è di avere almeno 800 pixel sul lato corto.
2. **Fai clic su [Carica una foto](/it#try)** e scegli il file: JPEG, PNG, WebP o AVIF. L’anteprima parte da sola. Le anteprime gratuite hanno un limite giornaliero, quindi comincia dalla foto migliore.
3. **Crea il tuo account gratuito** per vedere il risultato.
4. **Guarda le nove viste:** otto intorno al pezzo e una dall’alto. Comincia dal retro e dai lati che la tua foto non mostra. Confrontali con un’altra immagine, con la scheda del prodotto o con il fornitore.
5. **Conta** gambe, cassetti, maniglie e vuoti.
6. **Correggi prima di creare il modello.** **Correggi una vista** cambia il punto su cui fai clic. **Correggi le viste** le ridisegna tutte, e nella sua casella di testo indichi un materiale o una parte che manca. Entrambe mostrano prima il costo.
7. **Fai clic su Crea il modello 3D.** Costa {{renderCredits}} crediti, che ti vengono restituiti se la creazione non riesce. I piani sono nella [pagina dei prezzi](/it/prezzi).

Una foto non contiene misure, quindi le aggiungi tu. Apri la scheda **Dimensioni**, scrivi larghezza, profondità o altezza in centimetri e fai clic su **Salva dimensioni**. Da quel momento il GLB, lo USDZ e la vista in AR usano quella misura.

Scegliere la foto è metà del lavoro. [Come creare un modello 3D da una foto](/it/guide/creare-un-modello-3d-da-foto) mostra quale scatto usare e cosa controllare su ogni lato.

## Cosa va storto, e come si rimedia?

Le cause vengono dalle indicazioni di Apple e dallo studio del 2021. I rimedi sono consigli nostri.

| Cosa vedi                                    | Causa probabile                                                            | Cosa fare                                                                                                                    |
| -------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| L’app non propone la scansione LiDAR         | Il tuo dispositivo non è un Pro, o l’app richiede un iOS più recente       | Controlla **Nome modello**, aggiorna, oppure usa molte foto o una sola                                                       |
| Le gambe mancano o sono spezzate             | Sono troppo sottili per i punti che le hanno raggiunte                     | Aggiungi un giro all’altezza delle gambe, più vicino che puoi con il pezzo intero sullo schermo; se non basta, cambia metodo |
| Buchi in uno specchio, nel vetro o nel cromo | Le superfici lucide e trasparenti si scansionano male                      | Smetti di scansionare. Altri giri non aiutano                                                                                |
| La ripresa si interrompe di continuo         | Ti muovi troppo in fretta, o il pezzo è uscito dall’inquadratura           | Rallenta e tieni il pezzo intero sullo schermo                                                                               |
| La forma è storta o doppia                   | Il pezzo si è mosso o ha cambiato forma tra un giro e l’altro              | Non coricare i pezzi morbidi; ripeti la scansione senza spostare il pezzo                                                    |
| Un divano liscio risulta pieno di gobbe      | Una superficie liscia dà alla fotocamera pochi dettagli da riconoscere     | Usa Object Capture con il LiDAR, luce morbida e uno sfondo con un motivo                                                     |
| Una stanza risulta aperta o storta           | Uno specchio a tutta altezza, vetro, soffitto alto o superfici molto scure | Copri lo specchio, accendi le luci, scansiona una stanza alla volta                                                          |
| Hai ottenuto una scatola e non il tuo tavolo | RoomPlan riconosce i mobili e li disegna come scatole                      | Per il singolo pezzo usa Object Capture o una foto                                                                           |
| L’altezza non corrisponde a quella del metro | L’app ha usato foto senza profondità, o la scansione è imprecisa           | Ridimensiona il modello in base all’altezza che hai misurato                                                                 |

Per le stanze, [Apple consiglia](https://developer.apple.com/videos/play/wwdc2022/10127/) uno spazio fino a circa 9 × 9 m, almeno la luce di un soggiorno di sera e scansioni di meno di cinque minuti.

## FAQ

### L’iPhone 16 o l’iPhone 17 hanno il LiDAR?

Solo nelle versioni Pro e Pro Max: 16 Pro, 16 Pro Max, 17 Pro e 17 Pro Max. Nell’elenco di Apple non ci sono iPhone 16, 16 Plus, 16e, 17, 17e e iPhone Air, e nemmeno l’iPhone Duo. Puoi comunque creare un modello 3D con ognuno di questi, da molte foto o da una sola.

### Come si usa lo scanner LiDAR dell’iPhone?

Con un’app, perché il telefono non ha un pulsante LiDAR. Per un oggetto apri Reality Composer, l’app gratuita di Apple, tocca + e scegli Object Capture; per una stanza usa un’app che dica di funzionare con RoomPlan. Per una misura veloce c’è l’app Metro di Apple, già sul telefono se non l’hai eliminata.

### Si può scansionare un oggetto in 3D senza LiDAR?

Sì: scatta molte foto sovrapposte tutto intorno all’oggetto ed elaborale in un programma di fotogrammetria. Funziona meglio con pezzi opachi che hanno venature o un motivo. Dopo potresti dover impostare tu le misure, perché le foto normali non registrano a che distanza era l’oggetto.

### Che portata ha il LiDAR dell’iPhone?

Fino a 5 metri, secondo lo studio del 2021 sull’iPhone 12 Pro. È il massimo, non una buona distanza: i punti si diradano quando ti allontani.

Per la sua [app Metro](https://support.apple.com/it-it/guide/iphone/iphd8ac2cfea/ios) Apple consiglia da 0,5 a 3 metri. Con un mobile, resta più vicino che puoi, purché entri tutto nello schermo.

### Il LiDAR può scansionare vetro o specchi?

Non bene: Apple dice che gli specchi a tutta altezza e il vetro sono difficili per il sensore, e sconsiglia gli oggetti riflettenti o trasparenti in Object Capture. In una stanza, copri lo specchio prima di scansionare. Per un tavolo in vetro chiedi a un modellatore 3D, o parti da una foto e confronta ogni parte con il tavolo vero.
