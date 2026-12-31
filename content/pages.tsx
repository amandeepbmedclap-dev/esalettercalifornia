/**
 * Page body content and editorial dates, keyed by URL path.
 *
 * Body copy lives in Markdown under content/pages/, mirroring the URL:
 *   "/"                                      -> content/pages/index.md
 *   "/esa-letter/"                           -> content/pages/esa-letter/index.md
 *   "/esa-letter/california-esa-law-ab-468/" -> content/pages/esa-letter/california-esa-law-ab-468.md
 * See lib/markdown.tsx for the supported syntax and designed blocks.
 *
 * Only change `dateModified` when a page's content really changes; never bump it
 * just to look fresh. It is shown on the page as "Updated <date>".
 *
 * Dates drive the visible "Updated" and "Reviewed" lines, the sitemap
 * <lastmod>, and datePublished/dateModified/lastReviewed in JSON-LD. A page
 * without a `lastReviewed` date does not claim a medical review anywhere.
 * Add them in `pageDates` once the physician/counsel review is done.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { findBlogPost } from "@/lib/data";
import { getHeadings, Markdown } from "@/lib/markdown";

export type PageContent = {
  /** ISO date, YYYY-MM-DD. */
  datePublished?: string;
  dateModified?: string;
  lastReviewed?: string;
  Body?: ComponentType;
  headings?: { text: string; id: string }[];
  /** Text before the first `## ` heading. */
  Intro?: ComponentType;
  /** The body split at each `## ` heading, for chapter-style layouts. */
  sections?: { title: string; id: string; Body: ComponentType }[];
};

/** Split Markdown into the intro and one chunk per `## ` heading. */
function splitSections(source: string) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const intro: string[] = [];
  const sections: { title: string; lines: string[] }[] = [];
  for (const line of lines) {
    if (line.startsWith("## ")) sections.push({ title: line.slice(3).trim().replace(/\*\*/g, ""), lines: [] });
    else if (sections.length) sections[sections.length - 1].lines.push(line);
    else intro.push(line);
  }
  return { intro: intro.join("\n").trim(), sections };
}

/** Editorial dates per path, e.g. "/esa-letter/": { datePublished: "2026-12-01", ... }. */
export const pageDates: Record<string, Pick<PageContent, "datePublished" | "dateModified" | "lastReviewed">> = {
  "/blog/": { dateModified: "2026-12-28" },
  // Revised for HUD's May 22, 2026 assistance animal guidance.
  "/housing/": { dateModified: "2026-12-28" },
  "/housing/breed-and-weight-restrictions/": { dateModified: "2026-12-28" },
  "/housing/california-feha-and-emotional-support-animals/": { dateModified: "2026-12-28" },
  "/housing/esa-in-hoa-and-condo-communities/": { dateModified: "2026-12-28" },
  "/housing/esa-pet-rent-deposits-and-fees/": { dateModified: "2026-12-28" },
  "/housing/fair-housing-act-and-esa-rights/": { dateModified: "2026-12-28" },
  "/housing/filing-a-housing-discrimination-complaint/": { dateModified: "2026-12-28" },
  "/housing/landlord-guide-to-esa-requests/": { dateModified: "2026-12-28" },
  "/housing/landlord-rejected-esa-letter/": { dateModified: "2026-12-28" },
  "/housing/reasonable-accommodation-request-letter/": { dateModified: "2026-12-28" },
  // Legal references corrected in the same HUD revision.
  "/esa-letter/": { dateModified: "2026-12-28" },
  "/esa-letter/esa-letter-for-dogs/": { dateModified: "2026-12-28" },
  "/esa-letter/esa-registration-and-certificate-myths/": { dateModified: "2026-12-28" },
  "/esa-letter/how-to-get-an-esa-letter-in-california/": { dateModified: "2026-12-28" },
  "/esa-letter/how-to-spot-a-fake-esa-letter/": { dateModified: "2026-12-28" },
  "/esa-letter/what-an-esa-letter-must-include/": { dateModified: "2026-12-28" },
  "/faq/": { dateModified: "2026-12-28" },
  "/how-it-works/forms-and-documents-we-provide/": { dateModified: "2026-12-28" },
  "/how-it-works/telehealth-evaluation-what-to-expect/": { dateModified: "2026-12-28" },
  "/pricing/": { dateModified: "2026-12-28" },
  "/qualifying-conditions/": { dateModified: "2026-12-28" },
  "/locations/fresno/": { dateModified: "2026-12-28" },
  "/locations/irvine/": { dateModified: "2026-12-28" },
  "/locations/long-beach/": { dateModified: "2026-12-28" },
  "/locations/riverside/": { dateModified: "2026-12-28" },
  "/locations/sacramento/": { dateModified: "2026-12-28" },
  "/locations/san-diego/": { dateModified: "2026-12-28" },
  "/locations/san-francisco/": { dateModified: "2026-12-28" },
  // SB 774 homelessness exception, remaining federal-law wording, official sources.
  "/esa-letter/california-esa-law-ab-468/": { dateModified: "2026-12-31" },
  "/esa-letter/esa-letter-for-cats/": { dateModified: "2026-12-31" },
  "/esa-vs-psd/": { dateModified: "2026-12-31" },
  "/how-it-works/": { dateModified: "2026-12-31" },
  "/how-it-works/the-30-day-ab-468-timeline/": { dateModified: "2026-12-31" },
  "/housing/esa-in-college-campus-housing/": { dateModified: "2026-12-31" },
  "/locations/": { dateModified: "2026-12-31" },
  "/locations/los-angeles/": { dateModified: "2026-12-31" },
  "/locations/oakland/": { dateModified: "2026-12-31" },
  "/locations/san-jose/": { dateModified: "2026-12-31" },
  "/psychiatric-service-dog/ada-and-california-service-dog-law/": { dateModified: "2026-12-31" },
  "/psychiatric-service-dog/service-dog-certification-and-id-myths/": { dateModified: "2026-12-31" },
  "/psychiatric-service-dog/what-businesses-can-ask-service-dog-handlers/": { dateModified: "2026-12-31" },
  "/travel/dot-service-animal-air-transportation-form/": { dateModified: "2026-12-31" },
  "/travel/esa-air-travel-rules-after-2021/": { dateModified: "2026-12-31" },
  "/travel/esa-hotels-and-short-term-rentals/": { dateModified: "2026-12-31" },
  "/travel/psychiatric-service-dog-air-travel/": { dateModified: "2026-12-31" },
};

const CONTENT_DIR = path.join(process.cwd(), "content", "pages");

export function contentFile(urlPath: string) {
  const parts = urlPath.split("/").filter(Boolean);
  if (!parts.length) return path.join(CONTENT_DIR, "index.md");
  const nested = path.join(CONTENT_DIR, ...parts, "index.md");
  return existsSync(nested) ? nested : path.join(CONTENT_DIR, ...parts) + ".md";
}

export function getContent(urlPath: string): PageContent {
  const file = contentFile(urlPath);
  const post = findBlogPost(urlPath);
  const dates = post
    ? { datePublished: post.datePublished, dateModified: post.dateModified }
    : (pageDates[urlPath] ?? {});
  if (!existsSync(file)) return dates;
  const source = readFileSync(file, "utf8");
  const Body = () => <Markdown source={source} />;
  const split = splitSections(source);
  const headings = getHeadings(source);
  const Intro = split.intro ? () => <Markdown source={split.intro} /> : undefined;
  const sections = split.sections.map((s, i) => {
    const chunk = s.lines.join("\n");
    return { title: s.title, id: headings[i]?.id ?? "", Body: () => <Markdown source={chunk} /> };
  });
  return { ...dates, Body, headings, Intro, sections };
}
