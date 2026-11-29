import { expect, test, type Page } from "@playwright/test";

/** Clicks the first open day after today (tomorrow, or later if a day is closed), moving to next month if needed. */
async function pickFutureDay(page: Page) {
  const cal = page.getByRole("group", { name: "Date" });
  for (let i = 0; i < 2; i++) {
    const day = cal.locator("[data-day]:not([data-disabled]):not([data-today]):not([data-outside]) button").first();
    if (await day.count()) return day.click();
    await cal.getByRole("button", { name: /next month/i }).click();
  }
  throw new Error("no open future day found");
}

test("booking: valid request shows the success panel with a WhatsApp link", async ({ page }) => {
  await page.goto("/contact#book");
  const form = page.getByRole("form", { name: "Book a visit" });
  await form.getByLabel("Your name").fill("Asha Mehta");
  await form.getByLabel("Mobile number").fill("98765 43210");
  // the chips are styled labels over visually-hidden radios: click what a visitor sees
  await form.getByText("Bridal jewellery", { exact: true }).click();
  await expect(form.getByRole("radio", { name: "Bridal jewellery" })).toBeChecked();
  await pickFutureDay(page);
  await form.getByText("11:00 am", { exact: true }).click();
  await expect(form.getByRole("radio", { name: "11:00 am" })).toBeChecked();
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Request this visit" }).click();

  const done = page.getByRole("region", { name: /ready to send/i });
  await expect(done).toBeVisible();
  await expect(done).toContainText("11:00 am");
  await expect(done).toContainText("Asha Mehta");
  const wa = done.getByRole("link", { name: /send on whatsapp/i });
  await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/919876543210\?text=.*Asha%20Mehta.*11%3A00/);
});

test("booking: empty submit shows inline errors and focuses the first problem", async ({ page }) => {
  await page.goto("/contact#book");
  const form = page.getByRole("form", { name: "Book a visit" });
  await form.getByRole("button", { name: "Request this visit" }).click();
  await expect(form.getByText("Please enter your name")).toBeVisible();
  await expect(form.getByText("Enter a 10-digit Indian mobile number")).toBeVisible();
  await expect(form.getByText("Please tick the box so we can contact you")).toBeVisible();
  await expect(form.getByLabel("Your name")).toBeFocused();
  await expect(form.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");
});

test("booking: ?piece= and ?interest= pre-fill the form", async ({ page }) => {
  await page.goto("/contact?piece=vajra-solitaire-ring#book");
  const form = page.getByRole("form", { name: "Book a visit" });
  await expect(form.getByText("Vajra Solitaire Ring")).toBeVisible();
  await expect(form.getByRole("radio", { name: "Diamonds" })).toBeChecked();

  await page.goto("/contact?interest=exchange#book");
  await expect(page.getByRole("form", { name: "Book a visit" }).getByRole("radio", { name: "Gold exchange" })).toBeChecked();
});

test("contact form: needs a phone or email, then offers WhatsApp and email", async ({ page }) => {
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Send a message" });
  await form.scrollIntoViewIfNeeded();
  await form.getByLabel("Your name").fill("Ravi");
  await form.getByLabel("Message", { exact: true }).fill("Do you make custom mangalsutras with black beads?");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByText("Add a phone number or an email so we can reply")).toBeVisible();
  await form.getByLabel(/^Email/).fill("ravi@example.com");
  await form.getByRole("button", { name: "Send message" }).click();
  const done = page.getByRole("region", { name: /message is ready/i });
  await expect(done.getByRole("link", { name: /whatsapp/i })).toHaveAttribute("href", /wa\.me\/919876543210/);
  await expect(done.getByRole("link", { name: /email/i })).toHaveAttribute("href", /^mailto:hello@swarnika\.example\?/);
});
