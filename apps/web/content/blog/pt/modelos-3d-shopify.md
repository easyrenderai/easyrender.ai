---

group: "shopify-3d-models"
topic: stores
title: "Como adicionar modelos 3D a produtos na Shopify"
description: "Modelos 3D na Shopify: formatos e tamanhos aceites, passos para carregar o ficheiro, verificação do tema e abertura do modelo em realidade aumentada."
date: 2026-11-20
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "modelos 3D Shopify"
cta: "Carrega a fotografia de um produto, vê gratuitamente a pré-visualização dos ângulos e junta depois o GLB a um produto Shopify em rascunho."
---

Para adicionar um modelo 3D a um produto na Shopify, carrega um ficheiro GLB ou USDZ na secção de multimédia do produto, no painel de administração. A Shopify aceita ficheiros até 500 MB e otimiza automaticamente qualquer modelo acima de 15 MB. O tema tem de suportar multimédia 3D, e uma fotografia nítida deve continuar em primeiro lugar na galeria.

![Uma caixa de envio aberta desenhada metade em cartão verde e metade em argila cinzenta mate com uma malha branca, sobre fundo escuro](/blog/illustrations/shopify-3d-models/hero.webp "Ilustração, não um resultado do Easy Render: uma caixa de envio aberta, desenhada em cartão verde de um lado e como malha de argila do outro.")

## O que aceita a Shopify para modelos 3D?

As regras estão na página da Shopify sobre os [tipos de multimédia de produto](https://help.shopify.com/en/manual/products/product-media/product-media-types), que verificámos a 30 de novembro de 2026. Cabem numa tabela, por isso tem-na à mão enquanto preparas os ficheiros.

| Multimédia | Formatos                                   | Limite por ficheiro                        | Nota                                                         |
| ---------- | ------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------ |
| Modelo 3D  | GLB, USDZ                                  | 500 MB                                     | Os ficheiros acima de 15 MB são otimizados automaticamente   |
| Imagem     | PNG, JPEG, WebP, HEIC, GIF, TIFF, BMP, SVG | 20 MB, até 5000 × 5000 px ou 25 megapíxeis | PNG e, a seguir, JPEG servem para quase todas as fotografias |
| Vídeo      | MP4, MOV, WebM                             | 1 GB, até 10 minutos e 4K                  | Chega ao cliente em MP4 ou HLS                               |

Um produto aceita até 250 elementos de multimédia no total, entre imagens, vídeos e modelos 3D, segundo o [guia da Shopify para adicionar multimédia](https://help.shopify.com/en/manual/products/product-media/add-media). O primeiro é o elemento em destaque e aparece nas coleções, no carrinho e no checkout.

A [documentação para programadores da Shopify sobre multimédia de produto](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) indica que os modelos 3D são servidos como GLB na web e como USDZ para realidade aumentada em iOS. O GLB é o ficheiro que os navegadores mostram, e um [ficheiro USDZ](/pt/guias/ficheiro-usdz) é o formato da Apple para realidade aumentada no iPhone e no iPad.

## O que verificar antes de carregar o ficheiro?

Escolhe um produto existente com fotografias nítidas e um modelo que já tenhas aberto. Abre o GLB num visualizador independente e roda-o até veres as costas e a base. Verifica a orientação, as superfícies e as texturas, e anota o tamanho do ficheiro.

A orientação é a surpresa mais comum. A [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define +Y como cima e põe a frente do modelo virada para +Z, por isso um ficheiro exportado com outra convenção aparece deitado no visualizador.

![O GLB da poltrona giratória construído pelo Easy Render, reaberto no Blender numa vista cinzenta neutra](/blog/figures/shopify-3d-models/chair-inspection.webp "O GLB da poltrona giratória construído pelo Easy Render, reaberto no Blender numa vista cinzenta neutra para verificar a forma e a orientação antes de o carregar.")

O tamanho decide quanto tempo o cliente espera. A Shopify otimiza tudo o que passe de 15 MB, mas, se reduzires o ficheiro antes, escolhes tu o que muda. A diferença entre um GLB e a versão em vários ficheiros está em [GLB ou glTF](/pt/guias/glb-vs-gltf).

| O que verificas                             | Onde verificas                              |
| ------------------------------------------- | ------------------------------------------- |
| Orientação e texturas do GLB original       | Visualizador independente antes de carregar |
| Tamanho do ficheiro face ao limite de 15 MB | Gestor de ficheiros antes de carregar       |
| Se o processamento terminou                 | Secção de multimédia do produto em rascunho |
| Miniatura e posição na galeria              | Pré-visualização do tema para o produto     |

## Como adicionar o modelo no painel da Shopify?

1. No painel de administração da Shopify, abre **Produtos** e escolhe um produto. Para o primeiro teste, duplica-o e põe a cópia em **Rascunho**, porque um produto em rascunho deixa de estar à venda.
2. Na secção de multimédia, carrega o ficheiro GLB ou USDZ com o botão de carregamento ou arrasta-o para a secção. Na aplicação móvel da Shopify, o ícone + da mesma secção adiciona multimédia.
3. Espera que o processamento termine e guarda o produto.
4. Arrasta uma fotografia nítida para a primeira posição. Esse elemento em destaque aparece nas coleções, no carrinho e no checkout, onde um modelo que roda não ajuda.
5. Abre a pré-visualização do produto, seleciona o modelo na galeria e roda-o até às costas e à base.

Se a Shopify recusar o carregamento, compara primeiro o formato e o tamanho com a tabela acima. Depois volta a abrir o ficheiro no visualizador, porque um GLB que não abre aí também não será processado pela Shopify.

Se não sabes que produtos ainda não têm modelo, um assistente de IA pode dar-te a lista. [Que servidor MCP da Shopify ligar](/pt/guias/shopify-mcp) explica como fazê-lo só com acesso de leitura. Quem carrega o GLB continuas a ser tu, com os passos acima.

## O teu tema mostra modelos 3D?

O carregamento pode correr bem e a loja continuar sem mostrar nada. A [página da Shopify sobre multimédia de produto](https://help.shopify.com/en/manual/products/product-media) diz que é preciso um tema que suporte modelos 3D e vídeos, e que as versões antigas de alguns temas têm de ser atualizadas.

Procura «multimédia de produto» ou «modelos 3D» nas funcionalidades do tema antes de culpar o ficheiro. Um modelo de página de produto personalizado ou muito alterado pode mostrar só imagens, por isso testa esse modelo e não o modelo predefinido do tema.

| O que acontece                                              | Onde ver                                                        |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| O carregamento é recusado                                   | Formato e limites do ficheiro                                   |
| Abre no painel mas não aparece na loja                      | Suporte do tema para multimédia 3D e a versão dele              |
| O visualizador funciona, mas a realidade aumentada não abre | O dispositivo, o navegador e o ficheiro processado              |
| O modelo aparece antes da fotografia principal              | A ordem na secção de multimédia                                 |
| O acabamento muda ao abrir o modelo                         | Compara o original com o ficheiro processado sob luz semelhante |
| O modelo é lento no telemóvel                               | O tamanho transferido e o tempo até se conseguir rodar          |

## Como abre o cliente o modelo em realidade aumentada?

No iPhone e no iPad, um tema compatível passa o modelo ao [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/), o visualizador da Apple para USDZ. No Android, a realidade aumentada passa pelo Scene Viewer da Google, quando o tema a oferece.

Testa o percurso completo, não só a abertura. Quem abre a realidade aumentada deve voltar à ficha com a variante que escolheu, sem recarregar a página. Para saberes que nome dão outras lojas ao botão de RA, vê estes [exemplos de realidade aumentada em lojas](/pt/guias/realidade-aumentada-no-retalho).

| Sessão                                    | Resultado esperado                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| Computador, pré-visualização de visitante | Aparece a fotografia principal e o modelo pode rodar                     |
| Telemóvel, sessão nova                    | O modelo carrega quando é selecionado e é possível voltar às fotografias |
| Dispositivo Apple compatível              | O Quick Look abre onde estiver ativo e volta à ficha                     |

## E se tiveres fotografias mas não tiveres modelo?

Quase todos os catálogos começam só com fotografias. [Como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os caminhos, de um artista 3D à fotogrametria e a um modelo criado a partir de uma única fotografia de produto.

O Easy Render constrói um modelo a partir de uma fotografia. A pré-visualização dos ângulos é gratuita com uma conta gratuita, e um modelo concluído custa {{renderCredits}} créditos, como indicam os [preços do Easy Render](/pt/precos). Cada modelo concluído descarrega-se em GLB e em USDZ, com OBJ, FBX e BLEND como exportações extra, por isso o GLB ou o USDZ segue diretamente para a secção de multimédia.

Para um catálogo inteiro, a aplicação Easy Render para Shopify funciona de outra forma: cria os modelos a partir das fotografias dos produtos e acrescenta, através de um bloco do tema, um botão «View in your room» e um código QR. O acesso é por convite e exige um tema Online Store 2.0.

A Shopify não tem um campo nativo de medidas que a aplicação leia. Junta a largura, a profundidade ou a altura de cada peça no separador Tamanho do Easy Render antes de descarregares o GLB ou de publicares o botão, para a realidade aumentada mostrar a peça à escala dessas medidas.

O que o 3D acrescenta a uma ficha de produto, e onde as fotografias continuam a fazer o trabalho, está em [modelos 3D para ecommerce](/pt/guias/modelos-3d-para-ecommerce).

## Perguntas frequentes

### Que formatos de ficheiro 3D aceita a Shopify?

A Shopify aceita GLB e USDZ para modelos 3D, até 500 MB por ficheiro, e otimiza automaticamente os que passam de 15 MB. As imagens vão até 20 MB e os vídeos até 1 GB. Um produto aceita até 250 elementos de multimédia no total, contando imagens, vídeos e modelos 3D.

### Todos os temas da Shopify mostram 3D?

Não. A Shopify exige um tema que suporte modelos 3D e vídeos, e algumas versões antigas têm de ser atualizadas primeiro. Um modelo de página de produto personalizado também pode mostrar só imagens, por isso abre um rascunho no telemóvel e confirma que o modelo abre a partir da galeria e que consegues voltar às fotografias.

### Devo substituir a fotografia principal pelo modelo?

Não. Mantém uma fotografia nítida em primeiro lugar e coloca o modelo depois das imagens que explicam o produto mais depressa. O primeiro elemento aparece também nas coleções, no carrinho e no checkout. No telemóvel, seleciona o modelo, roda-o e confirma que voltas às fotografias sem recarregar a página.

### Porque é que o modelo parece diferente depois de carregado?

A Shopify otimiza a geometria e as texturas dos ficheiros acima de 15 MB, procurando manter o aspeto. Compara o modelo processado com o original sob uma luz semelhante. Se algo mudou, reduz o ficheiro abaixo de 15 MB, para decidires o que é simplificado, e volta a carregá-lo.
