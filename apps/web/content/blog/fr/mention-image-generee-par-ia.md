---

group: "label-ai-product-images"
topic: photography
title: "Image générée par IA : mention obligatoire en e-commerce ?"
description: "Quand la loi européenne impose une mention visible sur une image produit, ce que demandent Google, Amazon, Etsy et Meta, et quoi écrire dans le fichier."
date: 2027-02-09
updated: 2027-02-09
author: Jorge Rodríguez
authorType: person
keyword: "image générée par ia mention obligatoire"
cta: "Compare une vraie photo de ton produit à son aperçu gratuit, vu de tous les côtés, avec un compte gratuit et sans carte."
---

Dans l’UE, seules certaines images produit générées par IA doivent porter une mention. Depuis le 2 août 2026, c’est le cas des hypertrucages (deepfakes), qui ressemblent à quelque chose d’existant et peuvent passer à tort pour authentiques. Dans le doute, mets la mention sur l’image ou juste à côté. Signale aussi l’IA dans les métadonnées : Google Merchant Center l’exige.

![Étiquette de bagage vierge, moitié en cuir fauve à boucle en laiton, moitié en argile grise sous un maillage filaire blanc](/blog/illustrations/label-ai-product-images/hero.webp "Illustration, pas un résultat Easy Render : une étiquette de bagage vierge, moitié finie en cuir, moitié maillage 3D.")

Ceci n’est pas un conseil juridique. Ce guide reprend ce que disaient les pages officielles quand nous les avons lues en décembre 2026, et y ajoute notre propre test : ce que devient la balise à l’export. [Ce que la loi impose](#la-mention-est-elle-obligatoire-sur-une-image-produit-generee-par-ia) est expliqué plus bas.

Repère ton cas dans ce tableau. La valeur s’écrit dans le fichier ; la mention, c’est ce que l’acheteur lit sur la page.

| Comment l’image a été faite                                             | Valeur à écrire                                                                                                                        | Mention visible ?                                                                                        |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Photo recadrée ou retouchée à la main, sans IA générative               | Aucune n’est nécessaire. `humanEdits` la décrit                                                                                        | Non                                                                                                      |
| Photo dont un logiciel a accentué la netteté ou réduit le bruit         | Aucune n’est nécessaire. `algorithmicallyEnhanced` la décrit                                                                           | Non                                                                                                      |
| Produit réel, fond généré                                               | `compositeSynthetic`. Pour Google Shopping, lis [la remarque plus bas](#que-demandent-google-amazon-etsy-et-meta-pour-les-images-d-ia) | Facultative, si rien n’induit en erreur sur le produit                                                   |
| Vraie photo dont l’IA a rempli ou étendu une zone                       | `compositeWithTrainedAlgorithmicMedia`                                                                                                 | Facultative pour ce qui entoure le produit. Oui, par prudence, si l’IA a redessiné une partie du produit |
| Nouvelle vue du produit, redessinée par l’IA à partir d’une vraie photo | `trainedAlgorithmicMedia`                                                                                                              | Oui, par prudence                                                                                        |
| Image entière créée à partir d’un prompt                                | `trainedAlgorithmicMedia`                                                                                                              | Oui, par prudence                                                                                        |
| Personne réaliste créée par IA, à côté du produit                       | `compositeSynthetic` si le produit vient de ta photo ; `trainedAlgorithmicMedia` si l’IA a tout dessiné                                | Oui. Amazon demande en plus son propre mot-clé                                                           |
| Toute image d’IA où le produit paraît différent ou plus beau            | Aucune : ne la publie pas                                                                                                              | Une mention n’y change rien                                                                              |

![Parcours de décision : l’IA a-t-elle modifié le produit ou seulement son décor, et ce qu’il faut écrire et afficher](diagram:ai-label-decision "Schéma : ce que l’IA a modifié dans l’image détermine la valeur dans le fichier et la mention sur la page.")

## Quelles métadonnées doit contenir une image produit générée par IA ?

Un seul champ : **Digital Source Type**, le type de source numérique. Il indique comment une image a été faite et appartient à la norme IPTC, celle que les agences de presse utilisent pour décrire leurs photos. L’IPTC publie [une liste fermée de valeurs](https://cv.iptc.org/newscodes/digitalsourcetype/) : tu en choisis une au lieu d’écrire ta propre formule.

Dans le fichier, la valeur est une adresse complète : `http://cv.iptc.org/newscodes/digitalsourcetype/` suivie du code. « Généré par IA » tapé à la main n’est pas dans la liste. Certains logiciels affichent le nom au lieu du code, alors voici les deux.

| Code                                   | Son nom chez l’IPTC, en anglais            | Quand l’utiliser                                                                  |
| -------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------- |
| `trainedAlgorithmicMedia`              | Created using Generative AI                | Le modèle a dessiné toute l’image                                                 |
| `compositeSynthetic`                   | Composite including generative AI elements | Plusieurs éléments assemblés, dont au moins un généré                             |
| `compositeWithTrainedAlgorithmicMedia` | Edited using Generative AI                 | Une photo modifiée avec un outil comme le remplissage génératif (Generative Fill) |
| `algorithmicallyEnhanced`              | Algorithmically-altered media              | Netteté ou réduction du bruit ; le contenu reste le même                          |
| `humanEdits`                           | Human-edited media                         | Retouche avec des outils qui ne génèrent rien                                     |

Deux cas concentrent la plupart des doutes.

**Une vraie photo avec un fond généré.** Deux valeurs peuvent convenir. L’IPTC donne comme exemple de `compositeWithTrainedAlgorithmicMedia` une photo enrichie avec un outil génératif, et `compositeSynthetic` désigne un assemblage dont au moins un élément est généré. Pour une boutique, nous écririons la seconde, parce qu’elle décrit l’assemblage et que les deux pages de Google citées plus bas la mentionnent.

**Une nouvelle vue redessinée à partir d’une vraie photo.** Tu importes la photo d’une lampe vue de face et l’outil te donne l’arrière. Nous utilisons `trainedAlgorithmicMedia` : ta photo a servi de référence, mais le modèle a dessiné chaque pixel. C’est notre lecture ; [le guide de l’IPTC](https://iptc.org/std/photometadata/documentation/userguide/) ne contient pas cet exemple.

## La mention est-elle obligatoire sur une image produit générée par IA ?

Dans l’Union européenne, seulement sur certaines. [L’article 50 du règlement sur l’IA](https://publications.europa.eu/resource/celex/02024R1689-20260727) (AI Act) s’applique depuis le 2 août 2026 et répartit les obligations entre deux rôles.

| Qui                                                       | Ce qu’il doit faire                                                         |
| --------------------------------------------------------- | --------------------------------------------------------------------------- |
| Le fournisseur : l’entreprise qui propose l’outil d’IA    | Marquer ce qui en sort pour que des logiciels puissent le détecter          |
| Le déployeur : celui qui utilise l’outil pour son travail | Informer les gens qu’une image est artificielle quand c’est un hypertrucage |

**Le déployeur, c’est probablement toi.** C’est la personne ou l’entreprise qui utilise l’IA sous sa propre autorité, en dehors d’un usage privé. Si une agence crée ta publicité sans que tu décides si elle utilise l’IA, ni comment, la Commission dit que tu n’en es pas un (exemple sous le point 14 de ses lignes directrices).

**Une boutique hors de l’UE peut aussi être concernée.** C’est le cas quand elle prévoit que ses images d’IA seront vues dans l’Union. Les lignes directrices citent en exemple la publication d’un hypertrucage sur l’internet accessible dans le monde entier ; les canaux que tu ne peux ni prévoir ni contrôler ne comptent pas (point 13).

Les amendes vont jusqu’à 15 millions d’euros ou 3 % du chiffre d’affaires mondial (article 99). Pour les petites et moyennes entreprises, le plafond est le plus bas des deux montants.

### Quand une photo produit est-elle un « hypertrucage » ?

La définition de la loi inclut les objets : un contenu d’IA qui ressemble à quelque chose d’existant et peut être perçu à tort comme authentique ou véridique. Pour la Commission, ce qui pourrait plausiblement exister compte aussi : un produit que personne n’a fabriqué n’est donc pas automatiquement hors de cause (point 113).

Les [lignes directrices de la Commission](https://digital-strategy.ec.europa.eu/fr/policies/guidelines-ai-transparency-obligations) citent les biens de consommation parmi ces objets et donnent des exemples publicitaires. Le tableau suit [leur texte intégral](https://publications.europa.eu/resource/oj/C_202606005).

| Image                                                                                             | Ce que disent les lignes directrices                                                                                                      | Où                                      |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| Image d’IA qui donne au produit une apparence différente, plus attrayante ou de meilleure qualité | C’est un hypertrucage si elle peut induire en erreur sur le produit                                                                       | Exemples après le point 116             |
| Produit réel, une voiture par exemple, sur un fond d’IA                                           | Ce n’en est pas un, si la publicité n’induit pas en erreur sur le produit ou son utilisation                                              | Exemples après le point 116             |
| Correction des couleurs, fond étendu ou remplacé à des fins esthétiques, redimensionnement        | Incidence probablement mineure ; cela dépend du cas                                                                                       | Point 116                               |
| Image d’IA réaliste et fidèle au produit                                                          | Aucun exemple. Le réalisme rend l’hypertrucage plus probable, mais ne tranche pas                                                         | Point 114                               |
| Personne réaliste créée par IA qui montre un produit                                              | Elle compte comme une personne, même inventée. La vidéo d’un influenceur virtuel qui teste un produit réel figure parmi les hypertrucages | Point 113 ; exemples après le point 124 |

Une vue redessinée de ton produit relève de la quatrième ligne. Une image peut compter comme un hypertrucage même si tu n’as pas l’intention de tromper (point 114) : à ta place, nous mettrions la mention.

Les lignes directrices ne sont pas contraignantes : seule la Cour de justice de l’UE a le dernier mot. Elles rappellent aussi que la publicité trompeuse reste illégale, avec ou sans mention (point 129). Ceci n’est pas un conseil juridique : pour un cas douteux, consulte un avocat.

## Où placer la mention IA sur une fiche produit ?

Sur l’image ou juste à côté, là où personne n’a besoin de la chercher. Les métadonnées ne la remplacent pas, parce que les acheteurs ne les voient pas (point 117), et une ligne perdue dans tes conditions générales ou derrière un menu ne compte pas comme claire (point 142).

Copie celle qui convient :

```text Mentions visibles à copier
Image entière créée par IA :           Image générée par IA
Nouvelle vue d’après une vraie photo : Vue générée par IA à partir d’une vraie photo de ce produit
Produit réel, nouveau décor :          Produit réel, arrière-plan généré par IA
Personne créée par IA :                La personne sur cette image a été générée par IA
```

Ces phrases sont de nous, ce ne sont pas des formules officielles. Reprends la mention dans le texte alternatif, pour que les personnes qui utilisent un lecteur d’écran aient la même information.

![Fiche produit sur téléphone : un moulin à poivre et, sous l’image, la mention Produit réel, arrière-plan généré par IA](diagram:visible-label-example "Illustration d’un exemple de mise en page : pour un produit réel sur un fond généré, une mention sous l’image suffit.")

**Si la mention est facultative,** quelques mots sous l’image suffisent.

**Si l’image peut compter comme un hypertrucage,** incruste la mention dans l’image, ou affiche-la par-dessus sur la page. La [page de la Commission sur ses icônes gratuites](https://digital-strategy.ec.europa.eu/en/policies/eu-icons-labelling-ai-generated-content) (en anglais) le demande, ainsi qu’une icône qui reste visible quand l’image est partagée ou téléchargée. Ces icônes sont facultatives et ne prouvent pas à elles seules que tu es en règle.

**Google Shopping accepte les mentions d’IA.** Il refuse les textes promotionnels sur les photos, mais précise que [les mentions d’IA que tu ajoutes toi-même](https://support.google.com/merchants/answer/17231950?hl=fr) n’enfreignent pas cette règle. Tiens-les à l’écart des coins et des bords, où elles peuvent être coupées.

**Merchant Center a aussi un réglage.** Dans les informations détaillées de ton produit, ouvre **Gérer les images** et choisis **Gérer le libellé IA** dans le menu de l’image. Google affiche alors une mention sur les annonces qui ciblent l’UE et quelques autres endroits, comme la Californie et New York.

**Amazon, c’est différent.** Son guide n’autorise aucun texte sur les images produit, sauf sur les nuanciers de couleurs. Sur Amazon, utilise une vraie photo plutôt qu’une image qui aurait besoin de la mention.

**Pense à la vignette.** Quand la loi impose la mention, elle est due dès la première fois que quelqu’un voit l’image (point 143), et dans une boutique, cela peut être la page de catégorie. Le plus simple : une vraie photo en image principale, et les images générées plus bas dans la galerie.

## Que demandent Google, Amazon, Etsy et Meta pour les images d’IA ?

Ce sont les règles de chaque plateforme. Elles s’appliquent même quand la loi ne t’impose rien.

| Plateforme                                                                                                            | Ce qu’elle demande                                                                                                                                                                           | Type                                       |
| --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Google Merchant Center](https://support.google.com/merchants/answer/14743464?hl=fr)                                  | La balise `TrainedAlgorithmicMedia` dans chaque image créée avec une IA générative. Ne supprime pas la balise que ton outil a écrite                                                         | Obligatoire                                |
| [Recherche Google](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl=fr) | Lit Digital Source Type et accepte quatre valeurs liées à l’IA                                                                                                                               | Recommandé                                 |
| [Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881), page américaine                         | Le mot-clé `contains-synthetic-performer` dans le champ `dc:subject` si une personne photoréaliste a été entièrement créée par IA                                                            | Obligatoire dans ce cas                    |
| Amazon, page américaine                                                                                               | Chaque image représente fidèlement le produit. L’image principale a un fond blanc pur, à quelques exceptions près                                                                            | Obligatoire                                |
| [Etsy](https://help.etsy.com/hc/fr/articles/115015663347)                                                             | Au moins une photo non retouchée de l’article réel, sur un vrai fond, dans chaque fiche. Certains types d’articles ont des exceptions                                                        | Obligatoire                                |
| Etsy, même page                                                                                                       | Si tu as modifié des photos avec l’IA, le dire dans la description                                                                                                                           | Recommandé                                 |
| [Meta](https://www.meta.com/fr-fr/help/artificial-intelligence/355108217670024/), publicités                          | Ajoute sa propre mention, « AI info » en anglais, aux images créées ou nettement modifiées par IA, fonds générés compris. Le redimensionnement et la correction des couleurs ne comptent pas | Automatique, pas sur toutes les publicités |

**Les deux pages de Google ne concordent pas.** La recherche Google accepte quatre valeurs. Merchant Center demande `TrainedAlgorithmicMedia`, et sa liste de balises à conserver ajoute `CompositeSynthetic` et `AlgorithmicMedia`, qui désigne les images produites par une formule. La page ne dit pas ce qu’il en est de `compositeWithTrainedAlgorithmicMedia`.

**Pour un flux Merchant Center,** suis la règle à la lettre quand l’IA a dessiné l’image : `trainedAlgorithmicMedia`.

Pour un produit réel sur un fond généré, Google ne dit pas si cette règle s’applique. `compositeSynthetic` décrit l’image et figure dans sa liste de balises à conserver, mais Google ne confirme pas que cela suffit. Si le refus d’un produit risque de te coûter cher, utilise `trainedAlgorithmicMedia` dans la copie du flux, ou demande à l’assistance de Merchant Center.

Si ton outil a déjà écrit une valeur, laisse-la : Google te demande de ne pas supprimer ces balises.

## Comment vérifier et écrire les métadonnées d’IA d’une image ?

Commence par vérifier : ton outil a peut-être déjà écrit la valeur.

### Sans code

**Pour vérifier,** ouvre le lecteur gratuit de l’IPTC, [Get IPTC Photo Metadata](https://getpmd.iptc.org/getiptcpmd.html), en anglais. Colle l’adresse d’une image ou choisis-en une sur ton ordinateur, puis cherche **Digital Source Type** dans la liste. L’IPTC propose aussi [une extension pour Chrome et Firefox](https://iptc.org/standards/photo-metadata/browser-extensions/) qui lit une image d’un clic droit.

**Pour écrire,** l’IPTC renvoie vers un panneau pour les logiciels Adobe qui [prend en charge sa norme photo](https://iptc.org/standards/photo-metadata/custom-metadata-panel/), et conseille de l’utiliser dans Bridge. Voici ses étapes, avec les noms de menus en anglais :

1. Dans l’application Creative Cloud, va dans **Stock and Marketplace**, puis **Plugins**, et cherche « Custom Metadata ».
2. Dans Bridge, ouvre **Window > Extensions > Custom Metadata** et sélectionne ton image.
3. Trouve **Digital Source Type** et choisis la valeur dans sa liste.

Passe ensuite le fichier fini dans le lecteur. Si le champ est vide ou affiche une autre valeur, ne le mets pas encore en ligne.

Pas d’Adobe ? Envoie la section suivante à la personne qui prépare tes images ou qui gère ta boutique.

### Avec un script

Enregistre ceci sous le nom `label.xmp` et change le dernier mot de l’adresse si ton cas est différent :

```xml label.xmp
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about=""
      xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"
      Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/compositeSynthetic"/>
  </rdf:RDF>
</x:xmpmeta>
```

Pour le mot-clé d’Amazon, remplace le `/>` qui ferme ce bloc par ces lignes :

```xml Le mot-clé d’Amazon pour les personnes créées par IA
      xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:subject><rdf:Bag><rdf:li>contains-synthetic-performer</rdf:li></rdf:Bag></dc:subject>
    </rdf:Description>
```

Pour un WebP déjà finalisé, l’outil [webpmux](https://developers.google.com/speed/webp/docs/webpmux) de Google ajoute ce bloc sans toucher à l’image. La seconde ligne le relit :

```bash Ajouter la valeur à un WebP et la relire
webpmux -set xmp label.xmp product.webp -o product-labelled.webp
webpmux -get xmp product-labelled.webp -o check.xmp
```

Pour un JPEG, ajoute-le au moment où tu enregistres l’image redimensionnée, ici avec Python et Pillow :

```python Redimensionner un JPEG et y écrire la valeur
from pathlib import Path
from PIL import Image, ImageOps

label = Path("label.xmp").read_bytes()
photo = ImageOps.exif_transpose(Image.open("product.jpg"))
photo.thumbnail((1600, 1600))
photo.save("product-labelled.jpg", quality=90, xmp=label,
           icc_profile=photo.info.get("icc_profile"))

print(Image.open("product-labelled.jpg").info["xmp"].decode())
```

Nous avons exécuté ces blocs sur une image de test, et la valeur est ressortie intacte. Ils remplacent toute autre donnée XMP du fichier, comme une ligne de crédit : ajoute la tienne à `label.xmp` si tu en as besoin.

Certains générateurs signent aussi le fichier avec des Content Credentials (C2PA). Un nouvel enregistrement peut supprimer cette signature, et tu ne peux pas la réécrire à la main. Google te demande de ne pas la supprimer : garde donc l’original et, quand c’est possible, utilise l’export de l’outil lui-même.

## Pourquoi la balise d’IA disparaît-elle à l’export ?

Parce que beaucoup d’outils suppriment les métadonnées quand ils redimensionnent ou convertissent, sauf si tu leur demandes de les garder. Nous avons dessiné une table toute simple, écrit `trainedAlgorithmicMedia` dans le fichier, puis passé ce fichier dans cinq outils courants. Avec leurs réglages par défaut, quatre ont perdu la valeur.

| Outil           | Par défaut | Comment la garder                                                                              |
| --------------- | ---------- | ---------------------------------------------------------------------------------------------- |
| sharp (Node)    | Perdue     | Ajoute `.keepMetadata()`                                                                       |
| Pillow (Python) | Perdue     | Passe `xmp=` à l’enregistrement d’un JPEG ou d’un WebP, comme ci-dessus                        |
| cwebp           | Perdue     | Ajoute `-metadata all`, ou `-metadata xmp` pour laisser de côté les données EXIF de l’appareil |
| ffmpeg          | Perdue     | `-map_metadata 0` ne l’a pas gardée non plus. Écris la valeur après                            |
| sips (macOS)    | Gardée     | Rien à faire                                                                                   |

C’est un réglage par défaut, et [sharp](https://sharp.pixelplumbing.com/api-output/) comme [cwebp](https://developers.google.com/speed/webp/docs/cwebp) le documentent. Garder la balise a ajouté moins de 1 Ko à chaque fichier.

![Trajet d’une image du générateur à la fiche produit : un export peut effacer la valeur, on l’écrit donc en dernier](diagram:metadata-export-path "Schéma : redimensionner ou convertir peut effacer la valeur. Écris-la en dernier et relis-la sur la page publiée.")

Voici l’ordre qui la conserve :

1. Termine les retouches.
2. Redimensionne et convertis.
3. Écris la valeur : c’est la dernière opération sur le fichier.
4. Mets-le en ligne.
5. Copie l’adresse de l’image depuis la fiche produit publiée et colle-la dans le lecteur de l’IPTC.

L’étape 5 compte, car ta boutique peut reconvertir l’image. Sur WordPress, cela dépend du serveur : sa documentation indique que la bibliothèque d’images GD [supprime toujours les profils](https://developer.wordpress.org/reference/hooks/image_strip_meta/) quand elle redimensionne, alors que le code pour Imagick, l’autre bibliothèque, [protège le XMP](https://developer.wordpress.org/reference/classes/wp_image_editor_imagick/strip_meta/).

## À quoi penser avant d’utiliser l’IA pour les images de tes fiches produit ?

Réponds à ces cinq questions avant de changer tout un catalogue :

1. **Qu’est-ce qui va changer, le décor ou le produit ?** Si c’est le produit, prends une photo. [Quelles retouches sont sûres](/fr/guides/photo-produit-ia#quelles-retouches-par-ia-sont-sures-pour-une-fiche-produit) les passe en revue une par une.
2. **As-tu une vraie photo** du même article, dans la même finition, pour comparer ? Sinon, [commence par là](/fr/guides/photographie-produit-e-commerce).
3. **Où l’image sera-t-elle publiée ?** Chaque destination a sa ligne plus haut.
4. **Ton export garde-t-il la balise ?** Essaie avec un fichier avant d’en faire cent, quel que soit le générateur, le nôtre compris.
5. **Qui valide l’image, et où est-ce noté ?** Garde l’original, la version publiée, la date, la valeur et l’outil avec son modèle.

Si la même photo doit aussi devenir un modèle 3D, lis [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) avant de la prendre, car l’angle compte. Ce que coûte chaque étape figure sur la page des [tarifs d’Easy Render](/fr/tarifs).

## Quel contrôle qualité prévoir chaque jour pour des images produit générées par IA ?

Il n’existe aucun chiffre officiel. Cela dépend du nombre de nouvelles images qui arrivent ce jour-là, pas de la taille de ton catalogue. Voici la routine que nous te proposons :

- **Une par une :** les images principales, les variantes de couleur et chaque image où l’IA a dessiné le produit. Sers-toi de [ce contrôle visuel](/fr/guides/photo-produit-ia#comment-verifier-une-image-d-ia-avant-de-la-publier).
- **Un échantillon :** les images où la même recette n’a changé que le fond.
- **Toutes, par script :** la valeur est bien dans les métadonnées, et la mention est là où elle est due.

Pour l’échantillon, regarde 59 images prises au hasard si tu veux 95 % de chances de repérer un défaut qui touche une image sur 20. Pour une sur 50, il en faut 149. Avec de petits lots, il est plus simple de tout regarder, et une seule mauvaise image suffit pour bloquer le lot.

## Quels problèmes reviennent avec les mentions d’IA, et comment les régler ?

| Ce que tu vois                                                         | Cause probable                                                    | Que faire                                                      |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------- |
| Le fichier avait la valeur, l’image publiée ne l’a plus                | Un redimensionnement, une conversion ou ta boutique l’a supprimée | Écris-la en dernier, puis relis l’image depuis la page publiée |
| Un lecteur affiche « aucune donnée », mais tu as bien écrit la valeur  | Il ne regarde que l’EXIF, et ce champ se trouve dans le XMP       | Utilise le lecteur de l’IPTC                                   |
| Le champ indique « généré par IA »                                     | Quelqu’un a tapé du texte libre                                   | Remplace-le par l’adresse complète de la valeur                |
| Toutes les images du lot sont marquées comme entièrement créées par IA | Une seule valeur appliquée à tout                                 | Choisis-la par type d’image, avec le premier tableau           |
| Google refuse l’image principale à cause d’un texte                    | Texte promotionnel ou filigrane sur la photo                      | Enlève-le. Une mention d’IA peut rester, loin des bords        |
| La valeur a disparu quand tu as supprimé la localisation               | Toutes les métadonnées ont été effacées                           | N’enlève que les données privées et garde la valeur d’IA       |

## FAQ

### Une photo détourée compte-t-elle comme une image générée par IA ?

Pas en soi : les lignes directrices rangent la suppression d’un fond parmi les retouches standard que les outils d’IA n’ont pas à marquer (point 92). Si l’outil génère ensuite un nouveau fond, utilise `compositeSynthetic`. Un [fond blanc](/fr/guides/photos-produit-fond-blanc) qui se trouvait devant ton appareil n’a besoin d’aucune valeur d’IA.

### Faut-il une mention sur les images d’IA créées avant août 2026 ?

Selon les lignes directrices, les hypertrucages créés avant le 2 août 2026 n’ont pas à être étiquetés rétroactivement, mais elles y encouragent si l’effort reste raisonnable (point 154). Les règles des plateformes sont à part : Google Merchant Center demande les métadonnées pour toutes les images d’IA générative, sans mentionner d’exception pour les anciennes.

### Puis-je publier une image d’IA inexacte si j’ajoute une mention ?

Non : la mention dit comment l’image a été faite, elle ne la rend pas vraie. Si la couleur, la forme ou le nombre de pièces ne correspond pas, l’acheteur est quand même trompé sur ce qu’il achète. Amazon exige aussi que chaque image représente fidèlement le produit, alors utilise plutôt une vraie photo.

### Ma boutique est hors de l’UE : la mention me concerne-t-elle ?

C’est possible. Les lignes directrices visent une entreprise d’un autre pays qui prévoit que ses images d’IA seront utilisées dans l’Union, et citent en exemple la publication d’un hypertrucage sur l’internet accessible dans le monde entier (point 13). Ton pays peut avoir des règles que nous ne traitons pas ici, et celles des plateformes s’appliquent où que tu vendes.
