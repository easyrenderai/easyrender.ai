---

group: "chatgpt-3d-model"
topic: making
title: "ChatGPT peut-il créer un modèle 3D ? Ce qui marche"
description: "Oui, de trois façons : du code, une image de référence ou un outil 3D connecté. Ce que ChatGPT, Claude et Gemini savent faire, avec un prompt à copier."
date: 2027-01-05
updated: 2027-01-05
author: Jorge Rodríguez
authorType: person
keyword: "chatgpt 3d"
cta: "Ton produit existe déjà ? Laisse le script de côté : importe une photo et regarde ses neuf vues gratuites."
---

Oui, ChatGPT peut créer un modèle 3D de trois façons : en écrivant du code qui construit la forme, en dessinant une image de référence qu’un autre outil transforme en 3D, ou en utilisant un outil 3D que tu connectes. Le code convient aux objets simples aux dimensions connues. Pour un produit qui existe déjà, pars d’une photo.

![Illustration d’une toupie en bois debout sur sa pointe, une moitié en érable tourné et l’autre en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/chatgpt-3d-model/hero.webp "Illustration, pas un résultat Easy Render : une toupie en bois, moitié finie, moitié maillage 3D.")

## ChatGPT peut-il créer un modèle 3D qui s’ouvre ailleurs ?

Oui, mais ce que tu reçois dépend de la méthode. Avec du code, tu obtiens un script, et le fichier 3D n’apparaît que lorsqu’un programme l’exécute. Un dessin reste une image plate, qu’un autre outil doit transformer en modèle, alors qu’un outil connecté te renvoie le modèle lui-même.

Deux questions suffisent pour choisir :

- **Peux-tu décrire l’objet avec des cylindres, des boîtes et des dimensions ?** Demande du code.
- **Existe-t-il, et peux-tu le prendre en photo ?** Utilise un outil connecté, ou importe toi-même la photo dans un outil qui transforme une image en 3D.

Si tu réponds non aux deux, ton objet n’est encore qu’une idée. C’est là que le dessin est utile. Si tu l’as déjà dessiné à la main, regarde [comment numériser le croquis et le passer en 3D](/fr/guides/croquis-en-modele-3d).

![Une même demande faite à un assistant mène à trois méthodes : du code qu’un programme exécute pour créer un fichier 3D, une image de référence qu’un autre outil transforme en modèle 3D, et un outil 3D connecté qui renvoie le modèle](diagram:assistant-3d-routes "Schéma, pas une capture d’écran : la même demande, et ce que tu as en main au bout de chaque méthode.")

Quelle que soit la méthode, le test de réussite est le même. Le fichier s’ouvre dans une visionneuse hors du chat, il tourne, et son nombre de triangles est supérieur à zéro. L’image d’un tabouret échoue sur les trois points.

## Que savent faire ChatGPT, Claude et Gemini aujourd’hui ?

Ce tableau s’appuie sur les pages officielles de chaque entreprise, lues le 26 décembre 2026. « Non trouvé » veut dire que ces pages n’en parlent pas, pas que c’est impossible. Les offres et les exports changent souvent : ouvre la page en lien avant de payer.

|                                    | ChatGPT                                                                                                                                                                                                           | Claude                                                                                                                                                                             | Gemini                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| De la 3D à faire tourner à l’écran | Oui, dans Espace ChatGPT, « Space » en anglais (Plus, Pro, Business, Enterprise), dont les pages peuvent contenir [un modèle 3D à explorer](https://help.openai.com/fr-fr/articles/6825453-chatgpt-release-notes) | Oui, dans 3D Builds. Il crée aussi [des pages HTML et React](https://support.claude.com/fr/articles/12111783-create-and-edit-files-with-claude), qui peuvent contenir une scène 3D | Oui, [des modèles interactifs dans le chat](https://workspaceupdates.googleblog.com/2026/08/generate-interactive-simulations-and-models-in-the-Gemini-app.html)                                                                                                                                                                                              |
| Export intégré d’un fichier 3D     | Non trouvé                                                                                                                                                                                                        | [3D Builds](https://support.claude.com/fr/articles/19151300-get-started-with-claude-3d-builds), en bêta avec Pro, Max et Ultra : STL, 3MF et STEP                                  | Non confirmé à ce jour. En février 2026, Google annonçait que [Deep Think](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/) pouvait transformer un croquis en fichier pour l’impression 3D ; sa [page actuelle sur les modèles](https://support.google.com/gemini/answer/18648722?hl=fr) ne cite pas Deep Think |
| Images de référence                | Oui, [avec toutes les offres](https://help.openai.com/fr-fr/articles/11084440-images-in-chatgpt)                                                                                                                  | Non trouvé                                                                                                                                                                         | Oui, [jusqu’à quatre par prompt](https://support.google.com/gemini/answer/14286560?hl=fr), ou dix avec AI Pro ou Ultra                                                                                                                                                                                                                                       |
| Outils 3D prêts à l’emploi         | Des plugins, comme [Meshy 3D](https://chatgpt.com/plugins/meshy), avec un compte Meshy                                                                                                                            | Des connecteurs, comme [celui de Blender](https://claude.com/fr/marketplace/plugins/blender), qui demande un module complémentaire dans Blender                                    | Non trouvé dans la [liste des applications connectées](https://support.google.com/gemini/table/17434654?hl=fr) de Google                                                                                                                                                                                                                                     |
| Ton propre outil, ajouté par URL   | [Business et Enterprise/Edu](https://help.openai.com/fr-fr/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), sur le web                                                                                | [Toutes les offres](https://support.claude.com/fr/articles/11175166), avec un seul connecteur personnalisé dans l’offre gratuite                                                   | [Comptes personnels](https://support.google.com/gemini/answer/17209137?hl=fr), dès 18 ans, aux États-Unis, en anglais, avec le réglage « Historique » activé                                                                                                                                                                                                 |

Nous n’avons pas testé les trois côte à côte, donc ce guide ne les classe pas. Le tableau te dit ce que ton offre te permet d’essayer. La section suivante fonctionne avec n’importe quel assistant qui écrit du code.

## Comment obtenir un fichier 3D à partir de code ?

Il te faut deux programmes : l’assistant, qui écrit le script, et Blender, qui l’exécute. Blender est [gratuit et open source](https://github.com/blender/blender), et s’installe depuis [blender.org](https://www.blender.org/download/). Ici, l’assistant ne touche jamais à ton ordinateur : tu copies son script dans un fichier et tu le lances toi-même.

1. **Choisis un objet fait de formes simples.** Un tabouret, une étagère, une boîte ou un pot tout simple conviennent. Un fauteuil rembourré, non : personne ne sait décrire ses plis avec des chiffres.
2. **Donne les dimensions, les unités et le niveau du sol.** Colle ce prompt en changeant l’objet : `Write a Blender 5.2 Python script that builds a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards. Use metres. One oak material. Put the lowest point exactly at Z = 0. Export a GLB to the path given after "--". Print triangle count, bounding box, lowest point and file size.` Il est en anglais parce que c’est la version que nous avons testée ; pour la suite, tu peux écrire en français.
3. **Lis le script avant de le lancer.** Il doit créer des formes et écrire un seul fichier. S’il télécharge quelque chose, supprime des dossiers ou demande une clé, ne le lance pas. Le nôtre faisait 265 lignes : si tu n’arrives pas à suivre le tien, demande à l’assistant d’expliquer chaque ligne qui lit, écrit ou télécharge quelque chose.
4. **Enregistre-le en texte brut.** Crée un dossier vide et enregistres-y le script sous le nom `stool.py`. Dans TextEdit, sur Mac, choisis d’abord **Format > Convertir au format Texte**.
5. **Ouvre un terminal dans ce dossier.** Ouvre Terminal sur Mac ou PowerShell sur Windows, tape `cd` suivi d’un espace, fais glisser le dossier dans la fenêtre et appuie sur Entrée.
6. **Lance-le.** Sur Mac : `/Applications/Blender.app/Contents/MacOS/Blender --background --factory-startup --python-exit-code 1 --python stool.py -- "$PWD/stool.glb"`
7. **Vérifie ces cinq chiffres :** plus de zéro triangle, 0,320 m de largeur et de profondeur, ou un peu plus car les pieds peuvent dépasser (chez nous : 0,320 et 0,342), 0,450 m de hauteur et un point le plus bas à 0. Ouvre ensuite `easyrender.ai/3d-viewer`, notre visionneuse 3D gratuite (page en anglais, qui fonctionne dans ton navigateur), déposes-y le GLB, tourne-le et regarde dessous.
8. **Demande une seule correction à la fois,** avec l’un des deux messages ci-dessous.

Si le script s’arrête sur une erreur, envoie-la en entier, sans la résumer, avec ta version exacte de Blender. C’est ce qui a débloqué le nôtre, et tu peux écrire ceci :

> Le script s’est arrêté et n’a créé aucun fichier. J’utilise Blender 5.2.3 LTS. Corrige la cause, ne change rien d’autre et renvoie-moi le script complet. Voici tout ce que le terminal a affiché : (colle le texte ici)

S’il va jusqu’au bout mais qu’un chiffre est faux, dis ce que tu attendais et ce que tu as obtenu. Ce message est un exemple, mets-y tes propres chiffres :

> Le point le plus bas est à -0.0018 m alors qu’il devrait être à 0. Coupe le bas des pieds bien à plat à Z = 0 et garde le dessus de l’assise à 0.450 m. Ne change rien d’autre. Affiche de nouveau les cinq chiffres.

Si la troisième version ne passe toujours pas les cinq contrôles, change de méthode.

Sur Windows, commence la commande par `& "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"` et garde le reste tel quel. Vérifie que ce chemin correspond à ton installation. Nous ne l’avons lancée que sur Mac.

Dans la commande, `--background` évite d’ouvrir une fenêtre, et `--factory-startup` ignore ta scène de démarrage enregistrée : le résultat ne dépend donc pas de tes réglages.

### Et si tu n’as pas Blender ?

Demande d’abord à l’assistant d’exécuter le code lui-même et de te donner le GLB. ChatGPT [peut exécuter du Python](https://help.openai.com/fr-fr/articles/8437071-data-analysis-with-chatgpt) et Claude [peut créer des fichiers](https://support.claude.com/fr/articles/12111783-create-and-edit-files-with-claude), mais aucune des deux pages ne parle de GLB et nous ne l’avons pas testé. Si aucun téléchargement n’apparaît, passe par une page web.

Three.js, une bibliothèque qui affiche de la 3D dans le navigateur, possède [un exportateur qui écrit des fichiers GLB](https://threejs.org/docs/pages/GLTFExporter.html). La page charge Three.js depuis internet, il te faut donc une connexion.

1. **Demande la page.** `Write one HTML page that uses Three.js to build a round three-legged stool. Seat 320 mm across and 30 mm thick, total height 450 mm, legs tapered and splayed outwards, lowest point at zero. Work in metres. Let me turn it with the mouse, and add a button that downloads it as a GLB with GLTFExporter, binary set to true.`
2. **Enregistre la réponse en texte brut, sous le nom** `stool.html`, et ouvre-la dans ton navigateur.
3. **Clique sur le bouton** et ouvre le GLB dans une autre visionneuse.

Chez nous, ce prompt a marché du premier coup dans Chromium, là aussi en une seule tentative et avec le même modèle que pour le test Blender ci-dessous. Le tabouret tournait, et le bouton a téléchargé un GLB de 0,320 × 0,342 × 0,450 m, avec 4 128 triangles et 95 560 octets.

Avec Claude Pro, Max ou Ultra, 3D Builds ne te demande aucun code, mais il exporte en STL, 3MF ou STEP, pas en GLB. Active la création de fichiers dans **Paramètres > Capacités**, demande 3D Builds par son nom avec tes dimensions, puis passe par **Partager > Exporter**. Selon Anthropic, une première conception [prend généralement plusieurs minutes](https://support.claude.com/fr/articles/19151300-get-started-with-claude-3d-builds).

### Quel type de code demander ?

| Tu demandes            | Tu obtiens                                                                    | Utile pour                                             | Ça coince quand                                                                                                                    |
| ---------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Du Python pour Blender | Un GLB, FBX, OBJ ou fichier Blender                                           | Un objet avec un matériau, destiné à une page web      | Tu n’as pas Blender, ou la forme est organique                                                                                     |
| Un script OpenSCAD     | Un solide que tu modifies en changeant des chiffres, enregistré en STL ou OFF | Des pièces techniques dont les dimensions vont changer | Tu cherches un rendu de produit : [son propre site](https://openscad.org/about.html) dit qu’il vise la CAO, pas le côté artistique |
| Une page Three.js      | Une scène dans le navigateur                                                  | Une démo rapide, ou un modèle sans rien installer      | Tu oublies de demander le bouton d’export                                                                                          |

Si le modèle est destiné à une page web, demande un GLB : il garde la forme et le matériau dans un seul fichier. [Ce que contient un fichier GLB](/fr/guides/fichier-glb) explique comment en ouvrir un et le contrôler.

## Qu’a donné ce prompt quand nous l’avons testé ?

Nous avons donné le prompt de l’étape 2, mot pour mot, à Claude Opus 5.6 dans Claude Code, en lui demandant de répondre d’un seul jet, sans rien exécuter ni chercher. C’était une seule tentative, sans ChatGPT ni Gemini : elle ne compare donc pas les assistants. Nous avons lancé chaque script dans Blender 5.2.3 LTS sur Mac.

La version 1 s’est arrêtée sur `RuntimeError: internal error setting the array`, sans créer de fichier. Le script lisait deux fois une liste qui ne peut être lue qu’une fois. Nous avons collé l’erreur complète et la version de Blender : la version 2 a remplacé une ligne par deux et passé les cinq contrôles.

| Contrôle                  | Demandé           | Version 1                   | Version 2                                                          |
| ------------------------- | ----------------- | --------------------------- | ------------------------------------------------------------------ |
| Fichier                   | Un GLB            | Aucun, arrêt sur une erreur | 105 088 octets                                                     |
| Largeur de l’assise       | 0,320 m           | Pas de fichier              | 0,320 m                                                            |
| Profondeur, pieds compris | Non précisé       | Pas de fichier              | 0,342 m                                                            |
| Hauteur                   | 0,450 m           | Pas de fichier              | 0,450 m                                                            |
| Point le plus bas         | 0                 | Pas de fichier              | 0,000 m                                                            |
| Triangles                 | Non précisé       | Pas de fichier              | 2 864                                                              |
| Matériau                  | Un seul, en chêne | Pas de fichier              | Un seul, avec une texture de veinage que personne n’avait demandée |

![Illustration d’un tabouret rond en chêne à trois pieds fuselés et inclinés vers l’extérieur, rendu à partir du modèle créé par la version 2 du script](/blog/illustrations/chatgpt-3d-model/stool.webp "Illustration, pas un résultat Easy Render : le tabouret de la version 2, construit par un script et rendu dans Blender.")

Dans ce test, toutes les dimensions demandées sont exactes, même les 30 mm de l’assise, et il suffit de changer un chiffre pour en modifier une. La surface, c’est autre chose. Le script a dessiné son propre veinage : le modèle ressemble à du chêne en général, pas à ton tabouret, avec ses nœuds, son usure et ses assemblages.

![Modèle 3D interactif d’un tabouret rond en chêne à trois pieds, créé par un script Python](/blog/models/chatgpt-stool.glb "Fait avec du code, pas avec Easy Render : le tabouret de la version 2, 2 864 triangles et une texture dessinée par le script. Fais-le glisser pour le tourner et regarder dessous.")

### Pourquoi le prompt parle-t-il du sol ?

Un script précédent, plus simple, écrit lui aussi par Claude, laissait les pieds 1,8 mm sous le sol. Chaque pied se terminait par un disque plat, et l’inclinaison faisait descendre le bord intérieur de ce disque. Remonter tout le tabouret a réglé ce problème, mais l’a laissé 2 mm trop haut : revérifie la hauteur après chaque correction.

![Illustration du bas d’un pied de tabouret dans deux états : d’abord le bord intérieur sous la ligne du sol, puis ce même bord posé sur le sol](/blog/illustrations/chatgpt-3d-model/stool-foot.webp "Illustration, pas un résultat Easy Render : un pied du script précédent, 1,8 mm sous le sol puis posé dessus, avec le sol en coupe pour montrer le bas du pied.")

## Quand une image de référence suffit-elle ?

Passe par une image dessinée quand l’objet n’est encore qu’une idée et que tu veux le voir en 3D avant que quelqu’un le fabrique. L’image n’est que le point de départ. Il te faut ensuite un outil qui transforme une image en 3D pour obtenir un modèle.

1. **Demande un seul objet, en entier.** `Une photo produit d’un tabouret rond en chêne à trois pieds, vue de trois quarts, légèrement en plongée, objet entier dans le cadre, fond clair uni, lumière douce et uniforme, sans texte.`
2. **Demande les autres côtés en modifiant cette image.** `Montre le même tabouret vu de dos. Garde exactement les mêmes pieds, le même bord d’assise et le même bois.` Si tu repars de zéro à chaque image, tu obtiens un nouveau tabouret à chaque fois.
3. **Compare les détails qui caractérisent l’objet.** Compte les pieds, puis vérifie les poignées, les coutures et les épaisseurs d’une vue à l’autre.
4. **Si les vues ne concordent pas, ne garde que la meilleure.** Donner à l’outil 3D des vues qui se contredisent, c’est lui demander de construire deux objets à la fois.
5. **Importe-la dans l’outil 3D et regarde l’aperçu sous tous les angles** avant de payer la construction.

Évite cette méthode pour un produit que tu vends déjà. Une image dessinée invente les détails que ton client va regarder, comme les coutures ou la forme d’une poignée. Prends plutôt le vrai produit en photo : [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d) compare cette voie avec le scan et la modélisation à la main.

## Comment connecter un outil 3D à ChatGPT ou à Claude ?

Un outil connecté fait le travail 3D et renvoie le résultat dans la conversation. Dans ChatGPT, va dans **Paramètres > Plugins**. Dans Claude, ouvre la page des connecteurs et choisis **Ajouter un connecteur personnalisé** si l’outil n’est pas dans la liste.

1. **Connecte un seul outil 3D, pas trois.** Avec plusieurs, impossible de savoir lequel a créé le fichier ou dépensé tes crédits.
2. **Donne-lui la photo du vrai produit** et demande seulement un aperçu : `Fais un aperçu à partir de cette photo. Ne lance rien de payant. Montre-moi toutes les vues et le coût.`
3. **Regarde toutes les vues.** Compare-les avec le produit devant toi, en commençant par le dos et le dessous.
4. **Valide le coût toi-même.** Certains outils facturent chaque génération. Le guide de Meshy précise que [chaque génération dépense des crédits Meshy](https://docs.meshy.ai/fr/webapp/plugins/chatgpt/introduction), et que ChatGPT peut te demander confirmation avant. Son offre gratuite permet [10 téléchargements par mois, sans textures](https://help.meshy.ai/en/articles/15696428-what-is-included-on-the-free-plan).
5. **Ouvre le fichier final hors du chat.** C’est la seule preuve que tu as un modèle, et pas la description d’un modèle.

Easy Render est une option pour cette méthode. Son serveur MCP, l’adresse à laquelle l’assistant se connecte, prend une photo de produit et renvoie une planche gratuite de neuf vues, avec un compte gratuit, sans carte. Si ton assistant n’arrive pas à envoyer la photo jointe, donne-lui un lien https public vers l’image.

Construire le modèle est une étape à part, qui coûte {{renderCredits}} crédits, comme l’indiquent les [tarifs d’Easy Render](/fr/tarifs). Demande à l’assistant d’envoyer ce nombre dans `max_credits` au moment de construire : si le coût le dépasse, le serveur refuse.

Pour l’ajouter dans Claude, colle `https://easyrender.ai/api/mcp` comme connecteur personnalisé. Ça marche avec toutes les offres, mais en Team et Enterprise, c’est un propriétaire de l’organisation qui l’ajoute.

Dans ChatGPT, passe par **Plugins > + > Ajouter un serveur MCP personnalisé**. La page d’aide actuelle ne cite que Business et Enterprise/Edu : avec une autre offre, importe plutôt la photo sur le site.

Si ton modèle est terminé et que tu veux de l’aide pour le placer et l’éclairer, connecte plutôt Blender. [Mettre en scène un modèle produit avec Blender MCP](/fr/guides/blender-mcp-claude) donne la configuration et les instructions à coller.

## Quelle méthode convient à ton objet ?

Pour une forme simple aux dimensions exactes, choisis le code. Pour un produit que tu peux photographier, utilise un outil connecté ou [crée le modèle 3D à partir de la photo](/fr/guides/creer-un-modele-3d-a-partir-de-photos) sur un site prévu pour ça. Ne passe par une image dessinée que s’il n’y a rien à photographier.

|                                   | Code                                       | Image dessinée, puis 3D                   | Outil 3D connecté                          |
| --------------------------------- | ------------------------------------------ | ----------------------------------------- | ------------------------------------------ |
| Dimensions                        | Celles que tu écris                        | Absentes de l’image, tu les ajoutes après | Absentes de la photo, tu les ajoutes après |
| Ressemblance avec un vrai produit | Bonnes dimensions, surface inventée        | Limitée par une image elle-même inventée  | Part de la vraie photo                     |
| Modifier plus tard                | Facile : change un chiffre et relance      | Retoucher le maillage, ou recommencer     | Retoucher le maillage, ou recommencer      |
| Ce que tu paies                   | L’offre de l’assistant et ton temps        | L’offre, plus l’outil 3D                  | L’offre, plus l’outil 3D                   |
| Arrête-toi quand                  | Trois versions échouent aux cinq contrôles | Les vues montrent des objets différents   | L’aperçu ne ressemble pas au produit       |

Si tu finis par avoir besoin d’un outil 3D, choisis-le avec ton produit le plus difficile, pas d’après sa galerie. [Comment tester les générateurs 3D par IA](/fr/guides/meilleurs-generateurs-3d-ia) te donne une façon équitable de les comparer.

## Quels sont les problèmes courants, et comment les régler ?

| Ce que tu vois                                                        | Pourquoi                                                                                          | Que faire                                                                                  |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Tu as demandé un modèle 3D et reçu une image                          | « Modèle 3D » a été compris comme un style de dessin                                              | Nomme le fichier et le programme : « un script Blender qui exporte un GLB »                |
| Le script s’arrête sur une erreur et il n’y a pas de fichier          | Une erreur dans le code, comme dans notre version 1, ou du code pour une autre version de Blender | Colle l’erreur entière et ta version exacte de Blender                                     |
| L’objet mesure 450 mètres de haut                                     | Des millimètres ont été saisis comme des mètres                                                   | Écris « utilise des mètres » et demande au script d’afficher les dimensions                |
| Les pieds s’enfoncent dans le sol                                     | Un pied incliné descend d’un côté, de 1,8 mm dans notre script précédent                          | Demande des pieds coupés à plat au niveau du sol, et revérifie la hauteur                  |
| C’est réussi de face, mais cassé derrière                             | Des faces manquent ou sont tournées vers l’intérieur                                              | Regarde derrière et dessous, puis demande de fermer la forme et de recalculer les normales |
| La couleur disparaît après l’export                                   | Le format ne contient que la forme, comme le STL                                                  | Exporte un GLB pour le web. Dans 3D Builds de Claude, le 3MF garde les couleurs            |
| Les dessins de face, de côté et de dos montrent des objets différents | Chaque image est partie de zéro                                                                   | Modifie la première image au lieu d’en demander une nouvelle                               |
| L’assistant dit que le fichier est prêt, mais il n’y a pas de lien    | Il a décrit le résultat, ou n’a pas pu écrire le fichier là où il exécute le code                 | Demande le téléchargement. Si rien ne vient, lance le script toi-même                      |

## FAQ

### ChatGPT peut-il exporter un fichier STL ou GLB ?

Nous n’avons trouvé aucun export STL ou GLB intégré dans les pages d’aide d’OpenAI lues le 26 décembre 2026. La solution documentée est un plugin : Meshy 3D annonce les deux formats et demande un compte Meshy. Sinon, demande un script et lance-le toi-même ; il est possible que ChatGPT l’exécute pour toi, mais nous ne l’avons pas testé.

### Claude peut-il créer des modèles 3D ?

Oui, Claude écrit des scripts comme celui de ce guide, et sa fonction 3D Builds conçoit des objets dans le chat. Elle est en bêta avec Pro, Max et Ultra, et exporte en STL, 3MF et STEP. Nous n’avons pas testé 3D Builds : les chiffres donnés ici viennent uniquement des scripts.

### Gemini peut-il créer des modèles 3D ?

Oui, à l’écran : Google dit que l’application Gemini génère des modèles interactifs, comme une structure d’ADN à tourner et à agrandir. En février 2026, il annonçait aussi que Deep Think pouvait transformer un croquis en fichier pour l’impression 3D, mais sa page actuelle sur les modèles ne le cite pas. Pour un GLB, demande un script et lance-le toi-même.

### Un modèle 3D fait avec du code suffit-il pour une fiche produit ?

Oui, parfois, pour des objets géométriques tout simples, comme une étagère ou une boîte, où les dimensions comptent le plus. Non, si le client juge la surface, car le code l’invente. Notre script a dessiné un veinage de chêne, mais pas celui d’un vrai tabouret : pars d’une photo si c’est l’aspect qui fait vendre.

### ChatGPT peut-il transformer une photo en modèle 3D ?

Oui, si tu connectes un outil qui le fait. Le plugin Meshy, par exemple, accepte une image jointe. Sans outil connecté, tu peux demander du code qui imite la forme visible sur ta photo, mais il la reconstruit avec des volumes simples et laisse de côté la vraie surface.
