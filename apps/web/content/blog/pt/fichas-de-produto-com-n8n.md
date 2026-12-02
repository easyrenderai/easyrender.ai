---

group: "n8n-product-pages-images-3d"
topic: automation
title: "Fichas de produto com n8n: texto, imagens e 3D"
description: "Cria rascunhos de fichas de produto com n8n, dados de catálogo verificados, imagens e um modelo 3D. Aprova cada despesa e a publicação em separado."
date: 2026-11-18
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "fichas de produto com n8n"
cta: "Carrega uma fotografia do produto e vê a pré-visualização gratuita antes de criares o modelo 3D."
---

Para criar fichas de produto com n8n, liga um registo de produto verificado a dois fluxos separados, um para o texto e outro para as imagens, e junta os resultados pela referência do artigo. Gera as imagens, revê-as, cria o modelo 3D aprovado e guarda um rascunho na loja. Mantém a aprovação da despesa e a publicação como passos explícitos, com registo do que foi aceite.

![Ilustração de um candeeiro de mesa com abajur cor de pêssego e base em terracota, a metade esquerda a cores e a direita em argila cinzenta mate sob uma malha de arame branca, sobre fundo escuro](/blog/illustrations/n8n-product-pages-images-3d/hero.webp "Ilustração, não um resultado do Easy Render: um candeeiro de mesa desenhado metade a cores, metade como modelo de argila com a respetiva malha.")

> **Uma ficha terminada precisa de mais do que uma descrição.** Mantém juntos os dados do produto, os ficheiros de imagem, o modelo 3D e o estado de publicação. Uma geração bem-sucedida é só um passo para uma ficha aprovada.

![Dois ramos produzem o texto e as imagens e voltam a juntar-se pela referência e pela versão dos dados](/blog/figures/n8n-product-pages-images-3d/workflow-pt.webp "Esquema de arquitetura original, não uma captura de ecrã nem uma execução concluída.")

## O que deve entregar este fluxo?

Para um candeeiro de secretária em cerâmica, o resultado é um pacote para rever: um texto correto, uma seleção de vistas, um ficheiro GLB e o identificador de um rascunho na loja. O GLB é um contentor binário para um modelo 3D, descrito na [documentação glTF da Khronos](https://www.khronos.org/gltf/). Um vídeo do produto a rodar é outra entrega.

| Entrega                | Fonte de referência                     | Verificação de aceitação                           |
| ---------------------- | --------------------------------------- | -------------------------------------------------- |
| Título e descrição     | Dados do fornecedor e regras editoriais | Sem materiais, medidas ou certificações inventados |
| Imagens do produto     | Conjunto de vistas aceite               | O mesmo produto, acabamento e variante em todas    |
| Ficheiro 3D interativo | Geração aprovada                        | O ficheiro abre, roda e corresponde à peça aceite  |
| Rascunho da ficha      | Associação entre referência e produto   | Produto e variante certos, ainda por publicar      |
| Registo do processo    | Identificadores e aprovações guardados  | Outra execução consegue retomar o trabalho         |

O [modelo de fluxo do n8n de imagem para Shopify](https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/) mostra a parte do texto. Acrescentar o 3D exige um estado de tarefa, uma revisão e uma entrega de ficheiros próprios. Usa esse modelo como ponto de partida para ligar o ramo do texto à tua loja.

## Como deve ser o pacote da ficha?

Começa por um objeto conhecido, para confirmares o tipo de ficheiro que cada etapa deve entregar. Este vaso da galeria do Easy Render tem os três: a imagem original, uma folha de vistas gerada e o modelo exportado. Usa estes ficheiros como referência ao configurar o fluxo.

![Folha de vistas gerada e uma vista do mesmo modelo de vaso](/blog/figures/n8n-product-pages-images-3d/angles-and-model.jpg "Ficheiros de exemplo do Easy Render já existentes. À esquerda as vistas geradas, à direita uma imagem fixa do modelo.")

| Campo a rever            | Exemplo                                                     |
| ------------------------ | ----------------------------------------------------------- |
| Identificador de exemplo | `VASE-DEMO-01`                                              |
| Imagem de referência     | [Abrir a fotografia original](/showcase/vase.jpg)           |
| Vistas para rever        | [Abrir a folha de vistas gerada](/showcase/vase-angles.jpg) |
| Modelo para a galeria    | [Abrir o GLB de exemplo](/showcase/vase.glb)                |
| Estado da ficha          | Rascunho de exemplo                                         |

**Confirma que os três ficheiros estão associados à mesma referência.** Abre o modelo à parte e mantém a fotografia original à mão para comparar a forma e o acabamento. O exemplo usa ficheiros existentes para mostrar o que a pessoa que revê deve receber.

## O que passou numa execução local do n8n?

No n8n 2.48.5, baralhámos de propósito a ordem dos ficheiros de três referências de exemplo. O fluxo juntou os registos pela referência e pela versão dos dados, descarregou os dois GLB públicos aprovados e verificou o cabeçalho binário e o tamanho declarado de cada um. Reteve a terceira referência para revisão, porque o seu modelo vinha de uma versão dos dados anterior.

| Referência      | Versão dos dados        | Resultado                            |
| --------------- | ----------------------- | ------------------------------------ |
| `VASE-DEMO-01`  | `v2`                    | Rascunho com um GLB de 400 792 bytes |
| `TABLE-DEMO-01` | `v3`                    | Rascunho com um GLB de 326 872 bytes |
| `CHAIR-DEMO-01` | Dados `v3`, modelo `v2` | Retido para revisão                  |

Esta execução verifica como os ramos se juntam e como os ficheiros são validados antes de gastar qualquer crédito. [Importa o fluxo de exemplo](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-workflow.json) na tua instância e compara a tua execução com o [resultado registado](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-result.json).

## Que informação tem de vir do teu catálogo?

Cria um registo de entrada com `sku`, `source_version`, `name`, `material`, `dimensions`, `image_url` e `locale`. Deixa vazios os dados desconhecidos e acrescenta campos de aprovação separados para as imagens, a despesa com o 3D e a publicação. Um único campo `approved` fica demasiado vago quando há várias ações possíveis.

| Campo                | Valor de exemplo                    | Porque importa                                      |
| -------------------- | ----------------------------------- | --------------------------------------------------- |
| `sku`                | `LAMP-CERAMIC-01`                   | Liga o texto, as imagens e o modelo                 |
| `source_version`     | `photo-v2`                          | Distingue uma fotografia nova de uma nova tentativa |
| `material`           | Cerâmica confirmada pelo fornecedor | Evita que uma suposição visual passe a afirmação    |
| `dimensions`         | Ficha do fornecedor verificada      | Mantém as medidas independentes de um modelo gerado |
| `publication_status` | `draft`                             | Separa a criação dos ficheiros da publicação        |

Para o ramo do texto, pede ao modelo de linguagem que escolheste que devolva título, descrição, pontos-chave, texto alternativo e `missing_facts`. Diz-lhe que use apenas os campos fornecidos para as especificações. Encaminha para revisão qualquer dado obrigatório em falta, em vez de deixar o modelo preenchê-lo.

### O que devem conter o prompt e a resposta do texto?

Envia o registo validado para o nó de geração de texto que escolheste, com a instrução abaixo. Mantém a credencial da API dele separada da do serviço visual. Se a resposta não puder ser interpretada ou não tiver os campos pedidos, encaminha-a para um passo de edição antes de chegar à loja.

> Redige um rascunho de ficha de produto no idioma pedido usando apenas os dados fornecidos. Devolve title, description, bullets, alt_text e missing_facts. Não deduzas da fotografia o material, as medidas, a compatibilidade ou as certificações. Deixa de fora do texto as especificações em falta e lista-as em missing_facts. Não publiques nada.

| Campo de saída  | Tipo                     | Exemplo do registo do candeeiro                         |
| --------------- | ------------------------ | ------------------------------------------------------- |
| `title`         | Texto                    | Candeeiro de secretária em cerâmica                     |
| `description`   | Texto                    | Candeeiro em cerâmica para secretária ou mesa de apoio. |
| `bullets`       | Lista de textos          | Corpo em cerâmica, só se o fornecedor o confirmar       |
| `alt_text`      | Texto                    | Vista de frente do candeeiro de secretária em cerâmica  |
| `missing_facts` | Lista de nomes de campos | `dimensions`, `bulb_compatibility` se faltarem          |

Trata isto como um esquema a validar, não como a promessa de que o modelo o cumpre sempre. Neste exemplo, a compatibilidade das lâmpadas, desconhecida, fica fora do rascunho. Exige os cinco campos, listas nos dois campos de lista e a referência de origem inalterada antes de juntar o ramo do texto aos resultados visuais.

## Como geras imagens e 3D a partir do mesmo produto?

Usa o nó [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) incluído no n8n para as chamadas à API. Guarda a chave numa credencial com o cabeçalho `Authorization` e o valor `Bearer YOUR_API_KEY`. O valor de exemplo substitui-se dentro da credencial, nunca num fluxo exportado para partilha nem num registo de produto.

1. Lê `GET https://easyrender.ai/api/credits`. Antes da aprovação, mostra o custo atual do conjunto de vistas, o saldo da conta e o produto pedido. O conjunto de vistas é pago e é separado da pré-visualização gratuita.
2. Depois da aprovação, chama `POST /api/product-views` com um JSON que inclua `image_url`, `name` e, se precisares, `prompt`. Guarda logo o `id` devolvido como `view_set_id`.
3. Consulta `GET /api/product-views/{id}` com esse identificador guardado. Para começar, serve uma espera de 15 segundos e um prazo fixo. Respeita as respostas de limite de pedidos. Para em `failed` e revê cada vista antes de aceitar o conjunto.
4. Descarrega as imagens aceites em `GET /api/product-views/{id}/views/{view}`, com cada identificador de vista devolvido. Usa a mesma credencial da API e guarda as respostas como ficheiros.
5. Chama `POST /api/product-views/{id}/render` só quando o conjunto estiver pronto e aceite. Guarda o `renderId`. Esta chamada cria ou reutiliza um rascunho. Não inicia a geração 3D paga.
6. Lê esse render e aprova o valor em falta, calculado como `max(0, renderCredits - credits)`. Envia `POST /api/renders/{id}/render` com o inteiro aprovado em `maxCredits`.
7. Consulta até `status` ser `ready` e `hasModel` ser `true` e depois descarrega `GET /api/renders/{id}/model?download=1` como ficheiro.

Estes caminhos e campos estão no [esquema da API publicada](https://easyrender.ai/api/openapi.json). O pedido REST atual do conjunto de vistas não tem o campo `maxCredits` da geração 3D. Faz cumprir a autorização no fluxo e usa uma chave dedicada com limite de créditos.

Para um primeiro teste sem um conjunto de vistas pago, começa pela pré-visualização gratuita da API de imagem para 3D do Easy Render (página em inglês e espanhol). O fluxo chama `POST /api/renders`, para para a revisão e mantém a geração seguinte em separado. Escolhe este caminho quando só queres avaliar um produto antes de planear o pacote completo da ficha.

O guia [de imagem para 3D com n8n](/pt/guias/imagem-para-3d-n8n) monta este caminho nó a nó, com consultas limitadas e novas tentativas seguras. Se for uma pessoa a descrever a tarefa num chat, o servidor MCP do Easy Render oferece a mesma pré-visualização e a mesma geração como ferramentas para agentes.

## Como manténs alinhados o ramo do texto e o visual?

Leva a mesma `sku` e a mesma `source_version` pelos dois ramos. Guarda ao lado `view_set_id`, `render_id` e a revisão do texto. Junta por esses identificadores, não pela posição numa lista: um pedido de imagens mais lento não pode colar o modelo de um candeeiro à descrição do produto seguinte.

| Estado do texto            | Estado visual          | Ação seguinte                                  |
| -------------------------- | ---------------------- | ---------------------------------------------- |
| Pronto                     | Ainda em processamento | Guardar o texto e esperar pela tarefa em curso |
| Faltam dados do fornecedor | Pronto                 | Pedir os dados e guardar os ficheiros          |
| Aprovado                   | Aprovado               | Montar um rascunho na loja                     |
| Aprovado                   | Rejeitado              | Manter o texto e rever só a parte visual       |
| Versão anterior dos dados  | Versão atual           | Rever a diferença antes de juntar              |

Não apresentes as vistas geradas como fotografias adicionais do candeeiro verdadeiro. Mantém a fotografia original disponível para quem revê e escreve legendas adequadas a cada ficheiro. Para preparar a fotografia de partida, segue o guia para [criar um modelo 3D a partir de fotografias](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias).

## Como chegam os ficheiros à Shopify ou a outro CMS?

Descarrega o modelo privado através do n8n com autenticação e depois carrega o ficheiro pelo circuito de multimédia que a plataforma suporta. Mantém a credencial do Easy Render no pedido de descarga e usa a da loja para o carregamento.

O [guia de multimédia da Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) separa o carregamento, o processamento e a associação ao produto. Segue essa ordem na versão da API da tua loja. Guarda os identificadores de ficheiro e de produto devolvidos e confirma que o processamento terminou antes de marcar o pacote como entregue.

Começa por um produto em rascunho ou uma alteração por publicar. Verifica as imagens, o carregamento do modelo e a variante no tema real. O guia de [modelos 3D para ecommerce](/pt/guias/modelos-3d-para-ecommerce) explica como confirmar que o ficheiro processado funciona na loja.

## O que costuma falhar nesta automação?

| Sintoma                                     | Causa provável                                       | Solução                                                       |
| ------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------- |
| O texto inventa um material                 | A leitura da imagem tratada como dado do fornecedor  | Limitar as especificações aos campos verificados              |
| O conjunto de vistas começa duas vezes      | POST pago repetido depois de uma resposta perdida    | Guardar o resultado como incerto e conferir antes de reenviar |
| Modelo errado num produto                   | Ramos juntos pela posição na lista                   | Juntar pela referência e pela versão dos dados                |
| A Shopify não consegue obter o modelo       | Endpoint privado indicado como multimédia pública    | Descarregar com autenticação e depois carregar o ficheiro     |
| A geração nunca começa                      | Rascunho das vistas confundido com geração concluída | Aprovar e chamar a operação de geração separada               |
| A consulta para, mas a tarefa continua      | Prazo do fluxo confundido com falha da tarefa        | Guardar o ID e retomar a consulta mais tarde                  |
| Uma imagem antiga sobrevive a nova execução | Sem controlo de revisões da multimédia               | Guardar o ID de multimédia de destino e a versão dos dados    |

## Como sabes se vale a pena alargar o fluxo?

Passa um candeeiro por todos os ramos e compara o rascunho final com o registo de entrada. Regista o tempo de revisão, o número de correções manuais e os créditos líquidos gastos. Depois processa um pequeno grupo de produtos diferentes antes de deixar um agendamento alimentar o fluxo sem supervisão.

A nossa implementação separa o ID do conjunto de vistas, o ID do render e a disponibilidade do modelo final. Usa-os como três pontos de controlo e conta como resultado os pacotes de produto revistos e entregues.

Para um método de produção mais amplo, usa o [guia sobre como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d). Em catálogos maiores, guarda os IDs das tarefas e os valores aprovados por referência, para que uma nova tentativa retome um produto concreto sem repetir a despesa.

## FAQ

### O n8n consegue criar uma ficha de produto completa a partir de uma fotografia?

Consegue coordenar o trabalho, mas a fotografia não chega para verificar as especificações do produto. Fornece dados de catálogo fiáveis, escolhe os serviços de texto e de imagem, revê os resultados e cria um rascunho na loja. Mantém as medidas, os materiais e a aprovação da publicação separados do que um modelo de imagem deduz sobre o objeto.

### As imagens e o modelo 3D são gratuitos?

A pré-visualização gratuita e o conjunto de vistas pago são caminhos diferentes. Um conjunto de vistas de produto consome créditos, e a geração 3D seguinte tem o seu próprio valor em falta; os preços atualizados estão na [página de preços do Easy Render](/pt/precos). Lê o orçamento da conta antes de aprovares cada operação e conta também com os custos do modelo de linguagem e do alojamento do n8n.

### Preciso de um nó Easy Render nativo no n8n?

Não, não precisas de um nó Easy Render nativo no n8n. O nó HTTP Request usa as funções incluídas e o contrato REST publicado. Começa pelo nó incluído e depois avalia um nó Easy Render dedicado conforme as tuas operações exatas e a disponibilidade na tua instalação.

### O fluxo publica os produtos automaticamente?

Só se acrescentares e autorizares esse passo. Esta receita termina num rascunho revisto na loja e nos identificadores de multimédia guardados. Manter a publicação à parte deixa-te verificar juntos a variante, o texto e os ficheiros antes de mexer numa ficha publicada, e repetir a entrega sem voltar a gerar a parte visual.
