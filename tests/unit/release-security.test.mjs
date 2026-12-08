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
  assert.equal(site.canIndex({ ...input, environment: "development" }), false);
  assert.equal(site.languageAlternates(input.origin)["x-default"], "https://example.com/en");
  assert(!site.serializeJsonLd({ value: "</script>" }).includes("<"));
});
test("production headers restrict browser origins and forbid unsafe eval", () => {
  const headers = Object.fromEntries(security.securityHeaders({ development: false, indexable: false }).map(header => [header.key, header.value]));
  assert.match(headers["Content-Security-Policy"], /object-src 'none'/);
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
  assert.match(headers["Content-Security-Policy"], /connect-src 'self' https:\/\/formsubmit\.co/);
  assert(!headers["Content-Security-Policy"].includes("unsafe-eval"));
  assert.equal(headers["X-Robots-Tag"], "noindex, nofollow");
});
test("contact rejects overflow, malformed email, control characters and honeypot", () => {
  const valid = { name: "Visitor", email: "visitor@example.com", message: "Hello", honeypot: "" };
  assert(contact.validContact(valid));
  assert(contact.validContact({ ...valid, message: "Line one\nLine two" }));
  for (const update of [{ name: "x".repeat(121) }, { email: "invalid" }, { message: "x".repeat(4001) }, { name: "a\nb" }, { honeypot: "bot" }, { message: "   " }, { message: "bad\u0000text" }]) assert(!contact.validContact({ ...valid, ...update }));
  assert.equal(new URL(contact.CONTACT_AJAX_ACTION).origin, "https://formsubmit.co");
});
