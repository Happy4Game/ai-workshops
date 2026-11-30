# Tickets des ateliers

## Ticket n° 1 (atelier 1) : des urgences qui n'apparaissent jamais en retard

Signalement de l'agence : « Les interventions INT-0003 et INT-0006 sont urgentes et ont plusieurs
jours, mais la commande `retards` ne les affiche pas. INT-0001, elle, apparaît bien. »

Pour reproduire : `node src/cli.js retards --date 2026-11-24`

Attendu : toute intervention urgente non clôturée de plus d'un jour est listée en retard.

## Ticket n° 2 (atelier 2) : filtre et statistiques par résidence

Les chargés de secteur veulent travailler résidence par résidence.

- `liste` et `retards` acceptent une option `--residence "Saint-Leu"`.
- Une nouvelle commande `stats` affiche, par résidence : nombre d'interventions ouvertes,
  planifiées, clôturées, et nombre en retard.

Critère de fin : les tests existants passent, de nouveaux tests couvrent le filtre et les
statistiques, et le README documente les nouvelles commandes.

## Ticket n° 3 (atelier 3) : règle « à relancer »

Règle métier : une intervention de priorité normale, au statut `ouverte`, sans technicien affecté,
créée depuis plus de 3 jours, est « à relancer ». Une intervention urgente n'est jamais « à
relancer » : elle passe directement en retard.

- Faire écrire les tests de la règle avec le code, les faire lancer par l'agent, puis les relire.
- Ajouter une commande `relances` qui liste ces interventions.

## Bonus : le code ancien

La fonction `exp` de `src/service.js` produit l'export texte. Elle fonctionne, personne
ne la comprend, elle n'a aucun test.

1. Faire écrire des tests de caractérisation qui figent son comportement actuel.
2. La faire renommer et réécrire lisiblement, tests verts à chaque étape.
