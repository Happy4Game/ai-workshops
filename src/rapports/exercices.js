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
  body { font-family: system-ui, sans-serif; margin: 0; background: #fff; color: #1f2430; }
  main { padding: 32px; max-width: 860px; margin: 0 auto; }
  h1 { font-size: 20px; margin: 0 0 4px; }
  .lien { font-size: 14px; color: #5b6475; }
  nav { display: flex; gap: 4px; flex-wrap: wrap; margin: 24px 0 32px; border-bottom: 1px solid #e3e5ea; }
  nav button { font: inherit; font-size: 15px; padding: 10px 16px; border: 0; border-bottom: 2px solid transparent; background: none; cursor: pointer; color: #5b6475; }
  nav button[aria-selected="true"] { color: #1f2430; font-weight: 600; border-bottom-color: #1f2430; }
  h2 { font-size: 24px; margin: 0 0 8px; }
  h3 { font-size: 13px; text-transform: uppercase; letter-spacing: .04em; color: #5b6475; margin: 40px 0 0; }
  .objectif { color: #5b6475; }
  .exo { padding: 20px 0; border-bottom: 1px solid #e3e5ea; line-height: 1.55; }
  .exo h4 { margin: 0; font-size: 17px; }
  .exo .numero { color: #5b6475; font-weight: 400; margin-right: 8px; }
  .exo .reperes { font-size: 13px; color: #5b6475; margin: 2px 0 8px; }
  ul, ol { padding-left: 20px; margin: 8px 0; }
  p { margin: 8px 0; }
  code { background: #f1f2f5; padding: 1px 5px; border-radius: 4px; font-size: 14px; }
  [hidden] { display: none; }
`;

const SCRIPT = `
  const onglets = document.querySelectorAll("nav button");
  const montrer = (index) => {
    onglets.forEach((o, i) => o.setAttribute("aria-selected", String(i === index)));
    document.querySelectorAll("main > section").forEach((s, i) => { s.hidden = i !== index; });
    history.replaceState(null, "", "#" + (index + 1));
  };
  onglets.forEach((o, i) => o.addEventListener("click", () => montrer(i)));
  const depart = Number(location.hash.slice(1)) - 1;
  montrer(depart >= 0 && depart < onglets.length ? depart : 0);
`;

function carte(e) {
  const reperes = [
    e.reference ? "exercice de référence" : "",
    e.niveau ? `niveau ${echapper(e.niveau)}` : "",
    e.sansCode ? "sans code" : "",
  ].filter(Boolean).join(" · ");
  return `<article class="exo">
    <h4><span class="numero">${echapper(e.numero)}</span>${enLigne(e.titre)}</h4>
    ${reperes ? `<div class="reperes">${reperes}</div>` : ""}
    ${versHtml(e.lignes)}
  </article>`;
}

export function genererPageExercices(markdown) {
  const ateliers = lireExercices(markdown);
  const onglets = ateliers.map((a) =>
    `<button aria-selected="false">${enLigne(a.titre.split(" : ")[0])}</button>`).join("");
  const sections = ateliers.map((a) => {
    const principaux = a.exercices.filter((e) => !e.bonus);
    const bonus = a.exercices.filter((e) => e.bonus);
    return `<section>
    <h2>${enLigne(a.titre)}</h2>
    <div class="objectif">${versHtml(a.lignes)}</div>
    ${principaux.map(carte).join("\n")}
    ${bonus.length ? `<h3>Pour aller plus loin</h3>${bonus.map(carte).join("\n")}` : ""}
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
<main>
  <h1>Exercices des ateliers</h1>
  <a class="lien" href="/?date=2026-11-24">Voir le tableau de bord</a>
  <nav>${onglets}</nav>
  ${sections}
</main>
<script>${SCRIPT}</script>
</body>
</html>
`;
}
