// Paramètres métier de l'application.

// Les données sont fictives et figées : l'application se croit toujours à cette date.
export const DATE_DU_JOUR = "2026-11-24";

// Délais de prise en charge, en jours ouvrés, selon la priorité.
export const DELAIS = { urgente: 1, normale: 5, basse: 15 };
export const DELAI_PAR_DEFAUT = 15;

export const PRIORITES = ["urgente", "normale", "basse"];

// Nombre maximal d'interventions planifiées en même temps pour un technicien.
export const CHARGE_MAX = 3;
