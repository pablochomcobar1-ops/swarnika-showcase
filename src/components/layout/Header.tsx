"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { BOOK_HREF, NAV_LINKS } from "./nav";

export function Header() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // Solid backdrop once the visitor scrolls past the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50",
        "transition-[background-color,border-color,backdrop-filter] duration-500 ease-[var(--ease-glint)]",
        scrolled
          ? "border-b border-border-subtle bg-background/70 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={[
                    "relative py-2 text-caption01 uppercase transition-colors duration-300",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brand",
                    "after:transition-transform after:duration-500 after:ease-[var(--ease-silk)] hover:after:scale-x-100",
                    isActive(l.href)
                      ? "text-foreground after:scale-x-100"
                      : "text-foreground-subtle hover:text-foreground",
                  ].join(" ")}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* wrapper controls visibility so it never fights the button's own display class */}
          <div className="hidden sm:block">
            <Button href={BOOK_HREF} variant="outline">
              Book a Visit
            </Button>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="grid size-11 place-items-center rounded-pill border border-border text-foreground lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu: native <dialog> gives focus trapping and Esc-to-close for free */}
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-background text-foreground backdrop:bg-background/80"
      >
        <div className="container-site flex h-20 items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="grid size-11 place-items-center rounded-pill border border-border"
            aria-label="Close menu"
          >
            <span aria-hidden="true" className="relative block size-4">
              <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav aria-label="Mobile" className="container-site mt-10">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} className="border-b border-border-subtle">
                <Link
                  href={l.href}
                  onClick={() => dialogRef.current?.close()}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="flex items-baseline justify-between py-5 font-display text-heading01 font-light"
                >
                  {l.label}
                  <span className="font-sans text-caption02 text-brand">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Button href={BOOK_HREF} variant="gold" size="lg" className="mt-10 w-full">
            Book a showroom visit
          </Button>
        </nav>
      </dialog>
    </header>
  );
}
