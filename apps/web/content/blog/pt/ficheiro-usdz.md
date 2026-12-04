---

group: usdz-file
topic: formats
title: "O que é um ficheiro USDZ? O AR Quick Look no iPhone"
description: "Um ficheiro USDZ é o formato 3D que o iPhone e o iPad abrem em RA: o que tem dentro, como o abrir e criar, e porque pode surgir com o tamanho errado."
date: 2026-11-17
updated: 2026-11-30
keyword: ficheiro usdz
author: Jorge Rodríguez
authorType: person
cta: Escolhe uma fotografia nítida de uma peça, uma mesa de apoio em carvalho ou um candeeiro de pé, e vê todos os ângulos antes de gastares um crédito.
---

Um ficheiro USDZ reúne um modelo 3D no formato Universal Scene Description (USD) da Pixar e as respetivas texturas num zip sem compressão. O iPhone e o iPad abrem-no no AR Quick Look, a partir do Safari, dos Ficheiros, do Mail ou das Mensagens, para ver o objeto em realidade aumentada (RA). O Android não o abre de forma nativa.

## O que há dentro de um ficheiro USDZ?

O USD é o formato de cena que a Pixar criou para a produção de cinema. A [especificação USDZ](https://openusd.org/release/spec_usdz.html) descreve um ficheiro zip sem qualquer compressão, com as camadas USD e as imagens que usam, organizado para que o aparelho as leia diretamente, sem extrair nada.

A Apple [apresentou o USDZ com o ARKit 2](https://www.apple.com/newsroom/2018/06/apple-unveils-arkit-2/) na WWDC de junho de 2018, para o iOS 12, juntamente com o AR Quick Look. Desde então, é o formato que os aparelhos Apple esperam para a realidade aumentada a partir de uma página web ou de uma mensagem.

## Como se abre um ficheiro USDZ?

Depende do aparelho:

- iPhone e iPad: toca no ficheiro no Safari, na aplicação Ficheiros, no Mail ou nas Mensagens. O Quick Look abre-o com uma vista de objeto e uma vista de RA.
- Mac: seleciona-o no Finder e carrega na barra de espaços para uma pré-visualização Quick Look.
- Windows e Android: não há visualizador integrado. O [Blender 3.5 e versões posteriores](https://developer.blender.org/docs/release_notes/3.5/pipeline_assets_io/) importam USDZ, por isso podes abri-lo aí.

Se precisares do mesmo modelo no Android ou num navegador, usa a versão GLB. Quando entregar essa versão como ficheiro único ou como glTF separado é o tema de [GLB ou glTF para entregar um modelo 3D](/pt/guias/glb-vs-gltf).

## Como funciona o AR Quick Look numa página web?

A página liga ao USDZ com `rel="ar"` à volta de uma imagem de pré-visualização, e o Safari junta a essa imagem um pequeno ícone de RA. O [guia do WebKit](https://webkit.org/blog/8421/viewing-augmented-reality-assets-in-safari-for-ios/) mostra o código. Ao tocar na imagem, o modelo abre-se na divisão, sem instalar nenhuma aplicação.

A montagem tem quatro pormenores, e basta faltar um para deixar de funcionar:

1. Serve o USDZ por HTTPS com o tipo de conteúdo `model/vnd.usdz+zip`, que é o que o Safari procura.
2. Envolve uma imagem de pré-visualização numa ligação ao ficheiro: `<a rel="ar" href="mesa.usdz"><img src="mesa.jpg"></a>`.
3. Deixa dentro da ligação um único elemento, um `img` ou um `picture`, e mais nada.
4. Verifica o suporte com `a.relList.supports("ar")` e, onde der falso, mostra uma ligação de descarga normal.

O componente open source [model-viewer](https://modelviewer.dev/), da Google, trata dos dois sistemas com um só excerto de código: mostra um GLB na página e entrega ao iPhone um USDZ para o Quick Look.

A visualização em RA serve para observar o aspeto da peça. Não substitui as medidas tiradas no objeto e indicadas na ficha do produto.

## Como se cria um ficheiro USDZ?

O Reality Converter da Apple, uma aplicação gratuita para Mac, [converte ficheiros como OBJ, glTF, FBX e USD](https://developer.apple.com/videos/play/wwdc2022/10141/) em USDZ e deixa verificar os materiais antes de exportar. O Blender 3.5 e versões posteriores exportam USDZ diretamente.

Se partires de uma fotografia, algumas ferramentas de image-to-3D exportam o USDZ juntamente com o GLB, dispensando a conversão. Os passos estão em [como criar um modelo 3D a partir de uma fotografia](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias).

O Easy Render entrega os dois ficheiros em cada modelo pronto. A pré-visualização dos ângulos não custa nada com uma conta gratuita, e o modelo final custa créditos, como indicam os [preços do Easy Render](/pt/precos).

A realidade aumentada está incluída: podes abrir a peça no telemóvel e vê-la na tua casa. O modelo mostra a forma e os materiais, por isso as medidas da peça devem constar da ficha do produto.

## Um exemplo: uma mesa de apoio em carvalho num iPhone

Envia a ti próprio, pelas Mensagens, o USDZ de uma mesa de apoio em carvalho e toca nele. O Quick Look abre primeiro a vista de objeto, onde o rodas com um dedo. Passa para a RA, aponta a câmara para o chão, e a mesa aparece no sítio onde tocares.

Anda à volta dela e repara onde as pernas tocam no chão. Um modelo com a base ligeiramente desalinhada parece flutuar.

![Mesa redonda de madeira maciça como modelo 3D num visualizador, que pode ser rodada para conferir as pernas de todos os lados](/showcase/coffee-table.glb "Uma mesa redonda de madeira maciça que o Easy Render modelou a partir de uma fotografia, mostrada aqui a partir do GLB. O Easy Render cria o USDZ para descarregar a partir deste mesmo GLB, no teu navegador. Roda-a e vê onde as pernas tocam no chão.")

Depois confere o aspeto do veio da madeira sob a luz mais quente de um candeeiro, diferente da luz de estúdio da fotografia original.

## Do GLB ao USDZ: deves guardar os dois?

Os dois, se o modelo se destinar a uma ficha de produto. O GLB cobre a web e o Android, e o USDZ cobre a RA nos aparelhos Apple. A Shopify, por exemplo, aceita os dois como multimédia do produto.

O [guia sobre como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) explica de onde vêm os dois ficheiros, seja qual for o método. Para uma loja, [modelos 3D para ecommerce](/pt/guias/modelos-3d-para-ecommerce) explica que produtos compensam.

## Perguntas frequentes

### Posso abrir um ficheiro USDZ no Android?

Não de forma nativa, porque a RA do Android usa o Scene Viewer da Google, que lê ficheiros glTF e GLB, não USDZ. Para mostrar o mesmo modelo no Android, usa uma versão GLB. Se só tiveres o ficheiro da Apple, o Blender 3.5 ou posterior importa o USDZ e exporta um GLB, mas convém conferir os materiais a seguir.

### Posso converter um USDZ em GLB?

Sim: importa o USDZ no Blender 3.5 ou posterior e exporta-o como glTF 2.0, no formato binário GLB. Confere o resultado num visualizador, porque o USD e o glTF descrevem as superfícies de forma diferente e algumas definições de material, como o verniz de uma madeira lacada, podem não passar exatamente iguais de um formato para o outro.

### A visualização em RA substitui as medidas da peça?

Não: usa a RA para observar o aspeto de um objeto numa divisão. Um modelo gerado a partir de uma fotografia não permite obter as dimensões da peça. Consulta as medidas tiradas diretamente no objeto e indicadas na ficha do produto antes de decidires onde o colocar.

### O USDZ é o mesmo que o USD?

O USDZ reúne os ficheiros de uma cena USD num único pacote. Uma cena USD pode ser um ficheiro de texto (.usda), um ficheiro binário (.usdc) ou vários ficheiros interligados. O USDZ junta as camadas e as texturas num zip sem compressão, fácil de enviar por mensagem e de abrir num iPhone.

### O Blender exporta ficheiros USDZ?

Sim, desde o Blender 3.5. Usa Ficheiro, Exportar, Universal Scene Description e dá ao ficheiro a extensão .usdz. Confere a exportação no Quick Look de um Mac ou de um iPhone, porque algumas configurações de material do Blender não passam para USD e podem ficar mais planas ou com outra cor do que na vista do programa.
