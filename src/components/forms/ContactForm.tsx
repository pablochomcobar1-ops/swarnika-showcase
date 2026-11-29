"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site.config";
import { contactSchema, type ContactInput } from "@/lib/booking";
import { whatsappLink } from "@/lib/whatsapp";
import { describedBy, Field, FieldError, inputCls } from "./Field";
import { SuccessPanel } from "./SuccessPanel";

type Contact = z.output<typeof contactSchema>;
const MAX = 800;

export function ContactForm() {
  const [done, setDone] = useState<Contact | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInput, unknown, Contact>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "", consent: false as unknown as true },
  });
  const length = (useWatch({ control, name: "message" }) ?? "").length;

  if (done) {
    const text = `Hi Swarnika, this is ${done.name}.\n\n${done.message}${done.phone ? `\n\nPhone: ${done.phone}` : ""}${done.email ? `\nEmail: ${done.email}` : ""}`;
    const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Message from ${done.name}`)}&body=${encodeURIComponent(text)}`;
    return (
      <SuccessPanel
        title="Your message is ready"
        actions={
          <>
            <Button href={whatsappLink(text)} size="lg" target="_blank" rel="noopener noreferrer">
              Send on WhatsApp<span className="sr-only"> (opens WhatsApp)</span>
            </Button>
            <Button href={mail} variant="outline" size="lg">
              Send by email
            </Button>
          </>
        }
      >
        <blockquote className="border-l border-brand/50 pl-5 text-body01 text-foreground-secondary">{done.message}</blockquote>
      </SuccessPanel>
    );
  }

  return (
    <form aria-label="Send a message" noValidate onSubmit={handleSubmit((c) => setDone(c))} className="grid gap-6">
      <Field id="c-name" label="Your name" error={errors.name?.message}>
        <input id="c-name" autoComplete="name" className={inputCls} aria-invalid={!!errors.name} aria-describedby={describedBy("c-name", errors.name?.message)} {...register("name")} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="c-phone" label="Mobile number" optional error={errors.phone?.message}>
          <input
            id="c-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            className={inputCls}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("c-phone", errors.phone?.message)}
            {...register("phone")}
          />
        </Field>
        <Field id="c-email" label="Email" optional error={errors.email?.message}>
          <input
            id="c-email"
            type="email"
            autoComplete="email"
            className={inputCls}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("c-email", errors.email?.message)}
            {...register("email")}
          />
        </Field>
      </div>
      <Field id="c-message" label="Message" error={errors.message?.message}>
        <textarea
          id="c-message"
          rows={5}
          maxLength={MAX}
          className={`${inputCls} h-auto resize-y py-3`}
          aria-invalid={!!errors.message}
          aria-describedby={`${describedBy("c-message", errors.message?.message) ?? ""} c-count`.trim()}
          {...register("message")}
        />
        <p id="c-count" className="mt-1.5 text-right text-caption01 normal-case tracking-normal text-foreground-subtle tabular">
          {length} / {MAX}
        </p>
      </Field>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-body02 text-foreground-secondary">
          <input
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-[#C9A04E]"
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy("c-consent", errors.consent?.message)}
            {...register("consent")}
          />
          <span>
            Swarnika may reply to me about this message. See the{" "}
            <Link href="/privacy" className="border-b border-foreground/30 text-foreground hover:border-brand">
              privacy note
            </Link>
            .
          </span>
        </label>
        <FieldError id="c-consent" error={errors.consent?.message} />
      </div>
      <div>
        <Button type="submit" variant="outline" size="lg">
          Send message
        </Button>
      </div>
    </form>
  );
}
