---

group: "embed-3d-model"
topic: stores
title: "Comment intégrer un modèle 3D sur ton site web"
description: "Intègre un modèle 3D sur ton site avec un script et une balise : le code à copier, ce que permettent WordPress ou Wix, et que faire s’il ne s’affiche pas."
date: 2027-01-07
updated: 2027-01-07
author: Jorge Rodríguez
authorType: person
keyword: "intégrer un modèle 3d sur un site web"
cta: "Pas encore de GLB ? Importe une photo produit et regarde ses neuf vues gratuites avant de toucher à ta page."
---

Pour intégrer un modèle 3D sur ton site web, mets le fichier GLB en ligne à une adresse https publique, puis colle deux morceaux de code : un script qui charge une visionneuse et une balise qui pointe vers ton fichier. Tu les copies depuis cette page et tu changes quatre choses. Essaie d’abord sur une page en brouillon.

![Illustration d’un cadre photo vide en chêne, posé debout avec son chevalet au dos, une moitié en chêne et l’autre en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/embed-3d-model/hero.webp "Illustration, pas un résultat Easy Render : un cadre photo vide en chêne, moitié en bois fini, moitié en maillage 3D.")

## Que te faut-il avant de commencer ?

Vérifie trois choses avant de copier le moindre code. S’il t’en manque une, commence par là.

- **Un fichier GLB qui s’ouvre.** Dépose-le dans `easyrender.ai/3d-viewer`, notre visionneuse 3D gratuite (page en anglais), fais-le tourner et regarde les textures et le poids du fichier. Un fichier qui s’affiche mal là-bas s’affichera mal sur ta page. [Ce qu’est un fichier GLB](/fr/guides/fichier-glb) présente le format et ses défauts habituels.
- **Une page qui accepte les scripts.** Sur ton propre site, tu peux modifier le HTML. Avec un créateur de sites, cela dépend du forfait, et [le tableau plus bas](#comment-ajouter-un-modele-3d-sur-wordpress-wix-squarespace-ou-webflow) te dit lequel.
- **Un endroit pour le fichier.** Il lui faut une adresse publique qui mène au fichier lui-même, pas à une page de partage.

Si tu n’as qu’une photo du produit, il te faut d’abord le modèle. Easy Render construit un GLB à partir d’une seule photo produit, et tu peux en regarder neuf vues avant de payer, avec un compte gratuit, sans carte bancaire.

Le prix du modèle terminé est sur la page des [tarifs d’Easy Render](/fr/tarifs). [Comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare cette méthode avec les autres.

Sur Shopify, suis plutôt le guide pour [ajouter des modèles 3D à Shopify](/fr/guides/modeles-3d-shopify), et sur WooCommerce, [le guide du visualiseur 3D pour WooCommerce](/fr/guides/visualiseur-3d-woocommerce).

## Comment tester le modèle sans toucher à ton site ?

Commence par une page qui ne contient rien d’autre. Si le modèle marche ici et échoue ensuite sur ton site, tu sais que le fichier est bon et que le problème vient du site.

Crée un dossier et copies-y ton GLB sous le nom `model.glb`. Ouvre ensuite un éditeur de texte simple, colle ce code et enregistre-le dans le même dossier sous le nom `test.html`. Dans TextEdit, sur Mac, choisis d’abord **Format > Convertir au format Texte**.

```html Enregistre ce code sous le nom test.html, à côté de model.glb
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>Test du modèle 3D</title>
  <script type="module"
    src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
  </script>
  <style>
    body { margin: 0; }
    model-viewer {
      width: 100%;
      max-width: 640px;
      height: auto;
      aspect-ratio: 1 / 1;
    }
  </style>
</head>
<body>
  <model-viewer
    src="model.glb"
    alt="Mon modèle 3D"
    camera-controls
  ></model-viewer>
</body>
</html>
```

**Ne l’ouvre pas d’un double-clic.** Nous avons essayé dans Chromium et dans le moteur de Safari, et aucun modèle n’est apparu : les navigateurs interdisent à une page ouverte de cette façon de charger le modèle. La page doit venir d’un serveur web, et ton ordinateur peut en faire office.

1. Ouvre Terminal sur Mac ou PowerShell sur Windows. Tape `cd` suivi d’un espace, fais glisser le dossier dans la fenêtre et appuie sur Entrée.
2. Lance la commande ci-dessous. Sur Windows, tape `py` à la place de `python3`. Il te faut Python, un programme gratuit que ton ordinateur te proposera peut-être d’installer. Nous avons suivi ces étapes sur un Mac, pas sur Windows.
3. Ouvre `http://localhost:8000/test.html` dans ton navigateur. Quand tu as fini, appuie sur Ctrl+C dans le terminal.

```bash Commande à lancer depuis le dossier
python3 -m http.server
```

**Ça marche si** le modèle apparaît et tourne quand tu le fais glisser. Si tu préfères éviter le terminal, saute cette page de test et colle les deux morceaux ci-dessous dans une page en brouillon de ton site.

## Quel code HTML faut-il pour intégrer un modèle 3D dans ta page ?

La visionneuse s’appelle [model-viewer](https://modelviewer.dev/). C’est un composant gratuit de Google qui lit les fichiers GLB et glTF. Il lui faut deux morceaux de code, et le second a besoin de l’adresse de ton fichier : [mets donc d’abord le GLB en ligne](#ou-heberger-le-fichier-glb).

Si quelqu’un d’autre s’occupe de ton site, envoie-lui cette page et le fichier.

### Morceau 1 : le script et la taille, une fois par page

```html À coller une fois par page, au-dessus du premier modèle
<script type="module"
  src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js">
</script>
<style>
  model-viewer {
    width: 100%;
    max-width: 640px;
    height: auto;
    aspect-ratio: 1 / 1;
  }
</style>
```

Garde `type="module"` : sans lui, la visionneuse ne démarre pas. Garde aussi le numéro de version, pour qu’une nouvelle version ne change jamais ta page par surprise. Si tu gères ton propre serveur, les auteurs de model-viewer considèrent que l’option la plus sûre est d’[héberger le script toi-même](https://modelviewer.dev/docs/faq.html).

La partie style fixe la taille. Sans elle, la visionneuse se réduit à 300 × 150 pixels, comme sur la première image ci-dessous.

![Une fiche produit où la visionneuse 3D n’est qu’un petit cadre dans un coin de son emplacement](/blog/illustrations/embed-3d-model/no-size.webp "Illustration de la règle de taille, une vraie capture de notre page de test : sans la partie style, la visionneuse mesure 300 × 150 pixels.")
![La même fiche produit, avec la visionneuse 3D sur toute la largeur de sa colonne](/blog/illustrations/embed-3d-model/with-size.webp "Illustration de la règle de taille, une vraie capture de la même page : avec la partie style, la visionneuse remplit sa colonne.")

### Morceau 2 : la balise, là où le modèle doit apparaître

```html À coller là où le modèle doit apparaître
<model-viewer
  src="/models/oak-frame.glb"
  poster="/models/oak-frame.webp"
  alt="Cadre photo vide en chêne, avec un chevalet au dos"
  camera-controls
  ar
></model-viewer>
```

Voici ce même fichier dans la visionneuse, directement sur cette page. Le nôtre tourne tout seul et démarre de trois quarts ; la balise ci-dessus démarre de face et attend qu’on fasse tourner le modèle.

![Modèle 3D interactif d’un cadre photo vide en chêne, avec un chevalet au dos](/blog/models/oak-frame.glb "Réalisé avec un script Blender, pas avec Easy Render : le cadre en chêne du code ci-dessus, dans la visionneuse que tu t’apprêtes à coller.")

Change quatre choses et ne touche pas au reste :

1. **`src` :** l’adresse complète de ton GLB, qui commence par `https://`. La forme courte ci-dessus ne marche que si le fichier est sur le même site que la page.
2. **`poster` :** l’adresse complète de l’image d’attente, une image fixe du modèle affichée pendant que le GLB se charge. Tu n’en as pas encore ? Supprime la ligne pour l’instant.
3. **`alt` :** ce qu’est l’objet, pour les personnes qui utilisent un lecteur d’écran.
4. **`max-width`,** dans le morceau 1 : la largeur maximale de la visionneuse sur ta page.

**Ça marche si** tu vois d’abord l’image d’attente, puis le modèle, et qu’il tourne quand tu le fais glisser. Sur un téléphone, fais glisser ton doigt vers le haut sur la visionneuse et vérifie que la page défile toujours.

Les deux autres mots activent des fonctions. `camera-controls` permet de tourner le modèle et de zoomer. `ar` ajoute un bouton qui montre le modèle dans la pièce, sur les téléphones compatibles, d’après [la documentation de model-viewer](https://modelviewer.dev/docs/) ; pour ce guide, nous n’avons pas testé ce bouton sur de vrais téléphones.

[La réalité augmentée pour les meubles](/fr/guides/realite-augmentee-meubles) liste ce qu’il faut vérifier sur un iPhone et sur un téléphone Android.

## Où héberger le fichier GLB ?

Le plus simple, c’est ton propre site, sur le même domaine que la page : il n’y a alors aucune autorisation à régler. Dans le gestionnaire de fichiers de ton hébergeur, crée un dossier `models` à côté des autres fichiers de ton site et envoies-y le GLB. Son adresse devient `https://www.example.com/models/oak-frame.glb`.

Donne au fichier un nom sans espaces ni accents, comme `oak-frame.glb`, et retiens que `Oak-Frame.glb` est un autre fichier sur beaucoup de serveurs.

Avant d’utiliser une adresse, ouvre-la dans une fenêtre de navigation privée. Le navigateur doit télécharger le fichier. S’il affiche une page d’aperçu avec un bouton de téléchargement, c’est un lien de partage, et la visionneuse ne peut pas s’en servir.

Si le fichier est sur un autre domaine, le serveur de ce domaine doit indiquer que ton site a le droit de le lire. Cette autorisation s’appelle CORS, et les navigateurs l’exigent.

La commande suivante la vérifie, avec ton site et ton fichier. Écris l’adresse de ton site exactement comme le navigateur l’affiche, avec ou sans `www`. Sur Windows, tape `curl.exe` à la place de `curl`.

```bash À lancer dans un terminal, avec tes deux adresses
curl -sI -H "Origin: https://www.example.com" https://files.example.com/frame.glb
```

Cherche `200` sur la première ligne, puis une ligne qui commence par `access-control-allow-origin`, suivi de `*` ou de ton site. Si cette seconde ligne manque, envoie ce message à la personne qui gère le serveur :

> Merci d’ajouter l’en-tête `Access-Control-Allow-Origin: https://www.example.com` aux fichiers .glb du dossier /models/. Mon site web doit les charger depuis un autre domaine.

Sur Amazon S3, tu fais ce réglage toi-même, dans la section CORS du bucket, et la [FAQ de model-viewer](https://modelviewer.dev/docs/faq.html) donne le texte à coller. Si tu ne peux rien changer sur le serveur, utilise la page en iframe décrite plus bas : elle garde la page et le fichier au même endroit.

## Comment garder une page rapide ?

Nous avons mesuré une page avec un vase ancien en terre cuite de 14 590 triangles, dans Chromium, depuis un serveur sur notre propre ordinateur. Tes chiffres seront différents, mais les proportions restent parlantes : la visionneuse pèse presque autant que le modèle.

| Ce que le navigateur télécharge     | Poids      | Quand                                        |
| ----------------------------------- | ---------- | -------------------------------------------- |
| Script de la visionneuse, compressé | 289 Ko     | À l’ouverture de la page                     |
| Image d’attente                     | 52 Ko      | À l’ouverture de la page                     |
| GLB                                 | 308 Ko     | Quand le visiteur approche de la visionneuse |
| **Total**                           | **649 Ko** |                                              |

![L’ordre des requêtes : la page, le script de la visionneuse et l’image d’attente sont demandés à l’ouverture de la page, et le GLB seulement quand le visiteur approche de la visionneuse](diagram:embed-request-order "Schéma : ce que le navigateur demande, et quand. Un visiteur qui ne descend jamais jusqu’à la visionneuse ne télécharge jamais le modèle.")

Avec la visionneuse placée loin en bas, l’ouverture de la page a coûté 341 Ko, et le GLB n’a été demandé que lorsque nous sommes arrivés à sa hauteur. C’est le [comportement par défaut de la visionneuse](https://modelviewer.dev/docs/), tu n’as donc rien à ajouter. Si elle est en haut de la page, tout se charge en même temps.

Évite `loading="eager"`, qui télécharge le modèle tout de suite.

Trois habitudes gardent la page légère :

- **Tire l’image d’attente de la visionneuse elle-même.** Ouvre ta page de test, fais une capture du modèle avant de le tourner et recadre-la en carré. Elle correspond alors à la première vue, et rien ne saute quand le modèle prend le relais.
- **Allège d’abord un GLB trop lourd.** [Compresser un GLB](/fr/guides/compresser-glb) montre comment faire sans perdre les détails sur lesquels on zoome.
- **Mets une seule visionneuse par fiche produit.** Sur une page qui liste beaucoup de produits, montre des photos et garde la 3D pour les fiches produit.

## Comment ajouter un modèle 3D sur WordPress, Wix, Squarespace ou Webflow ?

Nous n’avons pas essayé ces cinq services avec un compte. Cette partie vient de la documentation de chaque entreprise, lue le 24 décembre 2026 : vérifie ce que permet ton forfait avant de payer pour un forfait supérieur.

| Plateforme                   | Que faire                                                            | Où va le code                                                                                                                                                                                                                                                                                                                          | Où va le GLB                                                                                                                                                                                                                                                                                                                            |
| ---------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WordPress chez ton hébergeur | Colle les deux morceaux                                              | Un [bloc HTML personnalisé](https://wordpress.org/documentation/article/custom-html/) : clique sur **Modifier en HTML** et colle les deux morceaux dans le panneau HTML, pas dans ceux de CSS ou de JavaScript. Ton compte doit avoir le droit `unfiltered_html`, sinon WordPress retire les scripts et les iframes à l’enregistrement | Le GLB n’est pas dans [la liste par défaut de WordPress](https://github.com/WordPress/WordPress/blob/master/wp-includes/functions.php). Envoie-le avec le gestionnaire de fichiers de ton hébergeur, ou autorise-le avec une extension                                                                                                  |
| WordPress.com                | Colle les deux morceaux, avec un forfait payant                      | Un [bloc HTML personnalisé](https://wordpress.com/fr/support/editeur-wordpress/blocs/bloc-html-personnalise/). Le forfait ne suffit pas : les fonctionnalités d’hébergement doivent être actives, ce qui demande d’installer au moins une extension                                                                                    | Absent des [types de fichiers acceptés](https://wordpress.com/fr/support/types-fichiers-acceptes/). Une extension peut en ajouter d’autres                                                                                                                                                                                              |
| Wix                          | Colle les deux morceaux dans l’iframe de Wix                         | **Ajouter des éléments > Code d’intégration > Intégrations populaires > HTML intégré**, les deux morceaux dans le même champ. Wix [affiche ton code dans une iframe](https://support.wix.com/fr/article/%C3%A9diteur-wix-int%C3%A9grer-un-site-ou-un-widget), avec des adresses https uniquement                                       | Son gestionnaire de médias accepte les [fichiers .glb jusqu’à 25 Mo](https://support.wix.com/fr/article/wix-media-types-et-tailles-des-fichiers-m%C3%A9dia-pris-en-charge). Récupère l’adresse avec [**Plus d’actions > Copier l’URL**](https://support.wix.com/fr/article/wix-media-retrieving-the-url-of-a-file-in-the-media-manager) |
| Squarespace                  | Colle les deux morceaux, avec le forfait Essentiel, Plus ou Advanced | Un [bloc Code](https://support.squarespace.com/hc/fr-fr/articles/206543167) avec **Mode** réglé sur HTML. Si tu ne le vois pas une fois connecté, clique sur **Aperçu en mode sécurisé**                                                                                                                                               | [La plupart des types de fichiers, jusqu’à 20 Mo](https://support.squarespace.com/hc/fr-fr/articles/205813928). La page ne cite pas le GLB                                                                                                                                                                                              |
| Webflow                      | Colle les deux morceaux et héberge le GLB ailleurs                   | Un [élément Code Embed](https://webflow.com/updates/increased-custom-code-character-limit). [Le forfait gratuit ne comprend pas le code personnalisé](https://webflow.com/fr/pricing)                                                                                                                                                  | Le GLB n’est pas parmi [les fichiers acceptés](https://developers.webflow.com/data/docs/working-with-assets) : l’autre serveur doit donc autoriser CORS                                                                                                                                                                                 |

Pour Wix et Squarespace, les pages que nous avons lues ne disent pas si l’adresse d’un fichier importé autorise d’autres domaines. Teste-la avec la commande `curl` avant de construire la page autour.

Sur WordPress, une extension comme [3D Viewer](https://wordpress.org/plugins/3d-viewer/) peut remplacer les deux morceaux ; nous ne l’avons pas testée non plus.

Dans les cinq cas, avance dans cet ordre : une page en brouillon, puis une page publiée vers laquelle aucun lien ne mène, puis une fenêtre de navigation privée, puis ton téléphone.

### Quand utiliser plutôt une page en iframe ?

Une iframe est une fenêtre dans ta page qui en montre une autre. Sers-t’en quand ton créateur de sites accepte une iframe ou une adresse web mais pas un script, ou quand le serveur de ton GLB ne veut pas donner l’autorisation CORS.

Envoie `test.html` et `model.glb` dans le même dossier, chez n’importe quel hébergeur web en https. La page et le fichier partagent alors un domaine, et aucune autorisation n’est nécessaire. Colle ensuite ceci dans ton créateur de sites, avec ta propre adresse :

```html À coller dans ton créateur de sites, avec ta propre adresse
<iframe
  src="https://files.example.com/frame/test.html"
  title="Cadre photo en chêne en 3D"
  allow="xr-spatial-tracking; fullscreen"
  style="width: 100%; max-width: 640px; aspect-ratio: 1 / 1; border: 0"
></iframe>
```

Il y a deux conditions. L’hébergeur doit laisser d’autres sites afficher ses pages dans un cadre, sinon tu n’obtiens qu’un rectangle vide. Et si tu ajoutes `ar` à cette page, la ligne `allow` compte : d’après la documentation, l’AR dans le navigateur demande [cette autorisation et le https](https://modelviewer.dev/examples/augmentedreality/index.html).

Si tu n’as pas d’hébergement et aucune envie d’en gérer un, une visionneuse hébergée te donne une iframe toute prête, avec les règles et la marque de ce service. [Notre comparatif de Sketchfab et de ses alternatives](/fr/guides/alternatives-a-sketchfab) t’aide à en choisir une.

## Pourquoi le modèle 3D ne s’affiche-t-il pas ?

Pars de ce que voit un visiteur, puis lis la console du navigateur, là où s’affichent les messages d’erreur.

- **Chrome ou Edge :** fais un clic droit sur la page, choisis **Inspecter** et ouvre l’onglet **Console**.
- **Safari :** dans **Réglages > Avancés**, coche **Afficher les fonctionnalités pour les développeurs web**, puis choisis **Développement > Afficher la console JavaScript**.
- **Firefox :** appuie sur Ctrl+Maj+K, ou sur Cmd+Option+K sur Mac.

Recharge la page avec la console ouverte. Nous avons cassé exprès une page de test dans Chromium 158 et dans le moteur de Safari 17.6, une panne à la fois, et voici les messages obtenus. Nous n’avons pas testé Firefox, dont la formulation peut différer.

### Tu vois une image fixe qui ne tourne jamais

L’image d’attente s’est chargée, pas le GLB. C’est la panne la plus facile à manquer, parce que la page a l’air terminée.

| Message dans Chromium    | Message dans Safari      | Ce qui s’est passé                                 | Solution                                                             |
| ------------------------ | ------------------------ | -------------------------------------------------- | -------------------------------------------------------------------- |
| `blocked by CORS policy` | `Load failed`            | Le GLB est sur un autre domaine, sans autorisation | Ajoute l’en-tête, ou déplace le fichier sur ton propre domaine       |
| `responded with 404`     | `responded with 404`     | Aucun fichier à cette adresse                      | Ouvre l’adresse de `src` seule. Vérifie le dossier et les majuscules |
| `Unexpected token '<'`   | `Unrecognized token '<'` | L’adresse renvoie une page web, pas le fichier     | Remplace le lien de partage par l’adresse directe du GLB             |

S’il n’y a aucune erreur, le modèle s’est sans doute chargé et il manque seulement `camera-controls` dans sa balise : c’est ce qui permet de le faire tourner.

### Tu ne vois rien du tout

Le plus souvent, le script n’a pas démarré : il n’y a donc ni visionneuse ni image d’attente. Si ta balise n’a pas d’image d’attente, les pannes du tableau ci-dessus laissent elles aussi un espace vide.

| Message dans Chromium                         | Message dans Safari           | Ce qui s’est passé                               | Solution                                                                          |
| --------------------------------------------- | ----------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------- |
| `Unexpected token 'export'`                   | `Unexpected keyword 'export'` | Il manque `type="module"`                        | Recopie le morceau 1 en entier                                                    |
| `Expected a JavaScript-or-Wasm module script` | Non relevé                    | Ton serveur envoie le script comme du texte brut | Utilise l’adresse de Google du morceau 1, ou sers le fichier en `text/javascript` |
| Une erreur qui mentionne `file`               | `Load failed`                 | Tu as ouvert la page d’un double-clic            | Utilise le serveur local du test décrit plus haut                                 |

S’il n’y a aucun message, fais un clic droit sur la page, choisis **Afficher le code source de la page** (le libellé change un peu dans Edge et Firefox) et cherche `model-viewer`. S’il n’y est pas, ton site a supprimé le code.

### Tu vois une visionneuse minuscule

La partie style du morceau 1 manque, ou ton site l’a retirée. Mets la taille dans la balise elle-même : `style="width: 100%; height: auto; aspect-ratio: 1 / 1"`.

### Le code a disparu à l’enregistrement

Ton compte ou ton forfait n’autorise pas les scripts.

- **WordPress :** demande à un administrateur d’enregistrer le bloc.
- **WordPress.com :** vérifie que les fonctionnalités d’hébergement sont actives, pas seulement le forfait payant.
- **Ailleurs :** si les iframes restent et que les scripts disparaissent, utilise la page en iframe.

### Tu vois l’ancien modèle

Le navigateur a gardé une copie de l’ancien fichier sous le même nom. Envoie le nouveau sous le nom `oak-frame-v2.glb` et change le `src`. Renommer va plus vite que demander à chaque visiteur de vider son cache.

### Ça marche chez toi, mais pas chez tes visiteurs

Le fichier ou la page ne s’ouvre qu’avec ton compte, ou une adresse commence par `http://` au lieu de `https://`. Ouvre la page et l’adresse du GLB dans une fenêtre de navigation privée.

Une piste à écarter : le type de fichier que ton serveur annonce pour le GLB. Le type officiel est [model/gltf-binary](https://www.iana.org/assignments/media-types/model/gltf-binary), mais dans notre test, le modèle s’est quand même chargé dans les deux moteurs quand le serveur envoyait le mauvais. Regarde d’abord les messages ci-dessus.

### Comment le savoir avant tes clients ?

Quand un GLB ne se charge pas, l’image d’attente reste en place et personne ne te prévient. Ce script ajoute une ligne de texte sous chaque visionneuse concernée. Il s’appuie sur l’[événement d’erreur de model-viewer](https://modelviewer.dev/docs/).

```html À coller une fois, après le dernier modèle de la page
<script>
  document.querySelectorAll('model-viewer').forEach((viewer) => {
    viewer.addEventListener('error', (event) => {
      if (event.detail.type !== 'loadfailure') return;
      const note = document.createElement('p');
      note.textContent = 'La vue 3D est indisponible pour le moment.';
      viewer.after(note);
    });
  });
</script>
```

Pour vérifier qu’il fonctionne, change une lettre dans le `src` d’une page en brouillon. La ligne doit apparaître sous l’image.

## FAQ

### Comment intégrer une visionneuse 3D sur mon site web ?

Mets le GLB en ligne à une adresse https publique, puis colle une fois le script de model-viewer et place sa balise là où le modèle doit apparaître. Indique ton fichier dans `src` et donne une largeur à la visionneuse dans la partie style. Essaie sur une page en brouillon, en navigation privée, avant de publier.

### Peut-on intégrer un GLB sans écrire de code ?

Tu n’as rien à écrire, mais tu dois coller un peu de code. Les deux morceaux de ce guide sont prêts à copier, et tu changes quatre valeurs. Si ton créateur de sites n’accepte aucun code, prends une visionneuse hébergée qui te donne un lien, et envoie tes visiteurs vers cette page.

### Faut-il un fichier USDZ pour l’iPhone ?

Pas pour montrer le modèle sur la page, où un GLB suffit. Pour l’AR sur iPhone, la documentation dit que la visionneuse fabrique un USDZ à partir de ton GLB quand on appuie sur le bouton, et que tu peux fournir le tien avec `ios-src`. [Ce qu’est un fichier USDZ](/fr/guides/fichier-usdz) explique quand cela vaut la peine.

### Les visiteurs peuvent-ils changer la taille du modèle en AR ?

Oui, par défaut ils peuvent l’agrandir ou le réduire en pinçant l’écran, d’après la documentation de la visionneuse. Ajoute `ar-scale="fixed"` à la balise pour l’empêcher et garder la taille enregistrée dans le fichier. Vérifie d’abord cette taille : un fichier enregistré dans les mauvaises unités n’aura pas la bonne taille dans la pièce non plus.

### Un modèle 3D ralentit-il ma page ?

Il ajoute du poids, mais presque la moitié peut attendre si la visionneuse est plus bas. Dans notre test, la page a demandé 341 Ko pour la visionneuse et son image d’attente, et le modèle de 308 Ko n’a été demandé qu’à l’approche de la visionneuse. Compresse le GLB et garde une seule visionneuse par page.
