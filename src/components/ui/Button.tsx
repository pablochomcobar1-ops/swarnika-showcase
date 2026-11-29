import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "gold" | "outline" | "link";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap uppercase transition-[background,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-glint)] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  gold: "rounded-pill bg-[linear-gradient(180deg,#E3C27A,#B8893E)] font-semibold text-background shadow-[0_10px_30px_-12px_rgb(201_160_78/0.7)] hover:shadow-glow hover:-translate-y-px active:translate-y-0",
  outline: "rounded-pill border border-brand text-brand-accent hover:bg-brand hover:text-background",
  link: "border-b border-foreground/30 pb-1.5 text-foreground hover:border-brand hover:text-brand-accent",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-caption01",
  lg: "h-14 px-8 text-caption01",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type ButtonAsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "gold", size = "md", className = "", children } = props;
  const cls = [base, variants[variant], variant === "link" ? "text-caption01" : sizes[size], className].join(" ");
  const magnetic = variant === "link" ? undefined : true;

  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    return (
      <Link href={href} className={cls} data-magnetic={magnetic} {...rest}>
        {children}
      </Link>
    );
  }
  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, type = "button", ...rest } = props;
  return (
    <button type={type} className={cls} data-magnetic={magnetic} {...rest}>
      {children}
    </button>
  );
}
