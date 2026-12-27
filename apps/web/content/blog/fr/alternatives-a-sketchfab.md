---

group: "sketchfab"
topic: stores
title: "Alternatives à Sketchfab : 4 façons de publier un modèle 3D"
description: "Quatre alternatives à Sketchfab pour ta boutique : p3d.in, Vectary, Shopify ou ta propre page avec model-viewer. Limites des offres, AR et test à faire."
date: 2026-12-06
updated: 2026-12-27
author: Jorge Rodríguez
authorType: person
keyword: "alternative à sketchfab"
cta: "Il te faut d’abord un modèle à publier ? Importe une photo produit et regarde l’aperçu gratuit des angles avant de choisir ton hébergeur."
---

La meilleure alternative à Sketchfab dépend de l’endroit où le modèle doit vivre. Pour une page hébergée à partager, regarde p3d.in ou Vectary ; pour une fiche produit que tu maîtrises, héberge toi-même le GLB et affiche-le avec model-viewer de Google. Teste chaque option avec le même fichier, déconnecté et sur téléphone, avant de déplacer une collection.

![Illustration d’un ventilateur de bureau avec sa grille ronde et ses cinq pales sur un socle rond, la moitié gauche peinte en vert sauge et la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/sketchfab/hero.webp "Illustration, pas un résultat Easy Render : un ventilateur de bureau dessiné moitié avec sa peinture, moitié avec le maillage filaire que charge une visionneuse.")

## Pourquoi les vendeurs cherchent-ils une alternative à Sketchfab ?

Sketchfab reste l’endroit le plus connu pour publier un modèle 3D, et son offre Basic gratuite suffit largement pour un portfolio. La [page des offres Sketchfab](https://sketchfab.com/plans) annonce 10 imports par mois et 100 Mo par modèle en Basic, le partage privé ou protégé par mot de passe étant réservé aux offres payantes.

Pour une boutique, trois autres lignes de cette page comptent davantage : retirer l’en-tête, les liens sortants et le logo Sketchfab de l’intégration y sont trois fonctions distinctes.

Ces options ne sont pas dans toutes les offres. Le 27 décembre 2026, la page affichait Pro à 15 dollars américains par mois et Premium à 79 par utilisateur et par mois, tous deux facturés à l’année. Sa FAQ réserve les options d’intégration avancées à Premium et Enterprise.

La même page précise que chaque page de modèle propose d’autres modèles à explorer, sauf si un membre payant choisit de n’afficher que les siens. Un client qui clique sur la chaise d’un autre vendeur, c’est un client perdu.

Le côté place de marché a changé lui aussi. En octobre 2024, Sketchfab a annoncé que [Fab remplace le Sketchfab Store](https://sketchfab.com/blogs/community/fab-publishing-portal-open-for-sketchfab-migration) pour acheter et vendre, tandis que sketchfab.com reste l’endroit où importer ses modèles et les partager en public ou en privé. Si tu venais pour la boutique, elle se trouve désormais sur Fab.

## Quelle option pour quel besoin de publication ?

Pars du besoin, pas de la marque. Une page hébergée se partage vite dans un e-mail ou une annonce sur une place de marché. Un fichier sur ta propre page garde le client sur ta fiche produit et le fichier sur ton domaine.

| Besoin                                     | Commence par        | Pourquoi ça colle                                        | À vérifier d’abord                                   |
| ------------------------------------------ | ------------------- | -------------------------------------------------------- | ---------------------------------------------------- |
| Portfolio ou lien de relecture client      | Sketchfab Basic     | Pages de modèle connues, intégration iframe, Viewer API  | Limites d’import et bandeau de modèles similaires    |
| Page hébergée simple avec téléchargements  | p3d.in              | Page de modèle sobre, code d’intégration, fichier source | L’usage commercial demande le compte Premium         |
| Scène soignée ou maquette de configurateur | Vectary             | Éditeur de scène avec lien de partage et code iframe     | Qui peut la voir, et si les modifs sont publiées     |
| Fiche produit de ta propre boutique        | model-viewer et GLB | Aucune page tierce, réalité augmentée depuis le même GLB | Hébergement, image d’attente et maintenance          |
| Fiche produit Shopify                      | Médias du produit   | GLB et USDZ importés directement dans le produit         | Poids du fichier, et la version convertie sur iPhone |

Notre avis, cas par cas : pour un portfolio, Sketchfab reste difficile à battre. Pour une boutique, mets le fichier sur ta propre page ou dans les médias produit de ta plateforme, car la visionneuse se retrouve alors à côté du prix et du bouton d’ajout au panier.

## Que proposent les options hébergées ?

### p3d.in

La [FAQ des comptes p3d.in](https://p3d.in/faq/account) présente trois comptes : Basic, gratuit, puis Plus et Premium. Basic limite les textures à 1024 pixels et les modèles à 100 Mo, et son intégration porte la marque p3d.in.

La ligne qui tranche pour une boutique, c’est l’usage commercial. Seul Premium l’autorise, et la FAQ indique que Premium est le compte prévu pour intégrer des modèles sur des sites commerciaux comme les boutiques en ligne. Si le modèle sert à vendre un produit, prévois ce compte dans ton budget.

### Vectary

Vectary est d’abord un éditeur de scène, plus adapté à une présentation soignée qu’à un catalogue de produits isolés. Sa [documentation sur le partage](https://help.vectary.com/documentation/sharing-exporting-embedding/sharing) précise que les projets sont privés par défaut, visibles seulement par toi et ton espace de travail, jusqu’à ce que tu actives **Share to Web**.

Deux détails piègent souvent. Le réglage **Private link, restrict access** réserve un lien partagé aux membres de l’espace de travail, et les visiteurs ne voient tes dernières modifications qu’après un clic sur **Update all changes**. Le code d’intégration s’obtient avec **Copy iframe code**.

### Sketchfab lui-même

Si tu restes, la [Viewer API de Sketchfab](https://sketchfab.com/developers/viewer) permet à ta page de piloter la visionneuse intégrée en JavaScript : déplacer la caméra, la lancer ou l’arrêter, prendre des captures. Elle tourne dans une iframe, et un site qui place ses iframes en bac à sable doit y autoriser les scripts, la même origine, les fenêtres pop-up et les formulaires.

### Et si la plateforme ferme ?

Cela arrive. [Modelry a fermé en décembre 2026](https://www.cgtrader.com/blog/modelry-has-closed) : son site et son application ont disparu, et les visionneuses 3D et la réalité augmentée que des boutiques avaient intégrées depuis Modelry cessent de fonctionner. L’annonce conseille aux clients de télécharger leurs fichiers GLB ou USDZ et de les ajouter avec les outils de leur plateforme de vente.

Pose donc une question à chaque hébergeur avant d’importer un catalogue : comment récupérer tous mes fichiers, et dans quel format ? Garde cette copie dans un endroit que tu maîtrises.

## Comment publier un GLB sur ta propre page ?

L’auto-hébergement remplace la plateforme par deux éléments : le fichier, sur un hébergement que tu contrôles, et une visionneuse dans la page. Le model-viewer de Google est le choix courant, et sa [documentation](https://modelviewer.dev/docs/) est claire : l’attribut `src` n’accepte que des modèles glTF ou GLB.

![Deux façons de publier côte à côte : une page hébergée, où tu importes le fichier, la plateforme sert sa visionneuse et tu partages son lien ou son iframe, et ta propre page, où le GLB est sur ton hébergement, une visionneuse comme model-viewer l’affiche et la réalité augmentée s’ouvre depuis le même fichier](diagram:hosted-vs-self-hosted "Les deux voies. Sur une page hébergée, la plateforme possède la visionneuse et ses règles ; sur ta propre page, le fichier, la visionneuse et la maintenance sont à toi.")

1. **Importe le GLB** dans l’espace fichiers de ta boutique ou sur un CDN, et copie son URL publique.
2. **Ajoute la visionneuse** avec `src` pointé sur cette URL et `camera-controls` activé, pour que le client puisse faire tourner le modèle.
3. **Définis une image d’attente.** L’attribut `poster` affiche une image fixe jusqu’au chargement du modèle, ce qui évite que la page saute.
4. **Charge-le tard.** `loading="lazy"` attend que la visionneuse approche de l’écran, si bien qu’un modèle placé plus bas ne ralentit pas le premier affichage.
5. **Active la réalité augmentée.** L’attribut `ar` ajoute le bouton. La valeur par défaut de `ar-modes` est `webxr scene-viewer quick-look`, et sans `ios-src`, model-viewer génère un USDZ à la volée quand on appuie sur le bouton.

Le code de ces étapes, prêt à copier, est dans notre guide pour [intégrer un modèle 3D sur ton site](/fr/guides/integrer-modele-3d-site-web). Tu y trouveras aussi ce que permettent WordPress, Wix, Squarespace et Webflow, et ce qu’il faut vérifier quand le modèle ne s’affiche pas.

Compte un après-midi sur un thème que tu connais, une journée si tu n’en as jamais modifié. Le coût, ensuite, c’est l’entretien : tu mets le fichier à jour et tu vérifies la page après chaque mise à jour du thème ou de la bibliothèque.

## Comment comparer les options avec le même fichier ?

Prends le modèle d’un vrai produit, pas un cube de démo. Un bon fichier de test a une texture que tu connais, un détail fin comme un logo ou une couture, et un poids proche de la moyenne de ton catalogue.

Ouvre-le d’abord dans la visionneuse 3D gratuite d’Easy Render (une page en anglais), qui le lit dans ton navigateur et affiche les triangles, les textures et le poids du fichier.

Pour comparer, le GLB du vase de la vitrine Easy Render pèse 400 792 octets, avec 16 708 triangles et deux images de texture : très loin de toutes les limites d’import citées plus haut, et dans les recommandations de Scene Viewer. Avec un fichier pareil, un chargement lent accuse l’hébergeur, pas le fichier.

| Test                  | Comment le faire                                                     | Ce qui compte comme réussi                        |
| --------------------- | -------------------------------------------------------------------- | ------------------------------------------------- |
| Accès sans connexion  | Fenêtre de navigation privée, puis un deuxième appareil              | Le modèle s’ouvre sans demande de connexion       |
| Chargement sur mobile | Téléphone en données mobiles, chronomètre du toucher au premier tour | Tu peux le faire tourner avant de perdre patience |
| Qualité des textures  | Zoom sur le logo ou la couture que tu connais                        | Aussi lisible que dans ta propre visionneuse      |
| Dans ta page          | Colle l’intégration ou la visionneuse dans une fiche brouillon       | Aucun lien sortant n’emmène le client ailleurs    |
| Réalité augmentée     | Bouton sur un iPhone et sur un téléphone Android                     | L’objet apparaît au sol, bien droit               |
| Partir plus tard      | Cherche le téléchargement de l’original et des conversions           | Tu peux emporter tous tes fichiers                |

Note les résultats sur une fiche par option, avec la date et l’offre testée. Les limites et les offres changent, et c’est cette fiche que tu compareras l’an prochain.

## Que faire quand quelque chose ne marche pas ?

| Symptôme                                              | Cause probable                                    | Solution                                                               |
| ----------------------------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------- |
| L’intégration reste un cadre vide                     | Ton site place les iframes en bac à sable         | Autorise scripts, même origine, pop-up et formulaires sur cette iframe |
| Des modèles d’autres comptes s’affichent sous le tien | Contenu similaire sur une page de modèle gratuite | Passe à une offre qui le masque, ou héberge toi-même                   |
| Un lien Vectary partagé montre une ancienne version   | Modifications enregistrées mais pas publiées      | Clique sur **Update all changes** après chaque modification            |
| Les textures paraissent floues sur la page hébergée   | L’offre plafonne la résolution des textures       | Vérifie la limite avant l’import, ou héberge le fichier toi-même       |
| Pas de bouton de réalité augmentée sur ta page        | L’attribut `ar` manque                            | Ajoute `ar` et garde `quick-look` et `scene-viewer` dans `ar-modes`    |
| Le modèle met trop de temps sur téléphone             | Géométrie lourde ou grandes textures              | Allège une copie, puis refais le test avec le même chronomètre         |

Pour la dernière ligne, les [recommandations de Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr) de Google conseillent au plus 100 000 triangles, des textures de 2048 pixels et environ 10 Mo par modèle. Notre guide pour [compresser un GLB](/fr/guides/compresser-glb) montre comment y arriver sans perdre les détails sur lesquels le client zoome.

## Quelle place pour Easy Render ?

Easy Render fabrique le modèle à publier à partir d’une seule photo produit. Tu vérifies l’aperçu gratuit des angles avec un compte gratuit, sans carte bancaire, puis tu récupères un GLB, un USDZ, un OBJ, un FBX et un BLEND. Ce GLB, c’est le fichier que tu importes chez n’importe quel hébergeur ci-dessus ou que tu donnes à model-viewer.

Un modèle terminé peut aussi avoir sa propre page publique, avec une visionneuse 3D et un bouton « Voir chez toi », comme le décrit notre guide sur la [réalité augmentée pour les meubles](/fr/guides/realite-augmentee-meubles). Le prix d’un modèle terminé figure sur les [tarifs d’Easy Render](/fr/tarifs).

Pour une boutique Shopify, la voie des médias produit décrite dans [ajouter des modèles 3D à Shopify](/fr/guides/modeles-3d-shopify) garde le modèle sur la fiche produit elle-même. Si tu hésites encore sur la façon de construire le modèle, commence par [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d).

Sur WooCommerce, [le visualiseur 3D pour WooCommerce](/fr/guides/visualiseur-3d-woocommerce) garde lui aussi le modèle sur la fiche, avec une extension ou model-viewer.

## FAQ

### Sketchfab est-il toujours gratuit ?

Oui, l’offre Basic est gratuite et, d’après la page des offres de Sketchfab, elle permet 10 imports par mois et 100 Mo par modèle. Le partage privé ou protégé par mot de passe demande une offre payante. L’achat et la vente de modèles sont passés sur Fab en 2024, et sketchfab.com héberge toujours les imports et le partage.

### Peut-on afficher un modèle 3D sur sa boutique sans plateforme d’hébergement ?

Oui : importe le GLB sur ton propre hébergement et affiche-le avec model-viewer, qui n’a besoin que de l’URL du fichier et de quelques attributs. Sur Shopify, les médias produit acceptent directement les fichiers GLB et USDZ. Dans les deux cas, le modèle reste sur ta fiche produit et non sur un site tiers avec ses propres liens.

### Faut-il un fichier USDZ séparé pour la réalité augmentée sur iPhone ?

Pas avec model-viewer. Quand `ios-src` manque et que Quick Look figure parmi les modes de réalité augmentée, il construit un USDZ à partir du GLB au moment où le client touche le bouton. Fournis ton propre USDZ si tu veux vérifier ce fichier avant tes clients, ou si ta plateforme demande les deux formats.

### Que garder avant de quitter une plateforme ?

Garde le GLB d’origine ou le fichier source, ses textures et une note de tes réglages, en dehors de toute plateforme. La page des offres de Sketchfab mentionne une fonction de conversion qui télécharge tes propres modèles convertis en glTF et en USDZ. Vérifie quelle offre l’inclut, et teste un téléchargement avant de fermer un compte.
