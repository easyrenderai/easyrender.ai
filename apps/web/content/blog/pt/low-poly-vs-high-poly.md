---

group: "low-poly-vs-high-poly"
topic: formats
title: "Low poly ou high poly num visualizador 3D de produto"
description: "Low poly ou high poly para um modelo de produto? Mantém a geometria onde forma o contorno, passa o resto para texturas e testa as duas no teu visualizador."
date: 2026-12-16
updated: 2026-12-16
author: Jorge Rodríguez
authorType: person
keyword: "low poly vs high poly"
cta: "Parte de uma fotografia do produto, vê a pré-visualização grátis dos ângulos e testa depois o GLB final ao tamanho da galeria e com o zoom no máximo."
---

Num visualizador 3D de produto, usa uma malha low poly com geometria onde o contorno muda: pernas, pegas, rebordos e aberturas. Passa o relevo pouco fundo para um mapa de normais e deixa o veio na textura de cor. Depois compara as versões na galeria e com o zoom máximo, no telemóvel mais lento que suportas.

![Ilustração de um recipiente com tampa de doze lados, a metade esquerda em terracota quente e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/low-poly-vs-high-poly/hero.webp "Ilustração, não um resultado do Easy Render: um recipiente facetado desenhado metade com o material acabado e metade como os poucos polígonos grandes que o formam.")

## Qual é a diferença entre low poly e high poly?

Um modelo 3D é uma superfície feita de polígonos planos, e um visualizador de produto desenha cada um deles em cada fotograma. High poly quer dizer muitas faces pequenas, como as que produz uma escultura digital, uma digitalização ou uma exportação de CAD. Low poly quer dizer menos faces e maiores, escolhidas para a forma continuar a ler-se.

As duas palavras são relativas. Uma cadeira de 20 000 triângulos é low poly ao lado de uma digitalização de dois milhões e high poly ao lado de um objeto de um jogo. O que conta é se a contagem serve o ecrã, o aparelho e a distância a que o cliente vai olhar.

Na prática, um produto tem muitas vezes as duas versões. A high poly é a fonte que guardas, e a low poly é o ficheiro de entrega que publicas. O pormenor passa de uma para a outra através das texturas, e é por isso que a escolha é menos drástica do que parece.

## Quantos triângulos aguenta um visualizador de produto?

Nenhuma norma fixa um número, mas as plataformas que abrem modelos de produto publicam orientações. Estes são os valores que encontrámos na documentação de cada uma, conferidos a 2 de dezembro de 2026.

| Destino                  | Orientação para a geometria                              | Texturas e ficheiro                       |
| ------------------------ | -------------------------------------------------------- | ----------------------------------------- |
| Google Scene Viewer      | 100 000 triângulos recomendados, 30 000 a 50 000 o ideal | 2048 × 2048 no máximo, 10 MB recomendados |
| Apple AR Quick Look      | 100K polígonos recomendados                              | Um conjunto de texturas de 2048 × 2048    |
| Multimédia 3D da Shopify | Sem número de triângulos publicado                       | GLB de cerca de 4 MB, 15 MB no máximo     |

Os [requisitos de ficheiro do Scene Viewer](https://developers.google.com/ar/develop/scene-viewer) da Google indicam o intervalo de triângulos e os 10 MB, e o validador trata como erro os ficheiros acima de 15 MB.

Um engenheiro da Apple confirmou nos [fóruns de programadores da Apple](https://developer.apple.com/forums/thread/693867) que a orientação dos 100K polígonos continua a valer para o AR Quick Look, pensada para os iPhones mais antigos carregarem bem o modelo.

O [briefing de modelos 3D da Shopify](https://help.shopify.com/en/manual/products/product-media/expert-3d-model) fixa o tamanho do ficheiro, mas não o número de polígonos. Como a geometria e as texturas partilham esse orçamento, os triângulos que podes usar lá dependem do peso das tuas imagens.

Os nossos dois modelos públicos da montra ficam bem dentro das orientações da Google e da Apple. A mesa de centro tem 16 228 triângulos e a mesa de cabeceira 69 910, cada uma com um material. São objetos diferentes, por isso nenhum dos números é um objetivo para o teu.

## Que pormenor deve ficar como geometria?

Faz primeiro uma pergunta: este pormenor muda o contorno a partir de algum ângulo a que o cliente chegue? Se mudar, tem de ficar na malha. Uma textura pode imitar uma superfície, mas não consegue mexer numa aresta contra o fundo.

![Diagrama de decisão: um pormenor que muda o contorno fica como geometria; o relevo que apanha luz vai para um mapa de normais; o padrão plano fica na textura de cor](diagram:geometry-or-texture "Onde deve ficar cada pormenor. Primeiro o contorno, depois a luz, depois a cor.")

O relevo que não toca no contorno, como uma costura, um sulco entalhado ou um pesponto, pertence a um mapa de normais. A [especificação glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define esse mapa como uma textura de normais em espaço tangente, por isso o visualizador curva a luz sobre uma face plana sem juntar um único triângulo.

O padrão puro, como o veio do carvalho, um tecido estampado ou os veios do mármore, não precisa de nenhum dos dois. Vive na textura de cor base, e a nitidez depende dos píxeis da textura, não da malha.

As peças redondas são onde o low poly se nota primeiro. Um rebordo desenha-se com segmentos retos, e o número de que precisa depende do tamanho a que aparece no ecrã.

![Três contornos do mesmo rebordo redondo desenhados com 8, 16 e 48 segmentos retos](diagram:silhouette-segments "O mesmo rebordo com 8, 16 e 48 segmentos. Com 8 veem-se cantos; a partir de 16, o contorno só muda quando o visualizador aproxima o zoom.")

Gasta segmentos no que o cliente vê de perfil: o rebordo de uma taça, a curva de um braço de sofá, um tampo de mesa redondo. Uma parte de baixo plana ou o interior de uma gaveta que nunca abre podem perder a maior parte das faces.

## Como reduzes um modelo high poly, passo a passo?

No Blender, a redução faz-se com o modificador Decimate, e o [manual do Blender sobre o Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) descreve os três modos. O modificador mostra o número de faces que ficam, que é o valor a registar para cada versão. Os nomes dos passos são os da interface do Blender em inglês.

1. **Grava uma cópia.** Mantém o ficheiro high poly intacto. Cada redução faz-se num duplicado.
2. **Começa pelo Collapse.** Junta o Decimate, escolhe Collapse e começa com um Ratio de 0,5, que mantém metade das faces. Liga Symmetry nos produtos simétricos num eixo, para os dois lados perderem pormenor por igual.
3. **Protege o contorno.** Põe as arestas das pegas, dos rebordos e das pontas das pernas num vertex group, seleciona-o no modificador e baixa o Factor. Essas partes guardam assim mais triângulos.
4. **Usa o Planar nos painéis planos.** O lado de um móvel ou um tampo reduzem melhor com o modo Planar. Sobe o Angle Limit devagar e põe Delimit em Seam e UVs, para as costuras das texturas sobreviverem.
5. **Inspeciona e aplica.** Roda o resultado em Material Preview ao lado do original, aplica o modificador e exporta o GLB low poly.

O Un-Subdivide, o terceiro modo, só serve malhas construídas numa grelha regular, como um modelo subdividido e nunca editado. O manual avisa que as edições feitas depois de subdividir dão resultados inesperados.

Sem o Blender, a [função simplify do glTF Transform](https://gltf-transform.dev/modules/functions/functions/simplify) faz o mesmo a um GLB na linha de comandos. Procura atingir uma proporção alvo e interrompe-se mais cedo se ultrapassar um limiar de erro, e a documentação recomenda um passo de weld antes.

## Como passas o pormenor da versão high poly para texturas?

O bake copia o que a superfície high poly faz com a luz para uma imagem que a malha low poly pode vestir. No Blender é o painel de bake do Cycles, documentado no [manual do Blender sobre render baking](https://docs.blender.org/manual/en/latest/render/cycles/baking.html).

1. **Desdobra a malha low poly.** O bake precisa de um mapa UV e de um nó Image Texture com uma imagem vazia como destino.
2. **Seleciona os dois objetos.** Seleciona o modelo high poly e depois o low poly, por último, para ficar ativo.
3. **Faz o bake da passagem de normais.** Põe Bake Type em Normal, Normal Space em Tangent e liga Selected to Active.
4. **Corrige as arestas com uma cage.** Se a superfície high poly atravessar a low poly, liga Cage e sobe o Cage Extrusion até desaparecerem os defeitos nas arestas.

O espaço tangente é o padrão do Blender e o que o glTF espera, por isso a imagem do bake pode ir direta para o material exportado. Liga-a através de um nó Normal Map e põe a imagem em Non-Color, como em [como exportar um GLB do Blender](/pt/guias/exportar-glb-blender).

## O que mudou ao cortar para metade os triângulos de uma mesa?

Importámos a mesa de jantar do Easy Render no Blender 5.2.3 e exportámo-la duas vezes com as mesmas definições. A segunda cópia levou Decimate Collapse com um Ratio de 0,5: de 11 890 para 5944 triângulos. O ficheiro só passou de 4 935 920 para 4 332 500 bytes, porque uma textura de 3,7 MB ocupa quase tudo.

![Vista lateral da exportação da mesa de jantar com 11 890 triângulos: tampo e travessa em madeira escura sobre quatro pernas quadradas](/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp "Render no Blender 5.2.3 da exportação de referência, 11 890 triângulos, vista lateral.")
![A mesma vista lateral depois de reduzir para 5944 triângulos, com o mesmo contorno](/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp "A exportação reduzida, 5944 triângulos, com a mesma câmara e a mesma luz.")

De lado, os dois renders mal se distinguem. A aresta do tampo, a travessa, as pernas quadradas e o veio da madeira mantêm-se, porque o veio vive na textura e as faces planas e retas guardam a forma com muito poucos triângulos.

Para repetir renders de comparação como estes, com a mesma câmara e a mesma luz, [o Blender MCP com o Claude](/pt/guias/blender-mcp-claude) monta a cena numa cópia sem tocar no modelo.

Esse resultado pertence a esta forma. Uma cadeira com fusos torneados finos tem menos margem, porque cada fuso precisa do seu anel de segmentos para continuar redondo, e o mesmo Ratio achataria os fusos muito antes de tocar no assento.

Nesta mesa, cortar os triângulos para metade quase não mudou a transferência, porque a textura é a maior parte do ficheiro. O que fazer com a textura está em [como comprimir um GLB](/pt/guias/comprimir-glb).

## Como decides entre as duas versões?

Define os objetivos antes de comparar e mede cada um da mesma forma nos dois ficheiros. Três objetivos cobrem a maioria das fichas de produto: o contorno aguenta, o modelo abre depressa e roda sem soluços.

| Objetivo               | Como medir                                                                     | Fica com o ficheiro mais leve quando          |
| ---------------------- | ------------------------------------------------------------------------------ | --------------------------------------------- |
| O contorno aguenta     | Mesma câmara, ao tamanho da galeria e com o zoom máximo, de frente e de perfil | Não se vê nenhuma faceta nem folga fechada    |
| Abre depressa          | Tempo até o modelo poder rodar, no telemóvel mais lento que suportas           | É claramente mais rápido, não só mais pequeno |
| Roda sem soluços       | Roda durante dez segundos e procura fotogramas perdidos                        | Os dois rodam bem, ou só ele roda             |
| A superfície lê-se bem | Compara o veio, as costuras e as etiquetas com o zoom máximo                   | Os mapas de normais e de cor levam o pormenor |

Abre os dois ficheiros num visualizador de glTF que mostre os triângulos, os materiais, as texturas e o tamanho do ficheiro, para registares os números e o aspeto no mesmo sítio. Depois repete o teste do contorno no visualizador que a tua loja usa de facto, com a iluminação dele.

Se publicas o modelo numa plataforma alojada e não na loja, faz o teste lá também. [As alternativas ao Sketchfab](/pt/guias/alternativas-ao-sketchfab) comparam essas plataformas com o mesmo ficheiro.

Quando nenhum ficheiro ganha claramente, fica com o mais pesado e reduz só as partes escondidas. Um pouco mais de geometria custa pouco num telemóvel recente; um rebordo com facetas visíveis custa confiança em cada visita.

## O que corre mal ao reduzir uma malha, e como se corrige?

| Sintoma                                       | Causa provável                                              | Solução                                                             |
| --------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------- |
| Um rebordo redondo mostra cantos              | Poucos segmentos numa curva vista de perfil                 | Sobe o Ratio, ou protege o rebordo com um vertex group              |
| As faces parecem planas e em blocos sob a luz | Normais em falta ou planas depois da redução                | Shade Smooth, exporta as normais e confere no visualizador          |
| A abertura de uma pega ou uma folga fecha-se  | O Collapse juntou as arestas à volta do buraco              | Baixa a força aí com um vertex group, ou reduz por partes           |
| As costuras das texturas partem ou esticam    | O modo Planar dissolveu as costuras UV                      | Põe Delimit em Seam e UVs e reduz de novo                           |
| O relevo do bake parece invertido             | Mapa de normais feito para a outra convenção do canal verde | Inverte o canal verde da imagem de normais                          |
| O ficheiro continua pesado depois da redução  | São as texturas, não os triângulos, que pesam mais          | Redimensiona ou converte as texturas antes de cortar mais geometria |

A linha das normais conta mais do que parece. A especificação glTF diz que, quando um ficheiro não traz normais, os visualizadores têm de calcular normais planas, por isso um ficheiro exportado sem elas parece facetado com qualquer número de triângulos.

Para a linha das texturas, [o que é um ficheiro GLB](/pt/guias/ficheiro-glb) mostra como os bytes de um ficheiro real se dividem entre imagens e geometria.

## Onde entra um modelo criado a partir de uma fotografia?

Se ainda não tens modelo, a fonte pode ser uma fotografia do produto em vez de uma escultura digital. O Easy Render cria um GLB e um USDZ a partir dessa fotografia, com OBJ, FBX e BLEND como exportações extra, e vês primeiro uma pré-visualização grátis dos ângulos do produto, de todos os lados, antes de gastares {{renderCredits}} créditos no ficheiro 3D.

A pré-visualização precisa de uma conta gratuita, sem cartão. Com o GLB criado, valem as mesmas verificações: abre-o num visualizador, olha para o contorno dos ângulos que os clientes usam e testa-o num telemóvel, também em RA, que está incluída.

[Como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara todos os caminhos, e [como escolher um gerador de modelos 3D com IA](/pt/guias/melhores-geradores-3d-com-ia) mostra como testar várias ferramentas. Os [preços do Easy Render](/pt/precos) mostram os pacotes de créditos.

## Perguntas frequentes

### Existe um limite padrão de polígonos para um modelo de produto low poly?

Não existe uma norma única. O Scene Viewer da Google recomenda no máximo 100 000 triângulos, com 30 000 a 50 000 como intervalo ideal, e a orientação da Apple para o AR Quick Look também ronda os 100K polígonos. Usa o limite mais baixo entre os teus destinos e confirma com um teste no telemóvel mais lento que suportas.

### O que devo simplificar primeiro num modelo high poly?

Começa pelas faces que ninguém vê de perfil: a parte de baixo, as costas de um móvel encostado à parede, os painéis planos e os interiores escondidos. Usa o Decimate Planar nas zonas planas e o Collapse no resto, protegendo rebordos, pegas e pontas das pernas com um vertex group. Confere o contorno depois de cada passo.

### Um mapa de normais substitui a geometria na silhueta?

Não, um mapa de normais só muda a forma como a luz cai numa superfície, para uma costura ou um sulco se lerem como relevo. A aresta do modelo contra o fundo fica exatamente como a malha a desenha. Tudo o que muda o contorno a partir de algum ângulo, como uma pega ou um rebordo, tem de ficar geometria.

### Um modelo low poly fica pior em RA?

Não, se o contorno aguentar às distâncias que os clientes usam. Em RA as pessoas aproximam-se do produto, por isso testa a vista mais próxima e não só a miniatura da galeria. Mantém as texturas com pormenor até 2048 píxeis, o tamanho que a Apple e a Google recomendam, e guarda a geometria extra nas partes viradas para o cliente.
