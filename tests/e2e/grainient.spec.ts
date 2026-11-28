import { expect, test } from "@playwright/test";

test("background animates without console errors", async ({ page }) => {
  const errors: string[] = [];
  // prefetches of pages not built yet (404) are expected until Tasks 9–12
  page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("canvas[data-ready]")).toHaveAttribute("data-ready", "true");
  expect(errors).toEqual([]);
});

test("no WebGL: poster stays, canvas hidden, page fully usable", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    // @ts-expect-error test stub
    HTMLCanvasElement.prototype.getContext = function (type: string, ...rest: unknown[]) {
      return type.startsWith("webgl") ? null : orig.call(this, type, ...rest);
    };
  });
  await page.goto("/");
  await expect(page.locator("canvas[data-ready]")).toHaveAttribute("data-ready", "false");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("region", { name: /gold rate/i })).toContainText("Sample rates");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("draws a single still frame", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("canvas[data-ready]")).toHaveAttribute("data-ready", "true");
  });
});
