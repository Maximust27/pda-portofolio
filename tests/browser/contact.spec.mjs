import { test, expect } from "@playwright/test";

async function fill(page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en#contact");
  const form = page.locator(".pda-contact-form");
  await form.locator('[name="name"]').fill("QA Visitor");
  await form.locator('[name="email"]').fill("qa@example.invalid");
  await form.locator('[name="message"]').fill("Local regression test only.");
  return form;
}

// All provider traffic is intercepted. These tests must never deliver mail.
async function mockProvider(page, reply) {
  const requests = [];
  await page.route("https://formsubmit.co/**", async route => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type" } });
      return;
    }
    requests.push({ url: request.url(), method: request.method(), body: request.postData(), headers: request.headers() });
    await reply(route);
  });
  return requests;
}

test("contact accepts a confirmed response, prevents duplicate submits and resets", async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const requests = await mockProvider(page, async route => {
    await gate;
    await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ success: true }) });
  });
  const form = await fill(page);
  const submit = form.locator(".pda-contact-submit");
  await submit.click();
  await expect(submit).toBeDisabled();
  await expect.poll(() => requests.length).toBe(1);
  expect(requests[0].method).toBe("POST");
  expect(new URL(requests[0].url).pathname).toMatch(/^\/ajax\//);
  const payload = JSON.parse(requests[0].body);
  expect(payload.email).toBe("qa@example.invalid");
  expect(payload).not.toHaveProperty("_captcha");
  expect(requests[0].headers.cookie).toBeUndefined();
  release();
  await expect(form.locator(".pda-contact-accepted")).toBeVisible();
  await expect(form.locator('[name="message"]')).toHaveValue("");
  await expect(submit).toBeEnabled();
});

test("contact retains input and offers explicit verification on provider failure", async ({ page }) => {
  const requests = await mockProvider(page, route => route.fulfill({ status: 503, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"success":false}' }));
  const form = await fill(page);
  await form.locator(".pda-contact-submit").click();
  await expect(form.locator('[data-native-submit="true"]')).toBeVisible();
  await expect(form.locator('[name="message"]')).toHaveValue("Local regression test only.");
  await expect(form.locator(".pda-contact-accepted")).toHaveCount(0);
  expect(requests.length).toBe(1);
});

test("invalid and honeypot input never reaches the provider", async ({ page }) => {
  const requests = await mockProvider(page, route => route.abort());
  const form = await fill(page);
  await form.locator('[name="email"]').fill("invalid");
  await form.locator(".pda-contact-submit").click();
  expect(await form.locator('[name="email"]').evaluate(node => node.validity.valid)).toBe(false);
  await form.locator('[name="email"]').fill("qa@example.invalid");
  await form.locator('[name="_honey"]').evaluate(node => { node.value = "bot"; });
  await form.locator(".pda-contact-submit").click();
  await expect(form.locator(".pda-contact-feedback")).not.toBeEmpty();
  expect(requests.length).toBe(0);
});
