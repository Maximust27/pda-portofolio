import { test, expect } from "@playwright/test";
import catalog from "../../.quality/content/projects/catalog.js";

const expected = catalog.projectCatalog.filter(project => project.placement === "home");
test("review renders every selected story and real case-study link", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator(".pda-scroll-deck")).toBeVisible();
  await expect(page.locator("[data-deck-step]")).toHaveCount(expected.length);
  await expect(page.locator(".pda-scroll-deck")).not.toHaveAttribute("data-stack-enhanced", "true");
  await expect(page.locator(".pda-footer-overlay-shell")).not.toHaveAttribute("data-footer-overlay", "true");
  for (const [index, project] of expected.entries()) {
    const step = page.locator("[data-deck-step]").nth(index);
    await expect(step.locator("h3")).toHaveText(project.title);
    await expect(step.locator(".pda-deck-detail")).toHaveCount(3);
    await expect(step.locator(".pda-deck-link")).toHaveAttribute("href", `/en/work/${project.slug}`);
  }
  const response = await page.goto(`/en/work/${expected[0].slug}`);
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText(expected[0].title);
});

test("desktop first viewport and scroll deck retain the accepted composition", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop" || expected.length < 2, "Desktop scroll enhancement requires at least two projects");
  await page.goto("/en");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect.poll(() => page.locator("#manifesto").evaluate(node => Math.abs(node.getBoundingClientRect().top - window.innerHeight))).toBeLessThanOrEqual(3);
  await expect(page.locator(".pda-scroll-deck")).toHaveAttribute("data-stack-enhanced", "true");
  for (const index of [0, Math.min(2, expected.length - 1), 0]) {
    await page.locator("[data-deck-step]").nth(index).evaluate(node => {
      const stage = document.querySelector(".pda-deck-stage");
      const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
      const line = Math.min(window.innerHeight - 48, top + stage.getBoundingClientRect().height / 2);
      const rect = node.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top + rect.height / 2 - line, behavior: "instant" });
    });
    await expect(page.locator("[data-deck-step]").nth(index)).toHaveAttribute("data-active", "true");
  }
});
