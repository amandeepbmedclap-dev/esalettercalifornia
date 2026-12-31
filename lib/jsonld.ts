/**
 * Resolves the sheet's ready-made JSON-LD into publishable structured data.
 *
 * The sheet ships [BRACKETED] placeholders ("do not publish with brackets").
 * Each one is either filled from a real source or the property is dropped:
 *  - FAQPage      -> rebuilt from answered FAQs only (matches visible text)
 *  - HowTo steps  -> steps without written text are dropped
 *  - [YYYY-MM-DD] -> dates from content/pages.tsx
 *  - [CONFIRM]    -> business details from lib/site.ts
 *  - license no.  -> only once business.physician.licenseVerified is true
 */
import pageJsonLd from "@/data/sheet/page-jsonld.json";
import globalSchema from "@/data/sheet/global-schema.json";
import howToStepsJson from "@/data/howto-steps.json";
import { blogPosts, findBlogPost, getPublishedFaqs, type BlogPost } from "@/lib/data";
import { getContent } from "@/content/pages";
import { absoluteUrl, business } from "@/lib/site";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Node = { [k: string]: Json };

const PLACEHOLDER = /\[[^\]]+\]/;
const graphs = pageJsonLd as unknown as Record<string, { "@graph": Node[] }>;
const howToSteps = howToStepsJson as Record<
  string,
  { name?: string; steps: { name: string; text: string }[] }
>;

/** Removes any property/array item still holding a [PLACEHOLDER]. */
function stripPlaceholders(value: Json): Json | undefined {
  if (typeof value === "string") return PLACEHOLDER.test(value) ? undefined : value;
  if (Array.isArray(value)) {
    const items = value
      .map(stripPlaceholders)
      .filter((v): v is Json => v !== undefined);
    return items.length ? items : undefined;
  }
  if (value && typeof value === "object") {
    const out: Node = {};
    for (const [k, v] of Object.entries(value)) {
      const r = stripPlaceholders(v);
      if (r !== undefined) out[k] = r;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return value;
}

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

function fillConfirmed(node: Node) {
  if (node.contactPoint && typeof node.contactPoint === "object") {
    const cp = node.contactPoint as Node;
    if (business.email) cp.email = business.email;
    if (business.telephone) cp.telephone = business.telephone;
  }
  if ("telephone" in node && business.telephone) node.telephone = business.telephone;
  if (node.identifier && typeof node.identifier === "object") {
    if (business.physician.licenseVerified)
      (node.identifier as Node).value = business.physician.licenseNumber;
    else delete node.identifier; // unverified license number is not published
  }
  const catalog = node.hasOfferCatalog as Node | undefined;
  if (catalog && Array.isArray(catalog.itemListElement)) {
    for (const offer of catalog.itemListElement as Node[]) {
      const price = business.prices[String(offer.name)];
      if (price) offer.price = price;
    }
    const listed = new Set((catalog.itemListElement as Node[]).map((o) => String(o.name)));
    for (const [name, price] of Object.entries(business.prices)) {
      if (price && !listed.has(name))
        (catalog.itemListElement as Node[]).push({ "@type": "Offer", name, price, priceCurrency: "USD" });
    }
    // An Offer without a confirmed price is invalid; publish only priced offers.
    catalog.itemListElement = (catalog.itemListElement as Node[]).filter(
      (o) => typeof o.price === "string" && !PLACEHOLDER.test(o.price),
    );
    if (!(catalog.itemListElement as Node[]).length) delete node.hasOfferCatalog;
  }
}

function hasType(node: Node, type: string) {
  return ([] as Json[]).concat(node["@type"]).includes(type);
}

const ORGANIZATION = { "@id": absoluteUrl("/#organization") };

/** @graph for a blog post: BlogPosting + BreadcrumbList + FAQPage. */
function blogPostGraph({ page, hero, datePublished, dateModified }: BlogPost): Node[] {
  const faqs = getPublishedFaqs(page.path);
  const trail = ["/", "/blog/", page.path];
  return [
    {
      "@type": "BlogPosting",
      "@id": `${page.url}#article`,
      url: page.url,
      mainEntityOfPage: page.url,
      headline: page.seo.h1,
      name: page.seo.title,
      description: page.seo.description,
      image: [absoluteUrl(hero.src), page.seo.ogImage],
      keywords: [page.seo.primaryKeyword, ...page.seo.secondaryKeywords],
      inLanguage: "en-US",
      datePublished,
      dateModified,
      author: ORGANIZATION,
      publisher: ORGANIZATION,
      isPartOf: { "@id": absoluteUrl("/blog/#webpage") },
      breadcrumb: { "@id": `${page.url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${page.url}#breadcrumb`,
      itemListElement: page.breadcrumb.map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: absoluteUrl(trail[i]),
      })),
    },
    ...(faqs.length
      ? [
          {
            "@type": "FAQPage",
            "@id": `${page.url}#faq`,
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]
      : []),
  ];
}

/** Page-level @graph for a URL, with placeholders resolved or removed. */
export function getPageGraph(path: string) {
  const post = findBlogPost(path);
  if (post) return { "@context": "https://schema.org", "@graph": blogPostGraph(post) };

  const source = graphs[path];
  if (!source) return null;
  const content = getContent(path);
  const nodes: Node[] = [];

  for (const original of source["@graph"]) {
    const node = clone(original);

    if (hasType(node, "FAQPage")) {
      const faqs = getPublishedFaqs(path);
      // A FAQPage that is also the page's main WebPage node (/faq/) is kept
      // even without questions; a standalone FAQ node is dropped.
      const isMainPage = String(node["@id"] ?? "").endsWith("#webpage");
      if (!faqs.length && !isMainPage) continue;
      if (faqs.length) {
        node.mainEntity = faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        }));
      }
    }

    if (hasType(node, "HowTo")) {
      // Written steps (data/howto-steps.json) replace the sheet's outline steps.
      const written = howToSteps[path];
      const steps = written
        ? written.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text }))
        : ((node.step as Node[]) ?? []).filter(
            (s) => typeof s.text === "string" && !PLACEHOLDER.test(s.text),
          );
      if (!steps.length) continue;
      node.step = steps;
      if (written?.name) node.name = written.name;
    }

    if (hasType(node, "Blog")) {
      node.blogPost = blogPosts.map((b) => ({
        "@type": "BlogPosting",
        "@id": `${b.page.url}#article`,
        headline: b.page.seo.h1,
        url: b.page.url,
        image: absoluteUrl(b.hero.src),
        datePublished: b.datePublished,
        dateModified: b.dateModified,
        author: ORGANIZATION,
      }));
    }

    if ("datePublished" in node && content.datePublished)
      node.datePublished = content.datePublished;
    if (content.dateModified && ("dateModified" in node || String(node["@id"] ?? "").endsWith("#webpage")))
      node.dateModified = content.dateModified;
    if ("lastReviewed" in node) {
      if (content.lastReviewed) node.lastReviewed = content.lastReviewed;
      else delete node.reviewedBy; // never claim a review that has no date
    }

    fillConfirmed(node);

    const resolved = stripPlaceholders(node) as Node | undefined;
    if (resolved) nodes.push(resolved);
  }

  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Sitewide entities (Organization, WebSite, MedicalBusiness, Physician). */
export function getGlobalSchemas() {
  return (globalSchema as unknown as { entity: string; jsonLd: Node }[]).map(({ entity, jsonLd }) => {
    const node = clone(jsonLd);
    fillConfirmed(node);
    return { entity, data: stripPlaceholders(node) as Node };
  });
}

/** Written HowTo steps for a page (for the visible step list). */
export function getHowToSteps(path: string) {
  const howTo = getPageGraph(path)?.["@graph"].find((n) => hasType(n, "HowTo"));
  if (!howTo) return null;
  return {
    name: String(howTo.name ?? ""),
    steps: (howTo.step as Node[]).map((s) => ({
      name: String(s.name),
      text: String(s.text),
    })),
  };
}
