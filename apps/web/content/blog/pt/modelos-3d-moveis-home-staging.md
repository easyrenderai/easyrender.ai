---

group: "3d-furniture-models-home-staging"
topic: making
title: "Modelos 3D de móveis para home staging: como colocá-los"
description: "Coloca modelos 3D de móveis numa cena de home staging: orienta e dimensiona cada peça, assenta-a no chão, acerta a luz e revê-a a partir da câmara final."
date: 2026-12-08
updated: 2026-12-08
author: Jorge Rodríguez
authorType: person
keyword: "modelos 3d de móveis para home staging"
cta: "Vais decorar com o sofá do teu cliente ou com um candeeiro de um fornecedor? Carrega a fotografia e vê a pré-visualização grátis dos ângulos antes de criares o modelo."
---

Para usar modelos 3D de móveis em home staging, abre cada peça no teu programa de cenas e vê para onde aponta. Põe a origem no chão, dimensiona-a pelas medidas da ficha técnica e coloca-a no plano do chão. Acerta a luz da divisão e revê a peça na câmara final e num segundo ângulo.

![Ilustração de uma consola estreita, a metade esquerda com tampo bege e pernas escuras e a direita em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/3d-furniture-models-home-staging/hero.webp "Ilustração, não um resultado do Easy Render: uma consola desenhada metade acabada e metade como malha nua, o objeto que se coloca numa cena de uma divisão.")

## Porque é que se decora uma divisão com modelos 3D de móveis?

O home staging ajuda o comprador a ler uma divisão. No [Profile of Home Staging de 2025](https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market) da National Association of Realtors, 83% dos agentes de compradores disseram que o staging tornou mais fácil imaginar o imóvel como a futura casa. O inquérito reuniu 1266 respostas válidas de mediadores norte-americanos em fevereiro de 2025.

O mesmo relatório ordena as divisões que esses agentes consideram mais importantes para decorar: a sala (37%), o quarto principal (34%) e a cozinha (23%). Se montas cenas com modelos 3D, são essas as divisões para as quais vale a pena criar primeiro uma biblioteca de móveis.

Os modelos fazem sentido quando decoras a mesma divisão em vários estilos, quando o imóvel ainda está vazio ou em obras, ou quando um cliente quer ver as suas próprias peças numa casa nova. Com uma biblioteca de modelos bem preparados, a segunda e a terceira versão de uma divisão passam a ser uma troca de peças, não uma reconstrução.

## Que ficheiro abre o teu programa de staging?

As cenas de home staging montam-se muitas vezes no Blender ou no SketchUp. Os móveis chegam normalmente em GLB, a forma binária do glTF, que leva a malha, os materiais e as texturas num só ficheiro.

| Programa                        | Ficheiro a importar                    | Onde                                             |
| ------------------------------- | -------------------------------------- | ------------------------------------------------ |
| Blender                         | GLB                                    | File → Import → glTF 2.0                         |
| SketchUp Pro ou Studio, desktop | GLB                                    | File → Import, com o tipo de ficheiro GLB        |
| SketchUp for Web, subscrição    | DAE (COLLADA), comprimido com texturas | O painel de importação; o glTF não está na lista |
| Uma ferramenta que pede OBJ     | OBJ com o MTL e as texturas            | Converte primeiro o GLB e importa os três juntos |

A ajuda do próprio SketchUp documenta a [importação de GLB no desktop](https://help.sketchup.com/en/sketchup/working-gltf-files) e a [lista de importação do SketchUp for Web](https://help.sketchup.com/en/sketchup-web/file-management).

Para uma ferramenta que só lê OBJ, um conversor de GLB para OBJ entrega o ficheiro de materiais e as texturas de cor ao lado da malha. O caminho completo no SketchUp está em [como importar móveis 3D para o SketchUp](/pt/guias/importar-moveis-3d-sketchup).

## Como preparas um modelo de móvel antes de o colocar?

Prepara cada peça uma vez, no seu próprio ficheiro, e grava o resultado como a versão que usas nas cenas. Os passos seguintes usam o Blender 5.2, com a interface em inglês, onde os testámos; as mesmas verificações valem em qualquer programa.

1. **Confere as unidades.** Em Scene Properties → Units, mantém o Unit System em Metric e a Unit Scale em 1. A [especificação glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) define todas as distâncias em metros, por isso uma escala de 1 mantém honestos os números que escreves. O [manual do Blender](https://docs.blender.org/manual/en/5.2/scene_layout/scene/properties.html) explica que a Unit Scale só muda a forma como os valores aparecem.
2. **Importa e confere a frente.** A especificação glTF diz que a frente de um objeto aponta para +Z, e o importador do Blender põe-no de pé com a altura no eixo Z. Carrega em 1 no teclado numérico para a vista Front: deves ver a frente do sofá, não o lado. Se não, roda-o em torno de Z e aplica a rotação com Ctrl+A.
3. **Põe a origem no chão.** Move a peça para o ponto mais baixo ficar em Z = 0, encaixa o cursor 3D na origem do mundo e usa Object → Set Origin → [Origin to 3D Cursor](https://docs.blender.org/manual/en/5.2/scene_layout/object/origin.html). A partir daí, uma posição de zero quer dizer "assente no chão".
4. **Dimensiona-a pela ficha técnica.** Abre o painel N, lê a largura em Item → Dimensions e aplica uma escala uniforme igual à largura medida a dividir por esse valor. A escala uniforme mantém as proporções do modelo; depois aplica-a com Ctrl+A.
5. **Dá-lhe um nome e marca-a como asset.** Muda o nome do objeto para o produto e o acabamento, clica com o botão direito e escolhe Mark as Asset. O [Asset Browser](https://docs.blender.org/manual/en/5.2/editors/asset_browser.html) deixa-te depois arrastá-la para qualquer ficheiro de divisão, como cópia anexada.

As medidas vêm da ficha do fabricante ou da tua fita métrica, nunca de um palpite no viewport. Quem escreve 210 cm para um sofá que mede 196 cm está a vender a divisão com um sofá que ela nunca vai ter.

## Como colocas a peça para parecer real?

Quase tudo o que faz um móvel parecer colado na cena acontece onde ele toca no chão. Uma peça que flutua uns centímetros projeta uma sombra que começa longe dos pés, e o olho lê essa folga antes de ler o tecido.

![Dois renders do Blender da mesma mesa de apoio redonda em madeira sobre um chão cinzento, sob uma luz de sol: à esquerda flutua ligeiramente e a sombra começa longe das pernas, à direita as pernas assentam no chão e encontram a sombra](/blog/figures/3d-furniture-models-home-staging/coffee-floor-contact.webp "Dois renders em Cycles do GLB da mesa de apoio do Easy Render no Blender 5.2.3, com a mesma câmara e a mesma luz. À esquerda, uma cópia subida 6 cm, com a sombra separada das pernas. À direita, o ponto mais baixo em zero e a sombra a encontrar as pernas onde tocam no chão.")

Fizemos essa comparação nós próprios: a mesma mesa de apoio do Easy Render, uma luz de sol, Cycles a 256 amostras, uma vez subida 6 cm e outra assente no chão. A diferença vê-se onde as pernas encontram o chão, e em mais lado nenhum.

![Seis passos de colocação por ordem: orientar, definir a origem, dimensionar pela ficha técnica, colocar na divisão, acertar a luz e rever a partir das câmaras, cada um com a verificação que o fecha](diagram:staging-placement-flow "Diagrama: a ordem pela qual colocamos um modelo de móvel numa cena. Cada passo acaba com uma verificação, para um erro ser apanhado onde começa.")

1. **Pousa-a no plano do chão.** Com a origem no chão, põe o Z da posição à altura do chão. Confirma numa vista lateral que nenhuma perna se afunda no chão.
2. **Afasta-a das paredes e das outras peças.** Passa para a vista Top e confere a folga entre a peça e o rodapé, o radiador e a peça seguinte. Um móvel real raramente fica encostado à parede.
3. **Acerta a luz.** Põe a luz principal onde está a janela ou o candeeiro e iguala a suavidade: um ângulo de sol pequeno dá sombras nítidas, uma janela de dia nublado dá sombras suaves.
4. **Compõe sobre uma fotografia quando a divisão é real.** No Cycles, um plano de chão definido como [shadow catcher](https://docs.blender.org/manual/en/5.2/render/cycles/object_settings/object_data.html) só recebe sombras, por isso a peça pode assentar numa fotografia da divisão vazia com a sua própria sombra.
5. **Revê a partir da câmara final e de mais uma.** Um sofá que parece certo do ângulo do anúncio ainda pode atravessar uma porta vista do corredor.

## O que corre mal no staging com móveis 3D?

| Sintoma                                       | Causa                                                  | Solução                                                              |
| --------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------- |
| A peça parece flutuar                         | Origem fora do chão, ou uma pequena subida esquecida   | Põe a origem na base, o Z à altura do chão e confere a vista lateral |
| O sofá parece grande demais para a divisão    | Escala a olho, ou só num eixo                          | Volta a escalar de forma uniforme até à largura da ficha e aplica    |
| Está virada para a parede                     | A frente não foi conferida depois de importar          | Roda em torno de Z na vista Front e aplica a rotação                 |
| As sombras apontam para o lado errado         | A luz principal não está onde fica a janela            | Move a luz principal para o lado da janela                           |
| A madeira parece plástico                     | Rugosidade e luz demasiado duras para o material       | Suaviza primeiro a luz; confere o material num estúdio neutro        |
| Uma perna desaparece num tapete               | A malha do tapete é mais grossa do que o plano do chão | Sobe a peça a espessura do tapete, só onde assenta nele              |
| O segundo render mostra um choque com a porta | Colocação conferida de uma só câmara                   | Confere cada peça na vista Top antes de renderizar                   |

Corrige os três primeiros no ficheiro do móvel, não na cena da divisão. Um asset corrigido fica corrigido em todas as divisões onde o puseres.

## Como medes se o staging funciona?

Define objetivos que possas conferir antes de o cliente ver alguma coisa. Cada peça deve assentar no chão na vista lateral, caber na divisão na vista Top e coincidir com a ficha técnica dentro da tua tolerância, por exemplo um centímetro em cada medida.

Do lado do negócio, conta as rondas de revisão por divisão e o tempo para entregar um segundo estilo da mesma divisão. Uma biblioteca de assets preparados deve reduzir as duas coisas, porque mudar de estilo passa a ser trocar peças já orientadas, dimensionadas e assentes no chão.

## Onde entra um modelo criado a partir de uma fotografia?

Quem faz home staging tem muitas vezes só uma fotografia: o sofá do próprio cliente, um aparador vintage, um candeeiro do catálogo de um fornecedor. O Easy Render transforma uma fotografia de produto num GLB e num USDZ, com OBJ, FBX e BLEND como exportações extra, e os ficheiros passam depois pelos mesmos passos de preparação de qualquer modelo da biblioteca.

Se juntares a largura, a profundidade ou a altura da peça no separador Tamanho antes de descarregar, o GLB chega já à escala dessas medidas. O passo 4, dimensionar pela ficha técnica, passa então a ser só uma verificação.

Vês a folha de ângulos de graça, com uma conta gratuita e sem cartão, e só gastas {{renderCredits}} créditos quando crias o modelo, como indicam os [preços do Easy Render](/pt/precos). Como deve ser a fotografia está em [como fazer o modelo 3D de um móvel a partir de uma fotografia](/pt/guias/modelo-3d-movel-a-partir-de-fotografia).

Os outros caminhos, da fotogrametria a um artista 3D, estão comparados em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d). Se editares a peça no Blender e precisares de a enviar como GLB, [como exportar um GLB do Blender com texturas](/pt/guias/exportar-glb-blender) cobre as definições de exportação.

Se a peça do cliente está à tua frente e tens um iPhone Pro, uma digitalização regista as costas reais em vez de as prever. Vê [quando vale a pena digitalizar com LiDAR e quando basta uma fotografia](/pt/guias/lidar-iphone-ou-fotografia).

Para pedir ao Claude a câmara, a luz e o render de uma peça, [o Blender MCP com o Claude](/pt/guias/blender-mcp-claude) trabalha numa cópia da cena e não mexe na malha do produto.

## Perguntas frequentes

### Posso usar modelos de móveis de uma biblioteca online no staging?

Sim, se a licença cobrir renders comerciais e o modelo tiver pormenor suficiente para a distância da tua câmara. Abre-o primeiro sozinho e confere a direção da frente, a origem e o tamanho contra a ficha do fabricante. Os modelos de biblioteca vêm de muitos autores, por isso conta com ter de preparar cada um antes de entrar na tua biblioteca.

### Preciso de medidas exatas para cada peça?

Para as peças que definem como se lê uma divisão, sim: sofás, camas, mesas de jantar e roupeiros. Tira-as da ficha técnica ou com uma fita métrica e escala o modelo de forma uniforme até à largura. Acessórios pequenos, como jarras ou almofadas, só precisam de parecer plausíveis ao lado das peças medidas à sua volta.

### Como mostro a um cliente dois estilos da mesma divisão?

Mantém a divisão, as câmaras e as luzes num só ficheiro, e os móveis de cada estilo na sua própria coleção. Troca de coleção e renderiza a partir das mesmas câmaras, para que a única coisa que muda entre as duas imagens sejam os móveis, e nada na luz nem no ângulo.

### Devo renderizar em Cycles ou em EEVEE para staging?

Usa o EEVEE enquanto colocas os móveis e acertas a câmara, porque atualiza depressa. Renderiza as imagens finais em Cycles quando as sombras de contacto e a luz refletida pelo chão contam, o que nos móveis costuma acontecer. Compara um fotograma nos dois antes de avançares com um conjunto inteiro de divisões.
