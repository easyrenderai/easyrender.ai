---

group: "label-ai-product-images"
topic: photography
title: "Immagini prodotto generate con IA: quando etichettarle"
description: "Quali immagini create con l’IA richiedono un avviso visibile per l’UE, cosa chiedono Google, Amazon, Etsy e Meta e quale metadato scrivere nel file."
date: 2027-02-09
updated: 2027-02-09
author: Jorge Rodríguez
authorType: person
keyword: "etichettare immagini generate con ia"
cta: "Parti da una foto vera del tuo prodotto e confrontala con l’anteprima gratuita da ogni lato, con un account gratuito e senza carta."
---

Per etichettare un’immagine prodotto generata con IA, scrivi nei metadati del file il suo Digital Source Type: `compositeSynthetic` per un prodotto reale su sfondo generato, `trainedAlgorithmicMedia` per un’immagine disegnata per intero da un modello di IA. Aggiungi un avviso visibile se l’IA ha disegnato il prodotto o una persona realistica. Poi controlla il file che il tuo negozio mostra online.

![Etichetta per valigia senza scritte, metà in cuoio con fibbia in ottone e metà in argilla grigia sotto un reticolo bianco](/blog/illustrations/label-ai-product-images/hero.webp "Illustrazione, non un risultato di Easy Render: un’etichetta per valigia senza scritte, metà in cuoio finito e metà mesh 3D.")

Questa non è una consulenza legale. È quello che dicevano le pagine ufficiali quando le abbiamo lette, a dicembre 2026, più una nostra prova per capire che fine fa il dato quando esporti.

Trova qui il tuo caso. Il valore va dentro il file; l’avviso è ciò che chi compra legge sulla pagina.

| Com’è stata fatta l’immagine                                          | Valore da scrivere                                                                                                                    | Avviso visibile?                                                                                     |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Foto ritagliata o ritoccata a mano, senza IA generativa               | Non serve. `humanEdits` la descrive                                                                                                   | No                                                                                                   |
| Foto in cui un software ha aumentato la nitidezza o ridotto il rumore | Non serve. `algorithmicallyEnhanced` la descrive                                                                                      | No                                                                                                   |
| Prodotto reale, sfondo generato                                       | `compositeSynthetic`. Per Google Shopping, leggi [la nota più sotto](#che-cosa-chiedono-google-amazon-etsy-e-meta-per-le-immagini-ia) | Facoltativo, se niente trae in inganno sul prodotto                                                  |
| Foto vera con una zona riempita o estesa dall’IA                      | `compositeWithTrainedAlgorithmicMedia`                                                                                                | Facoltativo per ciò che sta intorno. Sì, per prudenza, se l’IA ha ridisegnato una parte del prodotto |
| Nuova vista del prodotto, ridisegnata dall’IA da una foto vera        | `trainedAlgorithmicMedia`                                                                                                             | Sì, per prudenza                                                                                     |
| Immagine creata per intero da un prompt di testo                      | `trainedAlgorithmicMedia`                                                                                                             | Sì, per prudenza                                                                                     |
| Persona realistica creata dall’IA, accanto al prodotto                | `compositeSynthetic` se il prodotto viene da una tua foto; `trainedAlgorithmicMedia` se l’IA ha disegnato tutto                       | Sì. Amazon chiede anche una sua parola chiave                                                        |
| Qualsiasi immagine IA in cui il prodotto appare diverso o migliore    | Nessuno: non pubblicarla                                                                                                              | Un avviso non risolve il problema                                                                    |

![Percorso di scelta: l’IA generativa ha cambiato il prodotto o solo ciò che lo circonda, e che cosa scrivere e mostrare](diagram:ai-label-decision "Schema: ciò che l’IA ha cambiato nell’immagine decide il valore nel file e l’avviso sulla pagina.")

## Quali metadati devono avere le immagini prodotto generate con IA?

Un solo campo: **Digital Source Type**, cioè il tipo di origine digitale. Dice com’è stata creata un’immagine e fa parte dello standard IPTC, quello che le agenzie di stampa usano per descrivere le foto. IPTC pubblica [un elenco chiuso di valori](https://cv.iptc.org/newscodes/digitalsourcetype/), quindi ne scegli uno invece di scrivere una descrizione tua.

Nel file, il valore è un indirizzo completo: `http://cv.iptc.org/newscodes/digitalsourcetype/` seguito dal codice. «Generata con IA» scritto a mano non è nell’elenco. Alcuni programmi mostrano il nome al posto del codice, quindi ecco entrambi.

| Codice                                 | Nome secondo IPTC                          | Quando usarlo                                                                |
| -------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------- |
| `trainedAlgorithmicMedia`              | Created using Generative AI                | Il modello ha disegnato tutta l’immagine                                     |
| `compositeSynthetic`                   | Composite including generative AI elements | Più elementi messi insieme, almeno uno generato                              |
| `compositeWithTrainedAlgorithmicMedia` | Edited using Generative AI                 | Una foto modificata con uno strumento come Riempimento generativo            |
| `algorithmicallyEnhanced`              | Algorithmically-altered media              | Aumento della nitidezza o riduzione del rumore; il contenuto resta lo stesso |
| `humanEdits`                           | Human-edited media                         | Ritocco con strumenti che non generano nulla                                 |

I dubbi nascono quasi sempre in due casi.

**Una foto vera con uno sfondo generato.** Possono andare bene due valori. Come esempio di `compositeWithTrainedAlgorithmicMedia`, IPTC indica una foto arricchita con uno strumento generativo; `compositeSynthetic` è invece un insieme con almeno un elemento generato. Per un negozio scriveremmo il secondo, perché descrive l’insieme ed è citato in entrambe le pagine di Google che trovi più sotto.

**Una nuova vista ridisegnata da una foto vera.** Carichi la foto frontale di una lampada e lo strumento ti restituisce il retro. Noi usiamo `trainedAlgorithmicMedia`: la tua foto è servita da riferimento, ma ogni pixel l’ha disegnato il modello. È una nostra interpretazione; [la guida di IPTC](https://iptc.org/std/photometadata/documentation/userguide/) non riporta questo esempio.

## È obbligatorio per legge etichettare le immagini prodotto generate con IA?

Nell’Unione europea, solo alcune. [L’articolo 50 del regolamento sull’IA](https://publications.europa.eu/resource/celex/02024R1689-20260727), noto come AI Act, si applica dal 2 agosto 2026 e divide i compiti in due.

| Chi                                                  | Che cosa deve fare                                                           |
| ---------------------------------------------------- | ---------------------------------------------------------------------------- |
| Il fornitore: l’azienda che offre lo strumento di IA | Marcare ciò che lo strumento produce in modo che un software possa rilevarlo |
| Il deployer: chi usa lo strumento per lavoro         | Dire alle persone che un’immagine è artificiale quando è un deep fake        |

**Probabilmente il deployer sei tu.** È la persona o l’azienda che usa l’IA sotto la propria autorità, al di fuori della vita privata. Se un’agenzia ti prepara l’annuncio e non sei tu a decidere se e come usa l’IA, la Commissione dice che non lo sei (esempio al punto 14 delle sue linee guida, che in italiano si chiamano «orientamenti»).

**La legge può riguardare anche un negozio fuori dall’UE.** Succede quando il negozio prevede che le sue immagini IA saranno viste nell’Unione. Tra gli esempi delle linee guida c’è la pubblicazione di un deep fake su internet, accessibile a tutto il mondo; i canali che non puoi prevedere né controllare non contano (punto 13).

Le sanzioni arrivano fino a 15 milioni di euro o al 3% del fatturato mondiale (articolo 99). Per le piccole e medie imprese il limite è il più basso dei due.

### Quando una foto di prodotto è un «deep fake»?

La definizione di legge comprende gli oggetti: un contenuto IA che assomiglia a qualcosa di esistente e che «apparirebbe falsamente autentico o veritiero». Per la Commissione conta anche ciò che potrebbe plausibilmente esistere, quindi un prodotto che nessuno ha mai realizzato non è escluso in automatico (punto 113).

Tra gli oggetti, gli [orientamenti della Commissione](https://digital-strategy.ec.europa.eu/it/policies/guidelines-ai-transparency-obligations) citano i beni di consumo, e riportano esempi presi dalla pubblicità. La tabella segue [il testo completo](https://publications.europa.eu/resource/oj/C_202606005).

| Immagine                                                                                 | Che cosa dicono le linee guida                                                                                                          | Dove                                |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Immagine IA che fa sembrare il prodotto diverso, più accattivante o di qualità migliore  | È un deep fake se può indurre in errore sul prodotto                                                                                    | Esempi dopo il punto 116            |
| Prodotto reale, per esempio un’automobile, su uno sfondo IA                              | Non lo è, se l’annuncio non trae in inganno sul prodotto o sul suo uso                                                                  | Esempi dopo il punto 116            |
| Correzione del colore, sfondi estesi o sostituiti per motivi estetici, ridimensionamento | È probabile che l’impatto sia lieve; dipende dal caso                                                                                   | Punto 116                           |
| Immagine IA realistica e fedele al prodotto                                              | Nessun esempio. Il realismo rende più probabile che sia un deep fake, ma da solo non basta a deciderlo                                  | Punto 114                           |
| Persona realistica creata dall’IA che mostra un prodotto                                 | Conta come persona, anche se è inventata. Il video di un influencer sintetico che prova un prodotto reale è tra gli esempi di deep fake | Punto 113; esempi dopo il punto 124 |

Una vista ridisegnata del tuo prodotto rientra nella quarta riga. Un’immagine può contare come deep fake anche se non volevi ingannare nessuno (punto 114), quindi noi metteremmo l’avviso.

Le linee guida non sono vincolanti: l’ultima parola spetta solo alla Corte di giustizia dell’UE. Ricordano anche che la pubblicità ingannevole resta illecita, con o senza avviso (punto 129). Questa non è una consulenza legale, quindi porta i casi dubbi a un avvocato.

## Dove va l’avviso sull’IA nella pagina prodotto?

Sull’immagine o subito accanto, dove nessuno deve cercarlo. I metadati non lo sostituiscono, perché chi compra non li vede (punto 117), e una riga sepolta nelle condizioni d’uso o dietro un menu non vale come informazione chiara (punto 142).

Copia quello che fa per te:

```text Avvisi visibili da copiare
Creata tutta dall'IA:           Immagine generata con IA
Nuova vista da una foto vera:   Vista generata con IA da una foto reale di questo prodotto
Prodotto reale, scena nuova:    Prodotto reale, sfondo generato con IA
Persona creata dall'IA:         La persona in questa immagine è generata con IA
```

Le parole sono nostre, non una formula ufficiale. Scrivilo anche nel testo alternativo, così chi usa uno screen reader riceve la stessa informazione.

![Pagina prodotto sul telefono: un macinapepe in noce e sotto l’immagine la nota Prodotto reale, sfondo generato con IA](diagram:visible-label-example "Illustrazione di una pagina di esempio: per un prodotto reale su sfondo generato basta una nota sotto l’immagine.")

**Se l’avviso è facoltativo,** basta una riga sotto l’immagine.

**Se l’immagine può contare come deep fake,** metti l’avviso sull’immagine, o fai in modo che la pagina lo mostri in sovrimpressione. Lo chiede la [pagina della Commissione sulle sue icone gratuite](https://digital-strategy.ec.europa.eu/it/policies/eu-icons-labelling-ai-generated-content), e vuole anche che l’icona resti visibile quando l’immagine viene condivisa o scaricata. Le icone sono facoltative e da sole non dimostrano che sei in regola.

**Google Shopping accetta gli avvisi sull’IA.** Rifiuta il testo promozionale sulle foto, ma dice che [le etichette IA che aggiungi tu](https://support.google.com/merchants/answer/17231950?hl=it) non violano quella regola. Tienile lontane da angoli e bordi, dove potrebbero essere tagliate.

**C’è anche un’impostazione in Merchant Center.** Nei dettagli del prodotto apri **Gestisci immagini** e, nel menu dell’immagine, scegli **Gestisci etichetta AI**. Google mostra così un’etichetta negli annunci rivolti all’UE e ad alcuni altri luoghi, come la California e New York.

**Con Amazon è diverso.** La sua guida non ammette testo sulle immagini prodotto, campioni di colore a parte. Lì usa una foto vera al posto di un’immagine che avrebbe bisogno dell’avviso.

**Attenzione alla miniatura.** Quando la legge chiede l’avviso, serve già la prima volta che qualcuno vede l’immagine (punto 143), e in un negozio può essere la pagina di categoria. La via più semplice è una foto vera come immagine principale, con quelle generate più avanti nella galleria.

## Che cosa chiedono Google, Amazon, Etsy e Meta per le immagini IA?

Queste sono le regole di ogni piattaforma. Valgono anche quando la legge non ti chiede niente.

| Piattaforma                                                                                                        | Che cosa chiede                                                                                                                                                                               | Tipo                                   |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [Google Merchant Center](https://support.google.com/merchants/answer/14743464?hl=it)                               | Il tag `TrainedAlgorithmicMedia` in ogni immagine creata con l’IA generativa. Non rimuovere il tag scritto dal tuo strumento                                                                  | Obbligatorio                           |
| [Google Search](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl=it) | Legge Digital Source Type e supporta quattro valori per l’IA                                                                                                                                  | Consigliato                            |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881), pagina statunitense                  | La parola chiave `contains-synthetic-performer` nel campo `dc:subject` se una persona fotorealistica è stata creata interamente dall’IA                                                       | Obbligatorio in quel caso              |
| Amazon, pagina statunitense                                                                                        | Ogni immagine rappresenta il prodotto con precisione. La principale ha lo sfondo bianco puro, con poche eccezioni                                                                             | Obbligatorio                           |
| [Etsy](https://help.etsy.com/hc/it/articles/115015663347)                                                          | Almeno una foto non modificata dell’articolo reale, su uno sfondo reale, in ogni inserzione. Alcuni tipi di articolo hanno eccezioni                                                          | Obbligatorio                           |
| Etsy, stessa pagina                                                                                                | Se hai modificato le foto con l’IA, dillo nella descrizione                                                                                                                                   | Consigliato                            |
| [Meta](https://www.meta.com/it-it/help/artificial-intelligence/355108217670024/), inserzioni                       | Aggiunge da sola la sua etichetta «AI info» alle immagini create o modificate in modo significativo con l’IA, sfondi generati compresi. Ridimensionamento e correzione del colore non contano | Automatico, non su tutte le inserzioni |

**Le due pagine di Google non dicono la stessa cosa.** Google Search supporta quattro valori. Merchant Center chiede `TrainedAlgorithmicMedia`, e il suo elenco di tag da conservare aggiunge `CompositeSynthetic` e `AlgorithmicMedia`, che serve per le immagini create con una formula. Non dice che cosa succede con `compositeWithTrainedAlgorithmicMedia`.

**Per un feed di Merchant Center,** segui la regola alla lettera quando l’immagine l’ha disegnata l’IA: `trainedAlgorithmicMedia`.

Per un prodotto reale su sfondo generato, Google non dice se quella regola vale. `compositeSynthetic` descrive l’immagine ed è nel suo elenco di tag da conservare, ma Google non conferma che basti. Se non puoi rischiare che un prodotto venga rifiutato, usa `trainedAlgorithmicMedia` nella copia per il feed, o chiedi all’assistenza di Merchant Center.

Se il tuo strumento ha già scritto un valore, lascialo: Google ti chiede di non rimuovere questi tag.

## Come controllare e scrivere i metadati IA in un’immagine?

Prima controlla: il tuo strumento potrebbe aver già scritto il valore.

### Senza codice

**Per controllare,** apri il lettore gratuito di IPTC, [Get IPTC Photo Metadata](https://getpmd.iptc.org/getiptcpmd.html). Incolla l’indirizzo di un’immagine o scegline una dal computer, e cerca **Digital Source Type** nell’elenco. IPTC ha anche [un’estensione per Chrome e Firefox](https://iptc.org/standards/photo-metadata/browser-extensions/) che legge un’immagine con il clic destro.

**Per scrivere,** IPTC segnala un pannello per i programmi Adobe che [copre il suo standard per le foto](https://iptc.org/standards/photo-metadata/custom-metadata-panel/), e consiglia di usarlo in Bridge. Questi sono i passaggi di IPTC, con i nomi dei menu in inglese:

1. Nell’app Creative Cloud vai in **Stock and Marketplace**, poi in **Plugins**, e cerca «Custom Metadata».
2. In Bridge apri **Window > Extensions > Custom Metadata** e seleziona l’immagine.
3. Trova **Digital Source Type** e scegli il valore dall’elenco.

Poi apri il file finito con il lettore. Se il campo è vuoto o mostra un altro valore, per ora non caricarlo.

Non usi Adobe? Manda la prossima sezione a chi prepara le tue immagini o gestisce il tuo negozio.

### Con uno script

Salva questo testo come `label.xmp` e cambia l’ultima parola dell’indirizzo se il tuo caso è un altro:

```xml label.xmp
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic"/>
  </rdf:RDF>
</x:xmpmeta>
```

Per la parola chiave di Amazon, sostituisci il `/>` che chiude quel blocco con queste righe:

```xml La parola chiave di Amazon per le persone create dall’IA
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:subject><rdf:Bag><rdf:li>contains-synthetic-performer</rdf:li></rdf:Bag></dc:subject>
    </rdf:Description>
```

Per un WebP finito, [webpmux](https://developers.google.com/speed/webp/docs/webpmux) di Google lo aggiunge senza toccare l’immagine. La seconda riga lo rilegge:

```bash Etichettare un WebP e rileggere il dato
webpmux -set xmp label.xmp product.webp -o product-labelled.webp
webpmux -get xmp product-labelled.webp -o check.xmp
```

Per un JPEG, scrivilo nello stesso salvataggio che lo ridimensiona, qui con Python e Pillow:

```python Ridimensionare un JPEG ed etichettarlo
from pathlib import Path
from PIL import Image, ImageOps

label = Path("label.xmp").read_bytes()
photo = ImageOps.exif_transpose(Image.open("product.jpg"))
photo.thumbnail((1600, 1600))
photo.save("product-labelled.jpg", quality=90, xmp=label,
           icc_profile=photo.info.get("icc_profile"))

print(Image.open("product-labelled.jpg").info["xmp"].decode())
```

Abbiamo eseguito questi blocchi su un’immagine di prova e il valore è rimasto intatto. Sostituiscono ogni altro dato XMP del file, come il nome dell’autore, quindi aggiungi i tuoi a `label.xmp` se ti servono.

Alcuni generatori firmano il file anche con Content Credentials (C2PA). Un nuovo salvataggio può togliere quella firma, e non puoi riscriverla a mano. Google ti chiede di non rimuoverla, quindi conserva l’originale e, quando puoi, usa l’esportazione dello strumento stesso.

## Perché il dato sull’IA sparisce quando esporti?

Perché molti strumenti eliminano i metadati quando ridimensionano o convertono, se non chiedi il contrario. Abbiamo disegnato un tavolo semplice, scritto `trainedAlgorithmicMedia` nel file e l’abbiamo passato in cinque strumenti comuni. Con le impostazioni predefinite, quattro l’hanno perso.

| Strumento       | Impostazione predefinita | Come conservarlo                                                                            |
| --------------- | ------------------------ | ------------------------------------------------------------------------------------------- |
| sharp (Node)    | Perso                    | Aggiungi `.keepMetadata()`                                                                  |
| Pillow (Python) | Perso                    | Passa `xmp=` quando salvi un JPEG o un WebP, come sopra                                     |
| cwebp           | Perso                    | Aggiungi `-metadata all`, o `-metadata xmp` per lasciare fuori i dati EXIF della fotocamera |
| ffmpeg          | Perso                    | Neanche `-map_metadata 0` l’ha conservato. Scrivi il valore dopo                            |
| sips (macOS)    | Conservato               | Niente da fare                                                                              |

È il comportamento predefinito, e sia [sharp](https://sharp.pixelplumbing.com/api-output/) sia [cwebp](https://developers.google.com/speed/webp/docs/cwebp) lo documentano. Conservare il dato ha aggiunto meno di 1 KB a ogni file.

![Percorso di un’immagine dal generatore alla pagina prodotto: l’esportazione può perdere il dato, che si scrive alla fine](diagram:metadata-export-path "Schema: ridimensionare e convertire può cancellare il dato, quindi scrivilo per ultimo e rileggilo sulla pagina pubblicata.")

Con quest’ordine non lo perdi:

1. Finisci le modifiche.
2. Ridimensiona e converti.
3. Scrivi il valore, come ultima cosa che tocca il file.
4. Caricalo.
5. Copia l’indirizzo dell’immagine dalla pagina prodotto pubblicata e incollalo nel lettore di IPTC.

Il punto 5 conta perché il tuo negozio può convertire di nuovo l’immagine. Su WordPress dipende dal server: secondo la documentazione, la libreria GD [elimina sempre i profili](https://developer.wordpress.org/reference/hooks/image_strip_meta/) quando ridimensiona, mentre il codice per Imagick, l’altra libreria, [protegge i dati XMP](https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/).

## Che cosa valutare prima di usare l’IA per aggiornare le immagini delle pagine prodotto?

Rispondi a queste cinque domande prima di cambiare un catalogo intero:

1. **Che cosa cambierà, ciò che sta intorno o il prodotto?** Se è il prodotto, scatta una foto. Vedi, una per una, [quali modifiche IA sono sicure](/it/guide/fotografia-prodotto-ia#quali-modifiche-ia-sono-sicure-per-una-scheda-prodotto).
2. **Hai una foto vera** dello stesso articolo e della stessa finitura per il confronto? Se no, [comincia da lì](/it/guide/fotografia-prodotto-ecommerce).
3. **Dove sarà pubblicata?** Ogni destinazione ha la sua riga qui sopra.
4. **La tua esportazione conserva il dato?** Prova con un file prima di farne cento, con qualsiasi generatore, compreso il nostro.
5. **Chi la approva, e dove lo annoti?** Conserva l’originale, la versione pubblicata, la data, il valore e lo strumento con il suo modello.

Se la stessa foto diventerà anche un modello 3D, leggi [come creare un modello 3D](/it/guide/come-creare-un-modello-3d) prima di scattarla, perché l’angolazione conta. Quanto costa ogni passaggio è nella [pagina dei prezzi](/it/prezzi).

## Quanto controllo qualità serve ogni giorno per le immagini prodotto generate con IA?

Non esiste una cifra ufficiale. Dipende da quante immagini nuove arrivano quel giorno, non da quanto è grande il catalogo. Questa è la routine che ti proponiamo:

- **Una per una:** immagini principali, varianti di colore e ogni immagine in cui l’IA ha disegnato il prodotto. Usa [questo controllo visivo](/it/guide/fotografia-prodotto-ia#come-controlli-un-immagine-ia-prima-di-pubblicarla).
- **A campione:** immagini in cui è cambiato solo lo sfondo, sempre con le stesse istruzioni.
- **Tutte, con uno script:** il valore nei metadati c’è, e c’è anche l’avviso dove serve.

Per il campione, guarda 59 immagini a caso se vuoi il 95% di probabilità di trovare un difetto che ne colpisce una su 20. Per uno che ne colpisce una su 50 te ne servono 149. Con lotti piccoli è più semplice guardare tutto, e basta un’immagine sbagliata per fermare il lotto.

## Che cosa va storto con gli avvisi sull’IA, e come lo risolvi?

| Che cosa vedi                                                    | Causa probabile                                                   | Che cosa fare                                                     |
| ---------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| Il file aveva il valore e quello pubblicato no                   | L’ha tolto un ridimensionamento, una conversione o il tuo negozio | Scrivilo per ultimo, poi leggi l’immagine dalla pagina pubblicata |
| Un lettore dice «nessun dato», ma tu l’hai scritto               | Guarda solo EXIF, e questo campo sta in XMP                       | Usa il lettore di IPTC                                            |
| Il campo dice «generata con IA»                                  | Qualcuno ha scritto un testo libero                               | Sostituiscilo con l’indirizzo completo del valore                 |
| Tutte le immagini del lotto risultano create interamente dall’IA | Un solo valore applicato a tutto                                  | Impostalo per tipo di immagine, con la prima tabella              |
| Google rifiuta l’immagine principale per il testo sopra          | Testo promozionale o filigrana sulla foto                         | Toglilo. Un avviso sull’IA può restare, lontano dai bordi         |
| Il valore è sparito quando hai tolto la posizione                | Sono stati cancellati tutti i metadati                            | Togli solo i dati privati e conserva il valore dell’IA            |

## FAQ

### Togliere lo sfondo conta come immagine generata con IA?

Di per sé no: le linee guida mettono la cancellazione dello sfondo tra le modifiche standard che gli strumenti di IA non devono marcare (punto 92). Se poi lo strumento genera uno sfondo nuovo, usa `compositeSynthetic`. Uno [sfondo bianco](/it/guide/foto-prodotto-sfondo-bianco) che era davvero davanti alla fotocamera non ha bisogno di nessun valore IA.

### Devo etichettare le immagini IA create prima di agosto 2026?

Le linee guida dicono che i deep fake creati prima del 2 agosto 2026 non vanno etichettati retroattivamente, anche se incoraggiano a farlo quando lo sforzo è ragionevole (punto 154). Le regole delle piattaforme sono un’altra cosa: Google Merchant Center chiede i metadati in tutte le immagini create con l’IA generativa e non parla di eccezioni per quelle vecchie.

### Posso pubblicare un’immagine IA imprecisa se metto l’avviso?

No, perché l’avviso dice com’è stata fatta l’immagine e non la rende vera. Se il colore, la forma o il numero di parti è sbagliato, chi compra viene comunque ingannato su ciò che sta acquistando. Anche Amazon richiede che ogni immagine rappresenti il prodotto con precisione, quindi usa una foto vera.

### Devo etichettare le immagini IA se il mio negozio è fuori dall’UE?

Può essere necessario. Le linee guida comprendono anche un’azienda con sede fuori dall’UE che prevede l’uso delle sue immagini IA nell’Unione, e tra gli esempi citano la pubblicazione di un deep fake su internet (punto 13). Il tuo paese può avere regole che qui non trattiamo, e quelle delle piattaforme valgono ovunque tu venda.
