---

group: "n8n-product-pages-images-3d"
topic: automation
title: "Fichas de produto com n8n: texto, imagens e 3D"
description: "Cria rascunhos de fichas de produto com n8n, dados de catálogo verificados, imagens e um modelo 3D. Aprova cada despesa e a publicação em separado."
date: 2026-11-18
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "fichas de produto com n8n"
cta: "Carrega uma fotografia do produto e vê a pré-visualização gratuita antes de criares o modelo 3D."
---

Para criar uma ficha de produto com n8n, prepara o texto a partir de dados confirmados do catálogo e trata das imagens e do modelo 3D num ramo separado. Junta os resultados pela referência do artigo e pela versão dos dados e guarda um rascunho na loja. Aprova separadamente as vistas pagas, a criação do modelo 3D e a publicação.

![Ilustração de um candeeiro de mesa com abajur cor de pêssego e base em terracota, a metade esquerda a cores e a direita em argila cinzenta mate sob uma malha de arame branca, sobre fundo escuro](/blog/illustrations/n8n-product-pages-images-3d/hero.webp "Ilustração, não um resultado da Easy Render: um candeeiro de mesa desenhado metade a cores, metade como modelo de argila com a respetiva malha.")

> **Começa por um único artigo.** Confirma que o texto, as imagens e o modelo correspondem à mesma variante antes de enviar o rascunho para aprovação.

![O texto e os ficheiros juntam-se num rascunho por referência e versão dos dados](/blog/figures/n8n-product-pages-images-3d/workflow-pt.webp "Esquema de preparação da ficha no n8n.")

## Que dados deves enviar para o n8n?

Usa como exemplo um candeeiro de mesa em cerâmica. Envia o mesmo registo do catálogo para os dois ramos do fluxo. Quando faltar um dado obrigatório, encaminha-o para verificação e deixa-o de fora da descrição.

| Campo                            | Exemplo                                                  | Para que serve                                            |
| -------------------------------- | -------------------------------------------------------- | --------------------------------------------------------- |
| `sku`                            | `LAMP-CERAMIC-01`                                        | Identifica a variante nos dois ramos                      |
| `source_version`                 | `photo-v2`                                               | Distingue uma atualização dos dados de uma nova tentativa |
| `name`, `material`, `dimensions` | Candeeiro, cerâmica confirmada, medidas da ficha técnica | Fornece os dados a usar no texto                          |
| `image_url`, `locale`            | Fotografia de referência, `pt-PT`                        | Indica a imagem de partida e o idioma                     |

O [modelo de fluxo do n8n para Shopify](https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/) mostra como obter um texto a partir de uma imagem. Para redigir a ficha, inclui os dados confirmados pelo fornecedor e indica os campos que o modelo deve devolver.

> Redige um rascunho no idioma pedido, usando apenas os dados verificados. Devolve `title`, `description`, `bullets`, `alt_text` e `missing_facts`. Indica em `missing_facts` os dados em falta. Não publiques nada.

Confirma que a resposta inclui os cinco campos e que `bullets` e `missing_facts` são listas de texto. Mantém a referência e a versão do registo de origem. Se o n8n não conseguir interpretar a resposta ou faltarem dados obrigatórios, encaminha o rascunho para revisão.

## Que ficheiros deves verificar?

Este vaso da galeria da Easy Render mostra a fotografia de origem, a folha de vistas e o modelo exportado. O modelo interativo está em GLB, a variante binária do [formato glTF da Khronos](https://www.khronos.org/gltf/). Abre o modelo à parte e compara a silhueta e o acabamento com a fotografia.

![Fotografia de origem do vaso, vistas geradas e imagem do modelo 3D](/blog/figures/n8n-product-pages-images-3d/photo-angles-model.jpg "Exemplo da Easy Render. As vistas geradas estão ao centro e a imagem do modelo à direita.")

| Ficheiro                 | Exemplo                                              |
| ------------------------ | ---------------------------------------------------- |
| Fotografia de referência | [Abrir a fotografia](/showcase/vase.jpg)             |
| Vistas a rever           | [Abrir a folha de vistas](/showcase/vase-angles.jpg) |
| Modelo interativo        | [Descarregar o GLB](/showcase/vase.glb)              |

No n8n 2.48.5, alterámos a ordem de chegada dos ficheiros de três artigos de teste. O fluxo associou dois GLB públicos aprovados aos artigos certos e verificou o cabeçalho binário e o tamanho indicado. O cadeirão ficou por rever porque o modelo pertencia a uma versão anterior.

| Referência      | Versão                  | Resultado                            |
| --------------- | ----------------------- | ------------------------------------ |
| `VASE-DEMO-01`  | `v2`                    | Rascunho com um GLB de 400 792 bytes |
| `TABLE-DEMO-01` | `v3`                    | Rascunho com um GLB de 326 872 bytes |
| `CHAIR-DEMO-01` | Dados `v3`, modelo `v2` | A aguardar revisão                   |

Este teste verifica como os ramos se juntam e como os ficheiros são validados antes de gastar qualquer crédito. Podes [importar o fluxo de exemplo](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-workflow.json) na tua instância e comparar a tua execução com o [resultado registado do teste](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-result.json).

## Como gerar e descarregar as imagens e o modelo?

Usa o nó [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) incluído no n8n. Nas credenciais, configura o cabeçalho `Authorization` com o valor `Bearer YOUR_API_KEY` e substitui aí o valor de exemplo. Mantém a chave fora dos fluxos exportados para partilha.

1. Verifica o saldo e o custo atual do conjunto de vistas através de `GET https://easyrender.ai/api/credits`. Pede aprovação para a despesa. Para fazeres uma primeira verificação gratuita com uma fotografia, usa `POST /api/renders`.
2. Depois de aprovares o custo, envia `POST /api/product-views` com `image_url`, `name` e, se precisares, `prompt`. Guarda o campo `id` devolvido no teu registo como `view_set_id`.
3. Consulta o estado em `GET /api/product-views/{id}` até receberes `ready`. Para se o estado for `failed` e respeita os limites de pedidos. Descarrega as vistas aceites em `GET /api/product-views/{id}/views/{view}`, com o identificador de cada vista.
4. Quando o estado for `ready` e as vistas tiverem sido aprovadas, envia `POST /api/product-views/{id}/render` e guarda o campo `renderId`. O pedido cria ou reutiliza um rascunho do modelo.
5. Usa `renderId` como `{id}` em `GET /api/renders/{id}`. Pede aprovação para o número de créditos ainda a cobrar, dado por `max(0, renderCredits - credits)`. Envia o inteiro aprovado em `maxCredits` para `POST /api/renders/{id}/render`.
6. Quando `status` for `ready` e `hasModel` for `true`, descarrega o ficheiro com um pedido autenticado a `GET /api/renders/{id}/model?download=1`.

Consulta o [esquema da API](https://easyrender.ai/api/openapi.json) para ver os campos e estados. O pedido de criação do conjunto de vistas não tem o campo `maxCredits`. Confirma a autorização da despesa no fluxo e usa uma chave dedicada com limite de créditos.

## Como enviar o rascunho para a loja?

Junta o texto e os ficheiros através de `sku` e `source_version`. Guarda no mesmo registo os identificadores do conjunto de vistas, do modelo e dos ficheiros na loja. Se um pedido pago ficar sem resposta, verifica se a tarefa foi criada antes de o repetires.

O [guia de ficheiros multimédia do Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) descreve o carregamento, o processamento e a associação ao artigo. Descarrega o GLB privado com a chave da Easy Render e usa as credenciais da loja para o carregares. Confirma que o ficheiro foi processado antes de verificar a ficha no tema. O [guia de modelos 3D para lojas online](/pt/guias/modelos-3d-para-ecommerce) explica o que verificar.

| Situação                                             | Ação                                                   |
| ---------------------------------------------------- | ------------------------------------------------------ |
| O texto e o modelo correspondem a versões diferentes | Suspende o envio e corrige a associação                |
| Faltam dados do fornecedor                           | Pede os dados e guarda os ficheiros já aprovados       |
| As vistas foram rejeitadas                           | Conserva o texto e revê apenas as imagens              |
| O ficheiro ainda está a ser processado               | Consulta o estado através do identificador do ficheiro |
| A variante, o texto e os ficheiros estão certos      | Envia o rascunho para aprovação da publicação          |

Para escolheres a fotografia inicial, consulta o [guia para criar um modelo 3D a partir de fotografias](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias). O [guia de criação de modelos 3D](/pt/guias/como-criar-um-modelo-3d) explica o processo completo. No primeiro artigo, mede o tempo de revisão, o número de correções e os créditos gastos antes de processar vários artigos automaticamente.

## FAQ

### É possível criar uma ficha de produto a partir de uma fotografia?

O n8n consegue ligar os serviços que preparam o texto, as imagens e o modelo e guardar um rascunho na loja. Junta à fotografia os dados confirmados do catálogo. As medidas, os materiais e as certificações devem vir do fornecedor ou de outra fonte verificada antes da publicação.

### As imagens e o modelo 3D são gratuitos?

A pré-visualização a partir de uma fotografia é gratuita. Os preços atualizados em créditos estão na [página de preços da Easy Render](/pt/precos). Criar um conjunto de vistas consome créditos e a geração do modelo 3D tem um custo separado. Verifica o custo antes de aprovares cada operação e conta também com eventuais despesas do serviço de redação e do alojamento do n8n.

### Preciso de um nó Easy Render próprio no n8n?

O nó HTTP Request incluído no n8n é suficiente para este fluxo. Configura as credenciais da Easy Render e usa-as para iniciar o pedido, consultar o estado e descarregar o ficheiro. Guarda os identificadores das tarefas para retomar a verificação se o fluxo atingir o tempo limite.

### O fluxo publica as fichas automaticamente?

O fluxo guarda um rascunho para rever no tema da loja. Se quiseres automatizar a publicação, acrescenta uma etapa independente que só corra após aprovação. Antes de publicares, verifica a variante, o texto, a ordem das imagens e se o modelo abre no visualizador da ficha.
