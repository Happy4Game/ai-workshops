// Utilitaires de dates. Les dates sont manipulées sous forme de chaînes AAAA-MM-JJ.

const UN_JOUR = 24 * 60 * 60 * 1000;

export function aujourdHui() {
  return new Date().toISOString().slice(0, 10);
}

export function joursEntre(debut, fin) {
  return Math.round((Date.parse(fin) - Date.parse(debut)) / UN_JOUR);
}
