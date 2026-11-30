import { test } from "node:test";
import assert from "node:assert/strict";

import * as service from "../src/service.js";

const AUJOURD_HUI = "2026-11-24";

function intervention({ priorite = "normale", statut = "ouverte", creee = "2026-11-20", technicien = null } = {}) {
  return {
    reference: "INT-TEST", residence: "Résidence test", lot: "A-01", categorie: "plomberie",
    priorite, statut, dateCreation: creee, technicien,
  };
}

test("une intervention normale reste dans les délais avant cinq jours", () => {
  assert.equal(service.estEnRetard(intervention({ creee: "2026-11-20" }), AUJOURD_HUI), false);
});

test("une intervention normale est en retard après cinq jours", () => {
  assert.equal(service.estEnRetard(intervention({ creee: "2026-11-17" }), AUJOURD_HUI), true);
});

test("une intervention urgente est en retard après un jour", () => {
  assert.equal(service.estEnRetard(intervention({ priorite: "urgente", creee: "2026-11-22" }), AUJOURD_HUI), true);
});

test("une intervention clôturée n'est jamais en retard", () => {
  assert.equal(service.estEnRetard(intervention({ statut: "cloturee", creee: "2026-10-01" }), AUJOURD_HUI), false);
});

test("les urgentes sont triées en premier", () => {
  const liste = [intervention({ priorite: "basse" }), intervention({ priorite: "urgente" }), intervention({ priorite: "normale" })];
  assert.deepEqual(service.trierParPriorite(liste).map((i) => i.priorite), ["urgente", "normale", "basse"]);
});
