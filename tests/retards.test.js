import { test } from "node:test";
import assert from "node:assert/strict";

import { estEnRetard, enRetard, delaiMax } from "../src/metier/retards.js";
import { intervention, AUJOURD_HUI } from "./outils.js";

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

test("le délai dépend de la priorité", () => {
  assert.equal(delaiMax(intervention({ priorite: "basse" })), 15);
  assert.equal(delaiMax(intervention({ priorite: "urgente" })), 1);
});

test("enRetard ne garde que les interventions en retard", () => {
  const liste = [intervention({ creee: "2026-11-23" }), intervention({ creee: "2026-11-01" })];
  assert.equal(enRetard(liste, AUJOURD_HUI).length, 1);
});
