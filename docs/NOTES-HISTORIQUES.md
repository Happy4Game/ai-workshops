# Notes de reprise du projet

Notes laissées par l'équipe précédente lors de la reprise de l'outil. Elles n'ont pas été relues
depuis.

## Fonctionnement

- Les données sont lues dans le dossier `donnees/`, au format CSV, séparateur point-virgule.
- Les interventions urgentes doivent être prises en charge sous 2 jours.
- Les délais sont comptés en jours ouvrés : les week-ends ne comptent pas.
- Un technicien ne reçoit jamais plus de 3 interventions planifiées à la fois.
- L'affectation propose toujours un technicien du même secteur que la résidence.

## Développement

- Les tests se lancent avec `npm run test:all`.
- La commande `stats` donne le nombre d'interventions par résidence.
- L'export texte est produit par la fonction `exporter` du fichier `src/export.js`.
