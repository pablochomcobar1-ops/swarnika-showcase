import type { ReactNode } from "react";

/** Small gold caps label with a leading hairline, e.g. "01 — COLLECTION". */
export function SectionLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3.5 text-caption02 uppercase text-brand ${className}`}>
      <span aria-hidden="true" className="h-px w-11 bg-brand" />
      {children}
    </p>
  );
}
