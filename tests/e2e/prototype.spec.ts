import { expect, test } from "@playwright/test";

test("home loads and navigates into the story", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /read the story/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Context first/i })).toBeVisible();
  await expect(page.getByText("Decided April 29, 2026")).toBeVisible();

  await page.getByRole("link", { name: "Read the companion" }).click();
  await expect(page).toHaveURL(/\/story\/louisiana-v-callais$/);
  await expect(
    page.getByRole("heading", { name: "Louisiana v. Callais", exact: true })
  ).toBeVisible();
});

test("story header, context, article, and anchors are usable", async ({ page }) => {
  await page.goto("/story/louisiana-v-callais");

  await expect(page.getByText("Article companion")).toBeVisible();
  await expect(page.getByText("Reviewed May 18, 2026")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Start with the context/i })).toBeVisible();
  await expect(page.getByText("Was SB8 a lawful fix or a racial gerrymander?")).toBeVisible();

  await page.getByRole("link", { name: /decision brief/i }).click();
  await expect(page).toHaveURL(/#decision$/);
  await expect(page.getByRole("heading", { name: /Section 2 did not require SB8/i })).toBeVisible();

  await page.getByRole("link", { name: /the story/i }).click();
  await expect(page).toHaveURL(/#article$/);
  await expect(page.getByRole("heading", { name: /replacement map became/i })).toBeVisible();

  await page.getByRole("link", { name: /timeline/i }).click();
  await expect(page).toHaveURL(/#timeline$/);
  await expect(page.getByRole("heading", { name: "How the story moved." })).toBeVisible();
});

test("companion notes expand without breaking the reading flow", async ({ page }) => {
  await page.goto("/story/louisiana-v-callais");

  await page.getByText("Strict scrutiny").click();
  await expect(
    page.getByText(/demanding constitutional test/i)
  ).toBeVisible();

  await expect(page.getByText("Why the case can feel counterintuitive")).toBeVisible();
  await expect(page.getByText("U.S. Supreme Court")).toBeVisible();
});

test("source ledger and feedback CTA are wired for user testing", async ({ page }) => {
  await page.goto("/story/louisiana-v-callais");

  await expect(page.getByText("Source ledger").first()).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Where this summary is grounded." })
  ).toBeVisible();

  await expect(page.getByRole("link", { name: "Open source" }).first()).toHaveAttribute(
    "href",
    /supremecourt\.gov\/opinions/
  );

  await expect(page.getByRole("link", { name: "Share feedback" })).toHaveAttribute(
    "href",
    "https://example.com/clear-feedback"
  );
});

test("mobile layout stays within the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/story/louisiana-v-callais");

  await expect(page.getByRole("heading", { name: "Louisiana v. Callais", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Start with the context/i })).toBeVisible();

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );

  expect(horizontalOverflow).toBe(false);
});

test("ingestion cron endpoint requires a secret", async ({ request }) => {
  const unauthorized = await request.get("/api/ingest/run");
  expect(unauthorized.status()).toBe(401);

  const authorized = await request.get("/api/ingest/run", {
    headers: {
      authorization: "Bearer test-cron-secret"
    }
  });
  expect(authorized.ok()).toBe(true);
});

test("review queue is protected and shows onboarding when authorized", async ({ page }) => {
  await page.goto("/review");
  await expect(page.getByRole("heading", { name: /Review access is protected/i })).toBeVisible();

  await page.goto("/review?token=test-review-token");
  await expect(page.getByRole("heading", { name: /Ingestion review queue/i })).toBeVisible();
  await expect(page.getByText("Editor onboarding")).toBeVisible();
  await expect(page.getByRole("link", { name: "Review draft" })).toBeVisible();
});

test("review detail exposes draft controls and source ledger", async ({ page }) => {
  await page.goto("/review/seed-callais?token=test-review-token");

  await expect(
    page.getByRole("heading", { name: "Louisiana v. Callais", exact: true }).first()
  ).toBeVisible();
  await expect(page.getByText("Evidence map")).toBeVisible();
  await expect(page.getByRole("button", { name: "Approve draft" })).toBeVisible();
  await expect(page.getByText("Source ledger")).toBeVisible();
});
