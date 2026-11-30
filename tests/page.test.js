import { test } from "node:test";
import assert from "node:assert/strict";

import { chargerDonnees } from "../src/donnees.js";
import { echapper, genererPage } from "../src/page.js";

test("la page affiche les interventions en cours, pas les clôturées", () => {
  const donnees = chargerDonnees();
  const page = genererPage(donnees, "2026-11-24");
  const cloturee = donnees.interventions.find((i) => i.statut === "cloturee");
  assert.match(page, /INT-0001/);
  assert.doesNotMatch(page, new RegExp(cloturee.reference));
});

test("le texte saisi par les locataires est échappé", () => {
  assert.equal(echapper('<b>"a" & b</b>'), "&lt;b&gt;&quot;a&quot; &amp; b&lt;/b&gt;");
});

test("la page renvoie vers les exercices", () => {
  assert.match(genererPage(chargerDonnees(), "2026-11-24"), /href="\/exercices"/);
});
