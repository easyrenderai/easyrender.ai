---

group: "compress-glb"
topic: formats
title: "Compresser un GLB sans perdre les détails utiles"
description: "Compresser un GLB pas à pas : trouve si la géométrie ou les textures l’alourdissent, réduis cette partie et vérifie le fichier dans la même visionneuse."
date: 2026-11-28
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "compresser un GLB"
cta: "Transforme une photo produit en GLB, vérifie d’abord l’aperçu gratuit des angles, puis compresse le fichier terminé en suivant les étapes de ce guide."
---

Pour compresser un GLB sans perdre les détails utiles, trouve d’abord ce qui l’alourdit. Réduis les textures si les images dominent, ou simplifie et compresse la géométrie si c’est le maillage. Exporte une copie, compare les deux fichiers dans la même visionneuse, et ne garde la plus légère que si arêtes et détails de surface tiennent encore.

![Illustration d’un clavier compact, la moitié gauche en vrai plastique et la moitié droite en argile grise mate sous un maillage filaire blanc qui se simplifie vers le bord, sur fond sombre](/blog/illustrations/compress-glb/hero.webp "Illustration, pas un résultat Easy Render : un clavier dessiné moitié en plastique, moitié en maillage d’argile qui perd des triangles vers un côté.")

## Qu’est-ce qui rend un fichier GLB lourd ?

Un GLB contient deux types de données lourdes : la géométrie et les images. La géométrie, c’est la liste des sommets et des triangles, stockée en nombres bruts sauf si une extension de compression est utilisée. Les images sont les textures, en général des fichiers JPEG, PNG ou WebP placés dans le GLB.

Une géométrie non compressée coûte environ 100 octets par triangle dans un export courant. Dans nos tests sous Blender 5.2.3, un vase en grès portait 1 702 680 octets de géométrie pour 16 708 triangles, soit environ 102 octets chacun. Retirer 8 114 triangles d’une table basse a fait gagner 824 112 octets, là encore environ 102 octets par triangle.

Cet ordre de grandeur sert avant même d’ouvrir un outil. Un modèle de 100 000 triangles porte à lui seul environ 10 Mo de géométrie, soit déjà tout le budget que [Scene Viewer de Google](https://developers.google.com/ar/develop/scene-viewer?hl=fr) recommande pour l’AR sur Android.

Les textures sont le cas inverse. Le même vase avait une seule texture de couleur WebP de 1024 pixels, de 28 466 octets, moins de 2 % du fichier. Un PNG de 4096 pixels de la même surface peut peser plusieurs mégaoctets, et ce sont alors les images qui dominent.

| Partie du GLB                     | Ce qui fait sa taille                          | Première correction type                          |
| --------------------------------- | ---------------------------------------------- | ------------------------------------------------- |
| Géométrie                         | Nombre de triangles, environ 100 octets chacun | Simplifier, puis compresser avec Draco ou Meshopt |
| Texture de couleur                | Taille en pixels et format d’image             | Ramener à 2048 ou 1024, puis WebP ou JPEG         |
| Cartes de rugosité et de normales | Nombre de cartes et leur taille en pixels      | Les réduire davantage que la carte de couleur     |
| Animation                         | Images clés par seconde et nœuds animés        | Rééchantillonner l’animation, ou la retirer       |

## Comment savoir ce qui domine dans ton fichier ?

Ouvre le fichier dans un outil qui en liste les parties, avant de modifier quoi que ce soit. La visionneuse 3D gratuite d’Easy Render, une page en anglais, affiche sous le modèle les triangles, les sommets, les matériaux, les textures et le poids du fichier, et elle ouvre aussi les fichiers compressés.

En ligne de commande, `gltf-transform inspect model.glb` de [glTF Transform](https://gltf-transform.dev/cli) affiche chaque maillage et chaque texture avec sa taille. Additionne la taille des textures et compare-la au total.

Notre règle : si les textures pèsent plus de la moitié du fichier, commence par elles. Sinon, commence par la géométrie, car le travail sur les textures fera à peine bouger le chiffre.

## Qu’a changé la simplification d’un modèle ?

Nous avons importé notre table basse dans Blender 5.2.3 et l’avons exportée deux fois avec les mêmes réglages GLB. Un modificateur Decimate à 0,5 a fait passer de 16 228 à 8 114 triangles. Les deux exports sont passés de 1 687 180 à 863 068 octets, soit environ 49 % de moins.

Ce sont les poids des deux exports Blender. Le GLB de notre site utilise un encodage préparé à part : c’est donc une autre base de comparaison.

![Export de référence](/blog/figures/compress-glb/coffee-baseline-quarter.jpg "Export de référence : 16 228 triangles, rouvert dans Blender.")
![Même caméra après simplification](/blog/figures/compress-glb/coffee-decimated-quarter.jpg "Export simplifié : 8 114 triangles, rendu avec la même caméra et les mêmes lumières.")

Deux fois moins de triangles ont presque divisé le fichier par deux, ce qui confirme que la géométrie était la partie lourde. Le plateau rond a gardé son contour : ce modèle avait des triangles en trop. Une chaise à fins barreaux aurait moins de marge, car chaque barreau a besoin de ses triangles pour rester rond.

Où garder la géométrie et quoi confier aux textures, pièce par pièce, est traité dans [low poly ou high poly](/fr/guides/low-poly-vs-high-poly).

## Comment simplifier la géométrie dans Blender ?

1. Ouvre le GLB et enregistre une copie modifiable du projet.
2. Sélectionne l’objet, ajoute un modificateur Decimate et choisis Collapse. Dans notre comparaison, nous avons utilisé un ratio de 0,5.
3. Fais tourner le résultat et inspecte le bord et les supports. Applique le modificateur sur la copie de livraison avant d’exporter.
4. Exporte un nouveau GLB avec les mêmes réglages que la référence. Rouvre les deux fichiers dans la visionneuse cible et compare poids de transfert et géométrie.

Le [manuel de Blender sur le modificateur Decimate](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html) décrit les deux autres modes. Collapse convient à la plupart des modèles produit, parce qu’il retire d’abord les triangles là où la surface est plane.

La même étape se fait en ligne de commande avec `gltf-transform simplify model.glb out.glb --ratio 0.5`. Simplifier ne fait que réduire le nombre de triangles. Chacun coûte toujours ses 100 octets tant que tu ne compresses pas aussi la géométrie.

## Comment compresser la géométrie restante ?

Deux extensions glTF stockent les sommets dans beaucoup moins d’octets. Draco, `KHR_draco_mesh_compression`, donne les fichiers les plus petits. Meshopt, `EXT_meshopt_compression`, produit des fichiers un peu plus gros mais se décode plus vite sur téléphone.

Dans glTF Transform, il suffit d’une commande pour chacune : `gltf-transform draco model.glb out.glb` ou `gltf-transform meshopt model.glb out.glb`. Nos mesures sur une table de chevet de 69 910 triangles sont dans [fichier GLB : l’ouvrir, le vérifier, l’alléger](/fr/guides/fichier-glb), où Draco a retiré 82 % du poids.

Les deux exigent une visionneuse capable de les décoder. Le model-viewer de Google et three.js lisent les deux, alors que la documentation de Scene Viewer ne cite ni l’une ni l’autre. Quand un fichier doit s’ouvrir partout, garde une copie simple à côté de la version compressée.

## Comment réduire les textures sans perdre le fil du bois ?

Redimensionne d’abord, change de format ensuite. Une texture de 4096 pixels montre rarement plus de détails sur un écran de téléphone qu’une texture de 2048, et le fichier tombe à environ un quart. Dans glTF Transform : `gltf-transform resize model.glb out.glb --width 2048 --height 2048`.

Convertis ensuite les images avec `gltf-transform webp out.glb small.glb`, qui écrit l’extension `EXT_texture_webp`. Le WebP est en général bien plus léger que le PNG pour des photos de bois, de tissu ou de pierre. Ne garde le PNG que pour les cartes qui ont besoin d’une transparence gérée par la visionneuse.

Le poids du fichier n’est que la moitié du coût d’une texture. Une fois chargée, une texture est décodée en mémoire graphique à 4 octets par pixel, quel que soit son format d’origine.

| Taille de la texture | Décodée en mémoire | Avec mipmaps (environ un tiers de plus) |
| -------------------- | ------------------ | --------------------------------------- |
| 1024 × 1024          | 4 Mo               | 5,3 Mo                                  |
| 2048 × 2048          | 16 Mo              | 21,3 Mo                                 |
| 4096 × 4096          | 64 Mo              | 85,3 Mo                                 |

La texture de notre vase pesait 28 466 octets sur le disque et 4 Mo une fois décodée. L’[extension KHR_texture_basisu](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_texture_basisu) garde les textures compressées jusque dans la mémoire graphique, ce qui compte sur les téléphones anciens quand une page affiche plusieurs modèles.

## Comment choisir l’optimisation suivante ?

| Ce qui domine                           | Premier changement                                                        | Comment vérifier                                          |
| --------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------- |
| Les images                              | Réduire les dimensions des textures ou choisir un encodage pris en charge | Vérifier le grain et la matière dans la visionneuse cible |
| Les buffers de maillage                 | Simplifier une nouvelle copie et la comparer à la source                  | Inspecter silhouettes, trous et supports fins             |
| Plusieurs objets répètent des matériaux | Fusionner les matériaux identiques dans une copie de livraison            | Comparer le rendu et le poids de transfert réel           |
| Une visionneuse web refuse le fichier   | Vérifier les extensions prises en charge avant de toucher la géométrie    | Rouvrir sur la page et l’appareil cibles                  |

Pour un premier passage rapide en une seule commande, `gltf-transform optimize model.glb out.glb --texture-compress webp` enchaîne plusieurs de ces étapes. Vérifie le résultat avec autant de soin qu’un passage manuel.

## Que vérifier avant de publier ?

| Symptôme                          | Action suivante                                                   |
| --------------------------------- | ----------------------------------------------------------------- |
| Les étiquettes deviennent floues  | Rétablir la résolution des textures avant de toucher la géométrie |
| Les arêtes bougent près des pieds | Réduire la force de la simplification                             |
| Le nouveau fichier ne s’ouvre pas | Vérifier les extensions requises et le rapport du validateur      |
| Les courbes paraissent facettées  | Réexporter avec les normales, ou moins simplifier                 |

Lance le [glTF Validator](https://github.com/KhronosGroup/glTF-Validator) sur le nouveau fichier, puis ouvre-le sur la vraie page et sur un téléphone. Fais-le tourner lentement et regarde les détails sur lesquels un acheteur zoomerait : une poignée, une couture, une étiquette imprimée.

Si ta page n’a pas encore de visionneuse, le guide pour [afficher un modèle 3D sur ta propre page](/fr/guides/integrer-modele-3d-site-web) te donne le code à coller et explique les messages d’erreur du navigateur quand le modèle ne se charge pas.

L’emballage n’est pas une étape de compression. Un GLB et le même modèle en fichiers glTF séparés pèsent presque pareil, comme le montre [GLB ou glTF](/fr/guides/glb-vs-gltf) avec un vase.

Si tu cherches encore comment obtenir un modèle, [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les méthodes. Easy Render construit un GLB et un USDZ à partir d’une photo produit, plus des exports OBJ, FBX et BLEND, avec un aperçu gratuit des angles avant de dépenser des crédits ; le prix du modèle terminé figure sur la [page des tarifs d’Easy Render](/fr/tarifs).

## FAQ

### Quel poids viser pour un GLB ?

Pars de la limite d’import de ta destination et fixe un budget de téléchargement pour la vraie page et le vrai appareil. Compare le temps avant interaction et la lisibilité des détails qui comptent. Notre export allégé mesuré passait sous le mégaoctet, mais d’autres produits et d’autres textures demandent leur propre test.

### Moins de triangles, est-ce toujours moins d’octets ?

Le nombre de triangles indique la quantité de géométrie, mais les textures et l’encodage des buffers jouent aussi sur le poids. Si les images représentent l’essentiel des octets, commence par elles. Compare les téléchargements complets avant et après, avec les mêmes réglages d’export, et inspecte-les dans la même visionneuse.

### Faut-il choisir Draco ou Meshopt ?

Choisis Draco quand le téléchargement le plus léger compte avant tout et que chaque visionneuse visée sait le décoder. Choisis Meshopt quand le modèle doit s’ouvrir vite sur téléphone, car il se décode plus rapidement. Aucun des deux n’est lu partout : garde une copie non compressée pour les plateformes qui demandent un GLB simple.

### Faut-il écraser le fichier source ?

Non : garde la source et une trace des réglages d’export. Teste un fichier de livraison séparé, pour pouvoir rétablir des détails sans refaire le travail de modélisation d’origine. Vérifie le GLB compressé dans la visionneuse de destination réelle, pour confirmer que textures et détails restent nets et complets.
