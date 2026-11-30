// Ordre d'affichage des interventions : par priorité, puis de la plus ancienne à la plus récente.
import { PRIORITES } from "../config.js";

export function trierParPriorite(interventions) {
  const rang = (i) => {
    const position = PRIORITES.indexOf(i.priorite);
    return position === -1 ? PRIORITES.length : position;
  };
  return [...interventions].sort(
    (a, b) => rang(a) - rang(b) || a.dateCreation.localeCompare(b.dateCreation),
  );
}
