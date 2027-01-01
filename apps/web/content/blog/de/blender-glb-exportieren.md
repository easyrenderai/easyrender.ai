---

group: "blender-export-glb"
topic: formats
title: "GLB aus Blender exportieren, mit Texturen"
description: "So exportierst du eine GLB mit Texturen aus Blender: Materialaufbau und Exporteinstellungen, die funktionieren, die Kontrolle danach und fehlende Farben."
date: 2026-12-04
updated: 2026-12-04
author: Jorge Rodríguez
authorType: person
keyword: "blender glb exportieren"
cta: "Noch keine Blender-Szene zum Exportieren? Lade ein Produktfoto hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor eine GLB entsteht."
---

Um aus Blender eine GLB mit Texturen zu exportieren, verbindest du deine Bild-Maps mit einem Principled-BSDF-Material, wählst **File → Export → glTF 2.0** und stellst das Format auf **glTF Binary (.glb)**. Importier die Datei in eine neue Blender-Szene, bevor du sie weitergibst. Öffnet sich das Modell ohne Farbe, prüf zuerst die Verbindung zu **Base Color**.

![Illustration eines kleinen Regallautsprechers, die linke Hälfte blaugrau lackiert, die rechte aus grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/blender-export-glb/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Lautsprecher, zur Hälfte in seiner Lackierung, zur Hälfte als das Drahtgitternetz gezeichnet, das ein GLB-Export enthält.")

Die Menü- und Feldnamen stehen hier so, wie sie in der englischen Oberfläche von Blender heißen. Arbeitest du mit deutscher Oberfläche, findest du sie an derselben Stelle.

## Was bereitest du vor dem Export vor?

Eine GLB enthält Dreiecke, Materialien, Texturen und Animationen, aber nichts, was Blender nur zur Laufzeit berechnet. Laut [Handbuch des glTF-Exporters von Blender](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) werden Vierecke und N-Gons beim Export zu Dreiecken, und Kurven und andere Nicht-Mesh-Daten musst du vorher in Meshes umwandeln.

1. **Wandle um, was kein Mesh ist.** Text, Kurven und Metaballs brauchen **Object → Convert → Mesh**, sonst fehlen sie in der Datei.
2. **Wende Rotation und Skalierung an.** Drück auf jedem Objekt **Strg+A → All Transforms**, damit die exportierte Datei keine verirrte Drehung und keine Skalierung von 0,01 mitschleppt.
3. **Prüf die Flächenrichtung.** Im Edit Mode korrigiert **Mesh → Normals → Recalculate Outside** Flächen, die nach innen zeigen und in einem Viewer als schwarze Flecken erscheinen.
4. **Benenn Objekte und Materialien.** Klare Namen machen die reimportierte Datei leicht prüfbar und das glTF lesbar, falls jemand hineinschaut.
5. **Speichere eine Kopie der `.blend`-Datei.** Die GLB ist eine Lieferdatei, die bearbeitbare Szene behältst du für die nächste Änderung.

## Welche Materialeinstellungen überstehen den Export?

Wechsle in den Arbeitsbereich **Shading** und wähl das Objekt aus. Prüf im Shader Editor, ob ein **Principled BSDF** den Material Output speist, und geh dann jede Map anhand der Tabelle durch.

| Map                    | Wo sie angeschlossen wird                                  | Was du prüfst                                              |
| ---------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| Grundfarbe             | Image Texture an **Base Color**                            | Das richtige Farbbild, mit UV-Koordinaten                  |
| Normal                 | Image Texture über einen **Normal Map**-Node an **Normal** | Bild auf **Non-Color**, Node auf Tangent Space belassen    |
| Metallic und Roughness | Grüner Kanal an Roughness, blauer Kanal an Metallic        | Bild auf **Non-Color**, Kanäle richtig getrennt            |
| Ambient Occlusion      | Roter Kanal in einen **glTF Material Output**-Node         | Optional: Blender zeigt sie nicht an, die Datei behält sie |

Das Handbuch empfiehlt, eine gepackte Map mit einem **Separate Color**-Node zu trennen und Grün an Roughness, Blau an Metallic zu führen. Das entspricht dem Aufbau von glTF, also kann der Exporter das Bild unverändert übernehmen, statt es neu zu berechnen.

Hängt ein Material an prozeduralem Rauschen oder an Nodes, die der Exporter nicht lesen kann, backst du das Aussehen zuerst in Bild-Maps und verbindest diese Bilder wie oben. Das [Bake-Panel von Cycles](https://docs.blender.org/manual/en/5.2/render/cycles/baking.html) backt Farbe, Normal und Roughness. Teste ein Material, bevor du alle umbaust.

## Welche Exporteinstellungen nimmst du?

Öffne **File → Export → glTF 2.0 (.glb/.gltf)**. Diese Einstellungen nutzen wir für einen ersten Export eines Produktmodells, alle Namen so, wie sie im Exportfenster stehen.

| Bereich        | Einstellung      | Wert für einen ersten Export                        |
| -------------- | ---------------- | --------------------------------------------------- |
| Format         | Format           | glTF Binary (.glb)                                  |
| Include        | Selected Objects | An, nachdem du alles ausgewählt hast, was mit soll  |
| Transform      | +Y Up            | An, die Konvention von glTF                         |
| Data, Mesh     | Apply Modifiers  | An, damit die Datei das Mesh enthält, das du siehst |
| Data, Mesh     | UVs und Normals  | An                                                  |
| Data, Material | Materials        | Export                                              |
| Data, Material | Images           | Automatic, oder JPEG für kleinere Dateien           |
| Compression    | Draco            | Aus für den ersten Test                             |

Zwei Einstellungen verdienen einen Hinweis. Wählst du WebP für die Bilder, warnt das Handbuch, dass jede Textur als WebP ohne PNG- oder JPEG-Rückfall gespeichert wird, prüf also, ob dein Viewer das liest. **Remember Export Settings** speichert das Fenster in der `.blend`-Datei, damit der nächste Export identisch ausfällt.

## Wie exportierst und prüfst du die GLB?

1. **Wähl aus, was geliefert wird.** Nimm jedes Mesh mit, das in die Datei soll, und sieh dir die wichtigsten Details in Material Preview an.
2. **Exportier binär.** Nutz die Einstellungen oben und speichere die `.glb`-Datei.
3. **Öffne nur die GLB erneut.** Leg sie allein in einen leeren Ordner, starte eine neue Blender-Szene und nutz **File → Import → glTF 2.0**. Prüf in Material Preview beide Seiten, Nähte, Logos und transparente Teile.
4. **Prüf die Struktur.** Zieh die Datei in den [Khronos glTF Validator](https://github.khronos.org/glTF-Validator/), der Fehler und Warnungen im Asset selbst meldet.
5. **Teste dort, wo sie genutzt wird.** Öffne dieselbe Datei in dem Viewer, den deine Käufer sehen, mit dessen eigener Beleuchtung.

Der Validator prüft die Struktur, nicht das Aussehen, deshalb bleibt Schritt 5 wichtig. Für einen Shop testest du zuerst ein einzelnes Produkt im Entwurf, wie es [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify) beschreibt.

## Warum öffnet sich die GLB ohne Farbtextur?

In Blender 5.2.3 LTS haben wir einen vorhandenen Stuhl von Easy Render zweimal neu exportiert. Für den zweiten Export haben wir in einer Kopie des Materials nur das Base-Color-Bild getrennt.

Beide Dateien ließen sich einzeln mit 24.268 Polygonen reimportieren. Die zweite Datei enthielt noch ein Bild, aber ihr Material verwies auf keine Textur für die Grundfarbe.

![Zwei Blender-Renderings desselben Stuhls, links mit der originalen Farbtextur, rechts die Testkopie](/blog/figures/blender-export-glb/base-color-test.webp "Blender-Renderings zweier reimportierter GLB-Dateien mit derselben Kamera und demselben Licht. Links mit verbundener Farbtextur, rechts eine Testkopie, bei der die Verbindung zum Base-Color-Bild vor dem Export entfernt wurde.")

| Aus dem eigenen Ordner neu geöffnet | Eingebettete Bilder | Textur für die Grundfarbe verknüpft |
| ----------------------------------- | ------------------- | ----------------------------------- |
| Originalmaterial                    | 2                   | Ja                                  |
| Kopie mit getrenntem Farbeingang    | 1                   | Nein                                |

Die Zahl der eingebetteten Bilder allein beweist nicht, dass die richtige Map verbunden ist. Prüf das Material in der neu geöffneten Datei und such nach den Fotodetails, die du erwartest, oder lies die Verweise im JSON gegen die [Materialspezifikation von glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#metallic-roughness-material).

## Was korrigierst du, wenn der Export anders aussieht?

| Symptom                                                | Was du prüfst                                      | Was du testweise änderst                                                             |
| ------------------------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Ein Teil ist weiß oder flach                           | Farbbild oder Materialslot fehlt                   | Base Color neu verbinden und den Materialslot des Meshes prüfen                      |
| Details wirken falsch herum geprägt                    | Konvention der Normal Map oder Node-Aufbau         | Tangent Space behalten; bei einer DirectX-Map den grünen Kanal (Y) invertieren       |
| Das Material wirkt zu glänzend oder metallisch         | Kanäle für Roughness und Metallic oder Farbraum    | Grün an Roughness, Blau an Metallic, beide als Non-Color                             |
| Ein Logo verrutscht oder wiederholt sich               | Auswahl der UV-Map und Mapping-Node                | Aktive UV-Map bestätigen, dann die Transformation im Viewer testen                   |
| Ein Teil fehlt                                         | Auswahl oder eine Kurve, die nie umgewandelt wurde | In ein Mesh umwandeln, zur Auswahl hinzufügen und neu exportieren                    |
| Das Modell ist winzig, riesig oder liegt auf der Seite | Nicht angewendete Skalierung oder Rotation         | All Transforms anwenden und +Y Up eingeschaltet lassen                               |
| Die ausgeschnittene Kante eines Etiketts wirkt massiv  | Alpha-Verbindung                                   | Alpha des Bildes über **Math → Round** führen; der Alpha-Modus wird `MASK`           |
| Du siehst das Innere eines dünnen Teils                | Einstellung Backface Culling                       | Backface Culling ausgeschaltet lassen, damit das Material zweiseitig exportiert wird |

Ändere pro Export nur eine Variable, und wenn mehrere Dateien scheitern, fang mit der einfachsten an, die das Problem zeigt. Die Abschnitte des Handbuchs zu [Normal Maps](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#normal-map) und [Alpha-Modi](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#alpha-modes) behandeln die letzten Fälle im Detail.

## Wie leicht sollte die GLB sein?

Die Größe hängt davon ab, wohin die Datei geht. Shopifys [Briefing für 3D-Modelle](https://help.shopify.com/de/manual/products/product-media/expert-3d-model) empfiehlt etwa 4 MB und nimmt höchstens 15 MB an. Googles [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de) empfiehlt höchstens 100.000 Dreiecke und Texturen mit 2048 Pixeln, ideal sind 30.000 bis 50.000 Dreiecke.

Exportier zuerst unkomprimiert und prüf, ob alles stimmt, dann verkleinerst du eine Kopie. [GLB komprimieren](/de/ratgeber/glb-komprimieren) vergleicht Draco, Meshopt und verkleinerte Texturen mit gemessenen Ergebnissen. Was in der Datei steckt, erklärt [Was ist eine GLB-Datei?](/de/ratgeber/glb-datei).

Soll Claude Boden, Licht und Kamera um ein fertiges Modell setzen, führt [Blender MCP mit Claude](/de/ratgeber/blender-mcp-claude) durch einen sicheren ersten Test.

Hast du das Modell noch gar nicht gebaut, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die Wege dorthin. Easy Render baut ein Modell aus einem Produktfoto und liefert es als GLB und USDZ sowie auf Wunsch als OBJ, FBX und BLEND, die Vorschau ist mit einem kostenlosen Konto gratis, und den Preis eines fertigen Modells zeigen die [Easy-Render-Preise](/de/preise).

## FAQ

### Enthält die GLB jede Textur aus meiner Blender-Szene?

Der binäre Export packt die Bilder ein, auf die die exportierten Materialien verweisen. Blender kann eine Map auslassen, wenn der Exporter ihren Node-Aufbau nicht lesen kann oder die Map keinen unterstützten Eingang speist. Öffne die GLB einzeln und prüf, ob die Materialien noch die Details zeigen, die dein Ziel-Viewer braucht.

### Sollte ich die Komprimierung schon beim ersten Export einschalten?

Fang mit einem Export an, den dein Ziel-Viewer unterstützt, und prüf Materialien und Geometrie. Teste die Komprimierung an einer zweiten Kopie und prüf, ob der Viewer die Erweiterung unterstützt, die sie nutzt. Vergleich Dateigewicht und sichtbare Qualität auf dem Gerät, das deine Kunden nutzen werden.

### Kann ich die GLB als bearbeitbare Masterdatei nutzen?

Behalt die `.blend`-Datei und ihre Quelltexturen für Änderungen. Die GLB ist eine Lieferdatei und speichert die Materialinformationen in der Darstellung von glTF. Bewahr die Exporteinstellungen bei der Quelle auf, exportier neu und prüf das Ergebnis jedes Mal, wenn du das Mesh oder seine Materialien änderst.
