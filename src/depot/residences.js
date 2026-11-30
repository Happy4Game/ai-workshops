// Chargement des résidences, indexées par leur code.
import { lireCsv } from "./csv.js";

/** Une résidence : { code, nom, secteur, agence } */
export function chargerResidences(chemin) {
  return new Map(lireCsv(chemin).map((ligne) => [ligne.code, { ...ligne }]));
}
