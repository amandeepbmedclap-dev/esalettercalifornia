#!/usr/bin/env node
/**
 * Pulls every tab of the "ESA Letter California - Next.js Website Blueprint"
 * Google Sheet and writes normalized JSON into data/sheet/.
 *
 *   npm run sync:sheet              # fetch live from Google Sheets
 *   npm run sync:sheet -- ./csvdir  # read tab_<gid>.csv files from a folder instead
 *
 * The sheet must be shared as "Anyone with the link can view".
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SHEET_ID = "1EIii35hke-xPD5gIoI8QONOZ69eqTeb72vbYnf0BqCI";
const TABS = {
  urlStructure: 1730266399,
  seoSettings: 895263895,
  schemaMap: 882419459,
  schemaJsonLd: 478080984,
  globalSchema: 1439838692,
  faqPlan: 839276450,
  internalLinks: 1478975233,
  redirects: 1790340351,
  technicalSeo: 832871077,
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "data", "sheet");
const localDir = process.argv[2];

/** RFC 4180 CSV parser (handles quoted fields, escaped quotes, multi-line cells). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

async function loadTab(gid) {
  if (localDir) return readFile(path.join(localDir, `tab_${gid}.csv`), "utf8");
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${gid}`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`Failed to fetch tab ${gid}: HTTP ${res.status}`);
  return res.text();
}

/** Returns rows as objects keyed by header, plus the raw rows. */
async function tab(gid) {
  const [header, ...rows] = parseCsv(await loadTab(gid));
  return rows.map((r) =>
    Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? "").trim()])),
  );
}

const yes = (v) => /^yes$/i.test(v);
const list = (v) =>
  v
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const num = (v) => {
  const n = Number(String(v).replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
};
/** "[Write 40-60 word answer]" style cells are drafts, not content. */
const isPlaceholder = (v) => !v || /^\[.*\]$/s.test(v.trim());

async function main() {
  const [urls, seo, schemaMap, jsonLd, globalSchema, faqs, links, redirects, tech] =
    await Promise.all(Object.values(TABS).map(tab));

  const seoByPath = new Map(seo.map((r) => [r["URL path"], r]));
  const schemaByPath = new Map(schemaMap.map((r) => [r["URL path"], r]));

  const pages = urls.map((r) => {
    const p = r["URL path"];
    const s = seoByPath.get(p) ?? {};
    const m = schemaByPath.get(p) ?? {};
    if (!s["URL path"]) console.warn(`! No SEO Settings row for ${p}`);
    return {
      id: r["ID"],
      path: p,
      url: r["Full URL"],
      silo: r["Silo"],
      depth: num(r["Depth"]),
      pageType: r["Page type"],
      navLabel: r["Nav label"],
      parent: r["Parent URL"] === "-" ? null : r["Parent URL"],
      breadcrumb: r["Breadcrumb trail"].split(">").map((s) => s.trim()),
      childCount: num(r["# Child pages"]) ?? 0,
      inHeaderNav: yes(r["In header nav"]),
      inFooter: yes(r["In footer"]),
      routeFile: r["Next.js route file"],
      indexable: yes(r["Indexable"]),
      targetWords: num(r["Target words"]),
      primaryCta: r["Primary CTA"] === "None" ? null : r["Primary CTA"],
      seo: {
        title: s["Meta title (final, absolute)"],
        description: s["Meta description"],
        h1: s["H1"],
        primaryKeyword: s["Primary keyword"],
        secondaryKeywords: list(s["Secondary keywords"] ?? ""),
        intent: s["Search intent"],
        canonical: s["Canonical URL"],
        robots: s["Robots meta"],
        ogTitle: s["OG title"],
        ogDescription: s["OG description"],
        ogType: s["OG type"],
        ogImage: s["OG image (auto-generated)"],
        twitterCard: s["Twitter card"],
        sitemapPriority: num(s["Sitemap priority"]),
        changefreq: s["Changefreq"],
        inSitemap: yes(s["In XML sitemap"] ?? ""),
      },
      schema: {
        primaryType: m["Primary WebPage @type"],
        types: list(m["All schema types on page"] ?? ""),
        breadcrumbList: yes(m["BreadcrumbList"] ?? ""),
        faqPage: yes(m["FAQPage"] ?? ""),
        faqCount: num(m["# FAQ items"]) ?? 0,
        howTo: yes(m["HowTo"] ?? ""),
        eeat: m["Author/reviewedBy (E-E-A-T)"] && m["Author/reviewedBy (E-E-A-T)"] !== "No"
          ? m["Author/reviewedBy (E-E-A-T)"]
          : null,
      },
    };
  });

  const graphs = {};
  for (const r of jsonLd) {
    const raw = r["Page-level JSON-LD (@graph). Replace [BRACKETED] placeholders before launch."];
    try {
      graphs[r["URL path"]] = JSON.parse(raw);
    } catch (e) {
      console.warn(`! Invalid JSON-LD for ${r["URL path"]}: ${e.message}`);
    }
  }

  const global = globalSchema.map((r) => ({
    entity: r["Entity"],
    where: r["Where to inject"],
    jsonLd: JSON.parse(r["JSON-LD (verify every value; [CONFIRM] = client to supply)"]),
  }));

  const faqOut = faqs.map((r) => {
    const answer = r["Answer (draft)"];
    return {
      path: r["URL path"],
      question: r["Question (visible H3 + FAQPage schema)"],
      answer: isPlaceholder(answer) ? null : answer,
      status: r["Status"],
      silo: r["Silo"],
    };
  });

  const linkOut = links
    .filter((r) => r["From URL"]?.startsWith("/"))
    .map((r) => ({
      from: r["From URL"],
      to: r["To URL"],
      type: r["Link type"],
      anchor: r["Suggested anchor text"],
      placement: r["Placement"],
    }));

  const redirectOut = redirects
    .filter((r) => r["Old path"]?.startsWith("/"))
    .map((r) => ({
      from: r["Old path"],
      to: r["New path"],
      status: num(r["Status"]),
      action: r["Action"],
    }));

  const techOut = tech.map((r) => ({
    area: r["Area"],
    rule: r["Rule / standard"],
    implementation: r["Next.js implementation note"],
  }));

  await mkdir(outDir, { recursive: true });
  const write = (name, data) =>
    writeFile(path.join(outDir, name), JSON.stringify(data, null, 2) + "\n");
  await Promise.all([
    write("pages.json", pages),
    write("page-jsonld.json", graphs),
    write("global-schema.json", global),
    write("faqs.json", faqOut),
    write("internal-links.json", linkOut),
    write("redirects.json", redirectOut),
    write("technical-seo.json", techOut),
  ]);

  const answered = faqOut.filter((f) => f.answer).length;
  console.log(
    `Synced ${pages.length} pages, ${Object.keys(graphs).length} JSON-LD graphs, ` +
      `${faqOut.length} FAQs (${answered} answered), ${linkOut.length} links, ` +
      `${redirectOut.length} redirects -> data/sheet/`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
