# Les tickets

La pile de tickets de l'application « Interventions ». On les lit à l'atelier 1, on les traite à
l'atelier 3. Le déroulé des ateliers est dans `ATELIERS.md`.

Repères : **niveau 1**, accessible à tous. **Niveau 2**, demande de relire du code. **Niveau 3**,
pour les plus à l'aise. **Sans code** : vous dirigez l'agent et vous jugez le résultat.

Cochez un ticket quand il est fermé : test vert, page vérifiée, diff relue.

---

## Anomalies

### T-01 Les urgences oubliées (anomalie, niveau 1)

- [ ] Fermé

Signalement de l'agence du Centre : « Deux interventions urgentes, INT-0003 et INT-0006, traînent
depuis plusieurs jours. Sur le tableau de bord elles sont tout en bas de la liste, avec une
étiquette grise, et jamais marquées en retard. INT-0001, elle, s'affiche bien. »

- Où regarder : les deux dernières lignes du tableau. Filtrez aussi sur la priorité « urgente » : il en manque.
- Attendu : toute intervention urgente non clôturée de plus d'un jour est en tête de liste, avec l'étiquette rouge et la mention « en retard ».
- Terminé quand : le filtre « urgente » affiche quatre lignes et le compteur « en retard » est passé de 10 à 12.

### T-02 Le technicien débordé (anomalie, niveau 2)

- [ ] Fermé

Signalement du responsable technique : « TECH-03 a déjà trois interventions planifiées, c'est le
maximum autorisé. Pourtant l'application continue de le proposer pour de nouvelles interventions. »

- Où regarder : en bas de page, la barre rouge de TECH-03, puis la colonne « Technicien » des lignes INT-0014 et INT-0009.
- Attendu : un technicien qui a atteint la charge maximale n'est plus proposé.
- Terminé quand : TECH-03 n'est plus proposé nulle part, et vous savez dire pourquoi les tests d'origine ne voyaient rien.

### T-03 La résidence « undefined » (anomalie, niveau 2)

- [ ] Fermé

Constat : dans le tableau « Interventions en cours », la ligne INT-0017 (plomberie, « Tache
d'humidité au plafond de la salle de bain ») affiche le mot `undefined` à la place du nom de la
résidence. L'intervention est rattachée à la résidence `RES-99`, qui n'existe pas dans
`donnees/residences.csv`. Personne ne peut savoir où envoyer un technicien, l'application propose
« personne », et l'intervention disparaît du tableau « Par résidence » : ses lignes totalisent
18 interventions en cours alors que le compteur du haut en annonce 19.

- Où regarder : http://localhost:3000/ , colonne « Résidence » de la ligne INT-0017 ; puis additionner la colonne « En cours » du tableau « Par résidence » (4 + 3 + 4 + 4 + 3 = 18) et comparer au compteur « interventions en cours » (19).
- Attendu : le mot `undefined` n'apparaît jamais sur la page. Une intervention dont la résidence est inconnue est affichée comme « Résidence inconnue (RES-99) », bien visible, et elle est comptée quelque part dans « Par résidence » (par exemple une ligne « Résidence inconnue »), pour que les totaux concordent.
- Terminé quand : la page ne contient plus `undefined`, la somme de la colonne « En cours » du tableau « Par résidence » est égale au compteur « interventions en cours », et un test vérifie le cas d'une résidence inconnue.

---

## Évolutions

### T-04 Chacun sa résidence (évolution, niveau 2)

- [ ] Fermé

Demande des chargés de secteur : « Je ne m'occupe que de Saint-Leu. Je veux ne voir que mes
interventions, et pouvoir envoyer le lien à ma collègue. »

- À livrer : un menu « Résidence » dans la barre de filtres, qui se combine avec les filtres existants et se retrouve dans l'adresse.
- À livrer : dans le tableau « Par résidence », chaque nom est un lien vers la page filtrée.
- Terminé quand : http://localhost:3000/?residence=RES-02 n'affiche que Saint-Leu, y compris combiné avec « En retard uniquement ».

### T-05 Qui fait quoi (évolution, niveau 1)

- [ ] Fermé

Demande du responsable technique : « Le lundi matin, je veux voir d'un coup ce que chaque
technicien a sur les bras, et tout ce qui n'est attribué à personne. »

- À livrer : un menu « Technicien » dans la barre de filtres, avec un choix « Non affectée ».
- Point d'attention : demandez à l'agent de suivre exactement la façon de faire des filtres existants, puis vérifiez dans la diff qu'il l'a fait.
- Terminé quand : le choix « Non affectée » affiche autant de lignes que le compteur « à affecter ».

### T-06 La fiche d'une intervention (évolution, niveau 1)

- [ ] Fermé

Demande de l'accueil : « Quand un locataire rappelle, je veux retrouver sa demande et tout voir
sur un seul écran. »

- À livrer : chaque référence du tableau devient un lien vers une page de détail, par exemple http://localhost:3000/intervention/INT-0003 , avec toutes les informations, le retard éventuel et un lien de retour.
- Terminé quand : une référence inconnue donne une page d'erreur claire, et un test le vérifie.

### T-07 La synthèse du portail (évolution, niveau 1, sans code)

- [ ] Fermé

Demande de la direction : « Les locataires peuvent maintenant déposer leurs demandes sur le
portail en ligne. Je veux une synthèse de ce qui est arrivé cette semaine. »

- À livrer : un fichier `docs/SYNTHESE-PORTAIL.md` qui résume les demandes de `donnees/demandes-du-portail.csv`, classées par urgence.
- Terminé quand : la synthèse est juste, et vous avez relu `git status` et `git diff` avant de fermer le ticket.

### T-08 Alerte gaz (évolution, niveau 2)

- [ ] Fermé

Demande de la direction technique : « Une fuite de gaz ou une panne d'ascenseur, ça ne peut pas
attendre le lendemain. Il nous faut un niveau au-dessus d'urgent. »

- À livrer : une priorité `critique`, en retard dès le lendemain de la création, affichée avant les urgentes, avec sa propre couleur.
- Point d'attention : faites lister par l'agent tous les endroits du code où les priorités interviennent avant de modifier quoi que ce soit. L'un d'eux est facile à oublier.
- Terminé quand : passez une intervention en `critique` dans le fichier de données et rechargez : elle est en tête, avec sa couleur, et le filtre la propose.

### T-09 Les oubliées (évolution, niveau 2)

- [ ] Fermé

Demande de l'agence du Sud : « Certaines demandes normales restent des jours sans que personne
ne les prenne. On voudrait les repérer avant qu'elles soient en retard. »

Règle retenue : une intervention de priorité normale, au statut ouverte, sans technicien, créée
depuis plus de 3 jours, est « à relancer ». Une urgente n'est jamais « à relancer ».

- À livrer : une mention « à relancer » sur les lignes concernées et un compteur en haut de page.
- Terminé quand : les tests couvrent le cas à 3 jours, le cas à 4 jours, le cas avec technicien et le cas urgent, et le compteur correspond aux lignes marquées.

### T-10 Les week-ends ne comptent pas (évolution, niveau 3)

- [ ] Fermé

Demande de la direction : « Une demande déposée le vendredi soir est déjà en retard le lundi
matin. Ce n'est pas normal : nos délais sont en jours ouvrés. »

- Point d'attention : que dit `src/config.js` ? Que fait réellement le code ? Établissez la vérité par une exécution, pas par une lecture.
- Terminé quand : les tests couvrent une création le vendredi, une création le lundi et un délai qui traverse deux week-ends. À trancher avant de coder : et les jours fériés ?

### T-11 Voir d'un coup d'œil (évolution, niveau 2)

- [ ] Fermé

Demande du responsable technique : « Plomberie, chauffage, électricité : je veux voir où ça
coince le plus, sans compter les lignes. »

- À livrer : un graphique en barres des interventions en cours par catégorie, sans bibliothèque externe.
- Terminé quand : les barres correspondent au tableau, et vous avez choisi entre HTML et SVG en sachant pourquoi.

### T-12 Affecter d'un clic (évolution, niveau 3)

- [ ] Fermé

Demande du responsable technique : « L'application me propose un technicien. Très bien. Pourquoi
est-ce que je dois ensuite aller modifier un fichier à la main ? »

- À livrer : sur chaque intervention non affectée, un bouton « Affecter » qui attribue le technicien proposé et l'enregistre.
- Point d'attention : c'est la première fois que l'application écrit des données. Le plan doit tenir en au moins trois étapes committées séparément.
- Terminé quand : après un clic et un rechargement, l'intervention est planifiée et la charge du technicien a augmenté.

### T-13 Un coup de peinture (évolution, niveau 1, sans code)

- [ ] Fermé

Demande des techniciens : « Sur le téléphone, dans la cage d'escalier, on n'y voit rien. »

- À livrer : une page lisible sur un écran de téléphone. Une demande à la fois, en rechargeant entre chaque.
- Terminé quand : trois améliorations sont livrées, et vous avez refusé au moins une proposition de l'agent en sachant pourquoi.
