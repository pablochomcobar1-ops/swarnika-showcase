import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GoldRateStrip } from "@/components/ui/GoldRateStrip";
import { BOOK_HREF } from "@/components/layout/nav";
import { HeroHeadline } from "./HeroHeadline";
import { HeroStage } from "./HeroStage";

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative flex min-h-svh flex-col pt-20">
      <div className="container-site grid flex-1 items-center gap-2 py-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-10">
        <div className="relative isolate order-2 lg:order-1">
          {/* soft kohl band keeps body text at WCAG AA over the moving background on phones */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -inset-y-12 -z-10 bg-[linear-gradient(to_bottom,transparent,rgb(14_11_9/0.5)_22%,rgb(14_11_9/0.5)_80%,transparent)] lg:hidden"
          />
          <SectionLabel className="mb-6 lg:mb-8" >Ahmedabad · Kanak &amp; Vajra</SectionLabel>
          <HeroHeadline />
          <p data-fade className="mt-6 max-w-md text-body01 text-foreground-secondary lg:mt-8">
            Heirloom bridal gold and modern diamonds, with every price opened up: gold value, making, GST and hallmark, side by side.
          </p>
          <div data-fade className="mt-8 flex flex-wrap items-center gap-6 lg:mt-10">
            <Button href={BOOK_HREF} size="lg">
              Book a showroom visit
            </Button>
            <Button href="/products" variant="link">
              Explore collections →
            </Button>
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <HeroStage />
          <p className="mt-2 hidden text-center text-caption01 uppercase leading-relaxed text-foreground-subtle lg:block">
            <span className="block font-display text-heading03 normal-case tracking-normal text-brand-accent">Vajra Solitaire, 1.02 ct</span>
            Lab-grown or natural · IGI certified
          </p>
        </div>
      </div>
      <GoldRateStrip />
    </section>
  );
}
