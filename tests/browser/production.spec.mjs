import { test, expect } from "@playwright/test";
import site from "../../.quality/lib/site.js";

const origin = site.canonicalOrigin(process.env.PDA_SITE_URL);
const indexable = site.canIndex({ approved: site.launchApproved, origin, environment: "production", deployment: process.env.VERCEL_ENV });

test("one public document per locale, valid anchors and no overflow", async ({ page }) => {
  for (const locale of ["en", "id", "de", "ja"]) {
    const response = await page.goto(`/${locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("#main-content")).toBeVisible();
    // Regression: development used to show the approved work while the
    // deployed production document silently omitted it.
    await expect(page.locator("#work")).toBeVisible();
    await expect(page.locator("#experience")).toBeVisible();
    await expect(page.locator(".pda-header-nav a")).toHaveCount(4);
    await expect(page.locator(".pda-art-feature-cover img")).toHaveCount(1);
    await expect(page.locator(".pda-film-screenshot")).toHaveCount(10);
    const expected = ["flowmerce", "sipandu", "m-natsir", "edutalent", "marketplace-kampus"];
    await expect(page.locator("[data-deck-step]")).toHaveCount(expected.length);
    for (const [index, slug] of expected.entries()) {
      await expect(page.locator("[data-deck-step]").nth(index)).toHaveAttribute("id", `project-${slug}`);
    }
    await expect(page.locator("#project-pda-portfolio")).toHaveCount(0);
    await expect(page.locator(".pda-art-notice")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", indexable ? /^index,\s*follow$/ : /noindex/);
    const headers = response.headers();
    if (indexable) expect(headers["x-robots-tag"]).toBeUndefined();
    else expect(headers["x-robots-tag"]).toContain("noindex");
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const broken = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute("href").slice(1)).filter(id => !document.getElementById(id)));
    expect(broken).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  }
});

test("theme survives refresh and language switch changes only locale", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator(".pda-entry-splash")).toBeHidden();
  await expect(page.locator(".pda-nav-trigger")).toHaveCount(0);
  await expect(page.locator(".pda-language-trigger")).toBeVisible();
  await page.locator(".pda-header-controls .pda-dropdown-trigger").click();
  await page.getByRole("menuitemradio", { name: "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator(".pda-language-trigger").click();
  await page.locator('.pda-language-panel .pda-language-link[hreflang="id"]').click();
  await expect(page).toHaveURL(/\/id$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("retired and unknown routes are not pages", async ({ request }) => {
  for (const path of ["/zz", "/en/about", "/en/contact", "/en/experience", "/en/work", "/en/work/flowmerce", "/en/design-system", "/en/prototype/signature-hero"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
});

test("production CSP allows the actual client application to hydrate", async ({ page }) => {
  await page.addInitScript(() => {
    window.__pdaCspViolations = [];
    document.addEventListener("securitypolicyviolation", event => window.__pdaCspViolations.push(event.violatedDirective));
  });
  await page.goto("/en");
  await page.locator(".pda-header-controls .pda-dropdown-trigger").click();
  await page.getByRole("menuitemradio", { name: "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => window.__pdaCspViolations)).toEqual([]);
});

test("production desktop deck enhances and reverses with scroll", async ({ page }, info) => {
  test.skip(!["desktop", "firefox"].includes(info.project.name), "Fine-pointer desktop enhancement");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(page.locator(".pda-entry-splash")).toBeHidden({ timeout: 4000 });
  await expect(page.locator(".pda-scroll-deck")).toHaveAttribute("data-stack-enhanced", "true");
  for (const index of [0, 2, 0]) {
    const step = page.locator("[data-deck-step]").nth(index);
    await step.evaluate(node => {
      const stage = document.querySelector(".pda-deck-stage");
      const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
      const line = Math.min(window.innerHeight - 48, top + stage.getBoundingClientRect().height / 2);
      const rect = node.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top + rect.height / 2 - line, behavior: "instant" });
    });
    await expect(step).toHaveAttribute("data-active", "true");
  }
});

test("production splash runs once and reduced motion preserves full content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  expect(await page.evaluate(() => sessionStorage.getItem("pda-entry-seen"))).toBe("1");
  await expect(page.locator(".pda-entry-splash")).toBeHidden({ timeout: 4000 });
  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-pda-entry", "play");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en#work");
  await expect(page.locator(".pda-entry-splash")).toBeHidden();
  await expect(page.locator(".pda-scroll-deck")).not.toHaveAttribute("data-stack-enhanced", "true");
  await expect(page.locator("[data-deck-step]")).toHaveCount(5);
  await expect(page.locator("#experience")).toBeVisible();
});

test("production metadata, international alternates and profile schema agree", async ({ page }) => {
  for (const locale of ["en", "id", "de", "ja"]) {
    await page.goto(`/${locale}`);
    await expect(page).toHaveTitle(/Pradipa D Ahnaf/);
    await expect(page.locator('meta[name="description"]')).not.toHaveAttribute("content", "");
    const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.map(node => JSON.parse(node.textContent)).find(value => value["@type"] === "ProfilePage"));
    expect(schema.mainEntity["@type"]).toBe("Person");
    expect(schema.mainEntity.name).toBe("Pradipa D Ahnaf");
    expect(schema.inLanguage).toBe(locale);
    if (origin) {
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/" + locale);
      for (const [language, url] of Object.entries(site.languageAlternates(origin))) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${language}"]`)).toHaveAttribute("href", url);
      }
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + "/" + locale);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", origin + "/images/profile/portrait.webp");
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
      expect(schema.url).toBe(origin + "/" + locale);
      expect(schema.mainEntity["@id"]).toBe(origin + "/en#signature-name");
    }
  }
});
