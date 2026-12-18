import test from "node:test";
import assert from "node:assert/strict";
import { normalizePakistaniWhatsapp } from "../src/lib/schemas";

test("Group C: normalizePakistaniWhatsapp accepts valid Pakistani mobile formats", () => {
  const validInputs = [
    "03001234567",
    "+923001234567",
    "923001234567",
    "0300 1234567",
    "0300-1234567",
  ];

  for (const input of validInputs) {
    assert.equal(
      normalizePakistaniWhatsapp(input),
      "+923001234567",
      `Expected ${input} to normalize to +923001234567`,
    );
  }
});

test("Group C: normalizePakistaniWhatsapp rejects invalid inputs", () => {
  const invalidInputs = [
    "0412345",
    "12345",
    "",
    "+921234567890",
    "0300abcdefg",
    "letters",
  ];

  for (const input of invalidInputs) {
    assert.equal(
      normalizePakistaniWhatsapp(input),
      null,
      `Expected ${input} to be rejected`,
    );
  }
});
