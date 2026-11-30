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

## Démarrer

```
npm test        # lancer les tests
npm run web     # démarrer l'application
```

Ouvrez ensuite http://localhost:3000/ (dans Codespaces, l'aperçu s'ouvre tout seul). Vous y trouvez
le tableau de bord des interventions et, sur http://localhost:3000/exercices, les exercices atelier
par atelier.

Chaque page est recalculée à chaque rechargement : demandez une modification à votre agent,
rechargez, et regardez ce qui a changé. C'est le moyen le plus simple de vérifier son travail.

Sur le tableau de bord, le champ « Date de situation » simule la date du jour (les données fictives
sont figées au 24 novembre 2026) et le menu « Données » charge un autre fichier d'interventions.

Les mêmes informations existent en ligne de commande, pour ceux qui préfèrent le terminal :
`node src/cli.js liste`, `retards`, `affecter`, `residences`, `commentaires`, `export`, avec les
options `--date 2026-11-24` et `--fichier chemin.csv`.

## Organisation

- `src/config.js` : paramètres métier (délais, priorités, charge maximale)
- `src/dates.js` : calculs de dates
- `src/depot/` : lecture des fichiers CSV (interventions, résidences, techniciens)
- `src/metier/` : règles métier (retards, tri, affectation des techniciens)
- `src/rapports/` : mise en forme : `page.js` (tableau de bord), `exercices.js` (page des exercices), export hérité de l'ancien outil
- `src/cli.js` : la même application en ligne de commande
- `src/web.js` : serveur web de l'application, une branche par adresse
- `src/donnees.js` : chargement des jeux de données
- `donnees/` : jeux de données fictifs
- `docs/NOTES-HISTORIQUES.md` : notes laissées par l'équipe précédente
- `tests/` : tests unitaires (lanceur de tests intégré à Node.js)
- `TICKETS.md` : les exercices des ateliers, trois au choix pour chacun

Committez à chaque étape qui fonctionne : c'est ce qui permet de revenir en arrière pendant les ateliers.
Si vous êtes parti de l'archive zip plutôt que d'un clone, commencez par
`git init && git add . && git commit -m "Version initiale"`.

Ce dépôt ne contient volontairement pas de fichier `AGENTS.md` : vous l'écrirez pendant l'atelier 2.
