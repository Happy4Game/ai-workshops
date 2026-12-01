// Tests des tickets T-01 et T-02 (TICKETS.md).
// Ils décrivent le comportement attendu : ils échouent tant que les tickets ne sont pas corrigés.
import { test } from "node:test";
import assert from "node:assert/strict";

import { CHARGE_MAX } from "../src/config.js";
import { chargerDonnees } from "../src/donnees.js";
import { genererPage } from "../src/page.js";
import { estEnRetard, filtrer, proposerTechnicien, trierParPriorite } from "../src/regles.js";

const AUJOURD_HUI = "2026-11-24";

function intervention({
  reference = "INT-TEST", residence = "RES-01", categorie = "plomberie",
  priorite = "normale", statut = "ouverte", creee = "2026-11-20", technicien = null,
} = {}) {
  return { reference, residence, lot: "A-01", categorie, priorite, statut, dateCreation: creee, technicien, commentaire: "" };
}

// Les références affichées dans le tableau « Interventions en cours », dans l'ordre.
function referencesAffichees(page) {
  return [...page.matchAll(/<td class="reference">([^<]+)<\/td>/g)].map((m) => m[1]);
}

// La valeur d'un compteur du haut de page, par exemple « en retard ».
function compteur(page, libelle) {
  const trouve = page.match(new RegExp(`<div class="nombre">(\\d+)</div><div class="libelle">${libelle}</div>`));
  return trouve ? Number(trouve[1]) : null;
}

// ---------- T-01 Les urgences oubliées ----------

test("T-01 : une urgente saisie « Urgente » (avec majuscule) est en retard après un jour", () => {
  const urgente = intervention({ priorite: "Urgente", creee: "2026-11-20" });
  assert.equal(estEnRetard(urgente, AUJOURD_HUI), true,
    "Une intervention « Urgente » créée il y a 4 jours devrait être en retard (délai urgent : 1 jour)");
});

test("T-01 : une urgente saisie « Urgente » est triée avant les normales", () => {
  const liste = [intervention({ reference: "NORMALE" }), intervention({ reference: "URGENTE", priorite: "Urgente" })];
  assert.deepEqual(trierParPriorite(liste).map((i) => i.reference), ["URGENTE", "NORMALE"],
    "L'intervention « Urgente » devrait passer en tête de liste");
});

test("T-01 : sur la page, le filtre « urgente » affiche les quatre urgences en cours", () => {
  const page = genererPage(chargerDonnees(), AUJOURD_HUI, { priorite: "urgente" });
  assert.deepEqual(referencesAffichees(page).sort(), ["INT-0001", "INT-0003", "INT-0006", "INT-0018"],
    "Le filtre « urgente » devrait afficher INT-0001, INT-0003, INT-0006 et INT-0018");
});

test("T-01 : sur la page, le compteur « en retard » vaut 12", () => {
  const page = genererPage(chargerDonnees(), AUJOURD_HUI);
  assert.equal(compteur(page, "en retard"), 12,
    "Le compteur « en retard » devrait inclure INT-0003 et INT-0006 (12 au lieu de 10)");
});

test("T-01 : le filtre « urgente » garde aussi les priorités saisies « Urgente » ou « urgente  »", () => {
  const liste = [
    intervention({ reference: "A", priorite: "Urgente" }),
    intervention({ reference: "B", priorite: " urgente " }),
    intervention({ reference: "C", priorite: "normale" }),
  ];
  assert.deepEqual(filtrer(liste, { priorite: "urgente" }, AUJOURD_HUI).map((i) => i.reference), ["A", "B"],
    "Le filtre « urgente » devrait ignorer les majuscules et les espaces autour de la priorité");
});

test("T-01 : sur la page, INT-0003 porte l'étiquette rouge « urgente »", () => {
  const page = genererPage(chargerDonnees(), AUJOURD_HUI);
  const ligne = page.match(/INT-0003<\/td>\s*<td>(<span class="badge [^"]*">[^<]*<\/span>)/)?.[1];
  assert.equal(ligne, '<span class="badge urgente">urgente</span>',
    "INT-0003 devrait avoir l'étiquette rouge « urgente » au lieu de l'étiquette grise « Urgente »");
});

// ---------- T-02 Le technicien débordé ----------

test("T-02 : un technicien qui a atteint la charge maximale n'est plus proposé", () => {
  const residences = new Map([["RES-01", { code: "RES-01", nom: "Test", secteur: "nord" }]]);
  const techniciens = [{ id: "TECH-A", secteur: "nord", specialites: ["plomberie"] }];
  const interventions = Array.from({ length: CHARGE_MAX }, () => intervention({ statut: "planifiee", technicien: "TECH-A" }));
  const propose = proposerTechnicien(intervention(), { techniciens, interventions, residences });
  assert.equal(propose, null,
    `TECH-A a déjà ${CHARGE_MAX} interventions planifiées (le maximum) : il ne devrait plus être proposé`);
});

test("T-02 : sur les vraies données, TECH-03 (3 planifiées) n'est proposé nulle part", () => {
  const donnees = chargerDonnees();
  const proposeesATech03 = donnees.interventions
    .filter((i) => i.statut !== "cloturee" && !i.technicien)
    .filter((i) => proposerTechnicien(i, donnees)?.id === "TECH-03")
    .map((i) => i.reference);
  assert.deepEqual(proposeesATech03, [],
    "TECH-03 est à sa charge maximale : il ne devrait être proposé pour aucune intervention");
});
