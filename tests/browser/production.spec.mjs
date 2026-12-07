import { test, expect } from "@playwright/test";

test("all public identity routes have localized documents, one heading and no horizontal overflow", async ({ page }) => {
  for (const locale of ["en", "id", "de", "ja"]) {
    for (const path of ["", "/about", "/contact"]) {
      const response = await page.goto(`/${locale}${path}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("#main-content")).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    }
  }
});

test("theme survives refresh and language switch preserves the page", async ({ page }) => {
  await page.goto("/en/about");
  await expect(page.locator(".pda-nav-trigger")).toHaveCount(0);
  await expect(page.locator(".pda-language-trigger")).toBeVisible();
  await expect(page.locator(".pda-header-nav a").first()).toBeVisible();
  await page.locator(".pda-header-controls .pda-dropdown-trigger").click();
  await page.getByRole("menuitemradio", { name: "Dark", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator(".pda-language-trigger").click();
  await page.locator('.pda-language-panel .pda-language-link[hreflang="id"]').click();
  await expect(page).toHaveURL(/\/id\/about$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("unknown and internal routes remain unavailable in production", async ({ request }) => {
  for (const path of ["/zz", "/en/work/unknown-project", "/en/design-system", "/en/prototype/signature-hero"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
});
