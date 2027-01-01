---

group: "augmented-reality-furniture"
topic: stores
title: "Augmented Reality für Möbel: Was du vorher testest"
description: "Teste ein Möbelmodell in AR auf iPhone und Android, bevor Kunden es sehen: QR-Link, Ausrichtung, Stand auf dem Boden und der Weg zurück zur Produktseite."
date: 2026-12-01
updated: 2026-12-01
author: Jorge Rodríguez
authorType: person
keyword: "augmented reality möbel"
cta: "Fang mit einem scharfen Foto von einem Tisch oder Sessel an, prüf die kostenlose Vorschau der Blickwinkel und teste das fertige Modell auf zwei Smartphones, bevor es deine Kunden tun."
---

Mit Augmented Reality stellen Kunden ein 3D-Modell eines Stuhls oder Tischs über die Handykamera auf ihren eigenen Boden. Bevor du das anbietest, teste ein Produkt von Anfang bis Ende: QR-Code oder Button, den AR-Viewer auf iPhone und Android, wie das Möbel auf dem Boden steht und den Weg zurück zur Produktseite.

![Illustration eines Sessels, die linke Hälfte massiv grau, die rechte Hälfte aus mattgrauem Ton mit feinem weißem Drahtgitter, vor dunklem Hintergrund](/blog/illustrations/augmented-reality-furniture/hero.webp "Illustration, kein Ergebnis von Easy Render: ein Sessel, zur Hälfte als volle Form, zur Hälfte als Ton- und Drahtgittermodell gezeichnet.")

> **Fang dort an, wo deine Kunden anfangen.** Öffne die Produktseite als Gast, auf dem Gerät, das ein Käufer nutzen würde, und folge demselben Button oder QR-Code, den er sehen wird.

## Was zeigt AR für Möbel deinen Kunden?

Sie zeigt das Möbel im eigenen Raum: seine Form, seine Oberfläche und wie es neben dem Sofa wirkt, das schon dasteht. Das Smartphone erkennt den Boden, stellt das Modell darauf, und man kann darum herumgehen oder es mit dem Finger verschieben.

Bei Easy Render zeigt AR das Möbel in echter Größe, sobald du im Tab „Größe“ der Render-Seite seine Breite, Tiefe oder Höhe in cm einträgst. Ohne diese Maße öffnet sich das Modell in einer beliebigen Größe, und Kunden passen es mit zwei Fingern an.

Du weißt noch nicht, ob diese Art von AR zu deinem Shop passt? [Augmented Reality im Einzelhandel](/de/ratgeber/augmented-reality-einzelhandel) vergleicht sie mit den anderen Arten und nennt zu jedem Beispiel die Quelle.

## Welcher AR-Weg öffnet sich auf welchem Gerät?

Jede Plattform hat ihren eigenen Viewer, und jeder will seine eigene Datei. Apples [AR Quick Look](https://developer.apple.com/quick-look-gallery/) öffnet USDZ-Dateien aus Safari auf iPhone und iPad. Googles [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=de) öffnet GLB- oder glTF-Dateien auf Android-Smartphones mit ARCore, also den Google Play-Diensten für AR.

| Weg je Gerät                         | Datei         | Was du zuerst prüfst                                                  |
| ------------------------------------ | ------------- | --------------------------------------------------------------------- |
| iPhone oder iPad, Safari, Quick Look | USDZ          | Die Datei öffnet sich, behält ihre Oberfläche und steht richtig herum |
| Android mit ARCore, Scene Viewer     | GLB oder glTF | Das Modell lädt über einen öffentlichen Link, ohne Login dazwischen   |
| Chrome unter Android mit WebXR       | GLB           | Die Sitzung startet in der Seite und schließt sich zu ihr zurück      |
| Computer oder Smartphone ohne AR     | Keine         | Fotos, schriftliche Maße und die Kaufbedienung bleiben erreichbar     |

Die meisten Shops rufen diese Viewer nicht von Hand auf. Die Open-Source-Komponente [model-viewer](https://modelviewer.dev/examples/augmentedreality/) zeigt eine GLB in der Seite und gibt sie mit `ar-modes="webxr scene-viewer quick-look"` an den Weg weiter, den das Gerät unterstützt. Auf dem iPhone braucht sie eine USDZ: entweder eine eigene Datei in `ios-src` oder eine, die model-viewer beim Tippen auf den Button aus der GLB erzeugt.

Teste also genau den Aufbau, den du ausrollst. Eine eigene USDZ kann nach einer Änderung von der GLB abweichen, und eine umgewandelte hängt vom Konverter ab. [Was ist eine USDZ-Datei?](/de/ratgeber/usdz-datei) erklärt die Apple-Seite, und [Was ist eine GLB-Datei?](/de/ratgeber/glb-datei) die Datei, die Android und das Web lesen.

## Schritt 1: Die Produktseite am Computer testen

Öffne die Modellseite am Computer und prüf, ob Modell im Browser, Produktname und QR-Code zum Angebot passen. Hat das Produkt Varianten, wechsle im Shop Farbe oder Oberfläche und sieh noch einmal hin. Ein QR-Code, der immer die Standardvariante Eiche öffnet, obwohl Nussbaum gewählt war, ist der häufigste Ausrutscher.

![Desktop-Browser mit dem Modell eines Holztischs und einem QR-Code daneben](/blog/figures/augmented-reality-furniture/desktop-de.webp "Eine öffentliche Modellseite von Easy Render im Desktop-Browser. Der Tisch dreht sich in 3D, und der QR-Code öffnet dieselbe Seite auf dem Smartphone.")

Scan dann den QR-Code mit der Handykamera und lies die Adresse, bevor du sie öffnest. Sie sollte Produkt und Variante enthalten und ohne Login aufgehen, denn weder Quick Look noch Scene Viewer laden eine Datei, die hinter einem Login liegt.

Derselbe Link funktioniert auch auf Papier, wenn du an Händler verkaufst. Wie groß der Code gedruckt wird und wie viel weißen Rand er braucht, steht in [QR-Codes im Line Sheet für Händler](/de/ratgeber/line-sheet-grosshandel). Für Anhänger, Karton oder Schaufenster erklärt [AR-QR-Codes drucken](/de/ratgeber/qr-code-augmented-reality) Größe, Papier und den Probedruck.

## Schritt 2: Die Seite auf dem Smartphone öffnen

Auf dem Smartphone zeigt die Seite zuerst das Modell im Browser und darunter einen Button, der die Kamera öffnet. So funktionieren die öffentlichen Modellseiten von Easy Render: Unter dem Modell steht der Button „In deinem Zuhause ansehen“, und dieselbe Seite antwortet auf den QR-Code vom Computer.

![Derselbe Holztisch in einem Browser in Smartphone-Größe, darunter der Button In deinem Zuhause ansehen](/blog/figures/augmented-reality-furniture/phone-de.webp "Die öffentliche Modellseite von Easy Render in einem Browser in Smartphone-Größe, bevor sich der AR-Viewer des Geräts öffnet.")

Prüf, ob der Button auf einem Smartphone mit AR erscheint und auf einem ohne AR verborgen bleibt oder den Fotos Platz macht. Tipp ihn dann auf einem iPhone in Safari und auf einem Android-Smartphone in Chrome an, denn das sind die beiden Wege, die die meisten Kunden nehmen.

## Schritt 3: Das Möbel prüfen, sobald die Kamera offen ist

Such dir einen freien Boden bei gutem Licht und notier für jedes Gerät, was du testest. Das sind die Prüfungen in der Reihenfolge, in der sie dir begegnen:

1. Richte das Smartphone auf den Boden und warte, bis der Viewer ihn erkennt. Ein dunkler Raum oder ein einfarbig glänzender Boden kann verhindern, dass er überhaupt eine Fläche findet.
2. Stell das Möbel ab und vergleich seine Vorderseite mit dem Produktfoto. Es sollte dir zugewandt sein und nicht die Seite oder den Rücken zeigen.
3. Sieh dir die Füße von unten an. Alle sollten den Boden berühren, ohne Spalt und ohne darin zu versinken.
4. Geh darum herum und achte auf Schräglagen, eine fehlende Rückwand oder eine Oberfläche, die sich im Raumlicht verändert.
5. Schließ den Viewer und prüf, ob du auf derselben Produktseite landest, mit derselben Variante ausgewählt.

Schreib für jeden Durchlauf Smartphone, Browser, Variante und Beobachtung auf. Eine kurze Bildschirmaufnahme eines Fehlers erspart später eine Runde Rätselraten.

## Was geht schief, und woran liegt es?

Die meisten AR-Fehler kommen aus der Datei, nicht vom Smartphone. Die [glTF-Spezifikation](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) legt die Regeln fest, denen jede GLB folgt: +Y ist oben, die Vorderseite zeigt nach +Z, und eine Einheit ist ein Meter.

| Was du siehst                              | Häufige Ursache                                                      | Was du korrigierst                                                                                                          |
| ------------------------------------------ | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Das Möbel steht zuerst seitlich            | Die Vorderseite zeigte beim Export nicht nach +Z                     | In Blender drehen, die Rotation anwenden und neu exportieren                                                                |
| Die Füße schweben über dem Boden           | Der tiefste Punkt des Modells liegt über seinem Ursprung             | Das Modell so verschieben, dass die Basis auf Höhe null steht                                                               |
| Das Möbel wirkt winzig oder riesig         | Keine echten Maße eingetragen oder falsche Einheiten beim Export     | Bei Easy Render Breite, Tiefe oder Höhe im Tab „Größe“ eintragen, sonst den Maßstab in Blender anwenden und neu exportieren |
| Die Oberfläche unterscheidet sich je Gerät | USDZ und GLB stammen aus verschiedenen Versionen des Modells         | Die USDZ aus der aktuellen GLB erzeugen und beide neu testen                                                                |
| Die falsche Farbe öffnet sich              | QR-Code oder Button zeigen auf die Standardvariante                  | Jeder Variante ihr eigenes Modell und ihren eigenen Link zuordnen                                                           |
| Die Kamera findet den Boden nie            | Wenig Licht, ein glänzender einfarbiger Boden oder ein Gerät ohne AR | Bei Tageslicht auf strukturiertem Boden testen, Fotos als Ausweichweg behalten                                              |

Um eine Datei vor dem Ausrollen zu lesen, öffne die GLB in einem 3D-Viewer, etwa in Blender oder im Browser. Dort siehst du, in welche Richtung sie zeigt und ob ihre Basis flach aufliegt.

## Wie finden Kunden zurück zur Produktseite?

Auf dem Rückweg verliert AR für Möbel die meisten Leute. Beide Viewer der Geräte öffnen sich außerhalb der Seite, also muss man zurück zum richtigen Produkt mit der richtigen Variante finden, um zu kaufen.

Wie diese Seite Ausführung, Maße und Lieferung zeigt, damit die Rückkehr zum Kauf führt, erklärt [Produktseite für Möbel](/de/ratgeber/produktseite-moebel).

Quick Look und Scene Viewer bieten dafür je eine Hilfe. Quick Look kann ein Banner mit deinem eigenen Aufruf zeigen, etwa „In den Warenkorb“, festgelegt im Link zur USDZ. Scene Viewer nimmt einen `title` für das Modell und einen `link`, der einen Button zurück zu einer Seite deiner Wahl ergänzt.

Was deine Plattform auch unterstützt: Teste, ob Kunden den Viewer schließen, das Möbel in den Warenkorb legen und bezahlen können, ohne das Modell neu zu laden. Braucht das aus der Kameraansicht mehr als einen Tipp, behebe es, bevor du AR beim nächsten Produkt einbaust.

## Was AR Kunden nicht sagen kann

AR zeigt ein Modell, nicht das Möbel selbst. Das Licht im Raum verändert, wie eine Oberfläche wirkt, ein Handydisplay verschiebt Farben, und das Modell ist nur so treu wie die Datei dahinter.

Bevor du ein Modell veröffentlichst, dreh es und vergleiche Rückseite und Unterseite mit dem echten Möbel. Wie jede Methode zu einem Modell kommt, steht in [3D-Modell erstellen](/de/ratgeber/3d-modell-erstellen).

Bei Easy Render ist die Vorschau der Blickwinkel mit einem kostenlosen Konto gratis, ohne Kreditkarte. Ein fertiges Modell kostet {{renderCredits}} Credits, wie die [Easy-Render-Preise](/de/preise) zeigen, und du lädst es als GLB und USDZ herunter, AR inklusive, dazu OBJ, FBX und BLEND als zusätzliche Exporte.

Lass Originalfotos, schriftliche Maße und die Materialliste für alle Käufer auf der Seite. AR ergänzt sie. Ersetzen kann sie sie nicht.

## FAQ

### Brauche ich die Originalfotos und Maße noch?

Ja. AR zeigt, wie ein Möbel in einem Raum wirken könnte, aber Fotos und die gemessene Breite, Tiefe und Höhe sind das, was Käufer vor der Bestellung prüfen. Verknüpf sie mit der gewählten Variante, mit einer Einheit an jedem Wert, und lass sie sichtbar für alle, deren Smartphone AR gar nicht öffnen kann.

### Kann ich AR für Möbel im Desktop-Browser testen?

Teilweise. Am Computer siehst du, ob das Modell im Browser lädt, ob der Produktname stimmt und ob der QR-Code die richtige Seite öffnet. Das Möbel auf einen Boden zu stellen, geht nur mit einem echten Smartphone, also wiederhol die Kamera-Prüfungen auf einem iPhone mit Safari und einem Android-Smartphone mit Chrome.

### Welche Datei braucht welches Smartphone für AR?

Ein iPhone oder iPad braucht eine USDZ, die AR Quick Look aus Safari öffnet. Ein Android-Smartphone mit ARCore braucht eine GLB oder glTF, die Scene Viewer oder WebXR in Chrome öffnet. Führ eine Master-GLB, erzeug die USDZ daraus und teste beide nach jeder Änderung, damit die Dateien nie unterschiedliche Oberflächen zeigen.

### Was sehen Kunden, deren Smartphone kein AR kann?

Dieselbe Produktseite, ohne dass etwas fehlt. Lass Originalfotos, Maße und Produktoptionen sichtbar und zeig den 3D-Viewer im Browser, wenn das Gerät ihn laden kann. Prüf dann, ob Kunden trotzdem eine Variante wählen und in den Warenkorb legen können, ohne je die Kameraansicht zu öffnen.
