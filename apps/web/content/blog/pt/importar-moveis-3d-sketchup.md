---

group: "import-furniture-models-into-sketchup"
topic: formats
title: "Importar GLB no SketchUp: móveis 3D passo a passo"
description: "Importa o GLB de um móvel no SketchUp: que edição o lê, os passos de importação, como conferir medidas e materiais e como o tornar um componente."
date: 2026-12-15
updated: 2026-12-15
author: Jorge Rodríguez
authorType: person
keyword: "importar glb no sketchup"
cta: "Precisas de um modelo para o SketchUp de uma peça de que só tens uma fotografia? Carrega a fotografia e vê primeiro a pré-visualização grátis dos ângulos."
---

Para importar o GLB de um móvel no SketchUp, usa a aplicação desktop num plano Pro ou Studio, versão 2024 ou posterior: escolhe File → Import, seleciona o GLB e deixa Preserve Drawing Origin ligado. Confere que a peça está de pé e coincide com a ficha técnica, e depois transforma-a num componente com os eixos na base.

![Ilustração de um banco baixo com encosto, a metade esquerda estofada em verde-salva e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/import-furniture-models-into-sketchup/hero.webp "Ilustração, não um resultado do Easy Render: um banco estofado desenhado metade com o tecido e metade como a malha que o SketchUp recebe ao importar.")

## Que SketchUp consegue importar o GLB de um móvel?

O GLB é a forma binária do glTF, o formato em que hoje chega a maioria dos modelos de móveis: um só ficheiro com a malha, os materiais e as texturas. O SketchUp adotou-o tarde, por isso a resposta depende da edição e do plano.

As [notas da versão 2024.0 do SketchUp Desktop](https://help.sketchup.com/en/release-notes/sketchup-desktop-20240) anunciaram a importação e a exportação de glTF e de USDZ. A [tabela de formatos suportados](https://help.sketchup.com/en/sketchup/using-sketchup-data-other-modeling-programs-or-tools) do SketchUp coloca o glTF e o USDZ nos planos Pro e Studio, e o COLLADA (.dae) e o 3DS nos planos Go, Pro e Studio.

| O teu SketchUp                       | O que importa para um móvel                       | Caminho                                          |
| ------------------------------------ | ------------------------------------------------- | ------------------------------------------------ |
| Desktop, Pro ou Studio, 2024 ou mais | GLB                                               | File → Import e depois o GLB                     |
| Desktop anterior a 2024              | COLLADA (.dae), 3DS                               | Converte primeiro o GLB para COLLADA             |
| SketchUp for Web, com subscrição     | .skp, .stl, .dwg, .dxf, .dae, .kmz, .3ds e outros | COLLADA comprimido com a pasta das texturas      |
| SketchUp Free no navegador           | .skp, .jpg, .png                                  | Abre o modelo numa cópia desktop e grava um .skp |

A linha da web vem da [página de gestão de ficheiros](https://help.sketchup.com/en/sketchup-web/file-management) do SketchUp for Web, que não inclui o glTF. Para um DAE, pede que ponhas as texturas numa pasta, comprimas essa pasta com o modelo num zip e importes o zip.

![Três caminhos do SketchUp: o desktop Pro ou Studio importa um GLB, o SketchUp for Web com subscrição recebe um COLLADA comprimido com texturas, o SketchUp Free só aceita um .skp; os três acabam em Make Component](diagram:sketchup-import-routes "Diagrama: o ficheiro que cada SketchUp aceita para um móvel. Os três caminhos acabam da mesma forma, com o modelo transformado num componente.")

## O que deves conferir no GLB antes de o importar?

Abre primeiro o GLB sozinho, para saberes como fica bem antes de o SketchUp entrar na conversa. Qualquer visualizador de glTF no navegador serve, e alguns abrem o ficheiro sem o carregar para um servidor.

1. **Olha para ele de pé e de frente.** A [especificação glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define +Y como cima e diz que a frente de um objeto aponta para +Z, com todas as distâncias em metros. Um ficheiro de móvel bem feito fica de pé, assente nos pés, num visualizador.
2. **Conhece as medidas.** Tem à mão a largura, a profundidade e a altura da ficha do fabricante. É contra elas que vais conferir a peça importada, não contra o visualizador.
3. **Confere o formato das texturas.** O glTF base aceita PNG e JPEG como imagens. Um GLB otimizado para a web pode levar texturas WebP através de uma extensão; se o SketchUp importar um ficheiro desses sem cor, volta a exportá-lo com texturas JPEG.
4. **Conta os triângulos.** Uma peça que colocas muitas vezes multiplica-se. O GLB da mesa de cabeceira que usámos na verificação abaixo tem 69 910 triângulos, por isso oito numa cena são cerca de 560 000.

![Uma mesa de cabeceira de duas gavetas em madeira castanha, de pé sobre um chão cinzento, vista a três quartos com as frentes das gavetas à direita, renderizada no Blender](/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp "Render no Blender 5.2.3 do GLB da mesa de cabeceira do Easy Render, importado sem alterações: está de pé com o rodapé no plano do chão, a referência para comparar com o que o SketchUp mostra depois de importar.")

## Como se importa um GLB no SketchUp, passo a passo?

Estes passos seguem o [guia do SketchUp para trabalhar com ficheiros glTF](https://help.sketchup.com/en/sketchup/working-gltf-files) na aplicação desktop, com a interface em inglês.

1. **Começa um ficheiro num modelo métrico.** Em Window → Model Info → Units, escolhe a unidade de comprimento que usas com os clientes, centímetros ou milímetros para móveis. Vais comparar a peça importada nessa unidade.
2. **Escolhe File → Import.** Seleciona o ficheiro `.glb` e abre Options.
3. **Deixa Preserve Drawing Origin ligado.** Vem ligado por defeito e usa a origem guardada no ficheiro. Desliga-o só se quiseres colocar a peça com o cursor.
4. **Carrega em Import e coloca-a.** Dá uma volta à peça com o Orbit num estilo sombreado com texturas.
5. **Confere o tamanho.** Mede a largura, a profundidade e a altura com a ferramenta Tape Measure. Se não coincidirem com a ficha técnica, escala o modelo de forma uniforme com a ferramenta Scale: arrasta uma pega de canto e escreve o fator, largura medida a dividir pela largura importada. Se o GLB veio do Easy Render com as medidas juntas no separador Tamanho, entra já à escala delas e este passo é só uma verificação.
6. **Confere a orientação.** Se a peça estiver deitada de costas, roda-a 90 graus em torno do eixo vermelho com a ferramenta Rotate. Se estiver virada para a parede, roda-a em torno do eixo azul.

Grava este ficheiro como o original limpo da peça. Tudo o que vem a seguir, dos componentes às alterações de materiais, faz-se numa cópia.

## Como transformas o móvel num componente reutilizável?

Um componente é o que torna útil um modelo de móvel no SketchUp: colocas a peça dez vezes, editas uma e mudam as dez. O guia do SketchUp para [criar um componente básico](https://help.sketchup.com/en/sketchup/creating-basic-component) descreve a caixa de diálogo que isto usa.

1. **Seleciona o modelo importado e escolhe Edit → Make Component.**
2. **Dá-lhe um nome em Definition.** Usa o produto e o acabamento, como "Banco carvalho linho verde-salva", e junta o SKU em Description.
3. **Define Component Axes.** Põe a origem num canto de trás, no chão, com o eixo vermelho ao longo das costas e o azul para cima. Esse canto é o ponto de inserção que encaixas numa parede e no chão.
4. **Escolhe Glue To: Horizontal.** A peça passa a colar-se ao chão e a outras faces horizontais quando a moves.
5. **Deixa marcado Replace Selection with Component** e carrega em Create.

![Um aparador desenhado como uma caixa com os eixos do componente no canto inferior de trás: um eixo ao longo da largura, outro ao longo da profundidade e outro para cima, para a altura](diagram:component-insertion-point "Diagrama: onde pôr os eixos do componente de um móvel. Com a origem no canto de trás, no chão, cada cópia encaixa na parede e no chão num só movimento.")

## O que acontece aos materiais na importação?

O leitor de glTF do SketchUp traduz o material PBR para o material próprio do SketchUp. Segundo a sua página de ajuda, define a cor difusa a partir do material, dá aos materiais com textura uma cor difusa branca pura e extrai os valores e mapas de metalicidade, rugosidade e oclusão ambiente, além dos mapas de normais e de emissão.

| O que vês depois de importar                         | O que significa                                         | O que fazer                                                     |
| ---------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------- |
| O veio da madeira e o tecido aparecem bem            | A textura de cor base passou                            | Nada; confere uma vez num estilo com texturas                   |
| A peça está toda branca                              | A textura de cor não carregou                           | Confere o formato da textura; volta a exportar com JPEG         |
| Brilho a mais ou a menos num motor de render         | A rugosidade ou a metalicidade são lidas de outra forma | Ajusta o material no motor de render, não no ficheiro de origem |
| As cores parecem mais pálidas do que no visualizador | Os dois programas iluminam a cena de forma diferente    | Compara sob luz neutra antes de mexeres na textura              |

Altera os materiais dentro do componente, para todas as cópias da peça no modelo acompanharem a mudança.

## O que corre mal ao importar móveis para o SketchUp?

| Sintoma                                      | Causa                                                    | Solução                                                                |
| -------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| Não há glTF nos tipos de ficheiro a importar | Plano Web ou Go, ou desktop anterior a 2024              | Usa uma cópia desktop Pro ou Studio, ou passa pelo COLLADA             |
| A peça aparece longe dos eixos               | A origem do ficheiro está longe do modelo                | Importa de novo com Preserve Drawing Origin desligado e coloca à mão   |
| Fica deitada de costas                       | Um eixo vertical mudou numa conversão                    | Roda 90 graus em torno do eixo vermelho e depois cria o componente     |
| É muito maior ou muito mais pequena          | Unidades perdidas numa conversão, ou modelo feito a olho | Escala de forma uniforme até à largura da ficha com a ferramenta Scale |
| Um DAE entra sem texturas na web             | Texturas fora do zip, ou caminhos errados                | Comprime o modelo e a pasta das texturas juntos e importa o zip        |
| O SketchUp fica lento com muitas cadeiras    | Muitas cópias de uma malha densa                         | Usa componentes, esconde o que a câmara não vê, ou simplifica          |

Se precisares de COLLADA, exporta-o de um programa que ainda o escreva. O Blender 5.2, que usámos na verificação acima, já não inclui o COLLADA nos [formatos de importação e exportação](https://docs.blender.org/manual/en/5.2/files/import_export.html) do seu manual.

Se o fornecedor só tem um OBJ, [abre-o, verifica a cor e o tamanho e guarda-o como GLB](/pt/guias/ficheiro-obj) antes de o importares.

Se o teu SketchUp não lê GLB e quem envia o modelo te oferece OBJ ou FBX, [OBJ ou FBX](/pt/guias/obj-vs-fbx) explica o que leva cada um e como chegam as texturas.

Para emagrecer um ficheiro denso antes de o importar, [como comprimir um GLB](/pt/guias/comprimir-glb) compara a redução da malha e das texturas com resultados medidos, e [low poly ou high poly](/pt/guias/low-poly-vs-high-poly) diz que pormenor manter como geometria. [Que formato de ficheiro 3D escolher](/pt/guias/formatos-de-ficheiros-3d) explica onde encaixam o GLB, o USDZ, o OBJ e o FBX.

## Como sabes que a importação correu bem?

Faz três verificações no SketchUp antes de a peça entrar num projeto:

1. **Medidas.** A largura, a profundidade e a altura medidas com a Tape Measure coincidem com a ficha técnica dentro da tua tolerância, por exemplo um centímetro.
2. **Contacto.** A peça assenta no plano do chão, com os pés a tocar-lhe.
3. **Inserção.** Uma cópia nova arrastada do painel Components encaixa no chão e na parede pelo canto de trás.

Quando as três passam, a peça está pronta para uma planta, uma apresentação a um cliente ou uma divisão decorada. Como colocá-la de forma credível numa divisão renderizada está em [como usar modelos 3D de móveis em home staging](/pt/guias/modelos-3d-moveis-home-staging).

## Onde arranjas o GLB de uma peça de que só tens uma fotografia?

Os designers têm muitas vezes o sofá que o cliente já tem, ou a fotografia de um fornecedor, e nenhum modelo. O Easy Render transforma uma fotografia de produto num GLB e num USDZ, com OBJ, FBX e BLEND como exportações extra. Vês a folha de ângulos de graça, com uma conta gratuita e sem cartão, e só gastas {{renderCredits}} créditos quando crias o modelo.

O custo de cada pacote de créditos está nos [preços do Easy Render](/pt/precos). O GLB passa depois pelos mesmos passos de importação, verificação de medidas e componente de qualquer outro ficheiro. Outras formas de obter um modelo, de um artista 3D à fotogrametria, estão comparadas em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

## Perguntas frequentes

### Todas as edições do SketchUp importam um ficheiro GLB?

Não. A importação de glTF chegou com o SketchUp Desktop 2024.0, e o SketchUp coloca o glTF nos planos Pro e Studio. O SketchUp for Web não inclui o glTF nos formatos de importação, por isso na web levas um COLLADA comprimido com as texturas, ou abres primeiro o GLB numa cópia desktop.

### Posso usar móveis do 3D Warehouse ou de uma biblioteca?

Sim, se a licença permitir o teu uso. Importa primeiro o modelo para um ficheiro vazio e confere o tamanho, a orientação e o número de triângulos antes de entrar num projeto de cliente. Os modelos de biblioteca vêm de muitos autores, por isso conta com ter de definir os eixos do componente e mudar o nome a cada um.

### Porque é que o meu modelo entra com o tamanho errado?

Normalmente um passo de conversão leu mal as unidades, ou o modelo nunca foi dimensionado pela peça real. O glTF guarda metros, por isso um passo que os leia como polegadas ou centímetros muda o tamanho. Mede a largura com a Tape Measure, compara com a ficha técnica e escala a peça inteira de forma uniforme por essa proporção.

### Devo explodir o modelo importado?

Não, num móvel que vais colocar mais do que uma vez. Transforma-o antes num componente, para todas as cópias partilharem uma definição e um conjunto de materiais. Explode-o só quando precisares de editar a própria geometria, e volta a criar o componente depois, com os eixos na base.
