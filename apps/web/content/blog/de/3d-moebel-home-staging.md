---

group: "3d-furniture-models-home-staging"
topic: making
title: "3D-Möbelmodelle fürs Home Staging: richtig platzieren"
description: "3D-Möbelmodelle in eine Home-Staging-Szene setzen: jedes Stück ausrichten und skalieren, auf den Boden stellen, Licht angleichen, aus der Kamera prüfen."
date: 2026-12-08
updated: 2026-12-08
author: Jorge Rodríguez
authorType: person
keyword: "3d möbelmodelle für home staging"
cta: "Du stagest mit dem Sofa deiner Kundin oder der Lampe eines Lieferanten? Lade das Foto hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor du das Modell baust."
---

Für Home Staging mit 3D-Möbelmodellen öffnest du jedes Stück in deinem Szenenprogramm und prüfst, wohin es schaut. Leg seinen Ursprung auf den Boden, skalier es auf die Maße aus dem Datenblatt und stell es auf die Bodenebene. Pass dann das Licht an den Raum an und prüf das Stück aus der finalen Kamera und einem zweiten Blickwinkel.

![Illustration eines schmalen Konsolentischs, die linke Hälfte mit beiger Platte und dunklen Beinen, die rechte in grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/3d-furniture-models-home-staging/hero.webp "Illustration, kein Easy-Render-Ergebnis: ein Konsolentisch, halb fertig und halb als nacktes Drahtgitter gezeichnet, das Objekt, das ein Stager in eine Raumszene setzt.")

## Warum einen Raum mit 3D-Möbelmodellen stagen?

Staging hilft Käufern, einen Raum zu lesen. Im [Profile of Home Staging 2025](https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market) des US-Maklerverbands National Association of Realtors gaben 83 % der Käufermakler an, dass Staging es Käufern leichter macht, sich die Immobilie als künftiges Zuhause vorzustellen. In die Umfrage flossen 1.266 verwertbare Antworten von Maklern aus dem Februar 2025 ein.

Derselbe Bericht nennt die Räume, die Käufermakler beim Staging für am wichtigsten halten: das Wohnzimmer (37 %), das Hauptschlafzimmer (34 %) und die Küche (23 %). Stagest du Szenen aus 3D-Modellen, sind das die Räume, für die du zuerst eine Möbelbibliothek aufbaust.

Modelle lohnen sich, wenn du denselben Raum in mehreren Stilen stagest, wenn die Immobilie noch leer steht oder renoviert wird, oder wenn ein Kunde seine eigenen Stücke im neuen Zuhause sehen will. Mit einer Bibliothek gut vorbereiteter Modelle wird die zweite und dritte Version eines Raums zum Austausch, nicht zum Neubau.

## Welche Datei öffnet dein Staging-Programm?

Raumszenen fürs Staging entstehen oft in Blender oder SketchUp. Die Möbel kommen meist als GLB, die binäre Form von glTF, die Geometrie, Materialien und Texturen in einer Datei trägt.

| Programm                          | Datei zum Importieren                   | Wo                                                          |
| --------------------------------- | --------------------------------------- | ----------------------------------------------------------- |
| Blender                           | GLB                                     | File → Import → glTF 2.0                                    |
| SketchUp Pro oder Studio, Desktop | GLB                                     | Datei → Importieren, Dateityp GLB                           |
| SketchUp for Web, im Abo          | DAE (COLLADA), mit den Texturen gezippt | Im Importbereich; glTF steht nicht auf der Liste            |
| Ein Programm, das OBJ verlangt    | OBJ mit MTL-Datei und Texturen          | Erst die GLB umwandeln, dann alle drei zusammen importieren |

Die Hilfe von SketchUp beschreibt den [GLB-Import am Desktop](https://help.sketchup.com/de/sketchup/working-gltf-files) und die [Importliste von SketchUp for Web](https://help.sketchup.com/en/sketchup-web/file-management).

Für ein Programm, das nur OBJ liest, wandelt der 3D-Konverter von Easy Render eine GLB im Browser in eine OBJ mit Materialdatei und Farbtexturen um, ohne sie hochzuladen. Den ganzen Weg in SketchUp beschreibt [Möbel in SketchUp importieren](/de/ratgeber/moebel-in-sketchup-importieren).

## Wie bereitest du ein Möbelmodell vor dem Platzieren vor?

Bereite jedes Stück einmal in einer eigenen Datei vor und speichere das Ergebnis als die Version, mit der du stagest. Die Schritte unten nutzen Blender 5.2, wo wir sie getestet haben; dieselben Prüfungen gelten in jedem Programm. Die Menünamen stehen so, wie sie in der englischen Oberfläche von Blender heißen.

1. **Einheiten prüfen.** Lass unter Scene Properties → Units das Unit System auf Metric und die Unit Scale auf 1. Die [glTF-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) legt alle Längen in Metern fest, mit einer Skala von 1 stimmen also die Zahlen, die du eintippst. Das [Blender-Handbuch](https://docs.blender.org/manual/en/5.2/scene_layout/scene/properties.html) weist darauf hin, dass die Unit Scale nur die Anzeige der Werte ändert.
2. **Importieren und die Front prüfen.** Laut glTF-Spezifikation zeigt die Front eines Objekts nach +Z, und der Importer von Blender stellt es so auf, dass die Höhe auf der Z-Achse liegt. Drück Numpad 1 für die Vorderansicht: Du solltest die Front des Sofas sehen, nicht seine Seite. Wenn nicht, dreh es um Z und wende die Drehung mit Strg+A an.
3. **Den Ursprung auf den Boden legen.** Verschieb das Stück, bis sein tiefster Punkt bei Z = 0 liegt, setz den 3D-Cursor auf den Weltursprung und nimm Object → Set Origin → [Origin to 3D Cursor](https://docs.blender.org/manual/en/5.2/scene_layout/object/origin.html). Ab dann heißt eine Position von null: Es steht auf dem Boden.
4. **Nach dem Datenblatt skalieren.** Öffne das N-Panel, lies die Breite unter Item → Dimensions ab und skalier gleichmäßig um die gemessene Breite geteilt durch diesen Wert. Gleichmäßiges Skalieren erhält die Proportionen des Modells; danach wendest du die Skalierung mit Strg+A an.
5. **Benennen und als Asset markieren.** Benenn das Objekt nach Produkt und Ausführung, klick es mit rechts an und wähl Mark as Asset. Im [Asset Browser](https://docs.blender.org/manual/en/5.2/editors/asset_browser.html) ziehst du es dann als angehängte Kopie in jede Raumdatei.

Die Maße kommen aus dem Datenblatt des Herstellers oder von deinem eigenen Maßband, nie aus Schätzungen im Viewport. Wer für ein Sofa mit 196 cm einfach 210 cm eintippt, stellt ein Sofa in den Raum, das es so nicht gibt.

Kommt das Modell von Easy Render, trag diese Maße vor dem Download im Tab „Größe“ der Render-Seite ein. Die GLB kommt dann schon in dieser Größe an, und Schritt 4 wird zur Kontrolle statt zur Skalierung.

## Wie platzierst du das Stück, damit es echt wirkt?

Das meiste, was gestagte Möbel aufgeklebt wirken lässt, passiert dort, wo sie den Boden berühren. Ein Stück, das ein paar Zentimeter schwebt, wirft einen Schatten, der neben seinen Füßen beginnt, und das Auge sieht diese Lücke, bevor es den Stoff sieht.

![Zwei Blender-Renderings desselben runden Beistelltischs aus Holz auf grauem Boden unter einem Sonnenlicht: links schwebt er leicht und der Schatten beginnt neben den Beinen, rechts stehen die Beine auf dem Boden und treffen ihren Schatten](/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp "Zwei Cycles-Renderings der Easy-Render-GLB des Beistelltischs in Blender 5.2.3, gleiche Kamera und gleiches Licht. Links eine um 6 cm angehobene Kopie, der Schatten von den Beinen gelöst. Rechts der tiefste Punkt auf null, der Schatten trifft die Beine dort, wo sie den Boden berühren.")

Diesen Vergleich haben wir selbst gerendert: derselbe Easy-Render-Beistelltisch, ein Sonnenlicht, Cycles mit 256 Samples, einmal um 6 cm angehoben und einmal auf dem Boden stehend. Der Unterschied zeigt sich dort, wo die Beine den Boden treffen, und sonst nirgends.

![Sechs Schritte zum Platzieren in ihrer Reihenfolge: ausrichten, Ursprung setzen, nach dem Datenblatt skalieren, im Raum platzieren, Licht angleichen, aus den Kameras prüfen, jeweils mit der Prüfung, die den Schritt abschließt](diagram:staging-placement-flow "Diagramm: die Reihenfolge, in der wir ein Möbelmodell in eine Raumszene setzen. Jeder Schritt endet mit einer Prüfung, damit ein Fehler dort auffällt, wo er entsteht.")

1. **Auf die Bodenebene setzen.** Mit dem Ursprung am Boden setzt du den Z-Wert der Position auf die Höhe des Bodens. Prüf in der Seitenansicht, dass kein Bein im Boden versinkt.
2. **Abstand zu Wänden und anderen Stücken halten.** Wechsel in die Draufsicht und prüf den Abstand zur Fußleiste, zum Heizkörper und zum nächsten Stück. Echte Möbel stehen selten bündig an der Wand.
3. **Das Licht angleichen.** Setz das Hauptlicht dorthin, wo Fenster oder Lampe sind, und pass seine Weichheit an: Ein kleiner Sonnenwinkel gibt scharfe Schatten, ein Fenster bei bedecktem Himmel weiche.
4. **Auf ein Foto montieren, wenn der Raum echt ist.** In Cycles empfängt eine Bodenebene, die als [Shadow Catcher](https://docs.blender.org/manual/en/5.2/render/cycles/object_settings/object_data.html) eingestellt ist, nur Schatten, das Stück kann also mit eigenem Schatten auf einem Foto des leeren Raums stehen.
5. **Aus der finalen Kamera und einer weiteren prüfen.** Ein Sofa, das aus dem Blickwinkel des Exposés stimmt, kann vom Flur aus gesehen trotzdem durch eine Tür ragen.

## Was geht beim Staging mit 3D-Möbeln schief?

| Symptom                                                 | Ursache                                                 | Lösung                                                                            |
| ------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Das Stück scheint zu schweben                           | Ursprung nicht am Boden, oder ein kleiner Rest Anhebung | Ursprung an die Basis, Z auf die Bodenhöhe, Seitenansicht prüfen                  |
| Das Sofa wirkt zu groß für den Raum                     | Nach Augenmaß oder nur entlang einer Achse skaliert     | Gleichmäßig auf die Breite aus dem Datenblatt skalieren und anwenden              |
| Es schaut zur Wand                                      | Vorderseite nach dem Import nicht geprüft               | In der Vorderansicht um Z drehen und die Drehung anwenden                         |
| Schatten fallen in die falsche Richtung                 | Hauptlicht nicht dort, wo das Fenster ist               | Hauptlicht auf die Fensterseite des Raums setzen                                  |
| Das Holz wirkt wie Plastik                              | Rauheit und Licht zu hart für das Material              | Erst das Licht weicher machen; das Material in einer neutralen Studioszene prüfen |
| Ein Bein verschwindet im Teppich                        | Das Teppichmodell ist dicker als die Bodenebene         | Das Stück um die Teppichdicke anheben, nur wo es darauf steht                     |
| Das zweite Rendering zeigt eine Kollision mit einer Tür | Platzierung nur aus einer Kamera geprüft                | Jedes Stück vor dem Rendern in der Draufsicht prüfen                              |

Beheb die ersten drei in der Möbeldatei, nicht in der Raumszene. Ein korrigiertes Asset bleibt in jedem Raum korrigiert, in den du es setzt.

## Wie misst du, ob das Staging funktioniert?

Setz dir Ziele, die du prüfen kannst, bevor der Kunde etwas sieht. Jedes Stück sollte in der Seitenansicht auf dem Boden stehen, in der Draufsicht innerhalb des Raums liegen und innerhalb deiner eigenen Toleranz zum Datenblatt passen, etwa einen Zentimeter pro Maß.

Auf der geschäftlichen Seite zählst du die Korrekturschleifen pro Raum und die Zeit bis zu einem zweiten Stil desselben Raums. Eine Bibliothek vorbereiteter Assets sollte beides senken, denn ein Stilwechsel heißt dann nur noch, Stücke zu tauschen, die schon ausgerichtet, skaliert und geerdet sind.

## Wo passt ein Modell aus einem Foto hinein?

Stager haben oft nur ein Foto: den eigenen Sessel des Kunden, ein Vintage-Sideboard, eine Lampe aus dem Katalog eines Lieferanten. Easy Render macht aus einem Produktfoto eine GLB- und eine USDZ-Datei, dazu OBJ, FBX und BLEND als zusätzliche Exporte. Die Dateien durchlaufen dann dieselben Vorbereitungsschritte wie jedes Bibliotheksmodell.

Die Vorschau der Blickwinkel prüfst du kostenlos mit einem kostenlosen Konto, ohne Kreditkarte, und {{renderCredits}} Credits fallen erst an, wenn du das Modell baust; Tarife und Pakete stehen in den [Easy-Render-Preisen](/de/preise). Wie das Foto aussehen sollte, steht in [3D-Möbelmodell aus einem Foto](/de/ratgeber/3d-moebelmodell-aus-foto). Die anderen Wege, von Photogrammetrie bis zum 3D-Artist, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

Steht das Stück des Kunden vor dir und hast du ein iPhone Pro, erfasst ein Scan die echte Rückseite, statt sie abzuleiten. Lies, [wann sich ein LiDAR-Scan lohnt und wann ein Foto reicht](/de/ratgeber/lidar-iphone-oder-foto).

Bearbeitest du das Stück in Blender und musst es als GLB weitergeben, findest du die Exporteinstellungen in [GLB aus Blender exportieren](/de/ratgeber/blender-glb-exportieren). Boden, Licht und Kamera in Blender kann auch Claude setzen, wie [Blender MCP mit Claude](/de/ratgeber/blender-mcp-claude) zeigt.

## FAQ

### Kann ich Möbelmodelle aus einer Online-Bibliothek fürs Staging nutzen?

Ja, wenn die Lizenz kommerzielle Renderings abdeckt und das Modell für deinen Kameraabstand detailliert genug ist. Öffne es zuerst allein und prüf Vorderseite, Ursprung und Größe am Datenblatt des Herstellers. Bibliotheksmodelle stammen von vielen Autoren, rechne also damit, jedes vorzubereiten, bevor es in deine Staging-Bibliothek kommt.

### Brauche ich für jedes Stück exakte Maße?

Für die Stücke, die bestimmen, wie ein Raum wirkt, ja: Sofas, Betten, Esstische und Kleiderschränke. Nimm die Maße aus dem Datenblatt oder mit dem Maßband und skalier das Modell gleichmäßig auf die Breite. Kleine Accessoires wie Vasen oder Kissen müssen neben den gemessenen Stücken nur glaubwürdig wirken.

### Wie zeige ich einem Kunden zwei Stile desselben Raums?

Halt Raum, Kameras und Licht in einer Datei und leg die Möbel jedes Stils in eine eigene Collection. Wechsel die Collection und rendere aus denselben Kameras, damit sich zwischen den beiden Bildern nur die Möbel ändern und nichts an Licht oder Blickwinkel.

### Sollte ich fürs Staging in Cycles oder EEVEE rendern?

Nimm EEVEE, während du Möbel platzierst und die Kamera einstellst, denn es aktualisiert schnell. Rendere die finalen Bilder in Cycles, wenn Kontaktschatten und vom Boden zurückgeworfenes Licht zählen, was bei Möbeln meist der Fall ist. Vergleich ein Bild in beiden, bevor du dich für eine ganze Reihe von Räumen festlegst.
