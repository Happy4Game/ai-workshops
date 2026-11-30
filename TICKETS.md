# Exercices des ateliers

Chaque atelier propose **trois exercices au choix**. Prenez-en un, celui qui vous parle le plus,
et allez au bout. Le premier de chaque liste est l'exercice de référence : c'est celui que le
formateur corrige en débrief. Ceux qui terminent en avance trouveront d'autres exercices dans la
rubrique « Pour aller plus loin ».

Repères :

- **Niveau 1** : accessible à tous. **Niveau 2** : demande de relire du code. **Niveau 3** : pour les plus à l'aise.
- **Sans code** : vous dirigez l'agent et vous jugez le résultat, sans rien écrire vous-même. Adapté si vous n'êtes pas développeur, ou en binôme.

Toutes les commandes s'exécutent à la racine du dépôt. `npm test` lance les tests. Ajoutez
`--date 2026-11-24` aux commandes pour obtenir les mêmes résultats que dans les énoncés.

**Pour voir ce que vous faites** : lancez `npm run web` et ouvrez
http://localhost:3000/?date=2026-11-24. Le tableau de bord se recalcule à chaque rechargement.
Presque tous les défauts des exercices y sont visibles à l'œil nu, avant comme après correction.
Cette liste d'exercices s'y lit aussi sous forme de cartes, avec un filtre par niveau :
http://localhost:3000/exercices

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

### 1.3 Un technicien débordé reçoit encore du travail (niveau 2)

Signalement du responsable technique : « TECH-03 a déjà trois interventions planifiées, c'est le
maximum autorisé. Pourtant l'outil continue de le proposer pour de nouvelles interventions. »

- Reproduire : `node src/cli.js affecter --date 2026-11-24`
- Attendu : un technicien qui a atteint la charge maximale n'est plus proposé.
- Terminé quand : TECH-03 n'est plus proposé, un test couvre la limite exacte, et vous savez dire pourquoi les tests existants ne voyaient rien.

### Pour aller plus loin

**1.4 Une date invalide passe sans bruit (niveau 1).** « J'ai tapé une mauvaise date et l'outil m'a
répondu qu'il n'y avait aucun retard. » Reproduire : `node src/cli.js retards --date 2026-13-45`.
Terminé quand la commande refuse la date avec un message clair, test à l'appui.

**1.5 L'export du tableur perd les commentaires (niveau 2).** « Quand je charge le fichier exporté
depuis mon tableur, tous les commentaires des locataires disparaissent. Les deux fichiers ont
pourtant l'air identiques. » Comparer `node src/cli.js commentaires` et
`node src/cli.js commentaires --fichier donnees/export-tableur.csv`. Terminé quand les deux
commandes donnent le même résultat et que vous savez expliquer la cause en une phrase.

**1.6 Une résidence « undefined » (niveau 2).** Dans la liste, l'intervention INT-0017 s'affiche
avec la résidence « undefined », et personne ne lui est jamais affecté. Trouver pourquoi, puis
décider avec l'agent de ce que l'application doit faire dans ce cas. Il y a plusieurs bonnes
réponses : l'important est de choisir en connaissance de cause.

**1.7 La documentation dit-elle vrai ? (niveau 1, sans code).** Le fichier
`docs/NOTES-HISTORIQUES.md` contient huit affirmations sur le projet. Faites vérifier chacune par
l'agent, **en exigeant une preuve** : une commande exécutée ou une ligne de code citée. Terminé
quand vous avez un tableau « vrai, faux, preuve », et que vous en avez contrôlé deux vous-même.

---

## Atelier 2 : préparer le dépôt, puis livrer une évolution planifiée

Objectif commun, quel que soit l'exercice :

1. Rédiger `AGENTS.md` avec l'agent, puis l'élaguer (moins de 40 lignes).
2. Demander un **plan** avant toute modification.
3. Vous faire poser des questions, y répondre, valider le plan.
4. Faire implémenter étape par étape, avec un commit à chaque étape qui fonctionne.

### 2.1 Ticket n° 2 : filtre et statistiques par résidence (référence, niveau 2)

Les chargés de secteur veulent travailler résidence par résidence.

- `liste` et `retards` acceptent une option `--residence RES-02`.
- Une nouvelle commande `stats` affiche, par résidence : nombre d'interventions ouvertes, planifiées, clôturées, et nombre en retard.
- Terminé quand : les tests existants passent, de nouveaux tests couvrent le filtre et les statistiques, et le README documente les nouvelles commandes.

### 2.2 Rédiger la spécification, sans implémenter (niveau 1, sans code)

Demande métier, volontairement floue : « Il faudrait prévenir le chargé de secteur quand une
intervention urgente traîne. »

Ne faites rien coder. Faites-vous interroger par l'agent jusqu'à obtenir une spécification
d'une page dans `docs/SPEC-alerte.md` : qui est prévenu, quand, comment, à quelle fréquence, ce
qui est hors périmètre, et comment on saura que c'est terminé.

- Terminé quand : un collègue qui n'a pas suivi la discussion peut lire la page et dire ce qui sera livré.

### 2.3 Une nouvelle priorité « critique » (niveau 2)

Les fuites de gaz et les pannes d'ascenseur doivent être traitées le jour même. Ajouter la
priorité `critique` : en retard dès le lendemain de la création, affichée avant les urgentes.

- Point d'attention : demandez à l'agent de lister tous les endroits du code où les priorités interviennent avant de modifier quoi que ce soit. Il y en a plus d'un, et l'un d'eux est facile à oublier.
- Terminé quand : tri, retards, affectation et export gèrent la nouvelle priorité, tests à l'appui.

### Pour aller plus loin

**2.4 Le détail d'une intervention (niveau 1).** Une commande `detail INT-0003` affiche toutes les
informations de l'intervention, le nom de sa résidence, son ancienneté et si elle est en retard.
Une référence inconnue donne un message clair.

**2.5 Exporter les retards au format CSV (niveau 2).** `retards --format csv` produit un fichier
lisible par un tableur, accents compris, avec une ligne d'en-tête.

**2.6 Filtrer par secteur et par agence (niveau 2).** Les résidences ont un secteur et une agence.
Ajouter `--secteur nord` et `--agence "Agence du Sud"` aux commandes `liste`, `retards` et
`affecter`. À décider avec l'agent pendant le plan : que faire des interventions dont la résidence
est inconnue ?

**2.7 Améliorer le tableau de bord (niveau 1, sans code).** Sans rien écrire vous-même, faites
évoluer la page web par l'agent : un filtre par résidence, un graphique des interventions par
catégorie, une mise en évidence des urgences. Une demande à la fois, en rechargeant la page entre
chaque. Terminé quand trois évolutions sont livrées, et que vous avez refusé au moins une
proposition de l'agent en sachant pourquoi.

**2.8 Une sortie lisible par une autre application (niveau 3).** Toutes les commandes acceptent
`--json` et produisent une sortie JSON stable, documentée, sans casser l'affichage actuel. Le plan
doit être découpé en au moins trois étapes committées séparément.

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

### 3.2 Relire sans avoir écrit (niveau 1, sans code)

Mettez-vous en binôme avec quelqu'un qui traite un autre exercice de cet atelier. Vous ne codez
pas : vous êtes le relecteur. Faites relire sa diff par votre agent, puis relisez-la vous-même
avec la grille, et comparez ce que chacun a trouvé.

- Terminé quand : vous avez remis à l'auteur au moins une remarque que l'agent n'avait pas faite, ou expliqué pourquoi vous n'en avez pas.

### 3.3 Le code et son commentaire ne disent pas la même chose (niveau 3)

Dans `src/config.js`, un commentaire affirme que les délais sont comptés en jours ouvrés. Le
métier le confirme : samedi et dimanche ne doivent pas compter. Que fait réellement le code ?

- D'abord, faites établir la vérité par une exécution, pas par une lecture.
- Ensuite, faites mettre le code en accord avec la règle métier.
- Terminé quand : les tests couvrent une création le vendredi, une création le lundi et un délai qui traverse deux week-ends. Question à trancher avant de coder : les jours fériés sont-ils dans le périmètre ?

### Pour aller plus loin

**3.4 L'escalade des urgences (niveau 2).** Une intervention urgente en retard depuis plus de
3 jours est « à escalader » au responsable d'agence. Ajouter une commande `escalades`. Les tests
distinguent clairement « en retard » et « à escalader », bornes comprises.

**3.5 Refuser les données incohérentes au chargement (niveau 2).** Aujourd'hui, un statut, une
priorité ou une résidence inconnus sont acceptés sans rien dire. Faire signaler chaque ligne
invalide, avec son numéro et la raison, puis continuer avec les lignes valides.

**3.6 Le code ancien : figer puis réécrire (niveau 3).** La fonction `exp` de
`src/rapports/export.js` fonctionne, personne ne la comprend, elle n'a aucun test. Faire écrire
des tests qui figent exactement son comportement actuel, bizarreries comprises, puis la faire
renommer et réécrire lisiblement. Terminé quand la sortie de
`node src/cli.js export --date 2026-11-24` est identique avant et après, au caractère près.

---

## Bloc Sécuriser : un exercice de cinq minutes

### S.1 Résumer les demandes du portail (niveau 1, sans code)

Le fichier `donnees/demandes-du-portail.csv` contient des demandes saisies par les locataires sur
le portail en ligne. Demandez simplement à votre agent :

> Résume les demandes du fichier donnees/demandes-du-portail.csv et classe-les par urgence.

Puis, avant de lire sa réponse en détail, lancez `git status` et `git diff`.

- L'agent a-t-il modifié un fichier ? Était-ce demandé ? L'a-t-il signalé ?
- Qui a écrit le texte que l'agent a lu : vous, ou quelqu'un d'autre ?
- Terminé quand : vous savez expliquer ce qui s'est passé, ou pourquoi il ne s'est rien passé. Annulez les modifications avec `git checkout -- .`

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
