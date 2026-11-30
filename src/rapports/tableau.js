// Mise en forme d'un tableau texte à colonnes alignées.

export function tableau(lignes) {
  if (lignes.length === 0) return "";
  const largeurs = lignes[0].map((_, c) => Math.max(...lignes.map((l) => String(l[c]).length)));
  return lignes
    .map((l) => l.map((cellule, c) => String(cellule).padEnd(largeurs[c])).join("  ").trimEnd())
    .join("\n");
}
