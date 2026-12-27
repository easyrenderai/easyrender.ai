---

group: "obj-vs-fbx"
topic: formats
title: "OBJ oder FBX: was jede Datei enthält und wann sie passt"
description: "OBJ für ein statisches Mesh, das jedes 3D-Programm öffnet, FBX für Rigs, Animation und Game-Engines. Exporteinstellungen, ein Messtest und die Kontrolle."
date: 2026-12-12
updated: 2026-12-12
author: Jorge Rodríguez
authorType: person
keyword: "obj vs fbx"
cta: "Du brauchst ein Produktmodell, das du als OBJ oder FBX weitergeben kannst? Lade ein Foto hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor du Credits ausgibst."
---

Schick OBJ, wenn die Empfängerin ein statisches Mesh mit einfachen Materialien braucht, das fast jedes 3D-Programm öffnet. Schick FBX, wenn zur Übergabe ein Skelett, eine Animation oder eine Hierarchie aus Teilen gehört oder wenn der Empfänger in einer Game-Engine wie Unity arbeitet. In beiden Fällen öffnest du die Lieferung vor dem Versand aus einem leeren Ordner.

![Illustration eines kleinen Werkstatthockers mit einer Querstrebe zwischen den Beinen, die linke Hälfte hellblau lackiert, die rechte aus grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/obj-vs-fbx/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Hocker, zur Hälfte in seiner Lackierung, zur Hälfte als das Mesh gezeichnet, das beide Formate enthalten.")

## Was enthält jedes Format?

OBJ ist eine reine Textliste aus Vertices und Flächen, die Materialien stehen in einer eigenen MTL-Datei. Das [Blender-Handbuch zu OBJ](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html) nennt es ein verbreitetes Textformat mit nur grundlegender Unterstützung für Geometrie und Materialien und zählt auf, was fehlt: Armatures, Lichter, Kameras, Empties, Eltern-Kind-Beziehungen und Transformationen.

FBX ist ein binäres Szenenformat. Die [FBX-Seite im Blender-Handbuch](https://docs.blender.org/manual/en/5.2/files/import_export/fbx_legacy.html) beschreibt es als weit verbreitet für den Austausch von 3D-Daten zwischen Programmen, vor allem für animierte Figuren und komplexe Szenen, und nennt Maya, 3ds Max, Cinema 4D, Unity und Unreal Engine unter den Programmen, die es lesen.

| Was du verschicken musst                  | OBJ                                             | FBX                                                 |
| ----------------------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| Mesh, UVs und Normalen                    | Ja                                              | Ja                                                  |
| Materialien                               | In einer eigenen MTL-Textdatei                  | In der Datei, aus den Nodes von Blender umgerechnet |
| Texturbilder                              | Lose Dateien, auf die die MTL verweist          | Lose Dateien oder in die FBX eingebettet            |
| Eltern- und Kindobjekte, Transformationen | Nein                                            | Ja                                                  |
| Skelett und Animation                     | Nein; Blender kann eine OBJ pro Frame schreiben | Ja, auch gebackene Animation                        |
| Was du ohne 3D-Programm lesen kannst      | Alles, es ist Text                              | Wenig, Blender schreibt es binär                    |

![Eine OBJ-Lieferung aus drei Teilen, der Geometrie als Text, der MTL-Materialdatei und einem Ordner loser Bilder, der daneben bleiben muss, neben einer FBX-Lieferung als einzelne Binärdatei mit eingebetteten Bildern, die Mesh, Materialien, Hierarchie, Skelett und Animation enthält](diagram:obj-fbx-packages "Was der Empfänger auspackt. Eine OBJ besteht aus drei Teilen, die nur zusammen funktionieren; eine FBX kann als eine Datei reisen.")

## Welches Format solltest du schicken?

Frag den Empfänger, was er mit dem Modell vorhat, und wähl dann aus diesen Fällen.

- **Ein statisches Produkt für ein Rendering oder eine 3D-Szene:** Beide funktionieren. OBJ ist die sicherere Wahl, wenn du das Zielprogramm nicht kennst, weil fast jedes 3D-Programm es importiert.
- **Eine Game-Engine:** FBX. Das [Handbuch von Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) liest beide, sagt aber, dass Unity FBX für seine interne Importkette nutzt, und nennt FBX die beste Praxis.
- **Alles mit Rig oder Animation:** FBX, denn OBJ kennt weder Skelett noch Animationskurven.
- **Eine Produktseite, ein Shop oder AR:** keines von beiden. Schick eine GLB, wie in [Was ist eine GLB-Datei?](/de/ratgeber/glb-datei) erklärt, dazu eine USDZ fürs iPhone, wie [GLB oder USDZ](/de/ratgeber/glb-vs-usdz) zeigt.

Unser Urteil für Möbel und Deko: OBJ für eine Designerin oder einen Render-Artist, die danach gefragt haben, FBX für Engines und alles, was sich bewegt, GLB für alles, was Käufer sehen.

## Was haben wir am selben Modell gemessen?

Wir haben einen Nachttisch von Easy Render, eine GLB mit 1.302.804 Bytes, mit dem Konvertierungsskript umgewandelt, das hinter den OBJ- und FBX-Downloads von Easy Render steckt, lokal in Blender 5.2.3 LTS. Danach haben wir jeden Download in einen eigenen leeren Ordner verschoben und in einer neuen Blender-Szene geöffnet.

| Lieferung    | Dateien, die du bekommst                            | Größe                                            | Nach dem Öffnen                         |
| ------------ | --------------------------------------------------- | ------------------------------------------------ | --------------------------------------- |
| OBJ, als ZIP | `model.obj`, `model.mtl`, `textures/` mit 2 Bildern | OBJ mit 7.638.332 Bytes; ZIP mit 2.199.637 Bytes | 69.910 Dreiecke, Farbtextur mit 1024 px |
| FBX          | `model.fbx` mit eingebetteten Bildern               | 2.850.204 Bytes                                  | 69.910 Dreiecke, Farbtextur mit 1024 px |

Die OBJ als Text ist die größte Einzeldatei, fast dreimal so groß wie die FBX, lässt sich aber gut komprimieren: Das ZIP mit allen Texturen war kleiner als die FBX. Miss das ganze Paket, das der Empfänger herunterlädt, nicht nur die Hauptdatei.

![Zwei Blender-Renderings desselben dunklen Nachttischs aus Holz mit zwei Schubladen, mit derselben Kamera und demselben Licht, links aus der OBJ-Lieferung, rechts aus der FBX-Lieferung neu geöffnet](/blog/figures/obj-vs-fbx/reopen-pair.webp "Renderings der beiden neu geöffneten Lieferungen eines Nachttischs von Easy Render. Links: OBJ mit MTL und Texturordner. Rechts: FBX mit eingebetteten Bildern. Gleiche Dreiecke, gleiche Farbtextur.")

Die Ausrichtung kam auf zwei verschiedenen Wegen an. Der OBJ-Import stellte den Tisch auf, indem er dem Objekt eine Drehung um 90 Grad gab, während die FBX mit der bereits auf das Mesh angewendeten Drehung kam. Beide sahen gleich aus, aber ein Skript, das die Objektrotation ausliest, würde zwei verschiedene Werte sehen.

## Wie exportierst du eine OBJ, damit die Texturen ankommen?

Den meisten kaputten OBJ-Lieferungen fehlt die Verbindung zwischen MTL und Bildern. Die [MTL-Spezifikation](https://paulbourke.net/dataformats/mtl/) legt `map_Kd` als die Zeile fest, die eine Farbtextur mit dem Material verbindet, und ohne diese Zeile sieht der Empfänger ein schlichtes graues oder weißes Modell. Menüs und Optionen stehen hier so, wie sie in der englischen Oberfläche von Blender heißen.

1. **Pack die Bilder zuerst aus.** Ein aus einer GLB importiertes Modell hält seine Texturen in Blenders Speicher. Nutz **File → External Data → Unpack Resources**, damit jedes Bild eine echte Datei ist, auf die die MTL verweisen kann.
2. **Exportier mit Materialien.** Lass in **File → Export → Wavefront (.obj)** die Option **Materials** angehakt. **PBR Extensions** schreibt zusätzlich Roughness- und Metallic-Werte in die MTL.
3. **Stell Path Mode auf Copy.** Laut Handbuch kopiert Copy jedes Bild beim Export und verweist mit einem relativen Pfad darauf, also funktioniert der Ordner auf jedem Rechner.
4. **Pass die Achsen an den Empfänger an.** Blender arbeitet mit Z nach oben; für ein Programm mit Y nach oben nennt das Handbuch **-Z Forward** und **Y Up**.
5. **Lies die MTL.** Öffne sie in einem Texteditor und such eine Zeile `map_Kd` mit einem relativen Pfad wie `textures/oak.jpg`.
6. **Pack den Ordner als ZIP**, mit OBJ, MTL und Bildern, in derselben Struktur.

Plan beim ersten Mal zehn Minuten ein. Danach ist es ein Export-Preset und ein Blick in die MTL.

## Wie verschickst du eine FBX, die sich anderswo genauso öffnet?

1. **Stell Path Mode auf Copy und schalte Embed Textures ein** (den Schalter direkt daneben), damit die Bilder in der Datei mitreisen.
2. **Wähl die Achsen**, die der Empfänger nutzt, wie bei OBJ, und einigt euch vor dem Export auf die Einheit.
3. **Nimm nur mit, was geliefert wird.** Schalte **Selected Objects** ein und Kameras und Lichter aus, sofern niemand danach gefragt hat.
4. **Bei Animation lässt du Bake Animation an** und prüfst im Zielprogramm den ersten und letzten Frame eines Clips.
5. **Weiche Schattierung:** Laut Handbuch ist **Normals Only** meist am genauesten, wenn der Importer eigene Split-Normalen unterstützt.

## Wie prüfst du die Lieferung vor dem Versand?

Das Ziel: Der Empfänger öffnet die Datei einmal und arbeitet weiter. Das misst du an vier Werten, die du vorher und nachher vergleichst: Dreiecke, Anzahl der Texturen, Größe der Farbtextur und ob das Modell aufrecht steht.

1. Kopier die Lieferung in einen leeren Ordner oder entpack sie dort, damit nichts auf deiner Festplatte eine Lücke füllt.
2. Öffne sie in einer neuen Szene des Zielprogramms, oder in Blender, wenn du es nicht hast.
3. Vergleich Dreiecke und Anzahl der Texturen mit der Quelle, prüf, ob das Modell aufrecht steht und nach vorn schaut, und zoom auf ein Detail, das du kennst.
4. Schreib die vier Werte in die Nachricht zur Lieferung, damit der Empfänger nach dem Öffnen dieselben Zahlen vergleichen kann.

Das [Handbuch von Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) empfiehlt dieselbe Gewohnheit: exportierte FBX- oder OBJ-Dateien wieder ins 3D-Programm zu importieren, um zu prüfen, ob alles exportiert wurde.

## Was geht schief, und wie behebst du es?

| Symptom                                      | Wahrscheinliche Ursache                                  | Lösung                                                                    |
| -------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------- |
| Die OBJ öffnet sich grau oder weiß           | Die MTL fehlt oder hat keine Zeile `map_Kd`              | MTL und Bilder mitschicken; mit Path Mode auf Copy exportieren            |
| Die MTL hat überhaupt keine Texturzeile      | Die Bilder waren in der Szene eingepackt                 | Ressourcen in Dateien auspacken und neu exportieren                       |
| Das Modell liegt auf dem Rücken              | Die Hochachse unterscheidet sich zwischen den Programmen | Für ein Programm mit Y nach oben mit -Z Forward und Y Up exportieren      |
| Das Modell ist 100-mal zu groß oder zu klein | Zentimeter auf der einen Seite, Meter auf der anderen    | Auf die Einheit einigen, dann den Maßfaktor bei Export oder Import setzen |
| Rig oder Animation sind weg                  | Die Datei wurde als OBJ verschickt                       | FBX mit eingeschaltetem Bake Animation schicken                           |
| Die FBX kommt ohne Texturen an               | Path Mode auf Auto gelassen, Bilder nicht eingebettet    | Path Mode auf Copy stellen und Embed Textures einschalten                 |
| Harte, facettierte Schattierung              | Normalen oder Glättung wurden nicht exportiert           | Normalen exportieren; bei FBX Smoothing auf Normals Only versuchen        |

Behebe pro Export eine Ursache und prüf erneut im leeren Ordner. Zwei Änderungen auf einmal machen es unmöglich zu sagen, welche gewirkt hat. Hast du die Datei bekommen und nicht selbst exportiert, lies, [wie du eine OBJ-Datei öffnest und die Farbe zurückholst](/de/ratgeber/obj-datei).

## Wo passt Easy Render hinein?

Easy Render baut ein Produktmodell aus einem einzigen Foto und liefert eine GLB und eine USDZ, dazu OBJ, FBX und BLEND als zusätzliche Downloads. Die OBJ kommt als ZIP mit OBJ, MTL und einem Texturordner, und die FBX trägt ihre Bilder in sich.

Eine Farbänderung im Materialeditor wird in die Textur beider Formate geschrieben, sodass der Empfänger die Oberfläche sieht, die du gewählt hast. Was ein fertiges Modell kostet, zeigen die [Easy-Render-Preise](/de/preise).

Brauchst du das Modell erst noch, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die Wege dorthin. Für die ganze Familie der Formate lies [3D-Dateiformate](/de/ratgeber/3d-dateiformate), und [GLB aus Blender exportieren](/de/ratgeber/blender-glb-exportieren) behandelt die Web-Seite derselben Übergabe.

## FAQ

### Ist FBX immer kleiner als OBJ?

Nein: In unserem Test hatte die FBX 2,85 MB und die OBJ als Text 7,64 MB, aber das ZIP-Paket der OBJ samt Texturen nur 2,20 MB. Die Größe hängt vom Mesh, den Texturen und den Exportoptionen ab. Vergleich das komplette Paket mit allen Bildern, das der Empfänger herunterlädt, statt nur die Hauptdatei.

### Kann eine OBJ-Datei Animation enthalten?

Nicht als Rig oder als Animationskurven. Blender kann für jeden Frame eines Bereichs eine nummerierte OBJ exportieren, was dem Empfänger eine Folge statischer Meshes und sehr viele Dateien beschert. Für eine Figur, ein bewegliches Teil oder alles mit Skelett schickst du FBX, oder GLB, wenn die Animation im Web laufen soll.

### Welches Format schicke ich an Unity?

FBX. Unity liest OBJ und FBX, aber laut Handbuch ist FBX seine interne Importkette, und es empfiehlt FBX, wann immer es geht. Exportier mit Path Mode auf Copy und eingeschaltetem Embed Textures, einigt euch auf Achsen und Einheit und importier die Datei vor der Übergabe einmal neu, um sie zu prüfen.

### Sollte ich in meinem Onlineshop OBJ oder FBX verwenden?

Keines von beiden. Shop-Viewer und AR auf Android lesen GLB, AR auf dem iPhone liest USDZ. Behalt OBJ und FBX für Übergaben an Designer, Render-Artists und Spieleentwickler, und gib dem Shop eine GLB aus derselben Quelle, damit jede Version dasselbe Produkt zeigt.
