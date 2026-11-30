# Exercices des ateliers

Chaque atelier propose plusieurs exercices. **Choisissez-en un**, celui qui vous parle le plus, et
allez au bout plutôt que d'en commencer trois. Le premier de chaque liste est l'exercice de
référence : c'est celui que le formateur corrige en débrief.

Repères :

- **Niveau 1** : accessible à tous. **Niveau 2** : demande de relire du code. **Niveau 3** : pour aller plus loin.
- **Sans code** : vous dirigez l'agent et vous jugez le résultat, sans rien écrire vous-même. Adapté si vous n'êtes pas développeur, ou en binôme.

Toutes les commandes s'exécutent à la racine du dépôt. Rappel : `npm test` lance les tests.

---

## Atelier 1 : découvrir un dépôt inconnu

Objectif commun : faire travailler l'agent sur un code que vous ne connaissez pas, et **vérifier**
ce qu'il vous rend avant de l'accepter.

### 1.1 Ticket n° 1 : des urgences qui n'apparaissent jamais en retard (référence, niveau 1)

Signalement de l'agence : « Les interventions INT-0003 et INT-0006 sont urgentes et ont plusieurs
jours, mais la commande `retards` ne les affiche pas. INT-0001, elle, apparaît bien. »

- Reproduire : `node src/cli.js retards --date 2026-11-24`
- Attendu : toute intervention urgente non clôturée de plus d'un jour est listée en retard.
- Terminé quand : la commande affiche les trois urgences, et un test couvre le cas.

### 1.2 Cartographier le dépôt (niveau 1, sans code)

Vous arrivez sur ce projet lundi. Faites produire par l'agent une page `docs/ARCHITECTURE.md` :
à quoi sert l'application, quel fichier fait quoi, comment une commande circule de la ligne de
commande jusqu'au résultat, et les trois endroits les plus fragiles du code selon lui.

- Terminé quand : vous avez vérifié vous-même au moins deux affirmations de la page en ouvrant les fichiers cités, et corrigé ce qui était faux.

### 1.3 Une date invalide passe sans bruit (niveau 1)

Signalement : « J'ai tapé une mauvaise date et l'outil m'a répondu qu'il n'y avait aucun retard.
J'ai failli le croire. »

- Reproduire : `node src/cli.js retards --date 2026-13-45`
- Attendu : une date invalide provoque un message d'erreur clair, et non un résultat faux.
- Terminé quand : la commande refuse la date, et un test le prouve.

### 1.4 L'export du tableur affiche tout en « non affectée » (niveau 2)

Signalement : « Quand je charge le fichier exporté depuis mon tableur, plus aucune intervention
n'a de technicien. Avec le fichier d'origine, tout va bien. Les deux fichiers ont pourtant l'air
identiques. »

- Reproduire : `node src/cli.js export --date 2026-11-24 --fichier donnees/export-tableur.csv`
- Comparer avec : `node src/cli.js export --date 2026-11-24`
- Terminé quand : les deux commandes donnent le même résultat, et vous savez expliquer la cause en une phrase.

### 1.5 Enquête : que se passe-t-il avec une priorité inconnue ? (niveau 2, sans code au départ)

Un autre service va bientôt envoyer des interventions de priorité « critique ». Avant de toucher
au code, demandez à l'agent ce que l'application en fera aujourd'hui : seront-elles en retard ?
après combien de jours ? où apparaîtront-elles dans la liste ?

- Faites-lui prouver sa réponse par une exécution, pas par une lecture du code.
- Terminé quand : vous avez une réponse démontrée, et une proposition de correction que vous avez acceptée ou refusée en sachant pourquoi.

---

## Atelier 2 : préparer le dépôt, puis livrer une évolution planifiée

Objectif commun, quel que soit l'exercice :

1. Rédiger `AGENTS.md` avec l'agent, puis l'élaguer (moins de 40 lignes).
2. Demander un **plan** avant toute modification.
3. Vous faire poser des questions, y répondre, valider le plan.
4. Faire implémenter étape par étape, avec un commit à chaque étape qui fonctionne.

### 2.1 Ticket n° 2 : filtre et statistiques par résidence (référence, niveau 2)

Les chargés de secteur veulent travailler résidence par résidence.

- `liste` et `retards` acceptent une option `--residence "Saint-Leu"`.
- Une nouvelle commande `stats` affiche, par résidence : nombre d'interventions ouvertes, planifiées, clôturées, et nombre en retard.
- Terminé quand : les tests existants passent, de nouveaux tests couvrent le filtre et les statistiques, et le README documente les nouvelles commandes.

### 2.2 Le détail d'une intervention (niveau 1)

Une commande `detail INT-0003` affiche toutes les informations de l'intervention : résidence, lot,
catégorie, priorité, statut, ancienneté en jours, technicien, et si elle est en retard.

- Terminé quand : une référence inconnue donne un message clair, et des tests couvrent les deux cas.

### 2.3 Rédiger la spécification, sans implémenter (niveau 1, sans code)

Demande métier, volontairement floue : « Il faudrait prévenir le chargé de secteur quand une
intervention urgente traîne. »

Ne faites rien coder. Faites-vous interroger par l'agent jusqu'à obtenir une spécification
d'une page dans `docs/SPEC-alerte.md` : qui est prévenu, quand, comment, à quelle fréquence, ce
qui est hors périmètre, et comment on saura que c'est terminé.

- Terminé quand : un collègue qui n'a pas suivi la discussion peut lire la page et dire ce qui sera livré.

### 2.4 Exporter les retards au format CSV (niveau 2)

La commande `retards` accepte `--format csv` et produit un fichier lisible par un tableur : une
ligne d'en-tête, puis une ligne par intervention en retard, avec l'ancienneté en jours.

- Terminé quand : le fichier s'ouvre correctement dans un tableur, accents compris, et un test vérifie le contenu produit.

### 2.5 Une nouvelle priorité « critique » (niveau 2)

Les fuites de gaz et les pannes d'ascenseur doivent être traitées le jour même. Ajouter la
priorité `critique` : en retard dès le lendemain de la création, affichée avant les urgentes.

- Point d'attention : cherchez avec l'agent tous les endroits du code où les priorités sont listées, il y en a plus d'un.
- Terminé quand : tri, retards et export gèrent la nouvelle priorité, tests à l'appui.

### 2.6 Une sortie lisible par une autre application (niveau 3)

Toutes les commandes acceptent `--json` et produisent une sortie JSON stable, documentée dans le
README, sans casser l'affichage actuel.

- Terminé quand : `node src/cli.js retards --date 2026-11-24 --json` produit un JSON valide, et le plan de l'agent a été découpé en au moins trois étapes committées séparément.

---

## Atelier 3 : une règle métier avec ses tests, puis la revue croisée

Objectif commun, quel que soit l'exercice :

1. Confier la règle à l'agent, **tests compris**.
2. Le laisser lancer les tests et se corriger jusqu'au vert.
3. Relire les tests : couvrent-ils bien la règle ?
4. Échanger votre diff avec votre voisin et la relire avec la grille de revue.

### 3.1 Ticket n° 3 : la règle « à relancer » (référence, niveau 2)

Une intervention de priorité normale, au statut `ouverte`, sans technicien affecté, créée depuis
plus de 3 jours, est « à relancer ». Une intervention urgente n'est jamais « à relancer » : elle
passe directement en retard.

- Ajouter une commande `relances` qui liste ces interventions.
- Terminé quand : les tests couvrent au moins le cas à 3 jours, le cas à 4 jours, le cas avec technicien et le cas urgent.

### 3.2 Les délais en jours ouvrés (niveau 3)

Aujourd'hui, une intervention normale créée un vendredi est en retard le jeudi suivant, week-end
compris. Le métier veut compter en jours ouvrés : samedi et dimanche ne comptent pas.

- Terminé quand : les tests couvrent une création le vendredi, une création le lundi, et un délai qui traverse deux week-ends.
- Question à trancher avec l'agent avant de coder : les jours fériés sont-ils dans le périmètre ?

### 3.3 L'escalade des urgences (niveau 2)

Une intervention urgente en retard depuis plus de 3 jours est « à escalader » : elle doit remonter
au responsable d'agence. Ajouter une commande `escalades`.

- Terminé quand : les tests distinguent clairement « en retard » et « à escalader », bornes comprises.

### 3.4 La charge par technicien (niveau 2)

Un technicien ne devrait pas avoir plus de 3 interventions planifiées en même temps. Ajouter une
commande `charge` qui affiche le nombre d'interventions planifiées par technicien, et signale
ceux qui dépassent.

- Terminé quand : les tests couvrent un technicien sans intervention, un à la limite et un au-dessus.

### 3.5 Refuser les données incohérentes au chargement (niveau 2)

Aujourd'hui, un statut ou une priorité inconnus sont acceptés sans rien dire. Faire en sorte que
le chargement signale chaque ligne invalide, avec son numéro et la raison, puis continue avec les
lignes valides.

- Terminé quand : les tests couvrent une priorité inconnue, un statut inconnu et une date mal formée.

### 3.6 Le code ancien : figer puis réécrire (niveau 3)

La fonction `exp` de `src/service.js` produit l'export texte. Elle fonctionne, personne ne la
comprend, elle n'a aucun test.

1. Faire écrire des tests qui figent exactement son comportement actuel, bizarreries comprises.
2. La faire renommer et réécrire lisiblement, tests verts à chaque étape.

- Terminé quand : la sortie de `node src/cli.js export --date 2026-11-24` est identique avant et après, au caractère près.

### 3.7 Relire sans avoir écrit (niveau 1, sans code)

Mettez-vous en binôme avec quelqu'un qui a traité un autre exercice de cet atelier. Vous ne codez
pas : vous êtes le relecteur. Faites relire sa diff par votre agent, puis relisez-la vous-même
avec la grille, et comparez ce que chacun a trouvé.

- Terminé quand : vous avez remis à l'auteur au moins une remarque que l'agent n'avait pas faite, ou expliqué pourquoi vous n'en avez pas.

---

## Atelier 4 : votre plan d'action

Ici, on quitte le dépôt d'exercice pour votre projet réel. Travail individuel, sur papier ou dans
le document partagé. Choisissez un format.

### 4.1 La fiche « Lundi matin » (référence)

Complétez la fiche du support : le dépôt sur lequel vous commencez, la première tâche que vous
confierez à un agent, ce qui manque dans ce dépôt.

### 4.2 Le brief de votre première tâche

Choisissez une vraie tâche à faible risque de votre backlog et rédigez son brief en quatre
éléments : objectif, contexte, contraintes, critère de fin. Faites-le challenger par l'agent :
« quelles questions te poserais-tu avant de commencer ? »

### 4.3 Le brouillon de votre AGENTS.md

De mémoire, sans le code sous les yeux, écrivez l'`AGENTS.md` de votre projet principal :
commandes, conventions, vocabulaire métier, interdits. Notez ce que vous ne savez pas : c'est
la liste de ce qu'il faudra aller chercher lundi.

### 4.4 L'inventaire de vos contrôles

Pour votre projet principal, répondez par écrit : quelle commande prouve que rien n'est cassé ?
Combien de temps prend-elle ? Qu'est-ce qu'elle ne vérifie pas ? Si la réponse à la première
question est « on teste à la main », c'est votre premier chantier.
