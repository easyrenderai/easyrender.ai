---

group: 3d-models-for-ecommerce
topic: stores
title: "3D-Modelle für Onlineshops: 4 Wege zum Modell"
description: "Vier Wege zu 3D-Modellen für deinen Onlineshop, vom 3D-Artist bis zur KI mit einem Foto: was du brauchst und welche Dateien Shopify annimmt."
date: 2026-11-15
updated: 2026-12-27
author: Jorge Rodríguez
authorType: person
keyword: "3d modelle für onlineshops"
cta: Nimm ein Stück mit Tiefe, ein Sideboard oder einen Drehsessel, und prüf jede Ansicht, bevor du entscheidest, ob sich 3D für deinen Shop lohnt.
---

Ein 3D-Modell für den Onlineshop ist eine Datei, meist GLB oder USDZ, mit der Käufer ein Produkt am Bildschirm drehen und es am Handy per AR in ihren Raum stellen können. Shops kommen auf vier Wegen an solche Modelle: über einen 3D-Artist, über die CAD-Daten des Herstellers, durch Scannen des Produkts oder mit KI aus einem einzigen Foto.

![Illustration eines braunen Leder-Loafers neben seinem Schuhkarton, die Spitze aus echtem Leder, die Ferse aus mattgrauem Ton mit weißem Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/3d-models-for-ecommerce/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Loafer, halb aus Leder, halb als Ton- und Drahtgittermodell gezeichnet, neben seinem Karton.")

> **Prüf ein Produkt, bevor du den Katalog ausbaust.** Kontrolliere das Modell in deinem Shop auf dem Handy und am Desktop. Rechne mit angenommenen Modellen, abgelehnte Versuche und Korrekturen eingeschlossen.

## Was bringt ein 3D-Modell auf der Produktseite?

Ein Foto zeigt die Ansicht, die du gewählt hast. Bei einem 3D-Modell wählt der Käufer: die Rückseite eines Bücherregals, die Unterseite eines Couchtischs, die Form des Polsters eines Loungesessels.

![Ein grau gepolsterter Drehsessel auf seinem Katalogfoto, schräg von hinten gesehen](/showcase/swivel-chair.jpg "Das Katalogfoto: eine Ansicht, von hinten, vom Fotografen gewählt.")
![Derselbe graue Drehsessel als 3D-Modell in einem Viewer, den der Käufer drehen kann, um Front und Sitzfläche zu sehen](/showcase/swivel-chair.glb "Das Modell, das Easy Render aus diesem Foto gebaut hat: Der Käufer wählt die Ansicht, Front und Sitzfläche eingeschlossen.")

Auf iPhone und iPad öffnet sich eine USDZ-Datei in [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) und stellt das Objekt über die Kamera in den Raum. Auf Android macht Googles [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) dasselbe mit einer GLB-Datei.

AR zeigt, wie ein Stück im Raum wirkt. Bei einem Modell von Easy Render sehen Käufer es in echter Größe, sobald du im Tab „Größe“ seine Breite, Tiefe oder Höhe einträgst.

## Wie misst du, ob sich 3D lohnt?

Leg fest, was 3D ändern soll, bevor du für ein Modell bezahlst. Für Möbelshops sind etwa Fragen zu Rückseite und Form sowie die Nutzung des Viewers interessant. Ob sich die Warenkorbrate verändert, musst du an deinem eigenen Katalog prüfen.

Wir veröffentlichen keine Zahlen zu Konversion oder Retouren durch 3D. Behandle jede Zahl, die du liest, als Behauptung, die du an deinem eigenen Katalog testest, etwa mit dieser Methode.

Wähl fünf bis zehn Produkte, die ein Modell bekommen, und eine passende Gruppe ähnlicher Produkte ohne Modell. Lass Preise, Fotos und Texte bei beiden vier bis sechs Wochen unverändert. Vergleich dann die Warenkorbrate pro Produktaufruf zwischen den beiden Gruppen und lies die Retourengründe.

Willst du AR auf dieselbe Weise testen, findest du im [Testplan für AR im Shop](/de/ratgeber/augmented-reality-einzelhandel) eine Entscheidungsregel und eine Wochentabelle zum Kopieren. Was du am Handy selbst prüfst, steht in [Augmented Reality für Möbel](/de/ratgeber/moebel-augmented-reality).

Auf deiner eigenen Website löst [model-viewer](https://github.com/google/model-viewer/blob/master/packages/model-viewer/src/features/ar.ts) Ereignisse aus, die du an deine Webanalyse schicken kannst. Ein `camera-change`-Ereignis mit der Quelle `user-interaction` heißt, dass der Käufer das Modell gedreht hat. `ar-status` meldet, ob eine AR-Sitzung startet oder scheitert, und `quick-look-button-tapped` feuert, wenn ein iPhone an Quick Look übergibt.

## Welche Dateien braucht ein Shop für 3D?

GLB fürs Web und für Android, USDZ für AR auf Apple-Geräten. Die meisten Plattformen mit 3D-Unterstützung nehmen eines von beiden oder beide.

Welches Gerät was öffnet und wie aus der einen Datei die andere wird, steht unter [GLB zu USDZ](/de/ratgeber/glb-vs-usdz). OBJ, FBX und weitere Formate erklärt [3D-Dateiformate](/de/ratgeber/3d-dateiformate).

![Ein Produktmodell in zwei Dateien: Die GLB-Datei öffnet sich auf einer Produktseite in jedem Browser und per Scene Viewer in AR auf Android, die USDZ-Datei in AR Quick Look auf iPhone und iPad](diagram:store-files "Ein Modell, zwei Dateien, drei Orte, an denen Käufer es sehen. Eine selbst gebaute Website kann über model-viewer beide ausliefern.")

### Unterstützt Shopify 3D-Modelle?

[Shopify nimmt 3D-Modelle als Produktmedien an](https://help.shopify.com/de/manual/products/product-media/product-media-types), als GLB oder USDZ, bis 500 MB, an derselben Stelle, an der du Fotos hinzufügst. Bei Dateien über 15 MB werden Geometrie und Texturen beim Upload optimiert. Shopify wandelt jedes Modell so um, dass es eine GLB- und eine USDZ-Version gibt.

Jeden Schritt vom Upload bis zum Theme zeigt [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify).

### WooCommerce und eigene Websites

WooCommerce-Shops ergänzen 3D über Erweiterungen, etwa den [Arty 3D Viewer](https://woocommerce.com/products/arty-3d-viewer/) im WooCommerce-Marktplatz. Auf einer selbst gebauten Website zeigt Googles quelloffene Komponente [model-viewer](https://modelviewer.dev/) eine GLB-Datei an, und `ar-modes="webxr scene-viewer quick-look"` gibt jedem Handy seinen eigenen AR-Viewer. Die Schritte für WooCommerce zeigt [3D-Produktviewer in WooCommerce einbinden](/de/ratgeber/woocommerce-3d-produktviewer).

### Wie groß darf ein Produktmodell sein?

Shopify nimmt auch große Dateien an. Auf dem Handy des Käufers können sie jedoch langsam laden. Scene Viewer veröffentlicht die klarsten Vorgaben, die wir kennen, daran messen wir unsere eigenen Dateien.

| Vorgabe     | Empfehlung von Scene Viewer                      | Fünf Modelle aus unserem Showcase  |
| ----------- | ------------------------------------------------ | ---------------------------------- |
| Dreiecke    | Bis 100.000, ideal 30.000 bis 50.000             | 14.590 bis 69.910                  |
| Textur      | Höchstens 2048 × 2048                            | Je eine Farbtextur mit 1024 × 1024 |
| Materialien | Bis 10                                           | Je eines                           |
| Dateigröße  | 10 MB, größere Modelle laufen womöglich schlecht | 308.468 bis 1.302.804 Byte         |

Scene Viewer listet außerdem die glTF-Erweiterungen auf, die es unterstützt. Eine Datei, die auf eine Erweiterung außerhalb dieser Liste angewiesen ist, etwa WebP-Texturen, öffnet sich womöglich nicht. Eine GLB für Android-AR ist mit PNG- oder JPEG-Texturen am sichersten. Öffne sie auf einem echten Android-Handy, bevor du sie auf einer Produktseite verlinkst.

## Wo kannst du dasselbe 3D-Modell noch einsetzen?

Eine GLB lässt sich auch außerhalb deiner Produktseite nutzen. Das nehmen diese Kanäle an, Stand 27. Dezember 2026.

| Kanal                                  | Was er annimmt                                                                                   | Vorher prüfen                                                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Produktseite bei Amazon                | Dein Modell, hochgeladen über den Image Manager in Seller Central. Amazon berechnet dafür nichts | Ob es die Funktion in deinem Land und deiner Kategorie gibt                                                          |
| Google Suche, über das Merchant Center | Ein Link zu einer GLB oder glTF im Produktfeed, empfohlen sind 10 MB, höchstens 15 MB            | Nur Artikel für Haus und Wohnung sowie Schuhe, die in den USA, Kanada, Australien, Japan oder Indien verkauft werden |
| E-Mail oder Chat                       | Ein Link zur öffentlichen Seite deines Easy-Render-Modells mit Viewer und AR-Button              | Ob du das Modell auf öffentlich gestellt hast                                                                        |

Quellen sind die [Amazon-Seite zu 3D und AR](https://sell.amazon.com/tools/3d-ar), die sich an Verkäufer in den USA richtet, und die Google-Hilfe dazu, [wo 3D-Modelle erscheinen](https://support.google.com/merchants/answer/13675100) und [welche Datei Google annimmt](https://support.google.com/merchants/answer/13674896).

Bewahr von jeder Datei, für die du bezahlst, eine eigene Kopie auf. [Modelry hat im Dezember 2026 geschlossen](https://www.cgtrader.com/blog/modelry-has-closed), und die 3D-Viewer, die Shops von dort eingebettet hatten, funktionieren nicht mehr. Ob du einen gehosteten Viewer nimmst oder die Datei selbst auslieferst, vergleicht [Sketchfab-Alternativen](/de/ratgeber/sketchfab-alternativen).

## Wie entstehen 3D-Produktmodelle?

Es gibt vier Wege. Wir bewerten sie nach vier Kriterien: ob du das Produkt vor Ort brauchst, wie viel eigene Zeit es kostet, wie genau die verdeckten Seiten wiedergegeben werden und woran es scheitert.

### Einen 3D-Artist beauftragen

Ein Artist baut das Modell aus deinen Fotos, Zeichnungen und Maßen. Das Produkt muss nicht vor Ort sein, Briefing und Wartezeit kosten aber am meisten Zeit. Dafür lassen sich auch Details gezielt ausarbeiten, die auf einem einzelnen Foto fehlen. Angebote auf Fiverr oder Upwork hängen von der Komplexität des Stücks ab.

Fazit: der richtige Weg, wenn das Modell exakt sein muss, etwa bei einem Sofa in drei Breiten, oder für ein Hauptprodukt einer Kampagne.

### Die CAD-Daten des Herstellers nutzen

Wenn du eigene Entwürfe verkaufst, hat die Fertigung vielleicht schon CAD- oder SketchUp-Dateien. Die Form ist exakt, webtauglich sind sie aber selten: Meist brauchen sie echte Texturen und deutlich weniger Dreiecke, bevor sie auf dem Handy gut laden.

Fazit: Frag zuerst danach, wenn dir die Entwürfe gehören. Plan die Nacharbeit ein, denn eine Fabrikdatei kann weit mehr Details enthalten als die 100.000 Dreiecke von Scene Viewer.

### Das Produkt scannen

Photogrammetrie-Apps wie Polycam und [RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide) bauen ein Modell aus vielen überlappenden Fotos. RealityScan beginnt nach 20 Bildern mit der Verarbeitung und nimmt bis zu 300. Du brauchst das Stück vor Ort und Platz, um ganz darum herumzugehen.

Fazit: gut geeignet für Stücke mit Struktur, die in deinem Lager stehen, etwa ein Rattanstuhl oder ein Sideboard aus Eiche. An Glas, Spiegeln und poliertem Metall scheitert er.

### Mit KI aus einem Foto erzeugen

Bild-zu-3D-Werkzeuge wie Meshy, Tripo und Easy Render starten mit einem einzigen Bild. Das ist der einzige Weg, wenn du ein Lieferantenfoto hast und nicht an das Stück herankommst. Das Foto zeigt nur eine Seite, deshalb prüfst du die Rückseite in der Vorschau, bevor du das Modell behältst.

![Vier Renderings desselben Modells einer gealterten grauen Tonvase mit erhabenen Ringen, jeweils um eine Vierteldrehung versetzt, auf grauem Boden](/blog/figures/3d-models-for-ecommerce/clay-vase-model-views.webp "Das Tonvasenmodell, das Easy Render aus einem Produktfoto gebaut hat, in Blender 5.2.3 von vier Seiten gerendert, jeweils eine Vierteldrehung weiter. Runde, matte Objekte wie dieses sind der einfache Fall.")

Fazit: der Weg für einen Katalog aus Lieferantenfotos. Jeden Weg mit seinen Voraussetzungen und Schwächen beschreibt [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

Ob du jemanden beauftragst oder mit einem Foto startest, vergleicht [3D-Modellierer oder KI](/de/vergleich/vergleich-3d-modellierer-oder-ki). Zwei der Werkzeuge stellen [Meshy](/de/vergleich/vergleich-meshy) und [Tripo](/de/vergleich/vergleich-tripo) genauer vor. Weitere Werkzeuge findest du unter [KI-3D-Modell-Generatoren](/de/ratgeber/beste-ki-3d-generatoren).

## Vom Möbelfoto zum Produktmedium in Shopify

Geh diesen wiederholbaren Ablauf mit einem einzigen Produkt durch, bevor du eine ganze Serie startest. Die Shopify-Schritte folgen der [Shopify-Hilfe zu Produktmedien](https://help.shopify.com/de/manual/products/product-media/add-media).

1. Wähl ein scharfes Foto im Dreiviertelwinkel, das das ganze Stück samt Füßen zeigt. Bewahre die echten Produktmaße getrennt auf.
2. Lad es bei Easy Render hoch und sieh dir die Vorschau an. Prüf Rückseite, Zahl der Beine und offene Flächen, bevor du das vollständige Modell baust.
3. Lad die GLB herunter. Dreh die fertige Datei und vergleiche sichtbare Details mit deinem Ausgangsfoto; verwirf ein falsches Modell, auch wenn die Erstellung geklappt hat.
4. Öffne in Shopify die Produkte, wähl das Produkt und füg die GLB im Bereich Medien als neuen Upload hinzu. Warte, bis die Verarbeitung fertig ist.
5. Prüf, ob dein Theme 3D-Medien unterstützt. Öffne den echten Shop auf dem Handy und am Desktop und kontrolliere Textur, Drehung und Ladezeit. Teste AR getrennt auf einem kompatiblen Handy.

Den Drehsessel weiter oben auf dieser Seite kannst du drehen, bevor du dein eigenes Modell erstellst. Er hat 24.268 Dreiecke und belegt 680.936 Byte, gemessen an dieser Datei am 2. Dezember 2026. Nutze ihn als Referenzdatei und schick trotzdem jedes eigene Modell durch dieselben Prüfungen.

## Rechne pro brauchbarem Modell, nicht pro erfolgreichem Auftrag

Notiere jeden Versuch, die berechneten Credits, Erstattungen und ob das Ergebnis deine Produktprüfung bestanden hat. Teile die netto verbrauchten Credits durch die Zahl der angenommenen Modelle. Ein technisch erfolgreiches Modell mit falscher Rückseite oder falschen Beinen gehört in die Kosten, aber nicht in die Zahl der angenommenen Modelle.

Die normale vollständige Erstellung kostet {{renderCredits}} Credits; deine Währung und deinen Plan findest du auf der [aktuellen Preisseite](/de/preise). Bearbeitungen und weitere Schritte können eigene Angebote haben. Besteht kein Modell die Prüfung, nenne die Ausgaben und null angenommene Modelle, statt Kosten pro brauchbarem Modell anzugeben.

Für die Automatisierung enthält der REST-API-Leitfaden von Easy Render (auf Englisch und Spanisch) lauffähige Beispiele in Python und TypeScript mit Statusabfrage. Die MCP-Anbindung stellt denselben Ablauf für Agenten bereit. Fang mit einem geprüften Produkt an und schick dann die Eingaben gesammelt los, die deine Abnahmeprüfung bestehen.

## 3D-Modelle für Möbelshops: Wo fängst du an?

Leg fest, mit welchen Produkten du anfangen willst, bevor du Modelle erstellst. Bewerte jedes nach vier Fragen: Zählen Rückseite oder Tiefe? Ist der Preis so hoch, dass Käufer zögern? Fragen Leute nach mehr Ansichten? Nennen Retouren die Optik als Grund?

Fang mit den fünf an, die am besten abschneiden. Meist sind das ein Sideboard, ein Drehsessel oder eine Stehlampe mit geformtem Schirm. Flache Artikel wie ein gerahmter Druck oder ein Teppich gewinnen durch 3D wenig.

Teste die Wege, bevor du dich festlegst. Schick ein Produkt durch zwei davon, etwa einen Handyscan und ein Bild-zu-3D-Modell derselben Tischlampe, und vergleich beide auf dem Handy. Das sagt mehr als jede Funktionsliste.

Vergleiche bei einem großen Katalog die Möglichkeiten zur Stapelverarbeitung und den Preis pro Modell. Starte in Easy Render mit einem Produkt. Die Vorschau ist im Rahmen deines Tageslimits kostenlos. Erstelle das 3D-Modell, wenn dich die Ansichten überzeugen.

Ein Modell hilft nur Leuten, die auf deiner Produktseite landen. Wie sie dorthin kommen und was Google zu 3D-Modellen sagt, liest du unter [SEO für Möbelshops](/de/ratgeber/seo-moebelhaus).

## Wie bringst du 3D Schritt für Schritt in den Shop?

So würden wir bei einer ersten Runde vorgehen:

1. Wähl fünf Produkte anhand der vier Fragen oben.
2. Erstell jedes Modell auf dem Weg, der zu ihm passt.
3. Prüf jedes Modell: Zahl der Beine und Türen, die Rückseite, die Textur im Vollbild.
4. Passe jede Datei an die technischen Vorgaben an: Texturen mit höchstens 2048 Pixeln, Geometrie komprimiert, wenn dein Viewer das unterstützt.
5. Lade sie mit den Werkzeugen der Plattform hoch, etwa über die Produktmedien in Shopify.
6. Öffne jede Seite über mobile Daten auf einem iPhone und einem Android-Handy und probier auf beiden AR aus.
7. Miss vier bis sechs Wochen lang wie oben beschrieben und entscheide dann über die nächste Runde.

## Ein Beispiel: ein Sideboard aus Nussbaum

Angenommen, ein Shop hat drei Lieferantenfotos eines Nussbaum-Sideboards: von vorn, schräg von vorn und eine Nahaufnahme der Messinggriffe. Für Bild-zu-3D nimmst du die Drei-Viertel-Aufnahme, weil sie Tiefe und eine Seitenwange zeigt.

![Drei Lieferantenfotos eines Sideboards als Rahmen gezeichnet: eine Frontansicht ohne Tiefe, eine Drei-Viertel-Ansicht mit Front und einer Seitenwange, als die richtige markiert, und eine Nahaufnahme eines Stangengriffs](diagram:sideboard-photo-pick "Von den drei Lieferantenfotos zeigt nur die Drei-Viertel-Aufnahme die Seitenwange, das Werkzeug muss also weniger Tiefe raten. Eine Zeichnung für dieses Beispiel, kein echtes Inserat.")

Türen, Beine und Holzmaserung lassen sich häufig gut wiedergeben. Prüf die Messinggriffe an der Nahaufnahme, denn kleine Beschläge verlieren bei jedem Verfahren zuerst an Detail. Und schau dir die Rückseite genau an, die das Werkzeug nie gesehen hat.

Lade die GLB-Datei dann mit den Werkzeugen deiner Plattform hoch und öffne die Seite vor dem Veröffentlichen auf einem iPhone und einem Android-Handy. Bei Shopify entsteht die USDZ-Datei fürs iPhone automatisch aus demselben Upload.

## Was geht schief, wenn ein Shop 3D einführt?

Die meisten Probleme zeigen sich erst auf einem echten Handy, deshalb gibt es Schritt 6. Auf diese solltest du achten, jeweils mit Lösung.

| Symptom                                           | Ursache                                                                            | Lösung                                                                                                                                                                        |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kein AR-Button auf einem Android-Handy            | Scene Viewer lädt Dateien nur über HTTPS, oder das Handy unterstützt es nicht      | Die GLB über HTTPS ausliefern und auf einem zweiten Handy testen                                                                                                              |
| Kein AR auf dem iPhone von deiner eigenen Website | Keine USDZ-Datei, oder sie wird mit falschem Content-Type ausgeliefert             | Die USDZ ergänzen und als `model/vnd.usdz+zip` ausliefern, den Typ, [nach dem Safari sucht](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) |
| Das Stück schwebt über dem Boden                  | Die Unterseite des Modells liegt über seinem Ursprung                              | Den Ursprung in Blender vor dem Export an die Standfläche legen                                                                                                               |
| Die Seite lädt über mobile Daten langsam          | Texturen mit 4096 Pixeln oder unkomprimierte Geometrie                             | Texturen mit 2048 oder 1024 Pixeln, dazu Draco- oder Meshopt-Kompression, wo der Viewer sie unterstützt                                                                       |
| Das Modell wirkt in AR dunkel oder schmutzig      | In die Textur eingebackene Schatten, wovon Scene Viewer abrät                      | Eine Textur ohne eingebackene Schatten nehmen und Metallic auf 0 setzen, wenn das Material den Wert offen lässt                                                               |
| Die GLB öffnet sich nicht in Scene Viewer         | Sie nutzt eine glTF-Erweiterung, die Scene Viewer nicht listet, etwa WebP-Texturen | Eine einfache Version mit PNG- oder JPEG-Texturen exportieren                                                                                                                 |

## Wo liegen die Grenzen von 3D im Onlineshop?

Durchsichtige und spiegelnde Produkte wie eine Glasvase oder eine Chromlampe sind für jedes Verfahren schwierig.

3D ersetzt keine Fotos. Plattformen zeigen in Suchergebnissen, Anzeigen und Kategorierastern weiter Standbilder, deshalb gelten die Grundlagen aus [Produktfotografie für den Onlineshop](/de/ratgeber/produktfotografie-onlineshop) weiterhin. Erstellst du einen Teil dieser Bilder mit KI, zeigt dir [KI-Produktfotografie](/de/ratgeber/ki-produktfotografie), was du generierst und prüfst.

## FAQ

### Brauche ich 3D-Modelle für meinen Onlineshop?

Nicht für jedes Produkt. 3D hilft vor allem dort, wo Käufer Tiefe und Rückseite sehen wollen: bei Stühlen, Sofas, Sideboards und Lampen. Bei flachen oder sehr einfachen Artikeln reichen gute Fotos. Fang mit ein paar Produkten an, zu denen Käufer nach mehr Ansichten fragen, und entscheide dann, statt den ganzen Katalog auf einmal umzustellen.

### Welches 3D-Dateiformat braucht ein Onlineshop?

In den meisten Fällen zwei: GLB fürs Web und für AR auf Android, dazu USDZ, das Format, das iPhone und iPad in AR Quick Look öffnen. Shopify nimmt beide an und wandelt jedes Modell so um, dass beide Versionen existieren. Liefert ein Werkzeug nur eines, erzeugen Apples Reality Converter auf dem Mac oder Blender das andere.

### Wie groß sollte die Datei eines 3D-Produktmodells sein?

Klein genug für ein Handy mit mobilen Daten. Googles Scene Viewer empfiehlt höchstens 10 MB, 100.000 Dreiecke und Texturen mit 2048 Pixeln, ideal sind 30.000 bis 50.000 Dreiecke. Shopify nimmt Dateien bis 500 MB an und optimiert alles über 15 MB, eine leichtere Datei lädt für den Käufer aber trotzdem schneller.

### Was kostet ein 3D-Modell für den Onlineshop?

Das hängt vom Weg ab. Artists rechnen pro Modell nach Komplexität ab, Scan-Apps meist per Abo, KI-Werkzeuge pro Modell oder pro Monat. Bei Easy Render ist die Vorschau kostenlos, ein fertiges Modell kostet {{renderCredits}} Credits ({{renderPrice}}). Credits kaufst du nach Bedarf oder im Pro-Abo mit {{proCredits}} Credits im Monat für {{proPrice}}, wie die [Easy-Render-Preisseite](/de/preise) zeigt.

### Können Käufer ein 3D-Produkt in AR sehen?

Ja, auf den meisten aktuellen Handys. iPhone und iPad öffnen eine USDZ in AR Quick Look, Android-Handys eine GLB in Scene Viewer. Auf deiner eigenen Website bietet model-viewer beide Wege, und bei Shopify fügt das Theme den AR-Button hinzu. Trägst du bei Easy Render die echten Maße im Tab „Größe“ ein, zeigt AR das Stück in dieser Größe.
