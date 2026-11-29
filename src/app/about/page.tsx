import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/layout/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Chapters } from "@/components/sections/about/Chapters";
import { KarigarArches } from "@/components/sections/about/KarigarArches";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site.config";

export const metadata: Metadata = {
  title: "Our story · Three generations of Ahmedabad jewellers",
  description:
    "Since 1968, one rule: show the customer every number. Meet the Swarnika karigars and visit the showroom on CG Road, Ahmedabad.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { story, contact } = site;
  const since = story.chapters[0].year;

  return (
    <PageTransition>
      <header className="container-site pb-12 pt-32 lg:pb-16 lg:pt-40">
        <SectionLabel>Our story · since {since}</SectionLabel>
        <SplitHeading className="mt-6 max-w-5xl font-display text-hero01 font-light">
          <span data-split className="block">
            Three generations.
          </span>
          <em data-split className="block font-normal text-brand-accent">
            One rule: show every number.
          </em>
        </SplitHeading>
        <p className="mt-8 max-w-xl text-body01 text-foreground-secondary">{story.intro}</p>
      </header>

      <section aria-labelledby="story-title" className="container-site grid gap-12 py-section lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>The chapters</SectionLabel>
          <h2 id="story-title" className="mt-5 font-display text-heading01 font-light">
            From one counter in Manek Chowk <em className="font-normal text-brand-accent">to CG Road.</em>
          </h2>
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-card border border-border-subtle lg:block">
            <Image src="/images/collections/kanak.avif" alt="Heritage Kanak gold, made in the Swarnika workshop" fill sizes="38vw" className="object-cover" />
          </div>
        </div>
        <Chapters chapters={story.chapters} />
      </section>

      <section aria-labelledby="karigar-title" className="container-site py-section">
        <Reveal className="max-w-2xl">
          <SectionLabel>The karigars</SectionLabel>
          <h2 id="karigar-title" className="mt-5 font-display text-heading01 font-light">
            The hands behind <em className="font-normal text-brand-accent">every piece.</em>
          </h2>
          <p className="mt-5 text-body01 text-foreground-secondary">
            Every Kanak piece is sketched, cast and set in our own Ahmedabad workshop, by people who have done it for decades.
          </p>
        </Reveal>
        <div className="mt-14">
          <KarigarArches karigars={story.karigars} />
        </div>
      </section>

      <section aria-labelledby="visit-title" className="container-site pb-section">
        <div className="grid overflow-hidden rounded-card border border-border-subtle bg-background-secondary/70 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative aspect-[16/10] lg:aspect-auto">
            <Image src="/images/about/showroom.avif" alt="Lit display cases and a private seating area inside the showroom" fill sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover" />
          </div>
          <Reveal className="p-8 sm:p-12">
            <SectionLabel>Visit us</SectionLabel>
            <h2 id="visit-title" className="mt-5 font-display text-heading01 font-light">
              The house on <em className="font-normal text-brand-accent">CG Road</em>
            </h2>
            <dl className="mt-8 grid gap-5 text-body02">
              <div>
                <dt className="text-caption01 uppercase text-foreground-subtle">Address</dt>
                <dd className="mt-1">{contact.location}</dd>
              </div>
              <div>
                <dt className="text-caption01 uppercase text-foreground-subtle">Hours</dt>
                <dd className="mt-1">
                  {contact.hours.days}, {contact.hours.open} to {contact.hours.close}
                </dd>
              </div>
              <div>
                <dt className="text-caption01 uppercase text-foreground-subtle">Call</dt>
                <dd className="mt-1">
                  <a href={`tel:${contact.phoneTel}`} className="hover:text-brand-accent">
                    {contact.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-10">
              <Button href="/contact#book" size="lg">
                Book a visit
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
