import { expect, test } from "@playwright/test";

test("services: all seven services, each with a booking link", async ({ page }) => {
  await page.goto("/services");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Seven ways we look after you");
  const cards = page.locator(".scroll-stack-card article");
  await expect(cards).toHaveCount(7);
  for (const name of ["Bridal consultation", "Custom design", "Old gold exchange", "Certified purity", "Resizing & repair", "Lifetime exchange & buyback", "Video-call shopping"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
  }
  await expect(page.getByRole("link", { name: "Book a video call", includeHidden: true }).last()).toHaveAttribute("href", "/contact?interest=other#book");
});

test("services: FAQ opens and closes", async ({ page }) => {
  await page.goto("/services");
  const q = page.getByText("What are making charges?");
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(page.locator("details[open]")).toHaveCount(1);
});

test("services: cards stack while scrolling", async ({ page }) => {
  await page.goto("/services");
  const first = page.locator(".scroll-stack-card").first();
  await expect(first).not.toHaveAttribute("style", /scale/);
  for (let y = 0; y <= 2600; y += 200) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(40);
  }
  await expect(first).toHaveAttribute("style", /scale\(0\.\d+\)/);
});

test("about: story, three karigars and the showroom", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Three generations.");
  for (const year of ["1968", "1994", "2015", "2026"]) await expect(page.getByText(year, { exact: true })).toBeAttached();
  for (const name of ["Ramesh Soni", "Farida Sheikh", "Vikram Patel"]) await expect(page.getByRole("heading", { level: 3, name })).toBeAttached();
  await expect(page.getByRole("link", { name: "Book a visit", includeHidden: true }).last()).toHaveAttribute("href", "/contact#book");
});
