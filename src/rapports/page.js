// Tableau de bord HTML : une page autonome, sans dépendance, générée à partir des données.
import { CHARGE_MAX } from "../config.js";
import { chargeParTechnicien, proposerTechnicien } from "../metier/affectation.js";
import { ageEnJours, estEnRetard } from "../metier/retards.js";
import { trierParPriorite } from "../metier/tri.js";

export function echapper(texte) {
  return String(texte)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const STYLE = `
  body { font-family: system-ui, sans-serif; margin: 0; background: #f4f5f7; color: #1f2430; }
  header { background: #1f2a44; color: #fff; padding: 20px 32px; }
  header h1 { margin: 0; font-size: 22px; }
  header p { margin: 4px 0 0; opacity: .75; font-size: 14px; }
  header a { color: #fff; }
  .outils { display: flex; gap: 12px; align-items: end; flex-wrap: wrap; background: #fff; border: 1px solid #e3e5ea; border-radius: 8px; padding: 12px 16px; margin-bottom: 20px; font-size: 14px; }
  .outils label { display: grid; gap: 4px; font-size: 12px; color: #5b6475; }
  .outils input, .outils select, .outils button { font: inherit; padding: 6px 10px; border: 1px solid #c9cdd6; border-radius: 6px; background: #fff; }
  .outils button { background: #1f2a44; color: #fff; border-color: #1f2a44; cursor: pointer; }
  .outils .droite { margin-left: auto; }
  main { padding: 24px 32px; max-width: 1200px; margin: 0 auto; }
  h2 { font-size: 16px; margin: 32px 0 12px; }
  .cartes { display: flex; gap: 16px; flex-wrap: wrap; }
  .carte { background: #fff; border-radius: 8px; padding: 16px 20px; flex: 1; min-width: 160px; border: 1px solid #e3e5ea; }
  .carte .nombre { font-size: 32px; font-weight: 700; }
  .carte .libelle { font-size: 13px; color: #5b6475; }
  .alerte .nombre { color: #b3261e; }
  table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #e3e5ea; border-radius: 8px; font-size: 14px; }
  th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid #eef0f3; vertical-align: top; }
  th { font-size: 12px; text-transform: uppercase; letter-spacing: .04em; color: #5b6475; background: #fafbfc; }
  .badge { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 12px; font-weight: 600; background: #e3e5ea; }
  .urgente { background: #fde0dd; color: #8c1d18; }
  .normale { background: #dfe9fb; color: #1b3f8b; }
  .basse { background: #e6f1e4; color: #23592a; }
  .retard { color: #b3261e; font-weight: 600; }
  .discret { color: #8a92a3; }
  .barre { background: #e3e5ea; border-radius: 4px; height: 10px; width: 160px; display: inline-block; vertical-align: middle; overflow: hidden; }
  .barre span { display: block; height: 100%; background: #3b6fd4; }
  .barre .plein { background: #b3261e; }
`;

function carte(nombre, libelle, alerte = false) {
  return `<div class="carte${alerte ? " alerte" : ""}"><div class="nombre">${nombre}</div><div class="libelle">${echapper(libelle)}</div></div>`;
}

export function genererPage({ interventions, residences, techniciens, date, source = "principal", sources = {} }) {
  const choixSource = Object.entries(sources).map(([cle, s]) =>
    `<option value="${echapper(cle)}"${cle === source ? " selected" : ""}>${echapper(s.libelle)}</option>`).join("");
  const parametres = `date=${encodeURIComponent(date)}&source=${encodeURIComponent(source)}`;
  const enCours = interventions.filter((i) => i.statut !== "cloturee");
  const retards = enCours.filter((i) => estEnRetard(i, date));
  const aAffecter = enCours.filter((i) => i.statut === "ouverte" && !i.technicien);
  const charge = chargeParTechnicien(interventions);

  const lignesInterventions = trierParPriorite(enCours).map((i) => {
    const propose = i.technicien ? null : proposerTechnicien(i, techniciens, interventions, residences);
    const technicien = i.technicien
      ? echapper(i.technicien)
      : `<span class="discret">proposé : ${propose ? echapper(propose.id) : "personne"}</span>`;
    return `<tr>
      <td>${echapper(i.reference)}</td>
      <td><span class="badge ${echapper(i.priorite)}">${echapper(i.priorite)}</span></td>
      <td>${echapper(i.statut)}</td>
      <td>${echapper(residences.get(i.residence)?.nom)} / ${echapper(i.lot)}</td>
      <td>${echapper(i.categorie)}</td>
      <td>${ageEnJours(i, date)} j${estEnRetard(i, date) ? ' <span class="retard">en retard</span>' : ""}</td>
      <td>${technicien}</td>
      <td>${echapper(i.commentaire)}</td>
    </tr>`;
  }).join("\n");

  const lignesResidences = [...residences.values()].map((r) => {
    const duLieu = enCours.filter((i) => i.residence === r.code);
    return `<tr><td>${echapper(r.nom)}</td><td>${echapper(r.secteur)}</td><td>${echapper(r.agence)}</td>
      <td>${duLieu.length}</td><td>${duLieu.filter((i) => estEnRetard(i, date)).length}</td></tr>`;
  }).join("\n");

  const lignesTechniciens = techniciens.map((t) => {
    const n = charge.get(t.id) ?? 0;
    const largeur = Math.min(100, Math.round((n / CHARGE_MAX) * 100));
    return `<tr><td>${echapper(t.id)}</td><td>${echapper(t.secteur)}</td><td>${echapper(t.specialites.join(", "))}</td>
      <td><span class="barre"><span class="${n >= CHARGE_MAX ? "plein" : ""}" style="width:${largeur}%"></span></span> ${n} / ${CHARGE_MAX}</td></tr>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Interventions : tableau de bord</title>
<style>${STYLE}</style>
</head>
<body>
<header>
  <h1>Interventions : tableau de bord</h1>
  <p>Situation au ${echapper(date)} · données fictives · <a href="/exercices">Voir les exercices</a></p>
</header>
<main>
  <form class="outils" method="get" action="/">
    <label>Date de situation<input type="text" name="date" value="${echapper(date)}" size="12"></label>
    <label>Données<select name="source">${choixSource}</select></label>
    <button type="submit">Afficher</button>
    <a class="droite" href="/export.txt?${parametres}">Export texte</a>
  </form>
  <div class="cartes">
    ${carte(enCours.length, "interventions en cours")}
    ${carte(retards.length, "en retard", retards.length > 0)}
    ${carte(aAffecter.length, "à affecter")}
    ${carte(interventions.length - enCours.length, "clôturées")}
  </div>

  <h2>Interventions en cours</h2>
  <table>
    <tr><th>Référence</th><th>Priorité</th><th>Statut</th><th>Résidence / lot</th><th>Catégorie</th><th>Ancienneté</th><th>Technicien</th><th>Commentaire du locataire</th></tr>
    ${lignesInterventions}
  </table>

  <h2>Par résidence</h2>
  <table>
    <tr><th>Résidence</th><th>Secteur</th><th>Agence</th><th>En cours</th><th>En retard</th></tr>
    ${lignesResidences}
  </table>

  <h2>Charge des techniciens</h2>
  <table>
    <tr><th>Technicien</th><th>Secteur</th><th>Spécialités</th><th>Interventions planifiées</th></tr>
    ${lignesTechniciens}
  </table>
</main>
</body>
</html>
`;
}
