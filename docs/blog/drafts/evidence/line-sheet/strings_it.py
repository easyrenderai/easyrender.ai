"""Italian words of the template, the sample page and the spreadsheet picture. See strings_en.py for the rules.

The invented maker is in Cantù, so the origin and the FCA place are Italian. SKU codes, sizes, weights and
prices are in DATA (build.py) and are the same in every language.
"""
STR = {
  'price_format': '#,##0.00 [$€-410]', 'decimal': ',', 'price': '{n}\u00a0€', 'date_format': 'dd/mm/yyyy',
  'tabs': ['Line sheet', 'Condizioni di vendita', 'Modulo d’ordine'],
  # tab 1
  'title': 'Line sheet per rivenditori',
  'sheet_note': 'Le colonne con * sono obbligatorie. Una riga per ogni pezzo e finitura, o per ogni fascia di prezzo del tessuto. Se un pezzo viaggia in più colli, aggiungi una riga per collo con lo stesso SKU.',
  'example_note': 'Le righe con la scritta ESEMPIO sono inventate. Eliminale prima di inviare il file.',
  'groups': ['Prodotto', 'Misure da montato', 'Misure d’imballo, per collo', 'Ordine', 'Prezzo in EUR', '3D e realtà aumentata', 'Per l’export', 'Altro'],
  'columns': ['Stato', 'Foto', 'SKU', 'Nome del prodotto', 'Collezione', 'Materiale e finitura',
    'Largh. (cm)', 'Prof. (cm)', 'Alt. (cm)', 'Peso netto (kg)', 'Montaggio', 'Colli per pezzo',
    'Largh. imballo (cm)', 'Prof. imballo (cm)', 'Alt. imballo (cm)', 'Peso lordo (kg)', 'Volume imballato (m³)',
    'Multiplo di vendita (pezzi)', 'Ordine minimo (pezzi)', 'Tempi di consegna', 'Prezzo all’ingrosso, IVA e trasporto esclusi', 'Prezzo al pubblico consigliato, IVA inclusa',
    'Pagina 3D e AR', 'Paese di origine (per l’export)', 'Codice HS (per l’export)', 'GTIN', 'Note'],
  'status': ['attivo', 'ultimi pezzi', 'fuori catalogo'], 'example': 'ESEMPIO',
  'assembly': ['montato', 'da montare'],
  'list_error': 'Scegli un valore dall’elenco.', 'number_error': 'Inserisci un numero, senza unità di misura.',
  'collection': 'Collezione Esempio',
  'carton_n': '{name}, collo {n} di {total}',
  'lead': '{days} giorni lavorativi dall’acconto', 'origin': 'Italia',
  'products': {  # name, finish, note
    'EX-ST45-OAK': ['Tavolino Esempio 45', 'Rovere massello, olio opaco, finitura O1', 'Per interni'],
    'EX-DT150-OAK': ['Tavolo da pranzo Esempio 150', 'Impiallacciato rovere fumé, vernice opaca, finitura O2', 'Per interni. Si monta in due'],
    'EX-VS40-WHT': ['Vaso Esempio 40', 'Terracotta imbiancata, finitura C1', 'Non è a tenuta d’acqua'],
    'EX-SC76-GRY': ['Poltroncina girevole Esempio 76', 'Tessuto in poliestere, grigio, codice F3', 'Base girevole. Aspirapolvere con spazzola morbida'],
  },
  # tab 2
  'terms_title': 'Condizioni di vendita', 'terms_note': 'Le condizioni nella colonna centrale sono inventate. Sostituiscile con le tue. Le regole su pagamenti, IVA ed etichette cambiano da un paese all’altro: verificale per ogni mercato.',
  'terms_head': ['Voce', 'Le tue condizioni', 'Che cosa decidere'],
  'terms': [  # label, example, help. None = a date or an amount set in build.py
    ['Prezzi validi dal', None, 'Primo giorno in cui valgono questi prezzi'],
    ['Prezzi validi fino al', None, 'Ultimo giorno in cui valgono questi prezzi'],
    ['Valuta, IVA e trasporto', 'EUR, prezzi IVA e trasporto esclusi', 'Una sola valuta per file. Scrivi che cosa resta fuori dal prezzo'],
    ['Minimo primo ordine', None, 'Importo del primo ordine, IVA e trasporto esclusi. Il modulo d’ordine legge questa cella'],
    ['Minimo riordino', None, 'Importo degli ordini successivi, IVA e trasporto esclusi. Il modulo d’ordine legge questa cella'],
    ['Pagamento', 'Acconto del 50%, saldo prima della spedizione', 'Acconto, scadenza e metodo'],
    ['Resa', 'FCA Studio Esempio, Cantù, Incoterms 2020', 'La regola, il luogo esatto e l’edizione su cui si basano i tuoi prezzi'],
    ['Trasporto', 'Prezzo reso a destinazione (DAP) su preventivo per ogni ordine', 'Chi paga, e come il negozio ottiene un prezzo con consegna'],
    ['Inizio dei tempi di consegna', 'Alla ricezione dell’acconto', 'Il fatto da cui parte il conteggio'],
    ['Danni', 'Danni visibili annotati sul DDT prima di firmare; danni non visibili entro 5 giorni lavorativi, con foto', 'Scadenza e prove, per i danni visibili e per quelli non visibili'],
    ['Resi', 'Articoli difettosi o sbagliati', 'Che cosa accetti indietro'],
    ['Dati del produttore', 'Studio Esempio, indirizzo postale, email', 'Nome, indirizzo postale ed elettronico'],
    ['Come ordinare', 'Rispondi con il modulo d’ordine', 'Un solo canale'],
    ['Contatto', 'Nome, email, telefono', 'La persona che risponde'],
  ],
  # tab 3
  'form_title': 'Modulo d’ordine', 'form_note': 'Scegli uno SKU, poi scrivi il codice della finitura o del tessuto e la quantità. Le celle grigie si compilano da sole. Le righe ESEMPIO sono inventate: svuota SKU, codice e quantità.',
  'buyer': ['Azienda', 'Referente', 'Email e telefono', 'Partita IVA', 'Indirizzo di consegna'],
  'meta': ['Data dell’ordine', 'Il tuo numero d’ordine', 'Tipo di ordine', 'Prezzi validi fino al'],
  'order_types': ['Primo ordine', 'Riordino'],
  'form_columns': ['Riga', 'SKU', 'Prodotto', 'Materiale e finitura', 'Codice finitura o tessuto', 'Quantità', 'Ordine minimo', 'Prezzo all’ingrosso, IVA e trasporto esclusi', 'Totale riga, IVA e trasporto esclusi', 'Controllo', 'Colli', 'Peso lordo (kg)', 'Volume (m³)'],
  'not_found': 'SKU non trovato', 'checks': ['OK', 'Sotto il minimo', 'Non è un multiplo', 'Fuori catalogo'],
  'totals': 'Totale ordine, IVA e trasporto esclusi', 'minimum': 'Minimo d’ordine da applicare', 'missing': 'Importo mancante', 'result': 'Esito',
  'results': ['Minimo raggiunto', 'Sotto il minimo'],
  # sample page
  'page': {
    'maker': 'Studio Esempio', 'doc': 'Line sheet per rivenditori', 'mark': 'Dati di esempio',
    'mark_long': 'Dati di esempio: l’azienda, i prodotti e i prezzi non esistono.',
    'assembled': 'Da montato', 'packed': 'Imballato', 'moq': 'Ordine minimo', 'lead': 'Tempi di consegna',
    'dims': 'Le misure sono larghezza × profondità × altezza.',
    'carton': ['1 collo', '{n} colli'], 'units': '{n} pezzi',
    'wholesale': 'Prezzo all’ingrosso, IVA esclusa', 'retail': 'Prezzo consigliato, IVA inclusa',
    'qr': 'Inquadra e guardalo in\u00a03D',
    'valid': 'Prezzi validi dal 1° febbraio al 31 luglio 2027', 'currency': 'Prezzi in euro (EUR)', 'opening': 'Minimo primo ordine {price}',
    'basis': 'Prezzi IVA e trasporto esclusi, FCA Cantù', 'contact': 'Ordini: Studio Esempio, ordini@example.com',
    'number': 'Pagina 1 di 1',
  },
 }
