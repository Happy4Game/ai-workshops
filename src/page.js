// La page du tableau de bord : du HTML généré à partir des données, sans dépendance.
import { CHARGE_MAX, PRIORITES } from "./config.js";
import { ageEnJours, chargeParTechnicien, estEnRetard, filtrer, prioriteDe, proposerTechnicien, trierParPriorite } from "./regles.js";

export function echapper(texte) {
  return String(texte)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const STATUTS = { ouverte: "Ouverte", planifiee: "Planifiée", cloturee: "Clôturée" };

// Un menu déroulant de la barre de filtres. « choix » associe chaque valeur à son libellé.
function menu(nom, libelle, tous, choix, valeur) {
  const options = Object.entries(choix).map(([v, l]) =>
    `<option value="${echapper(v)}"${v === valeur ? " selected" : ""}>${echapper(l)}</option>`).join("");
  return `<label>${echapper(libelle)}<select name="${nom}"><option value="">${echapper(tous)}</option>${options}</select></label>`;
}

function dateEnClair(date) {
  return new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

const STYLE = `
  :root { --encre: #1b2133; --gris: #667085; --filet: #e6e8ee; --fond: #f5f6f9; --accent: #4353d8; --rouge: #c0362c; --rouge-clair: #fdeceb; }
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 0; background: var(--fond); color: var(--encre); font-size: 14px; line-height: 1.45; }
  header { background: #fff; border-bottom: 1px solid var(--filet); }
  header div { max-width: 1240px; margin: 0 auto; padding: 18px 32px; display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; }
  header h1 { margin: 0; font-size: 20px; }
  header p { margin: 0; color: var(--gris); }
  header a { margin-left: auto; color: var(--accent); font-weight: 600; text-decoration: none; }
  main { max-width: 1240px; margin: 0 auto; padding: 24px 32px 64px; }

  .cartes { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
  .carte { background: #fff; border: 1px solid var(--filet); border-radius: 12px; padding: 18px 20px; }
  .carte .nombre { font-size: 34px; font-weight: 700; line-height: 1.1; }
  .carte .libelle { color: var(--gris); margin-top: 4px; }
  .carte.alerte { border-color: #f1c4c0; background: var(--rouge-clair); }
  .carte.alerte .nombre { color: var(--rouge); }

  section { background: #fff; border: 1px solid var(--filet); border-radius: 12px; margin-top: 24px; overflow: hidden; }
  section h2 { font-size: 15px; margin: 0; padding: 16px 20px; border-bottom: 1px solid var(--filet); }
  .defilement { overflow-x: auto; }
  .colonnes { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 24px; }

  table { width: 100%; border-collapse: collapse; }
  th, td { text-align: left; padding: 10px 20px; border-bottom: 1px solid var(--filet); vertical-align: top; }
  tr:last-child td { border-bottom: 0; }
  th { font-size: 12px; font-weight: 600; color: var(--gris); background: #fafbfc; white-space: nowrap; }
  tbody tr:hover { background: #fafbfc; }
  .reference { font-weight: 600; white-space: nowrap; }
  .secondaire { color: var(--gris); font-size: 13px; }
  .nombre-cellule { text-align: right; font-variant-numeric: tabular-nums; }
  tr.ligne-retard td:first-child { box-shadow: inset 3px 0 0 var(--rouge); }

  .badge { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #eceef2; color: #4a5263; }
  .urgente { background: #fde0dd; color: #8c1d18; }
  .normale { background: #e3e8fd; color: #2a3aa8; }
  .basse { background: #e4f2e7; color: #23592a; }
  .retard { display: inline-block; margin-left: 6px; padding: 1px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--rouge-clair); color: var(--rouge); }
  .propose { color: var(--gris); font-style: italic; }

  .filtres { display: flex; align-items: end; gap: 16px; flex-wrap: wrap; padding: 14px 20px; border-bottom: 1px solid var(--filet); background: #fafbfc; }
  .filtres label { display: grid; gap: 4px; font-size: 12px; font-weight: 600; color: var(--gris); }
  .filtres select, .filtres button { font: inherit; font-size: 14px; padding: 7px 12px; border: 1px solid #cfd3dc; border-radius: 8px; background: #fff; color: var(--encre); }
  .filtres button { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; cursor: pointer; }
  .filtres .case { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 400; color: var(--encre); padding-bottom: 8px; }
  .filtres a { color: var(--gris); padding-bottom: 8px; }
  .filtres .resultat { margin-left: auto; color: var(--gris); padding-bottom: 8px; }
  .vide { text-align: center; color: var(--gris); padding: 32px; }

  .barre { display: inline-block; vertical-align: middle; width: 140px; height: 8px; margin-right: 10px; border-radius: 4px; background: #eceef2; overflow: hidden; }
  .barre span { display: block; height: 100%; background: var(--accent); }
  .barre .plein { background: var(--rouge); }
`;

function carte(nombre, libelle, alerte = false) {
  return `<div class="carte${alerte ? " alerte" : ""}"><div class="nombre">${nombre}</div><div class="libelle">${echapper(libelle)}</div></div>`;
}

export function genererPage({ interventions, residences, techniciens }, date, filtres = {}) {
  const enCours = interventions.filter((i) => i.statut !== "cloturee");
  const retards = enCours.filter((i) => estEnRetard(i, date));
  const aAffecter = enCours.filter((i) => i.statut === "ouverte" && !i.technicien);
  const charge = chargeParTechnicien(interventions);

  const affichees = filtrer(enCours, filtres, date);
  const lignesInterventions = trierParPriorite(affichees).map((i) => {
    const enRetard = estEnRetard(i, date);
    const propose = i.technicien ? null : proposerTechnicien(i, { techniciens, interventions, residences });
    const technicien = i.technicien
      ? echapper(i.technicien)
      : `<span class="propose">proposé : ${propose ? echapper(propose.id) : "personne"}</span>`;
    return `<tr${enRetard ? ' class="ligne-retard"' : ""}>
      <td class="reference">${echapper(i.reference)}</td>
      <td><span class="badge ${echapper(prioriteDe(i))}">${echapper(prioriteDe(i))}</span></td>
      <td>${echapper(STATUTS[i.statut] ?? i.statut)}</td>
      <td>${echapper(residences.get(i.residence)?.nom)}<div class="secondaire">Lot ${echapper(i.lot)}</div></td>
      <td>${echapper(i.categorie)}<div class="secondaire">${echapper(i.commentaire)}</div></td>
      <td>${ageEnJours(i, date)} j${enRetard ? '<span class="retard">en retard</span>' : ""}</td>
      <td>${technicien}</td>
    </tr>`;
  }).join("\n");

  const lignesResidences = [...residences.values()].map((r) => {
    const duLieu = enCours.filter((i) => i.residence === r.code);
    const enRetard = duLieu.filter((i) => estEnRetard(i, date)).length;
    return `<tr>
      <td>${echapper(r.nom)}<div class="secondaire">${echapper(r.agence)}, secteur ${echapper(r.secteur)}</div></td>
      <td class="nombre-cellule">${duLieu.length}</td>
      <td class="nombre-cellule">${enRetard ? `<span class="retard">${enRetard}</span>` : "0"}</td>
    </tr>`;
  }).join("\n");

  const lignesTechniciens = techniciens.map((t) => {
    const n = charge.get(t.id) ?? 0;
    const largeur = Math.min(100, Math.round((n / CHARGE_MAX) * 100));
    return `<tr>
      <td><span class="reference">${echapper(t.id)}</span><div class="secondaire">Secteur ${echapper(t.secteur)} · ${echapper(t.specialites.join(", "))}</div></td>
      <td><span class="barre"><span class="${n >= CHARGE_MAX ? "plein" : ""}" style="width:${largeur}%"></span></span>${n} / ${CHARGE_MAX}</td>
    </tr>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Interventions : tableau de bord</title>
<style>${STYLE}</style>
</head>
<body>
<header><div>
  <h1>Interventions</h1>
  <p>Situation au ${echapper(dateEnClair(date))} · données fictives</p>
  <a href="/exercices">Exercices de la formation</a>
</div></header>
<main>
  <div class="cartes">
    ${carte(enCours.length, "interventions en cours")}
    ${carte(retards.length, "en retard", retards.length > 0)}
    ${carte(aAffecter.length, "à affecter")}
    ${carte(interventions.length - enCours.length, "clôturées")}
  </div>

  <section>
    <h2>Interventions en cours</h2>
    <form class="filtres" method="get" action="/">
      ${menu("priorite", "Priorité", "Toutes", Object.fromEntries(PRIORITES.map((p) => [p, p])), filtres.priorite)}
      ${menu("statut", "Statut", "Tous", { ouverte: STATUTS.ouverte, planifiee: STATUTS.planifiee }, filtres.statut)}
      <label class="case"><input type="checkbox" name="retard" value="oui"${filtres.retard ? " checked" : ""}> En retard uniquement</label>
      <button type="submit">Filtrer</button>
      <a href="/">Tout afficher</a>
      <span class="resultat">${affichees.length} sur ${enCours.length}</span>
    </form>
    <div class="defilement"><table>
      <thead><tr><th>Référence</th><th>Priorité</th><th>Statut</th><th>Résidence</th><th>Demande</th><th>Ancienneté</th><th>Technicien</th></tr></thead>
      <tbody>
      ${lignesInterventions || '<tr><td colspan="7" class="vide">Aucune intervention ne correspond à ces filtres.</td></tr>'}
      </tbody>
    </table></div>
  </section>

  <div class="colonnes">
    <section>
      <h2>Par résidence</h2>
      <table>
        <thead><tr><th>Résidence</th><th class="nombre-cellule">En cours</th><th class="nombre-cellule">En retard</th></tr></thead>
        <tbody>
        ${lignesResidences}
        </tbody>
      </table>
    </section>
    <section>
      <h2>Charge des techniciens</h2>
      <table>
        <thead><tr><th>Technicien</th><th>Interventions planifiées</th></tr></thead>
        <tbody>
        ${lignesTechniciens}
        </tbody>
      </table>
    </section>
  </div>
</main>
</body>
</html>
`;
}
