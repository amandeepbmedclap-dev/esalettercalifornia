import { blogPosts, getPage, pages, siloLabel, type SitePage } from "@/lib/data";
import { SITE_NAME } from "@/lib/site";

const line = (p: SitePage) => `- [${p.seo.title}](${p.seo.canonical}): ${p.seo.description}`;

/**
 * /llms.txt (https://llmstxt.org): every indexable page, grouped by section.
 * Built from the same data as the XML sitemaps, so new pages and blog posts
 * appear in both without a separate edit.
 */
export function GET() {
  const isBlog = (p: SitePage) => p.path.startsWith("/blog/");
  const groups = new Map<string, SitePage[]>();
  for (const p of pages.filter((p) => p.indexable && p.seo.inSitemap && !isBlog(p))) {
    const label = siloLabel(p.silo);
    groups.set(label, [...(groups.get(label) ?? []), p]);
  }

  const body = [
    `# ${SITE_NAME}`,
    `> ${getPage("/").seo.description}`,
    ["## Blog", ...[getPage("/blog/"), ...blogPosts.map((b) => b.page)].map(line)].join("\n"),
    ...[...groups].map(([label, items]) => [`## ${label}`, ...items.map(line)].join("\n")),
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
