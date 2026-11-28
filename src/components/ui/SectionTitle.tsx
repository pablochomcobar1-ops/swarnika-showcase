import type { ReactNode } from "react";

type Props = { children: ReactNode; as?: "h1" | "h2" | "h3"; size?: "hero01" | "hero02" | "heading01" | "heading02"; className?: string };

const sizeClass = {
  hero01: "text-hero01",
  hero02: "text-hero02",
  heading01: "text-heading01",
  heading02: "text-heading02",
} as const;

/** Cormorant display heading. Wrap the emotional phrase in <em> for the light-gold italic. */
export function SectionTitle({ children, as: Tag = "h2", size = "heading01", className = "" }: Props) {
  return (
    <Tag
      className={[
        "font-display font-light tracking-[-0.01em] text-balance",
        "[&_em]:font-normal [&_em]:text-brand-accent",
        sizeClass[size],
        className,
      ].join(" ")}
    >
      {children}
    </Tag>
  );
}
