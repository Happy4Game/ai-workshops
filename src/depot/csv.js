// Lecture d'un fichier CSV à séparateur point-virgule, avec une ligne d'en-tête.
import { readFileSync } from "node:fs";

export function lireCsv(chemin) {
  const [entete, ...lignes] = readFileSync(chemin, "utf-8").trim().split("\n");
  const colonnes = entete.split(";");
  return lignes.map((ligne) => {
    const valeurs = ligne.split(";");
    return Object.fromEntries(colonnes.map((colonne, i) => [colonne, valeurs[i] ?? ""]));
  });
}
