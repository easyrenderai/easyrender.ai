---

group: "augmented-reality-furniture"
topic: stores
title: "Réalité augmentée pour meubles : ce qu’il faut tester"
description: "Teste un modèle de meuble en réalité augmentée sur iPhone et Android avant tes clients : QR code, orientation, pose au sol et retour à la fiche produit."
date: 2026-12-01
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "réalité augmentée meuble"
cta: "Commence par une photo nette d’une table ou d’un fauteuil, vérifie son aperçu gratuit des angles et teste le modèle terminé sur deux téléphones avant tes clients."
---

Avec la réalité augmentée, un client pose le modèle 3D d’une chaise ou d’une table sur son sol, via la caméra du téléphone. Avant de la proposer, teste un produit de bout en bout : le QR code ou le bouton, la visionneuse sur iPhone et Android, la pose au sol et le retour à la fiche produit.

![Illustration d’un fauteuil, sa moitié gauche en volume gris uni et sa moitié droite en argile grise mate couverte d’un fin maillage filaire blanc, sur fond sombre](/blog/illustrations/augmented-reality-furniture/hero.webp "Illustration, pas un résultat Easy Render : un fauteuil dessiné moitié en volume plein, moitié en argile avec un maillage filaire.")

> **Commence là où commence le client.** Ouvre la fiche produit en invité, sur l’appareil qu’un acheteur utiliserait, et suis le même bouton ou le même QR code que lui.

## Que montre la réalité augmentée à un acheteur de meubles ?

Elle montre le meuble chez lui : sa forme, sa finition et l’effet qu’il fait à côté du canapé qu’il a déjà. Le téléphone détecte le sol, y pose le modèle, et le client tourne autour ou le déplace du doigt.

Une fois que tu as saisi sa largeur, sa profondeur ou sa hauteur dans l’onglet Taille de son rendu Easy Render, le client voit le meuble à la taille réelle indiquée. Sans ces dimensions, le modèle s’ouvre à une taille arbitraire, et le client l’ajuste en pinçant l’écran.

Si tu hésites encore pour ta boutique, [le guide de la réalité augmentée dans le retail](/fr/guides/realite-augmentee-magasin) compare cet usage aux autres, avec la source de chaque exemple.

## Quelle voie de réalité augmentée s’ouvre sur chaque téléphone ?

Chaque plateforme a sa visionneuse native, et chacune veut son propre fichier. [AR Quick Look](https://developer.apple.com/quick-look-gallery/), chez Apple, ouvre les fichiers USDZ depuis Safari sur iPhone et iPad. [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr), chez Google, ouvre les fichiers GLB ou glTF sur les téléphones Android compatibles ARCore, les services Google Play pour la réalité augmentée.

| Appareil et voie                               | Fichier ouvert | À vérifier en premier                                                         |
| ---------------------------------------------- | -------------- | ----------------------------------------------------------------------------- |
| iPhone ou iPad, Safari, Quick Look             | USDZ           | Le fichier s’ouvre, garde sa finition et regarde dans le bon sens             |
| Téléphone Android avec ARCore, Scene Viewer    | GLB ou glTF    | Le modèle se charge depuis un lien public, sans connexion qui bloque          |
| Chrome sur Android avec WebXR                  | GLB            | La session démarre dans la page et y revient à la fermeture                   |
| Ordinateur ou téléphone sans réalité augmentée | Aucun          | Les photos, les dimensions écrites et les boutons d’achat restent accessibles |

La plupart des boutiques n’appellent pas ces visionneuses à la main. Le composant open source [model-viewer](https://modelviewer.dev/examples/augmentedreality/) affiche un GLB dans la page et, avec `ar-modes="webxr scene-viewer quick-look"`, le confie à la voie que le téléphone prend en charge.

Sur iPhone, il lui faut un USDZ : soit un fichier séparé indiqué dans `ios-src`, soit un fichier que model-viewer crée à partir du GLB au moment où le client touche le bouton.

Teste donc la configuration que tu publies vraiment. Un USDZ séparé peut diverger du GLB après une retouche, et un USDZ converti dépend du convertisseur. Le guide sur le [fichier USDZ](/fr/guides/fichier-usdz) explique le côté Apple, et celui sur le [fichier GLB](/fr/guides/fichier-glb) couvre le fichier que lisent Android et le web.

## Étape 1 : teste la fiche produit sur un ordinateur

Ouvre la page du modèle sur un ordinateur et vérifie que le modèle, le nom du produit et le QR code correspondent à l’annonce. Avec des variantes, change de couleur ou de finition et regarde de nouveau. L’erreur la plus courante : un QR code qui ouvre toujours le chêne alors que le client a choisi le noyer.

![Navigateur d’ordinateur avec le modèle d’une table en bois et un QR code à côté](/blog/figures/augmented-reality-furniture/desktop-en.webp "Une page publique de modèle Easy Render dans un navigateur d’ordinateur, ici en anglais. La table tourne en 3D, et le QR code ouvre la même page sur un téléphone.")

Scanne ensuite le QR code avec l’appareil photo d’un téléphone et lis l’adresse avant de l’ouvrir. Elle doit contenir le produit et la variante, et s’ouvrir sans connexion, car ni Quick Look ni Scene Viewer ne peuvent charger un fichier protégé par un identifiant.

Le même lien fonctionne sur papier si tu vends à des boutiques. La taille d’impression et la marge blanche du code sont expliquées dans [le guide de la line sheet avec QR code](/fr/guides/line-sheet). Pour une étiquette, un carton ou une vitrine, [comment imprimer un QR code de réalité augmentée](/fr/guides/qr-code-realite-augmentee) indique la taille, le papier et le test à faire avant le tirage.

## Étape 2 : ouvre la page sur un téléphone

Sur le téléphone, la page affiche d’abord le modèle dans le navigateur, avec un bouton qui ouvre la caméra. Sur les pages publiques de modèles d’Easy Render, c’est le bouton « Voir chez toi » (« View in your room » sur la capture en anglais), et la même page répond au QR code de l’ordinateur.

![La même table en bois dans un navigateur à la taille d’un téléphone, avec un bouton View in your room en dessous](/blog/figures/augmented-reality-furniture/phone-en.webp "La page publique d’un modèle Easy Render, ici en anglais, dans un navigateur à la taille d’un téléphone, avant l’ouverture de la visionneuse native.")

Vérifie que le bouton apparaît sur un téléphone compatible et reste caché, ou laisse la place aux photos, sur un téléphone qui ne l’est pas. Touche-le ensuite sur un iPhone dans Safari et sur un téléphone Android dans Chrome : ce sont les deux voies que prendront la plupart des clients.

Chaque modèle terminé chez Easy Render se télécharge aussi en GLB et en USDZ, avec l’OBJ, le FBX et le BLEND en exports supplémentaires. L’aperçu des angles est gratuit, et le prix du modèle terminé figure sur les [tarifs d’Easy Render](/fr/tarifs).

## Étape 3 : contrôle le meuble une fois la caméra ouverte

Choisis un sol dégagé et bien éclairé, et prends une note écrite pour chaque appareil testé. Voici les contrôles, dans l’ordre où tu les rencontreras :

1. Vise le sol avec le téléphone et attends que la visionneuse le détecte. Une pièce sombre ou un sol uni et brillant peut l’empêcher de trouver une surface.
2. Pose le meuble et compare sa face avant avec la photo produit. Il doit te faire face, sans montrer son côté ni son dos.
3. Regarde les pieds de près, à hauteur du sol. Ils doivent tous toucher le sol, sans vide et sans s’y enfoncer.
4. Fais le tour et cherche une inclinaison, un panneau arrière manquant ou une finition qui change sous la lumière de la pièce.
5. Ferme la visionneuse et vérifie que tu reviens sur la même fiche produit, avec la même variante toujours sélectionnée.

Note le téléphone, le navigateur, la variante et ce que tu as vu à chaque essai. Une courte capture vidéo de l’écran pour chaque défaut t’évite des suppositions plus tard.

## Qu’est-ce qui coince, et pourquoi ?

La plupart des défauts viennent du fichier, pas du téléphone. La [spécification glTF](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) fixe les règles que suit tout GLB : +Y vers le haut, l’avant du modèle tourné vers +Z, et une unité égale à un mètre.

| Ce que tu vois                              | Cause habituelle                                                       | Ce qu’il faut corriger                                                                                                               |
| ------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Le meuble apparaît de côté                  | L’avant du modèle ne regardait pas vers +Z à l’export                  | Fais-le pivoter dans Blender, applique la rotation et exporte de nouveau                                                             |
| Les pieds flottent au-dessus du sol         | Le point le plus bas du modèle est au-dessus de son origine            | Déplace le modèle pour que sa base repose à la hauteur zéro                                                                          |
| Le meuble paraît minuscule ou énorme        | Aucune dimension saisie, ou mauvaises unités à l’export                | Modèle Easy Render : saisis ses dimensions dans l’onglet Taille. Autre fichier : vérifie l’échelle dans Blender et exporte à nouveau |
| La finition change d’un téléphone à l’autre | L’USDZ et le GLB viennent de versions différentes du modèle            | Recrée l’USDZ à partir du GLB actuel et teste de nouveau les deux                                                                    |
| La mauvaise couleur s’ouvre                 | Le QR code ou le bouton pointe vers la variante par défaut             | Associe chaque variante à son propre modèle et à son propre lien                                                                     |
| La caméra ne trouve jamais le sol           | Peu de lumière, un sol uni et brillant, ou un téléphone non compatible | Teste à la lumière du jour sur un sol texturé, et garde les photos en solution de repli                                              |

Pour lire un fichier avant de le publier, dépose le GLB dans la visionneuse 3D en ligne d’Easy Render, une page en anglais. Elle ouvre le modèle dans le navigateur sans l’envoyer sur un serveur, et tu vois dans quel sens il regarde et si sa base repose à plat.

## Comment le client revient-il à la fiche produit ?

C’est au retour que la réalité augmentée pour meubles perd des acheteurs. Les deux visionneuses natives s’ouvrent hors de la page, et le client doit retrouver le bon produit, avec la bonne variante, pour acheter.

Quick Look et Scene Viewer proposent chacun une aide. Quick Look peut afficher une bannière avec ton propre appel à l’action, comme Ajouter au panier, défini dans le lien vers l’USDZ. Scene Viewer accepte un `title` pour le modèle et un `link` qui ajoute un bouton de retour vers la page de ton choix.

Quelle que soit ta plateforme, vérifie que le client peut fermer la visionneuse, ajouter le meuble au panier et payer sans recharger le modèle. Si cela demande plus d’un geste depuis la vue caméra, corrige-le avant d’ajouter la réalité augmentée au produit suivant.

## Ce que la réalité augmentée ne dit pas au client

La réalité augmentée montre un modèle, pas le meuble lui-même. La lumière de la pièce change l’aspect d’une finition, un écran de téléphone décale les couleurs, et le modèle n’est jamais plus fidèle que le fichier qui le porte.

Avant de publier un modèle, fais-le tourner et compare le dos et la base avec le vrai meuble. La façon dont chaque méthode aboutit à un modèle est décrite dans [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d).

Garde sur la page les photos d’origine, les dimensions écrites et la liste des matériaux, pour chaque acheteur. La réalité augmentée s’y ajoute. Elle ne les remplace jamais.

## FAQ

### Les photos d’origine et les dimensions comptent-elles encore ?

Oui. La réalité augmentée montre l’effet possible d’un meuble dans une pièce, mais ce sont les photos et la largeur, la profondeur et la hauteur mesurées que l’acheteur vérifie avant de commander. Garde-les liées à la variante choisie, avec une unité pour chaque valeur, et visibles pour les clients dont le téléphone n’ouvre pas la réalité augmentée.

### Peut-on tester la réalité augmentée d’un meuble sur un ordinateur ?

En partie. Un ordinateur montre si le modèle se charge, si le nom du produit est juste et si le QR code ouvre la bonne page. Poser le meuble sur un sol demande un vrai téléphone : refais les contrôles caméra sur un iPhone avec Safari et un Android avec Chrome avant de la proposer aux clients.

### Quel fichier chaque téléphone demande-t-il pour la réalité augmentée ?

Un iPhone ou un iPad demande un USDZ, qu’AR Quick Look ouvre depuis Safari. Un téléphone Android avec ARCore demande un GLB ou un glTF, qu’ouvrent Scene Viewer ou WebXR dans Chrome. Garde un GLB de référence, crée l’USDZ à partir de lui, et teste les deux après chaque modification pour qu’ils montrent toujours la même finition.

### Que doivent voir les clients dont le téléphone n’ouvre pas la réalité augmentée ?

La même fiche produit, sans rien de moins. Garde visibles les photos d’origine, les dimensions et les options du produit, et affiche la visionneuse 3D du navigateur si le téléphone peut la charger. Vérifie ensuite qu’un client peut toujours choisir une variante et l’ajouter au panier sans jamais ouvrir la vue caméra.
