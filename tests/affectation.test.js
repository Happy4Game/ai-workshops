import { test } from "node:test";
import assert from "node:assert/strict";

import { chargeParTechnicien, proposerTechnicien } from "../src/metier/affectation.js";
import { intervention } from "./outils.js";

const residences = new Map([["RES-01", { code: "RES-01", nom: "Test", secteur: "nord" }]]);
const techniciens = [
  { id: "TECH-A", secteur: "nord", specialites: ["plomberie"] },
  { id: "TECH-B", secteur: "nord", specialites: ["plomberie", "chauffage"] },
  { id: "TECH-C", secteur: "sud", specialites: ["plomberie"] },
];

test("la charge compte les interventions planifiées", () => {
  const liste = [
    intervention({ statut: "planifiee", technicien: "TECH-A" }),
    intervention({ statut: "planifiee", technicien: "TECH-A" }),
    intervention({ statut: "cloturee", technicien: "TECH-A" }),
  ];
  assert.equal(chargeParTechnicien(liste).get("TECH-A"), 2);
});

test("on propose le technicien le moins chargé du secteur", () => {
  const liste = [intervention({ statut: "planifiee", technicien: "TECH-A" })];
  assert.equal(proposerTechnicien(intervention(), techniciens, liste, residences).id, "TECH-B");
});

test("on ne propose pas un technicien d'un autre secteur", () => {
  const seul = [techniciens[2]];
  assert.equal(proposerTechnicien(intervention(), seul, [], residences), null);
});

test("on ne propose pas un technicien sans la spécialité", () => {
  assert.equal(proposerTechnicien(intervention({ categorie: "electricite" }), techniciens, [], residences), null);
});
