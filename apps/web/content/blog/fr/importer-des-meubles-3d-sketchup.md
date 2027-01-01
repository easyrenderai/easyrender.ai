---

group: "import-furniture-models-into-sketchup"
topic: formats
title: "Importer un meuble 3D en GLB dans SketchUp"
description: "Importe un meuble en GLB dans SketchUp : quelle édition le lit, les étapes d’import, les contrôles de taille et de matériaux, et un composant réutilisable."
date: 2026-12-15
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "importer glb dans sketchup"
cta: "Il te faut pour SketchUp le modèle d’un meuble dont tu n’as qu’une photo ? Importe la photo et vérifie d’abord l’aperçu gratuit des angles."
---

Pour importer un meuble 3D en GLB dans SketchUp, utilise SketchUp pour ordinateur, Pro ou Studio, version 2024 ou plus : choisis Fichier → Importer, sélectionne le GLB et laisse activée l’option Conserver l’origine du dessin. Vérifie qu’il est debout et conforme à sa fiche, puis fais-en un composant avec ses axes à la base.

![Illustration d’un banc bas à dossier, la moitié gauche tapissée de vert sauge et la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/import-furniture-models-into-sketchup/hero.webp "Illustration, pas un résultat Easy Render : un banc tapissé dessiné moitié dans son tissu, moitié sous la forme du maillage que SketchUp reçoit à l’import.")

## Quel SketchUp peut importer un meuble en GLB ?

Le GLB est la forme binaire du glTF, le format dans lequel arrivent aujourd’hui la plupart des modèles de meubles : un seul fichier avec le maillage, les matériaux et les textures. SketchUp l’a ajouté tard, donc la réponse dépend de l’édition et de l’abonnement.

Les [notes de version de SketchUp Desktop 2024.0](https://help.sketchup.com/fr/release-notes/sketchup-desktop-20240) annoncent l’import et l’export du glTF comme de l’USDZ. Le [tableau des formats pris en charge](https://help.sketchup.com/fr/sketchup/using-sketchup-data-other-modeling-programs-or-tools) place le glTF et l’USDZ dans les abonnements Pro et Studio, et le COLLADA (.dae) et le 3DS dans Go, Pro et Studio.

| Ton SketchUp                         | Ce qu’il importe pour un meuble                      | Voie                                                          |
| ------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------- |
| Bureau, Pro ou Studio, 2024 et après | GLB                                                  | Fichier → Importer, puis le GLB                               |
| Bureau, antérieur à 2024             | COLLADA (.dae), 3DS                                  | Convertir d’abord le GLB en COLLADA                           |
| SketchUp pour le Web, abonnement     | .skp, .stl, .dwg, .dxf, .dae, .kmz, .3ds et d’autres | COLLADA zippé avec son dossier de textures                    |
| SketchUp Free dans le navigateur     | .skp, .jpg, .png                                     | Ouvrir le modèle dans une version bureau, enregistrer un .skp |

La colonne web vient de la [page de gestion des fichiers de SketchUp pour le Web](https://help.sketchup.com/fr/sketchup-web/file-management), qui ne cite pas le glTF. Pour un DAE, elle demande de placer les textures dans un dossier, de zipper ce dossier avec le modèle et d’importer le zip.

![Trois voies SketchUp : la version bureau Pro ou Studio importe un GLB, SketchUp pour le Web avec abonnement prend un COLLADA zippé avec ses textures, SketchUp Free ne prend qu’un .skp ; les trois finissent par Créer un composant](diagram:sketchup-import-routes "Schéma : le fichier que prend chaque SketchUp pour un meuble. Les trois voies finissent de la même façon, avec le modèle transformé en composant.")

## Que vérifier dans le GLB avant de l’importer ?

Ouvre d’abord le GLB seul, pour savoir à quoi ressemble un fichier correct avant que SketchUp n’entre en jeu. N’importe quelle visionneuse glTF dans le navigateur fait l’affaire.

1. **Regarde-le debout et de face.** La [spécification glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) définit +Y comme le haut et oriente l’avant d’un objet vers +Z, avec toutes les distances en mètres. Un fichier de meuble bien fait tient sur ses pieds dans une visionneuse.
2. **Connais ses mesures.** Garde sous la main la largeur, la profondeur et la hauteur de la fiche du fabricant. Tu compareras le meuble importé à ces chiffres, pas à la visionneuse.
3. **Vérifie le format des textures.** Le glTF de base prévoit le PNG et le JPEG. Un GLB optimisé pour le web peut porter des textures WebP via une extension ; si SketchUp importe ce fichier sans couleur, réexporte-le avec des textures JPEG.
4. **Compte les triangles.** Un meuble placé plusieurs fois se multiplie. Le GLB de table de chevet utilisé pour le contrôle ci-dessous compte 69 910 triangles : huit exemplaires dans une scène font environ 560 000 triangles.

![Une table de chevet à deux tiroirs en bois brun, debout sur un sol gris, vue de trois quarts avec les façades de tiroir à droite, rendue dans Blender](/blog/figures/import-furniture-models-into-sketchup/bedside-reference-check.webp "Rendu Blender 5.2.3 du GLB de la table de chevet Easy Render, importé sans modification : elle tient debout avec son socle sur le plan du sol, la référence à comparer avec ce que SketchUp affiche après l’import.")

## Comment importer un GLB dans SketchUp, étape par étape ?

Ces étapes suivent le [guide SketchUp sur les fichiers glTF](https://help.sketchup.com/fr/sketchup/working-gltf-files) pour l’application de bureau.

1. **Démarre un fichier avec un modèle métrique.** Dans Fenêtre → Infos sur le modèle → Unités (Model Info), règle l’unité de longueur que tu utilises avec tes clients : centimètres ou millimètres pour des meubles. Tu compareras le meuble importé dans cette unité.
2. **Choisis Fichier → Importer.** Sélectionne le fichier `.glb` et ouvre les Options.
3. **Laisse activée l’option Conserver l’origine du dessin** (Preserve Drawing Origin). Elle est active par défaut et reprend l’origine enregistrée dans le fichier. Ne la désactive que si tu veux placer le meuble avec le curseur.
4. **Clique sur Importer et place-le.** Fais-en le tour une fois avec l’outil Orbite (Orbit), dans un style ombré avec textures.
5. **Vérifie la taille.** Mesure largeur, profondeur et hauteur avec l’outil Mètre (Tape Measure). Si elles diffèrent de la fiche technique, redimensionne le modèle uniformément avec l’outil Échelle (Scale) : tire une poignée d’angle et saisis le facteur, largeur mesurée divisée par largeur importée. Un GLB Easy Render dont tu as saisi les dimensions dans l’onglet Taille arrive à cette taille : l’étape sert alors de vérification.
6. **Vérifie l’orientation.** Si le meuble est couché sur le dos, fais-le pivoter de 90 degrés autour de l’axe rouge avec l’outil Faire pivoter (Rotate). S’il regarde le mur, fais-le pivoter autour de l’axe bleu.

Enregistre ce fichier comme l’original propre du meuble. Tout ce qui suit, des composants aux retouches de matériaux, se fait sur une copie.

## Comment faire du meuble un composant réutilisable ?

C’est le composant qui rend un modèle de meuble utile dans SketchUp : tu le places dix fois, tu en modifies un, et les dix changent. Le guide SketchUp pour [créer un composant simple](https://help.sketchup.com/fr/sketchup/creating-basic-component) décrit la boîte de dialogue utilisée ici.

1. **Sélectionne le modèle importé, fais un clic droit et choisis Créer un composant** (Make Component).
2. **Nomme-le dans Définition.** Utilise produit et finition, comme « Banc chêne lin sauge », et ajoute le SKU dans Description.
3. **Clique sur Définir les axes des composants** (Set Component Axes). Place l’origine dans un coin arrière au sol, l’axe rouge le long du dos et l’axe bleu vers le haut. Ce coin est le point d’insertion que tu accroches à un mur et à un sol.
4. **Choisis Horizontal dans Coller sur** (Glue To). Le meuble se colle alors aux sols et aux autres faces horizontales quand tu le déplaces.
5. **Laisse cochée l’option Remplacer la sélection par un composant** et clique sur Créer.

![Un buffet dessiné comme une boîte avec les axes du composant dans son coin arrière bas : un axe le long de la largeur, un le long de la profondeur, un vers le haut pour la hauteur](diagram:component-insertion-point "Schéma : où placer les axes du composant d’un meuble. Avec l’origine dans le coin arrière au sol, chaque copie s’accroche au mur et au sol en un seul geste.")

## Que deviennent les matériaux à l’import ?

Le lecteur glTF de SketchUp traduit le matériau PBR en matériau SketchUp. Selon sa page d’aide, il reprend la couleur diffuse du matériau, donne une couleur diffuse blanche pure aux matériaux texturés, et extrait les valeurs et les cartes de métallicité, de rugosité et d’occlusion ambiante, ainsi que les cartes de normales et d’émission.

| Ce que tu vois après l’import                              | Ce que cela signifie                               | Que faire                                                              |
| ---------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------- |
| Le fil du bois et le tissu apparaissent bien               | La texture de couleur de base est passée           | Rien ; vérifie une fois dans un style texturé                          |
| Le meuble est tout blanc                                   | La texture de couleur ne s’est pas chargée         | Vérifie le format des textures ; réexporte avec des textures JPEG      |
| Trop brillant ou trop mat dans un moteur de rendu          | Rugosité ou métallicité lues autrement             | Ajuste le matériau dans le moteur de rendu, pas dans le fichier source |
| Les couleurs paraissent plus pâles que dans la visionneuse | Les deux logiciels éclairent la scène différemment | Compare sous une lumière neutre avant de toucher la texture            |

Modifie les matériaux à l’intérieur du composant, pour que chaque copie du meuble dans le modèle suive.

## Qu’est-ce qui coince à l’import de meubles dans SketchUp ?

| Symptôme                                   | Cause                                                         | Correction                                                                   |
| ------------------------------------------ | ------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Pas de glTF dans les types de fichiers     | Abonnement Web ou Go, ou version bureau antérieure à 2024     | Passer par une version bureau Pro ou Studio, ou par le COLLADA               |
| Le meuble arrive loin des axes             | L’origine du fichier est loin du modèle                       | Réimporter sans conserver l’origine du dessin et le placer à la main         |
| Il est couché sur le dos                   | Un axe vertical a changé lors d’une conversion                | Pivoter de 90 degrés autour de l’axe rouge, puis créer le composant          |
| Il est bien trop grand ou trop petit       | Unités perdues dans une conversion, ou taille estimée à l’œil | Redimensionner uniformément à la largeur de la fiche avec l’outil Échelle    |
| Un DAE arrive sans textures sur le web     | Textures non zippées avec le modèle, ou chemins faux          | Zipper le modèle et son dossier de textures ensemble, importer le zip        |
| SketchUp ralentit avec beaucoup de chaises | Beaucoup de copies d’un maillage dense                        | Utiliser des composants, masquer ce que la caméra ne voit pas, ou simplifier |

S’il te faut du COLLADA, exporte-le depuis un logiciel qui l’écrit encore. Blender 5.2, utilisé pour le contrôle ci-dessus, ne cite plus le COLLADA dans les [formats d’import et d’export](https://docs.blender.org/manual/fr/5.2/files/import_export.html) de son manuel.

Si le fournisseur n’a qu’un OBJ, [ouvre-le, vérifie sa couleur et sa taille, puis enregistre-le en GLB](/fr/guides/fichier-obj) avant de l’importer.

Pour alléger un fichier dense avant l’import, [compresser un GLB](/fr/guides/compresser-glb) compare la réduction du maillage et des textures avec des résultats mesurés. [Quel format de fichier 3D choisir](/fr/guides/formats-de-fichiers-3d) explique la place de chacun entre GLB, USDZ, OBJ et FBX.

Si un collègue demande un OBJ ou un FBX plutôt qu’un GLB, [OBJ ou FBX](/fr/guides/obj-vs-fbx) dit lequel envoyer. Pour un meuble trop dense, [low poly ou high poly](/fr/guides/low-poly-vs-high-poly) montre où garder la géométrie.

## Comment savoir si l’import a réussi ?

Fais trois contrôles dans SketchUp avant que le meuble n’entre dans un projet :

1. **Taille.** Largeur, profondeur et hauteur mesurées avec l’outil Mètre correspondent à la fiche technique selon ta tolérance, par exemple un centimètre.
2. **Contact.** Le meuble repose sur le plan du sol, les pieds au contact.
3. **Insertion.** Une nouvelle copie glissée depuis le panneau Composants s’accroche au sol et au mur par son coin arrière.

Quand les trois passent, le meuble est prêt pour un plan, une présentation client ou une pièce mise en scène. Le placer de façon crédible dans un rendu de pièce est expliqué dans [les modèles 3D de meubles en home staging](/fr/guides/modeles-3d-meubles-home-staging).

## Où trouver le GLB d’un meuble dont tu n’as qu’une photo ?

Les architectes d’intérieur ont souvent le canapé existant d’un client ou la photo d’un fournisseur, et aucun modèle. Easy Render transforme une photo produit en GLB et en USDZ, avec l’OBJ, le FBX et le BLEND en exports supplémentaires. Tu vérifies la planche de vues gratuite avec un compte gratuit, sans carte, et ne dépenses {{renderCredits}} crédits qu’à la construction du modèle, selon les [tarifs d’Easy Render](/fr/tarifs).

Le GLB passe ensuite par les mêmes étapes d’import, de contrôle de taille et de composant que n’importe quel fichier. Les autres façons d’obtenir un modèle, de l’artiste 3D à la photogrammétrie, sont comparées dans [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d). L’USDZ sert à montrer le meuble au client sur iPhone, comme l’explique [GLB ou USDZ](/fr/guides/glb-vs-usdz).

## FAQ

### Toutes les éditions de SketchUp importent-elles un fichier GLB ?

Non. L’import glTF est arrivé avec SketchUp Desktop 2024.0, et SketchUp le range dans ses abonnements Pro et Studio. SketchUp pour le Web ne cite pas le glTF parmi ses formats d’import : sur le web, tu passes par un fichier COLLADA zippé avec ses textures, ou tu ouvres d’abord le GLB dans une version bureau.

### Puis-je utiliser des meubles de 3D Warehouse ou d’une bibliothèque ?

Oui, si la licence autorise ton usage. Importe d’abord le modèle dans un fichier vide et vérifie sa taille, son orientation et son nombre de triangles avant qu’il entre dans un projet client. Ces modèles viennent de nombreux auteurs : prévois de régler les axes du composant et de renommer chacun.

### Pourquoi mon modèle arrive-t-il à la mauvaise taille ?

En général, une conversion a mal lu les unités, ou le modèle n’a jamais eu les dimensions du vrai meuble. Le glTF stocke des mètres, qu’une étape peut lire comme des pouces. Mesure la largeur avec l’outil Mètre et applique le rapport à tout le meuble. Pour un modèle Easy Render, saisis d’abord ses dimensions dans l’onglet Taille.

### Faut-il éclater le modèle importé ?

Pas pour un meuble que tu placeras plus d’une fois. Fais-en plutôt un composant, pour que chaque copie partage une seule définition et un seul jeu de matériaux. N’éclate le modèle que pour modifier la géométrie elle-même, puis recrée le composant avec ses axes à la base.
