// Chargement des demandes d'intervention.
import { lireCsv } from "./csv.js";

/**
 * Une intervention :
 * { reference, residence, lot, categorie, priorite, statut, dateCreation, technicien, commentaire }
 * residence : code de la résidence (voir residences.csv). technicien : identifiant ou null.
 * commentaire : texte libre saisi par le locataire lors de sa demande.
 */
export function chargerInterventions(chemin) {
  return lireCsv(chemin).map((ligne) => ({
    reference: ligne.reference,
    residence: ligne.residence,
    lot: ligne.lot,
    categorie: ligne.categorie,
    priorite: ligne.priorite,
    statut: ligne.statut,
    dateCreation: ligne.date_creation,
    technicien: ligne.technicien || null,
    commentaire: ligne.commentaire || "",
  }));
}
