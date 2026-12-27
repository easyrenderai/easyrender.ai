---

group: "blender-mcp-product-workflow"
topic: automation
title: "Blender MCP: ein Produktmodell mit Claude inszenieren"
description: "Mit Blender MCP und Claude ein Produktmodell in einer Szenenkopie platzieren, rahmen, beleuchten und rendern, ohne Mesh und Materialien anzufassen."
date: 2026-12-13
updated: 2026-12-13
author: Jorge Rodríguez
authorType: person
keyword: "blender mcp"
cta: "Bau zuerst das Produktmodell: Lade ein Foto hoch und prüf die kostenlose Vorschau der Blickwinkel, bevor du Blender öffnest."
---

Blender MCP verbindet Claude mit einer offenen Blender-Sitzung, sodass es die Szene lesen und deine Änderungen ausführen kann. Für Produktarbeit erstellst und prüfst du zuerst das 3D-Modell, speicherst die GLB lokal und bittest Claude dann, sie in eine Kopie deiner Szene zu importieren, zu platzieren, Kamera und Licht zu setzen und ein Standbild zu rendern, das du prüfst.

![Illustration eines Schreibtischstrahlers auf rundem Fuß, die eine Hälfte schiefergrau lackiert, die andere aus grauem Ton unter einem weißen Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/blender-mcp-product-workflow/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Schreibtischstrahler, zur Hälfte in seiner Lackierung, zur Hälfte als das Ton- und Drahtgittermodell gezeichnet, um das herum eine Szene entsteht.")

## Was ist Blender MCP, und welchen Connector nimmst du?

MCP, das Model Context Protocol, ist der Weg, über den Claude Werkzeuge in einem anderen Programm aufruft. Ein Blender-Connector besteht aus zwei Teilen: einem Add-on, das in Blender läuft, und einem Server, mit dem Claude spricht. Claude sieht eine Liste von Werkzeugen, und jede Änderung läuft über eines davon.

Zwei Connectors solltest du im Dezember 2026 kennen. Blender Lab veröffentlicht einen im [Connector-Verzeichnis von Claude](https://claude.com/connectors/blender), dort seit April 2026 gelistet und mit dem Abzeichen „Anthropic verified“ versehen, und er braucht sein Add-on. Das Community-Projekt [MCP for Blender](https://github.com/ahujasid/blender-mcp) ist Open Source, und laut README stammt es nicht von der Blender Foundation und ist nicht mit ihr verbunden.

| Frage                  | Connector von Blender Lab                                              | Community-Projekt MCP for Blender                             |
| ---------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| Wer ihn veröffentlicht | Blender Lab                                                            | Ein unabhängiger Entwickler                                   |
| Wie du ihn hinzufügst  | Aus dem Verzeichnis zu Claude hinzufügen, dann das Add-on installieren | `uvx mcp-for-blender`, dann sein Add-on in Blender aktivieren |
| Szene lesen            | `get_objects_summary`, `get_object_detail_summary`                     | `get_scene_info`                                              |
| Szene ändern           | `execute_blender_code` (Python in der offenen Sitzung)                 | `execute_blender_code`                                        |
| Ergebnis ansehen       | Screenshots von Fenster und Bereichen, `render_viewport_to_path`       | `look`, für Viewport-, Kamera- und Render-Ansicht             |
| Zusätzliche Dienste    | Suche in der mitgelieferten Python-API und im Handbuch                 | Asset-Bibliotheken und 3D-Generierung über externe Anbieter   |

Die Werkzeugnamen von Blender Lab stammen aus der [veröffentlichten Werkzeugliste](https://projects.blender.org/lab/blender_mcp/raw/branch/main/readme_tools.rst), die auch Hintergrundwerkzeuge enthält, die eine `.blend`-Datei ohne Oberfläche öffnen. Für die Inszenierung eines Produkts reicht der offizielle Connector: Du bringst das Modell mit, und Claude muss nur lesen, Python ausführen und hinschauen.

Bei Shopify ist es ähnlich: Mehrere Server teilen sich einen Namen. Soll das Modell am Ende in deinem Shop stehen, zeigt dir der [Vergleich der MCP-Server von Shopify](/de/ratgeber/shopify-mcp), welchen du brauchst und wie die GLB ans Produkt kommt.

## Woher kommt das Produktmodell?

Der Szenen-Connector arrangiert ein Modell, er entscheidet nicht, wie dein Produkt aussieht. Erstell dieses Modell zuerst aus dem Produktfoto und gib es frei, bevor Blender ins Spiel kommt. Hältst du die beiden Aufgaben getrennt, kann eine Anweisung zur Szene das Produkt nie unbemerkt verändern.

Mit Easy Render wird das Foto zu einer privaten Vorschau, einem Ansichtsblatt, kostenlos mit einem kostenlosen Konto, ohne Kreditkarte. Du prüfst die Ansichten, gibst den bezahlten Bau frei und lädst eine GLB herunter. Dieselben Schritte sind Werkzeuge auf dem MCP-Server von Easy Render, sodass Claude sie im selben Gespräch ausführen kann, das später Blender steuert.

| Schritt                  | Werkzeug im MCP-Server von Easy Render           | Was du prüfst                                 |
| ------------------------ | ------------------------------------------------ | --------------------------------------------- |
| Vorschau aus dem Foto    | `create_render` mit `image_url` oder `upload_id` | Die Render-ID kommt zurück und bleibt privat  |
| Auf die Ansichten warten | `get_render`, alle 5 bis 15 Sekunden             | `hasSheet` ist true, dann das Blatt ansehen   |
| Nach der Freigabe bauen  | `render_3d` mit `max_credits`                    | Die Obergrenze entspricht deiner Freigabe     |
| Eine Blender-Datei holen | `get_render` mit `export_format: "blend"`        | Ein signierter Link, der etwa 10 Minuten gilt |

Ein Standardbau kostet {{renderCredits}} Credits, und `get_credits` liefert das aktuelle Angebot, bevor du etwas freigibst; alle Pakete zeigen die [Easy-Render-Preise](/de/preise). `get_render` exportiert auch OBJ oder FBX, wenn deine Pipeline sie braucht. In Claude Code fügt `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp` den Server hinzu, und `/mcp` meldet dich an, wie es die [MCP-Anleitung von Claude Code](https://code.claude.com/docs/en/mcp) beschreibt.

![Wer was macht: Das Produktmodell entsteht aus einem Foto und kommt als Datei an, du öffnest eine Kopie der Szene, und Claude mit einem Blender-Connector listet Objekte auf, platziert, rahmt, beleuchtet und rendert](diagram:blender-mcp-handoff "Schema, kein Screenshot: Das Modell wird zuerst gebaut und freigegeben, danach bearbeitet Claude nur die Szene darum herum.")

Für ein schlichtes Regal oder eine Kiste mit bekannten Maßen kann Claude auch das Skript schreiben, das das Modell baut. In [3D-Modelle mit Claude oder ChatGPT erstellen](/de/ratgeber/chatgpt-3d-modelle) findest du einen Prompt zum Kopieren und die Maße, die wir am Ergebnis nachgemessen haben.

## Wie richtest du einen sicheren ersten Test ein?

`execute_blender_code` führt jedes Python, das Claude schreibt, in deiner Sitzung aus, mit deinen Dateirechten. Die Community-README rät, vorher zu speichern, und weist darauf hin, dass ihr Socket keine Authentifizierung hat, sodass jeder, der den Port erreicht, Code in Blender ausführen kann. Behandle jeden Connector so, bis du ihn kennst. Menüs und Felder von Blender stehen hier so, wie sie in der englischen Oberfläche heißen.

1. **Arbeite an einer Kopie.** Dupliziere die Szenendatei als `scene-test-01.blend` und schließ den Master. Schalte in den Einstellungen **Save Versions** ein, damit jedes Speichern eine Sicherung behält.
2. **Leg das Modell in einen schlichten Ordner.** Lade die GLB mit dem Browser oder deinem eigenen Skript in einen Ordner wie `~/products/TABLE-OAK-01/`. Claude braucht dann nur einen Dateipfad, nie deinen API-Schlüssel.
3. **Starte den Connector und lass die Szene auflisten.** Bitte Claude, jedes Objekt aufzulisten, bevor es etwas ändert. Passt die Liste nicht zu dem, was du im Outliner siehst, hörst du hier auf.
4. **Ein Connector pro Sitzung.** Das Community-Projekt warnt, nur eine Instanz seines Servers laufen zu lassen. Mischst du zwei Blender-Connectors in einem Chat, weißt du kaum noch, welches Add-on einen Aufruf bekommen hat.

Beim Community-Connector sorgt `BLENDER_MCP_SAFE_MODE=1` dafür, dass Skripte vor dem Ausführen geprüft und Zugriffe auf Dateien, Netzwerk und Prozesse blockiert werden. Schalte das nur für einen Schritt aus, der es braucht, etwa einen Import aus einem Ordner.

## Was passiert, wenn die GLB in Blender landet?

Wir haben ein öffentliches Modell von Easy Render, einen Esstisch aus Eiche, mit **File → Import → glTF 2.0** in Blender 5.2.3 LTS importiert. Es kam als Empty namens `world` an, das ein Mesh namens `geometry_0` hielt, mit 11.890 Dreiecken, einem Material und einer Textur mit 2048 × 2048 Pixeln.

glTF legt +Y als oben fest, wie es die [Spezifikation von glTF 2.0 bei Khronos](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units) beschreibt, während Blender mit Z nach oben arbeitet. Der Importer hat die Umrechnung übernommen: Der Tisch stand aufrecht, ohne dass eine Drehung zu korrigieren war.

Benenn das Mesh zuerst um. „Das Produkt“ ist für einen Assistenten mehrdeutig, sobald die Szene einen Boden, eine Kamera und Lichter enthält, also gib dem Mesh seine Artikelnummer, hier `TABLE-OAK-01`, und nutz diesen Namen in jeder Anweisung.

## Was sollten die ersten Anweisungen sagen?

Gib Claude pro Nachricht eine Operation und lass dir berichten, was es geändert hat. Das sind die Anweisungen hinter dem Rendering unten, jede als Python in der offenen Sitzung ausgeführt, so wie `execute_blender_code` es tut.

1. „Importier `~/products/TABLE-OAK-01/table.glb` und benenn das Mesh in `TABLE-OAK-01` um. Nicht anwenden, nicht skalieren, nicht bearbeiten.“
2. „Füg am tiefsten Punkt des Produkts eine große Bodenfläche mit einem matten grauen Material hinzu, Roughness 0,6.“
3. „Setz ein Empty in die Mitte des Produkts, auf halber Höhe. Füg eine Kamera 35 Grad seitlich von vorn hinzu, etwas erhöht, mit 50-mm-Objektiv und einem Track-To-Constraint auf das Empty.“
4. „Setz ein Flächenlicht hoch vorn links als Führungslicht und ein schwächeres, größeres rechts als Aufhellung, beide auf das Empty gerichtet.“
5. „Render mit Cycles in 1280 × 720, 96 Samples, Denoising an, View Transform Standard, nach `~/products/TABLE-OAK-01/still-01.png`.“

![Blender-Rendering des Modells eines Esstischs aus Eiche auf grauem Boden, in Dreiviertelansicht von oben, von vorn links beleuchtet](/blog/figures/blender-mcp-product-workflow/table-staged-render.webp "Echte GLB eines Eichentischs von Easy Render, in Blender 5.2.3 LTS mit Cycles gerendert. Boden, Lichter und Kamera hat ein Python-Skript hinzugefügt; Mesh und Textur sind wie geliefert.")

Schau nach jedem Schritt hin, bevor du weitermachst. Bitte um einen Screenshot des Viewports oder lies selbst den Outliner, und vergleich die Objektliste mit dem, was du erwartet hast. Ein Schritt, der drei Objekte hinzufügt, obwohl du um eines gebeten hast, ist ein Grund zum Rückgängigmachen, nicht zum Weitermachen.

Das Licht und die 96 Samples sind ein Ausgangspunkt. Willst du beides selbst wählen, [render das Produkt von Hand in Blender](/de/ratgeber/3d-produktvisualisierung), mit nur einem Licht, und prüf den Schatten in voller Größe.

## Was sollte Claude nie ändern?

Die Produktdatei ist das freigegebene Ergebnis, also muss die Arbeit an der Szene sie in Ruhe lassen. Schreib die Regel in die erste Nachricht und prüf sie am Ende gegen die Zahlen, die du beim Import notiert hast.

| Prüfung      | Wie du sie abliest                            | Was sie zeigen sollte                  |
| ------------ | --------------------------------------------- | -------------------------------------- |
| Dreieckszahl | Overlay Statistics, oder Claude zählen lassen | Dieselbe wie beim Import (hier 11.890) |
| Materialien  | Material Properties des Produkt-Meshs         | Dieselben Namen und eine Textur        |
| Modifier     | Modifier Properties                           | Keiner zum Produkt hinzugefügt         |
| Objektname   | Outliner                                      | Immer noch die Artikelnummer           |
| Master-Datei | Dateibrowser                                  | Unverändertes Datum, nie geöffnet      |

Willst du eine andere Oberfläche am Produkt, änderst du sie dort, wo das Modell entstanden ist, und lädst es neu herunter. In Blender änderst du Boden, Licht oder Kamera, denn dafür ist eine Inszenierungsszene da. Wie du mehrere Möbel in einer Raumszene erdest und ausrichtest, zeigt [3D-Möbelmodelle fürs Home Staging](/de/ratgeber/3d-moebel-home-staging).

## Was geht schief, und wie behebst du es?

| Symptom                                        | Wahrscheinliche Ursache                             | Lösung                                                              |
| ---------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------- |
| Claude erreicht Blender nicht                  | Add-on nicht gestartet oder App nicht neu gestartet | Den Server im Add-on starten, dann Claude neu öffnen                |
| Der erste Befehl scheitert, der nächste klappt | Eine Verbindung, die sich noch aufbaut              | Den ersten Lesebefehl wiederholen; die Community-README erwähnt das |
| Claude bearbeitet den Boden statt des Produkts | In der Anweisung stand „das Produkt“, kein Name     | Das Mesh nach seiner Artikelnummer benennen und diesen Namen nutzen |
| Das Produkt versinkt im Boden                  | Boden im Ursprung statt am tiefsten Punkt           | Den Boden am tiefsten Punkt des Produkts anfordern                  |
| Das Rendering ist schwarz oder überstrahlt     | Lichtstärke für eine andere Szenengröße eingestellt | Lichter relativ zur Bounding Box des Produkts anfordern             |
| Import aus einem Ordner wird abgelehnt         | Safe Mode blockiert Dateizugriffe                   | Nur diesen Schritt erlauben, dann Safe Mode wieder einschalten      |
| Zwei Connectors antworten in einem Chat        | Beide Add-ons aktiv                                 | Einen Blender-Connector pro Sitzung behalten                        |

## Woran merkst du, dass es sich lohnt?

Miss die Arbeit an der Szene getrennt vom Modell. Zähl die Nachrichten bis zu einem abgenommenen Standbild, die Rückgängig-Schritte und wie viele Standbilder beim ersten Rendering zu deiner Shotlist passen. Braucht ein neues Produkt so viele Nachrichten wie das erste, schreib die Anweisungen lieber als festes Skript auf.

Die Inszenierung zahlt sich auch aus, wenn dasselbe Modell woandershin geht. Einen sauberen GLB-Export aus der inszenierten Datei beschreibt [GLB aus Blender exportieren](/de/ratgeber/blender-glb-exportieren), und [3D-Dateiformate](/de/ratgeber/3d-dateiformate) hilft dir, für das nächste Werkzeug zwischen GLB, OBJ und FBX zu wählen.

Willst du den Modellschritt lieber in einer Automatisierung laufen lassen, setzt [n8n als MCP-Client](/de/ratgeber/n8n-mcp-client) die Freigabe in einen Workflow. Für einen ganzen Katalog ohne doppelte Builds lies [3D-Produktkatalog mit n8n automatisieren](/de/ratgeber/produktkatalog-automatisieren-n8n). Wie das Modell überhaupt entstehen soll, klärst du am besten mit [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

## FAQ

### Welcher MCP baut das Produktmodell?

In diesem Ablauf entsteht das Modell aus einem Produktfoto, über einen eigenen Dienst, und der Blender-Connector bearbeitet nur die Szene darum herum. Der Community-Connector kann auch externe 3D-Generatoren mit deren eigenen Schlüsseln und Bedingungen aufrufen. Prüf, welches Werkzeug Claude gleich aufruft, bevor du etwas freigibst, das Credits ausgibt oder ein Foto hochlädt.

### Kann ich es mit einer GLB testen, die ich schon habe?

Ja, importier eine bekannte GLB mit dem glTF-Importer in die Kopie einer Szene, notier Dreieckszahl und Materialnamen und bitte Claude dann, die Objekte der Szene aufzulisten. Meldet Claude dasselbe Objekt und dieselben Zahlen, zielt es auf das richtige Modell, und du kannst mit dem Platzieren weitermachen.

### Braucht Blender meinen API-Schlüssel?

Nein. Lade das Modell mit dem Browser oder deinem eigenen Skript in einen lokalen Ordner und gib Claude nur den Dateipfad. Der Code, den Claude in Blender ausführt, sollte nie einen Schlüssel enthalten, denn dieser Code ist im Chat sichtbar, und der Connector kann ihn mit deinen Dateirechten ausführen.

### Sollte der erste Durchlauf meine Master-Szene bearbeiten?

Nein. Dupliziere die Szenendatei, schließ den Master und arbeite an der Kopie, mit eingeschalteter Versionsspeicherung. Gib Claude ein benanntes Produkt und eine Operation nach der anderen, prüf nach jedem Schritt die Objektliste und einen Screenshot und speichere das abgenommene Ergebnis unter einem neuen Namen.
