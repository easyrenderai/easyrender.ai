---

group: "n8n-image-to-3d-workflow"
topic: automation
title: "Image vers 3D dans n8n : un workflow avec l’API"
description: "Relie n8n à une API image vers 3D : crée un aperçu, garde l’ID de la tâche, valide la génération et télécharge le GLB avec des relances sans doublon."
date: 2026-11-26
updated: 2026-11-30
author: Jorge Rodríguez
authorType: person
keyword: "workflow n8n image vers 3D"
cta: "Teste une photo produit avec l’aperçu gratuit, puis branche le résultat validé sur ton workflow n8n."
---

Pour intégrer la génération d’image vers 3D dans n8n, crée un aperçu avec un nœud HTTP Request, enregistre l’ID de la tâche et interroge toujours cette même tâche. Après vérification, autorise la génération payante et télécharge le GLB terminé. Sépare création, attente, validation et livraison, pour qu’un délai dépassé ne relance rien ni ne dépense deux fois.

![Illustration d’un pot hexagonal à couvercle bombé, un côté en terre cuite et le reste en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/n8n-image-to-3d-workflow/hero.webp "Illustration, pas un résultat Easy Render : un pot hexagonal dessiné en partie en terre cuite, en partie en argile avec un maillage filaire.")

> **Enregistre l’ID avant d’automatiser quoi que ce soit.** Si tu sais quelle tâche correspond à la photo, tu peux la reprendre. Si la seule trace est une cellule de sortie vide, une relance peut créer un travail inutile.

![Schéma conceptuel du workflow n8n : créer l’aperçu, lire l’état, attendre puis relire, vérifier le résultat, valider puis générer](/blog/figures/n8n-image-to-3d-workflow/polling-diagram-fr.webp "Schéma d’architecture original, pas une capture d’écran ni une exécution réelle.")

## Quelle méthode de connexion choisir ?

Utilise REST quand la séquence est fixe. Utilise un agent quand il faut interpréter une demande ou choisir entre plusieurs outils. Un nœud communautaire peut raccourcir l’installation, mais il ne doit pas décider si tu peux construire le workflow complet.

| Méthode                     | Cas idéal                                             | À vérifier avant de choisir                                       |
| --------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------- |
| Nœud HTTP Request intégré   | Séquence explicite, entrées et sorties visibles       | Identifiants, forme du corps et branches selon l’état             |
| Nœud communautaire          | Opérations prises en charge, installation plus simple | Possibilité de l’installer et opérations couvertes                |
| Client MCP relié à un agent | Demandes qui exigent de choisir un outil              | Transport pris en charge, outils autorisés et plafonds de dépense |

Ce guide utilise le [nœud HTTP Request](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) et le contrat REST d’Easy Render, documenté en anglais sur la page de son API image vers 3D. Il ne demande aucune fiche sur une place de marché, et les noms des nœuds et des réglages sont cités tels qu’ils apparaissent dans l’interface anglaise de n8n. Pour une sélection conversationnelle, relie un agent au serveur MCP d’Easy Render, comme l’explique le guide [client MCP dans n8n](/fr/guides/client-mcp-n8n).

## De quoi as-tu besoin avant le premier nœud ?

Choisis une photo nette d’un ventilateur de bureau. L’API accepte le JPEG, le PNG ou le WebP jusqu’à 4 Mio.

Pour une image publique en HTTPS, utilise `image_url`. Pour un fichier privé, envoie-le à `POST /api/uploads` et reporte l’`id` renvoyé dans `upload_id` de `POST /api/renders`.

Crée une clé d’API dans Connecteurs. Un workflow d’aperçu a besoin de `write` pour créer et de `read` pour consulter.

N’ajoute `spend` qu’aux identifiants utilisés pour une opération payante validée. Enregistre la clé comme identifiant Header Auth dans n8n : `Authorization` comme nom d’en-tête et `Bearer YOUR_API_KEY` comme valeur.

| Valeur à enregistrer | Exemple                    | D’où elle vient                      |
| -------------------- | -------------------------- | ------------------------------------ |
| Fiche source         | `VENTIL-BUREAU-01`         | Ton catalogue                        |
| Révision de la photo | `face-v1`                  | Ta gestion des sources               |
| Clé de création      | `VENTIL-BUREAU-01-face-v1` | Clé stable pour cette entrée précise |
| `render_id`          | L’`id` réellement renvoyé  | Réponse de l’aperçu                  |
| Plafond validé       | Un entier approuvé         | Le devis du moment plus ta décision  |

L’URL de la photo doit pointer vers les mêmes octets pendant une relance. Si la source change, crée volontairement une nouvelle révision. Avant de tester le connecteur, suis le guide pour [créer un modèle 3D à partir de photos](/fr/guides/creer-un-modele-3d-a-partir-de-photos) afin d’écarter les problèmes de photo évitables.

## Étape 1 : comment créer un aperçu ?

Ajoute un Manual Trigger et un nœud Edit Fields pour ta fiche source. Configure ensuite le premier HTTP Request comme ci-dessous, en reportant l’URL de ta propre photo accessible dans le champ image.

| Réglage du HTTP Request | Valeur                                                 |
| ----------------------- | ------------------------------------------------------ |
| Method                  | `POST`                                                 |
| URL                     | `https://easyrender.ai/api/renders`                    |
| Authentication          | Ton identifiant Header Auth                            |
| Header                  | `Idempotency-Key` avec la clé de création enregistrée  |
| Body Content Type       | JSON                                                   |
| Champ du corps          | `image_url` repris de ta fiche source                  |
| Champ du corps          | `name` repris du nom du produit                        |
| Champ du corps          | `isPublic` avec le booléen `false`                     |
| Format de réponse       | JSON, corps seul pour les chemins de champs ci-dessous |

Enregistre l’`id` renvoyé avant de continuer. Si l’option des en-têtes et du statut de réponse est désactivée, c’est l’`id` du corps de sortie.

Si tu actives la réponse complète, adapte les correspondances à `body.id`. Ne mélange pas les deux formes de réponse d’un nœud à l’autre.

La clé de création compte de 1 à 128 caractères ASCII imprimables, sans espace. La réutiliser avec une entrée identique récupère le même rendu.

Une entrée modifiée provoque un conflit. Ce contrat d’idempotence s’applique à la création de l’aperçu, pas à chaque POST du service. Garde la clé stable après une réponse perdue.

## Étape 2 : comment attendre sans tout recommencer ?

Ajoute un [nœud Wait](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/) avec un intervalle de temps, suivi de `GET https://easyrender.ai/api/renders/{saved_render_id}`. Un intervalle de 15 secondes et une échéance de 20 minutes pour le workflow sont des réglages de départ raisonnables à tester, pas des durées de génération promises. Note l’échéance avant d’entrer dans la boucle.

| État renvoyé                        | Branche du workflow                                         |
| ----------------------------------- | ----------------------------------------------------------- |
| `drafting`                          | Attendre, puis faire un GET sur l’ID existant               |
| `preview_ready`                     | Sortir de la boucle d’aperçu et demander une vérification   |
| `rendering`                         | Continuer l’interrogation bornée de la génération autorisée |
| `ready` et `hasModel=true`          | Télécharger le modèle                                       |
| `failed`                            | Enregistrer l’erreur et arrêter cette tentative             |
| Échéance atteinte ou état inattendu | Enregistrer l’ID et l’état pour un rapprochement            |

Interroge le rendu lui-même, pas seulement la liste. Le [contrat de l’API](https://github.com/easyrenderai/easyrender.ai/blob/main/docs/api.md) précise que la liste ne fait pas avancer les tâches. Une URL présente dans une réponse ne prouve pas non plus que le fichier correspondant est prêt.

## Étape 3 : que doit valider exactement la personne qui vérifie ?

Ouvre la visionneuse du propriétaire à `https://easyrender.ai/r/{saved_render_id}`. Vérifie `hasSheet` avant d’appeler une image « planche de vues » : l’image de l’aperçu peut encore être la photo source. Si tu demandes une planche ou une révision payante, autorise-la à part et garde son coût dans la même fiche produit.

Rafraîchis le rendu et `GET /api/credits`. Lie la décision à l’ID du rendu, à la révision de la source et aux crédits autorisés. Le débit restant pour la génération vaut `max(0, renderCredits - credits)`, et non un prix fixe supposé, recopié dans le workflow.

Après validation, envoie `POST https://easyrender.ai/api/renders/{saved_render_id}/render` avec le champ JSON `maxCredits` réglé sur l’entier autorisé. Une échéance dépassée ou une validation refusée doivent mener à une branche d’arrêt. Ne branche jamais l’une ou l’autre sur l’action payante comme suite par défaut.

## Qu’avons-nous vérifié dans n8n ?

Nous avons fait passer six réponses d’exemple dans un nœud Code de n8n 2.48.5. Pour l’aperçu prêt, il a renvoyé une demande de vérification. Pour une tâche en retard ou un état prêt sans modèle, il a gardé l’élément pour rapprochement.

| État de l’exemple | Décision                            |
| ----------------- | ----------------------------------- |
| Aperçu en cours   | Attendre sur l’ID enregistré        |
| Aperçu prêt       | Demander une vérification           |
| Échéance dépassée | Garder pour rapprochement           |
| Prêt sans modèle  | Garder pour rapprochement           |
| Prêt avec modèle  | Autoriser l’étape de téléchargement |
| Échec             | Arrêter la tentative                |

Ce test vérifie l’aiguillage avec des réponses d’exemple, avant de dépenser le moindre crédit. Fais ensuite passer les mêmes branches dans ta propre instance n8n, avec tes identifiants et un budget de génération validé. [Importe le test local](/blog/figures/n8n-image-to-3d-workflow/polling-test-workflow.json) ou [consulte les six résultats](/blog/figures/n8n-image-to-3d-workflow/polling-test-result.json).

## Étape 4 : comment télécharger le GLB ?

Après `ready` et `hasModel=true`, appelle `/api/renders/{saved_render_id}/model?download=1` avec l’identifiant du propriétaire. Choisis une réponse de type fichier et un champ de sortie comme `model`. Envoie cette sortie binaire vers ton stockage ou vers l’étape d’import de ta boutique.

La [présentation du format par Khronos](https://www.khronos.org/gltf/) explique pourquoi le GLB convient pour livrer un modèle. Garde trois destinations bien distinctes : la page de la visionneuse du propriétaire, le point de téléchargement authentifié et le fichier importé dans ta boutique. Ces liens ne sont pas interchangeables.

Les URL de modèle privées exigent une authentification. Pour Shopify, suis sa [séquence d’import et de traitement des médias](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) une fois le fichier téléchargé. Ne mets jamais une clé d’API dans une URL pour la rendre accessible à la boutique.

## Quelles erreurs traiter explicitement ?

| Symptôme                    | Cause à vérifier                              | Reprise                                                                    |
| --------------------------- | --------------------------------------------- | -------------------------------------------------------------------------- |
| HTTP 401                    | Clé erronée, expirée ou révoquée              | Corrige l’identifiant et garde l’ID de la tâche                            |
| HTTP 403                    | Portée manquante ou plafond de la clé atteint | Lis le code d’erreur et les limites autorisées de la clé                   |
| HTTP 402                    | Crédits insuffisants sur le compte            | Arrête les dépenses et demande une décision de budget                      |
| HTTP 409 à la création      | Clé réutilisée avec une autre entrée          | Récupère l’ancienne demande ou versionne volontairement la nouvelle source |
| HTTP 429                    | Limite de débit ou de concurrence             | Lis `Retry-After` et retarde la requête suivante                           |
| Le POST payant expire       | Résultat inconnu                              | Consulte la tâche enregistrée ; ne répète pas l’action à l’aveugle         |
| Le fichier contient du JSON | Réponse d’erreur enregistrée comme modèle     | Vérifie l’état et le type de contenu avant le stockage                     |

Pour le rythme des requêtes, [n8n documente la gestion des limites de débit](https://docs.n8n.io/integrations/builtin/handle-rate-limits.md). Évite d’activer Retry On Fail partout sur les nœuds payants. Les lectures sans risque et les modifications au résultat incertain demandent des reprises différentes, même quand les deux affichent le même marqueur rouge d’exécution.

## Comment tester le flux avant de l’appliquer à un catalogue ?

Teste d’abord la lecture des identifiants et la création de l’aperçu avec une seule photo. Vérifie que la fiche contient l’ID renvoyé et qu’une relance avec la même clé de création ne crée pas un autre rendu. Arrête-toi à la vérification tant que tu n’as pas de budget explicite pour la génération.

Contrôle ensuite les branches avec des réponses types : `drafting`, `preview_ready`, `ready`, `failed` et une erreur de limite de débit. Ces réponses types valident ton aiguillage. Termine par une exécution authentifiée de la photo au GLB téléchargé, dans un budget validé, avant qu’une planification n’alimente le workflow.

Ce guide ne donne aucune durée de génération. Fixe ton échéance d’interrogation à partir des durées que tu observes sur ton propre compte, et garde l’ID enregistré quand elle est dépassée. Les crédits d’une génération sont détaillés sur la [page des tarifs d’Easy Render](/fr/tarifs).

Pour les choix de méthode en amont, consulte [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d). Ne passe aux lots qu’une fois qu’un modèle validé a atteint sa destination prévue. Pour ces lots, [automatiser un catalogue 3D dans n8n](/fr/guides/automatiser-un-catalogue-produit-n8n) montre comment ne rien payer deux fois.

## FAQ

### Créer un rendu lance-t-il aussi le modèle payant ?

Non. La création d’un rendu renvoie un ID de rendu et lance seulement l’étape d’aperçu.

La génération 3D payante est une action séparée, avec sa propre autorisation. Enregistre l’ID, vérifie le résultat disponible et contrôle le coût avant de continuer : tu peux ainsi mettre le workflow en pause sans perdre ton avancement.

### Puis-je utiliser une photo qui n’est pas hébergée publiquement ?

Oui. Envoie la photo au point d’import authentifié et passe l’`id` renvoyé dans `upload_id` lors de la création de l’aperçu. La référence d’import appartient à son propriétaire et expire au bout d’une heure.

Crée l’aperçu dans ce délai et enregistre le nouvel `id` du rendu pour l’interrogation et la reprise.

### n8n reçoit-il immédiatement un modèle terminé ?

Non. La création et la génération renvoient des informations de tâche pendant que le traitement continue.

Interroge l’ID enregistré et exige à la fois un état prêt et un modèle disponible avant de télécharger. Si ton workflow atteint son échéance, garde la tâche pour un contrôle ultérieur, sans conclure que la génération a échoué.

### Puis-je automatiser le téléchargement de l’USDZ avec le même point d’accès ?

Le point d’accès du modèle de cette recette renvoie un GLB. Le contrat REST ne définit aucun point de conversion en USDZ : ajouter une extension à l’URL n’en créera pas. Utilise le flux d’export prévu dans la visionneuse, ou une étape de conversion testée à part, quand ta destination exige précisément un USDZ.
