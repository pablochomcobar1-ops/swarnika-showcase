import { expect, test } from "@playwright/test";
import { skipWithoutWebGL } from "./webgl";

test("hero: poster is the first paint and live 3D takes over without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
  await page.goto("/");
  await expect(page.getByAltText(/brilliant-cut diamond/i)).toBeVisible();
  await skipWithoutWebGL(page);
  await expect(page.locator("[data-live]")).toHaveAttribute("data-live", "true", { timeout: 20_000 });
  expect(errors).toEqual([]);
});

test("hero headline keeps its full text after the line split", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Gold you can trust\.\s*Diamonds you.ll pass\s+on\./);
});

test("no WebGL: photoreal poster stays, no 3D canvas", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    // @ts-expect-error test stub
    HTMLCanvasElement.prototype.getContext = function (type: string, ...rest: unknown[]) {
      return type.startsWith("webgl") ? null : orig.call(this, type, ...rest);
    };
  });
  await page.goto("/");
  await page.waitForTimeout(3000);
  await expect(page.getByAltText(/brilliant-cut diamond/i)).toBeVisible();
  await expect(page.locator("[data-live]")).toHaveAttribute("data-live", "false");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("poster only, live 3D never mounts", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(3000);
    await expect(page.locator("[data-live] canvas")).toHaveCount(0);
    await expect(page.getByAltText(/brilliant-cut diamond/i)).toBeVisible();
  });
});
