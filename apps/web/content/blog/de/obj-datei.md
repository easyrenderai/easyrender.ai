---

group: "obj-file"
topic: formats
title: "Was ist eine OBJ-Datei? Öffnen und graue Modelle reparieren"
description: "Was eine OBJ-Datei ist, wie du sie unter Windows, am Mac oder im Browser öffnest, was dazugehört und wie die Farbe zurückkommt, wenn alles grau ist."
date: 2027-01-28
updated: 2027-01-28
author: Jorge Rodríguez
authorType: person
keyword: "obj datei"
cta: "Von dem Stück gibt es gar keine 3D-Datei? Lade ein Produktfoto hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor du ein Modell baust."
---

Eine OBJ-Datei speichert die Form eines 3D-Modells als reinen Text. Die Farbe steckt woanders: in einer zweiten Datei, der MTL, und in einem oder mehreren Bildern, den Texturen. Lass alles zusammen und öffne die OBJ in einem Viewer im Browser oder in Blender; fehlt ein Teil, ist das Modell grau, weiß oder pink.

![Illustration eines Teufelsknotens aus dunklen und hellen Holzstäben, halb aus Holz, halb aus grauem Ton mit Drahtgitter](/blog/illustrations/obj-file/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Teufelsknoten, halb aus fertigem Holz und halb als 3D-Netz.")

## Was ist eine OBJ-Datei, und was gehört dazu?

Eine OBJ ist ein 3D-Modell in Textform: eine Liste von Punkten und der Flächen, die sie verbinden. Die Library of Congress beschreibt sie als [reinen Text, zuerst um 1990 von Wavefront Technologies verwendet](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml), und die [MTL als ihre Begleitdatei](https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml). Animationen oder ein Skelett enthält sie nicht.

Meist kommen zwei weitere Dateien mit, alle im selben Ordner. Jede nennt die nächste beim Namen, deshalb reißt die Kette, sobald eine fehlt oder umbenannt wurde. Willst du die Zeilen selbst lesen, spring zu [Was steckt in einer OBJ-Datei?](#was-steckt-in-einer-obj-datei)

| Datei                                  | Was sie enthält                                           | Ohne sie                                        |
| -------------------------------------- | --------------------------------------------------------- | ----------------------------------------------- |
| `table.obj`                            | Die Form und den Namen der MTL                            | Kein Modell                                     |
| `table.mtl`                            | Die Materialien: einfache Farben und die Namen der Bilder | Die ganze Form, im Grau oder Weiß des Programms |
| `table-color.png` oder JPG, die Textur | Die Oberfläche: Holzmaserung, Stoff, eine Glasur          | Die Form ohne ihre Oberfläche                   |

![Diagramm: Die OBJ nennt die MTL, die MTL nennt das Bild, und jede abgerissene Verbindung hat ihr eigenes Symptom](diagram:obj-links "Diagramm: zwei Verbindungen über Namen. Was du auf dem Bildschirm siehst, verrät dir, welche abgerissen ist.")

Manche Modelle haben kein Bild, weil sie nur einfache Farben verwenden. Sie sind mit OBJ und MTL vollständig. Auch eine OBJ allein ist normal, wenn jemand nur die Form gebraucht hat.

## Wie öffnest du eine OBJ-Datei?

**Entpack zuerst das ZIP.** Kam die Datei als ZIP, pack alles in einen normalen Ordner aus. Auf dem Mac machst du einen Doppelklick auf das ZIP, unter Windows klickst du mit der rechten Maustaste darauf und wählst **Alle extrahieren**.

| Du willst                             | Womit                                | Läuft unter                      | Zu installieren                   |
| ------------------------------------- | ------------------------------------ | -------------------------------- | --------------------------------- |
| Sehen, was du bekommen hast           | Ein Viewer im Browser                | Windows, Mac, Linux              | Nichts                            |
| Messen, reparieren oder neu speichern | Blender, ein kostenloses 3D-Programm | Windows, Mac, Linux              | Blender                           |
| Auf dem Mac kurz hineinschauen        | Vorschau                             | Mac                              | Nichts                            |
| Bei Microsofts 3D-Viewer bleiben      | 3D-Viewer                            | Windows, falls schon installiert | Nicht mehr zum Download verfügbar |

### Im Browser

1. Öffne den kostenlosen 3D-Viewer von Easy Render unter `easyrender.ai/3d-viewer`. Die Seite ist auf Englisch, du ziehst dort aber nur deine Dateien hinein.
2. Markier in deinem Ordner die OBJ, die MTL und alle Bilder. Nimm die Dateien selbst, nicht den Ordner und nicht das ZIP. Liegen die Bilder in einem Unterordner, kopier sie vorher neben die OBJ.
3. Zieh alles auf einmal hinein.
4. Dreh das Modell und lies die Angaben daneben: Dreiecke, Materialien, Texturen und die Größe des Modells.

Verlangt die MTL ein Bild, das du nicht mit hineingezogen hast, meldet der Viewer **Not found among the files you dropped** und nennt den Dateinamen. Ziehst du nur die OBJ hinein, siehst du die Form in einer neutralen Farbe. Schau dann nach, ob die MTL mit markiert war.

Die Dateien bleiben auf deinem Gerät: Dein Browser öffnet sie, hochgeladen wird nichts.

### In Blender

Die Namen stehen hier wie in der englischen Oberfläche, beim ersten Mal mit dem deutschen dazu. Einige Befehle heißen in Blender auch auf Deutsch englisch.

1. Öffne Blender und lösch den Würfel, mit dem es startet: Klick ihn an, drück `X` und bestätige.
2. Wähl **File → Import → Wavefront (.obj)** (Datei → Importieren), such deine OBJ und klick auf **Import Wavefront OBJ**. Lass die MTL und die Bilder im selben Ordner: Blender [liest die passende MTL von selbst ein](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html).
3. **Schalte die Ansicht auf Material Preview (Materialbeispiel).** Drück `Z` und wähl sie aus. Blender startet in **Solid (Massiv)**, einer Arbeitsansicht ohne Bilder, in der auch ein vollständiges Modell grau aussehen kann.
4. Soll alles in einer Datei bleiben, wähl **File → External Data → Pack Resources** (Datei → Externe Daten) und speicher die Datei. Das Farbbild steckt dann mit in der `.blend`.

### Unter Windows

Such Microsofts 3D-Viewer nicht mehr im Microsoft Store: Er wurde [am 1. Juli 2026 daraus entfernt](https://learn.microsoft.com/de-de/windows/whats-new/deprecated-features). Auch Paint 3D und 3D Builder, die andere Anleitungen noch empfehlen, gibt es dort nicht mehr. Ein 3D-Viewer, den du schon hast, [funktioniert weiter](https://learn.microsoft.com/de-de/windows/whats-new/deprecated-features-resources), unter Windows 11 war er aber nicht vorinstalliert.

Nimm den Viewer im Browser, um das Modell anzusehen, und Blender, um es zu messen oder zu ändern.

### Auf dem Mac

Klick mit der rechten Maustaste auf die Datei und wähl **Öffnen mit → Vorschau**. Für das aktuelle macOS führt Apple [OBJ unter den 3D-Formaten auf, die Vorschau öffnet](https://support.apple.com/de-de/guide/preview/prvwenxw4tm2/mac). Auf einem älteren Mac, oder um die Farbe zu prüfen, nimmst du den Viewer im Browser, der dir jedes fehlende Bild nennt.

## Warum ist meine OBJ grau, weiß oder pink und ohne Textur?

Weil das Programm die Form gefunden hat, aber nicht den Weg zur Farbe. Um das zu zeigen, haben wir einen runden Holztisch mit allen Dateien genommen, absichtlich eine nach der anderen entfernt und jeden Ordner in Blender 5.2.3 geöffnet.

![Ein Holztisch, dreimal in Blender geöffnet: in Holz, einfarbig grau ohne die MTL, knallpink ohne das Bild](/blog/illustrations/obj-file/three-states.webp "Illustration: Renderings desselben Tischs in Blender 5.2.3. Mit allen Dateien, dann ohne die MTL, dann ohne das Bild. Die Dateien haben wir absichtlich entfernt.")

| Im Ordner         | Was Blender zeigt           | Was es bedeutet                                                |
| ----------------- | --------------------------- | -------------------------------------------------------------- |
| OBJ, MTL und Bild | Das Holz und seine Maserung | Es fehlt nichts                                                |
| Nur die OBJ       | Einfarbiges Grau            | Es findet die MTL nicht                                        |
| OBJ und MTL       | Knallpink                   | Es hat die MTL gefunden, aber nicht das Bild, das sie verlangt |

Die Form war alle drei Male gleich: 16.228 Dreiecke und dieselbe Größe. Mit Pink sagt Blender, dass ein Bild fehlt. Andere Programme nehmen andere Farben, richte dich also nach den Dateinamen und nicht nach dem Farbton.

### Wie bekommst du die Farbe zurück?

Mach zuerst eine Kopie des Ordners. Zum Lesen der Dateien öffnest du unter Windows den Editor, wählst **Datei → Öffnen** und lässt dir alle Dateien anzeigen. Auf dem Mac klickst du mit der rechten Maustaste auf die Datei, wählst **Öffnen mit → Andere** und dann TextEdit; ein Doppelklick startet womöglich ein anderes Programm.

Blende die Dateiendungen ein, bevor du etwas umbenennst. Unter Windows 11 wählst du im Ordner [**Anzeigen → Einblenden → Dateinamenerweiterungen**](https://www.heise.de/tipps-tricks/Windows-11-Dateiendungen-anzeigen-so-klappt-s-10317509.html), unter Windows 10 [**Ansicht → Dateinamenerweiterungen**](https://support.microsoft.com/de-de/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01). Auf dem Mac gehst du zu [**Finder → Einstellungen → Erweitert**](https://support.apple.com/de-de/guide/mac-help/mchlp2304/mac) und aktivierst **Alle Dateinamensuffixe einblenden**.

Geh dann in dieser Reihenfolge vor und hör auf, sobald die Farbe da ist.

1. **Schließ die Ansicht als Ursache aus.** Schalte in Blender auf **Material Preview**.
2. **Lass die Dateien zusammen** und öffne die OBJ noch einmal. OBJ und MTL gehören in denselben Ordner; kamen die Bilder in einem Unterordner, bleiben sie dort. Hast du direkt im ZIP gearbeitet, entpack es.
3. **Prüf den ersten Namen.** Öffne die OBJ im Texteditor. Weit oben steht eine Zeile wie `mtllib table.mtl`. Genau so muss deine MTL heißen; wenn nicht, benenn die Datei um.
4. **Prüf den zweiten Namen.** Öffne die MTL genauso und such `map_Kd`. Der Name dahinter ist das Farbbild. Es muss im Ordner liegen, gleich geschrieben und mit derselben Endung. Steht in der Zeile `textures/oak.jpg`, gehört das Bild in einen Unterordner namens `textures`.
5. **Such nach einem fremden Pfad.** `map_Kd C:\Users\Ana\Desktop\table-color.png` zeigt auf einen Ordner auf dem Rechner von Ana. Lösch nur den Pfad, sodass die Zeile `map_Kd table-color.png` lautet, und speicher die MTL mit **Datei → Speichern**, auf dem Mac mit **Ablage → Sichern**, ohne Namen oder Format zu ändern.
6. **Fang mit einer neuen Datei an.** Wähl in Blender **File → New → General** (Allgemein), lösch den Würfel und importier die OBJ. Importierst du sie in dieselbe Szene, kann ein pinkes Modell pink bleiben.

Wir haben so einen falschen Pfad am Tisch ausprobiert. Blender 5.2.3 und unser Viewer haben das Bild trotzdem gefunden, weil es neben dem Modell lag. Korrigier die Zeile auf jeden Fall, denn ein anderes Programm sucht dort vielleicht nicht.

**Es gibt keine Zeile mit `map_Kd`?** Dann verwendet die MTL kein Farbbild. Sollte das Stück Holz oder Stoff zeigen, ist die Textur beim Export liegen geblieben. Bitte mit der Nachricht weiter unten darum.

**Du hast das Bild, aber keine MTL?** Verbinde es in Blender von Hand:

1. Klick das Modell an und öffne den Tab **Material Properties (Materialeigenschaften)**, das runde Symbol rechts. Ist der Tab leer, klick auf **New (Neu)**.
2. Klick neben **Base Color (Grundfarbe)** auf den kleinen Punkt und wähl **Image Texture (Bildtexturen)**.
3. Klick auf **Open (Öffnen)**, wähl das Bild und sieh dir das Modell in **Material Preview** an.
4. Sitzt das Bild an den richtigen Stellen, pack und speicher es wie oben. Wirkt es durcheinandergewürfelt, gehört es zu einer anderen Version des Modells.

Das klappt nur, wenn die OBJ Zeilen hat, die mit `vt` beginnen. Sie legen fest, wohin das Bild kommt.

### Speicher alles als eine Datei

Stimmt die Farbe, speicher eine Kopie, die ihre Teile nicht verlieren kann. Öffne den kostenlosen 3D-Konverter unter `easyrender.ai/3d-converter` (Seite auf Englisch) und zieh die OBJ, die MTL und die Bilder zusammen hinein. Wähl unter **Convert to** das Format **GLB** und klick auf **Convert to GLB**.

Die neue Datei landet samt Farbe in deinem Download-Ordner. Fehlt ein Bild, bricht der Konverter ab und nennt es dir. Öffne die neue GLB danach im 3D-Viewer unter `easyrender.ai/3d-viewer` und prüf die Farbe, bevor du sie weitergibst.

Hast du in Blender die Farbe verbunden, die Größe geändert oder das Modell gedreht, speicher stattdessen von dort: **File → Export → glTF 2.0** (Datei → Exportieren) mit **glTF Binary (.glb)** als Format.

## Worum bittest du den Lieferanten?

Ist eine Datei nie angekommen, holt kein Programm sie zurück. Kopier diese Nachricht und schick sie ab.

```text Nachricht an deinen Lieferanten
Hallo,

vielen Dank für das 3D-Modell. Die Datei lässt sich öffnen, aber die Farbe fehlt.

Könnte ich das Modell noch einmal als ZIP-Datei bekommen, mit:
- der .obj-Datei
- der .mtl-Datei aus demselben Export
- allen Bildern, die die .mtl verwendet (JPG oder PNG), im selben Ordner

Außerdem bräuchte ich noch:
- die Einheit, in der exportiert wurde (mm, cm, m oder Zoll)
- die tatsächliche Höhe des Produkts

Falls es dasselbe Modell auch als GLB gibt, gern gleich mitschicken.

Besten Dank und freundliche Grüße
```

Bevor du antwortest, dass alles da ist, öffne die Lieferung aus einem neuen, leeren Ordner. So kann keine alte Datei auf deinem Rechner verdecken, was fehlt.

Verschickst du das Modell selbst, erklärt [OBJ oder FBX](/de/ratgeber/obj-vs-fbx), welches Format passt und wie du es samt Bildern exportierst.

## Warum hat meine OBJ die falsche Größe?

Weil in der Datei Zahlen stehen, aber keine Einheit. Wir haben einen Quader mit 40 × 45 × 35 geschrieben, gemeint waren Zentimeter, und ihn in Blender geöffnet. Er kam 40 **Meter** breit an, weil Blender eine Einheit als einen Meter liest.

1. Frag, in welcher Einheit exportiert wurde, oder nimm die Höhe des Stücks aus dem Katalog.
2. Klick in Blender das Modell an, drück `N` und öffne den Tab **Item (Gegenstand)**. Lies **Dimensions (Dimensionen)** ab; siehst du das Modell nicht, wähl **View → Frame All** (Ansicht → Frame All). Mit den voreingestellten Importoptionen ist die Höhe der Y-Wert, nicht Z.
3. Stimmt sie nicht, lösch das Modell und importier es neu. Stell im Importfenster **Scale (Skalieren)** nach dieser Tabelle ein, mit Punkt statt Komma.
4. Lies **Dimensions** noch einmal ab und vergleich die Höhe mit der des echten Stücks.

| Exportiert in | Scale in Blender | Unser Quader, 40 breit, wird zu |
| ------------- | ---------------- | ------------------------------- |
| Metern        | 1                | 40 m                            |
| Zentimetern   | 0.01             | 0,40 m                          |
| Millimetern   | 0.001            | 0,04 m                          |
| Zoll          | 0.0254           | 1,016 m                         |

Stimmt die Höhe mit keinem dieser Werte, wurde das Modell nicht nach diesen Maßen gebaut. Importier es mit **Scale** 1, teil die Höhe des echten Stücks in Metern durch die angezeigte und nimm das Ergebnis als **Scale**. Für SketchUp lies, [wie du ein Möbelmodell importierst](/de/ratgeber/moebel-in-sketchup-importieren).

**Liegt es auf dem Rücken?** Das Programm, aus dem es stammt, hat eine andere Richtung für „oben“. Importier es in Blender neu, mit **Forward Axis (Vorne-Achse)** auf Y und **Up Axis (Oben-Achse)** auf Z, und lies die Höhe danach bei Z ab.

In unserem Viewer nimmst du dafür den Button **Swap the up axis (Y / Z)**.

## Was steckt in einer OBJ-Datei?

Eine Liste von Punkten und eine Liste der Flächen, die sie verbinden. Diese Zeilen stammen vom Tisch, der größte Teil der Datei ist weggelassen.

```text Aus coffee-table.obj
mtllib coffee-table.mtl
o geometry_0
v 0.247812 0.476056 -0.024269
v 0.247762 0.478024 -0.022470
v 0.249437 0.476314 -0.007009
vn 0.9892 0.1117 -0.0948
vt 0.958879 0.264526
f 1/1/1 2/2/1 3/3/1
```

| Zeile    | Was sie sagt                                                                                                                   | Wie viele im Tisch |
| -------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `mtllib` | „Meine Materialien stehen in dieser Datei“                                                                                     | 1                  |
| `usemtl` | „Die nächsten Flächen verwenden dieses Material“                                                                               | 1                  |
| `v`      | Ein Punkt: sein x, y und z                                                                                                     | 9.490              |
| `vt`     | Welche Stelle des Bildes auf einen Punkt kommt                                                                                 | 9.490              |
| `vn`     | Wohin die Oberfläche zeigt, für das Licht                                                                                      | 16.050             |
| `f`      | Eine Fläche. `1/1/1` heißt Punkt 1, Bildstelle 1, Richtung 1, und [gezählt wird ab 1](https://paulbourke.net/dataformats/obj/) | 16.228             |

Die MTL ist kürzer. Für die Farbe zählt dieser Teil.

```text Aus coffee-table.mtl
newmtl Material_0
d 1.000000
map_Kd coffee-table-color.png
```

`newmtl` beginnt ein Material und gibt ihm einen Namen. `d` ist die Deckkraft, 1 heißt völlig undurchsichtig. [`map_Kd`](https://paulbourke.net/dataformats/mtl/) verweist auf das Farbbild, und eine Zeile nur mit `Kd` wäre eine einfache Farbe, angegeben in Anteilen von Rot, Grün und Blau.

### Wie groß ist eine OBJ-Datei?

Groß für das, was drinsteht, denn jede Zahl ist als Text ausgeschrieben. Wir haben den Tisch mit Blender 5.2.3 aus einer GLB exportiert und jede Datei gemessen.

| Datei                         | Größe           |
| ----------------------------- | --------------- |
| OBJ                           | 1.661.799 Bytes |
| MTL                           | 239 Bytes       |
| Farbbild, PNG, 1024 × 1024    | 876.196 Bytes   |
| Alle drei zusammen als ZIP    | 1.370.537 Bytes |
| Die GLB, mit der wir begannen | 326.872 Bytes   |

Die letzten zwei Zeilen sind kein fairer Vergleich. Die GLB speichert ihr Bild als WebP, für die OBJ haben wir es als PNG gespeichert, und das ist viel schwerer. Sicher ist: Ein ZIP hilft, denn der Text lässt sich gut komprimieren, und die drei Dateien bleiben zusammen.

## Wann bittest du besser um eine GLB?

Wenn du das Modell nur ansehen, auf eine Webseite stellen oder in AR zeigen willst. Eine GLB [enthält Form, Materialien und Bilder in einer Datei](/de/ratgeber/glb-datei), es bleibt also nichts zurück. Bitte um eine OBJ, wenn dein Programm keine GLB öffnet oder wenn du die Form als Text lesen oder bearbeiten musst.

Bietet dir ein Lieferant andere Formate an, hilft dir der Überblick, [welches 3D-Dateiformat du wählst](/de/ratgeber/3d-dateiformate). Hat er gar keine 3D-Datei, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die Wege dorthin, auch den über das Produktfoto, das du schon hast. Was ein Modell aus einem Foto kostet, zeigen die [Easy-Render-Preise](/de/preise).

## Was geht schief, und wie behebst du es?

| Was du siehst                                  | Wahrscheinliche Ursache                                                 | Lösung                                                                                                                                                                           |
| ---------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| In Blender ist jedes Modell grau               | Die Ansicht steht auf Solid                                             | `Z` drücken und **Material Preview** wählen                                                                                                                                      |
| Einfarbig grau oder weiß                       | Die MTL fehlt, oder ihr Name passt nicht zu `mtllib`                    | Mit genau diesem Namen in den Ordner legen                                                                                                                                       |
| Knallpink in Blender                           | Das Bild, das in `map_Kd` steht, ist nicht da                           | Gleich geschrieben neben die MTL legen, in Blender eine neue Datei beginnen und neu importieren                                                                                  |
| Keine Farbe, obwohl OBJ und MTL zusammenliegen | Die MTL hat keine Zeile `map_Kd`                                        | Um das Bild und einen neuen Export bitten                                                                                                                                        |
| Das Bild sitzt an den falschen Stellen         | Es gehört zu einer anderen Version, oder der OBJ fehlen die `vt`-Zeilen | Die OBJ nach `vt` durchsuchen; um das passende Paar bitten                                                                                                                       |
| Es ist 40 Meter breit                          | In Zentimetern exportiert und als Meter gelesen                         | Neu importieren, mit **Scale** 0.01                                                                                                                                              |
| Es liegt auf dem Rücken                        | Die zwei Programme haben ein anderes „oben“                             | Neu importieren, mit **Forward Axis** Y und **Up Axis** Z                                                                                                                        |
| Auf einer Rundung siehst du flache Facetten    | Der OBJ fehlen die `vn`-Zeilen, oder sie sind flach                     | In Blender mit der rechten Maustaste auf das Modell klicken und **Shade Smooth (Weich schattieren)** wählen. Ändert sich nichts, um einen Export mit weicher Schattierung bitten |
| Es sollte sich bewegen, tut es aber nicht      | OBJ enthält keine Animation                                             | Um eine GLB oder eine FBX bitten                                                                                                                                                 |

## FAQ

### Kann ich eine OBJ-Datei ohne die MTL öffnen?

Ja, denn die Form steckt komplett in der OBJ: Sie öffnet sich vollständig, und du kannst sie drehen, messen und bearbeiten. Was fehlt, ist die Farbe, weil das Programm nicht weiß, welche Materialien oder Bilder es nehmen soll. Brauchst du nur die Form, etwa um Proportionen zu prüfen, kommst du ohne MTL aus.

### Was ist eine MTL-Datei?

Das ist die kleine Textdatei, die einem 3D-Programm sagt, welche Farben und Bilder eine OBJ verwendet. Bei unserem Tisch ist sie nur 239 Bytes groß und trotzdem die einzige Verbindung zwischen Form und Farbe. Lass sie im selben Ordner wie die OBJ, benenn keine der beiden um und lösch sie nicht.

### Kann ich eine OBJ-Datei im Texteditor bearbeiten?

Ja, und für kleine Reparaturen ist das praktisch, etwa um den Namen hinter `mtllib` zu korrigieren. Arbeite an einer Kopie und speicher sie als reinen Text mit derselben Endung. Für die Form selbst nimmst du ein 3D-Programm: Um einen Punkt von Hand zu verschieben, müsstest du ihn unter Tausenden ähnlicher Zeilen finden.

### Kann eine OBJ-Datei ohne Bild Farbe haben?

Ja, auf zwei Wegen: Die MTL kann jedem Material mit einer `Kd`-Zeile eine einfache Farbe geben, was für lackiertes Metall oder Kunststoff reicht, und manche Programme schreiben in die OBJ eine Farbe neben jeden Punkt. Der zweite Weg kam erst später auf und gehört nicht zum ursprünglichen Format, deshalb liest ihn nicht jedes Programm.

### Warum öffnet kein 3D-Programm meine .obj-Datei?

Vielleicht ist sie gar kein 3D-Modell. Auch Programmierwerkzeuge wie Visual Studio schreiben Dateien mit der Endung `.obj`, und darin steckt [kompilierter Code für den Linker](https://learn.microsoft.com/de-de/cpp/build/reference/dot-obj-files-as-linker-input). Öffne eine Kopie im Texteditor: Ein 3D-Modell hat lesbare Zeilen, die mit `v` und `f` beginnen; siehst du nur Zeichensalat, hilft kein 3D-Programm.
