---

group: "low-poly-vs-high-poly"
topic: formats
title: "Low Poly vs. High Poly für 3D-Produktviewer"
description: "Low Poly oder High Poly fürs Produktmodell? Behalt Geometrie dort, wo sie den Umriss formt, back den Rest in Texturen und teste beide Versionen im Viewer."
date: 2026-12-16
updated: 2026-12-16
author: Jorge Rodríguez
authorType: person
keyword: "low poly vs high poly"
cta: "Starte mit einem Produktfoto, prüf die kostenlose Vorschau der Blickwinkel und teste die fertige GLB dann in Galeriegröße und mit vollem Zoom."
---

Für einen 3D-Produktviewer nimmst du ein Low-Poly-Netz, das überall dort Geometrie behält, wo sich der Umriss ändert: an Beinen, Griffen, Rändern und Öffnungen. Flaches Relief backst du in eine Normal Map, die Maserung bleibt in der Farbtextur. Vergleich dann die Low- und die High-Version in Galeriegröße und beim nächsten Zoom des Viewers, auf dem langsamsten Handy, das du unterstützt.

![Illustration eines zwölfeckigen Deckelgefäßes, die linke Hälfte in warmem Terrakotta, die rechte in grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/low-poly-vs-high-poly/hero.webp "Illustration, kein Easy-Render-Ergebnis: ein facettiertes Gefäß, halb in seinem fertigen Material und halb als die wenigen großen Polygone gezeichnet, aus denen es besteht.")

## Was ist der Unterschied zwischen Low Poly und High Poly?

Ein 3D-Modell ist eine Oberfläche aus flachen Polygonen, und ein Produktviewer zeichnet jedes davon in jedem Frame. High Poly heißt viele kleine Flächen, wie sie eine Skulptur, ein Scan oder ein CAD-Export erzeugt. Low Poly heißt weniger, größere Flächen, so gewählt, dass die Form noch lesbar bleibt.

Beide Begriffe sind relativ. Ein Stuhl mit 20.000 Dreiecken ist Low Poly neben einem Scan mit zwei Millionen Dreiecken und High Poly neben einem Requisit aus einem Spiel. Entscheidend ist, ob die Zahl zum Bildschirm, zum Gerät und zum Abstand passt, aus dem der Käufer hinschaut.

In der Praxis hat ein Produkt meist beide. Die High-Poly-Version ist die Quelle, die du aufbewahrst, die Low-Poly-Version die Datei, die du veröffentlichst. Details wandern über Texturen von der einen in die andere, deshalb ist die Wahl weniger drastisch, als sie klingt.

## Wie viele Dreiecke verkraftet ein Produktviewer?

Keine Norm legt eine Zahl fest, aber die Plattformen, die Produktmodelle öffnen, veröffentlichen Richtwerte. Das sind die Zahlen aus ihrer eigenen Dokumentation, geprüft am 2. Dezember 2026.

| Ziel                         | Richtwert für die Geometrie                         | Texturen und Datei                     |
| ---------------------------- | --------------------------------------------------- | -------------------------------------- |
| Google Scene Viewer          | 100.000 Dreiecke empfohlen, 30.000 bis 50.000 ideal | Höchstens 2048 × 2048, 10 MB empfohlen |
| Apple AR Quick Look          | 100.000 Polygone empfohlen                          | Ein Satz Texturen mit 2048 × 2048      |
| 3D-Produktmedien bei Shopify | Keine Dreieckszahl veröffentlicht                   | GLB von etwa 4 MB, höchstens 15 MB     |

Googles [Dateianforderungen für Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de) nennen die Spanne an Dreiecken und die 10 MB, und sein Validator wertet Dateien über 15 MB als Fehler. Ein Apple-Ingenieur hat in den [Apple Developer Forums](https://developer.apple.com/forums/thread/693867) bestätigt, dass der Richtwert von 100.000 Polygonen für AR Quick Look weiter gilt, bemessen so, dass auch ältere iPhones das Modell gut laden.

Shopifys [Vorgaben für 3D-Modelle](https://help.shopify.com/de/manual/products/product-media/expert-3d-model) legen die Dateigröße fest, aber keine Polygonzahl. Weil sich Geometrie und Texturen dieses Budget teilen, hängt die Zahl der Dreiecke, die du dir dort leisten kannst, davon ab, wie schwer deine Bilder sind.

Unsere beiden öffentlichen Showcase-Modelle liegen deutlich innerhalb der Richtwerte von Google und Apple. Der Couchtisch hat 16.228 Dreiecke, der Nachttisch 69.910, jeweils mit einem Material. Es sind verschiedene Objekte, keine der beiden Zahlen ist also ein Ziel für deine.

## Welche Details sollten Geometrie bleiben?

Stell zuerst eine Frage: Ändert dieses Detail den Umriss aus irgendeinem Winkel, den der Käufer erreichen kann? Wenn ja, muss es im Netz bleiben. Eine Textur kann eine Oberfläche vortäuschen, aber keine Kante vor dem Hintergrund verschieben.

![Entscheidungsdiagramm: Ein Detail, das den Umriss ändert, bleibt Geometrie; Relief, das Licht fängt, kommt in eine Normal Map; flaches Muster bleibt in der Farbtextur](diagram:geometry-or-texture "Wo ein Detail hingehört. Zuerst der Umriss, dann das Licht, dann die Farbe.")

Relief, das den Umriss nicht berührt, etwa eine Naht, eine eingeschnitzte Rille oder eine Steppnaht, gehört in eine Normal Map. Die [glTF-2.0-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) definiert diese Map als Normaltextur im Tangentenraum, der Viewer biegt also das Licht über eine flache Fläche, ohne ein einziges Dreieck hinzuzufügen.

Reines Muster wie Eichenmaserung, ein bedruckter Stoff oder Marmoräderung braucht keins von beiden. Es lebt in der Basisfarb-Textur, und seine Schärfe hängt von den Pixeln der Textur ab, nicht vom Netz.

Runde Teile verraten Low Poly als Erstes. Ein Rand wird als gerade Segmente gezeichnet, und wie viele er braucht, hängt davon ab, wie groß er auf dem Bildschirm erscheint.

![Drei Umrisse desselben runden Rands, gezeichnet mit 8, 16 und 48 geraden Segmenten](diagram:silhouette-segments "Derselbe Rand mit 8, 16 und 48 Segmenten. Bei 8 sieht man Ecken; ab 16 ändert sich der Umriss nur noch, wenn der Viewer heranzoomt.")

Investier Segmente in das, was der Käufer im Profil sieht: den Rand einer Schale, die Rundung einer Armlehne, eine runde Tischplatte. Eine flache Unterseite oder das Innere einer Schublade, die sich nie öffnet, kann die meisten Flächen verlieren.

## Wie reduzierst du ein High-Poly-Modell Schritt für Schritt?

In Blender übernimmt der Decimate-Modifier die Reduktion, und das [Blender-Handbuch zu Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) beschreibt seine drei Modi. Der Modifier zeigt die Zahl der verbleibenden Flächen an, die Zahl, die du für jede Version notierst. Modi und Felder stehen hier so, wie sie in der englischen Oberfläche von Blender heißen.

1. **Eine Kopie speichern.** Lass die High-Poly-Datei unangetastet. Jede Reduktion passiert an einem Duplikat.
2. **Mit Collapse beginnen.** Füg Decimate hinzu, wähl Collapse und starte bei einer Ratio von 0,5, die die Hälfte der Flächen behält. Schalt bei Produkten, die auf einer Achse symmetrisch sind, Symmetry ein, damit beide Seiten gleichmäßig Details verlieren.
3. **Den Umriss schützen.** Leg die Kanten von Griffen, Rändern und Beinenden in eine Vertex Group, wähl sie im Modifier aus und senk Factor. Diese Teile behalten dann mehr von ihren Dreiecken.
4. **Planar für flache Platten nutzen.** Eine Schrankseite oder eine Tischplatte reduziert sich mit dem Modus Planar besser. Erhöh das Angle Limit langsam und setz Delimit auf Seam und UVs, damit Texturnähte erhalten bleiben.
5. **Prüfen, dann anwenden.** Dreh das Ergebnis in der Material Preview neben dem Original, wende den Modifier an und exportier die Low-Poly-GLB.

Un-Subdivide, der dritte Modus, passt nur zu Netzen auf einem regelmäßigen Raster, etwa einem Modell, das unterteilt und danach nie bearbeitet wurde. Das Handbuch warnt, dass weitere Änderungen nach dem Unterteilen zu unerwarteten Ergebnissen führen.

Ohne Blender erledigt die [Funktion simplify von glTF Transform](https://gltf-transform.dev/modules/functions/functions/simplify) dasselbe an einer GLB über die Kommandozeile. Sie zielt auf ein Verhältnis und hört früher auf, sobald eine Fehlerschwelle überschritten ist, und ihre Dokumentation empfiehlt vorher einen Weld-Schritt.

## Wie überträgst du Details aus der High-Poly-Version in Texturen?

Beim Backen wird das, was die High-Poly-Oberfläche mit dem Licht macht, in ein Bild kopiert, das das Low-Poly-Netz tragen kann. In Blender ist das der Bake-Bereich von Cycles, beschrieben im [Blender-Handbuch zum Render Baking](https://docs.blender.org/manual/en/latest/render/cycles/baking.html).

1. **Das Low-Poly-Netz abwickeln.** Backen braucht eine UV-Map und einen Image-Texture-Node mit einem leeren Bild als Ziel.
2. **Beide Objekte auswählen.** Wähl das High-Poly-Modell und zuletzt das Low-Poly-Modell, damit es aktiv ist.
3. **Den Normal-Pass backen.** Setz Bake Type auf Normal, Normal Space auf Tangent und aktivier Selected to Active.
4. **Die Kanten mit einem Cage reparieren.** Sticht die High-Poly-Oberfläche durch die niedrige, aktivier Cage und erhöh Cage Extrusion, bis die Artefakte an den Kanten verschwinden.

Tangent Space ist Blenders Standard und der Raum, den glTF erwartet, das gebackene Bild kann also direkt ins exportierte Material. Verbinde es über einen Normal-Map-Node und stell das Bild auf Non-Color, wie in [GLB aus Blender exportieren](/de/ratgeber/blender-glb-exportieren) beschrieben.

## Was hat die Halbierung der Dreiecke an einem Tisch verändert?

Wir haben den Esstisch von Easy Render in Blender 5.2.3 importiert und zweimal mit denselben GLB-Einstellungen exportiert. Die zweite Kopie bekam Decimate Collapse mit einer Ratio von 0,5, das brachte sie von 11.890 auf 5.944 Dreiecke. Die Datei schrumpfte nur von 4.935.920 auf 4.332.500 Byte, weil eine Textur mit 3,7 MB den Großteil ausmacht.

![Seitenansicht des Esstisch-Exports mit 11.890 Dreiecken: Platte und Zarge aus dunklem Holz auf vier eckigen Beinen](/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp "Blender-5.2.3-Rendering des Ausgangsexports, 11.890 Dreiecke, Seitenansicht.")
![Dieselbe Seitenansicht nach der Reduktion auf 5.944 Dreiecke, mit demselben Umriss](/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp "Der reduzierte Export, 5.944 Dreiecke, mit derselben Kamera und demselben Licht.")

Von der Seite sind die beiden Renderings kaum zu unterscheiden. Die Kante der Platte, die Zarge, die eckigen Beine und die Holzmaserung halten, denn die Maserung lebt in der Textur, und flache, gerade Flächen behalten ihre Form mit sehr wenigen Dreiecken.

Dieses Ergebnis gilt für diese Form. Ein Stuhl mit dünnen gedrechselten Sprossen hat weniger Spielraum, denn jede Sprosse braucht ihren eigenen Ring aus Segmenten, um rund zu bleiben, und dieselbe Ratio würde sie lange vor dem Sitz platt drücken.

An diesem Tisch hat die Halbierung der Dreiecke den Download kaum verändert, weil die Textur den Großteil der Datei ausmacht. Was du mit der Textur machst, steht in [GLB komprimieren](/de/ratgeber/glb-komprimieren).

## Wie entscheidest du zwischen den beiden Versionen?

Leg die Ziele fest, bevor du vergleichst, und miss jedes für beide Dateien gleich. Drei Ziele decken die meisten Produktseiten ab: Der Umriss hält, das Modell öffnet sich schnell genug, und es dreht sich ohne Ruckeln.

| Ziel               | So misst du es                                                          | Nimm die leichtere Datei, wenn                          |
| ------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------- |
| Umriss hält        | Gleiche Kamera in Galeriegröße und beim nächsten Zoom, Front und Profil | Keine Facette und keine geschlossene Lücke sichtbar ist |
| Öffnet schnell     | Zeit, bis sich das Modell drehen lässt, auf deinem langsamsten Handy    | Sie spürbar schneller ist, nicht nur kleiner            |
| Dreht sich flüssig | Zehn Sekunden drehen und auf ausgelassene Frames achten                 | Beide flüssig laufen, oder nur sie                      |
| Oberfläche stimmt  | Maserung, Nähte und Beschriftungen beim nächsten Zoom vergleichen       | Normal- und Farbmaps die Details tragen                 |

Öffne beide Dateien in einem 3D-Viewer, der Dreiecke, Materialien, Texturen und Dateigröße anzeigt, wie dem Viewer von Easy Render, damit du Zahlen und Aussehen an einer Stelle festhältst. Wiederhol den Umrisstest danach im Viewer, den dein Shop wirklich nutzt, unter seiner eigenen Beleuchtung.

Liegt das Modell auf einer gehosteten Seite statt in deinem Shop, gelten deren Upload-Grenzen; [Sketchfab-Alternativen](/de/ratgeber/sketchfab-alternativen) stellt sie nebeneinander.

Gewinnt keine Datei klar, behalt die höhere und reduzier nur die verdeckten Teile. Etwas mehr Geometrie kostet auf einem aktuellen Handy wenig; ein sichtbar facettierter Rand kostet bei jedem Besuch Vertrauen.

## Was geht beim Reduzieren eines Netzes schief, und wie behebst du es?

| Symptom                                            | Wahrscheinliche Ursache                                      | Lösung                                                                  |
| -------------------------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Ein runder Rand zeigt Ecken                        | Zu wenige Segmente an einer Rundung, die man im Profil sieht | Ratio erhöhen oder den Rand mit einer Vertex Group schützen             |
| Flächen wirken im Licht flach und klotzig          | Normalen fehlen oder stehen nach der Reduktion auf flach     | Shade Smooth, Normalen exportieren, im Viewer erneut prüfen             |
| Eine Grifföffnung oder Fuge schließt sich          | Collapse hat die Kanten rund um das Loch verschmolzen        | Dort mit einer Vertex Group die Stärke senken oder in Teilen reduzieren |
| Texturnähte reißen oder verzerren                  | UV-Nähte durch den Modus Planar aufgelöst                    | Delimit auf Seam und UVs setzen und erneut reduzieren                   |
| Gebackenes Relief wirkt umgekehrt                  | Normal Map für die andere Konvention des Grünkanals erstellt | Den Grünkanal des Normalbilds invertieren                               |
| Die Datei ist nach der Reduktion immer noch schwer | Texturen, nicht Dreiecke, machen die meisten Bytes aus       | Texturen verkleinern oder umwandeln, bevor du mehr Geometrie kürzt      |

Die Zeile zu den Normalen zählt mehr, als es aussieht. Laut glTF-Spezifikation müssen Viewer flache Normalen berechnen, wenn eine Datei keine mitbringt, eine ohne Normalen exportierte Datei wirkt also bei jeder Dreieckszahl facettiert.

Zur Zeile mit den Texturen zeigt [GLB-Datei erklärt](/de/ratgeber/glb-datei), wie sich die Bytes einer echten Datei auf Bilder und Geometrie verteilen.

## Wo passt ein Modell aus einem Foto hinein?

Hast du noch kein Modell, ist die Quelle vielleicht ein Produktfoto statt einer Skulptur. Easy Render baut aus diesem Foto eine GLB- und eine USDZ-Datei, dazu OBJ, FBX und BLEND als zusätzliche Exporte, und du prüfst eine kostenlose Vorschau des Produkts von allen Seiten, bevor du {{renderCredits}} Credits für die 3D-Datei einsetzt.

Die Vorschau braucht ein kostenloses Konto, keine Kreditkarte. Ist die GLB gebaut, gelten dieselben Prüfungen: im Viewer öffnen, den Umriss aus den Blickwinkeln der Käufer ansehen und auf einem Handy testen, auch in AR, das inklusive ist.

[3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) vergleicht alle Wege, und die [Easy-Render-Preise](/de/preise) zeigen die Credit-Pakete. Soll das reduzierte Modell in eine Planung, führt [GLB in SketchUp importieren](/de/ratgeber/moebel-in-sketchup-importieren) durch den Import.

## FAQ

### Gibt es ein festes Polygonlimit für ein Low-Poly-Produktmodell?

Eine einheitliche Norm gibt es nicht. Googles Scene Viewer empfiehlt höchstens 100.000 Dreiecke, ideal sind 30.000 bis 50.000, und Apples Richtwert für AR Quick Look liegt ebenfalls bei rund 100.000 Polygonen. Nimm das niedrigste Limit unter deinen Zielen und bestätige es mit einem Test auf dem langsamsten Handy, das du unterstützt.

### Was sollte ich an einem High-Poly-Modell zuerst vereinfachen?

Fang mit Flächen an, die niemand im Profil sieht: die Unterseite, die Rückseite eines Schranks an der Wand, flache Platten und verdeckte Innenräume. Nimm Decimate Planar für flache Bereiche und Collapse für den Rest, und schütz Ränder, Griffe und Beinenden mit einer Vertex Group. Prüf den Umriss nach jedem Schritt, nicht erst am Ende.

### Ersetzt eine Normal Map die Geometrie am Umriss?

Nein, eine Normal Map ändert nur, wie Licht über eine Oberfläche fällt, damit eine Naht oder eine Rille als Relief wirkt. Die Kante des Modells vor dem Hintergrund bleibt genau so, wie das Netz sie zeichnet. Alles, was den Umriss aus irgendeinem Winkel ändert, etwa ein Griff oder ein Rand, muss Geometrie bleiben.

### Sieht ein Low-Poly-Modell in AR schlechter aus?

Nicht, wenn der Umriss auf den Abständen hält, aus denen Käufer schauen. In AR gehen Leute nah an das Produkt heran, teste also die nächste Ansicht, nicht nur das Vorschaubild der Galerie. Halt detaillierte Texturen bei bis zu 2048 Pixeln, der Größe, die Apple und Google beide empfehlen, und spar zusätzliche Geometrie für die Teile, die dem Käufer zugewandt sind.
