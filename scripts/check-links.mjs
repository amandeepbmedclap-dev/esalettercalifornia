#!/usr/bin/env node
/**
 * Silo enforcement (Technical SEO tab): fails the build when
 *  1. the link matrix points at a URL that is not in the blueprint,
 *  2. a matrix link crosses silos without an approved link type,
 *  3. a page in the blueprint has no route file,
 *  4. a hard-coded href in app/ or components/ is a cross-silo *deep* link
 *     (depth >= 2) that the matrix does not whitelist for that page.
 * Sitewide trust/legal/utility pages, hubs and /apply/ may be linked from anywhere.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => JSON.parse(readFileSync(path.join(root, f), "utf8"));
const posts = read("data/blog-posts.json");
const pages = [...read("data/sheet/pages.json"), ...posts.map((b) => b.page)];
const links = [...read("data/sheet/internal-links.json"), ...posts.flatMap((b) => b.links)];
const byPath = new Map(pages.map((p) => [p.path, p]));
const errors = [];

const APPROVED_CROSS_SILO = [
  "Home -> Hub / key page",
  "Down (hub -> child)",
  "Up (child -> hub)",
  "Hub -> Hub (cross-silo, approved)",
  "City -> Hub (cross-silo, approved)",
  "Cross-silo (bridge page)",
  "Bridge -> Hub",
  "Cross-silo (approved exception)",
  "Conversion CTA (allowed sitewide)",
];
const SITEWIDE_SILOS = ["Silo 8 - About & Trust", "Legal", "Utility", "Home"];

for (const l of links) {
  const from = byPath.get(l.from);
  const to = byPath.get(l.to);
  if (!from) errors.push(`Matrix: unknown source ${l.from}`);
  if (!to) errors.push(`Matrix: unknown target ${l.to} (from ${l.from})`);
  if (from && to && from.silo !== to.silo && !APPROVED_CROSS_SILO.includes(l.type)) {
    errors.push(`Matrix: unapproved cross-silo link ${l.from} -> ${l.to} (${l.type})`);
  }
}

for (const p of pages) {
  const file = p.routeFile.split(" ")[0];
  if (!existsSync(path.join(root, file))) errors.push(`Missing route file ${file} for ${p.path}`);
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (/\.(tsx|ts)$/.test(name)) yield full;
  }
}

const whitelisted = (from, to) => links.some((l) => l.from === from && l.to === to);
for (const dir of ["app", "components"]) {
  for (const file of walk(path.join(root, dir))) {
    const src = readFileSync(file, "utf8");
    const fromPath = src.match(/const PATH = "([^"]+)"/)?.[1];
    const from = fromPath && byPath.get(fromPath);
    for (const [, href] of src.matchAll(/href="(\/[^"#?]*)"/g)) {
      const to = byPath.get(href);
      const rel = path.relative(root, file);
      if (!to) {
        errors.push(`${rel}: href="${href}" is not a blueprint URL`);
        continue;
      }
      if (!from || to.depth < 2 || SITEWIDE_SILOS.includes(to.silo)) continue;
      if (from.silo !== to.silo && !whitelisted(from.path, to.path)) {
        errors.push(`${rel}: cross-silo deep link ${from.path} -> ${href} is not in the link matrix`);
      }
    }
  }
}

// 5. Links inside page body content (content/pages/**.md) follow the same silo rules.
const contentRoot = path.join(root, "content", "pages");
if (existsSync(contentRoot)) {
  for (const file of (function* walkMd(dir) {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) yield* walkMd(full);
      else if (name.endsWith(".md")) yield full;
    }
  })(contentRoot)) {
    const rel = path.relative(contentRoot, file).replace(/\\/g, "/");
    const fromPath =
      rel === "index.md" ? "/" : "/" + rel.replace(/\/index\.md$|\.md$/, "") + "/";
    const from = byPath.get(fromPath);
    if (!from) {
      errors.push(`content/pages/${rel}: no blueprint page at ${fromPath}`);
      continue;
    }
    for (const [, href] of readFileSync(file, "utf8").matchAll(/(?<!!)\[[^\]]*\]\((\/[^)#?]*)\)/g)) {
      const to = byPath.get(href);
      if (!to) {
        errors.push(`content/pages/${rel}: link ${href} is not a blueprint URL`);
        continue;
      }
      if (to.depth < 2 || SITEWIDE_SILOS.includes(to.silo) || from.silo === to.silo) continue;
      if (!whitelisted(from.path, to.path)) {
        errors.push(`content/pages/${rel}: cross-silo deep link ${from.path} -> ${href} is not in the link matrix`);
      }
    }
  }
}

if (errors.length) {
  console.error(`Silo/link check failed (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Silo/link check passed: ${links.length} matrix links, ${pages.length} routes.`);
