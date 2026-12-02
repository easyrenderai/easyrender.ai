---

group: "blender-export-glb"
topic: formats
title: "Como exportar um GLB do Blender com texturas"
description: "Exporta um GLB do Blender com as texturas: os materiais e as opções de exportação que funcionam, como reabrir o ficheiro e como recuperar a cor em falta."
date: 2026-12-04
updated: 2026-12-04
author: Jorge Rodríguez
authorType: person
keyword: "exportar glb no blender"
cta: "Ainda não tens uma cena do Blender para exportar? Carrega a fotografia de um produto e vê a pré-visualização gratuita dos ângulos antes de qualquer GLB ser criado."
---

Para exportar um GLB com texturas do Blender, liga os mapas de imagem a um material Principled BSDF, escolhe **File → Export → glTF 2.0** e define o formato como **glTF Binary (.glb)**. Importa o ficheiro numa cena nova do Blender antes de o enviares. Se o modelo abrir mas parecer liso, verifica primeiro a ligação de **Base Color**.

![Ilustração de uma pequena coluna de som de estante, a metade esquerda pintada em azul-acinzentado e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/blender-export-glb/hero.webp "Ilustração, não um resultado do Easy Render: uma coluna de som desenhada metade com a pintura acabada e metade como a malha que uma exportação GLB transporta.")

## O que deves preparar antes de exportar?

Um GLB guarda triângulos, materiais, texturas e animação, e nada do que o Blender só calcula na hora. O [manual do exportador glTF do Blender](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) diz que os quadriláteros e os n-gons passam a triângulos na exportação, e que as curvas e outros dados que não são malha têm de ser convertidos em malha primeiro. Este guia usa o Blender com a interface em inglês, por isso os menus e as opções aparecem com os nomes originais.

1. **Converte o que não é malha.** Texto, curvas e metaballs precisam de **Object → Convert → Mesh**, ou não seguem no ficheiro.
2. **Aplica a rotação e a escala.** Carrega em **Ctrl+A → All Transforms** em cada objeto, para o ficheiro exportado não levar uma rotação perdida ou uma escala de 0,01.
3. **Verifica a direção das faces.** Em Edit Mode, **Mesh → Normals → Recalculate Outside** corrige as faces viradas para dentro, que aparecem como manchas pretas num visualizador.
4. **Dá nomes aos objetos e aos materiais.** Nomes claros facilitam a verificação do ficheiro reimportado e tornam o glTF legível se alguém o inspecionar.
5. **Guarda uma cópia do ficheiro `.blend`.** O GLB é um ficheiro de entrega. Mantém a cena editável para a próxima alteração.

## Que definições de material sobrevivem à exportação?

Passa para o espaço de trabalho **Shading** e seleciona o objeto. No Shader Editor, confirma que um **Principled BSDF** alimenta a saída do material e depois verifica cada mapa com a tabela.

| Mapa                  | Onde liga                                              | O que verificar                                           |
| --------------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| Cor base              | Image Texture para **Base Color**                      | A imagem de cor certa, com coordenadas UV                 |
| Normal                | Image Texture por um nó **Normal Map** para **Normal** | Imagem em **Non-Color**, nó deixado em Tangent Space      |
| Metálico e rugosidade | Canal verde para Roughness, canal azul para Metallic   | Imagem em **Non-Color**, canais bem separados             |
| Oclusão ambiente      | Canal vermelho para um nó **glTF Material Output**     | Opcional: o Blender não a mostra, mas o ficheiro guarda-a |

O manual recomenda separar um mapa compactado com um nó **Separate Color** e ligar o verde a Roughness e o azul a Metallic. Isso corresponde à organização do glTF, por isso o exportador pode copiar a imagem tal como está em vez de a reconstruir.

Quando um material depende de ruído procedimental ou de nós que o exportador não consegue ler, faz primeiro o bake do aspeto para mapas de imagem e liga essas imagens como na tabela acima. O [painel de bake de texturas do Cycles](https://docs.blender.org/manual/en/5.2/render/cycles/baking.html) faz o bake da cor, da normal e da rugosidade. Testa um material antes de refazeres todos.

## Que opções de exportação deves usar?

Abre **File → Export → glTF 2.0 (.glb/.gltf)**. Estas são as opções que usamos numa primeira exportação de um modelo de produto, com os nomes tal como aparecem no painel do exportador.

| Secção         | Opção            | Valor para uma primeira exportação                   |
| -------------- | ---------------- | ---------------------------------------------------- |
| Format         | Format           | glTF Binary (.glb)                                   |
| Include        | Selected Objects | Ligado, depois de selecionares tudo o que vai seguir |
| Transform      | +Y Up            | Ligado, a convenção do glTF                          |
| Data, Mesh     | Apply Modifiers  | Ligado, para o ficheiro ter a malha que vês          |
| Data, Mesh     | UVs e Normals    | Ligados                                              |
| Data, Material | Materials        | Export                                               |
| Data, Material | Images           | Automatic, ou JPEG para ficheiros mais pequenos      |
| Compression    | Draco            | Desligado no primeiro teste                          |

Há duas opções que merecem uma nota. Se escolheres WebP para as imagens, o manual avisa que todas as texturas ficam em WebP sem alternativa em PNG ou JPEG, por isso confirma que o teu visualizador o lê. **Remember Export Settings** guarda o painel no ficheiro `.blend`, o que mantém a próxima exportação igual.

## Como exportas e verificas o GLB?

1. **Seleciona o que vais entregar.** Inclui todas as malhas que devem seguir e revê os pormenores principais em Material Preview.
2. **Exporta em binário.** Usa as opções acima e guarda o ficheiro `.glb`.
3. **Reabre só o GLB.** Põe-no sozinho numa pasta vazia, abre uma cena nova no Blender e usa **File → Import → glTF 2.0**. Verifica os dois lados, as costuras, os logótipos e as partes transparentes em Material Preview.
4. **Valida a estrutura.** Arrasta o ficheiro para o [Khronos glTF Validator](https://github.khronos.org/glTF-Validator/), que indica os erros e os avisos do próprio ficheiro.
5. **Testa onde vai ser usado.** Abre o mesmo ficheiro no visualizador que os teus compradores vão ver, com a iluminação dele.

O validador verifica a estrutura, não o aspeto, por isso o passo 5 continua a contar. Para uma vista rápida sem Blender, o visualizador 3D online do Easy Render, uma página em inglês, abre um GLB no navegador sem o carregar para nenhum servidor. Numa loja, testa primeiro um produto em rascunho, como se explica em [como adicionar modelos 3D à Shopify](/pt/guias/modelos-3d-shopify).

## Porque é que o GLB abre sem a textura de cor?

No Blender 5.2.3 LTS, voltámos a exportar duas vezes uma cadeira existente do Easy Render. Na segunda exportação, desligámos apenas a imagem de Base Color numa cópia do material.

Os dois ficheiros foram reimportados sozinhos com 24 268 polígonos. O segundo ficheiro ainda incluía uma imagem, mas o material já não tinha nenhuma referência a uma textura de cor base.

![Dois renders no Blender da mesma cadeira, com a textura de cor original à esquerda e a cópia de teste à direita](/blog/figures/blender-export-glb/base-color-test.webp "Renders no Blender de duas reimportações GLB, com a mesma câmara e a mesma luz. À esquerda, a textura de cor está ligada. À direita, uma cópia de teste em que a ligação da imagem de Base Color foi removida antes de exportar.")

| Reaberto a partir da própria pasta   | Imagens incluídas | Textura de cor base associada |
| ------------------------------------ | ----------------- | ----------------------------- |
| Material original                    | 2                 | Sim                           |
| Cópia com a entrada de cor desligada | 1                 | Não                           |

Contar as imagens incluídas não prova que o mapa certo está ligado. Verifica o material no ficheiro reaberto e procura os pormenores da fotografia que esperas ver, ou lê as referências no JSON com a [especificação de materiais do glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#metallic-roughness-material) ao lado.

## O que corrigir quando a exportação fica diferente?

| Sintoma                                           | O que verificar                                   | Alteração a testar                                                       |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------ |
| Uma parte aparece branca ou lisa                  | Falta a imagem de cor ou o espaço de material     | Volta a ligar Base Color e verifica o espaço de material da malha        |
| Os relevos parecem invertidos                     | Convenção do mapa de normais ou montagem dos nós  | Mantém Tangent Space; num mapa DirectX, inverte o canal verde (Y)        |
| O material parece demasiado brilhante ou metálico | Canais de rugosidade e metálico, ou espaço de cor | Verde para Roughness, azul para Metallic, ambos em Non-Color             |
| Um logótipo muda de sítio ou repete-se            | Escolha do mapa UV e nó Mapping                   | Confirma o mapa UV ativo e depois testa a transformação no visualizador  |
| Falta uma peça                                    | A seleção, ou uma curva que nunca foi convertida  | Converte em malha, junta-a à seleção e exporta outra vez                 |
| O modelo fica minúsculo, enorme ou deitado        | Escala ou rotação por aplicar                     | Aplica All Transforms e mantém +Y Up ligado                              |
| O recorte de um rótulo parece sólido              | Ligação do alfa                                   | Passa o Alpha da imagem por **Math → Round**; o modo alfa passa a `MASK` |
| Vês o interior de uma peça fina                   | Opção Backface Culling                            | Deixa Backface Culling desligado para o material sair com duas faces     |

Muda uma variável por exportação e, quando vários ficheiros falharem, começa pelo mais simples que mostre o problema. As secções do manual sobre [mapas de normais](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#normal-map) e [modos de alfa](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html#alpha-modes) tratam os últimos casos em pormenor.

## Quão leve deve ser o GLB?

O tamanho depende do destino do ficheiro. O [briefing de modelos 3D da Shopify](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) pede cerca de 4 MB e aceita 15 MB no máximo, e o [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) da Google recomenda no máximo 100 000 triângulos e texturas de 2048 píxeis, com 30 000 a 50 000 triângulos como intervalo ideal.

Exporta primeiro sem compressão e confirma que o aspeto está certo, e só depois reduz uma cópia. [Como comprimir um GLB](/pt/guias/comprimir-glb) compara Draco, Meshopt e a redução de texturas com resultados medidos. Para o que vai dentro do ficheiro, lê o [ficheiro GLB](/pt/guias/ficheiro-glb), e [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) se ainda não construíste o modelo.

Se partires de uma fotografia em vez de uma cena do Blender, a pré-visualização dos ângulos do Easy Render é gratuita com uma conta, e o GLB chega pronto a usar. O custo de cada modelo concluído está nos [preços do Easy Render](/pt/precos).

Se quem recebe pedir outro formato, [OBJ ou FBX](/pt/guias/obj-vs-fbx) explica o que leva cada ficheiro e como exportar as texturas. Para pôr o GLB numa cena de apresentação com um assistente, [o Blender MCP com o Claude](/pt/guias/blender-mcp-claude) mostra um primeiro teste seguro.

## Perguntas frequentes

### O GLB inclui todas as texturas usadas na minha cena do Blender?

A exportação binária junta as imagens a que os materiais exportados fazem referência. O Blender pode deixar um mapa de fora quando o exportador não consegue ler a montagem de nós ou quando o mapa não alimenta uma entrada suportada. Reabre o GLB sozinho e confirma que os materiais continuam a mostrar os pormenores de que o visualizador final precisa.

### Devo ligar a compressão antes de verificar a primeira exportação?

Começa com uma exportação que o visualizador de destino suporte e verifica os materiais e a geometria. Experimenta a compressão numa segunda cópia e confirma que o visualizador suporta a extensão que ela usa. Compara o peso do ficheiro e a qualidade visível no dispositivo que o cliente vai usar.

### Posso usar o GLB como ficheiro mestre editável?

Guarda o ficheiro `.blend` e as texturas de origem para as revisões. O GLB é um ficheiro de entrega e guarda a informação dos materiais na representação do glTF. Mantém as opções de exportação junto à cena de origem, e volta a exportar e a verificar o resultado sempre que mudares a malha ou os materiais.
