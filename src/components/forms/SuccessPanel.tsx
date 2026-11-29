"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Shown after a form is filled in. Takes focus so screen readers announce it, and says plainly that nothing was sent. */
export function SuccessPanel({ title, children, actions }: { title: string; children: ReactNode; actions: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);
  const id = `ok-${title.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <section aria-labelledby={id} className="animate-[fade-up_600ms_var(--ease-silk)_both]">
      <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full border border-brand/60 text-brand-accent">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <h3 ref={ref} id={id} tabIndex={-1} className="mt-6 font-display text-heading01 font-light outline-none">
        {title}
      </h3>
      <div className="mt-6">{children}</div>
      <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
      <p className="mt-6 max-w-md text-caption01 normal-case tracking-normal text-foreground-subtle">
        This is a demo website, so nothing has been sent or stored. The button opens your app with everything typed out; nothing goes
        until you press Send there.
      </p>
    </section>
  );
}
