---

group: "ar-qr-code"
topic: stores
title: "QR code de réalité augmentée : le créer et l’imprimer"
description: "Crée gratuitement un QR code de réalité augmentée et imprime-le pour qu’il se lise : taille, marge blanche, papier, iPhone, Android et lien durable."
date: 2027-01-12
updated: 2027-01-12
author: Jorge Rodríguez
authorType: person
keyword: "qr code réalité augmentée"
cta: "Il faut un modèle derrière le code. Importe une photo produit, regarde ses neuf vues gratuites et imprime le code quand la pièce te convient."
---

Un QR code de réalité augmentée (RA) est un QR code ordinaire : il contient l’adresse d’une page web avec ton modèle 3D et un bouton RA. Mets-y une adresse courte que tu contrôles, imprime-le sur au moins 20 mm de large avec une marge blanche nette, et teste un exemplaire sur le papier définitif avant de lancer le tirage.

![Illustration d’un petit chevalet de table en hêtre qui porte une carte vierge, la moitié gauche finie et la moitié droite en argile grise sous un maillage filaire blanc](/blog/illustrations/ar-qr-code/hero.webp "Illustration, pas un résultat Easy Render : un chevalet et sa carte vierge, là où ira ton code.")

Si tu ne cherches que le code lui-même, Chrome, Edge et Inkscape [le créent gratuitement](#comment-creer-gratuitement-un-qr-code-de-realite-augmentee). Mais un générateur de QR code ne crée pas la RA : elle se trouve sur la page que le code ouvre.

## Qu’ouvre un QR code de réalité augmentée ?

Une page web. Le code ne contient qu’une ligne de texte, et la page fait le reste : elle montre le modèle, le nom de la pièce et un bouton qui ouvre la vue caméra. Elle doit donc marcher sur un téléphone avant que tu imprimes quoi que ce soit.

Ce que le bouton ouvre dépend du téléphone. Un iPhone ou un iPad sous iOS 12 ou plus récent utilise [Quick Look, d’Apple](https://developer.apple.com/augmented-reality/quick-look/), et un téléphone Android compatible avec les services RA de Google utilise [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr). [La réalité augmentée pour les meubles](/fr/guides/realite-augmentee-meubles) détaille ce qu’il faut vérifier une fois la caméra ouverte.

Ta page a besoin de quatre choses :

- **Le modèle**, dans la finition de la pièce qui porte le code.
- **Un bouton RA** que le client voit sans faire défiler la page.
- **Le nom, une photo et les dimensions**, pour ceux dont le téléphone ne gère pas la RA.
- **Aucune connexion demandée.** Ouvre la page dans une fenêtre de navigation privée. Si elle te demande de te connecter, elle le demandera aussi à tes clients.

Si tu as ton propre site, [intégrer un modèle 3D sur ton site web](/fr/guides/integrer-modele-3d-site-web) te donne le code de cette page, bouton RA compris. Pour le fichier destiné à l’iPhone, lis [ce qu’est un fichier USDZ](/fr/guides/fichier-usdz).

Si tu n’as pas encore le modèle, Easy Render le crée à partir d’une seule photo produit. Tu regardes neuf vues avant de payer, avec un compte gratuit, sans carte bancaire, et tu ne dépenses {{renderCredits}} crédits qu’au moment de le construire.

Le prix est sur la page des [tarifs d’Easy Render](/fr/tarifs), et [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les autres méthodes.

### Si ton modèle est sur Easy Render

Chaque modèle terminé a sa propre page RA : `https://easyrender.ai/ar/` suivi de l’identifiant du modèle, c’est-à-dire la fin de son adresse dans ta Bibliothèque. Sur un téléphone, elle montre la pièce avec un bouton **Voir chez toi**. Sur un ordinateur, elle montre le modèle et un QR code qui ouvre la même page sur un téléphone.

- **Qui peut l’ouvrir.** Les modèles créés dans l’application web sont privés au départ : toi seul peux ouvrir la page. Active **Afficher dans la galerie publique** et toute personne qui scanne le code voit la pièce. Les modèles créés par une intégration de boutique se partagent par lien, sans apparaître dans la galerie.
- **La taille.** Saisis la largeur, la profondeur ou la hauteur dans l’onglet Taille, et la RA montre la pièce à sa taille réelle.
- **Le code.** Pour l’impression, crée le tien avec ton adresse courte, comme expliqué plus bas. Fais-le pointer vers ta page produit, et mets-y un lien vers la page RA : le client voit d’abord les photos, le prix et les dimensions, puis la pièce chez lui en un geste. Pas encore de page produit ? Fais-le pointer vers la page RA.

## Quelle adresse mettre dans le code ?

Ta propre adresse courte, une par pièce et par finition. Ce qui est imprimé ne se modifie plus : imprime donc une adresse que tu contrôles, et décide plus tard de la page qu’elle ouvre.

![Un code imprimé ouvre ton adresse courte, puis la page produit, qui ouvre la RA sur les téléphones ou affiche le modèle 3D](diagram:qr-link-path "Schéma : le papier ne connaît que ton adresse courte. Change la page qui se trouve derrière, et tous les codes imprimés suivent.")

| Adresse dans le code                                      | À utiliser quand                                      | À surveiller                                                                           |
| --------------------------------------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Ton adresse courte**, `https://example.com/p/T-014`     | Presque toujours, et pour tout ce que tu réimprimeras | Tu dois garder le domaine et la liste des adresses                                     |
| L’adresse de la page produit elle-même                    | Un seul petit tirage, avec une adresse déjà courte    | Si tu renommes le produit, le code ne marche plus                                      |
| Une adresse d’un service de QR codes qui compte les scans | Tu veux ses chiffres et tu acceptes ses conditions    | Demande ce que deviennent les codes imprimés si tu arrêtes de payer                    |
| Un lien direct vers le fichier RA ou la visionneuse       | Tes propres tests                                     | Il ne marche que sur un type de téléphone : il faudrait un second code pour les autres |

Voici comment la mettre en place :

1. **Choisis la forme de l’adresse.** `/p/` suivi du SKU, ta référence pour cette pièce : `/p/T-014`. Donne à chaque finition son propre SKU, pour que l’étiquette du noyer n’ouvre jamais la table en chêne.
2. **Envoie-la vers la page avec une redirection,** une règle qui fait suivre une adresse vers une autre. Sur Shopify et WordPress, tu peux l’ajouter toi-même, comme expliqué plus bas. Sur un autre site, demande à la personne qui le gère de rediriger `/p/T-014` vers ta page avec un [code 302, la redirection temporaire](https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status/302).
3. **Mets les paramètres de campagne dans l’adresse d’arrivée, pas dans le code.** Le texte `utm_`, qui indique à ton outil de statistiques d’où vient une visite, rend le code imprimé plus dense. La redirection peut l’ajouter.
4. **Ouvre l’adresse courte sur un téléphone** qui n’est pas connecté à ta boutique.

**Sur Shopify,** ouvre **Contenu > Menus**, puis la page des redirections (**URL redirects**), et choisis **Create URL redirect**. Mets `/p/T-014` dans **Redirect from** et l’adresse de la page dans **Redirect to**, puis enregistre. Le formulaire ne te demande pas de choisir entre 301 et 302 : ne t’en occupe pas.

Ces noms sont ceux de [l’aide de Shopify](https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect), qui est en anglais sur ce sujet. Dans ton interface en français, ils peuvent être traduits.

L’aide précise que l’ancienne adresse ne doit pas être une page en ligne : un `/p/T-014` inutilisé convient. Elle prévient aussi que les navigateurs gardent les redirections 301 en mémoire : après un changement, un téléphone qui a déjà scanné le code peut encore ouvrir l’ancienne page pendant un temps.

**Sur WordPress,** une extension comme [Redirection](https://redirection.me/support/create-redirects/) fait l’affaire : dans les détails de la redirection, règle le code HTTP sur 302. Si tu ne peux créer aucune redirection, publie la page directement à l’adresse courte et ne la renomme jamais.

## Comment créer gratuitement un QR code de réalité augmentée ?

Crées-en un rapide pour tester la page, et un second pour l’imprimeur. Les étapes ci-dessous viennent de la documentation de chaque programme, lue en décembre 2026. Nous ne les avons pas suivies nous-mêmes : le nom d’un menu peut donc varier un peu.

### Le code rapide, depuis ton navigateur

- **Chrome :** ouvre la page, clique sur le menu à trois points, puis sur **Caster, enregistrer et partager > Créer un QR code**. [L’aide de Google](https://support.google.com/chrome/answer/9979877?hl=fr&co=GENIE.Platform%3DDesktop) donne les étapes à jour.
- **Edge :** fais un clic droit sur une zone vide de la page et choisis **Créer un code QR pour cette page**, comme [l’explique Microsoft](https://explore.microsoft.com/fr-fr/edge/features/qr-code-generator).

Lis l’adresse dans le champ avant de télécharger. Si tu as ouvert ton adresse courte, le navigateur a déjà suivi la redirection et le champ affiche l’adresse longue. Dans Chrome, remplace-la par la courte.

Les deux enregistrent un PNG, une image faite de points, qui suffit pour un test à l’écran. Ne l’envoie pas à un imprimeur. Redimensionner un code dans un logiciel d’image [déforme ses carrés](https://www.qrcode.com/en/howto/trouble.html), et Chrome [dessine en plus son dinosaure au milieu](https://github.com/chromium/chromium/blob/main/chrome/browser/ui/views/qrcode_generator/qrcode_generator_bubble.cc).

### Le code à imprimer, en fichier vectoriel

Un fichier vectoriel, comme un SVG ou un PDF, contient des formes et non des points : il reste net à toutes les tailles. [Inkscape](https://inkscape.org/fr/) est gratuit et sait en créer un :

1. Ouvre **Extensions > Rendu > Code barre - QR Code > QR Code**. Le nom du sous-menu change un peu selon la version. C’est l’une des [extensions fournies avec Inkscape](https://inkscape-manuals.readthedocs.io/en/latest/extensions.html) (page en anglais).
2. Efface l’adresse d’exemple dans **Texte** et colle ton adresse courte, sans espace ni ligne vide à la fin. Laisse **Taille** sur Auto.
3. Règle **Niveau de correction d’erreur** sur **M**, et laisse **Inverser le QR code** décoché.
4. Dans **Type de dessin**, choisis **Formes**, puis **Carrée**. Des carrés simples sont le choix le plus sûr.
5. Clique sur **Appliquer**. Le résultat comprend déjà la marge blanche : le [code de l’extension](https://gitlab.com/inkscape/extensions/-/blob/master/render_barcode_qrcode.py) ajoute quatre carrés de chaque côté.
6. Clique sur le code avec l’outil flèche. Dans la barre au-dessus du dessin, passe les unités en mm, ferme le cadenas entre largeur et hauteur, puis saisis en largeur la **largeur totale** donnée par le tableau de la section suivante.
7. Sans désélectionner le code, choisis **Édition > Ajuster la taille de la page à la sélection**. La page se réduit au code, et le fichier mesure exactement ce que tu vas imprimer.
8. Enregistre en SVG ou en PDF, avec le SKU dans le nom du fichier : `T-014-qr.svg`. Place-le dans la maquette de ton étiquette à sa taille d’origine, sans l’étirer.

La correction d’erreur est une information de secours qui permet à un téléphone de lire un code abîmé. Il y a quatre niveaux, L, M, Q et H, qui récupèrent environ 7, 15, 25 et 30 %. M est [le plus souvent choisi](https://www.qrcode.com/en/about/error_correction.html), selon DENSO WAVE, l’entreprise à l’origine du QR code.

Passe au niveau Q pour les cartons et les étiquettes exposés aux frottements. Avec notre adresse de 27 caractères, cela ne coûte rien : M et Q donnent tous deux 29 carrés. Avec une adresse plus longue, un niveau plus haut ajoute en général des carrés : raccourcis-la d’abord, monte le niveau ensuite.

## Quelle taille et quelle marge blanche pour un QR code imprimé ?

Imprime-le sur 20 mm de large ou plus, sans compter le blanc. Le chiffre à surveiller est la taille de chaque petit carré, que les imprimeurs appellent un **module**. Plus tu mets de texte dans le code, plus il y a de carrés à loger dans la même largeur.

![Une étiquette imprimée avec un QR code dont un carré est signalé, une marge blanche large de quatre carrés de chaque côté, et le trait de coupe à l’extérieur](diagram:qr-print-anatomy "Schéma : mesure le code, puis ajoute le blanc. Le trait de coupe passe à l’extérieur des deux.")

La marge blanche fait partie du code : c’est elle qui permet au téléphone de voir où il commence. La règle est de [quatre modules de chaque côté](https://www.qrcode.com/en/howto/code.html), sans rien d’imprimé dedans : ni texte, ni cadre, ni photo, ni bord du papier.

Nous avons généré des codes pour trois adresses d’exemple et calculé les millimètres. Chaque case donne un carré, le blanc de chaque côté et la largeur totale, blanc compris.

| Adresse et niveau | Carrés par côté | Code de 20 mm            | Code de 25 mm            | Code de 30 mm            |
| ----------------- | --------------- | ------------------------ | ------------------------ | ------------------------ |
| 27 caractères, M  | 29              | 0,69 / 2,8 / **25,5 mm** | 0,86 / 3,4 / **31,9 mm** | 1,03 / 4,1 / **38,3 mm** |
| 49 caractères, M  | 33              | 0,61 / 2,4 / **24,8 mm** | 0,76 / 3,0 / **31,1 mm** | 0,91 / 3,6 / **37,3 mm** |
| 112 caractères, M | 45              | 0,44 / 1,8 / **23,6 mm** | 0,56 / 2,2 / **29,4 mm** | 0,67 / 2,7 / **35,3 mm** |
| 112 caractères, H | 57              | 0,35 / 1,4 / **22,8 mm** | 0,44 / 1,8 / **28,5 mm** | 0,53 / 2,1 / **34,2 mm** |

Pour tout autre code, compte les carrés sur un côté et divise la largeur par ce nombre : tu obtiens un carré. Le blanc fait quatre carrés de chaque côté, donc la largeur totale est celle du code plus huit carrés. Avec 33 carrés sur 20 mm, un carré mesure 0,61 mm et la largeur totale 24,8 mm.

Deux limites aident à lire ce tableau :

- **Les lecteurs de caisse.** GS1, l’organisme des codes-barres produit, fixe [0,396 mm comme carré minimal et 0,495 mm comme objectif](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) pour les codes lus en caisse. Un téléphone n’est pas une caisse, mais nous prenons ce minimum comme plancher. La dernière ligne, à 20 mm, passe en dessous.
- **Ton imprimante.** DENSO WAVE demande [au moins quatre points d’impression par carré](https://www.qrcode.com/en/howto/cell.html) : 0,17 mm sur une laser à 600 dpi, mais 0,5 mm sur une imprimante d’étiquettes à 200 dpi. Sur cette dernière, un code de 112 caractères au niveau M est trop fin à 20 mm et passe à 25 mm.

Nous avons cherché une règle qui relie la taille à la distance de lecture, sans trouver de source primaire : nous n’en donnons donc pas. Scotche ton essai imprimé à son futur emplacement et scanne-le de là où les gens se tiendront.

### Ce qui s’est passé sans la marge blanche

Nous avons créé 24 codes à l’écran, nous les avons légèrement floutés, puis lus avec deux programmes : Vision, d’Apple, et OpenCV, qui est gratuit. Un code a échoué même dans des conditions normales, nous avons donc compté les 23 autres.

Ce test n’a été fait ni sur papier ni avec l’appareil photo d’un téléphone. Il montre quelles erreurs pardonnent le moins.

| Blanc de chaque côté | Fond                         | Lus par Vision | Lus par OpenCV |
| -------------------- | ---------------------------- | -------------- | -------------- |
| Aucun                | Blanc                        | 23 sur 23      | 23 sur 23      |
| Aucun                | Brun kraft                   | 23 sur 23      | 10 sur 23      |
| Aucun                | Damier noir et blanc         | 23 sur 23      | 3 sur 23       |
| Aucun                | Noir                         | 23 sur 23      | 0 sur 23       |
| 1 carré              | Noir                         | 23 sur 23      | 19 sur 23      |
| 2, 3 ou 4 carrés     | Blanc, kraft, damier et noir | 23 sur 23      | 23 sur 23      |

![Un QR code sans marge blanche, dont les carrés du bord se confondent avec un fond noir](/blog/illustrations/ar-qr-code/margin-none.webp "Illustration tirée de notre test de lecture : aucun blanc autour du code, sur fond noir. Vision l’a lu, pas OpenCV.")
![Le même QR code avec une marge blanche large de quatre carrés, sur fond noir](/blog/illustrations/ar-qr-code/margin-four.webp "Illustration tirée de notre test de lecture : le même code avec quatre carrés de blanc. Les deux programmes l’ont lu.")

**Notre choix :** laisse quatre carrés. Deux ont suffi à l’écran, mais les deux autres rattrapent une coupe de travers ou le cadre ajouté par un graphiste. Quel que soit l’outil qui a créé ton code, compte les carrés blancs dans son fichier et ajoute ceux qui manquent.

## Quelles couleurs et quel papier choisir ?

Imprime-le en noir sur blanc, sur papier mat. Si le noir jure avec ta maquette, prends un bleu, un vert ou un brun très foncé, que [le guide des couleurs de GS1](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10) classe aussi parmi les bonnes couleurs.

- **N’inverse pas les couleurs.** GS1 accepte un code clair sur fond foncé pour les lecteurs de caisse. Dans notre test à l’écran, Vision a lu les 23 codes inversés et OpenCV aucun : ne compte pas sur tous les lecteurs pour l’accepter.
- **Reste sur du foncé, même si une teinte claire passe bien à l’écran.** Le jaune, le bleu pastel et le gris sur blanc ont été lus par les deux programmes. [Le guide d’impression de GS1](https://ref.gs1.org/sme-guidance/2d-barcode-creation-and-printing-playbook/) déconseille pourtant le rouge, l’orange, le jaune, les pastels et les dégradés. Le papier, l’encre et l’éclairage du magasin font perdre un contraste que l’écran garde.
- **Évite ce qui brille.** Le même guide déconseille les films métallisés, les encres métalliques ou très brillantes et les matières transparentes. Si ton emballage est en kraft, métallisé ou transparent, imprime un aplat blanc mat aussi large que le code et sa marge, et pose le code dessus.
- **Mets le logo à côté du code.** GS1 déconseille tout logo à l’intérieur, car il équivaut à une zone abîmée. Si tu ne peux pas l’éviter, limite-le à un quart de la largeur du code et monte le niveau à H.

Cette limite pour le logo vient de notre test à l’écran, pas d’une norme. Une marque au centre qui couvre 15 ou 25 % de la largeur est passée dans les deux programmes. À 35 %, Vision a lu 17 codes sur 23 et OpenCV 11.

## Où placer le code ?

Sur une partie plate et mate de ce que le client a déjà en main ou devant lui. Les tailles ci-dessous sont nos points de départ : c’est ton propre test qui les confirme.

| Emplacement         | Commence avec                          | À surveiller                                                                                                  |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Étiquette suspendue | 20 à 25 mm, niveau M ou Q              | Le trou et le cordon restent hors du blanc                                                                    |
| Catalogue           | 20 à 25 mm, niveau M                   | Loin de la pliure centrale. Teste avec le catalogue ouvert                                                    |
| Carte sur chevalet  | 30 mm, niveau M                        | Incline-la pour que les lampes ne s’y reflètent pas                                                           |
| Vitrine             | Plus grand : décide depuis le trottoir | Les reflets, de jour comme de nuit                                                                            |
| Carton d’emballage  | 25 mm ou plus, niveau Q                | Une seule face plane, loin des plis, des jointures et de l’adhésif. Teste une fois le carton fermé et déplacé |

Pour la vente en gros, le [guide de la line sheet](/fr/guides/line-sheet) montre où se place le code sur une fiche produit.

**Dis à quoi sert le code.** Un carré tout seul ne donne à personne une raison de sortir son téléphone. Écris une ligne courte à côté, hors du blanc, et ajoute l’adresse en toutes lettres pour ceux qui ne peuvent pas scanner :

> Scanne le code pour voir cette table chez toi : example.com/p/T-014

### Peut-on mettre un QR code sur une surface courbe ?

Mieux vaut éviter. Sur un pot, un pied de lampe ou un pied de table, accroche plutôt une carte plate. Une courbe resserre les carrés sur les côtés, et c’est pire quand on regarde de biais.

S’il doit vraiment aller sur la courbe, limite l’étiquette entière, blanc compris, à **la moitié du diamètre**. Dans notre test à l’écran, tous les codes de cette largeur ont été lus de face par les deux programmes.

Sur un objet de 60 mm, cela laisse une étiquette de 30 mm, assez pour un code de 20 mm et son blanc. Sur un objet de 30 mm, rien d’utile ne tient : accroche une carte.

De face, c’est facile. Vues de côté, à 20 degrés, ces mêmes étiquettes ont encore été lues par Vision, et les 23 ont échoué dans OpenCV. De côté, il faut descendre à un huitième du diamètre pour que les deux programmes lisent tous les codes, ce qui est trop étroit pour la plupart des objets.

![Un QR code sur une étiquette courbe large comme la moitié du diamètre de l’objet, vu de face et à peine resserré](/blog/illustrations/ar-qr-code/curve-half.webp "Illustration tirée de notre test de lecture : une étiquette large comme la moitié du diamètre, vue de face. Les deux programmes l’ont lue.")
![Un QR code sur une étiquette à peu près aussi large que le diamètre de l’objet, vu de côté, le bord droit resserré en lignes fines](/blog/illustrations/ar-qr-code/curve-full.webp "Illustration tirée de notre test de lecture : une étiquette à peu près aussi large que le diamètre, vue de côté, à 20 degrés. Aucun programme ne l’a lue.")

## Comment tester le code avant de lancer le tirage ?

Imprime un exemplaire, sur le papier définitif, à la taille définitive, avec la machine qui fera le travail. Nous n’avons pas fait nous-mêmes le test sur papier et avec des téléphones : voici la liste que nous suivrions, pas un résultat. Les seuils de réussite sont notre choix.

1. **Mesure-le.** Vérifie à la règle la largeur du code et le blanc des quatre côtés. **Réussi :** tes chiffres, à un demi-millimètre près, et rien ne touche le blanc.
2. **Mets-le en place.** Sur l’étiquette, le carton fermé, le catalogue ouvert ou la vitrine, avec la lumière qu’il aura.
3. **Scanne-le dix fois avec un iPhone et dix fois avec un téléphone Android,** de là où les gens se tiendront. Utilise l’appareil photo habituel et recommence de zéro à chaque fois. **Réussi :** dix sur dix avec les deux, en moins de trois secondes chaque fois.
4. **Scanne-le de côté,** à environ 20 degrés à gauche et à droite. **Réussi :** il se lit sans que tu te rapproches. Sur une courbe, ne saute pas cette étape.
5. **Recommence une fois en données mobiles,** Wi-Fi coupé. **Réussi :** le modèle apparaît en moins de dix secondes.
6. **Touche le bouton RA.** **Réussi :** la bonne pièce, dans la bonne finition, à la taille que tu as saisie.
7. **Essaie un téléphone sans RA,** ou un ordinateur. **Réussi :** la page montre quand même le modèle ou une photo, le nom et les dimensions.

En cas d’échec, change une seule chose et réimprime, dans cet ordre : plus de blanc, un endroit plus plat, une adresse plus courte, un code plus grand.

Copie cette fiche et remplis une ligne par téléphone :

| Date | SKU   | Papier et finition | Code / largeur totale | Téléphone | Lectures sur 10 | Lecture la plus lente | Bonne pièce, bonne finition | Signature |
| ---- | ----- | ------------------ | --------------------- | --------- | --------------- | --------------------- | --------------------------- | --------- |
|      | T-014 |                    | 20 / 25,5 mm          |           |                 |                       |                             |           |
|      | T-014 |                    | 20 / 25,5 mm          |           |                 |                       |                             |           |

Envoie ensuite le fichier à l’imprimeur avec ce message. Remplace 25,5 par la largeur totale de ton propre code :

> QR code en vectoriel, à imprimer en 25,5 × 25,5 mm, marge blanche comprise. Noir sur blanc, finition mate. Merci de ne pas le redimensionner, de ne pas changer ses couleurs, de ne pas couper dans la marge et de ne rien placer dessus. Merci de m’envoyer une épreuve sur le papier définitif avant de lancer le tirage.

## Qu’est-ce qui peut clocher, et comment le corriger ?

| Ce que tu vois                                  | Cause probable                                              | Solution                                                                       |
| ----------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------ |
| L’appareil photo ignore le code                 | Une photo, un cadre ou le bord coupé empiète sur le blanc   | Dégage quatre carrés de chaque côté                                            |
| Il se lit à l’écran, pas sur papier             | Un PNG agrandi, ou des carrés trop petits pour l’imprimante | Prends le fichier vectoriel et donne quatre points d’impression à chaque carré |
| Il se lit en main, pas en vitrine               | Prévu pour une distance plus courte, ou un reflet           | Imprime-le plus grand, incline-le, et teste de jour et de nuit                 |
| Il échoue seulement sous l’éclairage du magasin | Pelliculage brillant ou film métallisé                      | Papier mat, ou aplat blanc mat                                                 |
| Il se lit de face, pas de côté                  | L’étiquette fait le tour d’une courbe                       | Une carte plate suspendue                                                      |
| Tu vois une page d’erreur ou de connexion       | La page est privée, renommée ou supprimée                   | Rends-la publique, ou fais pointer l’adresse courte ailleurs                   |

## Comment faire durer tes codes imprimés ?

Tiens une liste de toutes les adresses que tu as imprimées, et ouvre chacune une fois par mois. Une étiquette peut survivre à deux versions de ton site.

| SKU   | Adresse imprimée              | Ouvre aujourd’hui                   | Imprimée sur                      | Dernière vérification |
| ----- | ----------------------------- | ----------------------------------- | --------------------------------- | --------------------- |
| T-014 | `https://example.com/p/T-014` | Page de la table d’appoint en chêne | Étiquette, catalogue de printemps |                       |
| T-015 | `https://example.com/p/T-015` | Page de la table d’appoint en noyer | Étiquette                         |                       |

- **Vérifie depuis un téléphone non connecté,** et compare la pièce et la finition affichées avec le SKU.
- **Quand tu remplaces une page,** change la redirection avant de supprimer l’ancienne.
- **Quand tu arrêtes une pièce,** envoie son adresse vers la pièce la plus proche que tu vends encore, et dis-le sur la page. Ne donne jamais un ancien SKU à un nouveau produit.
- **Renouvelle le domaine.** S’il expire, tous les codes imprimés cessent de marcher d’un coup.

## FAQ

### Faut-il une application pour scanner un QR code de réalité augmentée ?

Non, sur la plupart des téléphones. L’appareil photo habituel lit le code : Apple l’explique pour [l’iPhone et l’iPad](https://support.apple.com/fr-fr/102680). La vue en RA s’ouvre ensuite dans Quick Look sur un iPhone, et dans Scene Viewer sur les téléphones Android compatibles avec les services RA de Google.

### Un même QR code peut-il marcher sur iPhone et sur Android ?

Oui, si le code ouvre une page web et non un fichier. La page reconnaît le téléphone et ouvre la bonne visionneuse, avec un fichier USDZ pour l’iPhone et un GLB pour Android. Un lien direct vers l’un de ces fichiers ne marche que d’un côté : garde-le pour tes tests.

### Faut-il un générateur de QR code spécial pour la réalité augmentée ?

Non : le code ne contient qu’une adresse web, donc n’importe quel générateur convient, y compris ceux de Chrome et d’Edge. Les services de RA payants vendent autre chose : ils hébergent le modèle et la page RA, et certains comptent les scans. Si ta page a déjà un bouton RA, il ne te manque que le code.

### Peut-on changer la destination d’un QR code déjà imprimé ?

Seulement si l’adresse qu’il contient est à toi. Le dessin des carrés ne peut plus changer une fois sur le papier, mais tu peux envoyer ton adresse courte vers une autre page quand tu veux. Si tu as imprimé une longue adresse sur le site de quelqu’un d’autre, il te faut un nouveau code.
