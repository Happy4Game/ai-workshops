# Interventions : dépôt d'exercice de la formation « Coder avec l'IA »

Petite application de suivi des demandes d'intervention technique d'un bailleur. Toutes les
données sont fictives : aucun nom de locataire, uniquement des références de lots et de techniciens.

## Prérequis

Node.js 20 ou plus récent. Aucune dépendance à installer, pas de `npm install`.

## Commandes

```
npm test                                      # lancer les tests
node src/cli.js liste                         # toutes les interventions, par priorité
node src/cli.js retards --date 2026-11-24     # interventions en retard à cette date
node src/cli.js export --date 2026-11-24      # export texte (code ancien)
```

L'option `--date` simule la date du jour, pour obtenir des résultats reproductibles.
L'option `--fichier chemin.csv` charge un autre fichier de données que celui par défaut.

## Organisation

- `src/depot.js` : lecture du fichier CSV et structure d'une intervention
- `src/service.js` : règles métier (délais, retards, tri, export)
- `src/cli.js` : ligne de commande
- `donnees/interventions.csv` : jeu de données fictif
- `tests/` : tests unitaires (lanceur de tests intégré à Node.js)
- `donnees/export-tableur.csv` : le même jeu de données, exporté depuis un tableur (exercice 1.4)
- `TICKETS.md` : les exercices des ateliers, plusieurs au choix pour chacun

Committez à chaque étape qui fonctionne : c'est ce qui permet de revenir en arrière pendant les ateliers.
Si vous êtes parti de l'archive zip plutôt que d'un clone, commencez par
`git init && git add . && git commit -m "Version initiale"`.

Ce dépôt ne contient volontairement pas de fichier `AGENTS.md` : vous l'écrirez pendant l'atelier 2.
