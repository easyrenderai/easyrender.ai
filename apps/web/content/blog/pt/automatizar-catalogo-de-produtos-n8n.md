---

group: "n8n-batch-3d-catalog"
topic: automation
title: "Automatizar um catálogo 3D no n8n sem duplicados"
description: "Transforma as linhas do catálogo em modelos 3D revistos com o n8n. Controla versões por SKU, retoma trabalhos, limita o gasto e não pagues duas vezes."
date: 2026-12-09
updated: 2026-12-09
author: Jorge Rodríguez
authorType: person
keyword: "automatizar catálogo de produtos n8n"
cta: "Valida uma fotografia do catálogo na pré-visualização grátis antes de autorizares os produtos que queres criar em 3D."
---

Para automatizar um catálogo 3D no n8n, dá a cada linha um estado gravado, em vez de gerar quando a célula do modelo está em branco. Guarda o SKU, a versão da fotografia, uma chave de idempotência, o ID do render e a revisão. Reserva uma linha de cada vez, retoma o gravado e limita os créditos por lote.

![Ilustração de três caixas de arrumação empilhadas, a metade esquerda de cada uma em verde-salva e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/n8n-batch-3d-catalog/hero.webp "Ilustração, não um resultado do Easy Render: três caixas empilhadas desenhadas metade a cores e metade como modelo de argila e malha, como linhas à espera numa fila.")

## Que caminho serve o teu catálogo: um ciclo no n8n ou a API de catálogo?

Os dois caminhos transformam produtos da loja em ficheiros GLB. Diferem no sítio onde se faz a revisão e em quem gere a fila. Escolhe primeiro o caminho, porque é ele que decide os campos que guardas e os âmbitos das chaves de API que crias.

| Caminho                        | Escolhe-o quando                                               | O que guardas                                        |
| ------------------------------ | -------------------------------------------------------------- | ---------------------------------------------------- |
| Ciclo no n8n, uma revisão cada | Alguém confere cada pré-visualização antes da criação paga     | Versão da fotografia, ID do render, limite aprovado  |
| API de catálogo, uma aprovação | O dono aprova uma lista de produtos e um total à partida       | Lista de itens, ID da loja, limite total de créditos |
| Só entrega                     | Os modelos já existem e só falta levá-los às fichas de produto | ID do render, ID do produto, ID do ficheiro na loja  |

O ciclo no n8n é o começo mais seguro para um fornecedor ou uma família de produtos nova. A API de catálogo serve uma gama em que já confias, como mesas de carvalho em acabamentos novos. Para um só produto, começa pelo [fluxo de imagem para 3D no n8n, passo a passo](/pt/guias/imagem-para-3d-n8n) e volta quando ele correr sem falhas.

## O que deve guardar cada linha do catálogo?

Mantém a identidade do produto separada do estado da automação. Uma nova fotografia da mesma jarra de cerâmica é uma nova versão da fonte, não um produto novo, e precisa da sua própria revisão. Estes campos vivem na tua tabela, não no pedido que envias à API.

| Campo             | O que guarda                           | Regra                                          |
| ----------------- | -------------------------------------- | ---------------------------------------------- |
| `sku`             | O produto                              | Nunca reutilizado para outro produto           |
| `source_version`  | A fotografia exata que queres modelar  | Muda quando muda o ficheiro da fotografia      |
| `image_url`       | JPEG, PNG ou WebP público em HTTPS     | No máximo 4 MiB, nunca um link privado         |
| `idempotency_key` | Identidade de criação desta versão     | Criada uma vez, por exemplo `VASE-01-photo-v3` |
| `render_id`       | O trabalho que o serviço criou         | Gravado antes de acontecer outra coisa         |
| `state`           | O estado na tua fila                   | claimed, previewing, in_review, building...    |
| `approved_by`     | Quem aprovou esta versão da fotografia | Vazio até uma pessoa decidir                   |
| `media_id`        | O ID do ficheiro que a loja devolveu   | Gravado antes de a linha contar como entregue  |

Guarda o estado do serviço numa coluna separada do teu `state`. Um render pode estar `preview_ready` no serviço enquanto a tua linha diz `rejected`, e as duas coisas são verdade.

Se também vendes a lojas, os mesmos SKU servem para [a folha de cálculo do teu catálogo por grosso](/pt/guias/catalogo-por-grosso), com medidas, preços e um link 3D por peça.

## Como impedes que duas execuções apanhem o mesmo produto?

Uma célula de uma folha de cálculo não é um bloqueio. Duas execuções agendadas podem ler "vazio" ao mesmo tempo e criar trabalho as duas. Guarda a fila numa [Data table](https://docs.n8n.io/data/data-tables/) do n8n ou na tua base de dados, onde uma atualização pode conferir o estado anterior no mesmo passo.

1. **Corre uma execução de cada vez.** Lança o fluxo com um Schedule e, no n8n alojado por ti, limita as execuções de produção com o [controlo de concorrência](https://docs.n8n.io/hosting/scaling/concurrency-control/) (`N8N_CONCURRENCY_PRODUCTION_LIMIT=1`). As execuções manuais de teste não contam para esse limite, por isso não carregues em Execute com o agendamento ligado.
2. **Reserva antes de chamar.** Muda a linha de `new` para `claimed` com o ID da execução e volta a lê-la. Se a leitura mostrar outro ID de execução, salta a linha.
3. **Processa uma linha por passagem.** Põe o [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/) antes das chamadas à API com um tamanho de lote de 1. Só o aumentes depois de uma semana de execuções sem nenhum duplicado e sem linhas presas.

O nó Data Table tem as operações **If Row Exists**, **Update** e **Upsert**, que cobrem a reserva. O n8n limita por defeito o conjunto das data tables de uma instância a 200 MiB, muito mais do que precisa uma fila de catálogo com campos de texto.

![Fluxo de uma linha do catálogo: reservar, retomar um render gravado ou criar uma pré-visualização, rever, criar o modelo e entregar, com os campos gravados na linha](diagram:catalog-row-states "Diagrama, não uma captura de ecrã: o percurso de uma linha e os campos gravados depois de cada passo, para que uma falha nunca recomece a linha do zero.")

## Passo a passo: como avança uma linha pela fila?

Usa o nó HTTP Request com uma credencial de cabeçalho que envia `Authorization: Bearer` e a tua chave de API. Cada passo escreve na linha antes de o seguinte começar.

1. **Primeiro, retoma.** Se `render_id` tiver valor, chama `GET /api/renders/{id}` e continua a partir do seu `status`. Um `media_id` vazio nunca é motivo para criar um render novo.
2. **Cria a pré-visualização.** Sem `render_id`, chama `POST /api/renders` com o JSON `{image_url, name}` e o cabeçalho `Idempotency-Key` com a chave gravada. Escreve logo na linha o `id` devolvido.
3. **Espera e lê.** Um nó Wait de 10 segundos e depois `GET /api/renders/{id}`, num ciclo com um número fixo de tentativas. Para em `preview_ready`, `ready` ou `failed`.
4. **Fica à espera da revisão.** Põe `state` em `in_review` e termina a execução. Um passo de revisão separado, como um formulário ou uma coluna da folha que uma pessoa preenche, escreve a decisão.
5. **Cria só o que foi aprovado.** Chama `POST /api/renders/{id}/render` com `{"maxCredits": N}`, em que N é o limite que a pessoa aprovou. Consulta o mesmo ID até `ready` com `hasModel: true`.
6. **Descarrega o GLB.** `GET /api/renders/{id}/model` com a mesma credencial e o formato de resposta em File. O link é privado e só funciona com a tua chave. Um GLB é a forma binária de ficheiro único do [formato glTF da Khronos](https://www.khronos.org/gltf/), por isso um só ficheiro leva a malha e as texturas.

Se a chamada de criação expirar, repete-a com a mesma chave e a mesma imagem. A API devolve o render que já criou para essa chave, ou HTTP 409 `idempotency_conflict` se a entrada mudou. Nunca cries uma chave nova só porque se perdeu uma resposta.

## O que aprova quem revê?

Quem revê aprova uma versão da fotografia, não o SKU para sempre. Olha para a fotografia de origem ao lado da pré-visualização, a folha de ângulos com as vistas previstas, e confere a forma, as proporções e os lados escondidos antes de se gastar um crédito.

Uma folha de ângulos real, e o que contar em cada célula, está em [como criar um modelo 3D a partir de uma fotografia](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias).

Guarda a decisão com a `source_version` a que se refere. Se a fotografia mudar depois da aprovação, a aprovação deixa de valer e a linha volta a `new`. Essa regra sozinha evita a maioria das criações erradas num lote de catálogo.

## Como manténs o lote dentro do orçamento?

Lê a cotação atual antes de cada passo pago. `GET /api/credits` devolve o teu saldo e os custos em vigor. Cada render devolve `renderCredits` e os `credits` já registados, e a diferença é o que ainda custa. Uma criação normal custa hoje {{renderCredits}} créditos; os [preços do Easy Render](/pt/precos) mostram os planos e as qualidades superiores.

Aprova um total para o lote e vai descontando dele na tua tabela. Uma linha em construção e uma linha cuja chamada de criação expirou sem resposta contam as duas como gastas até leres o estado final. Caso contrário, duas passagens podem ver o mesmo saldo disponível.

Para saberes que total aprovar, [quanto custa um modelo 3D de produto](/pt/guias/custo-modelo-3d-de-produto) conta o custo por modelo aprovado, com as tentativas rejeitadas e o tempo de revisão.

| Parcela de créditos | Conta-a a partir de                  | Liberta-a quando                            |
| ------------------- | ------------------------------------ | ------------------------------------------- |
| Total aprovado      | O dono aprova o lote                 | O dono altera o lote por escrito            |
| Reservado           | Uma linha reserva uma criação paga   | Esse render é lido como `ready` ou `failed` |
| Gasto               | O render mostra os créditos cobrados | Nunca, um reembolso é uma linha própria     |
| Desconhecido        | Uma chamada de criação não respondeu | Uma leitura desse ID de render esclarece-o  |

Dá à automação uma chave de API própria com limite de créditos. Esse limite é um teto vitalício do que a chave pode gastar: os reembolsos voltam à carteira, não à chave, por isso uma chave pode parar com saldo positivo.

As pré-visualizações também têm um limite diário, que cresce com o saldo de uma conta paga. Acima dele, a API responde 429 `preview_limit` até as pré-visualizações anteriores saírem das últimas 24 horas.

Perante um HTTP 429, espera os segundos de `Retry-After` da resposta. O [guia de limites de pedidos do n8n](https://docs.n8n.io/integrations/builtin/handle-rate-limits/) explica que o nó HTTP Request não respeita esse cabeçalho sozinho, e o Retry On Fail só permite até cinco tentativas, com um intervalo máximo de 5 segundos.

Usa antes o Loop Over Items com um nó Wait, e nunca deixes uma repetição refazer uma chamada paga.

## Quando é que a API de catálogo é a melhor ferramenta?

Quando o dono pode aprovar a lista e o total de uma só vez, a API de catálogo mantém a fila no servidor. Chama `GET /api/catalog/quote?items=N` para a contagem exata, mostra a cotação e envia uma vez para `POST /api/catalog`. A chave precisa dos âmbitos `write`, `spend` e `share`.

| Campo        | Valor                                                         |
| ------------ | ------------------------------------------------------------- |
| `platform`   | `shopify`, `woocommerce`, `prestashop` ou `other`             |
| `store`      | Um ID estável da loja de destino                              |
| `maxCredits` | O total que o dono aprovou para este envio                    |
| `items`      | Até 100 por pedido: `externalId`, `title`, `imageUrl`, `note` |

É o servidor que trata dos duplicados. Um produto cujo `externalId` já esteja na fila, em construção ou pronto nessa loja é ignorado, e só os itens novos, falhados ou em `needs_info` voltam à fila. Se a cotação atual passar de `maxCredits`, a chamada falha com 409 `quote_changed` e nada entra na fila.

Consulta `GET /api/catalog?platform=...&store=...` a partir de um Schedule. Cada leitura faz a fila avançar, reserva os produtos antes de os começar e guarda créditos para os rascunhos que ainda esperam criação.

Para e atua perante `needs_credits` e `needs_info`, e mantém `platform` e `store` iguais em todas as chamadas. Os modelos do catálogo recebem links de partilha para uso na loja, por isso escolhe o ciclo no n8n quando as pré-visualizações têm de ficar privadas.

## Como chegam os ficheiros à loja?

Gerar o modelo e associá-lo a uma ficha de produto são dois passos, e o segundo falha por si. Na Shopify, o [guia de multimédia](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) carrega um modelo 3D com `stagedUploadsCreate` e `fileCreate` e espera que `fileStatus` esteja em `READY` antes de o associar com `productSet`.

Atenção a esta última chamada. O `productSet` escreve a lista completa de ficheiros do produto, por isso enviar só o modelo novo pode apagar a restante multimédia. Lê primeiro os ficheiros existentes, ou associa com `fileUpdate` e `referencesToAdd`, e grava o ID devolvido como `media_id`.

Se o carregamento falhar, repete-o com o GLB que já tens. O render está feito e pago. [Como adicionar modelos 3D à Shopify](/pt/guias/modelos-3d-shopify) cobre o lado do tema, e [modelos 3D no WooCommerce](/pt/guias/visualizador-3d-woocommerce) cobre o caminho do plugin.

## O que estraga um lote de catálogo, e como se corrige?

| Sintoma                                      | Causa                                            | Solução                                                     |
| -------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------- |
| O mesmo SKU é criado duas vezes              | Agendamentos sobrepostos, sem reserva            | Limite de concorrência de 1 e reserva antes de cada chamada |
| Uma pré-visualização é trocada por outra     | Célula de modelo vazia lida como "por começar"   | Confere `render_id` e `state` antes de criar                |
| O modelo vai parar ao produto errado         | Linhas emparelhadas pela posição                 | Emparelha só pelo `sku` e pelo ID do produto na loja        |
| O gasto passa do total aprovado              | Criações expiradas fora da reserva               | Conta as criações desconhecidas como gastas até as leres    |
| Cada passagem repete o mesmo erro            | `needs_credits` ou 422 tratados como temporários | Para a linha e corrige os créditos ou a fotografia          |
| Modelo pronto, ficha de produto vazia        | Falhou o carregamento ou a associação            | Repete a entrega com o GLB gravado, não com um render novo  |
| Uma fotografia nova usa uma aprovação antiga | Aprovação guardada por SKU                       | Guarda a aprovação por `source_version`                     |
| A chamada de criação devolve 409             | A mesma chave com outra imagem ou entrada        | Repõe a entrada original, ou começa uma versão nova         |

## Como sabes que o lote correu bem?

Antes do primeiro lote a sério, testa três linhas: um produto válido, um com uma imagem acima de 4 MiB e um com `render_id` já gravado. A linha inválida tem de parar com o seu erro, a gravada tem de retomar sem render novo e a válida tem de chegar a `in_review`.

Depois mede quatro números por lote na tua tabela: modelos revistos entregues por SKU e versão únicos, renders duplicados (o objetivo é zero), linhas que precisaram de uma pessoa para as corrigir e créditos gastos por modelo aceite. Todos saem de dados que já guardas, e nenhum precisa de palpites.

Para o texto e as imagens à volta do modelo, [fichas de produto com n8n](/pt/guias/fichas-de-produto-com-n8n) junta os dois ramos pelo SKU. Se preferires deixar um assistente escolher o passo seguinte, [o n8n como cliente MCP](/pt/guias/cliente-mcp-n8n) mostra onde pôr a aprovação.

O que cada fotografia de produto precisa antes de entrar na fila está explicado em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

## Perguntas frequentes

### Basta uma célula de modelo vazia para escolher trabalho novo?

Não. O produto pode estar em pré-visualização, à espera de revisão ou à espera de entrega depois de a criação terminar. Grava o ID do render e o teu estado antes de mais nada, e só envia uma linha para a criação quando não tem ID de render nem tentativa pendente para a versão atual da fotografia.

### Posso processar o catálogo inteiro em paralelo?

Começa com uma execução e uma linha por passagem. As execuções em paralelo precisam de uma reserva atómica em cada linha e de uma reserva de créditos partilhada que inclua as criações de resultado ainda desconhecido. Juntar processos sem as duas pode criar o mesmo produto duas vezes ou passar o total aprovado, mesmo com um limite em cada chamada.

### A API de catálogo torna os meus modelos públicos?

O envio de catálogo precisa do âmbito de partilha porque cria links dos modelos para usar nas fichas da loja. Aprova isso juntamente com a lista de itens e o total. Quando as pré-visualizações têm de ficar privadas e cada produto precisa da sua revisão, usa o ciclo no n8n, onde os renders da API são privados por defeito.

### Devo gerar de novo quando falha o carregamento na loja?

Não. A criação já terminou e foi cobrada, por isso guarda o ID do render e repete a transferência ou o carregamento. Grava o ID do ficheiro e o estado de processamento que a loja devolve, para distinguires uma transferência falhada de uma associação pendente sem pagares um segundo modelo da mesma fotografia.
