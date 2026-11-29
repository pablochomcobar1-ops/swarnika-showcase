import { expect, test } from "@playwright/test";

const PAGES = ["/", "/products", "/products/vajra-solitaire-ring", "/services", "/about", "/contact", "/privacy", "/no-such-page"];

test("every page sends the security headers", async ({ request }) => {
  for (const path of PAGES) {
    const h = (await request.get(path)).headers();
    expect(h["content-security-policy"], path).toContain("frame-ancestors 'none'");
    expect(h["content-security-policy"], path).toContain("object-src 'none'");
    expect(h["strict-transport-security"], path).toContain("max-age=63072000");
    expect(h["x-content-type-options"], path).toBe("nosniff");
    expect(h["x-frame-options"], path).toBe("DENY");
    expect(h["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    expect(h["permissions-policy"], path).toContain("camera=()");
    expect(h["x-powered-by"], path).toBeUndefined();
  }
});

test("the policy blocks nothing the site itself needs (no CSP violations, 3D hero still runs)", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text());
  });
  for (const path of PAGES) {
    await page.goto(path);
    await page.waitForTimeout(path === "/" ? 4000 : 800); // home: give the lazy 3D diamond time to load its shaders
  }
  expect(violations).toEqual([]);
});

test("broken or hostile piece addresses are a clean 404, never a server error", async ({ request }) => {
  for (const path of ["/products/%E0%A4", "/products/%", "/products/..%2F..%2Fetc%2Fpasswd", "/products/<script>"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("pre-fill values from the address bar are never injected as HTML", async ({ page }) => {
  await page.goto('/contact?piece=<img src=x onerror=alert(1)>&interest="><script>alert(1)</script>#book');
  page.on("dialog", () => {
    throw new Error("a script from the URL ran");
  });
  await expect(page.getByRole("form", { name: "Book a visit" })).toBeVisible();
  await expect(page.locator("form img[src='x']")).toHaveCount(0);
  await expect(page.getByText("You're asking about")).toHaveCount(0); // unknown piece is simply ignored
});
