---

group: "obj-file"
topic: formats
title: "File OBJ: cos’è, come aprirlo e perché appare grigio"
description: "Cos’è un file OBJ, come aprirlo su Windows, Mac o nel browser, quali file devono accompagnarlo e come recuperare il colore se il modello è grigio."
date: 2027-01-28
updated: 2027-01-28
author: Jorge Rodríguez
authorType: person
keyword: "file obj"
cta: "Non hai nessun file 3D del pezzo? Carica una foto del prodotto e controlla l’anteprima gratuita delle angolazioni prima di creare un modello."
---

Un file OBJ contiene la forma di un modello 3D, scritta come testo semplice. Il colore sta fuori: in un secondo file, l’MTL, e in una o più immagini, le texture. Tienili insieme e apri l’OBJ in un visualizzatore nel browser o in Blender; se ne manca uno, il modello appare grigio, bianco o rosa.

![Illustrazione di un rompicapo a incastro in legno scuro e chiaro, metà in legno e metà in argilla grigia con reticolo](/blog/illustrations/obj-file/hero.webp "Illustrazione, non un risultato di Easy Render: un rompicapo a incastro, metà in legno finito e metà mesh 3D.")

## Cos’è un file OBJ e quali file devono accompagnarlo?

Un OBJ è un modello 3D scritto come testo: un elenco di punti e le facce che li uniscono. La Library of Congress lo descrive come [testo semplice, usato per la prima volta da Wavefront Technologies intorno al 1990](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml), con [l’MTL come file di accompagnamento](https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml). Non contiene né animazioni né scheletro.

Di solito viaggia con altri due file, tutti nella stessa cartella. Ognuno richiama il successivo per nome, quindi basta un file mancante o rinominato per spezzare la catena. Se vuoi leggere le righe una per una, vai a [cosa contiene un file OBJ](#cosa-contiene-un-file-obj).

| File                                | Cosa contiene                                       | Se manca                                               |
| ----------------------------------- | --------------------------------------------------- | ------------------------------------------------------ |
| `table.obj`                         | La forma e il nome dell’MTL                         | Non hai nessun modello                                 |
| `table.mtl`                         | I materiali: le tinte unite e i nomi delle immagini | La forma intera, nel grigio o nel bianco del programma |
| `table-color.png` o JPG, la texture | La superficie: venature del legno, tessuto, smalto  | La forma, senza la sua superficie                      |

![Schema: l’OBJ richiama l’MTL, l’MTL richiama l’immagine, e ogni collegamento rotto ha il suo sintomo](diagram:obj-links "Schema: due collegamenti, fatti di nomi. Quello che vedi sullo schermo ti dice quale dei due si è rotto.")

Alcuni modelli non hanno immagini perché usano solo tinte unite: con l’OBJ e l’MTL sono completi. È normale anche ricevere un OBJ da solo, se a qualcuno serviva soltanto la forma.

## Come si apre un file OBJ?

**Prima decomprimi.** Se ti è arrivato uno ZIP, porta tutto il contenuto in una cartella normale. Su Mac fai doppio clic sullo ZIP; su Windows fai clic destro e scegli **Estrai tutto**.

| Cosa vuoi fare                           | Aprilo con                        | Dove funziona       | Da installare            |
| ---------------------------------------- | --------------------------------- | ------------------- | ------------------------ |
| Vedere cosa hai ricevuto                 | Un visualizzatore nel browser     | Windows, Mac, Linux | Niente                   |
| Misurarlo, ripararlo o salvarlo di nuovo | Blender, un programma 3D gratuito | Windows, Mac, Linux | Blender                  |
| Dargli un’occhiata su Mac                | Anteprima                         | Mac                 | Niente                   |
| Continuare a usare Visualizzatore 3D     | Visualizzatore 3D di Microsoft    | Windows, se c’è già | Non si può più scaricare |

### Nel browser

1. Apri il visualizzatore 3D gratuito di Easy Render su `easyrender.ai/3d-viewer`. La pagina è in inglese, ma devi solo trascinarci i tuoi file.
2. Nella tua cartella seleziona l’OBJ, l’MTL e tutte le immagini. Seleziona i file, non la cartella e nemmeno lo ZIP. Se le immagini sono in una sottocartella, copiale prima accanto all’OBJ.
3. Trascinali dentro tutti insieme.
4. Ruota il modello e leggi il pannello: elenca triangoli, materiali e texture, e le misure del modello.

Se l’MTL chiede un’immagine che non hai trascinato, il visualizzatore scrive **Not found among the files you dropped** e ne indica il nome. Se trascini solo l’OBJ, vedi la forma in un colore neutro: controlla che nella selezione ci fosse anche l’MTL. I file restano sul tuo dispositivo: li apre il tuo browser e non viene caricato nulla.

### In Blender

Qui trovi i nomi dell’interfaccia in italiano e, tra parentesi, quelli in inglese. Le voci che Blender non traduce restano in inglese.

1. Apri Blender ed elimina il cubo iniziale: fai clic sul cubo, premi `X` e conferma.
2. Scegli **File > Importa (Import) > Wavefront (.obj)**, seleziona il tuo OBJ e fai clic su **Import Wavefront OBJ**. Lascia l’MTL e le immagini nella stessa cartella: Blender [legge da solo l’MTL corrispondente](https://docs.blender.org/manual/it/5.2/files/import_export/obj.html).
3. **Passa alla vista Material Preview.** Premi `Z` e sceglila. Blender parte in **Solido (Solid)**, una vista di lavoro che non mostra le immagini, quindi lì può sembrare grigio anche un modello completo.
4. Per tenere tutto in un solo file, scegli **File > Dati Esterni (External Data) > Incorpora Risorse (Pack Resources)** e salva. Così l’immagine del colore viaggia dentro il `.blend`.

### Su Windows

Non cercare Visualizzatore 3D (3D Viewer) nel Microsoft Store: Microsoft [lo ha rimosso il 1° luglio 2026](https://learn.microsoft.com/it-it/windows/whats-new/deprecated-features). Anche Paint 3D e 3D Builder, che altre guide consigliano ancora, non sono più nello Store. Se hai già Visualizzatore 3D, [continua a funzionare](https://learn.microsoft.com/it-it/windows/whats-new/deprecated-features-resources), ma su Windows 11 non era preinstallato.

Usa il visualizzatore nel browser per guardare il modello, e Blender per misurarlo o modificarlo.

### Su Mac

Fai clic destro sul file e scegli **Apri con > Anteprima**. Apple elenca [l’OBJ tra i formati 3D che Anteprima apre](https://support.apple.com/it-it/guide/preview/prvwenxw4tm2/mac) nella versione attuale di macOS. Su un Mac meno recente, o per controllare il colore, usa il visualizzatore nel browser, che ti dice il nome delle immagini mancanti.

## Perché il mio OBJ è grigio, bianco o rosa, senza texture?

Perché il programma ha trovato la forma, ma non riesce più ad arrivare al colore. Per mostrartelo abbiamo preso un tavolino rotondo in legno con tutti i suoi file, ne abbiamo tolto di proposito uno alla volta e abbiamo aperto ogni cartella in Blender 5.2.3.

![Un tavolino in legno aperto tre volte in Blender: con il suo legno, grigio senza l’MTL, rosa acceso senza l’immagine](/blog/illustrations/obj-file/three-states.webp "Illustrazione: render dello stesso tavolino in Blender 5.2.3. Con tutti i file, poi senza l’MTL, poi senza l’immagine. I file li abbiamo tolti di proposito.")

| Nella cartella      | Cosa mostra Blender      | Cosa significa                                   |
| ------------------- | ------------------------ | ------------------------------------------------ |
| OBJ, MTL e immagine | Il legno con le venature | Non manca niente                                 |
| Solo l’OBJ          | Grigio uniforme          | Non trova l’MTL                                  |
| OBJ e MTL           | Rosa acceso              | Ha trovato l’MTL, ma non l’immagine che richiama |

La forma era identica tutte e tre le volte: 16.228 triangoli e le stesse misure. Il rosa è il modo in cui Blender segnala che manca un’immagine. Altri programmi usano altri colori, quindi fidati dei nomi dei file e non della tinta.

### Come si recupera il colore?

Prima fai una copia della cartella. Per leggere questi file su Windows, apri Blocco note, scegli **File > Apri** e fai mostrare tutti i file. Su Mac fai clic destro sul file, scegli **Apri con > Altro** e seleziona TextEdit; con un doppio clic potrebbe partire un altro programma.

Prima di rinominare qualcosa, rendi visibili le estensioni dei file. Su Windows, nella cartella, scegli [**Visualizza > Mostra > Estensioni nomi file**](https://support.microsoft.com/it-it/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01). Su Mac vai in [**Finder > Impostazioni > Avanzate**](https://support.apple.com/it-it/guide/mac-help/mchlp2304/mac) e seleziona **Mostra tutte le estensioni dei nomi file**.

Poi segui quest’ordine e fermati quando torna il colore.

1. **Escludi che dipenda dalla vista.** In Blender passa a **Material Preview**.
2. **Tieni insieme i file** e riapri l’OBJ. L’OBJ e l’MTL vanno nella stessa cartella; se le immagini sono arrivate in una sottocartella, lasciale lì. Se stavi lavorando dentro uno ZIP, decomprimilo.
3. **Controlla il primo nome.** Apri l’OBJ con quell’editor di testo. Verso l’inizio c’è una riga come `mtllib table.mtl`. Il tuo MTL deve chiamarsi esattamente così; se non è così, rinomina il file.
4. **Controlla il secondo nome.** Apri l’MTL allo stesso modo e cerca `map_Kd`. Il nome che segue è l’immagine del colore. Deve essere nella cartella, scritto uguale e con la stessa estensione. Se la riga dice `textures/oak.jpg`, l’immagine va in una sottocartella chiamata `textures`.
5. **Cerca il percorso di un altro computer.** `map_Kd C:\Users\Ana\Desktop\table-color.png` porta a una cartella sul computer di Ana. Cancella solo il percorso, in modo che la riga diventi `map_Kd table-color.png`, e salva l’MTL con **File > Salva**, senza cambiarne nome o formato.
6. **Riaprilo da zero.** In Blender scegli **File > Nuovo (New) > Generale (General)**, elimina il cubo e importa l’OBJ. Se lo importi nella stessa scena, un modello rosa può restare rosa.

Abbiamo provato quel percorso sbagliato sul tavolino. Blender 5.2.3 e il nostro visualizzatore hanno trovato lo stesso l’immagine, perché era accanto al modello. Correggi comunque la riga: un altro programma potrebbe non cercarla lì.

**Non c’è nessuna riga `map_Kd`?** Allora l’MTL non usa un’immagine del colore. Se il pezzo dovrebbe mostrare legno o tessuto, la texture è rimasta fuori dall’esportazione. Chiedila con il messaggio che trovi più sotto.

**Hai l’immagine ma non l’MTL?** Collegala a mano in Blender:

1. Fai clic sul modello e apri la scheda **Materiale (Material Properties)**, l’icona rotonda a destra. Se la scheda è vuota, fai clic su **Nuovo (New)**.
2. Accanto a **Colore Base (Base Color)** fai clic sul puntino e scegli **Texture Immagine (Image Texture)**.
3. Fai clic su **Apri (Open)**, scegli l’immagine e guarda il modello in **Material Preview**.
4. Se l’immagine cade nei punti giusti, incorpora le risorse e salva come sopra. Se appare tutta scombinata, appartiene a un’altra versione del modello.

Funziona solo se l’OBJ ha righe che iniziano con `vt`, che dicono dove va l’immagine.

### Salvalo in un solo file

Quando il colore è a posto, salva una copia che non possa perdere pezzi. Apri il convertitore 3D gratuito su `easyrender.ai/3d-converter` (pagina in inglese) e trascinaci insieme l’OBJ, l’MTL e le immagini. Sotto **Convert to** scegli **GLB**, poi fai clic su **Convert to GLB**: il nuovo file arriva nella cartella dei download, con il colore dentro.

Se manca un’immagine, il convertitore si ferma e ti dice quale. Quando ha finito, apri il nuovo GLB su `easyrender.ai/3d-viewer` e controlla il colore prima di mandarlo a qualcuno.

Se in Blender hai collegato il colore, cambiato la scala o girato il modello, salva da lì: **File > Esporta (Export) > glTF 2.0**, con **glTF Binary (.glb)** come formato.

## Cosa chiedere al fornitore?

Se un file non è mai arrivato, nessun programma può recuperarlo. Copia questo messaggio e invialo.

```text Messaggio per il fornitore
Buongiorno, grazie per il modello 3D. Il modello si apre, ma manca il colore.

Potreste inviarmelo di nuovo in un unico ZIP con:
- il file .obj
- il file .mtl della stessa esportazione
- tutte le immagini usate dal file .mtl (JPG o PNG), nella stessa cartella

Mi servirebbe anche sapere:
- l'unità di misura usata per l'esportazione (mm, cm, m o pollici)
- l'altezza reale del pezzo

Se avete anche un GLB dello stesso modello, mandatemi pure quello.
Grazie e buon lavoro.
```

Prima di rispondere che è arrivato tutto, aprilo da una cartella nuova e vuota. Così un vecchio file sul tuo computer non può nascondere quello che manca.

Se invece il file lo invii tu, [OBJ o FBX](/it/guide/obj-vs-fbx) spiega quale scegliere e come esportarlo con le sue immagini.

## Perché il mio OBJ ha le misure sbagliate?

Perché il file contiene numeri ma nessuna unità di misura. Abbiamo scritto il file di una scatola di 40 × 45 × 35, pensati come centimetri, e l’abbiamo aperto in Blender. La scatola è comparsa larga 40 **metri**, perché Blender legge un’unità come un metro.

1. Chiedi in quale unità è stato esportato, o prendi dal catalogo l’altezza reale del pezzo.
2. In Blender fai clic sul modello, premi `N` e apri la scheda **Elemento (Item)**. Leggi **Dimensioni (Dimensions)**; se non vedi il modello, scegli **Vista (View) > Zoom su tutto (Frame All)**. Con le impostazioni di importazione predefinite, l’altezza è il valore Y, non Z.
3. Se è sbagliata, elimina il modello e importalo di nuovo. Nella finestra di importazione imposta **Scala (Scale)** con questa tabella. Scrivi i decimali con il punto, come qui.
4. Leggi di nuovo **Dimensioni (Dimensions)** e confronta l’altezza con quella reale.

| Esportato in | Scala (Scale) in Blender | La nostra scatola, larga 40, diventa |
| ------------ | ------------------------ | ------------------------------------ |
| Metri        | 1                        | 40 m                                 |
| Centimetri   | 0.01                     | 0,40 m                               |
| Millimetri   | 0.001                    | 0,04 m                               |
| Pollici      | 0.0254                   | 1,016 m                              |

Se l’altezza non corrisponde con nessuna di queste scale, il modello non è stato costruito con quelle misure. Importalo con **Scala (Scale)** 1, dividi l’altezza reale, in metri, per quella che vedi e usa il risultato come **Scala (Scale)**. Per SketchUp, guarda [come importare il modello di un mobile](/it/guide/importare-mobili-3d-sketchup).

**È coricato all’indietro?** Il programma che lo ha creato usa un altro asse verticale. In Blender importalo di nuovo con **Asse Avanti (Forward Axis)** su Y e **Asse Su (Up Axis)** su Z; dopo, l’altezza si legge in Z.

Nel nostro visualizzatore usa il pulsante **Swap the up axis (Y / Z)**.

## Cosa contiene un file OBJ?

Un elenco di punti e un elenco di facce che li uniscono. Queste righe vengono dal tavolino; la maggior parte del file è omessa.

```text Da coffee-table.obj
mtllib coffee-table.mtl
o geometry_0
v 0.247812 0.476056 -0.024269
v 0.247762 0.478024 -0.022470
v 0.249437 0.476314 -0.007009
vn 0.9892 0.1117 -0.0948
vt 0.958879 0.264526
f 1/1/1 2/2/1 3/3/1
```

| Riga     | Cosa dice                                                                                                                              | Quante nel tavolino |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `mtllib` | «I miei materiali sono in questo file»                                                                                                 | 1                   |
| `usemtl` | «Le prossime facce usano questo materiale»                                                                                             | 1                   |
| `v`      | Un punto: le sue x, y e z                                                                                                              | 9.490               |
| `vt`     | Quale zona dell’immagine va su un punto                                                                                                | 9.490               |
| `vn`     | Da che parte è rivolta la superficie, per la luce                                                                                      | 16.050              |
| `f`      | Una faccia. `1/1/1` è punto 1, zona dell’immagine 1, direzione 1, e [si conta a partire da 1](https://paulbourke.net/dataformats/obj/) | 16.228              |

L’MTL è più corto. Questa è la parte che conta per il colore.

```text Da coffee-table.mtl
newmtl Material_0
d 1.000000
map_Kd coffee-table-color.png
```

`newmtl` apre un materiale e gli dà un nome. `d` indica quanto è opaco, dove 1 vuol dire completamente opaco. [`map_Kd`](https://paulbourke.net/dataformats/mtl/) richiama l’immagine del colore, mentre una riga con il solo `Kd` sarebbe una tinta unita, espressa in quantità di rosso, verde e blu.

### Quanto pesa un file OBJ?

Tanto, per quello che contiene, perché ogni numero è scritto per esteso come testo. Abbiamo esportato il tavolino da un GLB con Blender 5.2.3 e pesato ogni file.

| File                                  | Peso           |
| ------------------------------------- | -------------- |
| OBJ                                   | 1.661.799 byte |
| MTL                                   | 239 byte       |
| Immagine del colore, PNG, 1024 × 1024 | 876.196 byte   |
| I tre file insieme in uno ZIP         | 1.370.537 byte |
| Il GLB da cui siamo partiti           | 326.872 byte   |

Le ultime due righe non sono un confronto alla pari. Il GLB conserva la sua immagine in WebP, e per l’OBJ l’abbiamo salvata in PNG, che pesa molto di più. Una cosa è sicura: lo ZIP aiuta, perché il testo si comprime bene e i tre file restano insieme.

## Quando conviene chiedere un GLB?

Quando vuoi solo guardare il modello, metterlo su una pagina web o vederlo in AR. Un GLB [tiene forma, materiali e immagini in un solo file](/it/guide/file-glb), quindi non si perde niente per strada. Chiedi l’OBJ se il tuo programma non apre i GLB, o se devi leggere o modificare la forma come testo.

Per gli altri formati che un fornitore può offrirti, guarda [quale formato di file 3D scegliere](/it/guide/formati-file-3d). Se non ha nessun file 3D, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le strade per averne uno, anche dalla foto di prodotto che hai già. Quanto costa un modello creato da una foto è scritto nei [prezzi di Easy Render](/it/prezzi).

## Cosa va storto e come si rimedia?

| Cosa vedi                                      | Causa probabile                                          | Rimedio                                                                                                                                                           |
| ---------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| In Blender ogni modello è grigio               | La vista è in **Solido (Solid)**                         | Premi `Z` e scegli **Material Preview**                                                                                                                           |
| Grigio o bianco uniforme                       | Manca l’MTL, o il suo nome non coincide con `mtllib`     | Mettilo nella cartella con quel nome esatto                                                                                                                       |
| Rosa acceso in Blender                         | L’immagine indicata in `map_Kd` non c’è                  | Mettila accanto all’MTL, scritta uguale, apri un nuovo file in Blender e importa di nuovo                                                                         |
| Niente colore, anche se OBJ e MTL sono insieme | L’MTL non ha la riga `map_Kd`                            | Chiedi l’immagine e una nuova esportazione                                                                                                                        |
| L’immagine cade nei punti sbagliati            | È di un’altra versione, o l’OBJ non ha righe `vt`        | Cerca `vt` nell’OBJ; chiedi la coppia giusta                                                                                                                      |
| È largo 40 metri                               | È stato esportato in centimetri e letto in metri         | Importalo di nuovo con **Scala (Scale)** 0.01                                                                                                                     |
| È coricato all’indietro                        | I due programmi usano un asse verticale diverso          | Importalo di nuovo con **Asse Avanti (Forward Axis)** Y e **Asse Su (Up Axis)** Z                                                                                 |
| Su una curva si vedono le sfaccettature        | L’OBJ non ha righe `vn`, o le sue righe `vn` sono piatte | In Blender fai clic destro sul modello e scegli **Ombreggiatura Levigata (Shade Smooth)**. Se non cambia nulla, chiedi un’esportazione con ombreggiatura levigata |
| Dovrebbe muoversi e non si muove               | L’OBJ non contiene animazioni                            | Chiedi un GLB o un FBX                                                                                                                                            |

## FAQ

### Posso aprire un file OBJ senza l’MTL?

Sì, perché la forma è tutta nell’OBJ: si apre intera e puoi ruotarla, misurarla e modificarla. Quello che perdi è il colore, perché il programma non sa quali materiali o immagini usare. Se ti serve solo la forma, per esempio per controllare le proporzioni, puoi fare a meno dell’MTL.

### Cos’è un file MTL?

È il piccolo file di testo che dice a un programma 3D quali colori e quali immagini usa un OBJ. Nel nostro tavolino pesa 239 byte, eppure è l’unico collegamento tra la forma e il suo colore. Tienilo nella stessa cartella dell’OBJ, non rinominare nessuno dei due e non cancellarlo.

### Posso modificare un file OBJ in un editor di testo?

Sì, ed è comodo per le piccole correzioni, come sistemare il nome dopo `mtllib`. Lavora su una copia e salvala come testo semplice con la stessa estensione. Per la forma usa un programma 3D: spostare un punto a mano vuol dire trovarlo tra migliaia di righe che si assomigliano.

### Un file OBJ può avere il colore senza un’immagine?

Sì, in due modi: l’MTL può dare a ogni materiale una tinta unita con una riga `Kd`, che basta per il metallo verniciato o la plastica, e alcuni programmi scrivono un colore accanto a ogni punto dell’OBJ. Il secondo modo è un’abitudine più recente, estranea al formato originale, quindi non tutti i programmi lo leggono.

### Perché nessun programma 3D apre il mio file .obj?

Forse non è un modello 3D. Anche strumenti di programmazione come Visual Studio creano file che finiscono in `.obj`, con dentro [codice compilato per il linker](https://learn.microsoft.com/it-it/cpp/build/reference/dot-obj-files-as-linker-input). Aprine una copia in un editor di testo: un modello 3D ha righe leggibili che iniziano con `v` e `f`; se vedi solo caratteri senza senso, nessun programma 3D potrà aiutarti.
