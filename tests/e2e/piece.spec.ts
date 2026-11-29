import { expect, test } from "@playwright/test";

test("piece page: name, price, details and actions", async ({ page }) => {
  await page.goto("/products/temple-lakshmi-haar");
  await expect(page.getByRole("heading", { level: 1, name: "Temple Lakshmi Haar" })).toBeVisible();
  await expect(page.getByTestId("price-total")).toContainText("₹");
  await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Kanak");
  await expect(page.getByText("Net gold weight")).toBeVisible();
  await expect(page.getByRole("link", { name: "Book to see it" })).toHaveAttribute("href", "/contact?piece=temple-lakshmi-haar#book");
  const wa = page.getByRole("link", { name: /Ask on WhatsApp/ });
  await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/919876543210\?text=.*Temple%20Lakshmi%20Haar/);
  await expect(wa).toHaveAttribute("target", "_blank");
  await expect(page.locator("main [data-flip-card], main section[aria-labelledby='related-title'] a")).not.toHaveCount(0);
  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(ld!)[0]["@type"]).toBe("Product");
});

test("piece page: lab-grown switch changes the total on Vajra pieces", async ({ page }) => {
  await page.goto("/products/vajra-solitaire-ring");
  const total = page.getByTestId("price-total").locator(".sr-only");
  const natural = await total.textContent();
  await page.getByRole("button", { name: "Lab-grown" }).click();
  await expect(total).not.toHaveText(natural!);
});

test("piece page: unknown piece is a real 404", async ({ page }) => {
  const res = await page.goto("/products/not-a-real-piece");
  expect(res?.status()).toBe(404);
});

test("catalogue card opens its piece page", async ({ page }) => {
  await page.goto("/products");
  const card = page.locator("[data-flip-card] a").first();
  const href = await card.getAttribute("href");
  await card.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
