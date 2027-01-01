---

group: "3d-furniture-models-home-staging"
topic: making
title: "Modelli 3D di mobili per l’home staging: come inserirli"
description: "Inserisci modelli 3D di mobili in una scena di home staging: orienta e dimensiona ogni pezzo, appoggialo a terra, adatta la luce e controlla dalla camera."
date: 2026-12-08
updated: 2026-12-08
author: Jorge Rodríguez
authorType: person
keyword: "modelli 3d di mobili per home staging"
cta: "Devi allestire una stanza con il divano del cliente o la lampada di un fornitore? Carica la foto e controlla l’anteprima gratuita prima di creare il modello."
---

Per usare modelli 3D di mobili nell’home staging, apri ogni pezzo nel tuo programma di scena e controlla da che parte è rivolto. Porta l’origine a terra, scala il modello sulle misure della scheda tecnica e appoggialo sul piano del pavimento. Adatta la luce della stanza, poi controllalo dalla camera finale e da una seconda angolazione.

![Illustrazione di una consolle stretta, la metà sinistra con piano beige e gambe scure e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/3d-furniture-models-home-staging/hero.webp "Illustrazione, non un risultato di Easy Render: una consolle disegnata per metà finita e per metà come mesh nuda, l’oggetto che chi fa home staging inserisce in una scena.")

## Perché allestire una stanza con modelli 3D di mobili?

L’home staging aiuta chi compra a leggere una stanza. Nel [Profile of Home Staging 2025](https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market) della National Association of Realtors, l’83% degli agenti dal lato dell’acquirente ha detto che l’allestimento aiuta chi compra a immaginare l’immobile come la propria casa futura. Il sondaggio ha raccolto 1.266 risposte valide di agenti statunitensi a febbraio 2025.

Lo stesso rapporto indica le stanze che gli agenti considerano più importanti da allestire: il soggiorno (37%), la camera padronale (34%) e la cucina (23%). Se allestisci scene con modelli 3D, sono queste le stanze per cui costruire per prime una libreria di mobili.

I modelli hanno senso quando allestisci la stessa stanza in più stili, quando l’immobile è ancora vuoto o in ristrutturazione, o quando un cliente vuole vedere i propri mobili nella nuova casa. Con una libreria di modelli ben preparati, la seconda e la terza versione di una stanza diventano una sostituzione di pezzi, non una ricostruzione.

## Quale file apre il tuo programma di staging?

Le scene di home staging si costruiscono spesso in Blender o in SketchUp. I mobili arrivano di solito in GLB, la forma binaria del glTF, che porta mesh, materiali e texture in un unico file.

| Programma                        | File da importare                     | Dove                                                   |
| -------------------------------- | ------------------------------------- | ------------------------------------------------------ |
| Blender                          | GLB                                   | File → Import → glTF 2.0                               |
| SketchUp Pro o Studio, desktop   | GLB                                   | File → Importa, con il tipo di file GLB                |
| SketchUp for Web, in abbonamento | DAE (COLLADA), zippato con le texture | Il pannello di importazione; il glTF non è nella lista |
| Uno strumento che chiede l’OBJ   | OBJ con il suo MTL e le texture       | Converti prima il GLB, poi importa i tre file insieme  |

L’aiuto di SketchUp documenta l’[importazione del GLB su desktop](https://help.sketchup.com/it/sketchup/working-gltf-files) e l’[elenco dei formati di SketchUp for Web](https://help.sketchup.com/it/sketchup-web/file-management).

Per uno strumento che legge solo l’OBJ, un convertitore trasforma il GLB in un OBJ con il suo file dei materiali e le texture di colore. Il percorso completo per SketchUp è in [come importare un modello 3D di un mobile in SketchUp](/it/guide/importare-mobili-3d-sketchup).

## Come prepari un modello di mobile prima di posizionarlo?

Prepara ogni pezzo una volta sola, nel suo file, e salva il risultato come versione da usare negli allestimenti. I passaggi qui sotto usano Blender 5.2 con l’interfaccia in inglese, dove li abbiamo provati; gli stessi controlli valgono in qualsiasi programma.

1. **Controlla le unità.** In Scene Properties → Units lascia l’Unit System su Metric e l’Unit Scale a 1. La [specifica glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) esprime tutte le distanze lineari in metri, quindi una scala a 1 mantiene corretti i numeri che digiti. Il [manuale di Blender](https://docs.blender.org/manual/it/5.2/scene_layout/scene/properties.html) precisa che l’Unit Scale cambia solo il modo in cui i valori vengono mostrati.
2. **Importa e controlla il fronte.** La specifica glTF dice che il fronte di un asset guarda verso +Z, e l’importatore di Blender lo raddrizza con l’altezza sull’asse Z. Premi 1 del tastierino numerico per la vista Front: devi vedere il fronte del divano, non il fianco. Se non è così, ruotalo attorno a Z e applica la rotazione con Ctrl+A.
3. **Porta l’origine a terra.** Sposta il pezzo in modo che il punto più basso stia a Z = 0, aggancia il cursore 3D all’origine del mondo e usa Object → Set Origin → [Origin to 3D Cursor](https://docs.blender.org/manual/it/5.2/scene_layout/object/origin.html). Da quel momento, una posizione pari a zero significa "appoggiato al pavimento".
4. **Dimensionalo dalla scheda tecnica.** Apri il pannello N, leggi la larghezza in Item → Dimensions e scala in modo uniforme per la larghezza misurata divisa per quel valore. La scala uniforme conserva le proporzioni del modello; poi applica la scala con Ctrl+A.
5. **Dagli un nome e segnalo come asset.** Rinomina l’oggetto con prodotto e finitura, fai clic destro e scegli Mark as Asset. L’[Asset Browser](https://docs.blender.org/manual/it/5.2/editors/asset_browser.html) ti permette poi di trascinarlo in qualsiasi file di stanza, come copia aggiunta.

Le misure arrivano dalla scheda del produttore o dal tuo metro, mai da una stima a occhio nella viewport. Chi digita 210 cm per un divano che ne misura 196 venderà la stanza con un divano che non c’è. Sono le stesse misure che chi compra cerca nella [scheda prodotto di un mobile](/it/guide/scheda-prodotto-arredamento).

Un GLB di Easy Render scaricato dopo aver inserito larghezza, profondità o altezza nella scheda Dimensioni della sua pagina arriva già a quella grandezza: il passaggio 4 diventa un controllo, senza scalarlo a mano.

## Come posizioni il pezzo perché sembri vero?

Quasi tutto ciò che fa sembrare un mobile incollato sulla scena succede dove tocca il pavimento. Un pezzo sollevato di pochi centimetri proietta un’ombra che parte lontano dai piedi, e l’occhio nota quello stacco prima ancora del tessuto.

![Due render di Blender dello stesso tavolino rotondo in legno su un pavimento grigio sotto una luce Sun: a sinistra fluttua appena e l’ombra parte lontano dalle gambe, a destra le gambe poggiano a terra e toccano la loro ombra](/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp "Due render in Cycles del GLB del tavolino di Easy Render in Blender 5.2.3, stessa camera e stessa luce. A sinistra una copia sollevata di 6 cm, con l’ombra staccata dalle gambe. A destra il punto più basso a zero, con l’ombra che incontra le gambe dove toccano il pavimento.")

Quel confronto l’abbiamo renderizzato noi: lo stesso tavolino di Easy Render, una luce Sun, Cycles a 256 campioni, una volta sollevato di 6 cm e una volta appoggiato al pavimento. La differenza si vede dove le gambe incontrano il pavimento, e da nessun’altra parte.

![Sei passaggi di posizionamento in ordine: orientare, fissare l’origine, dimensionare dalla scheda tecnica, posizionare nella stanza, adattare la luce, controllare dalle camere, ognuno con la verifica che lo chiude](diagram:staging-placement-flow "Schema: l’ordine in cui posizioniamo un modello di mobile in una scena. Ogni passaggio si chiude con una verifica, così un errore si trova dove nasce.")

1. **Appoggialo sul piano del pavimento.** Con l’origine a terra, imposta la Z della posizione all’altezza del pavimento. Controlla da una vista laterale che nessuna gamba affondi nel pavimento.
2. **Staccalo dalle pareti e dagli altri pezzi.** Passa alla vista Top e controlla lo spazio tra il pezzo e il battiscopa, il termosifone e il mobile accanto. Un mobile vero raramente è attaccato al muro.
3. **Adatta la luce.** Metti la luce principale dove sono la finestra o la lampada e riproducine la morbidezza: un sole con angolo piccolo dà ombre nette, una finestra con cielo coperto le dà morbide.
4. **Componi su una foto quando la stanza è reale.** In Cycles, un piano del pavimento impostato come [shadow catcher](https://docs.blender.org/manual/it/5.2/render/cycles/object_settings/object_data.html) riceve solo le ombre, così il pezzo può stare su una foto della stanza vuota con la sua ombra.
5. **Controlla dalla camera finale e da un’altra.** Un divano che sembra giusto dall’inquadratura dell’annuncio può comunque tagliare una porta vista dal corridoio.

## Che cosa va storto quando allestisci con mobili 3D?

| Sintomo                                        | Causa                                                    | Soluzione                                                                        |
| ---------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Il pezzo sembra fluttuare                      | Origine non a terra, o un piccolo sollevamento rimasto   | Porta l’origine alla base, metti Z all’altezza del pavimento, controlla di lato  |
| Il divano sembra troppo grande per la stanza   | Scalato a occhio, o solo lungo un asse                   | Riscala in modo uniforme sulla larghezza della scheda tecnica e applica la scala |
| È rivolto verso il muro                        | Direzione del fronte non controllata dopo l’import       | Ruota attorno a Z nella vista Front e applica la rotazione                       |
| Le ombre vanno dalla parte sbagliata           | Luce principale non dove c’è la finestra                 | Sposta la luce principale dal lato della finestra                                |
| Il legno sembra plastica                       | Ruvidità e luce troppo dure per il materiale             | Ammorbidisci prima la luce; controlla il materiale in una scena da studio neutra |
| Una gamba sparisce dentro un tappeto           | La mesh del tappeto è più spessa del piano del pavimento | Solleva il pezzo dello spessore del tappeto, solo dove ci poggia sopra           |
| Il secondo render mostra un urto con una porta | Posizione controllata da una sola camera                 | Controlla ogni pezzo dalla vista Top prima di renderizzare                       |

Correggi i primi tre nel file del mobile, non nella scena della stanza. Un asset corretto resta corretto in ogni stanza in cui lo inserisci.

## Come misuri se l’allestimento funziona?

Fissa obiettivi che puoi verificare prima che il cliente veda qualcosa. Ogni pezzo deve poggiare a terra nella vista laterale, stare dentro la stanza nella vista Top e corrispondere alla scheda tecnica entro la tua tolleranza, per esempio un centimetro su ogni dimensione.

Sul lato del lavoro, conta i giri di revisione per stanza e il tempo per consegnare un secondo stile della stessa stanza. Una libreria di asset preparati dovrebbe ridurre entrambi, perché cambiare stile diventa sostituire pezzi già orientati, dimensionati e appoggiati a terra.

## Dove entra un modello creato da una foto?

Chi fa home staging spesso ha solo una foto: la poltrona del cliente, una credenza vintage, una lampada dal catalogo di un fornitore. Easy Render trasforma una foto di prodotto in un GLB e un USDZ, con OBJ, FBX e BLEND come esportazioni aggiuntive, e i file passano poi per gli stessi passaggi di preparazione di qualsiasi modello di libreria.

Controlli gratis la tavola delle angolazioni con un account gratuito, senza carta, e spendi {{renderCredits}} crediti solo quando crei il modello; i piani sono nei [prezzi di Easy Render](/it/prezzi).

Come deve essere la foto è spiegato in [come creare il modello 3D di un mobile da una foto](/it/guide/modello-3d-mobile-da-foto), e le altre strade, dalla fotogrammetria a un artista 3D, sono confrontate in [come creare un modello 3D](/it/guide/come-creare-un-modello-3d).

Se il mobile del cliente è davanti a te e hai un iPhone Pro, una scansione registra il retro vero invece di prevederlo. Guarda [quando conviene scansionare con il LiDAR e quando basta una foto](/it/guide/lidar-iphone-o-foto).

Se modifichi il pezzo in Blender e devi rimandarlo in GLB, [come esportare un GLB da Blender con le texture](/it/guide/esportare-glb-blender) spiega le impostazioni di esportazione. Per far inserire, inquadrare e illuminare il pezzo a Claude in una copia della scena, leggi [Blender MCP con Claude](/it/guide/blender-mcp-claude).

## FAQ

### Posso usare per l’home staging modelli di mobili presi da una libreria online?

Sì, se la licenza copre i render commerciali e il modello è abbastanza dettagliato per la distanza della tua camera. Aprilo prima da solo e controlla direzione del fronte, origine e dimensioni rispetto alla scheda del produttore. I modelli di libreria arrivano da molti autori, quindi metti in conto di prepararli uno per uno.

### Servono misure esatte per ogni pezzo?

Per i pezzi che definiscono come si legge una stanza sì: divani, letti, tavoli da pranzo e armadi. Prendile dalla scheda tecnica o con il metro e scala il modello in modo uniforme sulla larghezza. Gli accessori piccoli, come vasi o cuscini, devono solo sembrare plausibili accanto ai pezzi misurati.

### Come mostro a un cliente due stili della stessa stanza?

Tieni stanza, camere e luci in un unico file, e metti i mobili di ogni stile in una collezione separata. Cambia collezione e renderizza dalle stesse camere, così tra le due immagini cambiano solo i mobili e nulla della luce o dell’inquadratura.

### Per l’home staging conviene renderizzare in Cycles o in EEVEE?

Usa EEVEE mentre posizioni i mobili e regoli la camera, perché si aggiorna in fretta. Renderizza le immagini finali in Cycles quando contano le ombre di contatto e la luce che rimbalza dal pavimento, cosa che con i mobili succede quasi sempre. Confronta un fotogramma nei due motori prima di avviare un intero set di stanze.
