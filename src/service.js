// Règles métier sur les interventions.

// Délai maximal de prise en charge, en jours, selon la priorité.
export const DELAIS = { urgente: 1, normale: 5, basse: 15 };

const UN_JOUR = 24 * 60 * 60 * 1000;

export function ageEnJours(intervention, aujourdHui) {
  return Math.round((Date.parse(aujourdHui) - Date.parse(intervention.dateCreation)) / UN_JOUR);
}

export function delaiMax(intervention) {
  return DELAIS[intervention.priorite] ?? 15;
}

// Une intervention non clôturée est en retard quand son délai est dépassé.
export function estEnRetard(intervention, aujourdHui) {
  if (intervention.statut === "cloturee") return false;
  return ageEnJours(intervention, aujourdHui) > delaiMax(intervention);
}

export function enRetard(interventions, aujourdHui) {
  return interventions.filter((i) => estEnRetard(i, aujourdHui));
}

export function trierParPriorite(interventions) {
  const ordre = { urgente: 0, normale: 1, basse: 2 };
  return [...interventions].sort(
    (a, b) =>
      (ordre[a.priorite] ?? 3) - (ordre[b.priorite] ?? 3) ||
      a.dateCreation.localeCompare(b.dateCreation),
  );
}

// --- Code ancien, repris tel quel de l'outil précédent. Personne n'ose y toucher. ---
export function exp(l, d, m) {
  var r = "";
  var n = 0;
  for (var i = 0; i < l.length; i++) {
    var x = l[i];
    if (m == 1 && x.statut == "cloturee") continue;
    var a = Math.round((Date.parse(d) - Date.parse(x.dateCreation)) / 86400000);
    var s = x.reference + " | " + x.residence + " | " + x.lot + " | ";
    if (x.priorite == "urgente") s = s + "!!! ";
    s = s + x.categorie + " | " + a + "j";
    if (x.technicien == null) s = s + " | NON AFFECTEE";
    else s = s + " | " + x.technicien;
    r = r + s + "\n";
    n = n + 1;
  }
  r = r + "TOTAL: " + n + "\n";
  return r;
}
