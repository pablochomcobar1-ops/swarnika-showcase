import { expect, test } from "@playwright/test";
import { skipWithoutWebGL } from "./webgl";

test("background animates without console errors", async ({ page }) => {
  const errors: string[] = [];
  // prefetches of pages not built yet (404) are expected until Tasks 9–12
  page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await skipWithoutWebGL(page);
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
    await skipWithoutWebGL(page);
    await expect(page.locator("canvas[data-ready]")).toHaveAttribute("data-ready", "true");
  });
});

test("background smoke keeps moving while scrolling far down the page", async ({ browser, browserName }, info) => {
  const page = await browser.newPage({ ...info.project.use, storageState: { cookies: [], origins: [{ origin: "http://localhost:3000", localStorage: [{ name: "swarnika-intro-seen", value: "1" }] }] } });
  await page.addInitScript(() => {
    const draw = WebGLRenderingContext.prototype.drawArrays;
    (window as unknown as { __draws: number }).__draws = 0;
    WebGLRenderingContext.prototype.drawArrays = function (...a: Parameters<typeof draw>) {
      (window as unknown as { __draws: number }).__draws++;
      return draw.apply(this, a);
    };
  });
  await page.goto("/services");
  await skipWithoutWebGL(page);
  let y = 2000;
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(300);
  const before = await page.evaluate(() => (window as unknown as { __draws: number }).__draws);
  const steps = browserName === "chromium" ? 30 : 80; // slower headless engines: scroll longer so frames can land
  for (let i = 0; i < steps; i++) {
    y += 15;
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(50);
  }
  const after = await page.evaluate(() => (window as unknown as { __draws: number }).__draws);
  // ~1.5 s of scrolling: 20-30 fps would be 30-45 frames; paused would be 0. Headless WebKit here only runs
  // ~3 animation frames a second while a script scrolls (measured, any page), so there "still drawing" is the check.
  expect(after - before).toBeGreaterThan(browserName === "chromium" ? 10 : 0);
  await page.close();
});
