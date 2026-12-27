---

group: "3d-file-formats"
topic: formats
title: "Formats de fichiers 3D pour le web, l’AR et l’édition"
description: "Les formats de fichiers 3D selon l’usage : GLB pour le web, USDZ pour l’AR sur iPhone, formats d’édition, et comment vérifier que les textures suivent."
date: 2026-11-22
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "formats de fichiers 3D"
cta: "Tu as une photo produit et une visionneuse qui attend un GLB ou un USDZ ? Commence par vérifier l’aperçu gratuit des angles."
---

Utilise le GLB pour une visionneuse produit sur le web et l’AR sur Android, et l’USDZ pour AR Quick Look sur iPhone et iPad. Garde l’OBJ pour les formes statiques, le FBX pour les rigs et l’animation entre logiciels, et conserve le fichier source modifiable. Rouvre ensuite un export dans l’application du destinataire pour comparer orientation, matériaux et mouvement.

![Illustration d’une pile de disques usinés, la moitié gauche en gris plein et la moitié droite sous un fin maillage filaire blanc, sur fond sombre](/blog/illustrations/3d-file-formats/hero.webp "Illustration, pas un résultat Easy Render : une pile de disques dessinée moitié en surface finie, moitié en maillage filaire, comme un même modèle enregistré dans deux formats.")

## Quel format de fichier 3D choisir pour chaque usage ?

Choisis le format selon l’endroit où le fichier sera ouvert, pas selon ce que ton outil exporte par défaut. Un fichier qui s’ouvre peut quand même perdre en route ses textures, son animation ou son orientation.

| Usage                                    | Format à envoyer                      | À vérifier à la livraison                           |
| ---------------------------------------- | ------------------------------------- | --------------------------------------------------- |
| Visionneuse produit sur une page web     | GLB                                   | Les textures se chargent, la première vue est juste |
| AR sur Android via Scene Viewer          | GLB                                   | Nombre de triangles, taille des textures, poids     |
| AR Quick Look sur iPhone et iPad         | USDZ                                  | S’ouvre depuis Safari sur un vrai appareil          |
| Forme statique pour un autre logiciel 3D | OBJ avec son MTL et ses textures      | Chemins relatifs, normales et axe                   |
| Rig et animation entre logiciels         | FBX, si les deux logiciels le gèrent  | Rig, noms des clips et correspondance des matériaux |
| Retoucher ton propre modèle plus tard    | Le projet natif, par exemple un BLEND | Textures externes enregistrées à côté               |
| Inspecter ou modifier un glTF à la main  | glTF, avec son BIN et ses images      | Tous les fichiers voyagent ensemble dans un dossier |

La plupart des fiches produit ont besoin de deux fichiers : un GLB pour le navigateur et Android, et un USDZ pour les appareils Apple. Tout le reste sert aux personnes qui continueront à modifier le modèle.

## Que contient vraiment chaque format ?

Les différences qui comptent portent sur les matériaux, l’animation et le fait que le fichier voyage seul ou non. Le tableau résume ce qu’en disent les spécifications et le manuel de Blender.

| Format | Matériaux et textures                           | Animation                      | Un seul fichier ?          |
| ------ | ----------------------------------------------- | ------------------------------ | -------------------------- |
| GLB    | PBR métal-rugosité, images dans le fichier      | Oui, skins et morphs compris   | Oui                        |
| glTF   | Comme le GLB, images en fichiers séparés        | Oui                            | Non : .gltf, .bin, images  |
| USDZ   | Matériaux USD, images PNG, JPEG, EXR ou AVIF    | Oui                            | Oui, une archive zip       |
| OBJ    | Matériaux simples dans un fichier MTL séparé    | Non                            | Non : .obj, .mtl, images   |
| FBX    | Convertis vers et depuis des slots plus simples | Oui, c’est son usage principal | Peut contenir les textures |
| STL    | Aucun, la forme seule                           | Non                            | Oui                        |

Le GLB est la version binaire de glTF 2.0. La [spécification glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fixe les conventions : le mètre pour les distances, +Y vers le haut, et des matériaux PBR décrits par une couleur de base, une valeur métallique et une rugosité. Ces règles fixes expliquent pourquoi un même GLB a presque le même rendu d’une visionneuse à l’autre.

L’USDZ est le format AR d’Apple, bâti sur USD de Pixar. La [spécification USDZ d’OpenUSD](https://openusd.org/release/spec_usdz.html) le définit comme une archive zip non compressée et non chiffrée, dont chaque fichier commence à un multiple de 64 octets. Il est aussi en lecture seule : pour le modifier, il faut d’abord le décompresser.

L’OBJ est un format texte avec une géométrie et des matériaux élémentaires. Le [manuel de Blender sur l’OBJ](https://docs.blender.org/manual/en/latest/files/import_export/obj.html) liste ce qu’il ne peut pas contenir : armatures, lumières, caméras, objets vides, hiérarchie ou transformations. Ses matériaux vivent dans un fichier MTL séparé, qui pointe vers les images par leur chemin.

Si un fournisseur vient de t’en envoyer un, commence par [ce qu’est un fichier OBJ et les fichiers qui doivent l’accompagner](/fr/guides/fichier-obj).

Le FBX sert surtout à faire passer l’animation de personnages d’un logiciel à l’autre. Le [manuel de Blender sur le FBX](https://docs.blender.org/manual/en/4.5/addons/import_export/scene_fbx.html) précise que son modèle de matériau est fixe et plus simple : un shading à base de nœuds est donc converti à l’import comme à l’export.

## Quel format accepte chaque plateforme ?

Chaque destination fixe ses propres limites, et ce sont elles qui décident des réglages d’export, plus que le nom du format. Voici les chiffres publiés pour trois destinations courantes, relevés le 30 novembre 2026.

| Destination                   | Format          | Limites publiées                                                                       |
| ----------------------------- | --------------- | -------------------------------------------------------------------------------------- |
| Médias produit Shopify        | GLB             | Environ 4 Mo recommandés, 15 Mo au maximum                                             |
| Google Scene Viewer (Android) | glTF 2.0 ou GLB | Jusqu’à 100 000 triangles, textures de 2048 px, 10 Mo, une seule carte UV par maillage |
| Apple AR Quick Look           | USDZ            | iOS 12, iPadOS 12 ou visionOS 1 et versions ultérieures                                |

La page Shopify pour [faire appel à un expert en modélisation 3D](https://help.shopify.com/fr/manual/products/product-media/expert-3d-model) donne les poids du GLB. Les [exigences de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr) de Google ajoutent que la plage idéale se situe entre 30 000 et 50 000 triangles, et que seule la première animation d’un fichier est lue. La [galerie Quick Look](https://developer.apple.com/quick-look-gallery/) d’Apple liste les versions du système.

## Comment rendre une livraison vérifiable ?

Avant d’exporter, demande quel importateur et quelle version le destinataire va utiliser. « Blender 4.5 » ou « Unity avec glTFast » t’en apprend plus que « un logiciel 3D ».

1. Envoie d’abord un vrai fichier, avec une image fixe du rendu attendu et l’axe vertical prévu.
2. Mets tous les fichiers externes dans le même dossier : le BIN et les images pour un glTF, le MTL et les images pour un OBJ.
3. Pour un rig, nomme un clip et sa plage d’images, pour que le destinataire puisse vérifier ce mouvement précis.
4. Demande au destinataire de l’ouvrir sur une machine qui n’a jamais vu ton dossier de travail.
5. Compare le résultat sous une lumière neutre, de face, de dos et par en dessous.

Un fichier qui s’ouvre n’est que le premier contrôle. Les matériaux peuvent arriver tout plats et des clips peuvent manquer, alors même que le fichier se charge sans erreur.

## Qu’est-ce qui a changé quand nous avons retiré un fichier ?

Nous avons exporté le même vase Easy Render en GLB et en glTF à fichiers séparés, puis réimporté chaque version dans une scène Blender vierge. Ensuite, nous avons supprimé une ressource à la fois dans le dossier du glTF.

| Test                                 | Résultat dans Blender              |
| ------------------------------------ | ---------------------------------- |
| GLB rouvert seul                     | Géométrie et texture chargées      |
| glTF avec son BIN et sa texture WebP | Géométrie et texture chargées      |
| glTF sans la texture WebP            | Géométrie chargée, texture absente |
| glTF sans le buffer BIN              | Échec de l’import                  |

![Le GLB d’un vase exporté, rouvert dans Blender](/blog/figures/3d-file-formats/blender-reopen.jpg "Nous avons rouvert dans une scène Blender vierge un GLB exporté depuis le vase Easy Render, puis rendu cette vue d’inspection.")

La leçon porte sur l’emballage, pas sur la qualité. Un glTF n’est complet que si le dossier qui l’accompagne l’est, alors qu’un GLB transporte son buffer et ses images. Dans un second test, une table de chevet exportée en FBX a gardé sa texture, tandis que l’OBJ de la même scène avait un fichier MTL qui ne citait aucune image.

## Que peut-il mal tourner après une conversion, et comment y remédier ?

| Symptôme                              | Cause probable                                            | Correction                                                          |
| ------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------- |
| Surfaces grises ou blanches           | Chemins de texture absents, ou matériau non relié         | Envoie les images avec des chemins relatifs, ou exporte en GLB      |
| Objet couché sur le côté              | Source Z vers le haut lue en Y vers le haut, ou l’inverse | Règle l’axe vertical dans l’exportateur, puis réexporte             |
| S’ouvre sur un seul appareil          | Une extension que l’autre visionneuse ne lit pas          | Exporte une version simple, sans cette extension                    |
| Le glTF ne s’ouvre plus après l’envoi | Le fichier BIN est resté sur ton disque                   | Envoie tout le dossier, ou passe au GLB                             |
| Un clip d’animation manque            | Format sans animation, ou clip non exporté                | Utilise le GLB ou le FBX et exporte le clip nommé                   |
| Le métal ou le bois paraît terne      | Cartes de rugosité et de métal perdues à la conversion    | Vérifie les cartes lues par l’importateur, refais le bake si besoin |

Le problème d’axe est le plus fréquent. Blender travaille avec Z vers le haut, glTF avec Y vers le haut, et les exportateurs OBJ et FBX te laissent choisir : une mauvaise paire de réglages couche le modèle sur le dos.

## Comment convertir d’un format à l’autre sans rien perdre ?

Convertis toujours depuis le fichier le plus complet que tu as, jamais depuis une copie déjà convertie. Passer du GLB à l’OBJ supprime les cartes de métal et de rugosité, et revenir au GLB ne les fera pas réapparaître.

Blender importe et exporte le GLB, le glTF, l’OBJ, le FBX et l’USD, ce qui couvre la plupart des conversions. Sans rien installer, le convertisseur 3D gratuit d’Easy Render, une page en anglais, enregistre un modèle en GLB, glTF, OBJ, PLY ou USDZ dans le navigateur.

Sa visionneuse 3D en ligne, en anglais elle aussi, ouvre dix formats pour inspecter le résultat avant de l’envoyer.

Si tu pars d’une photo produit, [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les méthodes. Easy Render te donne un GLB et un USDZ pour chaque modèle terminé, avec l’OBJ, le FBX et le BLEND en exports supplémentaires ; le coût d’un modèle figure sur la [page des tarifs d’Easy Render](/fr/tarifs).

Pour le détail des deux formats du web, lis [ce qu’est un fichier GLB](/fr/guides/fichier-glb) et [ce qu’est un fichier USDZ](/fr/guides/fichier-usdz), puis [GLB ou glTF](/fr/guides/glb-vs-gltf) pour savoir quand garder les fichiers séparés.

Pour les formats d’échange, [OBJ ou FBX](/fr/guides/obj-vs-fbx) dit lequel envoyer selon le destinataire, et [importer un meuble 3D en GLB dans SketchUp](/fr/guides/importer-des-meubles-3d-sketchup) suit un fichier jusque dans un plan.

## FAQ

### Quel format de fichier 3D choisir pour une fiche produit ?

Le GLB pour la visionneuse web et l’AR sur Android, plus un USDZ si tu veux AR Quick Look sur iPhone et iPad. Le GLB réunit géométrie, matériaux et textures dans un seul fichier que les navigateurs chargent directement. Garde-le léger : Shopify recommande environ 4 Mo, et Scene Viewer 100 000 triangles au plus.

### Un GLB contient-il toujours ses textures ?

Un GLB peut contenir ses images, mais un exportateur peut aussi écrire des références vers des images externes, comme la spécification glTF l’autorise. Pour vérifier, copie le GLB seul dans un dossier vide, coupe le réseau et ouvre-le. Si une surface devient grise, réexporte en intégrant les images au fichier.

### L’OBJ peut-il contenir une animation ?

Non. L’OBJ stocke une géométrie statique, des coordonnées de texture, des normales et un lien vers un fichier de matériaux MTL, et le manuel de Blender n’indique aucune prise en charge des armatures, caméras ou transformations. Si le destinataire a besoin d’un squelette et de clips, envoie un GLB ou un FBX.

### Faut-il garder le fichier de projet d’origine ?

Oui : garde le projet natif, ses textures externes et les réglages d’export utilisés. Le GLB, l’USDZ et l’OBJ sont des fichiers de livraison, et chaque conversion peut perdre quelque chose. Quand le modèle doit changer, modifie la source, réexporte avec les mêmes réglages et refais le même contrôle dans l’application du destinataire.
