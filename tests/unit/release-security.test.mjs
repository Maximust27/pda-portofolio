import test from "node:test";
import assert from "node:assert/strict";
import site from "../../.quality/lib/site.js";
import security from "../../.quality/lib/security.js";
import contact from "../../.quality/lib/contact.js";

test("canonical origin and indexing fail closed", () => {
  assert.equal(site.canonicalOrigin("https://example.com/"), "https://example.com");
  for (const value of [undefined, "", "http://example.com", "https://u:p@example.com", "https://example.com/path", "https://example.com/?q=x"]) assert.equal(site.canonicalOrigin(value), undefined);
  const input = { approved: true, origin: "https://example.com", environment: "production", deployment: "production" };
  assert.equal(site.canIndex(input), true);
  assert.equal(site.canIndex({ ...input, approved: false }), false);
  assert.equal(site.canIndex({ ...input, origin: undefined }), false);
  assert.equal(site.canIndex({ ...input, deployment: "preview" }), false);
  assert.equal(site.canIndex({ ...input, deployment: undefined }), false);
  assert.equal(site.canIndex({ ...input, deployment: "development" }), false);
  assert.equal(site.canIndex({ ...input, origin: "http://example.com" }), false);
  assert.equal(site.canIndex({ ...input, environment: "development" }), false);
  assert.deepEqual(site.languageAlternates(input.origin), {
    en: "https://example.com/en", id: "https://example.com/id", de: "https://example.com/de", ja: "https://example.com/ja", "x-default": "https://example.com/en",
  });
  assert.equal(site.verificationToken(" test-token_01 "), "test-token_01");
  for (const value of [undefined, "", '"><script>', "a b", "a".repeat(257)]) assert.equal(site.verificationToken(value), undefined);
  assert(!site.serializeJsonLd({ value: "</script>" }).includes("<"));
});
test("production headers restrict browser origins and forbid unsafe eval", () => {
  const headers = Object.fromEntries(security.securityHeaders({ development: false, indexable: false }).map(header => [header.key, header.value]));
  assert.match(headers["Content-Security-Policy"], /object-src 'none'/);
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
  assert.match(headers["Content-Security-Policy"], /connect-src 'self' https:\/\/formspree\.io/);
  assert.match(headers["Content-Security-Policy"], /form-action 'self' https:\/\/formspree\.io/);
  assert(!headers["Content-Security-Policy"].includes("formsubmit.co"));
  assert(!headers["Content-Security-Policy"].includes("unsafe-eval"));
  assert.equal(headers["X-Robots-Tag"], "noindex, nofollow");
  assert(!security.securityHeaders({ development: false, indexable: true }).some(header => header.key === "X-Robots-Tag"));
});
test("contact rejects overflow, malformed email, control characters and honeypot", () => {
  const valid = { name: "Visitor", email: "visitor@example.com", message: "Hello", honeypot: "" };
  assert(contact.validContact(valid));
  assert(contact.validContact({ ...valid, message: "Line one\nLine two" }));
  for (const update of [{ name: "x".repeat(121) }, { email: "invalid" }, { message: "x".repeat(4001) }, { name: "a\nb" }, { honeypot: "bot" }, { message: "   " }, { message: "bad\u0000text" }]) assert(!contact.validContact({ ...valid, ...update }));
  assert.equal(new URL(contact.CONTACT_ACTION).origin, "https://formspree.io");
  assert.equal(contact.formspreeAction(undefined), "https://formspree.io/f/xwlbpqed");
  assert.equal(contact.formspreeAction(" test-form_123 "), "https://formspree.io/f/test-form_123");
  for (const value of ["https://example.com", "../other", "id?x=y", "a/b", "a@b.com"]) assert.throws(() => contact.formspreeAction(value));
});
test("contact accepts only JSON success-shaped responses", () => {
  assert(contact.validContactResponse({ ok: true, next: "https://formspree.io/thanks" }));
  assert(contact.validContactResponse({ next: "https://formspree.io/thanks" }));
  for (const value of [null, false, [], "<html>", { ok: false }, { error: "failed" }, { errors: [{ message: "failed" }] }]) assert(!contact.validContactResponse(value));
});
