---

group: "n8n-batch-3d-catalog"
topic: automation
title: "Automatiser un catalogue 3D dans n8n sans doublons"
description: "Transforme les lignes de ton catalogue en modèles 3D validés avec n8n : versions par SKU, reprise des tâches, plafond de crédits, rien de payé deux fois."
date: 2026-12-09
updated: 2026-12-09
author: Jorge Rodríguez
authorType: person
keyword: "automatiser catalogue produit n8n 3D"
cta: "Valide une photo de ton catalogue avec l’aperçu gratuit avant d’autoriser les produits à construire en 3D."
---

Pour automatiser un catalogue 3D dans n8n, donne à chaque ligne un état enregistré au lieu de générer dès que la cellule du modèle est vide. Stocke le SKU, la version de la photo, une clé d’idempotence, l’identifiant du rendu et la décision de validation. Réserve une ligne à la fois, reprends les tâches et plafonne les crédits par lot.

![Illustration de trois boîtes de rangement empilées, la moitié gauche de chacune en vert sauge et la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/n8n-batch-3d-catalog/hero.webp "Illustration, pas un résultat Easy Render : trois boîtes empilées, dessinées moitié en couleur et moitié en argile avec un maillage filaire, comme des lignes qui attendent dans une file.")

## Quelle voie pour ton catalogue : une boucle n8n ou l’API catalogue ?

Les deux voies transforment des produits de boutique en fichiers GLB. Elles diffèrent par l’endroit où se fait la validation et par qui tient la file d’attente. Choisis la voie d’abord, car elle décide des champs à stocker et des droits de la clé d’API à créer.

| Voie                                | Choisis-la quand                                                       | Ce que tu conserves                               |
| ----------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------- |
| Boucle n8n, une validation chacun   | Quelqu’un vérifie chaque aperçu avant la construction payante          | Version de la photo, ID du rendu, plafond validé  |
| API catalogue, une seule validation | Le propriétaire valide d’emblée une liste de produits et un total      | Liste des articles, ID de boutique, plafond total |
| Livraison seule                     | Les modèles existent et doivent seulement rejoindre les fiches produit | ID du rendu, ID produit, ID du média en boutique  |

La boucle n8n est le départ le plus sûr pour un nouveau fournisseur ou une nouvelle famille de produits, quand tu veux voir chaque aperçu. L’API catalogue convient à une gamme que tu connais déjà, comme des tables en chêne déclinées dans de nouvelles finitions.

Pour un seul produit, commence par [le workflow image vers 3D pas à pas dans n8n](/fr/guides/image-vers-3d-n8n) et reviens ici quand il tourne sans accroc.

## Que doit contenir chaque ligne du catalogue ?

Sépare l’identité du produit de l’état de l’automatisation. Une nouvelle photo du même vase en céramique est une nouvelle version de la source, pas un nouveau produit, et elle demande sa propre validation. Ces champs vivent dans ta propre table, pas dans la requête envoyée à l’API.

| Champ             | Ce qu’il contient                       | Règle                                               |
| ----------------- | --------------------------------------- | --------------------------------------------------- |
| `sku`             | Le produit                              | Jamais réutilisé pour un autre produit              |
| `source_version`  | La photo exacte à modéliser             | Change quand le fichier photo change                |
| `image_url`       | JPEG, PNG ou WebP public en HTTPS       | 4 Mio au plus, jamais un lien privé                 |
| `idempotency_key` | Identité de création pour cette version | Construite une fois, par exemple `VASE-01-photo-v3` |
| `render_id`       | La tâche créée par le service           | Enregistré avant toute autre chose                  |
| `state`           | L’état de ta file                       | claimed, previewing, in_review, building...         |
| `approved_by`     | Qui a validé cette version de la photo  | Vide tant qu’une personne n’a pas décidé            |
| `media_id`        | L’ID de fichier renvoyé par la boutique | Enregistré avant que la ligne compte comme livrée   |

Garde le statut du service dans une colonne distincte de ton `state`. Un rendu peut être `preview_ready` côté service pendant que ta ligne indique `rejected`, et les deux sont vrais.

Si tu vends aussi à des boutiques, les mêmes SKU servent dans [le tableur de ta line sheet](/fr/guides/line-sheet), avec les dimensions, les prix de gros et un lien 3D par pièce.

## Comment empêcher deux exécutions de prendre le même produit ?

Une cellule de tableur n’est pas un verrou. Deux exécutions planifiées peuvent lire « vide » toutes les deux et lancer chacune un travail. Stocke la file dans une [Data table](https://docs.n8n.io/data/data-tables/) n8n ou dans ta propre base, où une mise à jour peut vérifier l’ancien état dans la même opération.

1. **Lance une exécution à la fois.** Déclenche le workflow avec un Schedule et, sur un n8n auto-hébergé, limite les exécutions de production avec le [contrôle de concurrence](https://docs.n8n.io/hosting/scaling/concurrency-control/) (`N8N_CONCURRENCY_PRODUCTION_LIMIT=1`). Les tests manuels ne sont pas couverts par cette limite : ne clique pas sur Execute pendant que la planification est active.
2. **Réserve avant d’appeler.** Passe la ligne de `new` à `claimed` avec l’ID de l’exécution, puis relis-la. Si la lecture montre un autre ID d’exécution, ignore la ligne.
3. **Traite une ligne par passage.** Place [Loop Over Items](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/) devant les appels d’API avec une taille de lot de 1. Ne l’augmente qu’après une semaine d’exécutions sans doublon ni ligne bloquée.

Le nœud Data Table propose les opérations **If Row Exists**, **Update** et **Upsert**, qui couvrent la réservation. Par défaut, n8n limite l’ensemble des data tables d’une instance à 200 Mio, bien plus que ce dont une file de catalogue en champs texte a besoin.

![Parcours d’une ligne du catalogue : réservation, reprise d’un rendu enregistré ou création d’un aperçu, validation, construction, livraison, avec les champs enregistrés sur la ligne](diagram:catalog-row-states "Schéma, pas une capture d’écran : le parcours d’une ligne et les champs enregistrés après chaque étape, pour qu’un plantage ne relance jamais la ligne depuis le début.")

## Pas à pas : comment une ligne avance-t-elle dans la file ?

Utilise le nœud HTTP Request avec un identifiant d’en-tête qui envoie `Authorization: Bearer` et ta clé d’API. Chaque étape écrit sur la ligne avant que la suivante ne démarre.

1. **Reprends d’abord.** Si `render_id` est renseigné, appelle `GET /api/renders/{id}` et continue à partir de son `status`. Un `media_id` vide n’est jamais une raison de créer un nouveau rendu.
2. **Crée l’aperçu.** Sans `render_id`, appelle `POST /api/renders` avec le JSON `{image_url, name}` et l’en-tête `Idempotency-Key` égal à la clé enregistrée. Écris tout de suite l’`id` renvoyé sur la ligne.
3. **Attends et lis.** Un nœud Wait de 10 secondes, puis `GET /api/renders/{id}`, dans une boucle au nombre d’essais fixe. Arrête-toi sur `preview_ready`, `ready` ou `failed`.
4. **Mets en attente de validation.** Passe `state` à `in_review` et termine l’exécution. Une étape de validation séparée, comme un formulaire ou une colonne de tableur remplie par une personne, écrit la décision.
5. **Ne construis que ce qui est validé.** Appelle `POST /api/renders/{id}/render` avec `{"maxCredits": N}`, où N est le plafond validé par la personne. Interroge le même ID jusqu’à `ready` avec `hasModel: true`.
6. **Télécharge le GLB.** `GET /api/renders/{id}/model` avec le même identifiant et le format de réponse réglé sur File. Le lien est privé et ne fonctionne qu’avec ta clé. Un GLB est la forme binaire en un seul fichier du [format glTF du Khronos Group](https://www.khronos.org/gltf/) : un fichier porte le maillage et les textures.

Si l’appel de création expire, relance-le avec la même clé et la même image. L’API renvoie le rendu déjà créé pour cette clé, ou une erreur HTTP 409 `idempotency_conflict` si l’entrée a changé. Ne crée jamais une nouvelle clé parce qu’une réponse s’est perdue.

## Que valide la personne qui relit ?

Elle valide une version de la photo, pas le SKU pour toujours. Elle regarde la photo source à côté de l’aperçu et de la planche des vues prédites, puis vérifie la forme, les proportions et les faces cachées avant de dépenser le moindre crédit.

Une vraie planche de vues, et ce qu’il faut compter dans chaque case, se trouve dans [modélisation 3D à partir d’une photo](/fr/guides/creer-un-modele-3d-a-partir-de-photos).

Enregistre la décision avec la `source_version` à laquelle elle se rapporte. Si la photo change après la validation, celle-ci ne s’applique plus et la ligne repasse à `new`. Cette seule règle évite la plupart des mauvaises constructions dans un traitement de catalogue.

## Comment garder le lot dans son budget ?

Lis le devis à jour avant chaque étape payante. `GET /api/credits` renvoie ton solde et les coûts actuels. Chaque rendu renvoie `renderCredits` et les `credits` déjà enregistrés sur lui, et la différence correspond à ce que sa construction coûte encore.

Une construction standard coûte aujourd’hui {{renderCredits}} crédits, et la [page des tarifs d’Easy Render](/fr/tarifs) liste les formules et les qualités de construction supérieures. Valide un total pour le lot, puis réserve sur ce total dans ta table. [Le prix d’un modèle 3D de produit](/fr/guides/prix-modelisation-3d-produit) compare ce coût à celui d’un modeleur.

Une ligne en cours de construction et une ligne dont l’appel de construction a expiré sans réponse comptent toutes deux comme dépensées tant que tu n’as pas lu leur état final. Sinon, deux passages peuvent voir chacun le même reste disponible.

| Poste de crédits | Compté à partir de                         | Libéré quand                                 |
| ---------------- | ------------------------------------------ | -------------------------------------------- |
| Total validé     | Le propriétaire valide le lot              | Le propriétaire modifie le lot par écrit     |
| Réservé          | Une ligne réserve une construction payante | Ce rendu se lit comme `ready` ou `failed`    |
| Dépensé          | Le rendu affiche les crédits débités       | Jamais, un remboursement est sa propre ligne |
| Inconnu          | Un appel de construction n’a pas répondu   | Une lecture de cet ID de rendu tranche       |

Donne à l’automatisation sa propre clé d’API avec une limite de crédits. Cette limite est un plafond à vie sur ce que la clé peut dépenser : les remboursements reviennent au portefeuille, pas à la clé, donc une clé peut s’arrêter alors que le solde est positif.

Les aperçus ont aussi un quota quotidien, qui augmente avec le solde que détient un compte payant. Au-delà, l’API répond 429 `preview_limit` jusqu’à ce que les aperçus précédents sortent des dernières 24 heures.

Pour une erreur HTTP 429, attends le nombre de secondes indiqué par `Retry-After`.

Le [guide n8n sur les limites de débit](https://docs.n8n.io/integrations/builtin/handle-rate-limits/) précise que le nœud HTTP Request ne respecte pas cet en-tête de lui-même, et que Retry On Fail permet au plus cinq essais, espacés de 5 secondes au maximum. Utilise plutôt Loop Over Items avec un nœud Wait, et ne laisse jamais une relance répéter un appel payant.

## Quand l’API catalogue est-elle le meilleur outil de traitement par lot ?

Quand le propriétaire peut valider la liste et le total en une fois, l’API catalogue garde la file sur le serveur. Appelle `GET /api/catalog/quote?items=N` pour le décompte exact, montre le devis, puis envoie une seule fois à `POST /api/catalog`. La clé a besoin des droits `write`, `spend` et `share`.

| Champ        | Valeur                                                              |
| ------------ | ------------------------------------------------------------------- |
| `platform`   | `shopify`, `woocommerce`, `prestashop` ou `other`                   |
| `store`      | Un ID stable pour la boutique de destination                        |
| `maxCredits` | Le total validé par le propriétaire pour cet envoi                  |
| `items`      | Jusqu’à 100 par requête : `externalId`, `title`, `imageUrl`, `note` |

Le serveur se charge de la déduplication. Un produit dont l’`externalId` est déjà en file, en construction ou prêt dans cette boutique est ignoré, et seuls les articles nouveaux, en échec ou en `needs_info` repartent en file. Si le devis à jour dépasse `maxCredits`, l’appel échoue avec 409 `quote_changed` et rien n’est mis en file.

Interroge `GET /api/catalog?platform=...&store=...` depuis un déclencheur Schedule. Chaque lecture fait avancer la file, réserve les produits avant de les lancer et met de côté les crédits des brouillons qui attendent encore leur construction.

Arrête-toi et agis sur `needs_credits` et `needs_info`, et garde `platform` et `store` identiques à chaque appel. Les modèles du catalogue reçoivent des liens de partage pour la boutique : choisis la boucle n8n quand les aperçus doivent rester privés.

## Comment les fichiers arrivent-ils en boutique ?

Générer le modèle et l’associer à une fiche produit sont deux étapes, et la seconde peut échouer seule. Sur Shopify, [le guide des médias](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) importe un modèle 3D avec `stagedUploadsCreate` et `fileCreate`, puis attend que `fileStatus` soit `READY` avant de l’associer avec `productSet`.

Méfie-toi de ce dernier appel. `productSet` écrit la liste complète des fichiers du produit : n’envoyer que le nouveau modèle peut faire disparaître les autres médias. Lis d’abord les fichiers existants, ou associe avec `fileUpdate` et `referencesToAdd`, et enregistre l’ID de fichier renvoyé comme `media_id`.

Si l’import échoue, relance l’import avec le GLB que tu as déjà. Le rendu est terminé et payé. [Ajouter des modèles 3D à Shopify](/fr/guides/modeles-3d-shopify) couvre le côté thème, et [le visualiseur 3D pour WooCommerce](/fr/guides/visualiseur-3d-woocommerce) la voie par extension.

## Qu’est-ce qui casse un traitement de catalogue, et comment le corriger ?

| Symptôme                                           | Cause                                                 | Correction                                                          |
| -------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------- |
| Le même SKU est construit deux fois                | Planifications qui se chevauchent, pas de réservation | Limite de concurrence à 1 et réservation avant chaque appel         |
| Un aperçu est remplacé par un nouveau              | Cellule de modèle vide prise pour « pas commencé »    | Vérifier `render_id` et `state` avant de créer                      |
| Le modèle arrive sur le mauvais produit            | Lignes associées par position                         | Associer uniquement par `sku` et ID produit de la boutique          |
| La dépense dépasse le total validé                 | Constructions expirées oubliées dans la réserve       | Compter les constructions inconnues comme dépensées jusqu’à lecture |
| Chaque passage relance la même erreur              | `needs_credits` ou 422 traité comme temporaire        | Arrêter la ligne, corriger les crédits ou la photo                  |
| Modèle prêt, fiche produit vide                    | Étape d’import ou d’association en échec              | Relancer la livraison avec le GLB enregistré, pas un nouveau rendu  |
| Une nouvelle photo reprend une ancienne validation | Validation enregistrée par SKU                        | Enregistrer la validation par `source_version`                      |
| L’appel de création renvoie 409                    | Même clé, image ou entrée différente                  | Rétablir l’entrée d’origine, ou démarrer une nouvelle version       |

## Comment savoir si le traitement a marché ?

Avant le premier vrai lot, teste trois lignes : un produit valide, un produit avec une image de plus de 4 Mio et un produit dont le `render_id` est déjà enregistré. La ligne invalide doit s’arrêter sur son erreur, la ligne enregistrée doit reprendre sans nouveau rendu, et la ligne valide doit atteindre `in_review`.

Mesure ensuite quatre chiffres par lot depuis ta propre table : modèles validés livrés par couple SKU et version, rendus en double (l’objectif est zéro), lignes qui ont demandé une correction manuelle, et crédits dépensés par modèle accepté. Chacun vient de données que tu stockes déjà, sans estimation.

Pour le texte et les images autour du modèle, [créer une fiche produit avec n8n](/fr/guides/fiche-produit-n8n) réunit les deux branches par SKU. Si tu préfères qu’un assistant choisisse l’étape suivante, [l’agent IA de n8n avec un client MCP](/fr/guides/client-mcp-n8n) montre où placer la validation.

La page de l’API image vers 3D d’Easy Render, pour l’instant en anglais, liste tous les points d’accès utilisés ici. [Comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) explique ce dont chaque photo produit a besoin avant d’entrer dans la file.

## FAQ

### Une cellule de modèle vide suffit-elle pour choisir le travail suivant ?

Non. Le produit peut encore être en aperçu, en attente de validation ou en attente de livraison après la construction. Enregistre l’ID du rendu et ton propre état avant toute chose, et n’envoie une ligne vers la création que si elle n’a ni ID de rendu ni tentative en suspens pour sa version de photo actuelle.

### Puis-je traiter tout le catalogue en parallèle ?

Commence avec une exécution et une ligne par passage. Les exécutions parallèles demandent une réservation atomique de chaque ligne et une réserve de crédits partagée qui inclut les constructions dont le résultat est encore inconnu. Sans ces deux protections, ajouter des workers peut construire un produit deux fois ou dépasser le total validé.

### L’API catalogue rend-elle mes modèles publics ?

L’envoi au catalogue demande le droit de partage, car il crée des liens de modèle destinés aux fiches de la boutique. Valide-le avec la liste des articles et le total. Quand les aperçus doivent rester privés et que chaque produit a besoin de sa propre validation, utilise la boucle n8n, où les rendus par API sont privés par défaut.

### Faut-il relancer une génération quand l’import en boutique échoue ?

Non. La construction est terminée et débitée : garde son ID de rendu et relance le téléchargement ou l’import. Enregistre l’ID de média et le statut de traitement renvoyés par la boutique, pour distinguer un transfert raté d’une association en attente sans payer un second modèle de la même photo.
