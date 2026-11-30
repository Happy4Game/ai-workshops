// Page des exercices : lit TICKETS.md et l'affiche sous forme de cartes.
// TICKETS.md reste la seule source : modifiez-le, rechargez la page.
import { echapper } from "./page.js";

// Découpe TICKETS.md en ateliers, chacun avec ses exercices.
export function lireExercices(markdown) {
  const ateliers = [];
  let atelier = null;
  let exercice = null;
  let bonus = false;

  const ouvrir = (numero, titre, texte = "") => {
    const meta = titre.match(/\(([^()]*)\)\s*$/);
    const reperes = meta ? meta[1].split(",").map((r) => r.trim()) : [];
    exercice = {
      numero,
      titre: (meta ? titre.slice(0, meta.index) : titre).trim(),
      niveau: reperes.find((r) => r.startsWith("niveau"))?.replace("niveau ", "") ?? null,
      reference: reperes.includes("référence"),
      sansCode: reperes.includes("sans code"),
      bonus,
      lignes: texte ? [texte] : [],
    };
    atelier.exercices.push(exercice);
  };

  for (const ligne of markdown.split(/\r?\n/)) {
    let m;
    if ((m = ligne.match(/^## (.+)$/))) {
      atelier = { titre: m[1], lignes: [], exercices: [] };
      ateliers.push(atelier);
      exercice = null;
      bonus = false;
    } else if (!atelier) {
      continue; // introduction du fichier
    } else if (/^### Pour aller plus loin/.test(ligne)) {
      bonus = true;
      exercice = null;
    } else if ((m = ligne.match(/^### ([0-9S]\.\d+) (.+)$/))) {
      ouvrir(m[1], m[2]);
    } else if ((m = ligne.match(/^\*\*([0-9S]\.\d+) (.+?\))\.\*\* ?(.*)$/))) {
      ouvrir(m[1], m[2], m[3]);
    } else if (ligne.trim() === "---") {
      exercice = null;
    } else {
      (exercice ?? atelier).lignes.push(ligne);
    }
  }
  return ateliers;
}

function enLigne(texte) {
  return echapper(texte)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.+?)`/g, "<code>$1</code>");
}

// Rendu minimal : paragraphes, listes à puces et listes numérotées.
function versHtml(lignes) {
  const blocs = [];
  let courant = null;
  for (const ligne of lignes) {
    const puce = ligne.match(/^(-|\d+\.) (.*)$/);
    if (ligne.trim() === "") {
      courant = null;
    } else if (puce) {
      const type = puce[1] === "-" ? "ul" : "ol";
      if (courant?.type !== type) blocs.push((courant = { type, items: [] }));
      courant.items.push(puce[2]);
    } else if (courant && courant.type !== "p" && /^\s+\S/.test(ligne)) {
      courant.items[courant.items.length - 1] += " " + ligne.trim();
    } else {
      if (courant?.type !== "p") blocs.push((courant = { type: "p", items: [] }));
      courant.items.push(ligne.trim());
    }
  }
  return blocs.map((b) => b.type === "p"
    ? `<p>${enLigne(b.items.join(" "))}</p>`
    : `<${b.type}>${b.items.map((i) => `<li>${enLigne(i)}</li>`).join("")}</${b.type}>`).join("\n");
}

const STYLE = `
  body { font-family: system-ui, sans-serif; margin: 0; background: #f4f5f7; color: #1f2430; }
  header { background: #1f2a44; color: #fff; padding: 20px 32px; }
  header h1 { margin: 0; font-size: 22px; }
  header a { color: #fff; opacity: .75; font-size: 14px; }
  main { padding: 24px 32px; max-width: 1200px; margin: 0 auto; }
  h2 { font-size: 18px; margin: 40px 0 8px; }
  h3 { font-size: 13px; text-transform: uppercase; letter-spacing: .04em; color: #5b6475; margin: 24px 0 8px; }
  .filtres { display: flex; gap: 8px; flex-wrap: wrap; }
  .filtres button { font: inherit; font-size: 14px; padding: 6px 14px; border-radius: 16px; border: 1px solid #c9cdd6; background: #fff; cursor: pointer; }
  .filtres button[aria-pressed="true"] { background: #1f2a44; color: #fff; border-color: #1f2a44; }
  .objectif { color: #5b6475; font-size: 14px; max-width: 800px; }
  .grille { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
  .exo { background: #fff; border: 1px solid #e3e5ea; border-radius: 8px; padding: 16px 20px; font-size: 14px; line-height: 1.5; }
  .exo.reference { border-color: #3b6fd4; border-width: 2px; }
  .exo .numero { font-size: 13px; font-weight: 700; color: #3b6fd4; }
  .exo h4 { margin: 2px 0 8px; font-size: 16px; }
  .exo ul, .exo ol, .objectif ol, .objectif ul { padding-left: 18px; margin: 8px 0; }
  .exo p { margin: 8px 0; }
  code { background: #eef0f3; padding: 1px 5px; border-radius: 4px; font-size: 13px; }
  .badge { display: inline-block; padding: 2px 8px; border-radius: 10px; font-size: 12px; font-weight: 600; background: #e3e5ea; margin-right: 4px; }
  .n1 { background: #e6f1e4; color: #23592a; }
  .n2 { background: #dfe9fb; color: #1b3f8b; }
  .n3 { background: #fde0dd; color: #8c1d18; }
  .ref { background: #1f2a44; color: #fff; }
  [hidden] { display: none; }
`;

const SCRIPT = `
  const boutons = document.querySelectorAll(".filtres button");
  boutons.forEach((bouton) => bouton.addEventListener("click", () => {
    boutons.forEach((b) => b.setAttribute("aria-pressed", String(b === bouton)));
    const filtre = bouton.dataset.filtre;
    document.querySelectorAll(".exo").forEach((exo) => {
      exo.hidden = filtre !== "tous" && exo.dataset[filtre] !== "oui";
    });
  }));
`;

function carte(e) {
  const badges = [
    e.reference ? '<span class="badge ref">référence</span>' : "",
    e.niveau ? `<span class="badge n${echapper(e.niveau)}">niveau ${echapper(e.niveau)}</span>` : "",
    e.sansCode ? '<span class="badge">sans code</span>' : "",
  ].join("");
  return `<article class="exo${e.reference ? " reference" : ""}" data-niveau1="${e.niveau === "1" ? "oui" : "non"}" data-niveau2="${e.niveau === "2" ? "oui" : "non"}" data-niveau3="${e.niveau === "3" ? "oui" : "non"}" data-sanscode="${e.sansCode ? "oui" : "non"}">
    <div class="numero">${echapper(e.numero)}</div>
    <h4>${enLigne(e.titre)}</h4>
    <div>${badges}</div>
    ${versHtml(e.lignes)}
  </article>`;
}

export function genererPageExercices(markdown) {
  const sections = lireExercices(markdown).map((a) => {
    const principaux = a.exercices.filter((e) => !e.bonus);
    const bonus = a.exercices.filter((e) => e.bonus);
    return `<section>
    <h2>${enLigne(a.titre)}</h2>
    <div class="objectif">${versHtml(a.lignes)}</div>
    <div class="grille">${principaux.map(carte).join("\n")}</div>
    ${bonus.length ? `<h3>Pour aller plus loin</h3><div class="grille">${bonus.map(carte).join("\n")}</div>` : ""}
  </section>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Exercices des ateliers</title>
<style>${STYLE}</style>
</head>
<body>
<header>
  <h1>Exercices des ateliers</h1>
  <a href="/?date=2026-11-24">Voir le tableau de bord</a>
</header>
<main>
  <div class="filtres">
    <button data-filtre="tous" aria-pressed="true">Tous</button>
    <button data-filtre="niveau1" aria-pressed="false">Niveau 1</button>
    <button data-filtre="niveau2" aria-pressed="false">Niveau 2</button>
    <button data-filtre="niveau3" aria-pressed="false">Niveau 3</button>
    <button data-filtre="sanscode" aria-pressed="false">Sans code</button>
  </div>
  ${sections}
</main>
<script>${SCRIPT}</script>
</body>
</html>
`;
}
