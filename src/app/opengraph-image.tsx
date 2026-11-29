import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SYMBOL_PATH } from "@/components/brand/Logo";

export const alt = "Swarnika: gold you can trust, diamonds you'll pass on. A round brilliant diamond on a dark velvet background.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (p: string) => readFile(join(process.cwd(), "assets", p));
// read once at build time (module level, as in the Next docs) so the image is generated statically
const [light, italic, manrope, diamond] = await Promise.all([
  asset("og-fonts/Cormorant-Light.ttf"),
  asset("og-fonts/Cormorant-Italic.ttf"),
  asset("og-fonts/Manrope-Medium.ttf"),
  asset("og-diamond.jpg"),
]);

/** The link preview for WhatsApp, LinkedIn, X, etc. Built once at build time. */
export default async function Image() {
  const symbol = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#C9A04E" d="${SYMBOL_PATH}"/></svg>`,
  )}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0E0B09", color: "#F3EBDD" }}>
        {/* the ThreeRT diamond render, fading into the page colour on its left */}
        <img src={`data:image/jpeg;base64,${diamond.toString("base64")}`} width={630} height={630} alt="" style={{ position: "absolute", right: -40, top: 0 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, #0E0B09 0%, #0E0B09 46%, rgba(14,11,9,0) 70%)" }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", backgroundImage: "radial-gradient(70% 90% at 0% 100%, rgba(110,28,31,0.55) 0%, rgba(110,28,31,0) 70%)" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 800, height: 630 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={symbol} width={60} height={60} alt="" />
            <div style={{ fontFamily: "Cormorant", fontSize: 32, letterSpacing: 10 }}>SWARNIKA</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Cormorant", fontSize: 66, lineHeight: 1.02 }}>Gold you can trust.</div>
            <div style={{ fontFamily: "Cormorant Italic", fontSize: 66, lineHeight: 1.1, color: "#E9CD8E" }}>Diamonds you&apos;ll pass on.</div>
            <div style={{ marginTop: 26, fontFamily: "Manrope", fontSize: 21, color: "#CFC3B2" }}>Bridal gold and certified diamonds, every price opened up.</div>
          </div>
          <div style={{ fontFamily: "Manrope", fontSize: 15, letterSpacing: 4, color: "#C9A04E" }}>CG ROAD · AHMEDABAD</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: light, style: "normal", weight: 300 },
        { name: "Cormorant Italic", data: italic, style: "italic", weight: 400 },
        { name: "Manrope", data: manrope, style: "normal", weight: 500 },
      ],
    },
  );
}
