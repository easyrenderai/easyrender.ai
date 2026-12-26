---

group: "blender-mcp-product-workflow"
topic: automation
title: "Blender MCP: preparar um modelo de produto com o Claude"
description: "Usa o Blender MCP com o Claude para pôr um modelo de produto numa cópia da cena, enquadrá-lo, iluminá-lo e fazer o render sem mexer na malha."
date: 2026-12-13
updated: 2026-12-13
author: Jorge Rodríguez
authorType: person
keyword: "blender mcp"
cta: "Cria primeiro o modelo do produto: carrega uma fotografia e revê a pré-visualização grátis dos ângulos antes de abrires o Blender."
---

O Blender MCP liga o Claude ao Blender aberto, para ler a cena e aplicar o que pedes. Num produto, cria e aprova primeiro o modelo 3D e guarda o GLB. Depois pede ao Claude que o importe para uma cópia da cena, o posicione, junte câmara e luz e faça o render de uma imagem que verificas.

![Ilustração de um foco de secretária sobre uma base redonda, a metade pintada em cinzento-ardósia ao lado de uma metade em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/blender-mcp-product-workflow/hero.webp "Ilustração, não um resultado do Easy Render: um foco de secretária desenhado metade com a pintura e metade como o modelo em argila e malha à volta do qual se monta uma cena.")

## O que é o Blender MCP, e que conector deves usar?

O MCP, Model Context Protocol, é a forma de o Claude chamar ferramentas noutro programa. Um conector do Blender tem duas partes: um add-on que corre dentro do Blender e um servidor com que o Claude comunica. O Claude vê uma lista de ferramentas, e cada alteração que faz passa por uma delas.

Em dezembro de 2026 há dois conectores que vale a pena conhecer. O Blender Lab publica um no [diretório de conectores do Claude](https://claude.com/connectors/blender), listado desde abril de 2026 com o selo de verificado pela Anthropic, e que precisa do seu add-on instalado.

O projeto comunitário [MCP for Blender](https://github.com/ahujasid/blender-mcp) é de código aberto, e o README diz que não é feito pela Blender Foundation nem tem ligação a ela.

| Pergunta           | Conector do Blender Lab                                    | MCP for Blender, comunitário                                          |
| ------------------ | ---------------------------------------------------------- | --------------------------------------------------------------------- |
| Quem o publica     | Blender Lab                                                | Um programador independente                                           |
| Como o acrescentas | Junta-o ao Claude a partir do diretório e instala o add-on | `uvx mcp-for-blender` e depois ativa o add-on no Blender              |
| Ler a cena         | `get_objects_summary`, `get_object_detail_summary`         | `get_scene_info`                                                      |
| Alterar a cena     | `execute_blender_code` (Python na sessão aberta)           | `execute_blender_code`                                                |
| Ver o resultado    | Capturas da janela e de áreas, `render_viewport_to_path`   | `look`, para as vistas de viewport, câmara e render                   |
| Serviços extra     | Pesquisa na API Python e no manual incluídos               | Bibliotecas de recursos e geração 3D através de fornecedores externos |

Os nomes das ferramentas do Blender Lab vêm da sua [lista de ferramentas publicada](https://projects.blender.org/lab/blender_mcp/raw/branch/main/readme_tools.rst), que também tem ferramentas de segundo plano que abrem um ficheiro `.blend` sem interface. Para preparar um produto, o conector oficial chega: tu trazes o modelo, e o Claude só precisa de ler, executar Python e observar.

Com a Shopify passa-se algo parecido: vários servidores partilham o mesmo nome. Se o modelo vai acabar na tua loja, a [comparação dos servidores MCP da Shopify](/pt/guias/shopify-mcp) diz-te qual escolher e como juntar o GLB ao produto.

## De onde vem o modelo do produto?

O conector da cena organiza um modelo; não decide o aspeto do teu produto. Cria primeiro esse modelo a partir da fotografia do produto e aprova-o antes de o Blender entrar. Separar estes dois trabalhos garante que um pedido sobre a cena nunca muda o produto às escondidas.

Com o Easy Render, a fotografia passa a uma pré-visualização privada com uma folha de ângulos, gratuita com uma conta gratuita, sem cartão. Revês as vistas, aprovas a criação paga do modelo e descarregas um GLB. Os mesmos passos são ferramentas do servidor MCP do Easy Render, por isso o Claude pode executá-los na mesma conversa que depois controla o Blender.

| Passo                          | Ferramenta MCP do Easy Render                  | O que verificas                                       |
| ------------------------------ | ---------------------------------------------- | ----------------------------------------------------- |
| Pré-visualização da fotografia | `create_render` com `image_url` ou `upload_id` | O ID do render regressa e fica privado                |
| Esperar pelas vistas           | `get_render`, a cada 5 a 15 segundos           | `hasSheet` é true, e depois olhas para a folha        |
| Criar após aprovação           | `render_3d` com `max_credits`                  | O limite corresponde ao que aprovaste                 |
| Obter um ficheiro do Blender   | `get_render` com `export_format: "blend"`      | Uma ligação assinada que funciona cerca de 10 minutos |

Um modelo normal custa {{renderCredits}} créditos, como indicam os [preços do Easy Render](/pt/precos), e `get_credits` devolve o orçamento em tempo real antes de aprovares o que quer que seja. O `get_render` também exporta OBJ ou FBX se o teu processo precisar deles.

No Claude Code, `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp` acrescenta o servidor e `/mcp` inicia a sessão, segundo [o guia de MCP do Claude Code](https://code.claude.com/docs/en/mcp).

![Quem faz o quê: o modelo do produto nasce de uma fotografia e chega como ficheiro, tu abres uma cópia da cena, e o Claude com um conector do Blender lista os objetos, posiciona, enquadra, ilumina e faz o render](diagram:blender-mcp-handoff "Esquema, não uma captura de ecrã: o modelo é criado e aprovado primeiro, e depois o Claude só edita a cena à volta dele.")

Para uma prateleira ou uma caixa simples com medidas conhecidas, o Claude também pode escrever o script que constrói o modelo. [Criar modelos 3D com o Claude ou o ChatGPT](/pt/guias/chatgpt-modelos-3d) traz um prompt para copiares e as medidas que verificámos no resultado.

## Como montas um primeiro teste seguro?

O `execute_blender_code` executa qualquer Python que o Claude escreva dentro da tua sessão, com as permissões dos teus ficheiros. O README comunitário diz para guardares o trabalho antes de o usar e lembra que o socket não tem autenticação, por isso qualquer pessoa que chegue à porta pode executar código no Blender. Até conheceres um conector, trata-o assim.

1. **Trabalha numa cópia.** Duplica o ficheiro da cena como `cena-teste-01.blend` e fecha o mestre. Liga **Save Versions** em **Preferences** (este guia usa a interface do Blender em inglês) para cada gravação guardar uma cópia de segurança.
2. **Põe o modelo numa pasta simples.** Descarrega o GLB com o navegador ou com um script teu para uma pasta como `~/produtos/MESA-CARVALHO-01/`. Assim, o Claude só precisa de um caminho de ficheiro, nunca da tua chave de API.
3. **Inicia o conector e lista a cena.** Pede ao Claude que liste todos os objetos antes de mudar o que quer que seja. Se a lista não coincidir com o que vês no Outliner, para aí.
4. **Usa um conector por sessão.** O projeto comunitário avisa para correres só uma instância do servidor. Misturar dois conectores do Blender na mesma conversa torna difícil saber que add-on recebeu cada chamada.

No conector comunitário, definir `BLENDER_MCP_SAFE_MODE=1` faz com que verifique os scripts antes de os executar e bloqueie o acesso a ficheiros, à rede e a processos. Desliga-o só no passo que precisar disso, como uma importação a partir de uma pasta.

## O que acontece quando o GLB chega ao Blender?

Importámos um modelo público do Easy Render, uma mesa de jantar em carvalho, para o Blender 5.2.3 LTS com **File → Import → glTF 2.0**. Chegou como um empty chamado `world` com uma malha chamada `geometry_0`, com 11 890 triângulos, um material e uma textura de 2048 × 2048.

O glTF define +Y como cima, como indica a [especificação glTF 2.0 do Khronos](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units), e o Blender trabalha com Z para cima. O importador tratou da conversão: a mesa ficou de pé, sem rotação para corrigir.

Muda o nome da malha antes de tudo. "O produto" é ambíguo para um assistente quando a cena já tem um chão, uma câmara e luzes, por isso dá à malha o SKU, aqui `MESA-CARVALHO-01`, e usa esse nome em todas as instruções.

## O que devem dizer as primeiras instruções?

Dá ao Claude uma operação por mensagem e pede-lhe que diga o que mudou. Estas são as instruções por trás do render abaixo, cada uma executada como Python na sessão aberta, da mesma forma que o `execute_blender_code` o faz.

1. "Importa `~/produtos/MESA-CARVALHO-01/mesa.glb` e muda o nome da malha para `MESA-CARVALHO-01`. Não apliques, não escales nem edites a malha."
2. "Acrescenta um plano grande como chão no ponto mais baixo do produto, com um material cinzento mate, rugosidade 0,6."
3. "Acrescenta um empty no centro do produto, a meia altura. Acrescenta uma câmara rodada 35 graus a partir da frente, um pouco acima, com uma objetiva de 50 mm e uma restrição Track To apontada ao empty."
4. "Acrescenta uma luz de área alta, à frente e à esquerda, como luz principal, e outra mais fraca e maior à direita como enchimento, ambas apontadas ao empty."
5. "Faz o render com o Cycles a 1280 × 720, 96 amostras, denoising ligado, transformação de vista Standard, para `~/produtos/MESA-CARVALHO-01/imagem-01.png`."

![Render no Blender de um modelo de mesa de jantar em carvalho sobre um chão cinzento, vista a três quartos de cima, iluminada da frente à esquerda](/blog/figures/blender-mcp-product-workflow/table-staged-render.webp "GLB real do Easy Render de uma mesa de carvalho, com render no Blender 5.2.3 LTS em Cycles. O chão, as luzes e a câmara foram acrescentados por um script Python; a malha e a textura estão tal como foram entregues.")

Depois de cada passo, observa antes de continuar. Pede uma captura do viewport, ou lê tu o Outliner, e compara a lista de objetos com o que esperavas. Um passo que acrescenta três objetos quando pediste um é motivo para anular, não para continuar.

A luz e as 96 amostras são um ponto de partida. Para as escolheres tu, [faz a renderização do produto à mão no Blender](/pt/guias/renderizacao-3d-de-produto) com uma só luz e verifica a sombra a 100%.

## O que é que o Claude nunca deve mudar?

O ficheiro do produto é o resultado aprovado, por isso o trabalho na cena não lhe pode tocar. Põe essa regra na primeira mensagem e confirma-a no fim com os números que anotaste na importação.

| Verificação          | Como a lês                                             | O que deve mostrar                   |
| -------------------- | ------------------------------------------------------ | ------------------------------------ |
| Número de triângulos | Sobreposição Statistics, ou pede ao Claude para contar | O mesmo da importação (aqui, 11 890) |
| Materiais            | Material Properties da malha do produto                | Os mesmos nomes e uma textura        |
| Modificadores        | Modifier Properties                                    | Nenhum acrescentado ao produto       |
| Nome do objeto       | Outliner                                               | Continua a ser o SKU                 |
| Ficheiro mestre      | Explorador de ficheiros                                | Data inalterada, nunca aberto        |

Se quiseres outro acabamento no produto, muda-o onde o modelo foi criado e volta a descarregá-lo. No Blender, muda o chão, a luz ou a câmara, que é para isso que serve uma cena de apresentação.

Para levar o mesmo produto a uma divisão inteira, [modelos 3D de móveis para home staging](/pt/guias/modelos-3d-moveis-home-staging) mostra como o assentar no chão e acertar a luz da cena.

## O que corre mal, e como o corriges?

| Sintoma                                        | Causa provável                                            | Correção                                                    |
| ---------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------- |
| O Claude não chega ao Blender                  | O add-on não foi iniciado, ou a aplicação não reiniciou   | Inicia o servidor a partir do add-on e reabre o Claude      |
| O primeiro comando falha e o seguinte funciona | A ligação ainda estava a abrir                            | Repete a primeira leitura; o README comunitário refere isto |
| O Claude edita o chão em vez do produto        | O pedido dizia "o produto", e não um nome                 | Dá à malha o nome do SKU e usa esse nome                    |
| O produto afunda-se no chão                    | Chão colocado na origem, não no ponto mais baixo          | Pede o chão no ponto mais baixo do produto                  |
| O render sai preto ou queimado                 | Potência das luzes pensada para uma cena de outro tamanho | Pede luzes relativas à caixa delimitadora do produto        |
| A importação a partir de uma pasta é recusada  | O modo seguro bloqueia o acesso a ficheiros               | Permite só esse passo e volta a ligar o modo seguro         |
| Respondem dois conectores na mesma conversa    | Os dois add-ons estão ativos                              | Mantém um conector do Blender por sessão                    |

## Como sabes se vale a pena?

Mede o trabalho na cena à parte do modelo. Conta as mensagens até uma imagem aceite, os passos anulados e quantas imagens correspondem à tua lista de planos logo no primeiro render. Se um produto novo precisar de tantas mensagens como o primeiro, escreve as instruções como um script fixo.

A cena também compensa quando o mesmo modelo segue para outro sítio. Uma exportação GLB limpa a partir do ficheiro preparado é explicada em [como exportar um GLB do Blender](/pt/guias/exportar-glb-blender), e o [guia de formatos de ficheiros 3D](/pt/guias/formatos-de-ficheiros-3d) ajuda-te a escolher entre GLB, OBJ e FBX para a ferramenta seguinte.

Se preferires correr o passo do modelo dentro de uma automação, o [agente de IA do n8n com MCP](/pt/guias/cliente-mcp-n8n) põe a aprovação num fluxo. Para decidires como o modelo deve ser criado, começa por [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d).

Para preparar os modelos de um catálogo inteiro antes de chegarem ao Blender, [automatizar um catálogo 3D no n8n](/pt/guias/automatizar-catalogo-de-produtos-n8n) controla as versões por SKU e limita o gasto de cada lote.

## Perguntas frequentes

### Que MCP cria o modelo do produto?

Neste fluxo, o modelo nasce de uma fotografia do produto, por um serviço próprio, e o conector do Blender só edita a cena à volta dele. O conector comunitário também pode chamar geradores 3D externos, com as suas próprias chaves e condições. Confirma que ferramenta o Claude vai chamar antes de aprovares algo que gaste créditos ou carregue uma fotografia.

### Posso experimentar com um GLB que já tenho?

Sim. Importa um GLB que conheças para uma cópia de uma cena com o importador glTF, anota o número de triângulos e os nomes dos materiais e pede ao Claude que liste os objetos da cena. Se o Claude indicar o mesmo objeto e os mesmos números, está a apontar para o modelo certo e podes passar ao posicionamento.

### O Blender precisa da minha chave de API?

Não. Descarrega o modelo para uma pasta local com o navegador ou com um script teu, e dá ao Claude apenas o caminho do ficheiro. O código que o Claude executa dentro do Blender nunca deve conter uma chave, porque esse código fica visível na conversa e o conector pode executá-lo com as permissões dos teus ficheiros.

### O primeiro teste deve editar a minha cena mestre?

Não. Duplica o ficheiro da cena, fecha o mestre e trabalha na cópia com as versões guardadas ligadas. Dá ao Claude um produto com nome e uma operação de cada vez, confere a lista de objetos e uma captura depois de cada passo, e guarda o resultado aceite com um nome novo.
