---

group: "glb-vs-gltf"
topic: formats
title: "GLB ou glTF para entregar um modelo 3D?"
description: "GLB ou glTF comparados num modelo real: o peso de cada pacote, o que falha quando falta um ficheiro e o que enviar a uma loja online."
date: 2026-11-25
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "glb vs gltf"
cta: "Parte de uma fotografia do produto, vê gratuitamente a pré-visualização dos ângulos e descarrega o modelo final num único GLB."
---

GLB e glTF são o mesmo formato 3D em duas embalagens. Um GLB é um único ficheiro binário com a cena, a geometria e as imagens lá dentro, enquanto um glTF é um ficheiro JSON legível que aponta para um .bin e para imagens separadas. Envia um GLB quando o modelo tiver de viajar num só ficheiro, e glTF quando precisares de editar ou guardar em cache as partes.

![Ilustração de uma jarra arredondada, com a metade esquerda vidrada e a direita em barro cinzento mate sob uma malha branca de arame, sobre fundo escuro](/blog/illustrations/glb-vs-gltf/hero.webp "Ilustração, não um resultado do Easy Render: uma jarra desenhada metade vidrada, metade como malha de barro e arame.")

## Qual é a diferença entre GLB e glTF?

Ambos seguem a [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) do Khronos Group. A descrição da cena é o mesmo JSON nos dois: nós, malhas, materiais e os acessores que indicam onde começa cada lista de números. Só muda a embalagem.

Num pacote .gltf, o JSON identifica os respetivos recursos por URI. Uma exportação típica tem `modelo.gltf`, um `modelo.bin` com os dados dos vértices e uma imagem por textura. O JSON também pode levar esses dados lá dentro como texto base64, o que mantém um só ficheiro mas torna a parte binária cerca de um terço maior.

Um GLB junta o mesmo JSON e os dados binários num único contentor. Começa com um cabeçalho de 12 bytes: a palavra glTF, a versão 2 e o comprimento total em bytes. Seguem-se um bloco JSON e um bloco binário, cada um preenchido até um múltiplo de 4 bytes.

Cada pacote tem até um tipo de conteúdo próprio, `model/gltf+json` e `model/gltf-binary`. Se o servidor os enviar, o navegador e o visualizador reconhecem o ficheiro antes de o ler.

| Pacote           | Ficheiros                       | Legível num editor de texto | Falha quando                                | Ideal para                                    |
| ---------------- | ------------------------------- | --------------------------- | ------------------------------------------- | --------------------------------------------- |
| GLB              | 1                               | Não, é binário              | O ficheiro chega cortado                    | Carregamentos, e-mail, fichas de produto e RA |
| glTF separado    | 3 ou mais: .gltf, .bin, imagens | Sim, o JSON                 | Falta ou muda de nome um .bin ou uma imagem | Edição, depuração, cache por partes           |
| glTF incorporado | 1                               | Sim, entre muito base64     | O ficheiro chega cortado                    | Ferramentas que pedem um só ficheiro de texto |

## O que mudou ao exportar a mesma jarra?

Exportámos a mesma jarra de grés duas vezes no Blender 5.2.3, uma como glTF Binary e outra como glTF Separate. A jarra tem 16 708 triângulos e uma textura de cor WebP de 1024 píxeis. Entre as duas exportações não mudou mais nada.

| Ficheiro da entrega        | GLB (bytes)        | glTF separado (bytes) |
| -------------------------- | ------------------ | --------------------- |
| JSON da cena               | Dentro do ficheiro | 2124                  |
| Buffer de geometria (.bin) | Dentro do ficheiro | 1 702 680             |
| Textura de cor WebP        | Dentro do ficheiro | 28 466                |
| Total                      | 1 732 772          | 1 733 270             |

O pacote separado ficou com mais 498 bytes, menos de 0,03 %. Essa diferença são os nomes de ficheiro escritos no JSON, menos o cabeçalho e o preenchimento do GLB. A embalagem, por si só, não torna um modelo mais leve nem mais pesado.

Repara que 98 % desses bytes são geometria. Se um ficheiro for pesado demais para uma página, a escolha do pacote não resolve: é preciso reduzir a geometria ou as texturas, por exemplo com compressão Draco ou Meshopt, ou com texturas mais pequenas.

A variante incorporada é a que cresce. O base64 escreve cada 3 bytes como 4 caracteres, por isso os 1 731 146 bytes de buffer e imagem desta jarra passariam a cerca de 2,31 MB de texto.

![A jarra de grés reaberta no Blender a partir da exportação glTF separada, com os ficheiros BIN e WebP ao lado do JSON](/blog/figures/glb-vs-gltf/vase-gltf-render.jpg "Exportação glTF com ficheiros separados reaberta no Blender. O BIN e o WebP estão na mesma pasta que o JSON.")

## O que falha quando falta um ficheiro a um glTF?

Retirámos um ficheiro de cada vez de cópias da exportação separada e reabrimos cada cópia numa sessão nova do Blender.

| Cópia aberta        | O que fez o Blender                                           |
| ------------------- | ------------------------------------------------------------- |
| O GLB sozinho       | Carregou a geometria e a imagem                               |
| glTF com BIN e WebP | Carregou a geometria e a imagem                               |
| glTF sem o WebP     | Carregou a geometria, com uma imagem vazia de 0 por 0 píxeis  |
| glTF sem o BIN      | Parou com um erro de recurso em falta que indicava `vase.bin` |

A textura em falta é o caso perigoso. O Blender abriu a jarra sem qualquer aviso, e só a imagem de 0 por 0 píxeis mostrava que os píxeis tinham desaparecido. Um cliente veria uma jarra cinzenta lisa e nenhuma mensagem de erro.

O buffer em falta, pelo contrário, nota-se logo. O JSON diz onde fica cada vértice mas não guarda nenhum, por isso a importação para.

Um GLB não pode perder uma peça desta forma, porque é um só ficheiro. Pode, no entanto, chegar cortado depois de uma descarga interrompida, e é por isso que um visualizador cuidadoso compara o comprimento do cabeçalho com os bytes que chegaram.

## Como testar uma entrega antes de a enviar?

1. Copia apenas os ficheiros a enviar para uma pasta nova e vazia. Num GLB é um ficheiro; num glTF são o .gltf, o .bin e todas as imagens.
2. Abre essa cópia noutro computador ou com outro utilizador, para que nenhuma textura da tua pasta de trabalho seja carregada por engano.
3. Arrasta os ficheiros para um visualizador que mostre o que carregou, como a [Babylon.js Sandbox](https://sandbox.babylonjs.com/). Num glTF, arrasta o .gltf juntamente com o .bin e as imagens.
4. Passa o [validador glTF da Khronos](https://github.com/KhronosGroup/glTF-Validator) pelos mesmos ficheiros. Assinala os URI que não consegue carregar e os dados que não cumprem a especificação.
5. Compara os números com o original. A jarra deve mostrar 16 708 triângulos e uma textura de 1024 por 1024 nos dois pacotes.

## Que pacote convém enviar?

| Destino                                                  | Envia            | Porquê                                                                 |
| -------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------- |
| Ficha de produto na Shopify ou no WooCommerce            | GLB              | Um só carregamento, nada para manter junto                             |
| RA no Android com o Scene Viewer                         | GLB              | Um só endereço abre o modelo inteiro                                   |
| E-mail ou pasta partilhada                               | GLB              | Anexos e sincronização podem perder ou mudar o nome a ficheiros soltos |
| Um programador que ajusta materiais                      | glTF separado    | O JSON lê-se e as imagens trocam-se uma a uma                          |
| O teu próprio servidor, um produto em vários acabamentos | glTF separado    | Um só buffer de geometria em cache, uma imagem por acabamento          |
| Uma ferramenta que só aceita um ficheiro de texto        | glTF incorporado | Um só ficheiro com JSON legível                                        |

A nossa recomendação: envia um GLB, a não ser que te peçam expressamente os ficheiros separados. Quase todas as fichas de produto e lojas esperam um só ficheiro, e um ficheiro único não tem caminhos que se partam. O carregamento passo a passo está em [como adicionar modelos 3D a produtos na Shopify](/pt/guias/modelos-3d-shopify).

Os acabamentos são a única vantagem real dos ficheiros separados na web. Quatro acabamentos de uma cadeira de carvalho podem partilhar um só buffer de geometria e mudar apenas a textura. Quem volta à página descarrega o buffer uma vez e cada acabamento novo como uma imagem pequena.

## Como passar de GLB para glTF e vice-versa?

Não se perde nada em nenhum dos sentidos, porque o conteúdo é o mesmo. Há dois métodos que funcionam bem.

- No Blender: importa o ficheiro, depois Ficheiro, Exportar, glTF 2.0, e em Formato escolhe glTF Binary (.glb) ou glTF Separate (.gltf + .bin + texturas). O [manual do Blender sobre glTF](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) descreve todas as outras opções.
- Na linha de comandos: o [glTF Transform](https://gltf-transform.dev/cli) reembala um ficheiro com `gltf-transform copy modelo.glb modelo.gltf`, e faz o inverso trocando os dois nomes.

Depois da conversão, abre o resultado no mesmo visualizador do original e compara os números. Uma nova exportação pode mudar o nome às texturas, por isso verifica o código da página que ainda aponte para os nomes antigos.

## O que corre mal com cada pacote?

| Sintoma                                            | Causa                                                                | Solução                                                                         |
| -------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Modelo cinzento depois do carregamento             | Um .gltf carregado sem as respetivas imagens                         | Carrega o GLB, ou todos os ficheiros com a respetiva pasta                      |
| Textura visível no computador, ausente no servidor | Maiúsculas e minúsculas diferentes, como Image_0.WEBP e Image_0.webp | Copia o nome exato para o JSON: quase todos os servidores distinguem maiúsculas |
| Textura em falta depois de mudar o nome            | O JSON continua a apontar para o nome antigo                         | Muda o nome também no JSON, ou exporta de novo                                  |
| Um ficheiro com espaços no nome não carrega        | O URI foi escrito sem codificação                                    | Usa nomes sem espaços, ou %20 dentro do URI                                     |
| A loja rejeita o ficheiro como inválido            | Um GLB cortado durante a transferência                               | Descarrega-o de novo e compara o número de bytes                                |

Se ainda não tens um modelo, [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara modelação, digitalização e o caminho a partir de uma só fotografia. Para a realidade aumentada no iPhone precisas também de um USDZ, e [o que é um ficheiro USDZ](/pt/guias/ficheiro-usdz) explica o que contém.

O Easy Render entrega cada modelo final como um único GLB, mais um USDZ para a realidade aumentada no iPhone, por isso não há ficheiros soltos para manter juntos. Também o podes exportar em OBJ, FBX e BLEND. A pré-visualização dos ângulos é gratuita com uma conta gratuita, e o modelo final custa créditos, como indicam os [preços do Easy Render](/pt/precos).

## Perguntas frequentes

### Um GLB é mais leve do que um glTF?

Não por si só: no nosso teste, a mesma jarra tinha 1 732 772 bytes como GLB e 1 733 270 bytes como glTF separado, 498 bytes de diferença. A exceção é o glTF incorporado, porque o texto base64 torna a parte binária um terço maior. Para tornar um ficheiro mais leve, comprime antes a geometria ou as texturas.

### Um GLB pode depender de ficheiros externos?

Pode, porque a especificação permite que um GLB aponte para imagens ou buffers externos por URI, embora quase todos os exportadores incluam tudo lá dentro. Copia o GLB sozinho para uma pasta vazia e abre-o sem ligação à internet. Se desaparecer uma textura, o ficheiro dependia de algo que ficou para trás, e convém exportá-lo de novo com tudo incluído.

### Que pacote devo carregar numa loja online?

Carrega um GLB, porque as plataformas de loja e os visualizadores de RA esperam um ficheiro por modelo, e o GLB leva consigo a geometria e as texturas. Ficheiros glTF soltos dependem de caminhos que um formulário de carregamento não conserva. Para a RA no iPhone, junta um USDZ criado a partir do mesmo GLB.

### Porque é que o mesmo modelo aparece diferente em dois visualizadores?

Os visualizadores podem diferir na iluminação, no mapeamento de tons ou no suporte de materiais e extensões. Compara os dois pacotes no mesmo visualizador, com as mesmas definições, para isolar a causa. Se a textura só faltar depois de moveres a exportação, verifica o URI dela e o caminho da imagem entregue.
