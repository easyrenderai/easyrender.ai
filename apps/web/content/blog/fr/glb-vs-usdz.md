---

group: "glb-vs-usdz"
topic: formats
title: "GLB ou USDZ : lequel choisir et comment convertir le GLB"
description: "Le GLB sert la visionneuse web et la réalité augmentée Android, l’USDZ AR Quick Look sur iPhone. Convertir le GLB en USDZ et garder les deux d’accord."
date: 2026-12-10
updated: 2026-12-10
author: Jorge Rodríguez
authorType: person
keyword: "glb to usdz"
cta: "Tu veux le GLB et l’USDZ à partir d’une seule photo produit ? Importe-la et vérifie l’aperçu gratuit des angles avant que rien ne soit construit."
---

Le GLB sert à la visionneuse 3D de ta fiche produit et à la réalité augmentée sur Android, l’USDZ à AR Quick Look sur iPhone et iPad. Pour la réalité augmentée sur les deux téléphones, il te faut les deux. Convertis en USDZ le même GLB maître, nomme-les avec le SKU et la révision, et vérifie chacun sur son appareil.

![Illustration d’un cache-pot octogonal à facettes surmonté d’un dôme, la moitié gauche en terre cuite chaude et la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/glb-vs-usdz/hero.webp "Illustration, pas un résultat Easy Render : un cache-pot dessiné moitié avec sa finition, moitié avec le maillage que portent les deux fichiers.")

## Quelle différence entre GLB et USDZ ?

Les deux fichiers contiennent le même genre de choses : un maillage, ses matériaux et les images de texture. Ils diffèrent par l’auteur de la norme, la façon dont le fichier est emballé et les appareils qui l’ouvrent sans aide.

| Point                  | GLB                                                      | USDZ                                                           |
| ---------------------- | -------------------------------------------------------- | -------------------------------------------------------------- |
| Norme                  | glTF 2.0 binaire, du Khronos Group                       | Un paquet OpenUSD, le format lancé par Pixar                   |
| Emballage              | En-tête de 12 octets, un bloc JSON, puis un bloc binaire | Un zip sans compression, chaque fichier aligné sur 64 octets   |
| Images de texture      | PNG et JPEG dans la spécification de base                | PNG, JPEG, EXR et AVIF                                         |
| S’ouvre tout seul dans | Les visionneuses web, Scene Viewer sur Android           | AR Quick Look sur iPhone, iPad et Apple Vision Pro             |
| Modification           | JSON lisible, reconstruit par la plupart des outils 3D   | Lecture seule : on le décompresse, on modifie, on le réemballe |

La ligne GLB vient de la [spécification glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), qui fixe aussi les axes : +Y vers le haut, la face avant tournée vers +Z, et les distances en mètres. La ligne USDZ vient de la [spécification USDZ](https://openusd.org/release/spec_usdz.html). Pour faire le tour de chaque fichier, lis nos guides sur le [fichier GLB](/fr/guides/fichier-glb) et le [fichier USDZ](/fr/guides/fichier-usdz).

## Quel fichier pour chaque partie d’une fiche produit ?

Vois la fiche produit comme plusieurs endroits où un client peut croiser le modèle. Chacun lit un seul format.

| Où le client le voit                            | Fichier         | Ce qui le lit                         |
| ----------------------------------------------- | --------------- | ------------------------------------- |
| Visionneuse 3D de la page, tout navigateur      | GLB             | Une visionneuse comme model-viewer    |
| Réalité augmentée sur un téléphone Android      | GLB             | Scene Viewer de Google                |
| Réalité augmentée sur iPhone ou iPad            | USDZ            | AR Quick Look d’Apple                 |
| Fichier envoyé par Messages ou Mail à un iPhone | USDZ            | Quick Look dans l’app                 |
| Médias produit sur Shopify                      | L’un ou l’autre | Shopify convertit pour avoir les deux |

Les sources s’accordent sur ce partage. La [documentation de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr) de Google cite glTF 2.0 et GLB comme formats pris en charge. La [page AR Quick Look d’Apple](https://developer.apple.com/augmented-reality/quick-look/) indique que Safari, Messages, Mail, News et Notes passent par Quick Look pour afficher les fichiers USDZ.

## Faut-il toujours les deux fichiers ?

Non. Décide selon ce que propose la page, puis ne livre que ce dont ces usages ont besoin.

- **Une visionneuse 3D sans réalité augmentée :** le GLB suffit.
- **La réalité augmentée sur les deux téléphones depuis ta propre page :** un GLB, plus ton propre USDZ ou une visionneuse qui en fabrique un. La [documentation de model-viewer](https://modelviewer.dev/docs/) précise que sans `ios-src`, elle génère un USDZ à la volée quand on appuie sur le bouton de réalité augmentée.
- **Une boutique Shopify :** la [page de Shopify sur les types de médias produit](https://help.shopify.com/fr/manual/products/product-media/product-media-types) accepte GLB et USDZ et convertit les fichiers pour que les deux versions existent.
- **Un modèle que tu envoies à un utilisateur d’iPhone :** l’USDZ, parce qu’il s’ouvre directement depuis le message.

Notre avis : garde le GLB comme fichier de référence et traite l’USDZ comme une copie que tu en tires. Même quand une plateforme fabrique l’USDZ pour toi, ouvre cette copie une fois sur iPhone pour chaque produit.

## Comment garder le GLB et l’USDZ d’accord ?

La plupart des écarts viennent de deux fichiers modifiés à des moments différents. La solution est une règle, pas un outil : un GLB maître par révision de produit, et un USDZ tiré de ce GLB, jamais retouché à la main.

![Un GLB maître nommé avec le SKU et la révision alimente la visionneuse de la fiche produit et la réalité augmentée sur Android, et il est converti une fois par révision en un USDZ du même nom pour la réalité augmentée sur iPhone et iPad, suivi de trois vérifications sur la paire](diagram:glb-usdz-pairing "Un maître, une copie. Les vérifications du bas sont celles des étapes détaillées plus loin dans ce guide.")

1. **Nomme les deux fichiers avec le SKU et la révision**, par exemple `tabouret-chene-r3.glb` et `tabouret-chene-r3.usdz`, pour qu’une copie périmée saute aux yeux dans une liste de fichiers.
2. **Reconvertis après chaque changement** du maître, même une retouche de couleur, et remplace les deux fichiers dans le même import.
3. **Range-les côte à côte**, dans le même dossier ou la même fiche produit, pour que personne ne mette l’un à jour en oubliant l’autre.

Easy Render suit la même règle. Il stocke un seul GLB par modèle terminé et fabrique l’USDZ à partir de ce GLB au moment du téléchargement, sur ton propre appareil, avec des textures en PNG ou JPEG. Les deux fichiers décrivent toujours le même modèle, la même géométrie et les mêmes textures.

## Qu’est-ce qui change quand on convertit un GLB en USDZ ?

Nous avons pris le GLB du fauteuil pivotant de notre vitrine, l’avons converti en USDZ dans Blender 5.2.3 LTS, puis avons rouvert les deux fichiers dans des scènes vierges. Nous avons ensuite listé le contenu de l’archive USDZ.

| Fichier           | Poids sur le disque | Triangles une fois rouvert | Images de texture à l’intérieur |
| ----------------- | ------------------- | -------------------------- | ------------------------------- |
| swivel-chair.glb  | 680 936 octets      | 24 268                     | 1024 px et 512 px               |
| swivel-chair.usdz | 1 518 243 octets    | 24 268                     | 1024 px et 512 px, stockées     |

La géométrie et les deux images ont survécu. L’USDZ pèse un peu plus du double, parce que l’archive stocke ses fichiers sans compression, comme l’exige la spécification, et la couche du maillage occupe à elle seule 1 299 385 octets.

Un détail mérite d’être vérifié dans toute conversion : un convertisseur peut recopier chaque image dans le format qu’elle avait à l’intérieur du GLB. La spécification USDZ cite PNG, JPEG, EXR et AVIF, alors liste le contenu de l’archive et vérifie que les images sont dans l’un de ces formats avant que le fichier n’arrive sur un téléphone.

## Comment vérifier que les deux fichiers montrent le même produit ?

Compte environ un quart d’heure par produit la première fois, cinq minutes une fois la routine en place. L’objectif se mesure simplement : sur chaque appareil, le client voit la même forme, la même finition et la même variante.

1. **Lis le GLB.** Dépose-le dans la visionneuse 3D gratuite d’Easy Render (une page en anglais) et note le nombre de triangles, le nombre de textures et le poids du fichier.
2. **Lis l’USDZ dans la même visionneuse.** Elle ouvre aussi l’USDZ, tu peux donc comparer les chiffres côte à côte. Un nombre de triangles différent signifie que les fichiers viennent de maîtres différents.
3. **Liste l’archive.** Copie l’USDZ, renomme la copie en `.zip` et ouvre-la. Vérifie que les images sont en PNG ou en JPEG et qu’une couche USD vient en premier.
4. **Ouvre la page sur un iPhone et sur un téléphone Android.** Touche le bouton de réalité augmentée sur chacun et regarde la face avant, la finition à la lumière du jour et la couleur de la variante choisie.
5. **Note tout.** Une ligne par SKU avec la révision, la date et les téléphones utilisés.

S’il manque l’USDZ, le convertisseur 3D gratuit d’Easy Render, une page en anglais, en écrit un à partir d’un GLB dans ton navigateur, sans envoyer le fichier.

## Qu’est-ce qui coince dans une paire GLB et USDZ ?

| Symptôme                                                   | Cause probable                                             | Solution                                                                       |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| L’iPhone montre la couleur de la saison dernière           | L’USDZ vient d’une ancienne révision                       | Reconvertis depuis le maître actuel et remplace les deux fichiers              |
| Quick Look ouvre la forme sans sa couleur                  | Images de texture dans un format absent de la liste USDZ   | Convertis avec des textures PNG ou JPEG et liste de nouveau l’archive          |
| Le modèle regarde de côté sur un seul appareil             | Les axes ont changé pendant une conversion                 | Reconvertis depuis le maître ; glTF attend +Y vers le haut et l’avant vers +Z  |
| La mauvaise variante s’ouvre en réalité augmentée          | La page pointe encore vers le fichier d’une autre variante | Associe les deux fichiers au SKU de la variante, pas seulement au produit      |
| La réalité augmentée Android est lente ou refuse le modèle | Le GLB dépasse les recommandations de Scene Viewer         | Vise 100 000 triangles, des textures de 2048 px et environ 10 Mo, puis reteste |
| Pas de bouton de réalité augmentée sur l’iPhone            | `ar` manque ou `quick-look` est absent de `ar-modes`       | Ajoute `ar` et garde `quick-look` dans la liste                                |

Pour le fichier trop lourd, notre guide pour [compresser un GLB](/fr/guides/compresser-glb) compare les méthodes avec des résultats mesurés. Si ta question porte sur l’emballage plutôt que sur les appareils, [GLB ou glTF](/fr/guides/glb-vs-gltf) présente les versions en un fichier et en trois fichiers du même modèle.

## Par où commencer pour une boutique ?

Si tu n’as pas encore de modèle, commence par [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d), qui compare le scan, la modélisation et la création à partir d’une photo.

Easy Render prend la voie de la photo : tu vérifies l’aperçu gratuit des angles avec un compte gratuit, sans carte bancaire, et le modèle terminé arrive en GLB et en USDZ, réalité augmentée comprise, avec l’OBJ, le FBX et le BLEND en exports supplémentaires. Son prix figure sur les [tarifs d’Easy Render](/fr/tarifs). Pour l’import dans Shopify, [ajouter des modèles 3D à Shopify](/fr/guides/modeles-3d-shopify) passe en revue l’écran des médias produit.

Sur WooCommerce, [le visualiseur 3D pour WooCommerce](/fr/guides/visualiseur-3d-woocommerce) montre comment afficher le GLB sur la fiche produit. Pour publier le modèle sur une page hébergée, hors de ta boutique, [les alternatives à Sketchfab](/fr/guides/alternatives-a-sketchfab) comparent les options avec le même fichier.

## FAQ

### L’USDZ est-il de meilleure qualité que le GLB ?

Aucun des deux formats n’est meilleur en soi : tous deux stockent un maillage, des matériaux physiques et des images de texture, si bien qu’un même modèle peut avoir exactement le même rendu dans les deux. Les écarts viennent de la conversion : format des textures, axes et réglages des matériaux. Compare les deux fichiers sur leurs appareils cibles.

### Un téléphone Android peut-il ouvrir un fichier USDZ ?

Pas dans la visionneuse de réalité augmentée de Google. Scene Viewer charge les formats glTF 2.0 et GLB, les clients sur Android ont donc besoin du GLB. Une page qui propose la réalité augmentée sur les deux types de téléphones sert le GLB à Android et l’USDZ à l’iPhone, ce que model-viewer gère avec une seule balise.

### Peut-on reconvertir un USDZ en GLB ?

Oui : Blender importe l’USDZ et exporte en GLB, et le convertisseur 3D d’Easy Render lit un USDZ dans le navigateur et écrit un GLB. Vois-le comme un sauvetage, pas comme une habitude. Chaque conversion peut changer les axes ou les matériaux, alors garde un GLB maître et tires-en l’USDZ.

### Quel fichier importer dans Shopify ?

Importe le GLB maître. Shopify accepte le GLB et l’USDZ comme médias produit et convertit les fichiers pour que les deux versions existent, pour sa visionneuse comme pour la réalité augmentée. Ouvre ensuite la fiche produit sur un iPhone et touche une fois le bouton de réalité augmentée, pour voir l’USDZ converti avant tes clients.
