---

group: "lidar-vs-photo"
topic: making
title: "Welche iPhones haben LiDAR? So geht der 3D-Scan"
description: "Alle iPhones und iPads mit LiDAR-Scanner, was der Sensor misst, welche App du brauchst und wann ein 3D-Scan, viele Fotos oder ein einziges Foto passt."
date: 2027-01-26
updated: 2027-01-26
author: Jorge Rodríguez
authorType: person
keyword: "lidar iphone"
cta: "Kein LiDAR, oder das Stück steht nicht vor dir? Lade das Foto hoch, das du schon hast, und sieh dir die neun Ansichten an, bevor du etwas baust."
---

LiDAR haben nur die Pro- und Pro-Max-Modelle, vom iPhone 12 Pro bis zum iPhone 18 Pro Max. Beim iPad sind es nur einige iPad Pro. Scanne damit einen Raum oder ein großes Möbelstück ohne Maserung oder Muster, wenn du davorstehst. Hast du nur ein Bild davon, starte mit diesem einen Foto.

![Illustration einer japanischen Steinlaterne, halb aus grauem Granit, halb aus grauem Ton mit weißem Drahtgitter](/blog/illustrations/lidar-vs-photo/hero.webp "Illustration, kein Ergebnis von Easy Render: eine Gartenlaterne aus Stein, halb Granit, halb 3D-Netz.")

## Welche iPhones und iPads haben einen LiDAR-Scanner?

Wir haben Apples Listen für [iPhone](https://support.apple.com/de-de/guide/iphone/aside/iphc07537a89/ios) und [iPad](https://support.apple.com/de-de/guide/ipad/aside/ipad8a95fdc0/ipados) am 26. Dezember 2026 gelesen. Achte auf das Wort Pro. Neu oder teuer reicht nicht: Dem iPhone Duo und dem iPhone Air fehlt der Sensor.

| Gerät                      | Mit LiDAR                                     | Ohne LiDAR                                           |
| -------------------------- | --------------------------------------------- | ---------------------------------------------------- |
| iPhone 18 und Duo          | 18 Pro, 18 Pro Max                            | iPhone Duo                                           |
| iPhone 17 und Air          | 17 Pro, 17 Pro Max                            | iPhone 17, 17e, iPhone Air                           |
| iPhone 12 bis 16           | Pro und Pro Max jedes Jahrgangs               | Alle anderen: Standardmodell, mini, Plus, SE und 16e |
| iPhone 11 oder älter       | Keines                                        | Alle, auch das 11 Pro und die älteren SE             |
| iPad Pro, 11″ oder kleiner | 2., 3. und 4. Generation, M4, M5              | 11″ (1. Generation), 10,5″ und 9,7″                  |
| iPad Pro, größer           | 12,9″ ab der 4. Generation, 13″ mit M4 und M5 | 12,9″, 1. bis 3. Generation                          |
| Andere iPads               | Keines                                        | iPad Air, iPad mini, iPad                            |

**So prüfst du das Gerät in deiner Hand:**

1. Öffne **Einstellungen**, tippe auf **Allgemein**, dann auf **Info**, und lies die Zeile **Modellname**. Apple zeigt, [wo er steht](https://support.apple.com/de-de/guide/iphone/iph3dd5fc7e/ios).
2. Steht dort Pro, such das Modell in der Tabelle. Siehst du nur eine Nummer, tippe darauf und such sie in Apples [Liste der iPhone-Modelle](https://support.apple.com/de-de/108044). Hat dein Modell den Sensor, steht dort „LiDAR-Scanner“. Für iPads gibt es die [Liste der iPad-Modelle](https://support.apple.com/de-de/108043), auch sie nennt den LiDAR-Scanner bei jedem Modell, das ihn hat.
3. Ist dein Modell neuer als dieser Ratgeber, öffne seine technischen Daten bei Apple und lies den Abschnitt **Sensoren**. Beim [iPhone 18 Pro](https://www.apple.com/de/iphone-18-pro/specs/) steht dort „LiDAR Scanner“. Fehlt der Eintrag bei deinem, hat es kein LiDAR.

## Was macht der LiDAR-Scanner im iPhone?

Er misst Entfernungen. Die Kamera nutzt ihn, [um bei wenig Licht schneller scharfzustellen, und für Porträts im Nachtmodus](https://www.apple.com/de/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/). Apps messen damit, nehmen einen Raum auf oder bauen mit seiner Hilfe ein 3D-Modell von einem Gegenstand.

**LiDAR sieht keine Farben.** Apple beschreibt die [Szenentiefe](https://developer.apple.com/documentation/arkit/arframe/scenedepth) als den Abstand zwischen der Kamera und dem, was vor ihr liegt, dazu die Angabe, wie sicher sich das Handy bei jedem Abstand ist.

Die Holzmaserung oder der Stoff auf einem gescannten Modell kommt von der Kamera, die ganz normale Bilder macht, während du dich bewegst. Der Sensor sendet sein eigenes Infrarotlicht aus, die Kamera kann das nicht. Deshalb empfiehlt Apple [gutes Licht](https://developer.apple.com/videos/play/wwdc2023/10191/), damit die Farben stimmen.

## Scene Depth, RoomPlan oder Object Capture: Was brauchst du?

Vier Funktionen von Apple laufen unter dem Namen „LiDAR“, und jede liefert dir etwas anderes. Als Knopf auf dem Handy findest du sie nicht. Sie stecken in Apps, und wer ihre Namen kennt, findet leichter die richtige.

| Funktion                                           | Einfach gesagt                             | Was du bekommst                                                                                                                                    | Was sie braucht                                                                                                            |
| -------------------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Scene Depth (Szenentiefe)                          | Wie weit ist alles entfernt, was ich sehe? | Abstände, kein Modell                                                                                                                              | LiDAR                                                                                                                      |
| Scene Reconstruction (Rekonstruktion der Umgebung) | Welche Form hat der Raum um mich herum?    | [Ein Netz deiner Umgebung](https://developer.apple.com/documentation/arkit/visualizing-and-interacting-with-a-reconstructed-scene), gedacht für AR | LiDAR                                                                                                                      |
| RoomPlan                                           | Wo sind Wände, Türen und Möbel?            | [Einen 3D-Plan des Raums](https://developer.apple.com/documentation/roomplan), die Möbel als einfache Quader                                       | LiDAR                                                                                                                      |
| Object Capture                                     | Wie sieht dieser eine Gegenstand aus?      | Ein Modell mit Farbe und Textur                                                                                                                    | Am Handy [ein iPhone Pro ab dem 12 Pro oder ein iPad Pro ab 2021](https://developer.apple.com/videos/play/wwdc2023/10191/) |

**Für einen Raum suchst du RoomPlan, für ein Möbelstück Object Capture.** Eine Überraschung dabei: Das iPad Pro von 2020 hat LiDAR, Object Capture gibt es aber erst ab dem Modell von 2021.

## Welche LiDAR-App brauchst du auf dem iPhone?

**Für einen einzelnen Gegenstand Reality Composer.** Die App ist von Apple selbst, kostenlos und enthält Object Capture. Verwechsle sie nicht mit Reality Composer Pro, einem Programm für den Mac.

Laut [App Store](https://apps.apple.com/de/app/reality-composer/id1462358802) braucht sie iOS 17 oder neuer. Sie lässt sich auch auf Handys ohne LiDAR installieren, für Object Capture brauchst du aber ein iPhone Pro ab dem 12 Pro oder ein iPad Pro ab 2021.

**Für einen Raum jede App, die RoomPlan nennt.** Lies vor dem Installieren die Beschreibung im App Store und achte auf drei Dinge: das Wort RoomPlan oder „Raumscan“, ein iPhone mit LiDAR unter den Voraussetzungen und ein Exportformat, das du öffnen kannst.

Andere Apps für Gegenstände prüfst du genauso: Such nach „Object Capture“ und nach USDZ oder GLB als Export.

## Scannen, viele Fotos machen oder ein Foto nehmen?

Beantworte vier Fragen, bevor du das Handy in die Hand nimmst.

1. Steht das Stück vor dir, mit Platz zum Herumgehen?
2. Ist es groß und schlicht, also ohne Maserung oder Muster, oder klein und voller Details?
3. Hat es dünne, glänzende oder durchsichtige Teile?
4. Soll die Aufnahme dir auch die Maße liefern?

![Vier Fälle: viele Fotos bei Maserung, LiDAR für Räume und große Stücke ohne Muster, sonst ein 3D-Artist oder ein Foto](diagram:scan-photos-or-one-photo "Diagramm: Such dein Stück und lies die Methode darunter. Für einen Raum brauchst du ein Gerät mit LiDAR.")

Ein Pro-Gerät ist in dieser Tabelle ein iPhone Pro ab dem 12 Pro oder ein iPad Pro ab 2021.

| Dein Fall                                                   | Unsere Wahl                              | Warum                                                                                          | Was du dafür tust                                                                 |
| ----------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Ein Raum, für einen Grundriss oder Einrichtungsplan         | Scan mit einer RoomPlan-App              | Dafür ist sie gemacht, und sie misst                                                           | Einen Raum nach dem anderen aufnehmen, bei eingeschaltetem Licht                  |
| Ein großes Stück ohne Muster, das vor dir steht             | Scan mit Object Capture                  | Der Sensor misst auch da, wo die Kamera auf einer glatten Fläche nichts zum Vergleichen findet | Ein iPhone Pro ab dem 12 Pro oder ein iPad Pro ab 2021, dazu Platz zum Herumgehen |
| Die Aufnahme soll die Größe liefern                         | Scannen, dann mit dem Maßband prüfen     | Das Handy misst Abstände, ein Foto nicht                                                       | Ein echtes Maß zum Vergleichen nehmen                                             |
| Ein festes Stück mit Maserung oder Muster                   | Mit Pro-Gerät scannen, sonst viele Fotos | Am Muster erkennt das Programm, wie die Bilder zusammengehören, und jede Digitalkamera reicht  | Mit dem Handy herumgehen, oder viele überlappende Fotos und ein Programm          |
| Ein kleines Stück mit vielen Details                        | Viele Fotos                              | In der Studie von 2021 war LiDAR bei Flächen unter 10 cm ungenauer                             | Überlappende Fotos aus der Nähe und ein Programm                                  |
| Ein großes Stück ohne Muster, aber kein Pro-Gerät           | Ein Foto                                 | Viele Fotos lassen sich nur mit Maserung oder Muster gut zusammensetzen                        | Die Seiten prüfen, die das Foto nicht zeigt, und ein Maß eintragen                |
| Das Stück ist nicht da: Lieferantenfoto, verkauft, weit weg | Ein Foto                                 | Es gibt nichts zu scannen                                                                      | Die Seiten prüfen, die das Foto nicht zeigt                                       |
| Ein Katalog, der schon gute Fotos hat                       | Ein Foto pro Stück                       | Du musst nicht jedes Stück neu aufbauen und aufnehmen                                          | Stück für Stück prüfen                                                            |
| Glas, Spiegel, poliertes Metall oder sehr dünne Teile       | Ein 3D-Artist, oder ein Foto mit Prüfung | Apple rät davon ab, sie zu scannen                                                             | Jedes Teil mit dem echten Stück vergleichen                                       |
| Ein Teil, das in ein anderes passen muss                    | Keins von dreien: CAD                    | Es braucht exakte Maße, keine Aufnahme                                                         | Jemanden, der mit CAD arbeitet                                                    |

Steht das Stück vor dir, ist es groß und hast du ein iPhone Pro, dann scanne es. So erfasst du die echte Rückseite. Ein Foto nimmst du, wenn das nicht geht oder wenn du viele Stücke hast und von jedem ein Bild.

Für den Weg mit vielen Fotos verlangt Apple [mindestens 70 % Überlappung](https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture) von einem Foto zum nächsten. Die Programme dafür stehen im [Vergleich der Photogrammetrie-Software](/de/vergleich/vergleich-photogrammetrie-software), die übrigen Wege in [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

## Wie scannst du ein Möbelstück mit dem iPhone in 3D?

Mit Reality Composer auf einem iPhone Pro. Eine Schritt-für-Schritt-Anleitung von Apple haben wir für diese App nicht gefunden. Die Namen der Knöpfe in den Schritten 3, 4 und 7 stammen aus einer [Anleitung der Rutgers University](https://sites.rutgers.edu/landarch-labs/fabrication/models/), die Tipps zur Aufnahme aus [einem Vortrag von Apple](https://developer.apple.com/videos/play/wwdc2023/10191/).

Apple hat die App zuletzt im Oktober 2023 aktualisiert, und wir haben diese Schritte nicht selbst auf einem Handy ausprobiert. Die Knöpfe heißen hier wie in der englischen Anleitung, die App gibt es laut App Store auch auf Deutsch. Steht bei dir ein anderer Name, folge den Hinweisen auf dem Bildschirm.

1. **Bereite das Stück vor.** Zieh es von der Wand weg, bis du ganz herumgehen kannst. Sorg für weiches, gleichmäßiges Licht. Ist es einfarbig, stell es vor etwas mit Muster.
2. **Miss die Höhe mit dem Maßband** und schreib sie auf. Du brauchst sie am Ende.
3. **Öffne Reality Composer und tippe auf +.** Unter **3D Capture** (3D-Aufnahme) tippst du auf **Object Capture** (Objektaufnahme). Fehlt die Option, prüf, ob du ein iPhone Pro ab dem 12 Pro oder ein iPad Pro ab 2021 hast, und aktualisiere iOS und die App.
4. **Richte den Rahmen aus.** Nimm das Stück in die Bildmitte und zieh den Quader so, dass er alles umschließt, auch die Beine. Starte dann die Aufnahme mit dem Knopf auf dem Bildschirm.
5. **Geh langsam herum.** Das Handy macht die Bilder von allein. Eine runde Anzeige zeigt, welche Seiten schon erfasst sind, also geh weiter, bis sie voll ist.
6. **Mach drei Runden.** Ein festes Stück mit sichtbarem Muster legst du zwischen den Runden auf die Seite, damit auch die Unterseite erfasst wird. Ein weiches, schlichtes oder symmetrisches Stück bleibt stehen, dann gehst du die Runden auf drei Höhen. Nach jeder Runde sollte die App dich weitermachen oder abschließen lassen.
7. **Schließ ab und sichere das Modell.** Beende die Aufnahme und warte, bis das Handy das Modell berechnet hat. Öffne die Datei in den Reality-Composer-Dateien auf dem Handy, tippe auf Teilen und wähl **3D Model Only** (nur das 3D-Modell). Du bekommst eine USDZ-Datei.

**Du kommst nicht ganz herum?** Dafür hat Object Capture seit 2024 den [Area Mode](https://developer.apple.com/videos/play/wwdc2024/10107/): Er nimmt einen Bereich auf, ohne dass du ihn umrunden musst. Nicht jede App bietet ihn an, such ihn also in der Beschreibung. Apple warnt, dass bei Bereichen über etwa 1,8 m Details verloren gehen können, wenn kein Mac die Aufnahme verarbeitet.

**Du brauchst eine GLB?** Eine Website oder ein Android-Handy verlangt meist dieses Format. Die Anleitung von Rutgers nutzt dafür das kostenlose Blender: **File → Import → Universal Scene Description** (Datei → Importieren), dann **File → Export → glTF 2.0** (Datei → Exportieren), das schreibt eine GLB.

### Prüf den Scan, bevor du ihn benutzt

- **Höhe:** Vergleich das Modell mit dem Maß aus Schritt 2.
- **Anzahl:** Zähl Beine, Schubladen und Armlehnen und vergleich sie mit dem echten Stück.
- **Zwischenräume:** Schau unter die Sitzfläche und zwischen die Latten. Dort muss es offen sein.
- **Rückseite und Unterseite:** Dreh das Modell um. Eine leere Stelle heißt, dass die Kamera diese Seite nie gesehen hat, also geh dort noch eine Runde.

## Wie genau ist der LiDAR-Scanner im iPhone?

Auf etwa 1 cm genau bei Gegenständen mit Seiten über 10 cm, so eine [Studie von 2021 zum iPhone 12 Pro](https://pmc.ncbi.nlm.nih.gov/articles/PMC8593014/). Kleinere Flächen maß er ungenauer, und die Grenze, um einen Gegenstand überhaupt zu erkennen, lag bei rund 5 cm. Gemessen wurden 14 Kisten, keine Möbel und keine neueren Modelle, also prüf ein Maß deines Scans mit dem Maßband.

Der Scanner misst in einzelnen Punkten, und je weiter weg du stehst, desto weiter liegen sie auseinander. Dieselbe Studie zählte rund 7.225 Punkte pro Quadratmeter bei 25 cm Abstand und 150 bei 250 cm.

Diese beiden Dichten haben wir auf das Computermodell eines Beistelltischs gelegt, 50 × 40 × 55 cm mit 4 cm dicken Beinen, von vorn gesehen. Das ist eine Simulation mit den Zahlen des iPhone 12 Pro, kein Scan. Bei 25 cm passt der Tisch nicht ganz ins Bild, deshalb zählt diese Spalte mehrere Positionen zusammen.

| Simulation, Zahlen des iPhone 12 Pro             | Bei 25 cm   | Bei 250 cm |
| ------------------------------------------------ | ----------- | ---------- |
| Abstand zwischen den Punkten (von uns berechnet) | 1,2 cm      | 8,2 cm     |
| Punkte auf dem Tisch                             | 460 bis 505 | 6 bis 12   |
| Punkte auf den beiden Vorderbeinen               | 308 bis 315 | 6 oder 7   |

![Vorderseite eines Beistelltischs, zweimal: bei 25 cm voller Punkte, bei 250 cm mit 12 Punkten und einem leeren Bein](/blog/figures/lidar-vs-photo/point-density.webp "Eine Simulation, kein Scan: die Punkte, die bei den am iPhone 12 Pro gemessenen Dichten auf dem Tisch landen. Die Seite mit 250 cm ist ein einziger Moment, die mit 25 cm braucht mehrere. Bei 250 cm bekommt das rechte Bein keinen Punkt ab.")

Bei 250 cm bekam eines der beiden Vorderbeine in keiner der 16 Positionen, die wir ausprobiert haben, auch nur einen Punkt. Der Abstand zwischen den Punkten ist doppelt so groß, wie das Bein breit ist.

Deinen fertigen Scan sagt das nicht voraus. Ein echter Scan bewegt sich, sammelt Punkte aus vielen Positionen und kombiniert sie mit der Kamera, und neuere Modelle messen vielleicht anders. Eines zeigt die Simulation aber: An alles Dünne musst du nah heran.

## Was tun, wenn du nur ein Foto hast?

Dann geht kein Scan, und eine KI schlägt die Seiten vor, die die Kamera nicht gesehen hat. Das ist der wichtigste Unterschied: Ein Scan erfasst die Rückseite, aus einem Foto bekommst du eine Rückseite, die du prüfen musst.

So geht es bei Easy Render, für die Vorschau mit einem kostenlosen Konto und ohne Kreditkarte.

1. **Such das Foto aus.** Nimm eines, das das ganze Stück schräg über eine Ecke zeigt, damit du Vorderseite, eine Seite und die Oberseite siehst. Wir empfehlen mindestens 800 Pixel an der kurzen Seite.
2. **Klick auf [Foto hochladen](/de#try)** und wähl die Datei: JPEG, PNG, WebP oder AVIF. Die Vorschau startet von selbst. Kostenlose Vorschauen haben ein Tageslimit, fang also mit deinem besten Foto an.
3. **Leg dein kostenloses Konto an,** um das Ergebnis zu sehen.
4. **Sieh dir die neun Ansichten an:** acht rund um das Stück und eine von oben. Beginn mit der Rückseite und den Seiten, die dein Foto nicht zeigt. Vergleich sie mit einem weiteren Bild oder dem Produktdatenblatt, oder frag den Lieferanten.
5. **Zähl nach:** Beine, Schubladen, Griffe und Zwischenräume.
6. **Korrigier, bevor du baust.** **Eine Ansicht korrigieren** ändert die Stelle, auf die du klickst. **Ansichten korrigieren** zeichnet alle neu, und in das Textfeld schreibst du ein Material oder ein fehlendes Teil. Beide zeigen dir vorher, was sie kosten.
7. **Klick auf 3D-Modell erstellen.** Das kostet {{renderCredits}} Credits, und schlägt das Erstellen fehl, bekommst du sie zurück. Die Tarife stehen auf der [Preisseite](/de/preise).

In einem Foto stecken keine Maße, also trägst du sie ein. Öffne den Tab **Größe**, gib Breite, Tiefe oder Höhe in Zentimetern ein und klick auf **Größe speichern**. GLB, USDZ und die AR-Ansicht nutzen dann dieses Maß.

Das richtige Foto ist die halbe Arbeit. [3D-Modell aus Fotos erstellen](/de/ratgeber/3d-modell-aus-fotos-erstellen) zeigt, welche Aufnahme sich eignet und was du auf jeder Seite prüfst.

## Was geht schief, und wie behebst du es?

Die Ursachen stammen aus Apples Hinweisen und der Studie von 2021. Die Lösungen sind unser Rat.

| Was du siehst                                 | Wahrscheinliche Ursache                                                     | Was du tust                                                                                                                             |
| --------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Die App bietet keinen LiDAR-Scan an           | Dein Gerät ist kein Pro, oder die App braucht ein neueres iOS               | **Modellname** prüfen, aktualisieren, oder viele Fotos oder ein Foto nehmen                                                             |
| Beine fehlen oder sind unterbrochen           | Sie sind zu dünn für die Punkte, die bei ihnen ankamen                      | Eine Runde auf Beinhöhe ergänzen, so nah, dass das ganze Stück gerade noch ins Bild passt; klappt es wieder nicht, die Methode wechseln |
| Löcher in Spiegel, Glas oder Chrom            | Glänzende und durchsichtige Flächen lassen sich schlecht scannen            | Nicht weiterscannen. Mehr Runden helfen nicht                                                                                           |
| Die Aufnahme bricht immer wieder ab           | Du bewegst dich zu schnell, oder das Stück ist aus dem Bild gerutscht       | Langsamer gehen und das ganze Stück im Bild halten                                                                                      |
| Die Form ist verbogen oder doppelt            | Das Stück hat sich zwischen den Runden bewegt oder verformt                 | Weiche Stücke nicht umdrehen; wiederholen, ohne es zu bewegen                                                                           |
| Ein glattes Sofa wird klumpig                 | Auf einer Fläche ohne Muster findet die Kamera kaum Details zum Vergleichen | Object Capture mit LiDAR, weiches Licht und ein gemusterter Hintergrund                                                                 |
| Ein Raum wird offen oder schief               | Ein raumhoher Spiegel, Glas, eine hohe Decke oder sehr dunkle Flächen       | Den Spiegel abdecken, das Licht einschalten, Räume einzeln scannen                                                                      |
| Du bekommst einen Quader statt deines Tischs  | RoomPlan erkennt Möbel und zeichnet sie als Quader                          | Für das Stück Object Capture oder ein Foto nehmen                                                                                       |
| Die Höhe stimmt nicht mit dem Maßband überein | Die App hat Fotos ohne Tiefe genutzt, oder die Aufnahme ist ungenau         | Das Modell auf die gemessene Höhe skalieren                                                                                             |

Für Räume [empfiehlt Apple](https://developer.apple.com/videos/play/wwdc2022/10127/) höchstens etwa 9 × 9 m, mindestens so viel Licht wie abends im Wohnzimmer und Scans unter fünf Minuten.

## FAQ

### Hat das iPhone 16 oder 17 LiDAR?

Nur die Versionen Pro und Pro Max: 16 Pro, 16 Pro Max, 17 Pro und 17 Pro Max. In Apples Liste fehlen iPhone 16, 16 Plus, 16e, 17, 17e und iPhone Air, ebenso das iPhone Duo. Ein 3D-Modell kannst du trotzdem mit jedem davon machen, aus vielen Fotos oder aus einem.

### Wie benutze ich den LiDAR-Scanner auf dem iPhone?

Über eine App, denn einen LiDAR-Knopf hat das Handy nicht. Für einen Gegenstand öffnest du Reality Composer, Apples kostenlose App, tippst auf + und wählst Object Capture; für einen Raum nimmst du eine App, die RoomPlan nennt. Eine Länge misst du schnell mit Apples App Maßband, die schon auf dem iPhone ist, sofern du sie nicht gelöscht hast.

### Kann man einen Gegenstand ohne LiDAR in 3D scannen?

Ja: Mach rundherum viele überlappende Fotos und verarbeite sie in einem Photogrammetrie-Programm. Am besten klappt das bei festen Stücken mit etwas Maserung oder Muster. Die Größe musst du danach eventuell selbst einstellen, weil normale Fotos nicht festhalten, wie weit der Gegenstand entfernt war.

### Welche Reichweite hat der LiDAR-Scanner im iPhone?

Bis zu 5 Meter, so die Studie von 2021 zum iPhone 12 Pro. Das ist das Maximum, kein guter Abstand, denn die Punkte liegen mit der Entfernung weiter auseinander; für die [App Maßband](https://support.apple.com/de-de/guide/iphone/iphd8ac2cfea/ios) empfiehlt Apple 0,5 bis 3 Meter. Bei Möbeln bleibst du so nah dran, dass das ganze Stück gerade noch ins Bild passt.

### Kann LiDAR Glas oder Spiegel scannen?

Nicht gut: Raumhohe Spiegel und Glas sind laut Apple schwierig für den Sensor, und für Object Capture rät Apple von spiegelnden oder durchsichtigen Gegenständen ab. In einem Raum deckst du den Spiegel vor dem Scan ab. Für einen Glastisch beauftragst du einen 3D-Artist, oder du startest mit einem Foto und vergleichst jedes Teil mit dem echten Tisch.
