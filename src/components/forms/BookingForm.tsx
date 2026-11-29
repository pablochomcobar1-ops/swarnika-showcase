"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site.config";
import {
  addDays,
  availableSlots,
  BOOKING_WINDOW_DAYS,
  bookingSchema,
  todayIST,
  type Booking,
  type BookingInput,
  type Interest,
} from "@/lib/booking";
import { whatsappLink } from "@/lib/whatsapp";
import { describedBy, Field, FieldError, inputCls } from "./Field";
import { SuccessPanel } from "./SuccessPanel";

export const INTEREST_LABEL: Record<Interest, string> = {
  bridal: "Bridal jewellery",
  diamonds: "Diamonds",
  custom: "Custom design",
  exchange: "Gold exchange",
  other: "Video call or other",
};

/** "2026-11-30" ⇄ a local calendar Date (the picker shows the visitor's calendar; we store the India date string). */
const toYMD = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromYMD = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const dayLabel = (ymd: string) =>
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${ymd}T00:00:00Z`));
export const slotLabel = (hm: string) => {
  const [h, m] = hm.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};
const phoneLabel = (p: string) => `${p.slice(0, 5)} ${p.slice(5)}`;

export function BookingForm({ pieceSlug, interest }: { pieceSlug?: string; interest?: Interest }) {
  const [now] = useState(() => new Date());
  const schema = useMemo(() => bookingSchema(now), [now]);
  const today = todayIST(now);
  const piece = site.products.find((p) => p.slug === pieceSlug);
  const [done, setDone] = useState<Booking | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput, unknown, Booking>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      slot: "",
      interest: interest ?? (piece ? (piece.collection === "vajra" ? "diamonds" : "bridal") : undefined),
      pieceSlug: piece?.slug,
      consent: false as unknown as true,
    },
  });
  const date = useWatch({ control, name: "date" });
  const slots = date ? availableSlots(date, now) : [];

  if (done) {
    const lines = [
      "Hi Swarnika, I'd like to book a visit.",
      `Name: ${done.name}`,
      `When: ${dayLabel(done.date)} at ${slotLabel(done.slot)}`,
      `For: ${INTEREST_LABEL[done.interest]}`,
      ...(piece ? [`Piece: ${piece.name}`] : []),
      `Phone: ${phoneLabel(done.phone)}`,
    ];
    return (
      <SuccessPanel
        title="Your visit is ready to send"
        actions={
          <>
            <Button href={whatsappLink(lines.join("\n"))} size="lg" target="_blank" rel="noopener noreferrer">
              Send on WhatsApp<span className="sr-only"> (opens WhatsApp)</span>
            </Button>
            <Button variant="outline" size="lg" onClick={() => setDone(null)}>
              Change details
            </Button>
          </>
        }
      >
        <dl className="grid gap-x-8 gap-y-4 text-body02 sm:grid-cols-2">
          {[
            ["Name", done.name],
            ["When", `${dayLabel(done.date)}, ${slotLabel(done.slot)}`],
            ["For", INTEREST_LABEL[done.interest]],
            ["Phone", phoneLabel(done.phone)],
            ...(piece ? [["Piece", piece.name]] : []),
          ].map(([k, v]) => (
            <div key={k} className="border-b border-border-subtle pb-3">
              <dt className="text-caption01 uppercase text-foreground-subtle">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </SuccessPanel>
    );
  }

  return (
    <form aria-label="Book a visit" noValidate onSubmit={handleSubmit((b) => setDone(b))} className="grid gap-7">
      {piece && (
        <div className="flex items-center gap-4 rounded-card border border-brand/40 bg-brand/5 p-3 pr-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={piece.images[0].src} alt="" className="size-14 rounded-card object-cover" />
          <p className="min-w-0 flex-1 text-body02">
            <span className="block text-caption02 uppercase text-brand">You&apos;re asking about</span>
            {piece.name}
          </p>
          <Link href="/contact#book" scroll={false} className="text-caption01 uppercase text-foreground-subtle hover:text-brand-accent">
            Remove
          </Link>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="b-name" label="Your name" error={errors.name?.message}>
          <input
            id="b-name"
            autoComplete="name"
            className={inputCls}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("b-name", errors.name?.message)}
            {...register("name")}
          />
        </Field>
        <Field id="b-phone" label="Mobile number" hint="We'll confirm on WhatsApp" error={errors.phone?.message}>
          <div className="relative">
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-body01 text-foreground-subtle">
              +91
            </span>
            <input
              id="b-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              className={`${inputCls} pl-13`}
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("b-phone", errors.phone?.message, true)}
              {...register("phone")}
            />
          </div>
        </Field>
      </div>

      <Field id="b-email" label="Email" optional error={errors.email?.message}>
        <input
          id="b-email"
          type="email"
          autoComplete="email"
          className={inputCls}
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("b-email", errors.email?.message)}
          {...register("email")}
        />
      </Field>

      <fieldset aria-describedby={describedBy("b-interest", errors.interest?.message)}>
        <legend className="mb-3 text-caption01 uppercase text-foreground-secondary">What would you like to see?</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(INTEREST_LABEL) as Interest[]).map((k) => (
            <label key={k} className="cursor-pointer">
              <input type="radio" value={k} className="peer sr-only" {...register("interest")} />
              <span className="inline-flex h-10 items-center rounded-pill border border-border px-4 text-body02 transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring hover:border-brand/60">
                {INTEREST_LABEL[k]}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="b-interest" error={errors.interest?.message} />
      </fieldset>

      <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:gap-8">
        <Controller
          control={control}
          name="date"
          render={({ field }) => (
            <div
              ref={field.ref}
              tabIndex={-1}
              role="group"
              aria-label="Date"
              aria-describedby={describedBy("b-date", errors.date?.message)}
              className="outline-none"
            >
              <p className="mb-3 text-caption01 uppercase text-foreground-secondary" aria-hidden="true">
                Date
              </p>
              <DayPicker
                mode="single"
                className="swk-cal"
                weekStartsOn={1}
                // spoken name starts with the visible number ("30 November…"), so voice control "click 30" works
                labels={{
                  labelDayButton: (d, m) =>
                    `${d.getDate()} ${d.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}, ${d.toLocaleDateString("en-IN", { weekday: "long" })}${m.today ? ", today" : ""}${m.selected ? ", selected" : ""}${m.disabled ? ", closed" : ""}`,
                }}
                startMonth={fromYMD(today)}
                endMonth={fromYMD(addDays(today, BOOKING_WINDOW_DAYS))}
                disabled={(d) => availableSlots(toYMD(d), now).length === 0}
                selected={field.value ? fromYMD(field.value) : undefined}
                onSelect={(d) => {
                  field.onChange(d ? toYMD(d) : "");
                  setValue("slot", "");
                }}
              />
              <FieldError id="b-date" error={errors.date?.message} />
            </div>
          )}
        />

        <fieldset aria-describedby={describedBy("b-slot", errors.slot?.message)} className="min-w-0">
          <legend className="mb-3 text-caption01 uppercase text-foreground-secondary">
            Time {date && <span className="normal-case tracking-normal text-foreground-subtle">· {dayLabel(date)}</span>}
          </legend>
          {date ? (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
              {slots.map((t) => (
                <label key={t} className="cursor-pointer">
                  <input type="radio" value={t} className="peer sr-only" {...register("slot")} />
                  <span className="flex h-11 items-center justify-center rounded-card border border-border text-body02 tabular transition-colors peer-checked:border-brand peer-checked:bg-brand/15 peer-checked:text-brand-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring hover:border-brand/60">
                    {slotLabel(t)}
                  </span>
                </label>
              ))}
            </div>
          ) : (
            <p className="rounded-card border border-dashed border-border p-5 text-body02 text-foreground-subtle">
              Pick a day to see the times. We&apos;re open {site.contact.hours.days}, {slotLabel(site.contact.hours.open)} to{" "}
              {slotLabel(site.contact.hours.close)} (India time).
            </p>
          )}
          <FieldError id="b-slot" error={errors.slot?.message} />
        </fieldset>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-body02 text-foreground-secondary">
          <input
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-[#C9A04E]"
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy("b-consent", errors.consent?.message)}
            {...register("consent")}
          />
          <span>
            Swarnika may contact me on this number about my visit. See the{" "}
            <Link href="/privacy" className="border-b border-foreground/30 text-foreground hover:border-brand">
              privacy note
            </Link>
            .
          </span>
        </label>
        <FieldError id="b-consent" error={errors.consent?.message} />
      </div>

      <div>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          Request this visit
        </Button>
      </div>
    </form>
  );
}
