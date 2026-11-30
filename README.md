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
npm test      # lancer les tests
npm start     # démarrer l'application
```

Ouvrez ensuite http://localhost:3000/ (dans Codespaces, l'aperçu s'ouvre tout seul) : c'est le
tableau de bord des interventions, une seule page. Elle est recalculée à chaque rechargement :
demandez une modification à votre agent, rechargez, et regardez ce qui a changé.

Le déroulé des quatre ateliers est dans `ATELIERS.md`. Les tickets à traiter sont dans `TICKETS.md`.
Pour les lire plus confortablement, ouvrez `exercices.html` dans votre navigateur : ce sont les mêmes
contenus, atelier par atelier, avec les demandes à copier.

## Organisation

Cinq fichiers de code, pas de framework :

- `src/serveur.js` : le serveur web
- `src/donnees.js` : lecture des fichiers CSV
- `src/regles.js` : les règles métier (retards, filtres, ordre d'affichage, proposition d'un technicien)
- `src/page.js` : la page HTML du tableau de bord
- `src/config.js` : les paramètres (délais, priorités, charge maximale)
- `donnees/` : les données fictives
- `tests/` : les tests (lanceur intégré à Node.js)
- `docs/NOTES-HISTORIQUES.md` : notes laissées par l'équipe précédente

Committez à chaque étape qui fonctionne : c'est ce qui permet de revenir en arrière pendant les ateliers.
Si vous êtes parti de l'archive zip plutôt que d'un clone, commencez par
`git init && git add . && git commit -m "Version initiale"`.

Ce dépôt ne contient volontairement pas de fichier `AGENTS.md` : vous l'écrirez pendant l'atelier 1.
