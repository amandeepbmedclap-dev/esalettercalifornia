import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { cacheLife } from "next/cache";
import { ArrowDown } from "lucide-react";
import { JsonLd } from "@/components/site/json-ld";
import { SteppedCtaBanner } from "@/components/site/cta-banner";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/site/reveal";
import { PageShell } from "@/components/site/page-template";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container, Eyebrow } from "@/components/site/ui";
import { getContent } from "@/content/pages";
import { blogPosts, getPage } from "@/lib/data";
import { getPageGraph } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { APPLY_HREF } from "@/lib/site";

const PATH = "/blog/";
export const metadata = buildMetadata(PATH);

const FEATURED_GUIDES = [
  {
    href: "/esa-letter/",
    category: "ESA Documentation",
    tag: "Core Guide",
    title: "Emotional Support Animal (ESA) letters in California: AB 468 rules, eligibility, and steps.",
    image: "/images/photos/blog-1.jpg",
    alt: "A ginger kitten asleep on a cosy bed",
  },
  {
    href: "/housing/",
    category: "Fair Housing & FEHA",
    tag: "Tenant Rights",
    title: "California housing protections: no-pets policies, pet fees, deposits, and HOA rules.",
    image: "/images/photos/blog-2.jpg",
    alt: "A couple sitting on a sofa with their poodle",
  },
  {
    href: "/psychiatric-service-dog/",
    category: "ADA & Task Training",
    tag: "Service Dogs",
    title: "Psychiatric service dog letters, task training standards, and public access rights.",
    image: "/images/photos/blog-3.jpg",
    alt: "A Rhodesian Ridgeback on a leash in a busy street",
  },
  {
    href: "/esa-vs-psd/",
    category: "Legal Comparison",
    tag: "Bridge Guide",
    title: "ESA vs. Psychiatric Service Dog: choosing the right path for your needs.",
    image: "/images/photos/blog-4.jpg",
    alt: "A dog and a cat cuddled up together on the grass",
  },
];

/** Blog posts first (newest first), then the evergreen guides. */
const CARDS = [
  ...blogPosts.map((b) => ({
    href: b.page.path,
    category: b.category,
    tag: b.tag,
    title: b.page.seo.h1,
    image: b.hero.src,
    alt: b.hero.alt,
  })),
  ...FEATURED_GUIDES,
];

/**
 * Blog index revalidates daily (Cache Components equivalent of revalidate = 86400).
 * Styled after Medora's /blog 50/50 split hero + 2-column article showcase.
 */
export default async function Page() {
  "use cache";
  cacheLife("days");
  const page = getPage(PATH);
  const article = getContent(PATH);
  const sections = article.sections ?? [];
  const guideStart = sections.findIndex((section) =>
    section.title.startsWith("Why a legitimate letter matters"),
  );
  const librarySections = guideStart === -1 ? sections : sections.slice(0, guideStart);
  const guideSections = guideStart === -1 ? [] : sections.slice(guideStart);

  return (
    <PageShell bleed>
      <JsonLd data={getPageGraph(PATH)} />

      {/* Medora /blog 50/50 split hero */}
      <section data-hero="light" className="grid min-h-[78vh] bg-[#F3F1EB] pt-16 lg:grid-cols-2 lg:pt-0">
        <div className="relative min-h-[340px] overflow-hidden lg:min-h-full">
          <Image
            src="/images/photos/blog-feat.jpg"
            alt="A woman reading by a sunny window with her dogs"
            fill
            fetchPriority="high"
            loading="eager"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25 lg:hidden" />
        </div>

        <div className="flex flex-col justify-between px-6 py-12 sm:px-12 lg:px-16 lg:pb-16 lg:pt-32">
          <div>
            <Breadcrumbs path={PATH} />
            <div className="mt-5">
              <Eyebrow>California Insights</Eyebrow>
            </div>
            <h1 className="mt-5 text-4xl font-normal leading-[1.08] tracking-[-0.04em] text-[#0A0A0A] sm:text-5xl lg:text-[56px]">
              {page.seo.h1}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4D4D4D] md:text-base">
              {page.seo.description}
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <a
              href="#articles"
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#0A0A0A]"
            >
              <span>Explore guides</span>
              <span className="flex size-11 items-center justify-center rounded-full border border-black/15 bg-white transition-transform duration-300 group-hover:translate-y-1">
                <ArrowDown className="size-4" aria-hidden />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section id="articles" className="bg-white py-20 md:py-28">
        <Container>
          {librarySections.length ? (
            <article className="prose-content mb-14">
              {librarySections.map((section) => (
                <Fragment key={section.id}>
                  <h2 id={section.id}>{section.title}</h2>
                  <section.Body />
                </Fragment>
              ))}
            </article>
          ) : null}

          {/* Medora /blog 2-column staggered guide cards */}
          <StaggerGrid stagger={0.08} className="grid gap-10 md:grid-cols-2">
            {CARDS.map((guide, i) => (
              <StaggerItem key={guide.href} className={i % 2 === 1 ? "md:mt-10" : ""}>
                <Link href={guide.href} className="group block">
                  <div className="photo-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F3F1EB]">
                    <Image
                      src={guide.image}
                      alt={guide.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#4D4D4D]">
                    <span>{guide.category}</span>
                    <span>{guide.tag}</span>
                  </div>
                  <div className="medora-accent-rule my-3" />
                  <h2 className="text-xl font-medium leading-snug tracking-[-0.02em] text-[#0A0A0A] transition-opacity group-hover:opacity-75 sm:text-2xl">
                    {guide.title}
                  </h2>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {guideSections.length ? (
            <div className="mt-20 border-t border-black/[0.06] pt-16">
              <Eyebrow>California guide</Eyebrow>
              <h2 className="mt-4 max-w-3xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]">
                Why a legitimate letter matters
              </h2>
              <article className="prose-content mt-8 max-w-3xl">
                {guideSections.map((section) => (
                  <Fragment key={section.id}>
                    <h2 id={section.id}>{section.title}</h2>
                    <section.Body />
                  </Fragment>
                ))}
              </article>
            </div>
          ) : null}
        </Container>
      </section>

      <SteppedCtaBanner label="Start evaluation" href={APPLY_HREF} />
    </PageShell>
  );
}
