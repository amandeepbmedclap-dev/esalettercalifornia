import { sitemapIndexXml, xmlResponse } from "@/lib/sitemaps";

/** /sitemap.xml: sitemap index pointing at one sitemap per silo. */
export function GET() {
  return xmlResponse(sitemapIndexXml());
}
