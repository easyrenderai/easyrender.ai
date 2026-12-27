---

group: "obj-vs-fbx"
topic: formats
title: "OBJ o FBX: che cosa contiene ogni file e quando inviarlo"
description: "OBJ per una mesh statica che apre qualsiasi programma 3D, FBX per rig, animazioni e motori di gioco. Impostazioni, una prova misurata e i controlli."
date: 2026-12-12
updated: 2026-12-12
author: Jorge Rodríguez
authorType: person
keyword: "obj vs fbx"
cta: "Ti serve un modello di prodotto da inviare in OBJ o FBX? Carica una foto e controlla l’anteprima gratuita delle angolazioni prima di spendere crediti."
---

Invia un OBJ quando a chi riceve serve una mesh statica con materiali semplici, che quasi ogni programma 3D apre. Invia un FBX quando la consegna include scheletro, animazione o una gerarchia di parti, o quando chi riceve lavora in un motore di gioco come Unity. In entrambi i casi riapri la consegna da una cartella vuota prima di inviarla.

![Illustrazione di un piccolo sgabello da laboratorio con una traversa tra le gambe, la metà sinistra verniciata azzurro chiaro e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/obj-vs-fbx/hero.webp "Illustrazione, non un risultato di Easy Render: uno sgabello disegnato per metà nella sua vernice e per metà come la mesh che portano entrambi i formati.")

## Che cosa contiene ciascun formato?

OBJ è un elenco in testo semplice di vertici e facce, con i materiali in un file MTL separato. Il [manuale di Blender sull’OBJ](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html) lo definisce un formato di testo diffuso con un supporto solo di base per geometria e materiali, ed elenca che cosa lascia fuori: armature, luci, camere, empty, relazioni di parentela e trasformazioni.

FBX è un formato di scena binario. La [pagina del manuale di Blender sull’FBX](https://docs.blender.org/manual/en/5.2/files/import_export/fbx_legacy.html) lo descrive come molto usato per scambiare dati 3D tra applicazioni, soprattutto personaggi animati e scene complesse, e cita Maya, 3ds Max, Cinema 4D, Unity e Unreal Engine tra i programmi che lo leggono.

| Che cosa devi inviare                  | OBJ                                            | FBX                                            |
| -------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| Mesh, UV e normali                     | Sì                                             | Sì                                             |
| Materiali                              | In un file di testo MTL separato               | Dentro il file, convertiti dai nodi di Blender |
| Immagini delle texture                 | File sciolti a cui punta l’MTL                 | File sciolti, o incorporati nell’FBX           |
| Oggetti padre e figlio, trasformazioni | No                                             | Sì                                             |
| Scheletro e animazione                 | No; Blender può scrivere un OBJ per fotogramma | Sì, compresa l’animazione bakata               |
| Che cosa leggi senza un programma 3D   | Tutto: è testo                                 | Poco: Blender lo scrive in binario             |

![Una consegna OBJ in tre parti, la geometria in testo, il file di materiali MTL e una cartella di immagini sciolte che deve restargli accanto, accanto a una consegna FBX come un unico file binario con le immagini incorporate, che porta mesh, materiali, gerarchia, scheletro e animazione](diagram:obj-fbx-packages "Che cosa spacchetta chi riceve. Un OBJ sono tre cose che funzionano solo insieme; un FBX può viaggiare come un unico file.")

## Quale dei due conviene inviare?

Chiedi a chi riceve che cosa farà con il modello, poi scegli tra questi casi.

- **Un prodotto statico per un render o una scena 3D:** vanno bene entrambi. OBJ è la scelta più sicura quando non sai quale programma userà chi riceve, perché quasi ogni programma 3D lo importa.
- **Un motore di gioco:** FBX. Il [manuale di Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) legge entrambi, ma dice che Unity usa l’FBX come catena di importazione interna e lo considera la pratica migliore.
- **Qualsiasi cosa con rig o animazione:** FBX, perché l’OBJ non ha scheletro né curve di animazione.
- **Una scheda prodotto, un negozio o l’AR:** nessuno dei due. Invia un GLB, come spiega [che cos’è un file GLB](/it/guide/file-glb), con uno USDZ per iPhone come descritto in [GLB o USDZ](/it/guide/glb-vs-usdz).

Il nostro verdetto per arredamento e complementi: OBJ per un designer o un render artist che lo ha chiesto, FBX per i motori di gioco e tutto ciò che si muove, GLB per tutto ciò che vede chi compra.

## Che cosa abbiamo misurato sullo stesso modello?

Abbiamo convertito un comodino di Easy Render, un GLB da 1.302.804 byte, con lo script di conversione che sta dietro ai download OBJ e FBX di Easy Render, eseguito in locale in Blender 5.2.3 LTS. Poi abbiamo spostato ogni download in una sua cartella vuota e l’abbiamo riaperto in una scena nuova di Blender.

| Consegna        | File che ricevi                                      | Peso                                         | Riaperto con                              |
| --------------- | ---------------------------------------------------- | -------------------------------------------- | ----------------------------------------- |
| OBJ, in uno zip | `model.obj`, `model.mtl`, `textures/` con 2 immagini | OBJ da 7.638.332 byte; zip da 2.199.637 byte | 69.910 triangoli, mappa colore da 1024 px |
| FBX             | `model.fbx` con le immagini incorporate              | 2.850.204 byte                               | 69.910 triangoli, mappa colore da 1024 px |

L’OBJ in testo è il singolo file più pesante, quasi il triplo dell’FBX, ma si comprime bene: lo zip con tutte le texture pesava meno dell’FBX. Misura l’intero pacchetto che scarica chi riceve, non il file principale.

![Due render di Blender dello stesso comodino in legno scuro con due cassetti, dalla stessa camera e con la stessa luce, riaperto dalla consegna OBJ a sinistra e da quella FBX a destra](/blog/figures/obj-vs-fbx/reopen-pair.webp "Render delle due consegne riaperte di un comodino di Easy Render. A sinistra: OBJ con il suo MTL e la cartella delle texture. A destra: FBX con le immagini incorporate. Stessi triangoli, stessa mappa colore.")

L’orientamento è arrivato in due modi diversi. L’importatore OBJ ha messo in piedi il comodino aggiungendo all’oggetto una rotazione di 90 gradi, mentre l’FBX è arrivato con la rotazione già applicata alla mesh. Entrambi sembravano identici, ma uno script che legge la rotazione dell’oggetto vedrebbe due valori diversi.

## Come esporti un OBJ in modo che arrivino le texture?

La maggior parte delle consegne OBJ rotte ha perso il collegamento tra l’MTL e le immagini. La [specifica MTL](https://paulbourke.net/dataformats/mtl/) definisce `map_Kd` come la riga che collega una texture di colore al materiale, e senza quella riga chi riceve vede un modello grigio o bianco. I passaggi usano i nomi dell’interfaccia inglese di Blender.

1. **Prima estrai le immagini.** Un modello importato da un GLB tiene le texture nella memoria di Blender. Usa **File → External Data → Unpack Resources** perché ogni immagine diventi un file vero a cui l’MTL può puntare.
2. **Esporta con i materiali attivi.** In **File → Export → Wavefront (.obj)** lascia spuntato **Materials**. **PBR Extensions** aggiunge all’MTL i valori di roughness e metallic.
3. **Imposta Path Mode su Copy.** Il manuale dice che Copy copia ogni immagine all’esportazione e la richiama con un percorso relativo, così la cartella funziona su qualsiasi computer.
4. **Allinea gli assi a quelli di chi riceve.** Blender ha la Z in alto; per un programma con la Y in alto il manuale indica **-Z Forward** e **Y Up**.
5. **Leggi l’MTL.** Aprilo in un editor di testo e cerca una riga `map_Kd` con un percorso relativo come `textures/oak.jpg`.
6. **Comprimi la cartella** in uno zip con OBJ, MTL e immagini, mantenendo la stessa struttura.

Calcola dieci minuti la prima volta. Dopo è un preset di esportazione e un’occhiata all’MTL.

## Come invii un FBX che si apra uguale altrove?

1. **Imposta Path Mode su Copy e attiva Embed Textures** (il pulsante accanto), così le immagini viaggiano dentro il file.
2. **Scegli gli assi** che usa chi riceve, come per l’OBJ, e mettetevi d’accordo sull’unità di misura prima di esportare.
3. **Includi solo ciò che consegni.** Attiva **Selected Objects** e disattiva camere e luci, a meno che non te le abbiano chieste.
4. **Per l’animazione, lascia attivo Bake Animation** e controlla il primo e l’ultimo fotogramma di una clip nel programma di destinazione.
5. **Shading morbido:** il manuale dice che **Normals Only** è in genere l’opzione più precisa quando l’importatore supporta le normali personalizzate.

## Come controlli la consegna prima di inviarla?

L’obiettivo è che chi riceve apra il file una volta e continui a lavorare. Lo misuri con quattro valori da confrontare prima e dopo: triangoli, numero di texture, dimensione della mappa colore e posizione dritta del modello.

1. Copia la consegna in una cartella vuota, o decomprimila lì, così niente sul tuo disco riempie un vuoto.
2. Aprila in una scena nuova del programma di destinazione, o in Blender se non ce l’hai.
3. Confronta triangoli e numero di texture con l’originale, controlla che il modello stia dritto e guardi davanti, e ingrandisci un dettaglio che conosci.
4. Per un controllo rapido senza installare nulla, il visualizzatore 3D gratuito di Easy Render apre file OBJ e FBX nel browser.

Il [manuale di Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) consiglia la stessa abitudine: reimporta i file FBX o OBJ esportati nel tuo programma 3D per verificare che sia stato esportato tutto.

## Che cosa va storto, e come lo risolvi?

| Sintomo                                        | Causa probabile                                      | Soluzione                                                               |
| ---------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------- |
| L’OBJ si apre grigio o bianco                  | Manca l’MTL, o non ha una riga `map_Kd`              | Invia l’MTL e le immagini; esporta con Path Mode su Copy                |
| L’MTL non ha nessuna riga di texture           | Le immagini erano impacchettate nella scena          | Estrai le risorse in file, poi esporta di nuovo                         |
| Il modello è sdraiato sulla schiena            | L’asse verticale è diverso tra i due programmi       | Esporta con -Z Forward e Y Up per un programma con la Y in alto         |
| Il modello è 100 volte troppo grande o piccolo | Centimetri da una parte, metri dall’altra            | Concordate l’unità, poi imposta la scala in esportazione o importazione |
| Il rig o l’animazione sono spariti             | Il file è stato inviato come OBJ                     | Invia un FBX con Bake Animation attivo                                  |
| L’FBX arriva senza texture                     | Path Mode lasciato su Auto, immagini non incorporate | Imposta Path Mode su Copy e attiva Embed Textures                       |
| Shading duro e sfaccettato                     | Normali o smussature non esportate                   | Esporta le normali; per l’FBX prova Smoothing su Normals Only           |

Correggi una causa per esportazione e ricontrolla nella cartella vuota. Due cambiamenti insieme ti impediscono di capire quale ha funzionato. Se il file l’hai ricevuto e non esportato tu, guarda [come aprire un OBJ e recuperarne il colore](/it/guide/file-obj).

## Dove si inserisce Easy Render?

Easy Render crea un modello di prodotto da una foto e consegna un GLB e uno USDZ, con OBJ, FBX e BLEND come download aggiuntivi. L’OBJ arriva come zip con OBJ, MTL e una cartella di texture, e l’FBX porta le immagini al suo interno.

Un cambio di colore fatto nell’editor dei materiali viene scritto nella texture di entrambi, così chi riceve vede la finitura che hai scelto. Quanto costa un modello lo trovi nei [prezzi di Easy Render](/it/prezzi).

Se il modello ti serve ancora, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le strade possibili. Per la famiglia più ampia dei formati leggi la guida ai [formati di file 3D per web, AR e modifica](/it/guide/formati-file-3d), e [come esportare un GLB da Blender](/it/guide/esportare-glb-blender) copre il lato web della stessa consegna.

Se hai solo il GLB, il convertitore 3D gratuito di Easy Render ne ricava un OBJ nel tuo browser.

## FAQ

### L’FBX è sempre più leggero dell’OBJ?

No: nella nostra prova l’FBX pesava 2,85 MB e l’OBJ in testo 7,64 MB, ma il pacchetto OBJ compresso con le texture pesava 2,20 MB. Il peso dipende dalla mesh, dalle texture e dalle opzioni di esportazione. Confronta il pacchetto completo che scarica chi riceve, con tutte le immagini, e non solo il file principale.

### Un file OBJ può contenere un’animazione?

Non come rig né come curve di animazione. Blender può esportare un OBJ numerato per ogni fotogramma di un intervallo, il che dà a chi riceve una sequenza di mesh statiche e moltissimi file. Per un personaggio, una parte mobile o qualsiasi cosa con uno scheletro invia un FBX, o un GLB quando l’animazione deve girare sul web.

### Quale formato devo inviare a Unity?

L’FBX. Unity legge OBJ e FBX, ma il suo manuale dice che l’FBX è la sua catena di importazione interna e lo consiglia ogni volta che è possibile. Esporta con Path Mode su Copy ed Embed Textures attivo, concordate assi e unità di misura, poi reimporta il file una volta per controllarlo prima della consegna.

### Nel mio negozio online conviene usare OBJ o FBX?

Nessuno dei due. I visualizzatori dei negozi e l’AR su Android leggono il GLB, e l’AR su iPhone legge lo USDZ. Tieni OBJ e FBX per le consegne a designer, render artist e sviluppatori di giochi, e dai al negozio un GLB ricavato dalla stessa sorgente, così ogni versione mostra lo stesso prodotto.
