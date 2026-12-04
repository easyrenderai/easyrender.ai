---

group: usdz-file
topic: formats
title: "O que é um ficheiro USDZ? O AR Quick Look no iPhone"
description: "Um ficheiro USDZ é o formato 3D que o iPhone e o iPad abrem em RA: o que tem dentro, como o abrir e criar, e porque pode surgir com o tamanho errado."
date: 2026-11-17
updated: 2026-12-02
keyword: ficheiro usdz
author: Jorge Rodríguez
authorType: person
cta: Escolhe uma fotografia nítida de uma peça, uma mesa de apoio em carvalho ou um candeeiro de pé, e vê todos os ângulos antes de gastares um crédito.
---

Um ficheiro USDZ é um modelo 3D no formato Universal Scene Description da Pixar, o USD, dentro de um arquivo zip sem compressão. A Apple usa-o para o AR Quick Look: o iPhone e o iPad abrem um USDZ a partir do Safari, dos Ficheiros, do Mail ou das Mensagens e põem o objeto na divisão através da câmara. O Android não abre USDZ.

![Ilustração de um candeeiro de mesa em forma de cogumelo, aceso, ao lado de um telemóvel pousado na horizontal; a metade esquerda do candeeiro tem luz quente e a direita é argila cinzenta mate com uma malha branca em wireframe, sobre fundo escuro](/blog/illustrations/usdz-file/hero.webp "Ilustração, não um resultado do Easy Render: um candeeiro desenhado meio aceso, meio como malha de argila e wireframe, ao lado de um telemóvel.")

> **Escolhe o formato conforme o aparelho.** Usa USDZ para o Quick Look da Apple e guarda uma versão GLB para a web e para o Android. Testa o ficheiro exportado no telemóvel a sério.

## O que há dentro de um ficheiro USDZ?

O USD é o formato de cena que a Pixar criou para a produção de cinema. A [especificação USDZ](https://openusd.org/release/spec_usdz.html) descreve um arquivo zip sem qualquer compressão, com camadas USD e as imagens que usam. Cada ficheiro lá dentro começa num múltiplo de 64 bytes, para que o aparelho o leia no sítio, sem extrair nada.

![Um ficheiro USDZ desenhado como um arquivo zip guardado sem compressão, com uma camada USD que tem a malha e os materiais e as imagens de textura para que aponta](diagram:usdz-anatomy "O que a especificação USDZ descreve. Como nada vem comprimido, o iPhone lê cada parte diretamente do arquivo.")

As camadas USD têm duas codificações: .usda é texto que podes ler e .usdc é binário. As texturas costumam ser PNG ou JPEG. Quais estão num USDZ depende da ferramenta que o escreveu, e essa escolha decide quase todo o tamanho do ficheiro.

A Apple [apresentou o USDZ com o ARKit 2](https://www.apple.com/newsroom/2018/06/apple-unveils-arkit-2/) na WWDC de junho de 2018, para o iOS 12, juntamente com o AR Quick Look. Desde então, é o formato que os aparelhos Apple esperam para a realidade aumentada a partir de uma página web ou de uma mensagem.

## O que decide o tamanho de um ficheiro USDZ?

Duas escolhas da ferramenta que o escreve. A geometria escrita como texto, em .usda, ocupa várias vezes os bytes da mesma malha em binário .usdc, porque cada número vai escrito por extenso em algarismos. As texturas são a outra metade: um PNG sem perdas de uma textura fotográfica costuma ter várias vezes o tamanho de um JPEG da mesma imagem.

Os tipos de imagem que a especificação indica incluem PNG e JPEG, mas não WebP. Por isso, um GLB com texturas WebP vê as imagens convertidas a caminho do USDZ, e o formato que o conversor escolhe decide quanto crescem.

| Escolha no exportador | Ficheiro mais pequeno                                 | Ficheiro maior                  |
| --------------------- | ----------------------------------------------------- | ------------------------------- |
| Geometria             | Binário .usdc                                         | Texto .usda                     |
| Formato das texturas  | JPEG, a não ser que o modelo precise de transparência | PNG                             |
| Tamanho das texturas  | 1024 ou 2048 píxeis                                   | 4096 píxeis                     |
| Malha                 | Simplificada ao que o ecrã de um telemóvel mostra     | Cada triângulo de um scan denso |

Nenhuma destas opções é um erro, porque o Quick Look lê as duas codificações e os dois formatos de imagem. O tamanho importa na mesma: um ficheiro de vários megabytes demora mais a enviar pelas Mensagens e a carregar com dados móveis.

## Como vês o que há dentro de um USDZ?

Um USDZ é um zip, por isso `unzip -l mesa-de-apoio.usdz` lista cada ficheiro lá dentro com o seu tamanho. Vês logo se a geometria é .usda ou .usdc e se as texturas são PNG ou JPEG. Como a especificação pede que nada seja comprimido, os tamanhos listados são os reais.

Depois extrai uma cópia e abre a camada .usda principal num editor de texto. `metersPerUnit` e `upAxis` dizem com que tamanho o modelo vai aparecer e qual é o lado de cima, e uma linha de ancoragem diz se o Quick Look o põe numa superfície horizontal, como o chão, ou vertical, como uma parede.

O que pedir a um exportador: geometria binária .usdc, texturas JPEG a não ser que o modelo precise de transparência, e texturas de 2048 píxeis ou menos. Compara o resultado com o tamanho do GLB e abre-o no Quick Look de um Mac antes de o pores numa página.

## Visualizador USDZ: como se abre um ficheiro USDZ?

Depende do aparelho:

- iPhone e iPad: toca no ficheiro no Safari, na aplicação Ficheiros, no Mail ou nas Mensagens. O Quick Look abre-o com uma vista de objeto e uma vista de RA.
- Mac: seleciona-o no Finder e carrega na barra de espaços para uma pré-visualização Quick Look.
- Windows e Android: não há visualizador integrado. O [Blender 3.5 e versões posteriores](https://developer.blender.org/docs/release_notes/3.5/pipeline_assets_io/) importam USDZ, por isso podes abri-lo aí.

A [página do Quick Look da Apple](https://developer.apple.com/augmented-reality/quick-look/) indica o Safari, as Mensagens, o Mail, o News e as Notas entre as aplicações que abrem USDZ, a partir do iOS 12 ou do iPadOS 12. Se precisares do mesmo modelo no Android ou num navegador, usa a versão GLB. [O que é um ficheiro GLB](/pt/guias/ficheiro-glb) trata desse lado, e quando entregar o GLB como ficheiro único ou como glTF separado é o tema de [GLB ou glTF para entregar um modelo 3D](/pt/guias/glb-vs-gltf).

## Como funciona o AR Quick Look numa página web?

A página liga ao USDZ com `rel="ar"` à volta de uma imagem de pré-visualização, e o Safari junta a essa imagem um pequeno ícone de RA. O [guia do WebKit](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) mostra o código. Ao tocar na imagem, o modelo abre-se na divisão, sem instalar nenhuma aplicação.

A montagem tem quatro pormenores, e basta faltar um para deixar de funcionar:

1. Serve o USDZ por HTTPS com o tipo de conteúdo `model/vnd.usdz+zip`, que é o que o Safari procura.
2. Envolve uma imagem de pré-visualização numa ligação ao ficheiro: `<a rel="ar" href="mesa-de-apoio.usdz"><img src="mesa-de-apoio.jpg"></a>`.
3. Deixa dentro da ligação um único elemento, um `img` ou um `picture`, e mais nada.
4. Verifica o suporte com `a.relList.supports("ar")` e, onde der falso, mostra uma ligação de descarga normal.

O componente open source [model-viewer](https://modelviewer.dev/), da Google, trata dos dois sistemas com um só excerto de código: mostra um GLB na página e entrega ao iPhone um USDZ para o Quick Look.

![Dois caminhos para o AR Quick Look num iPhone, uma página do Safari com uma imagem de pré-visualização com o ícone de RA ou um ficheiro USDZ tocado nas Mensagens, no Mail ou nos Ficheiros, e ambos abrem a vista de objeto e a vista de RA](diagram:quick-look-path "Os dois caminhos acabam nas mesmas duas vistas.")

O AR Quick Look põe o modelo com o tamanho guardado no ficheiro. Se esse tamanho nunca foi medido, o objeto pode aparecer maior ou mais pequeno do que o verdadeiro, e o cliente pode sempre ajustá-lo com dois dedos. O Easy Render escreve nos ficheiros que serve as medidas que introduzes no separador Tamanho.

## Como se cria um ficheiro USDZ?

Há quatro caminhos comuns, que mudam no sítio onde correm e naquilo em que são bons.

| Ferramenta                    | Corre em            | Bom para                                                        | Atenção a                                            |
| ----------------------------- | ------------------- | --------------------------------------------------------------- | ---------------------------------------------------- |
| Reality Converter da Apple    | Mac                 | Verificar os materiais antes de exportar                        | Só Mac                                               |
| Blender 3.5 e posteriores     | Mac, Windows, Linux | Editar o modelo antes de exportar                               | Alguns materiais do Blender ficam mais planos em USD |
| O exportador USDZ do three.js | Qualquer navegador  | Sem servidor, e o USDZ corresponde sempre ao seu GLB            | Confere o tamanho e os materiais no Quick Look       |
| Shopify                       | O admin da tua loja | Converter cada modelo carregado para existirem um GLB e um USDZ | Quem decide o resultado é a Shopify, não tu          |

O Reality Converter [converte ficheiros como OBJ, glTF, FBX e USD](https://developer.apple.com/videos/play/wwdc2022/10141/) em USDZ. No Blender, usa Ficheiro, Exportar, Universal Scene Description e dá ao ficheiro a extensão .usdz.

O nosso veredicto: se editas modelos, exporta do Blender e confere o resultado no Quick Look de um Mac. Se vendes na Shopify, carrega o GLB e deixa-a criar o USDZ. Se tens um site feito por ti, uma exportação no navegador mantém um só ficheiro de origem, por isso compara o tamanho com o do GLB.

Para experimentar a via do navegador sem escrever código, o conversor 3D gratuito do Easy Render (por agora em inglês e espanhol) lê um GLB, escreve um USDZ e descarrega-o. O ficheiro é convertido no teu aparelho e nunca é carregado para um servidor.

Se partires de uma fotografia, algumas ferramentas de imagem para 3D exportam o USDZ juntamente com o GLB, dispensando a conversão. Os passos estão em [como criar um modelo 3D a partir de uma fotografia](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias).

O Easy Render entrega os dois ficheiros em cada modelo pronto. A pré-visualização dos ângulos não custa nada com uma conta gratuita, e o modelo final custa créditos, como indicam os [preços do Easy Render](/pt/precos).

A realidade aumentada está incluída: abre a peça no telemóvel e vê-a na tua casa.

## Um exemplo: uma mesa de apoio em carvalho num iPhone

Envia a ti próprio, pelas Mensagens, o USDZ de uma mesa de apoio em carvalho e toca nele. O Quick Look abre primeiro a vista de objeto, onde a rodas com um dedo. Passa para a RA, aponta a câmara para o chão, e a mesa aparece no sítio onde tocares.

Anda à volta dela e repara onde as pernas tocam no chão. Um modelo com a base ligeiramente desalinhada parece flutuar.

![Mesa redonda de madeira maciça como modelo 3D num visualizador, que pode ser rodada para conferir as pernas de todos os lados](/showcase/coffee-table.glb "Uma mesa redonda de madeira maciça que o Easy Render modelou a partir de uma só fotografia, mostrada aqui a partir do seu GLB: 16 228 triângulos. O USDZ sai deste mesmo GLB, por isso os dois coincidem sempre. Roda-a e vê onde as pernas tocam no chão.")

Depois confere o veio da madeira sob o teu próprio candeeiro, cuja luz é mais quente do que a de estúdio da fotografia original.

## O que corre mal num USDZ, e como se resolve?

A maior parte dos problemas de um USDZ está na forma como o ficheiro é servido ou no que o conversor escreveu. Esta é a lista a verificar, do que vês ao que tens de mudar.

| Sintoma                                                     | Causa                                                                               | Solução                                                             |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Tocar na ligação descarrega o ficheiro em vez de abrir a RA | A ligação não tem `rel="ar"`, ou o ficheiro é servido com o tipo de conteúdo errado | Acrescenta `rel="ar"` e serve o ficheiro como `model/vnd.usdz+zip`  |
| A imagem de pré-visualização não tem o ícone de RA          | A ligação tem mais de um elemento, ou o aparelho tem um iOS anterior ao 12          | Deixa um só `img` ou `picture` na ligação e testa num iPhone atual  |
| A peça parece enorme ou minúscula                           | O modelo foi exportado com as unidades erradas                                      | Verifica a escala no Blender, aplica-a e exporta de novo            |
| A peça flutua acima do chão                                 | A base do modelo está acima da sua origem                                           | Leva a origem para a base no Blender e exporta de novo              |
| As cores ficam mais planas do que no Blender                | Uma configuração de material que não passa para USD                                 | Confere no Quick Look de um Mac e simplifica o material             |
| As curvas parecem facetadas                                 | O GLB de origem não tinha normais                                                   | Acrescenta normais suavizadas ao GLB antes de o converter           |
| O ficheiro é grande demais para enviar                      | Geometria escrita como texto, texturas em PNG                                       | Exporta com geometria binária e texturas JPEG e compara os tamanhos |

## Do GLB ao USDZ: deves guardar os dois?

Os dois, se o modelo se destinar a uma ficha de produto. O GLB cobre a web e o Android, e o USDZ cobre a RA nos aparelhos Apple. A Shopify, por exemplo, aceita os dois como multimédia do produto e cria sozinha o que faltar.

Como converter o GLB para USDZ e manter o par alinhado, com um ficheiro mestre por revisão, está em [GLB para USDZ](/pt/guias/glb-vs-usdz).

O [guia sobre como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) explica de onde vêm os dois ficheiros, seja qual for o método. Para uma loja, [modelos 3D para ecommerce](/pt/guias/modelos-3d-para-ecommerce) explica que produtos compensam.

## Perguntas frequentes

### Posso abrir um ficheiro USDZ no Android?

Não de forma nativa, porque a RA do Android usa o Scene Viewer da Google, que lê ficheiros glTF e GLB, não USDZ. Para mostrar o mesmo modelo no Android, usa uma versão GLB. Se só tiveres o ficheiro da Apple, o Blender 3.5 ou posterior importa o USDZ e exporta um GLB, mas convém conferir os materiais a seguir.

### Posso converter um USDZ em GLB?

Sim. Importa o USDZ no Blender 3.5 ou posterior e exporta-o como glTF 2.0, no formato binário GLB. Confere o resultado num visualizador, porque o USD e o glTF descrevem as superfícies de forma diferente e algumas definições de material, como o verniz de uma madeira lacada, podem não passar exatamente iguais de um formato para o outro.

### Porque é que um modelo USDZ surge com o tamanho errado em RA?

O AR Quick Look usa o tamanho guardado no ficheiro. Se o modelo foi exportado com as unidades erradas, ou escalado no editor sem aplicar a escala, pode aparecer muito maior ou mais pequeno do que a peça real. Abre-o no Blender, aplica a escala, verifica as dimensões e exporta-o de novo.

### Porque é que um USDZ é maior do que o GLB de onde veio?

Quase sempre pelo que o conversor escreve. A geometria escrita como texto ocupa várias vezes os bytes do binário, e o USDZ não inclui o WebP entre os seus tipos de imagem, por isso uma textura WebP leve é convertida, muitas vezes num PNG bem maior. Exportar a geometria em .usdc binário e as texturas em JPEG volta a baixar o tamanho.

### O USDZ é o mesmo que o USD?

O USDZ é um pacote de USD. Uma cena USD pode ser um ficheiro de texto (.usda), um ficheiro binário (.usdc) ou vários ficheiros que se referenciam entre si. O USDZ junta essas camadas e as texturas num só ficheiro sem compressão, e é isso que o torna fácil de enviar por mensagem e de abrir num iPhone.
