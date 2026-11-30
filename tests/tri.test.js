import { test } from "node:test";
import assert from "node:assert/strict";

import { trierParPriorite } from "../src/metier/tri.js";
import { intervention } from "./outils.js";

test("les urgentes sont triées en premier", () => {
  const liste = [intervention({ priorite: "basse" }), intervention({ priorite: "urgente" }), intervention({ priorite: "normale" })];
  assert.deepEqual(trierParPriorite(liste).map((i) => i.priorite), ["urgente", "normale", "basse"]);
});

test("à priorité égale, la plus ancienne passe en premier", () => {
  const liste = [intervention({ reference: "B", creee: "2026-11-20" }), intervention({ reference: "A", creee: "2026-11-10" })];
  assert.deepEqual(trierParPriorite(liste).map((i) => i.reference), ["A", "B"]);
});
