import { normalizeEmail, validEmail } from "./User";
import { test, expect } from "vitest";

test.each([
  "alice@example.com",
  "first.last+tag@sub.example.co.uk",
  "o'brien@example.com",
  "user_name-1@example-host.org"
])("validEmail accepts %s", email => {
  expect(validEmail(email)).toBe(true);
});

test.each([
  ["too short", "yo"],
  ["empty", ""],
  ["no @", "alice.example.com"],
  ["two @", "a@b@example.com"],
  ["no dot in domain", "alice@localhost"],
  ["trailing dot", "alice@example."],
  ["comma list", "a@x.com, b@y.com"],
  ["comma list without space", "a@x.com,b@y.com"],
  ["semicolon list", "a@x.com;b@y.com"],
  ["display name", "Alice <alice@example.com>"],
  ["angle brackets", "<alice@example.com>"],
  ["quoted local part", '"a; b@y.com"@x.com'],
  ["comment", "alice(comment)@example.com"],
  ["group syntax", "group: a@x.com;"],
  ["leading space", " alice@example.com"],
  ["inner space", "alice @example.com"],
  ["newline", "alice@example.com\nBcc: b@y.com"],
  ["backslash", "al\\ice@example.com"],
  ["square brackets", "alice@[127.0.0.1]"]
])("validEmail rejects %s", (_, email) => {
  expect(validEmail(email)).toBe(false);
});

test("validEmail rejects addresses over 254 characters", () => {
  const local = "a".repeat(64);
  const domain = `${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(63)}.com`;
  expect(validEmail(`${local}@${domain}`)).toBe(false);
  expect(validEmail(`${local}@example.com`)).toBe(true);
});

test("validEmail rejects non-strings", () => {
  expect(validEmail(undefined)).toBe(false);
  expect(validEmail(null)).toBe(false);
  expect(validEmail(["a@x.com", "b@y.com"])).toBe(false);
  expect(validEmail({ length: 20 })).toBe(false);
});

test("normalizeEmail trims surrounding whitespace", () => {
  expect(normalizeEmail("  alice@example.com \t\n")).toBe("alice@example.com");
  expect(normalizeEmail("alice@example.com")).toBe("alice@example.com");
});

test("normalizeEmail leaves inner whitespace for validEmail to reject", () => {
  expect(validEmail(normalizeEmail(" alice @example.com "))).toBe(false);
});

test("normalizeEmail returns undefined for non-strings", () => {
  expect(normalizeEmail(undefined)).toBeUndefined();
  expect(normalizeEmail(["a@x.com"])).toBeUndefined();
});
