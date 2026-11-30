// Serveur web de l'application : http://localhost:3000
// Chaque page est recalculée à chaque rechargement : modifiez le code, rechargez, observez.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

import { chargerSource, SOURCES } from "./donnees.js";
import { genererPageExercices } from "./rapports/exercices.js";
import { exp } from "./rapports/export.js";
import { genererPage } from "./rapports/page.js";

const PORT = Number(process.env.PORT ?? 3000);

// Les données fictives sont figées autour de cette date : c'est la date affichée par défaut.
const DATE_DE_REFERENCE = "2026-11-24";

function repondre(reponse, code, type, contenu) {
  reponse.writeHead(code, { "Content-Type": `${type}; charset=utf-8` });
  reponse.end(contenu);
}

createServer((requete, reponse) => {
  const url = new URL(requete.url, `http://${requete.headers.host}`);
  const date = url.searchParams.get("date") || DATE_DE_REFERENCE;
  const source = url.searchParams.get("source") ?? "principal";
  try {
    if (url.pathname === "/") {
      repondre(reponse, 200, "text/html", genererPage({ ...chargerSource(source), date, source, sources: SOURCES }));
    } else if (url.pathname === "/export.txt") {
      repondre(reponse, 200, "text/plain", exp(chargerSource(source).interventions, date, 1));
    } else if (url.pathname === "/exercices") {
      const tickets = readFileSync(new URL("../TICKETS.md", import.meta.url), "utf8");
      repondre(reponse, 200, "text/html", genererPageExercices(tickets));
    } else {
      repondre(reponse, 404, "text/plain", "Page inconnue");
    }
  } catch (erreur) {
    repondre(reponse, 500, "text/plain", `Erreur : ${erreur.message}`);
  }
}).listen(PORT, () => {
  console.log(`Application : http://localhost:${PORT}/`);
  console.log(`Exercices   : http://localhost:${PORT}/exercices`);
});
