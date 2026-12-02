import type { Metadata, Viewport } from "next";
import "./globals.css";

/**
 * Fonts are linked rather than fetched at build time.
 *
 * `next/font/google` inlines the faces by downloading them during the build, which makes the
 * build depend on reaching Google's servers. A plain stylesheet link moves that dependency to
 * the viewer's browser and keeps the build reproducible in a sealed environment; the CSS
 * variables below carry real fallback stacks so the page is never unstyled while faces load.
 */
const FONT_HREF =
  "https://fonts.googleapis.com/css2?" +
  "family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700" +
  "&family=Inter:wght@300..600" +
  "&family=JetBrains+Mono:wght@400;500" +
  "&display=swap";

export const metadata: Metadata = {
  title: "PRAMANA — the year your keys break, computed",
  description:
    "A cryptographic resource-estimation and migration-triage engine. PRAMANA computes per-asset quantum break years by synthesising the attack circuit and costing the error correction, reproducing five published papers through its production path.",
  keywords: [
    "post-quantum cryptography",
    "quantum resource estimation",
    "Shor's algorithm",
    "surface code",
    "ML-KEM",
    "cryptographic migration",
    "Mosca inequality",
  ],
  openGraph: {
    title: "PRAMANA — the year your keys break, computed",
    description:
      "Per-asset quantum break years from circuit synthesis and fault-tolerance costing. Five papers reproduced, 267 tests passing.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONT_HREF} />
        {/*
          Scroll reveals are rendered hidden and animated in by script. Without script
          that leaves a blank page, so the no-script path pins them visible instead:
          the content is the point, the animation is not.
        */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
