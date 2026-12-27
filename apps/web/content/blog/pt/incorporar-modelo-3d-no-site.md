---

group: "embed-3d-model"
topic: stores
title: "Como incorporar um modelo 3D no teu site"
description: "Incorpora um modelo 3D no teu site com um script e uma etiqueta: o código a copiar, o que o WordPress, o Wix e outros permitem e como corrigir falhas."
date: 2027-01-07
updated: 2027-01-07
author: Jorge Rodríguez
authorType: person
keyword: "incorporar modelo 3d no site"
cta: "Ainda não tens um GLB? Carrega uma fotografia do produto e vê as nove vistas grátis antes de mexeres na tua página."
---

Para incorporar um modelo 3D no teu site, põe o ficheiro GLB num endereço https público e cola dois pedaços de código: um script que carrega o visualizador e uma etiqueta que lhe indica o teu ficheiro. Copias os dois desta página e mudas quatro coisas. Experimenta primeiro numa página em rascunho.

![Ilustração de uma moldura de carvalho vazia, de pé sobre o seu apoio, metade em carvalho e metade em argila cinzenta sob uma malha branca, sobre fundo escuro](/blog/illustrations/embed-3d-model/hero.webp "Ilustração, não um resultado do Easy Render: uma moldura de carvalho vazia, metade em madeira acabada e metade em malha 3D.")

## De que precisas antes de começar?

Confirma três coisas antes de copiares código. Se faltar alguma, resolve-a primeiro.

- **Um ficheiro GLB que abre bem.** Arrasta-o para o visualizador 3D gratuito em `easyrender.ai/3d-viewer` (página em inglês), roda-o e repara nas texturas e no tamanho do ficheiro. Um ficheiro que ali se vê mal também se vai ver mal na tua página. O guia sobre [o que é um ficheiro GLB](/pt/guias/ficheiro-glb) explica o formato e as falhas mais comuns.
- **Uma página que aceita scripts.** Num site teu, podes editar o HTML. Num construtor de sites, depende do plano, e [a tabela mais abaixo](#como-poes-um-modelo-3d-no-wordpress-wix-squarespace-ou-webflow) mostra quais servem.
- **Um sítio para o ficheiro.** Precisa de um endereço público que vá dar ao próprio ficheiro, e não a uma página de partilha.

Se só tens uma fotografia do produto, falta-te o modelo. O Easy Render cria um GLB a partir dela, e vês nove vistas antes de pagares, com conta gratuita, sem cartão; o custo está nos [preços do Easy Render](/pt/precos). O guia sobre [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) compara este caminho com os outros.

Se a tua loja está na Shopify, segue antes o guia para [adicionar modelos 3D à Shopify](/pt/guias/modelos-3d-shopify). Se usas WooCommerce, segue o guia do [visualizador 3D para WooCommerce](/pt/guias/visualizador-3d-woocommerce).

## Como testas o modelo antes de mexeres no site?

Começa por uma página que não tem mais nada. Se o modelo funcionar aqui e depois falhar no teu site, já sabes que o ficheiro está bom e que o problema é do site.

Cria uma pasta nova e copia para lá o teu GLB com o nome `model.glb`. Depois abre um editor de texto simples, cola isto e guarda o ficheiro na mesma pasta como `test.html`. No Editor de Texto do Mac, escolhe primeiro **Formatação > Converter em texto simples**.

```html Guarda como test.html, ao lado de model.glb
<!doctype html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Teste do modelo 3D</title>
  <script type="module"
    src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
  </script>
  <style>
    body { margin: 0; }
    model-viewer {
      width: 100%;
      max-width: 640px;
      height: auto;
      aspect-ratio: 1 / 1;
    }
  </style>
</head>
<body>
  <model-viewer
    src="model.glb"
    alt="O meu modelo 3D"
    camera-controls
  ></model-viewer>
</body>
</html>
```

**Não abras o ficheiro com um duplo clique.** Experimentámos no Chromium e no motor do Safari, e o modelo não apareceu, porque os navegadores não deixam que uma página aberta assim carregue o modelo. A página tem de vir de um servidor web, e o teu computador pode fazer esse papel.

1. Abre o Terminal no Mac ou o PowerShell no Windows. Escreve `cd` e um espaço, arrasta a pasta para a janela e prime Enter.
2. Executa a linha abaixo. No Windows, escreve `py` em vez de `python3`. Precisas do Python, um programa gratuito que o teu computador pode sugerir que instales. Fizemos estes passos num Mac, não no Windows.
3. Abre `http://localhost:8000/test.html` no navegador. Quando acabares, prime Ctrl+C no terminal.

```bash Executa dentro da pasta
python3 -m http.server
```

**Funcionou se** o modelo aparecer e rodar quando o arrastares. Se preferes não usar o terminal, salta esta página de teste e cola as duas peças que se seguem numa página em rascunho do teu site.

## Que código HTML põe um modelo 3D na tua página?

O visualizador é o [model-viewer](https://modelviewer.dev/), um componente gratuito da Google que lê ficheiros GLB e glTF. São precisas duas peças, e a segunda leva o endereço do teu ficheiro, por isso [põe primeiro o GLB online](#onde-deve-ficar-o-ficheiro-glb).

Se é outra pessoa que trata do teu site, envia-lhe esta página e o ficheiro.

### Peça 1: o script e o tamanho, uma vez por página

```html Cola uma vez por página, acima do primeiro modelo
<script type="module"
  src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
</script>
<style>
  model-viewer {
    width: 100%;
    max-width: 640px;
    height: auto;
    aspect-ratio: 1 / 1;
  }
</style>
```

Mantém `type="module"`: sem isso, o visualizador não arranca. Mantém também o número da versão, para que uma versão nova nunca te mude a página sem dares por isso. Se tens um servidor próprio, os autores do model-viewer dizem que [alojar o script no teu servidor](https://modelviewer.dev/docs/faq.html) é a opção mais segura.

A parte do estilo define o tamanho. Sem ela, o visualizador encolhe para 300 × 150 píxeis, como na primeira imagem abaixo.

![Página de produto em que o visualizador 3D é uma caixa pequena no canto do seu espaço](/blog/illustrations/embed-3d-model/no-size.webp "Ilustração da regra do tamanho, captura real da nossa página de teste: sem a parte do estilo, o visualizador fica com 300 × 150 píxeis.")
![A mesma página de produto com o visualizador 3D a ocupar toda a largura da coluna](/blog/illustrations/embed-3d-model/with-size.webp "Ilustração da regra do tamanho, captura real da mesma página: com a parte do estilo, o visualizador ocupa a coluna toda.")

### Peça 2: a etiqueta, no sítio onde o modelo deve aparecer

```html Cola no sítio onde o modelo deve aparecer
<model-viewer
  src="/models/oak-frame.glb"
  poster="/models/oak-frame.webp"
  alt="Moldura de carvalho vazia sobre um apoio"
  camera-controls
  ar
></model-viewer>
```

Aqui tens esse ficheiro no mesmo visualizador, a funcionar nesta página. O nosso roda sozinho e começa um pouco de lado; com a etiqueta acima, o modelo começa de frente e espera que alguém o arraste.

![Modelo 3D interativo de uma moldura de carvalho vazia com um apoio na parte de trás](/blog/models/oak-frame.glb "Feita com um script do Blender, não com o Easy Render: a moldura de carvalho do código acima, no mesmo visualizador que vais colar.")

Muda quatro coisas e deixa o resto como está:

1. **`src`:** o endereço completo do teu GLB, a começar por `https://`. A forma curta do exemplo só funciona quando o ficheiro está no mesmo site que a página.
2. **`poster`:** o endereço completo de uma imagem fixa do modelo, que aparece enquanto o GLB carrega. Ainda não tens imagem? Apaga a linha por agora.
3. **`alt`:** o que é o objeto, para quem usa um leitor de ecrã.
4. **`max-width`,** na peça 1: a largura máxima do visualizador na tua página.

**Funcionou se** vires primeiro o poster e depois o modelo, e se ele rodar quando o arrastares. No telemóvel, desliza o dedo para cima sobre o visualizador e confirma que a página continua a deslizar.

As outras duas palavras ativam funções. `camera-controls` deixa rodar e ampliar o modelo. `ar` acrescenta um botão que o mostra na divisão, nos telemóveis compatíveis, segundo [a documentação](https://modelviewer.dev/docs/); para este guia, não testámos esse botão em telemóveis reais. O guia de [realidade aumentada para móveis](/pt/guias/realidade-aumentada-moveis) indica o que verificar num iPhone e num Android.

## Onde deve ficar o ficheiro GLB?

O sítio mais simples é o teu próprio site, no mesmo domínio que a página, porque assim não há permissões para configurar. No gestor de ficheiros do teu alojamento, cria uma pasta chamada `models` ao lado dos outros ficheiros do site e carrega o GLB para lá. O endereço fica `https://www.example.com/models/oak-frame.glb`.

Dá ao ficheiro um nome sem espaços nem acentos, como `oak-frame.glb`, e lembra-te de que, em muitos servidores, `Oak-Frame.glb` é outro ficheiro.

Antes de usares um endereço, abre-o numa janela privada. O navegador deve descarregar o ficheiro. Se aparecer uma página de pré-visualização com um botão para descarregar, é um link de partilha, e o visualizador não o consegue usar.

Se o ficheiro está noutro domínio, esse servidor tem de dizer que o teu site o pode ler. Essa permissão chama-se CORS, e são os navegadores que a exigem.

Esta linha verifica se a tens. Troca os dois endereços pelos do teu site e do teu ficheiro, e escreve o do site exatamente como aparece no navegador, com ou sem `www`. No Windows, escreve `curl.exe` em vez de `curl`.

```bash Executa num terminal, com os teus dois endereços
curl -sI -H "Origin: https://www.example.com" https://files.example.com/frame.glb
```

Procura `200` na primeira linha e uma linha que comece por `access-control-allow-origin`, seguida de `*` ou do teu site. Se faltar a segunda, envia isto a quem gere esse servidor:

> Podem, por favor, acrescentar o cabeçalho `Access-Control-Allow-Origin: https://www.example.com` aos ficheiros .glb da pasta /models/? O meu site está noutro domínio e precisa de os carregar.

No Amazon S3 és tu que o defines, na secção CORS do bucket, e as [perguntas frequentes do model-viewer](https://modelviewer.dev/docs/faq.html) têm o texto para colar. Se não podes mudar nada no servidor, usa a página com iframe descrita mais abaixo, porque mantém a página e o ficheiro juntos.

## Como manténs a página rápida?

Medimos uma página com um vaso de barro envelhecido de 14.590 triângulos, no Chromium, a partir de um servidor no nosso próprio computador. Os teus números vão ser outros, mas as proporções ajudam: o visualizador pesa quase tanto como o modelo.

| O que o navegador descarrega       | Tamanho    | Quando                                         |
| ---------------------------------- | ---------- | ---------------------------------------------- |
| Script do visualizador, comprimido | 289 kB     | Ao abrir a página                              |
| Poster                             | 52 kB      | Ao abrir a página                              |
| GLB                                | 308 kB     | Quando o visitante chega perto do visualizador |
| **Total**                          | **649 kB** |                                                |

![A ordem dos pedidos: a página, o script do visualizador e o poster são pedidos ao abrir a página, e o GLB só quando o visitante chega perto do visualizador](diagram:embed-request-order "Diagrama: o que o navegador pede e quando. Quem nunca desce até ao visualizador nunca descarrega o modelo.")

Com o visualizador bem mais abaixo na página, abri-la custou 341 kB, e o GLB só foi pedido quando descemos até ele. É o [comportamento predefinido](https://modelviewer.dev/docs/) do visualizador, por isso não tens de acrescentar nada. Se o visualizador está no topo da página, carrega tudo de uma vez.

Evita `loading="eager"`, que descarrega logo o modelo.

Três hábitos mantêm a página assim:

- **Faz o poster a partir do próprio visualizador.** Abre a tua página de teste, tira uma captura de ecrã do modelo antes de o rodares e recorta-a em quadrado. Fica igual à primeira vista, e nada salta quando o modelo toma o lugar da imagem.
- **Reduz primeiro um GLB pesado.** O guia para [comprimir um GLB](/pt/guias/comprimir-glb) mostra como o fazer sem perder os pormenores que as pessoas ampliam.
- **Usa um só visualizador por página de produto.** Numa página que lista muitos produtos, mostra fotografias e guarda o 3D para a página de cada um.

## Como pões um modelo 3D no WordPress, Wix, Squarespace ou Webflow?

Não experimentámos estas cinco plataformas com uma conta. Esta parte vem da documentação de cada empresa, lida a 24 de dezembro de 2026, por isso confirma o teu plano antes de pagares por um superior.

| Plataforma                  | O que fazer                                              | Onde vai o código                                                                                                                                                                                                                                                                                               | Onde vai o GLB                                                                                                                                                                                                                                                                                        |
| --------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WordPress no teu alojamento | Cola as duas peças                                       | Um [bloco HTML personalizado](https://wordpress.org/documentation/article/custom-html/): clica em **Editar HTML** e cola as duas peças no painel de HTML, não nos de CSS ou JavaScript. O teu utilizador precisa da permissão `unfiltered_html`; sem ela, o WordPress retira os scripts e os iframes ao guardar | O GLB não está na [lista predefinida do WordPress](https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php). Carrega-o com o gestor de ficheiros do alojamento ou autoriza-o com um plugin                                                                                       |
| WordPress.com               | Cola as duas peças, num plano pago                       | Um [bloco HTML personalizado](https://wordpress.com/pt-br/support/wordpress-editor/blocks/custom-html-block/). O plano não chega: as funcionalidades de alojamento têm de estar ativas, o que implica instalar pelo menos um plugin                                                                             | Não está nos [tipos de ficheiro aceites](https://wordpress.com/pt-br/support/accepted-filetypes/). Um plugin pode acrescentar mais tipos                                                                                                                                                              |
| Wix                         | Cola as duas peças no iframe do próprio Wix              | **Elementos > Incorporar código > Incorporações populares > HTML incorporado**, com as duas peças na mesma caixa. O Wix [mostra o teu código num iframe](https://support.wix.com/pt/article/wix-editor-embedding-a-site-or-a-widget), só com endereços https                                                    | A biblioteca multimédia aceita [ficheiros .glb até 25 MB](https://support.wix.com/pt/article/wix-media-supported-media-file-types-and-file-sizes). Obténs o endereço em [**Mais ações > Copiar URL**](https://support.wix.com/pt/article/wix-media-retrieving-the-url-of-a-file-in-the-media-manager) |
| Squarespace                 | Cola as duas peças, no plano Essencial, Plus ou Avançado | Um [bloco de código](https://support.squarespace.com/hc/pt/articles/206543167) com **Modo** em HTML. Se não o vês com a sessão iniciada, clica em **Visualizar em modo de segurança**                                                                                                                           | [A maioria dos tipos de ficheiro, até 20 MB](https://support.squarespace.com/hc/pt/articles/205813928). A página não refere o GLB                                                                                                                                                                     |
| Webflow                     | Cola as duas peças e aloja o GLB noutro sítio            | Um [elemento Code Embed](https://webflow.com/updates/increased-custom-code-character-limit). [O plano gratuito não inclui código personalizado](https://webflow.com/pricing)                                                                                                                                    | O GLB não está entre [os ficheiros que aceita](https://developers.webflow.com/data/docs/working-with-assets), por isso o outro servidor precisa de CORS                                                                                                                                               |

No caso do Wix e do Squarespace, as páginas que lemos não dizem se o endereço de um ficheiro carregado aceita outros domínios. Verifica esse endereço com o `curl` antes de construíres a página à volta dele.

No WordPress, um plugin como o [3D Viewer](https://wordpress.org/plugins/3d-viewer/) pode substituir as duas peças, e também não o testámos.

Nas cinco, segue esta ordem: uma página em rascunho, depois uma página publicada sem links para ela, depois uma janela privada e, por fim, o teu telemóvel.

### Quando é melhor usar uma página com iframe?

Um iframe é uma janela na tua página que mostra outra página. Usa-o quando o teu construtor de sites aceita um iframe ou um endereço web, mas não um script, ou quando o servidor onde está o GLB não te dá a permissão CORS.

Carrega `test.html` e `model.glb` para a mesma pasta de qualquer alojamento web com https. A página e o ficheiro passam a partilhar o domínio, por isso não é precisa nenhuma permissão. Depois cola isto no teu construtor de sites, com o teu endereço:

```html Cola no construtor de sites, com o endereço da tua página
<iframe
  src="https://files.example.com/frame/test.html"
  title="Moldura de carvalho em 3D"
  allow="xr-spatial-tracking; fullscreen"
  style="width: 100%; max-width: 640px; aspect-ratio: 1 / 1; border: 0"
></iframe>
```

Há duas condições. O alojamento tem de permitir que outros sites mostrem as páginas dele num iframe; caso contrário, ficas com uma caixa vazia. E, se acrescentares `ar` a essa página, a linha `allow` é importante: a documentação diz que a RA dentro do navegador precisa [dessa permissão e de https](https://modelviewer.dev/examples/augmentedreality/index.html).

Se não tens alojamento nem vontade de tratar de um, um visualizador alojado dá-te um iframe já pronto, com as regras e a marca desse serviço. A nossa [comparação do Sketchfab com as alternativas](/pt/guias/alternativas-ao-sketchfab) ajuda-te a escolher.

## Porque é que o modelo 3D não aparece?

Parte do que o visitante vê e lê depois a consola do navegador, que é onde aparecem as mensagens de erro.

- **Chrome ou Edge:** clica na página com o botão direito, escolhe **Inspecionar** e abre o separador **Consola** (**Console**, se o painel estiver em inglês).
- **Safari:** em **Definições > Avançadas**, ativa **Mostrar funcionalidades para programadores web**. Depois escolhe **Programação > Mostrar consola de JavaScript**.
- **Firefox:** prime Ctrl+Shift+K, ou Cmd+Option+K no Mac.

Recarrega a página com a consola aberta. Estragámos de propósito uma página de teste no Chromium 158 e no motor do Safari 17.6, uma falha de cada vez, e estas são as mensagens. Não testámos o Firefox, por isso o texto das mensagens pode ser diferente.

### Vês uma imagem parada que nunca roda

O poster carregou e o GLB não. É a falha que mais facilmente passa despercebida, porque a página parece acabada.

| Mensagem no Chromium     | Mensagem no Safari       | O que aconteceu                                   | Como corrigir                                                      |
| ------------------------ | ------------------------ | ------------------------------------------------- | ------------------------------------------------------------------ |
| `blocked by CORS policy` | `Load failed`            | O GLB está noutro domínio, sem permissão          | Acrescenta o cabeçalho ou passa o ficheiro para o teu domínio      |
| `responded with 404`     | `responded with 404`     | Não há nenhum ficheiro nesse endereço             | Abre o endereço do `src` à parte. Confirma a pasta e as maiúsculas |
| `Unexpected token '<'`   | `Unrecognized token '<'` | O endereço devolve uma página web, não o ficheiro | Troca o link de partilha pelo endereço direto do GLB               |

Se não há nenhum erro, o modelo provavelmente carregou e só lhe falta `camera-controls` na etiqueta, que é o que permite arrastá-lo.

### Não vês nada

Na maioria das vezes, o script não arrancou, e por isso não há visualizador nem poster. Se a tua etiqueta não tem poster, as falhas da tabela acima também deixam um espaço vazio.

| Mensagem no Chromium                          | Mensagem no Safari            | O que aconteceu                                  | Como corrigir                                                                 |
| --------------------------------------------- | ----------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| `Unexpected token 'export'`                   | `Unexpected keyword 'export'` | Falta `type="module"`                            | Volta a copiar a peça 1, inteira                                              |
| `Expected a JavaScript-or-Wasm module script` | Não registada                 | O teu servidor envia o script como texto simples | Usa o endereço da Google da peça 1 ou serve o ficheiro como `text/javascript` |
| Um erro que menciona `file`                   | `Load failed`                 | Abriste a página com um duplo clique             | Usa o servidor local do teste acima                                           |

Se não há nenhuma mensagem, clica na página com o botão direito, escolhe **Ver origem da página** (**Mostrar código da página** no Safari) e procura `model-viewer`. Se não estiver lá, o teu site retirou o código.

### Vês um visualizador minúsculo

Falta a parte do estilo da peça 1, ou o teu site retirou-a. Põe o tamanho na própria etiqueta: `style="width: 100%; height: auto; aspect-ratio: 1 / 1"`.

### O código desapareceu quando guardaste

O teu utilizador ou o teu plano não permite scripts.

- **WordPress:** pede a um administrador que guarde o bloco.
- **WordPress.com:** confirma que as funcionalidades de alojamento estão ativas, e não só o plano pago.
- **Nas outras:** se os iframes ficam e os scripts não, usa a página com iframe.

### Vês o modelo antigo

O navegador guardou uma cópia do ficheiro antigo com o mesmo nome. Carrega o novo como `oak-frame-v2.glb` e muda o `src`. Mudar o nome é mais rápido do que pedir a cada visitante que limpe a cache.

### Tu vês o modelo, mas os visitantes não

O ficheiro ou a página só abre com a tua sessão iniciada, ou há um endereço que começa por `http://` em vez de `https://`. Abre a página e o endereço do GLB numa janela privada.

Há uma causa que podes deixar para o fim: o tipo de ficheiro que o teu servidor indica para o GLB. O oficial é [model/gltf-binary](https://www.iana.org/assignments/media-types/model/gltf-binary), mas, no nosso teste, o modelo carregou nos dois motores mesmo quando o servidor enviou o tipo errado. Vê primeiro as mensagens acima.

### Como descobres a falha antes de um cliente?

Um GLB que falha deixa o poster no lugar, por isso ninguém te avisa. Este script acrescenta uma linha de texto por baixo de qualquer visualizador cujo modelo não carregue. Usa o [evento de erro](https://modelviewer.dev/docs/) do próprio visualizador.

```html Cola uma vez, depois do último modelo da página
<script>
  document.querySelectorAll('model-viewer').forEach((viewer) => {
    viewer.addEventListener('error', (event) => {
      if (event.detail.type !== 'loadfailure') return;
      const note = document.createElement('p');
      note.textContent = 'A vista 3D não está disponível neste momento.';
      viewer.after(note);
    });
  });
</script>
```

Para confirmares que funciona, muda uma letra no `src` de uma página em rascunho. A linha deve aparecer por baixo da imagem.

## Perguntas frequentes

### Como incorporo um visualizador de modelos 3D no meu site?

Carrega o GLB para um endereço https público, cola uma vez o script do model-viewer e põe a etiqueta no sítio onde o modelo deve aparecer. No `src` da etiqueta, indica o teu ficheiro, e na parte do estilo dá uma largura ao visualizador. Experimenta numa página em rascunho e numa janela privada antes de publicares.

### Posso incorporar um GLB sem escrever código?

Não tens de escrever nenhum, mas tens de colar algum. As duas peças deste guia estão prontas a copiar, e só mudas quatro valores. Se o teu construtor de sites não aceita código nenhum, usa um visualizador alojado que te dê um link e envia as pessoas para essa página.

### Preciso de um ficheiro USDZ para o iPhone?

Para mostrar o modelo na página, não: basta o GLB. Para a RA no iPhone, a documentação diz que o visualizador cria um USDZ a partir do teu GLB quando alguém toca no botão, e que podes indicar o teu com `ios-src`. O guia sobre [o que é um ficheiro USDZ](/pt/guias/ficheiro-usdz) explica quando vale a pena.

### Os visitantes podem mudar o tamanho do modelo em RA?

Sim. Por predefinição, podem aumentá-lo ou reduzi-lo com dois dedos, segundo a documentação do visualizador. Acrescenta `ar-scale="fixed"` à etiqueta para o impedir e manter o tamanho guardado no ficheiro. Confirma antes esse tamanho, porque um ficheiro guardado com as unidades erradas também vai aparecer errado na divisão.

### Um modelo 3D torna a minha página mais lenta?

Acrescenta peso, mas quase metade pode esperar se o visualizador estiver mais abaixo. No nosso teste, a página precisou de 341 kB para o visualizador e o poster, e o modelo de 308 kB só foi pedido quando chegámos perto dele. Comprime o GLB e usa um só visualizador por página.
