---

group: "ar-qr-code"
topic: stores
title: "AR-QR-Code erstellen und richtig drucken"
description: "AR-QR-Code kostenlos erstellen und so drucken, dass Handys ihn lesen: Größe, Rand, Papier, was iPhone und Android öffnen und wie der Link aktuell bleibt."
date: 2027-01-12
updated: 2027-01-12
author: Jorge Rodríguez
authorType: person
keyword: "ar qr code"
cta: "Der Code braucht ein Modell, das er öffnen kann. Lade ein Produktfoto hoch, sieh dir die neun kostenlosen Ansichten an und druck den Code, sobald das Stück stimmt."
---

Ein AR-QR-Code ist ein ganz normaler QR-Code mit der Adresse einer Webseite, auf der dein 3D-Modell und ein AR-Button stehen. Nimm dafür eine kurze Adresse, die dir gehört, druck den Code mindestens 20 mm breit mit klarem weißem Rand und teste einen auf dem endgültigen Papier, bevor du den Rest bestellst.

![Illustration einer Tischstaffelei aus Buche mit einer leeren Karte, die linke Hälfte fertig, die rechte aus grauem Ton unter einem weißen Drahtgitter](/blog/illustrations/ar-qr-code/hero.webp "Illustration, kein Ergebnis von Easy Render: eine Staffelei mit leerer Karte, auf die später dein Code kommt.")

Brauchst du nur den Code selbst, erstellen ihn Chrome, Edge und Inkscape [kostenlos](#wie-erstellst-du-kostenlos-einen-ar-qr-code). Die AR kommt aber nicht aus dem QR-Generator: Sie steckt in der Seite, die der Code öffnet.

## Was öffnet ein AR-QR-Code?

Eine Webseite. Im Code steht nur eine Zeile Text, den Rest übernimmt die Seite: Sie zeigt das Modell, den Namen des Stücks und einen Button, der die Kameraansicht öffnet. Deshalb muss die Seite auf dem Handy funktionieren, bevor du irgendetwas druckst.

Was der Button öffnet, hängt vom Handy ab. Ein iPhone oder iPad ab iOS 12 nutzt [Quick Look von Apple](https://developer.apple.com/augmented-reality/quick-look/), ein Android-Handy mit Unterstützung für die AR-Dienste von Google nutzt [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de). Was du prüfst, sobald die Kamera offen ist, steht in [Augmented Reality für Möbel](/de/ratgeber/moebel-augmented-reality).

Deine Seite braucht vier Dinge:

- **Das Modell**, in derselben Ausführung wie das Stück, an dem der Code hängt.
- **Einen AR-Button**, den man ohne Scrollen sieht.
- **Name, Foto und Maße**, für alle, deren Handy kein AR kann.
- **Kein Login.** Öffne die Seite in einem privaten Fenster. Fragt sie dich nach einem Passwort, passiert deinen Kunden dasselbe.

Hast du eine eigene Website, liefert dir [3D-Modell in deine Website einbinden](/de/ratgeber/3d-modell-in-website-einbinden) den HTML-Code für diese Seite, samt AR-Button. Welche Datei das iPhone braucht, erklärt [Was ist eine USDZ-Datei?](/de/ratgeber/usdz-datei)

Hast du noch kein Modell, baut Easy Render es aus einem Produktfoto. Du siehst neun Ansichten, bevor du zahlst, mit kostenlosem Konto und ohne Kreditkarte, und gibst die {{renderCredits}} Credits erst aus, wenn du das Modell baust (siehe [Easy-Render-Preise](/de/preise)). Die anderen Wege vergleicht [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

### Wenn dein Modell in Easy Render liegt

Jedes fertige Modell hat seine eigene AR-Seite: `https://easyrender.ai/ar/`, gefolgt von der ID deines Modells, also dem letzten Teil seiner Adresse in deiner Bibliothek. Auf dem Handy zeigt sie das Stück mit dem Button **In deinem Zuhause ansehen**. Am Computer zeigt sie das Modell und einen QR-Code, der dieselbe Seite auf dem Handy öffnet.

- **Wer sie öffnen kann.** Modelle aus der Web-App sind zunächst privat, also nur für dich sichtbar. Schalte **In der öffentlichen Galerie zeigen** ein, dann sieht jeder das Stück, der den Code scannt. Modelle aus einer Shop-Integration werden per Link geteilt, ohne in der Galerie aufzutauchen.
- **Die Größe.** Trag im Tab **Größe** Breite, Tiefe oder Höhe ein, dann zeigt AR das Stück in seiner echten Größe.
- **Der Code.** Für den Druck erstellst du einen mit deiner eigenen kurzen Adresse, wie unten beschrieben. Lass ihn auf deine Produktseite zeigen und verlink von dort die AR-Seite: So sehen Kunden zuerst Fotos, Preis und Maße, und das Stück im Raum ist nur einen Tipp entfernt. Noch keine Produktseite? Dann nimm die AR-Seite als Ziel.

## Welche Adresse gehört in den Code?

Deine eigene kurze Adresse, eine pro Stück und Ausführung. Papier lässt sich nicht nachträglich ändern. Druck also eine Adresse, über die du selbst bestimmst, und entscheide später, welche Seite sie öffnet.

![Ein gedruckter Code öffnet deine eigene kurze Adresse, dann die Produktseite, die auf Handys AR öffnet oder das 3D-Modell zeigt](diagram:qr-link-path "Diagramm: Das Papier kennt nur deine kurze Adresse. Tauschst du die Seite dahinter aus, ziehen alle gedruckten Codes mit.")

| Adresse im Code                                        | Wann du sie nimmst                                        | Worauf du achtest                                                                     |
| ------------------------------------------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Deine kurze Adresse**, `https://example.com/p/T-014` | Fast immer, und bei allem, was du mehr als einmal druckst | Du musst die Domain und die Liste der Adressen pflegen                                |
| Die Adresse der Produktseite selbst                    | Eine kleine Auflage, und die Adresse ist schon kurz       | Benennst du das Produkt um, führt der Code ins Leere                                  |
| Eine Adresse von einem QR-Dienst, der Scans zählt      | Du willst seine Zahlen und akzeptierst seine Bedingungen  | Frag nach, was mit gedruckten Codes passiert, wenn du nicht mehr zahlst               |
| Ein direkter Link zur AR-Datei oder zum Viewer         | Deine eigenen Tests                                       | Funktioniert nur mit einem Handytyp, für die anderen bräuchtest du einen zweiten Code |

So richtest du sie ein:

1. **Leg das Muster fest.** `/p/` plus die SKU, also deine Artikelnummer für dieses Stück: `/p/T-014`. Gib jeder Ausführung ihre eigene SKU, damit der Anhänger in Nussbaum nie den Tisch in Eiche öffnet.
2. **Schick sie mit einer Weiterleitung zur Seite.** Das ist eine Regel, die Besucher von einer Adresse zu einer anderen schickt. Bei Shopify und WordPress richtest du sie selbst ein, wie unten beschrieben. Bei jeder anderen Website bittest du die Person, die sie betreut, von `/p/T-014` auf deine Seite eine [302-Weiterleitung](https://developer.mozilla.org/de/docs/Web/HTTP/Reference/Status/302) einzurichten, also eine vorübergehende.
3. **Häng Kampagnen-Parameter ans Ziel, nicht in den Code.** Der `utm_`-Text, der deiner Webanalyse sagt, woher ein Besuch kam, macht den gedruckten Code dichter. Die Weiterleitung kann ihn ergänzen.
4. **Öffne die kurze Adresse auf einem Handy,** das nicht in deinem Shop angemeldet ist.

**Bei Shopify** gehst du zu **Content > Menus > URL redirects** und wählst **Create URL redirect**. So heißen die Menüs in der englischen Hilfe. Im deutschen Adminbereich können sie anders heißen, such dort bei den Menüs nach den URL-Weiterleitungen.

Trag `/p/T-014` bei **Redirect from** (von) ein und die Adresse der Seite bei **Redirect to** (nach), dann speicherst du. Nach 301 oder 302 fragt das Formular nicht, diese Entscheidung entfällt also.

Laut [Shopify-Hilfe](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect) (englisch) darf unter der alten Adresse keine aktive Seite liegen, ein unbenutztes `/p/T-014` passt also. Außerdem merken sich Browser 301-Weiterleitungen: Nach einer Änderung kann ein Handy, das den Code schon einmal gescannt hat, noch eine Weile die alte Seite öffnen.

**Bei WordPress** übernimmt das ein Plugin wie [Redirection](https://redirection.me/support/create-redirects/): Stell in den Details der Weiterleitung den HTTP-Code auf 302. Kannst du gar keine Weiterleitungen anlegen, veröffentliche die Seite direkt unter der kurzen Adresse und benenn sie nie um.

## Wie erstellst du kostenlos einen AR-QR-Code?

Erstell einen schnellen, um die Seite zu testen, und einen zweiten für die Druckerei. Die Schritte stammen aus der Dokumentation und den Sprachdateien der Programme, gelesen im Dezember 2026. Selbst ausgeführt haben wir sie nicht, ein Menü kann bei dir also etwas anders heißen.

### Der schnelle Code, direkt im Browser

- **Chrome:** Öffne die Seite, klick auf das Dreipunkt-Menü und dann auf **Streamen, speichern und teilen > QR-Code erstellen**. Die aktuellen Schritte stehen in der [Google-Hilfe](https://support.google.com/chrome/answer/9979877?hl=de&co=GENIE.Platform%3DDesktop).
- **Edge:** Klick mit der rechten Maustaste auf eine leere Stelle der Seite und wähl **QR-Code für diese Seite erstellen**, wie [Microsoft es beschreibt](https://explore.microsoft.com/de-de/edge/features/qr-code-generator).

Prüf vor dem Herunterladen die Adresse im Feld. Hast du deine kurze Adresse geöffnet, ist der Browser der Weiterleitung schon gefolgt, und im Feld steht die lange. In Chrome überschreibst du sie einfach mit der kurzen.

Beide speichern eine PNG-Datei, also ein Bild aus Pixeln. Für einen Test am Bildschirm reicht das, für die Druckerei nicht. Änderst du die Größe eines Codes in einem Bildprogramm, [verzerren sich seine Quadrate](https://www.qrcode.com/en/howto/trouble.html), und Chrome [zeichnet außerdem seinen Dinosaurier in die Mitte](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/views/qrcode_generator/qrcode_generator_bubble.cc).

### Der Code für den Druck, als Vektordatei

Eine Vektordatei wie SVG oder PDF speichert Formen statt Pixel und bleibt in jeder Größe scharf. [Inkscape](https://inkscape.org/de/) ist kostenlos und erstellt sie:

1. Öffne **Erweiterungen > Rendern > Strichcode / QR-Code > QR-Code**. In manchen Versionen heißt das Untermenü nur **Strichcode**. Die Funktion gehört zu den [mitgelieferten Erweiterungen von Inkscape](https://inkscape-manuals.readthedocs.io/en/latest/extensions.html).
2. Lösch bei **Text** die Beispieladresse und füg deine kurze ein, ohne Leerzeichen oder Leerzeile dahinter. Lass **Größe** auf Auto.
3. Stell **Fehlerkorrektur-Level** auf **M** und lass **QR-Code invertieren** ausgeschaltet.
4. Öffne weiter unten, bei **Typ**, den Reiter **Formen** und wähl **Quadrat**. Mit einfachen Quadraten bist du auf der sicheren Seite.
5. Klick auf **Anwenden**. Der weiße Rand ist schon dabei: Der [Quellcode der Erweiterung](https://gitlab.com/inkscape/extensions/-/blob/master/render_barcode_qrcode.py) ergänzt auf jeder Seite vier Quadrate.
6. Klick den Code mit dem Pfeilwerkzeug an. Stell in der Leiste über der Zeichnung die Einheit auf mm, schließ das Schloss zwischen Breite und Höhe und trag als Breite die **Gesamtbreite** aus der Tabelle im nächsten Abschnitt ein.
7. Lass den Code ausgewählt und klick auf **Bearbeiten > Seitengröße auf Auswahlgröße**. Die Seite schrumpft auf den Code, die Datei ist also genau so groß wie das, was du druckst.
8. Speichere als SVG oder PDF und nimm die SKU in den Dateinamen auf: `T-014-qr.svg`. Setz die Datei in ihrer ursprünglichen Größe in das Layout deines Anhängers, ohne sie zu verzerren.

Die Fehlerkorrektur ist eine Reserve an Daten, mit der ein Handy auch einen beschädigten Code lesen kann. Es gibt vier Stufen, L, M, Q und H, die rund 7, 15, 25 und 30 Prozent wiederherstellen. M wird [am häufigsten gewählt](https://www.qrcode.com/en/about/error_correction.html), sagt DENSO WAVE, das Unternehmen hinter dem QR-Code.

Nimm Q für Kartons und Anhänger, die viel Reibung abbekommen. Bei unserer Adresse mit 27 Zeichen kostet das nichts: M und Q ergeben beide 29 Quadrate. Bei einer längeren Adresse wächst der Code meistens, also kürze zuerst die Adresse und erhöhe erst danach die Stufe.

## Wie groß muss ein gedruckter QR-Code sein, und wie viel Weiß braucht er?

Druck ihn mindestens 20 mm breit, das Weiß kommt noch dazu. Entscheidend ist, wie groß jedes einzelne Quadrat wird; in der Druckerei heißt es **Modul**. Je mehr Text im Code steckt, desto mehr Quadrate teilen sich dieselbe Breite.

![Ein gedrucktes QR-Etikett mit einem markierten Quadrat, einem weißen Rand von vier Quadraten auf jeder Seite und der Schnittlinie außen herum](diagram:qr-print-anatomy "Diagramm: Miss erst den Code, dann rechne das Weiß dazu. Die Schnittlinie liegt außerhalb von beidem.")

Der weiße Rand gehört zum Code: Daran erkennt ein Handy, wo der Code anfängt. Die Regel lautet [vier Module auf jeder Seite](https://www.qrcode.com/en/howto/code.html), und dieser Rand bleibt leer: kein Text, kein Rahmen, kein Foto, keine Papierkante.

Wir haben Codes für drei Beispieladressen erzeugt und die Millimeter ausgerechnet. Jede Zelle nennt ein Quadrat, das Weiß auf jeder Seite und die Gesamtbreite.

| Adresse und Stufe | Quadrate pro Seite | Code 20 mm breit         | Code 25 mm breit         | Code 30 mm breit         |
| ----------------- | ------------------ | ------------------------ | ------------------------ | ------------------------ |
| 27 Zeichen, M     | 29                 | 0,69 / 2,8 / **25,5 mm** | 0,86 / 3,4 / **31,9 mm** | 1,03 / 4,1 / **38,3 mm** |
| 49 Zeichen, M     | 33                 | 0,61 / 2,4 / **24,8 mm** | 0,76 / 3,0 / **31,1 mm** | 0,91 / 3,6 / **37,3 mm** |
| 112 Zeichen, M    | 45                 | 0,44 / 1,8 / **23,6 mm** | 0,56 / 2,2 / **29,4 mm** | 0,67 / 2,7 / **35,3 mm** |
| 112 Zeichen, H    | 57                 | 0,35 / 1,4 / **22,8 mm** | 0,44 / 1,8 / **28,5 mm** | 0,53 / 2,1 / **34,2 mm** |

Bei jedem anderen Code zählst du die Quadrate an einer Seite und teilst die Breite durch diese Zahl: Das ist ein Quadrat. Auf jeder Seite kommen vier Quadrate Weiß dazu, die Gesamtbreite ist also die Breite plus acht Quadrate. Bei 33 Quadraten und 20 mm misst ein Quadrat 0,61 mm, und insgesamt sind es 24,8 mm.

Zwei Grenzwerte helfen dir, die Tabelle zu lesen:

- **Ladenkassen.** GS1, die Organisation hinter den Strichcodes auf Produkten, nennt für Codes an der Kasse [0,396 mm als kleinstes Quadrat und 0,495 mm als Zielwert](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10). Handys sind keine Kassen, wir nehmen den Wert trotzdem als Untergrenze. Die letzte Zeile liegt bei 20 mm darunter.
- **Dein Drucker.** DENSO WAVE verlangt [mindestens vier Druckpunkte pro Quadrat](https://www.qrcode.com/en/howto/cell.html): 0,17 mm bei einem Laserdrucker mit 600 dpi, aber 0,5 mm bei einem Etikettendrucker mit 200 dpi. Auf diesem Etikettendrucker ist ein Code mit 112 Zeichen und Stufe M bei 20 mm zu fein, bei 25 mm passt er.

Wir haben nach einer Regel gesucht, die Größe und Scanabstand verbindet, und keine Primärquelle gefunden. Deshalb nennen wir keine. Kleb deinen Probedruck an seinen späteren Platz und scan ihn von dort, wo die Leute stehen werden.

### Was passierte, als wir den weißen Rand wegließen

Wir haben 24 Codes am Bildschirm erzeugt, leicht weichgezeichnet und mit zwei Programmen gelesen: Vision von Apple und dem kostenlosen OpenCV. Ein Code scheiterte schon unter normalen Bedingungen, gezählt haben wir deshalb die anderen 23.

Papier und Handykameras waren nicht im Spiel. Der Test zeigt dir, welche Fehler am wenigsten Spielraum lassen.

| Weiß auf jeder Seite | Hintergrund                         | Von Vision gelesen | Von OpenCV gelesen |
| -------------------- | ----------------------------------- | ------------------ | ------------------ |
| Keins                | Weiß                                | 23 von 23          | 23 von 23          |
| Keins                | Kraftpapierbraun                    | 23 von 23          | 10 von 23          |
| Keins                | Schwarz-weiß kariert                | 23 von 23          | 3 von 23           |
| Keins                | Schwarz                             | 23 von 23          | 0 von 23           |
| 1 Quadrat            | Schwarz                             | 23 von 23          | 19 von 23          |
| 2, 3 oder 4 Quadrate | Weiß, Kraftpapier, kariert, schwarz | 23 von 23          | 23 von 23          |

![Ein QR-Code ohne weißen Rand, dessen äußere Quadrate mit dem schwarzen Hintergrund verschmelzen](/blog/illustrations/ar-qr-code/margin-none.webp "Illustration aus unserem Lesetest: kein Weiß um den Code, auf Schwarz. Vision hat ihn gelesen, OpenCV nicht.")
![Derselbe QR-Code mit einem weißen Rand von vier Quadraten auf schwarzem Hintergrund](/blog/illustrations/ar-qr-code/margin-four.webp "Illustration aus unserem Lesetest: derselbe Code mit vier Quadraten Weiß. Beide Programme haben ihn gelesen.")

**Unser Rat:** Lass vier Quadrate frei. Am Bildschirm reichten zwei, aber die beiden anderen fangen einen schiefen Schnitt oder den Rahmen aus dem Layout auf. Womit du den Code auch erstellt hast: Zähl die weißen Quadrate in der Datei und ergänz die, die fehlen.

## Welche Farben und welches Papier eignen sich?

Druck schwarz auf weiß, auf mattem Papier. Passt Schwarz nicht zu deinem Design, nimm ein sehr dunkles Blau, Grün oder Braun, das auch der [Farbleitfaden von GS1](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) als gut geeignet aufführt.

- **Vertausch die Farben nicht.** GS1 akzeptiert für Kassenscanner auch einen hellen Code auf dunklem Grund. In unserem Bildschirmtest las Vision so alle 23 und OpenCV keinen einzigen, verlass dich also nicht darauf, dass jedes Lesegerät das kann.
- **Bleib bei dunklen Tönen, auch wenn helle am Bildschirm gut aussehen.** Gelb, Pastellblau und Grau auf Weiß lasen beide Programme. Der [Druckleitfaden von GS1](https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/) rät trotzdem von roten, orangen, gelben und pastellfarbenen Quadraten und von Verläufen ab. Papier, Druckfarbe und Ladenlicht nehmen Kontrast weg, den ein Bildschirm behält.
- **Vermeide Glanz.** Derselbe Leitfaden rät von Folien, metallischen und stark glänzenden Farben und durchsichtigem Material ab. Ist dein Karton aus Kraftpapier, metallisch oder transparent, druck ein mattes weißes Feld, so breit und so hoch wie die Gesamtbreite, und setz den Code darauf.
- **Setz das Logo neben den Code.** GS1 rät von jedem Logo im Code ab, weil es als Beschädigung zählt. Geht es nicht anders, mach es höchstens ein Viertel so breit wie den Code und nimm Stufe H.

Diese Grenze für das Logo stammt aus unserem Bildschirmtest, nicht aus einer Norm. Verdeckte ein Fleck in der Mitte 15 oder 25 Prozent der Breite, lasen beide Programme alle Codes. Bei 35 Prozent las Vision 17 von 23 und OpenCV 11.

## Wo bringst du den Code an?

Auf einer flachen, matten Stelle an etwas, das Kunden ohnehin in der Hand halten oder vor sich haben. Die Größen unten sind unsere Startwerte, dein eigener Test muss sie bestätigen.

| Ort          | Startwert                            | Worauf du achtest                                                                     |
| ------------ | ------------------------------------ | ------------------------------------------------------------------------------------- |
| Anhänger     | 20 bis 25 mm, Stufe M oder Q         | Loch und Schnur bleiben außerhalb des weißen Rands                                    |
| Katalog      | 20 bis 25 mm, Stufe M                | Abstand zum Falz in der Mitte halten und am aufgeschlagenen Katalog testen            |
| Aufsteller   | 30 mm, Stufe M                       | So neigen, dass sich die Lampen nicht darin spiegeln                                  |
| Schaufenster | Größer: Entscheide es vom Gehweg aus | Spiegelungen, bei Tag und bei Nacht                                                   |
| Karton       | 25 mm oder mehr, Stufe Q             | Eine flache Seite ohne Falz, Naht und Klebeband. Teste nach dem Schließen und Bewegen |

Wo der Code auf einer Produktkarte für Händler sitzt, zeigt der Ratgeber zum [Line Sheet für den Großhandel](/de/ratgeber/line-sheet-grosshandel).

**Schreib dazu, was der Code tut.** Für ein nacktes Quadrat zückt niemand das Handy. Setz eine kurze Zeile daneben, außerhalb des weißen Rands, und ergänz die Adresse als Text für alle, die nicht scannen können:

> Scan den Code und sieh dir diesen Tisch bei dir zu Hause an: example.com/p/T-014

### Kann man einen QR-Code auf eine gewölbte Fläche kleben?

Besser nicht. Häng an ein Glas, einen Lampenfuß oder ein Tischbein lieber eine flache Karte. Eine Wölbung staucht die Quadrate an den Seiten, und schräg von der Seite wird es noch schlimmer.

Muss er auf die Wölbung, darf das ganze Etikett samt weißem Rand höchstens **halb so breit wie der Durchmesser** sein. In unserem Bildschirmtest war bei dieser Breite jeder Code von vorn lesbar, in beiden Programmen.

Bei einem Objekt mit 60 mm Durchmesser bleibt ein Etikett von 30 mm, darauf passt ein Code von 20 mm mit seinem Weiß. Bei 30 mm Durchmesser passt nichts Brauchbares, nimm dort eine Karte zum Anhängen.

Von vorn ist der einfache Fall. Aus 20 Grad von der Seite las Vision dieselben Etiketten noch, bei OpenCV scheiterten alle 23. Von der Seite lasen beide Programme jeden Code nur bis zu einem Achtel des Durchmessers, und das ist für die meisten Objekte zu schmal.

![Ein QR-Code auf einem gewölbten Etikett, halb so breit wie der Durchmesser des Objekts, von vorn gesehen und nur leicht gestaucht](/blog/illustrations/ar-qr-code/curve-half.webp "Illustration aus unserem Lesetest: ein Etikett, halb so breit wie der Durchmesser, von vorn. Beide Programme haben es gelesen.")
![Ein QR-Code auf einem Etikett, etwa so breit wie der Durchmesser des Objekts, von der Seite gesehen, am rechten Rand zu dünnen Linien gestaucht](/blog/illustrations/ar-qr-code/curve-full.webp "Illustration aus unserem Lesetest: ein Etikett, etwa so breit wie der Durchmesser, aus 20 Grad von der Seite. Kein Programm hat es gelesen.")

## Wie testest du den Code, bevor du die Auflage druckst?

Druck einen einzigen, auf dem endgültigen Papier, in der endgültigen Größe und auf der Maschine, die den Auftrag druckt. Den Test mit Papier und Handys haben wir selbst nicht gemacht: Das hier ist die Checkliste, nach der wir vorgehen würden, kein Ergebnis. Die Grenzen für „bestanden“ haben wir festgelegt.

1. **Miss nach.** Prüf mit dem Lineal die Breite des Codes und das Weiß auf allen vier Seiten. **Bestanden:** höchstens ein halber Millimeter Abweichung von deinen Werten, und nichts berührt das Weiß.
2. **Bring ihn an seinen Platz.** Auf den Anhänger, den geschlossenen Karton, den aufgeschlagenen Katalog oder ins Schaufenster, bei dem Licht, das dort herrschen wird.
3. **Scan ihn zehnmal mit einem iPhone und zehnmal mit einem Android-Handy,** von dort, wo die Leute stehen werden. Nimm die normale Kamera-App und fang jedes Mal neu an. **Bestanden:** zehn von zehn auf beiden, jeweils in höchstens drei Sekunden.
4. **Scan ihn von der Seite,** etwa 20 Grad von links und von rechts. **Bestanden:** Er wird gelesen, ohne dass du näher herangehst. Lass diesen Punkt auf einer Wölbung nicht aus.
5. **Wiederhol den Scan einmal mit mobilen Daten,** bei ausgeschaltetem WLAN. **Bestanden:** Das Modell erscheint innerhalb von zehn Sekunden.
6. **Tipp auf den AR-Button.** **Bestanden:** das richtige Stück, in der richtigen Ausführung, in der Größe, die du angegeben hast.
7. **Probier ein Handy ohne AR** oder einen Computer. **Bestanden:** Die Seite zeigt trotzdem das Modell oder ein Foto, den Namen und die Maße.

Klappt es nicht, ändere eine einzige Sache und druck neu, in dieser Reihenfolge: mehr Weiß, flachere Stelle, kürzere Adresse, größerer Code.

Kopier dieses Protokoll und füll pro Handy eine Zeile aus:

| Datum | SKU   | Papier und Oberfläche | Code / Gesamtbreite | Handy | Gelesen von 10 | Längste Lesezeit | Richtiges Stück, richtige Ausführung | Unterschrift |
| ----- | ----- | --------------------- | ------------------- | ----- | -------------- | ---------------- | ------------------------------------ | ------------ |
|       | T-014 |                       | 20 / 25,5 mm        |       |                |                  |                                      |              |
|       | T-014 |                       | 20 / 25,5 mm        |       |                |                  |                                      |              |

Schick der Druckerei dann die Datei mit dieser Notiz. Ersetz 25,5 durch die Gesamtbreite deines eigenen Codes:

> QR-Code als Vektordatei. Druckgröße 25,5 × 25,5 mm inklusive weißem Rand. Schwarz auf Weiß, matt. Bitte nicht skalieren, nicht umfärben, nicht in den weißen Rand schneiden und nichts darüberlegen. Bitte vor dem Druck der Auflage einen Probedruck auf dem endgültigen Papier schicken.

## Was geht schief, und wie behebst du es?

| Was du siehst                                | Wahrscheinliche Ursache                                                     | Lösung                                                                          |
| -------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Die Kamera reagiert nicht auf den Code       | Ein Foto, ein Rahmen oder die Schnittkante ragt ins Weiß                    | Auf jeder Seite vier Quadrate freihalten                                        |
| Am Bildschirm klappt es, auf Papier nicht    | Eine vergrößerte PNG-Datei, oder die Quadrate sind zu klein für den Drucker | Die Vektordatei nehmen und jedem Quadrat vier Druckpunkte geben                 |
| In der Hand klappt es, im Schaufenster nicht | Für einen kürzeren Abstand gemacht, oder eine Spiegelung                    | Größer drucken, neigen und bei Tag und bei Nacht testen                         |
| Nur im Ladenlicht klappt es nicht            | Glänzendes Laminat oder Folie                                               | Mattes Papier oder ein mattes weißes Feld                                       |
| Von vorn klappt es, von der Seite nicht      | Das Etikett läuft um eine Wölbung                                           | Eine flache Karte zum Anhängen                                                  |
| Du siehst eine Fehlerseite oder ein Login    | Die Seite ist privat, umbenannt oder gelöscht                               | Die Seite öffentlich machen oder die kurze Adresse auf eine andere Seite leiten |

## Wie sorgst du dafür, dass gedruckte Codes weiter funktionieren?

Führ eine Liste aller Adressen, die du gedruckt hast, und öffne jede einmal im Monat. Ein Anhänger kann zwei Versionen deiner Website überleben.

| SKU   | Gedruckte Adresse             | Öffnet heute                 | Gedruckt auf               | Zuletzt geprüft |
| ----- | ----------------------------- | ---------------------------- | -------------------------- | --------------- |
| T-014 | `https://example.com/p/T-014` | Seite Beistelltisch Eiche    | Anhänger, Frühjahrskatalog |                 |
| T-015 | `https://example.com/p/T-015` | Seite Beistelltisch Nussbaum | Anhänger                   |                 |

- **Prüf mit einem Handy, das nicht angemeldet ist,** und vergleich Stück und Ausführung auf der Seite mit der SKU.
- **Ersetzt du eine Seite,** ändere zuerst die Weiterleitung und lösch erst danach die alte Seite.
- **Nimmst du ein Stück aus dem Sortiment,** leite seine Adresse zum ähnlichsten weiter, das du hast, und sag das auf der Seite. Gib eine alte SKU nie einem neuen Produkt.
- **Verlängere die Domain.** Läuft sie ab, fallen alle gedruckten Codes auf einmal aus.

## FAQ

### Brauchen Kunden eine App, um einen AR-QR-Code zu scannen?

Nein, auf den meisten Handys nicht. Die normale Kamera liest den Code: Apple erklärt es für [iPhone und iPad](https://support.apple.com/de-de/102680). Die AR-Ansicht öffnet sich danach auf dem iPhone in Quick Look und auf Android-Handys, die die AR-Dienste von Google unterstützen, in Scene Viewer.

### Funktioniert ein QR-Code auf iPhone und Android?

Ja, wenn der Code eine Webseite öffnet und keine Datei. Die Seite erkennt das Handy und öffnet den passenden Viewer, mit einer USDZ-Datei für das iPhone und einer GLB für Android. Ein direkter Link zu einer dieser Dateien funktioniert nur auf einem der beiden Systeme, heb ihn dir also für eigene Tests auf.

### Brauche ich einen speziellen AR-QR-Code-Generator?

Nein. Der Code enthält nur eine Webadresse, also taugt jeder QR-Generator, auch der in Chrome oder Edge. Kostenpflichtige AR-Dienste verkaufen etwas anderes: Sie hosten das Modell und die AR-Seite, und manche zählen die Scans. Hast du schon eine Seite mit AR-Button, brauchst du nur noch den Code selbst.

### Kann ich ändern, wohin ein gedruckter QR-Code führt?

Nur wenn die Adresse darin dir gehört. Das Muster der Quadrate steht fest, sobald es auf Papier ist, aber deine kurze Adresse kannst du jederzeit auf eine andere Seite leiten. Hast du eine lange Adresse auf einer fremden Website gedruckt, brauchst du einen neuen Code.
