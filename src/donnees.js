// Lecture des données : trois fichiers CSV à séparateur point-virgule, avec une ligne d'en-tête.
import { readFileSync } from "node:fs";

function lireCsv(nom) {
  const chemin = new URL(`../donnees/${nom}`, import.meta.url);
  const [entete, ...lignes] = readFileSync(chemin, "utf-8").trim().split("\n");
  const colonnes = entete.split(";");
  return lignes.map((ligne) => {
    const valeurs = ligne.split(";");
    return Object.fromEntries(colonnes.map((colonne, i) => [colonne, valeurs[i] ?? ""]));
  });
}

/**
 * interventions : [{ reference, residence, lot, categorie, priorite, statut, dateCreation, technicien, commentaire }]
 * residences    : Map code -> { code, nom, secteur, agence }
 * techniciens   : [{ id, secteur, specialites: [catégories] }]
 */
export function chargerDonnees() {
  return {
    interventions: lireCsv("interventions.csv").map((l) => ({
      reference: l.reference,
      residence: l.residence,
      lot: l.lot,
      categorie: l.categorie,
      priorite: l.priorite,
      statut: l.statut,
      dateCreation: l.date_creation,
      technicien: l.technicien || null,
      commentaire: l.commentaire,
    })),
    residences: new Map(lireCsv("residences.csv").map((l) => [l.code, l])),
    techniciens: lireCsv("techniciens.csv").map((l) => ({
      id: l.id,
      secteur: l.secteur,
      specialites: l.specialites.split("|"),
    })),
  };
}
