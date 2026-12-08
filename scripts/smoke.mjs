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
import site from "../.quality/lib/site.js";

const origin = site.canonicalOrigin(process.env.PDA_SITE_URL);
const indexable = site.canIndex({ approved: site.launchApproved, origin, environment: "production", deployment: process.env.VERCEL_ENV });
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
    if (indexable) assert.equal(response.headers.get("x-robots-tag"), null);
    else assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
    const html = await response.text();
    assert.match(html, /<meta[^>]*property="og:title"/i);
    assert.match(html, /application\/ld\+json/);
    assert(new RegExp(`<html[^>]*lang="${locale}"`).test(html), `Incorrect document language: ${locale}`);
    const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]);
    const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]);
    const attribute = (tag, name) => tag?.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, "i"))?.[1];
    const meta = (name, key = "name") => attribute(metaTags.find(tag => attribute(tag, key) === name), "content");
    const link = (rel, lang) => attribute(linkTags.find(tag => attribute(tag, "rel") === rel && (!lang || attribute(tag, "hreflang") === lang)), "href");
    assert.match(meta("robots") ?? "", indexable ? /^index,\s*follow$/ : /noindex/);
    const schema = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map(match => JSON.parse(match[1])).find(value => value["@type"] === "ProfilePage");
    assert.equal(schema?.inLanguage, locale);
    assert.equal(schema?.mainEntity?.["@type"], "Person");
    assert.equal(schema?.mainEntity?.name, profileModule.profile.name);
    assert(meta("description"), "Missing localized description");
    if (origin) {
      assert.equal(link("canonical"), origin + "/" + locale);
      for (const [language, url] of Object.entries(site.languageAlternates(origin))) assert.equal(link("alternate", language), url);
      assert.equal(meta("og:url", "property"), origin + "/" + locale);
      assert.equal(meta("og:image", "property"), origin + profileModule.profile.portrait.src);
      assert.equal(meta("twitter:card"), "summary");
      assert.equal(schema.url, origin + "/" + locale);
      assert.equal(schema.mainEntity["@id"], origin + "/en#signature-name");
    }
    assert.equal(meta("google-site-verification"), indexable ? site.verificationToken(process.env.GOOGLE_SITE_VERIFICATION) : undefined);
    assert.equal(meta("msvalidate.01"), indexable ? site.verificationToken(process.env.BING_SITE_VERIFICATION) : undefined);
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
  const robotsText = await robots.text();
  // Robots field names and user-agent tokens are case-insensitive.
  // Keep the actual allow/disallow paths exact and in the expected groups.
  assert.match(robotsText, /^User-agent:[ \t]*\*[ \t]*\r?\nAllow:[ \t]*\/[ \t]*\r?$/im);
  assert.match(robotsText, /^User-agent:[ \t]*GPTBot[ \t]*\r?\nDisallow:[ \t]*\/[ \t]*\r?$/im);
  const sitemap = await visit("/sitemap.xml", 200);
  const sitemapText = await sitemap.text();
  if (indexable) {
    assert(robotsText.includes(`Sitemap: ${origin}/sitemap.xml`));
    const urls = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    assert.deepEqual(urls, localeCodes.map(locale => origin + "/" + locale));
    for (const [lang, url] of Object.entries(site.languageAlternates(origin))) {
      const links = [...sitemapText.matchAll(/<xhtml:link\b[^>]*>/g)].map(match => match[0]);
      assert.equal(links.filter(tag => tag.includes(`hreflang="${lang}"`) && tag.includes(`href="${url}"`)).length, localeCodes.length);
    }
  } else {
    assert(!robotsText.includes("Sitemap:"));
    assert(!sitemapText.includes("<loc>"));
  }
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
