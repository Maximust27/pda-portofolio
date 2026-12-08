import { test, expect } from "@playwright/test";

test("one public document per locale, valid anchors and no overflow", async ({ page }) => {
  for (const locale of ["en", "id", "de", "ja"]) {
    const response = await page.goto(`/${locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("#main-content")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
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
