import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { BOOK_HREF } from "@/components/layout/nav";

/**
 * Task 1 shell preview. The real hero (3D diamond, Grainient, gold-rate strip) replaces this in Tasks 5–6.
 */
export default function Home() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pt-20">
      {/* temporary static stand-in for the Grainient (Task 5) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_74%_46%,rgb(201_160_78/0.28),transparent_62%),radial-gradient(70%_80%_at_8%_92%,rgb(110_28_31/0.75),transparent_70%),radial-gradient(50%_50%_at_30%_10%,rgb(58_15_18/0.7),transparent_70%)]"
      />
      <div className="container-site">
        <SectionLabel className="mb-8">Ahmedabad · Kanak &amp; Vajra</SectionLabel>
        <SectionTitle as="h1" size="hero01" className="max-w-[11ch]">
          Gold you can trust. <em className="block">Diamonds you&apos;ll pass&nbsp;on.</em>
        </SectionTitle>
        <p className="mt-8 max-w-md text-body01 text-foreground-subtle">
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
    </section>
  );
}
