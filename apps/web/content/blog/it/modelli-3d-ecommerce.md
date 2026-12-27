---

group: 3d-models-for-ecommerce
topic: stores
title: "Modelli 3D per ecommerce: 4 modi per ottenerli"
description: "Quattro modi per ottenere modelli 3D per ecommerce, dal professionista 3D all'IA con una foto: cosa serve, quali file usa Shopify e dove altro funzionano."
date: 2026-11-13
updated: 2026-12-27
author: Jorge Rodríguez
authorType: person
keyword: "modelli 3d per ecommerce"
cta: Scegli un pezzo di cui conta vedere la profondità, come una credenza o una poltrona girevole, e controlla ogni angolo prima di decidere se il 3D serve al tuo negozio.
---

Un modello 3D per ecommerce è di solito un file GLB o USDZ che l'acquirente può ruotare sullo schermo e vedere nella stanza dal telefono con la realtà aumentata (AR). Puoi ottenerlo in quattro modi: da un professionista 3D, dai file CAD del produttore, scansionando il prodotto oppure generandolo con l'IA da una foto.

![Illustrazione di un mocassino marrone accanto alla scatola, punta in pelle e tallone in argilla grigia opaca con reticolo bianco, su fondo scuro](/blog/illustrations/3d-models-for-ecommerce/hero.webp "Illustrazione, non un risultato di Easy Render: un mocassino metà in pelle e metà in argilla con reticolo, accanto alla scatola.")

> **Valida un prodotto prima di allargare il catalogo.** Controlla il modello nel tuo negozio, da telefono e da computer. Fai i conti per modelli accettati, contando tentativi scartati e correzioni.

## Cosa aggiunge un modello 3D alla pagina prodotto?

La foto mostra l'angolo che hai scelto tu. Il modello lascia scegliere all'acquirente: retro della libreria, fondo del tavolino, spessore del cuscino della poltrona.

![Poltrona girevole grigia imbottita nella foto di catalogo, ripresa da dietro di tre quarti](/showcase/swivel-chair.jpg "La foto di catalogo: un solo angolo, da dietro, scelto dal fotografo.")
![La stessa poltrona girevole in un visualizzatore 3D, ruotabile per osservare fronte e seduta](/showcase/swivel-chair.glb "Il modello creato da Easy Render da quella foto: l'acquirente sceglie la vista, fronte e seduta compresi.")

Su iPhone e iPad il file USDZ si apre in [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) e mostra l'oggetto nella stanza attraverso la fotocamera. Su Android [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) fa lo stesso con GLB.

L'AR mostra come appare il pezzo nella stanza. Se aggiungi larghezza, profondità o altezza del pezzo nella scheda Dimensioni di Easy Render, l'AR lo mostra alle dimensioni reali che hai inserito.

## Come misuri se il 3D conviene?

Decidi prima cosa vuoi migliorare: meno domande su retro e profondità, più aggiunte al carrello nelle pagine con modello, meno resi motivati dall'aspetto. Per un negozio di mobili sono tre obiettivi verificabili.

Non pubblichiamo dati di conversione o resi attribuiti al 3D perché non abbiamo ancora misurazioni affidabili. Tratta le cifre altrui come ipotesi da verificare sul tuo catalogo.

Scegli da cinque a dieci prodotti a cui aggiungere un modello e un gruppo di prodotti simili da lasciare senza. Mantieni invariati prezzi, foto e testi per quattro–sei settimane, poi confronta le aggiunte al carrello in rapporto alle visualizzazioni e leggi i motivi dei resi.

Per provare l'AR allo stesso modo, [questo piano di prova per negozi](/it/guide/realta-aumentata-retail) contiene una regola di decisione e una tabella settimanale da copiare. Che cosa controllare sul telefono lo spiega [realtà aumentata per mobili](/it/guide/realta-aumentata-mobili).

Sul tuo sito, [model-viewer](https://github.com/google/model-viewer/blob/master/packages/model-viewer/src/features/ar.ts) emette eventi per le statistiche. `camera-change` con origine `user-interaction` indica una rotazione manuale; `ar-status` segnala avvio o errore AR e `quick-look-button-tapped` il passaggio a Quick Look su iPhone.

## Quali file servono al negozio?

GLB per web e Android, USDZ per AR sui dispositivi Apple. Le piattaforme compatibili accettano uno o entrambi.

Che cosa apre ogni dispositivo, e come passare da un file all'altro, è spiegato in [da GLB a USDZ](/it/guide/glb-vs-usdz). Per OBJ, FBX e gli altri, leggi [formati di file 3D](/it/guide/formati-file-3d).

![Un modello prodotto in due file: GLB per browser e Scene Viewer su Android, USDZ per AR Quick Look su iPhone e iPad](diagram:store-files "Un modello, due file, tre modi per vederlo. Sul tuo sito puoi gestirli entrambi con model-viewer.")

### Shopify supporta i modelli 3D?

[Shopify accetta modelli GLB e USDZ](https://help.shopify.com/en/manual/products/product-media/product-media-types) fino a 500 MB tra i contenuti prodotto. Oltre 15 MB ottimizza geometria e texture; converte inoltre ogni modello per rendere disponibili entrambe le versioni.

Ogni passaggio, dal caricamento al tema, è in [come aggiungere modelli 3D ai prodotti Shopify](/it/guide/modelli-3d-shopify).

### WooCommerce e siti personalizzati

WooCommerce aggiunge il 3D tramite estensioni come [Arty 3D Viewer](https://woocommerce.com/products/arty-3d-viewer/). Sul tuo sito, [model-viewer](https://modelviewer.dev/) mostra GLB e con `ar-modes="webxr scene-viewer quick-look"` passa al visualizzatore AR adatto al telefono. La procedura completa è in [come aggiungere un visualizzatore 3D a WooCommerce](/it/guide/visualizzatore-3d-woocommerce).

### Quanto deve pesare un modello 3D e quanti dettagli può avere?

Shopify accetta file grandi, ma sul telefono del cliente un file leggero si carica prima. Confrontiamo i nostri esempi con i valori pubblicati da Scene Viewer.

| Voce      | Consiglio Scene Viewer                   | Cinque modelli della galleria           |
| --------- | ---------------------------------------- | --------------------------------------- |
| Triangoli | Fino a 100.000, idealmente 30.000–50.000 | 14.590–69.910                           |
| Texture   | Massimo 2048 x 2048                      | Una texture colore 1024 x 1024 ciascuno |
| Materiali | Fino a 10                                | Uno ciascuno                            |
| Peso      | 10 MB; oltre può peggiorare l'esperienza | 308.468–1.302.804 byte                  |

Scene Viewer elenca anche le estensioni glTF supportate. Se il file usa un'estensione non elencata, come quella per le texture WebP, potrebbe non aprirsi: per l'AR su Android preferisci PNG o JPEG e prova il file su un telefono prima di collegarlo alla pagina.

## Dove altro puoi usare lo stesso modello 3D?

Lo stesso GLB può funzionare anche fuori dalla tua pagina prodotto. Ecco che cosa accetta ogni canale, al 27 dicembre 2026.

| Canale                                  | Che cosa accetta                                                                                   | Da controllare prima                                                                                 |
| --------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Pagina prodotto su Amazon               | Il tuo modello, caricato con Image manager in Seller Central. Amazon non fa pagare questa aggiunta | Che l'opzione esista nel tuo paese e nella tua categoria                                             |
| Ricerca Google, tramite Merchant Center | Un link a un GLB o glTF nel feed dei prodotti, 10 MB consigliati e 15 MB al massimo                | Solo articoli per la casa e scarpe venduti negli Stati Uniti, in Canada, Australia, Giappone o India |
| Una mail o una chat                     | Un link alla pagina pubblica del tuo modello Easy Render, con visualizzatore e pulsante AR         | Di aver reso pubblico il modello                                                                     |

Le fonti sono la [pagina di Amazon su 3D e AR](https://sell.amazon.com/tools/3d-ar), scritta per chi vende negli Stati Uniti, e la guida di Google su [dove compaiono i modelli 3D](https://support.google.com/merchants/answer/13675100) e [quale file accetta](https://support.google.com/merchants/answer/13674896).

Conserva una tua copia di ogni file che paghi. [Modelry ha chiuso a dicembre 2026](https://www.cgtrader.com/blog/modelry-has-closed), e i visualizzatori 3D che i negozi avevano incorporato dal suo sito smettono di funzionare. In [alternative a Sketchfab](/it/guide/alternative-a-sketchfab) trovi il confronto tra un visualizzatore ospitato e un file servito dal tuo sito.

## Come crei modelli 3D dei prodotti?

Per confrontare i quattro metodi consideriamo se devi avere il prodotto a disposizione, quanto tempo devi dedicarci, quanto sono fedeli i lati fuori campo e quali difficoltà puoi incontrare.

### Incarica un professionista 3D

Il professionista costruisce il modello da foto, disegni e misure, senza avere fisicamente il prodotto. Preparare le istruzioni e attendere il lavoro richiede più tempo, ma riferimenti precisi permettono un risultato fedele; i preventivi su Fiverr e Upwork variano con la complessità.

Lo scegliamo per un divano venduto in tre larghezze o per il prodotto principale di una campagna, quando serve precisione.

### Usa i file CAD del produttore

Se vendi progetti tuoi, la fabbrica potrebbe avere file CAD o SketchUp. La geometria è precisa, ma per il web servono spesso texture realistiche e molti meno triangoli.

Chiedili prima di commissionare un modello nuovo. Metti comunque in conto il lavoro per adattarli al web: un file del produttore può superare ampiamente i 100.000 triangoli consigliati da Scene Viewer.

### Scansiona il prodotto

Polycam e [RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide) usano molte foto sovrapposte. RealityScan avvia l'elaborazione dopo 20 immagini e ne accetta fino a 300; devi avere il pezzo a disposizione e spazio per girargli intorno.

È la nostra scelta per pezzi che hai in magazzino e di cui vuoi riprodurre i dettagli della superficie, come una sedia in rattan o una credenza in rovere. Vetro, specchi e metallo lucido ostacolano la ricostruzione.

### Genera il modello con l'IA da una foto

Meshy, Tripo ed Easy Render partono da un'immagine. È il metodo disponibile quando hai solo la foto del fornitore: dato che mostra un solo lato, controlla nell'anteprima il retro rimasto fuori campo.

![Quattro render dello stesso modello di vaso in terracotta grigia anticata con anelli in rilievo, ruotato di un quarto di giro tra una vista e l’altra, su un pavimento grigio](/blog/figures/3d-models-for-ecommerce/clay-vase-model-views.webp "Il modello del vaso in terracotta che Easy Render ha creato da una foto prodotto, renderizzato in Blender 5.2.3 da quattro lati, a un quarto di giro di distanza. Forme rotonde e opache sono un caso semplice.")

Lo scegliamo per cataloghi basati su foto dei fornitori. La guida su [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) confronta tutti i metodi.

Il confronto [modellatore 3D o IA](/it/confronti/modellatore-3d-o-ai) ti aiuta a scegliere se affidare il lavoro a qualcuno o partire da una foto. Per due strumenti specifici leggi le [alternative a Meshy](/it/confronti/meshy) e le [alternative a Tripo](/it/confronti/tripo). Per gli altri strumenti, vedi [i generatori 3D con IA da provare](/it/guide/migliori-generatori-3d-ia).

## Da una foto di un mobile ai contenuti multimediali di Shopify

Segui questo procedimento ripetibile con un solo prodotto prima di avviare un lotto. I passaggi su Shopify seguono la [documentazione di Shopify sui contenuti multimediali del prodotto](https://help.shopify.com/it/manual/products/product-media/add-media).

1. Scegli una foto nitida di tre quarti che mostri il pezzo intero, gambe comprese. Tieni a parte le misure reali del prodotto.
2. Caricala su Easy Render e guarda l'anteprima. Controlla retro, numero di gambe e spazi vuoti prima di creare il modello completo.
3. Scarica il GLB. Ruota il file finito e confronta i dettagli visibili con la foto di partenza; scarta un modello sbagliato anche se la generazione è andata a buon fine.
4. In Shopify apri Prodotti, seleziona il prodotto e aggiungi il GLB nella sezione dei contenuti multimediali caricando un nuovo file. Aspetta la fine dell'elaborazione.
5. Verifica che il tuo tema supporti i contenuti 3D. Apri il negozio vero da telefono e da computer e controlla texture, rotazione e caricamento. Prova l'AR a parte su un telefono compatibile.

Puoi ruotare il modello della poltrona girevole più in alto in questa pagina prima di generare il tuo. Ha 24.268 triangoli e occupa 680.936 byte, misurati su quel file il 2 dicembre 2026. Usalo come file di riferimento, e fai comunque passare ogni tuo modello per gli stessi controlli.

## Fai i conti per modello utilizzabile, non per operazione riuscita

Registra ogni tentativo, i crediti addebitati, i rimborsi e se il risultato ha superato il controllo del prodotto. Dividi i crediti netti consumati per il numero di modelli accettati. Un modello riuscito dal punto di vista tecnico ma con il retro o le gambe sbagliati entra nel costo, non nel conteggio dei modelli accettati.

La generazione completa standard costa {{renderCredits}} crediti; consulta i [prezzi aggiornati](/it/prezzi) per la tua valuta e il tuo piano. Le modifiche e le operazioni aggiuntive possono avere preventivi separati. Se nessun modello passa, riporta la spesa e zero modelli accettati invece di indicare un costo per modello utilizzabile.

Per mettere questo numero accanto al preventivo di un modellatore o al tempo di una scansione, [quanto costa il modello 3D di un prodotto](/it/guide/costo-modello-3d-prodotto) fa il calcolo completo per ogni modello approvato.

Per l'automazione, la guida all'API REST di Easy Render (in inglese e spagnolo) include esempi eseguibili in Python e TypeScript con il controllo dello stato. L'integrazione MCP offre lo stesso procedimento agli agenti. Parti da un prodotto controllato, poi elabora in lotto gli input che superano il tuo controllo.

## Modelli 3D per negozi di mobili: da dove inizi?

Prima di creare modelli, valuta ogni prodotto: contano il retro e la profondità, il prezzo fa esitare, i clienti chiedono altri angoli, i motivi dei resi riguardano l'aspetto? Usa le risposte per decidere da quali prodotti partire.

Parti dai cinque con più risposte positive: spesso credenze, poltrone girevoli o lampade con paralumi sagomati. Per stampe incorniciate e tappeti, la rotazione aggiunge poco.

Prova due metodi sullo stesso prodotto, per esempio scansione con il telefono e IA sulla stessa lampada. Confrontali sul telefono: il risultato conta più dell'elenco delle funzioni.

Per cataloghi grandi valuta caricamenti multipli e costo per modello. Easy Render permette di caricare un gruppo di foto, verificare l'anteprima gratuita di ciascuna e creare solo i modelli che ti convincono. I costi sono sulla [pagina prezzi di Easy Render](/it/prezzi).

Un modello aiuta solo chi arriva alla pagina. [Come farti trovare su Google con un negozio di mobili](/it/guide/seo-negozio-di-arredamento) spiega questo passaggio e che cosa dice Google dei modelli 3D.

## Come aggiungi il 3D al negozio?

Per il primo gruppo segui questo ordine:

1. Scegli cinque prodotti con le quattro domande precedenti.
2. Crea ciascun modello con il metodo adatto.
3. Controlla numero di gambe e ante, retro e texture a schermo intero.
4. Riduci le texture a 2048 pixel o meno e comprimi la geometria se il visualizzatore lo permette.
5. Carica con gli strumenti della piattaforma, come i contenuti prodotto di Shopify.
6. Apri ogni pagina su iPhone e Android con rete mobile e prova l'AR su entrambi.
7. Misura i risultati per quattro–sei settimane e scegli il gruppo successivo.

## Un esempio: una credenza in noce

Hai tre foto del fornitore: fronte, tre quarti e dettaglio delle maniglie in ottone. Per image-to-3D scegli i tre quarti, perché mostrano profondità e pannello laterale.

![Tre foto disegnate di una credenza: vista frontale senza profondità, vista di tre quarti con fianco visibile indicata come scelta consigliata e dettaglio di una maniglia](diagram:sideboard-photo-pick "Solo i tre quarti mostrano il fianco, lasciando meno profondità fuori dalla foto. Disegno per questo esempio, non un annuncio reale.")

Controlla ante, gambe e venatura. Confronta le maniglie con il dettaglio ravvicinato, perché i dettagli piccoli devono essere ben visibili nella foto, e osserva il retro che la foto non mostrava.

Carica poi il GLB con gli strumenti della piattaforma e apri la pagina su iPhone e Android. Shopify crea il file USDZ per iPhone dallo stesso caricamento.

## Cosa può andare storto quando aggiungi il 3D?

Molti problemi emergono soltanto sul telefono. Ecco perché la verifica su dispositivo fa parte della procedura.

| Sintomo                           | Causa                                                         | Rimedio                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nessun pulsante AR su Android     | Scene Viewer richiede HTTPS o telefono compatibile            | Servi il GLB su HTTPS e prova un secondo telefono                                                                                                |
| Nessuna AR su iPhone dal tuo sito | USDZ assente o tipo di contenuto errato                       | Aggiungi USDZ come `model/vnd.usdz+zip`, richiesto da [Safari](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) |
| Mobile sospeso                    | Base sopra l'origine                                          | Porta l'origine alla base in Blender                                                                                                             |
| Pagina lenta su rete mobile       | Texture da 4096 pixel o geometria non compressa               | Usa 2048 o 1024 e Draco o Meshopt dove supportati                                                                                                |
| Modello scuro o sporco in AR      | Ombre incorporate nella texture, sconsigliate da Scene Viewer | Usa texture senza ombre e Metallic a 0 se non impostato                                                                                          |
| GLB non apribile in Scene Viewer  | Estensione non elencata, come WebP                            | Esporta una versione semplice con PNG o JPEG                                                                                                     |

## Quali sono i limiti del 3D per ecommerce?

Vetro e cromature mostrano riflessi invece della superficie, ostacolando diversi metodi. Testi e loghi piccoli richiedono fotografie ravvicinate che ne documentino il dettaglio.

Il 3D non sostituisce le foto nei risultati di ricerca, negli annunci e nelle griglie dei prodotti. Restano quindi valide le basi della [fotografia prodotto](/it/guide/fotografia-prodotto-ecommerce). Se crei una parte di quelle immagini con l'IA, leggi [cosa generare e cosa controllare](/it/guide/fotografia-prodotto-ia).

## FAQ

### Servono modelli 3D per tutto il negozio?

No: aiutano soprattutto dove chi compra vuole vedere profondità e retro, come sedie, divani, credenze e lampade. Per oggetti piatti o semplici bastano buone foto; comincia da pochi prodotti per cui ricevi richieste di altre viste e valuta i risultati prima di convertire tutto il catalogo.

### Quali formati 3D servono a un negozio online?

Di solito due: GLB per web e AR Android, USDZ per AR Quick Look su iPhone e iPad. Shopify accetta entrambi e crea le due versioni; se il tuo strumento ne fornisce una sola, puoi convertirla con Reality Converter di Apple su Mac oppure con Blender.

### Quanto dovrebbe pesare il modello 3D di un prodotto?

Deve caricarsi bene su un telefono con rete mobile. Scene Viewer consiglia massimo 10 MB, 100.000 triangoli e texture da 2048 pixel, idealmente 30.000–50.000 triangoli; Shopify accetta fino a 500 MB e ottimizza oltre 15 MB, ma un file leggero si carica comunque prima per il cliente.

### Quanto costa un modello 3D per ecommerce?

Dipende dal metodo: i professionisti lavorano su preventivo, le app di scansione spesso in abbonamento e gli strumenti IA si pagano per modello o al mese. Su Easy Render l'anteprima è gratuita e un modello completato costa {{renderCredits}} crediti ({{renderPrice}}); puoi comprare crediti a consumo oppure riceverne {{proCredits}} al mese con Pro a {{proPrice}}, secondo il piano scelto.

### Si può vedere un prodotto 3D in realtà aumentata?

Sì, sulla maggior parte dei telefoni recenti. iPhone e iPad aprono un USDZ in AR Quick Look, i telefoni Android un GLB in Scene Viewer, e sul tuo sito model-viewer offre entrambe le strade. Se inserisci larghezza, profondità o altezza nella scheda Dimensioni di Easy Render, l'AR mostra il pezzo alle dimensioni reali che hai inserito.
