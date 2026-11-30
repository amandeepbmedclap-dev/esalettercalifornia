import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck, Plus, ShieldCheck, Stethoscope } from "lucide-react";
import { ScallopDivider } from "@/components/scallop-divider";
import {
  findPage,
  getAllFaqs,
  getLinkBlocks,
  getPage,
  getPublishedFaqs,
  siloLabel,
  type InternalLink,
  type SitePage,
} from "@/lib/data";
import { getHowToSteps, getPageGraph } from "@/lib/jsonld";
import { getContent } from "@/content/pages";
import { business } from "@/lib/site";
import { JsonLd } from "./json-ld";
import { Breadcrumbs } from "./breadcrumbs";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { themeFor } from "./theme";
import { ButtonLink, Container, PageCard, Panel, SectionHeading } from "./ui";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

/** Where conversion CTAs point: the HIPAA intake once configured, else /apply/. */
export const ctaHref = (to: string) =>
  to === "/apply/" && business.intakeUrl ? business.intakeUrl : to;

/** Header + footer chrome shared by every page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 bg-[#F9F8F4] text-[#2B1B3D]">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function PageHero({ page, ctaLabel, cta }: { page: SitePage; ctaLabel: string | null; cta: InternalLink | null }) {
  const theme = themeFor(page);
  const content = getContent(page.path);
  const Icon = theme.Icon;
  const showReview = Boolean(page.schema.eeat && content.lastReviewed);

  return (
    <section className="relative bg-[#E5C6FF]">
      <Container className="relative pb-14 pt-4 md:pb-20 md:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Breadcrumbs path={page.path} />
            <p
              className="mt-7 inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em]"
              style={{ backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }}
            >
              <Icon aria-hidden className="size-3.5" />
              {page.depth === 0 ? "Home" : siloLabel(page.silo)}
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-[#2B1B3D] sm:text-5xl lg:text-[56px]">
              {page.seo.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#2B1B3D]/75">
              {page.seo.description}
            </p>

            {(ctaLabel && cta) || showReview ? (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {ctaLabel && cta && (
                  <ButtonLink href={ctaHref(cta.to)}>
                    {ctaLabel} <ArrowRight aria-hidden className="size-4" />
                  </ButtonLink>
                )}
                {showReview && (
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2.5 text-sm font-semibold">
                    <ShieldCheck aria-hidden className="size-4 text-[#1f8a5b]" />
                    Reviewed {formatDate(content.lastReviewed!)} by{" "}
                    <Link href="/about/dr-robert-clendenin-md/" className="text-[#595AE4] underline underline-offset-4">
                      Dr. {business.physician.name}
                    </Link>
                  </p>
                )}
              </div>
            ) : null}
          </div>

          {/* Decorative silo emblem */}
          <div aria-hidden className="hidden justify-center lg:col-span-4 lg:flex">
            <div className="relative flex size-64 items-center justify-center">
              <div className="blob-card absolute inset-0 border-[3px]" style={{ backgroundColor: theme.bg, borderColor: theme.border }} />
              <div className="relative flex size-28 items-center justify-center rounded-[32px] bg-white shadow-lg" style={{ color: theme.text }}>
                <Icon className="size-14" strokeWidth={1.75} />
              </div>
            </div>
          </div>
        </div>
      </Container>
      <ScallopDivider color="#E5C6FF" bgColor="#F9F8F4" height={32} />
    </section>
  );
}

/** /faq/ groups its collected questions by topic; other pages show one list. */
function groupFaqs<T extends { silo: string }>(path: string, faqs: T[]) {
  if (path !== "/faq/") return [{ label: null as string | null, items: faqs }];
  const groups = new Map<string, T[]>();
  for (const f of faqs) {
    const label = f.silo === "Home" ? "General" : siloLabel(f.silo);
    groups.set(label, [...(groups.get(label) ?? []), f]);
  }
  return [...groups.entries()].map(([label, items]) => ({ label: label as string | null, items }));
}

export function FaqSection({ path, compact = false }: { path: string; compact?: boolean }) {
  const faqs = getPublishedFaqs(path);
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-heading" className={compact ? "" : "py-16 md:py-20"}>
      <div className={compact ? "" : "mx-auto max-w-4xl px-5 sm:px-8"}>
        <SectionHeading
          id="faq-heading"
          eyebrow="FAQ"
          title="Frequently asked questions"
          center={!compact}
        />
        {groupFaqs(path, faqs).map((group, gi) => (
          <div key={group.label ?? "all"} className={gi > 0 ? "mt-10" : undefined}>
            {group.label && (
              <h3 className="mb-4 flex items-center gap-2 text-lg font-black">
                <span className="h-5 w-1.5 rounded-full bg-[#595AE4]" aria-hidden />
                {group.label}
              </h3>
            )}
            <div className="space-y-3">
              {group.items.map((f, i) => (
                <details
                  key={f.question}
                  open={gi === 0 && i === 0}
                  className="group rounded-3xl border border-[#2B1B3D]/8 bg-white px-6 py-5 shadow-[0_6px_20px_-12px_rgba(43,27,61,0.15)] open:border-[#595AE4]/40"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span className="text-base font-extrabold leading-snug md:text-lg">{f.question}</span>
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[#595AE4] transition-transform group-open:rotate-45">
                      <Plus aria-hidden className="size-4" />
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 leading-relaxed text-[#2B1B3D]/80">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ label, href }: { label: string; href: string }) {
  return (
    <section className="px-5 pb-20 pt-4 sm:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-[#ACFAB5] px-6 py-14 text-center md:px-12 md:py-16">
        <div aria-hidden className="blob-card absolute -left-16 -top-16 size-56 bg-white/30" />
        <div aria-hidden className="blob-card absolute -bottom-20 -right-10 size-64 bg-white/25" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-black uppercase leading-[0.95] tracking-tight text-[#102B19] md:text-5xl">
            Talk to a California-licensed physician
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-medium leading-relaxed text-[#102B19]/80">
            Start a private telehealth evaluation. If the physician determines you qualify, your
            letter is issued in line with California&apos;s AB 468 requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={href}>
              {label} <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function LinkList({ links, heading }: { links: InternalLink[]; heading: string }) {
  if (!links.length) return null;
  return (
    <div>
      <h2 className="mb-3 text-sm font-black uppercase tracking-[0.14em] text-[#2B1B3D]/60">{heading}</h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              href={l.to}
              className="group flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 font-bold text-[#2B1B3D] transition-colors hover:bg-[#F3E8FF] hover:text-[#595AE4]"
            >
              {l.anchor}
              <ArrowRight aria-hidden className="size-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full-width row of silo-colored pills (hub / utility pages). */
function RelatedPills({ links, heading }: { links: InternalLink[]; heading: string }) {
  if (!links.length) return null;
  return (
    <section aria-label={heading}>
      <h2 className="mb-5 text-center text-xs font-extrabold uppercase tracking-[0.18em] text-[#595AE4]">
        {heading}
      </h2>
      <ul className="flex flex-wrap justify-center gap-3">
        {links.map((l) => {
          const target = findPage(l.to);
          const theme = themeFor(target ?? { silo: "Home", path: l.to });
          const Icon = theme.Icon;
          return (
            <li key={l.to}>
              <Link
                href={l.to}
                className="group inline-flex items-center gap-2.5 rounded-full border-2 bg-white py-2 pl-2 pr-5 font-extrabold text-[#2B1B3D] shadow-[0_6px_18px_-10px_rgba(43,27,61,0.3)] transition-all hover:-translate-y-0.5"
                style={{ borderColor: theme.border }}
              >
                <span
                  className="flex size-9 items-center justify-center rounded-full"
                  style={{ backgroundColor: theme.bg, color: theme.text }}
                >
                  <Icon aria-hidden className="size-4" />
                </span>
                {l.anchor}
                <ArrowRight aria-hidden className="size-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Sidebar({ page, blocks, ctaLabel }: { page: SitePage; blocks: ReturnType<typeof getLinkBlocks>; ctaLabel: string | null }) {
  const theme = themeFor(page);
  const headings = getContent(page.path).headings ?? [];
  return (
    <aside className="flex flex-col gap-6 lg:h-full">
      {page.schema.eeat && (
        <Panel className="p-6">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#595AE4]">
              <Stethoscope aria-hidden className="size-5" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B1B3D]/55">Physician</p>
              <Link href="/about/dr-robert-clendenin-md/" className="font-black hover:text-[#595AE4]">
                Dr. {business.physician.name}
              </Link>
              <p className="mt-1 text-sm font-medium text-[#2B1B3D]/70">California-licensed physician</p>
              <Link
                href="/about/verify-our-license/"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#595AE4] underline-offset-4 hover:underline"
              >
                <BadgeCheck aria-hidden className="size-4" /> Verify the license
              </Link>
            </div>
          </div>
        </Panel>
      )}

      {(blocks.related.length > 0 || blocks.relatedTopics.length > 0 || blocks.backToHub) && (
        <Panel className="space-y-6 p-5">
          <LinkList links={blocks.related} heading="Related guides" />
          <LinkList links={blocks.relatedTopics} heading="Related topics" />
          {blocks.backToHub && (
            <Link
              href={blocks.backToHub.to}
              className="flex items-center gap-2 rounded-2xl bg-[#F9F8F4] px-3 py-3 text-sm font-extrabold hover:text-[#595AE4]"
            >
              <ArrowLeft aria-hidden className="size-4" /> Back to {blocks.backToHub.anchor}
            </Link>
          )}
        </Panel>
      )}
      <div className="space-y-6 lg:sticky lg:top-6">
      {headings.length >= 2 && (
        <nav aria-label="On this page" className="hidden rounded-[28px] border border-[#2B1B3D]/8 bg-white p-5 shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)] lg:block">
          <p className="mb-2 px-3 text-xs font-black uppercase tracking-[0.14em] text-[#2B1B3D]/55">On this page</p>
          <ol className="space-y-0.5 text-sm font-bold">
            {headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`} className="block rounded-xl px-3 py-2 leading-snug text-[#2B1B3D]/80 hover:bg-[#F3E8FF] hover:text-[#595AE4]">
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {ctaLabel && blocks.cta && (
        <div className="rounded-[28px] border-2 p-6" style={{ backgroundColor: theme.bg, borderColor: theme.border }}>
          <p className="text-lg font-black leading-snug">Ready for your evaluation?</p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-[#2B1B3D]/75">
            Private telehealth visits with a California-licensed physician.
          </p>
          <ButtonLink href={ctaHref(blocks.cta.to)} className="mt-5 w-full">
            {ctaLabel} <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      )}

      </div>
    </aside>
  );
}

/** Dev-only editorial brief so writers see what each page still needs. */
function ContentBrief({ path }: { path: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  const page = getPage(path);
  const pending = getAllFaqs(path).filter((f) => !f.answer);
  return (
    <aside className="mx-auto my-8 max-w-4xl rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-6 text-sm text-amber-950">
      <p className="font-black">Content brief (visible in development only)</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>
          {page.id} · {page.pageType} · target {page.targetWords?.toLocaleString("en-US")} words ·
          intent: {page.seo.intent}
        </li>
        <li>Primary keyword: {page.seo.primaryKeyword}</li>
        <li>Secondary: {page.seo.secondaryKeywords.join(", ")}</li>
        {!getContent(path).Body && <li>Body copy: not written (add it in content/pages.tsx)</li>}
        {page.schema.eeat && !getContent(path).lastReviewed && (
          <li>YMYL page: add lastReviewed date once the physician has reviewed it</li>
        )}
      </ul>
      {pending.length > 0 && (
        <>
          <p className="mt-3 font-bold">FAQ answers not yet published ({pending.length}):</p>
          <ul className="mt-1 list-disc pl-5">
            {pending.map((f) => (
              <li key={f.question}>
                {f.question}
                {f.hold && <span className="text-amber-700"> (on hold: {f.hold})</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Page template                                                       */
/* ------------------------------------------------------------------ */

const ARTICLE_TYPES = ["Article", "Condition", "Howto", "City", "Comparison"];

/**
 * Renders any blueprint page with one consistent design: hero, body, the
 * silo-compliant link blocks from the Internal Links tab, FAQ and CTA.
 * Hubs get a full-width card grid; articles get a main column + sticky sidebar.
 * `children` is page-specific UI rendered in the main column.
 */
export function StandardPage({ path, children }: { path: string; children?: ReactNode }) {
  const page = getPage(path);
  const content = getContent(path);
  const blocks = getLinkBlocks(path);
  const howTo = getHowToSteps(path);
  const Body = content.Body;
  const ctaLabel = page.primaryCta && page.primaryCta !== "Submit" ? page.primaryCta : null;
  const isArticle = ARTICLE_TYPES.includes(page.pageType) || (page.pageType === "About" && page.depth === 2);
  const cardLinks = [...blocks.cards, ...blocks.homeHubs];

  const main = (
    <>
      {Body && (
        <article className="prose-content">
          <Body />
        </article>
      )}

      {children}

      {howTo && (
        <section aria-labelledby="howto-heading">
          <SectionHeading id="howto-heading" eyebrow="Step by step" title={howTo.name} />
          <ol className="space-y-4">
            {howTo.steps.map((s, i) => (
              <li key={s.name} className="flex gap-5 rounded-[28px] bg-white p-6 shadow-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#595AE4] text-lg font-black text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold">{s.name}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#2B1B3D]/80">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {blocks.contextual.length > 0 && (
        <aside className="rounded-[28px] border-2 border-dashed border-[#595AE4]/40 bg-white p-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#595AE4]">See also</p>
          <ul className="mt-3 space-y-2">
            {blocks.contextual.map((l) => (
              <li key={l.to}>
                <Link href={l.to} className="group inline-flex items-center gap-2 text-lg font-extrabold hover:text-[#595AE4]">
                  {l.anchor.charAt(0).toUpperCase() + l.anchor.slice(1)}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </>
  );

  return (
    <PageShell>
      <JsonLd data={getPageGraph(path)} />
      <PageHero page={page} ctaLabel={ctaLabel} cta={blocks.cta} />

      {isArticle ? (
        <Container className="py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              {main}
              <FaqSection path={path} compact />
              {cardLinks.length > 0 && (
                <section aria-labelledby="explore-heading">
                  <SectionHeading id="explore-heading" eyebrow="Keep exploring" title="Where to go next" />
                  <div className="grid gap-6 sm:grid-cols-2">
                    {cardLinks.map((l) => (
                      <PageCard key={l.to} href={l.to} title={l.anchor} />
                    ))}
                  </div>
                </section>
              )}
            </div>
            <div className="lg:col-span-4">
              <Sidebar page={page} blocks={blocks} ctaLabel={ctaLabel} />
            </div>
          </div>
        </Container>
      ) : (
        <>
          {(Body || children || howTo || blocks.contextual.length > 0) && (
            <Container narrow className="space-y-12 pt-14 md:pt-20">
              {main}
            </Container>
          )}

          {cardLinks.length > 0 && (
            <section aria-labelledby="cards-heading" className="pt-16 md:pt-20">
              <Container>
                <SectionHeading
                  id="cards-heading"
                  eyebrow={page.pageType === "Hub" ? `${page.navLabel} guides` : "Explore"}
                  title={page.pageType === "Hub" ? `Everything about ${page.navLabel.toLowerCase()}` : "Where to go next"}
                  intro={page.pageType === "Hub" ? page.seo.description : undefined}
                />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {cardLinks.map((l) => (
                    <PageCard key={l.to} href={l.to} title={l.anchor} />
                  ))}
                </div>
              </Container>
            </section>
          )}

          <FaqSection path={path} />

          {(blocks.related.length > 0 || blocks.relatedTopics.length > 0 || blocks.backToHub) && (
            <Container className="space-y-10 pb-16">
              <RelatedPills links={blocks.related} heading="Related guides" />
              <RelatedPills links={blocks.relatedTopics} heading="Related topics" />
              {blocks.backToHub && (
                <Link
                  href={blocks.backToHub.to}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-extrabold shadow-sm hover:text-[#595AE4]"
                >
                  <ArrowLeft aria-hidden className="size-4" /> Back to {blocks.backToHub.anchor}
                </Link>
              )}
            </Container>
          )}
          {!cardLinks.length && !getPublishedFaqs(path).length && <div className="pb-8" />}
        </>
      )}

      {ctaLabel && blocks.cta && <CtaBand label={ctaLabel} href={ctaHref(blocks.cta.to)} />}

      <ContentBrief path={path} />
    </PageShell>
  );
}
