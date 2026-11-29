"use client";

import Image from "next/image";
import { useState } from "react";
import { CountUpINR } from "@/components/motion/CountUp";
import { glowCard, onGlow } from "@/components/ui/glow";
import { formatINR, formatWeight } from "@/lib/format";
import { priceBreakdown } from "@/lib/pricing";
import type { GoldRates, Product } from "@/lib/schema";

const STONE_LABEL = {
  polki: "Polki (uncut diamonds)",
  kundan: "Kundan stones",
  gemstone: "Gemstones",
} as const;

/**
 * The full price of one piece, line by line, with a natural / lab-grown switch when the piece offers both.
 * Used on the home page (with a thumbnail) and on every piece page.
 */
export function PriceBreakdown({
  product,
  rates,
  eyebrow = "Sample price",
  thumbnail = false,
  className = "",
}: {
  product: Product;
  rates: GoldRates;
  eyebrow?: string;
  thumbnail?: boolean;
  className?: string;
}) {
  const stone = product.stone;
  const hasLab = !!stone?.labGrownPriceInr;
  const [labGrown, setLabGrown] = useState(false);
  const b = priceBreakdown(product, rates, { labGrown });

  const stoneLabel = !stone
    ? ""
    : stone.kind === "diamond"
      ? labGrown
        ? "Lab-grown diamond"
        : "Natural diamond"
      : STONE_LABEL[stone.kind];
  const stoneNote = stone
    ? [stone.carat && `${stone.carat} ct`, stone.cert ? `${stone.cert} certified` : "hand-set"].filter(Boolean).join(" · ")
    : "";

  const rows = [
    {
      label: "Gold value",
      note: `${formatWeight(product.netGoldWeightG)} × ${formatINR(rates[product.metal])}/g (${product.metal})`,
      value: b.goldValue,
    },
    ...(stone ? [{ label: stoneLabel, note: stoneNote, value: b.stoneValue }] : []),
    {
      label: "Making charges",
      note: `${product.makingPct}% of gold value`,
      value: b.making,
    },
    { label: "BIS hallmark", note: "per piece", value: b.hallmark },
    {
      label: "GST",
      note: stone ? "3% on gold, stone and making" : "3% on gold and making",
      value: b.gst,
    },
  ];

  return (
    <article className={`${glowCard} ${className}`} onPointerMove={onGlow} aria-label={`Price breakdown for ${product.name}`}>
      {thumbnail ? (
        <div className="flex items-center gap-5">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-card">
            <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="80px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-caption02 uppercase text-brand">{eyebrow}</p>
            <h3 className="mt-1 font-display text-heading02 leading-tight">{product.name}</h3>
          </div>
        </div>
      ) : (
        <p className="text-caption02 uppercase text-brand">{eyebrow}</p>
      )}

      {hasLab && (
        <div
          role="group"
          aria-label="Diamond type"
          className="mt-6 inline-flex rounded-pill border border-border p-1 text-caption01 uppercase"
        >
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
  );
}
