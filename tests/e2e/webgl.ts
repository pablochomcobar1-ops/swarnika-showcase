import { test, type Page } from "@playwright/test";

/**
 * Some headless test browsers have no WebGL at all (Firefox in the build workspace). The site handles that
 * (poster fallback, tested separately), so tests that need a live WebGL canvas skip themselves there.
 */
export async function skipWithoutWebGL(page: Page) {
  const ok = await page.evaluate(() => !!document.createElement("canvas").getContext("webgl"));
  test.skip(!ok, "this test browser has no WebGL; the poster fallback is covered by the no-WebGL test");
}
