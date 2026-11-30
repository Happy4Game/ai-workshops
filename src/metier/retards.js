// Règles de retard des interventions.
import { DELAIS, DELAI_PAR_DEFAUT } from "../config.js";
import { joursEntre } from "../dates.js";

export function ageEnJours(intervention, aujourdHui) {
  return joursEntre(intervention.dateCreation, aujourdHui);
}

export function delaiMax(intervention) {
  return DELAIS[intervention.priorite] ?? DELAI_PAR_DEFAUT;
}

// Une intervention non clôturée est en retard quand son délai est dépassé.
export function estEnRetard(intervention, aujourdHui) {
  if (intervention.statut === "cloturee") return false;
  return ageEnJours(intervention, aujourdHui) > delaiMax(intervention);
}

export function enRetard(interventions, aujourdHui) {
  return interventions.filter((i) => estEnRetard(i, aujourdHui));
}
