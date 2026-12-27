---

group: "3d-file-formats"
topic: formats
title: "3D-Dateiformate für Web, AR und Bearbeitung"
description: "3D-Dateiformate nach Aufgabe: GLB für Web-Viewer, USDZ für AR auf dem iPhone, Bearbeitungsformate für 3D-Artists und wie du prüfst, ob Texturen ankommen."
date: 2026-11-22
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "3d dateiformate"
cta: "Du hast ein Produktfoto und einen Viewer, der GLB oder USDZ erwartet? Prüf zuerst die kostenlose Vorschau aus allen Blickwinkeln."
---

Nimm GLB für einen 3D-Viewer auf der Produktseite und für AR unter Android, USDZ für AR Quick Look auf iPhone und iPad. OBJ eignet sich nur für statische Formen, FBX für Rigs und Animation zwischen Bearbeitungsprogrammen, und die bearbeitbare Quelldatei behältst du. Öffne dann einen Export im Programm des Empfängers und vergleiche Ausrichtung, Materialien und Bewegung mit einer Referenz.

![Illustration eines Stapels gefräster Scheiben, die linke Hälfte in massivem Grau, die rechte unter einem feinen weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/3d-file-formats/hero.webp "Illustration, kein Easy-Render-Ergebnis: ein Stapel Scheiben, halb als fertige Oberfläche und halb als Drahtgitter gezeichnet, wie ein Modell in zwei Formaten gespeichert.")

## Welches 3D-Dateiformat nimmst du für welche Aufgabe?

Wähl das Format danach, wo die Datei geöffnet wird, nicht danach, was dein Programm standardmäßig exportiert. Auch eine Datei, die sich öffnen lässt, kann unterwegs Texturen, Animation oder Ausrichtung verlieren.

| Aufgabe                                    | Zu sendendes Format                       | Prüfung bei Lieferung                         |
| ------------------------------------------ | ----------------------------------------- | --------------------------------------------- |
| Produkt-Viewer auf einer Webseite          | GLB                                       | Texturen laden, das erste Bild stimmt         |
| AR unter Android über Scene Viewer         | GLB                                       | Dreieckszahl, Texturgröße, Dateigewicht       |
| AR Quick Look auf iPhone und iPad          | USDZ                                      | Öffnet aus Safari auf einem echten Gerät      |
| Statische Form für ein anderes 3D-Programm | OBJ mit MTL- und Texturdateien            | Relative Pfade, Normalen und Achse            |
| Rig und Animation zwischen Programmen      | FBX, wenn beide Programme es unterstützen | Rig, Clipnamen und Materialzuordnung          |
| Das eigene Modell später bearbeiten        | Das native Projekt, etwa BLEND            | Externe Texturen daneben gespeichert          |
| Ein glTF prüfen oder von Hand bearbeiten   | glTF mit BIN-Datei und Bildern            | Alle Dateien reisen gemeinsam in einem Ordner |

Die meisten Produktseiten brauchen zwei Dateien: eine GLB für den Browser und Android und eine USDZ für Apple-Geräte. Alles andere ist für Leute, die das Modell weiterbearbeiten.

## Was speichert jedes Format tatsächlich?

Die entscheidenden Unterschiede sind Materialien, Animation und ob die Datei allein reisen kann. Die Tabelle fasst zusammen, was die Spezifikationen und das Blender-Handbuch über jedes Format sagen.

| Format | Materialien und Texturen                             | Animation                 | Eine Datei?               |
| ------ | ---------------------------------------------------- | ------------------------- | ------------------------- |
| GLB    | PBR Metallic-Roughness, Bilder in der Datei          | Ja, auch Skins und Morphs | Ja                        |
| glTF   | Wie GLB, Bilder als eigene Dateien                   | Ja                        | Nein: .gltf, .bin, Bilder |
| USDZ   | USD-Materialien, Bilder als PNG, JPEG, EXR oder AVIF | Ja                        | Ja, ein ZIP-Archiv        |
| OBJ    | Einfache Materialien in einer eigenen MTL-Datei      | Nein                      | Nein: .obj, .mtl, Bilder  |
| FBX    | Umgewandelt in einfachere Materialslots und zurück   | Ja, sein Haupteinsatz     | Kann Texturen enthalten   |
| STL    | Keine, nur Form                                      | Nein                      | Ja                        |

GLB ist die binäre Verpackung von glTF 2.0. Die [glTF-2.0-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) legt die Konventionen fest: Meter für Abstände, +Y als oben und PBR-Materialien, die über Grundfarbe, Metallic und Roughness beschrieben werden. Wegen dieser festen Regeln sieht eine GLB in verschiedenen Viewern weitgehend gleich aus.

USDZ ist Apples AR-Format und baut auf Pixars USD auf. Die [OpenUSD-Spezifikation für USDZ](https://openusd.org/release/spec_usdz.html) beschreibt es als unkomprimiertes, unverschlüsseltes ZIP-Archiv, in dem jede Datei an einem Vielfachen von 64 Bytes beginnt. Es ist außerdem schreibgeschützt: Zum Bearbeiten packst du es zuerst aus.

OBJ ist reiner Text mit einfacher Geometrie und Materialunterstützung. Das [Blender-Handbuch zu OBJ](https://docs.blender.org/manual/en/latest/files/import_export/obj.html) zählt auf, was es nicht speichern kann: Armatures, Lichter, Kameras, leere Objekte, Hierarchien oder Transformationen. Seine Materialien liegen in einer eigenen MTL-Datei, die über Pfade auf Bilddateien verweist.

Hat dir ein Lieferant gerade eine OBJ geschickt, lies zuerst, [was eine OBJ-Datei ist und welche Dateien dazugehören](/de/ratgeber/obj-datei).

FBX dient vor allem dazu, Figurenanimation zwischen Programmen zu übertragen. Das [Blender-Handbuch zu FBX](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html) weist darauf hin, dass sein Materialmodell fest und einfacher ist. Node-basierte Shader werden deshalb beim Import und Export umgewandelt.

Welches der beiden Formate du einem Empfänger schickst und wie die Texturen mitkommen, zeigt [OBJ oder FBX](/de/ratgeber/obj-vs-fbx).

## Welches Format nimmt welche Plattform an?

Jedes Ziel setzt eigene Grenzen, und diese Grenzen bestimmen die Exporteinstellungen stärker als der Formatname. Das sind die veröffentlichten Werte für drei verbreitete Ziele, Stand 30. November 2026.

| Ziel                          | Format            | Veröffentlichte Grenzen                                                 |
| ----------------------------- | ----------------- | ----------------------------------------------------------------------- |
| Shopify-Produktmedien         | GLB               | Etwa 4 MB empfohlen, höchstens 15 MB                                    |
| Google Scene Viewer (Android) | glTF 2.0 oder GLB | Bis 100.000 Dreiecke, Texturen mit 2048 px, 10 MB, eine UV-Map pro Mesh |
| Apple AR Quick Look           | USDZ              | Ab iOS 12, iPadOS 12 oder visionOS 1                                    |

Shopifys Seite zur [Beauftragung eines 3D-Experten](https://help.shopify.com/de/manual/products/product-media/expert-3d-model) nennt die GLB-Größen. Googles [Anforderungen für Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de) ergänzen, dass 30.000 bis 50.000 Dreiecke ideal sind und nur die erste Animation einer Datei abgespielt wird. Apples [Quick Look Gallery](https://developer.apple.com/quick-look-gallery/) listet die Systemversionen auf.

## Wie machst du eine Übergabe überprüfbar?

Frag vor dem Export, welchen Importer in welcher Version der Empfänger nutzt. „Blender 4.5“ oder „Unity mit glTFast“ sagt dir mehr als „ein 3D-Programm“.

1. Schick zuerst ein echtes Modell, mit einem Standbild, wie es aussehen soll, und der erwarteten Hochachse.
2. Leg alle externen Dateien in denselben Ordner: BIN-Datei und Bilder bei glTF, MTL-Datei und Bilder bei OBJ.
3. Nenn bei einem Rig einen Clip und seinen Framebereich, damit der Empfänger genau diese Bewegung prüfen kann.
4. Bitte den Empfänger, die Datei auf einem Rechner zu öffnen, der deinen Arbeitsordner nie gesehen hat.
5. Vergleiche das Ergebnis bei neutralem Licht von vorn, von hinten und von unten.

Dass sich eine Datei öffnet, ist nur die erste Prüfung. Materialien können flach ankommen und Clips fehlen, während die Datei trotzdem ohne Fehlermeldung lädt.

## Was passierte, als wir eine Datei entfernten?

Wir haben dieselbe Easy-Render-Vase als GLB und als glTF mit getrennten Dateien exportiert und jede Version in eine leere Blender-Szene importiert. Danach haben wir aus dem glTF-Ordner eine Ressource nach der anderen gelöscht.

| Test                                   | Ergebnis in Blender                  |
| -------------------------------------- | ------------------------------------ |
| GLB allein neu geöffnet                | Geometrie und Textur geladen         |
| glTF mit BIN-Datei und WebP-Ressourcen | Geometrie und Textur geladen         |
| glTF ohne die WebP-Textur              | Geometrie geladen, die Textur fehlte |
| glTF ohne den BIN-Puffer               | Import fehlgeschlagen                |

![Eine exportierte Vasen-GLB, in Blender neu geöffnet](/blog/figures/3d-file-formats/blender-reopen.jpg "Wir haben eine aus der Easy-Render-Vase exportierte GLB in einer leeren Blender-Szene geöffnet und diese Prüfansicht gerendert.")

Es geht dabei um die Verpackung, nicht um die Qualität. Ein glTF ist nur so vollständig wie der Ordner, in dem es reist, während eine GLB Puffer und Bilder in sich trägt. In einem zweiten Test behielt ein als FBX exportierter Nachttisch seine Bildtextur, während die OBJ aus derselben Szene eine MTL-Datei ohne Verweis auf ein Bild hatte.

## Was geht nach einer Umwandlung schief, und wie behebst du es?

| Symptom                            | Wahrscheinliche Ursache                                  | Lösung                                                        |
| ---------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------- |
| Graue oder weiße Oberflächen       | Texturpfade fehlen oder Material nicht zugeordnet        | Bilder mit relativen Pfaden mitschicken oder GLB exportieren  |
| Das Objekt liegt auf der Seite     | Z-oben-Quelle als Y-oben gelesen oder umgekehrt          | Hochachse im Exporter setzen und neu exportieren              |
| Öffnet nur auf einem Gerät         | Eine Erweiterung, die der andere Viewer nicht liest      | Eine einfache Version ohne diese Erweiterung exportieren      |
| glTF öffnet nach dem Versand nicht | Die BIN-Datei blieb zurück                               | Den ganzen Ordner schicken oder auf GLB wechseln              |
| Ein Animationsclip fehlt           | Format ohne Animation oder Clip nicht exportiert         | GLB oder FBX nutzen und den benannten Clip exportieren        |
| Metall oder Holz wirkt flach       | Roughness- und Metallic-Maps bei der Umwandlung verloren | Prüfen, welche Maps der Importer liest, bei Bedarf neu backen |

Das Achsenproblem ist das häufigste. Blender arbeitet mit Z nach oben, glTF mit Y nach oben, und bei den Exportern für OBJ und FBX kannst du wählen. Ein falsches Einstellungspaar legt das Modell auf den Rücken.

## Wie wandelst du Formate um, ohne Arbeit zu verlieren?

Wandle immer aus der reichhaltigsten Datei um, die du hast, nie aus einer bereits umgewandelten Kopie. Von GLB nach OBJ gehen die Metallic- und Roughness-Maps verloren, und der Weg zurück nach GLB bringt sie nicht wieder.

Blender importiert und exportiert GLB, glTF, OBJ, FBX und USD und deckt damit die meisten Umwandlungen ab. Zum schnellen Prüfen ohne Installation ziehst du eine GLB in die [Babylon.js Sandbox](https://sandbox.babylonjs.com/) im Browser. So siehst du das Ergebnis, bevor du es verschickst.

Wenn du von einem Produktfoto ausgehst, vergleicht [ein 3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die möglichen Wege. Easy Render liefert zu jedem fertigen Modell eine GLB und eine USDZ, dazu OBJ, FBX und BLEND als zusätzliche Exporte. Was ein Modell kostet, steht auf der [Easy-Render-Preisseite](/de/preise).

Die Einzelheiten der beiden Webformate erklären [was eine GLB-Datei ist](/de/ratgeber/glb-datei) und [was eine USDZ-Datei ist](/de/ratgeber/usdz-datei). Wann du die Dateien getrennt hältst, steht in [GLB vs. glTF](/de/ratgeber/glb-vs-gltf).

## FAQ

### Welches 3D-Dateiformat eignet sich am besten für eine Produktseite?

GLB für den Web-Viewer und AR unter Android, dazu USDZ, wenn du AR Quick Look auf iPhone und iPad willst. GLB packt Geometrie, Materialien und Texturen in eine Datei, die Browser direkt laden. Halte sie leicht: Shopify empfiehlt etwa 4 MB, Scene Viewer höchstens 100.000 Dreiecke und Texturen mit 2048 Pixeln.

### Enthält eine GLB immer ihre Texturen?

Eine GLB kann ihre Bilder in der Datei tragen, ein Exporter darf aber laut glTF-Spezifikation auch auf externe Bilder verweisen. Zum Prüfen kopierst du die GLB allein in einen leeren Ordner, trennst die Netzwerkverbindung und öffnest sie. Wird eine Fläche grau, exportierst du erneut mit eingepackten Bildern.

### Kann OBJ Animation enthalten?

Nein. OBJ speichert statische Geometrie, Texturkoordinaten, Normalen und einen Verweis auf eine MTL-Materialdatei, und das Blender-Handbuch nennt keine Unterstützung für Armatures, Kameras oder Transformationen. Braucht der Empfänger Skelett und Clips, schick GLB oder FBX und bitte ihn, einen benannten Clip abzuspielen, um Framebereich und Bewegung zu bestätigen.

### Muss ich die ursprüngliche Projektdatei behalten?

Ja: Behalte das native Projekt, seine externen Texturen und die verwendeten Exporteinstellungen. GLB, USDZ und OBJ sind Lieferdateien, und jede Umwandlung kann etwas verlieren. Muss das Modell geändert werden, bearbeitest du die Quelle, exportierst mit denselben Einstellungen und wiederholst dieselbe Prüfung im Programm des Empfängers.
