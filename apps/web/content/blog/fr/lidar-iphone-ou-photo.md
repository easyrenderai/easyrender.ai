---

group: "lidar-vs-photo"
topic: making
title: "LiDAR sur iPhone : quels modèles en ont un et à quoi il sert"
description: "La liste des iPhone et iPad avec LiDAR, ce que mesure le capteur, et quand scanner un objet en 3D, faire beaucoup de photos ou partir d’une seule."
date: 2027-01-26
updated: 2027-01-26
author: Jorge Rodríguez
authorType: person
keyword: "lidar iphone"
cta: "Pas de LiDAR, ou le meuble n’est pas devant toi ? Importe la photo que tu as déjà et regarde ses neuf vues avant de créer quoi que ce soit."
---

Les iPhone équipés d’un scanner LiDAR sont les Pro et Pro Max, de l’iPhone 12 Pro à l’iPhone 18 Pro Max. Côté iPad, seuls certains iPad Pro en ont un. Le LiDAR sert à scanner une pièce de la maison ou un grand meuble uni que tu as devant toi ; si tu n’as qu’une photo, pars de cette photo.

![Illustration d’une lanterne de jardin japonaise en pierre, moitié granit gris, moitié argile grise sous un maillage blanc](/blog/illustrations/lidar-vs-photo/hero.webp "Illustration, pas un résultat Easy Render : une lanterne de jardin en pierre, moitié granit, moitié maillage 3D.")

## Quels iPhone et iPad ont un scanner LiDAR ?

Nous avons consulté les listes d’Apple pour l’[iPhone](https://support.apple.com/fr-fr/guide/iphone/aside/iphc07537a89/ios) et l’[iPad](https://support.apple.com/fr-fr/guide/ipad/aside/ipad8a95fdc0/ipados) le 26 décembre 2026. Le mot à chercher est « Pro ». Un modèle récent ou cher ne suffit pas : l’iPhone Duo et l’iPhone Air n’ont pas ce capteur.

| Modèle                       | Avec LiDAR                                                   | Sans LiDAR                                          |
| ---------------------------- | ------------------------------------------------------------ | --------------------------------------------------- |
| iPhone 18 et Duo             | 18 Pro, 18 Pro Max                                           | iPhone Duo                                          |
| iPhone 17 et Air             | 17 Pro, 17 Pro Max                                           | iPhone 17, 17e, iPhone Air                          |
| iPhone 12 à 16               | Pro et Pro Max de chaque année                               | Tous les autres : standard, mini, Plus, SE et 16e   |
| iPhone 11 ou plus ancien     | Aucun                                                        | Tous, y compris le 11 Pro et les premiers SE        |
| iPad Pro, 11 pouces ou moins | 2e, 3e et 4e générations, M4, M5                             | 11 pouces 1re génération, 10,5 pouces et 9,7 pouces |
| iPad Pro, plus grand         | 12,9 pouces à partir de la 4e génération, 13 pouces M4 et M5 | 12,9 pouces, de la 1re à la 3e génération           |
| Autres iPad                  | Aucun                                                        | iPad Air, iPad mini, iPad                           |

**Pour vérifier celui que tu as en main :**

1. Ouvre **Réglages**, touche **Général**, puis **Informations**, et lis **Nom du modèle**. Apple montre [où le trouver](https://support.apple.com/fr-fr/guide/iphone/iph3dd5fc7e/ios).
2. S’il contient « Pro », cherche-le dans le tableau. Si tu ne vois qu’un numéro, touche-le et cherche-le dans la [liste des modèles d’iPhone](https://support.apple.com/fr-fr/108044) d’Apple. Sous chaque modèle qui a le capteur, cette page indique « Il y a un scanner LiDAR ». Pour un iPad, prends la [liste des modèles d’iPad](https://support.apple.com/fr-fr/108043), qui mentionne le scanner LiDAR sous chaque modèle équipé.
3. Pour un modèle sorti après ce guide, ouvre ses caractéristiques sur le site d’Apple et lis la rubrique **Capteurs**. La [page de l’iPhone 18 Pro](https://www.apple.com/fr/iphone-18-pro/specs/) y affiche « Scanner LiDAR ». Si la tienne ne le fait pas, ton modèle n’a pas de LiDAR.

## À quoi sert le LiDAR sur un iPhone ?

Il mesure des distances. L’appareil photo s’en sert [pour faire la mise au point plus vite quand il fait sombre et pour les portraits en mode Nuit](https://www.apple.com/fr/newsroom/2020/10/apple-introduces-iphone-12-pro-and-iphone-12-pro-max-with-5g/). Les apps l’utilisent pour mesurer, pour faire le plan d’une pièce ou pour aider à créer le modèle 3D d’un objet.

**Le LiDAR ne voit pas les couleurs.** Apple décrit la [profondeur de la scène](https://developer.apple.com/documentation/arkit/arframe/scenedepth) comme la distance entre l’appareil photo et ce qui se trouve devant lui, et précise à quel point le téléphone est sûr de chaque distance.

Le veinage du bois ou le tissu d’un modèle scanné vient de l’appareil photo, qui prend des images ordinaires pendant que tu te déplaces. Le capteur émet sa propre lumière infrarouge, l’appareil photo non : Apple demande donc un [bon éclairage](https://developer.apple.com/videos/play/wwdc2023/10191/) pour obtenir des couleurs justes.

## Scene depth, RoomPlan ou Object Capture : de quoi as-tu besoin ?

Quatre fonctions d’Apple se cachent derrière le mot « LiDAR », et elles ne donnent pas la même chose. Tu ne les trouveras pas sous forme de boutons sur ton téléphone : elles fonctionnent à l’intérieur des apps. Connaître leur nom t’aide à choisir la bonne.

| Fonction             | En clair                                      | Ce que tu obtiens                                                                                                                                                            | Ce qu’il lui faut                                                                                                                                           |
| -------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Scene depth          | À quelle distance est chaque chose ?          | Des distances, pas un modèle                                                                                                                                                 | Le LiDAR                                                                                                                                                    |
| Scene reconstruction | Quelle forme a l’espace autour de moi ?       | [Un maillage de ce qui t’entoure](https://developer.apple.com/documentation/arkit/visualizing-and-interacting-with-a-reconstructed-scene), utilisé pour la réalité augmentée | Le LiDAR                                                                                                                                                    |
| RoomPlan             | Où sont les murs, les portes et les meubles ? | [Un plan 3D de la pièce](https://developer.apple.com/documentation/roomplan), où les meubles sont de simples boîtes                                                          | Le LiDAR                                                                                                                                                    |
| Object Capture       | À quoi ressemble cet objet précis ?           | Un modèle avec ses couleurs et sa texture                                                                                                                                    | Pour capturer sans ordinateur, [un iPhone Pro à partir du 12 Pro, ou un iPad Pro à partir de 2021](https://developer.apple.com/videos/play/wwdc2023/10191/) |

**Pour une pièce, cherche RoomPlan. Pour un meuble, cherche Object Capture.** Un piège : l’iPad Pro de 2020 a bien un LiDAR, mais Object Capture ne commence qu’avec le modèle de 2021.

## Quelle application LiDAR choisir sur iPhone ?

**Pour un objet, Reality Composer.** C’est l’app d’Apple, elle est gratuite et elle contient Object Capture. Ne la confonds pas avec Reality Composer Pro, un logiciel pour Mac.

Sa [page sur l’App Store](https://apps.apple.com/fr/app/reality-composer/id1462358802) demande iOS 17 ou une version ultérieure. Elle s’installe aussi sur des téléphones sans LiDAR, mais Object Capture exige un iPhone Pro à partir du 12 Pro, ou un iPad Pro à partir de 2021.

**Pour une pièce, n’importe quelle app qui dit utiliser RoomPlan.** Lis sa description sur l’App Store avant de l’installer et cherche trois choses : le mot RoomPlan ou « scan de pièce », un iPhone avec LiDAR parmi les conditions, et un format d’export que tu sais ouvrir.

Fais pareil pour toute autre app qui scanne des objets : cherche « Object Capture », et l’USDZ ou le GLB à l’export.

## Faut-il scanner, faire beaucoup de photos ou partir d’une seule ?

Réponds à quatre questions avant de sortir ton téléphone.

1. As-tu l’objet devant toi, avec la place d’en faire le tour ?
2. Est-il grand et uni (une seule couleur, sans motif), ou petit et plein de détails ?
3. A-t-il des parties fines, brillantes ou transparentes ?
4. As-tu besoin que la capture te donne ses dimensions ?

![Quatre cas : beaucoup de photos pour un motif, scan LiDAR pour une pièce ou un meuble uni, artiste 3D ou une photo sinon](diagram:scan-photos-or-one-photo "Schéma : trouve ton objet et lis la méthode en dessous. Pour une pièce de la maison, il faut un iPhone ou un iPad avec LiDAR.")

Dans ce tableau, « modèle Pro » veut dire un iPhone Pro à partir du 12 Pro ou un iPad Pro à partir de 2021.

| Ton cas                                                              | Notre choix                                                | Pourquoi                                                                                     | Ce que ça te demande                                                                              |
| -------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Une pièce, pour un plan ou un aménagement                            | Un scan avec une app RoomPlan                              | C’est fait pour ça, et l’app prend les mesures                                               | Une pièce à la fois, lumières allumées                                                            |
| Un grand meuble uni devant toi                                       | Un scan avec Object Capture                                | La profondeur aide là où une surface lisse n’offre aucun repère à l’appareil photo           | Un iPhone Pro à partir du 12 Pro, ou un iPad Pro à partir de 2021, et la place d’en faire le tour |
| La capture doit te donner les dimensions                             | Un scan, puis un contrôle au mètre ruban                   | Le téléphone mesure des distances ; une photo, non                                           | Une mesure prise sur le vrai meuble, pour comparer                                                |
| Un objet opaque avec un veinage ou un motif                          | Un scan si tu as un modèle Pro ; sinon, beaucoup de photos | Le motif donne des repères à l’appareil photo, et n’importe quel appareil numérique convient | En faire le tour avec le téléphone, ou beaucoup de photos qui se recouvrent et un logiciel        |
| Un petit objet plein de détails                                      | Beaucoup de photos                                         | Dans l’étude de 2021, le LiDAR était moins précis sur les surfaces de moins de 10 cm         | Des photos de près, avec recouvrement, et un logiciel                                             |
| Un grand meuble uni, sans modèle Pro                                 | Une photo                                                  | Pour s’assembler, les photos ont besoin d’un veinage ou d’un motif                           | Vérifier les côtés que la photo ne montre pas, et ajouter une mesure                              |
| Le meuble n’est pas là : photo du fournisseur, déjà vendu, trop loin | Une photo                                                  | Il n’y a rien à scanner                                                                      | Vérifier les côtés que la photo ne montre pas                                                     |
| Un catalogue qui a déjà de bonnes photos                             | Une photo par produit                                      | Tu n’as pas à remettre en place et à capturer chaque produit                                 | Une vérification, produit par produit                                                             |
| Verre, miroir, métal poli ou parties très fines                      | Un artiste 3D, ou une photo bien vérifiée                  | Apple déconseille de les scanner                                                             | Comparer chaque partie avec l’objet réel                                                          |
| Un élément qui doit s’emboîter dans un autre                         | Aucun des trois : la CAO (dessin technique sur ordinateur) | Il faut des cotes exactes, pas une capture                                                   | Quelqu’un qui travaille en CAO                                                                    |

Si le meuble est devant toi, qu’il est grand et que tu as un iPhone Pro, scanne-le : tu captures l’arrière tel qu’il est. La photo unique sert quand c’est impossible, ou quand tu as beaucoup de produits et une photo de chacun.

Pour la méthode à beaucoup de photos, Apple demande [au moins 70 % de recouvrement](https://developer.apple.com/documentation/realitykit/capturing-photographs-for-realitykit-object-capture) d’une photo à la suivante. Les logiciels sont dans notre [comparatif des logiciels de photogrammétrie](/fr/comparatifs/logiciel-de-photogrammetrie), et les autres façons d’obtenir un modèle dans [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d).

## Comment scanner un meuble en 3D avec un iPhone ?

Avec Reality Composer, sur un iPhone Pro. Nous n’avons pas trouvé de mode d’emploi d’Apple pour cette app. Les boutons indiqués aux étapes 3, 4 et 7 viennent d’un [guide de laboratoire de l’université Rutgers](https://sites.rutgers.edu/landarch-labs/fabrication/models/), et les conseils de capture d’une [présentation d’Apple](https://developer.apple.com/videos/play/wwdc2023/10191/), tous deux en anglais.

La dernière mise à jour de l’app date d’octobre 2023, et nous n’avons pas suivi ces étapes nous-mêmes sur un téléphone. L’app existe en français, mais nous n’avons pas pu vérifier le nom français de ses boutons : nous les donnons en anglais, avec leur sens. Si un bouton porte un autre nom chez toi, suis les indications à l’écran.

1. **Prépare le meuble.** Éloigne-le du mur jusqu’à pouvoir en faire tout le tour. Choisis une lumière douce et uniforme. S’il est d’une seule couleur, place-le devant un fond à motifs.
2. **Mesure sa hauteur au mètre ruban** et note-la. Tu en auras besoin à la fin.
3. **Ouvre Reality Composer et touche +.** Sous **3D Capture** (capture 3D), touche **Object Capture** (capture d’objet). Si l’option n’apparaît pas, vérifie que tu as un iPhone Pro à partir du 12 Pro ou un iPad Pro à partir de 2021, puis mets à jour iOS et l’app.
4. **Cadre le meuble.** Place-le au milieu de l’écran et ajuste la boîte jusqu’à ce qu’elle l’entoure en entier, pieds compris. Lance ensuite la capture avec le bouton à l’écran.
5. **Tourne autour lentement.** Le téléphone prend les photos tout seul. Un cadran montre les côtés déjà couverts : continue jusqu’à ce qu’il soit plein.
6. **Fais trois tours.** Si le meuble est rigide et porte un motif visible, couche-le sur le côté entre deux tours pour capturer le dessous. S’il est mou, uni ou symétrique, laisse-le en place et fais les tours à trois hauteurs. Après chaque tour, l’app devrait te laisser continuer ou terminer.
7. **Termine et enregistre le modèle.** Arrête la capture et attends que le téléphone construise le modèle. Ouvre-le depuis les fichiers de Reality Composer sur le téléphone, touche le bouton de partage et choisis **3D Model Only** (le modèle 3D seul). Tu obtiens un fichier USDZ.

**Tu ne peux pas en faire le tour ?** Object Capture a aussi un [mode qui capture une zone sans en faire le tour](https://developer.apple.com/videos/play/wwdc2024/10107/), ajouté en 2024. Certaines apps ne le proposent pas : cherche « area mode », son nom anglais, dans la description. Apple prévient qu’une zone de plus de 1,8 m environ peut perdre en détail si elle n’est pas traitée sur un Mac.

**Il te faut un GLB ?** C’est en général ce que demande un site web ou un téléphone Android. Le guide de Rutgers le crée dans Blender, qui est gratuit : **Fichier > Importer > Universal Scene Description (File > Import)**, puis **Fichier > Exporter > glTF 2.0 (File > Export)**, qui produit un GLB.

### Vérifie le scan avant de t’en servir

- **Hauteur :** compare le modèle avec la mesure de l’étape 2.
- **Nombre :** compte les pieds, les tiroirs et les accoudoirs, et compare avec le vrai meuble.
- **Vides :** regarde sous l’assise et entre les barreaux. Ils doivent être ouverts.
- **Arrière et dessous :** retourne le modèle. Une zone vide veut dire que l’appareil photo n’a jamais vu ce côté : refais un tour à cet endroit.

## Quelle est la précision du LiDAR de l’iPhone ?

Environ 1 cm sur des objets dont les côtés dépassent 10 cm, selon une [étude de 2021 sur l’iPhone 12 Pro](https://pmc.ncbi.nlm.nih.gov/articles/PMC8593014/). Les surfaces plus petites étaient moins précises, et la limite pour détecter un objet tournait autour de 5 cm. L’étude portait sur 14 boîtes, pas sur des meubles, et sur aucun iPhone plus récent : contrôle une dimension de ton scan au mètre ruban.

Ces distances sont des points, et plus tu t’éloignes, plus les points s’écartent. La même étude a relevé environ 7 225 points par mètre carré à 25 cm, mais seulement 150 points à 250 cm.

Nous avons appliqué ces deux densités au modèle informatique d’une table d’appoint de 50 × 40 × 55 cm, avec des pieds de 4 cm d’épaisseur, vue de face. C’est une simulation avec les chiffres de l’iPhone 12 Pro, pas un scan. À 25 cm, la table entière ne tient pas dans le cadre : cette colonne additionne donc plusieurs positions.

| Simulation, chiffres de l’iPhone 12 Pro | À 25 cm   | À 250 cm |
| --------------------------------------- | --------- | -------- |
| Écart entre les points (notre calcul)   | 1,2 cm    | 8,2 cm   |
| Points sur la table                     | 460 à 505 | 6 à 12   |
| Points sur les deux pieds avant         | 308 à 315 | 6 ou 7   |

![La face d’une table d’appoint dessinée deux fois : couverte de points à 25 cm, 12 points et un pied vide à 250 cm](/blog/figures/lidar-vs-photo/point-density.webp "Une simulation, pas un scan : les points qui tombent sur la table aux densités mesurées sur un iPhone 12 Pro. Le côté 250 cm est un seul instant figé ; le côté 25 cm en demande plusieurs. À 250 cm, le pied droit n’en reçoit aucun.")

À 250 cm, l’un des deux pieds avant n’a reçu aucun point, dans chacune des 16 positions essayées. L’écart entre les points vaut deux fois la largeur du pied.

Cela ne prédit pas ton scan final. Un vrai scan bouge, additionne les points de nombreuses positions et les combine avec l’appareil photo, et les modèles plus récents mesurent peut-être autrement. Ce qu’il faut en retenir : approche-toi de tout ce qui est fin.

## Que faire si tu n’as qu’une photo ?

Un scan est alors impossible, et c’est l’IA qui propose les côtés que l’appareil photo n’a pas vus. Voilà la grande différence : un scan enregistre l’arrière, une photo te donne un arrière à vérifier.

Voici les étapes sur Easy Render, avec un compte gratuit et sans carte bancaire pour l’aperçu.

1. **Choisis la photo.** Prends celle qui montre le meuble entier depuis un angle : on y voit la face, un côté et le dessus. Notre conseil : au moins 800 pixels sur le petit côté.
2. **Clique sur [Importer une photo](/fr#try)** et choisis le fichier : JPEG, PNG, WebP ou AVIF. L’aperçu démarre tout seul. Le nombre d’aperçus gratuits par jour est limité, alors commence par ta meilleure photo.
3. **Crée ton compte gratuit** pour voir le résultat.
4. **Regarde les neuf vues :** huit autour du meuble et une du dessus. Commence par l’arrière et les côtés absents de ta photo. Compare-les avec une autre image ou la fiche produit, ou demande au fournisseur.
5. **Compte** les pieds, les tiroirs, les poignées et les vides.
6. **Corrige avant de créer le modèle.** **Corriger une vue** retouche seulement l’endroit où tu cliques. **Corriger les vues** les redessine toutes, et son champ de texte sert à nommer une matière ou un élément manquant. Les deux affichent d’abord leur coût.
7. **Clique sur Créer le modèle 3D.** Il coûte {{renderCredits}} crédits, qui te sont rendus si la création échoue. Les formules sont sur la [page des tarifs](/fr/tarifs).

Une photo ne contient aucune mesure : c’est toi qui l’ajoutes. Ouvre l’onglet **Taille**, saisis la largeur, la profondeur ou la hauteur en centimètres et clique sur **Enregistrer la taille**. Le GLB, l’USDZ et la vue en réalité augmentée utilisent ensuite cette mesure.

Bien choisir la photo, c’est la moitié du travail. Le guide pour [créer un modèle 3D à partir d’une photo](/fr/guides/creer-un-modele-3d-a-partir-de-photos) montre quelle prise de vue utiliser et quoi vérifier de chaque côté.

## Quels problèmes peut-on rencontrer, et comment les corriger ?

Les causes viennent des consignes d’Apple et de l’étude de 2021. Les solutions sont nos conseils.

| Ce que tu vois                                  | Cause probable                                                            | Ce qu’il faut faire                                                                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| L’app ne propose pas de scan LiDAR              | Ton modèle n’est pas un Pro, ou l’app demande un iOS plus récent          | Vérifie **Nom du modèle**, mets à jour, ou passe à beaucoup de photos ou à une seule                                                   |
| Des pieds manquent ou sont coupés               | Ils sont trop fins pour les points qui les ont atteints                   | Ajoute un tour à hauteur des pieds, le plus près possible avec le meuble entier à l’écran ; s’ils manquent toujours, change de méthode |
| Des trous dans un miroir, du verre ou du chrome | Les surfaces brillantes et transparentes se scannent mal                  | Arrête de scanner. D’autres tours n’y changeront rien                                                                                  |
| La capture s’interrompt sans cesse              | Tu bouges trop vite, ou le meuble est sorti du cadre                      | Ralentis et garde le meuble entier à l’écran                                                                                           |
| La forme est tordue ou dédoublée                | Le meuble a bougé ou s’est déformé entre deux tours                       | Ne retourne pas un meuble mou ; recommence sans qu’il bouge                                                                            |
| Un canapé lisse sort tout bosselé               | Une surface unie offre peu de repères à l’appareil photo                  | Utilise Object Capture avec le LiDAR, une lumière douce et un fond à motifs                                                            |
| Une pièce sort ouverte ou de travers            | Un miroir en pied, du verre, un plafond haut ou des surfaces très sombres | Couvre le miroir, allume les lumières, scanne une pièce à la fois                                                                      |
| Tu obtiens une boîte au lieu de ta table        | RoomPlan reconnaît les meubles et les dessine comme des boîtes            | Utilise Object Capture ou une photo pour ce meuble                                                                                     |
| La hauteur ne correspond pas au mètre ruban     | L’app a utilisé des photos sans profondeur, ou la capture est faussée     | Redimensionne le modèle à la hauteur mesurée                                                                                           |

Pour une pièce, [Apple conseille](https://developer.apple.com/videos/play/wwdc2022/10127/) un espace de 9 × 9 m environ au maximum, au moins la lumière d’un salon le soir et des scans de moins de cinq minutes.

## FAQ

### L’iPhone 16 ou l’iPhone 17 a-t-il un LiDAR ?

Seules les versions Pro et Pro Max en ont un : 16 Pro, 16 Pro Max, 17 Pro et 17 Pro Max. Les iPhone 16, 16 Plus, 16e, 17, 17e, Air et Duo ne sont pas dans la liste d’Apple. Tu peux quand même créer un modèle 3D avec eux, à partir de beaucoup de photos ou d’une seule.

### Comment utiliser le LiDAR de mon iPhone ?

Avec une app, car le téléphone n’a pas de bouton LiDAR. Pour un objet, ouvre Reality Composer, l’app gratuite d’Apple, touche + et choisis Object Capture ; pour une pièce, prends une app qui dit utiliser RoomPlan. Pour une longueur rapide, ouvre Mesures, l’app d’Apple déjà installée, sauf si tu l’as supprimée.

### Peut-on scanner un objet en 3D sans LiDAR ?

Oui : prends beaucoup de photos qui se recouvrent, tout autour de l’objet, et traite-les dans un logiciel de photogrammétrie. Les objets opaques avec un veinage ou un motif donnent les meilleurs résultats. Il faudra peut-être régler la taille toi-même, car une photo ordinaire n’enregistre pas à quelle distance se trouvait l’objet.

### Quelle est la portée du LiDAR de l’iPhone ?

Jusqu’à 5 mètres, selon l’étude de 2021 sur l’iPhone 12 Pro, mais c’est un maximum, pas une bonne distance : les points s’écartent quand tu recules. Pour son [app Mesures](https://support.apple.com/fr-fr/guide/iphone/iphd8ac2cfea/ios), Apple recommande 0,5 à 3 mètres. Pour un meuble, reste aussi près que possible en le gardant entier à l’écran.

### Le LiDAR peut-il scanner du verre ou un miroir ?

Mal : selon Apple, les miroirs en pied et le verre posent problème au capteur, et il faut éviter les objets réfléchissants ou transparents avec Object Capture. Dans une pièce, couvre le miroir avant de scanner. Pour une table en verre, demande à un artiste 3D, ou pars d’une photo et compare chaque partie avec la vraie table.
