import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { formatINR } from "@/lib/format";
import type { CatalogueItem } from "./types";

export function ProductCard({ item, priority = false }: { item: CatalogueItem; priority?: boolean }) {
  return (
    <Link href={`/products/${item.slug}`} className="group block" data-cursor="View">
      <ViewTransition name={`piece-${item.slug}`} share="morph">
        <div className="glare relative aspect-[4/5] overflow-hidden rounded-card border border-border-subtle bg-background-secondary">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 48vw"
            className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-pill bg-background/70 px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.18em] text-brand-accent backdrop-blur-sm">
            {item.collection === "kanak" ? "Kanak" : "Vajra"}
          </span>
        </div>
      </ViewTransition>
      <div className="mt-3 sm:mt-4">
        <h3 className="font-display text-body01 leading-snug transition-colors group-hover:text-brand-accent sm:text-heading03">
          {item.name}
        </h3>
        <p className="mt-1 text-caption01 text-foreground-subtle">
          {item.metal} gold · <span className="tabular text-foreground-secondary">{formatINR(item.total)}</span>
          {item.labGrownTotal && <span className="hidden sm:inline"> · lab-grown {formatINR(item.labGrownTotal)}</span>}
        </p>
      </div>
    </Link>
  );
}
