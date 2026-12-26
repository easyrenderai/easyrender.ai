"""French (fr-FR) words of the template, the sample page and the spreadsheet picture.

Same keys and list order as strings_en.py. The notes use infinitives, not "tu": the shop sees them too when the
maker prints a tab. Hidden damage is 48 hours, inside the three days of article L133-3 of the French Code de commerce.
"""
STR = {
  'price_format': '#,##0.00 "€"', 'decimal': ',', 'price': '{n}\u00a0€', 'date_format': 'dd/mm/yyyy',
  'tabs': ['Line sheet', 'Conditions de commande', 'Bon de commande'],
  # tab 1
  'title': 'Line sheet revendeurs',
  'sheet_note': 'Les colonnes marquées * sont obligatoires. Une ligne par pièce et par finition, ou par groupe de prix de tissu. Si une unité part en plusieurs colis, ajouter une ligne par colis avec le même SKU.',
  'example_note': 'Les lignes marquées EXEMPLE sont inventées. Les supprimer avant d’envoyer ce fichier.',
  'groups': ['Produit', 'Dimensions du produit monté', 'Dimensions par colis', 'Commande', 'Prix, EUR', '3D et RA', 'Pour l’export', 'Autres'],
  'columns': ['Statut', 'Photo', 'SKU', 'Nom du produit', 'Collection', 'Matière et finition',
    'Largeur (cm)', 'Prof. (cm)', 'Hauteur (cm)', 'Poids net (kg)', 'Montage', 'Colis par unité',
    'Largeur du colis (cm)', 'Prof. du colis (cm)', 'Hauteur du colis (cm)', 'Poids brut (kg)', 'Volume du colis (m³)',
    'Vendu par (unités)', 'Minimum (unités)', 'Délai', 'Prix de gros HT, hors transport', 'Prix de vente conseillé TTC',
    'Page 3D et RA', 'Pays d’origine (pour l’export)', 'Code SH (pour l’export)', 'GTIN', 'Remarques'],
  'status': ['actif', 'dernières pièces', 'arrêté'], 'example': 'EXEMPLE',
  'assembly': ['monté', 'en kit'],
  'list_error': 'Choisir une valeur de la liste.', 'number_error': 'Saisir un nombre, sans l’unité.',
  'collection': 'Collection exemple',
  'carton_n': '{name}, colis {n} sur {total}',
  'lead': '{days} jours ouvrés après l’acompte', 'origin': 'Espagne',
  'products': {  # name, finish, note
    'EX-ST45-OAK': ['Table d’appoint exemple 45', 'Chêne massif, huile mate, finition O1', 'Usage intérieur'],
    'EX-DT150-OAK': ['Table à manger exemple 150', 'Placage chêne fumé, laque mate, finition O2', 'Usage intérieur. Montage à deux personnes'],
    'EX-VS40-WHT': ['Vase en terre cuite exemple 40', 'Terre cuite blanchie, finition C1', 'Non étanche'],
    'EX-SC76-GRY': ['Fauteuil pivotant exemple 76', 'Polyester tissé gris, tissu F3', 'Base pivotante. Aspirer avec une brosse douce'],
  },
  # tab 2
  'terms_title': 'Conditions de commande', 'terms_note': 'Les conditions de la colonne du milieu sont inventées\u00a0: à remplacer par les conditions réelles. Les règles de paiement, de TVA et d’étiquetage changent selon le pays\u00a0: à vérifier pour chaque marché.',
  'terms_head': ['Point', 'Conditions appliquées', 'Ce qu’il faut décider'],
  'terms': [  # label, example, help. None = a date or an amount set in build.py
    ['Prix valables à partir du', None, 'Premier jour d’application de ces prix'],
    ['Prix valables jusqu’au', None, 'Dernier jour d’application de ces prix'],
    ['Devise, TVA et transport', 'EUR, prix HT, hors transport', 'Une seule devise par fichier. Dire ce que le prix ne comprend pas'],
    ['Minimum de 1re commande', None, 'Montant HT de la première commande, hors transport. Le bon de commande lit cette cellule'],
    ['Minimum de réassort', None, 'Montant HT des commandes suivantes, hors transport. Le bon de commande lit cette cellule'],
    ['Paiement', '50\u00a0% d’acompte, solde avant expédition', 'Acompte, échéance et moyen de paiement'],
    ['Base de prix', 'FCA Studio Exemple, Valence (Espagne), Incoterms 2020', 'La règle, le lieu exact et l’édition sur lesquels reposent les prix'],
    ['Transport', 'Prix rendu (DAP) chiffré à chaque commande', 'Qui paie, et comment le revendeur obtient un prix rendu'],
    ['Départ du délai', 'À réception de l’acompte', 'L’événement qui fait démarrer le délai'],
    ['Avaries', 'Avaries visibles notées sur le bon de livraison avant signature\u00a0; avaries cachées signalées sous 48 heures, avec photos', 'Délai et preuves, pour les avaries visibles et pour les avaries cachées'],
    ['Retours', 'Articles défectueux ou erreur de livraison', 'Ce qui est repris'],
    ['Coordonnées du fabricant', 'Studio Exemple, adresse postale, e-mail', 'Nom, adresse postale et adresse électronique'],
    ['Comment commander', 'Renvoyer le bon de commande rempli', 'Un seul canal'],
    ['Contact', 'Nom, e-mail, téléphone', 'La personne qui répond'],
  ],
  # tab 3
  'form_title': 'Bon de commande', 'form_note': 'Choisir un SKU, puis saisir le code de finition ou de tissu et la quantité. Les cellules grises se remplissent seules. Les lignes marquées EXEMPLE sont inventées\u00a0: vider leur SKU, leur code et leur quantité.',
  'buyer': ['Société', 'Nom du contact', 'E-mail et téléphone', 'Numéro de TVA', 'Adresse de livraison'],
  'meta': ['Date de commande', 'Numéro de commande du client', 'Type de commande', 'Prix valables jusqu’au'],
  'order_types': ['Première commande', 'Réassort'],
  'form_columns': ['Ligne', 'SKU', 'Produit', 'Matière et finition', 'Code finition ou tissu', 'Quantité', 'Minimum', 'Prix de gros HT, hors transport', 'Total de la ligne HT, hors transport', 'Contrôle', 'Colis', 'Poids brut (kg)', 'Volume (m³)'],
  'not_found': 'SKU introuvable', 'checks': ['OK', 'Sous le minimum', 'Multiple non respecté', 'Arrêté'],
  'totals': 'Total de la commande HT, hors transport', 'minimum': 'Minimum de commande applicable', 'missing': 'Reste à ajouter', 'result': 'Résultat',
  'results': ['Minimum atteint', 'Sous le minimum'],
  # sample page
  'page': {
    'maker': 'Studio Exemple', 'doc': 'Line sheet revendeurs', 'mark': 'Données d’exemple',
    'mark_long': 'Données d’exemple\u00a0: ni l’entreprise, ni les produits, ni les prix ne sont réels.',
    'assembled': 'Monté', 'packed': 'Emballé', 'moq': 'Minimum', 'lead': 'Délai',
    'dims': 'Dimensions\u00a0: largeur × profondeur × hauteur.',
    'carton': ['1 colis', '{n} colis'], 'units': '{n} unités',
    'wholesale': 'Prix de gros HT', 'retail': 'Prix de vente conseillé TTC',
    'qr': 'Scanner pour voir en 3D',
    'valid': 'Prix valables du 1er février au 31 juillet 2027', 'currency': 'Prix en euros (EUR)', 'opening': '1re commande\u00a0: {price} minimum',
    'basis': 'Prix HT, hors transport, FCA Valence (Espagne)', 'contact': 'Commandes\u00a0: commandes@example.com',
    'number': 'Page 1 sur 1',
  },
 }
