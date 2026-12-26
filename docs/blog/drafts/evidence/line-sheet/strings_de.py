"""German words of the template, the sample page and the spreadsheet picture (du, 19% MwSt.).

Same keys, list order and {placeholders} as strings_en.py. `status`, `assembly` and `order_types` are
dropdown values: no commas or double quotes in them.
"""
STR = {
  'price_format': '#,##0.00\\ [$€]', 'decimal': ',', 'price': '{n} €', 'date_format': 'dd.mm.yyyy',
  'tabs': ['Line Sheet', 'Konditionen', 'Bestellformular'],
  # tab 1
  'title': 'Line Sheet für Händler',
  'sheet_note': 'Spalten mit * sind Pflicht. Eine Zeile pro Stück und Ausführung oder pro Stoffpreisgruppe. Kommt ein Stück in mehreren Packstücken, ergänz eine Zeile pro Packstück mit derselben SKU.',
  'example_note': 'Zeilen mit BEISPIEL sind erfunden. Lösch sie, bevor du die Datei verschickst.',
  'groups': ['Produkt', 'Maße aufgebaut', 'Packmaß je Packstück', 'Bestellung', 'Preis, EUR', '3D und AR', 'Für den Export', 'Sonstiges'],
  'columns': ['Status', 'Foto', 'SKU', 'Produktname', 'Kollektion', 'Material und Ausführung',
    'Breite (cm)', 'Tiefe (cm)', 'Höhe (cm)', 'Gewicht netto (kg)', 'Aufbau', 'Colli je Stück',
    'Packmaß Breite (cm)', 'Packmaß Tiefe (cm)', 'Packmaß Höhe (cm)', 'Gewicht brutto (kg)', 'Volumen verpackt (m³)',
    'VPE (Stück)', 'MOQ (Stück)', 'Lieferzeit', 'Händler-EK, netto ohne Fracht', 'UVP, inkl. MwSt.',
    '3D- und AR-Seite', 'Ursprungsland (für Export)', 'HS-Code (für Export)', 'GTIN', 'Hinweise'],
  'status': ['aktiv', 'Restbestand', 'ausgelaufen'], 'example': 'BEISPIEL',
  'assembly': ['aufgebaut', 'zerlegt'],
  'list_error': 'Wähl einen Wert aus der Liste.', 'number_error': 'Gib eine Zahl ein, ohne Einheit.',
  'collection': 'Beispielkollektion',
  'carton_n': '{name}, Packstück {n} von {total}',
  'lead': '{days} Arbeitstage ab Anzahlung', 'origin': 'Spanien',
  'products': {  # name, finish, note
    'EX-ST45-OAK': ['Beistelltisch Beispiel 45', 'Eiche massiv, matt geölt, Ausführung O1', 'Für innen'],
    'EX-DT150-OAK': ['Esstisch Beispiel 150', 'Räuchereiche furniert, mattlackiert, Ausführung O2', 'Für innen. Aufbau zu zweit'],
    'EX-VS40-WHT': ['Tonvase Beispiel 40', 'Gebrannter Ton, weiß gekalkt, Ausführung C1', 'Nicht wasserdicht'],
    'EX-SC76-GRY': ['Drehsessel Beispiel 76', 'Polyestergewebe, grau, Stoff F3', 'Drehfuß. Mit weicher Bürste absaugen'],
  },
  # tab 2
  'terms_title': 'Konditionen', 'terms_note': 'Die Texte in der mittleren Spalte sind erfunden. Ersetz sie durch deine. Regeln zu Zahlung, Steuern und Kennzeichnung unterscheiden sich je nach Land: Prüf sie für jeden Markt.',
  'terms_head': ['Punkt', 'Deine Konditionen', 'Was du festlegst'],
  'terms': [  # label, example, help. None = a date or an amount set in build.py
    ['Preise gültig ab', None, 'Erster Tag, an dem diese Preise gelten'],
    ['Preise gültig bis', None, 'Letzter Tag, an dem diese Preise gelten'],
    ['Währung, MwSt. und Fracht', 'EUR, Preise ohne MwSt. und Fracht', 'Eine Währung pro Datei. Schreib dazu, was im Preis nicht enthalten ist'],
    ['Mindestbestellwert Erstbestellung', None, 'Betrag der ersten Bestellung, ohne MwSt. und Fracht. Das Bestellformular liest diese Zelle'],
    ['Mindestbestellwert Nachbestellung', None, 'Betrag späterer Bestellungen, ohne MwSt. und Fracht. Das Bestellformular liest diese Zelle'],
    ['Zahlung', '50 % Anzahlung, Rest vor Versand', 'Anzahlung, Fälligkeit und Zahlungsart'],
    ['Preisbasis', 'FCA Studio Beispiel, Valencia, Incoterms 2020', 'Klausel, benannter Ort und Ausgabe, auf denen deine Preise beruhen'],
    ['Fracht', 'Preis frei Haus (DAP) je Bestellung auf Anfrage', 'Wer zahlt und wie der Händler einen Preis frei Haus bekommt'],
    ['Lieferzeit beginnt', 'Mit Eingang der Anzahlung', 'Das Ereignis, ab dem die Frist läuft'],
    ['Transportschäden', 'Sichtbare Schäden vor der Unterschrift auf dem Lieferschein vermerken; verdeckte Schäden binnen 5 Arbeitstagen melden, mit Fotos', 'Frist und Nachweis, für sichtbare und für verdeckte Schäden'],
    ['Rücknahme', 'Fehlerhafte oder falsche Ware', 'Was du zurücknimmst'],
    ['Angaben zum Hersteller', 'Studio Beispiel, Postanschrift, E-Mail', 'Name, Postanschrift und E-Mail-Adresse'],
    ['So wird bestellt', 'Mit dem Bestellformular antworten', 'Nur ein Kanal'],
    ['Kontakt', 'Name, E-Mail, Telefon', 'Die Person, die antwortet'],
  ],
  # tab 3
  'form_title': 'Bestellformular', 'form_note': 'Wähl eine SKU und trag dann Ausführungs- oder Stoffcode und Menge ein. Graue Zellen füllen sich selbst. Zeilen mit BEISPIEL sind erfunden: Leere dort SKU, Code und Menge.',
  'buyer': ['Firma', 'Kontaktperson', 'E-Mail und Telefon', 'USt-IdNr.', 'Lieferadresse'],
  'meta': ['Bestelldatum', 'Deine Bestellnummer', 'Bestellart', 'Preise gültig bis'],
  'order_types': ['Erstbestellung', 'Nachbestellung'],
  'form_columns': ['Position', 'SKU', 'Produkt', 'Material und Ausführung', 'Ausführungs- oder Stoffcode', 'Menge', 'MOQ', 'Händler-EK, netto ohne Fracht', 'Summe, netto ohne Fracht', 'Prüfung', 'Colli', 'Gewicht brutto (kg)', 'Volumen (m³)'],
  'not_found': 'SKU nicht gefunden', 'checks': ['OK', 'Unter MOQ', 'Keine volle VPE', 'Ausgelaufen'],
  'totals': 'Bestellsumme, netto ohne Fracht', 'minimum': 'Geltender Mindestbestellwert', 'missing': 'Fehlt noch', 'result': 'Ergebnis',
  'results': ['Minimum erreicht', 'Unter dem Minimum'],
  # sample page
  'page': {
    'maker': 'Studio Beispiel', 'doc': 'Line Sheet für Händler', 'mark': 'Beispieldaten',
    'mark_long': 'Beispieldaten: Weder die Firma noch die Produkte noch die Preise sind echt.',
    'assembled': 'Aufgebaut', 'packed': 'Verpackt', 'moq': 'Mindestbestellmenge', 'lead': 'Lieferzeit',
    'dims': 'Maße: Breite × Tiefe × Höhe.',
    'carton': ['1 Packstück', '{n} Packstücke'], 'units': '{n} Stück',
    'wholesale': 'Händler-EK, netto', 'retail': 'UVP, inkl. MwSt.',
    'qr': 'Scannen und in 3D ansehen',
    'valid': 'Preise gültig vom 1. Februar bis 31. Juli 2027', 'currency': 'Preise in Euro (EUR)', 'opening': 'Erstbestellung ab {price}',
    'basis': 'Preise ohne MwSt. und Fracht, FCA Valencia', 'contact': 'Bestellungen: Studio Beispiel, orders@example.com',
    'number': 'Seite 1 von 1',
  },
 }
