/**
 * Page body content and editorial dates, keyed by URL path.
 *
 * Body copy lives in Markdown under content/pages/, mirroring the URL:
 *   "/"                                      -> content/pages/index.md
 *   "/esa-letter/"                           -> content/pages/esa-letter/index.md
 *   "/esa-letter/california-esa-law-ab-468/" -> content/pages/esa-letter/california-esa-law-ab-468.md
 * See lib/markdown.tsx for the supported syntax and designed blocks.
 *
 * Dates drive the visible "Last medically/legally reviewed" line, the sitemap
 * <lastmod>, and datePublished/dateModified/lastReviewed in JSON-LD. A page
 * without a `lastReviewed` date does not claim a medical review anywhere.
 * Add them in `pageDates` once the physician/counsel review is done.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { getHeadings, Markdown } from "@/lib/markdown";

export type PageContent = {
  /** ISO date, YYYY-MM-DD. */
  datePublished?: string;
  dateModified?: string;
  lastReviewed?: string;
  Body?: ComponentType;
  headings?: { text: string; id: string }[];
};

/** Editorial dates per path, e.g. "/esa-letter/": { datePublished: "2026-12-01", ... }. */
export const pageDates: Record<string, Pick<PageContent, "datePublished" | "dateModified" | "lastReviewed">> = {};

const CONTENT_DIR = path.join(process.cwd(), "content", "pages");

export function contentFile(urlPath: string) {
  const parts = urlPath.split("/").filter(Boolean);
  if (!parts.length) return path.join(CONTENT_DIR, "index.md");
  const nested = path.join(CONTENT_DIR, ...parts, "index.md");
  return existsSync(nested) ? nested : path.join(CONTENT_DIR, ...parts) + ".md";
}

export function getContent(urlPath: string): PageContent {
  const file = contentFile(urlPath);
  const dates = pageDates[urlPath] ?? {};
  if (!existsSync(file)) return dates;
  const source = readFileSync(file, "utf8");
  const Body = () => <Markdown source={source} />;
  return { ...dates, Body, headings: getHeadings(source) };
}
