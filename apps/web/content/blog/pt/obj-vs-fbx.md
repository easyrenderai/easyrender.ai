---

group: "obj-vs-fbx"
topic: formats
title: "OBJ ou FBX: o que leva cada ficheiro e quando o enviar"
description: "OBJ para uma malha estática que qualquer programa 3D abre, FBX para esqueletos, animação e motores de jogo. Opções de exportação e um teste medido."
date: 2026-12-12
updated: 2026-12-12
author: Jorge Rodríguez
authorType: person
keyword: "obj vs fbx"
cta: "Precisas de um modelo de produto para enviar em OBJ ou FBX? Carrega uma fotografia e vê a pré-visualização grátis dos ângulos antes de gastares créditos."
---

Envia OBJ quando quem recebe precisa de uma malha estática com materiais simples, que quase qualquer programa 3D abre. Envia FBX quando a entrega inclui esqueleto, animação ou uma hierarquia de peças, ou quando o destino é um motor de jogo como o Unity. Antes de enviares, reabre a entrega a partir de uma pasta vazia.

![Ilustração de um pequeno banco de oficina com uma travessa entre as pernas, a metade esquerda pintada de azul-claro e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/obj-vs-fbx/hero.webp "Ilustração, não um resultado do Easy Render: um banco desenhado metade com a pintura e metade como a malha que os dois formatos transportam.")

## O que leva cada formato?

O OBJ é uma lista em texto simples de vértices e faces, com os materiais num ficheiro MTL à parte. O [manual do OBJ no Blender](https://docs.blender.org/manual/en/5.2/files/import_export/obj.html) chama-lhe um formato de texto simples muito usado, só com suporte básico de geometria e materiais, e indica o que deixa de fora: armaduras, luzes, câmaras, empties, relações de parentesco e transformações.

O FBX é um formato binário de cena. A [página do FBX no manual do Blender](https://docs.blender.org/manual/en/5.2/files/import_export/fbx_legacy.html) descreve-o como muito usado para trocar dados 3D entre aplicações, sobretudo personagens animadas e cenas complexas, e cita o Maya, o 3ds Max, o Cinema 4D, o Unity e o Unreal Engine entre os programas que o leem.

| O que precisas de enviar               | OBJ                                               | FBX                                                         |
| -------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------- |
| Malha, UV e normais                    | Sim                                               | Sim                                                         |
| Materiais                              | Num ficheiro de texto MTL à parte                 | Dentro do ficheiro, convertidos a partir dos nós do Blender |
| Imagens de textura                     | Ficheiros soltos para onde o MTL aponta           | Ficheiros soltos, ou incorporados no FBX                    |
| Objetos pai e filho, transformações    | Não                                               | Sim                                                         |
| Esqueleto e animação                   | Não; o Blender pode escrever um OBJ por fotograma | Sim, incluindo animação com bake                            |
| O que consegues ler sem um programa 3D | Tudo: é texto                                     | Pouco: o Blender escreve-o em binário                       |

![Uma entrega OBJ em três partes, a geometria em texto, o ficheiro de materiais MTL e uma pasta de imagens soltas que tem de ficar ao lado, junto a uma entrega FBX num só ficheiro binário com as imagens incorporadas, que leva malha, materiais, hierarquia, esqueleto e animação](diagram:obj-fbx-packages "O que quem recebe desempacota. Um OBJ são três coisas que só funcionam juntas; um FBX pode viajar como um só ficheiro.")

## Qual deles deves enviar?

Pergunta a quem recebe o que vai fazer com o modelo e escolhe a partir destes casos.

- **Um produto estático para um render ou uma cena 3D:** os dois servem. O OBJ é a opção mais segura quando não sabes que programa vai abrir o ficheiro, porque quase todos o importam.
- **Um motor de jogo:** FBX. O [manual do Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) lê os dois, mas diz que o Unity usa o FBX na sua cadeia interna de importação e apresenta o FBX como a boa prática.
- **Tudo o que tem esqueleto ou animação:** FBX, porque o OBJ não tem esqueleto nem curvas de animação.
- **Uma página de produto, uma loja ou RA:** nenhum dos dois. Envia um GLB, como se explica em [o que é um ficheiro GLB](/pt/guias/ficheiro-glb), com um USDZ para o iPhone, como se vê em [GLB ou USDZ](/pt/guias/glb-vs-usdz).

O nosso veredicto para mobiliário e decoração: OBJ para o designer ou o artista de render que o pediu, FBX para motores de jogo e tudo o que se mexe, GLB para tudo o que o comprador vê.

Se quem recebe usa o SketchUp, as versões desktop recentes também importam GLB: [como importar um GLB no SketchUp](/pt/guias/importar-moveis-3d-sketchup) mostra que edição o lê e os passos.

## O que medimos no mesmo modelo?

Convertemos uma mesa de cabeceira do Easy Render, um GLB de 1 302 804 bytes, com o script de conversão que está por trás das transferências OBJ e FBX do Easy Render, executado localmente no Blender 5.2.3 LTS. Depois pusemos cada transferência numa pasta vazia própria e reabrimo-la numa cena nova do Blender.

| Entrega      | Ficheiros que recebes                               | Tamanho                                        | Reaberto com                              |
| ------------ | --------------------------------------------------- | ---------------------------------------------- | ----------------------------------------- |
| OBJ, num zip | `model.obj`, `model.mtl`, `textures/` com 2 imagens | OBJ de 7 638 332 bytes; zip de 2 199 637 bytes | 69 910 triângulos, mapa de cor de 1024 px |
| FBX          | `model.fbx` com as imagens incorporadas             | 2 850 204 bytes                                | 69 910 triângulos, mapa de cor de 1024 px |

O OBJ em texto é o maior ficheiro isolado, quase o triplo do FBX, mas comprime bem: o zip com todas as texturas ficou mais pequeno do que o FBX. Mede o pacote inteiro que quem recebe vai transferir, não só o ficheiro principal.

![Dois renders no Blender da mesma mesa de cabeceira em madeira escura com duas gavetas, com a mesma câmara e a mesma luz, reabertos a partir da entrega OBJ à esquerda e da entrega FBX à direita](/blog/figures/obj-vs-fbx/reopen-pair.webp "Renders das duas entregas reabertas de uma mesa de cabeceira do Easy Render. À esquerda: OBJ com o MTL e a pasta de texturas. À direita: FBX com as imagens incorporadas. Os mesmos triângulos, o mesmo mapa de cor.")

A orientação chegou de duas formas diferentes. O importador de OBJ pôs a mesa de pé acrescentando uma rotação de 90 graus ao objeto, enquanto o FBX entrou com a rotação já aplicada à malha. As duas pareciam iguais, mas um script que leia a rotação do objeto veria dois valores diferentes.

## Como exportas um OBJ para as texturas chegarem?

A maioria das entregas OBJ estragadas perde a ligação entre o MTL e as imagens. A [especificação MTL](https://paulbourke.net/dataformats/mtl/) define `map_Kd` como a linha que liga uma textura de cor ao material e, sem essa linha, quem recebe vê um modelo cinzento ou branco liso. Os passos seguintes usam o Blender com a interface em inglês.

1. **Desempacota primeiro as imagens.** Um modelo importado de um GLB guarda as texturas na memória do Blender. Usa **File → External Data → Unpack Resources** para cada imagem ser um ficheiro real para onde o MTL possa apontar.
2. **Exporta com os materiais ligados.** Em **File → Export → Wavefront (.obj)**, mantém **Materials** marcado. **PBR Extensions** acrescenta ao MTL os valores de rugosidade e de metálico.
3. **Põe Path Mode em Copy.** O manual diz que Copy copia cada imagem na exportação e a referencia com um caminho relativo, por isso a pasta funciona em qualquer computador.
4. **Acerta os eixos com quem recebe.** O Blender usa Z para cima; para um programa com Y para cima, o manual indica **-Z Forward** e **Y Up**.
5. **Lê o MTL.** Abre-o num editor de texto e procura uma linha `map_Kd` com um caminho relativo como `textures/oak.jpg`.
6. **Comprime a pasta num zip** com o OBJ, o MTL e as imagens, mantendo a mesma estrutura.

Conta com dez minutos da primeira vez. Depois disso, é uma predefinição de exportação e uma olhadela ao MTL.

## Como envias um FBX que abra igual noutro programa?

1. **Põe Path Mode em Copy e liga Embed Textures** (o botão ao lado), para as imagens viajarem dentro do ficheiro.
2. **Escolhe os eixos** que quem recebe usa, como no OBJ, e combina a unidade antes de exportar.
3. **Inclui só o que vai seguir.** Liga **Selected Objects** e desliga câmaras e luzes, a não ser que as tenham pedido.
4. **Para animação, mantém Bake Animation ligado** e confere o primeiro e o último fotograma de um clip no programa de destino.
5. **Sombreamento suave:** o manual diz que **Normals Only** costuma ser o mais preciso quando o importador suporta normais divididas personalizadas.

## Como verificas a entrega antes de a enviar?

O objetivo é que quem recebe abra o ficheiro uma vez e continue a trabalhar. Mede-o com quatro valores que comparas antes e depois: triângulos, número de texturas, tamanho do mapa de cor e posição direita do modelo.

1. Copia a entrega para uma pasta vazia, ou descomprime-a lá, para nada no teu disco tapar uma falha.
2. Abre-a numa cena nova do programa de destino, ou no Blender se não o tiveres.
3. Compara os triângulos e o número de texturas com a origem, confirma que o modelo está de pé e virado de frente, e amplia um pormenor que conheças.
4. Para uma vista rápida sem instalar nada, o visualizador 3D gratuito do Easy Render abre ficheiros OBJ e FBX no navegador.

O [manual do Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) recomenda o mesmo hábito: voltar a importar os ficheiros FBX ou OBJ exportados no teu programa 3D, para confirmar que foi tudo exportado.

## O que corre mal, e como o corriges?

| Sintoma                                       | Causa provável                                    | Correção                                                           |
| --------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| O OBJ abre cinzento ou branco                 | Falta o MTL, ou não tem a linha `map_Kd`          | Envia o MTL e as imagens; exporta com Path Mode em Copy            |
| O MTL não tem nenhuma linha de textura        | As imagens estavam empacotadas dentro da cena     | Desempacota os recursos para ficheiros e exporta outra vez         |
| O modelo aparece deitado de costas            | O eixo vertical é diferente nos dois programas    | Exporta com -Z Forward e Y Up para um programa com Y para cima     |
| O modelo fica 100 vezes maior ou mais pequeno | Centímetros de um lado, metros do outro           | Combina a unidade e ajusta a escala de exportação ou de importação |
| O esqueleto ou a animação desapareceram       | O ficheiro foi enviado em OBJ                     | Envia em FBX com Bake Animation ligado                             |
| O FBX chega sem texturas                      | Path Mode ficou em Auto, imagens não incorporadas | Põe Path Mode em Copy e liga Embed Textures                        |
| Sombreamento duro, facetado                   | As normais ou a suavização não foram exportadas   | Exporta as normais; no FBX, experimenta Smoothing em Normals Only  |

Corrige uma causa por exportação e volta a verificar na pasta vazia. Duas alterações de uma vez tornam impossível saber qual resultou. Se recebeste o ficheiro em vez de o exportares, vê [como abrir um OBJ e recuperar a cor](/pt/guias/ficheiro-obj).

## Onde entra o Easy Render?

O Easy Render cria o modelo de um produto a partir de uma fotografia e entrega um GLB e um USDZ, com OBJ, FBX e BLEND como transferências extra. O OBJ vem num zip com o OBJ, o MTL e uma pasta de texturas, e o FBX leva as imagens no interior.

Uma mudança de cor feita no editor de materiais fica escrita na textura dos dois, por isso quem recebe vê o acabamento que escolheste. O custo de cada modelo está nos [preços do Easy Render](/pt/precos).

Se ainda precisas do modelo, [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os caminhos. Para a família completa de formatos, lê os [formatos de ficheiros 3D para web, RA e edição](/pt/guias/formatos-de-ficheiros-3d), e [como exportar um GLB do Blender](/pt/guias/exportar-glb-blender) trata do lado web da mesma entrega.

O conversor 3D gratuito do Easy Render escreve um OBJ a partir de um GLB no teu navegador.

## Perguntas frequentes

### O FBX é sempre mais pequeno do que o OBJ?

Não: no nosso teste, o FBX tinha 2,85 MB e o OBJ em texto 7,64 MB, mas o pacote OBJ em zip, com as texturas, ficou em 2,20 MB. O tamanho depende da malha, das texturas e das opções de exportação. Compara o pacote completo que quem recebe vai transferir, com todas as imagens, e não só o ficheiro principal.

### Um ficheiro OBJ pode levar animação?

Não como esqueleto nem como curvas de animação. O Blender consegue exportar um OBJ numerado por cada fotograma de um intervalo, o que dá a quem recebe uma sequência de malhas estáticas e muitos ficheiros. Para uma personagem, uma peça móvel ou qualquer coisa com esqueleto, envia FBX, ou GLB quando a animação tem de correr na web.

### Que formato devo enviar para o Unity?

FBX. O Unity lê OBJ e FBX, mas o manual diz que o FBX é a sua cadeia interna de importação e recomenda-o sempre que possível. Exporta com Path Mode em Copy e Embed Textures ligado, combina os eixos e a unidade, e volta a importar o ficheiro uma vez para o verificares antes da entrega.

### Devo usar OBJ ou FBX na minha loja online?

Nenhum dos dois. Os visualizadores das lojas e a RA no Android leem GLB, e a RA no iPhone lê USDZ. Guarda o OBJ e o FBX para entregas a designers, artistas de render e programadores de jogos, e dá à loja um GLB feito a partir da mesma origem, para todas as versões mostrarem o mesmo produto.
