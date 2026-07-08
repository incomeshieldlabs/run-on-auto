import test from "node:test";
import assert from "node:assert/strict";
import {
  extractBusinessEmailDomain,
  normalizeCompanyName,
  validateEmailField,
  validateTextField,
} from "@/lib/validation";

test("normalizeCompanyName removes common suffixes and punctuation", () => {
  assert.equal(normalizeCompanyName("Acme Advisors, LLC"), "acme advisors");
});

test("extractBusinessEmailDomain ignores public inboxes and keeps business domains", () => {
  assert.equal(extractBusinessEmailDomain("owner@gmail.com"), undefined);
  assert.equal(extractBusinessEmailDomain("ops@runonauto.co"), "runonauto.co");
});

test("validateTextField rejects unsupported characters and enforces length", () => {
  assert.equal(
    validateTextField({ label: "Company", value: "<script>", min: 2, max: 40 }),
    "Company contains unsupported characters.",
  );
  assert.equal(
    validateTextField({ label: "Name", value: "A", min: 2, max: 40 }),
    "Name must be at least 2 characters.",
  );
});

test("validateEmailField requires a valid email address", () => {
  assert.equal(validateEmailField("invalid-email"), "Enter a valid email address.");
  assert.equal(validateEmailField("ops@runonauto.co"), null);
});
