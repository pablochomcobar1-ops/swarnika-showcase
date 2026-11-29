import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import type { Service } from "@/lib/schema";

export function ServicesTeaser({ services }: { services: Service[] }) {
  return (
    <section aria-labelledby="services-title" className="py-section">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Services</SectionLabel>
            <h2 id="services-title" className="mt-5 font-display text-heading01 font-light">
              More than a counter. <em className="font-normal text-brand-accent">A house you can lean on.</em>
            </h2>
          </div>
          <Button href="/services" variant="link">
            All seven services →
          </Button>
        </div>
        <Reveal className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={s.cta.href}
              className="group flex flex-col rounded-card border border-border-subtle bg-background-secondary/60 p-7 transition-colors duration-500 hover:border-brand/60"
            >
              <span className="font-display text-heading03 italic text-brand">0{i + 1}</span>
              <h3 className="mt-6 font-display text-heading02">
                {s.title}
                {s.titleHi && (
                  <span lang="hi" className="mt-1 block font-deva text-body02 text-foreground-subtle">
                    {s.titleHi}
                  </span>
                )}
              </h3>
              <p className="mt-4 flex-1 text-body02 text-foreground-secondary">{s.summary}</p>
              <span className="mt-6 text-caption01 uppercase text-brand-accent">
                {s.cta.label} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
