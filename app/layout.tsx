import type { Metadata } from "next";
import localFont from "next/font/local";
import { ConsentBanner } from "@/components/site/consent-banner";
import { JsonLd } from "@/components/site/json-ld";
import { MotionProvider } from "@/components/site/motion-provider";
import { getGlobalSchemas } from "@/lib/jsonld";
import { REVEAL_SCRIPT } from "@/lib/reveal-script";
import { LOCALE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Self-hosted locally via next/font/local for deterministic offline/CI builds.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

const gentium = localFont({
  src: [
    { path: "./fonts/gentium-plus-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/gentium-plus-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/gentium-plus-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/gentium-plus-700-italic.woff2", weight: "700", style: "italic" },
  ],
  display: "swap",
  // Only the italic accent words use this face: don't let four serif files
  // compete with the CSS, Inter and the hero image on first load.
  preload: false,
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={LOCALE}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${gentium.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-[#0A0A0A] selection:bg-[#F9B649] selection:text-[#0A0A0A]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#0A0A0A] focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        {getGlobalSchemas().map(({ entity, data }) => (
          <JsonLd key={entity} data={data} />
        ))}
        <MotionProvider>
          <div className="flex min-h-full flex-1 flex-col">{children}</div>
        </MotionProvider>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        <ConsentBanner />
      </body>
    </html>
  );
}
