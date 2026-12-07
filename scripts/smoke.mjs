import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import catalog from "../.quality/content/projects/catalog.js";
import profileModule from "../.quality/content/profile.js";
import projects from "../.quality/content/projects/index.js";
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
    const published = projects.getPublishedProjects(locale);
    for (const path of ["", "/about", "/contact"]) {
      const response = await visit(`/${locale}${path}`, 200);
      const html = await response.text();
      assert(new RegExp(`<html[^>]*lang="${locale}"`).test(html), `Incorrect document language: ${locale}${path}`);
      assert(/<meta[^>]*name="robots"[^>]*noindex/i.test(html), `Missing prelaunch noindex: ${locale}${path}`);
      assert(!html.includes("pda-preview-notice"), "Review-only notice exposed");
    }
    await visit(`/${locale}/work`, published.length ? 200 : 404);
    for (const project of catalog.projectCatalog) {
      await visit(`/${locale}/work/${project.slug}`, published.some(p => p.slug === project.slug) ? 200 : 404);
    }
    await visit(`/${locale}/work/unknown-project`, 404);
    await visit(`/${locale}/prototype/signature-hero`, 404);
    await visit(`/${locale}/design-system`, 404);
  }
  await visit("/zz", 404);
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
