---

group: "compress-glb"
topic: formats
title: "GLB komprimieren und nützliche Details behalten"
description: "GLB komprimieren Schritt für Schritt: prüfen, ob Geometrie oder Texturen die Datei schwer machen, diesen Teil verkleinern und im selben Viewer testen."
date: 2026-11-28
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "glb komprimieren"
cta: "Mach aus einem Produktfoto eine GLB, prüf vorher die kostenlose Vorschau und komprimiere die fertige Datei mit den Schritten aus diesem Ratgeber."
---

Um eine GLB zu komprimieren und nützliche Details zu behalten, findest du zuerst heraus, was sie schwer macht. Überwiegen die Bilder, verkleinerst du die Texturen, überwiegt das Mesh, vereinfachst und komprimierst du die Geometrie. Exportiere eine Kopie, vergleiche beide Dateien im selben Viewer und behalte die kleinere nur, wenn Kanten und Oberflächendetails standhalten.

![Illustration einer kompakten Tastatur, die linke Hälfte in echtem Kunststoff, die rechte in mattgrauem Ton unter einem weißen Drahtgitter, das zum Rand hin einfacher wird, vor dunklem Hintergrund](/blog/illustrations/compress-glb/hero.webp "Illustration, kein Easy-Render-Ergebnis: eine Tastatur, halb in Kunststoff und halb als Mesh aus Ton gezeichnet, das zu einer Seite hin Dreiecke verliert.")

## Was macht eine GLB-Datei groß?

Eine GLB enthält zwei Arten schwerer Daten: Geometrie und Bilder. Die Geometrie ist die Liste der Eckpunkte und Dreiecke, als einfache Zahlen gespeichert, solange keine Kompressionserweiterung genutzt wird. Die Bilder sind die Texturen, meist als JPEG, PNG oder WebP in der GLB abgelegt.

Unkomprimierte Geometrie kostet in einem typischen Export etwa 100 Bytes pro Dreieck. In unseren Tests mit Blender 5.2.3 trug eine Steinzeugvase 1.702.680 Bytes Geometrie für 16.708 Dreiecke, also etwa 102 Bytes pro Dreieck. Als wir 8.114 Dreiecke aus einem Couchtisch entfernten, sparten wir 824.112 Bytes, wieder etwa 102 Bytes pro Dreieck.

Diese Faustregel hilft, bevor du überhaupt ein Werkzeug öffnest. Ein Modell mit 100.000 Dreiecken trägt allein rund 10 MB Geometrie, und das ist schon das ganze Budget, das [Googles Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de) für AR unter Android empfiehlt.

Bei Texturen ist es umgekehrt. Dieselbe Vase hatte eine einzige WebP-Farbtextur mit 1024 Pixeln und 28.466 Bytes, unter 2 % der Datei. Ein PNG mit 4096 Pixeln derselben Oberfläche kann mehrere Megabyte wiegen, und dann überwiegen die Bilder.

| Teil der GLB               | Was seine Größe bestimmt                   | Typische erste Maßnahme                                |
| -------------------------- | ------------------------------------------ | ------------------------------------------------------ |
| Geometrie                  | Dreieckszahl, je etwa 100 Bytes            | Vereinfachen, dann mit Draco oder Meshopt komprimieren |
| Farbtextur                 | Pixelmaße und Bildformat                   | Auf 2048 oder 1024 verkleinern, dann WebP oder JPEG    |
| Roughness- und Normal-Maps | Anzahl der Maps und ihre Pixelmaße         | Stärker verkleinern als die Farbtextur                 |
| Animation                  | Keyframes pro Sekunde und animierte Knoten | Animation neu abtasten oder entfernen                  |

## Wie findest du heraus, was in deiner Datei überwiegt?

Öffne die Datei in einem Werkzeug, das ihre Bestandteile auflistet, bevor du etwas änderst. In der kostenlosen [Babylon.js Sandbox](https://sandbox.babylonjs.com/) zeigt der Inspector in seinen Statistiken unter anderem Eckpunkte, Flächen, Materialien und Texturen, und er öffnet auch komprimierte Dateien.

Auf der Kommandozeile gibt `gltf-transform inspect model.glb` aus [glTF Transform](https://gltf-transform.dev/cli) jedes Mesh und jede Textur mit ihrer Größe aus. Zähl die Texturgrößen zusammen und vergleiche sie mit der Gesamtgröße.

Unsere Regel: Machen die Texturen mehr als die Hälfte der Datei aus, fängst du mit ihnen an. Sonst beginnst du mit der Geometrie, weil die Arbeit an den Texturen die Zahl kaum bewegt.

## Was hat das Vereinfachen bei einem Modell verändert?

Wir haben unseren Couchtisch in Blender 5.2.3 importiert und zweimal mit denselben GLB-Einstellungen exportiert. Ein Decimate-Verhältnis von 0,5 reduzierte 16.228 Dreiecke auf 8.114. Die beiden Exporte gingen von 1.687.180 auf 863.068 Bytes zurück, etwa 49 % weniger.

Das sind die Größen der beiden Blender-Exporte. Die GLB auf unserer Website nutzt eine eigens aufbereitete Kodierung und ist deshalb ein anderer Ausgangswert.

![Ausgangsexport](/blog/figures/compress-glb/coffee-baseline-quarter.jpg "Ausgangsexport: 16.228 Dreiecke, in Blender neu geöffnet.")
![Dieselbe Kamera nach dem Vereinfachen](/blog/figures/compress-glb/coffee-decimated-quarter.jpg "Vereinfachter Export: 8.114 Dreiecke, mit derselben Kamera und demselben Licht gerendert.")

Die halbe Dreieckszahl hat die Datei fast halbiert, die Geometrie war also der schwere Teil. Die runde Platte behielt ihren Umriss, dieses Modell hatte also Dreiecke übrig. Ein Stuhl mit dünnen Sprossen hätte weniger Spielraum, weil jede Sprosse ihre Dreiecke braucht, um rund zu bleiben.

## Wie vereinfachst du die Geometrie in Blender?

Die Bezeichnungen stehen hier so, wie sie in der englischen Oberfläche von Blender heißen.

1. Öffne die GLB und speichere eine bearbeitbare Kopie des Projekts.
2. Wähl das Objekt aus, füge einen Decimate-Modifier hinzu und wähle Collapse. In unserem Vergleich haben wir ein Verhältnis von 0,5 verwendet.
3. Dreh das Ergebnis und prüf Rand und Stützen. Wende den Modifier auf der Lieferkopie an, bevor du exportierst.
4. Exportiere eine neue GLB mit denselben Einstellungen wie beim Ausgangsexport. Öffne beide Dateien im Ziel-Viewer und vergleiche Übertragungsgröße und Geometrie.

Das [Blender-Handbuch zum Decimate-Modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) erklärt die beiden anderen Modi. Collapse passt zu den meisten Produktmodellen, weil es zuerst dort Dreiecke entfernt, wo die Oberfläche flach ist. Welche Kanten Geometrie bleiben sollten und was in eine Normal Map wandert, zeigt [Low Poly vs High Poly](/de/ratgeber/low-poly-vs-high-poly).

Derselbe Schritt geht auf der Kommandozeile mit `gltf-transform simplify model.glb out.glb --ratio 0.5`. Vereinfachen verringert nur die Zahl der Dreiecke. Jedes kostet weiter seine vollen 100 Bytes, bis du die Geometrie auch komprimierst.

## Wie komprimierst du die verbleibende Geometrie?

Zwei glTF-Erweiterungen speichern Eckpunkte mit weit weniger Bytes. Draco, `KHR_draco_mesh_compression`, liefert die kleinsten Dateien. Meshopt, `EXT_meshopt_compression`, ist etwas größer, wird auf Handys aber schneller dekodiert.

In glTF Transform ist das jeweils ein Befehl: `gltf-transform draco model.glb out.glb` oder `gltf-transform meshopt model.glb out.glb`. Unsere Messungen an einem Nachttisch mit 69.910 Dreiecken stehen im Ratgeber [was eine GLB-Datei ist](/de/ratgeber/glb-datei), wo Draco die Datei um 82 % verkleinerte.

Beide brauchen einen Viewer, der sie dekodieren kann. Googles model-viewer und three.js lesen beide, die Dokumentation von Scene Viewer nennt dagegen keine der beiden. Muss eine Datei überall öffnen, behältst du neben der komprimierten eine einfache Kopie.

## Wie verkleinerst du die Texturen, ohne die Maserung zu verlieren?

Erst verkleinern, dann das Format ändern. Eine Textur mit 4096 Pixeln zeigt auf einem Handydisplay selten mehr Details als eine mit 2048, und die Datei schrumpft auf etwa ein Viertel. In glTF Transform: `gltf-transform resize model.glb out.glb --width 2048 --height 2048`.

Danach wandelst du die Bilder mit `gltf-transform webp out.glb small.glb` um, das die Erweiterung `EXT_texture_webp` schreibt. Bei Fotos von Holz, Stoff oder Stein ist WebP meist deutlich leichter als PNG. PNG behältst du nur für Maps mit Transparenz, die der Viewer verarbeitet.

Die Dateigröße ist nur die Hälfte der Texturkosten. Einmal geladen, wird eine Textur mit 4 Bytes pro Pixel in den Grafikspeicher dekodiert, egal in welchem Format sie kam.

| Texturgröße | Dekodiert im Speicher | Mit Mipmaps (etwa ein Drittel mehr) |
| ----------- | --------------------- | ----------------------------------- |
| 1024 × 1024 | 4 MB                  | 5,3 MB                              |
| 2048 × 2048 | 16 MB                 | 21,3 MB                             |
| 4096 × 4096 | 64 MB                 | 85,3 MB                             |

Unsere Vasentextur hatte auf der Festplatte 28.466 Bytes und dekodiert 4 MB. Die [Erweiterung KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu) hält Texturen auch im Grafikspeicher komprimiert. Das zählt auf älteren Handys, wenn eine Seite mehrere Modelle zeigt.

## Wie wählst du die nächste Optimierung?

| Was überwiegt                           | Erste Änderung                                                      | Wie du prüfst                                              |
| --------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------- |
| Bilddaten                               | Texturmaße verringern oder eine unterstützte Texturkodierung wählen | Maserung und Material im Ziel-Viewer prüfen                |
| Mesh-Puffer                             | Eine neue Kopie vereinfachen und mit der Quelle vergleichen         | Silhouetten, Löcher und dünne Stützen ansehen              |
| Mehrere Objekte wiederholen Materialien | Gleiche Materialien in einer Lieferkopie zusammenführen             | Optisches Ergebnis und echte Übertragungsgröße vergleichen |
| Ein Web-Viewer lehnt die Datei ab       | Unterstützte Erweiterungen prüfen, bevor du die Geometrie änderst   | Auf der Zielseite und dem Zielgerät neu öffnen             |

Für einen schnellen ersten Durchgang mit einem einzigen Befehl verkettet `gltf-transform optimize model.glb out.glb --texture-compress webp` mehrere dieser Schritte. Prüf das Ergebnis so sorgfältig wie ein manuelles.

## Was solltest du vor dem Veröffentlichen prüfen?

| Symptom                             | Nächster Schritt                                                 |
| ----------------------------------- | ---------------------------------------------------------------- |
| Beschriftungen werden unscharf      | Texturauflösung wiederherstellen, bevor du die Geometrie änderst |
| Kanten an den Beinen verändern sich | Das Vereinfachen abschwächen                                     |
| Die neue Datei öffnet nicht         | Benötigte Erweiterungen und die Ausgabe des Validators prüfen    |
| Rundungen wirken kantig             | Mit Normalen neu exportieren oder weniger vereinfachen           |

Lass den [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) über die neue Datei laufen und öffne sie dann auf der echten Seite und auf einem Handy. Dreh sie langsam und sieh dir die Details an, die Käufer heranzoomen würden, etwa einen Griff, eine Naht oder ein aufgedrucktes Etikett.

Hat deine Seite noch keinen Viewer, bekommst du in der [Anleitung zum Einbinden eines 3D-Modells](/de/ratgeber/3d-modell-in-website-einbinden) den Code zum Einfügen. Sie erklärt auch die Fehlermeldungen im Browser, wenn das Modell nicht lädt.

Das Verpacken ist kein Kompressionsschritt. Eine GLB und dasselbe Modell als getrennte glTF-Dateien wiegen fast gleich viel, wie [GLB vs. glTF](/de/ratgeber/glb-vs-gltf) an einer Vase zeigt.

Wenn du noch überlegst, wie du überhaupt zu einem Modell kommst, vergleicht [ein 3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die Wege. Easy Render erstellt aus einem Produktfoto eine GLB und eine USDZ, auf Wunsch auch OBJ, FBX und BLEND, mit einer kostenlosen Vorschau aus allen Blickwinkeln, bevor du Credits für das fertige Modell ausgibst. Was das kostet, steht auf der [Easy-Render-Preisseite](/de/preise).

## FAQ

### Wie klein sollte eine GLB sein?

Richte dich nach dem Upload-Limit des Ziels und leg ein Download-Budget für die echte Seite und das echte Gerät fest. Vergleiche, wie schnell das Modell bedienbar ist und ob die wichtigen Details sichtbar bleiben. Unser kleinerer Export lag unter einem Megabyte, aber andere Produkte und Texturen brauchen ihren eigenen Test.

### Heißen weniger Dreiecke immer weniger Bytes?

Die Dreieckszahl sagt dir, wie viel Geometrie vorhanden ist, aber auch Texturen und die Kodierung der Puffer bestimmen die Dateigröße. Machen Bilder den Großteil der Bytes aus, arbeitest du zuerst an ihnen. Vergleiche die vollständigen Downloads vorher und nachher mit denselben Exporteinstellungen im selben Viewer.

### Solltest du Draco oder Meshopt verwenden?

Draco, wenn der kleinste Download am meisten zählt und jeder Ziel-Viewer es dekodieren kann. Meshopt, wenn das Modell auf Handys schnell öffnen soll, weil es schneller dekodiert wird. Keines von beiden liest jeder Viewer, behalte also eine unkomprimierte Kopie für Plattformen, die eine einfache GLB verlangen.

### Solltest du die Quelldatei überschreiben?

Nein, behalte die Quelle und notiere die Exporteinstellungen. Teste eine separate Lieferdatei, damit du Details wiederherstellen kannst, ohne die ursprüngliche Modellierung zu wiederholen. Prüf die komprimierte GLB im echten Ziel-Viewer, um sicherzugehen, dass Texturen und Details klar und vollständig erscheinen.
