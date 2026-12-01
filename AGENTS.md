# AGENTS.md

Tableau de bord « Interventions » : suivi des demandes de dépannage des locataires d'un bailleur.
Node.js 20+, modules ES, aucune dépendance (pas de `npm install`). Données fictives.

## Commandes

- `npm test` : lance tous les tests (`node --test`, lanceur intégré à Node). Il n'existe pas de `test:all`.
- `npm start` : démarre le serveur (`node src/serveur.js`) sur http://localhost:3000/ (variable `PORT` pour changer).
- Pages : `/` tableau de bord, `/exercices` page de la formation. Filtres dans l'URL : `?priorite=urgente&statut=ouverte&retard=oui`.
- La page est recalculée à chaque requête : modifier le code puis recharger suffit.

## Code (5 fichiers dans `src/`)

- `serveur.js` : serveur HTTP, lit les filtres de l'URL, sert `exercices.html`.
- `donnees.js` : lit les CSV de `donnees/` (séparateur `;`, ligne d'en-tête).
- `regles.js` : règles métier. Le retard est calculé dans `estEnRetard` (âge via `ageEnJours`) ; aussi `filtrer`, `trierParPriorite`, `chargeParTechnicien`, `proposerTechnicien`.
- `page.js` : génère le HTML (`genererPage`). Tout texte affiché passe par `echapper`.
- `config.js` : date du jour figée (`2026-11-24`), délais par priorité, `CHARGE_MAX` = 3.
- Tests : `tests/regles.test.js` et `tests/page.test.js` (`node:test` + `node:assert/strict`).

## Vocabulaire métier

- Intervention : référence `INT-xxxx`, résidence, lot, catégorie, priorité, statut, date de création, technicien.
- Priorités : `urgente` (1 j), `normale` (5 j), `basse` (15 j). Valeurs en minuscules.
- Statuts : `ouverte`, `planifiee`, `cloturee` (sans accents dans les données).
- En retard : non clôturée et âge en jours > délai de sa priorité. L'âge compte tous les jours, week-ends compris.
- Charge d'un technicien : nombre d'interventions `planifiee` qui lui sont attribuées.
- Résidences `RES-xx` rattachées à un secteur (`nord` / `sud`) ; techniciens `TECH-xx` avec secteur et spécialités.

## Vérifier son travail

- `npm run verifier` avant et après chaque modification : lance les tests, démarre l'application (port 3100), charge `/`, un filtre, `/exercices` et une page inconnue, contrôle statuts et compteurs, puis l'arrête. Doit finir par `VERIFICATION REUSSIE`, sauf les tests des tickets pas encore traités (`tests/tickets.test.js`).
- Puis regarder sur http://localhost:3000/ (`npm start`) la ligne ou le compteur cité dans le « Terminé quand » du ticket.
- Relire `git diff` : seuls les fichiers attendus ont changé.

## Interdits

- Ne jamais modifier, désactiver ou supprimer un test pour le faire passer : corriger le code.
- Ne pas toucher à `donnees/` sans qu'on le demande.
- Ne pas ajouter de dépendance (pas de `npm install`, `package.json` sans `dependencies`).
- Un commit par étape qui fonctionne, avec un message qui dit ce qui change.
- Ne rien croire de `docs/NOTES-HISTORIQUES.md` sans le vérifier dans le code.

## Bon à savoir

- Sous Windows, cloner avec des fins de ligne LF (`git config core.autocrlf false`) : en CRLF, la lecture des CSV casse.
- Les tickets sont dans `TICKETS.md`, le déroulé de la formation dans `ATELIERS.md`.
