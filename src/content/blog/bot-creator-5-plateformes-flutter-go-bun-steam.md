---
title: "Bot Creator sur 5 plateformes : Flutter, Go, Bun et le casse-tête des paiements Steam"
description: "Architecture multi-plateforme (Web, iOS, Android, Desktop & Steam) avec Flutter/Dart, une API en Go, un runner JavaScript sous Bun, et l'implémentation des paiements in-app sur les stores et Steam."
date: 2026-12-24T10:00:00Z
tags:
  - Flutter
  - Golang
  - Bun
  - Steam
thumbnail: /images/projects/bot-creator.png
author: Jérémy Soler
category: engineering
---

## Pourquoi viser 5 plateformes dès la conception

Quand on lance un outil comme **Bot Creator** (`bot-creator.fr`), la tentation classique est de se limiter à une simple web app. Pourtant, les usages réels autour de la création de bots Discord sont très fragmentés :

* Sur **iOS et Android**, beaucoup d'utilisateurs veulent pouvoir modifier une commande, relancer un bot ou corriger un message directement depuis leur téléphone.
* Sur **Web** (`studio.bot-creator.fr`), on cherche l'accessibilité immédiate sans installation.
* Sur **Desktop et Steam**, les créateurs veulent un vrai confort d'édition sur grand écran, avec la possibilité de faire tourner ou gérer leurs projets localement.

Maintenir 5 codebases distinctes (Swift, Kotlin, React, Electron, etc.) en étant développeur principal n'était tout simplement pas viable. Il fallait une architecture capable de mutualiser l'interface et la logique client, tout en gardant un backend solide et rapide.

---

## Architecture globale : Flutter, Go et Bun

Le système repose sur une séparation nette entre le client unifié, l'API centrale et l'exécution des scripts :

```text
+-------------------------------------------------------------------+
|                     Clients Flutter / Dart                        |
|          Web  |  iOS  |  Android  |  Desktop  |  Steam            |
+-------------------------------------------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                            API Go                                 |
|   Auth · Projets · Synchro · Abonnements Stores · Steam IAP       |
+-------------------------------------------------------------------+
           |                                       |
           v                                       v
+-----------------------+             +-----------------------------+
|     Moteur BDFD       |             |   Runner JavaScript (Bun)   |
|  (Langage réécrit)    |             |  Exécution des bots BDJS    |
+-----------------------+             +-----------------------------+
```

### Flutter / Dart pour le client unique
**Flutter** permet de partager l'éditeur visuel par blocs, la gestion des commandes, l'interface du copilote IA et la navigation sur les 5 cibles. Le gain de vélocité est énorme : une fonctionnalité ajoutée dans l'éditeur est disponible partout.

### Go pour l'API centrale
Côté serveur, **Go** gère tout ce qui doit être prévisible, typé et fiable : authentification, persistance des configurations de bots, synchronisation multi-appareils et surtout **validation des achats et abonnements**. En Go, la gestion de la concurrence et le déploiement en binaire unique simplifient énormément l'exploitation.

### Bun pour le Runner JavaScript (BDJS)
Pour les utilisateurs qui codent leurs bots en JavaScript, j'ai choisi **Bun** comme runtime pour le runner. Le démarrage quasi instantané, la gestion native du TypeScript/JavaScript et les performances d'exécution en font un excellent moteur pour faire tourner des scripts utilisateurs de manière réactive.

---

## Les défis cachés du multi-plateforme

Partager une codebase Flutter ne veut pas dire que tout fonctionne par magie sur les 5 cibles. Trois réalités terrain reviennent vite :

1. **L'ergonomie mobile vs desktop** : un éditeur de workflows ou de code ne s'utilise pas de la même façon au doigt sur un écran de 6 pouces qu'à la souris sur un 27 pouces. Il faut concevoir des composants responsives dès le départ.
2. **Les cycles de déploiement asynchrones** : sur le Web, un correctif est en ligne en deux minutes. Sur iOS, Android ou Steam, il faut composer avec les délais de review et de validation des stores. L'API Go doit donc toujours rester rétrocompatible avec plusieurs versions clientes en circulation.
3. **Les capacités natives spécifiques** : dès qu'on touche au système de fichiers, aux services en arrière-plan ou aux **paiements**, l'abstraction multi-plateforme s'arrête et on retourne dans le code natif de chaque plateforme.

---

## Le vrai gros morceau : les abonnements multi-stores

Avec le recul, le dessin de l'interface n'a pas été la partie la plus complexe du projet. **Le gros du travail a été l'implémentation des abonnements à travers les différents stores.**

Un utilisateur s'attend à une règle simple : s'il prend un abonnement sur son téléphone ou sur le Web, il veut retrouver ses droits immédiatement sur son PC. Derrière cette attente simple se cache une vraie complexité :

* **Des formats incompatibles** : l'App Store, Google Play et le Web ont chacun leurs propres SDK, formats de reçus, identifiants de produits et systèmes de webhooks.
* **Un cycle de vie complet à gérer** : souscription initiale, renouvellement automatique, échec de paiement, période de grâce, annulation, changement de palier et restauration d'achat.
* **Une source de vérité unique** : il est hors de question de faire confiance au client pour savoir si un compte est premium. Toute la logique d'*entitlements* (droits actifs, date d'expiration, origine du paiement) a dû être unifiée et vérifiée côté **API Go**.

---

## Paiements in-app Steam dans Flutter : partir de zéro

Si les abonnements mobiles disposent au moins de plugins Flutter existants, **Steam a été un tout autre défi : aucune librairie préfaite n'existait pour gérer les paiements in-app Steam dans Flutter.**

Il a fallu concevoir et implémenter l'intégration complète de zéro, en reliant l'application Flutter Desktop au SDK **Steamworks** et à l'API Go :

```text
1. Client Flutter (Steam)  --->  Demande d'achat  --->  API Go
2. API Go                  --->  InitTxn (Steam Web API) ---> Steam
3. Validation Steam        <---  Confirmation hors overlay (l'overlay n'étant pas dispo sur Flutter)
4. Steamworks Callback     --->  MicroTxnAuthorizationResponse (AppID, OrderID)
5. Client Flutter          --->  Confirme l'OrderID  --->  API Go
6. API Go                  --->  FinalizeTxn (Steam Web API) ---> Crédit du compte
```

Chaque étape demande de la rigueur :

* **Pont natif côté Desktop & contrainte hors overlay** : l'overlay Steam n'étant pas disponible sur Flutter, il faut gérer le flux de validation hors overlay (sans pouvoir s'appuyer sur le comportement classique des jeux Steam) tout en exposant proprement les appels Steamworks et le suivi de `MicroTxnAuthorizationResponse` à l'application Dart/Flutter.
* **Sécurité et idempotence côté Go** : vérifier que l'ordre n'a pas déjà été finalisé, gérer les cas où l'utilisateur annule ou abandonne la validation sans payer, et ne débloquer les droits qu'après confirmation explicite de `FinalizeTxn` auprès des serveurs de Steam.

---

## Bilan technique

Construire Bot Creator sur **Web, iOS, Android, Desktop et Steam** m'a appris une leçon essentielle : en produit multi-plateforme, le rendu UI n'est presque jamais le goulot d'étranglement.

La vraie valeur d'ingénierie se joue dans la plomberie invisible : **unifier les abonnements entre des stores incompatibles, écrire un pont de paiement Steam absent de l'écosystème Flutter, et séparer proprement l'API Go du runner JavaScript sous Bun** pour que l'ensemble reste maintenable sur la durée.
