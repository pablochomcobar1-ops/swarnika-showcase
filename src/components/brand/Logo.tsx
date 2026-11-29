import Link from "next/link";

export const SYMBOL_PATH = "M165.67 132.67Q174.26 139.81 180.18 148.62Q187.15 159 187.15 173.88Q187.15 190 178.78 202.25Q170.41 214.49 155.69 221.47Q140.96 228.44 121.12 228.44Q112.75 228.44 103.61 226.89Q94.46 225.34 86.56 222.55Q78.65 219.76 73.69 216.66Q72.46 215.73 71.68 214.49Q70.9 213.25 70.6 210.77L68.74 163.96Q68.59 163.24 68.88 162.82Q69.22 162.34 70.13 162.26Q71.83 162.1 72.14 163.34Q75.86 172.64 80.98 183.03Q86.1 193.41 92.92 202.09Q99.74 210.77 108.57 216.19Q117.4 221.62 128.88 221.62Q136.93 221.62 144.07 218.83Q151.2 216.04 155.85 209.06Q160.49 202.09 160.49 190Q160.49 175.43 153.83 165.04Q150.47 159.8 146.19 155.23ZM97.25 64.14Q97.25 76.23 103.46 85.07Q107.15 90.34 112.12 95H101.27L86.13 110.15Q81.82 105.67 78.5 100.57Q72.14 90.8 72.14 76.85Q72.14 59.8 81.44 48.95Q90.75 38.1 105.16 32.83Q119.57 27.56 134.76 27.56Q144.99 27.56 155.53 29.42Q166.07 31.28 173.51 34.69Q176.3 35.62 177.23 37.17Q178.16 38.72 178.16 40.58L178.79 82.43Q178.79 83.67 177.39 83.98Q175.99 84.29 175.38 83.36Q173.82 78.71 170.72 70.49Q167.62 62.28 162.04 53.91Q156.46 45.54 148.1 39.65Q139.73 33.76 127.63 33.76Q118.33 33.76 111.51 37.48Q104.69 41.2 100.97 47.86Q97.25 54.53 97.25 64.14ZM111.57 123.8H138.43L125 160.73ZM121.69 162.17 88.55 123.8H107.74ZM161.45 123.8 128.31 162.17 142.26 123.8ZM116.8 104H133.2L133.2 104.05L133.21 104.23L133.24 104.4L133.29 104.57L138.5 120.2H111.5L116.71 104.57L116.76 104.4L116.79 104.23L116.8 104.05ZM105 104H113.1L107.7 120.2H88.8ZM145 104 161.2 120.2H142.3L136.9 104Z";

type MarkProps = { size?: number; className?: string; title?: string };

/** The Diamond S symbol. Colour comes from currentColor (defaults to brand gold via className). */
export function LogoMark({ size = 40, className = "text-brand", title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path fill="currentColor" d={SYMBOL_PATH} />
    </svg>
  );
}

/** Horizontal lockup: symbol + SWARNIKA wordmark + Devanagari, linking home. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      <LogoMark size={42} />
      <span className="flex flex-col items-center leading-none">
        <span className="font-display text-[1.2rem] font-medium tracking-[0.32em] text-foreground">
          SWARNIKA
        </span>
        <span lang="hi" className="mt-1 font-deva text-[0.72rem] text-foreground-subtle">
          स्वर्णिका
        </span>
      </span>
      {/* the visible name is the link text; this adds where it goes (label-in-name stays true) */}
      <span className="sr-only">, home</span>
    </Link>
  );
}
