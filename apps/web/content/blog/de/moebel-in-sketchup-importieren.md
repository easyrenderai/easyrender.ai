---

group: "import-furniture-models-into-sketchup"
topic: formats
title: "GLB in SketchUp importieren: Möbel Schritt für Schritt"
description: "Eine Möbel-GLB in SketchUp bringen: welche Version sie importiert, die Schritte, Prüfungen für Größe und Material und der Weg zur Komponente."
date: 2026-12-15
updated: 2026-12-15
author: Jorge Rodríguez
authorType: person
keyword: "glb in sketchup importieren"
cta: "Du brauchst ein SketchUp-taugliches Modell eines Möbels, von dem du nur ein Foto hast? Lade das Foto hoch und prüf zuerst die kostenlose Vorschau der Blickwinkel."
---

Um die GLB eines Möbels in SketchUp zu importieren, nimmst du die Desktop-App mit einem Pro- oder Studio-Abo ab Version 2024: Wähl Datei → Importieren, such die GLB aus und lass den Zeichnungsursprung beibehalten. Prüf, ob das Stück aufrecht steht und zum Datenblatt passt, und mach es dann zu einer Komponente mit den Achsen an der Basis.

![Illustration einer niedrigen Bank mit Rückenlehne, die linke Hälfte mit salbeigrünem Polster, die rechte in grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/import-furniture-models-into-sketchup/hero.webp "Illustration, kein Easy-Render-Ergebnis: eine gepolsterte Bank, halb in ihrem Stoff und halb als das Drahtgitter gezeichnet, das SketchUp beim Import bekommt.")

## Welches SketchUp kann ein GLB-Möbelmodell importieren?

GLB ist die binäre Form von glTF, dem Format, in dem die meisten Möbelmodelle heute ankommen: eine Datei mit Geometrie, Materialien und Texturen. SketchUp hat es spät aufgenommen, die Antwort hängt also von Version und Abo ab.

Die [Release Notes zu SketchUp Desktop 2024.0](https://help.sketchup.com/en/release-notes/sketchup-desktop-20240) kündigten Import und Export für glTF und USDZ an. SketchUps [Tabelle der unterstützten Formate](https://help.sketchup.com/en/sketchup/using-sketchup-data-other-modeling-programs-or-tools) führt glTF und USDZ unter den Abos Pro und Studio, COLLADA (.dae) und 3DS unter Go, Pro und Studio.

| Dein SketchUp                     | Was es für ein Möbelmodell importiert             | Weg                                                      |
| --------------------------------- | ------------------------------------------------- | -------------------------------------------------------- |
| Desktop, Pro oder Studio, ab 2024 | GLB                                               | Datei → Importieren, dann die GLB                        |
| Desktop, älter als 2024           | COLLADA (.dae), 3DS                               | Die GLB zuerst in COLLADA umwandeln                      |
| SketchUp for Web, im Abo          | .skp, .stl, .dwg, .dxf, .dae, .kmz, .3ds und mehr | COLLADA, gezippt mit dem Texturordner                    |
| SketchUp Free im Browser          | .skp, .jpg, .png                                  | Das Modell in einer Desktop-Kopie öffnen, .skp speichern |

Die Spalte für das Web stammt von der [Seite zur Dateiverwaltung von SketchUp for Web](https://help.sketchup.com/en/sketchup-web/file-management), die kein glTF aufführt. Für eine DAE sollst du dort die Texturen in einen Ordner legen, diesen Ordner mit dem Modell zippen und das ZIP importieren.

![Drei SketchUp-Wege: Desktop Pro oder Studio importiert eine GLB, SketchUp for Web im Abo nimmt eine gezippte COLLADA-Datei mit Texturen, SketchUp Free nimmt nur eine .skp; alle drei enden mit Komponente erstellen](diagram:sketchup-import-routes "Diagramm: die Datei, die jedes SketchUp für ein Möbelmodell nimmt. Alle drei Wege enden gleich, mit dem Modell als Komponente.")

## Was solltest du in der GLB vor dem Import prüfen?

Öffne die GLB zuerst für sich, damit du weißt, wie sie richtig aussieht, bevor SketchUp ins Spiel kommt. Jeder glTF-Viewer im Browser reicht dafür, auch der 3D-Viewer von Easy Render, der die Datei öffnet, ohne sie hochzuladen.

1. **Schau sie aufrecht und von vorn an.** Die [glTF-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) legt +Y als oben fest, die Front eines Objekts zeigt nach +Z, und alle Längen sind in Metern. Eine sauber gebaute Möbeldatei steht im Viewer auf ihren Füßen.
2. **Kenne ihre Maße.** Leg dir Breite, Tiefe und Höhe aus dem Datenblatt des Herstellers bereit. Du prüfst das importierte Stück daran, nicht am Viewer.
3. **Prüf das Texturformat.** Das Kern-glTF nennt PNG und JPEG als Bildformate. Eine fürs Web optimierte GLB kann über eine Erweiterung WebP-Texturen tragen; importiert SketchUp so eine Datei ohne Farbe, exportier sie neu mit JPEG-Texturen.
4. **Zähl die Dreiecke.** Ein Stück, das du oft platzierst, vervielfacht sich. Die GLB des Nachttischs, die wir für die Prüfung unten genutzt haben, hat 69.910 Dreiecke, acht davon in einer Szene sind also rund 560.000.

![Ein Nachttisch mit zwei Schubladen aus braunem Holz, aufrecht auf grauem Boden, schräg von vorn gesehen mit den Schubladenfronten rechts, in Blender gerendert](/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp "Blender-5.2.3-Rendering der Easy-Render-GLB des Nachttischs, unverändert importiert: Er steht aufrecht mit dem Sockel auf der Bodenebene, die Referenz für den Vergleich mit dem, was SketchUp nach dem Import zeigt.")

## Wie importierst du eine GLB Schritt für Schritt in SketchUp?

Diese Schritte folgen SketchUps [Anleitung zur Arbeit mit glTF-Dateien](https://help.sketchup.com/de/sketchup/working-gltf-files) in der Desktop-App.

1. **Eine Datei mit metrischer Vorlage starten.** Stell unter Fenster → Modellinformationen → Einheiten die Längeneinheit ein, die du mit Kunden nutzt, für Möbel Zentimeter oder Millimeter. In dieser Einheit vergleichst du später das importierte Stück.
2. **Datei → Importieren wählen.** Such die `.glb`-Datei aus und öffne die Optionen.
3. **Preserve Drawing Origin aktiviert lassen.** So heißt die Option in SketchUps deutscher Hilfe, mit dem Zusatz „Zeichnungsursprung beibehalten“. Sie ist standardmäßig an und nutzt den Ursprung, der in der Datei gespeichert ist. Schalt sie nur aus, wenn du das Stück mit dem Cursor platzieren willst.
4. **Importieren und platzieren.** Umkreis das Stück einmal in einem schattierten Stil mit Texturen.
5. **Die Größe prüfen.** Miss Breite, Tiefe und Höhe mit dem Maßband. Weichen sie vom Datenblatt ab, skalier das Modell gleichmäßig mit dem Werkzeug Skalieren: Zieh an einem Eckgriff und tipp den Faktor ein, gemessene Breite geteilt durch importierte Breite.
6. **Die Ausrichtung prüfen.** Liegt das Stück auf dem Rücken, dreh es mit dem Werkzeug Drehen um 90 Grad um die rote Achse. Schaut es zur Wand, dreh es um die blaue Achse.

Kommt die GLB von Easy Render und hast du vorher Breite, Tiefe oder Höhe im Tab „Größe“ eingetragen, kommt sie in dieser Größe an. Schritt 5 ist dann nur noch eine Kontrolle.

Speichere diese Datei als saubere Vorlage des Stücks. Alles danach, von Komponenten bis zu Materialänderungen, passiert an einer Kopie.

## Wie machst du das Möbel zu einer wiederverwendbaren Komponente?

Erst eine Komponente macht ein Möbelmodell in SketchUp nützlich: zehnmal platzieren, eines bearbeiten, und alle zehn ändern sich. SketchUps Anleitung zum [Erstellen einer einfachen Komponente](https://help.sketchup.com/en/sketchup/creating-basic-component) beschreibt den Dialog, den du dafür brauchst.

1. **Das importierte Modell auswählen und Bearbeiten → Komponente erstellen wählen.**
2. **Unter Definition benennen.** Nimm Produkt und Ausführung, etwa „Bank Eiche Leinen salbei“, und trag die SKU unter Beschreibung ein.
3. **Die Komponentenachsen festlegen.** Leg den Ursprung an eine hintere Ecke am Boden, die rote Achse entlang der Rückseite und die blaue nach oben. Diese Ecke ist der Einfügepunkt, den du an Wand und Boden einrasten lässt.
4. **Kleben an: Horizontal einstellen.** Das Stück haftet dann beim Verschieben an Böden und anderen horizontalen Flächen.
5. **Auswahl durch Komponente ersetzen aktiviert lassen** und auf Erstellen klicken.

![Ein Sideboard als Quader mit den Komponentenachsen an seiner hinteren unteren Ecke: eine Achse entlang der Breite, eine entlang der Tiefe, eine nach oben für die Höhe](diagram:component-insertion-point "Diagramm: wo die Komponentenachsen eines Möbels hingehören. Mit dem Ursprung an der hinteren Ecke am Boden rastet jede Kopie mit einer Bewegung an Wand und Boden ein.")

## Was passiert beim Import mit den Materialien?

Der glTF-Import von SketchUp übersetzt das PBR-Material in SketchUps eigenes. Laut Hilfeseite setzt er die diffuse Farbe aus dem Material, gibt texturierten Materialien eine rein weiße diffuse Farbe und übernimmt Werte und Maps für Metallic, Rauheit und Umgebungsverdeckung, dazu Normal- und Emissions-Maps.

| Was du nach dem Import siehst                   | Was es bedeutet                                       | Was du tust                                                    |
| ----------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------- |
| Holzmaserung und Stoff sehen wie erwartet aus   | Die Basisfarb-Textur ist angekommen                   | Nichts; einmal in einem texturierten Stil prüfen               |
| Das Stück ist einfach weiß                      | Die Farbtextur wurde nicht geladen                    | Texturformat prüfen; mit JPEG-Texturen neu exportieren         |
| In einer Render-Engine zu glänzend oder zu matt | Rauheit oder Metallic werden dort anders gelesen      | Das Material im Renderer anpassen, nicht in der Quelldatei     |
| Farben wirken blasser als im Viewer             | Die beiden Programme beleuchten die Szene verschieden | Unter neutralem Licht vergleichen, bevor du die Textur änderst |

Ändere Materialien innerhalb der Komponente, damit jede Kopie des Stücks im Modell mitzieht.

## Was geht beim Import von Möbeln in SketchUp schief?

| Symptom                                    | Ursache                                                              | Lösung                                                                           |
| ------------------------------------------ | -------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Kein glTF unter den Dateitypen beim Import | Web- oder Go-Abo, oder Desktop älter als 2024                        | Eine Desktop-Kopie mit Pro oder Studio nutzen, oder über COLLADA gehen           |
| Das Stück landet weit weg von den Achsen   | Der Ursprung der Datei liegt weit vom Modell entfernt                | Ohne beibehaltenen Zeichnungsursprung neu importieren und von Hand platzieren    |
| Es liegt auf dem Rücken                    | Eine Hochachse wurde bei einer Umwandlung geändert                   | Um 90 Grad um die rote Achse drehen, dann die Komponente erstellen               |
| Es ist viel zu groß oder zu klein          | Einheiten bei einer Umwandlung verloren, oder nach Augenmaß skaliert | Mit dem Werkzeug Skalieren gleichmäßig auf die Breite aus dem Datenblatt bringen |
| Eine DAE kommt im Web ohne Texturen        | Texturen nicht mit dem Modell gezippt, oder falsche Pfade            | Modell und Texturordner zusammen zippen und das ZIP importieren                  |
| SketchUp wird mit vielen Stühlen langsam   | Viele Kopien eines dichten Netzes                                    | Komponenten nutzen, ausblenden, was die Kamera nicht sieht, oder vereinfachen    |

Brauchst du COLLADA, exportier es aus einem Programm, das das Format noch schreibt. Blender 5.2, mit dem wir die Prüfung oben gemacht haben, führt COLLADA in den [Import- und Exportformaten seines Handbuchs](https://docs.blender.org/manual/en/5.2/files/import_export.html) nicht mehr auf.

Hat der Lieferant nur eine OBJ, [öffne sie, prüf Farbe und Größe und speicher sie als GLB](/de/ratgeber/obj-datei), bevor du sie importierst.

Um eine dichte Datei vor dem Import zu verschlanken, vergleicht [GLB komprimieren](/de/ratgeber/glb-komprimieren) die Reduktion von Geometrie und Texturen mit gemessenen Ergebnissen. Wo du Dreiecke sparen kannst, ohne den Umriss zu verlieren, zeigt [Low Poly vs High Poly](/de/ratgeber/low-poly-vs-high-poly).

Wo GLB, USDZ, OBJ und FBX jeweils hinpassen, erklärt [3D-Dateiformate im Überblick](/de/ratgeber/3d-dateiformate). Verlangt jemand statt der GLB eine OBJ oder FBX, hilft [OBJ oder FBX](/de/ratgeber/obj-vs-fbx) bei der Wahl.

## Woran erkennst du, dass der Import geklappt hat?

Mach in SketchUp drei Prüfungen, bevor das Stück in ein Projekt geht:

1. **Größe.** Breite, Tiefe und Höhe, mit dem Maßband gemessen, passen innerhalb deiner Toleranz zum Datenblatt, etwa auf einen Zentimeter.
2. **Kontakt.** Das Stück steht auf der Grundebene, die Füße berühren sie.
3. **Einfügen.** Eine neue Kopie, aus dem Fenster Komponenten gezogen, rastet mit ihrer hinteren Ecke an Boden und Wand ein.

Bestehen alle drei, ist das Stück bereit für einen Grundriss, eine Kundenpräsentation oder einen gestagten Raum. Wie du es glaubwürdig in einen gerenderten Raum setzt, beschreibt [3D-Möbel fürs Home Staging](/de/ratgeber/3d-moebel-home-staging).

## Woher bekommst du eine GLB eines Möbels, von dem du nur ein Foto hast?

Planer haben oft das vorhandene Sofa eines Kunden oder ein Lieferantenfoto und kein Modell. Easy Render macht aus einem Produktfoto eine GLB- und eine USDZ-Datei, dazu OBJ, FBX und BLEND als zusätzliche Exporte. Die Vorschau der Blickwinkel prüfst du kostenlos mit einem kostenlosen Konto, ohne Kreditkarte, und {{renderCredits}} Credits fallen erst an, wenn du das Modell baust.

Was Tarife und Pakete kosten, zeigen die [Easy-Render-Preise](/de/preise). Die GLB durchläuft dann dieselben Schritte für Import, Größenprüfung und Komponente wie jede andere Datei. Andere Wege zum Modell, vom 3D-Artist bis zur Photogrammetrie, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

## FAQ

### Kann jede SketchUp-Version eine GLB-Datei importieren?

Nein. Der glTF-Import kam mit SketchUp Desktop 2024.0, und SketchUp führt glTF unter den Abos Pro und Studio. SketchUp for Web nennt glTF nicht unter seinen Importformaten, im Web bringst du also eine COLLADA-Datei, gezippt mit ihren Texturen, oder öffnest die GLB zuerst in einer Desktop-Kopie.

### Kann ich Möbelmodelle aus dem 3D Warehouse oder einer Bibliothek nutzen?

Ja, wenn die Lizenz deine Nutzung erlaubt. Importier das Modell zuerst in eine leere Datei und prüf Größe, Ausrichtung und Zahl der Dreiecke, bevor es in ein Kundenprojekt geht. Bibliotheksmodelle stammen von vielen Autoren, rechne also damit, bei jedem die Komponentenachsen zu setzen und es umzubenennen.

### Warum kommt mein Modell in der falschen Größe an?

Meist hat ein Umwandlungsschritt die Einheiten falsch gelesen, oder das Modell wurde nie auf das echte Stück skaliert. glTF speichert Meter, ein Schritt, der sie als Zoll oder Zentimeter liest, ändert also die Größe. Miss die Breite mit dem Maßband, vergleich sie mit dem Datenblatt und skalier das ganze Stück gleichmäßig um das Verhältnis.

### Sollte ich das importierte Modell auflösen?

Nicht bei Möbeln, die du mehr als einmal platzierst. Mach stattdessen eine Komponente daraus, damit jede Kopie eine Definition und einen Satz Materialien teilt. Lös es nur auf, wenn du die Geometrie selbst bearbeiten musst, und erstell danach wieder eine Komponente mit den Achsen an der Basis.
