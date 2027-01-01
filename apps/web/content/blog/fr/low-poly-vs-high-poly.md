---

group: "low-poly-vs-high-poly"
topic: formats
title: "Low poly ou high poly pour une visionneuse 3D produit"
description: "Low poly ou high poly pour un modèle produit ? Garde la géométrie là où elle dessine la silhouette, passe le reste en textures et teste les deux."
date: 2026-12-16
updated: 2026-12-16
author: Jorge Rodríguez
authorType: person
keyword: "low poly vs high poly"
cta: "Pars d’une photo produit, vérifie l’aperçu gratuit des angles, puis teste le GLB terminé en taille galerie et au zoom maximal."
---

Pour une visionneuse 3D produit, utilise un maillage low poly qui garde la géométrie là où la silhouette change : pieds, poignées, bords et ouvertures. Passe le relief léger dans une normal map et laisse le fil du bois dans la texture. Compare ensuite les deux versions en taille galerie et au zoom maximal, sur ton téléphone le plus lent.

![Illustration d’un pot à couvercle à douze pans, la moitié gauche en terre cuite chaude et la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/low-poly-vs-high-poly/hero.webp "Illustration, pas un résultat Easy Render : un pot à facettes dessiné moitié dans sa matière finie, moitié sous la forme des quelques grands polygones qui le composent.")

## Quelle différence entre low poly et high poly ?

Un modèle 3D est une surface faite de polygones plats, et une visionneuse produit les dessine tous à chaque image. High poly veut dire beaucoup de petites faces, comme en produisent une sculpture numérique, un scan ou un export CAO. Low poly veut dire moins de faces, plus grandes, choisies pour que la forme reste lisible.

Les deux termes sont relatifs. Une chaise de 20 000 triangles est low poly à côté d’un scan de deux millions de triangles, et high poly à côté d’un objet de jeu vidéo. Ce qui compte, c’est que le nombre convienne à l’écran, à l’appareil et à la distance d’où l’acheteur regarde.

En pratique, un produit a souvent les deux. La version high poly est la source que tu conserves, la version low poly le fichier que tu publies. Le détail passe de l’une à l’autre par les textures, ce qui rend le choix moins radical qu’il n’y paraît.

## Combien de triangles une visionneuse produit supporte-t-elle ?

Aucune norme ne fixe un chiffre unique, mais les plateformes qui ouvrent des modèles produit publient des recommandations. Voici les chiffres trouvés dans leur propre documentation, vérifiés le 2 décembre 2026.

| Destination               | Recommandation de géométrie                                 | Textures et fichier                      |
| ------------------------- | ----------------------------------------------------------- | ---------------------------------------- |
| Google Scene Viewer       | 100 000 triangles recommandés, 30 000 à 50 000 dans l’idéal | 2 048 × 2 048 au plus, 10 Mo recommandés |
| Apple AR Quick Look       | 100 000 polygones recommandés                               | Un jeu de textures en 2 048 × 2 048      |
| Médias produit 3D Shopify | Aucun chiffre de triangles publié                           | GLB d’environ 4 Mo, 15 Mo au plus        |

Les [exigences de fichier de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr) donnent la fourchette de triangles et la taille de 10 Mo, et son validateur traite les fichiers de plus de 15 Mo comme une erreur.

Un ingénieur Apple a confirmé sur les [forums développeurs d’Apple](https://developer.apple.com/forums/thread/693867) que la recommandation de 100 000 polygones vaut toujours pour AR Quick Look, pour que les anciens iPhone chargent bien le modèle.

Le [cahier des charges des modèles 3D de Shopify](https://help.shopify.com/fr/manual/products/product-media/expert-3d-model) fixe la taille du fichier mais pas le nombre de polygones. Comme la géométrie et les textures partagent ce budget, le nombre de triangles que tu peux te permettre dépend du poids de tes images.

Nos deux modèles publics de démonstration restent largement dans les recommandations de Google et d’Apple. La table basse compte 16 228 triangles et la table de chevet 69 910, chacune avec un seul matériau. Ce sont des objets différents : aucun de ces chiffres n’est une cible pour le tien.

## Quel détail doit rester en géométrie ?

Pose d’abord une question : ce détail change-t-il la silhouette sous un angle que l’acheteur peut atteindre ? Si oui, il doit rester dans le maillage. Une texture peut imiter une surface, mais elle ne peut pas déplacer un bord sur le fond.

![Schéma de décision : un détail qui change la silhouette reste en géométrie ; un relief qui accroche la lumière va dans une normal map ; un motif plat reste dans la texture de couleur](diagram:geometry-or-texture "Où doit vivre un détail. La silhouette d’abord, puis la lumière, puis la couleur.")

Le relief qui ne touche pas la silhouette, comme une couture, une rainure sculptée ou une surpiqûre, va dans une normal map. La [spécification glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) définit cette carte comme une texture de normales en espace tangent : la visionneuse courbe l’éclairage sur une face plate sans ajouter un seul triangle.

Le motif pur, comme le fil du chêne, un tissu imprimé ou les veines du marbre, n’a besoin ni de l’un ni de l’autre. Il vit dans la texture de couleur de base, et sa netteté dépend des pixels de la texture, pas du maillage.

Les parties rondes sont les premières à trahir un low poly. Un bord circulaire est dessiné en segments droits, et le nombre nécessaire dépend de la taille à laquelle il apparaît à l’écran.

![Trois contours du même bord rond dessinés avec 8, 16 et 48 segments droits](diagram:silhouette-segments "Le même bord avec 8, 16 et 48 segments. Les angles se voient à 8 ; au-delà de 16, le contour ne change que si l’on zoome.")

Dépense tes segments sur ce que l’acheteur voit de profil : le bord d’un bol, la courbe d’un accoudoir, un plateau de table rond. Un dessous plat ou l’intérieur d’un tiroir qui ne s’ouvre jamais peut perdre la plupart de ses faces.

## Comment réduire un modèle high poly, étape par étape ?

Dans Blender, c’est le modificateur Decimate qui fait la réduction, et le [manuel de Blender sur Decimate](https://docs.blender.org/manual/fr/latest/modeling/modifiers/generate/decimate.html) décrit ses trois modes. Le modificateur affiche le nombre de faces restantes, le chiffre à noter pour chaque version. Les noms de réglages de ce guide sont ceux de l’interface anglaise de Blender, installée par défaut.

1. **Enregistre une copie.** Garde le fichier high poly intact. Chaque réduction se fait sur un duplicata.
2. **Commence par Collapse.** Ajoute Decimate, choisis Collapse et démarre avec un Ratio de 0,5, qui garde la moitié des faces. Active Symmetry pour les produits symétriques sur un axe, afin que les deux côtés perdent du détail de la même façon.
3. **Protège la silhouette.** Mets les arêtes des poignées, des bords et des extrémités de pieds dans un vertex group, sélectionne-le dans le modificateur et baisse Factor. Ces parties gardent alors plus de triangles.
4. **Utilise Planar pour les panneaux plats.** Un côté de meuble ou un plateau se réduit mieux en mode Planar. Monte Angle Limit progressivement et règle Delimit sur Seam et UVs, pour que les coutures de texture survivent.
5. **Inspecte, puis applique.** Fais tourner le résultat en Material Preview à côté de l’original, applique le modificateur et exporte le GLB low poly.

Un-Subdivide, le troisième mode, ne convient qu’aux maillages construits sur une grille régulière, comme un modèle subdivisé et jamais retouché. Le manuel prévient que des retouches après subdivision donnent des résultats inattendus.

Sans Blender, la [fonction simplify de glTF Transform](https://gltf-transform.dev/modules/functions/functions/simplify) fait la même chose sur un GLB en ligne de commande. Elle vise un ratio cible et s’arrête plus tôt dès qu’un seuil d’erreur est dépassé, et sa documentation recommande une étape de soudure (weld) avant.

## Comment transférer le détail du high poly vers les textures ?

Le baking copie ce que la surface high poly fait de la lumière sur une image que le maillage low poly peut porter. Dans Blender, c’est le panneau Bake de Cycles, documenté dans le [manuel de Blender sur le baking](https://docs.blender.org/manual/fr/latest/render/cycles/baking.html).

1. **Déplie le maillage low poly.** Le baking demande une UV map et un nœud Image Texture contenant une image vide comme cible.
2. **Sélectionne les deux objets.** Le modèle high poly d’abord, puis le low poly en dernier pour qu’il soit actif.
3. **Fais le bake de la passe Normal.** Règle Bake Type sur Normal, Normal Space sur Tangent, et active Selected to Active.
4. **Corrige les bords avec une cage.** Si la surface high poly traverse la low poly, active Cage et augmente Cage Extrusion jusqu’à ce que les artefacts disparaissent sur les bords.

L’espace tangent est celui par défaut de Blender et celui qu’attend le glTF : l’image obtenue peut aller directement dans le matériau exporté. Branche-la via un nœud Normal Map et règle l’image sur Non-Color, comme dans [exporter un GLB depuis Blender](/fr/guides/exporter-glb-blender).

## Qu’a changé la moitié des triangles en moins sur une table ?

Nous avons importé la table à manger Easy Render dans Blender 5.2.3 et l’avons exportée deux fois avec les mêmes réglages GLB.

La seconde copie avait un Decimate Collapse au Ratio de 0,5, qui l’a fait passer de 11 890 à 5 944 triangles. Le fichier n’est passé que de 4 935 920 à 4 332 500 octets, car une texture de 3,7 Mo en fait l’essentiel.

![Vue de côté de l’export de la table à manger à 11 890 triangles : un plateau et une ceinture en bois sombre sur quatre pieds carrés](/blog/figures/low-poly-vs-high-poly/table-baseline-side.webp "Rendu Blender 5.2.3 de l’export de référence, 11 890 triangles, vue de côté.")
![La même vue de côté après réduction à 5 944 triangles, avec la même silhouette](/blog/figures/low-poly-vs-high-poly/table-decimated-side.webp "L’export réduit, 5 944 triangles, avec la même caméra et la même lumière.")

De côté, les deux rendus sont difficiles à distinguer. Le bord du plateau, la ceinture, les pieds carrés et le fil du bois tiennent, car le fil vit dans la texture et les faces plates et droites gardent leur forme avec très peu de triangles.

Ce résultat vaut pour cette forme. Une chaise aux fins barreaux tournés a moins de marge, car chaque barreau a besoin de son propre anneau de segments pour rester rond, et le même Ratio les aplatirait bien avant de toucher l’assise.

Sur cette table, diviser les triangles par deux a à peine changé le poids à télécharger, car la texture fait l’essentiel du fichier. Que faire de la texture est expliqué dans [compresser un GLB](/fr/guides/compresser-glb).

## Comment choisir entre les deux versions ?

Fixe les objectifs avant de comparer, et mesure chacun de la même façon pour les deux fichiers. Trois objectifs couvrent la plupart des fiches produit : la silhouette tient, le modèle s’ouvre assez vite et il tourne sans saccade.

| Objectif               | Comment le mesurer                                                     | Garde le fichier le plus léger si                  |
| ---------------------- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| La silhouette tient    | Même caméra en taille galerie et au zoom maximal, de face et de profil | Aucune facette ni ouverture refermée n’est visible |
| Il s’ouvre vite        | Temps avant de pouvoir le tourner, sur ton téléphone le plus lent      | Il est nettement plus rapide, pas juste plus petit |
| Il tourne sans à-coups | Fais-le tourner dix secondes en guettant les images perdues            | Les deux tournent bien, ou lui seul                |
| La surface est juste   | Compare fil du bois, coutures et étiquettes au zoom maximal            | Normal map et texture de couleur portent le détail |

Ouvre les deux fichiers dans la visionneuse 3D en ligne d’Easy Render, qui affiche triangles, matériaux, textures et poids du fichier sous le modèle : tu notes les chiffres et l’aspect au même endroit. Refais ensuite le test de silhouette dans la visionneuse qu’utilise vraiment ta boutique, sous son propre éclairage.

Quand aucun fichier ne gagne nettement, garde le plus lourd et ne réduis que les parties cachées. Un peu plus de géométrie coûte peu sur un téléphone récent ; un bord visiblement facetté coûte de la confiance à chaque visite.

## Qu’est-ce qui coince quand on réduit un maillage, et comment le corriger ?

| Symptôme                                     | Cause probable                                               | Correction                                                                     |
| -------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Un bord rond montre des angles               | Trop peu de segments sur une courbe vue de profil            | Augmenter le Ratio, ou protéger le bord avec un vertex group                   |
| Les faces paraissent plates et anguleuses    | Normales absentes ou passées en plat après réduction         | Shade Smooth, exporter les normales, revérifier dans la visionneuse            |
| L’ouverture d’une poignée se referme         | Collapse a fusionné les arêtes autour du trou                | Baisser l’intensité à cet endroit avec un vertex group, ou réduire par parties |
| Les coutures de texture cassent ou s’étirent | Coutures UV dissoutes par le mode Planar                     | Régler Delimit sur Seam et UVs et réduire à nouveau                            |
| Le relief baké paraît inversé                | Normal map faite pour l’autre convention du canal vert       | Inverser le canal vert de l’image de normales                                  |
| Le fichier reste lourd après réduction       | Les textures, pas les triangles, font l’essentiel des octets | Redimensionner ou convertir les textures avant de couper plus de géométrie     |

La ligne des normales compte plus qu’il n’y paraît. La spécification glTF prévoit que, si un fichier ne contient pas de normales, les visionneuses calculent des normales plates : un fichier exporté sans elles paraît facetté quel que soit son nombre de triangles.

Pour la ligne des textures, [le guide du fichier GLB](/fr/guides/fichier-glb) montre comment les octets d’un vrai fichier se répartissent entre images et géométrie.

## Où se place un modèle créé à partir d’une photo ?

Si tu n’as pas encore de modèle, la source peut être une photo produit plutôt qu’une sculpture. Easy Render construit un GLB et un USDZ à partir de cette photo, avec l’OBJ, le FBX et le BLEND en exports supplémentaires, et tu vérifies un aperçu gratuit du produit sous tous les angles avant de dépenser {{renderCredits}} crédits pour le fichier 3D.

L’aperçu demande un compte gratuit, sans carte. Une fois le GLB construit, les mêmes contrôles s’appliquent : ouvre-le dans une visionneuse, regarde la silhouette sous les angles des acheteurs et teste-le sur un téléphone, en réalité augmentée aussi, qui est incluse.

[Comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare toutes les voies, et la [page des tarifs d’Easy Render](/fr/tarifs) liste les packs de crédits.

Pour choisir l’outil d’IA lui-même, [les générateurs de modèles 3D par IA](/fr/guides/meilleurs-generateurs-3d-ia) comparent leurs entrées et leurs exports. Une fois le modèle allégé, [Blender MCP avec Claude](/fr/guides/blender-mcp-claude) le met en scène pour une image, et [les alternatives à Sketchfab](/fr/guides/alternatives-a-sketchfab) aident à le publier hors de ta boutique.

## FAQ

### Existe-t-il une limite standard de polygones pour un modèle produit low poly ?

Il n’existe pas de norme unique. Scene Viewer de Google recommande au plus 100 000 triangles, avec 30 000 à 50 000 comme fourchette idéale, et la recommandation d’Apple pour AR Quick Look tourne aussi autour de 100 000 polygones. Retiens la limite la plus basse parmi tes destinations, puis confirme-la sur ton téléphone le plus lent.

### Que simplifier en premier sur un modèle high poly ?

Commence par les faces que personne ne voit de profil : le dessous, le dos d’un meuble contre un mur, les panneaux plats et les intérieurs cachés. Utilise Decimate Planar sur les zones plates et Collapse ailleurs, en protégeant bords, poignées et bouts de pieds avec un vertex group. Vérifie la silhouette après chaque étape, pas seulement à la fin.

### Une normal map remplace-t-elle la géométrie sur la silhouette ?

Non, une normal map change seulement la façon dont la lumière glisse sur une surface, pour qu’une couture ou une rainure se lise comme un relief. Le bord du modèle sur le fond reste exactement tel que le maillage le dessine. Ce qui change la silhouette sous un angle, comme une poignée ou un bord, reste en géométrie.

### Un modèle low poly sera-t-il moins beau en réalité augmentée ?

Pas si la silhouette tient aux distances qu’utilisent les acheteurs. En réalité augmentée, on s’approche du produit : teste donc la vue la plus proche, pas seulement la vignette de la galerie. Garde des textures détaillées jusqu’à 2 048 pixels, la taille que recommandent Apple et Google, et réserve la géométrie aux parties tournées vers l’acheteur.
