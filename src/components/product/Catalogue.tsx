"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { Flip } from "gsap/Flip";
import { gsap } from "@/components/motion/gsap";
import { applyFilters, filtersToSearch, hasFilters, LABELS, parseFilters, type FilterKey, type Filters } from "@/lib/filters";
import { ProductCard } from "./ProductCard";
import type { CatalogueItem } from "./types";

gsap.registerPlugin(Flip);

const SELECTS: { key: Exclude<FilterKey, "collection">; label: string; all: string }[] = [
  { key: "category", label: "Category", all: "All" },
  { key: "metal", label: "Metal", all: "All" },
  { key: "occasion", label: "Occasion", all: "All" },
];

/** Pure view: used both as the static (no-JS / prerender) version and by the interactive one. */
export function CatalogueView({ items, filters, onChange }: { items: CatalogueItem[]; filters: Filters; onChange?: (f: Filters) => void }) {
  const shown = applyFilters(items, filters);
  const set = (key: FilterKey, value: string | undefined) => onChange?.({ ...filters, [key]: value || undefined });

  return (
    <>
      <div className="sticky top-20 z-30 border-y border-border-subtle bg-background/80 backdrop-blur-md">
        <div className="container-site flex flex-col gap-4 py-4 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Collection" className="flex flex-wrap gap-2">
            {([undefined, "kanak", "vajra"] as const).map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={filters.collection === c}
                onClick={() => set("collection", c)}
                disabled={!onChange}
                className="rounded-pill border border-border px-4 py-2 text-caption01 uppercase transition-colors duration-300 hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-background disabled:opacity-100"
              >
                {c ? LABELS.collection[c].split(" · ")[0] : "All pieces"}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 sm:flex sm:items-end sm:gap-3">
            {SELECTS.map(({ key, label, all }) => (
              <label key={key} className="flex min-w-0 flex-col gap-1.5">
                <span className="text-caption02 uppercase text-foreground-subtle">{label}</span>
                <select
                  value={filters[key] ?? ""}
                  onChange={(e) => set(key, e.target.value)}
                  disabled={!onChange}
                  className="select-gold h-10 w-full min-w-0 truncate rounded-pill border border-border bg-background-tertiary pl-3 pr-8 text-body02 text-foreground sm:w-44"
                >
                  <option value="">{all}</option>
                  {Object.entries(LABELS[key]).map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="container-site py-10">
        <div className="mb-6 flex items-center justify-between gap-4 text-caption01 uppercase text-foreground-subtle">
          <p aria-live="polite" data-testid="result-count">
            {shown.length} {shown.length === 1 ? "piece" : "pieces"}
          </p>
          {hasFilters(filters) && onChange && (
            <button type="button" onClick={() => onChange({})} className="text-brand-accent underline-offset-4 hover:underline">
              Clear filters
            </button>
          )}
        </div>

        {shown.length > 0 ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
            {shown.map((item, i) => (
              <li key={item.slug} data-flip-id={item.slug} data-flip-card>
                <ProductCard item={item} priority={i < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-md py-20 text-center">
            <p className="font-display text-heading02 font-light">No pieces match these filters.</p>
            <p className="mt-3 text-body02 text-foreground-subtle">Try a different metal or occasion, or see everything again.</p>
            {onChange && (
              <button type="button" onClick={() => onChange({})} className="mt-8 rounded-pill border border-brand px-6 py-3 text-caption01 uppercase text-brand-accent hover:bg-brand hover:text-background">
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

/** Interactive catalogue: filters live in the URL; cards reshuffle with GSAP Flip. */
export function Catalogue({ items }: { items: CatalogueItem[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const filters = parseFilters(params);
  const flipState = useRef<Flip.FlipState | null>(null);
  const key = filtersToSearch(filters);

  useLayoutEffect(() => {
    const state = flipState.current;
    flipState.current = null;
    if (!state || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(state, {
      targets: "[data-flip-card]",
      duration: 0.7,
      ease: "expo.out",
      scale: true,
      absolute: false, // cards stay in the layout while they glide, so the page never collapses
      stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" }),
    });
  }, [key]);

  const onChange = (next: Filters) => {
    flipState.current = Flip.getState("[data-flip-card]");
    router.replace(`/products${filtersToSearch(next)}`, { scroll: false });
  };

  return <CatalogueView items={items} filters={filters} onChange={onChange} />;
}
