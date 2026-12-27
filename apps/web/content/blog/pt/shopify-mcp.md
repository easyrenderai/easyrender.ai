---

group: "shopify-mcp"
topic: automation
title: "Shopify MCP: que servidor escolher e o que pode fazer"
description: "Compara os servidores MCP oficiais da Shopify, liga o Claude ou o ChatGPT à tua loja só para leitura e vê porque é que o modelo 3D se carrega à mão."
date: 2026-12-31
updated: 2026-12-31
author: Jorge Rodríguez
authorType: person
keyword: "shopify mcp"
cta: "Escolhe um produto que tenha fotografias mas não tenha modelo 3D e revê as suas nove vistas antes de ligares seja o que for à tua loja."
---

O servidor MCP da Shopify para gerires a tua loja é o conector oficial da Shopify, que instalas a partir do Claude, do ChatGPT ou de outra aplicação compatível. Lê a tua loja e só a altera se aprovares o acesso de escrita. Não aceita ficheiros 3D, por isso és tu que os carregas.

![Ilustração de uma campainha de balcão em latão, com a metade esquerda em latão polido sobre uma base de madeira escura e a metade direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/shopify-mcp/hero.webp "Ilustração, não um resultado do Easy Render: uma campainha de balcão, desenhada metade em latão polido e metade só com a malha.")

## Que servidor MCP da Shopify deves escolher?

O MCP é a norma que permite a um assistente de IA usar ferramentas de outro serviço. A Shopify tem vários servidores assentes nela, e toda a gente lhes chama «o MCP da Shopify». Escolhe pelo que queres fazer.

| O que queres fazer                                                       | O que usar                                                                                                                             | Pode alterar a tua loja?                                                                                |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Fazer perguntas sobre a loja ou editá-la a partir de um chat             | O [conector da Shopify](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools) para Claude, ChatGPT, Gemini e outros | Sim, depois de aprovares o acesso de escrita                                                            |
| Criar um tema ou uma aplicação com uma ferramenta de programação com IA  | O Dev MCP, incluído no [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit)                                                   | O Dev MCP não: consulta documentação e verifica código. O toolkit completo pode, através da Shopify CLI |
| Deixar um agente de compras pesquisar numa só loja                       | O [endpoint UCP da própria loja](https://shopify.dev/docs/apps/build/storefront-mcp), `/api/ucp/mcp`                                   | Não, abrange o catálogo, o carrinho e o checkout                                                        |
| Deixar um agente de compras pesquisar em muitas lojas                    | O [Shop MCP](https://shopify.dev/docs/agents/shop-mcp), em `https://mcp.shop.com/`                                                     | Não                                                                                                     |
| Mostrar aos clientes com sessão iniciada as suas encomendas e devoluções | O [Customer Accounts MCP](https://shopify.dev/docs/apps/build/customer-accounts-mcp)                                                   | Não, só trata dos pedidos desse cliente                                                                 |
| Gerir por tua conta o servidor e as credenciais                          | Um projeto comunitário como o [GeLi2001/shopify-mcp](https://github.com/GeLi2001/shopify-mcp)                                          | Sim, incluindo reembolsos e eliminações                                                                 |

**Se a loja é tua, fica com a primeira linha.** Se só queres fazer uma pergunta de vez em quando, o [Sidekick](https://help.shopify.com/en/manual/ai-powered-tools/sidekick) já está no teu painel e não precisa de ligação nenhuma. O conector compensa quando a mesma conversa tem de usar a Shopify e outro serviço.

Há dois endereços em guias antigos que dão problemas. A Shopify [retirou as ferramentas de catálogo e de carrinho](https://shopify.dev/docs/apps/build/storefront-mcp) de `/api/mcp`, e o `mcp.shopify.com`, usado como ligação direta, [só cria e configura uma loja nova](https://shopify.dev/docs/api/shopify-mcp). Para uma loja que já tens, instala o conector a partir da página dele no teu assistente.

## O que pode fazer o conector da Shopify no teu painel?

Pesquisa produtos, cria-os e atualiza-os, muda-lhes o estado, gere o stock, as coleções e os descontos, e consulta encomendas e clientes. Para o que não tem ferramenta própria, pode usar a Admin API, a interface de programação da Shopify para os dados da loja. Também responde a perguntas sobre as tuas estatísticas e edita temas, mas não consegue eliminá-los.

A [página da Shopify sobre o conector para o Claude](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude) indica também o que ele recusa, mesmo com acesso de escrita:

- **Dinheiro:** reembolsos, cancelamento de encomendas, captura de pagamentos e cartões de oferta.
- **Conta:** o teu plano, os pagamentos, os impostos e os domínios.
- **Ficheiros:** tudo o que passe de 20 MB e qualquer vídeo ou modelo 3D.
- **Lotes grandes:** altera os itens um a um, por isso uma série longa pode parar a meio.

A 26 de dezembro de 2026, perguntámos ao servidor indicado para o [conector da Shopify no Claude](https://claude.com/marketplace/plugins/shopify) que ferramentas oferece, sem iniciar sessão. Anunciou 21. A que executa alterações na Admin API, `graphql_mutation`, está marcada como destrutiva, e a `upload_file` devolve uma ligação para a página **Ficheiros**, no menu de conteúdo do painel, em vez de receber o ficheiro.

O MCP da Shopify ainda está em [acesso antecipado](https://shopify.dev/docs/api/shopify-mcp), e a Shopify avisa que os nomes das ferramentas podem mudar. Nesse mesmo dia, a página do conector no Claude mostrava 25, por isso lê a lista na tua aplicação antes de escreveres instruções que dependam de um nome.

## Como ligar o Claude ou o ChatGPT à Shopify só com acesso de leitura?

Começa só com leitura. Chega para todo o fluxo 3D que vem a seguir, porque a única alteração à tua loja é feita por ti, à mão.

1. **Instala a partir do assistente.** O conector não está na Shopify App Store. No computador, abre no navegador a página da Shopify no Claude, ou a [página de instalação do plugin da Shopify no ChatGPT](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt), e liga a tua loja.
2. **Limita o utilizador, se o teu plano tiver contas de equipa.** Uma ferramenta ligada [só pode fazer o que esse utilizador pode](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/authorizing-access). No plano Grow ou superior, usa um que possa instalar aplicações e ver produtos, mas não encomendas nem clientes. O [Basic não inclui utilizadores de equipa](https://help.shopify.com/en/manual/your-account/users/users-plan-requirements), por isso aí ligas-te como proprietário.
3. **Aprova a leitura, recusa a escrita.** A Shopify mostra o acesso que a ferramenta pede. Se já incluir escrita, liga-te com um utilizador que não possa editar produtos e o conector fica só com leitura. No Basic, recusa o pedido ou, no Claude, põe em **Sempre perguntar** as ferramentas que alteram dados. Reduzir o acesso mais tarde obriga a desinstalar o conector e a instalá-lo de novo.
4. **Mantém uma loja por conversa.** Quando mudares de loja, abre um chat novo, porque o antigo pode continuar a usar a ligação anterior.
5. **Junta a ferramenta 3D como segundo conector.** No Claude, [adiciona um conector personalizado](https://support.claude.com/pt/articles/11176164-use-connectors-to-extend-claude-s-capabilities) com o endereço `https://easyrender.ai/api/mcp` e inicia sessão com uma conta gratuita, sem cartão. A página MCP do Easy Render, em inglês, tem a configuração para o Codex, o Cursor e o VS Code.
6. **Faz com que cada ferramenta paga pergunte primeiro.** No Claude, abre o separador **Permissões** do conector e põe em **Sempre perguntar** cada ferramenta que gasta créditos. São a `render_3d` e as que iniciam ou redesenham uma folha de ângulos, ampliam imagens, criam ou retocam vistas do produto, ou constroem um modelo a partir delas. Segundo as [instruções do Claude](https://support.claude.com/pt/articles/13345190-get-started-with-claude-cowork), a opção ainda não chegou a todas as contas. Nos planos Team e Enterprise, prevalecem as definições da organização.

Tudo o que o assistente lê sai da Shopify e passa a reger-se pelas condições do fornecedor de IA. É mais uma razão para deixares de fora os dados dos clientes.

## Um agente consegue adicionar um modelo 3D a um produto da Shopify?

Consegue fazer quase tudo, menos o carregamento. O agente encontra os produtos, pede a pré-visualização e constrói o modelo que aprovares. Tu pões o ficheiro no produto, e isso é um só passo no painel.

![Diagrama de quem faz cada passo para adicionar um modelo 3D a um produto da Shopify, em três colunas: o agente, tu e o painel da Shopify](diagram:shopify-mcp-steps "Diagrama: o agente só lê a tua loja. Todas as alterações no painel da Shopify são feitas por ti.")

Na primeira vez, usa um só produto, de preferência com uma fotografia nítida e uma forma simples, como uma mesa de apoio.

### 1. Encontra os produtos sem modelo

Cola isto num chat com os dois conectores ativos:

> Lista os meus produtos ativos que não têm multimédia do tipo MODEL_3D. Percorre todas as páginas de resultados. Para cada um, dá-me o título, o ID do produto e uma ligação pública para a primeira fotografia, com 1600 píxeis de largura no máximo. Não alteres nada.

A largura conta. A Shopify aceita fotografias até 20 MB, enquanto o Easy Render lê a ligação de uma fotografia até 4 MiB, e o [campo de imagem da Shopify](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image) pode devolver uma cópia mais pequena.

### 2. Pede uma pré-visualização gratuita e decide

> Cria uma pré-visualização privada a partir da fotografia da mesa de apoio de carvalho. Usa o ID do produto seguido de "-v1" como chave de idempotência. Avisa-me quando a folha de ângulos estiver pronta e fica por aí. Não construas nada.

O agente chama `create_render` e depois consulta `get_render` a cada 5 a 15 segundos, até `hasSheet` ser verdadeiro. A chave serve para o caso de o chat ir abaixo: a mesma chave com a mesma fotografia, o mesmo nome e a mesma nota devolve a mesma pré-visualização, em vez de iniciar outra.

Abre agora o render na tua Biblioteca, em easyrender.ai, com sessão iniciada na mesma conta, e compara as nove vistas com a peça verdadeira. Conta as pernas, vê a parte de trás, compara o acabamento. Se uma vista estiver errada, para aqui, porque ainda não gastaste nada.

### 3. Constrói o modelo e verifica-o

> Constrói esse render na qualidade padrão. O meu limite é de {{renderCredits}} créditos. Se custar mais, para e avisa-me.

O agente envia o teu limite como `max_credits` em `render_3d`. Quando o preço o ultrapassa, o servidor responde `budget_exceeded` e não inicia a construção. O custo de cada qualidade está nos [preços do Easy Render](/pt/precos), e o guia do [agente de IA no n8n para modelos 3D](/pt/guias/cliente-mcp-n8n) mostra como impor a mesma aprovação num fluxo automatizado.

Abre o modelo terminado na Biblioteca, roda-o até veres as costas e a base, e acrescenta a largura, a profundidade ou a altura no separador **Tamanho**. O GLB e a realidade aumentada passam a usar essa medida. Descarrega o GLB só no fim e dá-lhe o nome do SKU, por exemplo `ST45-OAK.glb`.

### 4. Carrega-o numa cópia em rascunho

Da primeira vez, ensaia numa cópia. Assim vês como o teu tema mostra o 3D antes de qualquer cliente.

1. Abre o produto, escolhe **Duplicar produto** no menu de mais ações e [põe a cópia no estado de rascunho](https://help.shopify.com/en/manual/products/add-update-products).
2. Na secção de multimédia da cópia, clica no ícone de adicionar ao lado das fotografias, escolhe a opção de carregar um ficheiro novo e seleciona o GLB. Os [passos da Shopify para adicionar multimédia](https://help.shopify.com/en/manual/products/product-media/add-media) também servem para modelos 3D.
3. Mantém uma fotografia em primeiro lugar. É o primeiro elemento que aparece nas coleções, no carrinho e no checkout.
4. Guarda.

Um ficheiro não tem estado de rascunho. O rascunho é do produto, por isso um modelo acrescentado a um produto ativo pode aparecer na loja assim que a Shopify o processar. Para um teste, nunca passes para rascunho um produto que está à venda, porque [um rascunho não está disponível para os clientes](https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus).

![Diagrama que compara um produto da Shopify em rascunho com um ativo, com as mesmas fotografias e o mesmo modelo 3D: do rascunho os clientes não veem nada, e no produto ativo o modelo pode aparecer assim que a Shopify o processar](diagram:shopify-draft-vs-active "Diagrama: o estado é do produto. Um ficheiro segue o produto em que está.")

### 5. Volta a ler e publica

> Volta a ler a cópia em rascunho. Diz-me o estado do produto e, para cada elemento de multimédia, o tipo e o estado de processamento. Não alteres nada.

O que queres ver é o produto em `DRAFT`, as mesmas fotografias de antes e um elemento `MODEL_3D` em `READY`. Depois pré-visualiza a cópia no computador e no telemóvel. Se o modelo não aparecer, confirma [se o teu tema mostra modelos 3D](/pt/guias/modelos-3d-shopify).

Para terminar, abre o produto original, clica no ícone de adicionar na multimédia, escolhe a opção de selecionar um ficheiro existente e indica o mesmo GLB. Confirma que continua a haver uma fotografia em primeiro lugar, guarda e arquiva a cópia. Nos produtos seguintes podes dispensar a cópia e carregar diretamente no original.

## Quando deve ser o agente a associar o ficheiro?

Quando tens dezenas de modelos. Abre a página **Ficheiros**, no menu de conteúdo do painel, onde podes [carregar até 200 ficheiros de uma vez](https://help.shopify.com/en/manual/shopify-admin/productivity-tools/file-uploads), e pede ao agente que faça corresponder cada nome de ficheiro ao seu SKU. A mesma página indica o teto: uma loja no plano Basic guarda 250 vídeos e modelos 3D no total.

Para isto, o conector precisa de um utilizador que possa editar produtos e ficheiros, e de acesso de escrita, que podes acrescentar sem o reinstalar. A [referência da Shopify para fileUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate) descreve a alteração: o ID do ficheiro e o ID do produto em `referencesToAdd`. Com o ficheiro em `READY`, essa chamada junta o modelo e não mexe nas fotografias.

O guia que o servidor da Shopify entrega aos agentes dá a mesma instrução. Também lhes diz para nunca acrescentarem pelo URL um ficheiro já carregado, porque isso cria uma segunda cópia.

Experimenta com um produto em rascunho e volta a ler o resultado antes de aprovares os restantes. Trabalha em grupos de dez e pede ao agente que mantenha uma tabela com o SKU, o ficheiro e o resultado, para saberes onde retomar.

| O teu caso                          | Melhor caminho                                                            | Porquê                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Um ou dois produtos                 | À mão no painel, sem conector                                             | Ligar demora mais do que carregar                                               |
| Alguns, e não sabes quais           | Conector só com leitura, carregamento à mão                               | O agente encontra os que faltam e não pode alterar a loja                       |
| Dezenas de ficheiros GLB terminados | Carregamento em lote em Ficheiros e depois o agente com acesso de escrita | Poupa-te os cliques produto a produto                                           |
| Centenas, de novo a cada estação    | Um programador com a Admin API                                            | Um script pode repetir o que falhou, registar tudo e saltar o que já está feito |

## Como carregam os programadores o GLB com a Admin API?

Isto segue a versão 2026-10 da Admin API. O [guia de multimédia da Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) pede os âmbitos `read_products`, `write_products` e `write_files`.

| Passo                | Chamada                       | Campos que contam                                                                                                       |
| -------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1. Reservar espaço   | `stagedUploadsCreate`         | `resource: MODEL_3D`, `httpMethod: POST`, `filename`, `mimeType: "model/gltf-binary"`, `fileSize` em bytes, como string |
| 2. Enviar o ficheiro | `POST` multipart para o `url` | Cada par de `parameters` devolvido como campo do formulário e, no fim, `file`                                           |
| 3. Juntar ao produto | `productUpdate`               | `product: { id }` e `media: [{ originalSource, mediaContentType: MODEL_3D, alt }]`                                      |
| 4. Confirmar         | Consulta a `media` do produto | `mediaContentType` e `status`, até indicar `READY`                                                                      |

No passo 3, `originalSource` é o `resourceUrl` que recebeste no passo 1. Lê `userErrors` depois de cada mutação, e `mediaErrors` se o estado passar a `FAILED`.

Há duas chamadas a evitar em código novo. A `productCreateMedia` está [obsoleta](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia), e a `productSet` trata `files` como a lista completa, por isso enviar só o GLB retira as fotografias do produto.

Para um script no teu computador, a Shopify CLI faz as mesmas chamadas com `shopify store auth` e `shopify store execute`. As [mutações ficam desligadas](https://shopify.dev/docs/api/shopify-cli/store/store-execute) até acrescentares `--allow-mutations`, por isso um script errado não altera a loja por acidente.

## O que pode correr mal e como se resolve?

| Sintoma                                             | Causa                                                                                                  | Solução                                                                                  |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| O assistente sabe GraphQL mas não vê os produtos    | Instalaste o Dev MCP                                                                                   | Instala o conector da loja                                                               |
| Não há ferramentas de catálogo em `/api/mcp`        | O guia que seguiste é anterior à remoção                                                               | O conector para gerires a loja, `/api/ucp/mcp` para um agente de compras                 |
| O chat não aceita o `.glb`                          | O conector não aceita ficheiros 3D                                                                     | Carrega-o na secção de multimédia do produto                                             |
| `create_render` recusa a fotografia                 | O ficheiro passa de 4 MiB ou a ligação exige início de sessão                                          | Pede a ligação pública da fotografia com 1600 píxeis de largura                          |
| `preview_limit`                                     | As pré-visualizações gratuitas do dia acabaram                                                         | Revê as que tens e continua amanhã                                                       |
| `budget_exceeded`                                   | A construção custa mais do que o teu limite                                                            | Vê o preço e aprova tu um novo limite                                                    |
| As fotografias desapareceram do produto             | Um script enviou `productSet` só com o ficheiro novo                                                   | Volta a juntá-las a partir dos ficheiros existentes e muda o script para `productUpdate` |
| Há duas cópias do modelo em Ficheiros               | O ficheiro foi carregado outra vez ou acrescentado pelo URL                                            | Seleciona o ficheiro existente, ou usa `fileUpdate` com o ID do que já tens              |
| O modelo está em `READY` mas os clientes não o veem | O tema não mostra 3D ou o produto não está na loja online                                              | Testa o tema na cópia em rascunho e depois vê os canais de vendas do produto             |
| Uma variante não aceita o modelo                    | [As variantes só aceitam imagens](https://help.shopify.com/en/manual/products/product-media/add-media) | Junta-o ao produto e indica o acabamento no texto alternativo                            |

Aqui, o tamanho do ficheiro raramente dá problemas. A Shopify aceita ficheiros GLB e USDZ [até 500 MB e otimiza os que passam de 15 MB](https://help.shopify.com/en/manual/products/product-media/product-media-types). Três modelos da nossa galeria pesam 0,3 MB (um vaso de barro), 0,7 MB (uma cadeira giratória) e 4 MB (uma mesa), por isso a Shopify deixaria a geometria e os materiais como estão.

## Como sabes que correu bem?

Verifica três coisas no fim de cada sessão:

1. **Cobertura.** Pede o número de produtos ativos sem modelo 3D antes de começares e depois de acabares. A diferença deve coincidir com os modelos que juntaste.
2. **Efeitos secundários.** Se o conector tinha acesso de escrita, pergunta que produtos mudaram hoje e compara-os com a tua lista.
3. **Gasto.** Pede o teu saldo do Easy Render com `get_credits`. A descida deve ser igual às construções que aprovaste.

Se ainda te faltam os modelos, o guia [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os métodos. Para um ficheiro que precise primeiro de retoques, o [Blender MCP](/pt/guias/blender-mcp-claude) liga o mesmo assistente ao Blender.

## Perguntas frequentes

### Existe um servidor MCP oficial da Shopify?

Sim, existem vários. Para gerires a tua loja, instala o conector da Shopify, que funciona no Claude, no ChatGPT, no Gemini, no Copilot, no Perplexity e noutros assistentes. O Dev MCP ajuda os programadores com documentação e verificação de código, e o Shop MCP e o endpoint UCP de cada loja servem os agentes que os compradores usam.

### O conector MCP da Shopify é gratuito?

A Shopify não cobra nada a mais pelo conector, segundo as suas páginas de ajuda para o Claude e o ChatGPT. Continuas a pagar o teu plano da Shopify, e o assistente se usares uma subscrição paga. Um segundo serviço no mesmo chat, como uma ferramenta 3D, tem preços próprios: consulta-os antes de aprovares uma construção.

### O que aconteceu ao servidor Storefront MCP?

A Shopify retirou as ferramentas de catálogo e de carrinho do endereço `/api/mcp`. Os agentes de compras usam agora o Shop MCP ou o endpoint `/api/ucp/mcp` da loja, que segue o Universal Commerce Protocol. Nenhum deles edita produtos, por isso, se queres gerir a tua própria loja, instala o conector da Shopify no teu assistente.

### O Claude pode publicar ou eliminar produtos na minha loja?

Com acesso de escrita, pode criar produtos e deixá-los ativos, em rascunho ou arquivados. A lista de ações bloqueadas da Shopify não fala em eliminar produtos, por isso conta com essa possibilidade. Se não queres nem uma coisa nem outra, aprova só a leitura, ou põe as ferramentas que alteram dados a perguntar primeiro e lê cada pedido.

### Posso carregar um ficheiro GLB através do conector da Shopify?

Não. As páginas de ajuda da Shopify para os conectores do Claude e do ChatGPT dizem que os ficheiros de vídeo e de modelos 3D não são suportados. Carrega o GLB na multimédia do produto, ou na página Ficheiros se tiveres muitos. Depois, o agente pode ler o estado do processamento e, com acesso de escrita, associá-lo ao produto.
