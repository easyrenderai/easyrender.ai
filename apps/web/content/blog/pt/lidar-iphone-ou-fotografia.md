---

group: "lidar-vs-photo"
topic: making
title: "LiDAR no iPhone: que modelos o têm e para que serve"
description: "Que iPhones e iPads têm LiDAR, para que serve o sensor, que aplicação abrir e quando digitalizar um objeto, tirar muitas fotografias ou usar só uma."
date: 2027-01-26
updated: 2027-01-26
author: Jorge Rodríguez
authorType: person
keyword: "lidar iphone"
cta: "Não tens LiDAR, ou a peça não está contigo? Carrega a fotografia que já tens e confere as nove vistas antes de criares o modelo."
---

Os iPhones com sensor LiDAR são os Pro e Pro Max, do iPhone 12 Pro ao iPhone 18 Pro Max. No iPad, só alguns modelos do iPad Pro o têm. Usa-o para digitalizar uma divisão ou uma peça grande e lisa que esteja à tua frente; se só tens uma imagem da peça, parte dessa fotografia.

![Ilustração de uma lanterna de jardim japonesa em pedra, metade em granito cinzento e metade em argila com malha branca](/blog/illustrations/lidar-vs-photo/hero.webp "Ilustração, não um resultado do Easy Render: uma lanterna de jardim em pedra, metade em granito e metade como malha 3D.")

## Que iPhones e iPads têm sensor LiDAR?

Consultámos as listas da Apple para o [iPhone](https://support.apple.com/pt-pt/guide/iphone/aside/iphc07537a89/ios) e para o [iPad](https://support.apple.com/pt-pt/guide/ipad/aside/ipad8a95fdc0/ipados) a 26 de dezembro de 2026. A palavra a procurar é Pro. Não basta o modelo ser novo ou caro: o iPhone Duo e o iPhone Air não têm o sensor.

| Aparelho                          | Com LiDAR                                                         | Sem LiDAR                                                   |
| --------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------- |
| iPhone 18 e Duo                   | 18 Pro, 18 Pro Max                                                | iPhone Duo                                                  |
| iPhone 17 e Air                   | 17 Pro, 17 Pro Max                                                | iPhone 17, 17e, iPhone Air                                  |
| iPhone 12 a 16                    | Pro e Pro Max de cada ano                                         | Todos os outros: o modelo base, mini, Plus, SE e 16e        |
| iPhone 11 ou anterior             | Nenhum                                                            | Todos, incluindo o 11 Pro e os SE mais antigos              |
| iPad Pro de 11 polegadas ou menos | 2.ª, 3.ª e 4.ª gerações, M4, M5                                   | 11 polegadas de 1.ª geração, 10,5 polegadas e 9,7 polegadas |
| iPad Pro maior                    | 12,9 polegadas a partir da 4.ª geração, 13 polegadas com M4 ou M5 | 12,9 polegadas, da 1.ª à 3.ª geração                        |
| Outros iPads                      | Nenhum                                                            | iPad Air, iPad mini, iPad                                   |

**Para saberes se o teu tem o sensor:**

1. Abre **Definições**, toca em **Geral** e depois em **Informações**, e lê o **Nome do modelo**. A Apple explica [onde está](https://support.apple.com/pt-pt/guide/iphone/iph3dd5fc7e/ios).
2. Se diz Pro, procura-o na tabela. Se só vês um número, toca nele e procura-o na [lista de modelos de iPhone](https://support.apple.com/pt-pt/108044) da Apple. Em cada modelo que tem o sensor, essa página diz «Existe um sensor LiDAR». Para um iPad, usa a [lista de modelos de iPad](https://support.apple.com/pt-pt/108043), que indica «Sensor LiDAR» em cada um dos que o têm.
3. Se o modelo é mais recente do que este guia, abre as especificações no site da Apple e lê a secção **Sensores**. A [página do iPhone 18 Pro](https://www.apple.com/pt/iphone-18-pro/specs/) diz aí «Sensor LiDAR». Se a página do teu não o disser, não tem LiDAR.

## Para que serve o sensor LiDAR do iPhone?

Serve para medir distâncias. A câmara usa-o [para focar mais depressa com pouca luz e nos retratos no modo Noite](https://www.apple.com/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/). As aplicações usam-no para medir, para fazer a planta de uma divisão e para ajudar a construir o modelo 3D de um objeto.

**O LiDAR não vê cor.** A Apple descreve a [profundidade da cena](https://developer.apple.com/documentation/arkit/arframe/scenedepth) como a distância entre a câmara e o que está à frente dela, a que junta a certeza que o telemóvel tem de cada medida.

O veio da madeira ou o tecido de um modelo digitalizado vêm da câmara, que tira fotografias normais enquanto te moves. O sensor emite a sua própria luz infravermelha, mas a câmara não, e por isso a Apple pede [boa iluminação](https://developer.apple.com/videos/play/wwdc2023/10191/) para as cores saírem certas.

## Scene depth, RoomPlan ou Object Capture: de qual precisas?

A Apple tem quatro funções a que se costuma chamar «LiDAR», e cada uma dá uma coisa diferente. Não as encontras como botões no telemóvel: funcionam dentro das aplicações, e saber o nome ajuda-te a escolher a aplicação certa.

| Função                                      | Por outras palavras                           | O que obténs                                                                                                                                                               | De que precisa                                                                                                                                        |
| ------------------------------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Scene depth (profundidade da cena)          | A que distância está cada coisa que vejo?     | Distâncias, não um modelo                                                                                                                                                  | LiDAR                                                                                                                                                 |
| Scene reconstruction (reconstrução da cena) | Que forma tem o espaço à minha volta?         | [Uma malha 3D do que te rodeia](https://developer.apple.com/documentation/arkit/visualizing-and-interacting-with-a-reconstructed-scene), usada em realidade aumentada (RA) | LiDAR                                                                                                                                                 |
| RoomPlan                                    | Onde estão as paredes, as portas e os móveis? | [Uma planta 3D da divisão](https://developer.apple.com/documentation/roomplan), com os móveis como simples caixas                                                          | LiDAR                                                                                                                                                 |
| Object Capture (captura de objetos)         | Que aspeto tem este objeto?                   | Um modelo com cor e textura                                                                                                                                                | No telemóvel ou no tablet, [um iPhone Pro do 12 em diante, ou um iPad Pro de 2021 em diante](https://developer.apple.com/videos/play/wwdc2023/10191/) |

**Para uma divisão, procura RoomPlan. Para um móvel, procura Object Capture.** Uma surpresa: o iPad Pro de 2020 tem LiDAR, mas o Object Capture só funciona a partir do modelo de 2021.

## Que aplicação LiDAR usar no iPhone?

**Para um objeto, o Reality Composer.** É uma aplicação da própria Apple, é grátis e inclui o Object Capture. Não o confundas com o Reality Composer Pro, que é um programa para Mac.

A [página na App Store](https://apps.apple.com/pt/app/reality-composer/id1462358802) pede o iOS 17 ou posterior. Também se instala em telemóveis sem LiDAR, mas o Object Capture precisa de um iPhone Pro do 12 em diante, ou de um iPad Pro de 2021 em diante.

**Para uma divisão, qualquer aplicação que diga que usa o RoomPlan.** Lê a descrição na App Store antes de a instalares e procura três coisas: a palavra RoomPlan ou «digitalização de divisões» («room scan», em inglês), um iPhone com LiDAR entre os requisitos e um formato de exportação que consigas abrir.

O mesmo vale para qualquer outra aplicação de objetos: procura «Object Capture», e USDZ ou GLB na exportação.

## Digitalizar, tirar muitas fotografias ou usar só uma?

Responde a quatro perguntas antes de pegares no telemóvel.

1. A peça está à tua frente, com espaço para andares à volta dela?
2. É grande e lisa, ou pequena e cheia de pormenores?
3. Tem partes finas, brilhantes ou transparentes?
4. Precisas que as medidas venham da captura?

![Quatro casos: muitas fotografias se há veio, LiDAR para divisões e peças lisas, artista 3D ou uma fotografia para o resto](diagram:scan-photos-or-one-photo "Diagrama: encontra a tua peça e lê o método que está por baixo. Para uma divisão, precisas de um aparelho com LiDAR.")

Nesta tabela, um aparelho Pro é um iPhone Pro do 12 em diante ou um iPad Pro de 2021 em diante.

| O teu caso                                                    | A nossa escolha                                                  | Porquê                                                                         | O que te pede                                                                                |
| ------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Uma divisão, para uma planta ou para distribuir os móveis     | Digitalizar com uma aplicação RoomPlan                           | O RoomPlan foi feito para isso, e mede                                         | Uma divisão de cada vez, com as luzes acesas                                                 |
| Uma peça grande e lisa à tua frente                           | Digitalizar com o Object Capture                                 | A profundidade ajuda onde uma superfície lisa não dá referências à câmara      | Um iPhone Pro do 12 em diante, ou um iPad Pro de 2021 em diante, e espaço para andar à volta |
| Precisas que o tamanho venha da captura                       | Digitalizar e conferir com a fita métrica                        | O telemóvel mede a distância; uma fotografia não                               | Uma medida real para comparar                                                                |
| Uma peça opaca com veio ou padrão                             | Digitalizar, se tens um aparelho Pro; se não, muitas fotografias | O padrão dá à câmara pontos para emparelhar, e serve qualquer câmara digital   | Andar à volta com o telemóvel, ou muitas fotografias sobrepostas e um programa               |
| Uma peça pequena com muito pormenor                           | Muitas fotografias                                               | No estudo de 2021, o LiDAR foi menos preciso em superfícies com menos de 10 cm | Fotografias tiradas de perto e sobrepostas, e um programa                                    |
| Uma peça grande e lisa, sem um aparelho Pro                   | Uma fotografia                                                   | Muitas fotografias precisam de veio ou padrão para se alinharem                | Conferir os lados que a fotografia não mostra e acrescentar uma medida                       |
| A peça não está aqui: foto do fornecedor, já vendida ou longe | Uma fotografia                                                   | Não há nada para digitalizar                                                   | Conferir os lados que a fotografia não mostra                                                |
| Um catálogo que já tem boas fotografias                       | Uma fotografia de cada peça                                      | Não tens de voltar a montar e captar cada peça                                 | Uma revisão, peça a peça                                                                     |
| Vidro, espelho, metal polido ou partes muito finas            | Um artista 3D, ou uma fotografia que depois conferes             | A Apple desaconselha digitalizá-los                                            | Comparar cada parte com a peça real                                                          |
| Uma peça feita para encaixar noutra                           | Nenhum dos três: CAD                                             | Precisa de medidas exatas, não de uma captura                                  | Alguém que trabalhe em CAD                                                                   |

Se a peça está à tua frente, é grande e tens um iPhone Pro, digitaliza-a: assim registas as costas verdadeiras da peça. Uma só fotografia é para quando não o podes fazer, ou quando tens muitas peças e uma fotografia de cada.

Para o caminho das muitas fotografias, a Apple pede [pelo menos 70 % de sobreposição](https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture) entre uma e a seguinte. Os programas estão na nossa [comparação de software de fotogrametria](/pt/comparacoes/software-de-fotogrametria), e as outras formas de obter um modelo, em [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

## Como digitalizar um móvel em 3D com o iPhone?

Com o Reality Composer, num iPhone Pro. Não encontrámos nenhuma página da Apple que explique esta aplicação passo a passo. Os botões dos passos 3, 4 e 7 vêm de um [guia de laboratório da Universidade Rutgers](https://sites.rutgers.edu/landarch-labs/fabrication/models/), nos Estados Unidos, e os conselhos de captura, de [uma sessão da própria Apple](https://developer.apple.com/videos/play/wwdc2023/10191/).

A Apple atualizou a aplicação pela última vez em outubro de 2023, e nós não fizemos estes passos num telemóvel. Deixamos os botões em inglês, como nesse guia, com o significado entre parênteses. Se no teu um botão tiver outro nome, segue as instruções do ecrã.

1. **Prepara a peça.** Afasta-a da parede até conseguires dar a volta completa. Acende uma luz suave e uniforme. Se a peça é de uma só cor, sem veio nem padrão, põe-lhe atrás um fundo com padrão.
2. **Mede a altura com uma fita métrica** e aponta-a. Vais precisar dela no fim.
3. **Abre o Reality Composer e toca em +.** Em **3D Capture** (captura 3D), toca em **Object Capture** (captura de objetos). Se a opção não aparecer, confirma que tens um iPhone Pro do 12 em diante ou um iPad Pro de 2021 em diante, e atualiza o iOS e a aplicação.
4. **Enquadra a peça.** Põe-na no centro do ecrã e ajusta a caixa até abranger a peça inteira, pernas incluídas. Depois inicia a captura com o botão no ecrã.
5. **Anda devagar à volta dela.** O telemóvel tira as fotografias sozinho. Um indicador circular mostra os lados que já cobriste: continua até ficar completo.
6. **Dá três voltas.** Se a peça é rígida e tem um padrão visível, deita-a de lado entre voltas, para captares a parte de baixo. Se é mole, lisa ou simétrica, não lhe mexas e dá as voltas a três alturas. No fim de cada volta, a aplicação deve deixar-te continuar ou terminar.
7. **Termina e guarda o modelo.** Conclui a captura e espera enquanto o telemóvel constrói o modelo. Procura-o nos ficheiros do Reality Composer no telemóvel, abre-o, toca em partilhar e escolhe **3D Model Only** (só o modelo 3D). Ficas com um ficheiro USDZ.

**Não consegues dar a volta completa?** O Object Capture tem também um [modo de área](https://developer.apple.com/videos/play/wwdc2024/10107/), acrescentado em 2024 para esse caso. Nem todas as aplicações o oferecem, por isso procura-o na descrição. A Apple avisa que as áreas que passam de cerca de 1,8 m podem perder pormenor se não forem processadas num Mac.

**Precisas de um GLB?** Um site ou um telemóvel Android costumam pedir esse formato. O guia da Rutgers faz a conversão no Blender, que é grátis: **Ficheiro > Importar > Universal Scene Description** e depois **Ficheiro > Exportar > glTF 2.0**, que grava em GLB. Com o Blender em inglês, são os menus **File > Import** e **File > Export**.

### Confere a digitalização antes de a usares

- **Altura:** compara o modelo com a medida do passo 2.
- **Contagem:** pernas, gavetas e braços, comparados com a peça real.
- **Vãos:** olha por baixo do assento e entre as ripas. Devem estar abertos.
- **Costas e parte de baixo:** vira o modelo. Uma zona vazia quer dizer que a câmara nunca viu esse lado, por isso dá outra volta aí.

## Que precisão tem o LiDAR do iPhone?

Cerca de 1 cm em objetos com lados de mais de 10 cm, segundo um [estudo de 2021 com o iPhone 12 Pro](https://pmc.ncbi.nlm.nih.gov/articles/PMC8593014/). As superfícies mais pequenas saíram menos precisas, e o limite para detetar um objeto rondava os 5 cm.

O estudo mediu 14 caixas, não móveis, e não testou modelos mais recentes. Por isso, confere uma medida da tua digitalização com a fita métrica.

As distâncias são pontos, e quanto mais longe estás, mais afastados ficam uns dos outros. O mesmo estudo mediu cerca de 7225 pontos por metro quadrado a 25 cm de distância; a 250 cm, eram só 150.

Aplicámos essas duas densidades a um modelo de computador de uma mesa de apoio de 50 × 40 × 55 cm, com pernas de 4 cm, vista de frente. É uma simulação com os valores do iPhone 12 Pro, não uma digitalização. A 25 cm, a mesa inteira não cabe num só enquadramento, por isso essa coluna soma várias posições.

| Simulação, valores do iPhone 12 Pro    | A 25 cm   | A 250 cm |
| -------------------------------------- | --------- | -------- |
| Intervalo entre pontos (cálculo nosso) | 1,2 cm    | 8,2 cm   |
| Pontos na mesa                         | 460 a 505 | 6 a 12   |
| Pontos nas duas pernas da frente       | 308 a 315 | 6 ou 7   |

![A frente de uma mesa de apoio desenhada duas vezes: coberta de pontos a 25 cm; com 12 pontos e uma perna vazia a 250 cm](/blog/figures/lidar-vs-photo/point-density.webp "Uma simulação, não uma digitalização: os pontos que caem na mesa com as densidades medidas num iPhone 12 Pro. O lado dos 250 cm é um único instante parado; o dos 25 cm precisa de vários. A 250 cm, a perna direita não recebe nenhum.")

A 250 cm, em cada uma das 16 posições que testámos, uma das duas pernas da frente ficou sem um único ponto. O intervalo entre pontos é o dobro da largura da perna.

Isto não prevê o resultado da tua digitalização. Numa captura real moves-te, somam-se pontos de muitas posições e combinam-se com a câmara, e os modelos mais recentes podem medir de outra forma. O que te diz é que deves aproximar-te de tudo o que seja fino.

## E se só tens uma fotografia?

Então não dá para digitalizar, e é a IA que propõe os lados que a câmara não viu. Essa é a diferença que importa: uma digitalização regista as costas, e uma fotografia dá-te umas costas para conferires.

Estes são os passos no Easy Render, com uma conta gratuita e sem cartão para a pré-visualização.

1. **Escolhe a fotografia.** Usa a que mostra a peça inteira a três quartos, para veres a frente, um lado e o topo. Aconselhamos pelo menos 800 píxeis no lado mais curto.
2. **Clica em [Carregar uma foto](/pt#try)** e escolhe o ficheiro: JPEG, PNG, WebP ou AVIF. A pré-visualização arranca sozinha. As pré-visualizações grátis têm um limite diário, por isso começa pela tua melhor fotografia.
3. **Cria a tua conta gratuita** para veres o resultado.
4. **Olha para as nove vistas:** oito à volta da peça e uma de cima. Começa pelas costas e pelos lados que a tua fotografia não mostra. Compara-os com outra imagem, com a ficha do produto ou com o que o fornecedor te disser.
5. **Conta** pernas, gavetas, puxadores e vãos.
6. **Corrige antes de criares o modelo.** **Corrigir uma vista** muda o ponto em que clicas. **Corrigir as vistas** redesenha-as todas, e é na caixa de texto que indicas um material ou uma parte em falta. As duas mostram primeiro o custo.
7. **Clica em Criar o modelo 3D.** Custa {{renderCredits}} créditos, que te são devolvidos se a criação falhar. Os planos estão na [página de preços](/pt/precos).

Uma fotografia não traz medidas, por isso és tu que as acrescentas. Abre o separador **Tamanho**, escreve a largura, a profundidade ou a altura em centímetros e clica em **Guardar tamanho**. O GLB, o USDZ e a vista em realidade aumentada (RA) passam a usar essa medida.

Escolher a fotografia é metade do trabalho. [Como criar um modelo 3D a partir de uma fotografia](/pt/guias/criar-um-modelo-3d-a-partir-de-fotografias) mostra que imagem usar e o que conferir em cada lado.

## O que corre mal, e como se resolve?

As causas vêm das indicações da Apple e do estudo de 2021. As soluções são conselho nosso.

| O que vês                                       | Causa provável                                                                | O que fazer                                                                                                                         |
| ----------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| A aplicação não oferece digitalização com LiDAR | O teu aparelho não é Pro, ou a aplicação pede um iOS mais recente             | Vê o **Nome do modelo**, atualiza, ou usa muitas fotografias ou uma só                                                              |
| Faltam pernas ou saem partidas                  | São demasiado finas para os pontos que lá chegaram                            | Dá mais uma volta à altura das pernas, o mais perto que puderes com a peça inteira no ecrã; se continuarem a falhar, muda de método |
| Buracos num espelho, num vidro ou em cromados   | As superfícies brilhantes e transparentes não se digitalizam bem              | Deixa de digitalizar. Mais voltas não ajudam                                                                                        |
| A captura está sempre a parar                   | Estás a andar depressa demais, ou a peça saiu do enquadramento                | Abranda e mantém a peça inteira no ecrã                                                                                             |
| A forma sai torta ou duplicada                  | A peça mexeu-se ou mudou de forma entre voltas                                | Não vires peças moles; repete com a peça imóvel                                                                                     |
| Um sofá liso sai com altos e covas              | Uma superfície lisa dá à câmara poucos pormenores para emparelhar             | Usa o Object Capture com LiDAR, luz suave e um fundo com padrão                                                                     |
| Uma divisão sai aberta ou torta                 | Um espelho de corpo inteiro, vidro, um teto alto ou superfícies muito escuras | Tapa o espelho, acende as luzes e digitaliza uma divisão de cada vez                                                                |
| Saiu uma caixa em vez da tua mesa               | O RoomPlan reconhece os móveis e desenha-os como caixas                       | Usa o Object Capture ou uma fotografia para a peça                                                                                  |
| A altura não coincide com a da fita métrica     | A aplicação usou fotografias sem profundidade, ou a captura tem um desvio     | Ajusta a escala do modelo à altura que mediste                                                                                      |

Para divisões, [a Apple aconselha](https://developer.apple.com/videos/play/wwdc2022/10127/) um espaço de até cerca de 9 × 9 m, pelo menos tanta luz como a de uma sala de estar à noite e digitalizações de menos de cinco minutos.

## Perguntas frequentes

### O iPhone 16 ou o iPhone 17 têm LiDAR?

Só as versões Pro e Pro Max: 16 Pro, 16 Pro Max, 17 Pro e 17 Pro Max. Da lista da Apple ficam de fora o iPhone 16, 16 Plus, 16e, 17, 17e e iPhone Air, e também o iPhone Duo. Com qualquer deles podes criar na mesma um modelo 3D, a partir de muitas fotografias ou de uma.

### Como se usa o LiDAR no iPhone?

Através de uma aplicação, porque o telemóvel não tem um botão LiDAR. Para um objeto, abre o Reality Composer, grátis e da Apple, toca em + e escolhe Object Capture; para uma divisão, usa uma que indique o RoomPlan. Para medir um comprimento, abre a Fita Métrica, que já vem no telemóvel, a não ser que a tenhas apagado.

### Dá para digitalizar um objeto em 3D sem LiDAR?

Sim: tira muitas fotografias sobrepostas a toda a volta do objeto e processa-as num programa de fotogrametria. Funciona melhor com peças opacas que tenham algum veio ou padrão. Pode ser preciso definires tu o tamanho no fim, porque as fotografias normais não registam a que distância estava o objeto.

### Qual é o alcance do LiDAR do iPhone?

Até 5 metros, segundo o estudo de 2021 com o iPhone 12 Pro, mas isso é o máximo e não uma boa distância: os pontos afastam-se à medida que recuas. Para a sua [aplicação Fita Métrica](https://support.apple.com/pt-pt/guide/iphone/iphd8ac2cfea/ios), a Apple recomenda entre 0,5 e 3 metros. Num móvel, fica o mais perto que conseguires com a peça inteira no ecrã.

### O LiDAR consegue digitalizar vidro ou espelhos?

Mal: a Apple diz que os espelhos de corpo inteiro e o vidro são difíceis para o sensor, e aconselha a evitar objetos refletores ou transparentes no Object Capture. Numa divisão, tapa o espelho antes de digitalizar. Para uma mesa de vidro, recorre a um artista 3D, ou parte de uma fotografia e compara cada parte com a mesa real.
