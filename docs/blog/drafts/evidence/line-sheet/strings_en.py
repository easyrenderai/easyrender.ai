"""English words of the template, the sample page and the spreadsheet picture.

To add a language, copy this file to strings_<lang>.py (es, de, fr, it, pt), translate the values and keep
the keys, the order of the lists and the {placeholders}. Touch no other file. `status`, `assembly` and
`order_types` are dropdown values: no commas or double quotes in them. SKU codes, sizes, weights and prices
are in DATA (build.py) and are the same in every language.
"""
STR = {
  'price_format': '[$€]#,##0.00', 'decimal': '.', 'price': '€{n}', 'date_format': 'd mmm yyyy',
  'tabs': ['Line sheet', 'Order terms', 'Order form'],
  # tab 1
  'title': 'Wholesale line sheet',
  'sheet_note': 'Columns marked * are required. One row per piece and finish, or per fabric price group. If a unit ships in several cartons, add one line per carton with the same SKU.',
  'example_note': 'Rows marked EXAMPLE are invented. Delete them before you send this file.',
  'groups': ['Product', 'Assembled size', 'Packed size, per carton', 'Order', 'Price, EUR', '3D and AR', 'For export', 'Other'],
  'columns': ['Status', 'Photo', 'SKU', 'Product name', 'Collection', 'Material and finish',
    'Width (cm)', 'Depth (cm)', 'Height (cm)', 'Net weight (kg)', 'Assembly', 'Cartons per unit',
    'Packed width (cm)', 'Packed depth (cm)', 'Packed height (cm)', 'Gross weight (kg)', 'Packed volume (m³)',
    'Case pack (units)', 'MOQ (units)', 'Lead time', 'Wholesale price, ex VAT and freight', 'Recommended retail price, incl. VAT',
    '3D and AR page', 'Country of origin (for export)', 'HS code (for export)', 'GTIN', 'Notes'],
  'status': ['active', 'last units', 'discontinued'], 'example': 'EXAMPLE',
  'assembly': ['assembled', 'flat-packed'],
  'list_error': 'Pick a value from the list.', 'number_error': 'Enter a number, without the unit.',
  'collection': 'Example collection',
  'carton_n': '{name}, carton {n} of {total}',
  'lead': '{days} working days from deposit', 'origin': 'Spain',
  'products': {  # name, finish, note
    'EX-ST45-OAK': ['Example side table 45', 'Solid oak, matt oil, finish O1', 'Indoor use'],
    'EX-DT150-OAK': ['Example dining table 150', 'Oak veneer, smoked, matt lacquer, finish O2', 'Indoor use. Two people to assemble'],
    'EX-VS40-WHT': ['Example clay vase 40', 'Fired clay, whitewashed, finish C1', 'Not watertight'],
    'EX-SC76-GRY': ['Example swivel chair 76', 'Woven polyester, grey, fabric F3', 'Swivel base. Vacuum with a soft brush'],
  },
  # tab 2
  'terms_title': 'Order terms', 'terms_note': 'The terms in the middle column are invented. Replace them with yours. Payment, tax and labelling rules change by country: check them for each market.',
  'terms_head': ['Term', 'Your terms', 'What to decide'],
  'terms': [  # label, example, help. None = a date or an amount set in build.py
    ['Prices valid from', None, 'First day these prices apply'],
    ['Prices valid until', None, 'Last day these prices apply'],
    ['Currency, VAT and freight', 'EUR, prices exclude VAT and freight', 'One currency per file. Say what the price leaves out'],
    ['Opening order minimum', None, 'Amount of the first order, before VAT and freight. The order form reads this cell'],
    ['Reorder minimum', None, 'Amount of later orders, before VAT and freight. The order form reads this cell'],
    ['Payment', '50% deposit, balance before dispatch', 'Deposit, due date and method'],
    ['Price basis', 'FCA Example Studio, Valencia, Incoterms 2020', 'The rule, the named place and the edition your prices are based on'],
    ['Freight', 'Delivered (DAP) price quoted per order', 'Who pays, and how the shop gets a delivered price'],
    ['Lead time starts', 'On receipt of deposit', 'The event that starts the count'],
    ['Damage', 'Visible damage noted on the delivery note before signing; hidden damage within 5 working days, with photos', 'Deadline and proof, for visible and for hidden damage'],
    ['Returns', 'Faulty or wrong items', 'What you accept back'],
    ['Manufacturer details', 'Example Studio, postal address, email', 'Name, postal address and electronic address'],
    ['How to order', 'Reply with the order form', 'One channel only'],
    ['Contact', 'Name, email, phone', 'The person who answers'],
  ],
  # tab 3
  'form_title': 'Order form', 'form_note': 'Pick a SKU, then type the finish or fabric code and the quantity. Grey cells fill themselves. Lines marked EXAMPLE are invented: clear their SKU, code and quantity.',
  'buyer': ['Company', 'Contact name', 'Email and phone', 'VAT number', 'Delivery address'],
  'meta': ['Order date', 'Your order number', 'Order type', 'Prices valid until'],
  'order_types': ['First order', 'Reorder'],
  'form_columns': ['Line', 'SKU', 'Product', 'Material and finish', 'Finish or fabric code', 'Quantity', 'MOQ', 'Wholesale price, ex VAT and freight', 'Line total, ex VAT and freight', 'Check', 'Cartons', 'Gross weight (kg)', 'Volume (m³)'],
  'not_found': 'SKU not found', 'checks': ['OK', 'Below MOQ', 'Not a full case pack', 'Discontinued'],
  'totals': 'Order total, ex VAT and freight', 'minimum': 'Order minimum that applies', 'missing': 'Still to add', 'result': 'Result',
  'results': ['Minimum met', 'Below the minimum'],
  # sample page
  'page': {
    'maker': 'Example Studio', 'doc': 'Wholesale line sheet', 'mark': 'Example data',
    'mark_long': 'Example data: neither the company, the products nor the prices are real.',
    'assembled': 'Assembled', 'packed': 'Packed', 'moq': 'Minimum order', 'lead': 'Lead time',
    'dims': 'Sizes are width × depth × height.',
    'carton': ['1 carton', '{n} cartons'], 'units': '{n} units',
    'wholesale': 'Wholesale, ex VAT', 'retail': 'Recommended retail, incl. VAT',
    'qr': 'Scan to see it in 3D',
    'valid': 'Prices valid 1 February to 31 July 2027', 'currency': 'Prices in euros (EUR)', 'opening': 'Opening order minimum {price}',
    'basis': 'Prices exclude VAT and freight, FCA Valencia', 'contact': 'Orders: Example Studio, orders@example.com',
    'number': 'Page 1 of 1',
  },
 }
