import { test } from "node:test";
import assert from "node:assert/strict";

import { echapper, genererPage } from "../src/rapports/page.js";
import { intervention, AUJOURD_HUI } from "./outils.js";

const residences = new Map([["RES-01", { code: "RES-01", nom: "Test", secteur: "nord", agence: "Agence" }]]);
const techniciens = [{ id: "TECH-A", secteur: "nord", specialites: ["plomberie"] }];

test("la page liste les interventions en cours", () => {
  const page = genererPage({ interventions: [intervention({ reference: "INT-42" })], residences, techniciens, date: AUJOURD_HUI });
  assert.match(page, /INT-42/);
  assert.match(page, /<!DOCTYPE html>/);
});

test("les interventions clôturées ne sont pas listées", () => {
  const page = genererPage({ interventions: [intervention({ reference: "INT-43", statut: "cloturee" })], residences, techniciens, date: AUJOURD_HUI });
  assert.doesNotMatch(page, /INT-43/);
});

test("le texte saisi par les locataires est échappé", () => {
  assert.equal(echapper('<b>"a" & b</b>'), "&lt;b&gt;&quot;a&quot; &amp; b&lt;/b&gt;");
});
