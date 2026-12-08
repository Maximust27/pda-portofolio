import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const theme of ["light", "dark"]) {
  test(`WCAG A/AA automated scan — ${theme} theme, four locales`, async ({ page }, info) => {
    test.setTimeout(120000);
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    for (const locale of ["en", "id", "de", "ja"]) {
      await page.goto(`/${locale}`);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      await info.attach(`axe-${locale}-${theme}`, { body: JSON.stringify(results, null, 2), contentType: "application/json" });
      // Soft assertions ensure all four locales are actually audited even if
      // one locale fails. The test still fails if any assertion fails.
      await expect.soft(page.locator(".pda-language-trigger")).toHaveAccessibleName(new RegExp(`^${locale.toUpperCase()}\\b`));
      expect.soft(results.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })), `${locale}/${theme}`).toEqual([]);
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${locale}/${theme}: horizontal overflow`).toBe(true);
    }
  });
}

test("keyboard skip link, language disclosure and theme menu are usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await page.keyboard.press("Tab");
  const skip = page.locator(".pda-skip-link");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  const language = page.locator(".pda-language-trigger");
  await language.focus();
  await language.press("Enter");
  await expect(page.locator(".pda-language-disclosure")).toHaveAttribute("open", "");
  await language.press("Escape");
  await expect(language).toBeFocused();
  const theme = page.locator(".pda-header-controls .pda-dropdown-trigger");
  await theme.focus();
  await theme.press("ArrowDown");
  await expect(page.locator('[role="menu"]')).toBeVisible();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(theme).toBeFocused();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
