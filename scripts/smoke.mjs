import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import catalog from "../.quality/content/projects/catalog.js";
import profileModule from "../.quality/content/profile.js";
import projects from "../.quality/content/projects/index.js";
import career from "../.quality/content/career.js";
import paths from "../.quality/i18n/paths.js";
import { localeCodes } from "./quality-helpers.mjs";

const require = createRequire(import.meta.url);
const nextManifest = require.resolve("next/package.json");
const nextBin = resolve(dirname(nextManifest), require(nextManifest).bin.next);
const probe = createServer();
await new Promise((done, fail) => probe.once("error", fail).listen(0, "127.0.0.1", done));
const port = probe.address().port;
await new Promise((done, fail) => probe.close(error => error ? fail(error) : done()));
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)], {
  stdio: "inherit", env: { ...process.env, NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" }
});
let spawnError;
server.once("error", error => { spawnError = error; });
let count = 0;

async function visit(path, status) {
  const response = await fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, status, `${path}: expected ${status}, received ${response.status}`);
  count++;
  return response;
}

try {
  const deadline = Date.now() + 90000;
  let ready = false;
  while (Date.now() < deadline) {
    if (spawnError) throw spawnError;
    if (server.exitCode !== null) throw new Error("Next production server exited before becoming ready. Run npm run build first.");
    try {
      const response = await fetch(base + "/en", { signal: AbortSignal.timeout(2000) });
      if (response.status === 200) { ready = true; break; }
    } catch { /* server starting */ }
    await delay(500);
  }
  assert(ready, "Production server startup timed out");
  const redirect = await visit("/", 308);
  assert.equal(new URL(redirect.headers.get("location"), base).pathname, "/en");
  for (const locale of localeCodes) {
    const selected = projects.getSelectedProjects(locale);
    const hasCareer = career.careerReviewedLocales.includes(locale);
    const response = await visit(`/${locale}`, 200);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.equal(response.headers.get("x-powered-by"), null);
    assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
    assert.match(response.headers.get("content-security-policy") ?? "", /form-action 'self' https:\/\/formspree\.io/);
    assert.match(response.headers.get("content-security-policy") ?? "", /connect-src 'self' https:\/\/formspree\.io/);
    assert(!response.headers.get("content-security-policy")?.includes("formsubmit.co"));
    assert(!response.headers.get("content-security-policy")?.includes("unsafe-eval"));
    assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
    const html = await response.text();
    assert.match(html, /<meta[^>]*property="og:title"/i);
    assert.match(html, /application\/ld\+json/);
    assert(new RegExp(`<html[^>]*lang="${locale}"`).test(html), `Incorrect document language: ${locale}`);
    assert(/<meta[^>]*name="robots"[^>]*noindex/i.test(html), `Missing prelaunch noindex: ${locale}`);
    assert(!html.includes("pda-art-notice"), "Review-only notice exposed");
    const ids = [...html.matchAll(/<[a-z][^>]*\sid="([^"]+)"/gi)].map(match => match[1]);
    const hrefs = [...html.matchAll(/<a\b[^>]*\shref="#([^"]+)"/gi)].map(match => match[1]);
    for (const id of ["home", "manifesto", ...paths.sectionIds({ hasWork: selected.length > 0, hasCareer })]) {
      assert.equal(ids.filter(value => value === id).length, 1, `Missing or duplicate section: ${locale}#${id}`);
    }
    for (const id of hrefs) assert.equal(ids.filter(value => value === id).length, 1, `Broken anchor: ${locale}#${id}`);
    assert.equal(ids.includes("work"), selected.length > 0);
    assert.equal(ids.includes("experience"), hasCareer);
    for (const project of catalog.projectCatalog) {
      assert.equal(ids.includes(paths.projectId(project.slug)), selected.some(entry => entry.slug === project.slug));
      await visit(`/${locale}/work/${project.slug}`, 404);
    }
    for (const oldPath of ["/about", "/contact", "/experience", "/work", "/prototype", "/prototype/signature-hero", "/prototype/art-direction", "/design-system"]) {
      await visit(`/${locale}${oldPath}`, 404);
    }
  }
  await visit("/zz", 404);
  const robots = await visit("/robots.txt", 200);
  assert(!(await robots.text()).includes("Sitemap:"));
  const sitemap = await visit("/sitemap.xml", 200);
  assert(!(await sitemap.text()).includes("<loc>"));
  const icon = await visit("/icon.svg", 200);
  assert.match(icon.headers.get("content-type") ?? "", /^image\/svg\+xml/);
  // Check registered static files, independent of draft-page visibility.
  const assets = [...catalog.projectCatalog.flatMap(project => project.assets), ...(profileModule.profile.portrait ? [profileModule.profile.portrait] : [])];
  for (const asset of assets) {
    const response = await visit(asset.src, 200);
    assert.match(response.headers.get("content-type") ?? "", /^image\//, `Invalid image response: ${asset.src}`);
  }
  if (profileModule.profile.portrait?.heroMask) {
    const response = await visit(profileModule.profile.portrait.heroMask, 200);
    assert.match(response.headers.get("content-type") ?? "", /^image\/svg\+xml/);
  }
  console.log(`Production smoke OK: ${count} HTTP route assertions.`);
} finally {
  if (server.exitCode === null && !spawnError) {
    server.kill();
    const deadline = Date.now() + 5000;
    while (server.exitCode === null && server.signalCode === null && Date.now() < deadline) await delay(100);
    if (server.exitCode === null && server.signalCode === null) server.kill("SIGKILL");
  }
}
