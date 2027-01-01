---

group: "glb-vs-usdz"
topic: formats
title: "GLB zu USDZ: welche Datei braucht welches Gerät?"
description: "GLB treibt den Web-Viewer und AR auf Android an, USDZ öffnet AR Quick Look am iPhone. So wandelst du GLB in USDZ um und prüfst, ob beide dasselbe zeigen."
date: 2026-12-10
updated: 2026-12-10
author: Jorge Rodríguez
authorType: person
keyword: "glb to usdz"
cta: "Du willst GLB und USDZ aus einem einzigen Produktfoto? Lade es hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor etwas gebaut wird."
---

Nimm GLB für den 3D-Viewer auf deiner Produktseite und für AR auf Android, und USDZ für AR Quick Look auf iPhone und iPad. Ein Shop, der AR auf beiden Smartphone-Welten anbietet, braucht beide Dateien. Wandle dieselbe Master-GLB in die USDZ um, benenn beide mit Artikelnummer und Revision und prüf jede auf ihrem eigenen Gerät.

![Illustration eines facettierten achteckigen Pflanzgefäßes mit gewölbtem Deckel, die linke Hälfte in warmer Terrakotta, die rechte aus grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/glb-vs-usdz/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Pflanzgefäß, zur Hälfte in seiner Oberfläche, zur Hälfte als das Netz gezeichnet, das beide Dateien enthalten.")

## Was ist der Unterschied zwischen GLB und USDZ?

Beide Dateien enthalten dieselbe Art von Inhalt: ein Mesh, seine Materialien und die Texturbilder. Sie unterscheiden sich darin, wer den Standard geschrieben hat, wie die Datei verpackt ist und welche Geräte sie ohne Hilfe öffnen.

| Punkt                     | GLB                                                     | USDZ                                                           |
| ------------------------- | ------------------------------------------------------- | -------------------------------------------------------------- |
| Standard                  | Binäres glTF 2.0, von Khronos                           | Ein Paket aus OpenUSD, dem Format, das Pixar begonnen hat      |
| Wie es verpackt ist       | 12-Byte-Header, ein JSON-Block, dann ein Binärblock     | Ein ZIP ohne Kompression, jede Datei auf 64 Bytes ausgerichtet |
| Texturbilder              | PNG und JPEG in der Kernspezifikation                   | PNG, JPEG, EXR und AVIF                                        |
| Öffnet sich von selbst in | Web-Viewern, Scene Viewer auf Android                   | AR Quick Look auf iPhone, iPad und Apple Vision Pro            |
| Bearbeiten                | Lesbares JSON, von den meisten 3D-Programmen neu gebaut | Nur lesbar: entpacken, bearbeiten, neu verpacken               |

Die GLB-Spalte stammt aus der [Spezifikation von glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), die auch die Achsen festlegt: +Y zeigt nach oben, die Vorderseite nach +Z, und Abstände sind in Metern. Die USDZ-Spalte stammt aus der [USDZ-Spezifikation](https://openusd.org/release/spec_usdz.html). Einen vollständigen Rundgang durch jede Datei bieten [Was ist eine GLB-Datei?](/de/ratgeber/glb-datei) und [Was ist eine USDZ-Datei?](/de/ratgeber/usdz-datei).

## Welche Datei braucht welcher Teil einer Produktseite?

Stell dir die Produktseite als mehrere Orte vor, an denen eine Käuferin auf das Modell trifft. Jeder dieser Orte liest ein Format.

| Wo die Käuferin es sieht                                   | Datei | Was es liest                            |
| ---------------------------------------------------------- | ----- | --------------------------------------- |
| 3D-Viewer auf der Seite, jeder Browser                     | GLB   | Ein Viewer wie model-viewer             |
| AR auf einem Android-Smartphone                            | GLB   | Google Scene Viewer                     |
| AR auf einem iPhone oder iPad                              | USDZ  | Apple AR Quick Look                     |
| Eine Datei, per Nachrichten oder Mail ans iPhone geschickt | USDZ  | Quick Look in der App                   |
| Produktmedien in Shopify                                   | Beide | Shopify wandelt um, damit es beide gibt |

Die Quellen sind sich bei dieser Aufteilung einig. Googles [Dokumentation zu Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de) nennt glTF 2.0 und GLB als Formate. Apples [Seite zu AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) schreibt, dass Safari, Nachrichten, Mail, News und Notizen USDZ-Dateien über Quick Look anzeigen.

## Brauchst du immer beide Dateien?

Nein. Entscheide nach dem, was die Seite anbietet, und liefere nur, was dafür nötig ist.

- **Ein 3D-Viewer ohne AR:** Die GLB reicht.
- **AR auf beiden Smartphone-Welten von deiner eigenen Seite:** eine GLB, dazu entweder deine eigene USDZ oder ein Viewer, der eine baut. Laut [Dokumentation von model-viewer](https://modelviewer.dev/docs/) erzeugt er ohne `ios-src` eine USDZ im Hintergrund, sobald jemand den AR-Button antippt.
- **Ein Shopify-Shop:** Shopifys [Seite zu den Produktmedien](https://help.shopify.com/de/manual/products/product-media/product-media-types) nimmt GLB und USDZ an und wandelt Dateien um, damit beide Versionen existieren.
- **Ein Modell, das du an jemanden mit iPhone schickst:** die USDZ, weil sie sich direkt aus der Nachricht öffnet.

Unser Urteil: Behalt die GLB als die Datei, die du pflegst, und behandle die USDZ als Kopie, die du daraus erzeugst. Baut eine Plattform die USDZ für dich, öffne diese Kopie trotzdem einmal pro Produkt auf einem iPhone.

Ob die GLB auf deiner eigenen Seite oder bei einem gehosteten Dienst liegt, vergleicht [Sketchfab-Alternativen](/de/ratgeber/sketchfab-alternativen) mit derselben Testdatei.

## Wie hältst du GLB und USDZ auf demselben Stand?

Die meisten Abweichungen entstehen, wenn zwei Dateien zu verschiedenen Zeitpunkten bearbeitet werden. Die Lösung ist eine Regel, kein Werkzeug: eine Master-GLB pro Produktrevision und eine daraus erzeugte USDZ, die nie von Hand bearbeitet wird.

![Eine Master-GLB mit Artikelnummer und Revision im Namen speist den Viewer auf der Produktseite und AR auf Android und wird pro Revision einmal in eine gleichnamige USDZ für AR auf iPhone und iPad umgewandelt, gefolgt von drei Prüfungen des Paars](diagram:glb-usdz-pairing "Ein Master, eine Kopie. Die Prüfungen unten sind die aus den Schritten weiter unten in diesem Ratgeber.")

1. **Benenn beide Dateien mit Artikelnummer und Revision**, etwa `eichenhocker-r3.glb` und `eichenhocker-r3.usdz`, damit eine veraltete Kopie in jeder Dateiliste auffällt.
2. **Wandle nach jeder Änderung am Master neu um**, auch nach einer kleinen Farbkorrektur, und ersetz beide Dateien im selben Upload.
3. **Leg sie nebeneinander ab**, im selben Ordner oder Produktdatensatz, damit niemand die eine aktualisiert und die andere vergisst.

Easy Render folgt derselben Regel. Es speichert pro fertigem Modell eine GLB und baut die USDZ beim Herunterladen aus dieser GLB, auf deinem eigenen Gerät, mit Texturen als PNG oder JPEG. Die beiden Dateien beschreiben immer dasselbe Modell mit derselben Geometrie und denselben Texturen.

## Was hat sich geändert, als wir eine GLB in USDZ umgewandelt haben?

Wir haben die GLB des Drehsessels aus unserem Showcase in Blender 5.2.3 LTS in USDZ umgewandelt und beide Dateien in neuen Szenen wieder geöffnet. Danach haben wir aufgelistet, was im USDZ-Archiv liegt.

| Datei             | Größe auf der Festplatte | Dreiecke nach dem Öffnen | Texturbilder darin                |
| ----------------- | ------------------------ | ------------------------ | --------------------------------- |
| swivel-chair.glb  | 680.936 Bytes            | 24.268                   | 1024 px und 512 px                |
| swivel-chair.usdz | 1.518.243 Bytes          | 24.268                   | 1024 px und 512 px, unkomprimiert |

Die Geometrie und beide Bilder haben überlebt. Die USDZ wurde etwas mehr als doppelt so groß, weil das Archiv seine Dateien ohne Kompression ablegt, wie die Spezifikation es verlangt, und allein die Mesh-Ebene 1.299.385 Bytes belegte.

Ein Detail lohnt sich bei jeder Umwandlung: Ein Konverter kopiert jedes Bild womöglich im Format, das es in der GLB hatte. Die USDZ-Spezifikation nennt PNG, JPEG, EXR und AVIF, also listest du das Archiv auf und stellst sicher, dass die Bilder eines dieser Formate haben, bevor die Datei auf ein Smartphone geht.

## Wie prüfst du, ob beide Dateien dasselbe Produkt zeigen?

Rechne beim ersten Mal mit etwa einer Viertelstunde pro Produkt und mit fünf Minuten, sobald du Routine hast. Das Ziel lässt sich leicht messen: Auf jedem Gerät sieht die Käuferin dieselbe Form, dieselbe Oberfläche und dieselbe Variante. Die Blender-Menüs stehen hier so, wie sie in der englischen Oberfläche heißen.

1. **Lies die GLB.** Importier sie in eine leere Blender-Szene, schalte im Viewport-Overlay **Statistics** ein und notier Dreiecke, Anzahl der Texturen und Dateigröße.
2. **Lies die USDZ genauso.** Blender importiert sie über **File → Import → Universal Scene Description**, also vergleichst du die Zahlen direkt. Eine abweichende Dreieckszahl heißt, dass die Dateien von verschiedenen Mastern stammen.
3. **Liste das Archiv auf.** Kopier die USDZ, benenn die Kopie in `.zip` um und öffne sie. Prüf, ob die Bilder PNG oder JPEG sind und ob eine USD-Ebene an erster Stelle steht.
4. **Öffne die Seite auf einem iPhone und einem Android-Smartphone.** Tipp jeweils auf den AR-Button und schau dir die Vorderseite, die Oberfläche bei Tageslicht und die Farbe der gewählten Variante an.
5. **Schreib es auf.** Eine Zeile pro Artikelnummer, mit Revision, Datum und den genutzten Smartphones.

Fehlt die USDZ, exportierst du sie in derselben Blender-Szene über **File → Export → Universal Scene Description** mit der Endung `.usdz`. Danach wiederholst du Schritt 3 mit der neuen Datei.

## Was geht bei einem Paar aus GLB und USDZ schief?

| Symptom                                             | Wahrscheinliche Ursache                                        | Lösung                                                                            |
| --------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Das iPhone zeigt die Farbe der letzten Saison       | Die USDZ stammt aus einer älteren Revision                     | Aus dem aktuellen Master neu umwandeln und beide Dateien ersetzen                 |
| Quick Look öffnet die Form ohne Farbe               | Texturbilder in einem Format, das die USDZ-Liste nicht enthält | Mit PNG- oder JPEG-Texturen umwandeln und das Archiv erneut auflisten             |
| Das Modell schaut nur auf einem Gerät zur Seite     | Die Achsen haben sich bei einer Umwandlung verändert           | Aus dem Master neu umwandeln; glTF erwartet +Y oben und die Vorderseite auf +Z    |
| In AR öffnet sich die falsche Variante              | Die Seite verweist noch auf die Datei einer anderen Variante   | Beide Dateien der Artikelnummer der Variante zuordnen, nicht nur dem Produkt      |
| AR auf Android ist langsam oder lehnt das Modell ab | Die GLB ist schwerer, als Scene Viewer empfiehlt               | Auf 100.000 Dreiecke, Texturen mit 2048 px und etwa 10 MB zielen, dann neu testen |
| Kein AR-Button am iPhone                            | `ar` fehlt oder `quick-look` steht nicht in `ar-modes`         | `ar` ergänzen und `quick-look` in der Liste behalten                              |

Für die Zeile mit der schweren Datei vergleicht [GLB komprimieren](/de/ratgeber/glb-komprimieren) die Methoden mit gemessenen Ergebnissen. Geht es um die Verpackung statt um Geräte, erklärt [GLB oder glTF](/de/ratgeber/glb-vs-gltf) die Version aus einer Datei und die aus drei Dateien für dasselbe Modell.

## Wo fängt ein Shop an?

Hast du noch kein Modell, fang mit [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) an, das Scannen, Modellieren und den Weg über ein Foto vergleicht.

Easy Render geht den Weg über das Foto: Du prüfst die kostenlose Vorschau der Blickwinkel mit einem kostenlosen Konto, ohne Kreditkarte, und das fertige Modell kommt als GLB und USDZ, AR inklusive, dazu OBJ, FBX und BLEND als zusätzliche Exporte. Was es kostet, zeigen die [Easy-Render-Preise](/de/preise). Durch den Upload selbst bei Shopify führt [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify) über die Seite der Produktmedien.

## FAQ

### Hat USDZ eine höhere Qualität als GLB?

Keines der beiden Formate ist für sich genommen hochwertiger: Beide speichern ein Mesh, physikalisch basierte Materialien und Texturbilder, sodass dasselbe Modell in beiden gleich aussehen kann. Unterschiede entstehen bei der Umwandlung, durch Texturformat, Achsen und Materialeinstellungen. Vergleich beide Dateien auf ihren Zielgeräten, statt einem Format wegen seines Namens zu vertrauen.

### Kann ein Android-Smartphone eine USDZ-Datei öffnen?

Nicht im AR-Viewer von Google. Scene Viewer nennt glTF 2.0 und GLB als Formate, die er lädt, also brauchen Käufer mit Android die GLB. Eine Seite, die AR auf beiden Smartphone-Welten anbietet, liefert Android die GLB und dem iPhone die USDZ, was model-viewer mit einem einzigen Tag erledigt.

### Kann ich eine USDZ wieder in eine GLB umwandeln?

Ja, Blender importiert USDZ und exportiert GLB, und andere 3D-Programme können das ebenfalls. Betrachte das als Rettungsweg, nicht als Routine. Jede Umwandlung ist eine Gelegenheit, Achsen oder Materialien zu verändern, also behalt eine Master-GLB und erzeug die USDZ immer aus ihr, nie umgekehrt.

### Welche Datei lade ich bei Shopify hoch?

Lade die Master-GLB hoch. Shopify nimmt GLB und USDZ als Produktmedien an und wandelt Dateien um, damit es beide Versionen für seinen Viewer und für AR gibt. Öffne danach die Produktseite auf einem iPhone und tipp einmal auf den AR-Button, damit du die umgewandelte USDZ vor deinen Kunden siehst.
