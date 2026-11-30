// --- Code ancien, repris tel quel de l'outil précédent. Personne n'ose y toucher. ---
export function exp(l, d, m) {
  var r = "";
  var n = 0;
  for (var i = 0; i < l.length; i++) {
    var x = l[i];
    if (m == 1 && x.statut == "cloturee") continue;
    var a = Math.round((Date.parse(d) - Date.parse(x.dateCreation)) / 86400000);
    var s = x.reference + " | " + x.residence + " | " + x.lot + " | ";
    if (x.priorite == "urgente") s = s + "!!! ";
    s = s + x.categorie + " | " + a + "j";
    if (x.technicien == null) s = s + " | NON AFFECTEE";
    else s = s + " | " + x.technicien;
    r = r + s + "\n";
    n = n + 1;
  }
  r = r + "TOTAL: " + n + "\n";
  return r;
}
