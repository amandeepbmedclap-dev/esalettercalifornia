import type { Metadata } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/site/json-ld";
import { getGlobalSchemas } from "@/lib/jsonld";
import { REVEAL_SCRIPT } from "@/lib/reveal-script";
import { ANALYTICS_SCRIPT } from "@/lib/analytics-script";
import { LOCALE, SITE_NAME, SITE_URL, GOOGLE_SITE_VERIFICATION } from "@/lib/site";
import "./globals.css";

// Self-hosted locally via next/font/local for deterministic offline/CI builds.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

// Gentium is only used for the italic accent words that end every page heading
// ("in California"), so ship that one face and preload it: the heading is often
// the largest paint, and a late serif swap was pushing LCP back.
const gentium = localFont({
  src: "./fonts/gentium-plus-400-italic.woff2",
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  applicationName: SITE_NAME,
  formatDetection: { telephone: false },
  verification: { google: GOOGLE_SITE_VERIFICATION },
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
        <div className="flex min-h-full flex-1 flex-col">{children}</div>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: ANALYTICS_SCRIPT }} />
      </body>
    </html>
  );
}
