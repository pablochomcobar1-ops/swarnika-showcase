import { expect, test } from "@playwright/test";

const count = (page: import("@playwright/test").Page) => page.getByTestId("result-count");

test("catalogue: shows all 24 and filters through the URL", async ({ page }) => {
  await page.goto("/products");
  await expect(count(page)).toHaveText(/24 pieces/i);
  await page.getByRole("button", { name: "Kanak" }).click();
  await expect(page).toHaveURL(/\/products\?collection=kanak$/);
  await expect(count(page)).toHaveText(/12 pieces/i);
  await page.getByLabel("Metal").selectOption("22K");
  await page.getByLabel("Category").selectOption("earrings");
  await expect(count(page)).toHaveText(/2 pieces/i);
  await expect(page.locator("[data-flip-card]")).toHaveCount(2);
});

test("catalogue: a shared filtered link opens filtered", async ({ page }) => {
  await page.goto("/products?collection=vajra&category=rings");
  await expect(count(page)).toHaveText(/3 pieces/i);
  await expect(page.getByRole("button", { name: "Vajra" })).toHaveAttribute("aria-pressed", "true");
});

test("catalogue: junk in the URL is ignored", async ({ page }) => {
  await page.goto("/products?category=xyz&collection=gold&foo=bar");
  await expect(count(page)).toHaveText(/24 pieces/i);
});

test("catalogue: impossible combination shows the empty state and Clear filters works", async ({ page }) => {
  await page.goto("/products?collection=vajra&metal=22K");
  await expect(page.getByText("No pieces match these filters.")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).last().click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(count(page)).toHaveText(/24 pieces/i);
});

test("catalogue: cards link to piece pages with prices", async ({ page }) => {
  await page.goto("/products");
  const first = page.locator("[data-flip-card] a").first();
  await expect(first).toHaveAttribute("href", /^\/products\/[a-z0-9-]+$/);
  await expect(first).toContainText("₹");
});
