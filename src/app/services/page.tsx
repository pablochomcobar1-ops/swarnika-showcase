import type { Metadata } from "next";
import { PageTransition } from "@/components/layout/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ServicesStack } from "@/components/sections/services/ServicesStack";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site.config";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services · Bridal consultation, custom design, gold exchange",
  description:
    "Seven ways Swarnika looks after you: bridal consultations, custom design, old gold exchange, certified purity, resizing and repair, lifetime exchange and video-call shopping.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <header className="container-site pb-12 pt-32 lg:pb-16 lg:pt-40">
        <SectionLabel>Services</SectionLabel>
        <SplitHeading className="mt-6 max-w-4xl font-display text-hero02 font-light">
          <span data-split className="block">
            Seven ways we look after you,
          </span>
          <em data-split className="block font-normal text-brand-accent">
            long after the wedding.
          </em>
        </SplitHeading>
        <p className="mt-6 max-w-xl text-body01 text-foreground-secondary">
          From the first bridal sketch to a resize twenty years later, every service is done in-house, priced on paper and booked in a
          minute.
        </p>
      </header>

      <section aria-label="Our services" className="container-site">
        <ServicesStack services={site.services} />
      </section>

      <section aria-labelledby="faq-title" className="container-site grid gap-10 py-section lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionLabel>Good to know</SectionLabel>
          <h2 id="faq-title" className="mt-5 font-display text-heading01 font-light">
            Questions we hear <em className="font-normal text-brand-accent">every day</em>
          </h2>
        </Reveal>
        <div className="border-t border-border-subtle">
          {site.faq.map((f) => (
            <details key={f.q} className="group border-b border-border-subtle">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-body01 marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="relative size-3 shrink-0 text-brand">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-xl pb-6 text-body02 text-foreground-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="video-title" className="container-site pb-section">
        <Reveal className="relative overflow-hidden rounded-card border border-brand/30 bg-[radial-gradient(120%_140%_at_100%_0%,rgb(201_160_78/0.18),transparent_60%)] p-8 sm:p-12 lg:p-16">
          <SectionLabel>Anywhere in the world</SectionLabel>
          <h2 id="video-title" className="mt-5 max-w-2xl font-display text-heading01 font-light">
            Can&apos;t come to CG Road? <em className="font-normal text-brand-accent">We&apos;ll bring the counter to you.</em>
          </h2>
          <p className="mt-5 max-w-lg text-body01 text-foreground-secondary">
            A stylist shows you any piece live on a WhatsApp video call, tries it on for scale and reserves it for you. Calls take 15 or 30
            minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact?interest=other#book" size="lg">
              Book a video call
            </Button>
            <Button
              href={whatsappLink("Hi Swarnika, I'd like to book a video call to see some pieces.")}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
              <span className="sr-only"> (opens WhatsApp)</span>
            </Button>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
