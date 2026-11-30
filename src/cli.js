// Ligne de commande : node src/cli.js <commande> [--date AAAA-MM-JJ] [--fichier chemin.csv]
import { charger } from "./depot.js";
import * as service from "./service.js";

const FICHIER = new URL("../donnees/interventions.csv", import.meta.url);
const COMMANDES = ["liste", "retards", "export"];

function main(argv) {
  const [commande, ...options] = argv;
  if (!COMMANDES.includes(commande)) {
    console.error(`Usage : node src/cli.js <${COMMANDES.join("|")}> [--date AAAA-MM-JJ] [--fichier chemin.csv]`);
    process.exit(1);
  }
  const iDate = options.indexOf("--date");
  const aujourdHui = iDate >= 0 ? options[iDate + 1] : new Date().toISOString().slice(0, 10);
  const iFichier = options.indexOf("--fichier");
  const interventions = charger(iFichier >= 0 ? options[iFichier + 1] : FICHIER);

  if (commande === "liste") {
    for (const i of service.trierParPriorite(interventions)) {
      console.log(`${i.reference}  ${i.priorite.padEnd(8)}  ${i.statut.padEnd(10)}  ${i.residence} / ${i.lot}  ${i.categorie}`);
    }
  } else if (commande === "retards") {
    const retards = service.enRetard(interventions, aujourdHui);
    for (const i of service.trierParPriorite(retards)) {
      console.log(`${i.reference}  ${i.priorite.padEnd(8)}  créée le ${i.dateCreation}  ${i.residence} / ${i.lot}`);
    }
    console.log(`${retards.length} intervention(s) en retard`);
  } else if (commande === "export") {
    process.stdout.write(service.exp(interventions, aujourdHui, 1));
  }
}

main(process.argv.slice(2));
