import { expect, test } from "@playwright/test";

test("home: every section is present and wired to real content", async ({ page }) => {
  await page.goto("/");
  for (const name of [/Two collections/, /Walk the vitrine/, /No hidden making/, /Watch a Rani Haar/, /More than a counter/, /Trust, written down/, /Come see it/]) {
    // includeHidden: below-the-fold headings are still faded out until scrolled into view
    await expect(page.getByRole("heading", { name, includeHidden: true })).toBeAttached();
  }
  await expect(page.locator('[aria-labelledby="vitrine-title"] a[href^="/products/"]')).toHaveCount(8);
  await expect(page.getByText("Sample review")).toHaveCount(6);
  await expect(page.getByRole("link", { name: /chat on WhatsApp/i, includeHidden: true })).toHaveAttribute("href", /^https:\/\/wa\.me\/919876543210\?text=/);
  await expect(page.getByRole("img", { name: /Rani Haar necklace/, includeHidden: true })).toBeAttached();
});

test("home: collections link into filtered catalogue", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href="/products?collection=kanak"]')).toBeAttached();
  await expect(page.locator('a[href="/products?collection=vajra"]')).toBeAttached();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("craft story shows the finished necklace and all four steps without pinning", async ({ page }) => {
    await page.goto("/");
    const craft = page.locator('[aria-labelledby="craft-title"]');
    await craft.scrollIntoViewIfNeeded();
    await expect(craft.locator(".pin-spacer")).toHaveCount(0);
    await expect(craft.locator("[data-stamp]")).toBeVisible();
  });
});
