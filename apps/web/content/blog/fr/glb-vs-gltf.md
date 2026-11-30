---

group: "glb-vs-gltf"
topic: formats
title: "GLB ou glTF pour livrer un modèle 3D ?"
description: "GLB ou glTF, comparés sur un vrai modèle : poids de chaque paquet, ce qui casse quand un fichier manque, et quoi envoyer à une boutique en ligne."
date: 2026-11-25
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "GLB ou glTF"
cta: "Partez d’une photo produit, vérifiez gratuitement l’aperçu des angles et téléchargez le modèle terminé en un seul GLB."
---

GLB et glTF sont le même format 3D sous deux emballages. Un GLB est un seul fichier binaire qui contient la scène, la géométrie et les images, alors qu’un glTF est un fichier JSON lisible qui renvoie à un .bin et à des images séparés. Envoyez un GLB quand le modèle doit voyager en un seul fichier, et un glTF quand vous devez modifier ou mettre en cache les éléments.

![Illustration d’un vase arrondi, la moitié gauche émaillée et la moitié droite en argile grise mate sous un maillage blanc, sur fond sombre](/blog/illustrations/glb-vs-gltf/hero.webp "Illustration, pas un résultat d’Easy Render : un vase dessiné à moitié émaillé, à moitié en maillage d’argile et de fil.")

## Quelle est la différence entre GLB et glTF ?

Les deux suivent la [spécification glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) du Khronos Group. La description de la scène est le même JSON dans les deux cas : nœuds, maillages, matériaux et accesseurs qui indiquent où commence chaque liste de nombres. Seul l’emballage change.

Dans un paquet .gltf, le JSON désigne ses ressources par une URI. Un export typique comprend `modele.gltf`, un `modele.bin` avec les données des sommets et une image par texture. Le JSON peut aussi contenir ces données en texte base64, ce qui garde un seul fichier mais alourdit la partie binaire d’environ un tiers.

Un GLB réunit ce même JSON et les données binaires dans un seul conteneur. Il commence par un en-tête de 12 octets : le mot glTF, la version 2 et la longueur totale en octets. Viennent ensuite un bloc JSON et un bloc binaire, chacun complété jusqu’à un multiple de 4 octets.

Chaque paquet a même son type de contenu, `model/gltf+json` et `model/gltf-binary`. Un serveur qui les envoie permet au navigateur et à la visionneuse de reconnaître le fichier avant de le lire.

| Paquet       | Fichiers                        | Lisible dans un éditeur de texte | Casse quand                                | Idéal pour                               |
| ------------ | ------------------------------- | -------------------------------- | ------------------------------------------ | ---------------------------------------- |
| GLB          | 1                               | Non, il est binaire              | Le fichier arrive tronqué                  | Envoi, e-mail, fiches produit et RA      |
| glTF séparé  | 3 ou plus : .gltf, .bin, images | Oui, le JSON                     | Un .bin ou une image manque ou est renommé | Édition, débogage, cache par élément     |
| glTF intégré | 1                               | Oui, noyé dans le base64         | Le fichier arrive tronqué                  | Outils qui exigent un seul fichier texte |

## Qu’a changé l’export du même vase ?

Nous avons exporté le même vase en grès deux fois dans Blender 5.2.3, une fois en glTF Binary et une fois en glTF Separate. Le vase compte 16 708 triangles et une texture de couleur WebP de 1024 pixels. Rien d’autre ne différait entre les deux exports.

| Fichier de la livraison    | GLB (octets)    | glTF séparé (octets) |
| -------------------------- | --------------- | -------------------- |
| JSON de la scène           | Dans le fichier | 2 124                |
| Tampon de géométrie (.bin) | Dans le fichier | 1 702 680            |
| Texture de couleur WebP    | Dans le fichier | 28 466               |
| Total                      | 1 732 772       | 1 733 270            |

Le paquet séparé pesait 498 octets de plus, moins de 0,03 %. Cet écart correspond aux noms de fichiers écrits dans le JSON, moins l’en-tête et le remplissage du GLB. L’emballage seul ne rend pas un modèle plus léger ni plus lourd.

Remarquez que 98 % de ces octets sont de la géométrie. Si un fichier est trop lourd pour une page, le choix du paquet ne changera rien : il faut réduire la géométrie ou les textures, par exemple avec la compression Draco ou Meshopt, ou des textures plus petites.

C’est la variante intégrée qui grossit. Le base64 écrit chaque groupe de 3 octets en 4 caractères, donc les 1 731 146 octets de tampon et d’image de ce vase deviendraient environ 2,31 Mo de texte.

![Le vase en grès rouvert dans Blender depuis son export glTF séparé, avec les fichiers BIN et WebP à côté du JSON](/blog/figures/glb-vs-gltf/vase-gltf-render.jpg "Export glTF séparé du vase rouvert dans Blender, avec le BIN et le WebP à côté du JSON.")

## Que se passe-t-il quand un fichier manque à un glTF ?

Nous avons retiré un fichier à la fois de copies de l’export séparé, puis rouvert chaque copie dans une nouvelle session de Blender.

| Copie ouverte         | Ce qu’a fait Blender                                           |
| --------------------- | -------------------------------------------------------------- |
| Le GLB seul           | Géométrie et image chargées                                    |
| glTF avec BIN et WebP | Géométrie et image chargées                                    |
| glTF sans le WebP     | Géométrie chargée, avec une image vide de 0 sur 0 pixel        |
| glTF sans le BIN      | Arrêt sur une erreur de ressource manquante nommant `vase.bin` |

La texture manquante est le cas dangereux. Blender a ouvert le vase sans protester, et seule l’image de 0 sur 0 pixel montrait que les pixels avaient disparu. Un client verrait un vase gris uni, sans aucun message d’erreur.

Le tampon manquant, lui, se voit tout de suite. Le JSON indique où se trouve chaque sommet mais n’en contient aucun, donc l’import s’arrête.

Un GLB ne peut pas perdre une pièce de cette façon, puisqu’il n’y a qu’un fichier. Il peut en revanche arriver tronqué après un téléchargement interrompu, c’est pourquoi une visionneuse rigoureuse compare la longueur de l’en-tête à la taille réelle.

## Comment tester une livraison avant de l’envoyer ?

1. Copiez seulement les fichiers à envoyer dans un dossier neuf et vide. Pour un GLB, c’est un fichier ; pour un glTF, le .gltf, le .bin et chaque image.
2. Ouvrez cette copie sur un autre ordinateur ou une autre session, pour qu’aucune texture de votre dossier de travail ne soit chargée par erreur.
3. Glissez les fichiers dans une visionneuse qui indique ce qu’elle a chargé, comme la [Babylon.js Sandbox](https://sandbox.babylonjs.com/). Pour un glTF, déposez le .gltf avec son .bin et ses images.
4. Passez le [validateur glTF de Khronos](https://github.com/KhronosGroup/glTF-Validator) sur les mêmes fichiers. Il signale les URI qu’il ne peut pas charger et les données contraires à la spécification.
5. Comparez les chiffres avec l’original. Le vase doit afficher 16 708 triangles et une texture de 1024 sur 1024 dans les deux paquets.

## Quel paquet envoyer ?

| Destination                                             | Envoyez      | Pourquoi                                                                             |
| ------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------ |
| Fiche produit Shopify ou WooCommerce                    | GLB          | Un seul envoi, rien à garder ensemble                                                |
| RA sur Android avec Scene Viewer                        | GLB          | Une seule adresse ouvre tout le modèle                                               |
| E-mail ou dossier partagé                               | GLB          | Pièces jointes et outils de synchronisation perdent ou renomment les fichiers isolés |
| Un développeur qui retouche les matériaux               | glTF séparé  | Le JSON se lit et les images se remplacent une à une                                 |
| Votre propre serveur, un produit en plusieurs finitions | glTF séparé  | Un seul tampon de géométrie en cache, une image par finition                         |
| Un outil qui n’accepte qu’un fichier texte              | glTF intégré | Un seul fichier au JSON lisible                                                      |

Notre avis : envoyez un GLB, sauf si l’on vous demande expressément des fichiers séparés. La plupart des fiches produit et des boutiques attendent un seul fichier, et un fichier unique n’a pas de chemins à casser. L’envoi pas à pas sur Shopify est décrit dans [ajouter des modèles 3D aux produits Shopify](/fr/guides/modeles-3d-shopify).

Les finitions sont le seul vrai avantage des fichiers séparés sur le web. Quatre finitions d’une chaise en chêne peuvent partager un même tampon de géométrie et ne changer que la texture. Un visiteur qui revient télécharge le tampon une fois, puis chaque nouvelle finition sous forme de petite image.

## Comment passer du GLB au glTF, et inversement ?

Rien ne se perd dans un sens ni dans l’autre, car le contenu est identique. Deux méthodes fonctionnent bien.

- Dans Blender : importez le fichier, puis Fichier, Exporter, glTF 2.0, et choisissez glTF Binary (.glb) ou glTF Separate (.gltf + .bin + textures) sous Format. Le [manuel de Blender sur le glTF](https://docs.blender.org/manual/en/5.2/addons/scene_gltf2.html) détaille toutes les autres options.
- En ligne de commande : [glTF Transform](https://gltf-transform.dev/cli) réemballe un fichier avec `gltf-transform copy modele.glb modele.gltf`, et fait l’inverse en échangeant les deux noms.

Après la conversion, ouvrez le résultat dans la même visionneuse que l’original et comparez les chiffres. Un nouvel export peut renommer les textures, alors vérifiez tout code de page qui pointe encore vers les anciens noms.

## Qu’est-ce qui coince avec chaque paquet ?

| Symptôme                                         | Cause                                                      | Solution                                                                         |
| ------------------------------------------------ | ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Modèle gris après l’envoi                        | Un .gltf envoyé sans ses images                            | Envoyez le GLB, ou tous les fichiers avec leur dossier                           |
| Texture visible en local, absente sur le serveur | La casse diffère, par exemple Image_0.WEBP et Image_0.webp | Reprenez le nom exact dans le JSON, la plupart des serveurs distinguent la casse |
| Texture absente après un renommage               | Le JSON pointe toujours vers l’ancien nom                  | Renommez-la aussi dans le JSON, ou exportez à nouveau                            |
| Un fichier avec des espaces dans son nom échoue  | L’URI a été écrite sans encodage                           | Utilisez des noms sans espaces, ou %20 dans l’URI                                |
| La boutique refuse le fichier comme invalide     | Un GLB tronqué pendant le transfert                        | Téléchargez-le de nouveau et comparez le nombre d’octets                         |

Pour ce que contient le bloc binaire d’un GLB, octet par octet, lisez [fichier GLB : l’ouvrir, le vérifier, l’alléger](/fr/guides/fichier-glb). Pour choisir les produits d’un catalogue qui méritent un modèle, voyez [les modèles 3D pour l’e-commerce](/fr/guides/modeles-3d-e-commerce).

Easy Render livre chaque modèle terminé en un seul GLB, avec en plus un USDZ pour la réalité augmentée sur iPhone, donc aucun fichier isolé à garder ensemble. L’aperçu des angles est gratuit avec un compte gratuit, et le modèle terminé se paie en crédits, comme l’indiquent les [tarifs d’Easy Render](/fr/tarifs).

## FAQ

### Un GLB est-il plus léger qu’un glTF ?

Pas en soi : dans notre test, le même vase pesait 1 732 772 octets en GLB et 1 733 270 octets en glTF séparé, soit 498 octets d’écart. Le glTF intégré fait exception, car le texte base64 alourdit la partie binaire d’un tiers. Pour alléger un fichier, compressez plutôt la géométrie ou les textures.

### Un GLB peut-il dépendre de fichiers externes ?

Oui, car la spécification permet à un GLB de pointer vers des images ou des tampons externes par URI, même si la plupart des exporteurs intègrent tout. Copiez le GLB seul dans un dossier vide et ouvrez-le hors ligne. Si une texture disparaît, le fichier dépendait d’un élément resté derrière : exportez-le de nouveau avec tout intégré.

### Quel paquet envoyer à une boutique en ligne ?

Envoyez un GLB, car les plateformes de boutique et les visionneuses de RA attendent un fichier par modèle, et le GLB emporte sa géométrie et ses textures. Des fichiers glTF isolés dépendent de chemins qu’un formulaire d’envoi ne conserve pas. Pour la RA sur iPhone, ajoutez un USDZ créé à partir du même GLB.

### Pourquoi le même modèle s’affiche-t-il différemment dans deux visionneuses ?

Les visionneuses peuvent différer par l’éclairage, le mappage des tons ou la prise en charge des matériaux et des extensions. Comparez les deux paquets dans la même visionneuse, avec les mêmes réglages, pour isoler la cause. Si la texture ne manque qu’après le déplacement de l’export, vérifiez son URI et le chemin de l’image livrée.
