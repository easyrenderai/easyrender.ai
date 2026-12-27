---

group: "label-ai-product-images"
topic: photography
title: "Imagens de produto geradas por IA: quando as rotular"
description: "Que imagens criadas com IA precisam de um aviso visível segundo a UE, o que pedem Google, Amazon, Etsy e Meta, e que metadado escrever no ficheiro."
date: 2027-02-09
updated: 2027-02-09
author: Jorge Rodríguez
authorType: person
keyword: "rotular imagens geradas por ia"
cta: "Parte de uma fotografia real do teu produto e compara-a com a pré-visualização grátis, vista de todos os lados. Conta gratuita, sem cartão."
---

Para rotular uma imagem de produto gerada por IA, escreve nos metadados do ficheiro o Digital Source Type: `compositeSynthetic` para um produto real sobre fundo gerado, `trainedAlgorithmicMedia` para uma imagem desenhada por inteiro pela IA. Junta um aviso visível se a IA desenhou o produto ou uma pessoa realista. No fim, verifica o ficheiro que a tua loja mostra.

![Etiqueta de bagagem lisa, metade em couro castanho-claro com fivela de latão, metade em argila cinzenta sob uma malha branca](/blog/illustrations/label-ai-product-images/hero.webp "Ilustração, não um resultado do Easy Render: uma etiqueta de bagagem lisa, metade acabada em couro e metade em malha 3D.")

Isto não é aconselhamento jurídico. É o que diziam as páginas oficiais quando as lemos, em dezembro de 2026, mais um teste nosso ao que acontece a esses metadados quando exportas.

Procura aqui o teu caso. O valor vai dentro do ficheiro; o aviso é o que o comprador lê na página.

| Como foi feita a imagem                                            | Valor a escrever                                                                                                                | Aviso visível?                                                                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Fotografia que recortaste ou retocaste à mão, sem IA generativa    | Não precisa de nenhum. `humanEdits` descreve-a                                                                                  | Não                                                                                                  |
| Fotografia a que um programa deu nitidez ou tirou ruído            | Não precisa de nenhum. `algorithmicallyEnhanced` descreve-a                                                                     | Não                                                                                                  |
| Produto real, fundo gerado                                         | `compositeSynthetic`. Para o Google Shopping, vê [a nota mais abaixo](#o-que-pedem-google-amazon-etsy-e-meta-nas-imagens-de-ia) | Opcional, se nada induzir em erro sobre o produto                                                    |
| Fotografia real com uma zona preenchida ou ampliada por IA         | `compositeWithTrainedAlgorithmicMedia`                                                                                          | Opcional para o que rodeia o produto. Sim, por precaução, se a IA voltou a desenhar parte do produto |
| Vista nova do produto, desenhada pela IA a partir de uma foto real | `trainedAlgorithmicMedia`                                                                                                       | Sim, por precaução                                                                                   |
| Imagem feita de raiz a partir de uma instrução de texto            | `trainedAlgorithmicMedia`                                                                                                       | Sim, por precaução                                                                                   |
| Pessoa realista criada por IA, ao lado do produto                  | `compositeSynthetic` se o produto vem da tua fotografia; `trainedAlgorithmicMedia` se a IA desenhou tudo                        | Sim. A Amazon pede ainda a sua própria palavra-chave                                                 |
| Qualquer imagem de IA em que o produto parece diferente ou melhor  | Nenhum: não a publiques                                                                                                         | Um aviso não resolve o problema                                                                      |

![Percurso de decisão: a IA mudou o produto ou só o que o rodeia, e o que escrever no ficheiro e mostrar na página](diagram:ai-label-decision "Diagrama: o que a IA mudou na imagem decide o valor no ficheiro e o aviso na página.")

## Que metadados devem ter as imagens de produto geradas por IA?

Um único campo: **Digital Source Type**, o tipo de origem digital. Diz como foi feita uma imagem e pertence à norma IPTC, que as agências noticiosas usam para descrever fotografias. O IPTC publica [uma lista fechada de valores](https://cv.iptc.org/newscodes/digitalsourcetype/), por isso escolhes um em vez de o escreveres por palavras tuas.

No ficheiro, o valor é um endereço completo: `http://cv.iptc.org/newscodes/digitalsourcetype/` seguido do código. «Gerado por IA» escrito à mão não consta da lista. Alguns editores mostram o nome em vez do código, por isso tens aqui os dois.

| Código                                 | Nome que o IPTC lhe dá                     | Usa-o para                                                        |
| -------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------- |
| `trainedAlgorithmicMedia`              | Created using Generative AI                | O modelo desenhou a imagem toda                                   |
| `compositeSynthetic`                   | Composite including generative AI elements | Vários elementos juntos, pelo menos um deles gerado               |
| `compositeWithTrainedAlgorithmicMedia` | Edited using Generative AI                 | Uma fotografia alterada com uma ferramenta como o Generative Fill |
| `algorithmicallyEnhanced`              | Algorithmically-altered media              | Nitidez ou redução de ruído; o conteúdo fica igual                |
| `humanEdits`                           | Human-edited media                         | Retoque com ferramentas que não geram nada                        |

A maioria das dúvidas vem de dois casos.

**Uma fotografia real com fundo gerado.** Há dois valores possíveis. Como exemplo de `compositeWithTrainedAlgorithmicMedia`, o IPTC dá uma fotografia a que uma ferramenta generativa acrescentou elementos; `compositeSynthetic` é uma mistura com pelo menos um elemento gerado. Numa loja escreveríamos o segundo, porque descreve a mistura e aparece nas duas páginas da Google que citamos mais abaixo.

**Uma vista nova, desenhada a partir de uma fotografia real.** Carregas uma fotografia da frente de um candeeiro e a ferramenta devolve-te a parte de trás. Usamos `trainedAlgorithmicMedia`: a tua fotografia serviu de referência, mas foi o modelo que desenhou cada píxel. Esta é a nossa leitura; o [guia do IPTC](https://iptc.org/std/photometadata/documentation/userguide/) não traz esse exemplo.

## É obrigatório por lei rotular as imagens de produto com IA?

Na União Europeia, só algumas. O [artigo 50.º do Regulamento da Inteligência Artificial](https://publications.europa.eu/resource/celex/02024R1689-20260727) aplica-se desde 2 de agosto de 2026 e divide as obrigações em duas partes.

| Quem                                                                                             | O que tem de fazer                                                                                       |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| O prestador («fornecedor» nas orientações da Comissão): a empresa que oferece a ferramenta de IA | Marcar o que sai dela de forma que um programa o consiga detetar                                         |
| O responsável pela implantação: quem usa a ferramenta no seu trabalho                            | Informar de que uma imagem é artificial quando é uma falsificação profunda, mais conhecida por deep fake |

**O responsável pela implantação és provavelmente tu.** É a pessoa ou empresa que usa a IA sob a sua própria autoridade, fora da vida privada. Se uma agência faz o teu anúncio e não és tu a decidir se usa IA nem como, a Comissão diz que não o és (exemplo no ponto 14 das suas orientações).

**Uma loja fora da UE também pode estar abrangida.** É o caso quando prevê que as suas imagens de IA vão ser vistas na União. As orientações dão como exemplo publicar um deep fake na internet aberta; os canais que não podes prever nem controlar não contam (ponto 13).

As coimas vão até 15 milhões de euros ou 3% do volume de negócios mundial (artigo 99.º). Para as pequenas e médias empresas, o limite é o mais baixo dos dois.

### Quando é que uma fotografia de produto é um «deep fake»?

A definição da lei inclui objetos: conteúdo de IA semelhante a algo que existe e que pode levar alguém a crer, por engano, que é autêntico ou verdadeiro. Para a Comissão, também conta algo que poderia plausivelmente existir, por isso um produto que ninguém fabricou não fica automaticamente a salvo (ponto 113).

As [orientações da Comissão](https://digital-strategy.ec.europa.eu/pt/policies/guidelines-ai-transparency-obligations) contam os bens de consumo entre esses objetos e dão exemplos de publicidade. A tabela segue [o texto integral](https://publications.europa.eu/resource/oj/C_202606005).

| Imagem                                                                                | O que dizem as orientações                                                                                                      | Onde                                      |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Imagem de IA em que o produto parece diferente, mais apelativo ou de melhor qualidade | É um deep fake se puder induzir em erro sobre o produto                                                                         | Exemplos a seguir ao ponto 116            |
| Produto real, como um automóvel, sobre um fundo de IA                                 | Não é, se o anúncio não induzir em erro sobre o produto nem sobre a sua utilização                                              | Exemplos a seguir ao ponto 116            |
| Correção de cor, fundos ampliados ou trocados por razões estéticas, redimensionamento | É provável que o impacto seja pequeno; depende do caso                                                                          | Ponto 116                                 |
| Imagem de IA realista e fiel ao produto                                               | Não há exemplo. O realismo torna mais provável que seja um deep fake, mas não é decisivo                                        | Ponto 114                                 |
| Pessoa realista criada por IA a mostrar um produto                                    | Conta como pessoa, mesmo inventada. Um vídeo de um influenciador sintético a testar um produto real está na lista de deep fakes | Ponto 113; exemplos a seguir ao ponto 124 |

Uma vista redesenhada do teu produto está na quarta linha. Uma imagem pode contar mesmo que não queiras enganar ninguém (ponto 114), por isso poríamos o aviso.

As orientações não são vinculativas: a última palavra é só do Tribunal de Justiça da UE. Lembram também que a publicidade enganosa continua a ser ilegal, com ou sem aviso (ponto 129). Isto não é aconselhamento jurídico, por isso, se o teu caso for duvidoso, fala com um advogado.

## Onde fica o aviso de IA na página de produto?

Na imagem ou mesmo ao lado, onde ninguém tenha de o procurar. Os metadados não o substituem, porque o comprador não os vê (ponto 117), e uma linha perdida nas condições de venda ou escondida num menu não conta como aviso claro (ponto 142).

Copia o que se aplica ao teu caso:

```text Avisos visíveis para copiar
Feita toda por IA:                Imagem gerada por IA
Vista nova a partir de uma foto:  Vista gerada por IA a partir de uma fotografia real deste produto
Produto real, cenário novo:       Produto real, fundo gerado por IA
Pessoa criada por IA:             A pessoa nesta imagem foi gerada por IA
```

A redação é nossa, não uma fórmula oficial. Repete o aviso no texto alternativo, para que quem usa um leitor de ecrã receba a mesma informação.

![Página de produto no telemóvel: moinho de pimenta em nogueira com a nota Produto real, fundo gerado por IA sob a imagem](diagram:visible-label-example "Ilustração de uma página de exemplo: para um produto real sobre fundo gerado, basta uma nota por baixo da imagem.")

**Se o aviso for opcional,** basta o texto por baixo da imagem.

**Se a imagem puder contar como deep fake,** põe o aviso na própria imagem ou faz a página mostrá-lo por cima. É o que pede a [página da Comissão sobre os seus ícones gratuitos](https://digital-strategy.ec.europa.eu/pt/policies/eu-icons-labelling-ai-generated-content), que quer o ícone visível também em imagens partilhadas ou descarregadas. Os ícones são facultativos e, por si só, não provam que cumpres a lei.

**O Google Shopping aceita avisos de IA.** Rejeita texto promocional sobre as fotografias, mas diz que [os avisos de IA que tu acrescentas](https://support.google.com/merchants/answer/17231950?hl=pt-PT) não violam essa regra. Mantém-nos longe dos cantos e das margens, onde podem ser cortados.

**O Merchant Center também tem uma opção.** Nos detalhes do produto, abre **Manage images** e escolhe **Manage AI label** no menu da imagem; em português do Brasil, são **Gerenciar imagens** e **Gerenciar rótulo de IA**. A Google mostra então um aviso nos anúncios dirigidos à UE e a alguns outros locais, como a Califórnia e Nova Iorque.

**A Amazon é diferente.** O seu guia não permite texto nas imagens de produto, exceto em amostras de cor. Lá, usa uma fotografia real em vez de uma imagem que precisasse do aviso.

**Atenção à miniatura.** Quando a lei exige o aviso, ele tem de aparecer logo na primeira vez que alguém vê a imagem (ponto 143), e numa loja isso pode acontecer na página de categoria. A saída mais simples é ter uma fotografia real como imagem principal e deixar as geradas mais abaixo na galeria.

## O que pedem Google, Amazon, Etsy e Meta nas imagens de IA?

Estas são regras de cada plataforma. Aplicam-se mesmo quando a lei não te pede nada.

| Plataforma                                                                                                              | O que pede                                                                                                                                                                             | Tipo                                     |
| ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| [Google Merchant Center](https://support.google.com/merchants/answer/14743464?hl=pt-PT)                                 | A etiqueta `TrainedAlgorithmicMedia` em todas as imagens criadas com IA generativa. Não apagues a que a tua ferramenta escreveu                                                        | Obrigatório                              |
| [Pesquisa Google](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl=pt-br) | Lê o Digital Source Type e reconhece quatro valores de IA                                                                                                                              | Recomendado                              |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881), página dos EUA                            | A palavra-chave `contains-synthetic-performer` no campo `dc:subject`, se uma pessoa fotorrealista foi criada inteiramente por IA                                                       | Obrigatório nesse caso                   |
| Amazon, página dos EUA                                                                                                  | Todas as imagens têm de representar o produto com exatidão. A principal tem de ter fundo branco puro, com poucas exceções                                                              | Obrigatório                              |
| [Etsy](https://help.etsy.com/hc/pt/articles/115015663347)                                                               | Pelo menos uma fotografia não editada do artigo real, com um fundo real, em cada anúncio. Alguns tipos de artigo têm exceções                                                          | Obrigatório                              |
| Etsy, mesma página                                                                                                      | Se editaste fotografias com IA, di-lo na descrição                                                                                                                                     | Recomendado                              |
| [Meta](https://www.meta.com/pt-pt/help/artificial-intelligence/355108217670024/), anúncios                              | Acrescenta a sua própria indicação, «Informações de IA», às imagens criadas ou significativamente editadas com IA, fundos gerados incluídos. Redimensionar ou corrigir a cor não conta | Automático, mas não em todos os anúncios |

**As duas páginas da Google não coincidem.** A Pesquisa Google reconhece quatro valores. O Merchant Center pede `TrainedAlgorithmicMedia`, e a sua lista de etiquetas a conservar acrescenta `CompositeSynthetic` e `AlgorithmicMedia`, que é para imagens feitas por uma fórmula. Não diz o que acontece com `compositeWithTrainedAlgorithmicMedia`.

**Para um feed do Merchant Center,** segue a regra à letra quando foi a IA a desenhar a imagem: `trainedAlgorithmicMedia`.

Para um produto real sobre fundo gerado, a Google não diz se essa regra se aplica. `compositeSynthetic` descreve a imagem e está na lista de etiquetas a conservar, mas a Google não confirma que chegue. Se a rejeição de um produto te prejudicar, usa `trainedAlgorithmicMedia` na cópia para o feed, ou pergunta ao apoio do Merchant Center.

Se a tua ferramenta já escreveu um valor, deixa-o ficar: a Google pede que não apagues estas etiquetas.

## Como verificas e escreves os metadados de IA numa imagem?

Começa por verificar: a tua ferramenta pode já ter escrito o valor.

### Sem código

**Para verificar,** abre o leitor gratuito do IPTC, [Get IPTC Photo Metadata](https://getpmd.iptc.org/getiptcpmd.html). Cola o endereço de uma imagem ou escolhe uma do teu computador e procura **Digital Source Type** na lista. O IPTC tem também [uma extensão para o Chrome e o Firefox](https://iptc.org/standards/photo-metadata/browser-extensions/) que lê uma imagem com o botão direito do rato.

**Para escrever,** o IPTC indica um painel para os programas da Adobe que [abrange a sua norma de fotografia](https://iptc.org/standards/photo-metadata/custom-metadata-panel/) e sugere usá-lo no Bridge. Estes são os passos do IPTC:

1. Na aplicação Creative Cloud, vai a **Stock and Marketplace**, depois a **Plugins**, e procura «Custom Metadata».
2. No Bridge, abre **Window > Extensions > Custom Metadata** e seleciona a tua imagem.
3. Procura **Digital Source Type** e escolhe o valor na lista.

Depois passa o ficheiro final pelo leitor. Se o campo estiver vazio ou mostrar outro valor, ainda não carregues o ficheiro.

Não tens programas da Adobe? Envia a secção seguinte a quem prepara as tuas imagens ou gere a tua loja.

### Com um script

Guarda isto como `label.xmp` e troca a última palavra do endereço se o teu caso for outro:

```xml label.xmp
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic"/>
  </rdf:RDF>
</x:xmpmeta>
```

Para a palavra-chave da Amazon, substitui o `/>` que fecha esse bloco por estas linhas:

```xml Palavra-chave da Amazon para pessoas criadas por IA
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:subject><rdf:Bag><rdf:li>contains-synthetic-performer</rdf:li></rdf:Bag></dc:subject>
    </rdf:Description>
```

Num WebP já pronto, o [webpmux](https://developers.google.com/speed/webp/docs/webpmux) da Google acrescenta o valor sem tocar na imagem. A segunda linha volta a lê-lo:

```bash Escrever o valor num WebP e voltar a lê-lo
webpmux -set xmp label.xmp product.webp -o product-labelled.webp
webpmux -get xmp product-labelled.webp -o check.xmp
```

Num JPEG, escreve-o na mesma gravação em que o redimensionas, aqui com Python e Pillow:

```python Redimensionar um JPEG e escrever o valor
from pathlib import Path
from PIL import Image, ImageOps

label = Path("label.xmp").read_bytes()
photo = ImageOps.exif_transpose(Image.open("product.jpg"))
photo.thumbnail((1600, 1600))
photo.save("product-labelled.jpg", quality=90, xmp=label,
           icc_profile=photo.info.get("icc_profile"))

print(Image.open("product-labelled.jpg").info["xmp"].decode())
```

Executámos estes blocos com uma imagem de teste e o valor ficou completo. Substituem quaisquer outros dados XMP do ficheiro, como uma linha de créditos, por isso junta os teus ao `label.xmp` se precisares deles.

Alguns geradores também assinam o ficheiro com Content Credentials (C2PA). Voltar a gravá-lo pode apagar essa assinatura, e não a podes repor à mão. A Google pede que não a removas, por isso guarda o original e usa a exportação da própria ferramenta sempre que puderes.

## Porque é que os metadados de IA desaparecem ao exportar?

Porque muitas ferramentas deitam fora os metadados quando redimensionam ou convertem, a menos que lhes peças o contrário. Desenhámos uma mesa simples, escrevemos `trainedAlgorithmicMedia` no ficheiro e passámo-lo por cinco ferramentas comuns. Quatro perderam o valor com as predefinições.

| Ferramenta      | Por predefinição | Como o manter                                                                              |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------ |
| sharp (Node)    | Perde-se         | Acrescenta `.keepMetadata()`                                                               |
| Pillow (Python) | Perde-se         | Passa `xmp=` ao gravar um JPEG ou WebP, como acima                                         |
| cwebp           | Perde-se         | Acrescenta `-metadata all`, ou `-metadata xmp` para deixar de fora os dados EXIF da câmara |
| ffmpeg          | Perde-se         | `-map_metadata 0` também não o manteve. Escreve o valor depois                             |
| sips (macOS)    | Mantém-se        | Não tens de fazer nada                                                                     |

É o comportamento predefinido, e tanto o [sharp](https://sharp.pixelplumbing.com/api-output/) como o [cwebp](https://developers.google.com/speed/webp/docs/cwebp) o documentam. Manter o valor acrescentou menos de 1 KB a cada ficheiro.

![Caminho de uma imagem do gerador à página de produto: exportar pode apagar o valor, por isso escreve-se no último passo](diagram:metadata-export-path "Diagrama: redimensionar e converter podem apagar o valor, por isso escreve-o no fim e volta a lê-lo na página publicada.")

Por esta ordem, o valor mantém-se:

1. Acaba as edições.
2. Redimensiona e converte.
3. Escreve o valor, como a última coisa que toca no ficheiro.
4. Carrega-o.
5. Copia o endereço da imagem na página de produto já publicada e cola-o no leitor do IPTC.

O passo 5 conta porque a tua loja pode voltar a converter a imagem. No WordPress depende do servidor: a documentação diz que a biblioteca de imagem GD [apaga sempre os perfis](https://developer.wordpress.org/reference/hooks/image_strip_meta/) ao redimensionar, enquanto o código para o Imagick, a outra biblioteca, [protege o XMP](https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/).

## O que deves ter em conta antes de usares IA para atualizar as imagens de produto?

Responde a estas cinco perguntas antes de mudares um catálogo inteiro:

1. **O que vai mudar, o que rodeia o produto ou o próprio produto?** Se for o produto, tira uma fotografia. Em [que edições com IA são seguras](/pt/guias/fotografia-de-produto-com-ia#que-edicoes-com-ia-sao-seguras-numa-ficha-de-produto) tens cada uma explicada.
2. **Tens uma fotografia real** do mesmo artigo, com o mesmo acabamento, para comparar? Se não, [começa pela fotografia](/pt/guias/fotografia-de-produto-para-ecommerce).
3. **Onde vai ser publicada?** Cada destino tem a sua linha mais acima.
4. **A tua exportação mantém o valor?** Experimenta com um ficheiro antes de fazeres cem, seja qual for o gerador, o nosso incluído.
5. **Quem aprova, e onde fica registado?** Guarda o original, a versão publicada, a data, o valor e a ferramenta com o respetivo modelo.

Se a mesma fotografia também vai dar origem a um modelo 3D, lê [como criar um modelo 3D](/pt/guias/como-criar-um-modelo-3d) antes de a tirares, porque o ângulo conta. Os custos de cada passo estão na [página de preços](/pt/precos).

## Quanto controlo de qualidade diário pedem as imagens de produto geradas por IA?

Não existe um número oficial. Depende de quantas imagens novas chegam nesse dia, não do tamanho do teu catálogo. Esta é a rotina que sugerimos:

- **Uma a uma:** as imagens principais, as variantes de cor e todas aquelas em que a IA desenhou o produto. Usa [esta verificação visual](/pt/guias/fotografia-de-produto-com-ia#como-verificas-uma-imagem-de-ia-antes-de-a-publicar).
- **Uma amostra:** as imagens em que a mesma receita só mudou o fundo.
- **Todas, com um script:** confirma que o valor está nos metadados e que o aviso está onde tem de estar.

Para a amostra, vê 59 imagens ao acaso se quiseres 95% de probabilidade de apanhar uma falha que afete uma em cada 20. Para uma em cada 50, precisas de 149. Em lotes pequenos é mais simples ver tudo, e basta uma imagem má para parar o lote.

## O que corre mal ao rotular imagens de IA, e como o corriges?

| O que vês                                                      | Causa provável                                             | O que fazer                                               |
| -------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------- |
| O ficheiro tinha o valor e a imagem publicada não tem          | Um redimensionamento, uma conversão ou a tua loja apagou-o | Escreve-o no fim e depois lê a imagem na página publicada |
| Um leitor diz «sem dados», mas escreveste o valor              | Só olha para o EXIF, e este campo está no XMP              | Usa o leitor do IPTC                                      |
| O campo diz «gerado por IA»                                    | Alguém escreveu texto livre                                | Substitui-o pelo endereço completo do valor               |
| Todas as imagens do lote dizem que foram feitas de raiz por IA | Um único valor aplicado a tudo                             | Define-o por tipo de imagem, com a primeira tabela        |
| A Google rejeita a imagem principal por ter texto por cima     | Texto promocional ou uma marca de água na fotografia       | Tira-o. Um aviso de IA pode ficar, longe das margens      |
| O valor desapareceu quando apagaste a localização              | Foram apagados todos os metadados                          | Apaga só os dados privados e mantém o valor de IA         |

## Perguntas frequentes

### Remover o fundo conta como imagem gerada por IA?

Por si só, não: as orientações incluem apagar um fundo entre as edições normais que as ferramentas de IA não têm de marcar (ponto 92). Se depois a ferramenta gerar um fundo novo, usa `compositeSynthetic`. Um [fundo branco](/pt/guias/fotografias-produto-fundo-branco) que estava mesmo à frente da tua câmara não precisa de nenhum valor de IA.

### Tenho de rotular as imagens de IA que fiz antes de agosto de 2026?

As orientações dizem que os deep fakes feitos antes de 2 de agosto de 2026 não têm de ser rotulados retroativamente, embora o incentivem se o esforço for razoável (ponto 154). As regras das plataformas são à parte: o Google Merchant Center pede os metadados em todas as imagens criadas com IA generativa e não menciona exceções para as antigas.

### Posso publicar uma imagem de IA pouco fiel se lhe puser um aviso?

Não, porque o aviso diz como a imagem foi feita e não a torna verdadeira. Se a cor, a forma ou o número de peças estiver errado, continuas a induzir em erro quem compra. A Amazon exige também que todas as imagens representem o produto com exatidão, por isso usa antes uma fotografia real.

### Tenho de rotular as imagens de IA se a minha loja está fora da UE?

Pode ser necessário. As orientações abrangem uma empresa de outro país que preveja o uso das suas imagens de IA na União, e dão como exemplo publicar um deep fake na internet aberta (ponto 13). O teu país pode ter regras de que não tratamos aqui, e as das plataformas aplicam-se onde quer que vendas.
