// Chargement de l'ensemble des données de l'application.
import { fileURLToPath } from "node:url";

import { chargerInterventions } from "./depot/interventions.js";
import { chargerResidences } from "./depot/residences.js";
import { chargerTechniciens } from "./depot/techniciens.js";

const donnee = (nom) => fileURLToPath(new URL(`../donnees/${nom}`, import.meta.url));

export function chargerTout(fichierInterventions) {
  return {
    interventions: chargerInterventions(fichierInterventions ?? donnee("interventions.csv")),
    residences: chargerResidences(donnee("residences.csv")),
    techniciens: chargerTechniciens(donnee("techniciens.csv")),
  };
}
