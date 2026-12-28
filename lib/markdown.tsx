/**
 * Minimal Markdown renderer for page content (content/pages/**.md).
 *
 * Supports: ## / ### headings (with anchor ids), paragraphs, - and 1. lists,
 * **bold**, *italic*, [links](/path/), pipe tables, photos on their own line
 * (![alt](/images/photos/x.jpg), 3:2), and designed blocks:
 *
 *   :::takeaways            Key takeaways card
 *   :::callout Title        Info callout
 *   :::warning Title        Caution callout
 *   :::steps                Numbered step cards (### heading per step)
 *   :::
 */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, Check, Info, Lightbulb } from "lucide-react";

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/* ----------------------------- inline ----------------------------- */

function inline(text: string, keyBase = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${n++}`;
    if (tok.startsWith("**")) out.push(<strong key={key}>{inline(tok.slice(2, -2), key)}</strong>);
    else if (tok.startsWith("[")) {
      const [, label, href] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
      out.push(
        href.startsWith("/") ? (
          <Link key={key} href={href}>
            {inline(label, key)}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer">
            {inline(label, key)}
          </a>
        ),
      );
    } else out.push(<em key={key}>{inline(tok.slice(1, -1), key)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/* ----------------------------- blocks ----------------------------- */

type Block =
  | { t: "h2" | "h3" | "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] }
  | { t: "img"; alt: string; src: string }
  | { t: "box"; kind: string; title: string; children: Block[] };

function parse(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }
    if (trimmed.startsWith(":::") && trimmed.length > 3) {
      const [kind, ...title] = trimmed.slice(3).trim().split(" ");
      const inner: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") inner.push(lines[i++]);
      i++;
      blocks.push({ t: "box", kind, title: title.join(" "), children: parse(inner) });
      continue;
    }
    const img = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) {
      blocks.push({ t: "img", alt: img[1], src: img[2] });
      i++;
      continue;
    }
    if (trimmed.startsWith("### ")) {
      blocks.push({ t: "h3", text: trimmed.slice(4) });
      i++;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      blocks.push({ t: "h2", text: trimmed.slice(3) });
      i++;
      continue;
    }
    if (trimmed.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ t: "table", rows });
      continue;
    }
    const ul = /^[-*] /;
    const ol = /^\d+\. /;
    if (ul.test(trimmed) || ol.test(trimmed)) {
      const ordered = ol.test(trimmed);
      const items: string[] = [];
      while (i < lines.length && (ordered ? ol : ul).test(lines[i].trim())) {
        items.push(lines[i].trim().replace(ordered ? ol : ul, ""));
        i++;
      }
      blocks.push({ t: ordered ? "ol" : "ul", items });
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,3} |[-*] |\d+\. |\||:::|!\[)/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push({ t: "p", text: para.join(" ") });
  }
  return blocks;
}

const BOX_STYLES: Record<string, { cls: string; Icon: typeof Info; label: string }> = {
  takeaways: { cls: "border-black/10 bg-[#F3F1EB]", Icon: Lightbulb, label: "Key takeaways" },
  callout: { cls: "border-black/10 bg-[#F8F4F1]", Icon: Info, label: "Good to know" },
  warning: { cls: "border-[#0A0A0A]/20 border-l-4 border-l-[#0A0A0A] bg-[#F3F1EB]", Icon: AlertTriangle, label: "Important" },
};

function render(blocks: Block[], key = "b"): ReactNode[] {
  return blocks.map((b, idx) => {
    const k = `${key}-${idx}`;
    switch (b.t) {
      case "h2":
        return (
          <h2 key={k} id={slugify(b.text)}>
            {inline(b.text, k)}
          </h2>
        );
      case "h3":
        return <h3 key={k}>{inline(b.text, k)}</h3>;
      case "p":
        return <p key={k}>{inline(b.text, k)}</p>;
      case "ul":
        return (
          <ul key={k}>
            {b.items.map((it, j) => (
              <li key={j}>{inline(it, `${k}-${j}`)}</li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol key={k}>
            {b.items.map((it, j) => (
              <li key={j}>{inline(it, `${k}-${j}`)}</li>
            ))}
          </ol>
        );
      case "img":
        return (
          <figure key={k} className="photo-frame relative my-9 aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#F3F1EB]">
            <Image
              src={b.src}
              alt={b.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover"
            />
          </figure>
        );
      case "table": {
        const [head, ...body] = b.rows;
        return (
          <div key={k} className="md-table">
            <table>
              <thead>
                <tr>
                  {head.map((c, j) => (
                    <th key={j}>{inline(c, `${k}-h${j}`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, j) => (
                      <td key={j}>{inline(c, `${k}-${ri}-${j}`)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      case "box": {
        if (b.kind === "steps") {
          // Each ### starts a numbered step card.
          const steps: { title: string; body: Block[] }[] = [];
          for (const c of b.children) {
            if (c.t === "h3") steps.push({ title: c.text, body: [] });
            else steps.at(-1)?.body.push(c);
          }
          return (
            <ol key={k} className="md-steps">
              {steps.map((s, j) => (
                <li key={j}>
                  <span className="md-step-num" aria-hidden>
                    {j + 1}
                  </span>
                  <div>
                    <p className="md-step-title">{inline(s.title, `${k}-${j}`)}</p>
                    {render(s.body, `${k}-${j}`)}
                  </div>
                </li>
              ))}
            </ol>
          );
        }
        const style = BOX_STYLES[b.kind] ?? BOX_STYLES.callout;
        const Icon = style.Icon;
        const list = b.kind === "takeaways" && b.children.length === 1 && b.children[0].t === "ul" ? b.children[0] : null;
        return (
          <aside key={k} className={`md-box ${style.cls}`}>
            <p className="md-box-title">
              <Icon aria-hidden className="size-5" />
              {b.title || style.label}
            </p>
            {list ? (
              <ul className="md-check">
                {list.items.map((it, j) => (
                  <li key={j}>
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                    <span>{inline(it, `${k}-${j}`)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              render(b.children, k)
            )}
          </aside>
        );
      }
    }
  });
}

export function Markdown({ source }: { source: string }) {
  return <>{render(parse(source.replace(/\r\n/g, "\n").split("\n")))}</>;
}

/** ## headings for the "On this page" table of contents. */
export function getHeadings(source: string) {
  return source
    .split(/\r?\n/)
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = l.slice(3).trim().replace(/\*\*/g, "");
      return { text, id: slugify(text) };
    });
}

export const countWords = (source: string) =>
  source
    .replace(/:::\w*.*$/gm, "")
    .replace(/[#|*\-[\]()>]/g, " ")
    .split(/\s+/)
    .filter((w) => /\w/.test(w)).length;
