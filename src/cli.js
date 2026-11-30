// Ligne de commande : node src/cli.js <commande> [--date AAAA-MM-JJ] [--fichier chemin.csv]
import { fileURLToPath } from "node:url";

import { aujourdHui } from "./dates.js";
import { chargerInterventions } from "./depot/interventions.js";
import { chargerResidences } from "./depot/residences.js";
import { chargerTechniciens } from "./depot/techniciens.js";
import { proposerTechnicien } from "./metier/affectation.js";
import { ageEnJours, enRetard } from "./metier/retards.js";
import { trierParPriorite } from "./metier/tri.js";
import { exp } from "./rapports/export.js";
import { tableau } from "./rapports/tableau.js";

const donnee = (nom) => fileURLToPath(new URL(`../donnees/${nom}`, import.meta.url));
const COMMANDES = ["liste", "retards", "affecter", "residences", "commentaires", "export"];

function option(options, nom) {
  const i = options.indexOf(nom);
  return i >= 0 ? options[i + 1] : undefined;
}

function main(argv) {
  const [commande, ...options] = argv;
  if (!COMMANDES.includes(commande)) {
    console.error(`Usage : node src/cli.js <${COMMANDES.join("|")}> [--date AAAA-MM-JJ] [--fichier chemin.csv]`);
    process.exit(1);
  }
  const date = option(options, "--date") ?? aujourdHui();
  const interventions = chargerInterventions(option(options, "--fichier") ?? donnee("interventions.csv"));
  const residences = chargerResidences(donnee("residences.csv"));
  const techniciens = chargerTechniciens(donnee("techniciens.csv"));
  const nomResidence = (i) => residences.get(i.residence)?.nom;

  if (commande === "liste") {
    console.log(tableau(trierParPriorite(interventions).map((i) => [
      i.reference, i.priorite, i.statut, `${nomResidence(i)} / ${i.lot}`, i.categorie, i.technicien ?? "-",
    ])));
  } else if (commande === "retards") {
    const retards = trierParPriorite(enRetard(interventions, date));
    console.log(tableau(retards.map((i) => [
      i.reference, i.priorite, `${ageEnJours(i, date)} j`, `${nomResidence(i)} / ${i.lot}`, i.technicien ?? "-",
    ])));
    console.log(`${retards.length} intervention(s) en retard`);
  } else if (commande === "affecter") {
    const aAffecter = trierParPriorite(interventions.filter((i) => i.statut === "ouverte" && !i.technicien));
    console.log(tableau(aAffecter.map((i) => {
      const technicien = proposerTechnicien(i, techniciens, interventions, residences);
      return [i.reference, i.priorite, i.categorie, nomResidence(i), technicien ? technicien.id : "aucun technicien disponible"];
    })));
  } else if (commande === "residences") {
    console.log(tableau([...residences.values()].map((r) => [
      r.code, r.nom, r.secteur, r.agence,
      `${interventions.filter((i) => i.residence === r.code && i.statut !== "cloturee").length} en cours`,
    ])));
  } else if (commande === "commentaires") {
    const enCours = trierParPriorite(interventions.filter((i) => i.statut !== "cloturee"));
    console.log(tableau(enCours.map((i) => [i.reference, i.priorite, i.commentaire || "(aucun commentaire)"])));
  } else if (commande === "export") {
    process.stdout.write(exp(interventions, date, 1));
  }
}

main(process.argv.slice(2));
