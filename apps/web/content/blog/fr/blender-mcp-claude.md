---

group: "blender-mcp-product-workflow"
topic: automation
title: "Blender MCP : mettre en scène un modèle produit avec Claude"
description: "Blender MCP et Claude pour placer un modèle produit dans une copie de scène, le cadrer, l’éclairer et le rendre, sans toucher au maillage ni aux matériaux."
date: 2026-12-13
updated: 2026-12-13
author: Jorge Rodríguez
authorType: person
keyword: "blender mcp"
cta: "Commence par le modèle produit : importe une photo et vérifie l’aperçu gratuit des angles avant d’ouvrir Blender."
---

Blender MCP relie Claude à une session Blender ouverte, pour lire la scène et exécuter tes changements. Pour un produit, fabrique et valide d’abord le modèle 3D, enregistre le GLB en local, puis demande à Claude de l’importer dans une copie de ta scène, de le placer, d’ajouter caméra et lumière, et de rendre une image à vérifier.

![Illustration d’un spot de bureau sur un socle rond, une moitié peinte en gris ardoise à côté d’une moitié en argile grise sous un maillage filaire blanc, sur fond sombre](/blog/illustrations/blender-mcp-product-workflow/hero.webp "Illustration, pas un résultat Easy Render : un spot de bureau dessiné moitié avec sa peinture, moitié comme le modèle en argile et en filaire autour duquel on construit une scène.")

Les noms de menus et de panneaux de ce guide sont ceux de l’interface anglaise de Blender, installée par défaut. En français, les options se trouvent aux mêmes endroits.

## Qu’est-ce que Blender MCP, et quel connecteur choisir ?

MCP, le Model Context Protocol, est la façon dont Claude appelle les outils d’un autre programme. Un connecteur Blender a deux parties : un module complémentaire qui tourne dans Blender et un serveur avec lequel Claude dialogue. Claude voit une liste d’outils, et chaque changement qu’il fait passe par l’un d’eux.

Deux connecteurs valent le coup d’œil en décembre 2026. Blender Lab en publie un dans l’[annuaire des connecteurs de Claude](https://claude.com/connectors/blender), listé depuis avril 2026 avec un badge de vérification Anthropic, et il demande d’installer son module.

Le projet communautaire [MCP for Blender](https://github.com/ahujasid/blender-mcp) est open source, et son README précise qu’il n’est ni conçu par la Blender Foundation ni affilié à elle.

| Question          | Connecteur Blender Lab                                        | MCP for Blender, communautaire                                 |
| ----------------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
| Qui le publie     | Blender Lab                                                   | Un développeur indépendant                                     |
| Comment l’ajouter | Ajout à Claude depuis l’annuaire, puis installation du module | `uvx mcp-for-blender`, puis activation du module dans Blender  |
| Lire la scène     | `get_objects_summary`, `get_object_detail_summary`            | `get_scene_info`                                               |
| Modifier la scène | `execute_blender_code` (Python dans la session ouverte)       | `execute_blender_code`                                         |
| Voir le résultat  | Captures de fenêtre et de zone, `render_viewport_to_path`     | `look`, pour les vues viewport, caméra et rendu                |
| Services en plus  | Recherche dans l’API Python et le manuel fournis              | Bibliothèques d’assets et génération 3D via des services tiers |

Les noms d’outils de Blender Lab viennent de sa [liste d’outils publiée](https://projects.blender.org/lab/blender_mcp/raw/branch/main/readme_tools.rst), qui comprend aussi des outils en arrière-plan capables d’ouvrir un fichier `.blend` sans interface. Pour mettre en scène un produit, le connecteur officiel suffit : tu apportes le modèle, et Claude n’a besoin que de lire, d’exécuter du Python et de regarder.

Chez Shopify, c’est un peu pareil : plusieurs serveurs portent le même nom. Si le modèle doit finir dans ta boutique, [le comparatif des serveurs MCP de Shopify](/fr/guides/shopify-mcp) t’indique lequel choisir et comment ajouter le GLB au produit.

## D’où vient le modèle du produit ?

Le connecteur de scène dispose un modèle ; il ne décide pas de l’apparence de ton produit. Fabrique d’abord ce modèle à partir de la photo produit et valide-le avant que Blender n’entre en jeu. Séparer ces deux tâches garantit qu’une demande de mise en scène ne modifie jamais le produit en douce.

Avec Easy Render, la photo devient un aperçu privé avec une planche de vues, gratuit avec un compte gratuit, sans carte bancaire. Tu vérifies les vues, tu valides la construction payante et tu télécharges un GLB.

Ces mêmes étapes sont des outils du serveur MCP d’Easy Render, documenté pour l’instant en anglais, si bien que Claude peut les lancer dans la conversation qui pilotera ensuite Blender.

| Étape                        | Outil MCP d’Easy Render                         | Ce que tu vérifies                                |
| ---------------------------- | ----------------------------------------------- | ------------------------------------------------- |
| Aperçu à partir de la photo  | `create_render` avec `image_url` ou `upload_id` | L’identifiant du rendu revient et reste privé     |
| Attendre les vues            | `get_render`, toutes les 5 à 15 secondes        | `hasSheet` vaut true, puis tu regardes la planche |
| Construire après validation  | `render_3d` avec `max_credits`                  | Le plafond correspond à ce que tu as validé       |
| Récupérer un fichier Blender | `get_render` avec `export_format: "blend"`      | Un lien signé valable une dizaine de minutes      |

Une construction standard coûte {{renderCredits}} crédits, et `get_credits` renvoie le devis à jour avant toute validation ; le détail figure sur les [tarifs d’Easy Render](/fr/tarifs).

`get_render` exporte aussi en OBJ ou en FBX si ta chaîne en a besoin. Dans Claude Code, `claude mcp add --transport http easyrender https://easyrender.ai/api/mcp` ajoute le serveur et `/mcp` te connecte, comme l’explique [le guide MCP de Claude Code](https://code.claude.com/docs/fr/mcp).

![Qui fait quoi : le modèle du produit vient d’une photo et arrive sous forme de fichier, tu ouvres une copie de la scène, et Claude, avec un connecteur Blender, liste les objets, place, cadre, éclaire et rend](diagram:blender-mcp-handoff "Schéma, pas une capture d’écran : le modèle est fabriqué et validé d’abord, puis Claude ne modifie que la scène autour.")

Pour une étagère ou une boîte toute simple dont tu connais les dimensions, Claude peut aussi écrire le script qui construit le modèle. [Créer un modèle 3D avec Claude ou ChatGPT](/fr/guides/chatgpt-modele-3d) te donne un prompt à copier et les dimensions mesurées sur le résultat.

## Comment préparer un premier test sans risque ?

`execute_blender_code` exécute dans ta session n’importe quel code Python écrit par Claude, avec tes droits sur les fichiers.

Le README communautaire demande d’enregistrer ton travail avant de l’utiliser, et signale que son socket n’a aucune authentification : quiconque atteint le port peut exécuter du code dans Blender. Traite tous les connecteurs de la même façon tant que tu ne les connais pas.

1. **Travaille sur une copie.** Duplique le fichier de scène en `scene-test-01.blend` et ferme le maître. Active **Save Versions** dans les préférences pour que chaque enregistrement garde une sauvegarde.
2. **Mets le modèle dans un dossier simple.** Télécharge le GLB avec ton navigateur ou ton propre script dans un dossier comme `~/products/TABLE-OAK-01/`. Claude n’a alors besoin que d’un chemin de fichier, jamais de ta clé d’API.
3. **Lance le connecteur et liste la scène.** Demande à Claude de lister tous les objets avant de changer quoi que ce soit. Si la liste ne correspond pas à ce que tu vois dans l’Outliner, arrête-toi là.
4. **Un seul connecteur par session.** Le projet communautaire recommande de ne lancer qu’une instance de son serveur. Avec deux connecteurs Blender dans la même conversation, impossible de savoir quel module a reçu un appel.

Sur le connecteur communautaire, la variable `BLENDER_MCP_SAFE_MODE=1` lui fait contrôler les scripts avant exécution et bloquer l’accès aux fichiers, au réseau et aux processus. Ne la désactive que pour l’étape qui en a besoin, comme un import depuis un dossier.

## Que se passe-t-il quand le GLB arrive dans Blender ?

Nous avons importé un modèle Easy Render public, une table à manger en chêne, dans Blender 5.2.3 LTS avec **File → Import → glTF 2.0**. Il est arrivé sous la forme d’un empty nommé `world` contenant un maillage nommé `geometry_0`, avec 11 890 triangles, un matériau et une texture de 2048 × 2048.

glTF place l’axe +Y vers le haut, comme l’indique la [spécification glTF 2.0 du Khronos Group](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#coordinate-system-and-units), alors que Blender travaille en Z vers le haut. L’importeur s’est chargé de la conversion : la table était debout, sans rotation à corriger.

Renomme le maillage avant toute chose. « Le produit » devient ambigu pour un assistant dès que la scène contient un sol, une caméra et des lumières : donne au maillage son SKU, ici `TABLE-OAK-01`, et utilise ce nom dans chaque instruction.

## Que doivent dire les premières instructions ?

Donne à Claude une seule opération par message et demande-lui d’indiquer ce qu’il a changé. Voici les instructions derrière le rendu ci-dessous, chacune exécutée en Python dans la session ouverte, comme le fait `execute_blender_code`.

1. « Importe `~/products/TABLE-OAK-01/table.glb` et renomme le maillage en `TABLE-OAK-01`. Ne l’applique pas, ne le redimensionne pas et ne le modifie pas. »
2. « Ajoute un grand plan de sol au point le plus bas du produit, avec un matériau gris mat, rugosité 0,6. »
3. « Ajoute un empty au centre du produit, à mi-hauteur. Ajoute une caméra à 35 degrés de la face avant, un peu au-dessus, avec un objectif de 50 mm et une contrainte Track To sur l’empty. »
4. « Ajoute une lumière de surface en hauteur, à l’avant gauche, comme lumière principale, et une plus grande et plus faible à droite pour déboucher, toutes deux visant l’empty. »
5. « Fais le rendu avec Cycles en 1280 × 720, 96 échantillons, débruitage activé, transformation de vue Standard, vers `~/products/TABLE-OAK-01/still-01.png`. »

![Rendu Blender d’un modèle de table à manger en chêne sur un sol gris, vu de trois quarts et d’un peu au-dessus, éclairé depuis l’avant gauche](/blog/figures/blender-mcp-product-workflow/table-staged-render.webp "Vrai GLB Easy Render d’une table en chêne, rendu dans Blender 5.2.3 LTS avec Cycles. Le sol, les lumières et la caméra ont été ajoutés par un script Python ; le maillage et la texture sont tels que livrés.")

Après chaque étape, regarde avant de continuer. Demande une capture du viewport, ou lis toi-même l’Outliner, et compare la liste des objets avec ce que tu attendais. Une étape qui ajoute trois objets quand tu en demandais un est une raison d’annuler, pas de poursuivre.

La lumière et les 96 échantillons sont un point de départ. Pour les choisir toi-même, [fais le rendu du produit à la main dans Blender](/fr/guides/rendu-3d-produit) avec une seule lumière et vérifie l’ombre à 100 %.

## Que Claude ne doit-il jamais modifier ?

Le fichier du produit est le résultat validé : la mise en scène doit le laisser tranquille. Pose la règle dès le premier message, et vérifie-la à la fin avec les chiffres notés à l’import.

| Vérification        | Comment la lire                                          | Ce que tu dois voir                 |
| ------------------- | -------------------------------------------------------- | ----------------------------------- |
| Nombre de triangles | Superposition Statistics, ou demande à Claude de compter | Le même qu’à l’import (ici 11 890)  |
| Matériaux           | Material Properties du maillage du produit               | Les mêmes noms et une seule texture |
| Modificateurs       | Modifier Properties                                      | Aucun ajouté au produit             |
| Nom de l’objet      | Outliner                                                 | Toujours le SKU                     |
| Fichier maître      | Explorateur de fichiers                                  | Date inchangée, jamais ouvert       |

Si tu veux une autre finition pour le produit, change-la là où le modèle a été fait et télécharge-le de nouveau. Dans Blender, change le sol, la lumière ou la caméra : c’est à ça que sert une scène de mise en valeur.

## Que faire quand ça ne marche pas ?

| Symptôme                                             | Cause probable                                               | Solution                                                        |
| ---------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------- |
| Claude n’arrive pas à joindre Blender                | Module non démarré, ou application non relancée              | Démarre le serveur depuis le module, puis rouvre Claude         |
| La première commande échoue, la suivante passe       | Une connexion encore en cours d’ouverture                    | Refais la première lecture ; le README communautaire le signale |
| Claude modifie le sol au lieu du produit             | La demande disait « le produit », pas un nom                 | Renomme le maillage avec son SKU et utilise ce nom              |
| Le produit s’enfonce dans le sol                     | Sol placé à l’origine, pas au point le plus bas              | Demande le sol au point le plus bas du produit                  |
| Le rendu est noir ou brûlé                           | Puissance des lumières pensée pour une autre taille de scène | Demande des lumières relatives à la boîte englobante du produit |
| L’import depuis un dossier est refusé                | Le mode sécurisé bloque l’accès aux fichiers                 | Autorise cette seule étape, puis réactive le mode sécurisé      |
| Deux connecteurs répondent dans la même conversation | Les deux modules sont activés                                | Garde un seul connecteur Blender par session                    |

## Comment savoir si ça vaut le coup ?

Mesure la mise en scène à part du modèle. Compte les messages jusqu’à une image acceptée, les annulations, et combien d’images correspondent à ta liste de plans dès le premier rendu. Si un nouveau produit demande autant de messages que le premier, écris plutôt les instructions sous forme de script fixe.

La mise en scène rapporte aussi quand le même modèle part ailleurs. Un export GLB propre depuis le fichier mis en scène est décrit dans [exporter un GLB depuis Blender](/fr/guides/exporter-glb-blender), et notre guide des [formats de fichiers 3D](/fr/guides/formats-de-fichiers-3d) t’aide à choisir entre GLB, OBJ et FBX pour l’outil suivant.

Si l’outil suivant attend un OBJ ou un FBX, [OBJ ou FBX](/fr/guides/obj-vs-fbx) dit lequel envoyer. Pour placer un meuble à la main dans une scène de pièce, sans Claude, [les modèles 3D de meubles en home staging](/fr/guides/modeles-3d-meubles-home-staging) détaillent chaque contrôle.

Si tu préfères lancer l’étape du modèle dans une automatisation, [l’agent IA de n8n avec un client MCP](/fr/guides/client-mcp-n8n) place la validation dans un workflow. Pour décider comment fabriquer le modèle en premier lieu, commence par [comment faire un modèle 3D](/fr/guides/comment-faire-un-modele-3d).

## FAQ

### Quel MCP fabrique le modèle du produit ?

Dans ce workflow, le modèle vient d’une photo produit, via son propre service, et le connecteur Blender ne modifie que la scène autour. Le connecteur communautaire peut aussi appeler des générateurs 3D externes, avec leurs propres clés et conditions. Vérifie quel outil Claude s’apprête à appeler avant de valider tout ce qui dépense des crédits ou envoie une photo.

### Peut-on essayer avec un GLB qu’on a déjà ?

Oui. Importe un GLB connu dans une copie de scène avec l’importeur glTF, note son nombre de triangles et les noms de ses matériaux, puis demande à Claude de lister les objets de la scène. Si Claude annonce le même objet et les mêmes chiffres, il vise le bon modèle et tu peux passer au placement.

### Blender a-t-il besoin de ma clé d’API ?

Non. Télécharge le modèle dans un dossier local avec ton navigateur ou ton propre script, et ne donne à Claude que le chemin du fichier. Le code que Claude exécute dans Blender ne doit jamais contenir de clé, parce que ce code est visible dans la conversation et que le connecteur l’exécute avec tes droits sur les fichiers.

### Le premier essai doit-il modifier ma scène maître ?

Non. Duplique le fichier de scène, ferme le maître et travaille sur la copie, avec les versions enregistrées activées. Donne à Claude un seul produit nommé et une seule opération à la fois, vérifie la liste des objets et une capture après chaque étape, et enregistre le résultat accepté sous un nouveau nom.
