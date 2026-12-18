import assert from "node:assert/strict";
import test from "node:test";
import {
  createLinkSchema,
  deleteLinkSchema,
  originalUrlSchema,
  shortCodeSchema,
  updateLinkSchema,
} from "./link-validation";

test("accepts only HTTP(S) destination URLs", () => {
  assert.equal(originalUrlSchema.safeParse("https://example.com").success, true);
  assert.equal(originalUrlSchema.safeParse("http://example.com/path").success, true);
  assert.equal(originalUrlSchema.safeParse("javascript:alert(1)").success, false);
  assert.equal(originalUrlSchema.safeParse("example.com").success, false);
});

test("normalizes valid short codes and rejects invalid or reserved values", () => {
  assert.equal(shortCodeSchema.parse("  Summer-Drop  "), "summer-drop");
  assert.equal(shortCodeSchema.safeParse("").success, true);
  assert.equal(shortCodeSchema.safeParse("bad code").success, false);
  assert.equal(shortCodeSchema.safeParse("dashboard").success, false);
});

test("action schemas reject extra fields and invalid link identifiers", () => {
  assert.equal(
    createLinkSchema.safeParse({
      originalUrl: "https://example.com",
      shortCode: "",
      clerkUserId: "attacker",
    }).success,
    false,
  );
  assert.equal(
    updateLinkSchema.safeParse({
      id: 0,
      originalUrl: "https://example.com",
      shortCode: "valid-code",
    }).success,
    false,
  );
  assert.equal(deleteLinkSchema.safeParse({ id: -1 }).success, false);
});
