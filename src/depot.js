// Chargement des interventions depuis un fichier CSV.
import { readFileSync } from "node:fs";

/**
 * Une intervention :
 * { reference, residence, lot, categorie, priorite, statut, dateCreation, technicien }
 * priorite : urgente, normale, basse. statut : ouverte, planifiee, cloturee.
 * dateCreation : chaîne AAAA-MM-JJ. technicien : identifiant ou null.
 */
export function charger(chemin) {
  const [entete, ...lignes] = readFileSync(chemin, "utf-8").trim().split("\n");
  const colonnes = entete.split(";");
  return lignes.map((ligne) => {
    const valeurs = ligne.split(";");
    const brut = Object.fromEntries(colonnes.map((c, i) => [c, valeurs[i] ?? ""]));
    return {
      reference: brut.reference,
      residence: brut.residence,
      lot: brut.lot,
      categorie: brut.categorie,
      priorite: brut.priorite,
      statut: brut.statut,
      dateCreation: brut.date_creation,
      technicien: brut.technicien || null,
    };
  });
}
