import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { NAV_LINKS } from "./nav";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative border-t border-border-subtle bg-background">
      <div className="container-site grid gap-12 py-section md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <LogoMark size={56} />
          <p className="mt-6 max-w-sm font-display text-heading02 font-light leading-snug">
            Gold you can trust.{" "}
            <em className="text-brand-accent">Diamonds you&apos;ll pass on.</em>
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-caption02 uppercase text-brand">Explore</h2>
          <ul className="mt-5 space-y-3 text-body02 text-foreground-secondary">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="transition-colors hover:text-foreground">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className="text-caption02 uppercase text-brand">Showroom</h2>
          <ul className="mt-5 space-y-3 text-body02 text-foreground-secondary">
            <li>CG Road, Ahmedabad, Gujarat</li>
            <li>Mon–Sun · 11:00–20:30</li>
            <li>
              <a href="tel:+919876543210" className="transition-colors hover:text-foreground">
                +91 98765 43210
              </a>
            </li>
            <li>
              <a href="mailto:hello@swarnika.example" className="transition-colors hover:text-foreground">
                hello@swarnika.example
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="container-site flex flex-col gap-3 border-t border-border-subtle py-6 text-caption01 text-foreground-subtle md:flex-row md:items-center md:justify-between">
        <p>© {year} Swarnika. Swarnika is a fictional brand created as a design demo.</p>
        <p>
          Designed &amp; built by <span className="text-foreground-secondary">BSX Agency</span>
        </p>
      </div>
    </footer>
  );
}
