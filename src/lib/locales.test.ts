import test from "node:test";
import assert from "node:assert/strict";
import { getDirection, isLocale } from "./locales.ts";

test("recognizes supported locales", () => {
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("ur"), true);
  assert.equal(isLocale("ar"), true);
  assert.equal(isLocale("fr"), false);
});

test("uses RTL for Urdu and Arabic", () => {
  assert.equal(getDirection("en"), "ltr");
  assert.equal(getDirection("ur"), "rtl");
  assert.equal(getDirection("ar"), "rtl");
});
