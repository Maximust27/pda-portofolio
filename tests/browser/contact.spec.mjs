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
  await page.route("https://formspree.io/**", async route => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      await route.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type" } });
      return;
    }
    requests.push({ url: request.url(), method: request.method(), body: request.postDataBuffer(), headers: request.headers() });
    await reply(route);
  });
  return requests;
}

test("contact accepts a confirmed response, prevents duplicate submits and resets", async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const requests = await mockProvider(page, async route => {
    await gate;
    await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ ok: true }) });
  });
  const form = await fill(page);
  const submit = form.locator(".pda-contact-submit");
  await submit.click();
  await expect(submit).toBeDisabled();
  await expect.poll(() => requests.length).toBe(1);
  expect(requests[0].method).toBe("POST");
  expect(requests[0].url).toBe(await form.getAttribute("action"));
  expect(new URL(requests[0].url).pathname).toMatch(/^\/f\/[a-zA-Z0-9_-]+$/);
  expect(requests[0].headers.accept).toBe("application/json");
  const payload = await new Response(requests[0].body, { headers: { "content-type": requests[0].headers["content-type"] } }).formData();
  expect(Object.fromEntries(payload)).toEqual({ name: "QA Visitor", email: "qa@example.invalid", message: "Local regression test only.", _subject: "New message from PDA. Portfolio", _gotcha: "" });
  expect(payload.has("_captcha")).toBe(false);
  expect(requests[0].headers.cookie).toBeUndefined();
  release();
  await expect(form.locator(".pda-contact-accepted")).toBeVisible();
  await expect(form.locator('[name="message"]')).toHaveValue("");
  await expect(submit).toBeEnabled();
});

test("contact retains input and offers explicit verification on provider failure", async ({ page }) => {
  const requests = await mockProvider(page, route => route.fulfill({ status: 503, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"error":"Unavailable"}' }));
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
  await form.locator('[name="_gotcha"]').evaluate(node => { node.value = "bot"; });
  await form.locator(".pda-contact-submit").click();
  await expect(form.locator(".pda-contact-feedback")).not.toBeEmpty();
  expect(requests.length).toBe(0);
});

for (const failure of [
  { title: "quota exceeded", status: 429, contentType: "application/json", body: '{"error":"Limit exceeded"}' },
  { title: "unexpected HTML", status: 200, contentType: "text/html", body: "<html>Not confirmed</html>" },
  { title: "provider error payload", status: 200, contentType: "application/json", body: '{"errors":[{"message":"Rejected"}]}' },
]) {
  test(`contact preserves input after ${failure.title}`, async ({ page }) => {
    const requests = await mockProvider(page, route => route.fulfill({
      status: failure.status, contentType: failure.contentType, body: failure.body,
      headers: { "access-control-allow-origin": "*" },
    }));
    const form = await fill(page);
    await form.locator(".pda-contact-submit").click();
    await expect(form.locator('[data-native-submit="true"]')).toBeVisible();
    await expect(form.locator('[name="message"]')).toHaveValue("Local regression test only.");
    await expect(form.locator(".pda-contact-accepted")).toHaveCount(0);
    expect(requests).toHaveLength(1);
  });
}

test("contact native fallback posts only after an explicit visitor action", async ({ page }) => {
  const requests = await mockProvider(page, route => route.fulfill(
    route.request().isNavigationRequest()
      ? { status: 200, contentType: "text/html", body: "<html><body>Mock provider page</body></html>" }
      : { status: 503, contentType: "application/json", body: '{"error":"Unavailable"}', headers: { "access-control-allow-origin": "*" } }
  ));
  const form = await fill(page);
  const endpoint = await form.getAttribute("action");
  await form.locator(".pda-contact-submit").click();
  const fallback = form.locator('[data-native-submit="true"]');
  await expect(fallback).toBeVisible();
  expect(requests).toHaveLength(1);
  await fallback.click();
  await expect(page).toHaveURL(endpoint);
  await expect(page.getByText("Mock provider page")).toBeVisible();
  expect(requests).toHaveLength(2);
  expect(requests[1].method).toBe("POST");
});
