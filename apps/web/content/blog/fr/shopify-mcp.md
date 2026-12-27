---

group: "shopify-mcp"
topic: automation
title: "Shopify MCP : quel serveur choisir et ce qu’il peut faire"
description: "Compare les serveurs MCP de Shopify, connecte Claude ou ChatGPT à ta boutique en lecture seule et vois pourquoi un modèle 3D s’importe encore à la main."
date: 2026-12-31
updated: 2026-12-31
author: Jorge Rodríguez
authorType: person
keyword: "shopify mcp"
cta: "Choisis un produit qui a des photos mais pas de modèle 3D, et regarde ses neuf vues avant de connecter quoi que ce soit à ta boutique."
---

Pour gérer ta propre boutique, le serveur MCP Shopify qu’il te faut est le connecteur officiel de Shopify, à installer depuis Claude, ChatGPT ou une autre application compatible. Il lit ta boutique et ne la modifie que si tu autorises l’écriture. Il n’accepte pas les fichiers 3D : ceux-là, tu les importes toi-même.

![Illustration d’une sonnette de comptoir en laiton, la moitié gauche en laiton poli sur un socle en bois sombre, la moitié droite en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/shopify-mcp/hero.webp "Illustration, pas un résultat Easy Render : une sonnette de comptoir dessinée moitié en laiton poli, moitié en maillage nu.")

## Quel serveur MCP Shopify te faut-il ?

MCP est le standard qui permet à un assistant IA d’utiliser les outils d’un autre service. Shopify propose plusieurs serveurs qui l’utilisent, et on les appelle tous « le MCP Shopify ». Choisis selon ce que tu veux faire.

| Tu veux                                                           | Utilise                                                                                                                                      | Peut-il modifier ta boutique ?                                                                                       |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Interroger ou modifier ta boutique depuis un chat                 | Le [connecteur de Shopify](https://help.shopify.com/fr/manual/ai-powered-tools/connecting-ai-tools) pour Claude, ChatGPT, Gemini et d’autres | Oui, une fois l’accès en écriture approuvé                                                                           |
| Créer un thème ou une application avec un assistant de code IA    | Dev MCP, inclus dans le [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit)                                                        | Pas le Dev MCP, qui consulte la documentation et vérifie le code. Le toolkit complet, lui, le peut, avec Shopify CLI |
| Laisser un agent d’achat IA chercher dans une seule boutique      | Le [point d’accès UCP de la boutique](https://shopify.dev/docs/apps/build/storefront-mcp), `/api/ucp/mcp`                                    | Non, il couvre le catalogue, le panier et le paiement                                                                |
| Laisser un agent d’achat chercher dans de nombreuses boutiques    | [Shop MCP](https://shopify.dev/docs/agents/shop-mcp), sur `https://mcp.shop.com/`                                                            | Non                                                                                                                  |
| Donner aux clients connectés l’accès à leurs commandes et retours | [Customer Accounts MCP](https://shopify.dev/docs/apps/build/customer-accounts-mcp)                                                           | Non, il ne traite que les demandes du client connecté                                                                |
| Héberger toi-même le serveur et ses identifiants                  | Un projet communautaire comme [GeLi2001/shopify-mcp](https://github.com/GeLi2001/shopify-mcp)                                                | Oui, remboursements et suppressions compris                                                                          |

**Si la boutique est à toi, prends la première ligne.** Si tu veux juste poser une question de temps en temps, [Sidekick](https://help.shopify.com/fr/manual/ai-powered-tools/sidekick) est déjà dans ton interface administrateur et ne demande aucune connexion. Le connecteur devient utile quand une même conversation doit utiliser à la fois Shopify et un autre service.

Deux adresses citées dans d’anciens guides posent problème. Shopify a [retiré les outils de catalogue et de panier](https://shopify.dev/docs/apps/build/storefront-mcp) de `/api/mcp`, et `mcp.shopify.com`, en connexion directe, [sert uniquement à créer et à préparer une nouvelle boutique](https://shopify.dev/docs/api/shopify-mcp). Pour une boutique qui tourne déjà, installe le connecteur depuis sa fiche dans ton assistant.

## Que peut faire le connecteur dans ton interface administrateur ?

Il cherche, crée et met à jour des produits, change leur statut, gère stocks, collections et réductions, et consulte commandes et clients. Pour le reste, il peut passer par l’Admin API, l’interface de programmation de Shopify pour les données de la boutique. Il répond aussi à tes questions sur les statistiques et modifie les thèmes, sans pouvoir en supprimer.

La [page de Shopify sur le connecteur pour Claude](https://help.shopify.com/fr/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude) liste aussi ce que le connecteur refuse, même avec l’accès en écriture :

- **Argent :** remboursements, annulations de commande, capture des paiements et cartes-cadeaux.
- **Compte :** ton forfait, les paiements, les taxes et les domaines.
- **Fichiers :** tout ce qui dépasse 20 Mo, ainsi que les vidéos et les modèles 3D, quel que soit leur poids.
- **Modifications en masse :** il traite les éléments un par un, donc une longue série peut s’arrêter en cours de route.

Le 26 décembre 2026, nous avons demandé au serveur référencé pour le [connecteur Shopify de Claude](https://claude.com/marketplace/plugins/shopify) quels outils il propose, sans nous connecter. Il en a annoncé 21. Celui qui exécute les modifications de l’Admin API, `graphql_mutation`, est signalé comme destructif, et `upload_file` renvoie un lien vers **Contenu > Fichiers** au lieu de prendre le fichier.

Shopify MCP est encore en [accès anticipé](https://shopify.dev/docs/api/shopify-mcp), et Shopify prévient que les noms d’outils peuvent changer. Le même jour, la fiche de Claude affichait 25 outils : lis la liste dans ta propre application avant d’écrire des consignes qui citent un nom d’outil.

## Comment connecter Claude ou ChatGPT à Shopify en lecture seule ?

Commence en lecture seule. Ça suffit pour tout le parcours 3D qui suit, car la seule modification de ta boutique, c’est toi qui la fais, à la main.

1. **Installe depuis l’assistant.** Le connecteur n’est pas dans le Shopify App Store. Dans un navigateur sur ordinateur, ouvre la fiche Shopify dans Claude, ou la [page d’installation du plug-in Shopify pour ChatGPT](https://help.shopify.com/fr/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt), et connecte ta boutique.
2. **Limite les droits de l’utilisateur, si ton forfait inclut des comptes d’employé.** Un outil connecté [ne peut faire que ce que cet utilisateur peut faire](https://help.shopify.com/fr/manual/ai-powered-tools/connecting-ai-tools/authorizing-access). À partir de Grow, prends un compte qui peut installer des applications et voir les produits, mais ni les commandes ni les clients. [Basic n’inclut pas de compte d’employé](https://help.shopify.com/fr/manual/your-account/users/users-plan-requirements) : tu te connectes donc comme propriétaire.
3. **Approuve la lecture, refuse l’écriture.** Shopify affiche l’accès que l’outil demande. S’il inclut déjà l’écriture, passe par un utilisateur qui ne peut pas modifier les produits : le connecteur reste en lecture seule. Avec Basic, refuse la demande ou, dans Claude, règle sur **Toujours demander** les outils qui modifient des données. Pour réduire l’accès plus tard, désinstalle puis réinstalle le connecteur.
4. **Garde une seule boutique par conversation.** Après un changement de boutique, ouvre un nouveau chat, car l’ancien peut continuer à utiliser la connexion précédente.
5. **Ajoute l’outil 3D comme deuxième connecteur.** Dans Claude, [ajoute un connecteur personnalisé](https://support.claude.com/fr/articles/11176164-utiliser-les-connecteurs-pour-etendre-les-capacites-de-claude) avec l’adresse `https://easyrender.ai/api/mcp` et connecte-toi avec un compte gratuit, sans carte. La page MCP d’Easy Render, en anglais, explique la configuration pour Codex, Cursor et VS Code.
6. **Exige une confirmation pour chaque outil payant.** Dans Claude, ouvre l’onglet **Permissions** du connecteur et règle sur **Toujours demander** chaque outil qui dépense des crédits : `render_3d`, mais aussi ceux qui lancent ou redessinent une planche de vues, agrandissent une image, créent ou retouchent des vues produit, ou construisent un modèle à partir de ces vues. L’[aide de Claude](https://support.claude.com/fr/articles/13345190-commencer-avec-claude-cowork) précise que l’option est encore en cours de déploiement et que les réglages Team et Enterprise ont la priorité.

Tout ce que l’assistant lit quitte Shopify et relève des conditions du fournisseur d’IA. Raison de plus pour ne pas lui donner accès aux données de tes clients.

## Un agent peut-il ajouter un modèle 3D à un produit Shopify ?

Il peut faire presque tout, sauf l’import. L’agent trouve les produits, demande l’aperçu et construit le modèle que tu valides. Toi, tu ajoutes le fichier au produit, en une étape dans l’interface administrateur.

![Schéma indiquant qui fait chaque étape pour ajouter un modèle 3D à un produit Shopify, en trois colonnes : l’agent, toi et l’interface administrateur Shopify](diagram:shopify-mcp-steps "Schéma : l’agent ne fait que lire ta boutique. Toutes les modifications, c’est toi qui les fais dans l’interface administrateur Shopify.")

Pour le premier essai, prends un seul produit, de préférence avec une photo nette et une forme simple, comme une table d’appoint.

### 1. Trouve les produits sans modèle

Colle ceci dans un chat où les deux connecteurs sont activés :

> Liste mes produits actifs qui n’ont aucun média de type MODEL_3D. Parcours toutes les pages de résultats. Pour chacun, donne-moi le titre, l’identifiant du produit et un lien public vers la première photo, en 1600 pixels de large au maximum. Ne modifie rien.

La largeur compte. Shopify accepte des photos jusqu’à 20 Mo, alors qu’Easy Render, à partir d’un lien, n’accepte que les photos de 4 Mio au maximum, et le [champ image de Shopify](https://shopify.dev/docs/api/admin-graphql/latest/objects/Image) peut renvoyer une copie plus petite.

### 2. Demande un aperçu gratuit et décide

> Crée un seul aperçu privé à partir de la photo de la table d’appoint en chêne. Utilise l’identifiant du produit suivi de « -v1 » comme clé de création (`idempotency_key`). Dis-moi quand la planche de vues est prête, puis arrête-toi. Ne construis rien.

L’agent appelle `create_render`, puis consulte `get_render` toutes les 5 à 15 secondes jusqu’à ce que `hasSheet` soit vrai. Cette clé sert si le chat s’interrompt : la même clé avec la même photo, le même nom et la même note renvoie le même aperçu au lieu d’en lancer un autre.

Ouvre maintenant le rendu dans ta Bibliothèque sur easyrender.ai, avec le même compte, et compare les neuf vues avec le vrai meuble. Compte les pieds, regarde l’arrière, compare la finition. Si une vue ne correspond pas, arrête-toi là : tu n’as encore rien dépensé.

### 3. Construis le modèle et vérifie-le

> Construis ce rendu en qualité standard. Mon plafond est de {{renderCredits}} crédits. Si ça coûte plus, arrête-toi et dis-le-moi.

L’agent transmet ton plafond dans `max_credits` avec `render_3d`. Si le prix le dépasse, le serveur répond `budget_exceeded` et ne lance pas la construction ; les prix en crédits figurent dans les [tarifs d’Easy Render](/fr/tarifs). Le guide sur [l’agent IA n8n et ses outils 3D](/fr/guides/client-mcp-n8n) montre comment imposer la même validation dans un workflow automatisé.

Ouvre le modèle terminé dans ta Bibliothèque, tourne-le pour voir l’arrière et le dessous, puis ajoute sa largeur, sa profondeur ou sa hauteur dans l’onglet **Taille**. Le GLB et la réalité augmentée utilisent alors ces dimensions. Télécharge le GLB en dernier et donne-lui le nom du SKU, par exemple `ST45-OAK.glb`.

### 4. Importe-le dans une copie en brouillon

La première fois, fais l’essai sur une copie, pour voir comment ton thème affiche la 3D avant qu’un client ne la voie.

1. Ouvre le produit, choisis **Autres actions > Dupliquer le produit** et [mets la copie en Brouillon](https://help.shopify.com/fr/manual/products/add-update-products).
2. Dans la section **Supports multimédias** de la copie, clique sur l’icône d’ajout à côté des photos, choisis **Charger un nouveau fichier** et sélectionne le GLB. Les [étapes de Shopify pour ajouter des médias](https://help.shopify.com/fr/manual/products/product-media/add-media) valent aussi pour les modèles 3D.
3. Garde une photo en première position. C’est le premier média qui s’affiche dans les collections, le panier et le paiement.
4. Enregistre.

Un fichier n’a pas d’état brouillon. Le brouillon concerne le produit : un modèle ajouté à un produit actif peut donc apparaître dans ta boutique dès que Shopify l’a traité. Ne passe jamais en brouillon un produit en vente pour faire un test, car [un brouillon n’est pas accessible aux clients](https://shopify.dev/docs/api/admin-graphql/latest/enums/ProductStatus).

![Schéma comparant un produit Shopify en brouillon et un produit actif, avec les mêmes photos et le même modèle 3D : les clients ne voient rien du brouillon, alors que sur le produit actif le modèle peut s’afficher dès que Shopify l’a traité](diagram:shopify-draft-vs-active "Schéma : le statut appartient au produit. Un fichier suit le produit auquel il est rattaché.")

### 5. Fais relire le résultat, puis mets en ligne

> Relis la copie en brouillon. Donne-moi son statut et, pour chaque média, le type et l’état du traitement. Ne modifie rien.

Tu dois retrouver le produit en `DRAFT`, les mêmes photos qu’avant et un élément `MODEL_3D` en `READY`. Regarde ensuite l’aperçu de la copie sur ordinateur et sur mobile. Si le modèle n’apparaît pas, vérifie [si ton thème affiche les modèles 3D](/fr/guides/modeles-3d-shopify).

Pour finir, ouvre le produit d’origine, clique sur l’icône d’ajout dans ses médias, choisis **Sélectionner un fichier existant** et reprends le même fichier. Vérifie qu’une photo reste en tête, enregistre, puis archive la copie. Pour les produits suivants, tu peux te passer de copie et importer directement dans l’original.

## Quand laisser l’agent rattacher le fichier à ta place ?

Quand tu as des dizaines de modèles. Va dans **Contenu > Fichiers**, où tu peux [importer jusqu’à 200 fichiers à la fois](https://help.shopify.com/fr/manual/shopify-admin/productivity-tools/file-uploads), et demande à l’agent d’associer chaque nom de fichier à son SKU. La même page donne le plafond : une boutique Basic peut contenir 250 vidéos et modèles 3D au total.

Il faut alors l’accès en écriture, que tu peux ajouter plus tard sans réinstaller le connecteur, et un utilisateur qui peut modifier produits et fichiers. La [référence de Shopify pour fileUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fileUpdate) décrit l’opération : l’identifiant du fichier, plus celui du produit dans `referencesToAdd`. Elle ajoute le modèle et laisse les photos en place, une fois le fichier en `READY`.

Le guide que le serveur de Shopify fournit aux agents donne la même consigne. Il leur demande aussi de ne jamais ajouter par son URL un fichier déjà importé, car cela en crée une deuxième copie.

Essaie sur un seul produit en brouillon et relis le résultat avant d’approuver le reste. Avance par groupes de dix et fais tenir à l’agent un tableau avec le SKU, le fichier et le résultat, pour savoir où reprendre.

| Ton cas                               | Meilleure méthode                                                | Pourquoi                                                                    |
| ------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Un ou deux produits                   | À la main dans l’interface administrateur, sans connecteur       | La connexion prend plus de temps que l’import                               |
| Une poignée, sans savoir lesquels     | Connecteur en lecture seule, import à la main                    | L’agent repère les produits sans modèle et ne peut pas modifier la boutique |
| Des dizaines de fichiers GLB terminés | Import groupé dans Fichiers, puis l’agent avec accès en écriture | Tu évites les clics produit par produit                                     |
| Des centaines, à chaque saison        | Un développeur avec l’Admin API                                  | Un script peut réessayer, tenir un journal et sauter ce qui est déjà fait   |

## Comment un développeur importe-t-il le GLB avec l’Admin API ?

Ces étapes suivent la version 2026-10 de l’Admin API. Le [guide des médias de Shopify](https://shopify.dev/docs/apps/build/product-merchandising/products-and-collections/manage-media) demande les autorisations (scopes) `read_products`, `write_products` et `write_files`.

| Étape                 | Appel                          | Champs importants                                                                                                                 |
| --------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| 1. Réserver l’espace  | `stagedUploadsCreate`          | `resource: MODEL_3D`, `httpMethod: POST`, `filename`, `mimeType: "model/gltf-binary"`, `fileSize` en octets, sous forme de chaîne |
| 2. Envoyer le fichier | `POST` multipart vers l’`url`  | Chaque paire de `parameters` renvoyée comme champ de formulaire, puis `file` en dernier                                           |
| 3. Ajouter au produit | `productUpdate`                | `product: { id }` et `media: [{ originalSource, mediaContentType: MODEL_3D, alt }]`                                               |
| 4. Confirmer          | Requête sur `media` du produit | `mediaContentType` et `status`, jusqu’à obtenir `READY`                                                                           |

À l’étape 3, `originalSource` est le `resourceUrl` reçu à l’étape 1. Lis `userErrors` après chaque mutation, et `mediaErrors` si le statut passe à `FAILED`.

Deux appels sont à éviter dans du code neuf. `productCreateMedia` est [obsolète](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productCreateMedia), et `productSet` considère `files` comme la liste complète : n’envoyer que le GLB retire les photos du produit.

Pour un script sur ton ordinateur, Shopify CLI exécute les mêmes appels avec `shopify store auth` et `shopify store execute`. [Les mutations restent désactivées](https://shopify.dev/docs/api/shopify-cli/store/store-execute) tant que tu n’ajoutes pas `--allow-mutations`, donc un script erroné ne peut pas modifier la boutique par accident.

## Quels problèmes peux-tu rencontrer, et comment les régler ?

| Symptôme                                                  | Cause                                                                                                           | Solution                                                                                             |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| L’assistant connaît GraphQL mais ne voit pas les produits | Tu as installé le Dev MCP                                                                                       | Installe le connecteur de la boutique                                                                |
| Aucun outil de catalogue sur `/api/mcp`                   | Le guide que tu suis date d’avant leur retrait                                                                  | Le connecteur pour gérer la boutique, `/api/ucp/mcp` pour un agent d’achat                           |
| Le chat refuse le `.glb`                                  | Le connecteur n’accepte pas les fichiers 3D                                                                     | Importe-le dans la section **Supports multimédias** du produit                                       |
| `create_render` rejette la photo                          | Le fichier dépasse 4 Mio, ou le lien exige de s’identifier                                                      | Demande le lien public de la photo en 1600 pixels de large                                           |
| `preview_limit`                                           | Les aperçus gratuits du jour sont épuisés                                                                       | Examine ceux que tu as et reprends demain                                                            |
| `budget_exceeded`                                         | La construction coûte plus que ton plafond                                                                      | Vérifie le prix, puis approuve toi-même un nouveau plafond                                           |
| Les photos ont disparu du produit                         | Un script a envoyé `productSet` avec le seul nouveau fichier                                                    | Remets-les avec **Sélectionner un fichier existant**, puis passe le script à `productUpdate`         |
| Deux copies du modèle dans Fichiers                       | Le fichier a été importé de nouveau, ou ajouté par son URL                                                      | Utilise **Sélectionner un fichier existant**, ou `fileUpdate` avec l’identifiant du fichier existant |
| Le modèle est `READY` mais les clients ne le voient pas   | Le thème n’affiche pas la 3D, ou le produit n’est pas sur la boutique en ligne                                  | Teste le thème sur la copie en brouillon, puis vérifie les canaux de vente du produit                |
| Une variante n’accepte pas le modèle                      | [Les variantes n’acceptent que des images](https://help.shopify.com/fr/manual/products/product-media/add-media) | Ajoute-le au produit et indique la finition dans le texte alternatif                                 |

Ici, le poids du fichier pose rarement problème. Shopify accepte les fichiers GLB et USDZ [jusqu’à 500 Mo et optimise ceux de plus de 15 Mo](https://help.shopify.com/fr/manual/products/product-media/product-media-types). Trois modèles de notre propre galerie pèsent 0,3 Mo (un vase en argile), 0,7 Mo (un fauteuil pivotant) et 4 Mo (une table) : Shopify laisserait donc leur géométrie et leurs matériaux tels quels.

## Comment savoir si tout a fonctionné ?

Vérifie trois choses après chaque session :

1. **Couverture.** Demande le nombre de produits actifs sans modèle 3D avant de commencer et après avoir fini. L’écart doit correspondre aux modèles que tu as ajoutés.
2. **Effets de bord.** Si le connecteur avait l’accès en écriture, demande quels produits ont changé aujourd’hui et compare avec ta liste.
3. **Dépense.** Demande ton solde Easy Render avec `get_credits`. La baisse doit correspondre au coût des constructions que tu as approuvées.

S’il te manque encore les modèles eux-mêmes, [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare les méthodes. Pour un fichier à retoucher d’abord, [Blender MCP](/fr/guides/blender-mcp-claude) relie le même assistant à Blender.

## Questions fréquentes

### Existe-t-il un serveur MCP Shopify officiel ?

Oui, il y en a même plusieurs. Pour gérer ta boutique, installe le connecteur de Shopify, qui fonctionne avec Claude, ChatGPT, Gemini, Copilot, Perplexity et d’autres assistants. Le Dev MCP aide les développeurs avec la documentation et la vérification du code, tandis que Shop MCP et le point d’accès UCP de chaque boutique s’adressent aux agents qu’utilisent les acheteurs.

### Le connecteur MCP de Shopify est-il gratuit ?

Shopify ne facture aucun supplément pour le connecteur, d’après ses pages d’aide pour Claude et ChatGPT. Tu paies toujours ton forfait Shopify, et l’assistant si tu as un abonnement. Un deuxième service dans le même chat, comme un outil 3D, a ses propres prix : vérifie-les avant d’approuver une construction.

### Qu’est devenu le serveur Storefront MCP ?

Shopify a retiré ses outils de catalogue et de panier de l’adresse `/api/mcp`. Les agents d’achat passent maintenant par Shop MCP ou par le point d’accès `/api/ucp/mcp` de la boutique, qui suit l’Universal Commerce Protocol. Aucun des deux ne modifie les produits : pour gérer ta boutique, installe plutôt le connecteur Shopify dans ton assistant.

### Claude peut-il publier ou supprimer des produits de ma boutique ?

Avec l’accès en écriture, il peut créer des produits et les passer en actif, brouillon ou archivé. La liste des actions bloquées par Shopify ne mentionne pas la suppression de produits : considère-la comme possible. Pour éviter les deux, n’approuve que la lecture, ou exige une confirmation pour les outils qui modifient des données et lis chaque demande.

### Puis-je importer un fichier GLB avec le connecteur Shopify ?

Non, les pages d’aide de Shopify sur les connecteurs pour Claude et ChatGPT indiquent que les vidéos et les modèles 3D ne sont pas pris en charge. Importe le GLB dans les médias du produit, ou sur la page Fichiers si tu en as beaucoup. Ensuite, l’agent peut lire l’état du traitement et, avec l’accès en écriture, rattacher le fichier.
