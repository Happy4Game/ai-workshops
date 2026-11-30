// Chargement de l'ensemble des données de l'application.
import { fileURLToPath } from "node:url";

import { chargerInterventions } from "./depot/interventions.js";
import { chargerResidences } from "./depot/residences.js";
import { chargerTechniciens } from "./depot/techniciens.js";

const donnee = (nom) => fileURLToPath(new URL(`../donnees/${nom}`, import.meta.url));

// Les jeux de données que l'interface web sait afficher.
export const SOURCES = {
  principal: { libelle: "Interventions", fichier: "interventions.csv" },
  export: { libelle: "Export du tableur", fichier: "export-tableur.csv" },
  portail: { libelle: "Demandes du portail", fichier: "demandes-du-portail.csv" },
};

export function chargerSource(source) {
  return chargerTout(donnee((SOURCES[source] ?? SOURCES.principal).fichier));
}

export function chargerTout(fichierInterventions) {
  return {
    interventions: chargerInterventions(fichierInterventions ?? donnee("interventions.csv")),
    residences: chargerResidences(donnee("residences.csv")),
    techniciens: chargerTechniciens(donnee("techniciens.csv")),
  };
}
