import { expect, test } from "@playwright/test";

test("home loads and navigates into the story", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /read the story/i })).toBeVisible();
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
  await expect(page.getByRole("heading", { name: /Start with the legal tension/i })).toBeVisible();
  await expect(page.getByText("Was SB8 a lawful fix or a racial gerrymander?")).toBeVisible();

  await page.getByRole("link", { name: /decision brief/i }).click();
  await expect(page).toHaveURL(/#decision$/);
  await expect(page.getByRole("heading", { name: /Section 2 did not require SB8/i })).toBeVisible();

  await page.getByRole("link", { name: /the story/i }).click();
  await expect(page).toHaveURL(/#article$/);
  await expect(page.getByRole("heading", { name: /replacement map became/i })).toBeVisible();

  await page.getByRole("link", { name: /timeline/i }).click();
  await expect(page).toHaveURL(/#timeline$/);
  await expect(page.getByRole("heading", { name: "How the dispute moved." })).toBeVisible();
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
  await expect(page.getByRole("heading", { name: /Start with the legal tension/i })).toBeVisible();

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );

  expect(horizontalOverflow).toBe(false);
});
