import { expect, test } from "@playwright/test";

test("desktop: gold cursor appears and the CTA is magnetic", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop only");
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/has-cursor/);
  const btn = page.getByRole("link", { name: "Book a showroom visit" }).first();
  // let the hero's entrance animation settle so the button is where it will stay
  await expect(btn).toHaveCSS("opacity", "1");
  await page.waitForTimeout(1200);
  const b = (await btn.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 4 });
  await page.mouse.move(b.x + b.width - 4, b.y + b.height / 2, { steps: 6 });
  await expect.poll(() => btn.evaluate((e) => (e as HTMLElement).style.translate)).not.toBe("");
});

test("phone: no custom cursor, system behaviour untouched", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/has-cursor/);
  await expect(page.locator(".cursor-dot")).toHaveCount(0);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("no custom cursor", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".cursor-dot")).toHaveCount(0);
  });
});
