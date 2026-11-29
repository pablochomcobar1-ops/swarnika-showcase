import { expect, test } from "@playwright/test";

// fresh browser = first visit
test.use({ storageState: { cookies: [], origins: [] } });

test("first visit: intro plays, then lifts and is remembered", async ({ page }) => {
  await page.goto("/");
  const intro = page.locator(".intro");
  await expect(intro).toBeVisible();
  await expect(intro).toHaveAttribute("data-phase", "play");
  // code caps it at 2.6 s + 0.8 s lift; extra headroom because the test machine runs many browsers at once
  await expect(intro).toHaveCount(0, { timeout: 8_000 });
  await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.+/);
  expect(await page.evaluate(() => localStorage.getItem("swarnika-intro-seen"))).toBe("1");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // second visit: no intro at all
  await page.reload();
  await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.+/);
  await expect(page.locator(".intro")).toBeHidden();
});

test("click skips the intro", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".intro")).toHaveAttribute("data-phase", "play"); // JS ready
  await page.locator(".intro").click();
  await expect(page.locator(".intro")).toHaveCount(0, { timeout: 1_500 });
});

test("Escape skips the intro", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".intro")).toHaveAttribute("data-phase", "play"); // JS ready
  await page.keyboard.press("Escape");
  await expect(page.locator(".intro")).toHaveCount(0, { timeout: 1_500 });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("quick fade instead of the full intro", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "fade");
    await expect(page.locator(".intro")).toHaveCount(0, { timeout: 1_500 });
  });
});
