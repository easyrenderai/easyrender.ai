---

group: "blender-export-glb"
topic: formats
title: "Come esportare un GLB da Blender con le texture"
description: "Esporta un GLB da Blender con le sue texture: materiali e impostazioni che funzionano, come riaprire il file e come recuperare un colore che manca."
date: 2026-12-04
updated: 2026-12-04
author: Jorge Rodríguez
authorType: person
keyword: "esportare GLB da Blender"
cta: "Non hai ancora una scena di Blender da esportare? Carica la foto di un prodotto e controlla l’anteprima gratuita delle angolazioni prima che venga costruito un GLB."
---

Per esportare da Blender un GLB con le texture, collega le mappe immagine a un materiale Principled BSDF, poi scegli **File → Export → glTF 2.0** e imposta il formato su **glTF Binary (.glb)**. Prima di inviarlo, reimportalo in una scena nuova. Se il modello si apre ma sembra spoglio, controlla per primo il collegamento di **Base Color**.

![Illustrazione di un piccolo diffusore da libreria, la metà sinistra verniciata in grigio azzurro e la metà destra in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/blender-export-glb/hero.webp "Illustrazione, non un risultato di Easy Render: un diffusore disegnato per metà con la sua verniciatura e per metà come la mesh a reticolo che un’esportazione GLB porta con sé.")

I nomi di menu e impostazioni in questa guida sono quelli dell’interfaccia inglese di Blender, la stessa usata dal manuale ufficiale che citiamo.

## Che cosa preparare prima di esportare?

Un GLB contiene triangoli, materiali, texture e animazioni, e niente di ciò che Blender calcola solo al momento. Il [manuale dell’esportatore glTF di Blender](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) dice che quadrilateri e n-gon diventano triangoli in esportazione, e che curve e altri dati che non sono mesh vanno prima convertiti in mesh.

1. **Converti ciò che non è una mesh.** Testi, curve e metaball hanno bisogno di **Object → Convert → Mesh**, altrimenti non viaggiano nel file.
2. **Applica rotazione e scala.** Premi **Ctrl+A → All Transforms** su ogni oggetto, così il file esportato non si porta dietro una rotazione strana o una scala di 0,01.
3. **Controlla il verso delle facce.** In Edit Mode, **Mesh → Normals → Recalculate Outside** sistema le facce rivolte verso l’interno, che in un visualizzatore appaiono come macchie nere.
4. **Dai un nome a oggetti e materiali.** Nomi chiari rendono facile controllare il file reimportato e leggibile il glTF se qualcuno lo apre.
5. **Salva una copia del file `.blend`.** Il GLB è un file di consegna. Tieni la scena modificabile per la prossima modifica.

## Quali impostazioni dei materiali sopravvivono all’esportazione?

Passa al workspace **Shading** e seleziona l’oggetto. Nello Shader Editor verifica che un **Principled BSDF** arrivi all’output del materiale, poi controlla ogni mappa con la tabella.

| Mappa                 | Dove si collega                                                   | Che cosa verificare                                                 |
| --------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| Colore di base        | Image Texture su **Base Color**                                   | L’immagine di colore giusta, con le coordinate UV                   |
| Normal                | Image Texture attraverso un nodo **Normal Map** fino a **Normal** | Immagine impostata su **Non-Color**, nodo lasciato su Tangent Space |
| Metallic e roughness  | Canale verde su Roughness, canale blu su Metallic                 | Immagine su **Non-Color**, canali separati correttamente            |
| Occlusione ambientale | Canale rosso in un nodo **glTF Material Output**                  | Facoltativa: Blender non la mostra, il file la conserva             |

Il manuale consiglia di separare una mappa combinata con un nodo **Separate Color** e collegare il verde a Roughness e il blu a Metallic. Corrisponde allo schema di glTF, così l’esportatore può copiare l’immagine com’è invece di ricostruirla.

Quando un materiale dipende da rumore procedurale o da nodi che l’esportatore non sa leggere, prima fai il bake dell’aspetto su mappe immagine e collega quelle immagini come nello schema sopra. Il pannello di [baking delle texture di Cycles](https://docs.blender.org/manual/en/5.2/render/cycles/baking.html) genera le mappe di colore, normal e roughness. Prova su un materiale prima di rifarli tutti.

## Quali impostazioni di esportazione usare?

Apri **File → Export → glTF 2.0 (.glb/.gltf)**. Queste sono le impostazioni che usiamo per una prima esportazione di un modello di prodotto, con i nomi esatti del pannello dell’esportatore.

| Sezione        | Impostazione     | Valore per una prima esportazione                         |
| -------------- | ---------------- | --------------------------------------------------------- |
| Format         | Format           | glTF Binary (.glb)                                        |
| Include        | Selected Objects | Attiva, dopo aver selezionato tutto ciò che va consegnato |
| Transform      | +Y Up            | Attiva, è la convenzione di glTF                          |
| Data, Mesh     | Apply Modifiers  | Attiva, così il file ha la mesh che vedi                  |
| Data, Mesh     | UVs e Normals    | Attive                                                    |
| Data, Material | Materials        | Export                                                    |
| Data, Material | Images           | Automatic, oppure JPEG per file più leggeri               |
| Compression    | Draco            | Disattiva per la prima prova                              |

Due impostazioni meritano una nota. Se scegli WebP per le immagini, il manuale avverte che ogni texture viene salvata in WebP senza un’alternativa PNG o JPEG, quindi verifica che il tuo visualizzatore lo legga. **Remember Export Settings** salva il pannello nel file `.blend`, così la prossima esportazione è identica.

## Come esporti e verifichi il GLB?

1. **Seleziona ciò che consegni.** Includi ogni mesh da spedire e ripassa i dettagli principali in Material Preview.
2. **Esporta in binario.** Usa le impostazioni sopra e salva il file `.glb`.
3. **Riapri solo il GLB.** Mettilo da solo in una cartella vuota, apri una scena nuova di Blender e usa **File → Import → glTF 2.0**. In Material Preview controlla entrambi i lati, le cuciture, i loghi e le parti trasparenti.
4. **Valida la struttura.** Trascina il file nel [glTF Validator di Khronos](https://github.khronos.org/glTF-Validator/), che segnala errori e avvisi nel file stesso.
5. **Prova dove verrà usato.** Apri lo stesso file nel visualizzatore che vedranno i tuoi clienti, con la sua illuminazione.

Il validatore controlla la struttura, non l’aspetto, quindi il passo 5 resta necessario. Per un negozio, prova prima su un solo prodotto in bozza, come spiega [come aggiungere modelli 3D ai prodotti Shopify](/it/guide/modelli-3d-shopify).

## Perché il GLB si apre senza la texture di colore?

In Blender 5.2.3 LTS abbiamo riesportato due volte una sedia già creata con Easy Render. Per la seconda esportazione abbiamo scollegato solo l’immagine di Base Color in una copia del materiale.

Entrambi i file, reimportati da soli, avevano 24.268 poligoni. Il secondo conteneva ancora un’immagine, ma il suo materiale non aveva nessun riferimento a una texture di colore di base.

![Due render in Blender della stessa sedia, con la texture di colore originale a sinistra e la copia di prova a destra](/blog/figures/blender-export-glb/base-color-test.webp "Render in Blender di due GLB reimportati, con la stessa inquadratura e la stessa luce. A sinistra la texture di colore collegata. A destra una copia di prova in cui il collegamento dell’immagine di Base Color è stato rimosso prima dell’esportazione.")

| Riaperto dalla sua cartella                | Immagini incorporate | Texture di colore di base collegata |
| ------------------------------------------ | -------------------- | ----------------------------------- |
| Materiale originale                        | 2                    | Sì                                  |
| Copia con l’ingresso del colore scollegato | 1                    | No                                  |

Il numero di immagini incorporate da solo non prova che sia collegata la mappa giusta. Controlla il materiale nel file riaperto e cerca i dettagli della foto che ti aspetti, oppure confronta i riferimenti nel JSON con la [specifica dei materiali glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#metallic-roughness-material).

## Che cosa correggere quando l’esportazione sembra diversa?

| Sintomo                                          | Che cosa controllare                                   | Modifica da provare                                                               |
| ------------------------------------------------ | ------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Una parte è bianca o piatta                      | Immagine di colore o slot del materiale mancante       | Ricollega Base Color e controlla lo slot del materiale della mesh                 |
| I dettagli sembrano in rilievo al contrario      | Convenzione della normal map o configurazione dei nodi | Tieni Tangent Space; per una mappa DirectX inverti il canale verde (Y)            |
| Il materiale sembra troppo lucido o metallico    | Canali roughness e metallic o spazio colore            | Verde su Roughness, blu su Metallic, entrambi su Non-Color                        |
| Un logo si sposta o si ripete                    | Scelta della mappa UV e nodo Mapping                   | Conferma la mappa UV attiva, poi prova la trasformazione nel visualizzatore       |
| Manca un pezzo                                   | Selezione, o una curva mai convertita                  | Converti in mesh, aggiungila alla selezione ed esporta di nuovo                   |
| Il modello è minuscolo, enorme o sdraiato        | Scala o rotazione non applicate                        | Applica All Transforms e lascia attivo +Y Up                                      |
| Il bordo ritagliato di un’etichetta sembra pieno | Collegamento dell’alfa                                 | Passa l’Alpha dell’immagine per **Math → Round**; la modalità alfa diventa `MASK` |
| Vedi l’interno di una parte sottile              | Impostazione Backface Culling                          | Lascia Backface Culling disattivato, così il materiale si esporta a doppia faccia |

Cambia una sola variabile per esportazione e, quando falliscono più file, parti dal più semplice che mostra il problema. Le sezioni del manuale sulle [normal map](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#normal-map) e sulle [modalità alfa](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#alpha-modes) trattano nel dettaglio gli ultimi casi.

## Quanto deve pesare il GLB?

Il peso dipende da dove va il file. La [guida di Shopify per il brief di un modello 3D](https://help.shopify.com/it/manual/products/product-media/expert-3d-model) chiede circa 4 MB e accetta al massimo 15 MB. [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) di Google consiglia al massimo 100.000 triangoli e texture da 2048 pixel, con un intervallo ideale da 30.000 a 50.000 triangoli.

Esporta prima senza compressione e verifica che l’aspetto sia giusto, poi alleggerisci una copia. [Come comprimere un file GLB](/it/guide/comprimere-glb) mette a confronto Draco, Meshopt e il ridimensionamento delle texture con risultati misurati. Per sapere che cosa c’è dentro il file, leggi [che cos’è un file GLB](/it/guide/file-glb).

Se il modello non l’hai ancora costruito, [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta le strade possibili. Con Easy Render parti da una foto del prodotto e scarichi un GLB e un USDZ pronti, oltre a OBJ, FBX e BLEND, e quanto costa un modello completato è nei [prezzi di Easy Render](/it/prezzi).

## FAQ

### Il GLB include tutte le texture usate nella scena di Blender?

L’esportazione binaria incorpora le immagini a cui fanno riferimento i materiali esportati. Blender può lasciare fuori una mappa quando l’esportatore non sa leggere la sua configurazione di nodi o quando la mappa non alimenta un ingresso supportato. Riapri il GLB da solo e controlla che i materiali mostrino ancora i dettagli che servono al visualizzatore finale.

### Conviene attivare la compressione prima di controllare la prima esportazione?

Parti da un’esportazione che il visualizzatore di destinazione supporta e verifica materiali e geometria. Prova la compressione su una seconda copia e controlla che il visualizzatore supporti l’estensione che usa. Confronta sia il peso del file sia la qualità visibile sul dispositivo che userà il cliente.

### Posso usare il GLB come file principale da modificare?

Tieni il file `.blend` e le sue texture sorgente per le revisioni. Il GLB è un file di consegna e salva le informazioni dei materiali nella rappresentazione di glTF. Conserva le impostazioni di esportazione insieme al sorgente, poi esporta di nuovo e ricontrolla il risultato ogni volta che cambi la mesh o i suoi materiali.
