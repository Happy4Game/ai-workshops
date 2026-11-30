# Interventions : le projet de la formation « Coder avec l'IA »

Un petit tableau de bord qui suit les demandes de dépannage des locataires d'un bailleur :
résidences, techniciens, délais de prise en charge. C'est le projet sur lequel on travaille toute
la journée. Toutes les données sont fictives.

## Récupérer le projet

**Soit dans votre terminal.** Il vous faut git, Node.js 20 ou plus récent, et un agent de code.

```
git clone https://github.com/agence-awelty/ai-workshops.git
cd ai-workshops
```

**Soit dans GitHub Codespaces**, sans rien installer. Il vous faut un compte GitHub.

[![Ouvrir dans GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/agence-awelty/ai-workshops)

Après une à deux minutes, vous obtenez un éditeur dans le navigateur, avec un terminal, Node.js et
l'agent Mistral Vibe déjà installés. Lancez `vibe` dans le terminal et collez la clé fournie par le
formateur. En fin de journée, supprimez l'environnement depuis github.com/codespaces.

## Démarrer

```
npm test      # lancer les tests
npm start     # démarrer l'application
```

Ouvrez ensuite http://localhost:3000/ (dans Codespaces, l'aperçu s'ouvre tout seul) : c'est le tableau
de bord. Les exercices sont sur http://localhost:3000/exercices , ou par le lien en haut de la page. La page est
recalculée à chaque rechargement : demandez une modification à votre agent, rechargez, et regardez
ce qui a changé. Il n'y a aucune dépendance à installer, pas de `npm install`.

## Les ateliers

| Atelier | Ce qu'on fait | La règle |
|---|---|---|
| 1. Découvrir | Faire connaissance avec le projet et préparer le contexte de l'agent | On ne modifie aucun code |
| 2. Construire le harnais | Donner à l'agent de quoi vérifier son travail, et poser les garde-fous | On ne corrige toujours rien |
| 3. Traiter les tickets | Un ticket au choix, jusqu'au bout | Un ticket fermé vaut mieux que trois entamés |
| 4. Appliquer dans votre contexte | Un échange oral | Sans clavier |

Où trouver quoi :

- `ATELIERS.md` : le déroulé des quatre ateliers, étape par étape, avec les demandes à donner à l'agent
- `TICKETS.md` : les treize tickets de l'atelier 3
- `exercices.html` : les mêmes contenus, plus confortables à lire, sur http://localhost:3000/exercices

## Le code

Cinq fichiers, pas de framework :

- `src/serveur.js` : le serveur web (le tableau de bord, et la page des exercices)
- `src/donnees.js` : lecture des fichiers CSV
- `src/regles.js` : les règles métier (retards, filtres, ordre d'affichage, proposition d'un technicien)
- `src/page.js` : la page HTML du tableau de bord
- `src/config.js` : les paramètres (délais, priorités, charge maximale)

Et autour :

- `donnees/` : les données fictives
- `tests/` : les tests (lanceur intégré à Node.js)
- `docs/NOTES-HISTORIQUES.md` : des notes laissées par l'équipe précédente, à lire avec prudence

## Bon à savoir

- Committez à chaque étape qui fonctionne : c'est ce qui permet de revenir en arrière.
- Si vous êtes parti de l'archive zip plutôt que d'un clone, commencez par
  `git init && git add . && git commit -m "Version initiale"`.
- Il n'y a volontairement pas de fichier `AGENTS.md` : vous l'écrivez pendant l'atelier 1.
- Tout se fait en local. Vous n'avez rien à pousser.
