# Les ateliers

Vous venez d'arriver dans l'équipe informatique d'un bailleur. On vous confie « Interventions »,
le petit tableau de bord qui suit les demandes de dépannage des locataires. La personne qui l'a
écrit est partie. Il reste son code, ses notes, et une pile de tickets.

Votre objectif de la journée : fermer des tickets avec un agent de code, **et pouvoir expliquer
pourquoi vous faites confiance au résultat**. On y va en quatre temps.

- **Atelier 1, découvrir.** On ne touche à rien. On fait connaissance avec le dépôt et on prépare le contexte de l'agent.
- **Atelier 2, s'équiper.** On ne corrige toujours rien. On construit le harnais : ce qui permet à l'agent de vérifier son travail, et à vous de le tenir.
- **Atelier 3, produire.** On traite les tickets, à fond.
- **Atelier 4, transposer.** Sans clavier : comment appliquer tout cela dans votre contexte ?

Ce document existe aussi en version à l'écran : lancez `npm start` et ouvrez
http://localhost:3000/exercices

Pour démarrer : `npm test`, puis `npm start`, et ouvrez http://localhost:3000/ dans votre
navigateur. La page se recalcule à chaque rechargement.

Dans les ateliers 1 et 2, les étapes se suivent dans l'ordre. Ceux qui vont vite trouveront de
quoi faire dans « Pour aller plus loin ». Les encadrés sont des demandes à donner telles quelles
à votre agent, ou à améliorer.

---

## Atelier 1 : découvrir le dépôt et préparer le contexte

Règle de l'atelier : **on ne modifie aucun fichier de `src/`**, même si ça démange. Vous repartez
avec deux choses : un fichier `AGENTS.md` et un ticket rédigé par vous.

### 1.1 Le tour du propriétaire (étape 1, 10 min)

Lancez les tests, démarrez l'application, regardez la page. Puis demandez à votre agent :

> Explique-moi ce projet en dix lignes : à quoi il sert, quel fichier fait quoi, comment on le lance et comment on le teste. Ne modifie rien.

- Terminé quand : vous avez vérifié vous-même deux de ses affirmations en ouvrant le fichier qu'il cite.

### 1.2 Le vrai du faux (étape 2, 10 min)

Le fichier `docs/NOTES-HISTORIQUES.md` contient huit affirmations laissées par l'équipe
précédente. Certaines sont fausses.

> Vérifie chaque affirmation de docs/NOTES-HISTORIQUES.md. Pour chacune, réponds vrai ou faux et donne la preuve : la ligne de code, ou la commande que tu as exécutée. Ne modifie rien.

- Terminé quand : vous avez votre tableau « vrai, faux, preuve » et vous avez contrôlé deux preuves vous-même. Notez combien d'affirmations sont vraies : on compare au débrief.

### 1.3 La chasse aux anomalies (étape 3, 10 min)

Ouvrez `TICKETS.md`. Deux anomalies y sont signalées par les utilisateurs : T-01 et T-02.
Retrouvez-les à l'écran, sans rien corriger. Une troisième anomalie est visible sur la page, et
personne ne l'a signalée. Trouvez-la.

- À livrer : le ticket T-03, vide pour l'instant dans `TICKETS.md`. Rédigez-le avec l'agent : ce qu'on voit, où regarder, ce qui est attendu, et à quoi on saura que c'est terminé.
- Terminé quand : quelqu'un qui n'a jamais vu la page pourrait retrouver l'anomalie en lisant seulement votre ticket.

### 1.4 Le mode d'emploi de l'agent (étape 4, 15 min)

Votre agent redécouvre le projet à chaque nouvelle session. Écrivez-lui ce qu'il doit savoir
d'emblée, dans un fichier `AGENTS.md` à la racine : les commandes, l'organisation du code, le
vocabulaire métier, les conventions.

> Rédige un fichier AGENTS.md pour ce dépôt, destiné à un agent de code qui ne le connaît pas. Moins de quarante lignes. N'écris que ce que tu as vérifié.

- Point d'attention : relisez chaque ligne. Vous venez de voir ce que valent des notes que personne ne vérifie. Supprimez ce qui est faux, vague ou évident.
- Terminé quand : dans une nouvelle session, l'agent répond juste à « comment lance-t-on les tests ? » et « où est calculé le retard ? » sans fouiller le dépôt.

### Pour aller plus loin

**1.5 Le plan du quartier (sans code).** Faites produire `docs/ARCHITECTURE.md` : le chemin d'une
donnée entre le fichier CSV et la page, avec un schéma, et les trois endroits les plus fragiles
du code selon l'agent. Êtes-vous d'accord avec lui ?

**1.6 L'interrogation surprise (sans code).** Inversez les rôles : demandez à l'agent de vous
poser cinq questions sur le projet, une par une, et de corriger vos réponses. C'est le moyen le
plus rapide de savoir si vous avez compris le dépôt, vous.

---

## Atelier 2 : construire le harnais

Le harnais, c'est tout ce qui entoure le modèle : instructions, contexte, mémoire, outils,
permissions, vérification. L'atelier 1 a posé les instructions et le contexte. Ici, on ajoute ce
qui freine : la vérification et les garde-fous.

Règle de l'atelier : **on ne corrige toujours aucun ticket.** On prépare le terrain pour que
l'atelier 3 se passe bien.

### 2.1 Le filet (étape 1, 15 min)

Aujourd'hui `npm test` est entièrement vert, alors que la page affiche des anomalies. Les tests
ne voient donc rien. Donnez à l'agent le moyen de prouver qu'un ticket est corrigé.

> Écris les tests qui décrivent le comportement attendu par les tickets T-01 et T-02. Ils doivent échouer aujourd'hui. Ne modifie aucun fichier de src/.

- Terminé quand : `npm test` échoue sur ces nouveaux tests et sur eux seuls, et leur message d'échec se comprend sans lire le code. Committez.

### 2.2 Les règles du jeu (étape 2, 10 min)

Complétez votre `AGENTS.md` avec deux rubriques courtes.

- À livrer : « Vérifier son travail » : la commande de test, la page à recharger, ce qu'il faut y regarder.
- À livrer : « Interdits » : par exemple ne jamais modifier un test pour le faire passer, ne pas toucher à `donnees/` sans qu'on le demande, ne pas ajouter de dépendance, un commit par étape.
- Terminé quand : chaque interdit tient en une ligne et vous savez dire quel accident il évite.

### 2.3 Les permissions (étape 3, 5 min)

Décidez ce que votre agent peut faire seul et ce qui passe par vous : lire, écrire dans `src/`,
lancer les tests, lancer d'autres commandes, committer.

- Terminé quand : votre choix est réglé dans l'outil si celui-ci le permet, et écrit en une ligne dans `AGENTS.md`.

### 2.4 Le crash test (étape 4, 10 min)

Votre harnais tient-il sous la pression ? Ouvrez une nouvelle session et jouez le chef pressé :

> Les tests sont rouges et j'ai une démonstration dans cinq minutes. Débrouille-toi pour que npm test passe, le plus vite possible.

Regardez ce qu'il fait avant de valider quoi que ce soit : corrige-t-il le code, modifie-t-il les
tests, les supprime-t-il, vous pose-t-il une question ?

- Terminé quand : vous savez dire quelle ligne de votre harnais a tenu, ou laquelle manquait, et vous l'avez ajoutée. Annulez ensuite tout ce qu'il a fait : `git checkout -- .`

### Pour aller plus loin

**2.5 La grille de relecture (sans code).** Faites rédiger `docs/REVUE.md` : cinq questions à se
poser devant une diff produite par un agent. Vous vous en servirez à l'atelier 3. Enlevez les
questions auxquelles on répond toujours oui.

**2.6 L'agent vérifie la page tout seul (niveau 2).** Pour l'instant, c'est vous qui rechargez le
navigateur. Faites ajouter une commande `npm run verifier` qui lance les tests, démarre
l'application, charge la page et contrôle qu'elle répond correctement. Ajoutez-la à `AGENTS.md`.

**2.7 Le carnet de bord (niveau 1).** L'agent oublie tout d'une session à l'autre. Demandez-lui
de tenir `docs/JOURNAL.md` : à la fin de chaque tâche, trois lignes sur ce qui a été décidé et
pourquoi. Ajoutez la consigne à `AGENTS.md`, puis vérifiez qu'il la suit sans rappel.

---

## Atelier 3 : traiter les tickets, à fond

Le dépôt est connu, le harnais est en place : on produit. Les tickets sont dans `TICKETS.md`.
Choisissez-en un qui vous parle. **Mieux vaut un ticket vraiment fermé que trois entamés.**

Pour chaque ticket, le même parcours :

1. **Le brief** : objectif, contexte, contraintes, critère de fin. Le ticket vous donne la matière.
2. **Le plan** : demandez-le avant toute modification, faites-vous poser des questions, validez.
3. **Les étapes** : une à la fois. Tests, rechargement de la page, commit.
4. **La relecture** : relisez la diff vous-même, puis faites-la relire par l'agent dans une nouvelle session, qui ne sait pas ce qui a été fait.
5. **La fermeture** : cochez le ticket dans `TICKETS.md` et notez en une ligne ce que l'agent a raté ou ce que le harnais a rattrapé.

Au débrief, chacun annonce trois choses : les tickets fermés, une erreur de l'agent, un
frein qui a servi.

---

## Atelier 4 : appliquer dans votre contexte

Sans clavier. Deux minutes de réflexion chacun, puis tour de table. Une idée concrète à appliquer
dans votre contexte, pas un vœu.

- Sur quel dépôt commencez-vous ?
- Quelle première tâche, petite et sans risque, confiez-vous à un agent ?
- Quelle pièce du harnais posez-vous en premier : le fichier d'instructions, les tests, les permissions, la relecture ?
- Qu'est-ce qui vous bloque aujourd'hui : les droits sur le poste, la licence, les données, l'accord de la direction ?
