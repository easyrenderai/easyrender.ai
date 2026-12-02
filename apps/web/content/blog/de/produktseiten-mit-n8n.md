---

group: "n8n-product-pages-images-3d"
topic: automation
title: "Produktseiten mit n8n: Texte, Bilder und 3D"
description: "Erstelle Produktseiten als Shop-Entwurf. So verknüpfst du in n8n geprüfte Katalogdaten, Bilder und 3D-Modelle und gibst die Kosten separat frei."
date: 2026-11-18
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "Produktseiten mit n8n"
cta: "Lade ein Produktfoto hoch und prüfe die kostenlose Vorschau, bevor du ein 3D-Modell erstellen lässt."
---

Um Produktseiten mit n8n zu erstellen, verbindest du einen geprüften Produktdatensatz mit zwei getrennten Zweigen für Text und Medien und führst die Ergebnisse über die SKU wieder zusammen. Erzeuge die Bilder, prüfe sie, baue das freigegebene 3D-Modell und speichere einen Shop-Entwurf. Kostenfreigabe und Veröffentlichung bleiben eigene Schritte, mit einem Protokoll dessen, was akzeptiert wurde.

![Illustration einer Tischleuchte mit pfirsichfarbenem Schirm und Terrakotta-Fuß, die linke Hälfte farbig, die rechte aus mattgrauem Ton mit weißem Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/n8n-product-pages-images-3d/hero.webp "Illustration, kein Ergebnis von Easy Render: eine Tischleuchte, halb farbig, halb als Ton- und Drahtgittermodell gezeichnet.")

> **Eine fertige Produktseite braucht mehr als eine Beschreibung.** Halte Produktdaten, Bilddateien, 3D-Modell und Veröffentlichungsstatus zusammen. Eine erfolgreiche Generierung ist nur ein Schritt zu einer freigegebenen Produktseite.

![Zwei Zweige liefern Text und Medien und laufen über SKU und Version der Quelldaten wieder zusammen](/blog/figures/n8n-product-pages-images-3d/workflow-de.webp "Eigenes Architekturschema, kein Screenshot und keine abgeschlossene Ausführung.")

## Was soll dieser Workflow liefern?

Für eine keramische Tischleuchte ist das Ergebnis ein prüfbares Paket: ein korrekter Text, ausgewählte Produktansichten, eine GLB-Datei und die ID eines Shop-Entwurfs. GLB ist ein binärer Container für ein 3D-Modell, beschrieben in der [glTF-Dokumentation von Khronos](https://www.khronos.org/gltf/). Ein Drehvideo ist ein anderes Ergebnis.

| Ergebnis               | Maßgebliche Quelle                     | Abnahmeprüfung                                                  |
| ---------------------- | -------------------------------------- | --------------------------------------------------------------- |
| Titel und Beschreibung | Lieferantendaten plus Redaktionsregeln | Kein erfundenes Material, keine Maße, kein Zertifikat           |
| Produktbilder          | Freigegebene Bildserie                 | Durchgehend dasselbe Produkt, Finish und dieselbe Variante      |
| Interaktive 3D-Datei   | Freigegebener Build                    | Datei öffnet sich, dreht sich und passt zum freigegebenen Stück |
| Shop-Entwurf           | Zuordnung von SKU zu Produkt           | Richtiges Produkt und richtige Variante, noch unveröffentlicht  |
| Verarbeitungsprotokoll | Gespeicherte IDs und Freigaben         | Eine andere Ausführung kann die Arbeit fortsetzen               |

Die [n8n-Vorlage „Bild zu Shopify“](https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/) zeigt den Textteil. Für 3D brauchst du einen eigenen Auftragsstatus, eine eigene Prüfung und eine eigene Dateiübergabe. Nimm die Vorlage als Ausgangspunkt, um den Textzweig mit deinem Shop zu verbinden.

## Wie sollte das Paket für die Produktseite aussehen?

Fang mit einem bekannten Objekt an, damit du prüfen kannst, welche Art Datei jede Stufe liefern soll. Diese Vase aus der Easy-Render-Galerie hat alle drei: das Originalbild, eine generierte Ansichtsübersicht und das exportierte Modell. Nutze diese Dateien als Referenz, wenn du den Workflow einrichtest.

![Generierte Ansichtsübersicht und eine Ansicht desselben Vasenmodells](/blog/figures/n8n-product-pages-images-3d/angles-and-model.jpg "Vorhandene Beispieldateien von Easy Render. Links die generierten Ansichten, rechts ein Standbild des Modells.")

| Zu prüfendes Feld      | Beispieleintrag                                                  |
| ---------------------- | ---------------------------------------------------------------- |
| Beispiel-ID            | `VASE-DEMO-01`                                                   |
| Referenzbild           | [Ausgangsfoto öffnen](/showcase/vase.jpg)                        |
| Ansichten zur Prüfung  | [Generierte Ansichtsübersicht öffnen](/showcase/vase-angles.jpg) |
| Modell für die Galerie | [Beispiel-GLB öffnen](/showcase/vase.glb)                        |
| Status der Seite       | Beispielentwurf                                                  |

**Prüfe, dass alle drei Dateien derselben SKU zugeordnet sind.** Öffne das Modell separat und halte das Ausgangsfoto bereit, wenn du Form und Oberfläche prüfst. Das Beispiel nutzt vorhandene Dateien, um zu zeigen, was bei der prüfenden Person ankommen soll.

## Was hat ein lokaler n8n-Lauf bestanden?

In n8n 2.48.5 haben wir die Medien für drei Beispiel-SKUs absichtlich in anderer Reihenfolge übergeben. Der Workflow verknüpfte die Datensätze über SKU und Quellversion, lud beide freigegebenen öffentlichen GLBs herunter und prüfte ihre binären Dateiköpfe und angegebenen Längen. Die dritte SKU hielt er zur Prüfung zurück, weil ihr Modell aus einer älteren Quellversion stammte.

| SKU             | Quellversion            | Ergebnis                      |
| --------------- | ----------------------- | ----------------------------- |
| `VASE-DEMO-01`  | `v2`                    | Entwurf mit GLB, 400.792 Byte |
| `TABLE-DEMO-01` | `v3`                    | Entwurf mit GLB, 326.872 Byte |
| `CHAIR-DEMO-01` | Daten `v3`, Modell `v2` | Zur Prüfung zurückgestellt    |

Dieser Lauf prüft, wie die Zweige zusammenlaufen und wie die Dateien kontrolliert werden, bevor ein Credit anfällt. [Importiere den Beispielworkflow](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-workflow.json) in deine Instanz und vergleiche deine Ausführung mit dem [gespeicherten Ergebnis des Laufs](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-result.json).

## Welche Angaben müssen aus deinem Katalog kommen?

Leg einen Eingabedatensatz mit `sku`, `source_version`, `name`, `material`, `dimensions`, `image_url` und `locale` an. Lass unbekannte Angaben leer und ergänze getrennte Freigabefelder für Bilder, 3D-Kosten und Veröffentlichung. Ein einziges `approved`-Feld ist zu ungenau, sobald mehrere Aktionen laufen können.

| Feld                 | Beispielwert                       | Warum es zählt                                                   |
| -------------------- | ---------------------------------- | ---------------------------------------------------------------- |
| `sku`                | `LAMP-CERAMIC-01`                  | Verknüpft Text, Bilder und Modell                                |
| `source_version`     | `photo-v2`                         | Unterscheidet ein neues Foto von einem erneuten Versuch          |
| `material`           | Vom Lieferanten bestätigte Keramik | Verhindert, dass aus einer optischen Vermutung eine Aussage wird |
| `dimensions`         | Geprüftes Lieferantendatenblatt    | Hält die Maße unabhängig von einem generierten Modell            |
| `publication_status` | `draft`                            | Trennt das Erstellen der Dateien vom Livegang                    |

Für den Textzweig bittest du das Sprachmodell deiner Wahl, Titel, Beschreibung, Aufzählungspunkte, Alt-Text und `missing_facts` zurückzugeben. Sag ihm, dass es für technische Angaben nur die gelieferten Datenfelder verwenden darf. Fehlende Pflichtangaben gehen zur Prüfung, statt sie vom Modell ergänzen zu lassen.

### Was gehört in den Prompt und in die Antwort für den Text?

Übergib den geprüften Datensatz an den Textknoten deiner Wahl, mit der Anweisung unten. Halte seinen API-Zugang getrennt von dem des Bilddienstes. Wenn die Antwort sich nicht einlesen lässt oder die Pflichtfelder nicht passen, leite sie in einen Bearbeitungsschritt, bevor sie den Shop erreicht.

> Schreibe einen Entwurf für eine Produktseite in der angefragten Sprache und verwende nur die gelieferten Angaben. Gib title, description, bullets, alt_text und missing_facts zurück. Leite Material, Maße, Kompatibilität oder Zertifizierungen nicht aus dem Foto ab. Lass fehlende Spezifikationen aus dem Text weg und führe sie in missing_facts auf. Veröffentliche nichts.

| Ausgabefeld     | Typ                 | Beispiel aus dem Leuchtendatensatz                  |
| --------------- | ------------------- | --------------------------------------------------- |
| `title`         | Text                | Tischleuchte aus Keramik                            |
| `description`   | Text                | Keramikleuchte für Schreibtisch oder Beistelltisch. |
| `bullets`       | Liste von Texten    | Keramikkorpus, nur wenn vom Lieferanten bestätigt   |
| `alt_text`      | Text                | Vorderansicht der Tischleuchte aus Keramik          |
| `missing_facts` | Liste von Feldnamen | `dimensions`, `bulb_compatibility`, wenn sie fehlen |

Behandle das als Schema, das du prüfst, nicht als Versprechen, dass das Modell sich immer daran hält. Bei diesem Beispiel bleibt die unbekannte Leuchtmittel-Kompatibilität aus dem Entwurf. Verlange alle fünf Felder, Arrays für die beiden Listen und eine unveränderte Quell-SKU, bevor du den Textzweig mit den Medien zusammenführst.

## Wie erzeugst du Bilder und 3D aus demselben Produkt?

Nutze für die API-Aufrufe den eingebauten Knoten [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) von n8n. Speichere den Schlüssel in einem Zugangsdaten-Eintrag mit dem Header `Authorization` und dem Wert `Bearer YOUR_API_KEY`. Den Platzhalter ersetzt du im Zugangsdaten-Eintrag, nie in einem geteilten Workflow-Export oder Produktdatensatz.

1. Lies `GET https://easyrender.ai/api/credits`. Zeig vor der Freigabe die aktuellen Kosten der Bildserie, den Kontostand und das angefragte Produkt. Die Bildserie kostet Credits und ist von der kostenlosen Vorschau getrennt.
2. Ruf nach der Freigabe `POST /api/product-views` mit JSON auf, das `image_url`, `name` und optional `prompt` enthält. Speichere das zurückgegebene `id` sofort als `view_set_id`.
3. Frag `GET /api/product-views/{id}` mit dieser gespeicherten ID ab. Als Startwert eignen sich 15 Sekunden Wartezeit und eine feste Frist. Beachte Antworten zum Anfragelimit. Halte bei `failed` an und prüf die einzelnen Ansichten, bevor du die Serie akzeptierst.
4. Lade akzeptierte Bilder über `GET /api/product-views/{id}/views/{view}` herunter, mit der jeweils zurückgegebenen Ansichts-ID. Nutze dieselben API-Zugangsdaten und speichere die Antworten als Dateien.
5. Ruf `POST /api/product-views/{id}/render` erst auf, wenn die Serie fertig und akzeptiert ist. Speichere `renderId`. Der Aufruf legt einen Entwurf an oder verwendet einen vorhandenen. Den kostenpflichtigen 3D-Build startet er nicht.
6. Lies diesen Render und gib den Restbetrag frei, berechnet als `max(0, renderCredits - credits)`. Sende `POST /api/renders/{id}/render` mit der freigegebenen ganzen Zahl in `maxCredits`.
7. Frag ab, bis `status` den Wert `ready` und `hasModel` den Wert `true` hat, und lade dann `GET /api/renders/{id}/model?download=1` als Datei herunter.

Diese Pfade und Felder stehen im [veröffentlichten API-Schema](https://easyrender.ai/api/openapi.json). Die aktuelle REST-Anfrage für die Bildserie hat kein `maxCredits` wie der Build-Endpunkt. Setz die Freigabe im Workflow durch und nutze einen eigenen Schlüssel mit Credit-Limit.

Für einen ersten Test ohne bezahlte Bildserie beginnst du mit der kostenlosen Vorschau der Bild-zu-3D-API von Easy Render (die Seite gibt es auf Englisch und Spanisch). Der Workflow ruft `POST /api/renders` auf, wartet auf die Prüfung und hält den späteren Build getrennt. Wähle diesen Weg, wenn du nur ein Produkt bewerten willst, bevor du das ganze Paket planst.

Der Ratgeber [Bild zu 3D in n8n](/de/ratgeber/bild-zu-3d-n8n) baut diesen Weg Knoten für Knoten auf, mit begrenzten Abfragen und sicheren Wiederholungen. Soll eine Person die Aufgabe lieber im Chat beschreiben, bietet der MCP-Server von Easy Render dieselbe Vorschau und denselben Build als Werkzeuge für Agenten.

## Wie hältst du Text- und Medienzweig synchron?

Führe dieselbe `sku` und `source_version` durch beide Zweige. Speichere daneben `view_set_id`, `render_id` und die Textversion. Führe über diese IDs zusammen, nicht über die Position in einer Liste: Eine langsame Bildanfrage darf das Modell einer Leuchte nicht an die Beschreibung des nächsten Produkts hängen.

| Status Text             | Status Medien         | Nächste Aktion                                      |
| ----------------------- | --------------------- | --------------------------------------------------- |
| Fertig                  | Wird noch verarbeitet | Text speichern und auf den laufenden Auftrag warten |
| Lieferantendaten fehlen | Fertig                | Die Angaben anfordern, die Dateien behalten         |
| Freigegeben             | Freigegeben           | Einen Shop-Entwurf zusammenstellen                  |
| Freigegeben             | Abgelehnt             | Den Text behalten, nur die Medien überarbeiten      |
| Ältere Quellversion     | Aktuelle Quellversion | Die Abweichung prüfen, bevor du zusammenführst      |

Beschreibe generierte Ansichten nicht als zusätzliche Fotos der echten Leuchte. Halte die Originalfotos für die prüfende Person bereit und schreib zu jeder Datei eine passende Bildunterschrift. Wie du das Ausgangsfoto vorbereitest, steht im Ratgeber [3D-Modell aus Fotos erstellen](/de/ratgeber/3d-modell-aus-fotos-erstellen).

## Wie kommen die Dateien zu Shopify oder in ein anderes Shopsystem?

Lade das private Modell über n8n mit Authentifizierung herunter und lade die Datei dann über den Medien-Ablauf hoch, den die Plattform unterstützt. Der Easy-Render-Schlüssel bleibt bei der Download-Anfrage, für den Upload nutzt du die Zugangsdaten des Shops.

Die [Shopify-Dokumentation zu Medien](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) trennt Upload, Verarbeitung und Zuordnung zum Produkt. Halte diese Reihenfolge für die API-Version deines Shops ein. Speichere die zurückgegebenen Datei- und Produkt-IDs und prüfe, dass die Verarbeitung fertig ist, bevor du das Paket als geliefert markierst.

Beginne mit einem Produktentwurf oder einer unveröffentlichten Änderung. Prüfe Bilder, das Laden des Modells und die Variantenzuordnung im echten Theme. Der Ratgeber [3D-Modelle für Onlineshops](/de/ratgeber/3d-modelle-fuer-onlineshops) erklärt, wie du prüfst, ob die verarbeitete Datei im Shop funktioniert.

## Was geht bei dieser Automatisierung meistens kaputt?

| Symptom                                     | Wahrscheinliche Ursache                                      | Lösung                                                                 |
| ------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Der Text erfindet ein Material              | Die Bildauswertung wird wie Lieferantendaten behandelt       | Technische Angaben auf geprüfte Felder beschränken                     |
| Die Bildserie startet zweimal               | Bezahlter POST nach verlorener Antwort wiederholt            | Ergebnis als unsicher speichern und vor dem erneuten Senden abgleichen |
| Falsches Modell an einem Produkt            | Zweige über die Listenposition verknüpft                     | Über SKU und Quellversion verknüpfen                                   |
| Shopify kann das Modell nicht abrufen       | Privater Endpunkt als öffentliches Medium übergeben          | Mit Authentifizierung herunterladen, dann die Datei hochladen          |
| Der Build startet nie                       | Ansichts-Entwurf für einen fertigen Build gehalten           | Freigeben und die separate Build-Operation aufrufen                    |
| Die Abfrage endet, der Auftrag läuft weiter | Workflow-Frist mit einem Fehlschlag des Auftrags verwechselt | ID speichern und den Status später weiter abfragen                     |
| Ein altes Bild übersteht einen neuen Lauf   | Keine Versionsverfolgung der Medien                          | Die Medien-ID im Shop und die Quellversion speichern                   |

## Woran erkennst du, dass sich der Ausbau lohnt?

Schick eine Leuchte durch alle Zweige und vergleiche den fertigen Entwurf mit ihrem Eingabedatensatz. Halte die Prüfzeit, die Zahl der manuellen Korrekturen und die netto verbrauchten Credits fest. Verarbeite dann eine kleine Gruppe unterschiedlicher Produkte, bevor ein Zeitplan den Workflow unbeaufsichtigt füttert.

Unsere Umsetzung trennt Ansichtsserien-ID, Render-ID und die Verfügbarkeit des fertigen Modells. Nutze sie als drei Kontrollpunkte und zähle geprüfte, gelieferte Produktpakete als Ergebnis.

Für eine breitere Produktionsmethode lies [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen). Bei größeren Katalogen speicherst du Auftrags-IDs und freigegebene Beträge pro SKU, damit ein neuer Versuch ein bestimmtes Produkt fortsetzen kann, ohne die Kosten zu wiederholen. Den ganzen Ablauf dafür beschreibt [3D-Produktkatalog mit n8n automatisieren](/de/ratgeber/produktkatalog-automatisieren-n8n).

## FAQ

### Kann n8n aus einem Foto eine komplette Produktseite erstellen?

n8n kann die Arbeit koordinieren, aber ein Foto reicht nicht, um Produktangaben zu prüfen. Liefere geprüfte Katalogdaten, wähle deine Text- und Bilddienste, prüfe ihre Ergebnisse und leg einen Shop-Entwurf an. Halte Maße, Materialien und die Freigabe zur Veröffentlichung getrennt von dem, was ein Bildmodell über das Objekt ableitet.

### Sind die Bilder und das 3D-Modell kostenlos?

Die kostenlose Vorschau und die bezahlte Bildserie sind zwei verschiedene Wege. Eine Serie von Produktansichten verbraucht Credits, und der anschließende 3D-Build hat seinen eigenen Restbetrag; die aktuellen Werte stehen auf der [Easy-Render-Preisseite](/de/preise). Lies das Angebot des Kontos vor jeder Freigabe und plane Kosten für das Sprachmodell und den n8n-Betrieb mit ein.

### Brauche ich einen eigenen Easy-Render-Knoten in n8n?

Nein, du brauchst keinen eigenen Easy-Render-Knoten. Der HTTP-Request-Knoten nutzt die eingebauten Funktionen von n8n und den veröffentlichten REST-Vertrag. Fang mit dem eingebauten Knoten an und prüfe später, ob ein eigener Easy-Render-Knoten für deine genauen Abläufe und deine Installation verfügbar ist und sich lohnt.

### Veröffentlicht der Workflow Produkte automatisch?

Nur wenn du diesen Schritt ergänzt und freigibst. Dieses Rezept endet mit einem geprüften Shop-Entwurf und gespeicherten Medien-IDs. Wenn die Veröffentlichung getrennt bleibt, prüfst du Variante, Text und Dateien gemeinsam, bevor du eine Live-Seite änderst, und kannst die Übergabe wiederholen, ohne die Bilder und das Modell neu zu erzeugen.
