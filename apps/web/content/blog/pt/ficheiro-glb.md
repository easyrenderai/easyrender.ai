---

group: glb-file
topic: formats
title: "Ficheiro GLB: o que é, como o abres e usas"
description: "Um ficheiro GLB guarda um modelo 3D em glTF 2.0 binário: vê o conteúdo, abre-o, verifica materiais e reduz o tamanho para web e Android."
date: 2026-11-15
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: ficheiro glb
cta: Com uma fotografia nítida de um candeeiro ou de uma cadeira, podes verificar todos os ângulos antes de criar o GLB.
---

Um ficheiro GLB é um modelo 3D guardado na versão binária do glTF 2.0, um formato aberto do Khronos Group. Reúne forma, materiais, texturas e eventuais animações num só ficheiro, sem precisares de carregar ficheiros separados. É o formato habitual para modelos em páginas de produto e para realidade aumentada (RA) no Android.

![Ilustração de um bule com vidrado celadon, metade vidrado e metade em argila cinzenta com malha branca e painéis UV a separar-se do corpo, sobre fundo escuro](/blog/illustrations/glb-file/hero.webp "Ilustração, não um resultado do Easy Render: um bule metade vidrado e metade em malha, com os painéis UV abertos.")

## O que contém um ficheiro GLB?

Um modelo glTF pode ser composto por um ficheiro de texto .gltf, imagens de textura separadas e um ficheiro .bin com a geometria. O GLB reúne tudo num ficheiro binário, mais fácil de carregar, enviar e alojar; a [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define as duas formas.

O cabeçalho de 12 bytes contém a palavra glTF, a versão 2 e o comprimento total. Seguem-se um bloco JSON que descreve a cena e um bloco binário com geometria e imagens.

Verificamos estes três campos em cada modelo entregue. Antes de disponibilizar os ficheiros para descarregar, rejeitamos os que não começam por glTF, não são da versão 2, têm um comprimento declarado diferente do efetivo ou menos de 20.000 bytes.

![GLB do vaso de barro dividido pelos bytes: JSON de 1,4 KB, índices de 85 KB, posições e coordenadas de textura de 164 KB e WebP de 50 KB, com glTF separado por baixo](diagram:glb-anatomy "Conteúdo lido do GLB do vaso mostrado abaixo: 301 KB no total. Com uma textura WebP de 1024 píxeis, a geometria ocupa a maioria dos bytes.")

As contas são verificáveis: o vaso tem 14.590 triângulos, cada um com três índices de 2 bytes, num total de 87.540 bytes. Os 8.406 vértices guardam posição e coordenadas de textura em 20 bytes cada, somando 168.120 bytes.

## Quanto espaço ocupam os GLB e o que ocupa mais?

Lemos da mesma forma cinco modelos da nossa galeria. Cada um é uma só malha com um só material e uma textura de cor WebP de 1024 píxeis, preparada para a web. A poltrona giratória, o vaso de grés e as duas mesas têm ainda mapas de rugosidade e de metalicidade de 512 píxeis, que descrevem os seus diferentes acabamentos.

| Modelo                 | Tamanho (bytes) | Triângulos | Textura (bytes) | Espaço ocupado pela geometria |
| ---------------------- | --------------- | ---------- | --------------- | ----------------------------- |
| Vaso de barro          | 308.468         | 14.590     | 51.354          | 83%                           |
| Vaso de grés           | 400.792         | 16.708     | 116.214         | 71%                           |
| Mesa de centro redonda | 326.872         | 16.228     | 38.038          | 88%                           |
| Poltrona giratória     | 680.936         | 24.268     | 218.394         | 68%                           |
| Mesa de cabeceira      | 1.302.804       | 69.910     | 55.770          | 96%                           |

É comum dizer que as texturas são a parte pesada de um GLB, e isso é verdade num ficheiro com PNG de 4096 píxeis. Com uma textura WebP de 1024 píxeis, como aqui, a geometria sem compressão ocupa 68% a 96% de cada ficheiro, e é o número de triângulos que decide o tamanho.

## O que descrevem os materiais de um GLB?

Os materiais seguem o modelo PBR metallic-roughness, baseado no comportamento físico da luz. Descrevem a cor base, o grau de metalicidade e a rugosidade da superfície, para que o aspeto seja semelhante nos visualizadores que respeitam a norma.

![Textura do vaso extraída do GLB, com a superfície dividida em partes planas, anéis de barro claro, bordo e base](/blog/figures/glb-file/clay-vase-texture.webp "Textura de cor base extraída sem alterações do GLB, 1024 por 1024 píxeis. As coordenadas de textura indicam onde aplicar cada parte no vaso.")

Quando falta um valor, aplica-se o valor predefinido na especificação. Metallic sem valor equivale a 1, totalmente metálico: um material só com cor base é apresentado como metal rugoso, o que pode escurecer ou alterar a cor do barro, da madeira e do tecido.

No Blender, define Metallic como 0 e volta a exportar. Faz esta verificação em qualquer GLB para uma página de produto, independentemente de quem o criou.

## Porque pode um GLB parecer facetado?

As normais dos vértices indicam as direções usadas para iluminar suavemente uma superfície curva. São opcionais em glTF: o ficheiro pode guardar apenas posições e coordenadas de textura.

Nesse caso, a especificação exige que o visualizador calcule normais planas. Numa malha densa as facetas são pequenas, mas uma luz lateral baixa pode torná-las visíveis.

As normais ocupam 12 bytes por vértice, três números de 4 bytes: cerca de 96.000 bytes para 8.000 vértices. Usa Shade Smooth e exporta com Normals ativo no Blender; `gltf-transform inspect` mostra se existe o atributo NORMAL.

## Como abres um ficheiro GLB?

Precisas de um visualizador; não é necessário converter o ficheiro:

- No navegador, arrasta para o [Babylon.js Sandbox](https://sandbox.babylonjs.com/) ou o [editor model-viewer](https://modelviewer.dev/editor/).
- No Blender, escolhe [File, Import, glTF 2.0](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html) (.glb/.gltf).
- Em código, three.js e Babylon.js carregam GLB diretamente; Unity usa o [pacote glTFast](https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.0/manual/index.html).
- No Android, o [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) abre em 3D ou RA um GLB a partir de uma ligação numa página web.

O AR Quick Look do iPhone e iPad usa USDZ e não abre GLB. Para oferecer RA nos dois sistemas, guarda ambos os ficheiros.

![Vaso de barro envelhecido como ficheiro GLB aberto no model-viewer da Google, pronto a rodar](/showcase/clay-vase.glb "GLB real do Easy Render no model-viewer: vaso de barro envelhecido, 301 KB, uma malha de 14.590 triângulos e uma textura WebP de 1024 píxeis, preparado com glTF Transform.")

Roda-o devagar. Observa a parte inferior, as costas e detalhes como puxadores e costuras.

Para inspecionar sem visualizador, executa `gltf-transform inspect` do [glTF Transform](https://gltf-transform.dev/cli). Lista malhas, texturas e extensões, com vértices e tamanhos, permitindo comparar o ficheiro com a tabela.

## Para que serve um ficheiro GLB?

A Shopify aceita GLB como conteúdo de produto. Num site teu, o componente de código aberto [model-viewer](https://modelviewer.dev/), da Google, mostra-o com pouco código e inclui rotação e zoom. O código para copiar e uma página de teste estão em [como pôr um GLB no teu site](/pt/guias/incorporar-modelo-3d-no-site).

GLB também é usado em 3D na web, jogos e aplicações de RA: é compacto, aberto e lido por muitos programas. O Blender e a maioria das ferramentas de digitalização e IA exportam-no.

Para RA no Android, Scene Viewer recomenda no máximo 10 MB, 100.000 triângulos e texturas de 2048 píxeis. Todos os ficheiros da tabela respeitam esses valores.

## Como reduzes o tamanho de um GLB?

Testámos os comandos numa cópia da mesa de cabeceira, o modelo com mais triângulos, usando glTF Transform 4.5. O número de triângulos só muda com a simplificação.

| Versão da mesa de cabeceira                                 | Tamanho (bytes) | Triângulos |
| ----------------------------------------------------------- | --------------- | ---------- |
| Como aparece no site                                        | 1.302.804       | 69.910     |
| Geometria comprimida com Meshopt (`gltf-transform meshopt`) | 437.812         | 69.910     |
| Geometria comprimida com Draco (`gltf-transform draco`)     | 251.108         | 69.910     |
| Simplificada (`gltf-transform simplify --ratio 0.5`)        | 1.067.956       | 55.600     |

O Draco produziu o ficheiro mais pequeno, com uma redução de 81%. O Meshopt reduziu o tamanho em 66% e, no vaso de barro, passou de 308.468 para 135.760 bytes; simplificar sem comprimir poupou menos: parou nos 55.600 triângulos, longe de metade, porque não altera a forma além da sua margem de erro predefinida, e a geometria restante continuou sem compressão.

O visualizador tem de suportar a compressão. model-viewer e three.js descodificam ambas, mas a documentação do Scene Viewer não lista essas extensões: verifica o ficheiro em todos os destinos antes de publicar.

Escolhe consoante o destino:

- Site teu com model-viewer: Meshopt ou Draco e WebP, verificando se os contornos ficam arredondados.
- RA Android por Scene Viewer: GLB simples com PNG ou JPEG até 2048 píxeis, simplificado apenas acima de 100.000 triângulos.
- Shopify: carrega sem compressão, pois a plataforma otimiza ficheiros acima de 15 MB.

## Como obténs um GLB no Blender, por digitalização ou foto?

No Blender, escolhe File, Export, glTF 2.0 e glTF Binary (.glb), mantendo as texturas dentro do ficheiro. Ativa Normals e UVs em Mesh e escolhe JPEG, a menos que precises de transparência; as aplicações de digitalização e ferramentas de IA costumam permitir descarregar GLB.

O guia de [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara os métodos. Para um catálogo, consulta [modelos 3D para ecommerce](/pt/guias/modelos-3d-para-ecommerce).

O Easy Render fornece GLB e USDZ, além de OBJ, FBX e BLEND, para cada modelo concluído a partir de uma foto, seguindo o guia para [criar um modelo 3D a partir de fotografias](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias). O custo de cada modelo está na [página de preços do Easy Render](/pt/precos).

## GLB para USDZ: precisas dos dois?

Para RA no iPhone e iPad, sim. O Reality Converter da Apple, gratuito no Mac, converte GLB em USDZ, e versões recentes do Blender exportam USDZ diretamente; o [guia do ficheiro USDZ](/pt/guias/ficheiro-usdz) explica também porque pode ficar maior do que o GLB original.

| Ficheiro | Conteúdo                                     | Onde abre                                  | Utilização                                   |
| -------- | -------------------------------------------- | ------------------------------------------ | -------------------------------------------- |
| GLB      | Binário com geometria, materiais e texturas  | Navegadores, Blender, Scene Viewer Android | Páginas de produto, 3D na web, RA no Android |
| glTF     | JSON .gltf, .bin e imagens separadas         | Mesmos visualizadores, mantendo tudo junto | Edição e inspeção do JSON legível            |
| USDZ     | Zip sem compressão com camadas USD e imagens | Quick Look no iPhone, iPad e Mac           | RA em dispositivos Apple                     |

## O que pode correr mal com um GLB e como corriges?

Os problemas mais comuns têm poucas causas. Parte do que vês para encontrar a definição a alterar.

| Sintoma                                      | Causa                                            | Correção                                         |
| -------------------------------------------- | ------------------------------------------------ | ------------------------------------------------ |
| Modelo cinzento                              | .gltf sem texturas ou exportação sem imagens     | Exporta novamente como .glb binário com texturas |
| Dezenas de megabytes                         | Texturas de 4096 píxeis ou muitas texturas       | Reduz para 2048 ou 1024 e comprime a geometria   |
| Curvas facetadas                             | Sem normais, calculadas planas pelo visualizador | Shade Smooth no Blender e exportação com normais |
| Barro ou tecido escuro ou com a cor alterada | Metallic omisso, logo totalmente metálico        | Define Metallic como 0 e volta a exportar        |
| Manchas negras ou interior visível           | Faces viradas ao contrário                       | Recalcula as normais para fora no Blender        |
| Só abre num visualizador                     | Extensão não suportada, como Draco ou WebP       | Exporta uma versão simples para o outro          |
| Carregamento rejeitado como inválido         | Descarga interrompida e comprimento incorreto    | Descarrega novamente e compara o tamanho         |

## O que não te diz um GLB?

glTF usa metros, mas as dimensões dependem de quem construiu o modelo.

O formato também não garante qualidade. Um ficheiro pode passar no [glTF Validator](https://github.khronos.org/glTF-Validator/) e conter uma perna deformada ou textura desfocada: só a observação num visualizador revela isso.

## FAQ

### GLB e glTF são a mesma coisa?

São duas formas de guardar o mesmo formato. glTF pode ser texto .gltf acompanhado por geometria e texturas separadas; GLB é a versão binária que reúne tudo num ficheiro, segundo a norma glTF 2.0 do Khronos Group, e a maioria das ferramentas lê as duas versões.

### Podes abrir um GLB no iPhone?

Não diretamente no AR Quick Look, que usa USDZ. Podes vê-lo no navegador do iPhone com um visualizador web como Babylon.js Sandbox; para RA nos dispositivos Apple, converte para USDZ com Reality Converter num Mac ou pede ambos os ficheiros à ferramenta com que criaste o modelo.

### Como convertes um GLB para outro formato?

Abre-o no Blender, que importa GLB e exporta FBX, OBJ, USD e USDZ, entre outros. Cada conversão pode perder informação: OBJ não descreve materiais metallic-roughness, pelo que um puxador de latão pode perder o aspeto metálico; verifica o resultado num visualizador antes de o mostrares aos clientes.

### Porque é o teu GLB tão grande?

Normalmente por texturas grandes ou geometria sem compressão. Nos nossos testes, Draco reduziu um modelo de 69.910 triângulos de 1.302.804 para 251.108 bytes: reduz texturas para 2048 ou 1024 píxeis, comprime a geometria com glTF Transform e verifica se as superfícies mantêm o aspeto pretendido.

### Porque aparece o GLB cinzento ou sem textura?

Muitas vezes as texturas nunca foram exportadas: um .gltf guardado sem as imagens ou uma exportação só de geometria produz uma forma cinzenta. Exporta novamente como .glb binário com texturas incluídas; se parece correto no Babylon.js Sandbox mas não numa aplicação, o problema está nessa aplicação.
