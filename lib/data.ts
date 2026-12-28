/**
 * Typed access to the website blueprint synced from Google Sheets
 * (see scripts/sync-sheet.mjs). This is the single source of truth for
 * routes, SEO settings, schema, FAQs and the internal-link matrix.
 */
import pagesJson from "@/data/sheet/pages.json";
import faqsJson from "@/data/sheet/faqs.json";
import linksJson from "@/data/sheet/internal-links.json";
import localAnswersJson from "@/data/faq-answers.json";
import blogPostsJson from "@/data/blog-posts.json";

export type SitePage = {
  id: string;
  path: string;
  url: string;
  silo: string;
  depth: number;
  pageType: string;
  navLabel: string;
  parent: string | null;
  breadcrumb: string[];
  childCount: number;
  inHeaderNav: boolean;
  inFooter: boolean;
  routeFile: string;
  indexable: boolean;
  targetWords: number | null;
  primaryCta: string | null;
  seo: {
    title: string;
    description: string;
    h1: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
    intent: string;
    canonical: string;
    robots: string;
    ogTitle: string;
    ogDescription: string;
    ogType: string;
    ogImage: string;
    twitterCard: string;
    sitemapPriority: number | null;
    changefreq: string;
    inSitemap: boolean;
  };
  schema: {
    primaryType: string;
    types: string[];
    breadcrumbList: boolean;
    faqPage: boolean;
    faqCount: number;
    howTo: boolean;
    eeat: string | null;
  };
};

export type Faq = {
  path: string;
  question: string;
  answer: string | null;
  status: string;
  silo: string;
  /** Why a drafted answer is withheld (needs client confirmation). */
  hold?: string;
};

export type InternalLink = {
  from: string;
  to: string;
  type: string;
  anchor: string;
  placement: string;
};

/**
 * Blog posts live in data/blog-posts.json, not in the synced sheet, so
 * `npm run sync:sheet` never overwrites them. Newest first. Adding an entry
 * (plus content/pages/blog/<slug>.md) publishes the page, its schema, its
 * /blog/ card and its sitemap and llms.txt entries.
 */
export type BlogPost = {
  datePublished: string;
  dateModified: string;
  /** Labels on the /blog/ card. */
  category: string;
  tag: string;
  hero: { src: string; alt: string };
  faqPhoto: { src: string; alt: string };
  page: SitePage;
  faqs: { question: string; answer: string }[];
  links: InternalLink[];
};

export const blogPosts = blogPostsJson as BlogPost[];
export const findBlogPost = (path: string) => blogPosts.find((b) => b.page.path === path);

export const pages = [...(pagesJson as SitePage[]), ...blogPosts.map((b) => b.page)];

/**
 * FAQ answers: a written answer in the sheet wins; otherwise the drafted answer
 * in data/faq-answers.json is used. Answers marked `hold` (business policies
 * awaiting confirmation) or still containing [PLACEHOLDERS] are never published.
 */
type LocalAnswer = { path: string; question: string; answer: string; hold?: string };
const localAnswers = new Map(
  (localAnswersJson as LocalAnswer[]).map((a) => [`${a.path}|${a.question}`, a]),
);
const publishable = (s: string | null | undefined): s is string =>
  Boolean(s && !/\[[^\]]+\]/.test(s));

const blogFaqs: Faq[] = blogPosts.flatMap((b) =>
  b.faqs.map((f) => ({ ...f, path: b.page.path, silo: b.page.silo, status: "Published" })),
);

const faqs = [...(faqsJson as Faq[]), ...blogFaqs].map((f) => {
  if (publishable(f.answer)) return f;
  const local = localAnswers.get(`${f.path}|${f.question}`);
  return {
    ...f,
    answer: local && !local.hold && publishable(local.answer) ? local.answer : null,
    hold: local?.hold,
  };
});
const links = [...(linksJson as InternalLink[]), ...blogPosts.flatMap((b) => b.links)];

const byPath = new Map(pages.map((p) => [p.path, p]));

export function getPage(path: string): SitePage {
  const page = byPath.get(path);
  if (!page) throw new Error(`No page in the blueprint for ${path}`);
  return page;
}

export const findPage = (path: string) => byPath.get(path);

export const getChildren = (path: string) =>
  pages.filter((p) => p.parent === path);

/** Slugs for a dynamic `[slug]` / `[city]` segment directly under `parentPath`. */
export function getChildSlugs(parentPath: string) {
  return getChildren(parentPath)
    .filter((p) => /\[(slug|city)\]/.test(p.routeFile))
    .map((p) => p.path.slice(parentPath.length).replace(/\/$/, ""));
}

export const getHeaderNav = () => pages.filter((p) => p.inHeaderNav);

/** Footer column each silo's "In footer" pages belong to. */
const FOOTER_COLUMNS: { label: string; match: RegExp }[] = [
  { label: "Guides", match: /^Silo [1-6] |^Bridge page$/ },
  { label: "Get started", match: /^Silo 7 |^Utility$/ },
  { label: "Company", match: /^Silo 8 / },
  { label: "Legal", match: /^Legal$/ },
];

/** Footer links (sheet "In footer" = Yes) in four columns, blueprint order within each. */
export function getFooterGroups() {
  const footer = pages.filter((p) => p.inFooter);
  return FOOTER_COLUMNS.map(({ label, match }) => ({
    label,
    items: footer.filter((p) => match.test(p.silo)),
  })).filter((g) => g.items.length);
}

/** Sheet silo names that are internal labels, shown to visitors as these. */
const SILO_DISPLAY: Record<string, string> = {
  "Bridge page": "Comparison Guide",
  Utility: "Resources",
  Legal: "Legal & Privacy",
};

export function siloLabel(silo: string) {
  return SILO_DISPLAY[silo] ?? silo.replace(/^Silo \d+ - /, "");
}

/** All FAQs planned for a page (answered or not). */
export const getAllFaqs = (path: string) => faqs.filter((f) => f.path === path);

const answered = (f: Faq): f is Faq & { answer: string } => Boolean(f.answer);

/**
 * FAQs that have a written answer: the only ones shown or put in FAQPage schema.
 * /faq/ has no rows in the FAQ Plan tab; per its description ("eligibility,
 * AB 468, housing, travel, privacy and pricing") it collects the published
 * FAQs from the home page and every top-level (depth 0-1) page.
 */
export function getPublishedFaqs(path: string) {
  if (path === "/faq/") {
    const topLevel = new Set(pages.filter((p) => p.depth <= 1 && p.path !== "/faq/").map((p) => p.path));
    const seen = new Set<string>();
    return faqs.filter(answered).filter((f) => {
      if (!topLevel.has(f.path) || seen.has(f.question)) return false;
      seen.add(f.question);
      return true;
    });
  }
  return getAllFaqs(path).filter(answered);
}

export const getLinksFrom = (path: string) => links.filter((l) => l.from === path);

export const allLinks = links;

/** Groups a page's outbound links by where the blueprint places them. */
export function getLinkBlocks(path: string) {
  const out = getLinksFrom(path);
  const pick = (...placements: string[]) =>
    out.filter((l) => placements.includes(l.placement));
  return {
    /** Home -> hub cards ("Body + header nav" / "Body"). */
    homeHubs: pick("Body + header nav", "Body"),
    /** Hub -> child card grid. */
    cards: pick("Hub body card grid"),
    /** Child -> hub "back to hub" link. */
    backToHub: pick("Breadcrumb + 'back to hub' link")[0] ?? null,
    /** Same-silo lateral links. */
    related: pick("Related-guides block"),
    /** Approved cross-silo hub links. */
    relatedTopics: pick("'Related topics' block"),
    /** Approved cross-silo contextual links. */
    contextual: pick("Contextual in-body", "Contextual in-body (max 1 per page)"),
    /** Conversion CTA. */
    cta: pick("CTA button / end-of-page block")[0] ?? null,
  };
}
