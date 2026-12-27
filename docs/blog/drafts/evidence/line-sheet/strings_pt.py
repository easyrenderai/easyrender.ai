"""Portuguese (Portugal) words of the template, the sample page and the spreadsheet picture.

Same keys, list order and {placeholders} as strings_en.py. `status`, `assembly` and `order_types` are
dropdown values: no commas or double quotes in them. "Volume" is a carton here, so the cubic metres are
called "cubicagem" and the two are never mixed up.
"""
STR = {
  'price_format': '#,##0.00 [$€]', 'decimal': ',', 'price': '{n}\u00a0€', 'date_format': 'dd/mm/yyyy',
  'tabs': ['Catálogo por grosso', 'Condições de venda', 'Nota de encomenda'],
  # tab 1
  'title': 'Catálogo por grosso',
  'sheet_note': 'As colunas com * são obrigatórias. Uma linha por peça e acabamento, ou por grupo de preço de tecido. Se uma unidade seguir em vários volumes, junta uma linha por volume com o mesmo SKU.',
  'example_note': 'As linhas marcadas EXEMPLO são inventadas. Apaga-as antes de enviares este ficheiro.',
  'groups': ['Produto', 'Medidas da peça montada', 'Medidas da embalagem, por volume', 'Encomenda', 'Preço, EUR', '3D e RA', 'Para exportação', 'Outros'],
  'columns': ['Estado', 'Fotografia', 'SKU', 'Nome do produto', 'Coleção', 'Material e acabamento',
    'Largura (cm)', 'Prof. (cm)', 'Altura (cm)', 'Peso líquido (kg)', 'Montagem', 'Volumes por unidade',
    'Largura embalada (cm)', 'Prof. embalada (cm)', 'Altura embalada (cm)', 'Peso bruto (kg)', 'Cubicagem (m³)',
    'Múltiplo de venda (un.)', 'Qtd. mínima (un.)', 'Prazo de entrega', 'Preço por grosso, sem IVA nem portes', 'PVP recomendado, com IVA',
    'Página 3D e RA', 'País de origem (exportação)', 'Código pautal (exportação)', 'GTIN', 'Notas'],
  'status': ['ativo', 'últimas peças', 'descontinuado'], 'example': 'EXEMPLO',
  'assembly': ['montado', 'desmontado'],
  'list_error': 'Escolhe um valor da lista.', 'number_error': 'Escreve um número, sem a unidade.',
  'collection': 'Coleção Exemplo',
  'carton_n': '{name}, volume {n} de {total}',
  'lead': '{days} dias úteis após o sinal', 'origin': 'Espanha',
  'products': {  # name, finish, note
    'EX-ST45-OAK': ['Mesa de apoio Exemplo 45', 'Carvalho maciço, óleo mate, acabamento O1', 'Uso interior'],
    'EX-DT150-OAK': ['Mesa de jantar Exemplo 150', 'Folha de carvalho fumado, verniz mate, acabamento O2', 'Uso interior. Montagem por duas pessoas'],
    'EX-VS40-WHT': ['Jarra de barro Exemplo 40', 'Barro cozido, caiado, acabamento C1', 'Não é estanque'],
    'EX-SC76-GRY': ['Poltrona giratória Exemplo 76', 'Estofo em poliéster cinzento, tecido F3', 'Base giratória. Aspirar com escova macia'],
  },
  # tab 2
  'terms_title': 'Condições de venda', 'terms_note': 'As condições da coluna do meio são inventadas. Troca-as pelas tuas. As regras de pagamento, impostos e rotulagem mudam de país para país: confirma-as em cada mercado.',
  'terms_head': ['Condição', 'As tuas condições', 'O que decidir'],
  'terms': [  # label, example, help. None = a date or an amount set in build.py
    ['Preços válidos desde', None, 'Primeiro dia em que estes preços se aplicam'],
    ['Preços válidos até', None, 'Último dia em que estes preços se aplicam'],
    ['Moeda, IVA e portes', 'EUR, preços sem IVA nem portes', 'Uma só moeda por ficheiro. Diz o que o preço não inclui'],
    ['Mínimo, 1.ª encomenda', None, 'Valor da primeira encomenda, sem IVA nem portes. A nota de encomenda lê esta célula'],
    ['Mínimo de reposição', None, 'Valor das encomendas seguintes, sem IVA nem portes. A nota de encomenda lê esta célula'],
    ['Pagamento', '50% de sinal, restante antes da expedição', 'Sinal, data de vencimento e meio de pagamento'],
    ['Base do preço', 'FCA Estúdio Exemplo, Valência, Incoterms 2020', 'A regra, o local exato e a edição em que assentam os teus preços'],
    ['Portes', 'Preço com entrega (DAP) orçamentado por encomenda', 'Quem paga, e como pede a loja um preço com entrega'],
    ['Início do prazo', 'Ao receber o sinal', 'O facto que dá início à contagem'],
    ['Danos', 'Danos visíveis anotados na guia de transporte antes de assinar; danos ocultos em 5 dias úteis, com fotografias', 'Prazo e prova, para danos visíveis e ocultos'],
    ['Devoluções', 'Artigos com defeito ou enviados por engano', 'O que aceitas de volta'],
    ['Dados do fabricante', 'Estúdio Exemplo, morada, e-mail', 'Nome, endereço postal e endereço eletrónico'],
    ['Como encomendar', 'Responder com a nota de encomenda', 'Um só canal'],
    ['Contacto', 'Nome, e-mail, telefone', 'A pessoa que responde'],
  ],
  # tab 3
  'form_title': 'Nota de encomenda', 'form_note': 'Escolhe um SKU e escreve o código de acabamento ou tecido e as unidades. As células cinzentas preenchem-se sozinhas. As linhas marcadas EXEMPLO são inventadas: limpa o SKU, o código e as unidades.',
  'buyer': ['Empresa', 'Pessoa de contacto', 'E-mail e telefone', 'NIF / número de IVA', 'Morada de entrega'],
  'meta': ['Data da encomenda', 'O teu número de encomenda', 'Tipo de encomenda', 'Preços válidos até'],
  'order_types': ['Primeira encomenda', 'Reposição'],
  'form_columns': ['Linha', 'SKU', 'Produto', 'Material e acabamento', 'Código de acabamento ou tecido', 'Unidades', 'Qtd. mínima', 'Preço por grosso, sem IVA nem portes', 'Total da linha, sem IVA nem portes', 'Verificação', 'Volumes', 'Peso bruto (kg)', 'Cubicagem (m³)'],
  'not_found': 'SKU não encontrado', 'checks': ['OK', 'Abaixo da qtd. mínima', 'Fora do múltiplo', 'Descontinuado'],
  'totals': 'Total da encomenda, sem IVA nem portes', 'minimum': 'Mínimo de encomenda aplicável', 'missing': 'Falta para o mínimo', 'result': 'Resultado',
  'results': ['Mínimo atingido', 'Abaixo do mínimo'],
  # sample page
  'page': {
    'maker': 'Estúdio Exemplo', 'doc': 'Catálogo por grosso', 'mark': 'Dados de exemplo',
    'mark_long': 'Dados de exemplo: nem a empresa, nem os produtos, nem os preços são reais.',
    'assembled': 'Montada', 'packed': 'Embalada', 'moq': 'Quantidade mínima', 'lead': 'Prazo de entrega',
    'dims': 'Medidas em largura × profundidade × altura.',
    'carton': ['1 volume', '{n} volumes'], 'units': '{n} unidades',
    'wholesale': 'Preço por grosso, sem IVA', 'retail': 'PVP recomendado, com IVA',
    'qr': 'Lê o código e vê em 3D',
    'valid': 'Preços válidos de 01/02/2027 a 31/07/2027', 'currency': 'Preços em euros', 'opening': 'Mínimo da 1.ª encomenda: {price}',
    'basis': 'Sem IVA nem portes, FCA Valência', 'contact': 'Estúdio Exemplo, encomendas@example.com',
    'number': 'Página 1 de 1',
  },
 }
