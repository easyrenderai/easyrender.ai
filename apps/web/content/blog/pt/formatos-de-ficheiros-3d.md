---

group: "3d-file-formats"
topic: formats
title: "Formatos de ficheiros 3D para web, RA e edição"
description: "Compara formatos de ficheiros 3D pela função: GLB na web, USDZ para RA no iPhone, formatos de edição e como confirmar que as texturas chegam ao destino."
date: 2026-11-22
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "formatos de ficheiro 3d"
cta: "Tens uma fotografia do produto e um visualizador que pede GLB ou USDZ? Confere primeiro a pré-visualização grátis dos ângulos."
---

Usa GLB num visualizador de produto na web e na RA do Android, e USDZ no AR Quick Look do iPhone e do iPad. Usa OBJ só para formas estáticas, FBX para esqueletos e animação entre programas de edição, e guarda o ficheiro editável. Depois reabre uma exportação na aplicação de destino e compara orientação, materiais e movimento.

![Ilustração de uma pilha de discos maquinados, a metade esquerda em cinzento sólido e a metade direita sob uma malha branca fina, sobre fundo escuro](/blog/illustrations/3d-file-formats/hero.webp "Ilustração, não um resultado do Easy Render: uma pilha de discos desenhada metade como superfície acabada e metade como malha, como um modelo guardado em dois formatos.")

## Que formato de ficheiro 3D deves usar em cada caso?

Escolhe o formato pelo sítio onde o ficheiro vai ser aberto, não pelo que o teu programa exporta por predefinição. Um ficheiro que abre pode ainda assim perder as texturas, a animação ou a orientação pelo caminho.

| Caso                                    | Formato a enviar                       | O que confirmar na entrega                         |
| --------------------------------------- | -------------------------------------- | -------------------------------------------------- |
| Visualizador de produto numa página web | GLB                                    | As texturas carregam, o primeiro ecrã está certo   |
| RA no Android através do Scene Viewer   | GLB                                    | Triângulos, tamanho das texturas, peso do ficheiro |
| AR Quick Look no iPhone e no iPad       | USDZ                                   | Abre a partir do Safari num aparelho real          |
| Forma estática para outro programa 3D   | OBJ com o MTL e as texturas            | Caminhos relativos, normais e eixo                 |
| Esqueleto e animação entre programas    | FBX, se os dois programas o suportarem | Esqueleto, nomes dos clips e materiais             |
| Editar o teu modelo mais tarde          | O projeto nativo, como o BLEND         | Texturas externas guardadas ao lado                |
| Inspecionar ou editar à mão um glTF     | glTF, com o BIN e as imagens           | Todos os ficheiros seguem juntos numa pasta        |

A maioria das páginas de produto precisa de dois ficheiros: um GLB para o navegador e o Android, e um USDZ para os aparelhos da Apple. Tudo o resto é para quem vai continuar a editar o modelo.

## O que guarda realmente cada formato?

As diferenças que contam são os materiais, a animação e se o ficheiro viaja sozinho. A tabela resume o que as especificações e o manual do Blender dizem de cada um.

| Formato | Materiais e texturas                               | Animação                   | Um só ficheiro?           |
| ------- | -------------------------------------------------- | -------------------------- | ------------------------- |
| GLB     | PBR metallic-roughness, imagens dentro do ficheiro | Sim, também skins e morphs | Sim                       |
| glTF    | Igual ao GLB, imagens em ficheiros separados       | Sim                        | Não: .gltf, .bin, imagens |
| USDZ    | Materiais USD, imagens PNG, JPEG, EXR ou AVIF      | Sim                        | Sim, um arquivo zip       |
| OBJ     | Materiais básicos num ficheiro MTL à parte         | Não                        | Não: .obj, .mtl, imagens  |
| FBX     | Convertidos de e para canais de material simples   | Sim, é o seu uso principal | Pode levar as texturas    |
| STL     | Nenhum, só a forma                                 | Não                        | Sim                       |

O GLB é o pacote binário do glTF 2.0. A [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fixa as convenções: metros para as distâncias, +Y para cima e materiais PBR descritos por cor base, metalicidade e rugosidade. São essas regras fixas que fazem um GLB parecer quase igual em visualizadores diferentes.

O USDZ é o formato de RA da Apple, assente no USD da Pixar. A [especificação USDZ do OpenUSD](https://openusd.org/release/spec_usdz.html) define-o como um arquivo zip sem compressão nem cifra, em que cada ficheiro começa num múltiplo de 64 bytes. Também é só de leitura: para o editares, tens de o descompactar primeiro.

O OBJ é texto simples, com geometria e suporte básico de materiais. O [manual do Blender sobre OBJ](https://docs.blender.org/manual/en/latest/files/import_export/obj.html) enumera o que não consegue guardar: esqueletos, luzes, câmaras, objetos vazios, hierarquias ou transformações. Os materiais ficam num ficheiro MTL que aponta para as imagens pelo caminho.

Se um fornecedor acabou de te enviar um, vê primeiro [o que é um ficheiro OBJ e que ficheiros o devem acompanhar](/pt/guias/ficheiro-obj).

O FBX serve sobretudo para passar animação de personagens entre programas. O [manual do Blender sobre FBX](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html) nota que o seu modelo de material é fixo e mais simples, por isso os materiais feitos com nós são convertidos à entrada e à saída.

## Que formato aceita cada plataforma?

Cada destino define os seus limites, e esses limites decidem as definições de exportação mais do que o nome do formato. Estes são os números publicados por três destinos comuns, lidos a 30 de novembro de 2026.

| Destino                          | Formato         | Limites publicados                                                       |
| -------------------------------- | --------------- | ------------------------------------------------------------------------ |
| Multimédia de produto da Shopify | GLB             | Cerca de 4 MB recomendados, 15 MB no máximo                              |
| Google Scene Viewer (Android)    | glTF 2.0 ou GLB | Até 100.000 triângulos, texturas de 2048 px, 10 MB, um mapa UV por malha |
| Apple AR Quick Look              | USDZ            | iOS 12, iPadOS 12 ou visionOS 1 e posteriores                            |

A página da Shopify sobre [contratar um especialista em modelação 3D](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) dá os tamanhos do GLB. Os [requisitos do Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) da Google acrescentam que o ideal está entre 30.000 e 50.000 triângulos e que só a primeira animação do ficheiro é reproduzida. A [galeria do Quick Look](https://developer.apple.com/quick-look-gallery/) da Apple lista as versões do sistema.

## Como tornas uma entrega verificável?

Antes de exportares, pergunta que importador e que versão vai usar quem recebe. «Blender 4.5» ou «Unity com glTFast» diz-te mais do que «um programa 3D».

1. Envia primeiro um ficheiro real, com uma imagem de como deve ficar e o eixo vertical esperado.
2. Põe todos os ficheiros externos na mesma pasta: o BIN e as imagens no glTF, o MTL e as imagens no OBJ.
3. Num esqueleto, indica o nome de um clip e o intervalo de fotogramas, para quem recebe confirmar esse movimento exato.
4. Pede para o abrirem num computador que nunca viu a tua pasta de trabalho.
5. Compara-o com luz neutra, de frente, de trás e por baixo.

Um ficheiro que abre é só a primeira verificação. Os materiais podem chegar planos e os clips podem faltar sem que o ficheiro dê qualquer erro ao carregar.

## O que mudou quando tirámos um ficheiro?

Exportámos o mesmo vaso do Easy Render em GLB e em glTF com ficheiros separados, e reimportámos cada versão numa cena limpa do Blender. Depois apagámos um recurso de cada vez da pasta do glTF.

| Teste                             | Resultado no Blender                  |
| --------------------------------- | ------------------------------------- |
| GLB reaberto sozinho              | Geometria e textura carregadas        |
| glTF com o BIN e os recursos WebP | Geometria e textura carregadas        |
| glTF sem a textura WebP           | Geometria carregada, textura em falta |
| glTF sem o buffer BIN             | A importação falhou                   |

![Um GLB do vaso exportado e reaberto no Blender](/blog/figures/3d-file-formats/blender-reopen.jpg "Reabrimos um GLB exportado do vaso do Easy Render numa cena limpa do Blender e renderizámos esta vista de inspeção.")

A lição é sobre o empacotamento, não sobre a qualidade. Um glTF só está completo se a pasta onde viaja estiver completa, enquanto um GLB leva o buffer e as imagens lá dentro.

Num segundo teste, uma mesa de cabeceira exportada em FBX manteve a textura de imagem. O OBJ da mesma cena tinha um ficheiro MTL que não apontava para nenhuma imagem.

## O que corre mal depois de uma conversão, e como se resolve?

| Sintoma                             | Causa provável                                                   | Solução                                                                 |
| ----------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Superfícies cinzentas ou brancas    | Faltam os caminhos das texturas, ou o material não foi associado | Envia as imagens com caminhos relativos, ou exporta GLB                 |
| Objeto deitado de lado              | Origem Z-up lida como Y-up, ou o contrário                       | Define o eixo vertical no exportador e volta a exportar                 |
| Só abre num aparelho                | Uma extensão que o outro visualizador não lê                     | Exporta uma versão simples sem essa extensão                            |
| O glTF não abre depois de enviado   | O ficheiro BIN ficou para trás                                   | Envia a pasta inteira, ou passa para GLB                                |
| Falta um clip de animação           | Formato sem animação, ou clip não exportado                      | Usa GLB ou FBX e exporta o clip pelo nome                               |
| O metal ou a madeira parecem planos | Mapas de rugosidade e metalicidade perdidos                      | Confere que mapas o importador lê e volta a fazer o bake se for preciso |

O problema do eixo é o mais comum. O Blender trabalha com Z para cima, o glTF com Y para cima, e os exportadores de OBJ e FBX deixam-te escolher. Um par de definições errado deita o modelo de costas.

## Como converter entre formatos sem perder trabalho?

Converte sempre a partir do ficheiro mais completo que tiveres, nunca de uma cópia já convertida. Passar de GLB para OBJ perde os mapas de metalicidade e rugosidade, e voltar a GLB não os recupera.

O Blender importa e exporta GLB, glTF, OBJ, FBX e USD, o que cobre a maioria das conversões. Para uma verificação rápida sem instalar nada, abre o resultado num visualizador gratuito no navegador, como a [Babylon.js Sandbox](https://sandbox.babylonjs.com/), antes de o enviares.

Se partes de uma fotografia do produto, [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os caminhos. O Easy Render entrega um GLB e um USDZ por cada modelo terminado, com OBJ, FBX e BLEND como exportações extra; o custo está nos [preços do Easy Render](/pt/precos).

Para os pormenores dos dois formatos web, lê [o que é um ficheiro GLB](/pt/guias/ficheiro-glb) e [o que é um ficheiro USDZ](/pt/guias/ficheiro-usdz). Em [GLB ou glTF](/pt/guias/glb-vs-gltf) explicamos quando vale a pena manter os ficheiros separados.

Para os formatos de edição, [OBJ ou FBX](/pt/guias/obj-vs-fbx) mede os dois no mesmo modelo, e [como importar um GLB no SketchUp](/pt/guias/importar-moveis-3d-sketchup) leva um móvel até um componente do SketchUp.

## Perguntas frequentes

### Qual é o melhor formato de ficheiro 3D para uma página de produto?

GLB no visualizador web e na RA do Android, mais USDZ se quiseres AR Quick Look no iPhone e no iPad. O GLB junta geometria, materiais e texturas num ficheiro que os navegadores carregam diretamente. Mantém-no leve: a Shopify recomenda cerca de 4 MB e o Scene Viewer sugere no máximo 100.000 triângulos e texturas de 2048 píxeis.

### Um GLB leva sempre as texturas?

Um GLB pode guardar as imagens dentro do ficheiro, mas um exportador também pode escrever referências a imagens externas, como a especificação glTF permite. Para confirmar, copia o GLB sozinho para uma pasta vazia, desliga a rede e abre-o. Se alguma superfície ficar cinzenta, volta a exportar com as imagens incluídas.

### O OBJ pode levar animação?

Não. O OBJ guarda geometria estática, coordenadas de textura, normais e uma ligação a um ficheiro de material MTL, e o manual do Blender não indica suporte para esqueletos, câmaras ou transformações. Se quem recebe precisa de um esqueleto e de clips, envia GLB ou FBX e pede que reproduza um clip pelo nome.

### Preciso de guardar o ficheiro de projeto original?

Sim: guarda o projeto nativo, as texturas externas e as definições de exportação que usaste. GLB, USDZ e OBJ são ficheiros de entrega, e cada conversão pode perder alguma coisa. Quando o modelo precisar de uma alteração, edita a origem, exporta de novo com as mesmas definições e repete a verificação na aplicação de quem recebe.
