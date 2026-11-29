import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Review } from "@/lib/schema";

export function Reviews({ reviews }: { reviews: Review[] }) {
  return (
    <section aria-labelledby="reviews-title" className="py-section">
      <div className="container-site">
        <SectionLabel>In their words</SectionLabel>
        <h2 id="reviews-title" className="mt-5 max-w-2xl font-display text-heading01 font-light">
          Trust, <em className="font-normal text-brand-accent">written down.</em>
        </h2>
        {/* swipes sideways on phones, so it is a focusable, named region (arrow keys scroll it) */}
        <Reveal
          tabIndex={0}
          role="region"
          aria-label="Customer reviews"
          className="-mx-[var(--spacing-gutter)] mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--spacing-gutter)] pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {reviews.map((r) => (
            <figure key={r.name} className="flex w-[82vw] max-w-[380px] shrink-0 snap-start flex-col rounded-card border border-border-subtle bg-background-secondary/50 p-7 md:w-auto md:max-w-none">
              <span aria-hidden="true" className="font-display text-[4rem] leading-none text-brand">
                “
              </span>
              <blockquote className="-mt-4 flex-1 font-display text-heading03 font-light leading-snug">{r.quote}</blockquote>
              <figcaption className="mt-6 flex items-end justify-between gap-3 border-t border-border-subtle pt-4">
                <span>
                  <span className="block text-body02">{r.name}</span>
                  <span className="text-caption01 text-foreground-subtle">{r.context}</span>
                </span>
                <span className="rounded-pill border border-border px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.18em] text-foreground-subtle">Sample review</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
