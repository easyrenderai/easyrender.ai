---

group: "n8n-product-pages-images-3d"
topic: automation
title: "Créer une fiche produit avec n8n : texte, images et 3D"
description: "Crée un brouillon de fiche produit dans n8n avec un texte vérifié, des visuels et un modèle 3D. Garde la main sur les dépenses et la publication."
date: 2026-11-18
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "fiche produit n8n"
cta: "Importe une photo de ton produit et vérifie l’aperçu gratuit avant de créer le modèle 3D."
---

Pour créer une fiche produit avec n8n, pars d’un catalogue vérifié. Prépare le texte d’un côté, les visuels et le modèle 3D de l’autre, puis réunis-les par référence produit et version des données. Enregistre la fiche en brouillon et fais approuver séparément le coût des vues, le coût du modèle 3D et la mise en ligne.

![Illustration d’une lampe de table à l’abat-jour pêche et au pied en terre cuite, la moitié gauche en couleur et la moitié droite en argile grise mate sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/n8n-product-pages-images-3d/hero.webp "Illustration, pas un résultat Easy Render : une lampe de table dessinée moitié en couleur, moitié en argile avec un maillage filaire.")

> **Commence avec un seul article.** À la fin, vérifie que le texte, les images et le modèle correspondent à la même variante avant de transmettre le brouillon pour validation.

![Le texte et les visuels se rejoignent par SKU et version des données dans une fiche en brouillon](/blog/figures/n8n-product-pages-images-3d/workflow-fr.webp "Schéma de préparation de la fiche dans n8n.")

## Quelles données transmettre à n8n ?

Prends une lampe de table en céramique et crée un enregistrement commun aux deux branches. Si une caractéristique manque dans le catalogue, signale-la pour vérification et laisse-la de côté dans le texte.

| Champ                            | Exemple                                                               | Utilité                                                              |
| -------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `sku`                            | `LAMP-CERAMIC-01`                                                     | Identifie la variante dans les deux branches                         |
| `source_version`                 | `photo-v2`                                                            | Distingue une nouvelle version du catalogue d’une nouvelle tentative |
| `name`, `material`, `dimensions` | Lampe de table, céramique confirmée, dimensions de la fiche technique | Fournit les caractéristiques à utiliser dans le texte                |
| `image_url`, `locale`            | Photo de référence, `fr-FR`                                           | Indique le visuel de départ et la langue de la fiche                 |

Le [modèle de workflow n8n pour Shopify](https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/) montre comment produire une description à partir d’une image. Pour le texte de ta fiche, ajoute les données du fournisseur et demande une réponse structurée.

> Rédige un brouillon dans la langue demandée à partir des seules données vérifiées. Renvoie `title`, `description`, `bullets`, `alt_text` et `missing_facts`. Indique les caractéristiques inconnues dans `missing_facts`. Ne publie rien.

Vérifie que les cinq champs sont présents et que les deux listes sont bien des tableaux. Conserve la référence et la version de l’enregistrement d’origine. Si la réponse est illisible ou s’il manque une donnée obligatoire, envoie le brouillon en révision.

## À quoi ressemble le dossier à valider ?

Ce vase de la galerie Easy Render permet de comparer la photo, la planche de vues et le modèle exporté. Ouvre le [modèle du vase](/showcase/vase.glb) à part pour comparer sa silhouette et sa finition à celles de la photo. Le GLB est la variante binaire du [format glTF](https://www.khronos.org/gltf/) ; le [guide du fichier GLB](/fr/guides/fichier-glb) détaille son contenu et les contrôles à faire avant l’import en boutique.

![Photo d’origine du vase, vues générées et image fixe du modèle 3D](/blog/figures/n8n-product-pages-images-3d/photo-angles-model.jpg "Exemple Easy Render. Les vues générées sont au centre et l’image fixe du modèle se trouve à droite.")

| Fichier            | Exemple                                                |
| ------------------ | ------------------------------------------------------ |
| Photo de référence | [Ouvrir la photo](/showcase/vase.jpg)                  |
| Vues à vérifier    | [Ouvrir la planche de vues](/showcase/vase-angles.jpg) |
| Modèle interactif  | [Télécharger le GLB](/showcase/vase.glb)               |

Dans n8n 2.48.5, nous avons changé l’ordre de réception des fichiers pour trois références de test. Le workflow a associé les deux GLB publics validés aux bons articles et contrôlé leur en-tête binaire et leur taille déclarée. Le fauteuil est resté en attente à cause d’une version de modèle obsolète.

| Référence       | Version                   | Résultat                                |
| --------------- | ------------------------- | --------------------------------------- |
| `VASE-DEMO-01`  | `v2`                      | Brouillon avec un GLB de 400 792 octets |
| `TABLE-DEMO-01` | `v3`                      | Brouillon avec un GLB de 326 872 octets |
| `CHAIR-DEMO-01` | Données `v3`, modèle `v2` | À contrôler manuellement                |

Ce test vérifie l’assemblage des branches et le contrôle des fichiers avant toute dépense de crédits. [Importe le workflow d’exemple](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-workflow.json) dans ton instance et compare ton exécution au [résultat enregistré du test](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-result.json).

## Comment générer et récupérer les visuels ?

Dans n8n, utilise le nœud intégré [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/). Enregistre l’en-tête `Authorization` avec la valeur `Bearer YOUR_API_KEY` dans les identifiants de connexion. Remplaces-y le texte d’exemple et exclus la clé de tout export partagé.

1. Consulte le solde et le coût actuel du lot de vues via `GET https://easyrender.ai/api/credits`, puis fais valider la dépense. Pour une première vérification gratuite avec une photo, utilise `POST /api/renders`.
2. Après validation du coût, envoie `POST /api/product-views` avec `image_url`, `name` et, éventuellement, `prompt`. Enregistre l’`id` renvoyé sous le nom `view_set_id`.
3. Vérifie l’état via `GET /api/product-views/{id}`. Arrête-toi si l’état passe à `failed` et respecte les limites de requêtes. Télécharge chaque vue retenue via `GET /api/product-views/{id}/views/{view}` en utilisant son identifiant.
4. Après validation visuelle, appelle `POST /api/product-views/{id}/render` pour créer ou retrouver le brouillon de rendu. Enregistre le champ `renderId` renvoyé.
5. Utilise `renderId` pour la valeur de `{id}` dans `GET /api/renders/{id}`. Fais valider le nombre de crédits restant à payer, calculé avec `max(0, renderCredits - credits)`. Envoie l’entier approuvé dans `maxCredits` via `POST /api/renders/{id}/render`.
6. Quand `status` vaut `ready` et `hasModel` vaut `true`, télécharge le fichier avec une requête authentifiée à `GET /api/renders/{id}/model?download=1`.

Consulte le [schéma de l’API](https://easyrender.ai/api/openapi.json) pour les champs et les états. La demande de création du lot de vues ne dispose pas de champ `maxCredits`. Contrôle la validation de la dépense dans n8n et utilise une clé dédiée assortie d’un plafond de crédits.

## Comment envoyer le brouillon à la boutique ?

Réunis le texte et les visuels sur `sku` et `source_version`. Enregistre aussi les identifiants du lot de vues, du rendu et des médias dans la boutique. Si une requête payante ne répond pas, vérifie que le service n’a pas déjà créé la tâche avant de la relancer.

Le [guide des médias Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) détaille l’importation, le traitement du fichier et son rattachement au produit. Télécharge le GLB privé avec la clé Easy Render, puis utilise les identifiants de la boutique pour l’importer. Vérifie le traitement du média avant de contrôler la fiche dans le thème.

| Situation                                         | Action                                                                  |
| ------------------------------------------------- | ----------------------------------------------------------------------- |
| Le texte et le modèle se réfèrent à deux versions | Mets le brouillon en attente et corrige l’association                   |
| Shopify traite encore le fichier                  | Vérifie son état avec l’identifiant du média                            |
| La variante, le texte et les médias sont corrects | Soumets le brouillon à la personne chargée d’autoriser la mise en ligne |

Le [guide des modèles 3D pour le e-commerce](/fr/guides/modeles-3d-e-commerce) détaille les points à vérifier dans la boutique. Sur ton premier article, mesure le temps de révision, le nombre de corrections et les crédits consommés avant de traiter plusieurs références automatiquement.

## FAQ

### Peut-on créer toute une fiche produit à partir d’une photo ?

n8n peut relier la génération du texte et des visuels à la création d’un brouillon dans ta boutique. Ajoute les données vérifiées du catalogue à la photo. Le matériau, les dimensions et les certifications doivent venir du fournisseur ou d’une autre source fiable, puis être vérifiés avant la mise en ligne.

### Les vues et le modèle 3D sont-ils gratuits ?

L’aperçu à partir d’une photo est gratuit. Les tarifs en crédits à jour figurent sur la [page des tarifs d’Easy Render](/fr/tarifs). La création d’un lot de vues consomme des crédits et la génération du modèle 3D donne lieu à une autre dépense. Vérifie le coût avant chacune de ces deux étapes et prévois les éventuels frais du service de rédaction et de l’hébergement n8n.

### Faut-il un nœud Easy Render spécifique dans n8n ?

Le nœud HTTP Request intégré suffit pour ce workflow. Configure les identifiants Easy Render une fois, puis réutilise-les pour créer la tâche, vérifier son état et télécharger le fichier. Conserve les identifiants des tâches pour pouvoir reprendre les vérifications si le workflow atteint son délai maximum.

### Le workflow met-il automatiquement les produits en ligne ?

Ce workflow prépare un brouillon que tu peux contrôler dans le thème de la boutique. Pour publier automatiquement, ajoute une étape distincte qui s’exécute uniquement après validation. Vérifie au préalable la variante, l’ordre des images et l’ouverture du modèle dans la visionneuse de la fiche.
