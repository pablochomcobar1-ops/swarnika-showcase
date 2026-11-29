import { expect, test } from "@playwright/test";
import { SITE_URL } from "../../src/lib/site-url";

test("robots.txt allows crawling and points to the sitemap", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  expect(txt).toContain("Allow: /");
  expect(txt).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
});

test("sitemap lists every page and all 24 pieces", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/products", "/services", "/about", "/contact", "/privacy", "/products/vajra-solitaire-ring"]) {
    expect(xml).toContain(`${SITE_URL}${path}</loc>`);
  }
  expect(xml.match(/\/products\/[a-z0-9-]+<\/loc>/g)).toHaveLength(24);
});

test("share image exists and every page has a title, description and canonical", async ({ page, request }) => {
  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toBe("image/png");
  for (const path of ["/", "/products", "/services", "/about", "/contact", "/privacy", "/products/vajra-solitaire-ring"]) {
    await page.goto(path);
    await expect(page).toHaveTitle(/Swarnika/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    if (path !== "/") await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
  }
});

test("unknown pages show the styled 404 with a way back", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("slipped away");
  await page.getByRole("link", { name: "Browse the collections" }).click();
  await expect(page).toHaveURL(/\/products$/);
});

test("privacy page explains that forms aren't stored", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Your details");
  await expect(page.getByText("We don't store anything you type into our forms.")).toBeVisible();
});
