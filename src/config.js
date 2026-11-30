// Paramètres métier de l'application.

// Délais de prise en charge, en jours ouvrés, selon la priorité.
export const DELAIS = { urgente: 1, normale: 5, basse: 15 };
export const DELAI_PAR_DEFAUT = 15;

export const PRIORITES = ["urgente", "normale", "basse"];
export const STATUTS = ["ouverte", "planifiee", "cloturee"];

// Nombre maximal d'interventions planifiées en même temps pour un technicien.
export const CHARGE_MAX = 3;
