import test from "node:test";
import assert from "node:assert/strict";
import { canTransitionPublication } from "./workflow.ts";

test("content creators cannot approve or publish", () => {
  assert.equal(canTransitionPublication("in_review", "approved", false), false);
  assert.equal(canTransitionPublication("approved", "published", false), false);
});

test("reviewers can approve publish and archive", () => {
  assert.equal(canTransitionPublication("in_review", "approved", true), true);
  assert.equal(canTransitionPublication("approved", "published", true), true);
  assert.equal(canTransitionPublication("published", "archived", true), true);
});

test("published content cannot return directly to draft", () => {
  assert.equal(canTransitionPublication("published", "draft", true), false);
});
