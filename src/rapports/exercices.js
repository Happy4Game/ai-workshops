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
    .replace(/`(.+?)`/g, "<code>$1</code>")
    // Les adresses de l'application deviennent des liens relatifs : ils marchent aussi dans Codespaces.
    .replace(/http:\/\/localhost:3000(\/[^\s<)]*)/g, '<a href="$1" target="_blank">localhost:3000$1</a>');
}

// Les puces qui commencent par un de ces mots deviennent des lignes étiquetées.
const ETIQUETTES = ["Où regarder", "Constat", "Reproduire", "Attendu", "À livrer", "Terminé quand", "Point d'attention"];

function puceVersHtml(texte) {
  const etiquette = ETIQUETTES.find((e) => texte.startsWith(`${e} : `));
  if (!etiquette) return `<div class="point"><span class="etiquette"></span><div>${enLigne(texte)}</div></div>`;
  const reste = texte.slice(etiquette.length + 3);
  const commande = reste.match(/^`([^`]+)`$/);
  const contenu = commande
    ? `<div class="commande"><code>${echapper(commande[1])}</code><button type="button" class="copier">Copier</button></div>`
    : `<div>${enLigne(reste)}</div>`;
  const classe = etiquette === "Terminé quand" ? " termine" : "";
  return `<div class="point${classe}"><span class="etiquette">${echapper(etiquette)}</span>${contenu}</div>`;
}

// Rendu minimal : paragraphes, listes à puces et listes numérotées.
function versHtml(lignes, { etiquettes = false } = {}) {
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
  return blocs.map((b) => {
    if (b.type === "p") return `<p>${enLigne(b.items.join(" "))}</p>`;
    if (b.type === "ul" && etiquettes) return `<div class="points">${b.items.map(puceVersHtml).join("")}</div>`;
    return `<${b.type}>${b.items.map((i) => `<li>${enLigne(i)}</li>`).join("")}</${b.type}>`;
  }).join("\n");
}

const STYLE = `
  :root { --encre: #1f2430; --gris: #5b6475; --filet: #e3e5ea; --fond: #f6f7f9; --accent: #2f55c9; --accent-clair: #eaf0fd; --vert: #1f6b3a; --vert-clair: #e8f4ec; }
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 0; background: var(--fond); color: var(--encre); line-height: 1.55; }
  main { padding: 32px 24px 80px; max-width: 900px; margin: 0 auto; }
  h1 { font-size: 22px; margin: 0; }
  .intro { color: var(--gris); margin: 4px 0 0; }
  .intro a { color: var(--gris); }
  a { color: var(--accent); }
  nav { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; margin: 24px 0 32px; }
  nav button { font: inherit; text-align: left; padding: 12px 14px; border: 1px solid var(--filet); border-radius: 10px; background: #fff; cursor: pointer; color: var(--gris); }
  nav button strong { display: block; color: var(--encre); font-size: 15px; }
  nav button span { font-size: 13px; }
  nav button[aria-selected="true"] { border-color: var(--accent); background: var(--accent-clair); box-shadow: inset 0 0 0 1px var(--accent); }
  nav button[aria-selected="true"] strong { color: var(--accent); }
  h2 { font-size: 26px; margin: 0 0 16px; line-height: 1.25; }
  .objectif { background: #fff; border-left: 4px solid var(--accent); border-radius: 0 10px 10px 0; padding: 14px 20px; }
  .titre-bloc { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; color: var(--gris); margin: 36px 0 12px; }
  .objectif .titre-bloc { margin: 0 0 4px; color: var(--accent); }
  .exo { background: #fff; border: 1px solid var(--filet); border-radius: 12px; padding: 20px 24px; margin-bottom: 16px; }
  .exo.fait { border-color: var(--vert); }
  .entete { display: flex; gap: 16px; align-items: flex-start; }
  .numero { flex: none; width: 44px; height: 44px; border-radius: 50%; background: var(--accent-clair); color: var(--accent); font-weight: 700; display: grid; place-items: center; }
  .exo.fait .numero { background: var(--vert-clair); color: var(--vert); }
  .exo h3 { margin: 0; font-size: 18px; line-height: 1.3; }
  .role { font-size: 13px; color: var(--gris); margin-top: 2px; }
  .role strong { color: var(--accent); }
  .corps { margin-top: 12px; }
  .points { margin-top: 12px; border-top: 1px solid var(--filet); }
  .point { display: grid; grid-template-columns: 130px 1fr; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--filet); }
  .etiquette { font-size: 13px; font-weight: 700; color: var(--gris); padding-top: 2px; }
  .point.termine { background: var(--vert-clair); border-radius: 8px; border: 0; padding: 10px 12px; margin-top: 10px; grid-template-columns: 118px 1fr; }
  .point.termine .etiquette { color: var(--vert); }
  .commande { display: flex; gap: 8px; align-items: center; background: #1f2430; border-radius: 8px; padding: 8px 8px 8px 14px; }
  .commande code { flex: 1; background: none; color: #fff; padding: 0; overflow-x: auto; white-space: nowrap; }
  .copier { font: inherit; font-size: 13px; border: 0; border-radius: 6px; padding: 4px 10px; cursor: pointer; background: #3a4257; color: #fff; }
  .fini { display: flex; gap: 8px; align-items: center; margin-top: 14px; font-size: 14px; color: var(--gris); cursor: pointer; }
  .fini input { width: 18px; height: 18px; accent-color: var(--vert); }
  details.exo { padding: 0; }
  details.exo summary { padding: 14px 24px; cursor: pointer; font-weight: 600; }
  details.exo summary .role { display: inline; font-weight: 400; margin-left: 8px; }
  details.exo .corps { padding: 0 24px 18px; margin: 0; }
  ul, ol { padding-left: 20px; margin: 6px 0; }
  p { margin: 8px 0; }
  code { background: #eef0f3; padding: 1px 5px; border-radius: 4px; font-size: 14px; }
  [hidden] { display: none; }
  @media (max-width: 600px) { .point, .point.termine { grid-template-columns: 1fr; gap: 2px; } }
`;

const SCRIPT = `
  const onglets = document.querySelectorAll("nav button");
  const montrer = (index) => {
    onglets.forEach((o, i) => o.setAttribute("aria-selected", String(i === index)));
    document.querySelectorAll("main > section").forEach((s, i) => { s.hidden = i !== index; });
    try { history.replaceState(null, "", "#" + (index + 1)); } catch { /* aperçu intégré : pas d'adresse à mettre à jour */ }
    window.scrollTo(0, 0);
  };
  onglets.forEach((o, i) => o.addEventListener("click", () => montrer(i)));
  const depart = Number(location.hash.slice(1)) - 1;
  montrer(depart >= 0 && depart < onglets.length ? depart : 0);

  // Copie : presse-papiers moderne, sinon ancienne méthode, sinon on sélectionne le texte.
  const copier = async (code) => {
    try { await navigator.clipboard.writeText(code.textContent); return true; } catch {}
    const selection = window.getSelection();
    const plage = document.createRange();
    plage.selectNodeContents(code);
    selection.removeAllRanges();
    selection.addRange(plage);
    try { if (document.execCommand("copy")) { selection.removeAllRanges(); return true; } } catch {}
    return false;
  };
  document.querySelectorAll(".copier").forEach((bouton) => bouton.addEventListener("click", async () => {
    const reussi = await copier(bouton.previousElementSibling);
    bouton.textContent = reussi ? "Copié" : "Sélectionné : Ctrl+C";
    setTimeout(() => { bouton.textContent = "Copier"; }, 2000);
  }));

  // Les cases « terminé » sont mémorisées dans le navigateur, rien de plus.
  let faits = {};
  try { faits = JSON.parse(localStorage.getItem("exercices-faits") ?? "{}"); } catch {}
  document.querySelectorAll(".fini input").forEach((caseACocher) => {
    const exo = caseACocher.closest(".exo");
    const appliquer = () => exo.classList.toggle("fait", caseACocher.checked);
    caseACocher.checked = Boolean(faits[caseACocher.value]);
    appliquer();
    caseACocher.addEventListener("change", () => {
      faits[caseACocher.value] = caseACocher.checked;
      try { localStorage.setItem("exercices-faits", JSON.stringify(faits)); } catch {}
      appliquer();
    });
  });
`;

function role(e) {
  const morceaux = [];
  if (e.reference) morceaux.push("<strong>Exercice de référence</strong>, corrigé en débrief");
  if (e.sansCode) morceaux.push("<strong>Sans code</strong> : vous dirigez l'agent, adapté aux non-développeurs");
  if (e.niveau) morceaux.push(`niveau ${echapper(e.niveau)}`);
  return morceaux.join(" · ");
}

function carte(e) {
  return `<article class="exo">
    <div class="entete">
      <div class="numero">${echapper(e.numero)}</div>
      <div><h3>${enLigne(e.titre)}</h3><div class="role">${role(e)}</div></div>
    </div>
    <div class="corps">${versHtml(e.lignes, { etiquettes: true })}</div>
    <label class="fini"><input type="checkbox" value="${echapper(e.numero)}"> J'ai terminé cet exercice</label>
  </article>`;
}

function carteBonus(e) {
  return `<details class="exo">
    <summary>${echapper(e.numero)} · ${enLigne(e.titre)}<span class="role">${role(e)}</span></summary>
    <div class="corps">${versHtml(e.lignes, { etiquettes: true })}</div>
  </details>`;
}

export function genererPageExercices(markdown) {
  const ateliers = lireExercices(markdown);
  const onglets = ateliers.map((a) => {
    const [nom, sujet = ""] = a.titre.split(" : ");
    return `<button aria-selected="false"><strong>${enLigne(nom)}</strong><span>${enLigne(sujet.split(",")[0])}</span></button>`;
  }).join("");
  const sections = ateliers.map((a) => {
    const principaux = a.exercices.filter((e) => !e.bonus);
    const bonus = a.exercices.filter((e) => e.bonus);
    const consigne = principaux.length > 1 ? "Choisissez un exercice et allez au bout" : "L'exercice";
    return `<section>
    <h2>${enLigne(a.titre)}</h2>
    <div class="objectif"><div class="titre-bloc">Ce que vous travaillez</div>${versHtml(a.lignes)}</div>
    <div class="titre-bloc">${consigne}</div>
    ${principaux.map(carte).join("\n")}
    ${bonus.length ? `<div class="titre-bloc">Vous avez fini en avance ? Pour aller plus loin</div>${bonus.map(carteBonus).join("\n")}` : ""}
  </section>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Exercices des ateliers</title>
<style>${STYLE}</style>
</head>
<body>
<main>
  <h1>Exercices des ateliers</h1>
  <p class="intro">Un exercice par atelier suffit. Tout se constate et se vérifie à l'écran, dans le <a href="/">tableau de bord</a>.</p>
  <nav>${onglets}</nav>
  ${sections}
</main>
<script>${SCRIPT}</script>
</body>
</html>
`;
}
