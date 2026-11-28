import { describe, expect, it } from "vitest";
import { todayIST, addDays, availableSlots, bookingSchema, contactSchema, normalisePhone, BOOKING_WINDOW_DAYS } from "@/lib/booking";

// 28 Nov 2026, 12:00 IST
const noonIST = new Date("2026-11-28T06:30:00Z");
const ALL_SLOTS = ["11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00"];

describe("todayIST", () => {
  it("uses the India date even when UTC is still yesterday (00:30 IST)", () => {
    expect(todayIST(new Date("2026-11-27T19:00:00Z"))).toBe("2026-11-28");
  });
  it("normal daytime", () => expect(todayIST(noonIST)).toBe("2026-11-28"));
});

describe("addDays", () => {
  it("crosses month and year ends", () => {
    expect(addDays("2026-11-28", 3)).toBe("2026-12-01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
});

describe("availableSlots", () => {
  it("a future day has every slot from 11:00 to 20:00", () => {
    expect(availableSlots("2026-11-29", noonIST)).toEqual(ALL_SLOTS);
  });
  it("today hides slots less than 60 minutes away", () => {
    expect(availableSlots("2026-11-28", noonIST)[0]).toBe("13:00");
  });
  it("today at 18:45 IST only 20:00 is left", () => {
    expect(availableSlots("2026-11-28", new Date("2026-11-28T13:15:00Z"))).toEqual(["20:00"]);
  });
  it("today at 19:30 IST nothing is left", () => {
    expect(availableSlots("2026-11-28", new Date("2026-11-28T14:00:00Z"))).toEqual([]);
  });
  it("past dates and dates beyond the window are closed", () => {
    expect(BOOKING_WINDOW_DAYS).toBe(60);
    expect(availableSlots("2026-11-27", noonIST)).toEqual([]);
    expect(availableSlots(addDays("2026-11-28", 60), noonIST)).toEqual(ALL_SLOTS);
    expect(availableSlots(addDays("2026-11-28", 61), noonIST)).toEqual([]);
  });
  it("impossible dates are closed", () => {
    expect(availableSlots("2027-02-30", noonIST)).toEqual([]);
    expect(availableSlots("not-a-date", noonIST)).toEqual([]);
  });
});

describe("normalisePhone", () => {
  it("strips +91, spaces and dashes", () => {
    expect(normalisePhone("+91 98765 43210")).toBe("9876543210");
    expect(normalisePhone("098765-43210")).toBe("9876543210");
  });
});

describe("bookingSchema", () => {
  const good = { name: "Riya Shah", phone: "+91 98765 43210", email: "", date: "2026-11-29", slot: "11:00", interest: "bridal", consent: true };
  const schema = bookingSchema(noonIST);

  it("accepts a valid booking and normalises the phone", () => {
    const r = schema.safeParse(good);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.phone).toBe("9876543210");
  });
  it("rejects a phone that isn't an Indian mobile", () => {
    expect(schema.safeParse({ ...good, phone: "12345 67890" }).success).toBe(false);
  });
  it("rejects a date 61 days away", () => {
    expect(schema.safeParse({ ...good, date: addDays("2026-11-28", 61) }).success).toBe(false);
  });
  it("rejects a slot that has already gone today", () => {
    expect(schema.safeParse({ ...good, date: "2026-11-28", slot: "12:00" }).success).toBe(false);
  });
  it("requires consent", () => {
    expect(schema.safeParse({ ...good, consent: false }).success).toBe(false);
  });
  it("rejects a bad email but allows an empty one", () => {
    expect(schema.safeParse({ ...good, email: "riya@" }).success).toBe(false);
    expect(schema.safeParse({ ...good, email: "riya@example.com" }).success).toBe(true);
  });
});

describe("contactSchema", () => {
  const good = { name: "Arjun", phone: "", email: "arjun@example.com", message: "Do you resize bangles?", consent: true };
  it("accepts email-only", () => expect(contactSchema.safeParse(good).success).toBe(true));
  it("needs a phone or an email", () => {
    expect(contactSchema.safeParse({ ...good, email: "" }).success).toBe(false);
  });
  it("message must be 10 to 800 characters", () => {
    expect(contactSchema.safeParse({ ...good, message: "Hi" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...good, message: "x".repeat(801) }).success).toBe(false);
  });
});
