---

group: "woocommerce-3d-models"
topic: stores
title: "3D-Produktviewer in WooCommerce einbinden"
description: "So bindest du einen 3D-Produktviewer in WooCommerce ein: mit einer fertigen GLB oder mit Modellen aus Produktfotos, samt AR-Schaltfläche und QR-Code."
date: 2026-11-29
updated: 2026-12-28
author: Jorge Rodríguez
authorType: person
keyword: "woocommerce 3d produktviewer"
cta: "Lade ein Produktfoto aus deinem WooCommerce-Shop hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor du den ganzen Katalog anbindest."
---

Einen 3D-Produktviewer bekommst du auf zwei Wegen in WooCommerce. Hast du schon eine GLB-Datei, lädst du sie über eine Viewer-Erweiterung oder ein model-viewer-Element in deiner Produktvorlage. Hast du nur Fotos, baut der WooCommerce-Connector von Easy Render die Modelle und ergänzt eine Schaltfläche für die Ansicht im Raum samt QR-Code.

![Eine runde Kaffeemühle, zur Hälfte in Creme und Grau, zur Hälfte aus mattgrauem Ton mit weißem Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/woocommerce-3d-models/hero.webp "Illustration, kein Ergebnis von Easy Render: eine Kaffeemühle, auf der einen Seite in ihrer echten Oberfläche, auf der anderen als Ton- und Drahtgittermodell gezeichnet.")

> **Teste, was Kunden als Nächstes tun.** Sie sollten den Viewer verlassen, die richtige Variante wählen und das Produkt in den Warenkorb legen können, ohne den Button zu suchen.

## Welcher Weg passt zu deinem Shop?

Fang bei dem an, was du schon hast. Ein Shop mit fertigen GLB-Dateien braucht nur eine Möglichkeit, sie zu zeigen. Ein Shop mit reinen Produktfotos braucht zuerst die Modelle.

| Ausgangslage                                             | Einbindung                              | Was du zuerst prüfst                                                   |
| -------------------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------- |
| Eine fertige GLB und ein Viewer, den du im Admin pflegst | Eine Viewer-Erweiterung für WooCommerce | Ob sie GLB annimmt und wo der Viewer erscheint                         |
| Eine fertige GLB und eine Vorlage, die du selbst pflegst | Ein Web-Viewer wie model-viewer         | Öffentliche Dateiadressen, Darstellung am Smartphone und Ladezeit      |
| Produktfotos, noch keine Modelle                         | Der Connector von Easy Render           | Produktanzahl und Credit-Summe auf dem Button, danach die Produktseite |

Die ersten beiden Wege setzen ein drehbares Modell direkt in die Produktseite. Der Connector lässt deine Galerie, wie sie ist, und ergänzt unter dem Warenkorb-Bereich einen Button. Der öffnet das Modell auf einer eigenen Seite für 3D und AR.

Die [WooCommerce-Dokumentation zu Arty](https://woocommerce.com/document/arty-3dmodelviewer/) zeigt ein Beispiel für eine Erweiterung, die GLB annimmt und dich Position und Höhe des Viewers festlegen lässt. Sie setzt ein Arty-Konto mit Abo voraus. Prüf die Erweiterung, die du installieren willst, vor allem bei Produkten mit mehreren Varianten.

## Du hast schon eine GLB-Datei

1. Nimm ein bestehendes Produkt auf einer Staging-Kopie deines Shops. Lass sein [Produktbild und die Produktgalerie](https://woocommerce.com/document/adding-product-images-and-galleries/) in WooCommerce stehen, mit einem Foto für jede wichtige Variante.
2. Lade die GLB hoch und verknüpf sie in deiner Erweiterung mit dem Produkt. Pflegst du die Vorlage selbst, zeigen die [Beispiele von model-viewer](https://modelviewer.dev/examples/loading/), wie du Modell und Vorschaubild angibst. Leg die Dateien unter HTTPS-Adressen ab, die ohne Shop-Login laden, und erlaube Cross-Origin-Zugriffe, wenn das Modell auf einem anderen Server liegt.
3. Öffne das Produkt abgemeldet, so wie ein Kunde. Dreh das Modell, wechsle die Variante und leg die gewünschte Variante in den Warenkorb. Wiederhole das in Smartphone-Breite und in den Browsern, die du unterstützt.

| Erwartetes Verhalten                                 | Was du prüfst                                                                    |
| ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| Das normale Foto erscheint, bevor das Modell lädt    | Produktfoto an seinem Platz lassen und ein Vorschaubild für den Viewer setzen    |
| Nach dem Variantenwechsel öffnet das richtige Modell | Modelle und Bezeichnungen gegen die echte Artikelnummer oder Varianten-ID testen |
| Die Kaufbedienung bleibt erreichbar                  | Viewer schließen und die Variante von der Seite aus in den Warenkorb legen       |

Prüf die Datei, bevor du sie verknüpfst. Eine GLB ist eine einzige Binärdatei mit Geometrie, Texturen und Materialien, deshalb bevorzugen Web-Viewer dieses Format. Welche Teile darin stecken, erklärt [Was ist eine GLB-Datei?](/de/ratgeber/glb-datei).

Am Smartphone zählt das Gewicht. Ein Modell mit mehreren Megabyte lässt Kunden im Mobilfunknetz warten, also [komprimier die GLB](/de/ratgeber/glb-komprimieren) und vergleich das Ergebnis mit dem Original, bevor du es hochlädst.

Hast du noch kein Modell, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die Wege, vom 3D-Artist bis zum Modell aus einem einzigen Produktfoto.

## Wie funktioniert der Connector von Easy Render?

Der WooCommerce-Connector von Easy Render macht aus deinen Produktfotos 3D-Modelle. Jedes Produkt mit fertigem Modell bekommt auf seiner Seite einen Button „In deinem Raum ansehen“ und einen QR-Code. Du brauchst WordPress ab 6.0, PHP ab 7.4, WooCommerce und Produktfotos, die über HTTPS ausgeliefert werden.

1. [Lade das Plugin-ZIP herunter](/downloads/easyrender-3d.zip). Lade es dann unter **Plugins → Neues Plugin hinzufügen → Plugin hochladen** hoch, wie es die [WordPress-Dokumentation zu Plugins](https://wordpress.org/documentation/article/manage-plugins/) beschreibt, und aktiviere es.
2. Öffne **WooCommerce → 3D & AR** und klick auf **Mit Easy Render verbinden**. Melde dich an oder leg ein kostenloses Konto an und bestätige, dass es dein Shop ist.
3. Lies den Button, bevor du klickst. Die Seite zählt die veröffentlichten Produkte mit HTTPS-Foto und ohne Modell, fragt bei Easy Render den Preis an und zeigt Produktanzahl und Credit-Summe direkt auf dem Button. Willst du klein anfangen, wähle **Produkte auswählen** und hak eines an: Der Button zeigt dann den Preis für dieses eine.
4. Klick ihn an. Die Produkte werden in Paketen zu je 100 verschickt, und der Klick trägt die Summe mit, die du gesehen hast. Ein Durchlauf, der mehr kosten würde, wird abgelehnt statt abgebucht.
5. Verfolge den Fortschritt in der neuen Spalte 3D der Produktliste, in der jedes Produkt seinen Status zeigt.

Der Connector nutzt jeweils das Hauptbild des Produkts. Produkte ohne HTTPS-Foto werden übersprungen und mitgezählt, damit du weißt, wie viele noch ein Foto brauchen.

Mit dem Foto schickt der Connector die Maße, die du im Tab **Versand** der Produktdaten als Länge, Breite und Höhe eingetragen hast, und das Modell startet in dieser Größe. Änderst du die Maße später in WooCommerce, trag sie bei Easy Render im Tab „Größe“ der Render-Seite nach.

Credits werden erst abgebucht, wenn der Bau eines Modells startet, nie vor deinem Klick. Ein fertiges Modell kostet {{renderCredits}} Credits, wie die [Easy-Render-Preise](/de/preise) zeigen. Solange etwas offen ist, prüft ein Hintergrundjob alle fünf Minuten den Stand und überträgt ihn nach WooCommerce, du kannst die Seite also schließen.

| Status in der Spalte 3D              | Was er bedeutet                                                | Was du tust                                                                 |
| ------------------------------------ | -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 3D fertig                            | Das Modell ist fertig, der Button erscheint am Produkt         | Produktseite öffnen und Button und QR-Code prüfen                           |
| In Arbeit                            | Das Produkt steht in der Warteschlange, im Entwurf oder im Bau | Nichts, die Spalte aktualisiert sich selbst                                 |
| Wartet auf Credits                   | Dem Konto sind während des Durchlaufs die Credits ausgegangen  | Credits über den Link auf der Seite nachkaufen, dann geht es weiter         |
| Braucht ein brauchbares Foto         | Aus dem Hauptbild ließ sich kein Modell bauen                  | Durch ein scharfes Foto des ganzen Produkts vor einer glatten Wand ersetzen |
| Fehlgeschlagen, wird erneut versucht | Der Bau ist fehlgeschlagen, die Credits wurden erstattet       | Den Button erneut klicken, um das Produkt noch einmal zu senden             |

![WooCommerce-Produktseite im Storefront-Theme mit Produktfoto, Preis, Warenkorb-Button, einem Button View in your room und einem QR-Code](/blog/figures/woocommerce-3d-models/storefront-test.webp "Ausschnitt einer WooCommerce-Produktseite im Storefront-Theme mit aktivem Connector: Galerie und Warenkorb bleiben, wo sie waren, Button und QR-Code sitzen unter dem Warenkorb-Bereich.")

## Was sehen deine Kunden?

„In 3D ansehen“ öffnet das Modell direkt auf der Produktseite, wo deine Kunden es drehen und heranzoomen. Es lädt erst nach dem Klick, die Seite wird also nicht langsamer.

Am Smartphone öffnet „In deinem Raum ansehen“ die 3D- und AR-Seite des Modells. Von dort übergibt ein iPhone oder iPad an [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) und ein Android-Smartphone an [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de), ohne dass eine App nötig ist. Am Computer scannen Kunden den QR-Code und nehmen dieselbe Seite so aufs Smartphone mit.

Soll sich dieselbe Seite auch vom Anhänger oder Karton aus öffnen lassen, erstell einen Code für den Druck. Welche Adresse hineingehört und wie viel weißer Rand nötig ist, erklärt [QR-Code mit AR am Produkt](/de/ratgeber/qr-code-augmented-reality).

Ein Produkt ohne fertiges Modell zeigt keinen Button. Ein halb verarbeiteter Katalog zeigt also nie ein leeres Bedienelement. Willst du den Button woanders platzieren, etwa in einem Produkt-Tab, nimm den Shortcode `[easyrender_ar id="123"]` mit der Produkt-ID aus WooCommerce.

Deinstallierst du das Plugin, verschwindet der Button von deinen Produktseiten, und die Modelle bleiben in deinem Easy-Render-Konto. In deinen Produktdaten und der Galerie musst du nichts von Hand aufräumen.

## Was prüfst du, bevor Kunden es sehen?

| Symptom                                     | Was du prüfst                                                                  |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| Der Abruf des Modells liefert 403           | Modell-URL in einem privaten Fenster öffnen und die Rechte des Servers prüfen  |
| Das Produktfoto verschwindet                | Platzierung prüfen und die WooCommerce-Galerie in der Vorlage wiederherstellen |
| Die Seite springt, wenn der Viewer lädt     | Ein festes Seitenverhältnis für Vorschaubild und Viewer reservieren            |
| Der AR-Button öffnet nie den mobilen Viewer | Gerät, Browser und den AR-Weg des Viewers prüfen                               |

Öffne ein Produkt auf einem iPhone und auf einem Android-Smartphone, bevor du die Funktion ankündigst. Die [AR-Dokumentation von model-viewer](https://modelviewer.dev/examples/augmentedreality/) beschreibt die Übergabe und welches Format jedes Gerät nutzt. Lass Fotos und die schriftlichen Maße auf der Seite, damit Kunden auf jedem Gerät entscheiden können.

Verkaufst du auch über Shopify, erklärt [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify) die Mediengalerie, die angenommenen Formate und die Dateigrenzen.

## FAQ

### Brauche ich ein WooCommerce-Plugin für einen 3D-Viewer?

Ein Plugin lohnt sich, wenn du Modelle in WordPress verwalten willst, ohne Vorlagen anzufassen. Gehört dir das Theme, kannst du einen Web-Viewer in die Produktvorlage einbauen und Modelladressen, Vorschaubilder und Varianten selbst pflegen. Bei beiden Wegen sollten Galerie und Warenkorb am Smartphone voll nutzbar bleiben.

### Kann ich dieselbe GLB auf iPhone und Android nutzen?

Eine GLB funktioniert in einem Browser-Viewer und versorgt Scene Viewer unter Android. Ein iPhone übergibt an Quick Look, das USDZ liest, und manche Viewer erzeugen diese Datei für dich. Easy Render liefert für jedes fertige Modell beide Dateien, und die Originalfotos bleiben für Geräte ohne AR auf der Seite.

### Verändert der Connector von Easy Render meine Produktgalerie?

Nein, Galerie, Preis und Warenkorb bleiben, wie sie sind, und unter dem Warenkorb-Bereich kommen ein Button „In deinem Raum ansehen“ und ein QR-Code dazu. Produkte ohne fertiges Modell zeigen nichts Neues. Du kannst den Button außerdem mit einem Shortcode und der Produkt-ID an anderer Stelle platzieren.

### Was prüfe ich, bevor ich weitere Produkte verarbeite?

Öffne ein fertiges Produkt in einem abgemeldeten Browser und prüf Button, QR-Code und Modell auf einem Smartphone. Lies vor jedem Durchlauf Produktanzahl und Credit-Summe auf dem Button. Kümmere dich zuerst um die Produkte mit dem Status „Needs a usable photo“, denn diese werden übersprungen.
