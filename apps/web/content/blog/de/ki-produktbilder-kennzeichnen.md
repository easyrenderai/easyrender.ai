---

group: "label-ai-product-images"
topic: photography
title: "KI-Bilder im Shop: Wann gilt die Kennzeichnungspflicht?"
description: "Welche KI-Produktbilder seit August 2026 einen sichtbaren Hinweis brauchen, was Google, Amazon, Etsy und Meta verlangen und was in die Datei gehört."
date: 2027-02-09
updated: 2027-02-09
author: Jorge Rodríguez
authorType: person
keyword: "ki bilder kennzeichnungspflicht"
cta: "Fang mit einem echten Foto deines Produkts an und vergleich es mit der kostenlosen Vorschau von allen Seiten, mit kostenlosem Konto und ohne Kreditkarte."
---

KI-Produktbilder musst du in der EU nur in bestimmten Fällen kennzeichnen. Seit dem 2. August 2026 gilt die Pflicht für Deepfakes, also KI-Bilder, die etwas ähneln, das es wirklich gibt, und fälschlich echt wirken; im Zweifel setzt du einen sichtbaren Hinweis auf das Bild oder direkt daneben. Google Merchant Center verlangt bei KI-Bildern außerdem einen Metadatenwert in der Datei.

![Kofferanhänger ohne Aufschrift, halb aus hellbraunem Leder mit Messingschnalle, halb aus grauem Ton unter weißem Drahtgitter](/blog/illustrations/label-ai-product-images/hero.webp "Illustration, kein Ergebnis von Easy Render: ein leerer Kofferanhänger, halb fertig in Leder und halb als 3D-Netz.")

Das ist keine Rechtsberatung. Hier steht, was wir im Dezember 2026 auf den offiziellen Seiten gelesen haben, dazu unser eigener Test: was beim Export mit dem Metadatenwert passiert. [Was das Gesetz verlangt](#gibt-es-eine-kennzeichnungspflicht-fur-ki-produktbilder), steht weiter unten.

Such dir hier deinen Fall heraus. Der Wert gehört in die Datei, den Hinweis lesen deine Kunden auf der Seite.

| So ist das Bild entstanden                                          | Wert in der Datei                                                                                                               | Sichtbarer Hinweis?                                                                                                   |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Foto, von Hand zugeschnitten oder retuschiert, ohne generative KI   | Nicht nötig. `humanEdits` beschreibt es                                                                                         | Nein                                                                                                                  |
| Foto, per Software geschärft oder entrauscht                        | Nicht nötig. `algorithmicallyEnhanced` beschreibt es                                                                            | Nein                                                                                                                  |
| Echtes Produkt, generierter Hintergrund                             | `compositeSynthetic`. Für Google Shopping gilt [die Anmerkung unten](#was-verlangen-google-amazon-etsy-und-meta-bei-ki-bildern) | Freiwillig, solange nichts über das Produkt täuscht                                                                   |
| Echtes Foto, in dem KI einen Bereich gefüllt oder erweitert hat     | `compositeWithTrainedAlgorithmicMedia`                                                                                          | Freiwillig, wenn es nur die Umgebung betrifft. Vorsichtshalber ja, wenn KI einen Teil des Produkts neu gezeichnet hat |
| Neue Ansicht des Produkts, von KI nach einem echten Foto gezeichnet | `trainedAlgorithmicMedia`                                                                                                       | Vorsichtshalber ja                                                                                                    |
| Ganzes Bild aus einem Text-Prompt                                   | `trainedAlgorithmicMedia`                                                                                                       | Vorsichtshalber ja                                                                                                    |
| Realistische KI-Person neben dem Produkt                            | `compositeSynthetic`, wenn das Produkt aus deinem Foto stammt; `trainedAlgorithmicMedia`, wenn KI alles gezeichnet hat          | Ja. Amazon verlangt zusätzlich ein eigenes Schlüsselwort                                                              |
| Jedes KI-Bild, auf dem das Produkt anders oder besser aussieht      | Keiner: nicht veröffentlichen                                                                                                   | Ein Hinweis behebt das nicht                                                                                          |

![Entscheidungsweg: Hat generative KI das Produkt verändert oder nur die Umgebung, und was kommt in die Datei und auf die Seite](diagram:ai-label-decision "Diagramm: Was KI am Bild verändert hat, entscheidet über den Wert in der Datei und den Hinweis auf der Seite.")

## Welche Metadaten gehören in KI-Produktbilder?

Ein einziges Feld: **Digital Source Type**. Es sagt, wie ein Bild entstanden ist, und gehört zum IPTC-Standard, mit dem Nachrichtenagenturen ihre Fotos beschreiben. IPTC veröffentlicht dafür [eine feste Liste von Werten](https://cv.iptc.org/newscodes/digitalsourcetype/): Du wählst einen davon aus und formulierst nichts selbst.

In der Datei steht der Wert als vollständige Adresse: `http://cv.iptc.org/newscodes/digitalsourcetype/` und dahinter der Code. Ein von Hand eingetipptes „KI-generiert“ steht nicht auf der Liste. Manche Programme zeigen den Namen statt des Codes, deshalb findest du hier beides.

| Code                                   | Name bei IPTC                              | Wofür                                                              |
| -------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------ |
| `trainedAlgorithmicMedia`              | Created using Generative AI                | Das KI-Modell hat das ganze Bild gezeichnet                        |
| `compositeSynthetic`                   | Composite including generative AI elements | Mehrere Elemente zusammengesetzt, mindestens eines davon generiert |
| `compositeWithTrainedAlgorithmicMedia` | Edited using Generative AI                 | Ein Foto, geändert mit einem Werkzeug wie Generative Fill          |
| `algorithmicallyEnhanced`              | Algorithmically-altered media              | Schärfen oder Entrauschen; der Inhalt bleibt gleich                |
| `humanEdits`                           | Human-edited media                         | Retusche mit Werkzeugen, die nichts generieren                     |

Zwei Fälle sind besonders oft unklar.

**Ein echtes Foto mit generiertem Hintergrund.** Hier können zwei Werte passen: IPTC nennt ein Foto, das mit einem generativen Werkzeug ergänzt wurde, als Beispiel für `compositeWithTrainedAlgorithmicMedia`. Eine Mischung mit mindestens einem generierten Element läuft dort unter `compositeSynthetic`. Für einen Shop würden wir den zweiten nehmen, weil er die Mischung beschreibt und auf beiden Google-Seiten weiter unten vorkommt.

**Eine neue Ansicht, nach einem echten Foto gezeichnet.** Du lädst eine Lampe von vorn hoch und bekommst ihre Rückseite. Wir nehmen `trainedAlgorithmicMedia`: Dein Foto war die Vorlage, aber jedes Pixel hat das KI-Modell gezeichnet. So lesen wir die Definition; im [Leitfaden von IPTC](https://iptc.org/std/photometadata/documentation/userguide/) kommt dieses Beispiel nicht vor.

## Gibt es eine Kennzeichnungspflicht für KI-Produktbilder?

In der Europäischen Union ja, aber nur für einen Teil davon. [Artikel 50 der KI-Verordnung](https://publications.europa.eu/resource/celex/02024R1689-20260727), oft AI Act genannt, gilt seit dem 2. August 2026 und verteilt die Aufgaben auf zwei Rollen.

| Wer                                                     | Was zu tun ist                                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Der Anbieter: das Unternehmen, das das KI-Tool anbietet | Die Ergebnisse so markieren, dass Software sie erkennen kann                    |
| Der Betreiber: wer das Tool beruflich nutzt             | Offenlegen, dass ein Bild künstlich ist, wenn es sich um einen Deepfake handelt |

**Betreiber bist wahrscheinlich du.** Gemeint ist nicht, wer den Shop betreibt, sondern wer KI in eigener Verantwortung einsetzt und nicht nur privat. Macht eine Agentur deine Anzeige und entscheidest du nicht mit, ob und wie sie KI einsetzt, bist du laut Kommission kein Betreiber (Beispiel unter Randnummer 14 ihrer Leitlinien).

**Auch ein Shop außerhalb der EU kann betroffen sein.** Das gilt, wenn er damit rechnet, dass seine KI-Bilder in der Union zu sehen sind. Als Beispiel nennen die Leitlinien einen Deepfake, der ins frei zugängliche Internet gestellt wird; Kanäle, die du weder vorhersehen noch kontrollieren kannst, zählen nicht (Randnummer 13).

Die Geldbußen reichen bis 15 Millionen Euro oder 3 % des weltweiten Jahresumsatzes (Artikel 99). Für kleine und mittlere Unternehmen gilt der niedrigere der beiden Beträge als Obergrenze.

### Wann ist ein Produktfoto ein „Deepfake“?

Die Definition im Gesetz schließt Gegenstände ein: KI-Inhalte, die etwas ähneln, das es wirklich gibt, und fälschlicherweise als echt oder wahrheitsgemäß erscheinen würden. Der Kommission reicht schon etwas, das es durchaus geben könnte. Auch bei einem Produkt, das niemand hergestellt hat, bist du also nicht automatisch auf der sicheren Seite (Randnummer 113).

Die [Leitlinien der Kommission](https://digital-strategy.ec.europa.eu/de/policies/guidelines-ai-transparency-obligations) zählen Konsumgüter zu diesen Gegenständen und bringen Beispiele aus der Werbung. Die Tabelle folgt [ihrem vollständigen Text](https://publications.europa.eu/resource/oj/C_202606005).

| Bild                                                                                    | Was die Leitlinien sagen                                                                                                                                    | Wo                                            |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| KI-Bild, auf dem das Produkt anders, attraktiver oder hochwertiger aussieht             | Ein Deepfake, wenn es über das Produkt irreführen kann                                                                                                      | Beispiele nach Randnummer 116                 |
| Echtes Produkt, etwa ein Auto, vor KI-Hintergrund                                       | Kein Deepfake, solange die Werbung nicht über das Produkt oder seine Verwendung irreführt                                                                   | Beispiele nach Randnummer 116                 |
| Farbkorrektur, aus optischen Gründen erweiterter oder ersetzter Hintergrund, Skalierung | Dürfte sich nur geringfügig auswirken; es kommt auf den Einzelfall an                                                                                       | Randnummer 116                                |
| Realistisches KI-Bild, das das Produkt richtig zeigt                                    | Kein Beispiel dazu. Realismus macht einen Deepfake wahrscheinlicher, entscheidet aber nicht allein                                                          | Randnummer 114                                |
| Realistische KI-Person, die ein Produkt zeigt                                           | Zählt als Person, auch wenn sie erfunden ist. Ein Video mit einem synthetischen Influencer, der ein echtes Produkt testet, steht als Deepfake auf der Liste | Randnummer 113; Beispiele nach Randnummer 124 |

Eine neu gezeichnete Ansicht deines Produkts fällt in die vierte Zeile. Wir würden sie kennzeichnen, denn für einen Deepfake kommt es nicht darauf an, ob du jemanden täuschen willst (Randnummer 114).

Die Leitlinien sind nicht verbindlich: Das letzte Wort hat allein der Gerichtshof der Europäischen Union. Sie erinnern auch daran, dass irreführende Werbung verboten bleibt, ob mit oder ohne Hinweis (Randnummer 129). Das ist keine Rechtsberatung, lass einen Zweifelsfall also anwaltlich prüfen.

## Wo steht der KI-Hinweis auf der Produktseite?

Auf dem Bild oder direkt daneben, wo ihn niemand suchen muss. Die Metadaten ersetzen ihn nicht, weil deine Kunden sie nicht sehen (Randnummer 117). Ein Satz in den AGB oder hinter einem Menü gilt nicht als klar (Randnummer 142).

Kopier dir den Text, der passt:

```text Sichtbare Hinweise zum Kopieren
Ganz mit KI erstellt:            KI-generiertes Bild
Neue Ansicht nach echtem Foto:   KI-generierte Ansicht nach einem echten Foto dieses Produkts
Echtes Produkt, neue Szene:      Echtes Produkt, KI-generierter Hintergrund
Person mit KI erstellt:          Die Person auf diesem Bild ist KI-generiert
```

Die Formulierungen stammen von uns, eine amtliche Vorlage sind sie nicht. Schreib den Hinweis auch in den Alternativtext, damit Menschen mit Screenreader dieselbe Information bekommen.

![Produktseite auf dem Handy: Pfeffermühle aus Nussbaum, direkt darunter „Echtes Produkt, KI-generierter Hintergrund“](diagram:visible-label-example "Illustration eines Beispiel-Layouts: Bei einem echten Produkt vor generiertem Hintergrund reicht ein Hinweis unter dem Bild.")

**Ist der Hinweis freiwillig,** genügt ein Satz unter dem Bild.

**Könnte das Bild als Deepfake gelten,** setz den Hinweis auf das Bild oder lass ihn von der Seite darüber einblenden. So sieht es die Kommission auf der [Seite zu ihren kostenlosen Symbolen](https://digital-strategy.ec.europa.eu/de/policies/eu-icons-labelling-ai-generated-content) vor, und das Symbol soll auch beim Teilen oder Herunterladen sichtbar bleiben. Die Symbole sind freiwillig und beweisen für sich genommen nicht, dass du die Regeln einhältst.

**Google Shopping akzeptiert KI-Hinweise.** Werbetext auf Fotos lehnt es ab, aber [KI-Labels, die du selbst anbringst](https://support.google.com/merchants/answer/17231950?hl=de), verstoßen laut Google nicht gegen diese Regel. Halt sie von Ecken und Rändern fern, dort können sie abgeschnitten werden.

**Auch das Merchant Center hat eine Einstellung dafür.** Öffne in den Details deines Produkts **Bilder verwalten** und wähl im Menü des Bildes **KI-Label verwalten**. Google zeigt dann ein Label in Anzeigen, die sich an die EU und einige andere Regionen richten, etwa Kalifornien und New York.

**Bei Amazon ist es anders.** Der Leitfaden dort erlaubt keinen Text auf Produktbildern, Farbmuster ausgenommen. Nimm für Amazon ein echtes Foto statt eines Bildes, das den Hinweis bräuchte.

**Denk an das Vorschaubild.** Verlangt das Gesetz den Hinweis, muss er da sein, wenn jemand das Bild zum ersten Mal sieht (Randnummer 143), und im Shop kann das schon die Kategorieseite sein. Am einfachsten nimmst du ein echtes Foto als Hauptbild und zeigst die generierten weiter hinten in der Galerie.

## Was verlangen Google, Amazon, Etsy und Meta bei KI-Bildern?

Das sind die Regeln der einzelnen Plattformen. Sie gelten auch dann, wenn das Gesetz nichts von dir verlangt.

| Plattform                                                                                                         | Was sie verlangt                                                                                                                                                                                      | Art                                  |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| [Google Merchant Center](https://support.google.com/merchants/answer/14743464?hl=de)                              | Den Wert `TrainedAlgorithmicMedia` in jedem Bild, das mit generativer KI erstellt wurde. Den Wert, den dein Tool geschrieben hat, nicht entfernen                                                     | Pflicht                              |
| [Google Suche](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl=de) | Liest Digital Source Type und unterstützt vier KI-Werte                                                                                                                                               | Empfohlen                            |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881), US-Seite                            | Das Schlüsselwort `contains-synthetic-performer` im Feld `dc:subject`, wenn eine fotorealistische Person vollständig mit KI erstellt wurde                                                            | Pflicht in diesem Fall               |
| Amazon, US-Seite                                                                                                  | Jedes Bild zeigt das Produkt zutreffend. Das Hauptbild hat bis auf wenige Ausnahmen einen rein weißen Hintergrund                                                                                     | Pflicht                              |
| [Etsy](https://help.etsy.com/hc/de/articles/115015663347)                                                         | Mindestens ein unbearbeitetes Foto des tatsächlichen Artikels vor einem echten Hintergrund, auf jeder Artikelseite. Für manche Artikelarten gibt es Ausnahmen                                         | Pflicht                              |
| Etsy, dieselbe Seite                                                                                              | In der Beschreibung angeben, wenn du Fotos mit KI bearbeitet hast                                                                                                                                     | Empfohlen                            |
| [Meta](https://www.meta.com/de-de/help/artificial-intelligence/355108217670024/), Werbeanzeigen                   | Setzt selbst das Label „KI Info“ (englisch „AI info“) an Bilder, die mit KI erstellt oder stark bearbeitet wurden, auch bei generiertem Hintergrund. Größe ändern oder Farben korrigieren zählt nicht | Automatisch, nicht bei jeder Anzeige |

**Die beiden Google-Seiten decken sich nicht.** Die Google Suche unterstützt vier Werte. Merchant Center verlangt `TrainedAlgorithmicMedia` und nennt unter den Werten, die du nicht entfernen sollst, zusätzlich `CompositeSynthetic` und `AlgorithmicMedia`, das für Bilder aus einer mathematischen Formel gedacht ist. Was mit `compositeWithTrainedAlgorithmicMedia` passiert, steht dort nicht.

**Für den Feed im Merchant Center** hältst du dich genau an den Wortlaut, wenn KI das Bild gezeichnet hat: `trainedAlgorithmicMedia`.

Ob diese Regel auch für ein echtes Produkt vor generiertem Hintergrund gilt, sagt Google nicht. `compositeSynthetic` beschreibt das Bild und steht auf der Liste der Werte, die bleiben sollen, aber Google bestätigt nicht, dass das reicht. Würde dir ein abgelehntes Produkt wehtun, nimm in der Kopie für den Feed `trainedAlgorithmicMedia` oder frag den Support des Merchant Center.

Hat dein Tool schon einen Wert geschrieben, lass ihn stehen: Google bittet dich, diese Angaben nicht zu entfernen.

## Wie prüfst und schreibst du KI-Metadaten in einem Bild?

Prüf zuerst: Vielleicht hat dein Tool den Wert schon geschrieben.

### Ohne Code

**Zum Prüfen** öffnest du das kostenlose Lesetool von IPTC, [Get IPTC Photo Metadata](https://getpmd.iptc.org/getiptcpmd.html). Füg die Adresse eines Bildes ein oder wähl eins von deinem Computer und such in der Liste nach **Digital Source Type**. Von IPTC gibt es auch [eine Erweiterung für Chrome und Firefox](https://iptc.org/standards/photo-metadata/browser-extensions/), die ein Bild per Rechtsklick ausliest.

**Zum Schreiben** verweist IPTC auf ein Bedienfeld für Adobe-Programme, das [seinen Fotostandard abdeckt](https://iptc.org/standards/photo-metadata/custom-metadata-panel/), und empfiehlt, es in Bridge zu nutzen. Das sind die Schritte von IPTC, mit den englischen Menünamen:

1. Geh in der Creative-Cloud-App zu **Stock and Marketplace**, dann zu **Plugins**, und such nach „Custom Metadata“.
2. Öffne in Bridge **Window > Extensions > Custom Metadata** (Fenster, Erweiterungen) und wähl dein Bild aus.
3. Such **Digital Source Type** und wähl den Wert aus der Liste.

Schick die fertige Datei danach durch das Lesetool. Ist das Feld leer oder steht dort ein anderer Wert, lad sie noch nicht hoch.

Kein Adobe? Dann gib den nächsten Abschnitt an die Person weiter, die deine Bilder vorbereitet oder deinen Shop betreut.

### Mit einem Skript

Speichere das als `label.xmp` und tausch das letzte Wort der Adresse aus, wenn bei dir ein anderer Fall vorliegt:

```xml label.xmp
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic"/>
  </rdf:RDF>
</x:xmpmeta>
```

Für das Schlüsselwort von Amazon ersetzt du das schließende `/>` dieses Blocks durch diese Zeilen:

```xml Amazons Schlüsselwort für KI-Personen
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:subject><rdf:Bag><rdf:li>contains-synthetic-performer</rdf:li></rdf:Bag></dc:subject>
    </rdf:Description>
```

In ein fertiges WebP schreibt [webpmux](https://developers.google.com/speed/webp/docs/webpmux) von Google den Wert, ohne das Bild anzutasten. Die zweite Zeile liest ihn wieder aus:

```bash Ein WebP kennzeichnen und wieder auslesen
webpmux -set xmp label.xmp product.webp -o product-labelled.webp
webpmux -get xmp product-labelled.webp -o check.xmp
```

Bei einem JPEG schreibst du ihn im selben Speichervorgang, der die Größe ändert, hier mit Python und Pillow:

```python Ein JPEG verkleinern und kennzeichnen
from pathlib import Path
from PIL import Image, ImageOps

label = Path("label.xmp").read_bytes()
photo = ImageOps.exif_transpose(Image.open("product.jpg"))
photo.thumbnail((1600, 1600))
photo.save("product-labelled.jpg", quality=90, xmp=label,
           icc_profile=photo.info.get("icc_profile"))

print(Image.open("product-labelled.jpg").info["xmp"].decode())
```

Wir haben diese Blöcke mit einem Testbild ausprobiert, und der Wert ließ sich vollständig wieder auslesen. Sie ersetzen alle anderen XMP-Daten in der Datei, etwa einen Bildnachweis. Brauchst du den, trag ihn in `label.xmp` mit ein.

Manche Generatoren signieren die Datei zusätzlich mit Content Credentials (C2PA). Erneutes Speichern kann diese Signatur entfernen, und von Hand lässt sie sich nicht wieder eintragen. Google bittet dich, sie nicht zu entfernen, also heb das Original auf und nutz nach Möglichkeit den Export des Tools selbst.

## Warum verschwindet der KI-Wert beim Export?

Weil viele Tools beim Verkleinern oder Umwandeln die Metadaten verwerfen, wenn du nichts anderes einstellst. Wir haben einen schlichten Tisch gezeichnet, `trainedAlgorithmicMedia` in die Datei geschrieben und sie durch fünf gängige Tools geschickt. Mit den Standardeinstellungen ging der Wert bei vier davon verloren.

| Tool            | Standard | So bleibt er erhalten                                                                    |
| --------------- | -------- | ---------------------------------------------------------------------------------------- |
| sharp (Node)    | Verloren | `.keepMetadata()` ergänzen                                                               |
| Pillow (Python) | Verloren | Beim Speichern als JPEG oder WebP `xmp=` übergeben, wie oben                             |
| cwebp           | Verloren | `-metadata all` ergänzen, oder `-metadata xmp`, um die EXIF-Daten der Kamera wegzulassen |
| ffmpeg          | Verloren | Auch `-map_metadata 0` hat ihn nicht erhalten. Schreib den Wert danach                   |
| sips (macOS)    | Erhalten | Nichts zu tun                                                                            |

Das ist eine Voreinstellung, und sowohl [sharp](https://sharp.pixelplumbing.com/api-output/) als auch [cwebp](https://developers.google.com/speed/webp/docs/cwebp) dokumentieren sie. Mit dem Wert wurde jede Datei um weniger als 1 KB größer.

![Weg eines Bildes vom Generator zur Produktseite: Beim Export kann der Wert verloren gehen, also kommt er zuletzt](diagram:metadata-export-path "Diagramm: Verkleinern und Umwandeln können den Wert löschen. Schreib ihn deshalb zuletzt und lies ihn auf der veröffentlichten Seite noch einmal aus.")

In dieser Reihenfolge bleibt er erhalten:

1. Schließ die Bearbeitung ab.
2. Ändere die Größe und wandle das Format um.
3. Schreib den Wert, als letzten Eingriff in die Datei.
4. Lad sie hoch.
5. Kopier die Adresse des Bildes von der veröffentlichten Produktseite und füg sie in das Lesetool von IPTC ein.

Schritt 5 ist wichtig, weil dein Shop das Bild vielleicht noch einmal umwandelt. Bei WordPress hängt es vom Server ab: Laut Dokumentation [löscht die Bildbibliothek GD Profile immer](https://developer.wordpress.org/reference/hooks/image_strip_meta/), wenn sie die Größe ändert, während der Code für Imagick, die andere Bibliothek, [XMP schützt](https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/).

## Was solltest du bedenken, bevor du Produktbilder mit KI änderst?

Beantworte diese fünf Fragen, bevor du einen ganzen Katalog umstellst:

1. **Was ändert sich, die Umgebung oder das Produkt?** Ist es das Produkt, mach ein Foto. [Welche Bearbeitungen sicher sind](/de/ratgeber/ki-produktfotografie#welche-ki-bearbeitungen-sind-fur-ein-produktangebot-sicher), steht Punkt für Punkt im Ratgeber zur KI-Produktfotografie.
2. **Hast du ein echtes Foto** desselben Artikels in derselben Ausführung zum Vergleichen? Wenn nicht, [fang damit an](/de/ratgeber/produktfotografie-onlineshop).
3. **Wo wird das Bild veröffentlicht?** Für jede Plattform gibt es oben eine eigene Zeile.
4. **Behält dein Export den Wert?** Teste eine Datei, bevor du hundert machst, egal aus welchem Generator, auch aus unserem.
5. **Wer gibt das Bild frei, und wo wird das festgehalten?** Heb das Original und die veröffentlichte Fassung auf, dazu das Datum, den Wert und das Tool mit seinem Modell.

Soll aus demselben Foto auch ein 3D-Modell werden, lies vor der Aufnahme, [wie du ein 3D-Modell erstellst](/de/ratgeber/3d-modell-erstellen), denn der Blickwinkel zählt. Was die einzelnen Schritte kosten, steht auf der [Preisseite](/de/preise).

## Wie viel tägliche Qualitätskontrolle brauchen KI-Produktbilder?

Eine offizielle Zahl gibt es nicht. Es hängt davon ab, wie viele neue Bilder an dem Tag dazukommen, nicht davon, wie groß dein Katalog ist. Diese Routine schlagen wir vor:

- **Einzeln:** Hauptbilder, Farbvarianten und jedes Bild, auf dem KI das Produkt gezeichnet hat. Nimm dafür [diese Sichtprüfung](/de/ratgeber/ki-produktfotografie#wie-prufst-du-ein-ki-bild-bevor-du-es-veroffentlichst).
- **Als Stichprobe:** Bilder, bei denen du mit derselben Vorgabe nur den Hintergrund geändert hast.
- **Alle, per Skript:** ob der Metadatenwert da ist und, wo nötig, auch der Hinweis.

Für die Stichprobe siehst du dir 59 zufällig gewählte Bilder an, wenn du einen Fehler, der eins von 20 Bildern betrifft, mit 95 % Wahrscheinlichkeit finden willst. Bei einem von 50 brauchst du 149. Bei kleinen Mengen ist es einfacher, alles anzusehen, und ein einziges schlechtes Bild reicht, um die ganze Serie zu stoppen.

## Was geht bei der KI-Kennzeichnung schief, und wie behebst du es?

| Was du siehst                                                     | Wahrscheinliche Ursache                                | Was du tust                                                                     |
| ----------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Der Wert war in der Datei, im veröffentlichten Bild fehlt er      | Verkleinern, Umwandeln oder dein Shop hat ihn entfernt | Ihn zuletzt schreiben und dann das Bild von der veröffentlichten Seite auslesen |
| Ein Lesetool meldet „keine Daten“, obwohl du ihn geschrieben hast | Es liest nur EXIF, und dieses Feld steht in XMP        | Das Lesetool von IPTC nehmen                                                    |
| Im Feld steht „KI-generiert“                                      | Jemand hat freien Text eingetippt                      | Durch die vollständige Adresse des Werts ersetzen                               |
| Laut Metadaten ist jedes Bild der Serie ganz mit KI erstellt      | Ein Wert wurde auf alles angewendet                    | Ihn nach Bildtyp setzen, mit der ersten Tabelle                                 |
| Google lehnt das Hauptbild wegen Text ab                          | Werbetext oder ein Wasserzeichen auf dem Foto          | Entfernen. Ein KI-Hinweis darf bleiben, mit Abstand zum Rand                    |
| Beim Löschen des Standorts ist der Wert mit verschwunden          | Es wurden alle Metadaten gelöscht                      | Nur die privaten Daten entfernen und den KI-Wert behalten                       |

## FAQ

### Gilt ein Bild als KI-generiert, wenn nur der Hintergrund entfernt wurde?

Nicht allein deswegen: Die Leitlinien zählen das Löschen eines Hintergrunds zu den Standardbearbeitungen, die KI-Tools nicht markieren müssen (Randnummer 92). Generiert das Tool danach einen neuen Hintergrund, nimm `compositeSynthetic`. Ein [weißer Hintergrund](/de/ratgeber/produktfotos-weisser-hintergrund), der wirklich vor deiner Kamera stand, braucht gar keinen KI-Wert.

### Muss ich KI-Bilder kennzeichnen, die vor August 2026 entstanden sind?

Laut den Leitlinien müssen Deepfakes, die vor dem 2. August 2026 entstanden sind, nicht rückwirkend gekennzeichnet werden; sie ermutigen aber dazu, wenn der Aufwand vertretbar ist (Randnummer 154). Plattformregeln gelten davon unabhängig: Google Merchant Center verlangt die Metadaten in allen mit generativer KI erstellten Bildern und erwähnt keine Ausnahme für ältere.

### Darf ich ein ungenaues KI-Bild veröffentlichen, wenn ich es kennzeichne?

Nein, denn der Hinweis sagt, wie das Bild entstanden ist, und macht es nicht wahr. Stimmen Farbe, Form oder die Zahl der Teile nicht, täuscht das Bild deine Kunden trotzdem darüber, was sie kaufen. Auch Amazon verlangt, dass jedes Bild das Produkt zutreffend zeigt, nimm also lieber ein echtes Foto.

### Muss ich KI-Bilder kennzeichnen, wenn mein Shop außerhalb der EU sitzt?

Das kann nötig sein. Die Leitlinien erfassen auch Unternehmen aus anderen Ländern, die damit rechnen, dass ihre KI-Bilder in der Union genutzt werden, und nennen als Beispiel einen Deepfake im frei zugänglichen Internet (Randnummer 13). Dein Land kann eigene Regeln haben, die wir hier nicht behandeln, und Plattformregeln gelten überall, wo du verkaufst.
