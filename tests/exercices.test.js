import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { lireExercices, genererPageExercices } from "../src/rapports/exercices.js";

const tickets = readFileSync(new URL("../TICKETS.md", import.meta.url), "utf8");

test("chaque atelier de TICKETS.md a des exercices", () => {
  const ateliers = lireExercices(tickets);
  assert.equal(ateliers.length, 5);
  for (const atelier of ateliers) assert.ok(atelier.exercices.length >= 1, atelier.titre);
});

test("les repères d'un exercice sont lus", () => {
  const [premier] = lireExercices(tickets)[0].exercices;
  assert.equal(premier.numero, "1.1");
  assert.equal(premier.niveau, "1");
  assert.equal(premier.reference, true);
});

test("la page contient tous les exercices", () => {
  const page = genererPageExercices(tickets);
  const total = lireExercices(tickets).reduce((n, a) => n + a.exercices.length, 0);
  assert.equal(page.match(/class="exo"/g).length, total);
});
