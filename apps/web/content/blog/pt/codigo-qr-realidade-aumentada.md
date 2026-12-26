---

group: "ar-qr-code"
topic: stores
title: "Código QR de realidade aumentada: criar e imprimir"
description: "Cria grátis um código QR de realidade aumentada e imprime-o para se ler à primeira: tamanho, margem branca, papel e um link que continua a funcionar."
date: 2027-01-12
updated: 2027-01-12
author: Jorge Rodríguez
authorType: person
keyword: "código qr realidade aumentada"
cta: "O código precisa de um modelo para abrir. Carrega uma fotografia do produto, vê as nove vistas grátis e imprime o código quando a peça te parecer bem."
---

Um código QR de realidade aumentada é um código QR normal que guarda o endereço de uma página web com o teu modelo 3D e um botão de RA. Põe lá dentro um endereço curto teu, imprime-o com pelo menos 20 mm de largura e margem branca, e testa um no papel final antes de encomendares os restantes.

![Ilustração de um cavalete de mesa em faia com um cartão em branco, a metade esquerda acabada e a direita em argila cinzenta sob uma malha branca](/blog/illustrations/ar-qr-code/hero.webp "Ilustração, não um resultado do Easy Render: um cavalete com um cartão em branco, o sítio onde vai ficar o teu código.")

Se só precisas dos quadrados, o Chrome, o Edge e o Inkscape [fazem-nos de graça](#como-criar-um-codigo-qr-de-realidade-aumentada-gratis). Mas um gerador de códigos QR não cria a realidade aumentada (RA): essa está na página que o código abre.

## O que abre um código QR de realidade aumentada?

Uma página web. O código guarda apenas uma linha de texto, e a página faz o resto: mostra o modelo, o nome da peça e um botão que abre a vista com a câmara. Por isso, a página tem de funcionar num telemóvel antes de imprimires seja o que for.

O que o botão abre depende do telemóvel. Um iPhone ou iPad com iOS 12 ou posterior usa o [Quick Look da Apple](https://developer.apple.com/augmented-reality/quick-look/), e um telemóvel Android compatível com os serviços de RA da Google usa o [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer). O guia de [realidade aumentada para móveis](/pt/guias/realidade-aumentada-moveis) explica o que verificar quando a câmara abre.

A tua página precisa de quatro coisas:

- **O modelo**, no acabamento da peça que leva o código impresso.
- **Um botão de RA** que o comprador veja sem ter de descer na página.
- **O nome, uma fotografia e as medidas**, para quem tem um telemóvel sem RA.
- **Nenhum início de sessão.** Abre a página numa janela privada. Se te pedir uma palavra-passe, também a vai pedir aos compradores.

Se tens um site próprio, o guia para [incorporar um modelo 3D no teu site](/pt/guias/incorporar-modelo-3d-no-site) dá-te o código dessa página, com o botão de RA incluído. Sobre o ficheiro para iPhone, vê [o que é um ficheiro USDZ](/pt/guias/ficheiro-usdz).

Se ainda não tens o modelo, o Easy Render cria-o a partir de uma fotografia do produto. Vês nove vistas antes de pagares, com conta gratuita, sem cartão, e só gastas {{renderCredits}} créditos quando o crias, segundo os [preços do Easy Render](/pt/precos). O guia sobre [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os outros caminhos.

### Se o teu modelo está no Easy Render

Cada modelo concluído tem uma página de RA: `https://easyrender.ai/ar/` seguido do ID, a última parte do endereço do modelo na tua Biblioteca. Num telemóvel, mostra a peça com um botão **Ver na tua casa** (**View in your room**, se a página abrir em inglês). Num computador, mostra o modelo e um código QR para abrir a página no telemóvel.

- **Quem a pode abrir.** Os modelos feitos na aplicação web começam por ser privados, por isso só tu os vês. Ativa **Mostrar na galeria pública** e quem ler o código consegue ver a peça. Os modelos feitos através de uma integração com a loja partilham-se por link, sem aparecerem na galeria.
- **O tamanho.** Junta a largura, a profundidade ou a altura no separador **Tamanho**, e a RA mostra a peça com o seu tamanho real.
- **O código.** Para imprimir, faz um com o teu endereço curto, como explicamos abaixo. Aponta-o para a página do produto e põe lá um link para a de RA: o comprador vê primeiro as fotografias, o preço e as medidas, e fica a um toque de ver a peça em casa. Ainda não tens página do produto? Aponta-o para a página de RA.

## Que endereço deve ir dentro do código?

Um endereço curto teu, um por cada peça e acabamento. O papel não se edita, por isso imprime um endereço que controlas e decide mais tarde que página ele abre.

![Um código impresso abre o teu endereço curto e depois a página do produto, que abre a RA nos telemóveis ou mostra o modelo 3D](diagram:qr-link-path "Diagrama: o papel só conhece o teu endereço curto. Se mudares a página que está por trás, todos os códigos impressos passam a abrir a nova.")

| Endereço dentro do código                               | Usa-o quando                                                    | A ter em conta                                                             |
| ------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **O teu endereço curto**, `https://example.com/p/T-014` | Quase sempre, e em tudo o que vais imprimir mais do que uma vez | Tens de manter o domínio e a lista de endereços                            |
| O endereço da própria página do produto                 | Uma única tiragem pequena, e o endereço já é curto              | Se mudares o nome do produto, o código deixa de funcionar                  |
| Um endereço de um serviço de QR que conta as leituras   | Queres esses números e aceitas as condições do serviço          | Pergunta o que acontece aos códigos impressos se deixares de pagar         |
| Um link direto para o ficheiro ou o visualizador de RA  | Os teus próprios testes                                         | Funciona num só tipo de telemóvel, e os outros precisariam de outro código |

Prepara-o assim:

1. **Escolhe o padrão.** `/p/` mais o SKU, o teu código para essa peça: `/p/T-014`. Dá um SKU a cada acabamento, para que a etiqueta da mesa de nogueira nunca abra a de carvalho.
2. **Leva-o até à página com um redirecionamento,** uma regra que envia quem abre um endereço para outro. Na Shopify e no WordPress podes criá-lo tu, como mostramos abaixo. Noutro tipo de site, pede a quem o gere que redirecione `/p/T-014` para a tua página com um [302, o tipo temporário](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/302).
3. **Põe os parâmetros de campanha no destino, não no código.** O texto `utm_`, que diz à tua ferramenta de análise de onde veio uma visita, torna o código impresso mais denso. O redirecionamento pode acrescentá-lo.
4. **Abre o endereço curto num telemóvel** sem sessão iniciada na tua loja.

**Na Shopify,** vai a **Content > Menus > URL redirects** e escolhe **Create URL redirect**. Põe `/p/T-014` em **Redirect from** e o endereço da página em **Redirect to**, e guarda. São os nomes do painel em inglês: se o teu está em português, procura as opções equivalentes.

O formulário não pergunta se queres um 301 ou um 302, por isso não tens de escolher.

A [ajuda da Shopify](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect) diz que o endereço antigo não pode ser uma página ativa, por isso podes usar `/p/T-014` se ainda não existir nada nesse endereço. Avisa também que os navegadores guardam os redirecionamentos 301 em memória: depois de uma alteração, um telemóvel que já tenha lido o código pode continuar a abrir a página antiga durante algum tempo.

**No WordPress,** um plugin como o [Redirection](https://redirection.me/support/create-redirects/) resolve o assunto: nos detalhes do redirecionamento, escolhe o código HTTP 302. Se não podes criar redirecionamentos, publica a própria página no endereço curto e nunca lhe mudes o nome.

## Como criar um código QR de realidade aumentada grátis?

Faz um rápido para testar a página e outro para a gráfica. Os passos abaixo vêm da documentação de cada programa, lida em dezembro de 2026. Não os executámos, por isso algum menu pode ter um nome ligeiramente diferente.

### O rápido, a partir do navegador

- **Chrome:** abre a página, clica no menu de três pontos e depois em **Transmitir, guardar e partilhar > Criar código QR**. A [ajuda da Google](https://support.google.com/chrome/answer/9979877?hl=en&co=GENIE.Platform%3DDesktop), em inglês, tem os passos atuais.
- **Edge:** clica com o botão direito numa zona vazia da página e escolhe **Criar código QR para esta página**, como [descreve a Microsoft](https://explore.microsoft.com/pt-pt/edge/features/qr-code-generator).

Lê o endereço que aparece na caixa antes de descarregares o código. Se abriste o teu endereço curto, o navegador já seguiu o redirecionamento e na caixa está o endereço longo. No Chrome, escreve o curto por cima.

Os dois guardam um PNG, uma imagem feita de pontos, que chega para um teste no ecrã. Não o envies para a gráfica. Redimensionar um código num programa de imagem [deforma os quadrados](https://www.qrcode.com/en/howto/trouble.html), e o Chrome ainda [desenha o seu dinossauro no centro](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/views/qrcode_generator/qrcode_generator_bubble.cc).

### O de impressão, em ficheiro vetorial

Um ficheiro vetorial, como um SVG ou um PDF, guarda formas em vez de pontos e fica nítido em qualquer tamanho. O [Inkscape](https://inkscape.org/) é gratuito e cria um:

1. Abre **Extensões > Renderizar > Código de Barras/Código QR > Código QR**. Em algumas versões, o submenu chama-se só **Código de barras**. É uma das [extensões incluídas no Inkscape](https://inkscape-manuals.readthedocs.io/en/latest/extensions.html).
2. Apaga o endereço de exemplo em **Texto** e cola o teu endereço curto, sem espaços nem linhas vazias a seguir. Deixa **Tamanho em unidades quadradas** em **Automático**.
3. Põe o **Nível de correção de erros** em **M** e deixa **Inverter código QR** desativado.
4. Em **Tipo de desenho**, escolhe **Formas** e depois **Quadrado**. Os quadrados simples são a opção segura.
5. Clica em **Aplicar**. O resultado já traz a margem branca: o [código da extensão](https://gitlab.com/inkscape/extensions/-/blob/master/render_barcode_qrcode.py) acrescenta quatro quadrados em cada lado.
6. Clica no código com a ferramenta da seta. Na barra por cima do desenho, muda as unidades para mm, fecha o cadeado entre a largura e a altura, e põe na largura o **espaço total** da tabela da secção seguinte.
7. Com o código ainda selecionado, escolhe **Editar > Redimensionar Página à Selecção**. A página encolhe até ao código, e o ficheiro fica com a medida exata do que vais imprimir.
8. Guarda em SVG ou PDF, com o SKU no nome do ficheiro: `T-014-qr.svg`. Coloca-o no desenho da etiqueta com o tamanho original, sem o esticares.

A correção de erros é informação de reserva que permite ao telemóvel ler um código danificado. Há quatro níveis, L, M, Q e H, que recuperam cerca de 7, 15, 25 e 30 por cento. O M é [o mais escolhido](https://www.qrcode.com/en/about/error_correction.html), segundo a DENSO WAVE, a empresa por trás do código QR.

Sobe para Q em caixas e etiquetas que vão sofrer atrito. Com o nosso endereço de 27 caracteres não custa nada: M e Q dão ambos 29 quadrados. Com um endereço mais longo, o código costuma crescer, por isso encurta primeiro o endereço e só depois sobe o nível.

## Que tamanho deve ter um código QR impresso, e de quanto branco precisa?

Imprime-o com 20 mm de largura ou mais, sem contar com o branco. O número que interessa é o tamanho de cada quadrado pequeno, a que as gráficas chamam **módulo**. Quanto mais texto puseres lá dentro, mais quadrados têm de partilhar a mesma largura.

![Uma etiqueta QR impressa com um quadrado assinalado, uma margem branca com quatro quadrados de largura em cada lado e a linha de corte por fora](diagram:qr-print-anatomy "Diagrama: mede o código e depois soma o branco. A linha de corte fica por fora dos dois.")

A margem branca faz parte do código: o telemóvel usa-a para saber onde ele começa. A regra são [quatro módulos em cada lado](https://www.qrcode.com/en/howto/code.html), sem nada impresso: nem texto, nem moldura, nem fotografia, nem a borda do papel.

Gerámos códigos para três endereços de exemplo e calculámos os milímetros. Cada célula indica o tamanho de um quadrado, o branco em cada lado e o espaço total.

| Endereço e nível  | Quadrados por lado | Código com 20 mm         | Código com 25 mm         | Código com 30 mm         |
| ----------------- | ------------------ | ------------------------ | ------------------------ | ------------------------ |
| 27 caracteres, M  | 29                 | 0,69 / 2,8 / **25,5 mm** | 0,86 / 3,4 / **31,9 mm** | 1,03 / 4,1 / **38,3 mm** |
| 49 caracteres, M  | 33                 | 0,61 / 2,4 / **24,8 mm** | 0,76 / 3,0 / **31,1 mm** | 0,91 / 3,6 / **37,3 mm** |
| 112 caracteres, M | 45                 | 0,44 / 1,8 / **23,6 mm** | 0,56 / 2,2 / **29,4 mm** | 0,67 / 2,7 / **35,3 mm** |
| 112 caracteres, H | 57                 | 0,35 / 1,4 / **22,8 mm** | 0,44 / 1,8 / **28,5 mm** | 0,53 / 2,1 / **34,2 mm** |

Para qualquer outro código, conta os quadrados de um lado e divide a largura por esse número: é o tamanho de um quadrado. O branco são quatro quadrados em cada lado, por isso o espaço total é a largura mais oito quadrados. Com 33 quadrados em 20 mm, um quadrado mede 0,61 mm e o total é de 24,8 mm.

Dois limites ajudam-te a ler a tabela:

- **Os leitores das lojas.** A GS1, a organização por trás dos códigos de barras dos produtos, define [0,396 mm como o quadrado mais pequeno e 0,495 mm como objetivo](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) para os códigos lidos na caixa registadora. Um telemóvel não é um desses leitores, mas usamos esse valor como mínimo. A última linha, a 20 mm, fica abaixo dele.
- **A tua impressora.** A DENSO WAVE pede [pelo menos quatro pontos de impressão por quadrado](https://www.qrcode.com/en/howto/cell.html): 0,17 mm numa laser de 600 ppp, mas 0,5 mm numa impressora de etiquetas de 200 ppp. Nessa impressora de etiquetas, um código de 112 caracteres no nível M é demasiado fino a 20 mm e já passa a 25 mm.

Procurámos uma regra que ligasse o tamanho à distância de leitura e não encontrámos nenhuma fonte primária, por isso não te damos nenhuma. Cola a prova impressa no sítio onde vai ficar e lê-a de onde as pessoas vão estar.

### O que aconteceu quando tirámos o branco

Fizemos 24 códigos no ecrã, desfocámo-los ligeiramente e lemo-los com dois programas: o Vision, da Apple, e o OpenCV, que é gratuito. Um dos códigos falhou mesmo em condições normais, por isso contámos os outros 23.

Não foi em papel nem com câmaras de telemóvel. Serve para veres que erros deixam menos margem.

| Branco em cada lado | Fundo                         | Lidos pelo Vision | Lidos pelo OpenCV |
| ------------------- | ----------------------------- | ----------------- | ----------------- |
| Nenhum              | Branco                        | 23 de 23          | 23 de 23          |
| Nenhum              | Castanho kraft                | 23 de 23          | 10 de 23          |
| Nenhum              | Xadrez preto e branco         | 23 de 23          | 3 de 23           |
| Nenhum              | Preto                         | 23 de 23          | 0 de 23           |
| 1 quadrado          | Preto                         | 23 de 23          | 19 de 23          |
| 2, 3 ou 4 quadrados | Branco, kraft, xadrez e preto | 23 de 23          | 23 de 23          |

![Um código QR sem margem branca, com os quadrados de fora a confundirem-se com o fundo preto](/blog/illustrations/ar-qr-code/margin-none.webp "Ilustração do nosso teste de leitura: sem branco à volta do código, sobre preto. O Vision leu-o e o OpenCV não.")
![O mesmo código QR com uma margem branca de quatro quadrados de largura, sobre fundo preto](/blog/illustrations/ar-qr-code/margin-four.webp "Ilustração do nosso teste de leitura: o mesmo código com quatro quadrados de branco. Os dois programas leram-no.")

**A decisão:** deixa quatro quadrados. No nosso ecrã bastaram dois, mas os outros dois dão folga para um corte torto ou para a moldura de um designer. Seja qual for a ferramenta que fez o teu código, conta os quadrados brancos no ficheiro e acrescenta os que faltarem.

## Que cores e que papel funcionam?

Imprime-o a preto sobre branco, em papel mate. Se o preto não combina com o teu desenho, usa um azul, um verde ou um castanho muito escuros, que o [guia de cores da GS1](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) também indica como boas cores.

- **Não troques as cores.** A GS1 aceita um código claro sobre fundo escuro nos leitores das lojas. No nosso teste de ecrã, o Vision leu assim os 23 e o OpenCV não leu nenhum, por isso não contes que todos os leitores o aceitem.
- **Usa cores escuras, mesmo que as claras se vejam bem no ecrã.** Amarelo, azul-pastel e cinzento sobre branco passaram nos dois programas. Ainda assim, o [guia de impressão da GS1](https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/) diz para evitares quadrados vermelhos, laranja, amarelos e pastel, e também degradés. O papel, a tinta e a luz da loja tiram contraste que um ecrã mantém.
- **Evita o brilho.** O mesmo guia desaconselha películas metalizadas, tintas metálicas ou muito brilhantes e materiais transparentes. Se a tua caixa é de kraft, metalizada ou transparente, imprime um retângulo branco mate com a medida do espaço total e põe o código em cima.
- **Deixa o logótipo ao lado do código.** A GS1 desaconselha qualquer logótipo lá dentro, porque conta como dano. Se não o puderes evitar, não passes de um quarto da largura do código e sobe o nível para H.

Esse limite para o logótipo vem do nosso teste de ecrã, não de uma norma. Uma marca no centro a tapar 15 ou 25 por cento da largura passou nos dois programas. Com 35 por cento, o Vision leu 17 de 23 e o OpenCV leu 11.

## Onde deves pôr o código?

Numa zona plana e mate daquilo que o comprador já tem na mão ou à frente. As medidas abaixo são os nossos pontos de partida, por isso confirma-as com o teu próprio teste.

| Sítio                | Começa com                                  | A ter em conta                                                                                |
| -------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Etiqueta de pendurar | 20 a 25 mm, nível M ou Q                    | O furo e o cordel ficam fora do branco                                                        |
| Catálogo             | 20 a 25 mm, nível M                         | Afasta-o da dobra central e testa com o catálogo aberto                                       |
| Cartão num suporte   | 30 mm, nível M                              | Inclina-o para os candeeiros não se refletirem nele                                           |
| Montra               | Maior: decide o tamanho a partir do passeio | Os reflexos, de dia e de noite                                                                |
| Caixa                | 25 mm ou mais, nível Q                      | Uma só face plana, longe de dobras, junções e fita. Testa depois de a fechares e de a moveres |

Para a venda a lojas, o guia do [catálogo por grosso](/pt/guias/catalogo-por-grosso) mostra onde fica o código numa ficha de produto.

**Diz o que o código faz.** Um quadrado sozinho não dá a ninguém uma razão para pegar no telemóvel. Escreve uma frase curta ao lado, fora do branco, e junta o endereço em texto para quem não conseguir ler o código:

> Lê o código e vê esta mesa na tua casa: example.com/p/T-014

### Podes pôr um código QR numa superfície curva?

É melhor não. Num frasco, na base de um candeeiro ou na perna de uma mesa, pendura antes um cartão plano. A curva aperta os quadrados dos lados, e fica pior para quem olha de lado.

Se tiver mesmo de ir na curva, a etiqueta inteira, com o branco incluído, não deve ser mais larga do que **metade do diâmetro**. No nosso teste de ecrã, todos os códigos com essa largura se leram de frente, nos dois programas.

Num objeto de 60 mm, isso deixa-te uma etiqueta de 30 mm, onde cabe um código de 20 mm com o seu branco. Num objeto de 30 mm não cabe nada que sirva, por isso pendura um cartão.

De frente é o caso fácil. Vistas a 20 graus para um dos lados, as mesmas etiquetas de meio diâmetro continuaram a ler-se no Vision, e as 23 falharam no OpenCV. De lado, os dois programas só leram todos os códigos quando a etiqueta não passava de um oitavo do diâmetro, muito pouco para a maioria dos objetos.

![Um código QR numa etiqueta curva com metade da largura do diâmetro do objeto, visto de frente e só ligeiramente estreitado](/blog/illustrations/ar-qr-code/curve-half.webp "Ilustração do nosso teste de leitura: uma etiqueta com metade da largura do diâmetro, vista de frente. Os dois programas leram-na.")
![Um código QR numa etiqueta quase tão larga como o diâmetro do objeto, visto de um lado, com a borda direita apertada em linhas finas](/blog/illustrations/ar-qr-code/curve-full.webp "Ilustração do nosso teste de leitura: uma etiqueta mais ou menos da largura do diâmetro, vista a 20 graus para um lado. Nenhum dos programas a leu.")

## Como testar o código antes de imprimir a tiragem?

Imprime um, no papel final, com o tamanho final e na máquina que vai fazer o trabalho. Não fizemos o teste com papel e telemóveis, por isso esta é a lista que seguiríamos, não um resultado. Os critérios para passar são escolha nossa.

1. **Mede-o.** Confirma com uma régua a largura do código e o branco nos quatro lados. **Passa se** as medidas estiverem, no máximo, a meio milímetro das tuas e nada tocar no branco.
2. **Põe-no no sítio.** Na etiqueta, na caixa fechada, no catálogo aberto ou na montra, com a luz que vai ter.
3. **Lê-o dez vezes com um iPhone e dez com um telemóvel Android,** de onde as pessoas vão estar. Usa a câmara normal e recomeça de cada vez. **Passa se** acertar dez em dez nos dois, sempre em menos de três segundos.
4. **Lê-o de lado,** a cerca de 20 graus para a esquerda e para a direita. **Passa se** se ler sem te aproximares. Numa curva, não saltes este passo.
5. **Repete uma vez com dados móveis,** com o Wi-Fi desligado. **Passa se** o modelo aparecer em menos de dez segundos.
6. **Toca no botão de RA.** **Passa se** for a peça certa, no acabamento certo e com o tamanho que lhe deste.
7. **Experimenta um telemóvel sem RA,** ou um computador. **Passa se** a página continuar a mostrar o modelo ou uma fotografia, o nome e as medidas.

Se falhar, muda uma coisa de cada vez e volta a imprimir, por esta ordem: mais branco, um sítio mais plano, um endereço mais curto, um código maior.

Copia este registo e preenche uma linha por telemóvel:

| Data | SKU   | Papel e acabamento | Código / espaço total | Telemóvel | Leituras em 10 | Leitura mais lenta | Peça e acabamento certos | Assinatura |
| ---- | ----- | ------------------ | --------------------- | --------- | -------------- | ------------------ | ------------------------ | ---------- |
|      | T-014 |                    | 20 / 25,5 mm          |           |                |                    |                          |            |
|      | T-014 |                    | 20 / 25,5 mm          |           |                |                    |                          |            |

Depois envia o ficheiro à gráfica com esta nota. Troca 25,5 pelo espaço total do teu código:

> Segue o código QR em formato vetorial. É para imprimir com 25,5 × 25,5 mm, margem branca incluída, a preto sobre branco, em mate. Por favor, não alterem o tamanho nem as cores, não cortem dentro da margem e não ponham nada por cima. Enviem-me uma prova no papel final antes de avançarem com a tiragem.

## O que corre mal, e como se corrige?

| O que vês                                     | Causa provável                                                  | Como corrigir                                                           |
| --------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------- |
| A câmara ignora o código                      | Há uma fotografia, uma moldura ou um corte dentro do branco     | Liberta quatro quadrados em cada lado                                   |
| Lê-se no ecrã e falha no papel                | Um PNG ampliado, ou quadrados pequenos demais para a impressora | Usa o ficheiro vetorial e dá quatro pontos de impressão a cada quadrado |
| Lê-se na mão e falha na montra                | Foi feito para uma distância menor, ou há um reflexo            | Imprime-o maior, inclina-o e testa de dia e de noite                    |
| Só falha com as luzes da loja                 | Plastificação brilhante ou película metalizada                  | Papel mate, ou um retângulo branco mate                                 |
| Lê-se de frente e falha de lado               | A etiqueta dá a volta a uma curva                               | Um cartão plano pendurado                                               |
| Vês uma página de erro ou de início de sessão | A página é privada, mudou de nome ou foi apagada                | Torna-a pública ou aponta o endereço curto para outro sítio             |

## Como manter os códigos impressos a funcionar?

Guarda uma lista de todos os endereços que imprimiste e abre cada um deles uma vez por mês. Uma etiqueta pode durar mais do que duas versões do teu site.

| SKU   | Endereço impresso             | Hoje abre                           | Impresso em                     | Última verificação |
| ----- | ----------------------------- | ----------------------------------- | ------------------------------- | ------------------ |
| T-014 | `https://example.com/p/T-014` | Página da mesa de apoio em carvalho | Etiqueta, catálogo de primavera |                    |
| T-015 | `https://example.com/p/T-015` | Página da mesa de apoio em nogueira | Etiqueta                        |                    |

- **Verifica-os num telemóvel sem sessão iniciada** e compara a peça e o acabamento da página com o SKU.
- **Quando substituíres uma página,** muda o redirecionamento antes de apagares a antiga.
- **Quando deixares de vender uma peça,** aponta o endereço dela para a mais parecida que tiveres e avisa disso na página. Nunca dês um SKU antigo a um produto novo.
- **Renova o domínio.** Se expirar, todos os códigos impressos deixam de funcionar ao mesmo tempo.

## Perguntas frequentes

### É preciso uma aplicação para ler um código QR de realidade aumentada?

Não, na maioria dos telemóveis. A câmara normal lê o código: a Apple explica como se faz no [iPhone e no iPad](https://support.apple.com/pt-pt/102680). Depois, a vista em RA abre no Quick Look, se for um iPhone, e no Scene Viewer, nos telemóveis Android compatíveis com os serviços de RA da Google.

### O mesmo código QR funciona no iPhone e no Android?

Sim, se o código abrir uma página web e não um ficheiro. A página deteta o telemóvel e abre o visualizador certo, com um ficheiro USDZ para o iPhone e um GLB para o Android. Um link direto para um desses ficheiros só funciona num dos lados, por isso guarda-o para os teus testes.

### Preciso de um gerador especial de códigos QR com RA?

Não: o código só guarda um endereço web, por isso serve qualquer gerador, incluindo os do Chrome e do Edge. Os serviços de RA pagos vendem outra coisa: alojam o modelo e a página de RA, e alguns contam as leituras. Se já tens uma página com um botão de RA, só te faltam os quadrados.

### Posso mudar o destino de um código QR já impresso?

Só se o endereço que está lá dentro for teu. O padrão de quadrados não muda depois de impresso, mas podes apontar o teu endereço curto para outra página sempre que quiseres. Se imprimiste um endereço longo que pertence ao site de outra pessoa, precisas de um código novo.
