---

group: "compress-glb"
topic: formats
title: "Como comprimir um GLB sem perder o pormenor útil"
description: "Comprime um GLB passo a passo: vê se o peso vem da geometria ou das texturas, reduz essa parte e confere o ficheiro mais leve no mesmo visualizador."
date: 2026-11-28
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "comprimir glb"
cta: "Transforma uma fotografia de produto num GLB, confere primeiro a pré-visualização grátis dos ângulos e comprime o ficheiro final com os passos deste guia."
---

Para comprimir um GLB sem perder o pormenor útil, vê primeiro o que o torna pesado. Reduz as texturas se as imagens dominarem, ou simplifica e comprime a geometria se for a malha. Exporta uma cópia, compara os dois ficheiros no mesmo visualizador e fica com o mais pequeno só se as arestas e os pormenores da superfície se mantiverem.

![Ilustração de um teclado compacto, a metade esquerda em plástico real e a direita em argila cinzenta mate sob uma malha branca que fica mais simples junto à borda, sobre fundo escuro](/blog/illustrations/compress-glb/hero.webp "Ilustração, não um resultado do Easy Render: um teclado desenhado metade em plástico e metade como malha de argila que perde triângulos para um dos lados.")

## O que torna um ficheiro GLB grande?

Um GLB guarda dois tipos de dados pesados: geometria e imagens. A geometria é a lista de vértices e triângulos, guardada como números simples a não ser que se use uma extensão de compressão. As imagens são as texturas, normalmente ficheiros JPEG, PNG ou WebP dentro do GLB.

Numa exportação típica, a geometria sem compressão custa cerca de 100 bytes por triângulo. Nos nossos testes no Blender 5.2.3, um vaso de grés tinha 1.702.680 bytes de geometria para 16.708 triângulos, cerca de 102 bytes cada. Tirar 8.114 triângulos a uma mesa de centro poupou 824.112 bytes, outra vez cerca de 102 bytes por triângulo.

Esta regra prática serve antes de abrires qualquer ferramenta. Um modelo de 100.000 triângulos leva cerca de 10 MB só de geometria, que já é todo o orçamento que o [Scene Viewer da Google](https://developers.google.com/ar/develop/scene-viewer) recomenda para RA no Android.

As texturas são o caso contrário. O mesmo vaso tinha uma textura de cor em WebP de 1024 píxeis com 28.466 bytes, menos de 2% do ficheiro. Um PNG de 4096 píxeis da mesma superfície pode pesar vários megabytes, e aí são as imagens que dominam.

| Parte do GLB                     | O que determina o tamanho                     | Primeira correção habitual                      |
| -------------------------------- | --------------------------------------------- | ----------------------------------------------- |
| Geometria                        | Número de triângulos, cerca de 100 bytes cada | Simplificar, depois compressão Draco ou Meshopt |
| Textura de cor                   | Tamanho em píxeis e formato da imagem         | Reduzir para 2048 ou 1024, depois WebP ou JPEG  |
| Mapas de rugosidade e de normais | Número de mapas e tamanho em píxeis           | Reduzi-los mais do que o mapa de cor            |
| Animação                         | Fotogramas-chave por segundo e nós animados   | Reamostrar a animação, ou retirá-la             |

## Como sabes o que domina o teu ficheiro?

Antes de mudares alguma coisa, abre o ficheiro numa ferramenta que liste as suas partes. No Blender, ativa as Estatísticas nas sobreposições da vista para leres os triângulos e os vértices.

Na linha de comandos, `gltf-transform inspect model.glb` do [glTF Transform](https://gltf-transform.dev/cli) mostra cada malha e cada textura com o respetivo tamanho. Soma os tamanhos das texturas e compara com o total.

A nossa regra: se as texturas forem mais de metade do ficheiro, começa por elas. Caso contrário, começa pela geometria, porque o trabalho nas texturas quase não mexe no número.

## O que mudou quando simplificámos um modelo?

Importámos a nossa mesa de centro no Blender 5.2.3 e exportámo-la duas vezes com as mesmas definições de GLB. Um Decimate com rácio 0,5 reduziu 16.228 triângulos para 8.114. As duas exportações passaram de 1.687.180 para 863.068 bytes, cerca de 49% menos.

Estes são os tamanhos das duas exportações do Blender. O GLB do nosso site usa uma codificação preparada à parte, por isso é outra base de comparação.

![Exportação de base](/blog/figures/compress-glb/coffee-baseline-quarter.jpg "Exportação de base: 16.228 triângulos, reaberta no Blender.")
![A mesma câmara depois da simplificação](/blog/figures/compress-glb/coffee-decimated-quarter.jpg "Exportação simplificada: 8.114 triângulos, renderizada com a mesma câmara e as mesmas luzes.")

Metade dos triângulos quase reduziu o ficheiro a metade, o que confirma que a geometria era a parte pesada. O tampo redondo manteve o contorno, por isso este modelo tinha triângulos de sobra. Uma cadeira com fusos finos teria menos margem, porque cada fuso precisa dos seus triângulos para continuar redondo.

## Como simplificas a geometria no Blender?

1. Abre o GLB e guarda uma cópia editável do projeto.
2. Seleciona o objeto, junta um modificador Decimate e escolhe Collapse. Na nossa comparação usámos um rácio de 0,5.
3. Roda o resultado e inspeciona o rebordo e os apoios. Aplica o modificador na cópia de entrega antes de exportar.
4. Exporta um novo GLB com as mesmas definições da base. Reabre os dois ficheiros no visualizador de destino e compara o tamanho transferido e a geometria.

As definições de exportação que convém manter iguais entre as duas cópias estão em [exportar GLB no Blender](/pt/guias/exportar-glb-blender).

O [manual do Blender sobre o modificador Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) explica os outros dois modos. O Collapse serve para a maioria dos modelos de produto, porque tira primeiro triângulos onde a superfície é plana.

O mesmo passo faz-se na linha de comandos com `gltf-transform simplify model.glb out.glb --ratio 0.5`. Simplificar só reduz o número de triângulos. Cada um continua a custar os seus 100 bytes até comprimires também a geometria.

Que pormenor deve ficar na malha e qual pode passar para uma textura está em [low poly ou high poly](/pt/guias/low-poly-vs-high-poly).

## Como comprimes a geometria que sobra?

Há duas extensões glTF que guardam os vértices em muito menos bytes. A Draco, `KHR_draco_mesh_compression`, dá os ficheiros mais pequenos. A Meshopt, `EXT_meshopt_compression`, fica um pouco maior mas descodifica mais depressa nos telemóveis.

No glTF Transform, cada uma é um comando: `gltf-transform draco model.glb out.glb` ou `gltf-transform meshopt model.glb out.glb`. As nossas medições numa mesa de cabeceira de 69.910 triângulos estão em [o que é um ficheiro GLB](/pt/guias/ficheiro-glb), onde a Draco tirou 82% ao ficheiro.

As duas precisam de um visualizador que as saiba descodificar. O model-viewer da Google e o three.js leem as duas, e a documentação do Scene Viewer não indica nenhuma. Quando um ficheiro tem de abrir em todo o lado, guarda uma cópia simples ao lado da comprimida.

## Como reduzes as texturas sem perder o veio?

Primeiro reduz o tamanho, depois muda o formato. Num ecrã de telemóvel, uma textura de 4096 píxeis raramente mostra mais pormenor do que uma de 2048, e o ficheiro desce para cerca de um quarto. No glTF Transform: `gltf-transform resize model.glb out.glb --width 2048 --height 2048`.

Depois converte as imagens com `gltf-transform webp out.glb small.glb`, que escreve a extensão `EXT_texture_webp`. O WebP costuma ser muito mais leve do que o PNG em fotografias de madeira, tecido ou pedra. Guarda o PNG só para mapas que precisam de uma transparência que o visualizador trate.

O tamanho do ficheiro é só metade do custo de uma textura. Depois de carregada, é descodificada na memória gráfica a 4 bytes por píxel, seja qual for o formato de origem.

| Tamanho da textura | Descodificada em memória | Com mipmaps (cerca de um terço a mais) |
| ------------------ | ------------------------ | -------------------------------------- |
| 1024 × 1024        | 4 MB                     | 5,3 MB                                 |
| 2048 × 2048        | 16 MB                    | 21,3 MB                                |
| 4096 × 4096        | 64 MB                    | 85,3 MB                                |

A textura do nosso vaso tinha 28.466 bytes em disco e 4 MB depois de descodificada. A [extensão KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu) mantém as texturas comprimidas também na memória gráfica, o que conta em telemóveis mais antigos com vários modelos na mesma página.

## Como escolhes a otimização seguinte?

| O que domina                           | Primeira alteração                                                      | Como confirmar                                          |
| -------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------- |
| Dados de imagem                        | Reduzir as dimensões das texturas ou escolher uma codificação suportada | Conferir o veio e o material no visualizador de destino |
| Buffers da malha                       | Simplificar uma cópia nova e compará-la com a origem                    | Inspecionar silhuetas, buracos e apoios finos           |
| Vários objetos repetem materiais       | Juntar materiais iguais numa cópia de entrega                           | Comparar o resultado visual e o tamanho transferido     |
| Um visualizador web rejeita o ficheiro | Confirmar o suporte de extensões antes de mexer na geometria            | Reabrir na página e no aparelho de destino              |

Se quiseres um só comando para uma primeira passagem rápida, `gltf-transform optimize model.glb out.glb --texture-compress webp` encadeia vários destes passos. Confere o resultado com o mesmo cuidado de um trabalho manual.

## O que confirmar antes de publicar?

| Sintoma                          | Próxima ação                                                  |
| -------------------------------- | ------------------------------------------------------------- |
| Os rótulos ficam desfocados      | Repor a resolução das texturas antes de mexer na geometria    |
| As arestas mudam junto às pernas | Reduzir a intensidade da simplificação                        |
| O ficheiro novo não abre         | Conferir as extensões obrigatórias e o relatório do validador |
| As curvas parecem facetadas      | Exportar de novo com normais, ou simplificar menos            |

Passa o novo ficheiro pelo [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) e depois abre-o na página real e num telemóvel. Roda-o devagar e olha para os pormenores que quem compra ampliaria, como um puxador, uma costura ou um rótulo impresso.

Se a tua página ainda não tem visualizador, o guia para [mostrar um modelo 3D na tua própria página](/pt/guias/incorporar-modelo-3d-no-site) dá-te o código para colar e explica as mensagens de erro do navegador quando o modelo não carrega.

O empacotamento não é um passo de compressão. Um GLB e o mesmo modelo em ficheiros glTF separados pesam quase o mesmo, como mostra [GLB ou glTF](/pt/guias/glb-vs-gltf) com um vaso.

Se ainda estás a escolher como obter um modelo, [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os caminhos. O Easy Render constrói um GLB e um USDZ a partir de uma fotografia de produto, além de OBJ, FBX e BLEND, com uma pré-visualização grátis dos ângulos antes de gastares créditos no modelo final; os valores estão nos [preços do Easy Render](/pt/precos).

## Perguntas frequentes

### Que tamanho deve ter um GLB?

Usa o limite de carregamento do destino e define um orçamento de descarga para a página e o aparelho reais. Compara o tempo até à interação e a visibilidade dos pormenores que importam. A nossa exportação mais pequena medida ficou abaixo de um megabyte, mas outros produtos e texturas precisam do seu próprio teste.

### Menos triângulos significa sempre menos bytes?

O número de triângulos diz quanta geometria existe, mas as texturas e a codificação dos buffers também contam para o tamanho. Se as imagens forem a maior parte dos bytes, trata delas primeiro. Compara as descargas completas de antes e depois, com as mesmas definições de exportação, e inspeciona-as no mesmo visualizador.

### Devo usar Draco ou Meshopt?

Usa Draco quando a descarga mais pequena é o que mais importa e todos os visualizadores de destino a sabem descodificar. Usa Meshopt quando o modelo tem de abrir depressa em telemóveis, porque descodifica mais rápido. Nenhuma é lida por todos os visualizadores, por isso guarda uma cópia sem compressão para as plataformas que pedem um GLB simples.

### Devo substituir o ficheiro de origem?

Guarda a origem e um registo das definições de exportação. Testa um ficheiro de entrega à parte, para poderes recuperar pormenor sem repetir o trabalho de modelação original. Confere o GLB comprimido no visualizador de destino real, para confirmar que as texturas e os pormenores aparecem nítidos e completos.
