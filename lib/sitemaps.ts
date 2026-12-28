import { pages, type SitePage } from "@/lib/data";
import { getContent } from "@/content/pages";
import { absoluteUrl } from "@/lib/site";

/** One XML sitemap per silo, per the Technical SEO tab, plus one for the blog. */
export const SITEMAP_GROUPS = ["esa", "psd", "housing", "travel", "locations", "blog", "core"] as const;
export type SitemapGroup = (typeof SITEMAP_GROUPS)[number];

function groupOf(page: SitePage): SitemapGroup {
  if (page.path.startsWith("/blog/")) return "blog"; // blog index + posts
  if (/^Silo 1 |^Silo 3 /.test(page.silo)) return "esa"; // ESA letters + qualifying conditions
  if (/^Silo 2 /.test(page.silo)) return "psd";
  if (/^Silo 4 /.test(page.silo)) return "housing";
  if (/^Silo 5 /.test(page.silo)) return "travel";
  if (/^Silo 6 /.test(page.silo)) return "locations";
  return "core"; // home, bridge, how it works, about, utility, legal
}

/** Pages for a sitemap: "In XML sitemap" = Yes and indexable (noindex excluded). */
export const sitemapPages = (group: SitemapGroup) =>
  pages.filter((p) => p.seo.inSitemap && p.indexable && groupOf(p) === group);

const xmlEscape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function urlsetXml(group: SitemapGroup) {
  const urls = sitemapPages(group).map((p) => {
    const lastmod = getContent(p.path).dateModified;
    return [
      "  <url>",
      `    <loc>${xmlEscape(p.seo.canonical)}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      p.seo.changefreq ? `    <changefreq>${p.seo.changefreq}</changefreq>` : null,
      p.seo.sitemapPriority != null
        ? `    <priority>${p.seo.sitemapPriority.toFixed(1)}</priority>`
        : null,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export function sitemapIndexXml() {
  const items = SITEMAP_GROUPS.filter((g) => sitemapPages(g).length).map((g) => {
    const dates = sitemapPages(g)
      .map((p) => getContent(p.path).dateModified)
      .filter((d): d is string => Boolean(d))
      .sort();
    const lastmod = dates.at(-1);
    return [
      "  <sitemap>",
      `    <loc>${absoluteUrl(`/sitemaps/${g}.xml`)}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      "  </sitemap>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join("\n")}\n</sitemapindex>\n`;
}

export const xmlResponse = (body: string) =>
  new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
