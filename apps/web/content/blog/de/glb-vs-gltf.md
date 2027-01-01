---

group: "glb-vs-gltf"
topic: formats
title: "GLB oder glTF: Welches Format passt zu deinem Modell?"
description: "GLB vs glTF an einem echten Modell: Dateigrößen, was passiert, wenn eine Datei fehlt, und welches Paket du an Shop oder Entwickler gibst."
date: 2026-11-25
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "GLB vs glTF"
cta: "Starte mit einem Produktfoto, prüf kostenlos die Vorschau der Blickwinkel und lade das fertige Modell als eine einzige GLB herunter."
---

GLB und glTF sind dasselbe 3D-Format in zwei Verpackungen. Eine GLB ist eine einzige Binärdatei mit Szene, Geometrie und Bildern, ein glTF dagegen eine lesbare JSON-Datei, die auf eine separate .bin-Datei und separate Bilder verweist. Schick eine GLB, wenn das Modell als eine Datei reisen soll, und glTF, wenn du die Teile bearbeiten oder einzeln cachen willst.

![Illustration einer runden Vase, die linke Hälfte glasiert, die rechte aus mattgrauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/glb-vs-gltf/hero.webp "Illustration, kein Ergebnis von Easy Render: eine Vase, halb glasiert, halb als Ton- und Drahtgittermodell gezeichnet.")

## Was ist der Unterschied zwischen GLB und glTF?

Beide folgen der [glTF-2.0-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) der Khronos Group. Die Szenenbeschreibung ist in beiden dasselbe JSON: Knoten, Meshes, Materialien und die Accessoren, die angeben, wo jede Zahlenliste beginnt. Nur die Verpackung ändert sich.

In einem .gltf-Paket nennt das JSON seine Ressourcen per URI. Ein typischer Export besteht aus `modell.gltf`, einer `modell.bin` mit den Vertexdaten und einem Bild pro Textur. Das JSON kann diese Daten auch als Base64-Text einbetten, dann bleibt es bei einer Datei, aber der Binärteil wird rund ein Drittel größer.

Eine GLB packt dasselbe JSON und die Binärdaten in einen einzigen Container. Sie beginnt mit einem 12-Byte-Header: dem Wort glTF, der Version 2 und der Gesamtlänge in Bytes. Danach folgen ein JSON-Chunk und ein Binär-Chunk, jeweils auf ein Vielfaches von 4 Bytes aufgefüllt.

Beide Pakete haben sogar einen eigenen Medientyp, `model/gltf+json` und `model/gltf-binary`. Schickt der Server diese Typen mit, erkennen Browser und Viewer die Datei, bevor sie sie lesen.

| Paket             | Dateien                          | Im Texteditor lesbar     | Bricht, wenn                                      | Am besten für                           |
| ----------------- | -------------------------------- | ------------------------ | ------------------------------------------------- | --------------------------------------- |
| GLB               | 1                                | Nein, binär              | Die Datei bei der Übertragung abbricht            | Upload, E-Mail, Produktseiten und AR    |
| glTF, separat     | 3 oder mehr: .gltf, .bin, Bilder | Ja, das JSON             | Eine .bin oder ein Bild fehlt oder umbenannt wird | Bearbeiten, Fehlersuche, Teile cachen   |
| glTF, eingebettet | 1                                | Ja, zwischen viel Base64 | Die Datei bei der Übertragung abbricht            | Werkzeuge, die eine Textdatei verlangen |

## Was hat sich beim Export derselben Vase geändert?

Wir haben dieselbe Steinzeugvase in Blender 5.2.3 zweimal exportiert, einmal als glTF Binary und einmal als glTF Separate. Die Vase hat 16.708 Dreiecke und eine WebP-Farbtextur mit 1024 Pixeln. Sonst war zwischen den beiden Exporten nichts anders.

| Datei der Lieferung    | GLB (Bytes)  | glTF separat (Bytes) |
| ---------------------- | ------------ | -------------------- |
| Szenen-JSON            | In der Datei | 2.124                |
| Geometriepuffer (.bin) | In der Datei | 1.702.680            |
| WebP-Farbtextur        | In der Datei | 28.466               |
| Summe                  | 1.732.772    | 1.733.270            |

Das separate Paket war 498 Bytes größer, weniger als 0,03 %. Der Unterschied sind die Dateinamen im JSON, abzüglich Header und Auffüllung der GLB. Die Verpackung allein macht ein Modell weder leichter noch schwerer.

Achte darauf, dass 98 % dieser Bytes Geometrie sind. Ist eine Datei zu schwer für eine Seite, hilft die Wahl des Pakets nicht: Dann musst du Geometrie oder Texturen verkleinern, etwa mit Draco- oder Meshopt-Kompression oder kleineren Texturen.

Wachsen tut nur die eingebettete Variante. Base64 schreibt je 3 Bytes als 4 Zeichen, also würden die 1.731.146 Bytes aus Puffer und Bild dieser Vase zu etwa 2,31 MB Text.

![Die Steinzeugvase, in Blender aus ihrem separaten glTF-Export wieder geöffnet, mit der BIN- und der WebP-Datei neben dem JSON](/blog/figures/glb-vs-gltf/vase-gltf-render.jpg "Separater glTF-Export der Vase, wieder in Blender geöffnet. Die BIN- und die WebP-Datei liegen neben der JSON-Datei.")

## Was passiert, wenn einem glTF eine Datei fehlt?

Wir haben aus Kopien des separaten Exports jeweils eine Datei entfernt und jede Kopie in einer frischen Blender-Sitzung geöffnet.

| Geöffnete Kopie       | Was Blender tat                                              |
| --------------------- | ------------------------------------------------------------ |
| Die GLB allein        | Geometrie und Bild geladen                                   |
| glTF mit BIN und WebP | Geometrie und Bild geladen                                   |
| glTF ohne WebP        | Geometrie geladen, mit einem leeren Bild von 0 mal 0 Pixeln  |
| glTF ohne BIN         | Abbruch mit der Meldung, dass die Ressource `vase.bin` fehlt |

Die fehlende Textur ist der gefährliche Fall. Blender öffnete die Vase ohne Warnung, und nur das Bild mit 0 mal 0 Pixeln verriet, dass die Pixel fehlten. Ein Kunde sähe eine glatte graue Vase und keinen Hinweis.

Der fehlende Puffer fällt dagegen sofort auf. Das JSON sagt, wo jeder Vertex liegt, enthält aber keinen, also bricht der Import ab.

Eine GLB kann auf diese Weise keinen Teil verlieren, weil sie nur aus einer Datei besteht. Sie kann aber durch einen abgebrochenen Download unvollständig ankommen, deshalb vergleicht ein sorgfältiger Viewer die Länge im Header mit den Bytes, die angekommen sind.

## Wie prüfst du eine Lieferung, bevor du sie verschickst?

1. Kopiere nur die Dateien, die du verschicken willst, in einen neuen, leeren Ordner. Bei einer GLB ist das eine Datei, bei glTF die .gltf, die .bin und jedes Bild.
2. Öffne diese Kopie auf einem zweiten Rechner oder unter einem anderen Benutzerkonto, damit keine Textur aus deinem Arbeitsordner mitgeladen wird.
3. Zieh die Dateien in einen Viewer, der zeigt, was er geladen hat, etwa die [Babylon.js Sandbox](https://sandbox.babylonjs.com/). Bei glTF ziehst du die .gltf zusammen mit der .bin und den Bildern hinein.
4. Lass den [glTF Validator von Khronos](https://github.com/KhronosGroup/glTF-Validator) über dieselben Dateien laufen. Er meldet URIs, die er nicht laden kann, und Daten, die gegen die Spezifikation verstoßen.
5. Vergleiche die Zahlen mit dem Original. Die Vase muss in beiden Paketen 16.708 Dreiecke und eine Textur mit 1024 mal 1024 Pixeln zeigen.

## Welches Paket solltest du verschicken?

| Ziel                                                 | Schick            | Warum                                                              |
| ---------------------------------------------------- | ----------------- | ------------------------------------------------------------------ |
| Produktseite in Shopify oder WooCommerce             | GLB               | Ein Upload, nichts muss zusammenbleiben                            |
| AR auf Android über Scene Viewer                     | GLB               | Eine Adresse öffnet das ganze Modell                               |
| E-Mail oder ein geteiltes Laufwerk                   | GLB               | Anhänge und Sync-Werkzeuge verlieren oder benennen lose Dateien um |
| Ein Entwickler, der Materialien anpasst              | glTF, separat     | Das JSON ist lesbar, Bilder lassen sich einzeln tauschen           |
| Eigener Server, ein Produkt in mehreren Ausführungen | glTF, separat     | Ein Geometriepuffer im Cache, ein Bild pro Ausführung              |
| Ein Werkzeug, das nur eine Textdatei annimmt         | glTF, eingebettet | Eine Datei mit lesbarem JSON                                       |

Unser Fazit: Schick eine GLB, außer jemand bittet ausdrücklich um getrennte Dateien. Die meisten Produktseiten und Shops erwarten eine Datei, und eine einzelne Datei hat keine Pfade, die brechen können. Wie das Hochladen im Shop konkret läuft, zeigt [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify).

Mehrere Ausführungen sind der einzige echte Vorteil getrennter Dateien im Web. Vier Ausführungen eines Eichenstuhls können sich einen Geometriepuffer teilen und nur die Textur wechseln. Wer die Seite erneut besucht, lädt den Puffer einmal und jede neue Ausführung als kleines Bild.

## Wie wandelst du GLB in glTF um und zurück?

In keiner Richtung geht etwas verloren, weil der Inhalt derselbe ist. Zwei Wege funktionieren zuverlässig.

- In Blender: Datei importieren, dann Datei, Exportieren, glTF 2.0, und unter Format glTF Binary (.glb) oder glTF Separate (.gltf + .bin + Texturen) wählen. Das [Blender-Handbuch zu glTF](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) beschreibt alle weiteren Optionen.
- Auf der Kommandozeile: [glTF Transform](https://gltf-transform.dev/cli) verpackt eine Datei mit `gltf-transform copy modell.glb modell.gltf` neu, und mit vertauschten Namen wieder zurück.

Öffne das Ergebnis danach im selben Viewer wie das Original und vergleiche die Zahlen. Ein neuer Export kann Texturen umbenennen, also prüf jeden Seitencode, der noch auf die alten Dateinamen zeigt.

## Was geht bei welchem Paket schief?

| Symptom                                     | Ursache                                                                 | Lösung                                                                                          |
| ------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Graues Modell nach dem Upload               | Eine .gltf ohne ihre Bilder hochgeladen                                 | Die GLB hochladen oder alle Dateien samt Ordner                                                 |
| Textur lokal sichtbar, auf dem Server nicht | Groß- und Kleinschreibung weicht ab, etwa Image_0.WEBP und Image_0.webp | Den Namen exakt ins JSON übernehmen, die meisten Server unterscheiden Groß- und Kleinschreibung |
| Textur fehlt nach dem Umbenennen            | Das JSON zeigt noch auf den alten Namen                                 | Auch im JSON umbenennen oder neu exportieren                                                    |
| Datei mit Leerzeichen im Namen lädt nicht   | Die URI wurde nicht kodiert                                             | Namen ohne Leerzeichen verwenden oder %20 in der URI                                            |
| Der Shop lehnt die Datei als ungültig ab    | Eine GLB, die bei der Übertragung abgeschnitten wurde                   | Neu herunterladen und die Byte-Zahl vergleichen                                                 |

Hast du noch kein Modell, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) Modellieren, Scannen und den Weg über ein einziges Foto. Für AR auf dem iPhone brauchst du zusätzlich eine USDZ, und was darin steckt, erklärt [Was ist eine USDZ-Datei?](/de/ratgeber/usdz-datei).

Easy Render liefert jedes fertige Modell als eine GLB und zusätzlich als USDZ für AR auf dem iPhone, also gibt es keine losen Dateien. Auch OBJ, FBX und BLEND kannst du exportieren. Die Vorschau der Blickwinkel ist mit einem kostenlosen Konto gratis, das fertige Modell kostet Credits, wie die [Easy-Render-Preise](/de/preise) zeigen.

## FAQ

### Ist eine GLB kleiner als ein glTF?

Nicht von sich aus: In unserem Test war dieselbe Vase als GLB 1.732.772 Bytes groß und als separates glTF 1.733.270 Bytes, ein Unterschied von 498 Bytes. Die Ausnahme ist eingebettetes glTF, weil Base64-Text den Binärteil um ein Drittel vergrößert. Kleiner wird eine Datei nur, wenn du Geometrie oder Texturen komprimierst.

### Kann eine GLB trotzdem auf externe Dateien verweisen?

Ja, die Spezifikation erlaubt einer GLB, per URI auf externe Bilder oder Puffer zu zeigen, auch wenn die meisten Exporter alles einpacken. Kopiere die GLB allein in einen leeren Ordner und öffne sie offline. Verschwindet eine Textur, hing die Datei an etwas, das zurückblieb, und du exportierst sie besser mit allem eingebettet neu.

### Welches Paket lade ich in einen Onlineshop hoch?

Lade eine GLB hoch, weil Shopsysteme und AR-Viewer eine Datei pro Modell erwarten und die GLB ihre Geometrie und Texturen mitbringt. Lose glTF-Dateien hängen an Pfaden, die ein Upload-Formular nicht bewahrt. Für AR auf dem iPhone ergänzt du eine USDZ, die aus derselben GLB erzeugt wurde.

### Warum sieht dasselbe Modell in zwei Viewern unterschiedlich aus?

Viewer unterscheiden sich bei Beleuchtung, Tone Mapping und der Unterstützung von Materialien und Erweiterungen. Vergleiche beide Pakete im selben Viewer mit denselben Einstellungen, um die Ursache einzugrenzen. Fehlt die Textur erst nach dem Verschieben des Exports, prüf ihre URI und den Pfad des gelieferten Bildes.
