// Le serveur web : http://localhost:3000
// La page est recalculée à chaque rechargement : modifiez le code, rechargez, observez.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

import { DATE_DU_JOUR } from "./config.js";
import { chargerDonnees } from "./donnees.js";
import { genererPage } from "./page.js";

const PORT = Number(process.env.PORT ?? 3000);

createServer((requete, reponse) => {
  const url = new URL(requete.url, `http://${requete.headers.host}`);
  if (url.pathname === "/exercices") {
    // La page des ateliers : le fichier exercices.html, avec des liens relatifs
    // pour qu'ils fonctionnent aussi dans Codespaces.
    const page = readFileSync(new URL("../exercices.html", import.meta.url), "utf-8");
    reponse.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    reponse.end(page.replaceAll("http://localhost:3000/", "/"));
    return;
  }
  if (url.pathname !== "/") {
    reponse.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    reponse.end("Page inconnue");
    return;
  }
  reponse.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  const filtres = {
    priorite: url.searchParams.get("priorite"),
    statut: url.searchParams.get("statut"),
    retard: url.searchParams.get("retard") === "oui",
  };
  reponse.end(genererPage(chargerDonnees(), DATE_DU_JOUR, filtres));
}).listen(PORT, () => {
  console.log(`Application démarrée : http://localhost:${PORT}/`);
  console.log(`Les exercices        : http://localhost:${PORT}/exercices`);
});
