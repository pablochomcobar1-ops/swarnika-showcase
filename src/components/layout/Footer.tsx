import Link from "next/link";
import { LogoSheen } from "@/components/brand/LogoSheen";
import { NAV_LINKS } from "./nav";
import { site } from "@/content/site.config";

export function Footer() {
  const year = 2026;
  const { contact, brand } = site;
  return (
    <footer className="relative border-t border-border-subtle bg-background">
      <div className="container-site grid gap-12 py-section md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <LogoSheen size={56} />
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
            <li>{contact.location}</li>
            <li>
              {contact.hours.days} · {contact.hours.open}–{contact.hours.close}
            </li>
            <li>
              <a href={`tel:${contact.phoneTel}`} className="transition-colors hover:text-foreground">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-foreground">
                {contact.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="container-site flex flex-col gap-3 border-t border-border-subtle py-6 text-caption01 text-foreground-subtle md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {brand.name}. {brand.demoNotice}
        </p>
        <p>
          Designed &amp; built by <span className="text-foreground-secondary">BSX Agency</span>
        </p>
      </div>
    </footer>
  );
}
