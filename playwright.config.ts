import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 3000);
const baseURL = `http://127.0.0.1:${port}`;
const feedbackUrl = "https://example.com/clear-feedback";
const serverCommand = process.env.CI
  ? `npm run start -- --hostname 127.0.0.1 --port ${port}`
  : `npx next dev --hostname 127.0.0.1 --port ${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry"
  },
  webServer: {
    command: serverCommand,
    env: {
      CLEAR_INGESTION_DRY_RUN: "true",
      CRON_SECRET: "test-cron-secret",
      NEXT_PUBLIC_FEEDBACK_URL: feedbackUrl,
      NEXT_PUBLIC_SITE_URL: baseURL,
      REVIEW_ACCESS_TOKEN: "test-review-token"
    },
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    url: baseURL
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    },
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 5"] }
    }
  ]
});
