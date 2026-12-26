---

group: "furniture-store-seo"
topic: stores
title: "SEO per negozi di arredamento: da dove iniziare"
description: "SEO per un negozio di mobili, da fare in autonomia: categorie, filtri, finiture, foto, dati di prodotto e ricerca locale, con le fonti di Google."
date: 2027-01-19
updated: 2027-01-19
author: Jorge Rodríguez
authorType: person
keyword: "seo negozio di arredamento"
cta: "Scegli il pezzo con la forma più difficile da spiegare in foto, carica un solo scatto e guarda gratis le sue nove viste prima di creare il modello 3D."
---

La SEO per un negozio di arredamento (l’ottimizzazione per i motori di ricerca, cioè il lavoro per farti trovare su Google) parte da tre decisioni: quali pagine di categoria meritano di esistere, che cosa succede ai filtri e quale indirizzo ha ogni finitura. Poi vengono foto e dati di prodotto. Se vendi soprattutto in showroom, comincia dalla [ricerca locale](#come-si-fa-la-seo-locale-per-uno-showroom-di-mobili).

![Illustrazione di un armadio con ante a listelli, metà in noce e metà in argilla grigia sotto un reticolo bianco](/blog/illustrations/furniture-store-seo/hero.webp "Illustrazione, non un risultato di Easy Render: un armadio in noce, metà finito e metà mesh 3D.")

Gran parte del lavoro puoi farla da te, e segnaliamo le parti per cui serve uno sviluppatore. La guida spiega come chi compra arriva alla scheda prodotto. Che cosa deve trovarci una volta arrivato, dalle misure alla consegna, è nella nostra guida alla [scheda prodotto per mobili](/it/guide/scheda-prodotto-arredamento).

## Da dove si comincia?

Comincia guardando, senza cambiare niente. In un pomeriggio capisci quali dei problemi qui sotto ti riguardano, e una settimana basta per affrontare i primi.

**Un pomeriggio, per conto tuo:**

1. Apri [Google Search Console](https://support.google.com/webmasters/answer/9008080?hl=it), lo strumento gratuito di Google che mostra come va il tuo negozio nella ricerca, e verifica la proprietà del sito, cioè dimostra che è tuo. Se ti chiede un tag o un file che non sai aggiungere, manda quella schermata a chi segue il tuo sito. Un account nuovo impiega qualche giorno a mostrare dati.
2. Cerca su Google `site:yourshop.com`, con il tuo indirizzo al posto di `yourshop.com`. Se vedi pagine con un `?` e una fila di filtri, vai prima alla [sezione sui filtri](#che-cosa-fare-con-i-filtri).
3. Apri un prodotto, cambia finitura e guarda la barra degli indirizzi. Annota se l’indirizzo cambia.
4. Fai l’elenco delle tue pagine di categoria e valutale una per una con la tabella della prossima sezione. Se Search Console non ha ancora dati, usa le altre due fonti indicate lì e torna a guardarlo la settimana dopo.
5. Riscrivi i titoli dei tuoi dieci prodotti più venduti.
6. Se hai uno showroom, controlla indirizzo, orari e categoria nel tuo Profilo dell’attività su Google, la scheda gratuita che compare su Maps.

**Una settimana, con un aiuto dove lo diciamo:**

| Giorno | Che cosa fai                                                                                                                                | Chi può farlo                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1      | Crea o unisci le pagine di categoria e mettile nel menu                                                                                     | Tu, dal pannello del negozio                                             |
| 2      | Blocca i filtri per Google e prova il risultato. Se le pagine dei filtri sono già su Google, chiedi oggi il `noindex` e bloccale più avanti | Uno sviluppatore, o tu se la tua piattaforma ha un’impostazione apposita |
| 3      | Dai a ogni finitura il suo indirizzo e controlla il canonical (l’indirizzo principale)                                                      | Il controllo lo fai tu. Il modello di pagina lo cambia uno sviluppatore  |
| 4      | Rinomina le foto principali e scrivi le loro descrizioni                                                                                    | Tu                                                                       |
| 5      | Aggiungi o correggi i dati di prodotto, poi provali                                                                                         | Tu, se li scrive il tema o un plugin. Altrimenti uno sviluppatore        |
| 6      | Compila l’elenco dei prodotti in Merchant Center                                                                                            | Tu, con un’esportazione dal negozio                                      |
| 7      | Scrivi la pagina dello showroom e rispondi alle recensioni                                                                                  | Tu                                                                       |

Se per quella settimana paghi qualcuno, chiedi di controllare quattro cose:

- Gli indirizzi dei filtri sono bloccati per Google.
- Ogni finitura ha il suo indirizzo.
- Il canonical coincide con i menu e con la sitemap.
- Prezzo e disponibilità sono nei dati di prodotto.

L’ordine e i giorni li abbiamo stimati noi, per un negozio con cento o duecento prodotti. Con trenta prodotti e nessun filtro, salta il giorno 2.

## Quali pagine di categoria servono a un negozio di arredamento?

Una per ogni tipo di mobile, una per ogni stanza e poche combinazioni che la gente cerca davvero. Tutto il resto è un filtro.

Chi compra descrive un mobile in quattro modi: tipo (cassettiera), stanza (camera da letto), materiale (noce) e misura (larga meno di 60 cm). La tabella decide quali combinazioni diventano una pagina. Le regole sono nostre, non di Google.

| Pagina                                            | Deve esistere?                            | Prova che deve superare                                                               |
| ------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| Tipo: "cassettiere"                               | Sì, sempre                                | Ne vendi più di due o tre                                                             |
| Stanza: "mobili per la camera da letto"           | Sì                                        | Raccoglie i tipi e rimanda alle loro pagine, senza ripeterne i testi                  |
| Tipo e materiale: "cassettiere in noce"           | Solo se supera tutte e due le prove       | La gente la cerca, e hai almeno cinque pezzi da mostrare                              |
| Tipo e misura: "cassettiere larghe meno di 60 cm" | Di rado, per un’esigenza che senti spesso | Le stesse due prove                                                                   |
| Tipo, colore, prezzo e ordinamento insieme        | No                                        | È un filtro. Lascialo a chi è già nel negozio                                         |
| Una categoria rimasta vuota                       | Per ora no                                | Nascondila a Google con `noindex` finché non torna la merce, o toglila se non tornerà |

L’ultima riga segue i [consigli di Google per i negozi online](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites?hl=it). `noindex` è un tag che chiede a Google di lasciare una pagina fuori dai risultati. Cercalo nelle impostazioni della categoria, oppure chiedi allo sviluppatore.

**Come sapere se la gente la cerca.** Guarda in tre posti: la scheda **Query** del report sul rendimento in Search Console, i suggerimenti che Google mostra mentre scrivi e le domande che i clienti ti fanno in negozio. Se non compare in nessuno dei tre, non creare la pagina.

**Che cosa scriverci.** Un nome che la gente usa, due o tre frasi che solo tu potresti scrivere (larghezze che tieni, legni, tempi di consegna) e i link ai pezzi. Se puoi scambiare "noce" con "rovere" e il testo funziona ancora, non è finito.

Non esagerare: una pagina per ogni frase possibile è troppo. Le norme antispam di Google considerano un abuso [creare molte pagine soprattutto per manipolare il posizionamento](https://developers.google.com/search/docs/essentials/spam-policies?hl=it), in qualunque modo siano scritte.

### Collega le pagine che vuoi far trovare

Per capire [quali pagine contano di più](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure?hl=it) in un negozio, Google guarda i link tra le pagine, non le cartelle nell’indirizzo. Bastano tre abitudini:

- Dal menu alle categorie, dalle categorie alle sottocategorie e da lì a ogni prodotto. Di solito Google non scrive nella tua casella di ricerca.
- Metti link ai tuoi pezzi migliori nella home e nei tuoi articoli.
- Fai una domanda allo sviluppatore: sono link veri (`<a href>`) o pulsanti che funzionano solo con uno script? Google segue i primi.

Negli indirizzi d’esempio di questa guida, `chests` vuol dire cassettiere, `walnut` noce e `oak` rovere.

![Mappa di un negozio: home, tipo, tipo e materiale e prodotto aperti a Google, indirizzi dei filtri dietro una barriera](diagram:furniture-url-map "Schema: le pagine a cui Google deve arrivare, i filtri che può saltare e l’indirizzo principale a cui rimandano le due finiture.")

## Che cosa fare con i filtri?

Tienili per i clienti e fai in modo che Google non li visiti. Ogni filtro può aggiungere un pezzo all’indirizzo, come `?filter_color=green` per il colore verde, e quel pezzo si chiama parametro. Ogni combinazione è un indirizzo nuovo.

### Conta i tuoi

Prendi una categoria, "cassettiere", dove chi compra può scegliere un valore o nessuno in ogni filtro. Aggiungi uno ai valori di ogni filtro, per il caso "nessuno", e moltiplica.

| Filtro    | Valori | Con "nessuno" | Totale progressivo |
| --------- | ------ | ------------- | ------------------ |
| Materiale | 6      | 7             | 7                  |
| Colore    | 8      | 9             | 63                 |
| Larghezza | 5      | 6             | 378                |
| Stile     | 6      | 7             | 2.646              |
| Prezzo    | 5      | 6             | **15.876**         |

Sono 15.876 indirizzi per una sola categoria, contando la pagina senza filtri. Aggiungi quattro modi di ordinare l’elenco e diventano 63.504. Metti i tuoi numeri nella seconda colonna.

![Cinque filtri moltiplicati uno dopo l’altro: una categoria arriva a 15.876 indirizzi, e a 63.504 con l’ordinamento](diagram:filter-url-count "Schema: cinque filtri normali trasformano una categoria in 15.876 indirizzi, e quattro modi di ordinare li portano a 63.504.")

Google la chiama [navigazione per facet](https://developers.google.com/crawling/docs/faceted-navigation?hl=it) e descrive due costi: il suo crawler (il programma che visita le tue pagine) apre un numero enorme di indirizzi inutili, e gli resta meno tempo per quelli nuovi.

### Scegli una di queste due strade

| Strada                               | Come funziona                                                                                                                                       | Quando sceglierla                                                            |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Tenere fuori Google                  | Una regola in `robots.txt`, oppure filtri scritti dopo un `#`, che in genere Google ignora                                                          | Non ti servono pagine di filtri su Google. È il caso di quasi tutti i negozi |
| Far entrare Google, in modo ordinato | `&` tra un parametro e l’altro, filtri sempre nello stesso ordine e una risposta "pagina non trovata" (404) quando una combinazione non ha prodotti | Hai un motivo per volere quelle pagine nei risultati                         |

Google cita anche il tag canonical e i link `nofollow`, e dice che a lungo termine sono in genere meno efficaci.

### Un esempio di robots.txt

**Prima di tutto: le pagine dei filtri sono già su Google?** Se la ricerca `site:` ne ha mostrate alcune, non aggiungere ancora la regola, perché [una pagina bloccata può restare nei risultati](https://support.google.com/webmasters/answer/7440203?hl=it). Chiedi allo sviluppatore di mettere `noindex` sugli indirizzi che contengono un filtro, mai sulla categoria.

Google deve visitare ogni pagina [per leggere il `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=it), e avverte che possono volerci mesi. Aggiungi la regola quando saranno sparite dai risultati.

`robots.txt` è un piccolo file di testo all’indirizzo `yourshop.com/robots.txt`. Dice ai crawler quali indirizzi possono visitare. In questo esempio i filtri iniziano con `filter_` e l’ordinamento usa `sort`:

```text robots.txt: righe da aggiungere per i filtri
User-agent: *
Disallow: /*?*filter_
Disallow: /*?*sort=
```

**Leggi qui prima di copiarlo.** Una riga sbagliata può nascondere a Google tutto il catalogo. Salva una copia del vecchio file, cambia le parole in base ai tuoi indirizzi e, se hai dubbi, fallo guardare a uno sviluppatore.

Per come [Google legge il file](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec?hl=it), `*` sta per qualsiasi sequenza di caratteri, e maiuscole e minuscole non sono la stessa cosa. Quindi la prima riga `Disallow` significa "qualsiasi indirizzo che ha un `?` e, da qualche parte dopo, `filter_`". Le trappole sono tre:

- **La finitura e il filtro hanno lo stesso nome.** Se un prodotto usa `?material=walnut` e il filtro pure, una regola contro `material=` blocca le finiture. Fai iniziare la regola con la categoria, copiata esattamente dalla barra degli indirizzi: `Disallow: /chests?*material=`, oppure `Disallow: /chests/?*material=` se il tuo indirizzo finisce con una barra. Serve una riga per ogni categoria e ogni lingua.
- **La pagina che vuoi è a sua volta un filtro.** "Cassettiere in noce" ha bisogno di un indirizzo suo, come `/chests/walnut`, senza `?`. Le regole qui sopra non lo toccano.
- **Un secondo gruppo di troppo.** Se il file ha già regole sotto `User-agent: *`, metti lì le righe nuove. Google segue solo il gruppo più specifico, quindi un gruppo nuovo per `Googlebot` gli farebbe ignorare il resto.

Apri `yourshop.com/robots.txt` prima di scrivere qualsiasi cosa. La tua piattaforma può aver già fatto una parte del lavoro:

| Piattaforma | Che aspetto hanno filtri e ordinamento                                                                                                                                    | Che cosa fare                                                                                                                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shopify     | [`filter.p` o `filter.v`](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering), e `sort_by`                                      | Il file predefinito [blocca già gli elenchi ordinati](https://help.shopify.com/it/manual/promoting-marketing/seo/editing-robots-txt). Cerca una riga con `filter` prima di aggiungerne una. Shopify dice che modificarlo è un lavoro per chi conosce il codice e la SEO |
| WooCommerce | [`filter_`, `min_price`, `max_price`, `rating_filter` e `orderby`](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-query.php) | Tieni la prima riga `Disallow`, cambia `sort=` in `orderby=` e aggiungi una riga per ognuno di questi: `min_price=`, `max_price=` e `rating_filter=`                                                                                                                    |
| PrestaShop  | [`q` e `order`](https://github.com/PrestaShop/PrestaShop/blob/develop/classes/Tools.php)                                                                                  | Il file generato dal suo pulsante blocca entrambi. Il pulsante [sostituisce il file che avevi](https://docs.prestashop-project.org/v.9-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls), quindi aggiungi le tue righe dopo               |

### Provalo prima di fidarti

**Su carta, prima di pubblicare.** Scrivi un indirizzo per ogni tipo e decidi che cosa deve succedere. Noi abbiamo confrontato questi con le regole qui sopra:

| Indirizzo                                    | Che cos’è                   | Google può visitarlo? |
| -------------------------------------------- | --------------------------- | --------------------- |
| `/chests`                                    | Categoria                   | Sì                    |
| `/chests?page=2`                             | Seconda pagina dell’elenco  | Sì                    |
| `/chests/walnut`                             | Pagina di tipo e materiale  | Sì                    |
| `/chests/alder-tall-chest?material=walnut`   | Un prodotto in una finitura | Sì                    |
| `/chests?filter_material=walnut`             | Filtro                      | No                    |
| `/chests?page=2&filter_color=green&sort=new` | Filtri e ordinamento        | No                    |

**In Search Console, subito dopo la pubblicazione:**

1. Apri il [report sui file robots.txt](https://support.google.com/webmasters/answer/6062598?hl=it) e controlla che Google abbia recuperato la versione nuova senza errori. Google può tenere la vecchia copia fino a 24 ore.
2. Incolla gli indirizzi di tre prodotti, tre categorie, una finitura e una foto in **Controllo URL**, uno alla volta, e fai clic su **Testa URL pubblicato**. Nessuno deve risultare bloccato da `robots.txt`.
3. Incolla due indirizzi di filtri. Devono risultare bloccati entrambi.
4. Se è bloccato un prodotto o una foto, rimetti prima il vecchio file e cerca l’errore dopo.

## Come gestisci le finiture e gli URL canonici?

Dai a ogni finitura un indirizzo che si apre direttamente, e di’ a Google qual è quello principale. Questo messaggio è il canonical: una riga nel codice della pagina che dice "tra tutte queste pagine simili, considera questa l’originale".

| Come mostra le finiture il tuo negozio | Indirizzi                                                | Canonical                                                                    |
| -------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Una pagina con un selettore            | `/chests/alder-tall-chest?material=walnut`               | L’indirizzo senza parametro, per tutte le finiture                           |
| Una pagina per ogni finitura           | `/chests/alder-tall-chest-walnut` e lo stesso con `-oak` | Ogni pagina indica se stessa                                                 |
| La finitura va dopo un `#`             | `/chests/alder-tall-chest#walnut`                        | Nessun canonical lo risolve. Google vede una sola pagina: cambia l’indirizzo |
| L’indirizzo non cambia mai             | `/chests/alder-tall-chest`                               | Lo stesso problema. Chiedi un indirizzo per ogni finitura                    |

Le prime due righe sono ciò che Google chiede nelle sue [linee guida sulle varianti di prodotto](https://developers.google.com/search/docs/appearance/structured-data/product-variants?hl=it). Vuole anche che l’indirizzo di una finitura si apra con foto, prezzo e disponibilità giusti già selezionati, e che da lì si possa mettere nel carrello.

**Quale scegliere?** La nostra regola: un selettore quando il pezzo è lo stesso e cambia solo il legno o il tessuto. Pagine separate quando la gente cerca quella finitura per nome e hai foto e testi diversi per ognuna. Le pagine separate richiedono più lavoro per restare aggiornate.

Con un selettore, l’indirizzo che chiedi a Google di considerare principale non contiene la finitura. Ecco perché conta la categoria di tipo e materiale: è la pagina naturale per chi cerca il noce.

**Come verificarlo.** Apri una finitura, fai clic con il tasto destro, scegli **Visualizza sorgente pagina** e cerca `canonical`. Poi usa quello stesso indirizzo nei menu, nel canonical e nella sitemap, il file che elenca le pagine che vuoi far trovare.

Per Google il canonical è [un segnale forte e la sitemap uno debole](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=it), quindi può comunque scegliere un altro indirizzo. Per cambiare il canonical di solito bisogna modificare il tema, ed è un lavoro da sviluppatore.

Le pagine di un elenco lungo non sono duplicati. `/chests?page=2` ha bisogno [del suo canonical](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading?hl=it), non di uno che rimanda alla pagina 1.

## Che cosa scrivere nel titolo e nell’indirizzo di un prodotto?

La formula è nostra, non di Google: tipo, materiale, il dettaglio che distingue il pezzo e, alla fine, il nome del negozio. Nelle impostazioni del prodotto cerca un campo chiamato titolo SEO o meta title.

| Invece di                                                 | Scrivi                                                   | Perché                                                             |
| --------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| Alder, Example Furniture                                  | Cassettiera alta in noce, larga 60 cm, Example Furniture | Nessuno cerca il nome di un modello che non conosce                |
| Cassettiera noce cassettiera camera cassettiera economica | Cassettiera alta in noce con 12 cassetti piccoli         | Una fila di parole sembra spam                                     |
| `/product/3243`                                           | `/chests/alder-tall-chest`                               | Le parole nell’indirizzo possono aiutare Google a capire la pagina |

Google [non fissa una lunghezza massima per il titolo](https://developers.google.com/search/docs/appearance/title-link?hl=it), ma taglia ciò che non entra nello schermo. Metti all’inizio il tipo e il materiale. Evita un modello unico in cui cambia una sola parola su centinaia di prodotti.

Non cambiare l’indirizzo dei prodotti che già vendono solo per renderlo più bello. Se proprio devi, chiedi un reindirizzamento permanente, che porta visitatori e Google dal vecchio indirizzo al nuovo.

## Come porti le foto dei mobili su Google Immagini?

Inserisci ogni foto nella pagina come un’immagine normale, dai al file un nome che dica che cos’è e descrivila nel testo alternativo. Il testo alternativo è la breve descrizione che gli screen reader, i programmi per chi non vede, leggono ad alta voce, e la usa anche Google.

| Che cosa          | Fai così                                                                           | Esempio                                                           | Chi          |
| ----------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------ |
| Nome del file     | Breve e descrittivo, prima di caricarlo                                            | `cassettiera-alta-noce-fronte.jpg`                                | Tu           |
| Testo alternativo | Di’ che cosa si vede nella foto, senza una lista di parole chiave                  | "Cassettiera alta in noce con dodici cassetti piccoli, di fronte" | Tu           |
| Tag dell’immagine | `<img src>`. Google non indicizza le immagini impostate come sfondo CSS            | Controlla il banner grande delle pagine di categoria              | Sviluppatore |
| Indirizzo         | Una foto, un indirizzo: nel prodotto, nella categoria e nell’elenco dei prodotti   | Non caricare tre volte lo stesso file                             | Tu           |
| Formati           | Tre ritagli per i dati di prodotto: 16:9, 4:3 e 1:1, ognuno di almeno 50.000 pixel | 1600 × 900, 1200 × 900 e 1200 × 1200                              | Tu           |
| Altre lingue      | Traduci il nome del file e il testo alternativo                                    | `tall-chest-walnut-front.jpg`                                     | Tu           |

Le righe vengono dalla [guida alle immagini](https://developers.google.com/search/docs/appearance/google-images?hl=it) di Google e dalla sua [pagina sulle schede del commerciante](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing?hl=it). Google dice che il nome del file è solo un indizio molto leggero. Se hai un’ora, dedicala al testo alternativo dei prodotti più venduti.

![Un tavolo in legno visto dall’alto, ritagliato tre volte: un’immagine larga in 16:9, una in 4:3 e una quadrata](/blog/illustrations/furniture-store-seo/image-ratios.webp "Illustrazione: un solo render di un tavolo nei tre formati che Google chiede, 16:9, 4:3 e 1:1. In ognuno il tavolo resta intero.")

Quando scatti, lascia spazio intorno al pezzo, o il ritaglio quadrato taglierà una gamba. Come illuminarlo e quali angolazioni scattare è nella nostra guida su [come fotografare i mobili](/it/guide/fotografare-mobili-per-ecommerce).

## Quali dati di prodotto aggiungere?

I dati strutturati sono un blocco di codice, invisibile a chi compra, che dice a Google in un formato fisso che cosa vende la pagina. Per un pezzo con più finiture il formato è `ProductGroup`: un gruppo e, al suo interno, un `Product` per ogni finitura.

Una parte potrebbe già scriverla il tema o un plugin. Prima di aggiungere qualcosa, incolla l’indirizzo di un tuo prodotto nel [Test dei risultati avanzati](https://search.google.com/test/rich-results) di Google e guarda che cosa c’è già. Due plugin che scrivono due prezzi diversi sono peggio di nessuno.

### Un esempio da copiare

Descrive una cassettiera inventata, in noce e in rovere. Cambia ogni nome, codice, prezzo e indirizzo `example.com`, e lascia la punteggiatura com’è. Va dentro `<script type="application/ld+json">` nell’HTML della pagina: è un lavoro da sviluppatore, a meno che il tuo plugin non abbia un campo apposta.

```json ProductGroup: una cassettiera, due finiture
{
  "@context": "https://schema.org/",
  "@type": "ProductGroup",
  "name": "Alder tall chest of drawers",
  "description": "Tall chest with twelve drawers, in walnut or oak.",
  "url": "https://www.example.com/chests/alder-tall-chest",
  "productGroupID": "ALDER-TALL",
  "brand": { "@type": "Brand", "name": "Example Furniture" },
  "variesBy": ["https://schema.org/material"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "ALDER-TALL-WAL",
      "mpn": "AT12-W",
      "name": "Alder tall chest of drawers, walnut",
      "description": "Solid walnut, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Walnut",
      "image": [
        "https://www.example.com/img/alder-chest-walnut-16x9.jpg",
        "https://www.example.com/img/alder-chest-walnut-4x3.jpg",
        "https://www.example.com/img/alder-chest-walnut-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "subjectOf": {
        "@type": "3DModel",
        "encoding": {
          "@type": "MediaObject",
          "contentUrl": "https://www.example.com/3d/alder-walnut.glb"
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=walnut",
        "price": 1290.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition"
      }
    },
    {
      "@type": "Product",
      "sku": "ALDER-TALL-OAK",
      "mpn": "AT12-O",
      "name": "Alder tall chest of drawers, oak",
      "description": "Solid oak, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Oak",
      "image": [
        "https://www.example.com/img/alder-chest-oak-16x9.jpg",
        "https://www.example.com/img/alder-chest-oak-4x3.jpg",
        "https://www.example.com/img/alder-chest-oak-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=oak",
        "price": 1090.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/BackOrder",
        "itemCondition": "https://schema.org/NewCondition"
      }
    }
  ]
}
```

Abbiamo controllato che il blocco si apra senza errori e che ogni proprietà esista su [schema.org](https://schema.org/ProductGroup), il dizionario comune su cui si basa. Non l’abbiamo passato al test di Google, quindi fallo tu con la tua versione prima di pubblicarla.

**Questo blocco vale per una sola pagina con un selettore.** Se ogni finitura ha la sua pagina, cancella la riga `url` del gruppo e ripeti il gruppo in ogni pagina. Descrivi per intero la finitura che vende quella pagina ed elenca le altre solo con il loro indirizzo, come nell’[esempio di Google con più pagine](https://developers.google.com/search/docs/appearance/structured-data/product-variants?hl=it).

Cinque regole da rispettare quando lo modifichi:

- `name`, `image` e `offers`, con un prezzo e una valuta, sono quelli che Google richiede per ogni finitura.
- `sku` è il tuo codice interno per una finitura. Non può ripetersi né contenere spazi.
- `productGroupID` è la stessa cosa per il pezzo intero.
- Prezzo, disponibilità e misure devono essere visibili anche nella pagina. Le [linee guida generali](https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=it) di Google non permettono di dichiarare nei dati ciò che chi compra non vede.
- `width`, `depth` e `height` (larghezza, profondità e altezza) sono validi su schema.org, ma la pagina di Google sulle schede del commerciante non li elenca. Aggiungili per chiarezza e non aspettarti niente in cambio.

Con dati corretti Google può mostrare un risultato più ricco, con prezzo e disponibilità sotto il tuo link. Dice però che non lo garantisce.

### L’elenco dei prodotti per Google Shopping

Un feed è un elenco dei tuoi prodotti che invii a Google Merchant Center, il servizio gratuito di Google per i negozi. Non ti serve per comparire nei risultati di ricerca. Ti serve per [la scheda Shopping](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google?hl=it).

In un feed di mobili controlleremmo prima questi campi, con le regole della [specifica dei dati di prodotto](https://support.google.com/merchants/answer/7052112?hl=it) di Google:

- **`item_group_id` e `item_group_title`:** lo stesso codice e lo stesso nome per tutte le finiture di un pezzo. Le schede senza costi, cioè i prodotti che Google mostra gratis, richiedono il codice per ogni prodotto con varianti.
- **`material`:** la finitura vera e propria, quindi `noce` in un prodotto e `rovere` nell’altro. La barra serve per un solo pezzo fatto di più materiali, come `noce/ottone`.
- **`image_link`:** la foto di quella finitura, di almeno 500 × 500 pixel. Google applica questa dimensione minima dal 31 gennaio 2027.
- **`product_length`, `product_width` e `product_height`:** lunghezza, larghezza e altezza, in cm o in pollici, con la stessa unità in tutti e tre.

Tieni uguali prezzo e disponibilità nel feed, nella pagina e nei dati strutturati. Quando non coincidono, Merchant Center può anche [correggerli leggendo la tua pagina](https://support.google.com/merchants/answer/3246284?hl=it).

## Un modello 3D aiuta la SEO di un negozio di mobili?

**Non in un modo che Google documenti.** Nessuna delle pagine di Google che abbiamo letto per questa guida dice che un modello 3D migliora la posizione. Spiegano invece dove può comparire un modello e quale file serve.

| Dove               | Che cosa documenta Google                                                                                     | Limiti                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Dati strutturati   | Un `3DModel` collegato al prodotto con `subjectOf`, come nell’esempio qui sopra                               | Un file `.glb` o `.gltf`, e un solo modello per prodotto                                                       |
| Merchant Center    | Un campo facoltativo, `virtual_model_link`                                                                    | Solo articoli per la casa e calzature, fino a 15 MB. La verifica di Google può richiedere fino a due settimane |
| Schede senza costi | La vista 3D e la realtà aumentata (AR), che mette il pezzo nella stanza attraverso la fotocamera del telefono | Solo nei paesi indicati sotto                                                                                  |
| Annunci Shopping   | La vista 3D                                                                                                   | Niente AR                                                                                                      |

**In quali paesi?** Le pagine di Google non concordano tra loro. La specifica dei dati di prodotto e [la pagina su quel campo](https://support.google.com/merchants/answer/13674896?hl=it) dicono solo Stati Uniti. La guida per [mostrare i prodotti in 3D](https://support.google.com/merchants/answer/13675100?hl=it) dice Stati Uniti, Canada, Australia, Giappone e India.

Nessuna delle tre include l’Unione europea o il Regno Unito. Se vendi solo lì, non contare sul fatto che Google mostri il tuo modello. Le pagine non concordano nemmeno sulle texture, le immagini che rivestono il modello, quindi resta a 2K, il limite più severo dei due.

Perciò crea un modello 3D per chi è già nella tua pagina e vuole vedere il retro, o il pezzo nella sua stanza. Se il file ce l’hai, collegarlo nei dati strutturati richiede solo qualche riga in più.

I modelli di esempio del nostro sito pesano tra 0,3 e 4 MB, molto sotto il limite di Google. Se il tuo pesa di più, ecco [come comprimere un GLB](/it/guide/comprimere-glb).

Easy Render crea quel file GLB [da una sola foto del pezzo](/it/guide/come-creare-un-modello-3d). Con un account gratuito, senza carta, vedi prima nove viste, e il modello costa {{renderCredits}} crediti, come vedi nei [prezzi di Easy Render](/it/prezzi). Se aggiungi larghezza, profondità o altezza nella scheda Dimensioni, il file porta con sé quelle misure.

Per scegliere da quali pezzi partire, leggi [modelli 3D per l’e-commerce](/it/guide/modelli-3d-ecommerce). Per vedere come arrivano il 3D e il pulsante AR in una scheda prodotto, c’è la guida su [come aggiungere modelli 3D a Shopify](/it/guide/modelli-3d-shopify).

## Come si fa la SEO locale per uno showroom di mobili?

Con un Profilo dell’attività completo e una buona pagina per ogni showroom che hai davvero. Google dice che i risultati locali dipendono soprattutto da [pertinenza, distanza e popolarità](https://support.google.com/business/answer/7091?hl=it), e che nessuno può pagare per una posizione migliore. La distanza non la puoi cambiare, quindi lavora sulle altre due.

1. **Verifica il profilo** e compila indirizzo, orari con le festività, categoria e foto recenti.
2. **Scrivi una pagina per ogni showroom:** indirizzo, orari, come arrivare, parcheggio e quali pezzi si possono provare o aprire oggi.
3. **Chiedi il tipo di dati giusto.** Google vuole il più specifico, e schema.org ha [`FurnitureStore`](https://schema.org/FurnitureStore), negozio di mobili. Nome e indirizzo sono obbligatori.
4. **Segna i pezzi venduti solo in negozio** come `InStoreOnly` nella riga `availability` dell’esempio qui sopra.
5. **Rispondi alle recensioni,** anche a quelle positive. Google dice che le risposte utili possono aiutare la tua attività a distinguersi.
6. **Chiedi i link che ti sei guadagnato,** ai produttori che tratti o a un designer con cui lavori. Google dice che la popolarità dipende anche da quanti siti rimandano a te e da quante recensioni hai.

Non creare una pagina per ogni comune dei dintorni. Le norme antispam di Google chiamano [abuso di doorway](https://developers.google.com/search/docs/essentials/spam-policies?hl=it) le pagine per città diverse che portano tutte nello stesso posto. Basta una pagina onesta che dica in quali comuni consegni.

## Che cosa va storto, e come si rimedia?

Queste sono le cause che controlleremmo per prime. Lo stesso sintomo può averne altre.

| Che cosa vedi                                                         | Causa probabile                                                                                                                                        | Soluzione                                                                                                                                                                                    |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Migliaia di indirizzi noti a Google, e i prodotti nuovi non compaiono | Google sta visitando le combinazioni dei filtri                                                                                                        | Segui in ordine la [sezione sui filtri](#che-cosa-fare-con-i-filtri), con il `noindex` per primo se quelle pagine sono già su Google, e metti un link ai prodotti nuovi nella loro categoria |
| I prodotti spariscono dopo una modifica a `robots.txt`                | Una regola colpisce anche prodotti o finiture                                                                                                          | Rimetti il vecchio file, poi prova ogni regola su carta                                                                                                                                      |
| Su Google compare una sola finitura                                   | Con un selettore può essere normale, perché l’indirizzo principale non ha finitura. Oppure la finitura non cambia l’indirizzo, o lo cambia dopo un `#` | Dai a ogni finitura il suo indirizzo e la sua voce nei dati di prodotto. Se la gente la cerca per nome, dalle una pagina sua                                                                 |
| Search Console dice che Google ha scelto una pagina canonica diversa  | Menu, sitemap e canonical indicano indirizzi diversi                                                                                                   | Usa un solo indirizzo in tutti e tre                                                                                                                                                         |
| I dati sono validi ma il risultato più ricco non compare              | Dati validi lo rendono possibile, non certo                                                                                                            | Controlla che tutto ciò che contengono sia visibile nella pagina, poi aspetta la prossima visita                                                                                             |
| "Dati strutturati non analizzabili"                                   | Una virgola che manca o di troppo, o virgolette curve incollate da un documento                                                                        | Riprova il blocco dopo ogni modifica e incollalo come testo semplice                                                                                                                         |
| Google mostra un prezzo vecchio                                       | Feed, pagina e dati si aggiornano in momenti diversi                                                                                                   | Prendi tutti e tre dalla stessa fonte                                                                                                                                                        |
| Il modello 3D non compare su Google                                   | Paese o tipo di prodotto fuori dal programma, più di 15 MB o un file privato                                                                           | Controlla la tabella nella sezione sul 3D e apri l’indirizzo del file in una finestra in incognito                                                                                           |

## Come capisci se la SEO sta funzionando?

Noi facciamo così: un controllo al mese, sempre lo stesso giorno, annotando tre numeri: i prodotti che vendi, quelli che Google ha indicizzato (cioè salvato, così possono comparire nei risultati) e i clic. Confronta gli ultimi 28 giorni con i 28 precedenti e, se le hai, con le stesse settimane dell’anno scorso, perché i mobili hanno le loro stagioni.

| Che cosa controllare                                | Dove                                                                | Se la risposta non va bene                                                             |
| --------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| I prodotti che vendi sono su Google?                | **Controllo URL** per i tuoi dieci più venduti e cinque pezzi nuovi | Non c’è: mettine il link nella categoria. Canonical diverso: confronta i tre indirizzi |
| Le pagine dei filtri sono su Google?                | Cerca `site:yourshop.com` e guarda se c’è un `?`                    | Torna alla sezione sui filtri                                                          |
| I dati di prodotto hanno errori?                    | **Schede del commerciante** e **Snippet prodotto**                  | Correggi il modello di pagina o il plugin, non un prodotto alla volta                  |
| Una pagina si vede molto ma riceve pochi clic?      | **Rendimento**, scheda **Pagine**                                   | Riscrivi il titolo, poi aspetta qualche settimana prima di giudicare                   |
| La gente cerca qualcosa per cui non hai una pagina? | **Rendimento**, scheda **Query**                                    | Valutala con la tabella delle categorie                                                |
| Le foto portano qualcuno?                           | **Rendimento**, con il tipo di ricerca impostato sulle immagini     | Comincia dal testo alternativo e dalla foto principale dei più venduti                 |

Search Console ha anche un report sull’indicizzazione delle pagine. Google dice che un sito con [meno di 500 pagine](https://support.google.com/webmasters/answer/7440203?hl=it) probabilmente non ne ha bisogno, quindi a un negozio piccolo bastano le prime due righe.

Se tutto sembra a posto, quel mese non cambiare niente. Quando cambi qualcosa, tocca un modello di pagina alla volta e segna la data, o non saprai che cosa ha funzionato.

**Quando parli con un’agenzia,** chiedi da quale di queste tabelle comincerebbe e perché. Google consiglia di concedere [l’accesso in sola lettura](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=it) durante l’analisi, e dice che nessuno può garantire il primo posto.

## FAQ

### Quanto tempo ci vuole per la SEO di un negozio di arredamento?

Google dà degli intervalli, non una scadenza. Dice che alcune modifiche hanno effetto in [poche ore e altre in diversi mesi](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=it), e consiglia di aspettare qualche settimana prima di giudicare. Per una nuova visita a una pagina modificata possono volerci [da alcuni giorni ad alcune settimane](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=it).

### La SEO è la stessa cosa del marketing digitale per un negozio di mobili?

No, ne è una parte. Il marketing digitale per un negozio di mobili comprende anche annunci a pagamento, email e social, che questa guida lascia fuori. Noi partiremmo dalle pagine di categoria e di prodotto, perché gran parte di quello che fai altrove finisce per portare la gente lì.

### Posso fare la SEO del mio negozio di arredamento senza un’agenzia?

Sì, in gran parte: titoli, testi delle categorie, nomi delle foto, testi alternativi, Profilo dell’attività e controllo mensile non richiedono codice. A uno sviluppatore chiedi `robots.txt`, canonical, link veri e dati strutturati. Anche Google dice che una piccola attività locale può probabilmente fare da sé [gran parte del lavoro](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=it).

### Mi serve Merchant Center se ho già i dati strutturati?

Non per comparire nei normali risultati di ricerca, ma per la scheda Shopping sì. Google consiglia di usarli entrambi, perché può confrontare gli uni con l’altro. Se hai poco tempo, sistema prima i dati strutturati e invia l’elenco dei prodotti più avanti, con gli stessi prezzi e la stessa disponibilità delle tue pagine.
