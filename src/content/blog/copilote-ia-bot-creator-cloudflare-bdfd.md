---
title: "Intégrer un copilote IA dans Bot Creator : Cloudflare AI Gateway et le défi de la parité BDFD"
description: "Retour d'expérience concret sur l'intégration d'un copilote IA en production avec Cloudflare AI Gateway, et le piège de la parité avec un langage réimplémenté de zéro."
date: 2026-12-24
tags:
  - IA
  - Cloudflare
  - Bot Creator
thumbnail: /images/blog/ai-copilot-cloudflare-bdfd.svg
author: Jérémy Soler
category: engineering
---

## Le contexte produit : trois façons de créer un bot Discord

Sur **Bot Creator** (`bot-creator.fr`), j'ai voulu que n'importe qui puisse créer, personnaliser et héberger un bot Discord sans avoir à monter un serveur ni configurer un environnement de développement. Pour couvrir des profils très différents, la plateforme propose trois approches complémentaires :

1. **L'éditeur visuel par blocs (No-Code)** : on assemble des déclencheurs, des conditions, des embeds, des boutons ou des menus déroulants directement à l'écran.
2. **Le scripting BDFD (`$functions`)** : une syntaxe concise et très populaire dans la communauté Discord pour écrire des commandes rapidement sans sortir du téléphone ou du navigateur.
3. **Le JavaScript (BDJS)** : pour les utilisateurs avancés qui veulent un contrôle complet, exécuté côté serveur par notre runner dédié.

Sur le papier, tout est là. Dans la pratique, dès qu'un utilisateur veut dépasser un simple `/ping` ou `/welcome`, il se heurte toujours au même mur : retrouver la bonne fonction, comprendre l'ordre exact des arguments, gérer les conditions imbriquées ou déboguer une commande qui ne répond pas comme prévu.

C'est exactement pour lever cette friction que j'ai intégré un **copilote IA** directement dans l'espace de travail. L'objectif n'était pas de remplacer l'utilisateur par une boîte noire magique, mais de lui permettre de passer d'une intention en langage naturel (*« fais-moi une commande de ticket avec un bouton qui ouvre un salon privé »*) à une base propre, lisible et immédiatement éditable.

---

## Architecture des appels IA avec Cloudflare AI Gateway

Dès le départ, je ne voulais pas que mes clients (Web, iOS, Android, Desktop, Steam) appellent directement les API des fournisseurs LLM, ni même que mon backend soit couplé en dur à un seul modèle.

J'ai donc placé **Cloudflare AI Gateway** entre mon API Go et les fournisseurs de modèles :

```text
+-------------------+       HTTPS        +--------------------+
|  Client Flutter   | -----------------> |      API Go        |
| (Web/Mobile/Steam)|                    | (Auth + Contexte)  |
+-------------------+                    +--------------------+
                                                   |
                                                   v
                                    +-----------------------------+
                                    |   Cloudflare AI Gateway     |
                                    | (Cache, Rate Limit, Logs)   |
                                    +-----------------------------+
                                                   |
                                                   v
                                    +-----------------------------+
                                    |     Fournisseur LLM         |
                                    |  (Modèle interchangeable)   |
                                    +-----------------------------+
```

En production, ce choix apporte quatre avantages immédiats :

* **Observabilité centralisée** : toutes les requêtes, les latences, les tokens consommés et les erreurs remontent au même endroit. Quand un utilisateur signale une réponse bizarre, je peux retrouver la trace exacte.
* **Contrôle des coûts et des abus** : le rate limiting et la mise en cache des requêtes répétitives se gèrent au niveau de la passerelle, sans avoir à réinventer toute cette plomberie dans l'API Go.
* **Résilience et fallback** : si un fournisseur ralentit ou tombe, la passerelle facilite la bascule.
* **Indépendance vis-à-vis des stores** : changer de modèle ou ajuster le routage se fait côté serveur/gateway, sans jamais devoir soumettre une nouvelle build sur l'App Store, Google Play ou Steam.

> Brancher un LLM via Cloudflare AI Gateway prend littéralement une après-midi. Le vrai problème commence quand le modèle doit écrire dans **votre** langage.

---

## Le défi invisible : réimplémenter BDFD de zéro

Pour que Bot Creator reste indépendant et cohérent sur toutes les plateformes, j'ai dû **réimplémenter le langage BDFD de zéro**.

Vu de l'extérieur, BDFD ressemble à une simple liste de fonctions préfixées par `$`. Vu de l'intérieur, c'est un vrai petit langage de scripting avec ses subtilités :

* Des **fonctions imbriquées** (`$if[$authorID==...;...]`) qui demandent un parseur capable de gérer la profondeur des crochets et la portée de chaque bloc.
* Des **séparateurs d'arguments** (`;`) qu'il faut distinguer des caractères littéraux dans un message utilisateur, avec gestion de l'échappement.
* Un **ordre d'évaluation** précis : certaines fonctions modifient le contexte d'exécution (variables temporaires, embeds en cours de construction, réponses éphémères) avant que le message final ne soit envoyé à l'API Discord.
* Des **effets de bord** propres à Discord (permissions, salons, rôles, interactions par boutons ou modals).

---

## Pourquoi le copilote IA casse sur la parité BDFD

C'est ici que j'ai rencontré le plus gros bug en production. Et il ne venait pas de Cloudflare AI Gateway ni d'une panne d'API : il venait du **décalage entre le BDFD « historique » connu par le LLM et mon implémentation réécrite de zéro**.

Les grands modèles de langage ont vu passer des milliers d'exemples de BDFD originel pendant leur entraînement. Quand on leur demande de générer une commande, ils puisent naturellement dans cette mémoire. Résultat :

```text
// Ce que le LLM génère spontanément (mémoire du BDFD originel) :
$nomention
$onlyAdmin[Tu dois être administrateur !]
$sendMessage[$channelID;Bienvenue <@$mentioned[1]>]

// Ce qui casse si votre moteur maison :
// 1. Utilise une signature différente pour $onlyAdmin ou $mentioned
// 2. N'implémente pas encore un alias spécifique comme $nomention
// 3. Attend un autre ordre d'arguments ou un séparateur strict
```

Pour l'utilisateur final, la réponse du copilote a l'air **parfaitement crédible**. Le code est propre, bien indenté, expliqué poliment… et pourtant, dès qu'il clique pour tester le bot, la commande échoue à l'exécution.

C'est le pire type de bug avec l'IA en production : l'échec silencieux déguisé en réponse confiante.

---

## Comment fiabiliser le copilote en production

Pour refermer cet écart de parité, j'ai dû arrêter de faire confiance à la mémoire « brute » du modèle et traiter le copilote comme un compilateur assisté :

1. **Ancrer le prompt sur la référence réelle du moteur** : plutôt que de laisser le modèle deviner, le contexte système s'appuie sur la liste exacte des fonctions supportées par Bot Creator, leurs signatures et leurs arguments attendus.
2. **Interdire l'invention d'alias** : expliciter dans les instructions que si une fonction ne figure pas dans le registre supporté, le copilote doit utiliser les primitives existantes (ou basculer sur du JS/blocs) plutôt que d'halluciner une `$function` historique.
3. **Valider avant d'injecter** : ne jamais pousser aveuglément une sortie générée dans la configuration active du bot. L'utilisateur voit la proposition, peut la relire, l'éditer et la tester.
4. **Boucle continue logs ↔ moteur** : chaque fois que les traces montrent une fonction réclamée par les utilisateurs et générée par le copilote mais absente du moteur, cela devient un signal produit direct : soit j'ajuste le prompt, soit j'implémente la fonction manquante dans mon moteur BDFD pour combler la parité.

---

## Ce que j'en retiens

Intégrer de l'IA dans un produit réel n'est pas un sujet de « prompt magique ». C'est un sujet d'architecture :

* **Cloudflare AI Gateway** règle proprement la partie infrastructure, observabilité et maîtrise des coûts.
* **L'alignement entre le modèle et le runtime maison** reste le vrai travail d'ingénierie, surtout quand on maintient son propre langage ou DSL.

Aujourd'hui, le copilote sert autant aux utilisateurs pour construire leurs bots plus vite qu'à moi-même pour repérer les derniers écarts de parité sur BDFD.
