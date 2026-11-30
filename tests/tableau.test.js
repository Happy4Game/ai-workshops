import { test } from "node:test";
import assert from "node:assert/strict";

import { tableau } from "../src/rapports/tableau.js";

test("les colonnes sont alignées sur la cellule la plus large", () => {
  assert.equal(tableau([["a", "bb"], ["ccc", "d"]]), "a    bb\nccc  d");
});

test("un tableau vide donne une chaîne vide", () => {
  assert.equal(tableau([]), "");
});
