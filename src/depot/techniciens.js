// Chargement des techniciens.
import { lireCsv } from "./csv.js";

/** Un technicien : { id, secteur, specialites: [catégories] } */
export function chargerTechniciens(chemin) {
  return lireCsv(chemin).map((ligne) => ({
    id: ligne.id,
    secteur: ligne.secteur,
    specialites: ligne.specialites.split("|"),
  }));
}
