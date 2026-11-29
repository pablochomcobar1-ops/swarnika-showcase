import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/products", "/products/rani-haar-kundan-polki", "/services", "/about", "/contact", "/privacy", "/no-such-page"];

test.describe("automated accessibility check (axe, WCAG 2.2 A/AA)", () => {
  for (const path of PAGES) {
    test(path, async ({ page }) => {
      await page.goto(path);
      await page.waitForTimeout(1500);
      // scroll through once so scroll-revealed sections are in their final state, then back to the top
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1500);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .exclude("canvas")
        .analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.length}× ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
    });
  }
});

test("keyboard: skip link, visible focus and the whole booking flow without a mouse", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "keyboard walk is a desktop check");
  await page.goto("/contact");
  // the booking form renders in the browser (it needs today's date); start once it is there
  await expect(page.getByRole("form", { name: "Book a visit" })).toBeVisible();
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip to content/i });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");

  // tab until the name field; every stop on the way must show a visible focus ring
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const cs = getComputedStyle(el);
      return { id: el.id, ring: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0, tag: el.tagName };
    });
    if (info.id === "b-name") break;
    expect(info.ring, `focus ring on ${info.tag}`).toBe(true);
  }
  await expect(page.getByLabel("Your name").first()).toBeFocused();
  await page.keyboard.type("Asha Mehta");
  await page.keyboard.press("Tab");
  await page.keyboard.type("9876543210");
  await page.keyboard.press("Tab"); // email (optional)
  await page.keyboard.press("Tab"); // interest radios
  await page.keyboard.press("ArrowRight"); // radios move with arrows; ArrowRight selects the second chip
  await expect(page.getByRole("radio", { name: "Diamonds" })).toBeChecked();
});
