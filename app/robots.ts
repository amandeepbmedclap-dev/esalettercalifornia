import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** Rules from the Technical SEO tab. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/_next/static/", "/_next/image"],
      disallow: ["/apply/thank-you/", "/api/", "/_next/", "/preview/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
