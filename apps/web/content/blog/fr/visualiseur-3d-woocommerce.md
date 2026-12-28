---

group: "woocommerce-3d-models"
topic: stores
title: "Ajouter un visualiseur 3D à tes produits WooCommerce"
description: "Ajoute un visualiseur 3D à WooCommerce depuis un GLB, ou crée les modèles à partir de tes photos produit avec un bouton de réalité augmentée et un QR code."
date: 2026-11-29
updated: 2026-12-28
author: Jorge Rodríguez
authorType: person
keyword: "visualiseur 3D WooCommerce"
cta: "Importe la photo d’un seul produit WooCommerce et vérifie son aperçu gratuit des angles avant de connecter tout ton catalogue."
---

Tu as deux façons d’ajouter un visualiseur 3D à WooCommerce. Si tu as déjà un fichier GLB, charge-le avec une extension de visionneuse ou un élément model-viewer dans ton modèle de page produit. Si tu n’as que des photos, le connecteur Easy Render crée les modèles et ajoute un bouton de réalité augmentée et un QR code.

![Un moulin à café rond dessiné moitié dans sa finition crème et grise, moitié en argile grise mate sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/woocommerce-3d-models/hero.webp "Illustration, pas un résultat Easy Render : un moulin à café dessiné dans sa vraie finition d’un côté et en argile avec un maillage filaire de l’autre.")

> **Teste le geste suivant de l’acheteur.** Il doit pouvoir quitter le visualiseur, choisir la bonne option et ajouter le produit au panier sans chercher le bouton.

## Quelle solution convient à ta boutique ?

Pars de ce que tu as déjà. Une boutique qui possède des fichiers GLB terminés a besoin d’un moyen de les afficher, alors qu’une boutique qui n’a que des photos doit d’abord obtenir les modèles.

| Point de départ                                       | Intégration                              | À vérifier en premier                                                     |
| ----------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------- |
| Un GLB existant et une visionneuse gérée dans l’admin | Une extension WooCommerce de visionneuse | La prise en charge de l’import et l’endroit où s’affiche la visionneuse   |
| Un GLB existant et un thème que tu maintiens          | Un composant web comme model-viewer      | Les URL publiques des fichiers, l’affichage mobile et le chargement       |
| Des photos produit, pas encore de modèles             | Le connecteur Easy Render                | Le nombre de produits et le total de crédits sur le bouton, puis la fiche |

Les deux premières solutions placent un modèle qui tourne dans la fiche produit. Le connecteur laisse ta galerie telle quelle et ajoute un bouton sous le bloc d’ajout au panier, qui ouvre le modèle sur sa propre page 3D et réalité augmentée.

La [documentation WooCommerce d’Arty](https://woocommerce.com/document/arty-3dmodelviewer/) donne l’exemple d’une extension qui accepte le GLB et te laisse régler la position et la hauteur de la visionneuse. Elle demande un compte et un abonnement Arty. Vérifie l’extension précise que tu comptes installer, surtout si le produit a plusieurs variations.

## Tu as déjà un fichier GLB ?

1. Choisis un produit existant sur une copie de préproduction de ta boutique. Garde son [image principale et sa galerie produit](https://woocommerce.com/document/adding-product-images-and-galleries/) dans WooCommerce, avec une photo pour chaque variation utile.
2. Importe le GLB et associe-le au produit dans ton extension. Si tu maintiens le thème, les [exemples de model-viewer](https://modelviewer.dev/examples/loading/) montrent comment fournir un modèle et une image d’attente. Héberge les fichiers sur des URL HTTPS accessibles sans connexion à la boutique, et autorise l’accès cross-origin si le modèle est sur un autre domaine.
3. Ouvre le produit comme un client non connecté. Fais tourner le modèle, change de variation et ajoute la bonne variation au panier. Recommence à la largeur d’un téléphone et sur les navigateurs que tu prends en charge.

| Comportement attendu                                   | Ce qu’il faut vérifier                                                  |
| ------------------------------------------------------ | ----------------------------------------------------------------------- |
| La photo habituelle s’affiche avant le modèle          | Laisse la photo produit en place et définis une image d’attente         |
| Le bon modèle s’ouvre après un changement de variation | Compare modèles et libellés avec l’UGS ou l’identifiant de la variation |
| Les boutons d’achat restent accessibles                | Ferme le visualiseur et ajoute la variation depuis la page              |

Contrôle le fichier avant de l’associer. Un GLB est un seul fichier binaire qui contient le maillage, les textures et les matériaux, et c’est pour cela que les visionneuses web le préfèrent. Le guide [fichier GLB : l’ouvrir, le vérifier, l’alléger](/fr/guides/fichier-glb) détaille chacune de ces parties.

Le poids compte sur un téléphone. Un modèle de plusieurs mégaoctets fait attendre le client qui navigue en 4G, alors [compresse le GLB](/fr/guides/compresser-glb) et compare le résultat avec l’original avant de l’importer.

Si tu n’as pas encore de modèle, [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les différentes voies, de l’artiste 3D au modèle construit à partir d’une seule photo produit.

## Comment fonctionne le connecteur Easy Render ?

Le connecteur WooCommerce d’Easy Render transforme tes photos produit en modèles 3D. Chaque produit qui a un modèle terminé reçoit sur sa fiche un bouton « Voir chez toi » et un QR code. Il demande WordPress 6.0 ou plus récent, PHP 7.4 ou plus récent, WooCommerce et des photos produit servies en HTTPS.

1. [Télécharge le ZIP de l’extension](/downloads/easyrender-3d.zip). Importe-le dans **Extensions → Ajouter une extension → Téléverser une extension**, comme le décrit la [documentation WordPress sur les extensions](https://wordpress.org/documentation/article/manage-plugins/), puis active-le.
2. Ouvre **WooCommerce → 3D & RA** et clique sur **Connecter à Easy Render**. Connecte-toi ou crée un compte gratuit, puis confirme que c’est bien ta boutique.
3. Lis le bouton avant de cliquer. La page compte les produits publiés qui ont une photo en HTTPS et pas encore de modèle, demande le prix à Easy Render et affiche sur le bouton le nombre de produits et le total de crédits. Pour commencer petit, coche **Choisir des produits** et prends-en un seul : le bouton affiche alors le prix de celui-là.
4. Clique. Les produits partent par lots de 100, et le clic transmet le total que tu as vu : un traitement qui coûterait plus cher est refusé au lieu d’être facturé.
5. Suis la nouvelle colonne 3D de la liste des produits, où chaque produit affiche son état.

Le connecteur utilise la photo principale de chaque produit. Les produits sans photo en HTTPS sont ignorés et comptés, pour que tu saches combien en ont encore besoin.

Il envoie aussi les dimensions du produit, saisies dans l’onglet Expédition de WooCommerce (longueur, largeur, hauteur). Le modèle démarre donc à la taille du produit, dans la vue en réalité augmentée comme dans les téléchargements. Si tu changes ensuite ces dimensions dans la boutique, reporte-les dans l’onglet Taille du rendu.

Les crédits sont dépensés au moment où chaque modèle commence à se construire, jamais avant ton clic. Un modèle terminé coûte {{renderCredits}} crédits, comme l’indiquent les [tarifs d’Easy Render](/fr/tarifs). Pendant le traitement, une tâche de fond vérifie toutes les cinq minutes et copie l’état de chaque produit dans WooCommerce : tu peux fermer la page.

Voici ce que veut dire chaque état de la colonne 3D.

| État dans la colonne 3D          | Ce que ça veut dire                                             | Que faire                                                            |
| -------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------- |
| 3D prête                         | Le modèle est terminé et le bouton s’affiche sur le produit     | Ouvre la fiche produit et vérifie le bouton et le QR code            |
| En cours                         | Le produit est en file d’attente, en ébauche ou en construction | Rien, la colonne se met à jour toute seule                           |
| En attente de crédits            | Le compte a manqué de crédits pendant le traitement             | Ajoute des crédits depuis le lien de la page et le produit reprend   |
| Besoin d’une photo utilisable    | La photo principale n’a pas permis de construire un modèle      | Remplace-la par une photo nette du produit entier, devant un mur uni |
| Échec, nouvelle tentative prévue | La construction a échoué et ses crédits ont été remboursés      | Clique de nouveau sur le bouton pour renvoyer le produit             |

![Fiche produit WooCommerce sur le thème Storefront avec la photo du produit, le prix, le bouton d’ajout au panier, un bouton View in your room et un QR code](/blog/figures/woocommerce-3d-models/storefront-test.webp "Capture recadrée d’une fiche produit WooCommerce sur le thème Storefront, connecteur actif : la galerie et le panier restent à leur place, le bouton et le QR code se placent sous le bloc d’ajout au panier.")

## Que voit le client ?

« Voir en 3D » ouvre le modèle dans la fiche produit, où le client le fait tourner et zoome. Il ne se charge qu’au clic, donc la page n’est pas ralentie.

Sur un téléphone, « Voir chez toi » ouvre la page 3D et réalité augmentée du modèle. De là, un iPhone ou un iPad passe la main à [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/) et un téléphone Android à [Scene Viewer](https://developers.google.com/ar/develop/scene-viewer?hl=fr), sans application à installer. Sur un ordinateur, le client scanne le QR code pour ouvrir la même page sur son téléphone.

Pour ouvrir la même page depuis une étiquette ou un carton, crée un code destiné à l’impression. [Mettre un QR code de réalité augmentée sur un produit](/fr/guides/qr-code-realite-augmentee) explique quelle adresse y placer et combien de blanc laisser autour.

Un produit sans modèle terminé n’affiche aucun bouton : un catalogue traité à moitié ne montre jamais de commande vide. Pour placer le bouton ailleurs, par exemple dans un onglet produit, utilise le shortcode `[easyrender_ar id="123"]` avec l’identifiant du produit WooCommerce.

Si tu désinstalles l’extension, le bouton disparaît de tes fiches et les modèles restent dans ton compte Easy Render. Rien n’est à nettoyer à la main dans tes données produit ni dans ta galerie.

## Que vérifier avant de l’activer pour tes clients ?

| Symptôme                                          | Vérification                                                                        |
| ------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Le chargement du modèle renvoie une erreur 403    | Ouvre l’URL du modèle dans une fenêtre privée et contrôle les droits de l’hébergeur |
| La photo produit disparaît                        | Revois l’emplacement et rétablis la galerie WooCommerce dans le thème               |
| La page saute quand le visualiseur se charge      | Réserve un format fixe pour l’image d’attente et la visionneuse                     |
| Le bouton AR n’ouvre jamais la visionneuse mobile | Vérifie l’appareil, le navigateur et la prise en charge de sa voie AR               |

Ouvre un produit sur un iPhone et sur un téléphone Android avant d’annoncer la nouveauté. La [documentation de model-viewer sur la réalité augmentée](https://modelviewer.dev/examples/augmentedreality/) décrit le passage de relais et le format qu’utilise chaque téléphone. Garde les photos et les dimensions écrites sur la page, pour que les clients décident sur n’importe quel appareil.

Si tu vends aussi sur Shopify, [ajouter des modèles 3D aux produits Shopify](/fr/guides/modeles-3d-shopify) couvre sa galerie de médias, les formats acceptés et les limites de taille des fichiers.

## FAQ

### Faut-il une extension WooCommerce pour ajouter un visualiseur 3D ?

Prends une extension si tu veux gérer les modèles depuis WordPress sans toucher au thème. Si le thème est à toi, ajoute une visionneuse web au modèle de fiche produit et gère toi-même les URL des modèles, les images d’attente et les variations. Dans les deux cas, la galerie et le panier doivent rester utilisables sur téléphone.

### Peut-on utiliser le même GLB sur iPhone et sur Android ?

Un GLB fonctionne dans une visionneuse de navigateur et alimente Scene Viewer sur Android. Un iPhone passe la main à Quick Look, qui lit l’USDZ, et certaines visionneuses créent ce fichier pour toi. Easy Render livre les deux fichiers pour chaque modèle terminé, et les photos d’origine restent sur la page pour les appareils sans réalité augmentée.

### Le connecteur Easy Render modifie-t-il ma galerie produit ?

Non, il laisse la galerie, le prix et le panier tels quels et ajoute un bouton « Voir chez toi » et un QR code sous le bloc d’ajout au panier. Les produits sans modèle terminé n’affichent rien de nouveau. Tu peux aussi placer le bouton ailleurs avec un shortcode et l’identifiant du produit.

### Que vérifier avant de traiter plus de produits ?

Ouvre un produit terminé dans un navigateur non connecté et vérifie le bouton, le QR code et le modèle sur un téléphone. Lis le nombre de produits et le total de crédits sur le bouton avant chaque traitement. Corrige d’abord les produits marqués comme ayant besoin d’une photo exploitable, car ils sont ignorés.
