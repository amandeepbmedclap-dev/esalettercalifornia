import type { Metadata } from "next";
import { getPage } from "@/lib/data";
import { getContent } from "@/content/pages";
import { LOCALE, SITE_NAME } from "@/lib/site";

/** Per-page metadata straight from the SEO Settings tab. */
export function buildMetadata(path: string): Metadata {
  const page = getPage(path);
  const { seo } = page;
  const content = getContent(path);
  const directives = seo.robots.split(",").map((s) => s.trim().toLowerCase());
  const index = !directives.includes("noindex");
  const follow = !directives.includes("nofollow");
  const isArticle = seo.ogType === "article";
  const image = { url: seo.ogImage, width: 1200, height: 630, alt: seo.h1 };

  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: [seo.primaryKeyword, ...seo.secondaryKeywords].filter(Boolean),
    alternates: { canonical: seo.canonical },
    robots: { index, follow, googleBot: { index, follow } },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      url: seo.canonical,
      siteName: SITE_NAME,
      locale: LOCALE.replace("-", "_"),
      images: [image],
      ...(isArticle
        ? {
            type: "article" as const,
            ...(content.datePublished && { publishedTime: content.datePublished }),
            ...(content.dateModified && { modifiedTime: content.dateModified }),
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: seo.twitterCard as "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
      images: [image.url],
    },
  };
}
