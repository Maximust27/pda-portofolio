import { test, expect } from "@playwright/test";
import catalog from "../../.quality/content/projects/catalog.js";

const expected = catalog.projectCatalog.filter(project => project.placement === "home");
test("review expands real case-study details in place", async ({ page }) => {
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
    await expect(step).toHaveAttribute("id", `project-${project.slug}`);
    const detail = step.locator(".pda-case-disclosure");
    await detail.locator("summary").click();
    await expect(detail).toHaveAttribute("open", "");
    await expect(detail.locator(".pda-deck-link")).toHaveAttribute("href", project.repositoryUrl);
    await expect(detail.locator(".pda-case-image")).toHaveCount(project.assets.length);
    await detail.locator("summary").click();
  }
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("#experience")).toBeVisible();
});

test("desktop first viewport and scroll deck retain the accepted composition", async ({ page }, info) => {
  test.skip(!["desktop", "firefox"].includes(info.project.name) || expected.length < 2, "Desktop scroll enhancement requires at least two projects");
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

test("footer enters normally, then overlaps the closing chapter at half-visible, in both directions", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Desktop overlap geometry");
  await page.goto("/en");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const shell = page.locator(".pda-footer-overlay-shell");
  await expect(shell).toHaveAttribute("data-footer-overlay", "true");
  const dimensions = await shell.evaluate(root => {
    const footer = root.querySelector(".pda-footer-overlay-panel");
    return {
      threshold: window.scrollY + footer.getBoundingClientRect().top + footer.offsetHeight / 2 - window.innerHeight,
      distance: Number.parseFloat(root.style.getPropertyValue("--footer-overlay-distance")),
      height: footer.offsetHeight,
    };
  });
  async function sample(offset) {
    return page.evaluate(async ({ threshold, offset }) => {
      window.scrollTo({ top: threshold + offset, behavior: "instant" });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const stage = document.querySelector("[data-footer-stage]");
      const footer = document.querySelector(".pda-footer-overlay-panel");
      return { scroll: window.scrollY, stage: stage.getBoundingClientRect().top, footer: footer.getBoundingClientRect().top };
    }, { threshold: dimensions.threshold, offset });
  }
  const before = await sample(-24);
  const near = await sample(-4);
  expect(Math.abs((before.stage - near.stage) - (near.scroll - before.scroll))).toBeLessThanOrEqual(3);
  const first = await sample(dimensions.distance * .25);
  const second = await sample(dimensions.distance * .75);
  expect(Math.abs(first.stage - second.stage)).toBeLessThanOrEqual(3);
  expect(second.scroll).toBeGreaterThan(first.scroll + 8);
  expect(Math.abs((first.footer - second.footer) - (second.scroll - first.scroll))).toBeLessThanOrEqual(3);
  const reverse = await sample(dimensions.distance * .25);
  expect(Math.abs(reverse.footer - first.footer)).toBeLessThanOrEqual(3);
  expect(Math.abs(reverse.stage - first.stage)).toBeLessThanOrEqual(3);
  await expect(page.locator(".pda-contact-form")).not.toHaveAttribute("data-lenis-prevent", "");
});

test("wheel continues scrolling over contact form and footer", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Fine-pointer wheel behavior");
  await page.goto("/en");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const title = page.locator(".pda-contact-form h3");
  await title.scrollIntoViewIfNeeded();
  const rect = await title.boundingBox();
  expect(rect).not.toBeNull();
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  const start = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 180);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(start + 30);
  await page.mouse.wheel(0, -180);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(start + 100);
  // No real form submission, and the menu's native nested-scroll exemption remains.
});

test("owner portrait and every reviewed project cover replace the actual placeholders", async ({ page }) => {
  await page.goto("/en");
  const portrait = page.locator(".pda-hero-portrait-image");
  await expect(portrait).toHaveCount(1);
  await expect(page.locator(".pda-signature-portrait-plane")).toHaveAttribute("data-cutout", "true");
  expect(await portrait.evaluate(node => getComputedStyle(node).maskImage || getComputedStyle(node).webkitMaskImage)).toContain("/images/profile/portrait-mask.svg");
  expect((await page.request.get("/images/profile/portrait-mask.svg")).status()).toBe(200);
  await expect.poll(() => portrait.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
  await expect(page.locator(".pda-signature-portrait-monogram")).toHaveCount(0);
  await expect(page.locator(".pda-film-screenshot")).toHaveCount(10);
  for (const entry of expected) {
    const response = await page.request.get(entry.assets[0].src);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^image\//);
  }
  await expect(page.getByText("Typographic specimens · actual project images pending", { exact: true })).toHaveCount(0);
});

test("editorial flow uses actual media, direct controls and intact content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator(".pda-language-trigger")).toBeVisible();
  await expect(page.locator(".pda-header-controls .pda-dropdown-trigger")).toBeVisible();
  await expect(page.locator(".pda-nav-trigger")).toHaveCount(0);
  await expect(page.locator(".pda-header-nav a")).toHaveCount(4);
  await expect(page.locator(".pda-signature-intro")).toBeVisible();
  await expect(page.locator(".pda-art-feature-cover img")).toHaveCount(1);
  await expect(page.locator(".pda-art-about-portrait")).toHaveCount(1);
  await expect(page.locator("[data-deck-step]")).toHaveCount(expected.length);
  await expect(page.locator(".pda-contact-form")).toBeVisible();
  await expect(page.locator(".pda-footer-giant-mark")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  const trigger = page.locator(".pda-language-trigger");
  await trigger.focus();
  await trigger.press("Enter");
  await expect(page.locator(".pda-language-panel .pda-language-link")).toHaveCount(4);
  await expect(page.locator(".pda-language-disclosure")).toHaveAttribute("open", "");
  await trigger.press("Escape");
  await expect(page.locator(".pda-language-disclosure")).not.toHaveAttribute("open", "");
  await expect(trigger).toBeFocused();
});

test("header uses in-document navigation without a reload", async ({ page }) => {
  await page.goto("/en");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.evaluate(() => { window.__pdaNavigationMarker = "same-document"; });
  for (const id of ["work", "about", "experience", "contact", "home"]) {
    const link = id === "home" ? page.locator(".pda-site-header .pda-brand-link") : page.locator(`.pda-header-nav a[href="#${id}"]`);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`/en#${id}$`));
    expect(await page.evaluate(() => window.__pdaNavigationMarker), `${id}: same document`).toBe("same-document");
    await expect.poll(() => page.evaluate(id => {
      const target = document.getElementById(id);
      const header = document.querySelector(".pda-site-header");
      return Math.abs(target.getBoundingClientRect().top - header.getBoundingClientRect().bottom);
    }, id), { timeout: 10000, message: `${id}: target within 12 CSS pixels of sticky header` }).toBeLessThanOrEqual(12);
    expect(await page.evaluate(() => window.__pdaNavigationMarker)).toBe("same-document");
  }
});

test("entry splash is decorative, bounded and not repeated after reload", async ({ page }) => {
  await page.goto("/en");
  expect(await page.evaluate(() => sessionStorage.getItem("pda-entry-seen"))).toBe("1");
  await expect(page.locator(".pda-entry-splash")).toBeHidden({ timeout: 4000 });
  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-pda-entry", "play");
  await expect(page.locator(".pda-entry-splash")).toBeHidden();
});
test("reduced motion bypasses the decorative entry", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en#about");
  await expect(page.locator(".pda-entry-splash")).toBeHidden();
  await expect(page.locator("html")).not.toHaveAttribute("data-pda-entry", "play");
});
test("the current chapter is reflected in anchor navigation", async ({ page }) => {
  await page.goto("/en");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  for (const id of ["work", "about", "experience", "contact"]) {
    const link = page.locator(`.pda-header-nav a[href="#${id}"]`);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`/en#${id}$`));
    await expect(link, `${id}: active chapter`).toHaveAttribute("aria-current", "location", { timeout: 10000 });
    await expect(page.locator('.pda-header-nav a[aria-current="location"]')).toHaveCount(1);
  }
  // Chapter state follows actual scroll, not merely the last clicked hash.
  await page.evaluate(() => {
    const target = document.getElementById("work");
    const header = document.querySelector(".pda-site-header");
    window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - header.getBoundingClientRect().bottom, behavior: "instant" });
  });
  await expect(page.locator('.pda-header-nav a[href="#work"]')).toHaveAttribute("aria-current", "location");
  await expect(page.locator('.pda-header-nav a[aria-current="location"]')).toHaveCount(1);
  await expect(page).toHaveURL(/\/en#contact$/);
});

test("entry pacing leaves time to read the mark and remains dismissible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en");
  const timing = await page.evaluate(() => {
    // Replay the CSS animation to measure it independently of navigation time.
    document.documentElement.setAttribute("data-pda-entry", "play");
    const splash = document.querySelector(".pda-entry-splash");
    const duration = getComputedStyle(splash).animationDuration;
    const effect = splash.getAnimations().find(animation => animation.animationName === "pda-entry-out")?.effect;
    return { duration, hold: effect?.getKeyframes()[1]?.computedOffset };
  });
  expect(timing.duration).toBe("1.9s");
  expect(timing.hold).toBeCloseTo(.6);
  await page.keyboard.press("Escape");
  await expect(page.locator(".pda-entry-splash")).toBeHidden();
});
