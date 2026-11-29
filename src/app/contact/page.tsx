import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFromUrl } from "@/components/forms/BookingFromUrl";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageTransition } from "@/components/layout/PageTransition";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site.config";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Book a visit · Contact",
  description: "Book a private visit or video call at Swarnika, CG Road, Ahmedabad. Pick a day and a time, or send us a message on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact } = site;
  const ways = [
    { label: "WhatsApp", value: contact.phoneDisplay, href: whatsappLink("Hi Swarnika, I have a question."), external: true },
    { label: "Call", value: contact.phoneDisplay, href: `tel:${contact.phoneTel}` },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ];

  return (
    <PageTransition>
      <header className="container-site pb-12 pt-32 lg:pb-16 lg:pt-40">
        <SectionLabel>Contact</SectionLabel>
        <SplitHeading className="mt-6 max-w-4xl font-display text-hero02 font-light">
          <span data-split className="block">
            Come and see it
          </span>
          <em data-split className="block font-normal text-brand-accent">
            in the light.
          </em>
        </SplitHeading>
        <p className="mt-6 max-w-xl text-body01 text-foreground-secondary">
          Jewellery looks different in your hand. Pick a time and a stylist will have your pieces ready, with the price breakdown printed.
        </p>
      </header>

      <section id="book" aria-labelledby="book-title" className="container-site scroll-mt-28">
        <div className="rounded-card border border-border-subtle bg-background-secondary/75 p-6 backdrop-blur-sm sm:p-10 lg:p-14">
          <SectionLabel>Book a visit</SectionLabel>
          <h2 id="book-title" className="mb-10 mt-5 font-display text-heading01 font-light">
            A private hour, <em className="font-normal text-brand-accent">just for you.</em>
          </h2>
          {/* the form needs today's date and the URL, so it renders in the browser; the placeholder holds its space (no layout jump) */}
          <Suspense fallback={<FormPlaceholder />}>
            <BookingFromUrl />
          </Suspense>
        </div>
      </section>

      <section aria-labelledby="msg-title" className="container-site grid gap-12 py-section lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionLabel>Just a question?</SectionLabel>
          <h2 id="msg-title" className="mb-10 mt-5 font-display text-heading01 font-light">
            Send us <em className="font-normal text-brand-accent">a note.</em>
          </h2>
          <ContactForm />
        </div>
        <aside aria-label="Other ways to reach us" className="lg:pt-24">
          <ul className="grid gap-px overflow-hidden rounded-card border border-border-subtle bg-border-subtle">
            {ways.map((w) => (
              <li key={w.label} className="bg-background-secondary/90">
                <a
                  href={w.href}
                  {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-4 p-6 transition-colors hover:bg-background-tertiary"
                >
                  <span>
                    <span className="block text-caption01 uppercase text-brand">{w.label}</span>
                    <span className="mt-1 block text-body01">{w.value}</span>
                  </span>
                  <span aria-hidden="true" className="text-brand transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </li>
            ))}
            <li className="bg-background-secondary/90 p-6">
              <span className="block text-caption01 uppercase text-brand">Showroom</span>
              <span className="mt-1 block text-body01">{contact.location}</span>
              <span className="mt-1 block text-body02 text-foreground-subtle">
                {contact.hours.days}, {contact.hours.open} to {contact.hours.close}
              </span>
            </li>
          </ul>
        </aside>
      </section>
    </PageTransition>
  );
}

function FormPlaceholder() {
  return (
    <div aria-hidden="true" className="grid min-h-[56rem] animate-pulse content-start gap-6 lg:min-h-[44rem]">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="h-12 rounded-card bg-foreground/5" />
        <div className="h-12 rounded-card bg-foreground/5" />
      </div>
      <div className="h-12 rounded-card bg-foreground/5" />
      <div className="h-10 w-3/4 rounded-pill bg-foreground/5" />
      <div className="h-80 rounded-card bg-foreground/5" />
    </div>
  );
}
