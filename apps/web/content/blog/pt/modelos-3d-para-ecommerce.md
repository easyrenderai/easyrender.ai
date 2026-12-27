---

group: 3d-models-for-ecommerce
topic: stores
title: "Modelos 3D para ecommerce: 4 formas de os obter"
description: "Quatro formas de obter modelos 3D para ecommerce, do artista 3D à IA com uma fotografia: o que pedem, que ficheiros a Shopify aceita e onde mais servem."
date: 2026-11-13
updated: 2026-12-27
keyword: "modelos 3d para ecommerce"
author: Jorge Rodríguez
authorType: person
cta: Experimenta com uma peça com profundidade, um aparador ou uma poltrona giratória, e revê todos os ângulos antes de decidires se o 3D compensa na tua loja.
---

Um modelo 3D para ecommerce é um ficheiro, em geral GLB ou USDZ, que o cliente roda no ecrã e, no telemóvel, coloca na sala com realidade aumentada. As lojas obtêm-no de quatro formas: com um artista 3D, com os ficheiros CAD do fabricante, com uma digitalização do produto ou com IA a partir de uma só fotografia.

![Ilustração de um mocassim de pele castanha ao lado da caixa, com a biqueira em pele verdadeira e o calcanhar em argila cinzenta mate com uma malha branca, sobre fundo escuro](/blog/illustrations/3d-models-for-ecommerce/hero.webp "Ilustração, não um resultado do Easy Render: um mocassim desenhado metade em pele e metade como modelo de argila com a respetiva malha, ao lado da caixa.")

> **Valida um produto antes de alargar o catálogo.** Verifica o modelo na tua loja, no telemóvel e no computador. Faz as contas por modelo aceite, incluindo tentativas rejeitadas e correções.

## O que acrescenta um modelo 3D a uma ficha de produto?

Uma fotografia mostra a vista que alguém escolheu. Um modelo 3D deixa o cliente escolher: as costas de uma estante, a parte de baixo de uma mesa de centro, o volume da almofada de uma poltrona.

![Poltrona giratória estofada em cinzento, na fotografia de catálogo, vista de trás a três quartos](/showcase/swivel-chair.jpg "A fotografia de catálogo: uma só vista, de trás, escolhida pelo fotógrafo.")
![A mesma poltrona giratória cinzenta como modelo 3D num visualizador, que o cliente pode rodar para ver a frente e o assento](/showcase/swivel-chair.glb "O modelo que o Easy Render construiu a partir dessa fotografia: é o cliente que escolhe a vista, frente e assento incluídos.")

No iPhone e no iPad, um ficheiro USDZ abre-se no [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) e coloca o objeto na divisão através da câmara. No Android, o [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) da Google faz o mesmo com um GLB.

A realidade aumentada mostra o aspeto de uma peça numa divisão. Num modelo do Easy Render, junta a largura, a profundidade ou a altura reais no separador Tamanho, e a RA mostra a peça à escala dessas medidas.

## Como medir se o 3D compensa?

Decide o que queres que o 3D mude antes de pagares um modelo. Podes avaliar as perguntas antes da compra sobre as costas e a profundidade, a interação com o visualizador e as adições ao carrinho nas fichas com modelo.

Não publicamos resultados de conversão nem de devoluções associados ao 3D. Trata qualquer número que leias como uma afirmação a testar no teu próprio catálogo, com um método como este.

Escolhe cinco a dez produtos que vão ter modelo e um grupo equivalente de produtos parecidos que não vão ter. Mantém preços, fotografias e textos iguais nos dois grupos durante quatro a seis semanas. Depois compara as adições ao carrinho por visualização de produto entre os dois grupos e analisa a interação com o visualizador.

Para testares a RA da mesma forma, usa [este plano de teste para lojas](/pt/guias/realidade-aumentada-no-retalho): traz uma regra de decisão e uma tabela semanal que podes copiar. O que verificar no próprio telemóvel está em [realidade aumentada para móveis](/pt/guias/realidade-aumentada-moveis).

No teu próprio sítio, o [model-viewer](https://github.com/google/model-viewer/blob/master/packages/model-viewer/src/features/ar.ts) dispara eventos que podes enviar para a tua ferramenta de análise. Um evento `camera-change` com origem `user-interaction` quer dizer que o cliente rodou o modelo. O evento `ar-status` indica uma sessão de RA a começar ou a falhar, e `quick-look-button-tapped` dispara quando um iPhone passa para o Quick Look.

## De que ficheiros precisa uma loja para ter 3D?

GLB para a web e para Android, USDZ para realidade aumentada nos aparelhos Apple. Quase todas as plataformas com suporte para 3D aceitam um dos dois, ou ambos.

O que cada aparelho abre, e como passar de um ficheiro para o outro, está em [GLB para USDZ](/pt/guias/glb-vs-usdz). Para OBJ, FBX e os restantes, vê [formatos de ficheiros 3D](/pt/guias/formatos-de-ficheiros-3d).

![Um modelo de produto dividido em dois ficheiros: o GLB abre-se numa página de produto em qualquer navegador e em RA no Android através do Scene Viewer; o USDZ abre-se no AR Quick Look no iPhone e no iPad](diagram:store-files "Um modelo, dois ficheiros, três sítios onde o cliente o encontra. Num sítio feito por ti, o model-viewer serve os dois.")

### A Shopify aceita modelos 3D?

A [Shopify aceita modelos 3D como multimédia do produto](https://help.shopify.com/en/manual/products/product-media/product-media-types), em GLB ou USDZ, até 500 MB, no mesmo sítio onde se acrescentam as fotografias. Um ficheiro com mais de 15 MB tem a geometria e as texturas otimizadas no carregamento. A Shopify converte cada modelo para que existam sempre uma versão GLB e uma USDZ. Cada passo, do carregamento à RA no tema, está em [como adicionar modelos 3D a produtos na Shopify](/pt/guias/modelos-3d-shopify).

### WooCommerce e sítios à medida

As lojas WooCommerce acrescentam 3D através de extensões, como o [Arty 3D Viewer](https://woocommerce.com/products/arty-3d-viewer/) do marketplace do WooCommerce. Num sítio feito por ti, o componente open source [model-viewer](https://modelviewer.dev/), da Google, mostra um GLB, e `ar-modes="webxr scene-viewer quick-look"` dá a cada telemóvel o respetivo visualizador de RA.

Os passos completos, com uma extensão ou com o conector do Easy Render, estão em [como adicionar um visualizador 3D ao WooCommerce](/pt/guias/visualizador-3d-woocommerce).

### Que peso deve ter o modelo de um produto?

A Shopify aceita ficheiros grandes, mas ficheiros pesados podem dificultar a navegação no telemóvel. O Scene Viewer publica recomendações técnicas concretas, por isso comparamos com ele os nossos próprios ficheiros.

| Critério            | O Scene Viewer recomenda                        | Cinco modelos da nossa montra          |
| ------------------- | ----------------------------------------------- | -------------------------------------- |
| Triângulos          | Até 100.000, idealmente 30.000 a 50.000         | 14.590 a 69.910                        |
| Textura             | No máximo 2048 x 2048                           | Uma textura de cor de 1024 x 1024 cada |
| Materiais           | Até 10                                          | Um cada                                |
| Tamanho do ficheiro | 10 MB; modelos maiores podem dar má experiência | 308.468 a 1.302.804 bytes              |

O Scene Viewer também lista as extensões glTF que suporta. Um ficheiro que dependa de uma fora dessa lista, como texturas WebP, pode não abrir, por isso um GLB para RA no Android fica mais seguro com texturas PNG ou JPEG. Abre-o num telemóvel Android real antes de o ligar a uma ficha de produto.

## Onde mais podes usar o mesmo modelo 3D?

O mesmo GLB também serve fora da tua ficha de produto. Isto é o que cada canal aceita, consultado a 27 de dezembro de 2026.

| Canal                                       | O que aceita                                                                                   | Verifica primeiro                                                                                           |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Ficha de produto na Amazon                  | O teu modelo, carregado com o Image manager no Seller Central. A Amazon não cobra por isso     | Se a opção existe no teu país e na tua categoria                                                            |
| Pesquisa Google, através do Merchant Center | Uma ligação para um GLB ou glTF no feed de produtos, com 10 MB recomendados e 15 MB no máximo  | Só artigos para a casa e calçado vendidos nos Estados Unidos, no Canadá, na Austrália, no Japão ou na Índia |
| Um email ou um chat                         | Uma ligação para a página pública do teu modelo no Easy Render, com visualizador e botão de RA | Se tornaste o modelo público                                                                                |

As fontes são a [página da Amazon sobre 3D e RA](https://sell.amazon.com/tools/3d-ar), escrita para vendedores dos Estados Unidos, e a ajuda da Google sobre [onde aparecem os modelos 3D](https://support.google.com/merchants/answer/13675100) e [que ficheiro aceita](https://support.google.com/merchants/answer/13674896).

Guarda uma cópia tua de cada ficheiro que pagas. A [Modelry fechou em dezembro de 2026](https://www.cgtrader.com/blog/modelry-has-closed), e os visualizadores 3D da Modelry que as lojas tinham incorporado deixam de funcionar. Em [alternativas ao Sketchfab](/pt/guias/alternativas-ao-sketchfab) comparamos usar um visualizador alojado com servir o ficheiro a partir do teu próprio sítio.

## Formas de criar modelos 3D de produto

São quatro. Avaliamo-las por quatro critérios: se precisas do produto à mão, quanto do teu tempo levam, até que ponto os lados escondidos são fiéis e onde falham.

### Contratar um artista 3D

Um artista constrói o modelo a partir das tuas fotografias, desenhos e medidas. Não precisas do produto à mão, é o que mais tempo leva entre o briefing e a entrega e dá o resultado mais fiel, porque pode trabalhar com referências de todos os lados. Os orçamentos no Fiverr ou no Upwork variam com a complexidade da peça.

Veredicto: o caminho certo quando o modelo tem de ser exato, como um sofá vendido em três larguras, ou para o produto principal de uma campanha.

### Usar os ficheiros CAD do fabricante

Se vendes peças desenhadas por ti, a fábrica pode já ter ficheiros CAD ou SketchUp. A forma é exata, mas raramente estão prontos para a web: em geral precisam de texturas reais e de muito menos triângulos antes de carregarem bem num telemóvel.

Veredicto: vale a pena pedi-los primeiro se os desenhos forem teus. Conta com a limpeza, porque um ficheiro de fábrica pode ter muito mais pormenor do que os 100.000 triângulos do Scene Viewer.

### Digitalizar o produto

Aplicações de fotogrametria como a Polycam e o [RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide) constroem um modelo a partir de muitas fotografias sobrepostas. O RealityScan começa a processar a partir de 20 imagens e aceita até 300. Precisas da peça à mão e de espaço para andar à volta dela.

Veredicto: uma opção adequada para peças com textura que tens no armazém, como uma cadeira de rotim ou um aparador de carvalho. Falha em vidro, espelhos e metal polido.

### Gerá-lo com IA a partir de uma fotografia

Ferramentas de image-to-3D como o Meshy, o Tripo e o Easy Render partem de uma única imagem. É o único caminho quando tens a fotografia do fornecedor e não tens acesso à peça. A fotografia só mostra um lado, por isso confere as costas na pré-visualização antes de ficares com o modelo.

![Quatro renders do mesmo modelo de vaso de barro cinzento envelhecido com anéis em relevo, rodado um quarto de volta entre cada vista, sobre um chão cinzento](/blog/figures/3d-models-for-ecommerce/clay-vase-model-views.webp "O modelo do vaso de barro que o Easy Render criou a partir de uma fotografia de produto, renderizado no Blender 5.2.3 de quatro lados, a um quarto de volta. Objetos redondos e mate como este são o caso fácil.")

Veredicto: o caminho para um catálogo feito de fotografias de fornecedores. Cada caminho, com o que pede e onde falha, está em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

Contratar alguém ou partir de uma fotografia compara-se em [contratar um modelador 3D ou usar IA](/pt/comparacoes/modelador-3d-ou-ia). Duas das ferramentas são analisadas em [Meshy](/pt/comparacoes/meshy) e [Tripo](/pt/comparacoes/tripo). Para as outras ferramentas, vê [que gerador de modelos 3D com IA experimentar](/pt/guias/melhores-geradores-3d-com-ia).

## De uma fotografia de móvel à multimédia de produto na Shopify

Segue este processo repetível com um só produto antes de começares um lote. Os passos na Shopify seguem a [documentação da Shopify sobre multimédia de produto](https://help.shopify.com/en/manual/products/product-media/add-media).

1. Escolhe uma fotografia nítida a três quartos que mostre a peça inteira, pés incluídos. Guarda à parte as medidas reais do produto.
2. Carrega-a no Easy Render e vê a pré-visualização. Confere as costas, o número de pernas e os espaços vazios antes de criares o modelo completo.
3. Descarrega o GLB. Roda o ficheiro pronto e compara os detalhes visíveis com a fotografia de partida; rejeita um modelo errado, mesmo que a geração tenha corrido bem.
4. Na Shopify, abre Produtos, escolhe o produto e acrescenta o GLB na secção de multimédia, carregando um ficheiro novo. Espera que o processamento termine.
5. Confirma que o teu tema suporta multimédia 3D. Abre a loja verdadeira no telemóvel e no computador e verifica a textura, a rotação e o carregamento. Testa a RA à parte num telemóvel compatível.

Podes rodar o modelo da poltrona giratória mais acima nesta página antes de gerares o teu. Tem 24.268 triângulos e ocupa 680.936 bytes, medidos nesse ficheiro a 2 de dezembro de 2026. Usa-o como ficheiro de referência e passa na mesma cada modelo teu pelas mesmas verificações.

## Faz as contas por modelo utilizável, não por tarefa concluída

Regista cada tentativa, os créditos cobrados, os reembolsos e se o resultado passou na tua verificação do produto. Divide os créditos líquidos gastos pelo número de modelos aceites. Um modelo tecnicamente bem-sucedido mas com as costas ou as pernas erradas entra no custo, não na contagem de modelos aceites.

A geração completa normal custa {{renderCredits}} créditos; consulta os [preços atuais](/pt/precos) para a tua moeda e o teu plano. As edições e as operações adicionais podem ter orçamentos próprios. Se nenhum modelo passar, indica a despesa e zero modelos aceites, em vez de calcular um custo por modelo utilizável.

Para comparar esse número com um modelador ou com outra ferramenta, [quanto custa um modelo 3D de produto](/pt/guias/custo-modelo-3d-de-produto) soma as fotografias, as revisões e o tempo de verificação de cada modelo aprovado.

Para automatizar, o guia da API REST do Easy Render (em inglês e espanhol) inclui exemplos executáveis em Python e TypeScript, com consulta do estado. A integração MCP abre o mesmo processo aos agentes. Começa por um produto revisto e depois processa em lote as entradas que passam na tua verificação.

## Modelos 3D para lojas de mobiliário: por onde começar

Ordena os teus produtos antes de fazeres um único modelo. Avalia cada um com quatro perguntas: se as costas ou a profundidade importam, se o preço é alto o suficiente para o cliente hesitar, se te pedem mais ângulos e se as mensagens dos clientes revelam dúvidas sobre o aspeto.

Começa pelos cinco em que mais respostas forem afirmativas. Em geral são um aparador, uma poltrona giratória ou um candeeiro de pé cuja cúpula tenha uma forma distinta. Os artigos planos, como uma gravura emoldurada ou um tapete, ganham pouco com o 3D.

Depois testa os caminhos antes de te comprometeres. Passa um produto por dois deles, por exemplo uma digitalização com o telemóvel e um modelo de image-to-3D do mesmo candeeiro de mesa, e compara-os num telemóvel. Isso diz mais do que qualquer lista de funcionalidades.

Para um catálogo grande, vê as opções em lote e o preço por modelo. O Easy Render permite carregar um conjunto de fotografias de catálogo na tua biblioteca, ver uma pré-visualização grátis de cada uma e gerar só as que estão certas.

Um modelo só ajuda quem chega à ficha. [Como fazer com que encontrem os teus móveis no Google](/pt/guias/seo-para-lojas-de-moveis) explica esse passo e o que a Google diz sobre os modelos 3D.

## Como acrescentar 3D a uma loja, passo a passo?

Esta é a ordem que seguiríamos num primeiro lote:

1. Escolhe cinco produtos com as quatro perguntas acima.
2. Faz cada modelo pelo caminho que lhe serve.
3. Confere cada modelo: o número de pernas e portas, as costas, a textura em ecrã inteiro.
4. Ajusta cada ficheiro aos limites recomendados: texturas de 2048 píxeis ou menos, geometria comprimida se o visualizador o suportar.
5. Carrega-o com as ferramentas da própria plataforma, como a multimédia de produto da Shopify.
6. Abre cada página num iPhone e num telemóvel Android com dados móveis e experimenta a RA nos dois.
7. Mede durante quatro a seis semanas, como descrito acima, e depois decide o lote seguinte.

## Um exemplo: um aparador em nogueira

Imagina uma loja com três fotografias de fornecedor de um aparador em nogueira: frente, três quartos e um pormenor dos puxadores em latão. A fotografia a três quartos é a que deves usar no image-to-3D, porque mostra a profundidade e um painel lateral.

![Três fotografias de fornecedor de um aparador desenhadas como molduras: uma vista de frente sem profundidade, uma a três quartos que mostra a frente e um painel lateral, assinalada como a que deves usar, e um pormenor de um puxador](diagram:sideboard-photo-pick "Das três fotografias do fornecedor, só a de três quartos mostra o painel lateral, por isso a ferramenta tem menos profundidade para deduzir. Desenho para este exemplo, não um anúncio real.")

Verifica se as portas, as pernas e o veio da madeira foram bem reproduzidos. Confere os puxadores em latão com a fotografia de pormenor, porque as ferragens pequenas são o primeiro sítio onde qualquer método perde pormenor, e olha de perto para as costas, que a ferramenta nunca viu.

Depois carrega o GLB com as ferramentas da tua plataforma e abre a página num iPhone e num telemóvel Android antes de publicar. Na Shopify, o USDZ para o iPhone é criado automaticamente a partir do mesmo carregamento.

## O que corre mal quando uma loja acrescenta 3D?

A maior parte dos problemas só aparece num telemóvel real, e é para isso que existe o passo 6. Estes são os que deves procurar, com a solução de cada um.

| Sintoma                                         | Causa                                                                       | Solução                                                                                                                                                                |
| ----------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Não aparece o botão de RA num telemóvel Android | O Scene Viewer só carrega ficheiros por HTTPS, ou o telemóvel não o suporta | Serve o GLB por HTTPS e testa num segundo telemóvel                                                                                                                    |
| Não há RA num iPhone a partir do teu sítio      | Falta o USDZ, ou é servido com o tipo de conteúdo errado                    | Acrescenta o USDZ e serve-o como `model/vnd.usdz+zip`, o tipo que o [Safari procura](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) |
| A peça flutua acima do chão                     | A base do modelo está acima da origem                                       | Muda a origem para a base no Blender antes de exportar                                                                                                                 |
| A página fica lenta com dados móveis            | Texturas de 4096 píxeis ou geometria sem compressão                         | Texturas de 2048 ou 1024, e compressão Draco ou Meshopt onde o visualizador a suporte                                                                                  |
| O modelo parece escuro ou sujo em RA            | Sombras pintadas na textura, que o Scene Viewer desaconselha                | Usa uma textura sem sombras e põe Metallic a 0 se o material não o definir                                                                                             |
| O GLB não abre no Scene Viewer                  | Usa uma extensão glTF que o Scene Viewer não lista, como texturas WebP      | Exporta uma versão simples com texturas PNG ou JPEG                                                                                                                    |

## Quais são os limites dos modelos 3D no ecommerce?

Os produtos transparentes e refletores, como um jarro de vidro ou um candeeiro cromado, são difíceis para todos os métodos.

O 3D não substitui as fotografias. As plataformas continuam a usar imagens fixas nos resultados de pesquisa, nos anúncios e nas grelhas de categoria, por isso as bases da [fotografia de produto para ecommerce](/pt/guias/fotografia-de-produto-para-ecommerce) continuam a valer. Se crias parte dessas imagens com IA, lê [o que gerar e verificar](/pt/guias/fotografia-de-produto-com-ia).

## Perguntas frequentes

### Preciso de modelos 3D na minha loja online?

Não em todos os produtos: o 3D ajuda mais onde o cliente quer ver a profundidade e as costas, como cadeiras, sofás, aparadores e candeeiros. Para artigos planos ou muito simples, boas fotografias chegam. Começa por um punhado de produtos em que os clientes pedem mais ângulos e decide a partir daí, sem converter tudo de uma vez.

### De que formato de ficheiro 3D precisa uma loja online?

De dois, na maioria dos casos: GLB para a web e para RA no Android, e USDZ, o formato que o iPhone e o iPad abrem no AR Quick Look. A Shopify aceita qualquer um e converte cada modelo para que existam as duas versões. Se só tiveres um, o Blender ou o Reality Converter da Apple fazem o outro.

### Que tamanho deve ter o ficheiro de um modelo 3D de produto?

O suficiente para um telemóvel com dados móveis. O Scene Viewer da Google recomenda no máximo 10 MB, 100.000 triângulos e texturas de 2048 píxeis, com 30.000 a 50.000 triângulos como ideal. A Shopify aceita ficheiros até 500 MB e otimiza os que passam de 15 MB, mas um ficheiro mais leve carrega sempre mais depressa.

### Quanto custa um modelo 3D para ecommerce?

Depende do caminho. Os artistas orçamentam por modelo, segundo a complexidade, as aplicações de digitalização costumam cobrar uma subscrição e as ferramentas de IA cobram por modelo ou por mês. No Easy Render a pré-visualização é grátis e um modelo pronto custa {{renderCredits}} créditos ({{renderPrice}}); os créditos compram-se conforme as necessidades ou vêm no Pro, {{proCredits}} por mês por {{proPrice}}, como indica a [página de preços do Easy Render](/pt/precos).

### O cliente pode ver um produto 3D em RA?

Sim, na maioria dos telemóveis. O iPhone e o iPad abrem um USDZ no AR Quick Look, e o Android abre um GLB no Scene Viewer. Na Shopify, o tema acrescenta o botão de RA quando o produto tem um modelo 3D. Se juntares as medidas reais no separador Tamanho do Easy Render, a RA mostra a peça nesse tamanho.
