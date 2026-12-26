import test from "node:test";
import assert from "node:assert/strict";
import { normalizeLegacyPath, REDIRECTS } from "./redirects";

test("maps all known legacy paths", () => {
  assert.ok(Object.keys(REDIRECTS).length >= 80);
});

test("redirects homepage variants", () => {
  assert.equal(REDIRECTS["/"], "/fr");
  assert.equal(REDIRECTS["/index.html"], "/fr");
  assert.equal(REDIRECTS["/index-en.html"], "/en");
});

test("redirects the worst legacy URLs", () => {
  assert.equal(REDIRECTS[normalizeLegacyPath("/excursions/Volenmontgolfi%C3%A8re.html")], "/fr/activities/hot-air-balloon");
  assert.equal(REDIRECTS[normalizeLegacyPath("/circuits/circuit%20ergchigaga.html")], "/fr/circuits/erg-chigaga");
  assert.equal(REDIRECTS[normalizeLegacyPath("/excursions/excursions/troivallees-en.html")], "/en/excursions/trois-vallees");
  assert.equal(REDIRECTS[normalizeLegacyPath("/golfmarrakech/golfmarrakech-en.html")], "/en/transfers/golf-shuttle");
});

test("normalizes encoded/space/accented paths", () => {
  assert.equal(normalizeLegacyPath("/circuits/circuit%20ait%20bouguemez.html"), "/circuits/circuit ait bouguemez.html");
  assert.equal(normalizeLegacyPath("/excursions/Volenmontgolfi%C3%A8re.html"), "/excursions/volenmontgolfière.html");
});
