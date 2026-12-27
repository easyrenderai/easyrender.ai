---

group: "sketch-to-3d-model"
topic: making
title: "Do esboço ao modelo 3D: passa o desenho de um móvel a 3D"
description: "Do desenho de um móvel ao modelo 3D: que vista desenhar, como digitalizá-la e quando usar IA, decalcar no Blender ou no SketchUp, ou trabalhar em CAD."
date: 2027-01-21
updated: 2027-01-21
author: Jorge Rodríguez
authorType: person
keyword: "esboço para modelo 3d"
cta: "Desenha a tua peça a três quartos, digitaliza a folha bem plana e vê o móvel em nove vistas na pré-visualização grátis antes de mudares uma única linha."
---

Para passar um esboço a modelo 3D, desenha uma peça numa folha limpa, digitaliza-a bem plana e escolhe o caminho. Com IA, um desenho a três quartos mostra-te logo a ideia. No Blender ou no SketchUp, decalcas vistas de frente e de lado, sem perspetiva, e controlas a forma. Se alguém vai construir a partir do ficheiro, usa CAD.

![Ilustração de uma cadeira de baloiço, metade em madeira de freixo clara e metade em argila cinzenta sob uma malha branca](/blog/illustrations/sketch-to-3d-model/hero.webp "Ilustração, não um resultado do Easy Render: uma cadeira de baloiço em freixo claro, metade acabada e metade malha 3D.")

Este guia é para uma peça que ainda não existe. Se a podes fotografar, começa antes pelo [modelo 3D de um móvel a partir de uma fotografia](/pt/guias/modelo-3d-movel-a-partir-de-fotografia). Se só tens a ideia e nenhum desenho, [o ChatGPT pode desenhar uma primeira imagem de referência](/pt/guias/chatgpt-modelos-3d).

## Que desenho precisas de fazer?

Depende de quem o vai ler. **O nosso conselho: dá à IA um desenho a três quartos e decalca a partir de vistas de frente e de lado, sem perspetiva.** O primeiro mostra três faces numa só imagem; as outras mantêm certas as larguras e as alturas.

| Desenho                         | O que mostra                                                               | Usa-o para                                    | Não o uses para                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Vista a três quartos            | A frente, um lado e o topo ao mesmo tempo, por isso a profundidade está lá | IA, que lê o volume a partir de uma só imagem | Decalcar. O lado mais afastado fica desenhado mais pequeno, por isso as linhas não te dão medidas |
| Vista de frente, sem perspetiva | A largura, a altura e o sítio das pernas, gavetas e prateleiras            | Decalcar e conferir proporções                | IA, se for o único desenho. Não diz nada sobre a profundidade                                     |
| Vista de lado, sem perspetiva   | A profundidade, a altura e a inclinação das costas ou de uma perna         | Decalcar, ao lado da vista de frente          | IA, se for o único desenho                                                                        |

![A mesma mesa de apoio desenhada duas vezes: de frente, sem perspetiva, e a três quartos com o tampo, a frente e um lado à vista](/blog/illustrations/sketch-to-3d-model/drawing-views.webp "Ilustração: uma mesa de apoio, dois desenhos. Os números contam as pernas que cada vista mostra, duas contra quatro; não os ponhas no teu desenho. Os dois foram desenhados no Blender, não à mão.")

Se tens dez minutos, faz dois desenhos: o de três quartos para a IA e um rápido, só de frente. O de frente também te serve de régua mais tarde, quando conferires se o modelo manteve as proporções.

## O que tem de mostrar o desenho?

Todas as partes, fechadas e separadas umas das outras. Um desenho pode ser bonito e mesmo assim deixar de fora o que um modelo 3D precisa, como a quarta perna ou o vão debaixo da prateleira.

1. **Uma peça por folha,** inteira, com algum branco à volta.
2. **Contornos fechados,** com traço escuro em papel branco. Onde duas partes se tocam, desenha a linha de união.
3. **Todas as pernas.** Se uma ficar escondida atrás de outra, roda um pouco a peça até se ver um bocado de cada uma.
4. **Os vãos.** Desenha o que se veria através deles: a perna de trás, o rebordo da prateleira, o chão.
5. **Mais nada.** Apaga linhas de construção, setas, notas e medidas.
6. **Os materiais noutra folha,** numa frase, como "estrutura em carvalho oleado, assento em corda entrançada". Vais precisar dela se corrigires as vistas.

Se as costas importam e não são lisas, desenha-as numa segunda folha. Guarda essa para ti, para a comparares com as costas do modelo.

![Dois desenhos de uma mesa de apoio: um de linhas fechadas; outro com linhas abertas, medidas escritas e um banco ao lado](/blog/illustrations/sketch-to-3d-model/drawing-ready.webp "Ilustração: de um lado, pronto; do outro, ainda não. Fecha as linhas, tira as medidas e deixa uma só peça na folha.")

### Faz primeiro duas verificações no papel

Não custam nada e apanham os erros enquanto uma borracha ainda os resolve.

**1. Pede a outra pessoa que conte.** Pergunta a alguém que não conheça a tua ideia quantas pernas, gavetas, portas e prateleiras tem a peça, e que partes são abertas. Se um número não bater com o teu, essa parte não está clara: volta a desenhá-la.

**2. Aponta a proporção.** Mede com uma régua o desenho de frente e divide a largura pela altura.

Imagina uma mesa de apoio que deve ter 50 cm de largura e 55 cm de altura: 50 ÷ 55 = 0,91. Se o teu desenho tem 10 cm de largura e 11 cm de altura, 10 ÷ 11 também dá 0,91 e as proporções estão certas.

Se o desenho der 1,05, desenhaste uma mesa mais larga do que queres. Corrige-a agora e guarda o número para o fim.

## Como se digitaliza um desenho para 3D?

Bem plano, com luz uniforme e guardado como imagem. Numa fotografia tirada em ângulo, um lado do papel parece mais comprido, e a peça muda de forma com ele.

- **Scanner de mesa:** 300 ppp (pontos por polegada) chegam. Uma folha A4 fica com cerca de 2480 × 3508 píxeis.
- **iPhone ou iPad:** abre uma nota na app Notas, toca no botão de anexo e em **Digitalizar documentos**, arrasta os cantos até às margens do papel e toca em **Manter digitalização**, como [explica a Apple](https://support.apple.com/pt-pt/108963).
- **Android:** abre a app Google Drive, toca no botão da câmara (**Camera**), tira a fotografia, acerta as margens em **Crop & Rotate** (recortar e rodar) e guarda. Os [passos da Google, em inglês](https://support.google.com/drive/answer/3145835?hl=en&co=GENIE.Platform%3DAndroid) deixam escolher `.jpg` em vez de `.pdf`, por isso escolhe `.jpg`. No teu telemóvel, estes nomes podem aparecer em português.

Se ficares com um PDF, passa-o a imagem antes de continuares. Num Mac, abre-o na app Pré-visualização e escolhe **Ficheiro > Exportar**, com [JPEG ou PNG](https://support.apple.com/pt-pt/guide/preview/prvw1012/mac) como formato. Em qualquer outro aparelho, abre o PDF com o desenho a encher o ecrã e faz uma captura de ecrã.

Depois recorta à volta da peça com uma pequena margem, deixa pelo menos 800 píxeis no lado mais curto e sobe o contraste até o papel ficar branco sem perderes a linha mais fina. Mede outra vez a largura e a altura no ecrã. Se a proporção mudou, volta a digitalizar.

## Deves usar IA, Blender, SketchUp ou CAD?

Responde a duas perguntas: alguém vai construir a peça a partir deste ficheiro? Já sabes modelar, ou queres aprender? CAD é o desenho técnico por computador, em que escreves cada medida.

![Diagrama de decisão: medidas exatas levam a CAD, modelar pela tua mão leva a decalcar, e ver a ideia depressa leva à IA](diagram:sketch-route "Diagrama: duas perguntas escolhem o caminho, e a primeira é se alguém vai construir a peça a partir do ficheiro.")

| Caminho              | O que precisas de saber                              | O que obténs                                                              | Escolhe outro quando                                          |
| -------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------- |
| IA                   | Digitalizar um desenho e comparar vistas             | Um modelo com texturas para mostrar, pôr numa página ou ver numa divisão  | Precisas de medidas exatas ou de um ficheiro para fabricar    |
| Decalcar no Blender  | As bases da modelação, ou paciência para as aprender | Um modelo limpo, com qualquer curva que saibas construir                  | Nunca abriste um programa 3D e precisas do modelo esta semana |
| Decalcar no SketchUp | Desenhar faces e puxá-las até serem volumes          | Um modelo arrumado de uma peça de linhas retas: mesas, estantes, armários | A peça é estofada ou cheia de curvas                          |
| CAD                  | Trabalhar com medidas escritas                       | Um modelo cujas dimensões são as que escreveste                           | Ainda estás a mudar a ideia, ou o desenho não tem medidas     |

**A IA é o caminho errado se precisas de medidas exatas ou de um ficheiro para fabricar.** Um modelo gerado mostra a uma oficina o aspeto: a forma, as proporções, o material. Para construir a peça, ela precisa de um desenho com cotas, ou seja, com as medidas escritas, e esse vem do CAD ou de alguém que o desenhe.

Podes combinar os caminhos. Usa a IA para decidires entre duas ideias e depois decalca a vencedora ou desenha-a em CAD. Os métodos para objetos que já existem, como a digitalização 3D, estão em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

## Como se transforma um desenho num modelo 3D com IA?

Carrega o desenho a três quartos onde carregarias uma fotografia e confere as vistas antes de criares o modelo. Estes são os passos no Easy Render, com uma conta gratuita e sem cartão para a pré-visualização.

1. **Clica em Carregar uma foto** e escolhe a digitalização: JPEG, PNG, WebP ou AVIF. A pré-visualização arranca assim que escolhes o ficheiro.
2. **Cria a tua conta gratuita** para veres o resultado. Não é preciso cartão.
3. **Olha para as nove vistas:** oito à volta da peça e uma de cima. O desenho é lido como o projeto de um objeto sólido, por isso as vistas devem mostrar uma peça com volume e sombras, e não traços a lápis.
4. **Volta a contar, vista a vista.** Usa os números da verificação no papel: pernas, gavetas, prateleiras, vãos.
5. **Olha para as costas.** O teu desenho não as mostra, por isso o que vês é uma proposta. Compara-a com a tua segunda folha, se a fizeste.
6. **Corrige antes de criares o modelo.** Em **Corrigir uma vista** clicas num ponto e dizes o que mudar ali. **Corrigir as vistas** redesenha-as todas, e a caixa de texto é o sítio para indicares o material, a cor ou um vão que tem de ficar aberto. Vês o custo em créditos antes de confirmares.
7. **Clica em Criar o modelo 3D.** Custa {{renderCredits}} créditos, que te são devolvidos se a criação falhar. Os planos estão na [página de preços](/pt/precos).

Também podes mudar o desenho e carregá-lo outra vez, que é o que faríamos com uma parte que nunca ficou clara no papel. As pré-visualizações grátis têm um limite diário, por isso confere primeiro o desenho com a lista acima.

**Dá-lhe um tamanho.** Abre o separador **Tamanho** e escreve a largura, a profundidade ou a altura em centímetros. Se sabes a altura, escreve essa: o modelo inteiro ajusta-se a ela por igual, e os ficheiros e a vista em realidade aumentada (RA) usam essa medida.

**Descarrega-o.** O GLB serve para a web, para Android e para a maioria dos programas 3D, e o USDZ para aparelhos Apple. O menu ao lado do botão de descarregar também tem OBJ, FBX e BLEND, para continuares a editar. Para o SketchUp, segue os passos para [importar o GLB](/pt/guias/importar-moveis-3d-sketchup).

## Como se decalca um desenho no Blender?

Leva o desenho de frente para o programa, define o tamanho uma vez e constrói o modelo a seguir as linhas. O Blender é gratuito, e o manual descreve as [imagens de referência](https://docs.blender.org/manual/en/latest/modeling/empties.html) para isto mesmo. Os nomes vão em inglês, com os da versão portuguesa entre parênteses; alguns, como **Reference**, não estão traduzidos.

1. **Passa à vista de frente** com `Numpad 1` (o 1 do teclado numérico), ou com **View > Viewpoint > Front** (**Visualizar > Ponto de Vista > Frente**) se o teu teclado não o tiver.
2. **Adiciona o desenho** sem saíres dessa vista: **Add > Image > Reference** (**Adicionar > Imagem > Reference**), e escolhe o ficheiro. Se não ficar virado para ti, apaga-o, volta à vista de frente e adiciona-o de novo.
3. **Deixa ver o modelo através dele.** No separador **Object Data** (**Dados do objecto**) da imagem, põe **Depth** (**Profundidade**) em **Front** (**Frente**), marca a caixa de **Opacity** (**Opacidade**) e baixa o valor. É a dica do próprio manual.
4. **Define o tamanho.** Calcula um número, explicado abaixo, e escreve-o em **Size** (**Tamanho**), no mesmo separador.
5. **Adiciona o desenho de lado** da mesma forma, a partir de **View > Viewpoint > Right** (**Direita**, `Numpad 3`). Este tem o seu próprio **Size**: calcula-o com a profundidade da peça em vez da largura. Depois carrega em `G` e desliza-o até os pés ficarem ao nível dos do desenho de frente.
6. **Constrói com caixas e cilindros** por cima das linhas: tampo, pernas, prateleira. Deixa as arestas arredondadas e os materiais para o fim.

![Vista de frente no Blender: o desenho a linha de uma mesa de apoio com o tampo e a perna esquerda já cobertos por caixas](/blog/figures/sketch-to-3d-model/tracing-view.webp "Blender 5.2, vista de frente: o desenho por cima, com pouca opacidade, e as primeiras caixas construídas debaixo das linhas.")

**O número para Size.** Multiplica a largura que queres pelos píxeis do lado mais comprido da imagem e divide pelos píxeis que a peça ocupa:

> Size = largura da peça em metros × lado mais comprido da imagem em píxeis ÷ largura da peça em píxeis

No nosso desenho da mesa de apoio, a imagem tem 1200 × 1200 píxeis e a mesa ocupa 804, de uma borda à outra. Deve ter 50 cm de largura, por isso 0,50 × 1200 ÷ 804 = 0,746. No Blender, os decimais escrevem-se com ponto: `0.746`.

Para leres esses píxeis, abre a imagem em qualquer editor que mostre o tamanho de uma seleção e arrasta uma caixa de uma borda exterior da peça até à outra. A largura da caixa é o número de que precisas.

Para conferires, adiciona um cubo, carrega em `N` e põe as **Dimensions** (**Dimensões**) em 0,50 × 0,40 × 0,55 m. Na vista de frente, clica no desenho para o selecionares, carrega em `G` e desliza-o até a borda esquerda e os pés coincidirem com o cubo. A borda direita e o topo também devem coincidir; se não, corrige primeiro o **Size**.

Não decalques assim uma vista a três quartos feita à mão. Deixa-a aberta ao lado do programa e vai olhando para ela.

## Como se decalca um desenho no SketchUp?

Com o desenho de frente deitado, decalca cada parte como uma face e puxa-a até ser um volume. Resulta bem em peças feitas de tábuas direitas. Os nomes dos menus são os da versão em inglês.

1. **Recorta primeiro o desenho.** O SketchUp reduz qualquer imagem acima de [1024 × 1024 píxeis](https://help.sketchup.com/en/sketchup/importing-and-exporting-image-files), por isso não os gastes em papel branco.
2. **Importa-o:** **File > Import** e depois **Use As Image**. Clica uma vez para o primeiro canto e outra para o canto oposto.
3. **Olha para ele mesmo de cima:** **Camera > Standard Views > Top**, com **Parallel Projection** (projeção paralela, sem perspetiva) ligada. As duas opções estão nos [passos do SketchUp para decalcar](https://help.sketchup.com/en/sketchup/importing-and-using-2d-images).
4. **Define a medida.** Com a [ferramenta Tape Measure](https://help.sketchup.com/en/sketchup/scaling-your-model-or-parts-your-model), a fita métrica, clica nas duas pontas de uma largura que conheças, escreve a largura verdadeira, carrega em Enter e aceita redimensionar o modelo.
5. **Decalca uma parte de cada vez, como forma fechada,** e dá-lhe a profundidade verdadeira com a ferramenta [Push/Pull](https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d). Transforma-a num [grupo](https://help.sketchup.com/en/sketchup/grouping-geometry) com **Edit > Make Group** antes de decalcares a seguinte, para as partes não se colarem umas às outras.
6. **Acrescenta o que a vista de frente esconde.** Copia as pernas da frente para fazeres as de trás.
7. **Põe a peça de pé.** Decalcaste a frente deitada, por isso seleciona tudo e roda 90° com a [ferramenta Rotate](https://help.sketchup.com/en/sketchup/flipping-mirroring-rotating-and-arrays).

O SketchUp também pode partir de uma imagem em perspetiva com o [Match Photo](https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo). Pede ângulos retos, uma vista a cerca de 45° de um canto, dois pontos de fuga e uma imagem sem recortes. Um esboço à mão livre raramente cumpre as quatro condições, por isso decalca antes a vista de frente.

## Como se passa um desenho 2D com medidas a modelo 3D?

Em CAD, onde escreves cada medida e usas o desenho só como fundo. Um desenho com cotas é um desenho técnico: os números contam mais do que as linhas.

- **Fusion** (nomes em inglês): **Insert > Canvas** coloca a [imagem num plano](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-INSERT-CANVAS.htm). Pede-te a imagem e um plano, por isso escolhe o da frente. Depois clica nela com o botão direito na pasta **Canvases**, escolhe [**Calibrate**](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-SCALE-CANVAS.htm), clica em dois pontos e escreve a distância entre eles.
- **FreeCAD:** **File > Import** (**Ficheiro > Importar**) transforma a imagem num [plano de imagem](https://wiki.freecad.org/Std_Import). Faz duplo clique nele na árvore, escolhe o plano da frente (XZ), carrega em **Calibrate** (**Calibrar**), marca dois pontos e escreve a medida.

Calibra pela medida mais comprida escrita no desenho, porque um pequeno desvio pesa menos numa distância longa. Depois confere uma segunda. Se não coincidirem, confia no número escrito e não na linha.

A seguir, constrói por cima da imagem. No programa, cria um esboço novo no mesmo plano, desenha o contorno de uma parte, escreve as medidas verdadeiras e transforma-o num sólido com [**Extrude**](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-EXTRUDE-SOLID.htm) no Fusion ou **Pad** no FreeCAD, que em português aparece como **Encher (pad)**. Repete para cada parte.

Se esta não é a tua área e tens de entregar a peça a uma oficina, [contratar um modelador 3D](/pt/comparacoes/modelador-3d-ou-ia) pode ser o caminho mais curto. Pede um desenho com cotas, além do modelo.

## Como se confere o modelo com o esboço?

Com as mesmas duas verificações que fizeste no papel, pela mesma ordem.

1. **Conta.** Dá a volta completa ao modelo e conta pernas, gavetas, portas, prateleiras e vãos. Melhor ainda, pede-o a quem contou no papel.
2. **Compara a proporção.** Abre o GLB num visualizador que mostre as medidas, como o nosso em `easyrender.ai/3d-viewer` (página em inglês), e divide a largura da frente pela altura. A frente pode ser qualquer das duas medidas horizontais, por isso olha para o modelo para veres qual é.

No caso da mesa de apoio, o desenho deu 0,91. Supõe que o modelo mede 52 cm de largura e 55 cm de altura: dá 0,95, cerca de 4 % mais largo do que o desenho.

Se 4 % importam ou não, depende do uso. Para mostrar uma ideia, põe o modelo ao lado do desenho e decide a olho. Para uma peça que tem de preencher um vão numa parede, não te fies em nenhuma proporção: usa CAD.

## O que corre mal, e como se resolve?

Começa pelo papel, porque é o mais fácil de mudar. As linhas da tabela que falam do desenho são conselhos nossos, não resultados de testes; as duas últimas vêm da forma como funcionam o Blender e o SketchUp.

| O que vês                                                             | O que conferir primeiro                                   | Solução                                                                                |
| --------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Uma perna a mais ou a menos                                           | Havia uma perna escondida ou com o contorno aberto        | Roda a peça no desenho até se verem todas as pernas e fecha cada uma                   |
| Um vão sai maciço                                                     | Nada no desenho diz que está vazio                        | Desenha o que se vê através dele, ou indica o vão em **Corrigir as vistas**            |
| O material não é o que querias                                        | O desenho só tem linhas                                   | Indica o material e a cor em **Corrigir as vistas**                                    |
| Aparecem notas ou setas na peça                                       | Estavam no desenho                                        | Apaga-as e volta a digitalizar                                                         |
| A peça sai mais larga ou mais baixa do que a desenhaste               | O papel foi fotografado em ângulo                         | Digitaliza-o bem plano, acerta os cantos e confere a proporção                         |
| Ao carregares o desenho, aparece o aviso de que a imagem parece vazia | As linhas estão demasiado claras                          | Repassa-as com uma caneta escura ou sobe o contraste                                   |
| Duas peças coladas                                                    | Dois desenhos na mesma folha                              | Recorta e carrega um de cada vez                                                       |
| As costas não são como as imaginaste                                  | A vista a três quartos não as mostra                      | Corrige a vista de trás antes de criares o modelo                                      |
| No Blender, o desenho desaparece quando rodas a vista                 | A imagem está definida para aparecer só em algumas vistas | Em **Show In**, liga **Perspective** (**Perspectiva**) e desliga **Only Axis Aligned** |
| No SketchUp, as linhas ficam desfocadas                               | A imagem passava de 1024 × 1024 píxeis e foi reduzida     | Recorta à volta da peça e importa-a de novo                                            |

## Perguntas frequentes

### Posso usar um esboço a lápis, ou tem de ser a tinta?

Para decalcar, o lápis serve, porque só precisas de ver as linhas. Para a IA, o nosso conselho é dares-lhe o contorno mais nítido que conseguires: repassa as linhas finais com uma caneta escura, apaga o resto e sobe o contraste. Se as linhas forem muito claras, o desenho pode ser recusado como imagem vazia.

### A IA consegue ler as medidas escritas no meu desenho?

Sugerimos que as apagues antes de digitalizar, para só ficarem as linhas da peça. No Easy Render escreves a largura, a profundidade ou a altura no separador Tamanho, e os ficheiros usam-na. Se todas as medidas têm de ser exatas, trabalha em CAD e escreve lá cada uma, com o desenho como fundo.

### Posso transformar um esboço em modelo 3D de graça?

Sim, se fores tu a modelar: o Blender e o FreeCAD são gratuitos, e ambos aceitam o teu desenho como fundo. Com IA, no Easy Render, a pré-visualização de nove vistas é grátis com uma conta e sem cartão, até um limite diário. Corrigir uma vista ou criar o ficheiro 3D custa créditos.

### Que ficheiro devo descarregar para continuar a editar?

Para o Blender, escolhe BLEND, ou GLB se queres um ficheiro que outros programas também abram. Para o SketchUp, usa GLB se tens um plano Pro ou Studio no computador, versão 2024 ou posterior, e deixa o FBX e o OBJ para os programas que os pedirem. Guarda uma cópia intacta e edita outra.
