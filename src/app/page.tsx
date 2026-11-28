import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { BOOK_HREF } from "@/components/layout/nav";
import { GoldRateStrip } from "@/components/ui/GoldRateStrip";

/**
 * Hero shell. Task 6 adds the 3D diamond, SplitText reveal and ShinyText.
 */
export default function Home() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pt-20 pb-24">
      <div className="container-site relative isolate">
        {/* soft kohl halo keeps body text at WCAG AA over the moving background on phones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -inset-y-12 -z-10 bg-[linear-gradient(to_bottom,transparent,rgb(14_11_9/0.5)_22%,rgb(14_11_9/0.5)_80%,transparent)] lg:hidden"
        />
        <SectionLabel className="mb-8">Ahmedabad · Kanak &amp; Vajra</SectionLabel>
        <SectionTitle as="h1" size="hero01" className="max-w-[11ch]">
          Gold you can trust. <em className="block">Diamonds you&apos;ll pass&nbsp;on.</em>
        </SectionTitle>
        <p className="mt-8 max-w-md text-body01 text-foreground-secondary">
          Heirloom bridal gold and modern diamonds, with every price opened up: gold value, making, GST
          and hallmark, side by side.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Button href={BOOK_HREF} size="lg">
            Book a showroom visit
          </Button>
          <Button href="/products" variant="link">
            Explore collections →
          </Button>
        </div>
      </div>
      <GoldRateStrip className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
