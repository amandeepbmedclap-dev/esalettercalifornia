import { SITEMAP_GROUPS, urlsetXml, xmlResponse, type SitemapGroup } from "@/lib/sitemaps";

/** /sitemaps/{esa,psd,housing,travel,locations,blog,core}.xml */
export async function generateStaticParams() {
  return SITEMAP_GROUPS.map((g) => ({ file: `${g}.xml` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/sitemaps/[file]">) {
  const { file } = await params;
  const group = file.replace(/\.xml$/, "") as SitemapGroup;
  if (!file.endsWith(".xml") || !SITEMAP_GROUPS.includes(group)) {
    return new Response("Not found", { status: 404 });
  }
  return xmlResponse(urlsetXml(group));
}
