---

group: "obj-vs-fbx"
topic: formats
title: "OBJ ou FBX : ce que contient chaque fichier, quand l’envoyer"
description: "L’OBJ pour un maillage statique que tout logiciel 3D ouvre, le FBX pour le rig, l’animation et les moteurs de jeu. Réglages, test mesuré et vérification."
date: 2026-12-12
updated: 2026-12-12
author: Jorge Rodríguez
authorType: person
keyword: "obj vs fbx"
cta: "Il te faut un modèle produit à envoyer en OBJ ou en FBX ? Importe une photo et vérifie l’aperçu gratuit des angles avant de dépenser des crédits."
---

Envoie un OBJ pour un maillage statique aux matériaux simples, que presque tous les logiciels 3D savent ouvrir. Envoie un FBX quand la livraison comprend un squelette, une animation ou une hiérarchie de pièces, ou quand le destinataire travaille dans un moteur de jeu comme Unity. Dans les deux cas, rouvre la livraison depuis un dossier vide avant de l’envoyer.

![Illustration d’un petit tabouret d’atelier avec une traverse entre les pieds, la moitié gauche peinte en bleu pâle et la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/obj-vs-fbx/hero.webp "Illustration, pas un résultat Easy Render : un tabouret dessiné moitié avec sa peinture, moitié avec le maillage que transportent les deux formats.")

Les noms de menus et de réglages de ce guide sont ceux de l’interface anglaise de Blender, installée par défaut. Si tu utilises Blender en français, les options se trouvent aux mêmes endroits.

## Que contient chaque format ?

L’OBJ est une simple liste en texte de sommets et de faces, avec les matériaux dans un fichier MTL à part. Le [manuel de Blender sur l’OBJ](https://docs.blender.org/manual/fr/5.2/files/import_export/obj.html) le présente comme un format texte répandu, limité à la géométrie et aux matériaux de base, et liste ce qu’il laisse de côté : armatures, lumières, caméras, empties, parentés et transformations.

Le FBX est un format de scène binaire. La [page du manuel de Blender sur le FBX](https://docs.blender.org/manual/fr/5.2/files/import_export/fbx_legacy.html) le décrit comme très utilisé pour échanger des données 3D entre logiciels, surtout des personnages animés et des scènes complexes, et cite Maya, 3ds Max, Cinema 4D, Unity et Unreal Engine parmi les programmes qui le lisent.

| Ce que tu dois envoyer                     | OBJ                                        | FBX                                                 |
| ------------------------------------------ | ------------------------------------------ | --------------------------------------------------- |
| Maillage, UV et normales                   | Oui                                        | Oui                                                 |
| Matériaux                                  | Dans un fichier texte MTL séparé           | Dans le fichier, convertis depuis les nœuds Blender |
| Images de texture                          | Fichiers séparés désignés par le MTL       | Fichiers séparés, ou intégrés au FBX                |
| Objets parents et enfants, transformations | Non                                        | Oui                                                 |
| Squelette et animation                     | Non ; Blender peut écrire un OBJ par image | Oui, animation précalculée comprise                 |
| Ce qu’on peut lire sans logiciel 3D        | Tout : c’est du texte                      | Peu de chose : Blender l’écrit en binaire           |

![Une livraison OBJ en trois parties, la géométrie en texte, le fichier de matériaux MTL et un dossier d’images séparées qui doit rester à côté, face à une livraison FBX en un seul fichier binaire avec ses images intégrées, qui transporte maillage, matériaux, hiérarchie, squelette et animation](diagram:obj-fbx-packages "Ce que le destinataire décompresse. Un OBJ, ce sont trois éléments qui ne marchent qu’ensemble ; un FBX peut voyager en un seul fichier.")

## Lequel envoyer ?

Demande au destinataire ce qu’il va faire du modèle, puis choisis parmi ces cas.

- **Un produit statique pour un rendu ou une scène 3D :** les deux conviennent. L’OBJ est le choix le plus sûr quand tu ne connais pas le logiciel d’arrivée, car presque tous les programmes 3D l’importent.
- **Un moteur de jeu :** le FBX. Le [manuel de Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) lit les deux, mais précise que Unity s’appuie sur le FBX pour sa chaîne d’import interne et en fait la bonne pratique.
- **Tout ce qui est riggé ou animé :** le FBX, puisque l’OBJ n’a ni squelette ni courbes d’animation.
- **Une fiche produit, une boutique ou la réalité augmentée :** ni l’un ni l’autre. Envoie un GLB, comme l’explique notre guide sur le [fichier GLB](/fr/guides/fichier-glb), avec un USDZ pour l’iPhone, comme le détaille [GLB ou USDZ](/fr/guides/glb-vs-usdz).
- **Un plan dans SketchUp 2024 ou plus récent :** le GLB s’importe directement, comme l’explique [importer un meuble 3D en GLB dans SketchUp](/fr/guides/importer-des-meubles-3d-sketchup).

Notre avis pour les meubles et la déco : l’OBJ pour un designer ou un infographiste qui l’a demandé, le FBX pour les moteurs et tout ce qui bouge, le GLB pour tout ce que voit un acheteur.

## Qu’avons-nous mesuré sur le même modèle ?

Nous avons converti une table de chevet Easy Render, un GLB de 1 302 804 octets, avec le script de conversion qui produit les téléchargements OBJ et FBX d’Easy Render, lancé en local dans Blender 5.2.3 LTS. Nous avons ensuite placé chaque téléchargement dans son propre dossier vide et l’avons rouvert dans une scène Blender vierge.

| Livraison   | Fichiers reçus                                      | Poids                                             | Une fois rouvert                                |
| ----------- | --------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------- |
| OBJ, en zip | `model.obj`, `model.mtl`, `textures/` avec 2 images | OBJ de 7 638 332 octets ; zip de 2 199 637 octets | 69 910 triangles, texture de couleur de 1024 px |
| FBX         | `model.fbx` avec ses images intégrées               | 2 850 204 octets                                  | 69 910 triangles, texture de couleur de 1024 px |

L’OBJ en texte est le plus gros fichier isolé, presque trois fois le FBX, mais il se compresse bien : le zip avec toutes les textures pesait moins que le FBX. Mesure tout le paquet que le destinataire télécharge, pas seulement le fichier principal.

![Deux rendus Blender de la même table de chevet en bois sombre à deux tiroirs, avec la même caméra et la même lumière, rouverte depuis la livraison OBJ à gauche et depuis la livraison FBX à droite](/blog/figures/obj-vs-fbx/reopen-pair.webp "Rendus des deux livraisons rouvertes d’une même table de chevet Easy Render. À gauche, l’OBJ avec son MTL et son dossier de textures. À droite, le FBX avec ses images intégrées. Mêmes triangles, même texture de couleur.")

L’orientation est arrivée de deux façons différentes. L’importeur OBJ a redressé la table en ajoutant une rotation de 90 degrés à l’objet, alors que le FBX est arrivé avec la rotation déjà appliquée au maillage. Les deux avaient l’air identiques, mais un script qui lit la rotation de l’objet verrait deux valeurs différentes.

## Comment exporter un OBJ pour que les textures arrivent ?

La plupart des livraisons OBJ cassées ont perdu le lien entre le MTL et les images. La [spécification MTL](https://paulbourke.net/dataformats/mtl/) définit `map_Kd` comme la ligne qui relie une texture de couleur au matériau : sans elle, le destinataire voit un modèle gris ou blanc uni.

1. **Extrais d’abord les images.** Un modèle importé depuis un GLB garde ses textures dans la mémoire de Blender. Passe par **File → External Data → Unpack Resources** pour que chaque image devienne un vrai fichier vers lequel le MTL puisse pointer.
2. **Exporte avec les matériaux.** Dans **File → Export → Wavefront (.obj)**, laisse **Materials** coché. **PBR Extensions** ajoute au MTL les valeurs de rugosité et de métal.
3. **Règle Path Mode sur Copy.** D’après le manuel, Copy copie chaque image à l’export et la référence par un chemin relatif, si bien que le dossier fonctionne sur n’importe quel ordinateur.
4. **Adopte les axes du destinataire.** Blender a l’axe Z vers le haut ; pour un programme en Y vers le haut, le manuel indique **-Z Forward** et **Y Up**.
5. **Lis le MTL.** Ouvre-le dans un éditeur de texte et cherche une ligne `map_Kd` avec un chemin relatif comme `textures/oak.jpg`.
6. **Zippe le dossier** avec l’OBJ, le MTL et les images, en gardant la même arborescence.

Compte dix minutes la première fois. Ensuite, c’est un préréglage d’export et un coup d’œil au MTL.

## Comment envoyer un FBX qui s’ouvre pareil ailleurs ?

1. **Règle Path Mode sur Copy et active Embed Textures** (le bouton juste à côté), pour que les images voyagent dans le fichier.
2. **Choisis les axes** du destinataire, comme pour l’OBJ, et fixe l’unité avec le destinataire avant l’export.
3. **N’inclus que ce qui part.** Active **Selected Objects** et désactive caméras et lumières, sauf si on te les a demandées.
4. **Pour une animation, garde Bake Animation activé** et vérifie la première et la dernière image d’un clip dans le programme d’arrivée.
5. **Lissage :** le manuel indique que **Normals Only** est en général le plus fidèle quand l’importeur gère les normales personnalisées.

## Comment vérifier la livraison avant de l’envoyer ?

Le but : que le destinataire ouvre le fichier une fois et continue son travail. Ça se mesure avec quatre valeurs à comparer avant et après : les triangles, le nombre de textures, la taille de la texture de couleur et la position debout du modèle.

1. Copie la livraison dans un dossier vide, ou décompresse-la là, pour que rien sur ton disque ne comble un manque.
2. Ouvre-la dans une scène vierge du programme d’arrivée, ou dans Blender si tu ne l’as pas.
3. Compare les triangles et le nombre de textures avec la source, vérifie que le modèle est debout et face à l’avant, et zoome sur un détail que tu connais.
4. Pour un coup d’œil rapide sans rien installer, la visionneuse 3D gratuite d’Easy Render, une page en anglais, ouvre les fichiers OBJ et FBX dans le navigateur.

Le [manuel de Unity](https://docs.unity.com/en-us/engine/current/manual/assets-and-media/asset-types/models/creating-dccassets/3d-formats) propose la même vérification : réimporter les fichiers FBX ou OBJ exportés dans ton logiciel 3D pour vérifier que tout est bien parti.

## Que faire quand ça ne marche pas ?

| Symptôme                                        | Cause probable                                   | Solution                                                                                |
| ----------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| L’OBJ s’ouvre gris ou blanc                     | Le MTL manque, ou n’a pas de ligne `map_Kd`      | Envoie le MTL et les images ; exporte avec Path Mode sur Copy                           |
| Le MTL n’a aucune ligne de texture              | Les images étaient empaquetées dans la scène     | Extrais les ressources en fichiers, puis exporte de nouveau                             |
| Le modèle est couché sur le dos                 | L’axe vertical diffère entre les deux programmes | Exporte en -Z Forward et Y Up pour un programme en Y vers le haut                       |
| Le modèle est 100 fois trop grand ou trop petit | Centimètres d’un côté, mètres de l’autre         | Fixe l’unité avec le destinataire, puis règle le facteur Scale à l’export ou à l’import |
| Le rig ou l’animation a disparu                 | Le fichier est parti en OBJ                      | Envoie un FBX avec Bake Animation activé                                                |
| Le FBX arrive sans textures                     | Path Mode laissé sur Auto, images non intégrées  | Règle Path Mode sur Copy et active Embed Textures                                       |
| Ombrage dur, à facettes                         | Normales ou lissage non exportés                 | Exporte les normales ; pour le FBX, essaie Smoothing sur Normals Only                   |

Corrige une seule cause par export et revérifie dans le dossier vide. Avec deux changements à la fois, impossible de savoir lequel a fonctionné. Si le fichier vient de quelqu’un d’autre, regarde [comment ouvrir un OBJ et retrouver sa couleur](/fr/guides/fichier-obj).

## Quelle place pour Easy Render ?

Easy Render construit un modèle produit à partir d’une photo et livre un GLB et un USDZ, avec l’OBJ, le FBX et le BLEND en téléchargements supplémentaires. L’OBJ arrive en zip avec l’OBJ, le MTL et un dossier de textures, et le FBX transporte ses images à l’intérieur.

Un changement de couleur fait dans l’éditeur de matériaux est écrit dans la texture des deux fichiers, si bien que le destinataire voit la finition que tu as choisie. Le prix d’un modèle figure sur les [tarifs d’Easy Render](/fr/tarifs).

Si le modèle reste à faire, [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les différentes voies. Pour toute la famille de formats, lis notre guide des [formats de fichiers 3D](/fr/guides/formats-de-fichiers-3d), et [exporter un GLB depuis Blender](/fr/guides/exporter-glb-blender) traite le côté web de la même livraison.

Le convertisseur 3D gratuit d’Easy Render, une page en anglais, écrit un OBJ à partir d’un GLB dans ton navigateur.

## FAQ

### Le FBX est-il toujours plus léger que l’OBJ ?

Non : dans notre test, le FBX pesait 2,85 Mo et l’OBJ en texte 7,64 Mo, mais le paquet OBJ zippé avec ses textures ne pesait que 2,20 Mo. Le poids dépend du maillage, des textures et des options d’export. Compare le paquet complet que le destinataire télécharge, avec toutes les images, plutôt que le seul fichier principal.

### Un fichier OBJ peut-il contenir une animation ?

Pas sous forme de rig ni de courbes d’animation. Blender peut exporter un OBJ numéroté pour chaque image d’une plage, ce qui donne au destinataire une suite de maillages statiques et beaucoup de fichiers. Pour un personnage, une pièce mobile ou tout ce qui a un squelette, envoie un FBX, ou un GLB si l’animation doit tourner sur le web.

### Quel format envoyer à Unity ?

Le FBX. Unity lit l’OBJ et le FBX, mais son manuel indique que le FBX est sa chaîne d’import interne et le recommande dès que possible. Exporte avec Path Mode sur Copy et Embed Textures activé, fixe les axes et l’unité avec le destinataire, puis réimporte le fichier une fois pour le vérifier avant la livraison.

### OBJ ou FBX pour ma boutique en ligne ?

Ni l’un ni l’autre. Les visionneuses des boutiques et la réalité augmentée sur Android lisent le GLB, et la réalité augmentée sur iPhone lit l’USDZ. Garde l’OBJ et le FBX pour les échanges avec les designers, les infographistes et les développeurs de jeux, et donne à la boutique un GLB tiré de la même source.
