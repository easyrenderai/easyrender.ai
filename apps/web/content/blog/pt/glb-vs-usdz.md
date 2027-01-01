---

group: "glb-vs-usdz"
topic: formats
title: "GLB para USDZ: o que cada aparelho pede e como converter"
description: "O GLB alimenta o visualizador web e a RA no Android; o USDZ abre o AR Quick Look no iPhone. Como converter GLB para USDZ e manter os dois alinhados."
date: 2026-12-10
updated: 2026-12-10
author: Jorge Rodríguez
authorType: person
keyword: "glb para usdz"
cta: "Queres o GLB e o USDZ a partir de uma só fotografia do produto? Carrega-a e vê a pré-visualização grátis dos ângulos antes de o modelo ser criado."
---

Usa o GLB no visualizador 3D da página de produto e na RA do Android, e o USDZ no AR Quick Look do iPhone e do iPad. Com RA nos dois telemóveis, precisas dos dois. Converte o mesmo GLB mestre para USDZ, nomeia ambos com o SKU e a revisão e verifica cada um no seu aparelho.

![Ilustração de um vaso octogonal facetado com topo em cúpula, a metade esquerda num acabamento quente de terracota e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/glb-vs-usdz/hero.webp "Ilustração, não um resultado do Easy Render: um vaso desenhado metade com o acabamento e metade como a malha que os dois ficheiros transportam.")

## Qual é a diferença entre GLB e USDZ?

Os dois ficheiros guardam o mesmo tipo de conteúdo: uma malha, os materiais e as imagens das texturas. Diferem em quem escreveu a norma, em como o ficheiro está empacotado e nos aparelhos que o abrem sem ajuda.

| Ponto                | GLB                                                        | USDZ                                                     |
| -------------------- | ---------------------------------------------------------- | -------------------------------------------------------- |
| Norma                | glTF 2.0 binário, do Khronos                               | Um pacote de OpenUSD, o formato que a Pixar criou        |
| Como está empacotado | Cabeçalho de 12 bytes, um bloco JSON e um bloco binário    | Um zip sem compressão, cada ficheiro alinhado a 64 bytes |
| Imagens de textura   | PNG e JPEG na especificação base                           | PNG, JPEG, EXR e AVIF                                    |
| Abre sozinho em      | Visualizadores web, Scene Viewer no Android                | AR Quick Look no iPhone, no iPad e no Apple Vision Pro   |
| Edição               | JSON legível, reconstruído pela maioria das ferramentas 3D | Só leitura: desempacota, edita e volta a empacotar       |

A linha do GLB vem da [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), que também fixa os eixos: +Y para cima, a frente virada para +Z e as distâncias em metros. A linha do USDZ vem da [especificação USDZ](https://openusd.org/release/spec_usdz.html). Para conheceres cada ficheiro a fundo, lê [o que é um ficheiro GLB](/pt/guias/ficheiro-glb) e [o que é um ficheiro USDZ](/pt/guias/ficheiro-usdz).

## De que ficheiro precisa cada parte de uma página de produto?

Pensa na página de produto como vários sítios onde o comprador pode encontrar o modelo. Cada um lê um formato.

| Onde o comprador o vê                                 | Ficheiro    | O que o lê                                |
| ----------------------------------------------------- | ----------- | ----------------------------------------- |
| Visualizador 3D na página, em qualquer navegador      | GLB         | Um visualizador como o model-viewer       |
| RA num telemóvel Android                              | GLB         | Google Scene Viewer                       |
| RA num iPhone ou iPad                                 | USDZ        | Apple AR Quick Look                       |
| Um ficheiro enviado por Mensagens ou Mail a um iPhone | USDZ        | Quick Look dentro da aplicação            |
| Multimédia de produto na Shopify                      | Qualquer um | A Shopify converte para existirem os dois |

As fontes concordam nesta divisão. A [documentação do Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) da Google indica glTF 2.0 e GLB como formatos. A [página do AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) da Apple diz que o Safari, as Mensagens, o Mail, o News e as Notas usam o Quick Look para mostrar ficheiros USDZ.

## Precisas sempre dos dois ficheiros?

Não. Decide pelas experiências que a página oferece e entrega só o que elas pedem.

- **Um visualizador 3D sem RA:** o GLB chega.
- **RA nos dois telemóveis a partir da tua própria página:** um GLB, mais o teu próprio USDZ ou um visualizador que o crie. A [documentação do model-viewer](https://modelviewer.dev/docs/) diz que, sem `ios-src`, ele gera um USDZ na hora quando se carrega no botão de RA.
- **Uma loja Shopify:** a [página de multimédia de produto](https://help.shopify.com/en/manual/products/product-media/product-media-types) da Shopify aceita GLB e USDZ e converte os ficheiros para existirem as duas versões.
- **Um modelo que envias a quem usa iPhone:** o USDZ, porque abre diretamente a partir da mensagem.

O nosso veredicto: mantém o GLB como o ficheiro que geres e trata o USDZ como uma cópia que fazes a partir dele. Quando uma plataforma cria o USDZ por ti, abre essa cópia num iPhone uma vez por produto, mesmo assim.

## Como manténs o GLB e o USDZ alinhados?

A maioria das diferenças vem de dois ficheiros editados em alturas diferentes. A solução é uma regra, não uma ferramenta: um GLB mestre por revisão do produto e um USDZ feito a partir dele, nunca editado à mão.

![Um GLB mestre com o SKU e a revisão no nome alimenta o visualizador da página de produto e a RA no Android, e é convertido uma vez por revisão num USDZ com o mesmo nome para a RA no iPhone e no iPad, seguido de três verificações do par](diagram:glb-usdz-pairing "Um mestre, uma cópia. As verificações em baixo são as dos passos mais à frente neste guia.")

1. **Dá aos dois ficheiros o nome com o SKU e a revisão**, por exemplo `banco-carvalho-r3.glb` e `banco-carvalho-r3.usdz`, para uma cópia desatualizada saltar à vista numa lista de ficheiros.
2. **Converte depois de cada alteração** ao mestre, mesmo um acerto de cor, e substitui os dois ficheiros no mesmo carregamento.
3. **Guarda-os lado a lado** na mesma pasta ou no mesmo registo do produto, para ninguém atualizar um e esquecer o outro.

O Easy Render segue a mesma regra. Guarda um GLB por cada modelo terminado e cria o USDZ a partir desse GLB quando o descarregas, no teu próprio aparelho, com as texturas em PNG ou JPEG. Os dois ficheiros descrevem sempre o mesmo modelo, a mesma geometria e as mesmas texturas.

## O que mudou quando convertemos um GLB em USDZ?

Pegámos no GLB da cadeira giratória da nossa montra, convertemo-lo em USDZ no Blender 5.2.3 LTS e reabrimos os dois ficheiros em cenas novas. Depois listámos o que está dentro do pacote USDZ.

| Ficheiro          | Tamanho em disco | Triângulos ao reabrir | Imagens de textura no interior   |
| ----------------- | ---------------- | --------------------- | -------------------------------- |
| swivel-chair.glb  | 680 936 bytes    | 24 268                | 1024 px e 512 px                 |
| swivel-chair.usdz | 1 518 243 bytes  | 24 268                | 1024 px e 512 px, sem compressão |

A geometria e as duas imagens sobreviveram. O USDZ ficou com pouco mais do dobro do tamanho, porque o pacote guarda os ficheiros sem compressão, como a especificação exige, e só a camada da malha ocupava 1 299 385 bytes.

Há um pormenor a verificar em qualquer conversão: um conversor pode copiar cada imagem no formato que ela tinha dentro do GLB. A especificação USDZ indica PNG, JPEG, EXR e AVIF, por isso lista o conteúdo do pacote e confirma que as imagens estão num desses formatos antes de o ficheiro chegar a um telemóvel.

## Como confirmas que os dois ficheiros mostram o mesmo produto?

Conta com uns quinze minutos por produto da primeira vez e cinco quando já tiveres uma rotina. O objetivo é fácil de medir: em todos os aparelhos, o comprador vê a mesma forma, o mesmo acabamento e a mesma variante.

1. **Lê o GLB.** Arrasta-o para o visualizador 3D gratuito do Easy Render e anota o número de triângulos, o número de texturas e o tamanho do ficheiro.
2. **Lê o USDZ no mesmo visualizador.** Ele também abre USDZ, por isso podes comparar os números lado a lado. Um número de triângulos diferente significa que os ficheiros vêm de mestres diferentes.
3. **Lista o conteúdo.** Copia o USDZ, muda a extensão da cópia para `.zip` e abre-a. Confirma que as imagens são PNG ou JPEG e que há uma camada USD em primeiro lugar.
4. **Abre a página num iPhone e num telemóvel Android.** Toca no botão de RA em cada um e olha para a frente, para o acabamento à luz do dia e para a cor da variante que escolheste.
5. **Regista tudo.** Uma linha por SKU, com a revisão, a data e os telemóveis que usaste.

Se faltar o USDZ, o conversor 3D gratuito do Easy Render cria um a partir de um GLB no teu navegador, sem carregar o ficheiro para lado nenhum.

## O que corre mal num par GLB e USDZ?

| Sintoma                                    | Causa provável                                                | Correção                                                                                |
| ------------------------------------------ | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| O iPhone mostra a cor da estação passada   | O USDZ foi feito a partir de uma revisão antiga               | Converte outra vez a partir do mestre atual e substitui os dois ficheiros               |
| O Quick Look abre a forma sem a cor        | Imagens de textura num formato que a lista do USDZ não inclui | Converte com texturas PNG ou JPEG e lista o conteúdo outra vez                          |
| O modelo aparece de lado só num aparelho   | Os eixos mudaram numa conversão                               | Converte de novo a partir do mestre; o glTF espera +Y para cima e a frente em +Z        |
| A RA abre a variante errada                | A página ainda aponta para o ficheiro de outra variante       | Associa os dois ficheiros ao SKU da variante, não só ao produto                         |
| A RA no Android é lenta ou recusa o modelo | O GLB é mais pesado do que o Scene Viewer recomenda           | Aponta para 100 000 triângulos, texturas de 2048 px e cerca de 10 MB, e testa outra vez |
| Não há botão de RA no iPhone               | Falta `ar` ou `quick-look` ficou fora de `ar-modes`           | Acrescenta `ar` e mantém `quick-look` na lista                                          |

Para a linha do ficheiro pesado, [como comprimir um GLB](/pt/guias/comprimir-glb) compara os métodos com resultados medidos. Se a questão for o empacotamento e não os aparelhos, [GLB ou glTF](/pt/guias/glb-vs-gltf) explica as versões de um ficheiro e de três ficheiros do mesmo modelo.

## Por onde começa uma loja?

Se ainda não tens um modelo, começa por [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d), que compara a digitalização, a modelação e a criação a partir de uma fotografia.

O Easy Render segue o caminho da fotografia: vês a pré-visualização dos ângulos de graça, com uma conta gratuita e sem cartão, e o modelo terminado chega em GLB e em USDZ, com a RA incluída e OBJ, FBX e BLEND como exportações extra. O custo de cada modelo está nos [preços do Easy Render](/pt/precos).

Para o carregamento na Shopify, [como adicionar modelos 3D à Shopify](/pt/guias/modelos-3d-shopify) percorre o ecrã de multimédia do produto.

Se o modelo vai viver numa página alojada fora da loja, [as alternativas ao Sketchfab](/pt/guias/alternativas-ao-sketchfab) comparam o acesso, a incorporação e a RA do p3d.in, do Vectary e de uma página tua com o model-viewer.

## Perguntas frequentes

### O USDZ tem mais qualidade do que o GLB?

Nenhum dos formatos tem mais qualidade por si só: os dois guardam uma malha, materiais de base física e imagens de textura, e o mesmo modelo pode ficar igual nos dois. As diferenças vêm da conversão: formato das texturas, eixos e definições dos materiais. Compara os dois ficheiros nos aparelhos de destino em vez de confiares no nome do formato.

### Um telemóvel Android consegue abrir um ficheiro USDZ?

No visualizador de RA da própria Google, não. O Scene Viewer indica glTF 2.0 e GLB como os formatos que carrega, por isso quem compra no Android precisa do GLB. Uma página que oferece RA nos dois tipos de telemóvel serve o GLB ao Android e o USDZ ao iPhone, e o model-viewer trata disso com uma só etiqueta.

### Posso voltar a transformar um USDZ num GLB?

Sim: o Blender importa USDZ e exporta GLB, e o conversor 3D do Easy Render lê um USDZ no navegador e escreve um GLB. Trata isso como um recurso de emergência, não como rotina. Cada conversão é uma oportunidade para mudar eixos ou materiais, por isso guarda um GLB mestre e cria o USDZ a partir dele.

### Que ficheiro devo carregar na Shopify?

Carrega o GLB mestre. A Shopify aceita GLB e USDZ como multimédia de produto e converte os ficheiros para existirem as duas versões, para o visualizador e para a RA. Depois abre a página de produto num iPhone e toca uma vez no botão de RA, para veres o USDZ convertido antes dos teus clientes.
