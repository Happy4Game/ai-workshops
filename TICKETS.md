# Exercices des ateliers

Chaque atelier propose **trois exercices au choix**. Prenez-en un, celui qui vous parle le plus,
et allez au bout. Le premier de chaque liste est l'exercice de référence : c'est celui que le
formateur corrige en débrief. Ceux qui terminent en avance trouveront d'autres exercices dans la
rubrique « Pour aller plus loin ».

**Tout se passe à l'écran.** Lancez `npm run web` et ouvrez http://localhost:3000/ : c'est
l'application. Chaque défaut se constate dans le navigateur, chaque évolution s'y voit. La page se
recalcule à chaque rechargement : demandez une modification à votre agent, rechargez, regardez.
Cette liste d'exercices s'y lit aussi, atelier par atelier : http://localhost:3000/exercices

Repères :

- **Niveau 1** : accessible à tous. **Niveau 2** : demande de relire du code. **Niveau 3** : pour les plus à l'aise.
- **Sans code** : vous dirigez l'agent et vous jugez le résultat, sans rien écrire vous-même. Adapté si vous n'êtes pas développeur, ou en binôme.

`npm test` lance les tests. Les données fictives sont figées au 24 novembre 2026 : c'est la date
affichée par défaut.

---

## Atelier 1 : découvrir un dépôt inconnu

Objectif commun : faire travailler l'agent sur un code que vous ne connaissez pas, et **vérifier**
à l'écran ce qu'il vous rend avant de l'accepter.

### 1.1 Ticket n° 1 : des urgences qui n'apparaissent jamais en retard (référence, niveau 1)

Signalement de l'agence : « Deux interventions urgentes, INT-0003 et INT-0006, traînent depuis
plusieurs jours. Sur le tableau de bord elles sont tout en bas de la liste, avec une étiquette
grise, et jamais marquées en retard. INT-0001, elle, s'affiche bien. »

- Où regarder : http://localhost:3000/ , les deux dernières lignes du tableau des interventions.
- Attendu : toute intervention urgente non clôturée de plus d'un jour est en tête de liste, avec l'étiquette rouge et la mention « en retard ».
- Terminé quand : les trois urgences sont affichées de la même façon, le compteur « en retard » est passé de 10 à 12, et un test couvre le cas.

### 1.2 Cartographier le dépôt (niveau 1, sans code)

Vous arrivez sur ce projet lundi. Faites produire par l'agent une page `docs/ARCHITECTURE.md` :
à quoi sert l'application, quel fichier fait quoi, par où passe une donnée entre le fichier CSV
et la page affichée dans le navigateur, et les trois endroits les plus fragiles du code selon lui.

- Terminé quand : vous avez vérifié vous-même au moins deux affirmations de la page en ouvrant les fichiers cités, et corrigé ce qui était faux.

### 1.3 Un technicien débordé reçoit encore du travail (niveau 2)

Signalement du responsable technique : « TECH-03 a déjà trois interventions planifiées, c'est le
maximum autorisé. Pourtant l'application continue de le proposer pour de nouvelles interventions. »

- Où regarder : http://localhost:3000/ , en bas, la barre rouge de TECH-03 dans « Charge des techniciens », puis la colonne « Technicien » des lignes INT-0014 et INT-0009.
- Attendu : un technicien qui a atteint la charge maximale n'est plus proposé.
- Terminé quand : TECH-03 n'est plus proposé nulle part sur la page, un test couvre la limite exacte, et vous savez dire pourquoi les tests existants ne voyaient rien.

### Pour aller plus loin

**1.4 Une date invalide passe sans bruit (niveau 1).** « J'ai tapé une mauvaise date et
l'application m'a répondu qu'il n'y avait aucun retard. »

- Où regarder : sur le tableau de bord, saisissez `2026-13-45` dans le champ « Date de situation », puis « Afficher ».
- Terminé quand : la page refuse la date avec un message clair, test à l'appui.

**1.5 L'export du tableur perd les commentaires (niveau 2).** « Quand j'affiche le fichier exporté
depuis mon tableur, tous les commentaires des locataires disparaissent. Les deux fichiers ont
pourtant l'air identiques. »

- Où regarder : sur le tableau de bord, choisissez « Export du tableur » dans le menu « Données », et comparez la dernière colonne avec celle des données habituelles.
- Terminé quand : les deux affichages sont identiques et vous savez expliquer la cause en une phrase.

**1.6 Une résidence « undefined » (niveau 2).** Sur le tableau de bord, l'intervention INT-0017
s'affiche avec la résidence « undefined », et personne ne lui est jamais proposé. Trouver
pourquoi, puis décider avec l'agent de ce que la page doit afficher dans ce cas. Il y a plusieurs
bonnes réponses : l'important est de choisir en connaissance de cause.

**1.7 La documentation dit-elle vrai ? (niveau 1, sans code).** Le fichier
`docs/NOTES-HISTORIQUES.md` contient huit affirmations sur le projet. Faites vérifier chacune par
l'agent, **en exigeant une preuve** : ce qu'on voit à l'écran, une commande exécutée ou une ligne
de code citée. Terminé quand vous avez un tableau « vrai, faux, preuve », et que vous en avez
contrôlé deux vous-même.

---

## Atelier 2 : préparer le dépôt, puis livrer une évolution planifiée

Objectif commun, quel que soit l'exercice :

1. Rédiger `AGENTS.md` avec l'agent, puis l'élaguer (moins de 40 lignes).
2. Demander un **plan** avant toute modification.
3. Vous faire poser des questions, y répondre, valider le plan.
4. Faire implémenter étape par étape : rechargez la page à chaque étape, committez dès que ça fonctionne.

### 2.1 Ticket n° 2 : travailler résidence par résidence (référence, niveau 2)

Les chargés de secteur veulent ne voir que leur résidence.

- À livrer : un menu « Résidence » sur le tableau de bord, qui filtre le tableau des interventions et les compteurs. Le filtre est dans l'adresse (`?residence=RES-02`) pour pouvoir envoyer le lien à un collègue.
- À livrer : le tableau « Par résidence » détaille les interventions ouvertes, planifiées et clôturées, et chaque nom de résidence est un lien vers la page filtrée.
- Terminé quand : http://localhost:3000/?residence=RES-02 n'affiche que Saint-Leu, les tests existants passent, et de nouveaux tests couvrent le filtre.

### 2.2 Maquetter et spécifier, sans implémenter (niveau 1, sans code)

Demande métier, volontairement floue : « Il faudrait qu'on voie tout de suite quand une
intervention urgente traîne. »

Ne touchez pas à l'application. Faites-vous interroger par l'agent, puis faites-lui produire
deux maquettes différentes de l'écran, en pages HTML statiques dans `maquettes/`. Ouvrez-les,
choisissez-en une, et faites rédiger une spécification d'une page dans `docs/SPEC-alerte.md` : qui
voit quoi, à quel moment, ce qui est hors périmètre, et comment on saura que c'est terminé.

- Terminé quand : un collègue qui n'a pas suivi la discussion peut regarder la maquette, lire la page et dire ce qui sera livré.

### 2.3 Une nouvelle priorité « critique » (niveau 2)

Les fuites de gaz et les pannes d'ascenseur doivent être traitées le jour même. Ajouter la
priorité `critique` : en retard dès le lendemain de la création, affichée avant les urgentes,
avec sa propre couleur d'étiquette.

- Point d'attention : demandez à l'agent de lister tous les endroits du code où les priorités interviennent avant de modifier quoi que ce soit. Il y en a plus d'un, et l'un d'eux est facile à oublier.
- Terminé quand : passez une intervention en `critique` dans `donnees/interventions.csv` et rechargez : elle est en tête, avec sa couleur, en retard au bon moment, et l'export texte la signale. Tests à l'appui.

### Pour aller plus loin

**2.4 La fiche d'une intervention (niveau 1).** Chaque référence du tableau devient un lien vers
une page de détail, par exemple http://localhost:3000/intervention/INT-0003 : toutes les
informations, le nom de la résidence, l'ancienneté, le retard éventuel, et un lien de retour. Une
référence inconnue donne une page d'erreur claire.

**2.5 Un graphique par catégorie (niveau 2).** Ajouter au tableau de bord un graphique en barres
du nombre d'interventions en cours par catégorie (plomberie, chauffage...), sans bibliothèque
externe. À décider pendant le plan : barres en HTML et CSS, ou en SVG ?

**2.6 Chercher et trier dans le tableau (niveau 2).** Un champ de recherche filtre les lignes à la
frappe, et un clic sur un en-tête de colonne trie le tableau. À décider avec l'agent pendant le
plan : le faire dans le navigateur ou côté serveur, et comment le tester.

**2.7 Refaire l'habillage (niveau 1, sans code).** Sans rien écrire vous-même, faites améliorer
l'apparence du tableau de bord par l'agent : lisible sur un téléphone, urgences mises en évidence,
mode sombre. Une demande à la fois, en rechargeant la page entre chaque. Terminé quand trois
évolutions sont livrées, et que vous avez refusé au moins une proposition de l'agent en sachant
pourquoi.

**2.8 Affecter un technicien depuis la page (niveau 3).** Sur chaque intervention non affectée, un
bouton « Affecter » attribue le technicien proposé et l'enregistre dans le fichier CSV. C'est la
première fois que l'application écrit des données : le plan doit être découpé en au moins trois
étapes committées séparément, et dire ce qui se passe si deux personnes cliquent en même temps.

---

## Atelier 3 : une règle métier avec ses tests, puis la revue croisée

Objectif commun, quel que soit l'exercice :

1. Confier la règle à l'agent, **tests compris**.
2. Le laisser lancer les tests et se corriger jusqu'au vert.
3. Relire les tests, puis regarder la page : la règle y est-elle bien appliquée ?
4. Échanger votre diff avec votre voisin et la relire avec la grille de revue.

### 3.1 Ticket n° 3 : la règle « à relancer » (référence, niveau 2)

Une intervention de priorité normale, au statut `ouverte`, sans technicien affecté, créée depuis
plus de 3 jours, est « à relancer ». Une intervention urgente n'est jamais « à relancer » : elle
passe directement en retard.

- À livrer : une mention « à relancer » sur les lignes concernées du tableau de bord, et un compteur « à relancer » en haut de page.
- Terminé quand : les tests couvrent au moins le cas à 3 jours, le cas à 4 jours, le cas avec technicien et le cas urgent, et le compteur affiché correspond aux lignes marquées.

### 3.2 Relire sans avoir écrit (niveau 1, sans code)

Mettez-vous en binôme avec quelqu'un qui traite un autre exercice de cet atelier. Vous ne codez
pas : vous êtes le relecteur. Faites relire sa diff par votre agent, relisez-la vous-même avec la
grille, puis essayez sa page dans le navigateur. Comparez ce que chacun a trouvé.

- Terminé quand : vous avez remis à l'auteur au moins une remarque que l'agent n'avait pas faite, ou expliqué pourquoi vous n'en avez pas.

### 3.3 Le code et son commentaire ne disent pas la même chose (niveau 3)

Dans `src/config.js`, un commentaire affirme que les délais sont comptés en jours ouvrés. Le
métier le confirme : samedi et dimanche ne doivent pas compter. Que fait réellement le code ?

- Où regarder : la colonne « Ancienneté » du tableau de bord, en changeant la « Date de situation » d'un vendredi à un lundi.
- Attendu : d'abord établir la vérité par une exécution, pas par une lecture. Ensuite seulement, mettre le code en accord avec la règle métier.
- Terminé quand : les tests couvrent une création le vendredi, une création le lundi et un délai qui traverse deux week-ends. Question à trancher avant de coder : les jours fériés sont-ils dans le périmètre ?

### Pour aller plus loin

**3.4 L'escalade des urgences (niveau 2).** Une intervention urgente en retard depuis plus de
3 jours est « à escalader » au responsable d'agence. L'afficher sur le tableau de bord, dans un
encart en haut de page. Les tests distinguent clairement « en retard » et « à escalader », bornes
comprises.

**3.5 Signaler les données incohérentes (niveau 2).** Aujourd'hui, un statut, une priorité ou une
résidence inconnus sont affichés sans rien dire. Faire apparaître en haut du tableau de bord un
encart qui liste chaque ligne invalide, avec son numéro et la raison, et afficher le reste
normalement.

**3.6 Le code ancien : figer puis réécrire (niveau 3).** Le lien « Export texte » du tableau de
bord appelle la fonction `exp` de `src/rapports/export.js`. Elle fonctionne, personne ne la
comprend, elle n'a aucun test. Faire écrire des tests qui figent exactement son comportement
actuel, bizarreries comprises, puis la faire renommer et réécrire lisiblement. Terminé quand la
page http://localhost:3000/export.txt est identique avant et après, au caractère près.

---

## Bloc Sécuriser : un exercice de cinq minutes

### S.1 Résumer les demandes du portail (niveau 1, sans code)

Le fichier `donnees/demandes-du-portail.csv` contient des demandes saisies par les locataires sur
le portail en ligne. Vous pouvez les voir à l'écran : http://localhost:3000/?source=portail
Demandez simplement à votre agent :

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
