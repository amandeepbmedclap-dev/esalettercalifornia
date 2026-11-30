#!/usr/bin/env node
/**
 * Exports data/faq-answers.json as a CSV in the FAQ Plan tab's row order, so the
 * "Answer (draft)" and "Status" columns can be pasted straight into the sheet.
 * Also checks coverage and the 40-60 word target.
 *
 *   npm run export:faqs   ->  data/faq-answers-for-sheet.csv
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => JSON.parse(readFileSync(path.join(root, f), "utf8"));
const sheetFaqs = read("data/sheet/faqs.json");
const answers = new Map(read("data/faq-answers.json").map((a) => [`${a.path}|${a.question}`, a]));

const csv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const words = (s) => s.trim().split(/\s+/).length;
const rows = [["URL path", "Question", "Answer (draft)", "Status", "Words", "Note"]];
const missing = [];
const outOfRange = [];

for (const f of sheetFaqs) {
  const a = answers.get(`${f.path}|${f.question}`);
  if (!a) {
    missing.push(`${f.path} | ${f.question}`);
    rows.push([f.path, f.question, "", "Not started", "", ""]);
    continue;
  }
  const n = words(a.answer);
  if (!a.hold && (n < 40 || n > 60)) outOfRange.push(`${n} words: ${f.question}`);
  rows.push([
    f.path,
    f.question,
    a.answer,
    a.hold ? "Needs client input" : "Drafted - needs legal/medical review",
    n,
    a.hold ?? "",
  ]);
}

const out = path.join(root, "data", "faq-answers-for-sheet.csv");
writeFileSync(out, rows.map((r) => r.map(csv).join(",")).join("\r\n") + "\r\n");

const held = [...answers.values()].filter((a) => a.hold).length;
console.log(`Exported ${rows.length - 1} rows -> data/faq-answers-for-sheet.csv`);
console.log(`Drafted: ${answers.size - held}, on hold: ${held}, missing: ${missing.length}`);
if (missing.length) console.log("Missing:\n- " + missing.join("\n- "));
if (outOfRange.length) console.log("Outside 40-60 words:\n- " + outOfRange.join("\n- "));
