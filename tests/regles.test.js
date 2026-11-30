import { test } from "node:test";
import assert from "node:assert/strict";

import { chargeParTechnicien, estEnRetard, filtrer, proposerTechnicien, trierParPriorite } from "../src/regles.js";

const AUJOURD_HUI = "2026-11-24";

// Fabrique d'interventions pour les tests.
function intervention({
  reference = "INT-TEST", residence = "RES-01", categorie = "plomberie",
  priorite = "normale", statut = "ouverte", creee = "2026-11-20", technicien = null,
} = {}) {
  return { reference, residence, lot: "A-01", categorie, priorite, statut, dateCreation: creee, technicien, commentaire: "" };
}

const residences = new Map([["RES-01", { code: "RES-01", nom: "Test", secteur: "nord" }]]);
const techniciens = [
  { id: "TECH-A", secteur: "nord", specialites: ["plomberie"] },
  { id: "TECH-B", secteur: "nord", specialites: ["plomberie", "chauffage"] },
  { id: "TECH-C", secteur: "sud", specialites: ["plomberie"] },
];

test("une intervention normale reste dans les délais avant cinq jours", () => {
  assert.equal(estEnRetard(intervention({ creee: "2026-11-20" }), AUJOURD_HUI), false);
});

test("une intervention normale est en retard après cinq jours", () => {
  assert.equal(estEnRetard(intervention({ creee: "2026-11-17" }), AUJOURD_HUI), true);
});

test("une intervention urgente est en retard après un jour", () => {
  assert.equal(estEnRetard(intervention({ priorite: "urgente", creee: "2026-11-22" }), AUJOURD_HUI), true);
});

test("une intervention clôturée n'est jamais en retard", () => {
  assert.equal(estEnRetard(intervention({ statut: "cloturee", creee: "2026-10-01" }), AUJOURD_HUI), false);
});

test("les urgentes sont triées en premier", () => {
  const liste = [intervention({ priorite: "basse" }), intervention({ priorite: "urgente" }), intervention({ priorite: "normale" })];
  assert.deepEqual(trierParPriorite(liste).map((i) => i.priorite), ["urgente", "normale", "basse"]);
});

test("à priorité égale, la plus ancienne passe en premier", () => {
  const liste = [intervention({ reference: "B", creee: "2026-11-20" }), intervention({ reference: "A", creee: "2026-11-10" })];
  assert.deepEqual(trierParPriorite(liste).map((i) => i.reference), ["A", "B"]);
});

test("sans filtre, toutes les interventions sont gardées", () => {
  assert.equal(filtrer([intervention(), intervention({ priorite: "basse" })], {}, AUJOURD_HUI).length, 2);
});

test("les filtres se combinent", () => {
  const liste = [
    intervention({ reference: "A", priorite: "basse", statut: "planifiee" }),
    intervention({ reference: "B", priorite: "basse" }),
    intervention({ reference: "C", statut: "planifiee" }),
  ];
  const filtres = { priorite: "basse", statut: "planifiee" };
  assert.deepEqual(filtrer(liste, filtres, AUJOURD_HUI).map((i) => i.reference), ["A"]);
});

test("le filtre « en retard » ne garde que les retards", () => {
  const liste = [intervention({ reference: "A", creee: "2026-11-01" }), intervention({ reference: "B" })];
  assert.deepEqual(filtrer(liste, { retard: true }, AUJOURD_HUI).map((i) => i.reference), ["A"]);
});

test("la charge compte les interventions planifiées", () => {
  const liste = [
    intervention({ statut: "planifiee", technicien: "TECH-A" }),
    intervention({ statut: "planifiee", technicien: "TECH-A" }),
    intervention({ statut: "cloturee", technicien: "TECH-A" }),
  ];
  assert.equal(chargeParTechnicien(liste).get("TECH-A"), 2);
});

test("on propose le technicien le moins chargé du secteur", () => {
  const interventions = [intervention({ statut: "planifiee", technicien: "TECH-A" })];
  assert.equal(proposerTechnicien(intervention(), { techniciens, interventions, residences }).id, "TECH-B");
});

test("on ne propose pas un technicien d'un autre secteur", () => {
  const donnees = { techniciens: [techniciens[2]], interventions: [], residences };
  assert.equal(proposerTechnicien(intervention(), donnees), null);
});

test("on ne propose pas un technicien sans la spécialité", () => {
  const donnees = { techniciens, interventions: [], residences };
  assert.equal(proposerTechnicien(intervention({ categorie: "electricite" }), donnees), null);
});
