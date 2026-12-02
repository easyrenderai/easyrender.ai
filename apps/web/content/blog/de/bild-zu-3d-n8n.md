---

group: "n8n-image-to-3d-workflow"
topic: automation
title: "Bild zu 3D in n8n: ein Workflow mit der API"
description: "Verbinde n8n mit einer Bild-zu-3D-API: Vorschau erstellen, Job-ID speichern, Modell freigeben und GLB laden, mit begrenztem Polling und sicheren Retries."
date: 2026-11-26
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "n8n bild zu 3d"
cta: "Teste ein Produktfoto mit der kostenlosen Vorschau und verbinde das geprüfte Ergebnis dann mit deinem n8n-Workflow."
---

Um Bild-zu-3D in n8n einzubinden, erstellst du über einen HTTP-Request-Node eine Vorschau, speicherst ihre Job-ID und fragst genau diesen Job ab. Nach der Prüfung gibst du das kostenpflichtige Modell frei und lädst die fertige GLB herunter. Trenne Erstellen, Warten, Freigabe und Lieferung, damit ein Timeout keine Arbeit neu startet oder Credits doppelt verbraucht.

![Illustration eines sechseckigen Gefäßes mit gewölbtem Deckel, eine Seite in Terrakotta, der Rest in grauem Ton unter weißem Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/n8n-image-to-3d-workflow/hero.webp "Illustration, kein Easy-Render-Ergebnis: ein sechseckiges Gefäß, teils in Terrakotta, teils als Modell aus Ton und Drahtgitter gezeichnet.")

> **Speichere die ID, bevor du automatisierst.** Weißt du, welcher Job zu welchem Foto gehört, kannst du ihn fortsetzen. Ist der einzige Beleg eine leere Ausgabezelle, kann ein neuer Lauf unnötige Arbeit erzeugen.

![Schematischer Ablauf: Vorschau einmal erstellen und ID speichern, Status mit der gespeicherten ID abfragen, in einer Schleife mit Frist warten, Ansichten prüfen, dann freigeben und das Modell erstellen](/blog/figures/n8n-image-to-3d-workflow/polling-diagram-de.webp "Eigenes Architekturdiagramm, kein Screenshot und keine abgeschlossene Ausführung.")

## Welche Verbindungsart solltest du wählen?

Nimm REST, wenn die Reihenfolge feststeht. Nimm einen Agenten, wenn jemand eine Anfrage deuten oder zwischen Werkzeugen wählen muss. Ein Community-Node kann die Einrichtung verkürzen, sollte aber nicht darüber entscheiden, ob du den ganzen Workflow umsetzen kannst.

| Methode                     | Passt zu                                             | Vor der Wahl prüfen                                          |
| --------------------------- | ---------------------------------------------------- | ------------------------------------------------------------ |
| Eingebauter HTTP Request    | Feste Reihenfolge mit sichtbaren Ein- und Ausgaben   | Credential, Aufbau des Bodys und Zweige nach Statuscode      |
| Community-Node              | Unterstützte Operationen mit einfacherer Einrichtung | Ob er sich installieren lässt und welche Operationen er kann |
| MCP-Client an einem Agenten | Anfragen, bei denen ein Werkzeug gewählt werden muss | Unterstützter Transport, erlaubte Tools und Ausgabengrenzen  |

Dieser Ratgeber nutzt den [HTTP-Request-Node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) und den [REST-Vertrag von Easy Render](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md). Einen Eintrag im Marktplatz braucht er nicht. Soll ein Agent im Gespräch entscheiden, verbindest du ihn mit dem MCP-Server von Easy Render, wie es der Ratgeber zum [n8n-MCP-Client](/de/ratgeber/n8n-mcp-client) erklärt.

## Was brauchst du vor dem ersten Node?

Such dir ein klares Foto aus, zum Beispiel von einem Tischventilator. Die API nimmt JPEG, PNG oder WebP bis 4 MiB an.

Liegt das Bild öffentlich unter HTTPS, nutzt du `image_url`. Eine private Datei schickst du an `POST /api/uploads` und überträgst die zurückgegebene `id` als `upload_id` in `POST /api/renders`.

Leg im Konto unter Verbindungen einen API-Schlüssel an. Ein Vorschau-Workflow braucht `write` zum Erstellen und `read` zum Abfragen.

Gib `spend` nur dem Credential, das für eine freigegebene kostenpflichtige Aktion bestimmt ist. Speichere den Schlüssel in n8n als Header-Auth-Credential: `Authorization` ist der Name des Headers, `Bearer YOUR_API_KEY` sein Wert.

| Zu speichernder Wert | Beispiel                            | Woher er kommt                            |
| -------------------- | ----------------------------------- | ----------------------------------------- |
| Quelldatensatz       | `FAN-DESK-01`                       | Dein Katalog                              |
| Fotoversion          | `front-v1`                          | Deine Bildverwaltung                      |
| Erstellungsschlüssel | `FAN-DESK-01-front-v1`              | Fester Schlüssel für genau diese Eingabe  |
| `render_id`          | Die tatsächlich zurückgegebene `id` | Antwort auf die Vorschau                  |
| Freigabegrenze       | Eine freigegebene ganze Zahl        | Aktuelles Angebot plus deine Entscheidung |

Dieselbe Foto-URL muss während eines Retrys auf dieselben Bytes zeigen. Ändert sich die Quelle, legst du bewusst eine neue Version an. Bevor du die Verbindung testest, räumst du mit dem Ratgeber [ein 3D-Modell aus Fotos erstellen](/de/ratgeber/3d-modell-aus-fotos-erstellen) vermeidbare Probleme beim Foto aus dem Weg.

## Schritt 1: Wie erstellst du eine Vorschau?

Füge einen Manual Trigger und einen Edit-Fields-Node für deinen Quelldatensatz hinzu. Richte dann den ersten HTTP Request so ein wie in der Tabelle. Trag deine eigene erreichbare Foto-URL in das Bildfeld ein.

| Einstellung im HTTP Request | Wert                                                         |
| --------------------------- | ------------------------------------------------------------ |
| Method                      | `POST`                                                       |
| URL                         | `https://easyrender.ai/api/renders`                          |
| Authentication              | Dein Header-Auth-Credential                                  |
| Header                      | `Idempotency-Key` mit dem gespeicherten Erstellungsschlüssel |
| Body Content Type           | JSON                                                         |
| Body-Feld                   | `image_url` aus deinem Quelldatensatz                        |
| Body-Feld                   | `name` aus dem Produktnamen                                  |
| Body-Feld                   | `isPublic` als Boolean `false`                               |
| Response Format             | JSON, nur der Body für die Feldpfade unten                   |

Speichere die zurückgegebene `id`, bevor es weitergeht. Sind Header und Status der Antwort ausgeschaltet, ist es die `id` im Body der Ausgabe.

Schaltest du die vollständige Antwort ein, passt du die Zuordnungen auf `body.id` an. Misch die beiden Antwortformen nicht über verschiedene Nodes hinweg.

Der Erstellungsschlüssel besteht aus 1 bis 128 druckbaren ASCII-Zeichen ohne Leerzeichen. Verwendest du ihn mit identischer Eingabe erneut, bekommst du dasselbe Rendering zurück.

Eine geänderte Eingabe führt zu einem Konflikt. Diese Idempotenz gilt für das Erstellen der Vorschau, nicht für jeden POST des Dienstes. Halte den Schlüssel nach einer verlorenen Antwort unverändert.

## Schritt 2: Wie wartest du, ohne neu anzufangen?

Füge einen [Wait-Node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/) mit Zeitintervall hinzu, gefolgt von `GET https://easyrender.ai/api/renders/{saved_render_id}`. Ein Intervall von 15 Sekunden und eine Frist von 20 Minuten für den Workflow sind vernünftige Startwerte zum Testen, keine zugesagten Erstellungszeiten. Halte die Frist fest, bevor die Schleife beginnt.

| Zurückgegebener Status                  | Zweig im Workflow                                       |
| --------------------------------------- | ------------------------------------------------------- |
| `drafting`                              | Warten, dann GET auf die vorhandene ID                  |
| `preview_ready`                         | Vorschauschleife beenden und Prüfung anfordern          |
| `rendering`                             | Begrenztes Polling des freigegebenen Modells fortsetzen |
| `ready` und `hasModel=true`             | Modell herunterladen                                    |
| `failed`                                | Fehler speichern und diesen Versuch beenden             |
| Frist erreicht oder unerwarteter Status | ID und Status für den Abgleich speichern                |

Frag das einzelne Rendering ab, nicht nur den Listen-Endpunkt. Der [API-Vertrag](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md) erklärt, dass die Liste keine Jobs voranbringt. Auch eine URL in einer Antwort beweist nicht, dass die zugehörige Datei fertig ist.

## Schritt 3: Was genau gibt die prüfende Person frei?

Öffne den Viewer für Eigentümer unter `https://easyrender.ai/r/{saved_render_id}`. Prüf `hasSheet`, bevor du ein Bild als Ansichtenraster bezeichnest: Das Vorschaubild kann noch das Ausgangsfoto sein. Forderst du ein kostenpflichtiges Raster oder eine Überarbeitung an, gibst du das getrennt frei und hältst die Kosten im selben Produktdatensatz fest.

Lade das Rendering neu und ruf `GET /api/credits` ab. Binde die Entscheidung an Render-ID, Fotoversion und erlaubte Credits. Die verbleibende Abbuchung für das Modell ist `max(0, renderCredits - credits)`, kein fester Preis, den du in den Workflow kopierst; den aktuellen Preis zeigt die [Easy-Render-Preisseite](/de/preise).

Nach der Freigabe schickst du `POST https://easyrender.ai/api/renders/{saved_render_id}/render` mit dem JSON-Feld `maxCredits`, gesetzt auf die freigegebene ganze Zahl. Eine abgelaufene Frist oder eine abgelehnte Freigabe muss in einen Stopp-Zweig führen. Verbinde keine dieser Bedingungen als Standardfortsetzung mit der kostenpflichtigen Aktion.

## Was haben wir in n8n geprüft?

Wir haben sechs Beispielantworten durch einen Code-Node in n8n 2.48.5 geschickt. Bei der Vorschau gab er eine Prüfanforderung zurück. Bei einem überfälligen Job oder einem fertigen Status ohne Modell behielt er den Eintrag für den Abgleich.

| Beispielstatus      | Entscheidung                   |
| ------------------- | ------------------------------ |
| Vorschau läuft      | Auf die gespeicherte ID warten |
| Vorschau fertig     | Prüfung anfordern              |
| Frist überschritten | Für den Abgleich speichern     |
| Fertig ohne Modell  | Für den Abgleich speichern     |
| Fertig mit Modell   | Download-Schritt zulassen      |
| Fehlgeschlagen      | Versuch beenden                |

Dieser Lauf prüft die Verzweigung mit Beispielantworten, bevor ein Credit ausgegeben wird. Danach führst du dieselben Zweige in deiner eigenen n8n-Instanz mit deinen Credentials und einem freigegebenen Budget für das Modell aus. [Importier den lokalen Test](/blog/figures/n8n-image-to-3d-workflow/polling-test-workflow.json) oder [sieh dir die sechs Ergebnisse an](/blog/figures/n8n-image-to-3d-workflow/polling-test-result.json).

## Schritt 4: Wie lädst du die GLB herunter?

Nach `ready` und `hasModel=true` rufst du `/api/renders/{saved_render_id}/model?download=1` mit dem Credential des Eigentümers ab. Wähl als Antwort eine Datei und ein Ausgabefeld wie `model`. Diese Binärausgabe schickst du an den gewünschten Speicher oder den Upload-Schritt deines Shops.

Die [Formatreferenz der Khronos Group](https://www.khronos.org/gltf/) erklärt, warum sich GLB für die Lieferung eines Modells eignet. Halte drei Ziele auseinander: die Viewer-Seite für Eigentümer, den authentifizierten Download-Endpunkt und die Datei, die du in deinen Shop lädst. Diese Links sind nicht austauschbar.

Private Modell-URLs verlangen eine Authentifizierung. Für Shopify nutzt du nach dem Download den dort beschriebenen [Ablauf für Medien-Upload und Verarbeitung](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media). Setz nie einen API-Schlüssel in eine URL, um sie für den Shop erreichbar zu machen.

## Welche Fehler solltest du ausdrücklich behandeln?

| Symptom                                     | Zu prüfende Ursache                                | Wiederherstellung                                                       |
| ------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------- |
| HTTP 401                                    | Falscher, abgelaufener oder widerrufener Schlüssel | Credential korrigieren, Job-ID behalten                                 |
| HTTP 403                                    | Fehlender Scope oder ausgeschöpfte Schlüsselgrenze | Fehlercode und freigegebene Schlüsselgrenzen prüfen                     |
| HTTP 402                                    | Zu wenige Credits im Konto                         | Ausgaben stoppen und eine Budgetentscheidung einholen                   |
| HTTP 409 beim Erstellen                     | Schlüssel mit anderer Eingabe wiederverwendet      | Alte Anfrage wiederherstellen oder die neue Quelle bewusst versionieren |
| HTTP 429                                    | Rate- oder Parallelitätsgrenze                     | `Retry-After` lesen und die nächste Anfrage verzögern                   |
| Kostenpflichtiger POST läuft in ein Timeout | Ergebnis unbekannt                                 | Den gespeicherten Job prüfen, die Aktion nicht blind wiederholen        |
| Datei enthält JSON                          | Fehlerantwort als Modell gespeichert               | Vor dem Speichern Status und Content-Type prüfen                        |

Zum Takt der Anfragen [beschreibt n8n den Umgang mit Rate Limits](https://docs.n8n.io/integrations/builtin/handle-rate-limits.md). Verzichte bei kostenpflichtigen Nodes auf ein pauschales Retry On Fail. Sichere Lesezugriffe und unsichere Änderungen brauchen verschiedene Wege zur Wiederherstellung, auch wenn beide als rote Ausführung erscheinen.

## Wie testest du den Ablauf, bevor ein Katalog dranhängt?

Teste zuerst mit einem Foto, ob das Credential gelesen und die Vorschau erstellt wird. Prüf, ob der Datensatz die zurückgegebene ID enthält und ob ein neuer Lauf mit demselben Erstellungsschlüssel kein weiteres Rendering anlegt. Halte bei der Prüfung an, bis du ein ausdrückliches Budget für das Modell hast.

Prüf danach die Zweige mit typischen Beispielantworten: `drafting`, `preview_ready`, `ready`, `failed` und einem Rate-Limit-Fehler. Solche Tests prüfen deine Verzweigung. Zum Schluss folgt ein authentifizierter Lauf vom Foto bis zur heruntergeladenen GLB innerhalb eines freigegebenen Budgets, bevor ein Zeitplan den Workflow füttert.

Dieser Ratgeber nennt keine Dauer für die Modellerstellung. Leg die Frist für dein Polling anhand der Zeiten fest, die du in deinem eigenen Konto beobachtest, und behalte die gespeicherte ID, wenn die Frist abläuft.

Die grundsätzlichen Wege vergleicht [ein 3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen). Wie n8n daraus ganze Produktseiten mit Bildern baut, zeigt [Produktseiten mit n8n](/de/ratgeber/produktseiten-mit-n8n). Stell erst auf Stapelverarbeitung um, wenn ein abgenommenes Modell sein Ziel erreicht hat, und folge dann [3D-Produktkatalog mit n8n automatisieren](/de/ratgeber/produktkatalog-automatisieren-n8n).

## FAQ

### Startet das Erstellen eines Renderings auch das kostenpflichtige Modell?

Nein: Das Erstellen der Vorschau liefert eine Render-ID und startet die Vorschauphase. Das kostenpflichtige 3D-Modell ist eine eigene Aktion mit eigener Freigabe. Speichere die ID, prüf das verfügbare Ergebnis und kontrolliere die Kosten, bevor du weitermachst, damit du den Workflow anhalten kannst, ohne Fortschritt zu verlieren.

### Kann ich ein Foto verwenden, das nicht öffentlich erreichbar ist?

Ja: Schick das Foto an den authentifizierten Upload-Endpunkt und übergib die zurückgegebene `id` als `upload_id` an die Vorschau. Die Upload-Referenz gehört ihrem Eigentümer und läuft nach einer Stunde ab. Erstelle die Vorschau innerhalb dieser Zeit und speichere die neue Render-`id` für Polling und Wiederherstellung.

### Bekommt n8n sofort ein fertiges Modell?

Nein: Erstellen und Modellbau liefern Job-Informationen zurück, während die Verarbeitung weiterläuft. Frag die gespeicherte Render-ID ab und verlange vor dem Download sowohl einen fertigen Status als auch ein verfügbares Modell. Erreicht dein Workflow seine Frist, bewahrst du den Job für spätere Prüfungen auf, statt die Frist als Beweis für einen Fehlschlag zu werten.

### Kann ich USDZ-Downloads mit demselben Endpunkt automatisieren?

Der Modell-Endpunkt in diesem Rezept liefert GLB. Der REST-Vertrag definiert keinen Endpunkt zur Umwandlung in USDZ, eine Dateiendung an der URL erzeugt also keine. Nutze den unterstützten Export im Viewer oder einen separat getesteten Umwandlungsschritt, wenn dein Ziel ausdrücklich USDZ braucht.
