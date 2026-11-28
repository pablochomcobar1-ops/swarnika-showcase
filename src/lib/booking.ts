import { z } from "zod";
import { site } from "@/content/site.config";

/** All booking dates and times are India time, whatever the visitor's device says. */
const TZ = "Asia/Kolkata";
export const BOOKING_WINDOW_DAYS = 60;
export const SLOT_MINUTES = 30;
export const MIN_NOTICE_MINUTES = 60;
export const interests = ["bridal", "diamonds", "custom", "exchange", "other"] as const;
export type Interest = (typeof interests)[number];

const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
const hm = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fromMinutes = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;

/** Today's date in India as "YYYY-MM-DD". */
export function todayIST(now: Date = new Date()): string {
  return ymd.format(now);
}

/** Calendar maths on "YYYY-MM-DD" strings (UTC-based, so no DST surprises). */
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function isRealDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
}

/** Bookable 30-minute slots for a date: showroom hours, inside the 60-day window, at least 60 min from now. */
export function availableSlots(date: string, now: Date = new Date()): string[] {
  const today = todayIST(now);
  if (!isRealDate(date) || date < today || date > addDays(today, BOOKING_WINDOW_DAYS)) return [];

  const open = toMinutes(site.contact.hours.open);
  const lastStart = toMinutes(site.contact.hours.close) - SLOT_MINUTES;
  const earliest = date === today ? toMinutes(hm.format(now)) + MIN_NOTICE_MINUTES : 0;

  const slots: string[] = [];
  for (let t = open; t <= lastStart; t += SLOT_MINUTES) if (t >= earliest) slots.push(fromMinutes(t));
  return slots;
}

/** "+91 98765-43210" → "9876543210". */
export function normalisePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const indianMobile = z
  .string()
  .trim()
  .transform(normalisePhone)
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"));

const optionalEmail = z.union([z.literal(""), z.email("Enter a valid email, or leave it empty")]);
const name = z.string().trim().min(2, "Please enter your name").max(60, "Name is too long");
const consent = z.literal(true, { error: "Please tick the box so we can contact you" });

/** Booking form rules. `now` is injectable so tests (and the 00:30 IST case) are exact. */
export function bookingSchema(now: Date = new Date()) {
  return z
    .object({
      name,
      phone: indianMobile,
      email: optionalEmail.optional().default(""),
      date: z.string(),
      slot: z.string(),
      interest: z.enum(interests, { error: "Choose what you'd like to see" }),
      pieceSlug: z.string().optional(),
      consent,
    })
    .superRefine((v, ctx) => {
      const slots = availableSlots(v.date, now);
      if (slots.length === 0) ctx.addIssue({ code: "custom", path: ["date"], message: "Choose a date within the next 60 days" });
      else if (!slots.includes(v.slot)) ctx.addIssue({ code: "custom", path: ["slot"], message: "That time isn't available, please pick another" });
    });
}
export type BookingInput = z.input<ReturnType<typeof bookingSchema>>;
export type Booking = z.output<ReturnType<typeof bookingSchema>>;

export const contactSchema = z
  .object({
    name,
    phone: z.union([z.literal(""), indianMobile]).optional().default(""),
    email: optionalEmail.optional().default(""),
    message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(800, "Please keep it under 800 characters"),
    consent,
  })
  .refine((v) => v.phone !== "" || v.email !== "", { path: ["phone"], message: "Add a phone number or an email so we can reply" });
export type ContactInput = z.input<typeof contactSchema>;
