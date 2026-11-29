"use client";

import { Reveal } from "@/components/motion/Reveal";
import { PriceBreakdown } from "@/components/product/PriceBreakdown";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { glowCard as card, onGlow } from "@/components/ui/glow";
import type { GoldRates, Product } from "@/lib/schema";

export function PriceOpenedUp({ product, rates }: { product: Product; rates: GoldRates }) {
  return (
    <section aria-labelledby="price-title" className="py-section">
      <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>Every price, opened up</SectionLabel>
          <h2 id="price-title" className="mt-5 font-display text-heading01 font-light">
            No hidden making. <em className="font-normal text-brand-accent">No guesswork.</em>
          </h2>
          <p className="mt-5 max-w-md text-body01 text-foreground-secondary">
            Every Swarnika piece shows exactly what you pay for: the gold by weight at today&apos;s rate, the stones, the karigar&apos;s making
            charge, the hallmark and the tax. The same numbers go on your invoice.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <PriceBreakdown product={product} rates={rates} eyebrow="Example · sample price" thumbnail className="md:col-span-2" />

          <article className={card} onPointerMove={onGlow}>
            <p className="text-caption02 uppercase text-brand">Hallmark you can check</p>
            <p className="mt-4 font-display text-heading01 tracking-[0.12em]">AB12C3</p>
            <p className="mt-2 text-body02 text-foreground-subtle">Every gold piece carries a 6-digit HUID. Type it into the free BIS Care app to see its purity and origin.</p>
          </article>
          <article className={card} onPointerMove={onGlow}>
            <p className="text-caption02 uppercase text-brand">Certified diamonds</p>
            <p className="mt-4 font-display text-heading01">IGI · GIA</p>
            <p className="mt-2 text-body02 text-foreground-subtle">Every diamond above 0.30 ct comes with its certificate, natural or lab-grown, graded the same way.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
