// npm run verifier : lance les tests, démarre l'application, charge les pages et contrôle les réponses.
// Sans dépendance. Code de sortie 0 si tout est bon, 1 sinon.
import { spawn, spawnSync } from "node:child_process";

const PORT = 3100; // un port à part, pour ne pas gêner un « npm start » déjà lancé sur 3000
const BASE = `http://localhost:${PORT}`;
let echecs = 0;

function verdict(ok, message) {
  console.log(`${ok ? "OK  " : "KO  "} ${message}`);
  if (!ok) echecs++;
}

// 1. Les tests
console.log("== 1. Tests (node --test)");
const tests = spawnSync(process.execPath, ["--test"], { encoding: "utf-8" });
const resume = (tests.stdout.match(/^ℹ (tests|pass|fail) \d+$/gm) ?? []).map((l) => l.slice(2)).join(" · ");
// Node affiche chaque échec deux fois (au fil de l'eau, puis en résumé) : on ne garde que les noms, une fois.
const enEchec = new Set(tests.stdout.split("\n")
  .filter((l) => l.startsWith("✖ ") && !l.startsWith("✖ failing"))
  .map((l) => l.replace(/\s*\([\d.]+ms\)\s*$/, "").trim()));
for (const ligne of enEchec) console.log(`     ${ligne}`);
verdict(tests.status === 0, `tests : ${resume || "aucun résultat lu"}`);

// 2. Démarrer l'application
console.log(`== 2. Démarrage de l'application sur le port ${PORT}`);
const serveur = spawn(process.execPath, ["src/serveur.js"], { env: { ...process.env, PORT: String(PORT) }, stdio: "ignore" });

async function attendreServeur() {
  for (let essai = 0; essai < 50; essai++) {
    try { await fetch(BASE); return true; } catch { await new Promise((r) => setTimeout(r, 100)); }
  }
  return false;
}

try {
  const demarre = await attendreServeur();
  verdict(demarre, "le serveur répond");

  if (demarre) {
    // 3. Charger les pages et contrôler leur contenu
    console.log("== 3. Contrôle des pages");
    const accueil = await fetch(`${BASE}/`);
    const html = await accueil.text();
    verdict(accueil.status === 200, `GET / : statut ${accueil.status}`);
    verdict(html.includes("<h1>Interventions</h1>"), "le titre « Interventions » est affiché");
    for (const libelle of ["interventions en cours", "en retard", "à affecter", "clôturées"]) {
      verdict(new RegExp(`<div class="nombre">\\d+</div><div class="libelle">${libelle}</div>`).test(html), `le compteur « ${libelle} » est affiché`);
    }
    verdict(/<td class="reference">INT-\d{4}<\/td>/.test(html), "le tableau des interventions contient des lignes");

    const filtree = await fetch(`${BASE}/?priorite=normale&retard=oui`);
    verdict(filtree.status === 200, `GET /?priorite=normale&retard=oui : statut ${filtree.status}`);

    const exercices = await fetch(`${BASE}/exercices`);
    verdict(exercices.status === 200, `GET /exercices : statut ${exercices.status}`);

    const inconnue = await fetch(`${BASE}/page-qui-n-existe-pas`);
    verdict(inconnue.status === 404, `une page inconnue renvoie 404 (statut ${inconnue.status})`);
  }
} finally {
  // 4. Arrêter l'application, quoi qu'il arrive
  serveur.kill();
}

console.log(echecs === 0 ? "\nVERIFICATION REUSSIE" : `\nVERIFICATION ECHOUEE : ${echecs} point(s) KO`);
process.exitCode = echecs === 0 ? 0 : 1;
