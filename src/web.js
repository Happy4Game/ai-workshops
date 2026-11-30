// Petit serveur web : affiche le tableau de bord sur http://localhost:3000
// La page est recalculée à chaque rechargement : modifiez le code, rechargez, observez.
// Ajoutez ?date=2026-11-24 à l'adresse pour simuler une date.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

import { aujourdHui } from "./dates.js";
import { chargerTout } from "./donnees.js";
import { genererPageExercices } from "./rapports/exercices.js";
import { genererPage } from "./rapports/page.js";

const PORT = Number(process.env.PORT ?? 3000);

createServer((requete, reponse) => {
  const url = new URL(requete.url, `http://${requete.headers.host}`);
  if (url.pathname === "/exercices") {
    const tickets = readFileSync(new URL("../TICKETS.md", import.meta.url), "utf8");
    reponse.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    reponse.end(genererPageExercices(tickets));
    return;
  }
  if (url.pathname !== "/") {
    reponse.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    reponse.end("Page inconnue");
    return;
  }
  try {
    const date = url.searchParams.get("date") ?? aujourdHui();
    const page = genererPage({ ...chargerTout(), date });
    reponse.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    reponse.end(page);
  } catch (erreur) {
    reponse.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    reponse.end(`Erreur : ${erreur.message}`);
  }
}).listen(PORT, () => {
  console.log(`Tableau de bord : http://localhost:${PORT}/?date=2026-11-24`);
  console.log(`Exercices       : http://localhost:${PORT}/exercices`);
});
