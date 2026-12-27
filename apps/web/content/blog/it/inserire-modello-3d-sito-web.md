---

group: "embed-3d-model"
topic: stores
title: "Come inserire un modello 3D nel tuo sito web"
description: "Inserire un modello 3D in un sito web con uno script e un tag: il codice da copiare, i limiti di WordPress, Wix, Squarespace e Webflow, gli errori comuni."
date: 2027-01-07
updated: 2027-01-07
author: Jorge Rodríguez
authorType: person
keyword: "inserire modello 3d in un sito web"
cta: "Non hai ancora un GLB? Carica la foto di un prodotto e guarda gratis le sue nove viste prima di toccare la tua pagina."
---

Per inserire un modello 3D nel tuo sito web, carica il file GLB su un indirizzo https pubblico e incolla due pezzi di codice: uno script che carica il visualizzatore e un tag che gli indica il tuo file. Li copi da questa pagina e cambi quattro cose. Provali prima su una pagina in bozza.

![Illustrazione di una cornice in rovere vuota, in piedi sul suo sostegno, metà in rovere e metà in argilla grigia sotto un reticolo bianco, su fondo scuro](/blog/illustrations/embed-3d-model/hero.webp "Illustrazione, non un risultato di Easy Render: una cornice in rovere vuota, metà in legno finito e metà mesh 3D.")

## Che cosa ti serve prima di iniziare?

Controlla tre cose prima di copiare il codice. Se ne manca una, parti da quella.

- **Un file GLB che si apre.** Trascinalo nel nostro visualizzatore 3D gratuito (`easyrender.ai/3d-viewer`), una pagina in inglese, ruotalo e guarda le texture e il peso del file. Se lì si vede male, si vedrà male anche sulla tua pagina. La guida su [cos’è un file GLB](/it/guide/file-glb) spiega il formato e i suoi difetti più comuni.
- **Una pagina che accetta gli script.** Se il sito è su un hosting tuo, puoi modificare l’HTML. Con un website builder dipende dal piano, e [la tabella più sotto](#come-aggiungi-un-modello-3d-a-wordpress-wix-squarespace-o-webflow) ti dice quale serve.
- **Un posto per il file.** Ci vuole un indirizzo pubblico che porti direttamente al file, non a una pagina di condivisione.

Se hai solo una foto del prodotto, prima ti serve il modello. Easy Render crea un GLB da una sola foto e, con un account gratuito e senza carta, vedi nove viste del modello prima di pagare. Il costo del modello finito è sulla [pagina prezzi di Easy Render](/it/prezzi).

[Come creare un modello 3D](/it/guide/come-creare-un-modello-3d) mette questa strada a confronto con le altre. Se vendi su Shopify, segui invece la guida per [aggiungere modelli 3D a Shopify](/it/guide/modelli-3d-shopify). Per WooCommerce c’è quella sul [visualizzatore 3D per WooCommerce](/it/guide/visualizzatore-3d-woocommerce).

## Come provi il modello prima di toccare il sito?

Parti da una pagina che contiene solo il modello. Se qui funziona e poi sul tuo sito no, sai che il file è a posto e che il problema sta nel sito.

Crea una cartella nuova e copiaci dentro il tuo GLB con il nome `model.glb`. Poi apri un editor di testo semplice, incolla questo codice e salvalo nella stessa cartella come `test.html`. In TextEdit, su Mac, scegli prima **Formato > Converti in formato solo testo**.

```html Salvalo come test.html, accanto a model.glb
<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Prova del modello 3D</title>
  <script type="module"
    src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
  </script>
  <style>
    body { margin: 0; }
    model-viewer {
      width: 100%;
      max-width: 640px;
      height: auto;
      aspect-ratio: 1 / 1;
    }
  </style>
</head>
<body>
  <model-viewer
    src="model.glb"
    alt="Il mio modello 3D"
    camera-controls
  ></model-viewer>
</body>
</html>
```

**Non aprirlo con un doppio clic.** Ci abbiamo provato in Chromium e nel motore di Safari e il modello non è comparso, perché a una pagina aperta così i browser non permettono di caricare il modello. La pagina deve arrivare da un server web, e il tuo computer può fare da server.

1. Apri Terminale su Mac o PowerShell su Windows. Scrivi `cd` seguito da uno spazio, trascina la cartella nella finestra e premi Invio.
2. Esegui il comando qui sotto. Su Windows scrivi `py` al posto di `python3`. Serve Python, un programma gratuito che il computer potrebbe proporti di installare. Abbiamo eseguito questi passaggi su un Mac, non su Windows.
3. Apri `http://localhost:8000/test.html` nel browser. Quando hai finito, premi Ctrl+C nel terminale.

```bash Esegui il comando dentro la cartella
python3 -m http.server
```

**Funziona se** il modello compare e gira quando lo trascini. Se preferisci non usare il terminale, salta questa prova e incolla i due pezzi qui sotto in una pagina in bozza del tuo sito.

## Quale codice HTML serve per inserire un modello 3D nella pagina?

Il visualizzatore è [model-viewer](https://modelviewer.dev/), un componente gratuito di Google che legge i file GLB e glTF. Il codice è in due pezzi, e nel secondo va l’indirizzo del tuo file: per questo [metti prima online il GLB](#dove-carichi-il-file-glb).

Se del tuo sito si occupa qualcun altro, mandagli questa pagina e il file.

### Pezzo 1: lo script e le dimensioni, una volta per pagina

```html Incollalo una volta per pagina, sopra il primo modello
<script type="module"
  src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
</script>
<style>
  model-viewer {
    width: 100%;
    max-width: 640px;
    height: auto;
    aspect-ratio: 1 / 1;
  }
</style>
```

Lascia `type="module"`: senza, il visualizzatore non parte. Lascia anche il numero di versione, così un aggiornamento non ti cambia la pagina a sorpresa. Se hai un server tuo, secondo chi sviluppa model-viewer l’opzione più sicura è [ospitare lo script da te](https://modelviewer.dev/docs/faq.html).

La parte `style` decide le dimensioni. Se la togli, il visualizzatore si riduce a 300 × 150 pixel, come nella prima immagine qui sotto.

![Una pagina prodotto in cui il visualizzatore 3D è un piccolo riquadro nell’angolo del suo spazio](/blog/illustrations/embed-3d-model/no-size.webp "Illustrazione della regola delle dimensioni, uno screenshot reale della nostra pagina di prova: senza la parte style, il visualizzatore misura 300 × 150 pixel.")
![La stessa pagina prodotto con il visualizzatore 3D che riempie la larghezza della sua colonna](/blog/illustrations/embed-3d-model/with-size.webp "Illustrazione della regola delle dimensioni, uno screenshot reale della stessa pagina: con la parte style, il visualizzatore riempie la sua colonna.")

### Pezzo 2: il tag, dove deve comparire il modello

```html Incollalo dove deve comparire il modello
<model-viewer
  src="/models/oak-frame.glb"
  poster="/models/oak-frame.webp"
  alt="Cornice in rovere vuota con sostegno"
  camera-controls
  ar
></model-viewer>
```

Ecco quel file nello stesso visualizzatore, qui nella pagina. Il nostro gira da solo e parte leggermente ruotato; con il tag qui sopra il modello parte di fronte e aspetta che qualcuno lo trascini.

![Modello 3D interattivo di una cornice in rovere vuota con un sostegno sul retro](/blog/models/oak-frame.glb "Creata con uno script di Blender, non con Easy Render: la cornice in rovere del codice qui sopra, nello stesso visualizzatore che stai per incollare.")

Cambia quattro cose e lascia il resto com’è:

1. **`src`:** l’indirizzo completo del tuo GLB, che inizia con `https://`. La forma breve qui sopra funziona solo se il file sta sullo stesso sito della pagina.
2. **`poster`:** l’indirizzo completo di un’immagine fissa del modello, che si vede mentre il GLB si carica. Non ce l’hai ancora? Per ora cancella la riga.
3. **`alt`:** che cos’è l’oggetto, per chi usa uno screen reader.
4. **`max-width`,** nel pezzo 1: la larghezza massima del visualizzatore nella tua pagina.

**Funziona se** vedi prima il poster, poi il modello, e il modello gira quando lo trascini. Sul telefono, fai scorrere il dito verso l’alto sul visualizzatore e controlla che la pagina si muova comunque.

Le altre due parole attivano una funzione ciascuna. `camera-controls` permette di girare e ingrandire il modello. `ar` aggiunge un pulsante che lo mostra nella stanza sui telefoni compatibili, secondo [la documentazione](https://modelviewer.dev/docs/). Per questa guida non abbiamo provato quel pulsante su telefoni reali.

La guida sulla [realtà aumentata per i mobili](/it/guide/realta-aumentata-mobili) elenca che cosa controllare su un iPhone e su un telefono Android.

## Dove carichi il file GLB?

Il posto più semplice è il tuo sito, sullo stesso dominio della pagina, perché così non ci sono permessi da impostare. Nel file manager del tuo hosting crea una cartella `models` accanto agli altri file del sito e caricaci il GLB. Il suo indirizzo sarà `https://www.example.com/models/oak-frame.glb`.

Dai al file un nome senza spazi né accenti, come `oak-frame.glb`, e ricorda che per molti server `Oak-Frame.glb` è un altro file.

Prima di usare un indirizzo, aprilo in una finestra privata. Il browser deve scaricare il file. Se mostra una pagina di anteprima con un pulsante per il download, è un link di condivisione e il visualizzatore non può usarlo.

Se il file sta su un altro dominio, quel server deve dichiarare che il tuo sito può leggerlo. Il permesso si chiama CORS, e sono i browser a farlo rispettare.

Questo comando lo verifica, con il tuo sito e il tuo file. Scrivi il sito esattamente come lo mostra il browser, con o senza `www`. Su Windows scrivi `curl.exe` al posto di `curl`.

```bash Esegui il comando in un terminale, con i tuoi due indirizzi
curl -sI -H "Origin: https://www.example.com" https://files.example.com/frame.glb
```

Cerca `200` nella prima riga, e una riga che inizia con `access-control-allow-origin` seguito da `*` o dal tuo sito. Se la seconda non c’è, manda questo messaggio a chi gestisce quel server:

> Potete aggiungere l’header `Access-Control-Allow-Origin: https://www.example.com` ai file .glb della cartella /models/? Il mio sito deve caricarli da un altro dominio.

Su Amazon S3 lo imposti tu, nella sezione CORS del bucket, e le [FAQ di model-viewer](https://modelviewer.dev/docs/faq.html) riportano il testo da incollare. Se sul server non puoi cambiare nulla, usa la pagina in iframe descritta più avanti, che tiene insieme la pagina e il file.

## Come fai a non rallentare la pagina?

Abbiamo misurato una pagina con un vaso in argilla invecchiata da 14.590 triangoli, in Chromium, da un server sul nostro computer. I tuoi numeri saranno diversi, ma le proporzioni sono utili: il visualizzatore pesa quasi quanto il modello.

| Che cosa scarica il browser          | Peso       | Quando                                             |
| ------------------------------------ | ---------- | -------------------------------------------------- |
| Script del visualizzatore, compresso | 289 kB     | All’apertura della pagina                          |
| Poster                               | 52 kB      | All’apertura della pagina                          |
| GLB                                  | 308 kB     | Quando il visitatore si avvicina al visualizzatore |
| **Totale**                           | **649 kB** |                                                    |

![L’ordine delle richieste: la pagina, lo script del visualizzatore e il poster vengono richiesti all’apertura della pagina, il GLB solo quando il visitatore scorre fin vicino al visualizzatore](diagram:embed-request-order "Diagramma: che cosa richiede il browser e quando. Chi non scorre mai fino al visualizzatore non scarica mai il modello.")

Con il visualizzatore molto in basso nella pagina, aprirla è costato 341 kB, e il GLB è stato richiesto solo quando ci siamo arrivati scorrendo. È il [comportamento predefinito](https://modelviewer.dev/docs/) del visualizzatore, quindi non devi aggiungere nulla. Se invece il visualizzatore sta in cima alla pagina, si carica tutto subito.

Evita `loading="eager"`, che scarica il modello appena si apre la pagina.

Tre abitudini mantengono la pagina leggera:

- **Ricava il poster dal visualizzatore stesso.** Apri la pagina di prova, fai uno screenshot del modello prima di girarlo e ritaglialo quadrato. Così coincide con la vista iniziale e nulla si sposta di colpo quando arriva il modello.
- **Alleggerisci prima un GLB pesante.** La guida su [come comprimere un GLB](/it/guide/comprimere-glb) spiega come farlo senza perdere i dettagli che le persone ingrandiscono.
- **Usa un solo visualizzatore per pagina prodotto.** Nelle pagine che elencano molti prodotti mostra le foto, e tieni il 3D per la scheda di ogni prodotto.

## Come aggiungi un modello 3D a WordPress, Wix, Squarespace o Webflow?

Non abbiamo provato queste cinque piattaforme con un account. Questa parte viene dalla documentazione di ogni azienda, letta il 24 dicembre 2026: controlla il tuo piano prima di pagare per passare a uno superiore.

| Piattaforma               | Che cosa fare                                         | Dove va il codice                                                                                                                                                                                                                                                                                           | Dove va il GLB                                                                                                                                                                                                                                                                                   |
| ------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| WordPress sul tuo hosting | Incolla i due pezzi                                   | Un [blocco HTML personalizzato](https://wordpress.org/documentation/article/custom-html/): clicca su **Modifica HTML** e incolla i due pezzi nel pannello HTML, non in quelli CSS o JavaScript. Al tuo utente serve il permesso `unfiltered_html`, altrimenti WordPress toglie script e iframe quando salvi | Il GLB non è nell’[elenco predefinito di WordPress](https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php). Caricalo con il file manager del tuo hosting, oppure abilitalo con un plugin                                                                                  |
| WordPress.com             | Incolla i due pezzi, con un piano a pagamento         | Un [blocco HTML personalizzato](https://wordpress.com/it/support/editor-wordpress/blocchi/blocco-html-personalizzato/). Il piano non basta: devono essere attive le funzionalità di hosting, cioè devi installare almeno un plugin                                                                          | Non è tra i [tipi di file accettati](https://wordpress.com/it/support/tipi-di-file-consentiti/). Un plugin può aggiungerne altri                                                                                                                                                                 |
| Wix                       | Incolla i due pezzi nell’iframe di Wix                | **Aggiungi elementi > Codice di incorporamento > Incorporamenti popolari > Incorpora HTML**, i due pezzi nello stesso riquadro. Wix [mostra il tuo codice in un iframe](https://support.wix.com/it/article/editor-wix-incorporare-un-sito-o-un-widget), solo con indirizzi https                            | Il Gestore media accetta [file .glb fino a 25 MB](https://support.wix.com/it/article/wix-media-tipologia-e-dimensioni-dei-file-supportati). L’indirizzo lo ottieni con [**Altre azioni > Copia URL**](https://support.wix.com/it/article/wix-media-recuperare-lurl-di-un-file-nel-gestore-media) |
| Squarespace               | Incolla i due pezzi, con Core, Plus o Advanced        | Un [blocco codice](https://support.squarespace.com/hc/it/articles/206543167) con **Modalità** impostata su HTML. Se hai effettuato l’accesso e non lo vedi, clicca su **Anteprima in modalità sicura**                                                                                                      | [La maggior parte dei tipi di file, fino a 20 MB](https://support.squarespace.com/hc/it/articles/205813928). La pagina non nomina il GLB                                                                                                                                                         |
| Webflow                   | Incolla i due pezzi e ospita il GLB da un’altra parte | Un [elemento Code Embed](https://webflow.com/updates/increased-custom-code-character-limit). [Il piano gratuito non include il codice personalizzato](https://webflow.com/pricing)                                                                                                                          | Il GLB non è tra [i file che accetta](https://developers.webflow.com/data/docs/working-with-assets), quindi l’altro server deve concedere il permesso CORS                                                                                                                                       |

Per Wix e Squarespace, le pagine che abbiamo letto non dicono se l’indirizzo di un file caricato si può usare da altri domini. Fai la verifica con `curl` prima di costruirci intorno la pagina.

Su WordPress un plugin come [3D Viewer](https://wordpress.org/plugins/3d-viewer/) può sostituire i due pezzi, ma non abbiamo provato nemmeno questo.

Su tutte e cinque procedi in quest’ordine: una pagina in bozza, poi una pagina pubblicata a cui non porta nessun link, poi una finestra privata, infine il telefono.

### Quando conviene usare una pagina in iframe?

Un iframe è una finestra dentro la tua pagina che mostra un’altra pagina. Usalo quando il tuo website builder accetta un iframe o un indirizzo web ma non uno script, oppure quando il server del tuo GLB non concede il permesso CORS.

Carica `test.html` e `model.glb` nella stessa cartella, su un qualsiasi hosting con https. Ora la pagina e il file sono sullo stesso dominio e non serve nessun permesso. Poi incolla questo codice nel tuo website builder, con il tuo indirizzo:

```html Incollalo nel tuo website builder, con l’indirizzo della tua pagina
<iframe
  src="https://files.example.com/frame/test.html"
  title="Cornice in rovere in 3D"
  allow="xr-spatial-tracking; fullscreen"
  style="width: 100%; max-width: 640px; aspect-ratio: 1 / 1; border: 0"
></iframe>
```

Ci sono due condizioni. L’hosting deve permettere ad altri siti di mostrare le sue pagine in un iframe, altrimenti vedi un riquadro vuoto. Se aggiungi `ar` a quella pagina, la riga `allow` conta: secondo la documentazione, per l’AR dentro il browser servono [quel permesso e https](https://modelviewer.dev/examples/augmentedreality/index.html).

Se non hai un hosting e non vuoi occupartene, un visualizzatore ospitato ti dà un iframe già pronto, con le regole e il marchio di quel servizio. Il nostro confronto tra [Sketchfab e le sue alternative](/it/guide/alternative-a-sketchfab) ti aiuta a sceglierne uno.

## Perché il modello 3D non si vede?

Parti da quello che vede il visitatore, poi leggi la console del browser, dove finiscono i messaggi di errore.

- **Chrome o Edge:** clicca sulla pagina con il tasto destro, scegli **Ispeziona** e apri la scheda **Console**.
- **Safari:** attiva le funzionalità per sviluppatori web in **Impostazioni > Avanzate**, poi scegli **Sviluppo > Mostra Console JavaScript**.
- **Firefox:** premi Ctrl+Maiusc+K, o Cmd+Opzione+K su Mac.

Ricarica la pagina con la console aperta. Abbiamo rotto apposta una pagina di prova in Chromium 158 e nel motore di Safari 17.6, un problema alla volta, e questi sono i messaggi, in inglese come li scrive il browser. Non abbiamo provato Firefox, che potrebbe usare parole diverse.

### Vedi un’immagine fissa che non gira mai

Il poster si è caricato e il GLB no. È il caso che sfugge più facilmente, perché la pagina sembra finita.

| Messaggio in Chromium    | Messaggio in Safari      | Che cosa è successo                             | Rimedio                                                                 |
| ------------------------ | ------------------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |
| `blocked by CORS policy` | `Load failed`            | Il GLB è su un altro dominio, senza permesso    | Aggiungi l’header, o sposta il file sul tuo dominio                     |
| `responded with 404`     | `responded with 404`     | A quell’indirizzo non c’è nessun file           | Apri da solo l’indirizzo in `src`. Controlla la cartella e le maiuscole |
| `Unexpected token '<'`   | `Unrecognized token '<'` | L’indirizzo porta a una pagina web, non al file | Sostituisci il link di condivisione con l’indirizzo diretto del GLB     |

Se non c’è nessun errore, è probabile che il modello si sia caricato e che al tag manchi solo `camera-controls`, che permette di trascinarlo.

### Non vedi nulla

Di solito lo script non è partito, quindi mancano sia il visualizzatore sia il poster. Se il tuo tag non ha un poster, anche i problemi della tabella qui sopra lasciano uno spazio vuoto.

| Messaggio in Chromium                         | Messaggio in Safari           | Che cosa è successo                               | Rimedio                                                                       |
| --------------------------------------------- | ----------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------- |
| `Unexpected token 'export'`                   | `Unexpected keyword 'export'` | Manca `type="module"`                             | Copia di nuovo il pezzo 1, per intero                                         |
| `Expected a JavaScript-or-Wasm module script` | Non registrato                | Il tuo server invia lo script come testo semplice | Usa l’indirizzo di Google del pezzo 1, o invia il file come `text/javascript` |
| Un errore che nomina `file`                   | `Load failed`                 | Hai aperto la pagina con un doppio clic           | Usa il server locale della prova più sopra                                    |

Se non c’è nessun messaggio, clicca sulla pagina con il tasto destro, scegli **Visualizza sorgente pagina** (**Mostra sorgente pagina** in Safari) e cerca `model-viewer`. Se non c’è, il tuo sito ha tolto il codice.

### Il visualizzatore è minuscolo

Manca la parte `style` del pezzo 1, o il tuo sito l’ha tolta. Metti le dimensioni nel tag stesso: `style="width: 100%; height: auto; aspect-ratio: 1 / 1"`.

### Il codice è sparito quando hai salvato

Il tuo utente o il tuo piano non ammette gli script.

- **WordPress:** chiedi a un amministratore di salvare il blocco.
- **WordPress.com:** controlla che siano attive le funzionalità di hosting, non solo il piano a pagamento.
- **Altrove:** se gli iframe restano e gli script no, usa la pagina in iframe.

### Vedi il modello vecchio

Il browser ha conservato una copia del vecchio file con lo stesso nome. Carica quello nuovo come `oak-frame-v2.glb` e cambia `src`. Si fa prima a rinominarlo che a chiedere a ogni visitatore di svuotare la cache.

### Tu lo vedi, i visitatori no

Il file o la pagina richiedono il tuo accesso, oppure un indirizzo inizia con `http://` invece che con `https://`. Apri la pagina e l’indirizzo del GLB in una finestra privata.

Una causa da escludere è il tipo di file che il server dichiara per il GLB. Quello ufficiale è [model/gltf-binary](https://www.iana.org/assignments/media-types/model/gltf-binary), ma nella nostra prova il modello si è caricato in entrambi i motori anche quando il server inviava quello sbagliato. Guarda prima i messaggi qui sopra.

### Come te ne accorgi prima di un cliente?

Quando un GLB non si carica, il poster resta al suo posto, e così nessuno te lo segnala. Questo script aggiunge una riga di testo sotto ogni visualizzatore il cui modello non si carica. Si basa sull’[evento di errore](https://modelviewer.dev/docs/) del visualizzatore stesso.

```html Incollalo una volta, dopo l’ultimo modello della pagina
<script>
  document.querySelectorAll('model-viewer').forEach((viewer) => {
    viewer.addEventListener('error', (event) => {
      if (event.detail.type !== 'loadfailure') return;
      const note = document.createElement('p');
      note.textContent = 'La vista 3D non è disponibile in questo momento.';
      viewer.after(note);
    });
  });
</script>
```

Per verificare che funzioni, cambia una lettera in `src` su una pagina in bozza. La riga deve comparire sotto l’immagine.

## FAQ

### Come inserisco un visualizzatore di modelli 3D nel mio sito?

Carica il GLB su un indirizzo https pubblico, poi incolla una volta lo script di model-viewer e il suo tag dove deve comparire il modello. In `src` metti il tuo file e nella parte `style` la larghezza del visualizzatore. Prima di pubblicare, provalo su una pagina in bozza, in una finestra privata.

### Posso inserire un GLB senza scrivere codice?

Non devi scriverne, ma un po’ ne devi incollare. I due pezzi di questa guida sono pronti da copiare e cambi quattro valori. Se il tuo website builder non accetta nessun codice, usa un visualizzatore ospitato che ti dà un link, e manda le persone a quella pagina.

### Mi serve un file USDZ per iPhone?

Per mostrare il modello nella pagina no, basta un GLB. Per l’AR su iPhone, secondo la documentazione, il visualizzatore crea un USDZ dal tuo GLB quando si preme il pulsante, e con `ios-src` puoi fornirne uno tuo. La guida su [cos’è un file USDZ](/it/guide/file-usdz) spiega quando ne vale la pena.

### I visitatori possono cambiare le dimensioni del modello in AR?

Sì, di norma possono ingrandirlo o rimpicciolirlo con due dita, secondo la documentazione del visualizzatore. Per impedirlo e mantenere le dimensioni salvate nel file, aggiungi `ar-scale="fixed"` al tag. Prima controlla quelle dimensioni, perché un file salvato con le unità sbagliate avrà misure sbagliate anche nella stanza.

### Un modello 3D rallenta la pagina?

Aggiunge peso, ma quasi metà può aspettare se il visualizzatore sta più in basso. Nella nostra prova la pagina ha richiesto 341 kB per il visualizzatore e il poster, e il modello da 308 kB solo quando ci siamo avvicinati scorrendo. Comprimi il GLB e usa un solo visualizzatore per pagina.
