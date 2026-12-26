---

group: "n8n-batch-3d-catalog"
topic: automation
title: "3D-Produktkatalog mit n8n automatisieren, ohne Dubletten"
description: "Mit n8n aus Katalogzeilen geprüfte 3D-Modelle machen: SKU-Versionen verfolgen, Jobs fortsetzen, Ausgaben deckeln und kein Produkt doppelt bezahlen."
date: 2026-12-09
updated: 2026-12-09
author: Jorge Rodríguez
authorType: person
keyword: "produktkatalog automatisieren n8n"
cta: "Prüf ein Katalogfoto in der kostenlosen Vorschau, bevor du die Produkte freigibst, die in 3D gebaut werden sollen."
---

Um einen 3D-Katalog mit n8n zu automatisieren, gibst du jeder Produktzeile einen gespeicherten Zustand, statt immer dann zu erzeugen, wenn die Modellzelle leer ist. Speichere SKU, Fotoversion, einen Idempotenzschlüssel, die Render-ID und die Prüfentscheidung. Reservier jeweils eine Zeile, setz gespeicherte Jobs fort, deckel die Credits pro Durchlauf und halt fest, was der Shop angenommen hat.

![Illustration dreier gestapelter Aufbewahrungsboxen, die linke Hälfte jeder Box in Salbeigrün, die rechte in grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/n8n-batch-3d-catalog/hero.webp "Illustration, kein Easy-Render-Ergebnis: drei gestapelte Boxen, halb in Farbe und halb als Ton- und Drahtgittermodell gezeichnet, wie Zeilen, die in einer Warteschlange stehen.")

## Welcher Weg passt zu deinem Katalog: eine n8n-Schleife oder die Katalog-API?

Beide Wege machen aus Shopprodukten GLB-Dateien. Sie unterscheiden sich darin, wo geprüft wird und wer die Warteschlange führt. Entscheide zuerst über den Weg, denn er bestimmt, welche Felder du speicherst und welche Berechtigungen dein API-Schlüssel bekommt.

| Weg                             | Nimm ihn, wenn                                                    | Was du speicherst                                  |
| ------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------- |
| n8n-Schleife, jede Zeile prüfen | Jemand jede Vorschau vor dem bezahlten Bau ansieht                | Fotoversion, Render-ID, freigegebene Obergrenze    |
| Katalog-API, eine Freigabe      | Der Inhaber vorab eine Produktliste und eine Gesamtsumme freigibt | Artikelliste, Shop-ID, Gesamtobergrenze an Credits |
| Nur Auslieferung                | Die Modelle existieren und nur noch auf die Produktseiten müssen  | Render-ID, Produkt-ID, Medien-ID im Shop           |

Die n8n-Schleife ist der sicherere Anfang bei einem neuen Lieferanten oder einer neuen Produktfamilie, wenn du jede Vorschau sehen willst. Die Katalog-API passt zu einem Sortiment, dem du schon vertraust, etwa Eichentischen in neuen Ausführungen. Für ein einzelnes Produkt beginnst du mit dem [Bild-zu-3D-Workflow in n8n](/de/ratgeber/bild-zu-3d-n8n) und kommst zurück, wenn er sauber läuft.

## Was sollte jede Katalogzeile speichern?

Halt die Identität des Produkts getrennt vom Zustand der Automatisierung. Ein neues Foto derselben Keramikvase ist eine neue Quellversion, kein neues Produkt, und braucht eine eigene Prüfung. Diese Felder liegen in deiner eigenen Tabelle, nicht in der Anfrage an die API.

| Feld              | Was es enthält                           | Regel                                              |
| ----------------- | ---------------------------------------- | -------------------------------------------------- |
| `sku`             | Das Produkt                              | Nie für ein anderes Produkt wiederverwendet        |
| `source_version`  | Das genaue Foto, das modelliert wird     | Ändert sich, wenn sich die Fotodatei ändert        |
| `image_url`       | Öffentliches HTTPS-JPEG, -PNG oder -WebP | Höchstens 4 MiB, nie ein privater Link             |
| `idempotency_key` | Erstellungsidentität dieser Version      | Einmal gebildet, etwa `VASE-01-photo-v3`           |
| `render_id`       | Der Job, den der Dienst angelegt hat     | Gespeichert, bevor irgendetwas anderes passiert    |
| `state`           | Dein Zustand in der Warteschlange        | claimed, previewing, in_review, building...        |
| `approved_by`     | Wer diese Fotoversion freigegeben hat    | Leer, bis ein Mensch entscheidet                   |
| `media_id`        | Die Datei-ID, die der Shop zurückgibt    | Gespeichert, bevor die Zeile als ausgeliefert gilt |

Speichere den Status des Dienstes in einer anderen Spalte als deinen eigenen `state`. Ein Render kann beim Dienst `preview_ready` sein, während deine Zeile `rejected` sagt, und beides stimmt.

Verkaufst du auch an Händler, gelten dieselben SKUs in [der Tabelle für dein Line Sheet](/de/ratgeber/line-sheet-grosshandel), mit Maßen, Großhandelspreisen und einem 3D-Link pro Stück.

## Wie verhinderst du, dass zwei Läufe dasselbe Produkt nehmen?

Eine Tabellenzelle ist keine Sperre. Zwei geplante Ausführungen können beide „leer“ lesen und beide Arbeit anlegen. Führ die Warteschlange in einer n8n-[Data Table](https://docs.n8n.io/data/data-tables/) oder in deiner eigenen Datenbank, wo ein Update den alten Zustand im selben Schritt prüfen kann.

1. **Immer nur eine Ausführung.** Starte den Workflow mit einem Schedule-Trigger und begrenz auf selbst gehostetem n8n die Produktionsläufe mit der [Concurrency Control](https://docs.n8n.io/hosting/scaling/concurrency-control/) (`N8N_CONCURRENCY_PRODUCTION_LIMIT=1`). Manuelle Testläufe fallen nicht unter diese Grenze, klick also nicht auf Execute, solange der Zeitplan aktiv ist.
2. **Erst reservieren, dann aufrufen.** Setz die Zeile mit der Ausführungs-ID von `new` auf `claimed` und lies sie zurück. Zeigt das Lesen eine andere Ausführungs-ID, überspring die Zeile.
3. **Eine Zeile pro Durchgang.** Setz [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/) mit einer Batchgröße von 1 vor die API-Aufrufe. Erhöh sie erst nach einer Woche Läufe ohne Dublette und ohne hängende Zeile.

Der Data-Table-Node hat die Operationen **If Row Exists**, **Update** und **Upsert**, die das Reservieren abdecken. n8n begrenzt alle Data Tables einer Instanz standardmäßig auf 200 MiB, weit mehr, als eine Katalog-Warteschlange aus Textfeldern braucht.

![Ablauf einer Katalogzeile: reservieren, einen gespeicherten Render fortsetzen oder eine Vorschau erstellen, prüfen, bauen, ausliefern, mit den Feldern, die in der Zeile gespeichert werden](diagram:catalog-row-states "Diagramm, kein Screenshot: der Weg einer Zeile und die Felder, die nach jedem Schritt gespeichert werden, damit ein Absturz die Zeile nie von vorn beginnen lässt.")

## Schritt für Schritt: Wie läuft eine Zeile durch die Warteschlange?

Nimm den HTTP-Request-Node mit einem Header-Credential, das `Authorization: Bearer` und deinen API-Schlüssel schickt. Jeder Schritt schreibt in die Zeile, bevor der nächste beginnt.

1. **Zuerst fortsetzen.** Ist `render_id` gesetzt, ruf `GET /api/renders/{id}` auf und mach beim `status` weiter. Eine leere `media_id` ist nie ein Grund, einen neuen Render anzulegen.
2. **Die Vorschau erstellen.** Ohne `render_id` rufst du `POST /api/renders` mit dem JSON `{image_url, name}` auf und setzt den Header `Idempotency-Key` auf den gespeicherten Schlüssel. Schreib die zurückgegebene `id` sofort in die Zeile.
3. **Warten und lesen.** Ein Wait-Node mit 10 Sekunden, dann `GET /api/renders/{id}`, in einer Schleife mit fester Zahl an Versuchen. Hör bei `preview_ready`, `ready` oder `failed` auf.
4. **Zur Prüfung anhalten.** Setz `state` auf `in_review` und beende die Ausführung. Ein eigener Prüfschritt, etwa ein Formular oder eine Tabellenspalte, die ein Mensch ausfüllt, schreibt die Entscheidung.
5. **Nur bauen, was freigegeben ist.** Ruf `POST /api/renders/{id}/render` mit `{"maxCredits": N}` auf, wobei N die freigegebene Obergrenze ist. Frag dieselbe ID ab, bis sie `ready` mit `hasModel: true` meldet.
6. **Die GLB herunterladen.** `GET /api/renders/{id}/model` mit demselben Credential und dem Antwortformat File. Der Link ist privat und funktioniert nur mit deinem Schlüssel. Eine GLB ist die binäre Einzeldatei-Form des [glTF-Formats der Khronos Group](https://www.khronos.org/gltf/), eine Datei trägt also Geometrie und Texturen.

Läuft der Erstellungsaufruf in einen Timeout, wiederhol ihn mit demselben Schlüssel und demselben Bild. Die API gibt den Render zurück, den sie für diesen Schlüssel schon angelegt hat, oder HTTP 409 `idempotency_conflict`, wenn sich die Eingabe geändert hat. Bilde nie einen neuen Schlüssel, nur weil eine Antwort verloren ging.

## Was gibt die prüfende Person frei?

Sie gibt eine Fotoversion frei, nicht die SKU für immer. Sie legt das Quellfoto neben die Vorschau, das Blatt mit den abgeleiteten Blickwinkeln, und prüft Form, Proportionen und die verdeckten Seiten, bevor ein Credit fällig wird.

Ein echtes Ansichtenraster und was in jedem Feld zu zählen ist, zeigt der Ratgeber [3D-Modell aus Fotos erstellen](/de/ratgeber/3d-modell-aus-fotos-erstellen).

Speichere die Entscheidung zusammen mit der `source_version`, auf die sie sich bezieht. Ändert sich das Foto nach der Freigabe, gilt die Freigabe nicht mehr, und die Zeile geht zurück auf `new`. Diese eine Regel verhindert die meisten falschen Builds in einem Katalogdurchlauf.

## Wie hältst du den Durchlauf im Budget?

Lies vor jedem bezahlten Schritt das aktuelle Angebot. `GET /api/credits` gibt dein Guthaben und die aktuellen Kosten zurück. Jeder Render liefert `renderCredits` und die schon darauf verbuchten `credits`, und die Differenz ist das, was sein Build noch kostet.

Ein Standard-Build kostet heute {{renderCredits}} Credits, und die [Easy-Render-Preise](/de/preise) zeigen die Tarife und die höheren Qualitätsstufen. Gib eine Gesamtsumme für den Durchlauf frei und reservier in deiner Tabelle dagegen. Was ein freigegebenes Modell insgesamt kostet, Prüfzeit eingerechnet, steht in [Was kostet ein 3D-Modell für ein Produkt](/de/ratgeber/kosten-3d-modell-erstellen).

Eine Zeile, die gerade baut, und eine Zeile, deren Build-Aufruf ohne Antwort in einen Timeout lief, zählen beide als ausgegeben, bis du ihren Endzustand gelesen hast. Sonst können zwei Durchgänge denselben Restbetrag sehen.

| Credit-Topf        | Gezählt ab                                   | Freigegeben, wenn                                   |
| ------------------ | -------------------------------------------- | --------------------------------------------------- |
| Freigegebene Summe | Der Inhaber gibt den Durchlauf frei          | Der Inhaber den Durchlauf schriftlich ändert        |
| Reserviert         | Eine Zeile beansprucht einen bezahlten Build | Dieser Render als `ready` oder `failed` gelesen ist |
| Ausgegeben         | Der Render zeigt die abgebuchten Credits     | Nie, eine Erstattung ist eine eigene Buchung        |
| Unbekannt          | Ein Build-Aufruf kam ohne Antwort zurück     | Ein Lesen dieser Render-ID es klärt                 |

Gib der Automatisierung einen eigenen API-Schlüssel mit Credit-Limit. Dieses Limit ist eine Obergrenze für die gesamte Lebensdauer des Schlüssels: Erstattungen gehen zurück ins Guthaben, nicht an den Schlüssel, ein Schlüssel kann also stoppen, obwohl noch Guthaben da ist.

Auch Vorschauen haben ein Tageskontingent, das mit dem Guthaben eines zahlenden Kontos wächst. Darüber antwortet die API mit 429 `preview_limit`, bis frühere Vorschauen aus den letzten 24 Stunden herausfallen.

Bei HTTP 429 wartest du die Sekunden aus `Retry-After` ab. Der [Leitfaden zu Rate Limits von n8n](https://docs.n8n.io/integrations/builtin/handle-rate-limits/) weist darauf hin, dass der HTTP-Request-Node diesen Header nicht von selbst beachtet und Retry On Fail höchstens fünf Versuche im Abstand von 5 Sekunden erlaubt. Nimm stattdessen Loop Over Items mit einem Wait-Node und lass nie einen Wiederholungsversuch einen bezahlten Aufruf wiederholen.

## Wann ist die Katalog-API das bessere Werkzeug für den Stapel?

Kann der Inhaber Liste und Summe auf einmal freigeben, hält die Katalog-API die Warteschlange auf dem Server. Ruf `GET /api/catalog/quote?items=N` für die genaue Anzahl auf, zeig das Angebot und schick die Liste einmal an `POST /api/catalog`. Der Schlüssel braucht die Berechtigungen `write`, `spend` und `share`.

| Feld         | Wert                                                              |
| ------------ | ----------------------------------------------------------------- |
| `platform`   | `shopify`, `woocommerce`, `prestashop` oder `other`               |
| `store`      | Eine stabile ID für den Zielshop                                  |
| `maxCredits` | Die Summe, die der Inhaber für diese Übermittlung freigegeben hat |
| `items`      | Bis zu 100 pro Anfrage: `externalId`, `title`, `imageUrl`, `note` |

Die Deduplizierung übernimmt der Server. Ein Produkt, dessen `externalId` in diesem Shop schon in der Warteschlange steht, gebaut wird oder fertig ist, wird übersprungen; nur neue, fehlgeschlagene oder `needs_info`-Artikel kommen wieder in die Warteschlange. Übersteigt das aktuelle Angebot `maxCredits`, scheitert der Aufruf mit 409 `quote_changed`, und nichts wird eingereiht.

Frag `GET /api/catalog?platform=...&store=...` über einen Schedule-Trigger ab. Jedes Lesen schiebt die Warteschlange weiter, reserviert Produkte, bevor sie starten, und hält Credits für Entwürfe zurück, die noch auf ihren Build warten.

Halt bei `needs_credits` und `needs_info` an und kümmere dich darum, und lass `platform` und `store` bei jedem Aufruf identisch. Katalogmodelle bekommen öffentliche Links für den Einsatz im Shop; müssen Vorschauen privat bleiben, nimm die n8n-Schleife.

## Wie kommen die Dateien in den Shop?

Das Modell erzeugen und es einer Produktseite zuordnen sind zwei Schritte, und der zweite scheitert für sich allein. Bei Shopify lädt man laut [Leitfaden zu Medien](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) ein 3D-Modell mit `stagedUploadsCreate` und `fileCreate` hoch und wartet, bis `fileStatus` auf `READY` steht, bevor man es mit `productSet` zuordnet.

Pass bei diesem letzten Aufruf auf. `productSet` schreibt die vollständige Dateiliste des Produkts, wer nur das neue Modell schickt, kann also die übrigen Medien verlieren. Lies zuerst die vorhandenen Dateien oder ordne mit `fileUpdate` und `referencesToAdd` zu, und speichere die zurückgegebene Datei-ID als `media_id`.

Scheitert der Upload, wiederhol den Upload mit der GLB, die du schon hast. Der Render ist fertig und bezahlt. Wie das Modell ins Theme kommt, beschreibt [3D-Modelle zu Shopify-Produkten hinzufügen](/de/ratgeber/3d-modelle-shopify), den Weg über ein Plugin zeigt [3D-Produktviewer für WooCommerce](/de/ratgeber/woocommerce-3d-produktviewer).

## Was bricht Katalogläufe, und wie behebst du es?

| Symptom                                     | Ursache                                              | Lösung                                                                |
| ------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------- |
| Dieselbe SKU wird zweimal gebaut            | Überlappende Zeitpläne, keine Reservierung           | Concurrency-Limit 1 und Reservierung vor jedem Aufruf                 |
| Eine Vorschau wird durch eine neue ersetzt  | Leere Modellzelle als „nicht gestartet“ gelesen      | Vor dem Erstellen `render_id` und `state` prüfen                      |
| Das Modell landet beim falschen Produkt     | Zeilen nach Position zugeordnet                      | Nur über `sku` und die Produkt-ID im Shop zuordnen                    |
| Die Ausgaben überschreiten die Freigabe     | Builds mit Timeout fehlen in der Reservierung        | Unbekannte Builds als ausgegeben zählen, bis sie gelesen sind         |
| Jeder Durchgang wiederholt denselben Fehler | `needs_credits` oder 422 als vorübergehend behandelt | Zeile anhalten und Credits oder Foto in Ordnung bringen               |
| Modell fertig, Produktseite leer            | Upload oder Zuordnung gescheitert                    | Auslieferung mit der gespeicherten GLB wiederholen, kein neuer Render |
| Ein neues Foto nutzt eine alte Freigabe     | Freigabe pro SKU gespeichert                         | Freigabe pro `source_version` speichern                               |
| Der Erstellungsaufruf gibt 409 zurück       | Gleicher Schlüssel, anderes Bild oder andere Eingabe | Ursprüngliche Eingabe wiederherstellen oder neue Version anlegen      |

## Woran erkennst du, dass der Lauf funktioniert hat?

Teste vor dem ersten echten Durchlauf drei Zeilen: ein gültiges Produkt, eines mit einem Bild über 4 MiB und eines mit bereits gespeicherter `render_id`. Die ungültige Zeile muss mit ihrem Fehler anhalten, die gespeicherte muss ohne neuen Render weiterlaufen, und die gültige muss `in_review` erreichen.

Miss dann pro Durchlauf vier Zahlen aus deiner eigenen Tabelle: ausgelieferte, geprüfte Modelle pro eindeutiger SKU und Version, doppelte Renders (Ziel ist null), Zeilen, die ein Mensch reparieren musste, und Credits pro angenommenem Modell. Jede kommt aus Daten, die du schon speicherst, keine braucht eine Schätzung.

Für Produkttexte und Bilder rund um das Modell verbindet [Produktseiten mit n8n](/de/ratgeber/produktseiten-mit-n8n) beide Zweige über die SKU. Soll lieber ein Assistent den nächsten Schritt wählen, zeigt [n8n als MCP-Client](/de/ratgeber/n8n-mcp-client), wo die Freigabe hingehört.

Alle hier genutzten Endpunkte führt die englischsprachige Seite „Image to 3D API“ von Easy Render auf. Was jedes Produktfoto braucht, bevor es in die Warteschlange kommt, erklärt [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

## FAQ

### Reicht eine leere Modellzelle, um neue Arbeit zu wählen?

Nein. Das Produkt kann noch in der Vorschau stecken, auf die Prüfung warten oder nach dem fertigen Build auf die Auslieferung. Speichere Render-ID und deinen eigenen Zustand vor allem anderen, und schick eine Zeile nur dann in die Erstellung, wenn sie keine Render-ID und keinen offenen Versuch für ihre aktuelle Fotoversion hat.

### Kann ich den ganzen Katalog parallel verarbeiten?

Fang mit einer Ausführung und einer Zeile pro Durchgang an. Parallele Läufe brauchen eine atomare Reservierung jeder Zeile und eine gemeinsame Credit-Reservierung, die auch Builds mit noch unbekanntem Ergebnis enthält. Mehr Worker ohne beides können ein Produkt doppelt bauen oder die Freigabe überschreiten, selbst wenn jeder Aufruf seine eigene Obergrenze schickt.

### Macht die Katalog-API meine Modelle öffentlich?

Die Katalogübermittlung braucht die Berechtigung `share`, weil sie Modelllinks für den Einsatz auf Produktseiten erzeugt. Gib das zusammen mit der Artikelliste und der Summe frei. Müssen Vorschauen privat bleiben und braucht jedes Produkt eine eigene Prüfung, nimm die n8n-Schleife, bei der API-Renders standardmäßig privat sind.

### Sollte ich neu erzeugen, wenn der Upload in den Shop scheitert?

Nein. Der Build ist fertig und abgerechnet, behalt also seine Render-ID und wiederhol den Download oder den Upload. Speichere die Medien-ID und den Verarbeitungsstatus, die der Shop zurückgibt, damit du eine gescheiterte Übertragung von einer ausstehenden Zuordnung unterscheiden kannst, ohne für ein zweites Modell desselben Fotos zu zahlen.
