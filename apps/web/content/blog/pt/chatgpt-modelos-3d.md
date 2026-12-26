---

group: "chatgpt-3d-model"
topic: making
title: "O ChatGPT consegue criar modelos 3D? O que já funciona"
description: "Sim, por três vias: código, imagem de referência ou ferramenta 3D ligada. O que fazem hoje o ChatGPT, o Claude e o Gemini, com um prompt para copiar."
date: 2027-01-05
updated: 2027-01-05
author: Jorge Rodríguez
authorType: person
keyword: "chatgpt 3d"
cta: "O teu produto já existe, por isso não precisas de script: carrega uma fotografia dele e vê as nove vistas grátis."
---

Sim, o ChatGPT consegue criar modelos 3D por três vias: escreve o código que constrói a forma, desenha uma imagem de referência para uma ferramenta de image-to-3D ou usa uma ferramenta 3D que lhe ligues. O código serve para objetos simples com medidas conhecidas. Se o produto já existe, parte de uma fotografia.

![Ilustração de um pião de madeira equilibrado na ponta, com uma metade em ácer torneado e a outra em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/chatgpt-3d-model/hero.webp "Ilustração, não um resultado do Easy Render: um pião de madeira, metade acabado e metade em malha 3D.")

## Consegues abrir noutro programa o modelo 3D que o ChatGPT cria?

Consegues, mas o que recebes depende da via. Com código recebes um script, e o ficheiro 3D só aparece quando um programa o executa. Um desenho é uma imagem plana que outra ferramenta tem de transformar em modelo, enquanto uma ferramenta ligada devolve o próprio modelo.

Duas perguntas bastam para escolheres a via:

- **Consegues descrever o objeto com cilindros, caixas e medidas?** Pede código.
- **Existe e podes fotografá-lo?** Usa uma ferramenta ligada, ou carrega tu a fotografia numa ferramenta de image-to-3D.

Se a resposta a ambas for não, o objeto ainda é uma ideia. É para isso que serve o desenho. Se já o desenhaste à mão, vê [como digitalizar o desenho e passá-lo a 3D](/pt/guias/esboco-para-modelo-3d).

![Um pedido a um assistente divide-se em três vias: código que um programa executa para criar um ficheiro 3D, uma imagem de referência que uma ferramenta de image-to-3D transforma em modelo, e uma ferramenta 3D ligada que devolve o modelo](diagram:assistant-3d-routes "Esquema, não uma captura de ecrã: o mesmo pedido e aquilo com que ficas no fim de cada via.")

Seja qual for a via, o teste é o mesmo. O ficheiro abre num visualizador fora do chat, podes rodá-lo e tem mais de zero triângulos. A imagem de um banco falha nos três pontos.

## O que fazem hoje o ChatGPT, o Claude e o Gemini?

Esta tabela vem das páginas de cada empresa, lidas a 26 de dezembro de 2026. "Não encontrado" quer dizer que essas páginas não o mencionam, não que seja impossível. Os planos e as exportações mudam com frequência, por isso abre a página indicada antes de pagares um plano.

|                                          | ChatGPT                                                                                                                                                                  | Claude                                                                                                                                                              | Gemini                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3D que podes rodar no ecrã               | Sim, no Space (Plus, Pro, Business, Enterprise), cujas páginas podem ter [um modelo 3D para explorar](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) | Sim, no 3D Builds. Também cria [páginas HTML e React](https://support.claude.com/pt/articles/12111783-create-and-edit-files-with-claude), que podem ter uma cena 3D | Sim, [modelos interativos no chat](https://workspaceupdates.googleblog.com/2026/08/generate-interactive-simulations-and-models-in-the-Gemini-app.html)                                                                                                                                                                                       |
| Exportação de ficheiros 3D incluída      | Não encontrado                                                                                                                                                           | [3D Builds](https://support.claude.com/pt/articles/19151300-get-started-with-claude-3d-builds), em beta no Pro, Max e Ultra: STL, 3MF e STEP                        | Não confirmada hoje. Em fevereiro de 2026, a Google disse que o [Deep Think](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/) podia transformar um esboço num ficheiro para impressão 3D; a [página atual dos modelos](https://support.google.com/gemini/answer/18648722?hl=pt-PT) não o inclui |
| Imagens de referência                    | Sim, [em todos os planos](https://help.openai.com/pt-pt/articles/11084440-images-in-chatgpt)                                                                             | Não encontrado                                                                                                                                                      | Sim, [até quatro por prompt](https://support.google.com/gemini/answer/14286560?hl=pt), ou dez com o AI Pro ou o Ultra                                                                                                                                                                                                                        |
| Ferramentas 3D prontas a ligar           | Plugins, como o [Meshy 3D](https://chatgpt.com/plugins/meshy), com uma conta Meshy                                                                                       | Conectores, como o [do Blender](https://claude.com/marketplace/plugins/blender), que precisa de um add-on no Blender                                                | Não encontrado na [lista de aplicações ligadas](https://support.google.com/gemini/table/17434654?hl=pt-PT) da Google                                                                                                                                                                                                                         |
| A tua própria ferramenta, através do URL | [Business e Enterprise/Edu](https://help.openai.com/pt-pt/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), na web                                            | [Todos os planos](https://support.claude.com/pt/articles/11175166), com um único conector personalizado no Free                                                     | [Contas pessoais](https://support.google.com/gemini/answer/17209137), a partir dos 18 anos, nos EUA, em inglês e com o histórico ligado                                                                                                                                                                                                      |

Não testámos os três lado a lado, por isso este guia não os classifica. A tabela mostra o que o teu plano te permite. A secção seguinte funciona com qualquer assistente que escreva código.

## Como obter um ficheiro 3D a partir de código?

Precisas de dois programas: o assistente, que escreve o script, e o Blender, que o executa. O Blender é [gratuito e de código aberto](https://github.com/blender/blender), e instala-se a partir de [blender.org](https://www.blender.org/download/). O assistente nunca toca no teu computador, porque és tu que copias o script para um ficheiro e o executas.

1. **Escolhe um objeto feito de formas simples.** Um banco, uma prateleira, uma caixa ou um vaso liso servem. Uma poltrona estofada não, porque ninguém consegue descrever-lhe as pregas em números.
2. **No pedido, indica medidas, unidades e onde fica o chão.** Cola isto e muda o objeto: `Write a Blender 5.2 Python script that builds a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards. Use metres. One oak material. Put the lowest point exactly at Z = 0. Export a GLB to the path given after "--". Print triangle count, bounding box, lowest point and file size.` Está em inglês porque foi essa a versão que testámos; o resto podes pedi-lo em português.
3. **Lê o script antes de o executares.** Deve criar formas e escrever um ficheiro. Se descarregar alguma coisa, apagar pastas ou pedir uma chave, não o executes. O nosso tinha 265 linhas, por isso, se não perceberes o teu, pede ao assistente que explique cada linha que lê, escreve ou descarrega algo.
4. **Guarda-o como texto simples.** Cria uma pasta vazia e guarda lá o script como `stool.py`. No Editor de Texto do Mac, escolhe primeiro **Formatação > Converter em texto simples**.
5. **Abre um terminal nessa pasta.** Abre o Terminal no Mac ou o PowerShell no Windows, escreve `cd` e um espaço, arrasta a pasta para a janela e carrega em Enter.
6. **Executa-o.** No Mac: `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
7. **Confere cinco números:** mais de zero triângulos, largura e profundidade de 0,320 m ou pouco mais, porque as pernas podem sobressair (no nosso: 0,320 e 0,342), altura de 0,450 m e ponto mais baixo em 0. Depois arrasta o GLB para o visualizador 3D gratuito do Easy Render, em `easyrender.ai/3d-viewer` (página em inglês, funciona no navegador), roda o modelo e espreita por baixo.
8. **Pede uma correção de cada vez,** com uma das duas mensagens abaixo.

Se o script parar com um erro, envia a mensagem de erro inteira, não um resumo, e a versão exata do teu Blender. Foi o que bastou para corrigir o nosso, e a mensagem pode ser esta:

> O script parou e não criou nenhum ficheiro. Uso o Blender 5.2.3 LTS. Corrige a causa, não mudes mais nada e envia-me outra vez o script completo. Isto é tudo o que apareceu no terminal: (cola aqui)

Se o script correr mas um número estiver errado, diz o que esperavas e o que obtiveste. Esta mensagem é um modelo, por isso troca os números pelos teus:

> O ponto mais baixo está em -0.0018 m e devia estar em 0. Corta os pés a direito em Z = 0 e mantém o topo do assento a 0.450 m. Não mudes mais nada. Mostra outra vez os cinco números.

Se ao fim de três rondas ainda não passar nas cinco verificações, experimenta outra via.

No Windows, começa o comando por `& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"` e mantém o resto igual. Confirma esse caminho na tua instalação. Nós só o executámos num Mac.

No comando, `--background` faz com que não se abra nenhuma janela, e `--factory-startup` ignora a tua cena inicial guardada, para o resultado não depender da tua configuração.

### E se não tiveres o Blender?

Primeiro, pede ao assistente que seja ele a executar o código e que te dê o GLB. O ChatGPT [consegue executar Python](https://help.openai.com/pt-pt/articles/8437071-data-analysis-with-chatgpt) e o Claude [consegue criar ficheiros](https://support.claude.com/pt/articles/12111783-create-and-edit-files-with-claude), mas nenhuma das páginas menciona o GLB e não o testámos. Se não aparecer nada para descarregar, usa uma página web.

A Three.js, uma biblioteca que desenha 3D no navegador, tem [um exportador que escreve ficheiros GLB](https://threejs.org/docs/pages/GLTFExporter.html). A página carrega a Three.js a partir da internet, por isso precisas de ligação.

1. **Pede a página.** `Write one HTML page that uses Three.js to build a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards, lowest point at zero. Work in metres. Let me turn it with the mouse, and add a button that downloads it as a GLB with GLTFExporter, binary set to true.`
2. **Guarda a resposta como texto simples, com o nome** `stool.html`, e abre-a no navegador.
3. **Carrega no botão** e abre o GLB num visualizador à parte.

Connosco, este prompt funcionou à primeira no Chromium, também numa só tentativa e com o mesmo modelo de IA do teste no Blender, mais abaixo. O banco rodou, e o botão descarregou um GLB de 0,320 × 0,342 × 0,450 m, com 4128 triângulos e 95 560 bytes.

No Claude Pro, Max ou Ultra, o 3D Builds não te pede código, mas exporta STL, 3MF ou STEP, não GLB. Segundo a Anthropic, o primeiro design [costuma demorar vários minutos](https://support.claude.com/pt/articles/19151300-get-started-with-claude-3d-builds).

No Claude, ativa **Criar e editar arquivos** em **Configurações > Capacidades**, pede o 3D Builds pelo nome e indica as medidas. Depois usa **Compartilhar > Exportar**. São os nomes da ajuda do Claude, escrita em português do Brasil; em inglês, procura **Settings > Capabilities** e **Share > Export**.

### Que tipo de código deves pedir?

| Pede                  | Recebes                                                       | Usa-o para                                              | Falha quando                                                                                                                           |
| --------------------- | ------------------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Python para o Blender | GLB, FBX, OBJ ou um ficheiro do Blender                       | Um objeto com material que vai para uma página web      | Não tens o Blender, ou a forma é orgânica                                                                                              |
| Um script OpenSCAD    | Um sólido que alteras mudando números, guardado em STL ou OFF | Peças técnicas cujas medidas vão mudar                  | Queres aspeto de produto: [o próprio site](https://openscad.org/about.html) diz que o OpenSCAD se centra no CAD, não no lado artístico |
| Uma página Three.js   | Uma cena no navegador                                         | Uma demonstração rápida, ou um modelo sem instalar nada | Te esqueces de pedir o botão de exportação                                                                                             |

Se o modelo vai para uma página web, pede GLB, porque guarda a forma e o material num só ficheiro. [O que contém um ficheiro GLB](/pt/guias/ficheiro-glb) explica como o abrir e verificar.

## O que aconteceu quando testámos este prompt?

Demos o prompt do passo 2, palavra por palavra, ao Claude Opus 5.6 no Claude Code, e pedimos-lhe que respondesse de uma só vez, sem executar nem consultar nada. Foi uma única tentativa, e não com o ChatGPT nem com o Gemini, por isso não compara assistentes. Executámos cada script no Blender 5.2.3 LTS, num Mac.

A ronda 1 parou com `RuntimeError: internal error setting the array` e não criou nenhum ficheiro. O script lia duas vezes uma lista que só se pode ler uma. Colámos o erro inteiro e a versão do Blender, e a ronda 2 trocou uma linha por duas e passou nas cinco verificações.

| Verificação                 | Pedido                  | Ronda 1                   | Ronda 2                                       |
| --------------------------- | ----------------------- | ------------------------- | --------------------------------------------- |
| Ficheiro                    | Um GLB                  | Nenhum, parou com um erro | 105 088 bytes                                 |
| Largura do assento          | 0,320 m                 | Sem ficheiro              | 0,320 m                                       |
| Profundidade, com as pernas | Não indicada            | Sem ficheiro              | 0,342 m                                       |
| Altura                      | 0,450 m                 | Sem ficheiro              | 0,450 m                                       |
| Ponto mais baixo            | 0                       | Sem ficheiro              | 0,000 m                                       |
| Triângulos                  | Não indicados           | Sem ficheiro              | 2864                                          |
| Material                    | Um material de carvalho | Sem ficheiro              | Um, com uma textura de veio que ninguém pediu |

![Ilustração de um banco redondo de carvalho com três pernas inclinadas para fora e mais finas em baixo, renderizada a partir do modelo que o script da ronda 2 criou](/blog/illustrations/chatgpt-3d-model/stool.webp "Ilustração, não um resultado do Easy Render: o banco da ronda 2, construído por um script e renderizado no Blender.")

Nesta execução, todas as medidas que escrevemos saíram exatas, incluindo os 30 mm do assento, e para mudar uma basta alterar um número. Com a superfície é diferente. O script desenhou o seu próprio veio, por isso o modelo parece um banco de carvalho qualquer e não o teu, que tem os seus próprios nós, desgaste e encaixes.

![Modelo 3D interativo de um banco redondo de carvalho com três pernas, criado por um script em Python](/blog/models/chatgpt-stool.glb "Feito com código, não com o Easy Render: o banco da ronda 2, com 2864 triângulos e uma textura desenhada pelo script. Arrasta para o rodares e espreita por baixo.")

### Porque é que o prompt menciona o chão?

Um script anterior, mais simples e também escrito pelo Claude, deixou as pernas 1,8 mm abaixo do chão. Cada perna terminava num disco plano e, ao inclinar-se, o bordo interior desse disco descia. Levantar o banco inteiro resolveu isso, mas deixou-o 2 mm mais alto do que devia: volta a conferir a altura depois de cada correção.

![Ilustração da ponta de uma perna do banco em dois estados, primeiro com o bordo interior abaixo da linha do chão e depois com esse bordo a tocar no chão](/blog/illustrations/chatgpt-3d-model/stool-foot.webp "Ilustração, não um resultado do Easy Render: uma perna do script anterior, 1,8 mm abaixo do chão e depois a tocá-lo, com o chão cortado para se ver a ponta.")

## Quando é que basta uma imagem de referência?

Usa uma imagem desenhada quando o objeto ainda é uma ideia e o queres ver em 3D antes de alguém o fabricar. A imagem é só o ponto de partida. Continuas a precisar de uma ferramenta de image-to-3D para a transformar em modelo.

1. **Pede um só objeto, inteiro.** `Uma fotografia de produto de um banco redondo de carvalho com três pernas, vista a três quartos e ligeiramente de cima, com o objeto inteiro no enquadramento, fundo claro e liso, luz suave e uniforme, sem texto.`
2. **Pede os outros lados editando essa imagem.** `Mostra o mesmo banco visto de trás. Mantém as pernas, o bordo do assento e a madeira exatamente iguais.` Se começares uma imagem nova de cada vez, recebes um banco diferente de cada vez.
3. **Compara as partes que definem o design.** Conta as pernas e depois confere pegas, costuras e espessuras em todas as vistas.
4. **Se as vistas não coincidirem, fica só com a melhor.** Vistas que se contradizem pedem à ferramenta 3D que construa dois objetos ao mesmo tempo.
5. **Carrega-a na ferramenta 3D e olha para todos os lados da pré-visualização** antes de pagares a construção.

Não faças isto com um produto que já vendes. Uma imagem desenhada inventa os pormenores que o teu cliente vai verificar, como as costuras ou a forma de uma pega. Fotografa antes o produto verdadeiro: [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara essa opção com digitalizar e modelar à mão.

## Como ligar uma ferramenta 3D ao ChatGPT ou ao Claude?

Uma ferramenta ligada faz o trabalho 3D e devolve o resultado à conversa. No ChatGPT, procura em **Definições > Plugins**. No Claude, abre a página de conectores e escolhe **Adicionar conector personalizado** se a ferramenta não estiver na lista.

1. **Liga uma ferramenta 3D, não três.** Com várias, não sabes qual criou o ficheiro nem qual gastou os teus créditos.
2. **Dá-lhe a fotografia do produto verdadeiro** e pede só uma pré-visualização: `Faz uma pré-visualização a partir desta fotografia. Não inicies nenhuma construção paga. Mostra-me todas as vistas e o custo.`
3. **Olha para todas as vistas.** Compara-as com o produto à tua frente, a começar pelas costas e pela parte de baixo.
4. **Aprova tu o custo.** Algumas ferramentas cobram cada geração. O guia da Meshy diz que [cada geração gasta créditos da Meshy](https://docs.meshy.ai/en/webapp/plugins/chatgpt/introduction) e que o ChatGPT pode perguntar-te antes. O plano gratuito permite [10 transferências por mês, sem texturas](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan).
5. **Abre o ficheiro final fora do chat.** É a única prova de que tens um modelo e não a descrição de um.

O Easy Render é uma opção para esta via. O seu servidor MCP, o endereço a que um assistente se liga, recebe uma fotografia de produto e devolve uma folha grátis com nove vistas, com uma conta gratuita, sem cartão. Se o teu assistente não conseguir carregar a fotografia que anexaste, dá-lhe uma ligação https pública para a imagem.

Construir o modelo é um passo à parte, que custa {{renderCredits}} créditos, como indicam os [preços do Easy Render](/pt/precos). Pede ao assistente que envie esse número como `max_credits` quando o construir, e o servidor recusa a construção se ela custar mais.

Para o juntares ao Claude, cola `https://easyrender.ai/api/mcp` como conector personalizado. Funciona em todos os planos, mas no Team e no Enterprise tem de ser um proprietário a adicioná-lo.

No ChatGPT, abre **Plugins**, carrega no botão **+** e escolhe **Adicionar servidor MCP personalizado**. A página de ajuda atual só indica o Business e o Enterprise/Edu, por isso, com outro plano, carrega a fotografia no site.

Se o teu modelo já está pronto e queres ajuda para o posicionar e iluminar, liga antes o Blender. [Preparar um modelo de produto com o Blender MCP](/pt/guias/blender-mcp-claude) tem a configuração e as instruções para colares.

## Que via serve para o teu objeto?

Para uma forma simples com medidas exatas, usa código. Para um produto que podes fotografar, usa uma ferramenta ligada ou [transforma a fotografia num modelo 3D](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias) num site de image-to-3D. Deixa a imagem desenhada para quando não há nada para fotografar.

|                                | Código                                                    | Imagem desenhada e depois 3D                           | Ferramenta 3D ligada                                       |
| ------------------------------ | --------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| Medidas                        | As que escreveres                                         | Não estão na imagem, por isso tens de as juntar depois | Não estão na fotografia, por isso tens de as juntar depois |
| Semelhança com um produto real | Medidas certas, superfície inventada                      | Limitada por uma imagem que foi inventada              | Parte da fotografia verdadeira                             |
| Alterar mais tarde             | Fácil: mudas um número e voltas a executar                | Editas a malha, ou recomeças                           | Editas a malha, ou recomeças                               |
| O que pagas                    | O plano do assistente e o teu tempo                       | O plano mais a ferramenta 3D                           | O plano mais a ferramenta 3D                               |
| Desiste quando                 | Três rondas não chegam para passar nas cinco verificações | As vistas mostram objetos diferentes                   | A pré-visualização não se parece com o produto             |

Se acabares por precisar de uma ferramenta 3D, testa-a com o teu produto mais difícil em vez de a escolheres pela galeria. [Como testar geradores de modelos 3D com IA](/pt/guias/melhores-geradores-3d-com-ia) dá-te uma forma justa de os comparar.

## O que pode correr mal e como se corrige?

| O que vês                                                           | Porquê                                                                             | O que fazer                                                                   |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Pediste um modelo 3D e recebeste uma imagem                         | "Modelo 3D" foi entendido como um estilo de desenho                                | Indica o ficheiro e o programa: "um script para o Blender que exporte um GLB" |
| O script para com um erro e não há ficheiro                         | Um erro no código, como na nossa ronda 1, ou código para outra versão do Blender   | Cola o erro inteiro e a tua versão exata do Blender                           |
| O objeto tem 450 metros de altura                                   | Os milímetros foram escritos como metros                                           | Escreve "usa metros" e pede que o script mostre o tamanho                     |
| As pernas afundam-se no chão                                        | As pernas inclinadas descem no bordo, 1,8 mm no nosso script anterior              | Pede pés cortados a direito no chão e volta a conferir a altura               |
| Está bem à frente e partido atrás                                   | Há faces em falta ou viradas para dentro                                           | Olha por trás e por baixo, e pede que feche a forma e recalcule as normais    |
| A cor desaparece depois de exportar                                 | O formato só guarda a forma, como o STL                                            | Exporta um GLB para a web. No 3D Builds do Claude, o 3MF mantém as cores      |
| Os desenhos de frente, de lado e de trás mostram objetos diferentes | Cada imagem foi criada do zero                                                     | Edita a primeira imagem em vez de pedires uma nova                            |
| O assistente diz que o ficheiro está pronto, mas não há ligação     | Descreveu o resultado, ou não conseguiu escrever o ficheiro no ambiente onde corre | Pede a ligação para o descarregar. Se não vier, executa tu o script           |

## Perguntas frequentes

### O ChatGPT consegue exportar um ficheiro STL ou GLB?

Não encontrámos uma exportação STL ou GLB incluída nas páginas de ajuda da OpenAI que lemos a 26 de dezembro de 2026. A via documentada é um plugin: o Meshy 3D indica os dois formatos e exige uma conta Meshy. Sem plugin, pede um script e executa-o tu; o ChatGPT talvez o execute por ti, mas não o testámos.

### O Claude consegue criar modelos 3D?

Sim, o Claude escreve scripts como o deste guia, e a função 3D Builds desenha objetos no chat. Está em beta no Pro, Max e Ultra, e exporta STL, 3MF e STEP. Não testámos o 3D Builds, por isso os números que aqui vês vêm só dos scripts.

### O Gemini consegue criar modelos 3D?

Sim, no ecrã: a Google diz que a aplicação Gemini gera modelos interativos, como uma estrutura de ADN que podes rodar e ampliar. Em fevereiro de 2026 disse também que o Deep Think podia transformar um esboço num ficheiro para impressão 3D, mas a página atual dos modelos não o inclui. Para um GLB, pede um script e executa-o tu.

### Um modelo 3D feito com código serve para uma página de produto?

Pode servir para artigos geométricos lisos, como uma prateleira ou uma caixa, em que as medidas contam mais. Não serve para o que o cliente avalia pela superfície, porque o código inventa essa parte. O nosso script desenhou um veio de carvalho, mas não o de um banco real: se é o aspeto que vende, parte de uma fotografia.

### O ChatGPT consegue transformar uma fotografia num modelo 3D?

Sim, se ligares uma ferramenta que o faça. O plugin da Meshy, por exemplo, aceita uma imagem anexada. Sem uma ferramenta ligada, podes pedir código que copie a forma da tua fotografia, mas isso reconstrói-a com formas simples e deixa de fora a superfície verdadeira.
