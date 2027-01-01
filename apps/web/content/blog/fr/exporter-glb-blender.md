---

group: "blender-export-glb"
topic: formats
title: "Exporter un GLB depuis Blender avec ses textures"
description: "Exporte un GLB depuis Blender avec ses textures : les matériaux et réglages d’export qui marchent, la vérification du fichier et la couleur qui manque."
date: 2026-12-04
updated: 2026-12-04
author: Jorge Rodríguez
authorType: person
keyword: "exporter glb blender"
cta: "Pas encore de scène Blender à exporter ? Importe une photo produit et vérifie l’aperçu gratuit des angles avant qu’aucun GLB ne soit construit."
---

Pour exporter un GLB avec ses textures depuis Blender, relie tes images à un matériau Principled BSDF, puis choisis **File → Export → glTF 2.0** et règle le format sur **glTF Binary (.glb)**. Réimporte le fichier dans une nouvelle scène Blender avant de l’envoyer. Si le modèle s’ouvre mais paraît terne, vérifie d’abord la connexion **Base Color**.

![Illustration d’une petite enceinte de bibliothèque, la moitié gauche peinte en gris bleuté, la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/blender-export-glb/hero.webp "Illustration, pas un résultat Easy Render : une enceinte dessinée moitié avec sa finition peinte, moitié avec le maillage filaire que transporte un export GLB.")

Les noms de menus et de réglages de ce guide sont ceux de l’interface anglaise de Blender, celle installée par défaut. Si tu utilises Blender en français, les mêmes options se trouvent aux mêmes endroits.

## Que préparer avant l’export ?

Un GLB contient des triangles, des matériaux, des textures et des animations, mais rien de ce que Blender calcule à la volée. Le [manuel de l’exportateur glTF de Blender](https://docs.blender.org/manual/fr/5.2/addons/scene_gltf2.html) précise que les quads et les n-gones deviennent des triangles à l’export, et que les courbes et autres données qui ne sont pas des maillages doivent d’abord être converties.

1. **Convertis ce qui n’est pas un maillage.** Le texte, les courbes et les metaballs passent par **Object → Convert → Mesh**, sinon ils ne suivent pas.
2. **Applique rotation et échelle.** Fais **Ctrl+A → All Transforms** sur chaque objet, pour que le fichier exporté ne garde ni rotation parasite ni échelle de 0,01.
3. **Vérifie l’orientation des faces.** En Edit Mode, **Mesh → Normals → Recalculate Outside** corrige les faces tournées vers l’intérieur, qui apparaissent en taches noires dans une visionneuse.
4. **Nomme les objets et les matériaux.** Des noms clairs facilitent la vérification du fichier réimporté et rendent le glTF lisible si quelqu’un l’inspecte.
5. **Garde une copie du fichier `.blend`.** Le GLB est un fichier de livraison. Conserve la scène modifiable pour la prochaine retouche.

## Quels réglages de matériau survivent à l’export ?

Passe dans l’espace de travail **Shading** et sélectionne l’objet. Dans le Shader Editor, vérifie qu’un **Principled BSDF** alimente la sortie du matériau, puis contrôle chaque texture avec le tableau.

| Texture            | Où la brancher                                           | Ce qu’il faut vérifier                                     |
| ------------------ | -------------------------------------------------------- | ---------------------------------------------------------- |
| Couleur de base    | Image Texture vers **Base Color**                        | La bonne image de couleur, avec ses coordonnées UV         |
| Normales           | Image Texture via un nœud **Normal Map** vers **Normal** | Image en **Non-Color**, nœud laissé en Tangent Space       |
| Métal et rugosité  | Canal vert vers Roughness, canal bleu vers Metallic      | Image en **Non-Color**, canaux bien séparés                |
| Occlusion ambiante | Canal rouge vers un nœud **glTF Material Output**        | Facultatif : Blender ne l’affiche pas, le fichier la garde |

Le manuel conseille de séparer une texture combinée avec un nœud **Separate Color** et de brancher le vert sur Roughness et le bleu sur Metallic. C’est la disposition de glTF, et l’exportateur peut alors copier l’image telle quelle au lieu de la reconstruire.

Quand un matériau repose sur un bruit procédural ou des nœuds que l’exportateur ne sait pas lire, précalcule d’abord l’aspect dans des images et branche-les comme ci-dessus. Le [panneau de précalcul de textures](https://docs.blender.org/manual/fr/5.2/render/cycles/baking.html) de Cycles précalcule la couleur, les normales et la rugosité. Teste un matériau avant de tous les reprendre.

## Quels réglages d’export utiliser ?

Ouvre **File → Export → glTF 2.0 (.glb/.gltf)**. Voici les réglages que nous utilisons pour un premier export de modèle produit, avec les noms tels qu’ils apparaissent dans le panneau de l’exportateur.

| Section        | Réglage          | Valeur pour un premier export                           |
| -------------- | ---------------- | ------------------------------------------------------- |
| Format         | Format           | glTF Binary (.glb)                                      |
| Include        | Selected Objects | Activé, après avoir sélectionné tout ce qui doit partir |
| Transform      | +Y Up            | Activé, c’est la convention glTF                        |
| Data, Mesh     | Apply Modifiers  | Activé, pour que le fichier ait le maillage que tu vois |
| Data, Mesh     | UVs et Normals   | Activés                                                 |
| Data, Material | Materials        | Export                                                  |
| Data, Material | Images           | Automatic, ou JPEG pour des fichiers plus légers        |
| Compression    | Draco            | Désactivé pour le premier test                          |

Deux réglages méritent une remarque. Si tu choisis WebP pour les images, le manuel prévient que toutes les textures sont enregistrées en WebP sans solution de repli en PNG ou JPEG : vérifie que ta visionneuse le lit. **Remember Export Settings** enregistre le panneau dans le fichier `.blend`, et l’export suivant reste identique.

## Comment exporter et vérifier le GLB ?

1. **Sélectionne le livrable.** Inclus chaque maillage à livrer et passe en revue les détails principaux en Material Preview.
2. **Exporte en binaire.** Utilise les réglages ci-dessus et enregistre le fichier `.glb`.
3. **Rouvre uniquement le GLB.** Place-le seul dans un dossier vide, lance une nouvelle scène Blender et passe par **File → Import → glTF 2.0**. Vérifie les deux côtés, les coutures, les logos et les parties transparentes en Material Preview.
4. **Valide la structure.** Dépose le fichier dans le [Khronos glTF Validator](https://github.khronos.org/glTF-Validator/), qui signale les erreurs et avertissements du fichier lui-même.
5. **Teste là où il servira.** Ouvre le même fichier dans la visionneuse que verront tes acheteurs, sous son propre éclairage.

Le validateur contrôle la structure, pas l’apparence : l’étape 5 reste donc nécessaire.

Pour un coup d’œil rapide sans Blender, la visionneuse 3D en ligne d’Easy Render, une page en anglais, ouvre un GLB dans le navigateur sans l’envoyer sur un serveur. Pour une boutique, teste d’abord un produit en brouillon, comme l’explique le guide pour [ajouter des modèles 3D aux produits Shopify](/fr/guides/modeles-3d-shopify).

## Pourquoi le GLB s’ouvre-t-il sans sa texture de couleur ?

Dans Blender 5.2.3 LTS, nous avons réexporté deux fois une chaise Easy Render existante. Pour le second export, nous avons seulement déconnecté l’image Base Color, dans une copie du matériau.

Réimportés chacun de leur côté, les deux fichiers comptaient 24 268 polygones. Le second contenait encore une image, mais son matériau n’avait plus aucune référence vers une texture de couleur de base.

![Deux rendus Blender de la même chaise, avec la texture de couleur d’origine à gauche et sa copie de test à droite](/blog/figures/blender-export-glb/base-color-test.webp "Rendus Blender de deux GLB réimportés, avec la même caméra et la même lumière. À gauche, la texture de couleur est connectée. À droite, une copie de test dont la connexion de l’image Base Color a été retirée avant l’export.")

| Rouvert depuis son propre dossier          | Images intégrées | Texture de couleur de base reliée |
| ------------------------------------------ | ---------------- | --------------------------------- |
| Matériau d’origine                         | 2                | Oui                               |
| Copie avec l’entrée de couleur déconnectée | 1                | Non                               |

Le nombre d’images intégrées ne prouve pas à lui seul que la bonne texture est branchée. Vérifie le matériau dans le fichier rouvert et cherche les détails de la photo que tu attends, ou compare les références du JSON avec la [spécification des matériaux glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#metallic-roughness-material).

## Que corriger quand l’export ne ressemble pas à la scène ?

| Symptôme                                       | Ce qu’il faut vérifier                                    | Changement à tester                                                                |
| ---------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Une pièce est blanche ou plate                 | Image de couleur ou emplacement de matériau manquant      | Rebranche Base Color et vérifie l’emplacement de matériau du maillage              |
| Les reliefs semblent inversés                  | Convention de la texture de normales ou montage des nœuds | Garde Tangent Space ; pour une texture DirectX, inverse le canal vert (Y)          |
| Le matériau paraît trop brillant ou métallique | Canaux de rugosité et de métal, ou espace colorimétrique  | Vert vers Roughness, bleu vers Metallic, tous deux en Non-Color                    |
| Un logo se déplace ou se répète                | Choix de la carte UV et nœud Mapping                      | Confirme la carte UV active, puis teste la transformation dans la visionneuse      |
| Une pièce manque                               | Sélection, ou courbe jamais convertie                     | Convertis en maillage, ajoute-la à la sélection et réexporte                       |
| Le modèle est minuscule, énorme ou couché      | Échelle ou rotation non appliquée                         | Applique All Transforms et garde +Y Up activé                                      |
| Le bord découpé d’une étiquette paraît plein   | Connexion de l’alpha                                      | Fais passer l’alpha de l’image par **Math → Round** ; le mode alpha devient `MASK` |
| Tu vois l’intérieur d’une pièce fine           | Réglage Backface Culling                                  | Laisse Backface Culling désactivé pour que le matériau s’exporte en double face    |

Change une seule variable par export, et quand plusieurs fichiers échouent, commence par le plus simple qui montre le problème. Les sections du manuel sur les [textures de normales](https://docs.blender.org/manual/fr/5.2/addons/scene_gltf2.html#normal-map) et les [modes alpha](https://docs.blender.org/manual/fr/5.2/addons/scene_gltf2.html#alpha-modes) détaillent les derniers cas.

## Quel poids viser pour le GLB ?

La taille dépend de la destination du fichier. Le [brief de modèle 3D de Shopify](https://help.shopify.com/fr/manual/products/product-media/expert-3d-model) demande environ 4 Mo et accepte 15 Mo au maximum. [Scene Viewer de Google](https://developers.google.com/ar/develop/scene-viewer?hl=fr) recommande au plus 100 000 triangles et des textures de 2048 pixels, avec 30 000 à 50 000 triangles comme plage idéale.

Exporte d’abord sans compression et vérifie que le résultat est juste, puis allège une copie. Le guide pour [compresser un GLB](/fr/guides/compresser-glb) compare Draco, Meshopt et la réduction des textures, avec des résultats mesurés.

Pour savoir ce que contient le fichier, lis [fichier GLB : l’ouvrir, le vérifier, l’alléger](/fr/guides/fichier-glb), et [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) si tu n’as pas encore construit le modèle.

Pour mettre en scène le GLB exporté sans régler chaque lumière à la main, [Blender MCP avec Claude](/fr/guides/blender-mcp-claude) montre comment cadrer, éclairer et rendre une copie de scène.

Si tu pars d’une photo produit et non d’une scène Blender, Easy Render livre directement un GLB et un USDZ par modèle terminé, avec l’OBJ, le FBX et le BLEND en exports supplémentaires. L’aperçu des angles est gratuit, et le prix du modèle figure sur les [tarifs d’Easy Render](/fr/tarifs).

## FAQ

### Le GLB contient-il toutes les textures de ma scène Blender ?

L’export binaire intègre les images auxquelles renvoient les matériaux exportés. Blender peut laisser une texture de côté quand l’exportateur ne sait pas lire son montage de nœuds ou qu’elle n’alimente pas une entrée prise en charge. Rouvre le GLB seul et vérifie que les matériaux montrent toujours les détails dont ta visionneuse finale a besoin.

### Faut-il activer la compression avant de vérifier le premier export ?

Commence par un export que ta visionneuse de destination prend en charge et vérifie les matériaux et la géométrie. Essaie la compression sur une deuxième copie et vérifie que la visionneuse gère l’extension utilisée. Compare à la fois le poids du fichier et la qualité visible sur l’appareil qu’utilisera le client.

### Peut-on se servir du GLB comme fichier maître modifiable ?

Garde le fichier `.blend` et ses textures sources pour les retouches. Le GLB est un fichier de livraison qui stocke les matériaux dans la représentation de glTF. Conserve les réglages d’export avec la source, puis réexporte et revérifie le résultat chaque fois que tu modifies le maillage ou ses matériaux.
