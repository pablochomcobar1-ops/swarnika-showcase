import ShinyText from "@/components/reactbits/ShinyText";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { BOOK_HREF } from "@/components/layout/nav";
import { site } from "@/content/site.config";
import { whatsappLink } from "@/lib/whatsapp";

export function BookCta() {
  const { contact } = site;
  return (
    <section aria-labelledby="book-cta-title" className="relative isolate overflow-hidden py-section">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_55%,rgb(201_160_78/0.14),transparent_70%)]" />
      <Reveal className="container-site text-center">
        <p className="text-caption02 uppercase text-brand">Visit the house</p>
        <h2 id="book-cta-title" className="mx-auto mt-6 max-w-3xl font-display text-hero02 font-light">
          Come see it <em className="font-normal"><ShinyText color="#E9CD8E" shineColor="#FFF6DC" speed={3.5} delay={5} shineWidth={30}>in the light.</ShinyText></em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-body01 text-foreground-secondary">
          A private hour in our {contact.location.split(",")[0]} showroom, with chai, the full collection and every price explained. {contact.hours.days}, {contact.hours.open}–{contact.hours.close}.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Button href={BOOK_HREF} size="lg">
            Book a showroom visit
          </Button>
          <Button href={whatsappLink("Hi Swarnika, I'd like to book a showroom visit.")} variant="link" target="_blank" rel="noopener noreferrer">
            Or chat on WhatsApp →
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
