---

group: "shopify-3d-models"
topic: stores
title: "Ajouter des modèles 3D aux produits Shopify"
description: "Modèles 3D dans Shopify : formats et tailles acceptés, étapes d’import, vérification du thème et ouverture du modèle en réalité augmentée par tes clients."
date: 2026-11-20
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "modèles 3D Shopify"
cta: "Importe une photo produit, vérifie gratuitement l’aperçu des angles, puis ajoute le GLB à un produit Shopify en brouillon."
---

Pour ajouter un modèle 3D à un produit Shopify, importe un fichier GLB ou USDZ dans la section des médias du produit, dans l’interface administrateur. Shopify accepte des fichiers jusqu’à 500 Mo et optimise tout modèle de plus de 15 Mo. Ton thème doit prendre en charge les médias 3D, et une photo claire doit rester en tête de la galerie.

![Un carton d’expédition ouvert dessiné moitié en carton vert, moitié en argile grise mate sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/shopify-3d-models/hero.webp "Illustration, pas un résultat Easy Render : un carton d’expédition ouvert, dessiné en carton vert d’un côté et en argile avec un maillage filaire de l’autre.")

## Qu’accepte Shopify pour les modèles 3D ?

Les règles figurent sur la page de Shopify consacrée aux [types de médias produit](https://help.shopify.com/fr/manual/products/product-media/product-media-types), que nous avons vérifiée le 30 novembre 2026. Elles tiennent dans un tableau : garde-le sous la main pendant que tu prépares les fichiers.

| Média     | Formats                                    | Limite par fichier                             | Remarque                                              |
| --------- | ------------------------------------------ | ---------------------------------------------- | ----------------------------------------------------- |
| Modèle 3D | GLB, USDZ                                  | 500 Mo                                         | Les fichiers de plus de 15 Mo sont optimisés d’office |
| Image     | PNG, JPEG, WebP, HEIC, GIF, TIFF, BMP, SVG | 20 Mo, jusqu’à 5000 × 5000 px ou 25 mégapixels | PNG, puis JPEG, conviennent à la plupart des photos   |
| Vidéo     | MP4, MOV, WebM                             | 1 Go, jusqu’à 10 minutes et 4K                 | Servie aux clients en MP4 ou HLS                      |

Un produit peut contenir jusqu’à 250 médias au total, images, vidéos et modèles 3D confondus, selon le [guide Shopify pour ajouter des médias](https://help.shopify.com/fr/manual/products/product-media/add-media). Le premier est le média principal : il apparaît dans les collections, le panier et le paiement.

La [documentation développeurs de Shopify sur les médias produit](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) indique que les modèles 3D sont servis en GLB sur le web et en USDZ pour la réalité augmentée sur iOS. Le [fichier GLB](/fr/guides/fichier-glb) est celui qu’affichent les navigateurs, et l’USDZ est le format d’Apple pour la réalité augmentée sur iPhone et iPad.

## Que vérifier avant l’import ?

Choisis un produit existant avec des photos claires et un modèle que tu as déjà ouvert toi-même. Ouvre le GLB dans une visionneuse autonome et fais-le tourner jusqu’à voir l’arrière et le dessous. Contrôle l’orientation, les surfaces et les textures, puis note le poids du fichier.

L’orientation est la surprise habituelle. La [spécification glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) place +Y vers le haut et fait regarder l’avant du modèle vers +Z : un fichier exporté avec une autre convention apparaît couché dans la visionneuse.

![Le GLB du fauteuil pivotant construit par Easy Render, rouvert dans Blender dans une vue grise neutre](/blog/figures/shopify-3d-models/chair-inspection.webp "Le GLB du fauteuil pivotant construit par Easy Render, rouvert dans Blender dans une vue grise neutre pour vérifier sa forme et son orientation avant l’import.")

Le poids décide du temps d’attente de tes clients. Shopify optimise tout ce qui dépasse 15 Mo, mais si tu allèges le fichier toi-même avant, tu choisis ce qui change. La différence entre un GLB et sa version en plusieurs fichiers est expliquée dans [GLB ou glTF](/fr/guides/glb-vs-gltf).

| Ce que tu vérifies                             | Où le vérifier                             |
| ---------------------------------------------- | ------------------------------------------ |
| Orientation et textures du GLB source          | Visionneuse autonome avant l’import        |
| Poids du fichier par rapport au seuil de 15 Mo | Gestionnaire de fichiers avant l’import    |
| Fin du traitement                              | Section des médias du produit en brouillon |
| Miniature et position dans la galerie          | Aperçu du thème pour ce produit            |

## Comment ajouter le modèle dans l’interface Shopify ?

1. Dans l’interface administrateur Shopify, ouvre **Produits** et choisis un produit. Pour le premier essai, duplique-le et mets la copie en **Brouillon**, sans toucher à l’original : un produit passé en brouillon n’est plus en vente.
2. Dans la section des médias, importe le fichier GLB ou USDZ avec le bouton d’import ou glisse-le sur la section. Dans l’application mobile Shopify, l’icône + de la même section ajoute des médias.
3. Attends la fin du traitement, puis enregistre le produit.
4. Fais glisser une photo claire en première position. Ce média principal s’affiche dans les collections, le panier et le paiement, là où un modèle qui tourne n’aide pas.
5. Ouvre l’aperçu du produit, sélectionne le modèle dans la galerie et fais-le tourner jusqu’à l’arrière et au dessous.

Si Shopify refuse l’import, compare d’abord le format et le poids avec le tableau ci-dessus. Rouvre ensuite le fichier dans ta visionneuse : un GLB qui ne s’y ouvre pas ne sera pas traité par Shopify non plus.

Si tu ne sais pas quels produits n’ont pas encore de modèle, un assistant IA peut t’en donner la liste. [Quel serveur MCP Shopify connecter](/fr/guides/shopify-mcp) explique comment le faire en lecture seule ; le GLB, lui, s’ajoute toujours à la main, avec les étapes ci-dessus.

## Ton thème affiche-t-il les modèles 3D ?

L’import peut réussir et la boutique ne rien montrer. La [page de Shopify sur les médias produit](https://help.shopify.com/fr/manual/products/product-media) précise qu’il faut un thème compatible avec les modèles 3D et les vidéos, et que les anciennes versions de certains thèmes doivent être mises à jour.

Cherche « médias produit » ou « modèles 3D » dans les fonctionnalités de ton thème avant d’accuser le fichier. Un modèle de page produit personnalisé ou très retouché peut n’afficher que des images : teste donc ce modèle-là, pas celui du thème par défaut.

| Ce qui se passe                                                | Où regarder                                                             |
| -------------------------------------------------------------- | ----------------------------------------------------------------------- |
| L’import est refusé                                            | Format et limites du fichier                                            |
| L’aperçu admin fonctionne mais la boutique ne montre rien      | Prise en charge des médias 3D par le thème et sa version                |
| La visionneuse marche mais la réalité augmentée ne s’ouvre pas | L’appareil, le navigateur et le fichier traité                          |
| Le modèle passe avant la photo principale                      | L’ordre dans la section des médias                                      |
| La finition change à l’ouverture du modèle                     | Compare le fichier source et le fichier traité sous un éclairage proche |
| Le modèle est lent sur mobile                                  | Le poids transféré et le délai avant de pouvoir le faire tourner        |

## Comment tes clients l’ouvrent-ils en réalité augmentée ?

Sur iPhone ou iPad, un thème compatible transmet le modèle à [AR Quick Look](https://developer.apple.com/augmented-reality/quick-look/), la visionneuse d’Apple pour l’USDZ. Sur Android, la réalité augmentée passe par Scene Viewer de Google lorsque le thème la propose.

Teste l’aller-retour complet, pas seulement l’ouverture. Un client qui ouvre la réalité augmentée doit revenir sur la fiche produit avec la variante choisie, sans rechargement. Pour voir comment d’autres enseignes nomment ce bouton, regarde ces [exemples de réalité augmentée dans le commerce](/fr/guides/realite-augmentee-magasin).

| Session                                 | Résultat attendu                                                         |
| --------------------------------------- | ------------------------------------------------------------------------ |
| Ordinateur, aperçu visiteur si possible | La photo principale s’affiche et le modèle 3D peut tourner               |
| Mobile, nouvelle session                | Le modèle se charge une fois sélectionné et l’on peut revenir aux photos |
| Appareil Apple compatible               | Quick Look s’ouvre là où il est activé et ramène à la fiche              |

## Et si tu as des photos mais pas de modèle ?

La plupart des catalogues commencent avec des photos seulement. Easy Render construit un modèle à partir d’une seule photo produit. L’aperçu des angles est gratuit avec un compte gratuit, et un modèle terminé coûte {{renderCredits}} crédits, selon les [tarifs d’Easy Render](/fr/tarifs).

Chaque modèle terminé se télécharge en GLB et en USDZ, avec l’OBJ, le FBX et le BLEND en exports supplémentaires, donc le GLB ou l’USDZ peut aller directement dans la section des médias. Avant l’import, ouvre-le dans une visionneuse comme n’importe quel autre fichier.

Shopify n’a pas de champ de dimensions que l’application Easy Render puisse lire. Avant de télécharger ou de publier, saisis la largeur, la profondeur ou la hauteur du produit dans l’onglet Taille du rendu : le GLB, l’USDZ et la réalité augmentée suivent alors ces dimensions, sans dépenser de crédit.

Pour un catalogue entier, l’application Easy Render pour Shopify fonctionne autrement : elle crée les modèles à partir de tes photos produit et ajoute, via un bloc de thème, un bouton « View in your room » et un QR code. L’accès se fait sur invitation et demande un thème Online Store 2.0.

Ce que la 3D apporte à une fiche produit, et là où les photos font encore le travail, est détaillé dans [modèles 3D pour l’e-commerce](/fr/guides/modeles-3d-e-commerce).

## Questions fréquentes

### Quels formats de fichier 3D Shopify accepte-t-il ?

Shopify accepte le GLB et l’USDZ pour les modèles 3D, jusqu’à 500 Mo par fichier, et optimise d’office ceux qui dépassent 15 Mo. Les images vont jusqu’à 20 Mo et les vidéos jusqu’à 1 Go. Un produit peut contenir jusqu’à 250 médias au total, images, vidéos et modèles 3D compris.

### Tous les thèmes Shopify affichent-ils la 3D ?

Non. Shopify demande un thème compatible avec les modèles 3D et les vidéos, et certaines anciennes versions doivent d’abord être mises à jour. Un modèle de page produit personnalisé peut aussi n’afficher que des images : ouvre un brouillon sur mobile et vérifie que le modèle s’ouvre depuis la galerie et que tu reviens aux photos.

### Faut-il remplacer la photo principale par le modèle ?

Non. Garde une photo claire en premier et place le modèle après les images qui expliquent le produit le plus vite. Le premier média s’affiche aussi dans les collections, le panier et le paiement. Sur mobile, sélectionne le modèle, fais-le tourner et vérifie que tu reviens aux photos sans recharger la page.

### Pourquoi mon modèle a-t-il changé après l’import ?

Shopify optimise la géométrie et les textures des fichiers de plus de 15 Mo en cherchant à préserver leur rendu. Compare le modèle traité avec le fichier source sous un éclairage proche. Si quelque chose a changé, allège toi-même le fichier sous 15 Mo, pour décider de ce qui est simplifié, puis importe-le de nouveau.
