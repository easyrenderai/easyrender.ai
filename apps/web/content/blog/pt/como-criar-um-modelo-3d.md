---

group: how-to-make-a-3d-model
topic: making
title: "Como criar um modelo 3D: cinco métodos, com ou sem prática"
description: "Cinco formas de criar um modelo 3D, do Blender a uma só fotografia: o que cada método pede, quanto tempo leva, onde falha e como escolher."
date: 2026-11-16
updated: 2026-12-02
keyword: criar modelo 3d
author: Jorge Rodríguez
authorType: person
cta: Se tens uma fotografia nítida de uma cadeira, de um candeeiro ou de um aparador, podes vê-la de todos os ângulos antes de decidires se vale a pena gerar um modelo.
---

Podes criar um modelo 3D de cinco formas: construí-lo num programa como o Blender, digitalizar o objeto com fotogrametria, digitalizá-lo com o sensor LiDAR do telemóvel, gerá-lo com IA a partir de uma fotografia ou encomendá-lo a um artista 3D. A escolha depende de o objeto existir, de o teres à mão e do tempo de que dispões.

![Ilustração de um cavalo de xadrez em nogueira, com a cabeça e a frente em madeira entalhada e as costas em argila cinzenta mate com uma malha branca, sobre fundo escuro](/blog/illustrations/how-to-make-a-3d-model/hero.webp "Ilustração, não um resultado do Easy Render: um cavalo de xadrez desenhado metade em nogueira e metade como modelo de argila com a respetiva malha.")

> **Começa pelo que tens.** Uma fotografia aponta para o image-to-3D; um objeto à volta do qual podes andar aponta para a digitalização. Se as medidas e a geometria escondida tiverem de ser exatas, modela a partir de medidas reais.

## Que método deves escolher?

Se o objeto ainda não existe, modela-o num programa ou encomenda-o a um artista. Se existe e está à tua frente, digitaliza-o. Se só tens uma fotografia ou um desenho, usa o image-to-3D.

![Árvore de decisão: se o objeto ainda não existe, modela-o num programa ou encomenda-o a um artista; se existe mas só tens uma fotografia, usa IA de image-to-3D; se está à tua frente, LiDAR para formas grandes e simples e fotogrametria para superfícies com pormenor](diagram:method-decision-tree "As três perguntas por trás da tabela abaixo. Um artista 3D também é a resposta sempre que o modelo tiver de ser exato.")

A precisão acompanha, em traços gerais, o esforço. Um artista que trabalha a partir de medidas dá o modelo mais exato. Um modelo gerado a partir de uma fotografia exige menos preparação, mas a parte de trás é uma estimativa.

| Método                        | De que precisa                                         | Melhor para                                                    | Atenção a                                              |
| ----------------------------- | ------------------------------------------------------ | -------------------------------------------------------------- | ------------------------------------------------------ |
| Modelar num programa          | Semanas de prática, fotografias de referência, medidas | Objetos que ainda não existem                                  | Proporções, texturas e mapeamento UV                   |
| Fotogrametria                 | O objeto à mão, 20 a 100 ou mais fotografias           | Pormenor real da superfície                                    | Superfícies brancas lisas, vidro, metal polido         |
| LiDAR no telemóvel            | Um iPhone Pro ou iPad Pro, o objeto à mão              | Formas grandes e simples, como um sofá                         | Menos pormenor: pernas torneadas, assentos entrançados |
| IA a partir de uma fotografia | Uma fotografia nítida                                  | Peças a que só tens acesso através da fotografia do fornecedor | As costas são uma estimativa                           |
| Encomendar a um artista 3D    | Fotografias, medidas e orçamento                       | Modelos exatos, ou um modelo em vários tamanhos                | Tempo de briefing e de encomenda                       |

Há uma coisa que nada disto cobre: a impressão 3D. Este guia trata de modelos para ecrãs, fichas de produto e RA. Uma peça para imprimir precisa de um modelo CAD feito a partir de medidas reais, o que é outro trabalho.

Seja qual for o método, aponta ao mesmo alvo. Para uma ficha de produto ou RA no telemóvel, o [Scene Viewer da Google](https://developers.google.com/ar/develop/scene-viewer) recomenda no máximo 100 000 triângulos, idealmente entre 30 000 e 50 000, texturas até 2048 píxeis e um ficheiro de 10 MB ou menos.

## Método 1: modela-o num programa

O Blender é gratuito, open source e exporta GLB, FBX, OBJ e USD. O SketchUp é mais acessível para mobiliário e edifícios, porque se [puxam e empurram formas planas](https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d) até se transformarem em volumes. O [Tinkercad](https://www.tinkercad.com/help-center/what-is-tinkercad), uma aplicação gratuita que corre no navegador, permite aprender a trabalhar com formas básicas.

Conta com semanas de prática antes de uma cadeira modelada por ti ficar convincente. Para quem começa, o difícil são as proporções e as texturas. O mapeamento UV, que representa a superfície num plano para lhe aplicar uma imagem, é uma dificuldade comum para quem começa.

Para uma peça simples, como uma mesa de apoio, o processo é este:

1. Reúne referências: uma fotografia de frente, uma de lado e as medidas reais.
2. Esboça as formas principais com caixas e cilindros: tampo, pernas, travessa.
3. Chanfra ligeiramente as arestas, para os cantos apanharem a luz como a madeira verdadeira.
4. Acrescenta os materiais: uma textura de madeira no tampo, um acabamento metálico nos puxadores, se os houver.
5. Aplica a escala e a rotação do objeto, para o ficheiro exportado manter o tamanho que modelaste.
6. Confere-o de todos os lados, incluindo por baixo, e exporta-o em GLB.

![Uma mesa de apoio modelada em três fases: caixas e cilindros em bruto para o tampo e as pernas, as mesmas formas com as arestas chanfradas e, por fim, com textura de madeira antes da exportação](diagram:blockout-side-table "Os passos 2 a 6 numa mesa simples. Desenhado para este guia.")

Há duas definições que salvam a maioria dos primeiros modelos. No Blender, Objeto, Aplicar, Todas as transformações antes de exportar evita que a mesa chegue rodada ou com outro tamanho a um visualizador. E uma textura de xadrez antes da definitiva mostra logo onde um mapeamento UV estica.

## Método 2: fotogrametria

A fotogrametria constrói um modelo a partir de muitas fotografias sobrepostas. O [guia da Polycam](https://learn.poly.cam/hc/en-us/articles/27425185907348-How-to-Use-Object-Mode) pede pelo menos 20, com cerca de 70 % de sobreposição entre disparos, tiradas em anéis a várias alturas, com luz suave e uniforme. Os objetos com muito pormenor precisam de 100 ou mais.

![Um candeeiro de pé rodeado de posições de câmara a três alturas, baixa, média e alta a olhar para baixo, com dois disparos vizinhos cujos enquadramentos se sobrepõem](diagram:photogrammetry-rings "Como se fotografa para fotogrametria: anéis a várias alturas, e cada fotografia partilha cerca de 70% do enquadramento com a seguinte, como pede o guia da Polycam.")

O [RealityScan](https://dev.epicgames.com/documentation/realityscan-mobile/realityscan-step-by-step-guide) começa a processar depois de 20 imagens, aceita até 300 e pede que o objeto ocupe pelo menos metade de cada imagem. Nunca mexas no objeto durante a sessão: és tu que te moves, com a exposição bloqueada, para o brilho não mudar entre disparos.

O RealityScan e a Polycam fazem-na no telemóvel, e o [Meshroom](https://alicevision.org/), open source, no computador. Capta bem o pormenor real da superfície. Tem dificuldade com superfícies brancas lisas, vidro e metal polido, porque precisa de textura visível para emparelhar uma fotografia com a seguinte.

## Método 3: digitalização LiDAR no telemóvel

Os iPhone Pro a partir do [iPhone 12 Pro](https://support.apple.com/pt-pt/guide/iphone/aside/iphc07537a89/ios), e os [iPad Pro recentes](https://support.apple.com/pt-pt/guide/ipad/aside/ipad8a95fdc0/ipados), têm um sensor LiDAR que mede a profundidade diretamente. Aplicações como a Polycam usam-no para construir um modelo enquanto andas à volta do objeto. Para saberes se o teu o tem, consulta a [lista de iPhones e iPads com LiDAR](/pt/guias/lidar-iphone-ou-fotografia).

O LiDAR é rápido e lida bem com formas grandes e simples, como um sofá. Regista menos pormenor do que a fotogrametria, por isso as pernas torneadas e os assentos entrançados podem ficar irregulares.

## Método 4: gera-o com IA

As ferramentas de IA fazem um modelo a partir de uma fotografia, o chamado image-to-3D, ou a partir de uma descrição escrita, o text-to-3D. O image-to-3D mantém o aspeto de um produto real. O text-to-3D inventa um, o que serve para um conceito e não para algo que vende.

O método é o mesmo em todas as ferramentas: uma fotografia nítida do objeto inteiro sobre fundo simples e, depois, uma verificação dos lados escondidos antes de ficares com o resultado. Cada passo está em [como criar um modelo 3D a partir de uma fotografia](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias).

Se o objeto só existe no papel, o guia para [passar de um esboço a um modelo 3D](/pt/guias/esboco-para-modelo-3d) explica que vista desenhar, como digitalizá-la e quando é melhor decalcar à mão do que usar IA.

Um assistente de chat é um caso à parte. [O ChatGPT consegue criar modelos 3D?](/pt/guias/chatgpt-modelos-3d) explica as três formas de o fazer e porque é que um script resulta melhor numa prateleira simples do que numa poltrona estofada.

![Uma jarra de grés mate na fotografia de catálogo, de frente e sobre fundo branco](/showcase/vase.jpg "A única fotografia.")
![O modelo 3D que o Easy Render construiu a partir dessa fotografia, uma jarra de grés clara num visualizador que se pode rodar](/showcase/vase.glb "O modelo que o Easy Render construiu a partir dela, através de uma folha de ângulos grátis, com as texturas comprimidas para esta página: 16 708 triângulos. Roda-o e confere as costas, que a fotografia nunca mostrou.")

O Easy Render é uma destas ferramentas. Desenha primeiro uma folha grátis com nove vistas, oito à volta do objeto em passos de 45 graus e uma de cima, e constrói depois o modelo a partir dessas vistas; um modelo pronto custa {{renderCredits}} créditos ({{renderPrice}}). Modela objetos isolados, como mobiliário, decoração e fachadas de edifícios, não divisões inteiras. [Carregar uma fotografia](/pt#try)

O Meshy e o Tripo também transformam imagens em modelos 3D e incluem a geração a partir de texto, ou text-to-3D, cada um com preços próprios. Experimenta a mesma fotografia em duas ferramentas antes de escolheres uma para um catálogo, e compara as costas, o número de pernas e portas, a textura em ecrã inteiro e o peso do ficheiro. Uma análise mais próxima está em [alternativa ao Meshy](/pt/comparacoes/meshy) e [alternativa ao Tripo](/pt/comparacoes/tripo).

Para testar mais ferramentas com as mesmas fotografias, [como escolher um gerador de modelos 3D com IA](/pt/guias/melhores-geradores-3d-com-ia) diz o que avaliar em cada uma.

## Método 5: encomenda-o a um artista 3D

Um artista modela o objeto a partir das tuas fotografias e medidas. É a escolha certa quando o modelo tem de ser exato, como um sofá vendido em três larguras, ou quando precisas de um modelo cuidado para uma campanha.

Faz um bom briefing: fotografias de todos os lados, dimensões, planos de pormenor de cada material, e os formatos aceites e o limite de tamanho de ficheiro da plataforma onde o modelo vai ser usado. Para uma ficha de produto, pede GLB e USDZ.

Marketplaces de freelancers como o Fiverr e o Upwork têm modeladores de produto, e vale a pena pedir uma amostra antes de encomendar um catálogo inteiro.

Os preços publicados, com as horas de trabalho, estão em [quanto custa um modelo 3D](/pt/guias/custo-modelo-3d-de-produto).

## Quanto custa um modelo 3D?

O software gratuito custa tempo. Um artista orçamenta por modelo, segundo a complexidade.

As aplicações de digitalização e as ferramentas de IA cobram por modelo ou por subscrição. Muitas permitem experimentar antes de pagar; no Easy Render, só a pré-visualização é grátis.

No Easy Render, cada crédito custa {{creditPrice}}. Podes comprar créditos conforme as necessidades, a partir de {{paygMinCredits}} créditos. O plano Pro custa {{proPrice}} por mês com {{proCredits}} créditos, e os créditos nunca expiram. As duas opções, e quanto custa um modelo em créditos, estão na [página de preços do Easy Render](/pt/precos).

## Como se verifica um modelo pronto?

Seja qual for o método, abre o modelo num visualizador e olha por baixo e por trás, onde os erros se escondem. Amplia as texturas em ecrã inteiro, porque um tecido que parece bem na miniatura pode estar desfocado de perto. Depois carrega-o num telemóvel com dados móveis, para ver se o ficheiro é demasiado pesado.

Para fichas de produto precisas, em geral, de dois ficheiros: GLB para a web e para Android, USDZ para RA em aparelhos Apple. [GLB ou glTF para entregar um modelo 3D](/pt/guias/glb-vs-gltf) explica que variante usar, e [o que é um ficheiro USDZ](/pt/guias/ficheiro-usdz) trata do lado da Apple.

## Um exemplo: um candeeiro de pé, de três maneiras

Pega num candeeiro de pé com cúpula de linho e haste de latão. No Blender, quem começa consegue esboçar a haste e a cúpula numa tarde. Dar à textura o aspeto do linho demora muito mais.

A fotogrametria tem dificuldade com o latão polido, que reflete a divisão e baralha o emparelhamento. Quem digitaliza por profissão mateia as partes brilhantes com um spray temporário, algo que não farias a uma peça em stock.

O image-to-3D, a partir de uma fotografia de catálogo limpa, acerta na forma geral e na cor da cúpula. Confere a haste fina de todos os lados na pré-visualização antes de gerar o modelo.

## O que corre mal com cada método?

Cada método falha à sua maneira, e cada falha tem uma causa habitual. Esta é a lista para comparar com um mau resultado.

| Método                        | O que vês                                       | Causa                                                          | Solução                                                                   |
| ----------------------------- | ----------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Programa                      | O modelo chega rodado ou com o tamanho errado   | A escala e a rotação do objeto nunca foram aplicadas           | Aplica todas as transformações e exporta de novo                          |
| Programa                      | O veio da madeira estica-se numa face           | Um desdobramento UV mal feito                                  | Confere com uma textura de xadrez e volta a desdobrar essa face           |
| Fotogrametria                 | Buracos num tampo de mesa branco e liso         | O programa não encontra nada para emparelhar entre fotografias | Fotografa num dia nublado, ou escolhe outro método para essa peça         |
| Fotogrametria                 | A base falta ou funde-se com o chão             | A parte de baixo nunca foi fotografada                         | Aceita-o, ou faz uma segunda sessão com a peça deitada                    |
| LiDAR                         | As pernas finas saem deformadas ou não aparecem | São mais finas do que o sensor consegue distinguir             | Usa fotogrametria para essa peça                                          |
| IA a partir de uma fotografia | As costas não correspondem à peça               | A fotografia nunca mostrou esse lado                           | Usa uma fotografia a três quartos, ou acrescenta uma nota sobre as costas |
| Artista                       | O modelo chega atrasado ou errado               | Uma encomenda sem medidas, formatos nem orçamento              | Envia logo fotografias, medidas, formatos e um orçamento de triângulos    |

## Quais são os limites de cada método?

As digitalizações perdem o que a câmara não conseguiu ver, como a parte de baixo de um sofá assente no chão. Os modelos feitos por ti exigem tempo de aprendizagem, e os encomendados a um artista dependem da disponibilidade dele e das revisões.

Este guia centra-se na criação de modelos de objetos isolados. Uma divisão inteira mobilada é um trabalho diferente de uma cadeira. Para vender mobiliário e decoração, [modelos 3D para ecommerce](/pt/guias/modelos-3d-para-ecommerce) compara os caminhos para um catálogo, e [vender móveis vintage online](/pt/guias/vender-moveis-vintage) trata das peças únicas.

## Perguntas frequentes

### É preciso aprender Blender para criar um modelo 3D?

Não: as aplicações de digitalização e o image-to-3D produzem um modelo sem modelação. Continuas a precisar de avaliar o resultado, porque conferir as costas, as texturas e as partes finas é o que separa um modelo utilizável de um resultado pouco convincente. Aprender Blender compensa se precisares muitas vezes de modelos exatos e editáveis de coisas que ainda não existem.

### Quanto tempo demora criar um modelo 3D?

Varia mais com o método do que com o objeto: o image-to-3D e a digitalização no telemóvel exigem menos tempo de preparação, e a fotogrametria leva uma ou duas horas de disparos mais o processamento. Modelar uma cadeira no Blender pode levar um dia, depois de semanas a aprender o programa. Cada artista indica o prazo da encomenda.

### Posso criar um modelo 3D a partir de uma fotografia?

Sim, com uma ferramenta de image-to-3D, que deduz os lados que a câmara não viu. O resultado mantém a forma geral e os materiais de um produto real, e as costas e os pormenores finos são estimativas que tens de conferir. Funciona melhor com uma fotografia nítida a três quartos de um único objeto sobre fundo simples.

### É o mesmo que fazer um modelo para impressão 3D?

Não: os modelos para ecrãs e RA têm de parecer certos, e os de impressão precisam de medidas exatas e de uma forma fechada e imprimível. O image-to-3D e a maioria das digitalizações produzem o primeiro tipo. Para imprimir, usa CAD e medidas reais.

### Em que formato deve estar um modelo 3D?

GLB para a web, para Android e para a maioria das ferramentas 3D, e USDZ para RA no iPhone e no iPad. Para fichas de produto, guarda os dois. Se uma plataforma ou outro programa pedir outro formato, converte o GLB no Blender em vez de refazer o modelo do zero com outro método.
