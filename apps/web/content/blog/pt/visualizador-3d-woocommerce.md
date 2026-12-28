---

group: "woocommerce-3d-models"
topic: stores
title: "Como adicionar um visualizador 3D ao WooCommerce"
description: "Junta um visualizador 3D de produto ao WooCommerce a partir de um GLB, ou cria os modelos com as fotografias e acrescenta um botão com código QR."
date: 2026-11-29
updated: 2026-12-28
author: Jorge Rodríguez
authorType: person
keyword: "visualizador 3D WooCommerce"
cta: "Carrega a fotografia de um produto da tua loja WooCommerce e confirma a pré-visualização gratuita dos ângulos antes de ligares o catálogo inteiro."
---

Há duas formas de pôr um visualizador 3D de produto no WooCommerce. Se já tens um GLB, carrega-o com uma extensão de visualizador ou com um elemento model-viewer no modelo da página de produto. Se só tens fotografias, o conector do Easy Render cria os modelos e acrescenta um botão Ver na tua casa e um código QR.

![Um moinho de café redondo desenhado metade no acabamento creme e cinzento e metade em argila cinzenta mate com uma malha branca, sobre fundo escuro](/blog/illustrations/woocommerce-3d-models/hero.webp "Ilustração, não um resultado do Easy Render: um moinho de café desenhado no acabamento real de um lado e como malha de argila do outro.")

> **Testa o passo seguinte do comprador.** Quem visita a loja tem de conseguir sair do visualizador, escolher a opção certa e juntá-la ao carrinho sem andar à procura do botão.

## Que configuração serve a tua loja?

Parte do que já tens. Uma loja com ficheiros GLB prontos precisa de uma forma de os mostrar, e uma loja só com fotografias precisa primeiro dos modelos.

| Ponto de partida                             | Integração                                    | O que verificar primeiro                                                        |
| -------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------- |
| Um GLB e um visualizador gerido no painel    | Uma extensão de visualizador para WooCommerce | Se aceita o carregamento e onde aparece o visualizador                          |
| Um GLB e um modelo de página que tu manténs  | Um visualizador web como o model-viewer       | URL públicos dos ficheiros, layout no telemóvel e carregamento                  |
| Fotografias de produto e ainda nenhum modelo | O conector do Easy Render                     | O número de produtos e o total de créditos no botão, depois a página de produto |

Os dois primeiros caminhos põem um modelo que roda dentro da página de produto. O conector deixa a galeria como está e acrescenta um botão por baixo do bloco de compra, que abre o modelo numa página própria de 3D e realidade aumentada.

A [documentação do Arty para WooCommerce](https://woocommerce.com/document/arty-3dmodelviewer/) é um exemplo de uma extensão que aceita GLB e deixa definir a posição e a altura do visualizador. Exige uma conta e uma subscrição Arty. Confirma a extensão exata que vais instalar, sobretudo se o produto tiver várias variantes.

## Se já tens um GLB

1. Escolhe um produto existente numa cópia de testes da loja. Mantém no WooCommerce a [imagem principal e a galeria do produto](https://woocommerce.com/document/adding-product-images-and-galleries/), com uma fotografia para cada variante relevante.
2. Carrega o GLB e associa-o ao produto na extensão. Se és tu quem mantém o modelo da página, os [exemplos do model-viewer](https://modelviewer.dev/examples/loading/) mostram como indicar um modelo e uma imagem de capa. Aloja os ficheiros em URL HTTPS que abram sem sessão iniciada na loja, e autoriza o acesso de outra origem se o modelo estiver noutro servidor.
3. Abre o produto como um visitante sem sessão. Roda o modelo, muda de variante e junta ao carrinho a variante pretendida. Repete numa largura de telemóvel e nos navegadores que suportas.

| Comportamento esperado                                 | O que verificar                                                              |
| ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| A fotografia normal aparece antes de o modelo carregar | Deixa a fotografia do produto no lugar e define uma capa para o visualizador |
| Abre o modelo certo depois de mudar de variante        | Testa modelos e etiquetas contra a referência ou o ID real da variante       |
| Os controlos de compra continuam ao alcance            | Fecha o visualizador e junta a variante a partir da página                   |

Verifica o ficheiro antes de o associar. Um GLB é um único ficheiro binário com a malha, as texturas e os materiais, e é por isso que os visualizadores web o preferem. O [ficheiro GLB](/pt/guias/ficheiro-glb) explica cada uma dessas partes.

No telemóvel, o peso conta. Um modelo de vários megabytes deixa à espera quem navega com dados móveis, por isso [comprime o GLB](/pt/guias/comprimir-glb) e compara o resultado com o original antes de o carregares.

Se ainda não tens modelo, [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os caminhos possíveis, de um artista 3D a um modelo criado a partir de uma única fotografia de produto.

## Como funciona o conector do Easy Render?

O conector WooCommerce do Easy Render transforma as fotografias dos produtos em modelos 3D. Cada produto com um modelo concluído ganha na sua página um botão Ver na tua casa e um código QR. Precisa de WordPress 6.0 ou posterior, PHP 7.4 ou posterior, WooCommerce e fotografias de produto servidas por HTTPS. O plugin ainda não está traduzido para português, por isso os botões e os estados aparecem em inglês, tal como neste guia.

1. [Descarrega o ZIP do plugin](/downloads/easyrender-3d.zip). Carrega-o em **Plugins → Adicionar plugin → Carregar plugin**, como descreve a [documentação de plugins do WordPress](https://wordpress.org/documentation/article/manage-plugins/), e ativa-o.
2. Abre **WooCommerce → 3D e RA** e carrega em **Ligar ao Easy Render**. Inicia sessão ou cria uma conta grátis e confirma que é a tua loja.
3. Lê o botão antes de clicares. A página conta os produtos publicados que têm uma fotografia HTTPS e ainda não têm modelo, pede o preço ao Easy Render e mostra no botão o número de produtos e o total de créditos. Para começares devagar, marca **Escolher produtos** e escolhe um: o botão mostra então o preço desse.
4. Clica. Os produtos seguem em lotes de 100, e o clique leva o total que viste, por isso uma execução que custasse mais é recusada em vez de cobrada.
5. Acompanha a nova coluna 3D na lista de produtos, onde cada produto mostra o seu estado.

O conector usa a fotografia principal de cada produto. Os produtos sem fotografia HTTPS ficam de fora e são contados, para saberes quantos ainda precisam de uma.

O conector também envia as medidas do produto, o comprimento, a largura e a altura do campo Dimensões no separador Envio dos dados do produto. Assim, o modelo começa à escala dessas medidas, e podes corrigi-las no separador Tamanho do Easy Render.

Os créditos gastam-se quando cada modelo começa a ser construído, nunca antes do teu clique. Um modelo concluído custa {{renderCredits}} créditos, como indicam os [preços do Easy Render](/pt/precos). Enquanto houver trabalho pendente, uma tarefa em segundo plano verifica de cinco em cinco minutos e copia o estado de cada produto para o WooCommerce, por isso podes fechar a página.

| Estado na coluna 3D                  | O que significa                                                 | O que fazer                                                                     |
| ------------------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 3D pronto                            | O modelo está concluído e o botão aparece no produto            | Abre a página de produto e verifica o botão e o código QR                       |
| Em curso                             | O produto está em fila, em rascunho ou em construção            | Nada; a coluna atualiza-se sozinha                                              |
| À espera de créditos                 | A conta ficou sem créditos durante a execução                   | Junta créditos a partir da ligação na página e o produto continua               |
| Precisa de uma fotografia utilizável | Não foi possível construir um modelo com a fotografia principal | Substitui-a por uma fotografia nítida do produto inteiro contra uma parede lisa |
| Falhou, vai ser repetido             | A construção falhou e os créditos foram devolvidos              | Volta a clicar no botão para enviar o produto outra vez                         |

![Página de produto WooCommerce no tema Storefront com a fotografia, o preço, o botão de juntar ao carrinho, um botão View in your room e um código QR](/blog/figures/woocommerce-3d-models/storefront-test.webp "Recorte de uma página de produto WooCommerce no tema Storefront com o conector ativo: a galeria e o carrinho ficam onde estavam, e o botão e o código QR aparecem por baixo do bloco de compra.")

## O que vê o comprador?

Ver em 3D abre o modelo dentro da página de produto, onde o comprador o roda e aproxima. Só carrega depois do clique, por isso a página não fica mais lenta.

No telemóvel, Ver na tua casa abre a página de 3D e realidade aumentada do modelo. A partir daí, um iPhone ou iPad passa para o [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) e um Android para o [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer), sem instalar nenhuma aplicação. No computador, o comprador lê o código QR para levar a mesma página para o telemóvel.

Para abrir a mesma página a partir de uma etiqueta ou de uma caixa, cria um código próprio para impressão. [Pôr um código QR com RA num produto](/pt/guias/codigo-qr-realidade-aumentada) explica que endereço vai lá dentro e quanto branco deixar à volta.

Um produto sem modelo concluído não mostra botão, por isso um catálogo a meio do processo nunca exibe um controlo vazio. Para pôr o botão noutro sítio, como um separador do produto, usa o shortcode `[easyrender_ar id="123"]` com o ID do produto no WooCommerce.

Se desinstalares o plugin, o botão desaparece das páginas de produto e os modelos ficam na tua conta Easy Render. Não há nada nos dados dos produtos nem na galeria para limpar à mão.

## O que verificar antes de o mostrar aos clientes

| Sintoma                                                               | O que verificar                                                              |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| O pedido do modelo devolve 403                                        | Abre o URL do modelo numa janela privada e revê as permissões do servidor    |
| A fotografia do produto desaparece                                    | Revê o posicionamento e repõe a galeria do WooCommerce no modelo da página   |
| A página salta quando o visualizador carrega                          | Reserva uma proporção fixa para a capa e para o visualizador                 |
| O botão de realidade aumentada nunca abre o visualizador do telemóvel | Verifica o dispositivo, o navegador e se o visualizador suporta esse caminho |

Abre um produto num iPhone e num telemóvel Android antes de anunciares a novidade. A [documentação de realidade aumentada do model-viewer](https://modelviewer.dev/examples/augmentedreality/) descreve a passagem e o formato que cada telemóvel usa. Mantém as fotografias e as medidas escritas na página, para que os compradores possam decidir em qualquer dispositivo.

Se também vendes na Shopify, [como adicionar modelos 3D à Shopify](/pt/guias/modelos-3d-shopify) explica a galeria de multimédia, os formatos que aceita e os limites de ficheiro.

Para mostrar o modelo também fora da loja, numa página alojada, [as alternativas ao Sketchfab](/pt/guias/alternativas-ao-sketchfab) comparam o p3d.in, o Vectary e uma página tua com o model-viewer.

## Perguntas frequentes

### Preciso de um plugin para pôr um visualizador 3D no WooCommerce?

Usa um plugin se quiseres gerir os modelos a partir do WordPress sem mexer nos modelos de página. Se controlas o tema, podes juntar um visualizador web à página de produto e manter tu os URL, as capas e a ligação às variantes. Em ambos os casos, a galeria e o carrinho têm de funcionar no telemóvel.

### Posso usar o mesmo GLB no iPhone e no Android?

Um GLB funciona num visualizador de navegador e alimenta o Scene Viewer do Android. O iPhone passa para o Quick Look, que lê USDZ, e alguns visualizadores geram esse ficheiro por ti. O Easy Render entrega os dois ficheiros para cada modelo concluído, e as fotografias originais continuam na página para os dispositivos sem realidade aumentada.

### O conector do Easy Render altera a galeria do produto?

Não, deixa a galeria, o preço e o carrinho como estão e acrescenta um botão Ver na tua casa e um código QR por baixo do bloco de compra. Os produtos sem modelo concluído não mostram nada de novo. Também podes pôr o botão noutro sítio com um shortcode e o ID do produto.

### O que devo verificar antes de processar mais produtos?

Abre um produto concluído num navegador sem sessão e verifica o botão, o código QR e o modelo no telemóvel. Lê o número de produtos e o total de créditos no botão antes de cada execução. Corrige primeiro os produtos marcados como sem fotografia utilizável, porque esses ficam de fora.
