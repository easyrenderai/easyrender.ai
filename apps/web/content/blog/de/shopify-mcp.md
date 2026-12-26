---

group: "shopify-mcp"
topic: automation
title: "Shopify-MCP-Server: welchen du brauchst und was er kann"
description: "Die offiziellen Shopify-MCP-Server im Vergleich: So verbindest du Claude oder ChatGPT mit reinem Lesezugriff, und darum lädst du 3D-Modelle selbst hoch."
date: 2026-12-31
updated: 2026-12-31
author: Jorge Rodríguez
authorType: person
keyword: "shopify mcp server"
cta: "Nimm ein Produkt, das Fotos, aber noch kein 3D-Modell hat, und prüf seine neun Ansichten, bevor du irgendetwas mit deinem Shop verbindest."
---

Der Shopify-MCP-Server für deinen eigenen Shop ist der offizielle Connector von Shopify, den du aus Claude, ChatGPT oder einer anderen unterstützten App heraus installierst. Er liest deine Shop-Daten und ändert nur dann etwas, wenn du ihm Schreibzugriff gibst. 3D-Dateien nimmt er nicht an, die lädst du selbst hoch.

![Illustration einer Tischglocke aus Messing, links poliertes Messing auf dunklem Holzsockel, rechts grauer Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/shopify-mcp/hero.webp "Illustration, kein Ergebnis von Easy Render: eine Tischglocke für die Ladentheke, zur Hälfte aus poliertem Messing, zur Hälfte als Drahtgittermodell gezeichnet.")

## Welchen Shopify-MCP-Server brauchst du?

MCP ist der Standard, über den ein KI-Assistent Werkzeuge eines anderen Dienstes nutzt. Shopify betreibt mehrere Server auf dieser Grundlage, und alle werden gern „der Shopify MCP“ genannt. Entscheide danach, was du vorhast.

| Das hast du vor                                                 | Dafür nimmst du                                                                                                                             | Kann es deinen Shop ändern?                                                                                           |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Im Chat Fragen zu deinem Shop stellen oder ihn bearbeiten       | Den [Connector von Shopify](https://help.shopify.com/de/manual/ai-powered-tools/connecting-ai-tools) für Claude, ChatGPT, Gemini und andere | Ja, sobald du Schreibzugriff genehmigst                                                                               |
| Mit einem KI-Coding-Tool ein Theme oder eine App bauen          | Den Dev MCP, Teil des [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit)                                                         | Der Dev MCP nicht, er schlägt in der Dokumentation nach und prüft Code. Das ganze Toolkit schon, über die Shopify CLI |
| Einen KI-Shopping-Agenten in einem einzelnen Shop suchen lassen | Den [UCP-Endpunkt des Shops](https://shopify.dev/docs/apps/build/storefront-mcp), `/api/ucp/mcp`                                            | Nein, dort geht es um Katalog, Warenkorb und Checkout                                                                 |
| Einen KI-Shopping-Agenten in vielen Shops suchen lassen         | [Shop MCP](https://shopify.dev/docs/agents/shop-mcp) unter `https://mcp.shop.com/`                                                          | Nein                                                                                                                  |
| Angemeldeten Kunden ihre Bestellungen und Rückgaben zeigen      | [Customer Accounts MCP](https://shopify.dev/docs/apps/build/customer-accounts-mcp)                                                          | Nein, nur die eigenen Vorgänge dieses Kunden                                                                          |
| Server und Zugangsdaten selbst betreiben                        | Ein Community-Projekt wie [GeLi2001/shopify-mcp](https://github.com/GeLi2001/shopify-mcp)                                                   | Ja, auch Rückerstattungen und Löschungen                                                                              |

**Gehört dir der Shop, nimm die erste Zeile.** Willst du nur ab und zu etwas fragen, reicht [Sidekick](https://help.shopify.com/de/manual/ai-powered-tools/sidekick): Der Assistent steckt schon in deinem Adminbereich und braucht keine Verbindung. Der Connector lohnt sich, wenn ein Gespräch Shopify und einen zweiten Dienst zusammen nutzen soll.

Zwei Adressen aus älteren Anleitungen machen Ärger. Aus `/api/mcp` hat Shopify die [Werkzeuge für Katalog und Warenkorb entfernt](https://shopify.dev/docs/apps/build/storefront-mcp), und `mcp.shopify.com` kann als direkte Verbindung [nur einen neuen Shop anlegen und einrichten](https://shopify.dev/docs/api/shopify-mcp). Für einen Shop, den du schon betreibst, installierst du den Connector über den Eintrag im Verzeichnis deines Assistenten.

## Was kann der Shopify-Connector in deinem Adminbereich?

Er sucht, erstellt und bearbeitet Produkte, setzt ihren Status, verwaltet Bestand, Kollektionen und Rabatte und schlägt Bestellungen und Kunden nach. Für alles, wofür er kein eigenes Werkzeug hat, kann er die Admin API nutzen, Shopifys Programmierschnittstelle für Shop-Daten. Er beantwortet auch Fragen zu deinen Analysen und bearbeitet Themes, löschen kann er sie nicht.

[Shopifys Seite zum Claude-Connector](https://help.shopify.com/de/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude) nennt auch, was er selbst mit Schreibzugriff nicht macht:

- **Geld:** Rückerstattungen, Stornierungen, Zahlungserfassung und Gutscheine.
- **Konto:** dein Plan, Zahlungen, Steuern und Domains.
- **Dateien:** alles über 20 MB sowie jedes Video und jedes 3D-Modell.
- **Massenänderungen:** Er ändert Artikel einzeln, ein langer Durchlauf kann also mittendrin abbrechen.

Am 26. Dezember 2026 haben wir den Server, der für den [Shopify-Connector von Claude](https://claude.com/de/marketplace/plugins/shopify) eingetragen ist, ohne Anmeldung nach seinen Werkzeugen gefragt. Er meldete 21. `graphql_mutation`, das Änderungen über die Admin API ausführt, ist als destruktiv markiert, und `upload_file` liefert einen Link zu **Inhalt > Dateien**, statt die Datei anzunehmen.

Shopify MCP ist noch im [Early Access](https://shopify.dev/docs/api/shopify-mcp), und Shopify warnt, dass sich Werkzeugnamen ändern können. Im Verzeichnis von Claude standen am selben Tag 25 Werkzeuge. Lies also die Liste in deiner eigenen App, bevor du Anweisungen auf einen Namen stützt.

## Wie verbindest du Claude oder ChatGPT mit Shopify, nur mit Lesezugriff?

Fang mit reinem Lesezugriff an. Für den ganzen 3D-Ablauf weiter unten reicht er, denn deinen Shop änderst dabei nur du selbst, von Hand.

1. **Installiere aus dem Assistenten heraus.** Im Shopify App Store gibt es den Connector nicht. Öffne im Desktop-Browser den Shopify-Eintrag in Claude oder die [Installationsseite des Shopify-Plugins für ChatGPT](https://help.shopify.com/de/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt) und verbinde deinen Shop.
2. **Beschränk die Rechte des Benutzerkontos, wenn dein Plan Mitarbeiterkonten hat.** Ein verbundenes Tool [darf nur, was dieses Konto darf](https://help.shopify.com/de/manual/ai-powered-tools/connecting-ai-tools/authorizing-access). Ab dem Grow-Plan nimmst du eines, das Apps installieren und Produkte sehen kann, aber keine Bestellungen und keine Kunden. [Im Basic-Plan gibt es keine Mitarbeiterkonten](https://help.shopify.com/de/manual/your-account/users/users-plan-requirements), dort verbindest du dich als Inhaber.
3. **Genehmige das Lesen, lehn das Schreiben ab.** Shopify zeigt dir, welchen Zugriff das Tool anfordert. Ist Schreiben schon dabei, bleibt der Connector mit einem Konto, das Produkte nicht bearbeiten darf, trotzdem beim Lesen. Im Basic-Plan lehnst du die Anfrage ab, oder du stellst in Claude die Werkzeuge, die Daten ändern, auf **Immer fragen**. Willst du den Zugriff später einschränken, musst du den Connector deinstallieren und neu installieren.
4. **Bleib pro Unterhaltung bei einem Shop.** Nach einem Shop-Wechsel startest du einen neuen Chat, denn der alte nutzt womöglich weiter die frühere Verbindung.
5. **Füg das 3D-Werkzeug als zweiten Connector hinzu.** In Claude legst du einen [benutzerdefinierten Connector](https://support.claude.com/de/articles/11176164-verwenden-sie-connectors-um-die-funktionen-von-claude-zu-erweitern) mit der Adresse `https://easyrender.ai/api/mcp` an und meldest dich mit einem kostenlosen Konto an, ohne Kreditkarte. Die Einrichtung für Codex, Cursor und VS Code steht auf der englischsprachigen MCP-Seite von Easy Render.
6. **Lass jedes kostenpflichtige Werkzeug vorher fragen.** Öffne in Claude beim Connector den Tab **Berechtigungen** und stell jedes Werkzeug, das Credits ausgibt, auf **Immer fragen**: `render_3d` und auch alle, die Ansichten erstellen oder neu zeichnen, Bilder hochskalieren oder Produktansichten erstellen, verfeinern oder in 3D bauen. Laut [Anleitung von Claude](https://support.claude.com/de/articles/13345190-erste-schritte-mit-claude-cowork) wird die Option noch schrittweise eingeführt, und in Team- und Enterprise-Plänen haben die Einstellungen der Organisation Vorrang.

Was der Assistent liest, verlässt Shopify und unterliegt den Bedingungen des KI-Anbieters. Noch ein Grund, Kundendaten außen vor zu lassen.

## Kann ein Agent ein 3D-Modell zu einem Shopify-Produkt hinzufügen?

Den größten Teil der Arbeit kann er übernehmen, den Upload nicht. Der Agent findet die Produkte, fordert die Vorschau an und baut das Modell, das du freigibst. Die Datei fügst du dem Produkt selbst hinzu, das ist ein einziger Schritt im Adminbereich.

![Diagramm, wer welchen Schritt übernimmt, bis ein 3D-Modell beim Shopify-Produkt liegt, in drei Spalten: der Agent, du und der Shopify-Adminbereich](diagram:shopify-mcp-steps "Diagramm: Der Agent hat in deinem Shop nur Lesezugriff. Jede Änderung im Shopify-Adminbereich machst du selbst.")

Nimm für den ersten Durchlauf ein einziges Produkt, am besten eines mit klarem Foto und einfacher Form, etwa einen Beistelltisch.

### 1. Produkte ohne Modell finden

Füg diesen Text in einen Chat ein, in dem beide Connectors aktiv sind:

> Liste meine aktiven Produkte auf, die kein Medium vom Typ MODEL_3D haben. Geh alle Ergebnisseiten durch. Gib mir zu jedem Produkt den Titel, die Produkt-ID und einen öffentlichen Link zum ersten Foto, höchstens 1600 Pixel breit. Ändere nichts.

Die Breite ist wichtig. Shopify nimmt Fotos bis 20 MB an, Easy Render liest über einen Link Fotos bis 4 MiB, und das [Bildfeld von Shopify](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image) kann eine kleinere Kopie liefern.

### 2. Kostenlose Vorschau anfordern und entscheiden

> Erstell genau eine private Vorschau aus dem Foto des Beistelltischs aus Eiche. Nimm die Produkt-ID plus „-v1“ als Idempotenzschlüssel. Sag mir Bescheid, wenn die neun Ansichten fertig sind, und halte dann an. Bau noch nichts.

Der Agent ruft `create_render` auf und fragt dann alle 5 bis 15 Sekunden `get_render` ab, bis `hasSheet` auf true steht. Der Schlüssel ist wichtig, falls der Chat abbricht: Mit demselben Schlüssel, Foto, Namen und Hinweis kommt dieselbe Vorschau zurück, statt dass eine neue startet.

Öffne jetzt den Render in deiner Bibliothek auf easyrender.ai, angemeldet mit demselben Konto, und vergleich die neun Ansichten mit dem echten Stück. Zähl die Beine, sieh dir die Rückseite an, vergleich die Oberfläche. Stimmt eine Ansicht nicht, hör hier auf, denn bis dahin hast du nichts ausgegeben.

### 3. Modell bauen und prüfen

> Bau aus diesem Render das 3D-Modell in Standardqualität. Mein Limit sind {{renderCredits}} Credits. Kostet es mehr, halte an und sag mir Bescheid.

Der Agent gibt dein Limit als `max_credits` in `render_3d` mit. Liegt der Preis darüber, antwortet der Server mit `budget_exceeded` und startet den Bau nicht. Alle Pakete findest du unter [Easy-Render-Preise](/de/preise), und wie du dieselbe Freigabe in einem automatischen Workflow durchsetzt, zeigt der [Ratgeber zum n8n-KI-Agenten für 3D-Modelle](/de/ratgeber/n8n-mcp-client).

Öffne das fertige Modell in deiner Bibliothek, dreh es bis zur Rückseite und Unterseite und trag im Tab **Größe** seine Breite, Tiefe oder Höhe ein. GLB und AR-Ansicht nutzen dann diese Größe. Lade die GLB zum Schluss herunter und benenn sie nach der SKU, zum Beispiel `ST45-OAK.glb`.

### 4. In eine Entwurfskopie hochladen

Beim ersten Mal übst du an einer Kopie. So siehst du, wie dein Theme 3D darstellt, bevor es ein Kunde sieht.

1. Öffne das Produkt, wähl **Weitere Aktionen > Produkt duplizieren** und [setz den Status auf Entwurf](https://help.shopify.com/de/manual/products/add-update-products).
2. Klick bei der Kopie im Abschnitt **Medien** neben den Fotos auf das Symbol zum Hinzufügen, wähl **Neu hochladen** und dann die GLB. [Shopifys Anleitung zum Hinzufügen von Medien](https://help.shopify.com/de/manual/products/product-media/add-media) gilt auch für 3D-Modelle.
3. Lass ein Foto an erster Stelle. Das erste Element erscheint in Kollektionen, im Warenkorb und im Checkout.
4. Speichere.

Einen Entwurfsstatus für Dateien gibt es nicht. Er gehört zum Produkt, und ein Modell, das du zu einem aktiven Produkt hinzufügst, kann in deinem Shop erscheinen, sobald Shopify es verarbeitet hat. Setz nie ein Produkt, das gerade im Verkauf ist, zum Testen auf Entwurf, denn [ein Entwurf ist für Kunden nicht verfügbar](https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus).

![Diagramm zum Vergleich eines Shopify-Produkts im Entwurf und eines aktiven mit denselben Fotos und demselben 3D-Modell: Vom Entwurf sehen Kunden nichts, beim aktiven Produkt kann das Modell erscheinen, sobald Shopify es verarbeitet hat](diagram:shopify-draft-vs-active "Diagramm: Der Status gehört zum Produkt. Eine Datei richtet sich nach dem Produkt, bei dem sie liegt.")

### 5. Ergebnis auslesen, dann live gehen

> Lies die Entwurfskopie noch einmal aus. Nenn mir ihren Status und zu jedem Medium den Typ und den Verarbeitungsstatus. Ändere nichts.

So soll es aussehen: das Produkt im Status `DRAFT`, dieselben Fotos wie vorher und ein Element vom Typ `MODEL_3D` im Status `READY`. Sieh dir die Vorschau der Kopie dann am Computer und auf dem Smartphone an. Erscheint das Modell nicht, prüf, [ob dein Theme 3D-Modelle anzeigt](/de/ratgeber/3d-modelle-shopify).

Zum Abschluss öffnest du das Originalprodukt, klickst bei den Medien auf das Symbol zum Hinzufügen, wählst **Vorhandene auswählen** und nimmst dieselbe Datei. Prüf, ob weiterhin ein Foto vorn steht, speichere und archivier die Kopie. Bei den nächsten Produkten kannst du die Kopie weglassen und direkt beim Original hochladen.

## Wann sollte der Agent die Datei für dich zuordnen?

Wenn du Dutzende Modelle hast. Unter **Inhalt > Dateien** kannst du [bis zu 200 Dateien auf einmal hochladen](https://help.shopify.com/de/manual/shopify-admin/productivity-tools/file-uploads) und den Agenten dann jeden Dateinamen der passenden SKU zuordnen lassen. Dieselbe Seite nennt auch die Obergrenze: Ein Shop im Basic-Plan fasst insgesamt 250 Videos und 3D-Modelle.

Dafür braucht der Connector Schreibzugriff, den du später ohne Neuinstallation ergänzen kannst, und ein Benutzerkonto, das Produkte und Dateien bearbeiten darf. [Shopifys Referenz zu fileUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate) beschreibt die Änderung: die ID der Datei, dazu die ID des Produkts in `referencesToAdd`. Sobald die Datei auf `READY` steht, kommt so das Modell dazu, und die Fotos bleiben, wo sie sind.

Die Anleitung, die Shopifys Server den Agenten mitgibt, sagt dasselbe. Sie verbietet ihnen auch, eine schon hochgeladene Datei über ihre URL hinzuzufügen, weil dabei eine zweite Kopie entsteht.

Probier es an einem Produkt im Entwurf aus und lass dir das Ergebnis zeigen, bevor du den Rest freigibst. Arbeite in Zehnergruppen und lass den Agenten eine Tabelle mit SKU, Datei und Ergebnis führen, damit du weißt, wo du weitermachst.

| Dein Fall                                 | Bester Weg                                                             | Warum                                                                   |
| ----------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Ein oder zwei Produkte                    | Von Hand im Adminbereich, ohne Connector                               | Das Verbinden dauert länger als der Upload                              |
| Eine Handvoll, und du weißt nicht, welche | Connector mit Lesezugriff, Upload von Hand                             | Der Agent findet die Lücken und kann den Shop nicht ändern              |
| Dutzende fertige GLB-Dateien              | Gesammelt unter „Dateien“ hochladen, dann der Agent mit Schreibzugriff | Das Klicken von Produkt zu Produkt entfällt                             |
| Hunderte, jede Saison wieder              | Ein Entwickler mit der Admin API                                       | Ein Skript kann wiederholen, protokollieren und Erledigtes überspringen |

## Wie laden Entwickler die GLB über die Admin API hoch?

Grundlage ist die Admin API in der Version 2026-10. [Shopifys Anleitung zu Medien](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) verlangt die Scopes `read_products`, `write_products` und `write_files`.

| Schritt                   | Aufruf                        | Felder, auf die es ankommt                                                                                            |
| ------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 1. Platz reservieren      | `stagedUploadsCreate`         | `resource: MODEL_3D`, `httpMethod: POST`, `filename`, `mimeType: "model/gltf-binary"`, `fileSize` in Byte, als String |
| 2. Datei senden           | Multipart-`POST` an die `url` | Jedes zurückgegebene Paar aus `parameters` als Formularfeld, `file` ganz zum Schluss                                  |
| 3. Zum Produkt hinzufügen | `productUpdate`               | `product: { id }` und `media: [{ originalSource, mediaContentType: MODEL_3D, alt }]`                                  |
| 4. Bestätigen             | `media` des Produkts abfragen | `mediaContentType` und `status`, bis dort `READY` steht                                                               |

In Schritt 3 ist `originalSource` die `resourceUrl`, die du in Schritt 1 bekommen hast. Lies nach jeder Mutation `userErrors` aus, und `mediaErrors`, falls der Status auf `FAILED` springt.

Zwei Aufrufe lässt du in neuem Code besser weg. `productCreateMedia` ist [veraltet](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia), und `productSet` behandelt `files` als vollständige Liste: Schickst du nur die GLB, verschwinden die Fotos vom Produkt.

Für ein Skript auf deinem eigenen Rechner führt die Shopify CLI dieselben Aufrufe mit `shopify store auth` und `shopify store execute` aus. [Mutationen bleiben gesperrt](https://shopify.dev/docs/api/shopify-cli/store/store-execute), bis du `--allow-mutations` ergänzt. Ein fehlerhaftes Skript ändert den Shop also nicht aus Versehen.

## Was geht schief, und wie behebst du es?

| Symptom                                                  | Ursache                                                                                                 | Lösung                                                                                         |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Der Assistent kennt GraphQL, sieht aber keine Produkte   | Du hast den Dev MCP installiert                                                                         | Den Connector für den Shop installieren                                                        |
| Unter `/api/mcp` fehlen die Katalog-Werkzeuge            | Deine Anleitung ist älter als die Abschaltung                                                           | Der Connector, um den Shop zu verwalten, `/api/ucp/mcp` für einen KI-Shopping-Agenten          |
| Der Chat nimmt die `.glb` nicht an                       | Der Connector akzeptiert keine 3D-Dateien                                                               | Beim Produkt im Abschnitt **Medien** hochladen                                                 |
| `create_render` lehnt das Foto ab                        | Die Datei ist größer als 4 MiB, oder der Link verlangt eine Anmeldung                                   | Den öffentlichen Fotolink mit 1600 Pixeln Breite anfordern                                     |
| `preview_limit`                                          | Die kostenlosen Vorschauen für heute sind aufgebraucht                                                  | Die vorhandenen prüfen und morgen weitermachen                                                 |
| `budget_exceeded`                                        | Der Bau kostet mehr als dein Limit                                                                      | Preis prüfen, dann selbst ein neues Limit freigeben                                            |
| Fotos sind vom Produkt verschwunden                      | Ein Skript hat `productSet` nur mit der neuen Datei gesendet                                            | Über **Vorhandene auswählen** wieder hinzufügen, dann das Skript auf `productUpdate` umstellen |
| Das Modell liegt doppelt unter „Dateien“                 | Die Datei wurde noch einmal hochgeladen oder über ihre URL hinzugefügt                                  | **Vorhandene auswählen** nutzen oder `fileUpdate` mit der ID der vorhandenen Datei             |
| Das Modell steht auf `READY`, aber Kunden sehen es nicht | Das Theme zeigt kein 3D, oder das Produkt ist nicht im Onlineshop veröffentlicht                        | Theme an der Entwurfskopie testen, dann die Vertriebskanäle des Produkts prüfen                |
| Eine Variante nimmt das Modell nicht an                  | [Varianten akzeptieren nur Bilder](https://help.shopify.com/de/manual/products/product-media/add-media) | Beim Produkt hinzufügen und die Ausführung im Alt-Text nennen                                  |

An der Dateigröße liegt es selten, denn Shopify nimmt GLB- und USDZ-Dateien [bis 500 MB an und optimiert alles über 15 MB](https://help.shopify.com/de/manual/products/product-media/product-media-types). Drei Modelle aus unserer eigenen Galerie sind 0,3 MB (eine Tonvase), 0,7 MB (ein Drehsessel) und 4 MB (ein Tisch) groß. Shopify würde ihre Geometrie und Materialien also unverändert lassen.

## Woran erkennst du, dass es geklappt hat?

Prüf nach jeder Sitzung drei Dinge:

1. **Abdeckung.** Frag vorher und nachher, wie viele aktive Produkte kein 3D-Modell haben. Die Differenz sollte zu den Modellen passen, die du hinzugefügt hast.
2. **Nebenwirkungen.** Hatte der Connector Schreibzugriff, frag, welche Produkte sich heute geändert haben, und vergleich sie mit deiner Liste.
3. **Ausgaben.** Frag dein Easy-Render-Guthaben mit `get_credits` ab. Es sollte genau um die Kosten der Modelle gesunken sein, die du freigegeben hast.

Fehlen dir die Modelle selbst noch, vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen) die Methoden. Muss eine Datei vorher überarbeitet werden, verbindet [Blender MCP](/de/ratgeber/blender-mcp-claude) denselben Assistenten mit Blender.

## FAQ

### Gibt es einen offiziellen MCP-Server von Shopify?

Ja, sogar mehrere. Für deinen eigenen Shop installierst du den Connector von Shopify, den es für Claude, ChatGPT, Gemini, Copilot, Perplexity und weitere Assistenten gibt. Der Dev MCP hilft beim Programmieren mit Dokumentation und Codeprüfung, während Shop MCP und der UCP-Endpunkt jedes Shops für die Agenten von Käufern da sind.

### Ist der Shopify-MCP-Connector kostenlos?

Shopify verlangt laut seinen Hilfeseiten zu Claude und ChatGPT keine zusätzliche Gebühr für den Connector. Deinen Shopify-Plan zahlst du weiter, ebenso den Assistenten, wenn du ein Abo hast. Ein zweiter Dienst im selben Chat, etwa ein 3D-Werkzeug, hat eigene Preise, also sieh sie dir an, bevor du etwas freigibst.

### Was ist aus dem Storefront MCP geworden?

Shopify hat die Werkzeuge für Katalog und Warenkorb unter der Adresse `/api/mcp` entfernt. KI-Shopping-Agenten nutzen jetzt Shop MCP oder den Endpunkt `/api/ucp/mcp` des Shops, der dem Universal Commerce Protocol folgt. Produkte bearbeiten kann keiner davon, also installier für deinen eigenen Shop stattdessen den Shopify-Connector in deinem Assistenten.

### Kann Claude in meinem Shop Produkte veröffentlichen oder löschen?

Mit Schreibzugriff kann Claude Produkte anlegen und auf Aktiv, Entwurf oder Archiviert setzen. Das Löschen fehlt in Shopifys Liste der gesperrten Aktionen, geh also davon aus, dass es möglich ist. Willst du beides nicht, genehmige nur Lesezugriff, oder lass die ändernden Werkzeuge vorher fragen und lies jede Anfrage, bevor du sie zulässt.

### Kann ich eine GLB über den Shopify-Connector hochladen?

Nein, laut Shopifys Hilfeseiten zu den Connectors für Claude und ChatGPT werden Video- und 3D-Modelldateien nicht unterstützt. Lade die GLB beim Produkt im Abschnitt „Medien“ hoch, oder unter „Dateien“, wenn es viele sind. Danach kann der Agent ihren Verarbeitungsstatus lesen und sie mit Schreibzugriff dem Produkt zuordnen.
