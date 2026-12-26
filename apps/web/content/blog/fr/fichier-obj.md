---

group: "obj-file"
topic: formats
title: "Fichier OBJ : comment l’ouvrir et que faire s’il est gris"
description: "Ce qu’est un fichier OBJ, comment l’ouvrir sous Windows, sur Mac ou dans le navigateur, quels fichiers l’accompagnent et comment retrouver sa couleur."
date: 2027-01-28
updated: 2027-01-28
author: Jorge Rodríguez
authorType: person
keyword: "fichier obj"
cta: "Tu n’as aucun fichier 3D de la pièce ? Importe une photo produit et regarde l’aperçu gratuit des angles avant de construire un modèle."
---

Un fichier OBJ enregistre la forme d’un modèle 3D en texte brut. La couleur est ailleurs : dans un second fichier, le MTL, et dans une ou plusieurs images, les textures. Garde-les ensemble et ouvre l’OBJ dans une visionneuse en ligne ou dans Blender ; s’il en manque un, le modèle paraît gris, blanc ou rose.

![Illustration d’un casse-tête en barres de bois clair et foncé, moitié bois, moitié argile grise sous un maillage filaire](/blog/illustrations/obj-file/hero.webp "Illustration, pas un résultat Easy Render : un casse-tête en barres de bois emboîtées, moitié fini, moitié maillage 3D.")

## Qu’est-ce qu’un fichier OBJ, et quels fichiers doivent l’accompagner ?

Un OBJ est un modèle 3D écrit sous forme de texte : une liste de points et les faces qui les relient. La Bibliothèque du Congrès des États-Unis le décrit comme du [texte brut, utilisé pour la première fois par Wavefront Technologies vers 1990](https://www.loc.gov/preservation/digital/formats/fdd/fdd000507.shtml), avec le [MTL comme fichier d’accompagnement](https://www.loc.gov/preservation/digital/formats/fdd/fdd000508.shtml). Il ne contient ni animation ni squelette.

Il arrive en général avec deux autres fichiers, tous dans le même dossier. Chacun appelle le suivant par son nom : il suffit qu’un fichier manque ou change de nom pour casser la chaîne. Pour lire les lignes elles-mêmes, va directement à [ce que contient un fichier OBJ](#que-contient-un-fichier-obj).

| Fichier                                 | Ce qu’il contient                                         | S’il manque                                            |
| --------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------ |
| `table.obj`                             | La forme, et le nom du MTL                                | Tu n’as pas de modèle                                  |
| `table.mtl`                             | Les matériaux : les couleurs unies et les noms des images | La forme entière, dans le gris ou le blanc du logiciel |
| `table-color.png` ou un JPG, la texture | La surface : le veinage du bois, un tissu, un émail       | La forme, sans sa surface                              |

![Schéma : l’OBJ appelle le MTL, le MTL appelle l’image, et chaque lien cassé a son propre symptôme](diagram:obj-links "Schéma : deux liens, par le nom. Ce que tu vois à l’écran te dit lequel est cassé.")

Certains modèles n’ont pas d’image parce qu’ils n’utilisent que des couleurs unies. Ceux-là sont complets avec l’OBJ et le MTL. Il est aussi normal de recevoir un OBJ seul quand on n’avait besoin que de la forme.

## Comment ouvrir un fichier OBJ ?

**D’abord, décompresse.** Si tu l’as reçu en ZIP, sors tout dans un dossier normal. Sur Mac, double-clique sur le ZIP ; sous Windows, fais un clic droit dessus et choisis **Extraire tout**.

| Tu veux                                       | Ouvre-le avec                   | Fonctionne sur              | À installer                       |
| --------------------------------------------- | ------------------------------- | --------------------------- | --------------------------------- |
| Voir ce que tu as reçu                        | Une visionneuse en ligne        | Windows, Mac, Linux         | Rien                              |
| Le mesurer, le réparer ou le réenregistrer    | Blender, un logiciel 3D gratuit | Windows, Mac, Linux         | Blender                           |
| Y jeter un coup d’œil sur Mac                 | Aperçu                          | Mac                         | Rien                              |
| Continuer avec la Visionneuse 3D de Microsoft | Visionneuse 3D (3D Viewer)      | Windows, si elle y est déjà | Plus disponible au téléchargement |

### Dans le navigateur

1. Ouvre `easyrender.ai/3d-viewer`, la visionneuse 3D gratuite d’Easy Render. La page est en anglais, mais tu n’as qu’à y déposer tes fichiers.
2. Dans ton dossier, sélectionne l’OBJ, le MTL et toutes les images. Sélectionne les fichiers, pas le dossier ni le ZIP. Si les images sont dans un sous-dossier, copie-les d’abord à côté de l’OBJ.
3. Fais-les glisser tous ensemble dans la page.
4. Fais tourner le modèle et lis le panneau. Il indique les triangles, les matériaux, les textures et les dimensions du modèle.

Si le MTL réclame une image que tu n’as pas déposée, la visionneuse affiche **Not found among the files you dropped** (introuvable parmi les fichiers déposés) et donne son nom. Si tu déposes l’OBJ seul, tu vois la forme dans une couleur neutre : vérifie alors que le MTL était bien dans ta sélection.

Les fichiers restent sur ton appareil : c’est ton navigateur qui les ouvre, et rien n’est envoyé en ligne.

### Dans Blender

Les menus sont cités en français. Si ton Blender est en anglais, le nom entre parenthèses t’aide à t’y retrouver.

1. Ouvre Blender et supprime le cube de départ : clique dessus, appuie sur `X` et confirme.
2. Choisis **Fichier > Importer > Wavefront (.obj)**, sélectionne ton OBJ et clique sur **Importer Wavefront OBJ**. Laisse le MTL et les images dans le même dossier : Blender [lit tout seul le MTL correspondant](https://docs.blender.org/manual/fr/5.2/files/import_export/obj.html).
3. **Passe la vue en Prévisualisation du matériau (Material Preview).** Appuie sur `Z` et choisis-la. Blender démarre en **Solide (Solid)**, une vue de travail qui n’affiche pas les images : même un modèle complet peut y paraître gris.
4. Pour tout garder dans un seul fichier, choisis **Fichier > Données externes > Empaqueter les ressources (File > External Data > Pack Resources)** et enregistre. La texture de couleur est alors rangée dans le `.blend`.

### Sous Windows

Ne cherche pas la Visionneuse 3D dans le Microsoft Store : Microsoft [l’a retirée le 1er juillet 2026](https://learn.microsoft.com/fr-fr/windows/whats-new/deprecated-features). Paint 3D et 3D Builder, que d’autres guides recommandent encore, ont eux aussi quitté le Store. Si tu as déjà la Visionneuse 3D, [elle continue de fonctionner](https://learn.microsoft.com/fr-fr/windows/whats-new/deprecated-features-resources), mais elle n’était pas préinstallée sur Windows 11.

Utilise la visionneuse en ligne pour regarder le modèle, et Blender pour le mesurer ou le modifier.

### Sur Mac

Fais un clic droit sur le fichier et choisis **Ouvrir avec > Aperçu**. Apple cite l’[OBJ parmi les formats 3D qu’ouvre Aperçu](https://support.apple.com/fr-fr/guide/preview/prvwenxw4tm2/mac) sur la version actuelle de macOS. Sur un Mac plus ancien, ou pour vérifier la couleur, utilise la visionneuse en ligne, qui te donne le nom de l’image manquante.

## Pourquoi mon OBJ est-il gris, blanc ou rose, sans texture ?

Parce que le logiciel a trouvé la forme, mais perdu le chemin vers la couleur. Pour le montrer, nous avons pris une table ronde en bois avec tous ses fichiers, puis nous avons retiré exprès un fichier à la fois et ouvert chaque dossier dans Blender 5.2.3.

![La même table ouverte trois fois dans Blender : en bois, en gris uni sans le MTL, en rose vif sans l’image](/blog/illustrations/obj-file/three-states.webp "Illustration : rendus d’une même table dans Blender 5.2.3. Avec tous les fichiers, puis sans le MTL, puis sans l’image. Nous les avons retirés exprès.")

| Dans le dossier   | Ce qu’affiche Blender  | Ce que ça veut dire                                       |
| ----------------- | ---------------------- | --------------------------------------------------------- |
| OBJ, MTL et image | Le bois et son veinage | Il ne manque rien                                         |
| OBJ seul          | Gris uni               | Il ne trouve pas le MTL                                   |
| OBJ et MTL        | Rose vif               | Il a trouvé le MTL, mais pas l’image que celui-ci demande |

La forme était identique les trois fois : 16 228 triangles et la même taille. Le rose est la façon dont Blender signale qu’une image manque. D’autres logiciels utilisent d’autres couleurs : fie-toi aux noms des fichiers, pas à la teinte.

### Comment retrouver la couleur ?

Fais d’abord une copie du dossier. Pour lire ces fichiers sous Windows, ouvre le Bloc-notes, choisis **Fichier > Ouvrir** et affiche tous les fichiers. Sur Mac, fais un clic droit sur le fichier, choisis **Ouvrir avec > Autre** et prends TextEdit ; un double-clic risque de lancer un autre logiciel.

Avant de renommer quoi que ce soit, rends les extensions visibles. Sous Windows, choisis [**Afficher > Afficher > Extensions de noms de fichiers**](https://support.microsoft.com/fr-fr/windows/common-file-name-extensions-in-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01) dans le dossier. Sur Mac, va dans [**Finder > Réglages > Options avancées**](https://support.apple.com/fr-fr/guide/mac-help/mchlp2304/mac) et coche **Afficher toutes les extensions de fichiers**.

Suis ensuite cet ordre, et arrête-toi dès que la couleur apparaît.

1. **Vérifie d’abord la vue.** Dans Blender, passe en **Prévisualisation du matériau**.
2. **Garde les fichiers ensemble** et rouvre l’OBJ. L’OBJ et le MTL vont dans le même dossier ; si les images sont arrivées dans un sous-dossier, laisse-les où elles sont. Si tu travaillais à l’intérieur d’un ZIP, décompresse-le.
3. **Vérifie le premier nom.** Ouvre l’OBJ dans le Bloc-notes ou TextEdit. Vers le début, il y a une ligne comme `mtllib table.mtl`. Ton MTL doit porter exactement ce nom ; sinon, renomme-le.
4. **Vérifie le second nom.** Ouvre le MTL de la même manière et cherche `map_Kd`. Le nom qui suit est celui de la texture de couleur. L’image doit être dans le dossier, avec exactement ce nom et cette extension. Si la ligne indique `textures/oak.jpg`, l’image va dans un sous-dossier appelé `textures`.
5. **Repère un chemin venu d’un autre ordinateur.** `map_Kd C:\Users\Ana\Desktop\table-color.png` renvoie à un dossier de l’ordinateur d’Ana. Efface seulement le chemin, pour que la ligne devienne `map_Kd table-color.png`, et enregistre le MTL avec **Fichier > Enregistrer**, sans changer son nom ni son format.
6. **Rouvre-le en repartant de zéro.** Dans Blender, choisis **Fichier > Nouveau > Général (File > New > General)**, supprime le cube et importe l’OBJ. Si tu l’importes dans la même scène, un modèle rose peut rester rose.

Nous avons essayé ce mauvais chemin sur la table. Blender 5.2.3 et notre visionneuse ont quand même trouvé l’image, parce qu’elle était à côté du modèle. Corrige la ligne malgré tout : un autre logiciel n’ira pas forcément chercher là.

**Il n’y a pas de ligne `map_Kd` ?** Alors le MTL n’utilise pas de texture de couleur. Si la pièce devrait montrer du bois ou du tissu, la texture a été oubliée à l’export. Demande-la avec le message ci-dessous.

**Tu as l’image, mais pas le MTL ?** Relie-la à la main dans Blender :

1. Clique sur le modèle et ouvre l’onglet **Propriétés de matériau (Material Properties)**, l’icône ronde à droite. Si l’onglet est vide, clique sur **Nouveau**.
2. À côté de **Couleur de base (Base Color)**, clique sur le petit point et choisis **Texture image (Image Texture)**.
3. Clique sur **Ouvrir**, choisis l’image et regarde le modèle en **Prévisualisation du matériau**.
4. Si l’image se place au bon endroit, empaquette les ressources et enregistre, comme plus haut. Si tout est mélangé, elle appartient à une autre version du modèle.

Cela ne marche que si l’OBJ a des lignes qui commencent par `vt`, celles qui disent où va l’image.

### Enregistre le tout en un seul fichier

Une fois la couleur correcte, enregistre une copie dont aucun morceau ne peut plus se perdre. Ouvre `easyrender.ai/3d-converter`, le convertisseur 3D gratuit (page en anglais), et déposes-y ensemble l’OBJ, le MTL et les images.

Sous **Convert to**, choisis **GLB**, puis clique sur **Convert to GLB**. Le nouveau fichier arrive dans ton dossier de téléchargements, couleur comprise.

S’il manque une image, le convertisseur s’arrête et te donne son nom. Quand il a fini, ouvre le nouveau GLB dans la visionneuse, `easyrender.ai/3d-viewer`, et vérifie la couleur avant de l’envoyer à qui que ce soit.

Si tu as relié la couleur, changé l’échelle ou fait pivoter le modèle dans Blender, enregistre plutôt depuis Blender : **Fichier > Exporter > glTF 2.0**, au format **glTF binaire (.glb)**.

## Que demander au fournisseur ?

Si un fichier n’est jamais arrivé, aucun logiciel ne pourra le récupérer. Copie ce message et envoie-le.

```text Message pour ton fournisseur
Bonjour,

Merci pour le modèle 3D. Il s’ouvre bien, mais sans la couleur.

Serait-il possible de le recevoir à nouveau, dans un seul ZIP, avec :
- le fichier .obj
- le fichier .mtl issu du même export
- toutes les images utilisées par le .mtl (JPG ou PNG), dans le même dossier

Il me faudrait aussi :
- l’unité utilisée à l’export (mm, cm, m ou pouces)
- la hauteur réelle du produit

Si le même modèle existe en GLB, ce fichier m’intéresse aussi.

Merci d’avance et bonne journée.
```

Avant de répondre que tout est bien arrivé, ouvre le modèle depuis un nouveau dossier vide. Ainsi, aucun ancien fichier de ton ordinateur ne peut cacher ce qui manque.

Si c’est toi qui envoies le fichier, [OBJ ou FBX](/fr/guides/obj-vs-fbx) explique lequel choisir et comment l’exporter avec ses images.

## Pourquoi mon OBJ n’a-t-il pas la bonne taille ?

Parce que le fichier contient des nombres, mais pas d’unité. Nous avons écrit une boîte de 40 × 45 × 35, en pensant en centimètres, et nous l’avons ouverte dans Blender. Elle s’est retrouvée avec 40 **mètres** de large, parce que Blender lit une unité comme un mètre.

1. Demande dans quelle unité il a été exporté, ou relève la hauteur réelle de la pièce dans le catalogue.
2. Dans Blender, clique sur le modèle, appuie sur `N` et ouvre l’onglet **Élément (Item)**. Lis **Dimensions** ; si tu ne vois pas le modèle, choisis **Vue > Cadrer sur tout (View > Frame All)**. Avec les réglages d’import par défaut, la hauteur est la valeur Y, pas la valeur Z.
3. Si elle est fausse, supprime le modèle et importe-le à nouveau. Dans la fenêtre d’import, règle **Échelle (Scale)** à l’aide de ce tableau. Tape les décimales avec un point, comme ici, et non avec une virgule.
4. Relis **Dimensions** et compare la hauteur avec la vraie.

| Exporté en  | Échelle dans Blender | Notre boîte, large de 40, mesure |
| ----------- | -------------------- | -------------------------------- |
| Mètres      | 1                    | 40 m                             |
| Centimètres | 0.01                 | 0,40 m                           |
| Millimètres | 0.001                | 0,04 m                           |
| Pouces      | 0.0254               | 1,016 m                          |

Si la hauteur ne correspond toujours pas, quelle que soit la ligne choisie, le modèle n’a pas été construit à ces mesures. Importe-le avec **Échelle** à 1, divise la hauteur réelle, en mètres, par celle que tu vois, et mets le résultat dans **Échelle**. Pour SketchUp, regarde [comment importer un meuble 3D](/fr/guides/importer-des-meubles-3d-sketchup).

**Il est couché sur le dos ?** Le logiciel qui l’a créé utilise un autre axe vertical. Dans Blender, importe-le à nouveau avec **Axe vers l’avant (Forward Axis)** sur Y et **Axe vers le haut (Up Axis)** sur Z ; la hauteur se lit ensuite en Z.

Dans notre visionneuse, utilise le bouton **Swap the up axis (Y / Z)**, qui intervertit Y et Z.

## Que contient un fichier OBJ ?

Une liste de points et une liste de faces qui les relient. Ces lignes viennent de la table ; nous avons laissé de côté presque tout le reste du fichier.

```text Extrait de coffee-table.obj
mtllib coffee-table.mtl
o geometry_0
v 0.247812 0.476056 -0.024269
v 0.247762 0.478024 -0.022470
v 0.249437 0.476314 -0.007009
vn 0.9892 0.1117 -0.0948
vt 0.958879 0.264526
f 1/1/1 2/2/1 3/3/1
```

| Ligne    | Ce qu’elle dit                                                                                                                                | Combien dans la table |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `mtllib` | « Mes matériaux sont dans ce fichier »                                                                                                        | 1                     |
| `usemtl` | « Les faces suivantes utilisent ce matériau »                                                                                                 | 1                     |
| `v`      | Un point : ses valeurs x, y et z                                                                                                              | 9 490                 |
| `vt`     | Quel endroit de l’image va sur un point                                                                                                       | 9 490                 |
| `vn`     | De quel côté la surface est tournée, pour la lumière                                                                                          | 16 050                |
| `f`      | Une face. `1/1/1` veut dire point 1, endroit 1 de l’image, direction 1, et [on compte à partir de 1](https://paulbourke.net/dataformats/obj/) | 16 228                |

Le MTL est plus court. Voici la partie qui compte pour la couleur.

```text Extrait de coffee-table.mtl
newmtl Material_0
d 1.000000
map_Kd coffee-table-color.png
```

`newmtl` commence un matériau et lui donne un nom. `d` indique son opacité : 1 veut dire totalement opaque. [`map_Kd`](https://paulbourke.net/dataformats/mtl/) relie la texture de couleur, et une ligne avec `Kd` seul serait une couleur unie, dosée en rouge, en vert et en bleu.

### Combien pèse un fichier OBJ ?

Beaucoup pour ce qu’il contient, car chaque nombre est écrit sous forme de texte. Nous avons exporté la table depuis un GLB avec Blender 5.2.3 et pesé chaque fichier.

| Fichier                              | Poids            |
| ------------------------------------ | ---------------- |
| OBJ                                  | 1 661 799 octets |
| MTL                                  | 239 octets       |
| Texture de couleur, PNG, 1024 × 1024 | 876 196 octets   |
| Les trois ensemble dans un ZIP       | 1 370 537 octets |
| Le GLB de départ                     | 326 872 octets   |

Ne vois pas dans les deux dernières lignes une comparaison équitable. Le GLB garde son image en WebP, et nous l’avons enregistrée en PNG pour l’OBJ, ce qui est bien plus lourd. Ce qu’on peut dire sans risque, c’est que le ZIP aide : le texte se compresse bien et les trois fichiers restent ensemble.

## Quand vaut-il mieux demander un GLB ?

Quand tu veux seulement regarder le modèle, le mettre sur une page web ou le voir en réalité augmentée. Un GLB [réunit la forme, les matériaux et les images dans un seul fichier](/fr/guides/fichier-glb) : rien ne se perd en route. Demande un OBJ si ton logiciel n’ouvre pas le GLB, ou si tu dois lire ou modifier la forme en texte.

Pour les autres formats qu’un fournisseur peut te proposer, regarde [quel format de fichier 3D choisir](/fr/guides/formats-de-fichiers-3d). S’il n’a aucun fichier 3D, [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les façons d’en obtenir un, y compris à partir de la photo produit que tu as déjà.

Le prix d’un modèle créé à partir d’une photo est indiqué dans les [tarifs d’Easy Render](/fr/tarifs).

## Qu’est-ce qui coince, et comment le corriger ?

| Ce que tu vois                                          | Cause probable                                                  | Solution                                                                                                                                               |
| ------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tous les modèles sont gris dans Blender                 | La vue est en Solide                                            | Appuie sur `Z` et choisis **Prévisualisation du matériau**                                                                                             |
| Gris ou blanc uni                                       | Le MTL manque, ou son nom ne correspond pas à `mtllib`          | Mets-le dans le dossier avec ce nom exact                                                                                                              |
| Rose vif dans Blender                                   | L’image nommée dans `map_Kd` n’est pas là                       | Mets-la à côté du MTL, avec le même nom, ouvre un nouveau fichier dans Blender et importe à nouveau                                                    |
| Pas de couleur, alors que l’OBJ et le MTL sont ensemble | Le MTL n’a pas de ligne `map_Kd`                                | Demande l’image et un nouvel export                                                                                                                    |
| L’image est mal placée sur le modèle                    | Elle vient d’une autre version, ou l’OBJ n’a pas de lignes `vt` | Cherche `vt` dans l’OBJ ; demande l’OBJ et l’image de la même version                                                                                  |
| Il fait 40 mètres de large                              | Exporté en centimètres, il a été lu en mètres                   | Importe à nouveau avec **Échelle** à 0.01                                                                                                              |
| Il est couché sur le dos                                | Les deux logiciels n’ont pas le même axe vertical               | Importe à nouveau avec **Axe vers l’avant** sur Y et **Axe vers le haut** sur Z                                                                        |
| On voit des facettes plates sur une courbe              | L’OBJ n’a pas de lignes `vn`, ou ses lignes `vn` sont plates    | Dans Blender, fais un clic droit sur le modèle et choisis **Ombrage lissé (Shade Smooth)**. Si rien ne change, demande un export avec un ombrage lissé |
| Il devrait bouger, et il ne bouge pas                   | L’OBJ ne contient pas d’animation                               | Demande un GLB ou un FBX                                                                                                                               |

## FAQ

### Peut-on ouvrir un fichier OBJ sans le MTL ?

Oui, car la forme est tout entière dans l’OBJ : il s’ouvre complet, et tu peux le tourner, le mesurer et le modifier. Tu perds juste la couleur : le logiciel ne sait pas quels matériaux ni quelles images utiliser. S’il te faut seulement la forme, par exemple pour vérifier des proportions, le MTL est inutile.

### Qu’est-ce qu’un fichier MTL ?

C’est le petit fichier texte qui indique à un logiciel 3D les couleurs et les images qu’utilise un OBJ. Pour notre table, il pèse 239 octets, et c’est pourtant le seul lien entre la forme et sa couleur. Garde-le dans le même dossier que l’OBJ, ne renomme ni l’un ni l’autre et ne le supprime pas.

### Peut-on modifier un fichier OBJ dans un éditeur de texte ?

Oui, et c’est pratique pour les petites réparations, comme corriger le nom après `mtllib`. Travaille sur une copie et enregistre-la en texte brut, avec la même extension. Pour la forme elle-même, prends un logiciel 3D : déplacer un point à la main, c’est le chercher parmi des milliers de lignes qui se ressemblent.

### Un fichier OBJ peut-il avoir de la couleur sans image ?

Oui, de deux façons : le MTL peut donner à chaque matériau une couleur unie avec une ligne `Kd`, ce qui suffit pour du métal peint ou du plastique, et certains logiciels écrivent une couleur à côté de chaque point de l’OBJ. Cette seconde habitude est venue plus tard, hors du format d’origine : tous les logiciels ne la lisent pas.

### Pourquoi aucun logiciel 3D n’ouvre mon fichier .obj ?

Ce n’est peut-être pas un modèle 3D. Des outils de développement comme Visual Studio créent aussi des fichiers en `.obj`, qui contiennent du [code compilé pour l’éditeur de liens](https://learn.microsoft.com/fr-fr/cpp/build/reference/dot-obj-files-as-linker-input). Ouvre une copie dans un éditeur de texte : un modèle 3D a des lignes lisibles qui commencent par `v` et `f` ; si tout est illisible, aucun logiciel 3D ne l’ouvrira.
