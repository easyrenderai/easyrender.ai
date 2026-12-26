---

group: "embed-3d-model"
topic: stores
title: "3D-Modell in deine Website einbinden"
description: "3D-Modell in deine Website einbinden: der Code zum Kopieren, was WordPress, Wix, Squarespace und Webflow zulassen und was hilft, wenn nichts erscheint."
date: 2027-01-07
updated: 2027-01-07
author: Jorge Rodríguez
authorType: person
keyword: "3d modell in website einbinden"
cta: "Noch keine GLB? Lade ein Produktfoto hoch und sieh dir die neun kostenlosen Ansichten an, bevor du etwas an deiner Seite änderst."
---

Um ein 3D-Modell in deine Website einzubinden, legst du die GLB-Datei unter einer öffentlichen https-Adresse ab und fügst zwei Codeteile ein: ein Skript, das einen Viewer lädt, und ein Tag, das auf deine Datei zeigt. Beide kopierst du von dieser Seite und änderst vier Angaben. Teste sie zuerst auf einer Entwurfsseite.

![Illustration eines leeren Bilderrahmens aus Eiche, der auf seinem Aufsteller steht, eine Hälfte aus Eiche, die andere aus grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/embed-3d-model/hero.webp "Illustration, kein Ergebnis von Easy Render: ein leerer Bilderrahmen aus Eiche, zur Hälfte fertiges Holz und zur Hälfte 3D-Netz.")

## Was brauchst du, bevor du anfängst?

Prüf drei Dinge, bevor du Code kopierst. Fehlt eines davon, kümmere dich zuerst darum.

- **Eine GLB-Datei, die sich öffnen lässt.** Zieh sie in den kostenlosen 3D-Viewer unter `easyrender.ai/3d-viewer` (die Seite ist auf Englisch und läuft im Browser), dreh das Modell und achte auf die Texturen und die Dateigröße. Was dort falsch aussieht, sieht auch auf deiner Seite falsch aus. [Was eine GLB-Datei ist](/de/ratgeber/glb-datei) erklärt das Format und seine typischen Fehler.
- **Eine Seite, die Skripte zulässt.** Auf deiner eigenen Website kannst du das HTML bearbeiten. Bei einem Website-Baukasten hängt es vom Tarif ab, und [die Tabelle weiter unten](#wie-bindest-du-ein-3d-modell-in-wordpress-wix-squarespace-oder-webflow-ein) zeigt dir, von welchem.
- **Einen Platz für die Datei.** Sie braucht eine öffentliche Adresse, die direkt zur Datei führt und nicht zu einer Freigabeseite.

Hast du nur ein Foto des Produkts, brauchst du zuerst das Modell. Easy Render baut aus einem Produktfoto eine GLB, und du siehst neun Ansichten davon, bevor du zahlst, mit einem kostenlosen Konto und ohne Kreditkarte. Was das Modell kostet, zeigen die [Easy-Render-Preise](/de/preise), und die anderen Wege vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

Verkaufst du über Shopify, folg stattdessen der Anleitung [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify), bei WooCommerce dem Ratgeber zum [3D-Produktviewer in WooCommerce](/de/ratgeber/woocommerce-3d-produktviewer).

## Wie testest du das Modell, bevor du deine Website anfasst?

Fang mit einer Seite an, auf der sonst nichts steht. Funktioniert das Modell hier und später auf deiner Website nicht, ist die Datei in Ordnung und die Website das Problem.

Leg einen neuen Ordner an und kopier deine GLB unter dem Namen `model.glb` hinein. Öffne dann einen einfachen Texteditor, füg den Code unten ein und speicher ihn im selben Ordner als `test.html`. In TextEdit auf dem Mac wählst du vorher **Format > In reinen Text umwandeln**.

```html Als test.html speichern, neben model.glb
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Test 3D-Modell</title>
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
    alt="Mein 3D-Modell"
    camera-controls
  ></model-viewer>
</body>
</html>
```

**Öffne die Datei nicht per Doppelklick.** Wir haben es in Chromium und in der Browser-Engine von Safari versucht, und es erschien kein Modell, weil Browser einer so geöffneten Seite nicht erlauben, das Modell zu laden. Die Seite muss von einem Webserver kommen, und diese Rolle kann dein eigener Rechner übernehmen.

1. Öffne auf dem Mac das Terminal oder unter Windows PowerShell. Tipp `cd` und ein Leerzeichen, zieh den Ordner ins Fenster und drück die Eingabetaste.
2. Führ die Zeile unten aus. Unter Windows tippst du `py` statt `python3`. Dafür brauchst du Python, ein kostenloses Programm, das dir dein Rechner eventuell zur Installation anbietet. Wir haben diese Schritte auf einem Mac ausgeführt, nicht unter Windows.
3. Öffne `http://localhost:8000/test.html` im Browser. Wenn du fertig bist, drück im Terminal Strg+C, auf dem Mac Ctrl+C.

```bash Im Ordner ausführen
python3 -m http.server
```

**Es hat geklappt, wenn** das Modell erscheint und sich beim Ziehen dreht. Möchtest du kein Terminal benutzen, überspring diese Testseite und füg die beiden Codeteile unten in eine Entwurfsseite deiner Website ein.

## Mit welchem HTML-Code kommt ein 3D-Modell auf deine Seite?

Als Viewer dient [model-viewer](https://modelviewer.dev/), eine kostenlose Komponente von Google, die GLB- und glTF-Dateien liest. Er braucht zwei Codeteile, und im zweiten steht die Adresse deiner Datei. [Stell die GLB also zuerst online](#wo-sollte-die-glb-datei-liegen).

Kümmert sich jemand anderes um deine Website, leite diese Seite und die Datei weiter.

### Teil 1: Skript und Größe, einmal pro Seite

```html Einmal pro Seite einfügen, über dem ersten Modell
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

Lass `type="module"` stehen, denn ohne diese Angabe startet der Viewer nicht. Lass auch die Versionsnummer stehen, damit eine neue Version deine Seite nie unbemerkt verändert. Betreibst du einen eigenen Server, ist es laut den Machern von model-viewer am sichersten, [das Skript selbst zu hosten](https://modelviewer.dev/docs/faq.html).

Der Style-Abschnitt legt die Größe fest. Lässt du ihn weg, schrumpft der Viewer auf 300 × 150 Pixel, wie im ersten Bild unten.

![Eine Produktseite, auf der der 3D-Viewer nur ein kleiner Kasten in der Ecke seiner Fläche ist](/blog/illustrations/embed-3d-model/no-size.webp "Illustration zur Größe, ein echter Screenshot unserer Testseite: Ohne den Style-Abschnitt ist der Viewer 300 × 150 Pixel groß.")
![Dieselbe Produktseite, der 3D-Viewer füllt jetzt die Breite seiner Spalte](/blog/illustrations/embed-3d-model/with-size.webp "Illustration zur Größe, ein echter Screenshot derselben Seite: Mit dem Style-Abschnitt füllt der Viewer seine Spalte.")

### Teil 2: das Tag für die Stelle, an der das Modell erscheint

```html Dort einfügen, wo das Modell erscheinen soll
<model-viewer
  src="/models/oak-frame.glb"
  poster="/models/oak-frame.webp"
  alt="Leerer Bilderrahmen aus Eiche mit Aufsteller"
  camera-controls
  ar
></model-viewer>
```

Hier siehst du diese Datei im selben Viewer, direkt auf dieser Seite. Unser Modell dreht sich von selbst und startet schräg. Mit dem Tag oben zeigt es sich zuerst von vorn und wartet, bis jemand daran zieht.

![Interaktives 3D-Modell eines leeren Bilderrahmens aus Eiche mit einem Aufsteller an der Rückseite](/blog/models/oak-frame.glb "Mit einem Blender-Skript erstellt, nicht mit Easy Render: der Eichenrahmen aus dem Code oben, im selben Viewer, den du gleich einfügst.")

Ändere vier Angaben und lass den Rest stehen:

1. **`src`:** die vollständige Adresse deiner GLB, beginnend mit `https://`. Die kurze Form oben funktioniert nur, wenn die Datei auf derselben Website liegt wie die Seite.
2. **`poster`:** die vollständige Adresse eines Standbilds vom Modell, das zu sehen ist, während die GLB lädt. Du hast noch kein Bild? Dann lösch die Zeile vorerst.
3. **`alt`:** was das Objekt ist, für alle, die einen Screenreader nutzen.
4. **`max-width`** in Teil 1: wie breit der Viewer auf deiner Seite höchstens werden soll.

**Es hat geklappt, wenn** du erst das Poster und dann das Modell siehst und es sich beim Ziehen dreht. Wisch auf dem Handy über dem Viewer nach oben und prüf, ob sich die Seite weiterhin scrollen lässt.

Die beiden übrigen Wörter schalten Funktionen ein. Mit `camera-controls` lässt sich das Modell drehen und zoomen. `ar` ergänzt laut [Dokumentation](https://modelviewer.dev/docs/) einen Button, der das Modell auf unterstützten Handys im Raum zeigt.

Diesen Button haben wir für diesen Ratgeber nicht auf echten Handys getestet. Was du auf iPhone und Android prüfen solltest, steht in [Augmented Reality für Möbel](/de/ratgeber/moebel-augmented-reality).

## Wo sollte die GLB-Datei liegen?

Am einfachsten auf deiner eigenen Website, unter derselben Domain wie die Seite, denn dann musst du keine Freigabe einrichten. Leg im Dateimanager deines Hostings neben den übrigen Dateien der Website einen Ordner namens `models` an und lade die GLB dort hoch. Ihre Adresse lautet dann `https://www.example.com/models/oak-frame.glb`.

Benenn die Datei ohne Leerzeichen und Umlaute, etwa `oak-frame.glb`, und denk daran, dass `Oak-Frame.glb` auf vielen Servern eine andere Datei ist.

Bevor du eine Adresse verwendest, öffne sie in einem privaten Fenster. Der Browser sollte die Datei herunterladen. Zeigt er eine Vorschauseite mit einem Download-Button, ist es ein Freigabelink, und damit kann der Viewer nichts anfangen.

Liegt die Datei auf einer anderen Domain, muss deren Server deiner Website das Lesen erlauben. Diese Erlaubnis heißt CORS, und die Browser bestehen darauf.

Mit dieser Zeile prüfst du das. Setz deine eigene Website und Datei ein, und zwar die Website genau so, wie der Browser sie anzeigt, mit oder ohne `www`. Unter Windows tippst du `curl.exe` statt `curl`.

```bash Im Terminal ausführen, mit deinen beiden Adressen
curl -sI -H "Origin: https://www.example.com" https://files.example.com/frame.glb
```

Achte auf `200` in der ersten Zeile und auf eine Zeile, die mit `access-control-allow-origin` beginnt, gefolgt von `*` oder deiner Website. Fehlt die zweite, schick diese Nachricht an den Betreiber des Servers:

> Bitte für die .glb-Dateien im Ordner /models/ den Header `Access-Control-Allow-Origin: https://www.example.com` ergänzen. Meine Website läuft auf einer anderen Domain und muss diese Dateien laden.

Bei Amazon S3 stellst du das selbst ein, im CORS-Abschnitt des Buckets. Den Text zum Einfügen findest du in der [FAQ von model-viewer](https://modelviewer.dev/docs/faq.html). Kannst du am Server gar nichts ändern, nimm die iframe-Seite weiter unten, denn dort liegen Seite und Datei zusammen.

## Wie bleibt die Seite schnell?

Wir haben eine Seite mit einer gealterten Tonvase aus 14.590 Dreiecken gemessen, in Chromium und von einem Server auf unserem eigenen Rechner. Deine Zahlen werden anders ausfallen, aber das Verhältnis ist aufschlussreich: Der Viewer wiegt fast so viel wie das Modell.

| Was der Browser herunterlädt | Größe      | Wann                                            |
| ---------------------------- | ---------- | ----------------------------------------------- |
| Viewer-Skript, komprimiert   | 289 kB     | Beim Öffnen der Seite                           |
| Poster                       | 52 kB      | Beim Öffnen der Seite                           |
| GLB                          | 308 kB     | Wenn der Besucher in die Nähe des Viewers kommt |
| **Gesamt**                   | **649 kB** |                                                 |

![Die Reihenfolge der Anfragen: Seite, Viewer-Skript und Poster werden beim Öffnen der Seite angefragt, die GLB erst, wenn der Besucher in die Nähe des Viewers scrollt](diagram:embed-request-order "Diagramm: was der Browser anfragt und wann. Wer nie bis zum Viewer scrollt, lädt das Modell auch nie herunter.")

Lag der Viewer weit unten auf der Seite, wurden beim Öffnen 341 kB geladen, und die GLB wurde erst angefragt, als wir dorthin scrollten. So [arbeitet der Viewer von Haus aus](https://modelviewer.dev/docs/), du musst also nichts ergänzen. Steht der Viewer ganz oben auf der Seite, lädt alles sofort.

Verzichte auf `loading="eager"`, denn damit wird das Modell sofort heruntergeladen.

Drei Gewohnheiten halten die Seite schnell:

- **Mach das Poster aus dem Viewer selbst.** Öffne deine Testseite, mach einen Screenshot vom Modell, bevor du es drehst, und schneid ihn quadratisch zu. So passt er zur ersten Ansicht, und nichts springt, wenn das Modell das Poster ablöst.
- **Verkleinere eine schwere GLB vorher.** [GLB komprimieren](/de/ratgeber/glb-komprimieren) zeigt, wie das geht, ohne die Details zu verlieren, an die deine Kundschaft heranzoomt.
- **Setz einen Viewer pro Produktseite ein.** Zeig auf einer Seite mit vielen Produkten Fotos und heb dir das 3D-Modell für die jeweilige Produktseite auf.

## Wie bindest du ein 3D-Modell in WordPress, Wix, Squarespace oder Webflow ein?

Diese fünf haben wir nicht mit einem eigenen Konto ausprobiert. Der Abschnitt stützt sich auf die Dokumentation der Anbieter, gelesen am 24. Dezember 2026. Prüf also deinen Tarif, bevor du für ein Upgrade zahlst.

| Plattform                     | Was du tust                                            | Wohin der Code kommt                                                                                                                                                                                                                                                                                                                        | Wohin die GLB kommt                                                                                                                                                                                                                                                                                                       |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WordPress auf eigenem Hosting | Beide Teile einfügen                                   | In einen Block [Individuelles HTML](https://wordpress.org/documentation/article/custom-html/): Klick auf **HTML bearbeiten** und füg beide Teile in das Feld für HTML ein, nicht in die für CSS oder JavaScript. Dein Benutzerkonto braucht die Berechtigung `unfiltered_html`, sonst entfernt WordPress beim Speichern Skripte und iframes | GLB steht nicht auf der [Standardliste von WordPress](https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php). Lade die Datei über den Dateimanager deines Hostings hoch oder lass das Format mit einem Plugin zu                                                                                   |
| WordPress.com                 | Beide Teile einfügen, in einem kostenpflichtigen Tarif | In einen Block [Individuelles HTML](https://wordpress.com/de/support/wordpress-editor/bloecke/individueller-html-block/). Der Tarif allein reicht nicht: Die Hosting-Funktionen müssen aktiv sein, und dafür installierst du mindestens ein Plugin                                                                                          | Steht nicht unter den [akzeptierten Dateitypen](https://wordpress.com/de/support/akzeptierte-dateitypen/). Ein Plugin kann weitere Typen ergänzen                                                                                                                                                                         |
| Wix                           | Beide Teile in das iframe von Wix einfügen             | **Hinzufügen > Code einbetten > Beliebte Einbettungen > HTML einbetten**, beide Teile in dasselbe Feld. Wix [zeigt deinen Code in einem iframe](https://support.wix.com/de/article/wix-editor-eine-website-oder-ein-widget-einbetten), nur mit https-Adressen                                                                               | Die Medienverwaltung nimmt [.glb-Dateien bis 25 MB](https://support.wix.com/de/article/wix-media-unterstutzte-dateiformate-und-dateigro%C3%9Fen) an. Die Adresse bekommst du über [**Weitere Aktionen > URL kopieren**](https://support.wix.com/de/article/wix-media-die-url-einer-datei-in-der-medienverwaltung-abrufen) |
| Squarespace                   | Beide Teile einfügen, mit Core, Plus oder Advanced     | In einen [Code-Block](https://support.squarespace.com/hc/de/articles/206543167), **Modus** auf HTML. Siehst du ihn angemeldet nicht, klick auf **Vorschau im abgesicherten Modus**                                                                                                                                                          | [Die meisten Dateitypen, bis 20 MB](https://support.squarespace.com/hc/de/articles/205813928). GLB nennt die Seite nicht                                                                                                                                                                                                  |
| Webflow                       | Beide Teile einfügen und die GLB woanders hosten       | In ein Element [Code Embed](https://webflow.com/updates/increased-custom-code-character-limit). [Der kostenlose Tarif enthält keinen eigenen Code](https://webflow.com/pricing)                                                                                                                                                             | GLB gehört nicht zu [den Dateien, die Webflow annimmt](https://developers.webflow.com/data/docs/working-with-assets), der andere Server braucht also CORS                                                                                                                                                                 |

Bei Wix und Squarespace steht auf den Seiten, die wir gelesen haben, nicht, ob die Adresse einer hochgeladenen Datei andere Domains zulässt. Prüf sie mit der `curl`-Zeile, bevor du die Seite darauf aufbaust.

In WordPress kann ein Plugin wie [3D Viewer](https://de.wordpress.org/plugins/3d-viewer/) beide Teile ersetzen. Auch das haben wir nicht getestet.

Geh bei allen fünf in dieser Reihenfolge vor: erst eine Entwurfsseite, dann eine veröffentlichte Seite, auf die kein Link zeigt, dann ein privates Fenster, dann dein Handy.

### Wann nimmst du stattdessen eine iframe-Seite?

Ein iframe ist ein Fenster in deiner Seite, das eine andere Seite zeigt. Nimm es, wenn dein Baukasten ein iframe oder eine Webadresse annimmt, aber kein Skript, oder wenn der Server mit deiner GLB die CORS-Freigabe nicht erteilt.

Lade `test.html` und `model.glb` in denselben Ordner eines beliebigen Webhostings mit https. Seite und Datei liegen jetzt auf derselben Domain, eine Freigabe ist also nicht nötig. Füg dann das hier in deinen Baukasten ein, mit deiner eigenen Adresse:

```html In den Baukasten einfügen, mit der Adresse deiner Seite
<iframe
  src="https://files.example.com/frame/test.html"
  title="Bilderrahmen aus Eiche in 3D"
  allow="xr-spatial-tracking; fullscreen"
  style="width: 100%; max-width: 640px; aspect-ratio: 1 / 1; border: 0"
></iframe>
```

Dabei gelten zwei Bedingungen. Das Hosting muss anderen Websites erlauben, seine Seiten in einem Rahmen zu zeigen, sonst siehst du nur einen leeren Kasten. Ergänzt du auf dieser Seite `ar`, wird die Zeile mit `allow` wichtig: AR im Browser braucht laut Dokumentation [diese Berechtigung und https](https://modelviewer.dev/examples/augmentedreality/index.html).

Hast du kein Hosting und willst dich auch um keines kümmern, bekommst du bei einem gehosteten Viewer ein fertiges iframe, mit den Regeln und dem Branding dieses Dienstes. Bei der Auswahl hilft unser Vergleich der [Sketchfab-Alternativen](/de/ratgeber/sketchfab-alternativen).

## Warum wird das 3D-Modell nicht angezeigt?

Geh von dem aus, was Besucher sehen, und sieh dann in der Konsole des Browsers nach, denn dort landen die Fehlermeldungen.

- **Chrome oder Edge:** Klick mit der rechten Maustaste auf die Seite, wähl **Untersuchen** und öffne den Tab **Konsole**, der in Chrome je nach Spracheinstellung **Console** heißt.
- **Safari:** Schalte unter **Einstellungen > Erweitert** die Funktionen für Web-Entwickler ein und wähl dann **Entwickler > JavaScript-Konsole einblenden**.
- **Firefox:** Drück Strg+Umschalt+K, auf dem Mac Cmd+Option+K.

Lade die Seite bei geöffneter Konsole neu. Wir haben eine Testseite absichtlich kaputt gemacht, einen Fehler nach dem anderen, in Chromium 158 und in der Browser-Engine von Safari 17.6. Das sind die Meldungen; Firefox haben wir nicht getestet, dort kann der Wortlaut abweichen.

### Du siehst ein Standbild, das sich nie dreht

Das Poster wurde geladen, die GLB nicht. Dieser Fehler wird leicht übersehen, weil die Seite fertig aussieht.

| Meldung in Chromium      | Meldung in Safari        | Was passiert ist                                     | Lösung                                                                              |
| ------------------------ | ------------------------ | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `blocked by CORS policy` | `Load failed`            | Die GLB liegt ohne Freigabe auf einer anderen Domain | Den Header ergänzen oder die Datei auf deine eigene Domain legen                    |
| `responded with 404`     | `responded with 404`     | Unter dieser Adresse liegt keine Datei               | Die Adresse aus `src` einzeln öffnen, Ordner sowie Groß- und Kleinschreibung prüfen |
| `Unexpected token '<'`   | `Unrecognized token '<'` | Die Adresse liefert eine Webseite statt der Datei    | Den Freigabelink durch die direkte Adresse der GLB ersetzen                         |

Erscheint kein Fehler, wurde das Modell wahrscheinlich geladen, und im Tag fehlt nur `camera-controls`. Erst damit lässt es sich mit der Maus oder dem Finger drehen.

### Du siehst gar nichts

Meist ist das Skript nicht gestartet, es gibt also weder Viewer noch Poster. Hat dein Tag kein Poster, hinterlassen auch die Fehler aus der Tabelle oben eine leere Fläche.

| Meldung in Chromium                           | Meldung in Safari             | Was passiert ist                               | Lösung                                                                               |
| --------------------------------------------- | ----------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| `Unexpected token 'export'`                   | `Unexpected keyword 'export'` | `type="module"` fehlt                          | Teil 1 noch einmal vollständig kopieren                                              |
| `Expected a JavaScript-or-Wasm module script` | Nicht erfasst                 | Dein Server schickt das Skript als reinen Text | Die Google-Adresse aus Teil 1 nehmen oder die Datei als `text/javascript` ausliefern |
| Ein Fehler, in dem `file` vorkommt            | `Load failed`                 | Du hast die Seite per Doppelklick geöffnet     | Den lokalen Server aus dem Test oben nehmen                                          |

Gibt es keine Meldung, klick mit der rechten Maustaste auf die Seite, wähl **Seitenquelltext anzeigen** (in Safari **Seitenquelltext einblenden**) und such nach `model-viewer`. Steht es nicht da, hat deine Website den Code entfernt.

### Du siehst einen winzigen Viewer

Der Style-Abschnitt aus Teil 1 fehlt, oder deine Website hat ihn entfernt. Schreib die Größe direkt in das Tag: `style="width: 100%; height: auto; aspect-ratio: 1 / 1"`.

### Der Code ist beim Speichern verschwunden

Dein Benutzerkonto oder dein Tarif lässt keine Skripte zu.

- **WordPress:** Bitte einen Administrator, den Block zu speichern.
- **WordPress.com:** Prüf, ob die Hosting-Funktionen aktiv sind, nicht nur der kostenpflichtige Tarif.
- **Anderswo:** Bleiben iframes erhalten und Skripte nicht, nimm die iframe-Seite.

### Du siehst das alte Modell

Der Browser hat unter demselben Namen eine Kopie der alten Datei behalten. Lade die neue als `oak-frame-v2.glb` hoch und ändere `src`. Umbenennen geht schneller, als alle Besucher zu bitten, ihren Cache zu leeren.

### Bei dir klappt es, bei Besuchern nicht

Die Datei oder die Seite ist nur mit deinem Login erreichbar, oder eine Adresse beginnt mit `http://` statt mit `https://`. Öffne die Seite und die Adresse der GLB in einem privaten Fenster.

Eines kannst du ausschließen: den Dateityp, den dein Server für die GLB meldet. Offiziell ist es [model/gltf-binary](https://www.iana.org/assignments/media-types/model/gltf-binary), aber in unserem Test lud das Modell in beiden Browser-Engines auch dann, wenn der Server einen falschen meldete. Sieh dir zuerst die Meldungen oben an.

### Wie erfährst du davon, bevor es ein Kunde merkt?

Lädt eine GLB nicht, bleibt das Poster stehen, und deshalb meldet es niemand. Dieses Skript setzt eine Textzeile unter jeden Viewer, dessen Modell nicht lädt. Es nutzt dafür das [Fehlerereignis](https://modelviewer.dev/docs/) des Viewers.

```html Einmal einfügen, nach dem letzten Modell der Seite
<script>
  document.querySelectorAll('model-viewer').forEach((viewer) => {
    viewer.addEventListener('error', (event) => {
      if (event.detail.type !== 'loadfailure') return;
      const note = document.createElement('p');
      note.textContent = 'Die 3D-Ansicht ist gerade nicht verfügbar.';
      viewer.after(note);
    });
  });
</script>
```

Um das zu testen, änderst du auf einer Entwurfsseite einen Buchstaben in `src`. Unter dem Bild sollte die Zeile erscheinen.

## FAQ

### Wie binde ich einen 3D-Viewer in meine Website ein?

Leg die GLB unter einer öffentlichen https-Adresse ab, füg das Skript von model-viewer einmal ein und sein Tag dort, wo das Modell erscheinen soll. Trag in `src` deine Datei ein und gib dem Viewer im Style-Abschnitt eine Breite. Teste alles auf einer Entwurfsseite in einem privaten Fenster, bevor du veröffentlichst.

### Kann ich eine GLB einbinden, ohne Code zu schreiben?

Schreiben musst du keinen, einfügen aber schon. Die beiden Teile aus diesem Ratgeber kannst du direkt kopieren, und du änderst nur vier Angaben. Nimmt dein Baukasten überhaupt keinen Code an, nutz einen gehosteten Viewer, der dir einen Link gibt, und schick deine Kundschaft auf die verlinkte Seite.

### Brauche ich für das iPhone eine USDZ-Datei?

Nicht, solange du das Modell nur auf der Seite zeigst, denn dafür reicht die GLB. Für AR am iPhone erzeugt der Viewer laut Dokumentation beim Antippen des Buttons eine USDZ aus deiner GLB, und mit `ios-src` gibst du eine eigene an. Wann sich das lohnt, erklärt [Was ist eine USDZ-Datei](/de/ratgeber/usdz-datei).

### Können Besucher die Größe des Modells in AR ändern?

Ja, laut Dokumentation des Viewers können sie es standardmäßig mit zwei Fingern vergrößern und verkleinern. Mit `ar-scale="fixed"` im Tag verhinderst du das, und es bleibt bei der Größe aus der Datei. Prüf diese Größe vorher, denn eine Datei mit falschen Einheiten erscheint auch im Raum in der falschen Größe.

### Macht ein 3D-Modell meine Seite langsamer?

Es macht sie schwerer, aber fast die Hälfte der Daten kann warten, wenn der Viewer weiter unten steht. In unserem Test brauchte die Seite 341 kB für Viewer und Poster, und das Modell mit 308 kB wurde erst angefragt, als wir in seine Nähe scrollten. Komprimier die GLB und setz einen Viewer pro Seite ein.
