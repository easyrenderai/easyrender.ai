---

group: "n8n-product-pages-images-3d"
topic: automation
title: "Créer une fiche produit avec n8n : texte, images et 3D"
description: "Crée un brouillon de fiche produit dans n8n avec un texte vérifié, des visuels et un modèle 3D. Garde la main sur les dépenses et la publication."
date: 2026-11-18
updated: 2026-12-02
author: Jorge Rodríguez
authorType: person
keyword: "fiche produit n8n"
cta: "Importe une photo de ton produit et vérifie l’aperçu gratuit avant de créer le modèle 3D."
---

Pour créer des fiches produit avec n8n, relie un enregistrement produit vérifié à deux workflows séparés, l’un pour le texte et l’autre pour les visuels, puis réunis les résultats par référence. Génère les images, vérifie-les, crée le modèle 3D validé et enregistre un brouillon dans ta boutique. Garde la validation des dépenses et la mise en ligne comme étapes explicites, avec une trace de ce qui a été accepté.

![Illustration d’une lampe de table à l’abat-jour pêche et au pied en terre cuite, la moitié gauche en couleur et la moitié droite en argile grise mate sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/n8n-product-pages-images-3d/hero.webp "Illustration, pas un résultat Easy Render : une lampe de table dessinée moitié en couleur, moitié en argile avec un maillage filaire.")

> **Une fiche terminée demande plus qu’une description.** Garde ensemble les données produit, les fichiers image, le modèle 3D et l’état de publication. Une génération réussie n’est qu’une étape vers une fiche validée.

![Deux branches produisent le texte et les visuels, puis se rejoignent par référence et version des données](/blog/figures/n8n-product-pages-images-3d/workflow-fr.webp "Schéma d’architecture original, ni capture d’écran ni exécution terminée.")

## Que doit livrer ce workflow ?

Pour une lampe de bureau en céramique, le résultat est un dossier à valider : un texte exact, une sélection de vues, un fichier GLB et l’identifiant d’un brouillon dans la boutique. Le GLB est un conteneur binaire pour un modèle 3D, décrit dans la [documentation glTF de Khronos](https://www.khronos.org/gltf/). Une vidéo qui tourne est un autre livrable.

| Livrable              | Source de référence                       | Contrôle d’acceptation                                       |
| --------------------- | ----------------------------------------- | ------------------------------------------------------------ |
| Titre et description  | Données fournisseur et règles éditoriales | Aucun matériau, dimension ou certification inventé           |
| Images produit        | Lot de vues accepté                       | Même produit, même finition et même variante partout         |
| Fichier 3D interactif | Génération validée                        | Le fichier s’ouvre, tourne et correspond à la pièce acceptée |
| Brouillon de fiche    | Correspondance référence-produit          | Bon produit et bonne variante, toujours non publié           |
| Journal du traitement | Identifiants et validations enregistrés   | Une autre exécution peut reprendre le travail                |

Le [modèle de workflow n8n « image vers Shopify »](https://n8n.io/workflows/11695-generate-product-descriptions-from-images-and-publish-to-shopify-using-ai/) montre la partie texte. Ajouter la 3D demande son propre état de tâche, sa propre vérification et sa propre livraison de fichiers. Sers-toi de ce modèle comme point de départ pour relier la branche texte à ta boutique.

## À quoi doit ressembler le dossier de la fiche ?

Commence avec un objet connu pour vérifier le type de fichier que chaque étape doit livrer. Ce vase de la galerie Easy Render a les trois : l’image d’origine, une planche de vues générée et le modèle exporté. Utilise ces fichiers comme référence en configurant le workflow.

![Planche de vues générée et une vue du même modèle de vase](/blog/figures/n8n-product-pages-images-3d/angles-and-model.jpg "Fichiers d’exemple Easy Render existants. À gauche les vues générées, à droite une image fixe du modèle.")

| Champ à vérifier       | Exemple                                                        |
| ---------------------- | -------------------------------------------------------------- |
| Identifiant d’exemple  | `VASE-DEMO-01`                                                 |
| Image de référence     | [Ouvrir la photo d’origine](/showcase/vase.jpg)                |
| Vues à vérifier        | [Ouvrir la planche de vues générée](/showcase/vase-angles.jpg) |
| Modèle pour la galerie | [Ouvrir le GLB d’exemple](/showcase/vase.glb)                  |
| État de la fiche       | Brouillon d’exemple                                            |

**Vérifie que les trois fichiers sont rattachés à la même référence.** Ouvre le modèle à part et garde la photo d’origine sous la main pour contrôler la forme et la finition. Cet exemple s’appuie sur des fichiers existants pour montrer ce que la personne qui valide doit recevoir.

## Qu’a validé une exécution locale de n8n ?

Dans n8n 2.48.5, nous avons volontairement mélangé l’ordre des médias pour trois références d’exemple. Le workflow a réuni les enregistrements par référence et version des données, téléchargé les deux GLB publics validés et contrôlé leur en-tête binaire et leur taille déclarée. Il a mis la troisième référence en attente, car son modèle venait d’une version des données plus ancienne.

| Référence       | Version des données       | Résultat                                |
| --------------- | ------------------------- | --------------------------------------- |
| `VASE-DEMO-01`  | `v2`                      | Brouillon avec un GLB de 400 792 octets |
| `TABLE-DEMO-01` | `v3`                      | Brouillon avec un GLB de 326 872 octets |
| `CHAIR-DEMO-01` | Données `v3`, modèle `v2` | En attente de vérification              |

Cette exécution vérifie l’assemblage des branches et le contrôle des fichiers avant toute dépense de crédits. [Importe le workflow d’exemple](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-workflow.json) dans ton instance et compare ton exécution au [résultat enregistré](/blog/figures/n8n-product-pages-images-3d/n8n-local-draft-result.json).

## Quelles informations doivent venir de ton catalogue ?

Crée un enregistrement d’entrée avec `sku`, `source_version`, `name`, `material`, `dimensions`, `image_url` et `locale`. Laisse vides les données inconnues et ajoute des champs de validation séparés pour les images, la dépense 3D et la mise en ligne. Un seul champ `approved` devient trop flou dès que plusieurs actions peuvent s’exécuter.

| Champ                | Exemple de valeur                      | Pourquoi c’est utile                                       |
| -------------------- | -------------------------------------- | ---------------------------------------------------------- |
| `sku`                | `LAMP-CERAMIC-01`                      | Relie le texte, les images et le modèle                    |
| `source_version`     | `photo-v2`                             | Distingue une nouvelle photo d’une nouvelle tentative      |
| `material`           | Céramique confirmée par le fournisseur | Évite qu’une supposition visuelle devienne une affirmation |
| `dimensions`         | Fiche fournisseur vérifiée             | Garde les mesures indépendantes d’un modèle généré         |
| `publication_status` | `draft`                                | Sépare la création des fichiers de la mise en ligne        |

Pour la branche texte, demande au modèle de langage de ton choix de renvoyer le titre, la description, les points clés, le texte alternatif et `missing_facts`. Précise-lui de n’utiliser que les champs fournis pour les caractéristiques. Envoie toute donnée obligatoire manquante en vérification au lieu de laisser le modèle la compléter.

### Que doivent contenir le prompt et la réponse texte ?

Transmets l’enregistrement validé au nœud de génération de texte choisi, avec l’instruction ci-dessous. Garde son identifiant d’API séparé de celui du service visuel. Si la réponse est illisible ou ne correspond pas aux champs demandés, envoie-la vers une étape d’édition avant qu’elle n’atteigne la boutique.

> Rédige un brouillon de fiche produit dans la langue demandée, en utilisant uniquement les données fournies. Renvoie title, description, bullets, alt_text et missing_facts. Ne déduis pas le matériau, les dimensions, la compatibilité ou les certifications à partir de la photo. Laisse les caractéristiques manquantes hors du texte et liste-les dans missing_facts. Ne publie rien.

| Champ de sortie | Type                    | Exemple avec la lampe                                       |
| --------------- | ----------------------- | ----------------------------------------------------------- |
| `title`         | Texte                   | Lampe de bureau en céramique                                |
| `description`   | Texte                   | Lampe en céramique pour un bureau ou une table d’appoint.   |
| `bullets`       | Liste de textes         | Corps en céramique, seulement si le fournisseur le confirme |
| `alt_text`      | Texte                   | Vue de face de la lampe de bureau en céramique              |
| `missing_facts` | Liste de noms de champs | `dimensions`, `bulb_compatibility` s’ils manquent           |

Traite cela comme un schéma à valider, pas comme la promesse que le modèle s’y tiendra toujours. Avec cet exemple, la compatibilité des ampoules, inconnue, reste hors du brouillon. Exige les cinq champs, des tableaux pour les deux listes et une référence d’origine inchangée avant de fusionner la branche texte avec les visuels.

## Comment générer des images et de la 3D à partir du même produit ?

Utilise le nœud intégré [HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) de n8n pour les appels d’API. Enregistre la clé dans un identifiant de connexion avec l’en-tête `Authorization` et la valeur `Bearer YOUR_API_KEY`. Le texte d’exemple se remplace dans l’identifiant de connexion, jamais dans un export de workflow partagé ni dans un enregistrement produit.

1. Lis `GET https://easyrender.ai/api/credits`. Affiche le coût actuel du lot de vues, le solde du compte et le produit demandé avant la validation. La création du lot de vues est payante et distincte de l’aperçu gratuit.
2. Après validation, appelle `POST /api/product-views` avec un JSON contenant `image_url`, `name` et, si besoin, `prompt`. Enregistre tout de suite l’`id` renvoyé sous le nom `view_set_id`.
3. Interroge `GET /api/product-views/{id}` avec cet identifiant enregistré. Pour commencer, une attente de 15 secondes et un délai maximal fixe conviennent. Respecte les réponses de limite de requêtes. Arrête-toi sur `failed` et vérifie chaque vue avant d’accepter le lot.
4. Télécharge les images acceptées via `GET /api/product-views/{id}/views/{view}`, avec chaque identifiant de vue renvoyé. Utilise le même identifiant d’API et enregistre les réponses comme fichiers.
5. Appelle `POST /api/product-views/{id}/render` seulement quand le lot est prêt et accepté. Enregistre son `renderId`. Cet appel crée ou réutilise un brouillon. Il ne lance pas la génération 3D payante.
6. Lis ce rendu et fais valider le montant restant, calculé avec `max(0, renderCredits - credits)`. Envoie `POST /api/renders/{id}/render` avec l’entier validé dans `maxCredits`.
7. Interroge jusqu’à ce que `status` vaille `ready` et `hasModel` vaille `true`, puis télécharge `GET /api/renders/{id}/model?download=1` comme fichier.

Ces chemins et champs figurent dans le [schéma de l’API publiée](https://easyrender.ai/api/openapi.json). La requête REST actuelle du lot de vues n’expose pas le champ `maxCredits` de la génération 3D. Fais respecter la validation dans le workflow et utilise une clé dédiée avec un plafond de crédits.

Pour un premier test sans lot de vues payant, commence par l’aperçu gratuit de l’API image vers 3D d’Easy Render (page en anglais et en espagnol). Le workflow appelle `POST /api/renders`, s’arrête pour la vérification et garde la génération suivante à part. Choisis cette voie quand tu veux seulement évaluer un produit avant de planifier tout le dossier de la fiche.

Le guide [image vers 3D dans n8n](/fr/guides/image-vers-3d-n8n) construit cette voie nœud par nœud, avec des interrogations bornées et des nouvelles tentatives sûres. Si une personne doit plutôt décrire la tâche dans un chat, le serveur MCP d’Easy Render propose le même aperçu et la même génération comme outils pour agents.

## Comment garder les branches texte et visuels alignées ?

Fais passer la même `sku` et la même `source_version` dans les deux branches. Enregistre à côté `view_set_id`, `render_id` et la version du texte. Fusionne par ces identifiants, pas par la position dans une liste : une requête d’images lente ne doit pas accrocher le modèle d’une lampe à la description du produit suivant.

| État du texte                  | État des visuels       | Action suivante                                    |
| ------------------------------ | ---------------------- | -------------------------------------------------- |
| Prêt                           | En cours de traitement | Enregistrer le texte et attendre la tâche en cours |
| Données fournisseur manquantes | Prêt                   | Demander les données et garder les fichiers        |
| Validé                         | Validé                 | Assembler un brouillon dans la boutique            |
| Validé                         | Refusé                 | Garder le texte et ne reprendre que les visuels    |
| Version précédente des données | Version actuelle       | Vérifier l’écart avant de réunir les deux          |

Ne présente pas les vues générées comme des photos supplémentaires de la lampe réelle. Garde la photographie d’origine à disposition de la personne qui valide et écris une légende adaptée à chaque fichier. Pour préparer la photo de départ, suis le guide [créer un modèle 3D à partir de photos](/fr/guides/creer-un-modele-3d-a-partir-de-photos).

## Comment les fichiers arrivent-ils dans Shopify ou un autre CMS ?

Télécharge le modèle privé depuis n8n avec authentification, puis importe le fichier par le circuit média pris en charge par la plateforme. Garde l’identifiant Easy Render sur la requête de téléchargement et utilise celui de la boutique pour l’import.

Le [guide des médias Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) sépare l’import, le traitement et le rattachement au produit. Suis cet ordre pour la version d’API de ta boutique. Enregistre les identifiants de fichier et de produit renvoyés et vérifie que le traitement est terminé avant de marquer le dossier comme livré.

Commence par un produit en brouillon ou une modification non publiée. Vérifie les images, le chargement du modèle et la variante dans le thème réel. Le [guide des modèles 3D pour le e-commerce](/fr/guides/modeles-3d-e-commerce) explique comment vérifier que le fichier traité fonctionne sur la boutique.

## Qu’est-ce qui casse le plus souvent dans cette automatisation ?

| Symptôme                                    | Cause probable                                        | Correction                                                                  |
| ------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------- |
| Le texte invente un matériau                | L’analyse de l’image traitée comme donnée fournisseur | Limiter les caractéristiques aux champs vérifiés                            |
| Le lot de vues démarre deux fois            | POST payant relancé après une réponse perdue          | Enregistrer le résultat comme incertain et vérifier avant de renvoyer       |
| Mauvais modèle sur un produit               | Branches réunies par position dans la liste           | Réunir par référence et version des données                                 |
| Shopify ne peut pas récupérer le modèle     | Point d’accès privé fourni comme média public         | Télécharger avec authentification, puis importer le fichier                 |
| La génération ne démarre jamais             | Brouillon de vues pris pour une génération terminée   | Valider et appeler l’opération de génération séparée                        |
| L’interrogation s’arrête, la tâche continue | Délai du workflow pris pour un échec de la tâche      | Enregistrer l’identifiant et reprendre la vérification plus tard            |
| Une ancienne image survit à une relance     | Aucun suivi de version des médias                     | Enregistrer l’identifiant du média de destination et la version des données |

## Comment savoir si le workflow mérite d’être étendu ?

Fais passer une lampe par toutes les branches et compare le brouillon final à son enregistrement d’entrée. Note le temps de vérification, le nombre de corrections manuelles et les crédits nets consommés. Traite ensuite un petit lot de produits différents avant de laisser une planification alimenter le workflow sans surveillance.

Notre implémentation sépare l’identifiant du lot de vues, celui du rendu et la disponibilité du modèle final. Utilise-les comme trois points de contrôle et compte comme résultat les dossiers produit vérifiés et livrés.

Pour une méthode de production plus large, consulte le guide [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d). Pour les grands catalogues, enregistre les identifiants de tâche et les montants validés par référence, pour qu’une relance reprenne un produit précis sans répéter la dépense.

## FAQ

### n8n peut-il créer une fiche produit complète à partir d’une photo ?

Il peut coordonner le travail, mais la photo ne suffit pas à vérifier les caractéristiques du produit. Fournis des données de catalogue fiables, choisis tes services de texte et de visuels, vérifie leurs résultats et crée un brouillon dans la boutique. Garde les dimensions, les matériaux et la validation de mise en ligne à l’écart de ce qu’un modèle d’image déduit de l’objet.

### Les images et le modèle 3D sont-ils gratuits ?

L’aperçu gratuit et le lot de vues payant sont deux voies différentes. Un lot de vues produit consomme des crédits, et la génération 3D qui suit a son propre montant restant ; les tarifs à jour sont sur la [page des tarifs d’Easy Render](/fr/tarifs). Lis le devis du compte avant de valider chaque opération et compte aussi les coûts du modèle de langage et de l’hébergement n8n.

### Faut-il un nœud Easy Render natif dans n8n ?

Non, tu n’as pas besoin d’un nœud Easy Render natif dans n8n. Le nœud HTTP Request s’appuie sur les fonctions intégrées et sur le contrat REST publié. Commence avec le nœud intégré, puis évalue un nœud Easy Render dédié selon tes opérations exactes et sa disponibilité dans ton installation.

### Le workflow publie-t-il les produits automatiquement ?

Seulement si tu ajoutes et autorises cette étape. Cette recette s’arrête sur un brouillon vérifié dans la boutique et des identifiants de médias enregistrés. Garder la publication à part te permet de vérifier ensemble la variante, le texte et les fichiers avant de modifier une fiche en ligne, et de relancer la livraison sans régénérer les visuels.
