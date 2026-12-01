// Règles métier : retards, ordre d'affichage, proposition d'un technicien.
import { CHARGE_MAX, DELAIS, DELAI_PAR_DEFAUT, PRIORITES } from "./config.js";

const UN_JOUR = 24 * 60 * 60 * 1000;

// Les dates sont des chaînes AAAA-MM-JJ.
export function ageEnJours(intervention, date) {
  return Math.round((Date.parse(date) - Date.parse(intervention.dateCreation)) / UN_JOUR);
}

// La priorité telle que les règles la comprennent : en minuscules, sans espaces autour.
// Les saisies comme « Urgente » ou « urgente  » sont ainsi reconnues (ticket T-01).
export function prioriteDe(intervention) {
  return String(intervention.priorite ?? "").trim().toLowerCase();
}

// Une intervention non clôturée est en retard quand son délai est dépassé.
export function estEnRetard(intervention, date) {
  if (intervention.statut === "cloturee") return false;
  const delai = DELAIS[prioriteDe(intervention)] ?? DELAI_PAR_DEFAUT;
  return ageEnJours(intervention, date) > delai;
}

// Filtres de la page : { priorite, statut, retard }. Un filtre absent ou vide ne filtre rien.
export function filtrer(interventions, filtres, date) {
  return interventions
    .filter((i) => !filtres.priorite || prioriteDe(i) === filtres.priorite)
    .filter((i) => !filtres.statut || i.statut === filtres.statut)
    .filter((i) => !filtres.retard || estEnRetard(i, date));
}

// Par priorité, puis de la plus ancienne à la plus récente.
export function trierParPriorite(interventions) {
  const rang = (i) => {
    const position = PRIORITES.indexOf(prioriteDe(i));
    return position === -1 ? PRIORITES.length : position;
  };
  return [...interventions].sort(
    (a, b) => rang(a) - rang(b) || a.dateCreation.localeCompare(b.dateCreation),
  );
}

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
export function proposerTechnicien(intervention, { techniciens, interventions, residences }) {
  const secteur = residences.get(intervention.residence)?.secteur;
  const charge = chargeParTechnicien(interventions);
  const candidats = techniciens
    .filter((t) => t.secteur === secteur)
    .filter((t) => t.specialites.includes(intervention.categorie))
    .filter((t) => !((charge.get(t.id) ?? 0) > CHARGE_MAX));
  candidats.sort((a, b) => (charge.get(a.id) ?? 0) - (charge.get(b.id) ?? 0) || a.id.localeCompare(b.id));
  return candidats[0] ?? null;
}
