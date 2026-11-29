import { site } from "@/content/site.config";
import { formatINR } from "@/lib/format";

const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });

/** "Today's gold rate" strip. Always labelled as sample data. */
export function GoldRateStrip({ className = "" }: { className?: string }) {
  const { rates } = site;
  const items = (["22K", "24K", "18K"] as const).map((k) => ({ k, v: `${formatINR(rates[k])}/g` }));
  return (
    <div
      role="region"
      aria-label="Today's gold rate (sample)"
      className={[
        "border-t border-border-subtle bg-background/55 backdrop-blur-md",
        "text-caption01 uppercase text-foreground-subtle",
        className,
      ].join(" ")}
    >
      {/* scrolls sideways on phones, so it can take keyboard focus (arrow keys scroll it) */}
      <div tabIndex={0} className="container-site flex items-center gap-6 overflow-x-auto py-4 whitespace-nowrap [scrollbar-width:none] md:gap-12">
        <span className="flex items-center gap-2 text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_var(--color-brand)]" />
          Today&apos;s gold rate
        </span>
        {items.map(({ k, v }) => (
          <span key={k}>
            {k} <b className="tabular font-semibold tracking-[0.06em] text-foreground">{v}</b>
          </span>
        ))}
        <span>Sample rates · {time.format(new Date(rates.updatedAt))}</span>
      </div>
    </div>
  );
}
