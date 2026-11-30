// Proposition d'un technicien pour une intervention non affectée.
import { CHARGE_MAX } from "../config.js";

// Nombre d'interventions planifiées par technicien.
export function chargeParTechnicien(interventions) {
  const charge = new Map();
  for (const i of interventions) {
    if (i.statut === "planifiee" && i.technicien) {
      charge.set(i.technicien, (charge.get(i.technicien) ?? 0) + 1);
    }
  }
  return charge;
}

/**
 * Propose le technicien le moins chargé parmi ceux qui ont la bonne spécialité,
 * travaillent sur le secteur de la résidence et n'ont pas atteint la charge maximale.
 * Renvoie null si personne ne convient.
 */
export function proposerTechnicien(intervention, techniciens, interventions, residences) {
  const secteur = residences.get(intervention.residence)?.secteur;
  const charge = chargeParTechnicien(interventions);
  const candidats = techniciens
    .filter((t) => t.secteur === secteur)
    .filter((t) => t.specialites.includes(intervention.categorie))
    .filter((t) => !((charge.get(t.id) ?? 0) > CHARGE_MAX));
  candidats.sort((a, b) => (charge.get(a.id) ?? 0) - (charge.get(b.id) ?? 0) || a.id.localeCompare(b.id));
  return candidats[0] ?? null;
}
