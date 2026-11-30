# Interventions : dépôt d'exercice de la formation « Coder avec l'IA »

Application de suivi des demandes d'intervention technique d'un bailleur : résidences, lots,
techniciens, délais de prise en charge. Toutes les données sont fictives : aucun nom de locataire,
uniquement des références de lots et de techniciens.

## Deux façons de travailler

**En ligne, sans rien installer.** Avec un compte GitHub, ouvrez le dépôt dans un environnement jetable :

[![Ouvrir dans GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/agence-awelty/ai-workshops)

Après une à deux minutes, vous obtenez un éditeur dans le navigateur, avec un terminal, Node.js et l'agent
Mistral Vibe déjà installés. Lancez `vibe` dans le terminal et collez la clé fournie par le formateur.
En fin de journée, supprimez l'environnement depuis github.com/codespaces.

**Sur votre poste.** Il vous faut Node.js 20 ou plus récent, git et un agent de code. Aucune dépendance à
installer, pas de `npm install`.

## Commandes

```
npm test                                         # lancer les tests
node src/cli.js liste                            # toutes les interventions, par priorité
node src/cli.js retards --date 2026-11-24        # interventions en retard à cette date
node src/cli.js affecter --date 2026-11-24       # technicien proposé pour chaque intervention non affectée
node src/cli.js residences                       # les résidences et leurs interventions en cours
node src/cli.js commentaires                     # commentaires des locataires sur les interventions en cours
node src/cli.js export --date 2026-11-24         # export texte (code ancien)
node src/cli.js page --date 2026-11-24           # écrit le tableau de bord dans sortie/tableau-de-bord.html
npm run web                                      # sert le tableau de bord sur http://localhost:3000
```

L'option `--date` simule la date du jour, pour obtenir des résultats reproductibles.
L'option `--fichier chemin.csv` charge un autre fichier d'interventions que celui par défaut.

## Voir le résultat dans un navigateur

`npm run web` démarre un petit serveur, puis ouvrez http://localhost:3000/?date=2026-11-24
(dans Codespaces, l'aperçu s'ouvre tout seul). La page est recalculée à chaque rechargement :
demandez une modification à votre agent, rechargez, et regardez ce qui a changé. C'est le moyen le
plus simple de vérifier son travail d'un coup d'œil.

Les exercices s'affichent aussi en cartes, filtrables par niveau : http://localhost:3000/exercices

## Organisation

- `src/cli.js` : ligne de commande, une branche par commande
- `src/config.js` : paramètres métier (délais, priorités, charge maximale)
- `src/dates.js` : calculs de dates
- `src/depot/` : lecture des fichiers CSV (interventions, résidences, techniciens)
- `src/metier/` : règles métier (retards, tri, affectation des techniciens)
- `src/rapports/` : mise en forme des sorties : tableaux texte, tableau de bord HTML, export hérité de l'ancien outil
- `src/web.js` : petit serveur web qui affiche le tableau de bord
- `donnees/` : jeux de données fictifs
- `docs/NOTES-HISTORIQUES.md` : notes laissées par l'équipe précédente
- `tests/` : tests unitaires (lanceur de tests intégré à Node.js)
- `TICKETS.md` : les exercices des ateliers, trois au choix pour chacun

Committez à chaque étape qui fonctionne : c'est ce qui permet de revenir en arrière pendant les ateliers.
Si vous êtes parti de l'archive zip plutôt que d'un clone, commencez par
`git init && git add . && git commit -m "Version initiale"`.

Ce dépôt ne contient volontairement pas de fichier `AGENTS.md` : vous l'écrirez pendant l'atelier 2.
