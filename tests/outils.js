// Fabrique d'interventions pour les tests.
export const AUJOURD_HUI = "2026-11-24";

export function intervention({
  reference = "INT-TEST", residence = "RES-01", categorie = "plomberie",
  priorite = "normale", statut = "ouverte", creee = "2026-11-20", technicien = null,
} = {}) {
  return { reference, residence, lot: "A-01", categorie, priorite, statut, dateCreation: creee, technicien, commentaire: "" };
}
