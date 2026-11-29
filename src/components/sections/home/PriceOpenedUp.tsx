"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { CountUpINR } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { formatWeight } from "@/lib/format";
import { priceBreakdown } from "@/lib/pricing";
import type { GoldRates, Product } from "@/lib/schema";
import { formatINR } from "@/lib/format";

/** Cursor-following edge light on cards (desktop pointers only; CSS does the drawing). */
function onGlow(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
}

const card =
  "relative overflow-hidden rounded-card border border-border-subtle bg-background-secondary/70 p-6 backdrop-blur-sm md:p-8 " +
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 " +
  "before:bg-[radial-gradient(260px_circle_at_var(--gx)_var(--gy),rgb(201_160_78/0.16),transparent_70%)] hover:before:opacity-100";

export function PriceOpenedUp({ product, rates }: { product: Product; rates: GoldRates }) {
  const hasLab = !!product.stone?.labGrownPriceInr;
  const [labGrown, setLabGrown] = useState(false);
  const b = priceBreakdown(product, rates, { labGrown });
  const rate = rates[product.metal];

  const rows = [
    { label: "Gold value", note: `${formatWeight(product.netGoldWeightG)} × ${formatINR(rate)}/g (${product.metal})`, value: b.goldValue },
    ...(product.stone ? [{ label: labGrown ? "Lab-grown diamond" : "Natural diamond", note: `${product.stone.carat} ct · ${product.stone.cert ?? "certified"}`, value: b.stoneValue }] : []),
    { label: "Making charges", note: `${product.makingPct}% of gold value`, value: b.making },
    { label: "BIS hallmark", note: "per piece", value: b.hallmark },
    { label: "GST", note: "3% on gold, stone and making", value: b.gst },
  ];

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
          {/* the breakdown */}
          <article className={`${card} md:col-span-2`} onPointerMove={onGlow}>
            <div className="flex items-center gap-5">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-card">
                <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-caption02 uppercase text-brand">Example · sample price</p>
                <h3 className="mt-1 font-display text-heading02 leading-tight">{product.name}</h3>
              </div>
            </div>

            {hasLab && (
              <div role="group" aria-label="Diamond type" className="mt-6 inline-flex rounded-pill border border-border p-1 text-caption01 uppercase">
                {[false, true].map((lg) => (
                  <button
                    key={String(lg)}
                    type="button"
                    aria-pressed={labGrown === lg}
                    onClick={() => setLabGrown(lg)}
                    className="rounded-pill px-4 py-2 transition-colors duration-300 aria-pressed:bg-brand aria-pressed:text-background aria-[pressed=false]:text-foreground-subtle aria-[pressed=false]:hover:text-foreground"
                  >
                    {lg ? "Lab-grown" : "Natural"}
                  </button>
                ))}
              </div>
            )}

            <dl className="mt-6">
              {rows.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-4 border-b border-border-subtle py-3.5">
                  <dt>
                    <span className="text-body02">{r.label}</span>
                    <span className="block text-caption01 text-foreground-subtle">{r.note}</span>
                  </dt>
                  <dd className="text-body01 font-medium">
                    <CountUpINR value={r.value} />
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 pt-5">
                <dt className="text-caption01 uppercase text-brand">You pay</dt>
                <dd className="font-display text-heading01 text-brand-accent" aria-live="polite" data-testid="price-total">
                  <CountUpINR value={b.total} />
                </dd>
              </div>
            </dl>
          </article>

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
