---

group: "augmented-reality-furniture"
topic: stores
title: "Realidade aumentada para móveis: o que testar"
description: "Testa o modelo de um móvel em realidade aumentada no iPhone e no Android: o código QR, a orientação, o apoio no chão e o regresso à página de produto."
date: 2026-12-01
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "realidade aumentada móveis"
cta: "Começa com uma fotografia nítida de uma mesa ou de um cadeirão, vê a pré-visualização gratuita dos ângulos e testa o modelo em dois telemóveis antes dos teus clientes."
---

A realidade aumentada deixa o comprador pousar o modelo 3D de uma cadeira ou mesa no próprio chão, com a câmara do telemóvel. Antes de a ofereceres, testa um produto do início ao fim: o botão ou o código QR, o visualizador no iPhone e no Android, o apoio no chão e o regresso à página de produto.

![Ilustração de um cadeirão, a metade esquerda em cinzento sólido e a direita em argila cinzenta mate coberta por uma fina malha branca, sobre fundo escuro](/blog/illustrations/augmented-reality-furniture/hero.webp "Ilustração, não um resultado do Easy Render: um cadeirão desenhado metade como forma sólida e metade como malha de argila.")

> **Começa onde o comprador começa.** Abre a página de produto como visitante, no dispositivo que um cliente usaria, e segue o mesmo botão ou código QR que ele vai ver.

## O que mostra a realidade aumentada a quem compra um móvel?

Mostra a peça na sala dele: a forma, o acabamento e o aspeto ao lado do sofá que já tem. O telemóvel encontra o chão, pousa o modelo e o comprador dá a volta à peça ou mexe-a com o dedo.

Num modelo do Easy Render, o comprador vê a peça em tamanho real quando o vendedor junta a largura, a profundidade ou a altura dela no separador Tamanho. Sem essas medidas, o modelo abre com um tamanho arbitrário e o comprador ajusta-o com dois dedos.

Se ainda não sabes se é disto que a tua loja precisa, [o guia da realidade aumentada no retalho](/pt/guias/realidade-aumentada-no-retalho) compara esta forma de RA com as outras que as lojas usam, com a fonte de cada exemplo.

## Que caminho de realidade aumentada abre em cada telemóvel?

Cada plataforma tem o seu visualizador nativo, e cada um quer o seu ficheiro. O [AR Quick Look](https://developer.apple.com/quick-look-gallery/) da Apple abre ficheiros USDZ a partir do Safari no iPhone e no iPad. O [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) da Google abre ficheiros GLB ou glTF nos telemóveis Android compatíveis com o ARCore, os Google Play Services para RA.

| Caminho no dispositivo                          | Ficheiro que abre | O que verificar primeiro                                                          |
| ----------------------------------------------- | ----------------- | --------------------------------------------------------------------------------- |
| iPhone ou iPad, Safari, Quick Look              | USDZ              | O ficheiro abre, mantém o acabamento e fica virado para o lado certo              |
| Telemóvel Android com ARCore, Scene Viewer      | GLB ou glTF       | O modelo carrega a partir de uma ligação pública, sem início de sessão pelo meio  |
| Chrome no Android com WebXR                     | GLB               | A sessão começa dentro da página e fecha de volta para ela                        |
| Computador ou telemóvel sem realidade aumentada | Nenhum            | As fotografias, as medidas escritas e os controlos de compra continuam ao alcance |

A maioria das lojas não chama estes visualizadores à mão. O componente de código aberto [model-viewer](https://modelviewer.dev/examples/augmentedreality/) mostra um GLB na página e, com `ar-modes="webxr scene-viewer quick-look"`, passa-o ao caminho que o telemóvel suportar. No iPhone precisa de um USDZ: um ficheiro separado indicado em `ios-src`, ou um que o model-viewer cria a partir do GLB quando se toca no botão.

Por isso, testa a configuração que vais mesmo publicar. Um USDZ separado pode deixar de coincidir com o GLB depois de uma edição, e um convertido depende do conversor. O [ficheiro USDZ](/pt/guias/ficheiro-usdz) explica o lado da Apple, e o [ficheiro GLB](/pt/guias/ficheiro-glb) trata do ficheiro que o Android e a web leem.

## Passo 1: testa a página de produto no computador

Abre a página do modelo num computador e confirma que o modelo no navegador, o nome do produto e o código QR correspondem à ficha. Se houver variantes, muda a cor ou o acabamento na loja e volta a olhar. Um código QR que abre sempre o carvalho predefinido quando o comprador escolheu nogueira é o deslize mais comum.

![Navegador de computador com o modelo de uma mesa de madeira e um código QR ao lado](/blog/figures/augmented-reality-furniture/desktop-en.webp "A página pública de um modelo do Easy Render num navegador de computador, com a interface em inglês. A mesa roda em 3D, e o código QR abre a mesma página no telemóvel.")

Depois lê o código QR com a câmara de um telemóvel e confirma o endereço antes de o abrires. Deve levar o produto e a variante, e tem de abrir sem início de sessão, porque nem o Quick Look nem o Scene Viewer conseguem carregar um ficheiro que esteja por trás de um.

O mesmo link funciona em papel se venderes a lojas. O tamanho de impressão e a margem branca do código estão em [como pôr um código QR por peça no catálogo para revendedores](/pt/guias/catalogo-por-grosso). Para uma etiqueta, uma caixa ou uma montra, [como imprimir um código QR de realidade aumentada](/pt/guias/codigo-qr-realidade-aumentada) explica o tamanho, o papel e o teste a fazer antes.

## Passo 2: abre a página no telemóvel

No telemóvel, a página mostra primeiro o modelo no navegador e um botão para abrir a câmara. Nas páginas públicas de modelo do Easy Render, o botão Ver na tua casa fica por baixo do modelo. Num telemóvel que ainda não abriu o site em português, a página surge em inglês e o botão diz View in your room.

![A mesma mesa de madeira num navegador com largura de telemóvel, com um botão View in your room por baixo](/blog/figures/augmented-reality-furniture/phone-en.webp "A página pública de um modelo do Easy Render num navegador à largura de um telemóvel, com a interface em inglês, antes de abrir o visualizador nativo de realidade aumentada.")

Confirma que o botão aparece num telemóvel com realidade aumentada e que fica escondido, ou dá lugar às fotografias, num que não a tem. Depois toca nele num iPhone com Safari e num telemóvel Android com Chrome, porque são esses os dois caminhos que a maioria dos compradores vai seguir.

## Passo 3: verifica a peça quando a câmara abre

Escolhe um chão livre e com boa luz, e toma nota por escrito de cada dispositivo que testas. Estas são as verificações, pela ordem em que as vais encontrar:

1. Aponta o telemóvel para o chão e espera que o visualizador o encontre. Uma sala escura ou um chão liso e brilhante podem impedi-lo de encontrar qualquer superfície.
2. Pousa a peça e compara a frente com a fotografia do produto. Deve ficar virada para ti, e não mostrar o lado ou as costas.
3. Olha para os pés de baixo. Todos devem tocar no chão, sem folga e sem nenhum enterrado.
4. Dá a volta à peça e procura uma inclinação, um painel traseiro em falta ou um acabamento que muda com a luz da sala.
5. Fecha o visualizador e confirma que voltas à mesma página de produto, com a mesma variante ainda escolhida.

Anota o telemóvel, o navegador, a variante e o que viste em cada teste. Uma gravação de ecrã curta de qualquer falha poupa muitas suposições mais tarde.

## O que corre mal, e porquê?

A maioria das falhas em realidade aumentada vem do ficheiro, não do telemóvel. A [especificação glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define as regras que qualquer GLB segue: +Y é para cima, a frente do modelo fica virada para +Z e uma unidade é um metro.

| O que vês                                    | Causa habitual                                                         | O que corrigir                                                                                                                     |
| -------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| A peça aparece virada de lado                | A frente do modelo não estava virada para +Z na exportação             | Roda-o no Blender, aplica a rotação e exporta outra vez                                                                            |
| Os pés flutuam acima do chão                 | O ponto mais baixo do modelo está acima da origem                      | Move o modelo para a base ficar à altura zero                                                                                      |
| A peça parece minúscula ou enorme            | O modelo não tem medidas, ou as unidades estavam erradas na exportação | Num modelo do Easy Render, junta as medidas no separador Tamanho; noutro, verifica a escala no Blender, aplica-a e exporta de novo |
| O acabamento muda de um telemóvel para outro | O USDZ e o GLB saíram de versões diferentes do modelo                  | Gera o USDZ a partir do GLB atual e volta a testar os dois                                                                         |
| Abre a cor errada                            | O código QR ou o botão aponta para a variante predefinida              | Associa cada variante ao seu modelo e à sua ligação                                                                                |
| A câmara nunca encontra o chão               | Pouca luz, um chão liso e brilhante, ou um telemóvel sem suporte de RA | Testa com luz do dia num chão com textura e mantém as fotografias como alternativa                                                 |

Para o GLB e o USDZ mostrarem sempre o mesmo acabamento, [GLB para USDZ](/pt/guias/glb-vs-usdz) explica a regra de um ficheiro mestre por revisão e como converter.

Para ler um ficheiro antes de o publicares, arrasta o GLB para o visualizador 3D online do Easy Render, uma página em inglês. Abre o modelo no navegador sem o carregar para nenhum servidor, por isso vês para onde está virado e se a base assenta direita.

## Como volta o comprador à página de produto?

A viagem de regresso é onde a realidade aumentada de móveis perde gente. Os dois visualizadores nativos abrem fora da página, por isso o comprador tem de encontrar o caminho de volta ao produto certo, com a variante certa, para comprar.

O Quick Look e o Scene Viewer oferecem cada um uma ajuda. O Quick Look pode mostrar uma faixa com a tua própria chamada à ação, como Adicionar ao carrinho, definida na ligação para o USDZ. O Scene Viewer aceita um `title` para o modelo e um `link` que junta um botão de regresso a uma página à tua escolha.

Seja qual for o suporte da tua plataforma, testa que o comprador consegue fechar o visualizador, juntar a peça ao carrinho e pagar sem voltar a carregar o modelo. Se isso exigir mais do que um toque a partir da vista da câmara, corrige-o antes de juntares a realidade aumentada ao produto seguinte.

## O que a realidade aumentada não diz ao comprador

A realidade aumentada mostra um modelo, não a peça em si. A luz da sala muda a forma como um acabamento se vê, um ecrã de telemóvel desvia as cores, e o modelo só é tão fiel quanto o ficheiro que está por trás.

Antes de publicares um modelo, roda-o e compara as costas e a base com a peça real. Como cada método chega a um modelo está em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

O resto da página, das medidas desenhadas ao prazo de entrega, está em [ficha de produto de móveis](/pt/guias/ficha-de-produto-de-moveis).

No Easy Render, a pré-visualização dos ângulos é gratuita com uma conta, e o custo de um modelo concluído está nos [preços do Easy Render](/pt/precos). Mantém na página, para todos os compradores, as fotografias originais, as medidas escritas e a lista de materiais. A realidade aumentada junta-se a elas e nunca as substitui.

## Perguntas frequentes

### As fotografias originais e as medidas continuam a contar?

Sim. A realidade aumentada mostra como uma peça pode ficar numa sala, mas são as fotografias e a largura, a profundidade e a altura medidas que o comprador confirma antes de encomendar. Mantém-nas ligadas à variante escolhida, com a unidade em cada valor, e visíveis para quem tem um telemóvel que não abre realidade aumentada.

### Posso testar a realidade aumentada de móveis num navegador de computador?

Em parte. O computador mostra se o modelo carrega no navegador, se o nome do produto está certo e se o código QR abre a página correta. Pousar a peça num chão exige um telemóvel real, por isso repete as verificações da câmara num iPhone com Safari e num Android com Chrome antes de mostrares a funcionalidade aos clientes.

### Que ficheiro precisa cada telemóvel para a realidade aumentada?

O iPhone ou o iPad precisam de um USDZ, que o AR Quick Look abre a partir do Safari. Um telemóvel Android com ARCore precisa de um GLB ou glTF, que o Scene Viewer ou o WebXR do Chrome abrem. Mantém um GLB mestre, gera o USDZ a partir dele e testa os dois depois de cada alteração.

### O que deve ver o comprador se o telemóvel não abrir realidade aumentada?

A mesma página de produto, sem nada em falta. Mantém visíveis as fotografias originais, as medidas e as opções do produto, e mostra o visualizador 3D do navegador se o telemóvel o conseguir carregar. Depois confirma que o comprador continua a poder escolher uma variante e juntá-la ao carrinho sem nunca abrir a câmara.
