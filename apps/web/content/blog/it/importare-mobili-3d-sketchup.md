---

group: "import-furniture-models-into-sketchup"
topic: formats
title: "Importare un GLB in SketchUp: modelli 3D di mobili"
description: "Importa in SketchUp il GLB di un mobile: quale edizione lo legge, i passaggi, i controlli su misure e materiali e come farne un componente riutilizzabile."
date: 2026-12-15
updated: 2026-12-15
author: Jorge Rodríguez
authorType: person
keyword: "importare glb in sketchup"
cta: "Ti serve per SketchUp il modello di un mobile di cui hai solo una foto? Caricala e controlla prima l’anteprima gratuita delle angolazioni."
---

Per importare in SketchUp il GLB di un mobile, usa l’app desktop con un piano Pro o Studio, versione 2024 o successiva: scegli File → Import, seleziona il file e lascia attivo Preserve Drawing Origin. Controlla che il pezzo stia dritto e corrisponda alla scheda tecnica, poi trasformalo in un componente con gli assi alla base.

![Illustrazione di una panca bassa con schienale, la metà sinistra imbottita in tessuto verde salvia e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/import-furniture-models-into-sketchup/hero.webp "Illustrazione, non un risultato di Easy Render: una panca imbottita disegnata per metà nel suo tessuto e per metà come la mesh che SketchUp riceve all’importazione.")

## Quale SketchUp può importare il GLB di un mobile?

Il GLB è la forma binaria del glTF, il formato in cui oggi arriva la maggior parte dei modelli di mobili: un solo file con mesh, materiali e texture. SketchUp l’ha aggiunto tardi, quindi la risposta dipende dall’edizione e dal piano.

Le [note di rilascio di SketchUp Desktop 2024.0](https://help.sketchup.com/it/release-notes/sketchup-desktop-20240) hanno annunciato importazione ed esportazione sia del glTF sia dell’USDZ. La [tabella dei formati supportati](https://help.sketchup.com/it/sketchup/using-sketchup-data-other-modeling-programs-or-tools) di SketchUp elenca glTF e USDZ nei piani Pro e Studio, e COLLADA (.dae) e 3DS nei piani Go, Pro e Studio.

| Il tuo SketchUp                  | Che cosa importa per un modello di mobile        | Strada                                              |
| -------------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| Desktop, Pro o Studio, dal 2024  | GLB                                              | File → Import, poi il GLB                           |
| Desktop, prima del 2024          | COLLADA (.dae), 3DS                              | Converti prima il GLB in COLLADA                    |
| SketchUp for Web, in abbonamento | .skp, .stl, .dwg, .dxf, .dae, .kmz, .3ds e altri | COLLADA zippato con la cartella delle texture       |
| SketchUp Free nel browser        | .skp, .jpg, .png                                 | Apri il modello in una copia desktop, salva un .skp |

La colonna del web viene dalla [pagina sulla gestione dei file](https://help.sketchup.com/it/sketchup-web/file-management) di SketchUp for Web, che non elenca il glTF. Per un DAE chiede di mettere le texture in una cartella, zippare quella cartella con il modello e importare lo zip.

![Tre strade in SketchUp: desktop Pro o Studio importa un GLB, SketchUp for Web in abbonamento accetta un COLLADA zippato con le texture, SketchUp Free accetta solo un .skp; tutte e tre finiscono in Make Component](diagram:sketchup-import-routes "Schema: il file che ogni SketchUp accetta per un modello di mobile. Le tre strade finiscono allo stesso modo, con il modello trasformato in componente.")

## Che cosa controllare nel GLB prima di importarlo?

Apri prima il GLB da solo, così sai com’è il risultato corretto prima che entri in gioco SketchUp. Va bene qualsiasi visualizzatore glTF nel browser che lo apra senza caricarlo su un server.

1. **Guardalo dritto e di fronte.** La [specifica glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) definisce +Y come alto e dice che il fronte di un asset guarda verso +Z, con tutte le distanze in metri. Un file di mobile fatto bene sta in piedi nel visualizzatore.
2. **Conosci le sue misure.** Tieni accanto larghezza, profondità e altezza della scheda del produttore. Controllerai il pezzo importato con quelle, non con il visualizzatore.
3. **Controlla il formato delle texture.** Il glTF di base prevede PNG e JPEG come formati di immagine. Un GLB ottimizzato per il web può portare texture WebP con un’estensione; se SketchUp importa un file del genere senza colore, esportalo di nuovo con texture JPEG.
4. **Conta i triangoli.** Un pezzo che inserisci molte volte si moltiplica. Il GLB del comodino che abbiamo usato per il controllo qui sotto ha 69.910 triangoli, quindi otto copie in una scena fanno circa 560.000.

![Un comodino a due cassetti in legno marrone dritto su un pavimento grigio, visto di tre quarti con i frontali dei cassetti a destra, renderizzato in Blender](/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp "Render in Blender 5.2.3 del GLB del comodino di Easy Render, importato senza modifiche: sta dritto con lo zoccolo sul piano del pavimento, il riferimento da confrontare con ciò che SketchUp mostra dopo l’importazione.")

## Come importi un GLB in SketchUp, passo per passo?

Questi passaggi seguono la [guida di SketchUp ai file glTF](https://help.sketchup.com/it/sketchup/working-gltf-files) per l’app desktop. I nomi dei comandi sono quelli dell’interfaccia in inglese, come nella guida ufficiale.

1. **Apri un file con un modello metrico.** In Window → Model Info → Units imposta l’unità di lunghezza che usi con i clienti, centimetri o millimetri per i mobili. Confronterai il pezzo importato in quell’unità.
2. **Scegli File → Import.** Seleziona il file `.glb` e apri Options.
3. **Lascia attivo Preserve Drawing Origin.** È attivo per impostazione predefinita e usa l’origine salvata nel file. Disattivalo solo se vuoi posizionare il pezzo con il cursore.
4. **Fai clic su Import e posizionalo.** Giraci intorno una volta con uno stile ombreggiato con texture.
5. **Controlla le dimensioni.** Misura larghezza, profondità e altezza con lo strumento Tape Measure. Se non corrispondono alla scheda tecnica, scala il modello in modo uniforme con lo strumento Scale: trascina una maniglia d’angolo e digita il fattore, larghezza misurata divisa per larghezza importata.
6. **Controlla l’orientamento.** Se il pezzo è sdraiato sul retro, ruotalo di 90 gradi attorno all’asse rosso con lo strumento Rotate. Se guarda verso il muro, ruotalo attorno all’asse blu.

Se il modello viene da Easy Render e hai inserito le sue misure nella scheda Dimensioni prima di scaricarlo, si importa a quella grandezza e il passaggio 5 diventa un controllo.

Salva questo file come master pulito del pezzo. Tutto ciò che viene dopo, dai componenti alle modifiche dei materiali, si fa su una copia.

## Come trasformi il mobile in un componente riutilizzabile?

È il componente a rendere utile un modello di mobile in SketchUp: lo inserisci dieci volte, ne modifichi uno e cambiano tutti e dieci. La guida di SketchUp alla [creazione di un componente di base](https://help.sketchup.com/it/sketchup/creating-basic-component) descrive la finestra che si usa.

1. **Seleziona il modello importato e scegli Edit → Make Component.**
2. **Dagli un nome in Definition.** Usa prodotto e finitura, per esempio "Panca rovere lino salvia", e aggiungi lo SKU in Description.
3. **Imposta Set Component Axes.** Metti l’origine in un angolo posteriore a terra, con l’asse rosso lungo il retro e l’asse blu verso l’alto. Quell’angolo è il punto di inserimento che agganci a una parete e al pavimento.
4. **Imposta Glue To su Horizontal.** Così il pezzo resta attaccato ai pavimenti e alle altre facce orizzontali mentre lo sposti.
5. **Lascia selezionato Replace Selection with Component** e fai clic su Create.

![Una madia disegnata come un parallelepipedo con gli assi del componente nell’angolo posteriore in basso: un asse lungo la larghezza, uno lungo la profondità, uno verso l’alto per l’altezza](diagram:component-insertion-point "Schema: dove impostare gli assi del componente di un mobile. Con l’origine nell’angolo posteriore a terra, ogni copia si aggancia alla parete e al pavimento in un solo movimento.")

## Che cosa succede ai materiali all’importazione?

Il lettore glTF di SketchUp traduce il materiale PBR in quello di SketchUp. Secondo la sua pagina di aiuto, imposta il colore diffuso dal materiale, dà ai materiali con texture un colore diffuso bianco puro ed estrae valori e mappe di metallicità, ruvidità e occlusione ambientale, oltre alle mappe normali e di emissione.

| Che cosa vedi dopo l’importazione                    | Che cosa significa                                  | Che cosa fare                                                         |
| ---------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------- |
| Venature del legno e tessuto come previsto           | La texture del colore di base è arrivata            | Niente; controllala una volta in uno stile con texture                |
| Il pezzo è tutto bianco                              | La texture del colore non si è caricata             | Controlla il formato delle texture; esporta di nuovo con texture JPEG |
| Troppo lucido o troppo piatto in un motore di render | Ruvidità o metallicità lette in modo diverso lì     | Regola il materiale nel motore di render, non nel file sorgente       |
| I colori sembrano più pallidi che nel visualizzatore | I due programmi illuminano la scena in modo diverso | Confronta sotto una luce neutra prima di modificare la texture        |

Modifica i materiali dentro il componente, così ogni copia del pezzo nel modello si aggiorna.

## Che cosa va storto quando importi mobili in SketchUp?

| Sintomo                                        | Causa                                                           | Soluzione                                                                          |
| ---------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Il glTF non c’è tra i tipi di file importabili | Piano Web o Go, o desktop precedente al 2024                    | Usa una copia desktop Pro o Studio, o passa per il COLLADA                         |
| Il pezzo arriva lontano dagli assi             | L’origine del file è lontana dal modello                        | Importa di nuovo con Preserve Drawing Origin disattivato e posizionalo a mano      |
| È sdraiato sul retro                           | Un asse verticale cambiato in un passaggio di conversione       | Ruota di 90 gradi attorno all’asse rosso, poi crea il componente                   |
| È troppo grande o troppo piccolo               | Unità perse in una conversione, o modello dimensionato a occhio | Scala in modo uniforme sulla larghezza della scheda tecnica con lo strumento Scale |
| Un DAE si importa senza texture sul web        | Texture non zippate con il modello, o percorsi sbagliati        | Zippa insieme il modello e la cartella delle texture e importa lo zip              |
| SketchUp rallenta con molte sedie              | Molte copie di una mesh densa                                   | Usa i componenti, nascondi ciò che la camera non vede, o semplifica                |

Se ti serve il COLLADA, esportalo da un programma che lo scrive ancora. Blender 5.2, che abbiamo usato per il controllo qui sopra, non elenca più il COLLADA tra i [formati di importazione ed esportazione](https://docs.blender.org/manual/it/5.2/files/import_export.html) del suo manuale.

Se il fornitore ha solo un OBJ, [aprilo, controlla colore e misure e salvalo come GLB](/it/guide/file-obj) prima di importarlo.

Per alleggerire un file denso prima dell’importazione, [come comprimere un file GLB](/it/guide/comprimere-glb) confronta la riduzione di mesh e texture con risultati misurati. [Quale formato di file 3D scegliere](/it/guide/formati-file-3d) spiega dove servono GLB, USDZ, OBJ e FBX.

Se al posto del GLB ricevi un OBJ o un FBX, [OBJ o FBX](/it/guide/obj-vs-fbx) spiega che cosa porta ciascun file e che cosa può andare perso.

## Come sai se l’importazione è andata a buon fine?

Fai tre controlli in SketchUp prima che il pezzo entri in un progetto:

1. **Dimensioni.** Larghezza, profondità e altezza misurate con lo strumento Tape Measure corrispondono alla scheda tecnica entro la tua tolleranza, per esempio un centimetro.
2. **Contatto.** Il pezzo sta sul piano del terreno con i piedi che lo toccano.
3. **Inserimento.** Una nuova copia trascinata dal pannello Components si aggancia al pavimento e alla parete con il suo angolo posteriore.

Quando passano tutti e tre, il pezzo è pronto per una pianta, una presentazione al cliente o una stanza allestita. Come posizionarlo in modo credibile in una stanza renderizzata è spiegato in [come usare modelli 3D di mobili nell’home staging](/it/guide/modelli-3d-mobili-home-staging).

Se preferisci ambientarlo in Blender con l’aiuto di Claude, [Blender MCP con Claude](/it/guide/blender-mcp-claude) mostra come farlo su una copia della scena senza toccare la mesh.

## Dove trovi il GLB di un mobile di cui hai solo una foto?

Chi progetta interni ha spesso il divano che il cliente possiede già, o la foto di un fornitore, e nessun modello. Easy Render trasforma una foto di prodotto in un GLB e un USDZ, con OBJ, FBX e BLEND come esportazioni aggiuntive. Controlli gratis la tavola delle angolazioni con un account gratuito, senza carta, e spendi {{renderCredits}} crediti solo quando crei il modello.

I piani sono nei [prezzi di Easy Render](/it/prezzi). Il GLB passa poi per gli stessi passaggi di importazione, controllo delle misure e componente di qualsiasi altro file. Le altre strade per avere un modello, da un artista 3D alla fotogrammetria, sono confrontate in [come creare un modello 3D](/it/guide/come-creare-un-modello-3d).

## FAQ

### Tutte le edizioni di SketchUp importano un file GLB?

No. L’importazione del glTF è arrivata con SketchUp Desktop 2024.0, e SketchUp elenca il glTF nei piani Pro e Studio. SketchUp for Web non elenca il glTF tra i formati di importazione, quindi sul web porti un COLLADA zippato con le sue texture, oppure apri prima il GLB in una copia desktop.

### Posso usare modelli di mobili da 3D Warehouse o da una libreria?

Sì, se la licenza consente il tuo uso. Importa il modello prima in un file vuoto e controlla dimensioni, orientamento e numero di triangoli prima che entri in un progetto per un cliente. I modelli di libreria arrivano da molti autori, quindi metti in conto di impostare gli assi del componente e rinominare ognuno.

### Perché il mio modello arriva con le dimensioni sbagliate?

Di solito una conversione ha letto male le unità, o il modello non è mai stato dimensionato sul pezzo vero. Il glTF salva metri, quindi un passaggio che li legge come pollici o centimetri cambia le dimensioni. Misura la larghezza con Tape Measure, confrontala con la scheda tecnica e scala tutto il pezzo in modo uniforme.

### Conviene esplodere il modello importato?

Non per un mobile che inserirai più di una volta. Trasformalo invece in un componente, così ogni copia condivide una sola definizione e un solo set di materiali. Esplodilo solo quando devi modificare la geometria, e poi ricrea il componente con gli assi alla base.
