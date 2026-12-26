---

group: "sketch-to-3d-model"
topic: making
title: "Du croquis au modèle 3D : transformer un dessin de meuble"
description: "Passe d’un croquis de meuble à un modèle 3D : quelle vue dessiner, comment la numériser, et quand choisir l’IA, Blender, SketchUp ou la CAO."
date: 2027-01-21
updated: 2027-01-21
author: Jorge Rodríguez
authorType: person
keyword: "transformer un dessin en 3d"
cta: "Dessine ton meuble de trois quarts, numérise la feuille à plat et vois-le en neuf vues dans l’aperçu gratuit avant de retoucher un seul trait."
---

Pour transformer un croquis en modèle 3D, dessine un seul meuble sur une feuille propre, numérise-la à plat et choisis ta méthode. L’IA montre vite l’idée à partir d’un dessin de trois quarts ; dans Blender ou SketchUp, tu décalques une vue de face et une vue de côté pour maîtriser la forme. Pour fabriquer, passe par la CAO.

![Illustration d’un fauteuil à bascule, une moitié en frêne clair et l’autre en argile grise sous un maillage filaire blanc](/blog/illustrations/sketch-to-3d-model/hero.webp "Illustration, pas un résultat Easy Render : un fauteuil à bascule en frêne clair, moitié fini, moitié maillage 3D.")

Ce guide concerne un meuble qui n’existe pas encore. Si tu peux le photographier, commence plutôt par [le modèle 3D d’un meuble depuis une photo](/fr/guides/modele-3d-de-meuble-depuis-une-photo). Si tu as seulement l’idée, sans dessin, [ChatGPT peut dessiner une première image de référence](/fr/guides/chatgpt-modele-3d).

## Quel dessin te faut-il ?

Tout dépend de qui va le lire. **Notre conseil : donne à l’IA un dessin de trois quarts, et décalque à partir d’une vue de face et d’une vue de côté, sans perspective.** Le premier montre trois faces en une seule image ; les deux autres gardent des largeurs et des hauteurs justes.

| Dessin                        | Ce qu’il montre                                                            | Sers-t’en pour                               | Ne t’en sers pas pour                                                                    |
| ----------------------------- | -------------------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Vue de trois quarts           | La face, un côté et le dessus à la fois, donc la profondeur                | L’IA, qui lit le volume dans une seule image | Décalquer. Le côté éloigné est dessiné plus petit : ses lignes ne donnent pas de mesures |
| Vue de face, sans perspective | La largeur, la hauteur et la place des pieds, des tiroirs et des tablettes | Décalquer et vérifier les proportions        | L’IA, si c’est ta seule image : cette vue ne dit rien de la profondeur                   |
| Vue de côté, sans perspective | La profondeur, la hauteur et l’inclinaison d’un dossier ou d’un pied       | Décalquer, à côté de la vue de face          | L’IA, si c’est ta seule image                                                            |

![La même table d’appoint dessinée deux fois : de face, puis de trois quarts avec le dessus, la face et un côté visibles](/blog/illustrations/sketch-to-3d-model/drawing-views.webp "Illustration : une table d’appoint, deux dessins. Les numéros comptent les pieds visibles, deux contre quatre ; ne les mets pas sur ton dessin. Les deux ont été tracés dans Blender, pas à la main.")

Si tu as dix minutes, fais deux dessins : le trois quarts pour l’IA et une vue de face rapide. Celle-ci te servira aussi de règle à la fin, pour vérifier que le modèle a gardé tes proportions.

## Que doit montrer le dessin ?

Chaque élément, fermé et séparé de son voisin. Un dessin peut être beau et oublier ce dont un modèle 3D a besoin, comme le quatrième pied ou le vide sous la tablette du bas.

1. **Un seul meuble par feuille,** en entier, avec un peu de blanc autour.
2. **Des contours fermés,** d’un trait foncé sur papier blanc. Là où deux éléments se touchent, dessine la jonction.
3. **Tous les pieds.** Si l’un se cache derrière un autre, tourne un peu le meuble jusqu’à voir un bout de chacun.
4. **Les vides.** Dessine ce qu’on verrait au travers : le pied arrière, le bord de la tablette, le sol.
5. **Rien d’autre.** Gomme les traits de construction, les flèches, les notes et les mesures.
6. **Les matières sur une autre feuille,** en une phrase, comme « structure en chêne huilé, assise en corde tressée ». Elle te servira si tu corriges les vues.

Si l’arrière compte et qu’il n’est pas uni, dessine-le sur une deuxième feuille. Garde-la pour toi, pour la comparer avec l’arrière du modèle.

![Deux dessins d’une table d’appoint : un propre aux traits fermés, un aux traits ouverts avec mesures et tabouret à côté](/blog/illustrations/sketch-to-3d-model/drawing-ready.webp "Illustration : d’un côté le dessin est prêt, de l’autre non. Ferme les traits, enlève les mesures et ne laisse qu’un meuble sur la feuille.")

### Fais d’abord deux contrôles sur papier

Ils ne coûtent rien et repèrent les erreurs tant qu’une gomme suffit à les corriger.

**1. Fais compter quelqu’un d’autre.** Demande à une personne qui ne connaît pas ton idée combien de pieds, de tiroirs, de portes et de tablettes elle voit, et quelles parties sont ouvertes. Si un chiffre diffère du tien, cet endroit n’est pas clair : redessine-le.

**2. Note le rapport largeur ÷ hauteur.** Mesure la vue de face avec une règle et divise la largeur par la hauteur.

Prends une table d’appoint qui doit faire 50 cm de large et 55 cm de haut : 50 ÷ 55 = 0,91. Si ton dessin fait 10 cm de large et 11 cm de haut, 10 ÷ 11 donne aussi 0,91 et les proportions sont bonnes.

Si le dessin donne 1,05, tu as dessiné une table plus large que prévu. Corrige-la maintenant, et garde ce rapport pour la fin.

## Comment numériser un dessin pour la 3D ?

À plat, sous une lumière uniforme, et enregistré en image. Une photo prise de biais allonge un côté de la feuille, et le meuble se déforme avec elle.

- **Scanner à plat :** 300 ppp (dpi) suffisent. Une feuille A4 donne environ 2480 × 3508 pixels.
- **iPhone ou iPad :** ouvre une note dans Notes, touche le bouton Pièce jointe puis **Scanner des documents**, fais glisser les coins jusqu’aux bords de la feuille et touche **Conserver le scan**, comme l’[explique Apple](https://support.apple.com/fr-fr/108963).
- **Android :** ouvre l’application Google Drive, appuie sur **Appareil photo**, prends la photo, corrige les bords dans **Recadrer et faire pivoter** et enregistre. Les [étapes de Google](https://support.google.com/drive/answer/3145835?hl=fr&co=GENIE.Platform%3DAndroid) laissent le choix entre `.pdf` et `.jpg` : prends `.jpg`.

Si tu te retrouves avec un PDF, convertis-le en image avant de continuer. Sur Mac, ouvre-le dans Aperçu et choisis **Fichier > Exporter**, au [format JPEG ou PNG](https://support.apple.com/fr-fr/guide/preview/prvw1012/mac). Sur un autre appareil, affiche le dessin en plein écran et fais une capture.

Recadre ensuite sur le meuble avec une petite marge, garde au moins 800 pixels sur le petit côté, et monte le contraste jusqu’à ce que le papier soit blanc sans perdre le trait le plus fin. Mesure encore une fois la largeur et la hauteur à l’écran. Si le rapport a bougé, recommence le scan.

## Faut-il choisir l’IA, Blender, SketchUp ou la CAO ?

Réponds à deux questions. Quelqu’un va-t-il fabriquer à partir de ce fichier ? Sais-tu déjà modéliser, ou veux-tu apprendre ?

La CAO, ou conception assistée par ordinateur, est la méthode des plans de fabrication : tu y saisis au clavier chaque cote, c’est-à-dire chaque mesure du meuble.

![Schéma de décision : des cotes exactes mènent à la CAO, modéliser toi-même mène au décalque, voir vite l’idée mène à l’IA](diagram:sketch-route "Schéma : deux questions décident de la méthode, et la première est de savoir si quelqu’un va fabriquer à partir du fichier.")

| Méthode                 | Ce qu’il faut savoir faire                               | Ce que tu obtiens                                                                | Choisis-en une autre si                                             |
| ----------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| IA                      | Numériser un dessin et comparer des vues                 | Un modèle avec ses matières, à montrer, à mettre sur une page ou à voir chez toi | Il te faut des cotes exactes ou un fichier de fabrication           |
| Décalquer dans Blender  | Les bases de la modélisation, ou la patience d’apprendre | Un modèle propre, avec toutes les courbes que tu sais construire                 | Tu n’as jamais ouvert un logiciel 3D et il te le faut cette semaine |
| Décalquer dans SketchUp | Dessiner des faces et les tirer en volumes               | Un modèle net d’un meuble aux lignes droites : table, étagère, rangement         | Le meuble est tapissé ou plein de courbes                           |
| CAO                     | Travailler avec des mesures saisies                      | Un modèle dont les cotes sont celles que tu as écrites                           | L’idée change encore, ou le dessin n’a pas de mesures               |

**L’IA n’est pas la bonne méthode s’il te faut des cotes exactes ou un fichier de fabrication.** Un modèle généré donne à un atelier l’apparence : la forme, les proportions, la matière. Pour fabriquer le meuble, l’atelier a besoin d’un plan coté, c’est-à-dire avec les mesures écrites, qui vient de la CAO ou d’une personne qui le dessine.

Tu peux combiner les méthodes. Sers-toi de l’IA pour trancher entre deux idées, puis décalque celle que tu gardes ou dessine-la en CAO. Les méthodes pour les objets qui existent déjà, comme le scan, sont dans [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d).

## Comment transformer un dessin en modèle 3D avec l’IA ?

Importe le dessin de trois quarts là où tu importerais une photo, et vérifie les vues avant de créer le modèle. Voici les étapes sur Easy Render, avec un compte gratuit et sans carte bancaire pour l’aperçu.

1. **Clique sur Importer une photo** et choisis le scan : JPEG, PNG, WebP ou AVIF. L’aperçu démarre dès que tu as choisi le fichier.
2. **Crée ton compte gratuit** pour voir le résultat. Aucune carte n’est demandée.
3. **Regarde les neuf vues :** huit autour du meuble et une du dessus. Ton dessin est lu comme celui d’un objet réel, en volume : les vues doivent donc montrer un meuble avec ses ombres, pas des traits de crayon.
4. **Recompte, vue par vue.** Reprends les chiffres de ton contrôle sur papier : pieds, tiroirs, tablettes, vides.
5. **Regarde l’arrière.** Ton dessin ne le montre pas, ce que tu vois est donc une proposition. Compare-la avec ta deuxième feuille, si tu en as fait une.
6. **Corrige avant de créer le modèle.** **Corriger une vue** te laisse cliquer sur un point et dire quoi y changer. **Corriger les vues** les redessine toutes, et son champ de texte est l’endroit où nommer la matière, la couleur ou un vide qui doit rester ouvert. Tu vois le coût en crédits avant de confirmer.
7. **Clique sur Créer le modèle 3D.** Il coûte {{renderCredits}} crédits, qui te sont rendus si la création échoue. Les formules sont sur la [page des tarifs](/fr/tarifs).

Tu peux aussi modifier le dessin et l’importer à nouveau : c’est ce que nous ferions pour un élément qui n’a jamais été clair sur le papier. Les aperçus gratuits ont une limite quotidienne, alors vérifie d’abord le dessin avec la liste ci-dessus.

**Donne-lui une taille.** Ouvre l’onglet **Taille** et saisis la largeur, la profondeur ou la hauteur en centimètres. Si tu connais la hauteur, saisis celle-là : tout le modèle s’ajuste en proportion, et les téléchargements comme la vue en réalité augmentée utilisent cette mesure.

**Télécharge-le.** Le GLB sert pour le web, Android et la plupart des logiciels 3D, et l’USDZ pour les appareils Apple. Le menu à côté du bouton de téléchargement propose aussi OBJ, FBX et BLEND, pour continuer à le modifier. Pour SketchUp, suis les étapes pour [importer le GLB](/fr/guides/importer-des-meubles-3d-sketchup).

## Comment décalquer un dessin dans Blender ?

Importe la vue de face dans le logiciel, règle sa taille une seule fois et construis ton modèle en suivant les traits. Blender est gratuit, et son manuel (en anglais) décrit les [images de référence](https://docs.blender.org/manual/en/latest/modeling/empties.html) prévues pour cela. Voici les noms de l’interface en français, avec l’anglais entre parenthèses.

1. **Passe en vue de face** avec le `1` du pavé numérique, ou **Vue > Point de vue > Face (View > Viewpoint > Front)** si ton clavier n’en a pas.
2. **Ajoute le dessin** sans quitter cette vue : **Ajouter > Image > Référence (Add > Image > Reference)**, puis choisis le fichier. S’il n’est pas face à toi, supprime-le, reviens en vue de face et ajoute-le à nouveau.
3. **Laisse voir le modèle au travers.** Dans l’onglet **Données objet (Object Data)** de l’image, règle **Profondeur (Depth)** sur **Devant (Front)**, coche **Opacité (Opacity)** et baisse-la. C’est ce que conseille le manuel.
4. **Règle la taille.** Calcule un seul nombre, expliqué plus bas, et saisis-le dans **Taille (Size)**, dans le même onglet.
5. **Ajoute la vue de côté** de la même façon, depuis **Vue > Point de vue > Droite (Right)**, ou le `3` du pavé numérique. Calcule sa propre **Taille** avec la profondeur du meuble au lieu de la largeur. Appuie ensuite sur `G` et fais-la glisser pour mettre ses pieds au niveau de ceux de la vue de face.
6. **Construis avec des boîtes et des cylindres** sur les traits : plateau, pieds, tablette. Garde les arêtes arrondies et les matières pour la fin.

![Vue de face dans Blender : le dessin au trait d’une table d’appoint, plateau et pied gauche déjà couverts par des boîtes](/blog/figures/sketch-to-3d-model/tracing-view.webp "Blender 5.2, vue de face : le dessin par-dessus, peu opaque, et les premières boîtes construites sous ses traits.")

**Le nombre à saisir dans Taille.** Multiplie la largeur voulue par les pixels du grand côté de l’image, puis divise par les pixels qu’occupe le meuble :

> Taille = largeur du meuble en mètres × grand côté de l’image en pixels ÷ largeur du meuble en pixels

Pour notre table d’appoint, l’image fait 1200 × 1200 pixels et la table en occupe 804 d’un bord à l’autre. Elle doit faire 50 cm de large, donc 0,50 × 1200 ÷ 804 = 0,746. Dans Blender, tape les décimales avec un point : `0.746`.

Pour lire ces pixels, ouvre l’image dans un éditeur qui affiche la taille d’une sélection et trace un cadre d’un bord extérieur du meuble à l’autre. La largeur du cadre est le nombre qu’il te faut.

Pour vérifier, ajoute un cube, appuie sur `N` et règle ses **Dimensions** sur 0,50 × 0,40 × 0,55 m. En vue de face, clique sur le dessin pour le sélectionner, appuie sur `G` et fais-le glisser jusqu’à ce que le bord gauche et les pieds de la table s’alignent sur le bord gauche et la base du cube.

Le bord droit et le haut doivent alors coïncider aussi ; sinon, corrige d’abord la **Taille**.

Ne décalque pas ainsi un trois quarts dessiné à la main. Garde-le ouvert à côté du logiciel et regarde-le.

## Comment décalquer un dessin dans SketchUp ?

Pose la vue de face à plat, décalque chaque élément comme une face et tire-la en volume. Cette méthode convient aux meubles faits de planches droites.

1. **Recadre d’abord le dessin.** SketchUp réduit toute image de plus de [1024 × 1024 pixels](https://help.sketchup.com/fr/sketchup/importing-and-exporting-image-files) : ne les gaspille pas en papier blanc.
2. **Importe-le :** **Fichier > Importer**, puis **Utiliser comme image (Use As Image)**. Clique une fois pour le premier coin et une deuxième fois pour le coin opposé.
3. **Regarde-le d’aplomb :** dans **Caméra > Vues standard**, choisis la vue du dessus **(Top)**, que SketchUp appelle **Dessus** ou **Aérienne**, et active la **Projection parallèle (Parallel Projection)**. Les deux réglages figurent dans les [étapes de SketchUp pour tracer une image](https://help.sketchup.com/fr/sketchup/importing-and-using-2d-images).
4. **Fixe la mesure.** Avec l’[outil Mètre (Tape Measure)](https://help.sketchup.com/fr/sketchup/scaling-your-model-or-parts-your-model), clique sur les deux extrémités d’une largeur connue, saisis la vraie largeur, appuie sur Entrée et accepte le redimensionnement.
5. **Décalque un élément à la fois, en forme fermée,** et donne-lui sa vraie profondeur avec [Pousser/Tirer (Push/Pull)](https://help.sketchup.com/fr/sketchup/pushing-and-pulling-shapes-3d). Sélectionne ensuite tout l’élément, fais un clic droit et choisis **Créer un groupe (Make Group)** avant de décalquer le suivant : un [groupe](https://help.sketchup.com/fr/sketchup/grouping-geometry) empêche les éléments de se coller entre eux.
6. **Ajoute ce que la vue de face cache.** Copie les pieds avant pour faire les pieds arrière.
7. **Redresse le meuble.** Tu as décalqué la face couchée : sélectionne tout et fais pivoter l’ensemble de 90° avec l’outil [Faire pivoter (Rotate)](https://help.sketchup.com/fr/sketchup/flipping-mirroring-rotating-and-arrays).

SketchUp peut aussi partir d’une image en perspective avec [Adapter une photo (Match Photo)](https://help.sketchup.com/fr/sketchup/matching-photo-model-or-model-photo). La fonction demande des angles droits, une vue à environ 45° d’un coin, deux points de fuite et une image non rognée. Un croquis à main levée réunit rarement les quatre : décalque plutôt la vue de face.

## Comment passer d’un dessin 2D coté à un modèle 3D ?

En CAO, où tu saisis chaque mesure et où le dessin ne sert que de fond. Un dessin coté est un dessin technique : les chiffres comptent plus que les traits.

- **Fusion :** **Insérer > Zone de dessin (Insert > Canvas)** place l’[image sur un plan](https://help.autodesk.com/cloudhelp/FRA/Fusion-Model/files/SLD-INSERT-CANVAS.htm) : le logiciel demande l’image et un plan, choisis celui de face. Fais ensuite un clic droit dessus dans le dossier **Zones de dessin (Canvases)**, choisis [**Calibrer (Calibrate)**](https://help.autodesk.com/cloudhelp/FRA/Fusion-Model/files/SLD-SCALE-CANVAS.htm), clique sur deux points et saisis la distance qui les sépare.
- **FreeCAD :** **Fichier > Importer** transforme l’image en [plan d’image](https://wiki.freecad.org/Std_Import) (page en anglais). Double-clique dessus dans l’arborescence, choisis le plan de face (XZ), appuie sur **Calibrer (Calibrate)**, désigne deux points et saisis la cote.

Calibre sur la plus longue cote écrite sur le dessin, car un petit écart pèse moins sur une grande distance. Vérifie ensuite une deuxième cote. Si elles se contredisent, fie-toi au chiffre écrit et non au trait.

Construis ensuite par-dessus l’image. Commence une esquisse, un dessin à plat, sur le même plan, trace le contour d’un élément, saisis ses vraies cotes et donne-lui du volume avec [**Extruder (Extrude)**](https://help.autodesk.com/cloudhelp/FRA/Fusion-Model/files/SLD-EXTRUDE-SOLID.htm) dans Fusion ou **Protrusion (Pad)** dans FreeCAD. Recommence pour chaque élément.

Si ce n’est pas ton métier et que tu dois confier le meuble à un atelier, [faire appel à un modeleur 3D](/fr/comparatifs/modeleur-3d-ou-ia) peut être plus court. Demande-lui un plan coté en plus du modèle.

## Comment vérifier le modèle par rapport au croquis ?

Avec les deux mêmes contrôles que sur le papier, dans le même ordre.

1. **Compte.** Fais faire un tour complet au modèle et compte les pieds, les tiroirs, les portes, les tablettes et les vides. Mieux encore, demande à la personne qui a compté sur le papier.
2. **Compare le rapport.** Ouvre le GLB dans une visionneuse 3D qui affiche ses dimensions, comme la nôtre sur `easyrender.ai/3d-viewer` (page en anglais), et divise la largeur de la face par la hauteur. La face peut correspondre à l’une ou l’autre des deux mesures au sol : regarde le modèle pour savoir laquelle.

Pour la table d’appoint, le dessin donnait 0,91. Si le modèle mesure 52 cm de large et 55 cm de haut, cela donne 0,95, soit environ 4 % plus large que sur le dessin.

L’importance de ces 4 % dépend de l’usage. Pour montrer une idée, mets le modèle à côté du dessin et juge à l’œil. Pour un meuble qui doit entrer dans une niche, ne te fie jamais à un rapport : passe par la CAO.

## Quels problèmes peux-tu rencontrer, et comment les corriger ?

Commence par le papier, c’est le plus facile à changer. Dans le tableau, les lignes consacrées au dessin sont nos conseils, pas des résultats de tests ; les deux dernières viennent du fonctionnement de Blender et de SketchUp.

| Ce que tu vois                                      | À vérifier d’abord                                    | Correction                                                                                                               |
| --------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Un pied de trop ou en moins                         | Un pied était caché ou son contour ouvert             | Tourne le meuble sur le dessin jusqu’à voir tous les pieds, et ferme chacun                                              |
| Un vide devient plein                               | Rien dans le dessin ne dit que c’est vide             | Dessine ce qu’on voit au travers, ou nomme le vide dans **Corriger les vues**                                            |
| La mauvaise matière                                 | Le dessin n’a que des traits                          | Nomme la matière et la couleur dans **Corriger les vues**                                                                |
| Des notes ou des flèches apparaissent sur le meuble | Elles étaient sur le dessin                           | Gomme-les et recommence le scan                                                                                          |
| Le meuble est plus large ou plus bas que ton dessin | La feuille a été photographiée de biais               | Numérise-la à plat, corrige les coins et vérifie le rapport                                                              |
| À l’import, un message dit que l’image semble vide  | Les traits sont trop pâles                            | Repasse-les au stylo foncé ou monte le contraste                                                                         |
| Deux meubles collés l’un à l’autre                  | Deux dessins sur une même feuille                     | Recadre et importe-les un par un                                                                                         |
| L’arrière n’est pas celui que tu imaginais          | La vue de trois quarts ne le montre pas               | Corrige la vue arrière avant de créer le modèle                                                                          |
| Dans Blender, le dessin disparaît quand tu tournes  | L’image ne s’affiche que dans certaines vues          | Dans **Afficher dans (Show in)**, active **Perspective** et désactive **Seulement aligné sur l’axe (Only Axis Aligned)** |
| Dans SketchUp, les traits sont flous                | L’image dépassait 1024 × 1024 pixels et a été réduite | Recadre sur le meuble et importe-la à nouveau                                                                            |

## FAQ

### Un croquis au crayon suffit-il, ou faut-il de l’encre ?

Pour décalquer, le crayon suffit : il faut seulement voir les traits. Pour l’IA, notre conseil est de donner le contour le plus net possible : repasse les traits définitifs au stylo foncé, gomme le reste et monte le contraste. Si les traits sont très pâles, l’image peut être refusée à l’import, comme si elle était vide.

### L’IA peut-elle lire les mesures écrites sur mon dessin ?

Nous te conseillons de les gommer avant de numériser, pour ne laisser que les traits du meuble. Sur Easy Render, tu saisis la largeur, la profondeur ou la hauteur dans l’onglet Taille, et les fichiers l’utilisent. Si chaque cote doit être exacte, travaille en CAO et saisis-les une par une, avec le dessin en fond.

### Peut-on transformer un croquis en modèle 3D gratuitement ?

Oui, si tu modélises toi-même : Blender et FreeCAD sont gratuits et acceptent ton dessin en fond. Avec l’IA d’Easy Render, l’aperçu en neuf vues est gratuit avec un compte et sans carte bancaire, dans une limite quotidienne. Corriger une vue ou créer le fichier 3D coûte des crédits.

### Quel fichier télécharger pour continuer à modifier ?

Pour Blender, prends le BLEND, ou le GLB si tu veux un fichier que d’autres logiciels ouvrent aussi. Pour SketchUp, prends le GLB si tu as un abonnement Pro ou Studio sur ordinateur, version 2024 ou plus ; garde le FBX et l’OBJ pour les logiciels qui les demandent. Conserve une copie intacte et travaille sur une autre.
