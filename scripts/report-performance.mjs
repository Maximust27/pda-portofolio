import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

// Lab baseline only. The normal production build still excludes unapproved
// work/career entries. Do not use this as a full-content or field CWV claim.
const lines = ["# Prelaunch production Lighthouse baseline", "", "Local CI measurements; noindex is intentional. Full-content and field performance must be checked after release approval.", "", "| Mode | Performance | Accessibility | Best practices | SEO | LCP (ms) | CLS | TBT (ms) | Transfer (KiB) | JS transfer (KiB) |", "|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|"];
for (const mode of ["mobile", "desktop"]) {
  const report = JSON.parse(readFileSync(`qa-reports/lighthouse-${mode}.json`, "utf8"));
  assert(!report.runtimeError, JSON.stringify(report.runtimeError));
  const score = id => Math.round(report.categories[id].score * 100);
  const metric = id => report.audits[id].numericValue;
  const resources = report.audits["resource-summary"]?.details?.items ?? [];
  const transfer = type => Math.round((resources.find(r => r.resourceType === type)?.transferSize ?? 0) / 1024);
  lines.push(`| ${mode} | ${score("performance")} | ${score("accessibility")} | ${score("best-practices")} | ${score("seo")} | ${Math.round(metric("largest-contentful-paint"))} | ${metric("cumulative-layout-shift").toFixed(3)} | ${Math.round(metric("total-blocking-time"))} | ${transfer("total")} | ${transfer("script")} |`);
}
const result = lines.join("\n") + "\n";
console.log(result);
writeFileSync("qa-reports/summary.md", result);
