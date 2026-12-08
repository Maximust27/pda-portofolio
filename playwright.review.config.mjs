import { defineConfig } from "@playwright/test";
import production from "./playwright.config.mjs";

export default defineConfig({
  ...production,
  testMatch: ["review.spec.mjs", "accessibility.spec.mjs"],
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report/review" }]],
  outputDir: "test-results/review",
  use: { ...production.use, baseURL: "http://127.0.0.1:4312" },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 4312",
    url: "http://127.0.0.1:4312/en",
    reuseExistingServer: false,
    timeout: 180000,
  },
});
