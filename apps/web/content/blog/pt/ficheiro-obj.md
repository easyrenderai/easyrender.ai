---

group: "obj-file"
topic: formats
title: "Ficheiro OBJ: o que é, como abrir e porque fica cinzento"
description: "O que é um ficheiro OBJ, como o abrir no Windows, no Mac ou no navegador, que ficheiros o acompanham e como recuperar a cor se o modelo ficar cinzento."
date: 2027-01-28
updated: 2027-01-28
author: Jorge Rodríguez
authorType: person
keyword: "ficheiro obj"
cta: "Não tens nenhum ficheiro 3D da peça? Carrega uma fotografia do produto e confere a pré-visualização grátis dos ângulos antes de criares o modelo."
---

Um ficheiro OBJ guarda a forma de um modelo 3D em texto simples. A cor fica de fora, num segundo ficheiro chamado MTL e numa ou mais imagens, as texturas. Mantém tudo junto e abre o OBJ num visualizador no navegador ou no Blender; se faltar algum destes ficheiros, o modelo aparece cinzento, branco ou cor-de-rosa.

![Ilustração de um puzzle de barras escuras e claras encaixadas, metade em madeira e metade em argila cinzenta com malha](/blog/illustrations/obj-file/hero.webp "Ilustração, não um resultado do Easy Render: um puzzle de encaixe em madeira, metade acabado e metade em malha 3D.")

## O que é um ficheiro OBJ e o que o deve acompanhar?

Um OBJ é um modelo 3D escrito em texto: uma lista de pontos e as faces que os unem. A Biblioteca do Congresso dos Estados Unidos descreve-o como [texto simples, usado pela primeira vez pela Wavefront Technologies por volta de 1990](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml), com o [MTL como ficheiro complementar](https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml). Não leva animação nem esqueleto.

Costuma viajar com mais dois ficheiros, todos na mesma pasta. Cada um chama o seguinte pelo nome, por isso basta um ficheiro em falta ou com outro nome para a cadeia se quebrar. Se quiseres ler as linhas do ficheiro, vai a [o que há dentro de um ficheiro OBJ](#o-que-ha-dentro-de-um-ficheiro-obj).

| Ficheiro                            | O que guarda                                         | Se faltar                                               |
| ----------------------------------- | ---------------------------------------------------- | ------------------------------------------------------- |
| `table.obj`                         | A forma, e o nome do MTL                             | Não tens modelo                                         |
| `table.mtl`                         | Os materiais: cores lisas e os nomes das imagens     | Vês a forma completa, no cinzento ou branco do programa |
| `table-color.png` ou JPG, a textura | A superfície: o veio da madeira, o tecido, o vidrado | Vês a forma, sem a superfície                           |

![Diagrama: o OBJ indica o nome do MTL, o MTL indica o da imagem, e cada ligação que falha tem o seu sintoma](diagram:obj-links "Diagrama: duas ligações feitas pelo nome. O que vês no ecrã diz-te qual delas falhou.")

Alguns modelos não têm imagem porque só usam cores lisas. Esses ficam completos com o OBJ e o MTL. Um OBJ sozinho também é normal quando alguém só precisava da forma.

## Como abrir um ficheiro OBJ?

**Primeiro, descomprime.** Se veio num ZIP, extrai tudo para uma pasta normal. No Mac, faz duplo clique no ZIP; no Windows, clica nele com o botão direito e escolhe [**Extrair Tudo**](https://support.microsoft.com/pt-pt/windows/experience/storage-filemanagement/zip-and-unzip-files).

| O que queres fazer                   | Abre-o com                       | Funciona em              | O que instalas             |
| ------------------------------------ | -------------------------------- | ------------------------ | -------------------------- |
| Ver o que recebeste                  | Um visualizador no navegador     | Windows, Mac, Linux      | Nada                       |
| Medir, reparar ou voltar a guardar   | Blender, um programa 3D gratuito | Windows, Mac, Linux      | O Blender                  |
| Dar uma vista de olhos rápida no Mac | Pré-visualização                 | Mac                      | Nada                       |
| Continuar a usar o Visualizador 3D   | Visualizador 3D                  | Windows, se já o tiveres | Já não se pode descarregar |

### No navegador

1. Abre o visualizador 3D gratuito do Easy Render em `easyrender.ai/3d-viewer`. A página está em inglês, mas só tens de arrastar para lá os teus ficheiros.
2. Na tua pasta, seleciona o OBJ, o MTL e todas as imagens. Seleciona os ficheiros, não a pasta nem o ZIP. Se as imagens estiverem numa subpasta, copia-as primeiro para junto do OBJ.
3. Arrasta-os todos de uma vez.
4. Roda o modelo e lê o painel. Mostra os triângulos, os materiais e as texturas, e o tamanho do modelo.

Se faltar uma imagem que o MTL pede, o visualizador mostra **Not found among the files you dropped** e diz o nome dela. Se largares só o OBJ, vês a forma numa cor neutra: confirma que o MTL estava na seleção. Os ficheiros ficam no teu dispositivo, porque é o navegador que os abre, e nada é enviado.

### No Blender

Damos os nomes da versão portuguesa do Blender 5.2, com os ingleses entre parênteses. Alguns menus continuam em inglês nas duas.

1. Abre o Blender e apaga o cubo inicial: clica nele, carrega em `X` e confirma.
2. Escolhe **Ficheiro > Importar > Wavefront (.obj)** (**File > Import**), procura o teu OBJ e clica em **Importar Wavefront OBJ** (**Import Wavefront OBJ**). Deixa o MTL e as imagens na mesma pasta: o Blender [lê sozinho o MTL correspondente](https://docs.blender.org/manual/pt/5.2/files/import_export/obj.html).
3. **Muda a vista para Pré-visualização de Material** (**Material Preview**). Carrega em `Z` e escolhe-a. O Blender começa em **Sólidos** (**Solid**), uma vista de trabalho que não mostra as imagens, por isso até um modelo completo pode parecer cinzento ali.
4. Para guardares o resultado num só ficheiro, escolhe **Ficheiro > Dados externos > Incluir Recursos** (**File > External Data > Pack Resources**) e guarda. A imagem de cor passa a viajar dentro do `.blend`.

### No Windows

Não procures o Visualizador 3D (3D Viewer) na Microsoft Store: a Microsoft [retirou-o a 1 de julho de 2026](https://learn.microsoft.com/pt-pt/windows/whats-new/deprecated-features). O Paint 3D e o 3D Builder, que outros guias ainda recomendam, também já saíram da loja. Se já tens o Visualizador 3D, ele [continua a funcionar](https://learn.microsoft.com/pt-pt/windows/whats-new/deprecated-features-resources), mas não vinha instalado de origem no Windows 11.

Usa o visualizador no navegador para ver o modelo, e o Blender para o medir ou alterar.

### No Mac

Clica no ficheiro com o botão direito e escolhe **Abrir com > Pré-visualização**. A Apple inclui o [OBJ entre os formatos 3D que a Pré-visualização abre](https://support.apple.com/pt-pt/guide/preview/prvwenxw4tm2/mac) no macOS atual. Num Mac mais antigo, ou para conferires a cor, usa o visualizador no navegador, que te diz o nome de qualquer imagem em falta.

## Porque é que o meu OBJ está cinzento, branco ou cor-de-rosa, sem textura?

Porque o programa encontrou a forma e perdeu o caminho até à cor. Para o mostrar, pegámos numa mesa redonda de madeira com todos os ficheiros. Depois tirámos um ficheiro de cada vez, de propósito, e abrimos cada pasta no Blender 5.2.3.

![Uma mesa de madeira aberta três vezes no Blender: com a madeira, cinzenta sem o MTL e cor-de-rosa vivo sem a imagem](/blog/illustrations/obj-file/three-states.webp "Ilustração: renders da mesma mesa no Blender 5.2.3. Com todos os ficheiros, depois sem o MTL e depois sem a imagem. Tirámos os ficheiros de propósito.")

| Na pasta          | O que o Blender mostra | O que significa                                |
| ----------------- | ---------------------- | ---------------------------------------------- |
| OBJ, MTL e imagem | A madeira com o veio   | Não falta nada                                 |
| Só o OBJ          | Cinzento liso          | Não encontra o MTL                             |
| OBJ e MTL         | Cor-de-rosa vivo       | Encontrou o MTL, mas não a imagem que ele pede |

A forma era idêntica nas três vezes: 16 228 triângulos e o mesmo tamanho. O cor-de-rosa é a maneira de o Blender dizer que falta uma imagem. Outros programas usam outras cores, por isso guia-te pelos nomes dos ficheiros e não pelo tom.

### Como recuperas a cor?

Antes de mais, faz uma cópia da pasta. Para leres estes ficheiros, abre o Bloco de Notas no Windows, escolhe **Ficheiro > Abrir** e, na lista de tipos, todos os ficheiros. No Mac, clica no ficheiro com o botão direito, escolhe **Abrir com > Outro** e depois o Editor de Texto (TextEdit); com um duplo clique pode abrir-se outro programa.

Antes de mudares algum nome, torna visíveis as extensões dos ficheiros, a parte final do nome, como `.mtl`. No Windows, escolhe [**Ver > Mostrar > Extensões de nome de ficheiro**](https://support.microsoft.com/pt-pt/windows/file-explorer-in-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1) na pasta. No Mac, vai a [**Finder > Definições > Avançadas**](https://support.apple.com/pt-pt/guide/mac-help/mchlp2304/mac) e seleciona **Mostrar todas as extensões**.

Depois segue esta ordem até a cor aparecer.

1. **Confirma que não é só da vista.** No Blender, muda para **Pré-visualização de Material** (**Material Preview**).
2. **Mantém os ficheiros juntos** e volta a abrir o OBJ. O OBJ e o MTL ficam na mesma pasta; se as imagens vieram numa subpasta, deixa-as lá. Se estavas a trabalhar dentro de um ZIP, descomprime-o.
3. **Confere o primeiro nome.** Abre o OBJ nesse editor de texto. Perto do início há uma linha como `mtllib table.mtl`. O teu MTL tem de ter exatamente esse nome; se não tiver, muda o nome ao ficheiro.
4. **Confere o segundo nome.** Abre o MTL da mesma forma e procura `map_Kd`. O nome que vem a seguir é o da imagem de cor. Essa imagem tem de estar na pasta, com o nome escrito da mesma maneira e a mesma extensão. Se a linha disser `textures/oak.jpg`, a imagem fica numa subpasta chamada `textures`.
5. **Procura um caminho do computador de outra pessoa.** `map_Kd C:\Users\Ana\Desktop\table-color.png` aponta para uma pasta no computador da Ana. Apaga só o caminho, para a linha ficar `map_Kd table-color.png`, e guarda o MTL com **Ficheiro > Guardar**, sem lhe mudares o nome nem o formato.
6. **Abre tudo de novo, do zero.** No Blender, escolhe **Ficheiro > New > General** (**File > New > General**), apaga o cubo e importa o OBJ. Se o importares para a mesma cena, um modelo cor-de-rosa pode continuar cor-de-rosa.

Experimentámos esse caminho errado na mesa. O Blender 5.2.3 e o nosso visualizador encontraram a imagem na mesma, porque estava ao lado do modelo. Corrige a linha mesmo assim, porque outro programa pode não procurar ali.

**Não há nenhuma linha `map_Kd`?** Então o MTL não usa imagem de cor. Se a peça devia mostrar madeira ou tecido, a textura ficou de fora na exportação. Pede-a com a mensagem mais abaixo.

**Tens a imagem, mas não o MTL?** Liga-a à mão no Blender:

1. Clica no modelo e abre o separador **Propriedades de Materiais** (**Material Properties**), o ícone redondo à direita. Se o separador estiver vazio, clica em **Novo(a)** (**New**).
2. Ao lado de **Cor de base** (**Base Color**), clica no ponto pequeno e escolhe **Textura de imagem** (**Image Texture**).
3. Clica em **Abrir** (**Open**), escolhe a imagem e vê o modelo em **Pré-visualização de Material**.
4. Se a imagem cair nos sítios certos, usa **Incluir Recursos** e guarda, como acima. Se parecer baralhada, é de outra versão do modelo.

Isto só funciona se o OBJ tiver linhas que começam por `vt`, que dizem onde fica cada parte da imagem.

### Guarda tudo num só ficheiro

Quando a cor estiver certa, guarda uma cópia em que nada se perca. Abre o conversor 3D gratuito em `easyrender.ai/3d-converter` (página em inglês) e arrasta para lá o OBJ, o MTL e as imagens, tudo junto. Em **Convert to**, escolhe **GLB** e clica em **Convert to GLB**: o ficheiro novo vai para a pasta das transferências, já com a cor.

Se faltar uma imagem, o conversor não avança e diz qual é. Quando terminar, abre o novo GLB em `easyrender.ai/3d-viewer` e confere a cor antes de o enviares a alguém.

Se ligaste a cor, mudaste a escala ou rodaste o modelo no Blender, guarda antes a partir daí: **Ficheiro > Exportar > glTF 2.0** (**File > Export**), com **glTF Binary (.glb)** como formato.

## O que deves pedir ao fornecedor?

Se um ficheiro nunca chegou, nenhum programa o consegue recuperar. Copia isto e envia.

```text Mensagem para o teu fornecedor
Bom dia,

Agradeço o envio do modelo 3D. A forma abre bem, mas falta a cor.

Podiam enviá-lo de novo, num único ZIP, com:
- o ficheiro .obj
- o ficheiro .mtl da mesma exportação
- todas as imagens que o .mtl usa (JPG ou PNG), na mesma pasta

Preciso também de saber:
- em que unidade foi exportado (mm, cm, m ou polegadas)
- a altura real da peça

Se tiverem um GLB do mesmo modelo, enviem-no também, por favor.

Com os melhores cumprimentos,
```

Antes de responderes que chegou tudo bem, abre-o a partir de uma pasta nova e vazia. Assim, um ficheiro antigo no teu computador não esconde o que falta.

Se és tu quem envia, o guia [OBJ ou FBX](/pt/guias/obj-vs-fbx) explica qual escolher e como o exportar com as imagens.

## Porque é que o meu OBJ tem o tamanho errado?

Porque o ficheiro tem números, mas não tem unidade. Escrevemos um OBJ com uma caixa de 40 × 45 × 35, a pensar em centímetros, e abrimo-lo no Blender. A caixa apareceu com 40 **metros** de largura, porque o Blender lê uma unidade como um metro.

1. Pergunta em que unidade foi exportado, ou vê a altura real da peça no catálogo.
2. No Blender, clica no modelo, carrega em `N` e abre o separador **Item**. Lê **Dimensions**, as dimensões; se não vires o modelo, escolhe **Visualizar > Enquadrar Tudo** (**View > Frame All**). Com as opções de importação tal como vêm, a altura é o valor Y, não o Z.
3. Se estiver errado, apaga o modelo e importa-o outra vez. Na janela de importação, define a **Escala** (**Scale**) com esta tabela. Escreve os decimais com ponto, como aqui.
4. Volta a ler **Dimensions** e compara a altura com a real.

| Exportado em | Escala no Blender | A nossa caixa, com 40 de largura, fica com |
| ------------ | ----------------- | ------------------------------------------ |
| Metros       | 1                 | 40 m                                       |
| Centímetros  | 0.01              | 0,40 m                                     |
| Milímetros   | 0.001             | 0,04 m                                     |
| Polegadas    | 0.0254            | 1,016 m                                    |

Se a altura não bater certo com nenhuma, o modelo não foi construído com essas medidas. Importa-o com **Escala** 1, divide a altura real, em metros, pela que vês e usa o resultado como **Escala**. Para o SketchUp, vê [como importar um móvel em 3D](/pt/guias/importar-moveis-3d-sketchup).

**Está deitado de costas?** O programa que o criou usa outra direção para «cima». No Blender, importa-o de novo com **Eixo - Para frente** (**Forward Axis**) em Y e **Eixo - Para cima** (**Up Axis**) em Z. Depois disso, lê a altura em Z.

No nosso visualizador, usa o botão **Swap the up axis (Y / Z)**, que troca o Y e o Z.

## O que há dentro de um ficheiro OBJ?

Uma lista de pontos e uma lista de faces que os unem. Estas linhas são da mesa; deixámos de fora quase todo o ficheiro.

```text Do ficheiro coffee-table.obj
mtllib coffee-table.mtl
o geometry_0
v 0.247812 0.476056 -0.024269
v 0.247762 0.478024 -0.022470
v 0.249437 0.476314 -0.007009
vn 0.9892 0.1117 -0.0948
vt 0.958879 0.264526
f 1/1/1 2/2/1 3/3/1
```

| Linha    | O que diz                                                                                                                             | Quantas há na mesa |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| `mtllib` | «Os meus materiais estão neste ficheiro»                                                                                              | 1                  |
| `usemtl` | «As faces seguintes usam este material»                                                                                               | 1                  |
| `v`      | Um ponto: o seu x, y e z                                                                                                              | 9490               |
| `vt`     | Que sítio da imagem calha num ponto                                                                                                   | 9490               |
| `vn`     | Para onde está virada a superfície, por causa da luz                                                                                  | 16 050             |
| `f`      | Uma face. `1/1/1` é o ponto 1, o sítio 1 da imagem e a direção 1, e a [contagem começa em 1](https://paulbourke.net/dataformats/obj/) | 16 228             |

O MTL é mais curto. Esta é a parte que interessa para a cor.

```text Do ficheiro coffee-table.mtl
newmtl Material_0
d 1.000000
map_Kd coffee-table-color.png
```

`newmtl` começa um material e dá-lhe um nome. `d` é a opacidade, em que 1 é totalmente opaco. [`map_Kd`](https://paulbourke.net/dataformats/mtl/) liga a imagem de cor, e uma linha só com `Kd` seria uma cor lisa, em quantidades de vermelho, verde e azul.

### Quanto pesa um ficheiro OBJ?

Muito para o que guarda, porque cada número é escrito em texto, algarismo a algarismo. Exportámos a mesa a partir de um GLB com o Blender 5.2.3 e pesámos cada ficheiro.

| Ficheiro                        | Tamanho         |
| ------------------------------- | --------------- |
| OBJ                             | 1 661 799 bytes |
| MTL                             | 239 bytes       |
| Imagem de cor, PNG, 1024 × 1024 | 876 196 bytes   |
| Os três juntos num ZIP          | 1 370 537 bytes |
| O GLB de onde partimos          | 326 872 bytes   |

Não leias as duas últimas linhas como uma comparação justa. O GLB guarda a imagem em WebP, e nós gravámo-la em PNG para o OBJ, que é muito mais pesado. O que se pode dizer com segurança é que um ZIP ajuda: o texto comprime bem e os três ficheiros ficam juntos.

## Quando deves pedir antes um GLB?

Quando só queres ver o modelo, pô-lo numa página web ou vê-lo em realidade aumentada (RA). Um GLB [guarda a forma, os materiais e as imagens num só ficheiro](/pt/guias/ficheiro-glb), por isso nada fica para trás. Pede um OBJ quando o teu programa não abre GLB, ou quando precisas de ler ou editar a forma como texto.

Para os outros formatos que um fornecedor te possa oferecer, vê [que formato de ficheiro 3D escolher](/pt/guias/formatos-de-ficheiros-3d). Se ele não tiver nenhum ficheiro 3D, [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara as formas de o conseguir, incluindo a partir da fotografia de produto que já tens.

O custo de um modelo feito a partir de uma fotografia está nos [preços do Easy Render](/pt/precos).

## O que pode correr mal e como o corriges?

| O que vês                                    | Causa provável                                        | Correção                                                                                                                                                       |
| -------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Todos os modelos saem cinzentos no Blender   | A vista está em **Sólidos** (**Solid**)               | Carrega em `Z` e escolhe **Pré-visualização de Material** (**Material Preview**)                                                                               |
| Cinzento ou branco liso                      | Falta o MTL, ou o nome não coincide com o de `mtllib` | Põe-no na pasta com esse nome exato                                                                                                                            |
| Cor-de-rosa vivo no Blender                  | A imagem indicada em `map_Kd` não está lá             | Põe-na ao lado do MTL, com esse nome exato, começa um ficheiro novo no Blender e volta a importar                                                              |
| Sem cor, embora o OBJ e o MTL estejam juntos | O MTL não tem a linha `map_Kd`                        | Pede a imagem e uma exportação nova                                                                                                                            |
| A imagem cai nos sítios errados              | É de outra versão, ou o OBJ não tem linhas `vt`       | Procura `vt` no OBJ; pede o OBJ e a imagem da mesma versão                                                                                                     |
| Tem 40 metros de largura                     | Foi exportado em centímetros e lido em metros         | Volta a importar com **Escala** (**Scale**) 0.01                                                                                                               |
| Está deitado de costas                       | Os dois programas usam um «cima» diferente            | Volta a importar com **Eixo - Para frente** (**Forward Axis**) em Y e **Eixo - Para cima** (**Up Axis**) em Z                                                  |
| Vês facetas planas numa curva                | O OBJ não tem linhas `vn`, ou as que tem são planas   | No Blender, clica no modelo com o botão direito e escolhe **Sombreamento Curvo** (**Shade Smooth**). Se nada mudar, pede uma exportação com sombreamento suave |
| Devia mexer-se e não se mexe                 | O OBJ não leva animação                               | Pede um GLB ou um FBX                                                                                                                                          |

## Perguntas frequentes

### Posso abrir um ficheiro OBJ sem o MTL?

Sim, porque a forma está toda no OBJ: abre completo e podes rodá-lo, medi-lo e editá-lo. O que perdes é a cor, porque o programa não sabe que materiais nem que imagens usar. Se só precisas da forma, por exemplo para conferires as proporções, o MTL não te faz falta.

### O que é um ficheiro MTL?

É o pequeno ficheiro de texto que diz a um programa 3D que cores e imagens usa um OBJ. Na nossa mesa pesa 239 bytes, mas é a única ligação entre a forma e a cor. Guarda-o na mesma pasta que o OBJ, não mudes o nome a nenhum dos dois e não o apagues.

### Posso editar um ficheiro OBJ num editor de texto?

Sim, e dá jeito para pequenas reparações, como corrigir o nome que vem a seguir a `mtllib`. Trabalha numa cópia e guarda-a como texto simples, com a mesma extensão. Para a forma em si, usa um programa 3D: mover um ponto à mão obriga-te a encontrá-lo entre milhares de linhas parecidas.

### Um ficheiro OBJ pode ter cor sem uma imagem?

Sim, de duas maneiras: o MTL pode dar a cada material uma cor lisa com uma linha `Kd`, o que chega para metal pintado ou plástico, e alguns programas escrevem uma cor junto a cada ponto do OBJ. A segunda é um hábito posterior, fora do formato original, por isso nem todos os programas a leem.

### Porque é que nenhum programa 3D abre o meu ficheiro .obj?

Pode não ser um modelo 3D. Ferramentas de programação como o Visual Studio também criam ficheiros `.obj`, com [código compilado que o linker junta](https://learn.microsoft.com/pt-pt/cpp/build/reference/dot-obj-files-as-linker-input) para montar um programa. Abre uma cópia num editor de texto: um modelo 3D tem linhas legíveis que começam por `v` e `f`; se só vires caracteres baralhados, nenhum programa 3D te vai ajudar.
