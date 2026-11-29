import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Tiro_Devanagari_Hindi } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Grainient } from "@/components/background/Grainient";
import { Intro } from "@/components/layout/Intro";
import { Cursor } from "@/components/layout/Cursor";
import { INTRO_HEAD_SCRIPT } from "@/components/layout/intro-flag";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari", "latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Swarnika · Gold you can trust. Diamonds you'll pass on.",
    template: "%s · Swarnika",
  },
  description:
    "Swarnika is an Ahmedabad jewellery house for heirloom bridal gold (Kanak) and modern diamonds (Vajra), with every price opened up. A design demo by BSX Agency.",
  applicationName: "Swarnika",
  authors: [{ name: "BSX Agency" }],
  creator: "BSX Agency",
  openGraph: { type: "website", siteName: "Swarnika", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0E0B09",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${tiro.variable}`}
      // the head script may add data-intro before React hydrates
      suppressHydrationWarning
    >
      <head>
        {/* decides before first paint whether the opening intro plays (first visit only) */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-brand focus:px-5 focus:py-3 focus:text-background"
        >
          Skip to content
        </a>
        <Intro />
        <SmoothScroll />
        <Grainient />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
