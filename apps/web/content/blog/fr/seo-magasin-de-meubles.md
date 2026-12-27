---

group: "furniture-store-seo"
topic: stores
title: "SEO pour magasin de meubles : par où commencer"
description: "Le SEO d’un magasin de meubles, à faire toi-même : pages de catégorie, filtres, finitions, photos, données produit et SEO local, sources Google à l’appui."
date: 2027-01-19
updated: 2027-01-19
author: Jorge Rodríguez
authorType: person
keyword: "seo magasin de meubles"
cta: "Prends le meuble dont la forme s’explique le moins bien en photo, importe une seule image et vérifie ses neuf vues gratuites avant de créer le modèle 3D."
---

Le SEO d’un magasin de meubles (le référencement naturel, tout ce qui aide à être trouvé sur Google) commence par trois décisions : quelles pages de catégorie méritent d’exister, que faire des filtres et quelle adresse donner à chaque finition. Photos et données produit viennent ensuite. Si tu vends surtout en magasin, commence par le [SEO local](#comment-travailler-le-seo-local-d-un-magasin-de-meubles).

![Illustration d’une armoire aux portes cannelées, moitié en noyer, moitié en argile grise sous un maillage filaire blanc](/blog/illustrations/furniture-store-seo/hero.webp "Illustration, pas un résultat Easy Render : une armoire en noyer, moitié finie, moitié en maillage 3D.")

Tu peux faire l’essentiel toi-même, et nous signalons ce qui demande un développeur. Ce guide explique comment l’acheteur arrive jusqu’à la fiche produit. Ce qu’elle doit lui montrer ensuite, des dimensions à la livraison, est dans notre guide de la [fiche produit de meuble](/fr/guides/fiche-produit-meuble).

## Par quoi commencer ?

Commence par regarder, sans rien changer. Un après-midi suffit pour savoir lesquels des problèmes ci-dessous te concernent, et une semaine pour régler les premiers.

**Un après-midi, sans aide :**

1. Ouvre la [Google Search Console](https://support.google.com/webmasters/answer/9008080?hl=fr), l’outil gratuit qui montre où en est ta boutique sur Google, et valide que le site est à toi. Si elle demande une balise ou un fichier que tu ne sais pas ajouter, envoie cet écran à qui s’occupe de ton site. Un compte neuf met quelques jours à afficher des données.
2. Cherche `site:yourshop.com` sur Google, avec ta propre adresse. Si tu vois des pages avec un `?` et une suite de filtres, va d’abord à [la partie sur les filtres](#que-faire-des-filtres).
3. Ouvre un produit, change la finition et regarde la barre d’adresse. Note si l’adresse change.
4. Fais la liste de tes pages de catégorie et évalue chacune avec le tableau de la partie suivante. Si la Search Console n’a pas encore de données, sers-toi des deux autres sources et reviens à celle-là la semaine prochaine.
5. Réécris les titres de tes dix meilleures ventes.
6. Si tu as un magasin ou un showroom, vérifie l’adresse, les horaires et la catégorie de ta fiche d’établissement Google, la fiche gratuite qui apparaît sur Maps.

**Une semaine, avec de l’aide là où c’est indiqué :**

| Jour | Ce que tu fais                                                                                                                                              | Qui peut le faire                                                        |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1    | Créer ou fusionner des pages de catégorie, et les relier au menu                                                                                            | Toi, dans l’administration de la boutique                                |
| 2    | Fermer les filtres à Google et tester le résultat. Si des pages de filtres sont déjà dans Google, demander un `noindex` aujourd’hui et les fermer plus tard | Un développeur, ou toi si ta plateforme a un réglage pour ça             |
| 3    | Donner une adresse à chaque finition et vérifier la canonique (expliquée plus bas)                                                                          | Toi pour la vérification. Un développeur pour modifier le modèle de page |
| 4    | Renommer les photos principales et rédiger leur description                                                                                                 | Toi                                                                      |
| 5    | Ajouter ou corriger les données produit, puis les tester                                                                                                    | Toi, si ton thème ou un module les écrit. Sinon, un développeur          |
| 6    | Remplir la liste de produits de Merchant Center                                                                                                             | Toi, avec un export de ta boutique                                       |
| 7    | Écrire la page de ton magasin et répondre aux avis                                                                                                          | Toi                                                                      |

Si tu paies quelqu’un pour cette semaine, demande-lui de vérifier quatre points :

- Les adresses de filtres sont fermées à Google.
- Chaque finition a sa propre adresse.
- La canonique correspond à tes menus et à ton sitemap.
- Le prix et le stock figurent dans les données produit.

L’ordre et les jours relèvent de notre jugement, pour une boutique de cent ou deux cents produits. Avec trente produits et aucun filtre, saute le jour 2.

## Quelles pages de catégorie faut-il à un magasin de meubles ?

Une par type de meuble, une par pièce, et quelques combinaisons que les gens cherchent vraiment. Tout le reste est un filtre.

Un acheteur décrit un meuble de quatre façons : le type (commode), la pièce (chambre), la matière (noyer) et la dimension (moins de 60 cm de large). Le tableau décide quels mélanges deviennent une page. Ces règles sont les nôtres, pas celles de Google.

| Page                                                        | Doit-elle exister ?                            | Le test à réussir                                                                             |
| ----------------------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Type : « commodes »                                         | Oui, toujours                                  | Tu en vends plus de deux ou trois                                                             |
| Pièce : « meubles de chambre »                              | Oui                                            | Elle regroupe les types et renvoie vers eux. Elle ne répète pas leurs textes                  |
| Type et matière : « commodes en noyer »                     | Seulement si elle réussit les deux tests       | Les gens la cherchent, et tu as au moins cinq meubles à montrer                               |
| Type et dimension : « commodes de moins de 60 cm de large » | Rarement, pour un besoin qu’on te cite souvent | Les deux mêmes tests                                                                          |
| Type, couleur, prix et tri à la fois                        | Non                                            | C’est un filtre. Garde-le pour ceux qui sont déjà dans la boutique                            |
| Une catégorie devenue vide                                  | Pas pour le moment                             | Cache-la à Google avec `noindex` jusqu’au retour du stock, ou supprime-la s’il ne revient pas |

La dernière ligne suit les [conseils de Google aux boutiques](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites?hl=fr). `noindex` est une balise qui demande à Google de laisser une page hors de ses résultats. Cherche-la dans les réglages de la catégorie, ou demande à ton développeur.

**Comment savoir si les gens la cherchent.** Regarde à trois endroits : l’onglet **Requêtes** du rapport sur les performances dans la Search Console, les suggestions que Google affiche pendant que tu tapes, et les questions que les clients te posent en magasin. Si aucun des trois n’en parle, ne crée pas la page.

**Quoi écrire dessus.** Un nom que les gens emploient, deux ou trois phrases que toi seul peux écrire (largeurs en stock, essences de bois, délai de livraison) et des liens vers les meubles. Si tu peux remplacer « noyer » par « chêne » et que le texte marche encore, il n’est pas fini.

Ne va pas jusqu’à créer une page pour chaque expression. Les règles de Google sur le spam classent parmi les abus le fait de [générer de nombreuses pages surtout pour manipuler le classement](https://developers.google.com/search/docs/essentials/spam-policies?hl=fr), quelle que soit la façon dont elles sont écrites.

### Relie les pages que tu veux faire trouver

Pour comprendre [quelles pages comptent le plus](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure?hl=fr) dans une boutique, Google regarde les liens entre les pages, pas les dossiers dans l’adresse. Trois habitudes suffisent :

- Du menu aux catégories, des catégories aux sous-catégories, et de là à chaque produit. En général, Google ne tape rien dans ton champ de recherche.
- Mets des liens vers tes meilleurs meubles depuis la page d’accueil et depuis tes articles.
- Pose une question à ton développeur : est-ce que ce sont de vrais liens (`<a href>`), ou des boutons qui ne marchent qu’avec un script ? Google suit les premiers.

Dans les adresses d’exemple de ce guide, `chests` veut dire commodes, `walnut` noyer et `oak` chêne. `alder` est le nom d’un modèle inventé.

![Plan d’une boutique : accueil, type, type et matière et produit ouverts à Google, adresses de filtres derrière une barrière](diagram:furniture-url-map "Schéma : les pages que Google doit atteindre, les filtres qu’il peut ignorer, et l’adresse principale que les deux finitions désignent.")

## Que faire des filtres ?

Garde-les pour tes clients et empêche Google de les visiter. Chaque filtre peut ajouter son morceau à l’adresse, comme `?filter_color=green`, et ce morceau s’appelle un paramètre. Chaque combinaison est une nouvelle adresse.

### Compte les tiens

Prends une catégorie, « commodes », où l’acheteur peut choisir une valeur ou aucune dans chaque filtre. Ajoute un au nombre de valeurs de chaque filtre, pour « aucune », puis multiplie.

| Filtre  | Valeurs | Avec « aucune » | Total cumulé |
| ------- | ------- | --------------- | ------------ |
| Matière | 6       | 7               | 7            |
| Couleur | 8       | 9               | 63           |
| Largeur | 5       | 6               | 378          |
| Style   | 6       | 7               | 2 646        |
| Prix    | 5       | 6               | **15 876**   |

Cela fait 15 876 adresses pour une seule catégorie, en comptant la page sans filtre. Ajoute quatre façons de trier la liste et tu arrives à 63 504. Mets tes propres nombres dans la deuxième colonne.

![Cinq filtres multipliés l’un après l’autre : une catégorie atteint 15 876 adresses, et 63 504 avec le tri](diagram:filter-url-count "Schéma : cinq filtres ordinaires transforment une catégorie en 15 876 adresses, et quatre façons de trier la portent à 63 504.")

Google appelle cela la [navigation à facettes](https://developers.google.com/crawling/docs/faceted-navigation?hl=fr) et décrit deux coûts : son robot d’exploration (le programme qui visite tes pages) ouvre un très grand nombre d’adresses inutiles, et il lui reste moins de temps pour tes nouvelles pages.

### Choisis l’une des deux méthodes

| Méthode                                     | Comment ça marche                                                                                                                                  | Quand la choisir                                                                             |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Laisser Google dehors                       | Une règle dans `robots.txt`, ou des filtres écrits après un `#`, que Google ignore en général                                                      | Tu n’as pas besoin de pages de filtres dans Google. C’est le cas de la plupart des boutiques |
| Laisser entrer Google, mais avec des règles | Un `&` entre les paramètres, des filtres toujours dans le même ordre, et une réponse « introuvable » (404) quand une combinaison n’a aucun produit | Tu as une raison de vouloir ces pages dans les résultats                                     |

Google cite aussi la balise canonique et les liens `nofollow` pour cet usage, et précise qu’ils sont en général moins efficaces à long terme.

### Un exemple de robots.txt

**D’abord, tes pages de filtres sont-elles déjà dans Google ?** Si la recherche `site:` en a montré, n’ajoute pas encore la règle, car [une page bloquée peut rester dans les résultats](https://support.google.com/webmasters/answer/7440203?hl=fr). Demande à ton développeur de mettre `noindex` sur les adresses qui portent un filtre, et jamais sur la catégorie elle-même.

Google doit visiter chaque page [pour lire le `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=fr), et dit que cela peut prendre des mois. Ajoute la règle une fois que ces pages ont disparu des résultats.

`robots.txt` est un petit fichier texte placé à l’adresse `yourshop.com/robots.txt`. Il indique aux robots d’exploration quelles adresses ils peuvent visiter. Dans cet exemple, les filtres commencent par `filter_` et le tri utilise `sort` :

```text robots.txt : lignes à ajouter pour les filtres
User-agent: *
Disallow: /*?*filter_
Disallow: /*?*sort=
```

**Lis ceci avant de copier.** Une seule ligne fausse ici peut cacher tout ton catalogue à Google. Garde une copie de l’ancien fichier, change les mots pour qu’ils correspondent à tes propres adresses, et fais relire par un développeur si tu as un doute.

Dans [la lecture que Google fait du fichier](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec?hl=fr), `*` remplace n’importe quels caractères, et les majuscules comptent. La première ligne `Disallow` veut donc dire « toute adresse qui contient un `?` et, quelque part après, `filter_` ». Il y a trois pièges :

- **La finition et le filtre portent le même nom.** Si un produit utilise `?material=walnut` et le filtre aussi, une règle contre `material=` bloque tes finitions. Commence plutôt la règle par la catégorie, copiée telle quelle depuis la barre d’adresse : `Disallow: /chests?*material=`, ou `Disallow: /chests/?*material=` si la tienne finit par une barre oblique. Il faut une ligne par catégorie et par langue.
- **La page que tu veux est elle-même un filtre.** « Commodes en noyer » a besoin de sa propre adresse, comme `/chests/walnut`, sans `?`. Les règles ci-dessus ne peuvent pas la toucher.
- **Tu ajoutes un deuxième groupe.** Si le fichier a déjà des règles sous `User-agent: *`, mets les nouvelles lignes à cet endroit. Google ne suit que le groupe le plus spécifique : un nouveau groupe pour `Googlebot` lui ferait ignorer le reste.

Ouvre `yourshop.com/robots.txt` avant d’écrire quoi que ce soit. Ta plateforme a peut-être déjà fait une partie du travail :

| Plateforme  | À quoi ressemblent les filtres et le tri                                                                                                                                   | Que faire                                                                                                                                                                                                                                                                          |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shopify     | [`filter.p` ou `filter.v`](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering), et `sort_by`                                     | Le fichier par défaut [bloque déjà les listes triées](https://help.shopify.com/fr/manual/promoting-marketing/seo/editing-robots-txt). Cherche une ligne avec `filter` avant d’en ajouter une. Selon Shopify, cette modification s’adresse à ceux qui connaissent le code et le SEO |
| WooCommerce | [`filter_`, `min_price`, `max_price`, `rating_filter` et `orderby`](https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-query.php) | Garde la première ligne `Disallow`, remplace `sort=` par `orderby=`, et ajoute une ligne pour chacun des trois : `min_price=`, `max_price=` et `rating_filter=`                                                                                                                    |
| PrestaShop  | [`q` et `order`](https://github.com/PrestaShop/PrestaShop/blob/develop/classes/Tools.php)                                                                                  | Le fichier que génère son bouton bloque les deux. Ce bouton [remplace le fichier que tu avais](https://docs.prestashop-project.org/v.9-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls) : ajoute donc tes propres lignes après                      |

### Teste avant de t’y fier

**Sur le papier, avant de publier.** Note une adresse de chaque sorte et décide de ce qui doit se passer. Nous avons passé celles-ci dans les règles ci-dessus :

| Adresse                                      | Ce que c’est                 | Google peut la visiter ? |
| -------------------------------------------- | ---------------------------- | ------------------------ |
| `/chests`                                    | Catégorie                    | Oui                      |
| `/chests?page=2`                             | Deuxième page de la liste    | Oui                      |
| `/chests/walnut`                             | Page type et matière         | Oui                      |
| `/chests/alder-tall-chest?material=walnut`   | Un produit dans une finition | Oui                      |
| `/chests?filter_material=walnut`             | Filtre                       | Non                      |
| `/chests?page=2&filter_color=green&sort=new` | Filtres et tri               | Non                      |

**Dans la Search Console, juste après la publication :**

1. Ouvre le [rapport robots.txt](https://support.google.com/webmasters/answer/6062598?hl=fr) et vérifie que Google a récupéré la nouvelle version sans erreur. Google peut garder l’ancienne copie jusqu’à 24 heures.
2. Colle trois produits, trois catégories, une finition et une photo dans l’outil d’**inspection d’URL** et clique sur **Tester l’URL active**. Aucun ne doit apparaître comme bloqué par `robots.txt`.
3. Colle deux adresses de filtres. Les deux doivent être bloquées.
4. Si un produit ou une photo est bloqué, remets d’abord l’ancien fichier et cherche l’erreur ensuite.

## Comment gérer les finitions et les URL canoniques ?

Donne à chaque finition une adresse qui s’ouvre directement, et dis à Google laquelle est la principale. Ce message s’appelle la balise canonique, ou simplement la canonique : une ligne dans le code de la page qui dit « parmi toutes ces pages semblables, considère celle-ci comme l’original ».

| Comment ta boutique montre les finitions | Adresses                                                 | Canonique                                                                        |
| ---------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Une page avec un sélecteur               | `/chests/alder-tall-chest?material=walnut`               | L’adresse sans le paramètre, pour toutes les finitions                           |
| Une page par finition                    | `/chests/alder-tall-chest-walnut` et la même avec `-oak` | Chaque page se désigne elle-même                                                 |
| La finition vient après un `#`           | `/chests/alder-tall-chest#walnut`                        | Aucune canonique ne règle ça. Google voit une seule page : change donc l’adresse |
| L’adresse ne change jamais               | `/chests/alder-tall-chest`                               | Même problème. Demande une adresse par finition                                  |

Les deux premières lignes sont ce que Google demande dans ses [consignes sur les variantes de produit](https://developers.google.com/search/docs/appearance/structured-data/product-variants?hl=fr). Il veut aussi que l’adresse d’une finition s’ouvre avec la bonne photo, le bon prix et le bon stock déjà sélectionnés, et que l’acheteur puisse mettre le meuble au panier.

**Laquelle choisir ?** Notre règle : un sélecteur quand le meuble est le même et que seul le bois ou le tissu change. Des pages séparées quand les gens cherchent cette finition par son nom et que tu as des photos et un texte différents pour chacune. Des pages séparées demandent plus de travail pour rester à jour.

Avec un sélecteur, l’adresse que tu demandes à Google de traiter comme principale ne contient aucune finition. C’est pour cela que la catégorie type et matière compte : c’est la page naturelle pour quelqu’un qui cherche du noyer.

**Comment vérifier.** Ouvre une finition, fais un clic droit, choisis **Afficher le code source de la page** et cherche `canonical`. Utilise ensuite cette même adresse dans tes menus, dans la canonique et dans le sitemap, le fichier qui liste les pages que tu veux faire trouver.

Google traite la canonique comme [un signal fort et le sitemap comme un signal faible](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=fr) : il peut donc encore choisir une autre adresse. Changer la canonique oblige en général à modifier le thème, et c’est un travail de développeur.

Les pages d’une longue liste ne sont pas des doublons. `/chests?page=2` a besoin de [sa propre canonique](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading?hl=fr), pas d’une canonique qui renvoie à la page 1.

## Que mettre dans le titre et l’adresse d’un produit ?

Notre formule, pas celle de Google : le type, la matière, le détail qui distingue le meuble, et le nom de ta boutique à la fin. Dans les réglages du produit, cherche une case nommée titre SEO, balise titre ou meta title.

| Au lieu de                                             | Écris                                                  | Pourquoi                                                        |
| ------------------------------------------------------ | ------------------------------------------------------ | --------------------------------------------------------------- |
| Alder, Meubles Exemple                                 | Commode haute en noyer, largeur 60 cm, Meubles Exemple | Personne ne cherche un nom de modèle qu’il ne connaît pas       |
| Commode tiroirs noyer commode chambre commode pas cher | Commode haute en noyer à 12 petits tiroirs             | Une suite de mots passe pour du spam                            |
| `/product/3243`                                        | `/chests/alder-tall-chest`                             | Les mots de l’adresse peuvent aider Google à comprendre la page |

Google ne fixe [aucune longueur maximale pour un titre](https://developers.google.com/search/docs/appearance/title-link?hl=fr), mais il coupe ce qui ne tient pas à l’écran. Mets le type et la matière en premier. Évite le modèle unique où un seul mot change sur des centaines de produits.

Ne change pas l’adresse de produits qui se vendent déjà dans le seul but de la rendre plus jolie. Si tu dois le faire, demande une redirection permanente, qui envoie les visiteurs et Google de l’ancienne adresse vers la nouvelle.

## Comment placer tes photos de meubles dans Google Images ?

Mets chaque photo dans la page comme une image normale, donne au fichier un nom qui dit ce que c’est, et décris-la dans le texte alternatif. Le texte alternatif est la courte description que les lecteurs d’écran lisent à voix haute, et Google s’en sert aussi.

| Quoi             | Fais ceci                                                                                     | Exemple                                                        | Qui         |
| ---------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------- |
| Nom du fichier   | Court et descriptif, avant l’import                                                           | `commode-haute-noyer-face.jpg`                                 | Toi         |
| Texte alternatif | Dis ce qu’on voit sur la photo, sans liste de mots-clés                                       | « Commode haute en noyer à douze petits tiroirs, vue de face » | Toi         |
| Balise d’image   | `<img src>`. Google n’indexe pas les images placées en fond CSS                               | Vérifie la grande bannière des pages de catégorie              | Développeur |
| Adresse          | Une photo, une adresse, sur le produit, la catégorie et la liste de produits                  | N’envoie pas trois fois le même fichier                        | Toi         |
| Formats          | Trois recadrages pour les données produit : 16:9, 4:3 et 1:1, chacun d’au moins 50 000 pixels | 1600 × 900, 1200 × 900 et 1200 × 1200                          | Toi         |
| Autres langues   | Traduis le nom du fichier et le texte alternatif                                              | `tall-walnut-chest-front.jpg`                                  | Toi         |

Ces lignes viennent du [guide de Google sur les images](https://developers.google.com/search/docs/appearance/google-images?hl=fr) et de sa [page sur les fiches de marchand](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing?hl=fr). Google dit que le nom du fichier n’est qu’un indice très léger. Si tu as une heure, passe-la sur le texte alternatif de tes meilleures ventes.

![Une table en bois vue de dessus, recadrée trois fois : une image large en 16:9, une en 4:3 et une carrée](/blog/illustrations/furniture-store-seo/image-ratios.webp "Illustration : un seul rendu d’une table dans les trois formats que demande Google, 16:9, 4:3 et 1:1. La table reste entière dans chacun.")

Laisse de l’espace autour du meuble à la prise de vue, sinon le recadrage carré coupera un pied. L’éclairage et les angles à prendre sont dans notre guide pour [photographier des meubles](/fr/guides/photographier-des-meubles).

## Quelles données produit ajouter ?

Les données structurées sont un bloc de code, invisible pour l’acheteur, qui dit à Google dans un format fixe ce que vend la page. Pour un meuble en plusieurs finitions, le format est `ProductGroup` : un groupe, avec un `Product` à l’intérieur pour chaque finition.

Ton thème ou un module en écrit peut-être déjà une partie. Avant d’ajouter quoi que ce soit, colle l’adresse d’un de tes produits dans le [test des résultats enrichis](https://search.google.com/test/rich-results) de Google et regarde ce qui est déjà en place. Deux modules qui écrivent deux prix différents, c’est pire que rien.

### Un exemple à copier

Il décrit une commode inventée, en noyer et en chêne, avec des textes en anglais. Change chaque nom, code, prix et adresse `example.com`, et garde la ponctuation. Le bloc se place dans `<script type="application/ld+json">`, dans le HTML de la page : c’est un travail de développeur, sauf si ton module a une case prévue pour ça.

```json ProductGroup : une commode, deux finitions
{
  "@context": "https://schema.org/",
  "@type": "ProductGroup",
  "name": "Alder tall chest of drawers",
  "description": "Tall chest with twelve drawers, in walnut or oak.",
  "url": "https://www.example.com/chests/alder-tall-chest",
  "productGroupID": "ALDER-TALL",
  "brand": { "@type": "Brand", "name": "Example Furniture" },
  "variesBy": ["https://schema.org/material"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "ALDER-TALL-WAL",
      "mpn": "AT12-W",
      "name": "Alder tall chest of drawers, walnut",
      "description": "Solid walnut, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Walnut",
      "image": [
        "https://www.example.com/img/alder-chest-walnut-16x9.jpg",
        "https://www.example.com/img/alder-chest-walnut-4x3.jpg",
        "https://www.example.com/img/alder-chest-walnut-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "subjectOf": {
        "@type": "3DModel",
        "encoding": {
          "@type": "MediaObject",
          "contentUrl": "https://www.example.com/3d/alder-walnut.glb"
        }
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=walnut",
        "price": 1290.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition"
      }
    },
    {
      "@type": "Product",
      "sku": "ALDER-TALL-OAK",
      "mpn": "AT12-O",
      "name": "Alder tall chest of drawers, oak",
      "description": "Solid oak, twelve drawers, 60 x 40 x 130 cm.",
      "material": "Oak",
      "image": [
        "https://www.example.com/img/alder-chest-oak-16x9.jpg",
        "https://www.example.com/img/alder-chest-oak-4x3.jpg",
        "https://www.example.com/img/alder-chest-oak-1x1.jpg"
      ],
      "width": { "@type": "QuantitativeValue", "value": 60, "unitCode": "CMT" },
      "depth": { "@type": "QuantitativeValue", "value": 40, "unitCode": "CMT" },
      "height": { "@type": "QuantitativeValue", "value": 130, "unitCode": "CMT" },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/chests/alder-tall-chest?material=oak",
        "price": 1090.0,
        "priceCurrency": "EUR",
        "availability": "https://schema.org/BackOrder",
        "itemCondition": "https://schema.org/NewCondition"
      }
    }
  ]
}
```

Nous avons vérifié que le bloc s’ouvre sans erreur et que chaque propriété existe sur [schema.org](https://schema.org/ProductGroup), le dictionnaire commun sur lequel il s’appuie. Nous ne l’avons pas passé dans le test de Google : fais-le avec ta propre version avant de publier.

**Ce bloc vaut pour une seule page avec un sélecteur.** Si chaque finition a sa page, supprime la ligne `url` du groupe et répète le groupe sur chaque page. Décris en entier la finition que vend cette page, et cite les autres avec leur adresse seulement, comme dans [l’exemple de Google sur plusieurs pages](https://developers.google.com/search/docs/appearance/structured-data/product-variants?hl=fr).

Cinq règles à respecter quand tu le modifies :

- `name`, `image` et `offers`, avec un prix et une devise, sont ce que Google exige pour chaque finition.
- `sku` est ton propre code pour une finition. Il ne peut ni se répéter ni contenir d’espaces.
- `productGroupID` suit la même idée pour le meuble entier.
- Le prix, le stock et les dimensions doivent aussi être visibles sur la page. Les [règles générales](https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=fr) de Google interdisent d’y déclarer ce que l’acheteur ne peut pas voir.
- `width`, `depth` et `height` sont valides sur schema.org, mais la page de Google sur les fiches de marchand ne les cite pas. Ajoute-les pour la clarté et n’en attends rien.

Des données correctes rendent possible un résultat enrichi, avec le prix et le stock sous ton lien. Google précise qu’il ne le garantit pas.

### La liste de produits pour Google Shopping

Un flux est une liste de tes produits que tu envoies à Google Merchant Center, le service gratuit de Google pour les boutiques. Tu n’en as pas besoin pour apparaître dans les résultats de recherche. Il t’en faut un pour [l’onglet Shopping](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google?hl=fr).

Voici les champs que nous vérifierions en premier dans un flux de meubles, avec les règles des [spécifications des données produit](https://support.google.com/merchants/answer/7052112?hl=fr) de Google :

- **`item_group_id` et `item_group_title` :** le même code et le même nom pour toutes les finitions d’un meuble. Les fiches gratuites exigent le code pour tout produit avec des variantes.
- **`material` :** la finition elle-même, donc `noyer` sur un produit et `chêne` sur l’autre. La barre oblique sert à un meuble fait de plusieurs matières, comme `noyer/laiton`.
- **`image_link` :** la photo de cette finition, d’au moins 500 × 500 pixels. Google impose cette taille à partir du 31 janvier 2027.
- **`product_length`, `product_width` et `product_height` :** en cm ou en pouces, avec la même unité pour les trois.

Garde le même prix et le même stock dans le flux, sur la page et dans les données structurées. Merchant Center peut aussi [les corriger à partir de ta page](https://support.google.com/merchants/answer/3246284?hl=fr) quand ils diffèrent.

## Un modèle 3D aide-t-il le SEO d’un magasin de meubles ?

**Pas d’une façon que Google documente.** Aucune des pages de Google que nous avons lues pour ce guide ne dit qu’un modèle 3D améliore ta position. Ce qu’elles expliquent, c’est où un modèle peut apparaître et quel fichier il faut.

| Où                  | Ce que Google documente                                                                                            | Limites                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Données structurées | Un `3DModel` relié au produit avec `subjectOf`, comme dans l’exemple ci-dessus                                     | Un fichier `.glb` ou `.gltf`, et un modèle par produit                                                                 |
| Merchant Center     | Un champ facultatif, `virtual_model_link`                                                                          | Articles pour la maison et chaussures seulement, jusqu’à 15 Mo. L’examen par Google peut prendre jusqu’à deux semaines |
| Fiches gratuites    | La vue 3D, et la réalité augmentée (RA), qui place le meuble dans la pièce à travers l’appareil photo du téléphone | Seulement dans les pays ci-dessous                                                                                     |
| Annonces Shopping   | La vue 3D                                                                                                          | Pas de RA                                                                                                              |

**Dans quels pays ?** Les pages de Google se contredisent. Les spécifications des données produit et [la page consacrée au champ](https://support.google.com/merchants/answer/13674896?hl=fr) citent les États-Unis seulement. Le guide pour [afficher des produits en 3D](https://support.google.com/merchants/answer/13675100?hl=fr) cite les États-Unis, le Canada, l’Australie, le Japon et l’Inde.

Aucune des trois n’inclut l’Union européenne ni le Royaume-Uni. Si tu ne vends qu’en France ou en Europe, ne compte donc pas sur Google pour montrer ton modèle. Les pages se contredisent aussi sur les textures, les images qui recouvrent le modèle : reste à 2K, la plus stricte des deux limites.

Crée donc un modèle 3D pour la personne qui est déjà sur ta page et veut voir le dos du meuble, ou le meuble dans sa pièce. Si tu as le fichier, le relier dans les données structurées ne prend que quelques lignes de plus.

Les modèles d’exemple de notre propre site pèsent entre 0,3 et 4 Mo, bien en dessous de la limite de Google. Si le tien est plus lourd, voici [comment compresser un GLB](/fr/guides/compresser-glb).

Easy Render crée ce fichier GLB [à partir d’une seule photo du meuble](/fr/guides/comment-faire-un-modele-3d). Avec un compte gratuit et sans carte bancaire, tu vois d’abord neuf vues, et le modèle coûte {{renderCredits}} crédits, selon les [tarifs d’Easy Render](/fr/tarifs). Si tu ajoutes la largeur, la profondeur ou la hauteur dans l’onglet Taille, le fichier porte ces dimensions.

Pour choisir les meubles par lesquels commencer, lis [modèles 3D pour l’e-commerce](/fr/guides/modeles-3d-e-commerce). Pour voir comment un modèle s’affiche sur une fiche produit et s’ouvre en RA, lis [ajouter des modèles 3D à Shopify](/fr/guides/modeles-3d-shopify).

## Comment travailler le SEO local d’un magasin de meubles ?

Avec une fiche d’établissement complète et une bonne page pour chaque magasin ou showroom que tu as vraiment. Google dit que les résultats locaux dépendent surtout de [la pertinence, la distance et la proéminence](https://support.google.com/business/answer/7091?hl=fr) (ou popularité : à quel point ton magasin est connu), et que personne ne peut payer pour une meilleure place.

Tu ne peux rien changer à la distance : travaille les deux autres.

1. **Valide la fiche** et remplis l’adresse, les horaires avec les jours fériés, la catégorie et des photos récentes.
2. **Écris une page par magasin :** adresse, horaires, accès, parking, et les meubles qu’on peut y essayer ou ouvrir aujourd’hui.
3. **Demande le bon type de données.** Google veut le plus précis, et schema.org propose [`FurnitureStore`](https://schema.org/FurnitureStore). Le nom et l’adresse sont obligatoires.
4. **Marque les meubles vendus seulement en magasin** comme `InStoreOnly` dans la ligne `availability` de l’exemple ci-dessus.
5. **Réponds aux avis,** même aux bons. Google dit que des réponses utiles peuvent aider ton établissement à se démarquer.
6. **Demande les liens que tu mérites,** aux fabricants que tu distribues ou à un architecte d’intérieur avec qui tu travailles. Google dit que la proéminence dépend aussi du nombre de sites qui renvoient vers toi et du nombre d’avis reçus.

Ne crée pas une page pour chaque ville des environs. Les règles de Google sur le spam rangent les pages qui visent différentes villes pour ramener tout le monde au même endroit parmi les [pages satellites](https://developers.google.com/search/docs/essentials/spam-policies?hl=fr), un abus. Une seule page honnête, qui dit dans quelles villes tu livres, suffit.

## Quels problèmes reviennent, et comment les corriger ?

Voici les causes que nous vérifierions en premier. Le même symptôme peut en avoir d’autres.

| Ce que tu vois                                                             | Cause probable                                                                                                                                                 | Correction                                                                                                                                                                          |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Des milliers d’adresses connues, et de nouveaux produits absents de Google | Google visite tes combinaisons de filtres                                                                                                                      | Suivre dans l’ordre [la partie sur les filtres](#que-faire-des-filtres), `noindex` d’abord si ces pages sont déjà sur Google, et relier les nouveaux produits depuis leur catégorie |
| Des produits disparaissent après un changement de `robots.txt`             | Une règle touche aussi des produits ou des finitions                                                                                                           | Remettre l’ancien fichier, puis tester chaque règle sur le papier                                                                                                                   |
| Une seule finition apparaît dans Google                                    | Avec un sélecteur, cela peut être normal, car l’adresse principale n’a pas de finition. Ou bien la finition ne change pas l’adresse, ou la change après un `#` | Donner à chaque finition son adresse et sa propre entrée dans les données produit. Si les gens cherchent cette finition par son nom, lui donner sa page                             |
| La Search Console dit que Google a choisi une autre URL canonique          | Les menus, le sitemap et la canonique désignent des adresses différentes                                                                                       | Utiliser une seule adresse dans les trois                                                                                                                                           |
| Les données sont valides, mais il n’y a pas de résultat enrichi            | Des données valides le rendent possible, pas certain                                                                                                           | Vérifier que tout ce qu’elles contiennent est visible sur la page, puis attendre la prochaine visite                                                                                |
| « Données structurées non analysables »                                    | Une virgule manquante ou en trop, ou un guillemet courbe collé depuis un document                                                                              | Retester le bloc après chaque changement et le coller en texte brut                                                                                                                 |
| Google affiche un ancien prix                                              | Le flux, la page et les données sont mis à jour à des moments différents                                                                                       | Prendre les trois à la même source                                                                                                                                                  |
| Le modèle 3D n’apparaît pas sur Google                                     | Pays ou type de produit hors du programme, plus de 15 Mo, ou fichier privé                                                                                     | Vérifier le tableau de la partie 3D et ouvrir l’adresse du fichier dans une fenêtre de navigation privée                                                                            |

## Comment savoir si ton SEO fonctionne ?

Notre routine : chaque mois, le même jour, note trois nombres. Les produits que tu vends, ceux que Google a indexés (enregistrés, donc susceptibles d’apparaître dans les résultats) et les clics. Compare les 28 derniers jours aux 28 précédents, et aux mêmes semaines de l’an dernier si tu les as, car le meuble a ses saisons.

| Ce que tu vérifies                                                   | Où                                                                     | Si la réponse est mauvaise, fais ceci                                                    |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Les produits que tu vends sont-ils dans Google ?                     | **Inspection d’URL** pour tes dix meilleures ventes et cinq nouveautés | Introuvable : relie-le depuis sa catégorie. Autre canonique : compare les trois adresses |
| Des pages de filtres sont-elles dans Google ?                        | Cherche `site:yourshop.com` et repère les `?`                          | Reviens à la partie sur les filtres                                                      |
| Les données produit ont-elles des erreurs ?                          | **Fiches de marchand** et **Extraits produit**                         | Corrige le modèle de page ou le module, pas un produit à la fois                         |
| Une page est-elle beaucoup vue et peu cliquée ?                      | **Performances**, onglet **Pages**                                     | Réécris son titre, puis attends quelques semaines avant de juger                         |
| Les gens cherchent-ils quelque chose pour quoi tu n’as pas de page ? | **Performances**, onglet **Requêtes**                                  | Passe-le dans le tableau des catégories                                                  |
| Les photos amènent-elles des visiteurs ?                             | **Performances**, type de recherche **Image**                          | Commence par le texte alternatif et la photo principale de tes meilleures ventes         |

La Search Console a aussi un rapport sur l’indexation des pages. Google dit qu’un site de [moins de 500 pages](https://support.google.com/webmasters/answer/7440203?hl=fr) n’en a probablement pas besoin : une petite boutique peut s’en tenir aux deux premières lignes de ce tableau.

Si tout semble en ordre, ne change rien ce mois-là. Quand tu changes quelque chose, touche un seul modèle de page à la fois et note la date, sinon tu ne sauras pas ce qui a marché.

**Quand tu parles à une agence,** demande-lui par lequel de ces tableaux elle commencerait, et pourquoi. Google conseille de ne donner qu’un [accès en lecture seule](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr) pendant l’audit, et dit que personne ne peut garantir la première place.

## FAQ

### Combien de temps faut-il pour que le SEO d’un magasin de meubles agisse ?

Google donne des ordres de grandeur, pas une échéance. Certains changements prennent effet [en quelques heures, d’autres en plusieurs mois](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr), et il suggère d’attendre quelques semaines avant de juger. Une nouvelle visite sur une page modifiée peut prendre [de quelques jours à quelques semaines](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=fr).

### Le SEO et le marketing digital d’un magasin de meubles, est-ce la même chose ?

Non, le SEO en est une partie. Le marketing digital d’un magasin de meubles comprend aussi la publicité payante, l’e-mail et les réseaux sociaux, que ce guide laisse de côté. Nous commencerions par les pages de catégorie et de produit, car presque tout ce que tu fais ailleurs finit par y envoyer les gens.

### Puis-je faire le SEO de mon magasin de meubles sans agence ?

Oui, en grande partie : titres, textes de catégorie, noms des photos, textes alternatifs, fiche d’établissement et contrôle mensuel se font sans code. Demande à un développeur le `robots.txt`, les canoniques, les vrais liens et les données structurées. Google dit lui-même qu’une petite entreprise locale peut probablement faire [une bonne partie du travail](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr) seule.

### Ai-je besoin de Merchant Center si j’ai déjà des données structurées ?

Pas pour apparaître dans les résultats de recherche classiques, mais oui pour l’onglet Shopping. Google recommande d’utiliser les deux, car il peut les comparer entre eux. Si le temps manque, soigne d’abord les données structurées et envoie la liste de produits plus tard, avec les mêmes prix et le même stock que tes pages.
