---

group: "n8n-image-to-3d-workflow"
topic: automation
title: "Imagem para 3D no n8n: um fluxo com a API"
description: "Liga o n8n a uma API de imagem para 3D: cria a pré-visualização, guarda o ID, aprova a construção e descarrega o GLB com consultas limitadas."
date: 2026-11-26
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "n8n imagem para 3d"
cta: "Testa uma fotografia de produto na pré-visualização grátis e liga depois o resultado revisto ao teu fluxo no n8n."
---

Para integrar a geração de imagem para 3D no n8n, cria uma pré-visualização com um nó HTTP Request, guarda o ID da tarefa e consulta sempre essa tarefa. Depois de rever, autoriza a construção paga e descarrega o GLB. Separa criação, espera, aprovação e entrega, para um timeout não repetir trabalho nem gastar créditos duas vezes.

![Ilustração de um frasco hexagonal com tampa em cúpula, um lado em terracota e o resto em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/n8n-image-to-3d-workflow/hero.webp "Ilustração, não um resultado do Easy Render: um frasco hexagonal desenhado em parte em terracota e em parte como modelo de argila e malha.")

> **Guarda o ID antes de juntares automatização.** Se sabes que tarefa pertence à fotografia, podes retomá-la. Se o único registo é uma célula de saída vazia, uma nova execução pode criar trabalho desnecessário.

![Diagrama conceptual do fluxo: criar a pré-visualização com um só POST, consultar o estado com o ID guardado, esperar num ciclo limitado, rever o resultado e só depois autorizar a construção](/blog/figures/n8n-image-to-3d-workflow/polling-diagram-pt.webp "Diagrama de arquitetura original, não é uma captura de ecrã nem uma execução concluída.")

## Que forma de ligação deves escolher?

Usa REST quando a sequência é fixa. Usa um agente quando alguém precisa de interpretar um pedido ou escolher entre ferramentas. Um nó da comunidade pode encurtar a configuração, mas não deve decidir se consegues montar o fluxo completo.

| Forma                          | Para que serve melhor                              | O que confirmar antes de escolher                                 |
| ------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------- |
| HTTP Request incluído no n8n   | Sequência explícita com entradas e saídas visíveis | Credencial, forma do corpo e ramos por estado                     |
| Nó da comunidade               | Operações suportadas com configuração mais simples | Se o podes instalar e que operações cobre                         |
| Cliente MCP ligado a um agente | Pedidos que exigem escolher ferramentas            | Transporte suportado, ferramentas permitidas e controlo de gastos |

Este guia usa o [nó HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) e o [contrato REST do Easy Render](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md). Não precisa de nenhum nó publicado no marketplace.

Para uma escolha em conversa, liga um agente ao servidor MCP do Easy Render, como explica o guia do [cliente MCP no n8n](/pt/guias/cliente-mcp-n8n).

## Do que precisas antes do primeiro nó?

Escolhe uma fotografia nítida de uma ventoinha de secretária. A API aceita JPEG, PNG ou WebP até 4 MiB.

Para uma imagem pública em HTTPS, usa `image_url`. Para um ficheiro privado, envia-o para `POST /api/uploads` e mapeia o `id` devolvido para `upload_id` em `POST /api/renders`.

Cria uma chave de API em Ligações. Um fluxo de pré-visualização precisa de `write` para criar e de `read` para consultar.

Junta `spend` só à credencial usada numa operação paga aprovada. Guarda a chave como credencial Header Auth do n8n: `Authorization` é o nome do cabeçalho e `Bearer YOUR_API_KEY` é o valor.

| Valor a guardar       | Exemplo                    | De onde vem                              |
| --------------------- | -------------------------- | ---------------------------------------- |
| Registo de origem     | `VENT-MESA-01`             | O teu catálogo                           |
| Revisão da fotografia | `frente-v1`                | A tua gestão de ficheiros de origem      |
| Chave de criação      | `VENT-MESA-01-frente-v1`   | Chave estável para esta entrada concreta |
| `render_id`           | O `id` devolvido           | Resposta da pré-visualização             |
| Teto aprovado         | Um número inteiro aprovado | Orçamento atual mais a tua decisão       |

O URL da fotografia tem de continuar a apontar para os mesmos bytes durante uma nova tentativa. Se a origem mudar, cria uma nova revisão de propósito. Antes de testares a ligação, usa o guia [como criar um modelo 3D a partir de uma fotografia](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias) para eliminar problemas evitáveis na imagem.

## Passo 1: como crias uma pré-visualização?

Junta um Manual Trigger e um nó Edit Fields com o teu registo de origem. Depois configura o primeiro HTTP Request assim, com o URL acessível da tua própria fotografia no campo da imagem.

| Definição do HTTP Request | Valor                                              |
| ------------------------- | -------------------------------------------------- |
| Method                    | `POST`                                             |
| URL                       | `https://easyrender.ai/api/renders`                |
| Authentication            | A tua credencial Header Auth                       |
| Header                    | `Idempotency-Key` com a chave de criação guardada  |
| Body content type         | JSON                                               |
| Campo do corpo            | `image_url`, a partir do registo de origem         |
| Campo do corpo            | `name`, a partir do nome do produto                |
| Campo do corpo            | `isPublic` com o booleano `false`                  |
| Response format           | JSON. Só o corpo, para os caminhos de campo abaixo |

Guarda o `id` devolvido antes de continuares. Com os cabeçalhos e o estado da resposta desligados, é o `id` do corpo de saída.

Se ligares a opção de resposta completa, adapta os mapeamentos para `body.id`. Não mistures as duas formas de resposta entre nós.

A chave de criação tem de 1 a 128 caracteres ASCII imprimíveis, sem espaços. Reutilizá-la com a mesma entrada recupera o mesmo render.

Uma entrada diferente com a mesma chave dá um conflito. Este contrato de idempotência aplica-se à criação da pré-visualização, não a todos os POST do serviço. Mantém a chave estável depois de uma resposta perdida.

## Passo 2: como esperas sem recomeçar?

Junta um [nó Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/) com um intervalo de tempo, seguido de `GET https://easyrender.ai/api/renders/{saved_render_id}`. Um intervalo de 15 segundos e um prazo de 20 minutos para o fluxo são valores iniciais razoáveis para testar, não tempos de geração prometidos. Regista o prazo antes de entrares no ciclo.

| Estado devolvido                    | Ramo do fluxo                                          |
| ----------------------------------- | ------------------------------------------------------ |
| `drafting`                          | Esperar e fazer GET do ID existente                    |
| `preview_ready`                     | Parar o ciclo da pré-visualização e pedir revisão      |
| `rendering`                         | Continuar a consulta limitada da construção autorizada |
| `ready` e `hasModel=true`           | Descarregar o modelo                                   |
| `failed`                            | Guardar o erro e parar esta tentativa                  |
| Prazo atingido ou estado inesperado | Guardar o ID e o estado para reconciliar               |

Consulta o render individual, não só o endpoint de listagem. O [contrato da API](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md) explica que a listagem não faz avançar as tarefas. Um URL que aparece numa resposta também não prova que o ficheiro correspondente está pronto.

## Passo 3: o que deve aprovar exatamente quem revê?

Abre o visualizador do dono em `https://easyrender.ai/r/{saved_render_id}`. Confere `hasSheet` antes de chamares folha de ângulos a uma imagem: o recurso da pré-visualização ainda pode ser a fotografia de origem. Se pedires uma folha paga ou uma revisão, autoriza-a à parte e guarda o custo no mesmo registo do produto.

Atualiza o render e faz `GET /api/credits`. Liga a decisão ao ID do render, à revisão da origem e aos créditos permitidos. O débito que falta para a construção é `max(0, renderCredits - credits)`, e não um preço fixo copiado para o fluxo; os pacotes de créditos estão nos [preços do Easy Render](/pt/precos).

Depois da aprovação, envia `POST https://easyrender.ai/api/renders/{saved_render_id}/render` com o campo JSON `maxCredits` igual ao inteiro autorizado. Um prazo esgotado ou uma aprovação recusada têm de ir para um ramo de paragem. Não ligues nenhuma dessas condições à ação paga como continuação por defeito.

## O que verificámos no n8n?

Passámos seis respostas de exemplo por um nó Code no n8n 2.48.5. No caso da pré-visualização, devolveu um pedido de revisão. Numa tarefa fora de prazo ou num estado pronto sem modelo, guardou o item para reconciliar.

| Estado de exemplo         | Decisão                   |
| ------------------------- | ------------------------- |
| Pré-visualização a correr | Esperar com o ID guardado |
| Pré-visualização pronta   | Pedir revisão             |
| Prazo ultrapassado        | Guardar para reconciliar  |
| Pronto sem modelo         | Guardar para reconciliar  |
| Pronto com modelo         | Deixar passar à descarga  |
| Falhou                    | Parar a tentativa         |

Esta execução confirma o encaminhamento com respostas de exemplo antes de se gastar qualquer crédito. Depois corre os mesmos ramos na tua instância do n8n, com as tuas credenciais e um orçamento de construção aprovado. Podes [importar o fluxo de teste local](/blog/figures/n8n-image-to-3d-workflow/polling-test-workflow.json) ou [conferir os seis resultados](/blog/figures/n8n-image-to-3d-workflow/polling-test-result.json).

## Passo 4: como descarregas o GLB?

Depois de `ready` e `hasModel=true`, pede `/api/renders/{saved_render_id}/model?download=1` com a credencial do dono. Escolhe uma resposta em ficheiro e um campo de saída como `model`. Envia esse binário para o armazenamento ou para o passo de carregamento na loja que escolheste.

A [referência do formato da Khronos](https://www.khronos.org/gltf/) explica porque é que o GLB serve para entregar um modelo. Mantém três destinos distintos: a página do visualizador do dono, o endpoint de descarga autenticado e o ficheiro carregado na tua loja. Não são links intermutáveis.

Os URL privados dos modelos exigem autenticação. Na Shopify, usa a [sequência de carregamento e processamento de multimédia](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) depois de descarregares o ficheiro. Nunca ponhas uma chave de API num URL para o tornar acessível à loja.

## Que falhas deves tratar de forma explícita?

| Sintoma                | Causa a confirmar                         | Recuperação                                                   |
| ---------------------- | ----------------------------------------- | ------------------------------------------------------------- |
| HTTP 401               | Chave errada, expirada ou revogada        | Corrige a credencial. Mantém o ID da tarefa                   |
| HTTP 403               | Falta um âmbito ou a chave chegou ao teto | Lê o código de erro e os limites autorizados da chave         |
| HTTP 402               | Créditos insuficientes na conta           | Para os gastos e pede uma decisão de orçamento                |
| HTTP 409 na criação    | Chave reutilizada com outra entrada       | Recupera o pedido antigo ou cria de propósito uma nova versão |
| HTTP 429               | Limite de pedidos ou de concorrência      | Lê o `Retry-After` e adia o pedido seguinte                   |
| O POST pago dá timeout | Resultado desconhecido                    | Consulta a tarefa guardada. Não repitas a ação às cegas       |
| O ficheiro contém JSON | Uma resposta de erro guardada como modelo | Confere o estado e o tipo de conteúdo antes de guardar        |

Para o ritmo dos pedidos, o [n8n documenta como lidar com limites de pedidos](https://docs.n8n.io/integrations/builtin/handle-rate-limits.md). Evita o Retry On Fail genérico nos nós pagos. Leituras seguras e alterações de resultado incerto pedem caminhos de recuperação diferentes, mesmo quando ambas mostram a mesma marca vermelha na execução.

## Como testas o fluxo antes de usar um catálogo?

Testa primeiro a leitura da credencial e a criação da pré-visualização com uma fotografia. Confirma que o registo guarda o ID devolvido e que voltar a correr com a mesma chave de criação não cria outro render. Para na revisão até teres um orçamento explícito para a construção.

A seguir, confere os ramos com respostas de exemplo representativas: `drafting`, `preview_ready`, `ready`, `failed` e um erro de limite de pedidos. Estes testes validam o encaminhamento.

Termina com uma execução autenticada da fotografia ao GLB descarregado, dentro de um orçamento aprovado, antes de qualquer agendamento alimentar o fluxo.

Este guia não dá nenhum tempo de conclusão para uma construção. Define o prazo das consultas a partir dos tempos que observas na tua conta, e guarda o ID quando esse prazo passar.

Para as escolhas de método por trás disto, vê [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d). Passa a lotes só depois de um modelo aceite chegar ao destino previsto; o guia de [fichas de produto com n8n](/pt/guias/fichas-de-produto-com-n8n) mostra o passo seguinte.

Quando o fluxo já funciona com um produto, [automatizar um catálogo 3D no n8n](/pt/guias/automatizar-catalogo-de-produtos-n8n) leva-o a muitos SKU sem duplicados, com retoma de trabalhos e um limite de créditos por lote.

## Perguntas frequentes

### Criar um render também inicia o modelo pago?

Criar um render não inicia o modelo pago. A criação da pré-visualização devolve um ID de render e começa a fase de pré-visualização.

A construção 3D paga é uma ação separada, com a sua própria autorização. Guarda o ID, confere o resultado disponível e confirma o custo antes de avançar, para poderes pausar o fluxo sem perder progresso.

### Posso usar uma fotografia que não está alojada publicamente?

Envia a fotografia para o endpoint de carregamento autenticado e passa o `id` devolvido como `upload_id` na criação da pré-visualização. A referência do carregamento pertence ao dono e expira ao fim de uma hora. Cria a pré-visualização dentro desse prazo e guarda o novo `id` do render para consultar e recuperar.

### O n8n recebe logo um modelo terminado?

Não. A criação e a construção devolvem informação da tarefa enquanto o processamento continua.

Consulta o ID do render guardado e exige um estado pronto e um modelo disponível antes de descarregar. Se o fluxo chegar ao prazo, guarda a tarefa para verificações posteriores, em vez de tratares o prazo como prova de que a geração falhou.

### Posso automatizar descargas em USDZ com o mesmo endpoint?

O endpoint do modelo nesta receita devolve GLB. O contrato REST não define nenhum endpoint de conversão para USDZ, por isso juntar uma extensão ao URL não cria um. Usa o fluxo de exportação suportado do visualizador, ou um passo de conversão testado à parte, quando o teu destino precisa mesmo de USDZ.
