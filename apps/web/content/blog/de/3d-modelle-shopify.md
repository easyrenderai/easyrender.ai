---

group: "shopify-3d-models"
topic: stores
title: "3D-Modelle zu Shopify-Produkten hinzufügen"
description: "3D-Modelle in Shopify: welche Formate und Dateigrößen Shopify annimmt, wie der Upload geht, wie du dein Theme prüfst und wie Kunden das Modell in AR sehen."
date: 2026-11-20
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "shopify 3d"
cta: "Lade ein Produktfoto hoch, prüf die kostenlose Vorschau der Blickwinkel und leg die GLB danach in einem Shopify-Produktentwurf ab."
---

Für ein 3D-Modell auf einer Shopify-Produktseite lädst du eine GLB- oder USDZ-Datei im Bereich Medien des Produkts im Shopify-Adminbereich hoch. Shopify nimmt Dateien bis 500 MB an und optimiert jedes Modell über 15 MB automatisch. Dein Theme muss 3D-Medien unterstützen, und ein klares Produktfoto bleibt an erster Stelle der Galerie.

![Ein offener Versandkarton, zur Hälfte aus grüner Pappe und zur Hälfte aus mattgrauem Ton mit weißem Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/shopify-3d-models/hero.webp "Illustration, kein Ergebnis von Easy Render: ein offener Versandkarton, auf der einen Seite aus grüner Pappe, auf der anderen als Ton- und Drahtgittermodell gezeichnet.")

## Was nimmt Shopify für 3D-Modelle an?

Die Regeln stehen auf Shopifys Seite zu den [Arten von Produktmedien](https://help.shopify.com/de/manual/products/product-media/product-media-types), die wir am 30. November 2026 geprüft haben. Sie passen in eine Tabelle, also halt sie bereit, während du die Dateien vorbereitest.

| Medium    | Formate                                    | Grenze pro Datei                            | Hinweis                                              |
| --------- | ------------------------------------------ | ------------------------------------------- | ---------------------------------------------------- |
| 3D-Modell | GLB, USDZ                                  | 500 MB                                      | Dateien über 15 MB werden automatisch optimiert      |
| Bild      | PNG, JPEG, WebP, HEIC, GIF, TIFF, BMP, SVG | 20 MB, bis 5000 × 5000 px oder 25 Megapixel | PNG, danach JPEG, passt für die meisten Produktfotos |
| Video     | MP4, MOV, WebM                             | 1 GB, bis 10 Minuten und 4K                 | Kunden bekommen es als MP4 oder HLS ausgeliefert     |

Ein Produkt fasst laut [Shopify-Anleitung zum Hinzufügen von Medien](https://help.shopify.com/de/manual/products/product-media/add-media) bis zu 250 Medien, Bilder, Videos und 3D-Modelle zusammen. Das erste Element ist das Hauptmedium und erscheint in Kollektionen, im Warenkorb und im Checkout.

Shopifys [Entwicklerdokumentation zu Produktmedien](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) sagt, dass 3D-Modelle im Web als GLB und für AR unter iOS als USDZ ausgeliefert werden. GLB ist die Datei, die Browser anzeigen, und eine [USDZ-Datei](/de/ratgeber/usdz-datei) ist Apples Format für Augmented Reality auf iPhone und iPad.

## Was prüfst du vor dem Upload?

Nimm ein bestehendes Produkt mit klaren Fotos und ein Modell, das du selbst schon geöffnet hast. Öffne die GLB in einem eigenständigen 3D-Viewer und dreh sie, bis du Rückseite und Unterseite siehst. Prüf Ausrichtung, Oberflächen und Texturen und notier die Dateigröße.

Die Ausrichtung ist die häufigste Überraschung. Die [glTF-2.0-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) legt +Y als oben fest und lässt die Vorderseite nach +Z zeigen, deshalb liegt eine Datei mit anderer Konvention im Viewer auf dem Rücken.

![Die GLB des Drehsessels, die Easy Render gebaut hat, erneut in Blender in neutraler grauer Ansicht geöffnet](/blog/figures/shopify-3d-models/chair-inspection.webp "Die GLB des Drehsessels, die Easy Render gebaut hat, erneut in Blender in neutraler grauer Ansicht geöffnet, um Form und Ausrichtung vor dem Upload zu prüfen.")

Die Dateigröße entscheidet, wie lange Kunden warten. Shopify optimiert alles über 15 MB, aber wenn du die Datei vorher selbst verkleinerst, bestimmst du, was sich ändert. Den Unterschied zwischen einer GLB und ihrer Variante aus mehreren Dateien erklärt [GLB oder glTF](/de/ratgeber/glb-vs-gltf).

| Was du prüfst                            | Wo du nachsiehst                        |
| ---------------------------------------- | --------------------------------------- |
| Ausrichtung und Texturen der Quell-GLB   | Eigenständiger 3D-Viewer vor dem Upload |
| Dateigröße gegenüber der 15-MB-Grenze    | Dateimanager vor dem Upload             |
| Ob die Verarbeitung abgeschlossen ist    | Bereich Medien des Produktentwurfs      |
| Vorschaubild und Position in der Galerie | Theme-Vorschau des Produkts             |

## Wie lädst du das Modell im Shopify-Adminbereich hoch?

1. Öffne im Shopify-Adminbereich **Produkte** und wähl ein Produkt aus. Nimm für den ersten Test ein Duplikat im Status **Entwurf**, denn das Original würde als Entwurf aus dem Verkauf verschwinden.
2. Lade die GLB- oder USDZ-Datei im Bereich **Medien** über die Upload-Schaltfläche hoch oder zieh sie auf den Bereich. In der Shopify-App fügt das Plus-Symbol im selben Bereich Medien hinzu.
3. Warte, bis die Verarbeitung fertig ist, und speichere das Produkt.
4. Zieh ein klares Foto an die erste Stelle. Dieses Hauptmedium erscheint in Kollektionen, im Warenkorb und im Checkout, wo ein drehbares Modell nicht hilft.
5. Öffne die Produktvorschau, wähl das Modell in der Galerie aus und dreh es bis zur Rückseite und Unterseite.

Lehnt Shopify den Upload ab, vergleich zuerst Format und Größe mit der Tabelle oben. Öffne die Datei danach erneut in deinem Viewer, denn eine GLB, die sich dort nicht öffnen lässt, verarbeitet auch Shopify nicht.

Weißt du nicht, welchen Produkten noch ein Modell fehlt, kann ein KI-Assistent sie dir auflisten. Wie das mit reinem Lesezugriff geht, zeigt der [Ratgeber zum Shopify-MCP-Server](/de/ratgeber/shopify-mcp). Die GLB lädst du weiterhin selbst hoch, mit den Schritten oben.

## Zeigt dein Theme 3D-Modelle an?

Der Upload kann klappen, und der Shop zeigt trotzdem nichts. Shopifys [Seite zu Produktmedien](https://help.shopify.com/de/manual/products/product-media) sagt, dass du ein Theme brauchst, das 3D-Modelle und Videos unterstützt, und dass ältere Versionen mancher Themes ein Update brauchen.

Such in den Funktionen deines Themes nach Produktmedien oder 3D-Modellen, bevor du der Datei die Schuld gibst. Eine eigene oder stark angepasste Produktvorlage zeigt manchmal nur Bilder, also teste genau diese Vorlage und nicht die Standardvorlage des Themes.

| Wenn du das siehst                                        | Prüfe zuerst                                                             |
| --------------------------------------------------------- | ------------------------------------------------------------------------ |
| Shopify lehnt den Upload ab                               | Dateiformat und Dateigröße                                               |
| Die Datei ist im Admin sichtbar, der Viewer fehlt im Shop | 3D-Unterstützung des Themes und seine Version                            |
| Der Viewer funktioniert, AR startet nicht                 | Gerät, Browser und die verarbeitete AR-Datei                             |
| Das Modell erscheint vor dem Hauptfoto                    | Reihenfolge der Elemente unter **Medien**                                |
| Das Modell lädt langsam                                   | Dateigröße und die Zeit, bis sich das Modell drehen lässt                |
| Die Oberfläche sieht anders aus                           | Quellmodell und verarbeitete Datei bei ähnlicher Beleuchtung vergleichen |

## Wie öffnen Kunden das Modell in AR?

Auf iPhone und iPad übergibt ein passendes Theme das Modell an [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/), Apples Viewer für USDZ. Unter Android läuft AR über Googles Scene Viewer, wenn das Theme es anbietet.

Teste den ganzen Weg, nicht nur das Öffnen. Wer AR öffnet, sollte mit der gewählten Variante auf der Produktseite landen, ohne dass die Seite neu lädt. Wie andere Händler den AR-Button beschriften, zeigen diese [AR-Beispiele aus dem Handel](/de/ratgeber/augmented-reality-einzelhandel).

| Gerät                   | Was funktionieren sollte                                                      |
| ----------------------- | ----------------------------------------------------------------------------- |
| Computer                | Das erste Produktfoto erscheint, das Modell lässt sich öffnen und drehen      |
| Smartphone              | Modell und Bedienung bleiben nutzbar, die Produktfotos sind weiter erreichbar |
| Kompatibles Apple-Gerät | Falls AR angeboten wird, öffnet sich Quick Look und du kommst zurück zum Shop |

## Was tust du, wenn du Fotos, aber kein Modell hast?

Die meisten Kataloge starten nur mit Fotos. [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) vergleicht die Wege, vom 3D-Artist über Photogrammetrie bis zum Modell aus einem einzigen Produktfoto.

Easy Render baut ein Modell aus einem Foto. Die Vorschau der Blickwinkel ist mit einem kostenlosen Konto gratis, ein fertiges Modell kostet {{renderCredits}} Credits, wie die [Easy-Render-Preise](/de/preise) zeigen. Jedes fertige Modell lädst du als GLB und USDZ herunter, auf Wunsch auch als OBJ, FBX und BLEND, und GLB wie USDZ passen direkt in den Bereich Medien.

Für einen ganzen Katalog arbeitet die Easy-Render-App für Shopify anders: Sie baut Modelle aus deinen Produktfotos und fügt über einen Theme-Block eine Schaltfläche „View in your room“ und einen QR-Code hinzu. Der Zugang läuft auf Einladung und setzt ein Online-Store-2.0-Theme voraus.

Shopify hat kein eigenes Feld für Abmessungen, das Easy Render lesen könnte. Trag Breite, Tiefe oder Höhe deshalb im Tab „Größe“ der Render-Seite ein, bevor du die Dateien herunterlädst oder das Modell veröffentlichst; dann zeigt AR das Stück in echter Größe.

Was 3D auf einer Produktseite bringt und wo Fotos die Arbeit machen, steht im [Ratgeber zu 3D-Modellen für Onlineshops](/de/ratgeber/3d-modelle-fuer-onlineshops).

## FAQ

### Welche 3D-Formate nimmt Shopify an?

Shopify nimmt GLB und USDZ für 3D-Modelle an, bis 500 MB pro Datei, und optimiert Dateien über 15 MB automatisch. Bilder dürfen bis 20 MB groß sein, Videos bis 1 GB. Ein Produkt fasst insgesamt bis zu 250 Medien, Bilder, Videos und 3D-Modelle zusammengezählt.

### Zeigt jedes Shopify-Theme 3D-Modelle an?

Nein. Shopify verlangt ein Theme, das 3D-Modelle und Videos unterstützt, und manche ältere Theme-Versionen brauchen erst ein Update. Auch eine eigene Produktvorlage zeigt manchmal nur Bilder. Öffne deshalb einen Entwurf auf dem Smartphone und prüf, ob sich das Modell aus der Galerie öffnen lässt und du zu den Fotos zurückkommst.

### Soll das 3D-Modell das erste Produktfoto ersetzen?

Nein. Lass ein klares Produktfoto an erster Stelle und setz das Modell hinter die Bilder, die das Produkt am schnellsten erklären. Das erste Element erscheint auch in Kollektionen, im Warenkorb und im Checkout. Dreh das Modell auf dem Smartphone und prüf, dass du ohne Neuladen zu den Fotos zurückwechselst.

### Warum sieht mein Modell nach dem Upload anders aus?

Shopify optimiert Geometrie und Texturen von Dateien über 15 MB und versucht dabei, das Aussehen zu erhalten. Vergleich das verarbeitete Modell bei ähnlichem Licht mit der Quelldatei. Hat sich etwas verändert, verkleinere die Datei selbst unter 15 MB, damit du bestimmst, was vereinfacht wird, und lade sie erneut hoch.
