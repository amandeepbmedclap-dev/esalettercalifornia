import Image from "next/image";
import Link from "next/link";
import { Fragment, type ComponentType, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, ShieldCheck, Stethoscope } from "lucide-react";
import {
  findPage,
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
import {
  ExclusiveFaqAccordion,
  SteppedCtaBanner,
} from "./medora-interactive";
import {
  HeroScrollFrame,
  ServiceScaleRow,
} from "./medora-motion";
import {
  DirectionalReveal,
  ParallaxMedia,
  ScrollScrubBlock,
  StaggerGrid,
  StaggerItem,
} from "./reveal";
import { ButtonLink, Container, Eyebrow, Panel, SectionHeading } from "./ui";
import { PageCard } from "./page-card";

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
export function PageShell({ children, bleed = false }: { children: ReactNode; bleed?: boolean }) {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className={
          bleed
            ? "flex-1 bg-white text-[#0A0A0A]"
            : "flex-1 bg-white pt-[4.5rem] text-[#0A0A0A]"
        }
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Heroes & Shared Sections                                            */
/* ------------------------------------------------------------------ */

const HEROES: { src: string; alt: string; position?: string }[] = [
  { src: "/images/photos/hero-a.jpg", alt: "A golden retriever sitting in a field of yellow flowers" },
  { src: "/images/photos/hero-b.jpg", alt: "A tabby cat looking toward the camera", position: "object-[50%_30%]" },
  { src: "/images/photos/hero-c.jpg", alt: "A dog leaping through golden grass" },
  { src: "/images/photos/hero-d.jpg", alt: "A man relaxing on a sofa with his two dogs" },
  { src: "/images/photos/hero-e.jpg", alt: "A smiling corgi in a harness by a blue lake" },
  { src: "/images/photos/hero-f.jpg", alt: "A woman sitting with her white dog in a bright living room" },
  { src: "/images/photos/hero-g.jpg", alt: "A shaggy dog stretched out in a patch of sunlight" },
  { src: "/images/photos/hero-h.jpg", alt: "A tabby kitten resting on a fluffy blanket" },
];

/** Fixed hero photo per section hub, so no two hubs open on the same photo. */
const HUB_HERO: Record<string, number> = {
  "/esa-letter/": 0,
  "/psychiatric-service-dog/": 6,
  "/qualifying-conditions/": 7,
  "/housing/": 3,
  "/travel/": 4,
  "/locations/": 2,
  "/how-it-works/": 5,
  "/about/": 1,
};

function heroIndex(path: string) {
  if (path in HUB_HERO) return HUB_HERO[path];
  let n = 0;
  for (const char of path) n = (n + char.charCodeAt(0)) % HEROES.length;
  return n;
}

function heroFor(path: string) {
  return HEROES[heroIndex(path)];
}

/** Photos used inside chapter layouts (intro + photo breaks). */
const CHAPTER_PHOTOS: { src: string; alt: string }[] = [
  { src: "/images/photos/svc-esa.jpg", alt: "A woman smiling as she cuddles her cat" },
  { src: "/images/photos/svc-telehealth.jpg", alt: "A woman working on a laptop beside her sleeping dog" },
  { src: "/images/photos/guide-housing.jpg", alt: "A dachshund peeking out of a moving box" },
  { src: "/images/photos/scen-renters.jpg", alt: "A small Yorkshire terrier asleep on a couch" },
  { src: "/images/photos/scen-campus.jpg", alt: "A student reading in a park beside her dog" },
  { src: "/images/photos/scen-hoa.jpg", alt: "A dog napping on a porch bench in the sun" },
  { src: "/images/photos/scen-travel.jpg", alt: "Two service dogs in vests in front of an airplane" },
  { src: "/images/photos/home-beach.jpg", alt: "A dog carrying a ball along the shore at sunset" },
  { src: "/images/photos/home-physician.jpg", alt: "An older man holding his dog close at home" },
  { src: "/images/photos/about-1.jpg", alt: "A woman hugging her dog at home" },
  { src: "/images/photos/about-3.jpg", alt: "A small dog running across a sunlit lawn" },
  { src: "/images/photos/blog-2.jpg", alt: "A couple sitting on a sofa with their poodle" },
  { src: "/images/photos/blog-4.jpg", alt: "A dog and a cat cuddled up together on the grass" },
  { src: "/images/photos/contact.jpg", alt: "A woman relaxing by a window with her dog" },
];

/** n distinct chapter photos for a page, chosen by its path. */
function chapterPhotosFor(path: string, n: number) {
  let h = 7;
  for (const char of path) h = (h * 31 + char.charCodeAt(0)) % 100003;
  return Array.from({ length: n }, (_, i) => CHAPTER_PHOTOS[(h + i * 5) % CHAPTER_PHOTOS.length]);
}

/** Card photos: a run through every photo, so cards in one grid never repeat (up to 22). */
function cardPhotosFor(path: string, n: number) {
  const pool = [...HEROES, ...CHAPTER_PHOTOS];
  const start = heroIndex(path) * 3;
  return Array.from({ length: n }, (_, i) => pool[(start + i) % pool.length]);
}

/** FAQ side photo: half the pool away from the hero, so a page never repeats its own hero. */
function faqPhotoFor(path: string) {
  return HEROES[(heroIndex(path) + HEROES.length / 2) % HEROES.length];
}

function splitHeadlineAccent(h1: string) {
  const words = h1.trim().split(/\s+/);
  if (words.length <= 2) return { lead: h1, accent: "" };
  return {
    lead: words.slice(0, -2).join(" "),
    accent: words.slice(-2).join(" "),
  };
}

/**
 * One shared hero for every internal page (hubs and articles), matching the
 * home hero: full-bleed photo that eases out of a zoom, a bottom-weighted
 * gradient for legibility, and copy anchored bottom-left so the photo's
 * subject stays visible.
 */
function InnerHero({
  page,
  ctaLabel,
  cta,
}: {
  page: SitePage;
  ctaLabel: string | null;
  cta: InternalLink | null;
}) {
  const hero = heroFor(page.path);
  const content = getContent(page.path);
  const theme = themeFor(page);
  const Icon = theme.Icon;
  const showReview = Boolean(page.schema.eeat && content.lastReviewed);
  const { lead, accent } = splitHeadlineAccent(page.seo.h1);

  return (
    <section data-hero="photo" className="bg-white">
      <HeroScrollFrame curtainHeightClass="h-[78vh]" curtainClassName="z-30">
        <div className="relative flex min-h-[100svh] flex-col overflow-hidden text-white">
          <div className="medora-hero-zoom absolute inset-0 origin-center will-change-transform">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              fetchPriority="high"
              loading="eager"
              sizes="100vw"
              className={`object-cover ${hero.position ?? "object-center"}`}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />

          <Container className="relative z-20 flex flex-1 flex-col justify-end pb-[30vh] pt-32 md:pb-[28vh]">
            <div className="medora-hero-rise grid w-full items-end gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.72fr)]">
              <div>
                <Breadcrumbs path={page.path} light />
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-[#0A0A0A]">
                    <Icon aria-hidden className="size-3.5" />
                    {page.depth === 0 ? "California Telehealth" : siloLabel(page.silo)}
                  </span>
                </div>
                <h1 className="mt-5 max-w-4xl text-4xl font-normal leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-[64px]">
                  {lead} {accent && <span className="font-serif italic font-normal">{accent}</span>}
                </h1>
              </div>

              <div className="max-w-md lg:pb-1">
                <p className="text-[15px] leading-[1.5] text-white/85 md:text-[17px]">{page.seo.description}</p>
                {(ctaLabel && cta) || showReview ? (
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {ctaLabel && cta && (
                      <ButtonLink href={ctaHref(cta.to)} arrow>
                        {ctaLabel}
                      </ButtonLink>
                    )}
                    {showReview && (
                      <p className="inline-flex items-center gap-2 text-xs text-white/80">
                        <ShieldCheck aria-hidden className="size-4 shrink-0 text-[#F9B649]" />
                        <span>
                          Reviewed {formatDate(content.lastReviewed!)} by{" "}
                          <Link href="/about/dr-robert-clendenin-md/" className="underline underline-offset-4">
                            Dr. {business.physician.name}
                          </Link>
                        </span>
                      </p>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          </Container>
        </div>
      </HeroScrollFrame>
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

/**
 * Magazine-style body for hub and standalone pages: the Markdown intro
 * becomes a lead beside a photo, each ## section a numbered chapter band
 * (sticky title left, copy right, alternating white / cream), with wide
 * photo breaks so long guides don't read as one blog column.
 */
function ChapterBody({
  path,
  Intro,
  sections,
}: {
  path: string;
  Intro?: ComponentType;
  sections: { title: string; id: string; Body: ComponentType }[];
}) {
  const [lead, ...breaks] = chapterPhotosFor(path, 3);
  // Photo breaks after chapters 3 and 7, only when chapters follow them.
  const breakAfter = [2, 6].filter((i) => i < sections.length - 1);

  return (
    <div>
      {Intro && (
        <section aria-label="At a glance" className="bg-white py-20 md:py-28">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <DirectionalReveal direction="up" className="lg:col-span-7">
                <Eyebrow>At a glance</Eyebrow>
                <div className="prose-content chapter-intro mt-6">
                  <Intro />
                </div>
              </DirectionalReveal>
              <ScrollScrubBlock fromY={150} fromScale={0.85} className="lg:col-span-5">
                <ParallaxMedia className="photo-frame aspect-[4/5] w-full rounded-2xl bg-[#F3F1EB]">
                  <Image src={lead.src} alt={lead.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                </ParallaxMedia>
              </ScrollScrubBlock>
            </div>
          </Container>
        </section>
      )}

      {sections.map((sec, i) => {
        const breakIndex = breakAfter.indexOf(i);
        const photo = breakIndex >= 0 ? breaks[breakIndex] : null;
        return (
          <Fragment key={sec.id || i}>
            <section
              aria-labelledby={sec.id}
              className={`border-t border-black/[0.06] py-16 md:py-24 ${i % 2 ? "bg-[#F8F4F1]" : "bg-white"}`}
            >
              <Container>
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <DirectionalReveal direction="up">
                        <span className="font-mono-label text-sm text-[#A8A8A8]">
                          {String(i + 1).padStart(2, "0")}/
                        </span>
                        <h2
                          id={sec.id}
                          className="mt-3 scroll-mt-28 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[36px]"
                        >
                          {sec.title}
                        </h2>
                        <div aria-hidden className="mt-6 h-0.5 w-12 bg-[#F9B649]" />
                      </DirectionalReveal>
                    </div>
                  </div>
                  <DirectionalReveal direction="up" delay={0.05} className="lg:col-span-8">
                    <div className="prose-content">
                      <sec.Body />
                    </div>
                  </DirectionalReveal>
                </div>
              </Container>
            </section>

            {photo && (
              <ParallaxMedia className="h-[48vh] min-h-[320px] w-full bg-[#0A0A0A] md:h-[64vh]">
                <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" />
              </ParallaxMedia>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Per-section layouts: each silo gets its own hero + hub body design   */
/* ------------------------------------------------------------------ */

type HeroVariant = "photo" | "split-dark" | "split-light" | "editorial" | "editorial-navy" | "centered" | "minimal";
type BodyVariant = "chapters" | "zigzag" | "cards" | "timeline" | "document";

/** Which hero and (hub) body layout each part of the site uses. */
const SILO_LAYOUT: Record<string, { hero: HeroVariant; body: BodyVariant }> = {
  "Silo 1 - ESA Letters": { hero: "photo", body: "chapters" },
  "Silo 2 - Psychiatric Service Dogs": { hero: "split-dark", body: "zigzag" },
  "Silo 3 - Qualifying Conditions": { hero: "editorial", body: "cards" },
  "Silo 4 - Housing Rights": { hero: "split-light", body: "document" },
  "Silo 5 - Travel": { hero: "centered", body: "zigzag" },
  "Silo 6 - Locations": { hero: "editorial-navy", body: "cards" },
  "Silo 7 - How It Works & Pricing": { hero: "minimal", body: "timeline" },
  "Silo 8 - About & Trust": { hero: "split-light", body: "chapters" },
  "Bridge page": { hero: "photo", body: "chapters" },
  Utility: { hero: "minimal", body: "document" },
  Legal: { hero: "minimal", body: "document" },
};

const layoutFor = (page: SitePage) => SILO_LAYOUT[page.silo] ?? { hero: "photo" as const, body: "chapters" as const };

type HeroProps = { page: SitePage; ctaLabel: string | null; cta: InternalLink | null };
type BodyProps = { path: string; Intro?: ComponentType; sections: { title: string; id: string; Body: ComponentType }[] };

/** Breadcrumbs, pill, headline, description, CTA and review line, in a light or dark tone. */
function HeroCopy({
  page,
  ctaLabel,
  cta,
  dark,
  center = false,
  size = "lg",
}: HeroProps & { dark: boolean; center?: boolean; size?: "lg" | "md" }) {
  const content = getContent(page.path);
  const Icon = themeFor(page).Icon;
  const showReview = Boolean(page.schema.eeat && content.lastReviewed);
  const { lead, accent } = splitHeadlineAccent(page.seo.h1);

  return (
    <div className={`medora-hero-rise ${center ? "mx-auto max-w-3xl text-center" : ""}`}>
      <div className={center ? "flex justify-center" : ""}>
        <Breadcrumbs path={page.path} light={dark} />
      </div>
      <div className={`mt-5 flex ${center ? "justify-center" : ""}`}>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium ${
            dark ? "bg-white text-[#0A0A0A]" : "bg-[#0A0A0A] text-white"
          }`}
        >
          <Icon aria-hidden className="size-3.5" />
          {page.depth === 0 ? "California Telehealth" : siloLabel(page.silo)}
        </span>
      </div>
      <h1
        className={`mt-5 font-normal leading-[1.06] tracking-[-0.04em] ${
          size === "lg" ? "text-4xl sm:text-5xl lg:text-[60px]" : "text-4xl sm:text-5xl"
        } ${dark ? "text-white" : "text-[#0A0A0A]"}`}
      >
        {lead} {accent && <span className="font-serif italic font-normal">{accent}</span>}
      </h1>
      <p
        className={`mt-5 max-w-xl text-[15px] leading-[1.5] md:text-[17px] ${center ? "mx-auto" : ""} ${
          dark ? "text-white/80" : "text-[#4D4D4D]"
        }`}
      >
        {page.seo.description}
      </p>
      {(ctaLabel && cta) || showReview ? (
        <div className={`mt-7 flex flex-wrap items-center gap-4 ${center ? "justify-center" : ""}`}>
          {ctaLabel && cta && (
            <ButtonLink href={ctaHref(cta.to)} arrow>
              {ctaLabel}
            </ButtonLink>
          )}
          {showReview && (
            <p className={`inline-flex items-center gap-2 text-xs ${dark ? "text-white/75" : "text-[#4D4D4D]"}`}>
              <ShieldCheck aria-hidden className="size-4 shrink-0 text-[#F9B649]" />
              <span>
                Reviewed {formatDate(content.lastReviewed!)} by{" "}
                <Link href="/about/dr-robert-clendenin-md/" className="underline underline-offset-4">
                  Dr. {business.physician.name}
                </Link>
              </span>
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

function HeroPhoto({ path, sizes, className = "" }: { path: string; sizes: string; className?: string }) {
  const hero = heroFor(path);
  return (
    <div className={`medora-hero-zoom absolute inset-0 origin-center will-change-transform ${className}`}>
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        fetchPriority="high"
        loading="eager"
        sizes={sizes}
        className={`object-cover ${hero.position ?? "object-center"}`}
      />
    </div>
  );
}

/** Picks the hero design for the page's section. */
function SectionHero(props: HeroProps) {
  const variant = layoutFor(props.page).hero;
  const path = props.page.path;

  switch (variant) {
    case "split-dark":
    case "split-light": {
      const dark = variant === "split-dark";
      return (
        <section
          data-hero={dark ? "photo" : "light"}
          className={`grid min-h-[92svh] lg:grid-cols-2 ${dark ? "bg-[#212733]" : "bg-[#F3F1EB]"}`}
        >
          <div className={`relative min-h-[46svh] overflow-hidden lg:min-h-full ${dark ? "lg:order-2" : "order-2"}`}>
            <HeroPhoto path={path} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="flex items-end px-6 pb-14 pt-28 sm:px-12 lg:px-16 lg:pb-20 lg:pt-36">
            <HeroCopy {...props} dark={dark} size="md" />
          </div>
        </section>
      );
    }

    case "editorial":
    case "editorial-navy": {
      const dark = variant === "editorial-navy";
      return (
        <section
          data-hero={dark ? "photo" : "light"}
          className={`${dark ? "bg-[#212733]" : "bg-[#F3F1EB]"} pb-16 pt-32 md:pb-24 md:pt-40`}
        >
          <Container>
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <HeroCopy {...props} dark={dark} />
              </div>
              <div className="lg:col-span-5">
                <div className="photo-frame relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                  <HeroPhoto path={path} sizes="(min-width: 1024px) 38vw, 100vw" />
                </div>
              </div>
            </div>
          </Container>
        </section>
      );
    }

    case "centered":
      return (
        <section data-hero="photo" className="relative flex min-h-[78svh] items-center overflow-hidden bg-[#0A0A0A]">
          <HeroPhoto path={path} sizes="100vw" />
          <div className="absolute inset-0 bg-black/55" />
          <Container className="relative z-10 pb-16 pt-32">
            <HeroCopy {...props} dark center />
          </Container>
        </section>
      );

    case "minimal":
      return (
        <section data-hero="light" className="border-b border-black/[0.06] bg-white pb-14 pt-32 md:pb-20 md:pt-40">
          <Container>
            <div className="max-w-4xl">
              <HeroCopy {...props} dark={false} />
            </div>
          </Container>
        </section>
      );

    default:
      return <InnerHero {...props} />;
  }
}

/** Shared "At a glance" intro used by the non-chapter bodies. */
function IntroLead({ Intro, path, photo = true }: { Intro?: ComponentType; path: string; photo?: boolean }) {
  if (!Intro) return null;
  const [lead] = chapterPhotosFor(path, 1);
  return (
    <section aria-label="At a glance" className="bg-white py-20 md:py-28">
      <Container>
        <div className={`grid items-center gap-12 ${photo ? "lg:grid-cols-12" : ""}`}>
          <DirectionalReveal direction="up" className={photo ? "lg:col-span-7" : "max-w-3xl"}>
            <Eyebrow>At a glance</Eyebrow>
            <div className="prose-content chapter-intro mt-6">
              <Intro />
            </div>
          </DirectionalReveal>
          {photo && (
            <ScrollScrubBlock fromY={150} fromScale={0.85} className="lg:col-span-5">
              <ParallaxMedia className="photo-frame aspect-[4/5] w-full rounded-2xl bg-[#F3F1EB]">
                <Image src={lead.src} alt={lead.alt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
              </ParallaxMedia>
            </ScrollScrubBlock>
          )}
        </div>
      </Container>
    </section>
  );
}

const num = (i: number) => `${String(i + 1).padStart(2, "0")}/`;

/** Alternating photo / text rows (service dogs, travel). */
function ZigzagBody({ path, Intro, sections }: BodyProps) {
  const photos = cardPhotosFor(path + "#zigzag", sections.length);
  return (
    <div>
      <IntroLead Intro={Intro} path={path} photo={false} />
      {sections.map((sec, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={sec.id || i}
            aria-labelledby={sec.id}
            className={`py-16 md:py-24 ${i % 2 ? "bg-[#F8F4F1]" : "bg-white"}`}
          >
            <Container>
              <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`lg:sticky lg:top-28 ${flip ? "lg:order-2" : ""}`}>
                  <DirectionalReveal direction={flip ? "right" : "left"} distance={80}>
                    <div className="photo-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F3F1EB]">
                      <Image
                        src={photos[i].src}
                        alt={photos[i].alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover"
                      />
                      <span className="font-mono-label absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs text-[#0A0A0A]">
                        {num(i)}
                      </span>
                    </div>
                  </DirectionalReveal>
                </div>
                <DirectionalReveal direction="up">
                  <h2
                    id={sec.id}
                    className="scroll-mt-28 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[36px]"
                  >
                    {sec.title}
                  </h2>
                  <div aria-hidden className="mt-5 h-0.5 w-12 bg-[#F9B649]" />
                  <div className="prose-content mt-6">
                    <sec.Body />
                  </div>
                </DirectionalReveal>
              </div>
            </Container>
          </section>
        );
      })}
    </div>
  );
}

/** Masonry of section cards on a cream ground (conditions, locations). */
function CardsBody({ path, Intro, sections }: BodyProps) {
  return (
    <div>
      <IntroLead Intro={Intro} path={path} />
      <section aria-label="Guide sections" className="bg-[#F3F1EB] py-20 md:py-28">
        <Container>
          <div className="gap-6 md:columns-2">
            {sections.map((sec, i) => (
              <DirectionalReveal
                key={sec.id || i}
                direction="up"
                delay={(i % 2) * 0.08}
                className="mb-6 break-inside-avoid"
              >
                <article aria-labelledby={sec.id} className="rounded-2xl border border-black/[0.06] bg-white p-7 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#F9B649] text-sm font-medium text-[#0A0A0A]">
                      {i + 1}
                    </span>
                    <span className="font-mono-label text-xs text-[#A8A8A8]">{num(i)}</span>
                  </div>
                  <h2
                    id={sec.id}
                    className="mt-5 scroll-mt-28 text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] sm:text-[28px]"
                  >
                    {sec.title}
                  </h2>
                  <div className="prose-content mt-4">
                    <sec.Body />
                  </div>
                </article>
              </DirectionalReveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

/** Vertical numbered timeline (how it works, pricing). */
function TimelineBody({ path, Intro, sections }: BodyProps) {
  return (
    <div>
      <IntroLead Intro={Intro} path={path} />
      <section aria-label="Step by step" className="bg-[#F8F4F1] py-20 md:py-28">
        <Container>
          <ol className="relative mx-auto max-w-4xl">
            <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-black/10 md:left-7" />
            {sections.map((sec, i) => (
              <li key={sec.id || i} className="relative pb-14 pl-16 last:pb-0 md:pl-24">
                <span className="absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border border-black/10 bg-white text-sm font-medium text-[#0A0A0A] shadow-sm md:size-14 md:text-base">
                  {i + 1}
                </span>
                <DirectionalReveal direction="up" distance={80}>
                  <h2
                    id={sec.id}
                    className="scroll-mt-28 pt-1.5 text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] sm:text-[30px] md:pt-3"
                  >
                    {sec.title}
                  </h2>
                  <div className="prose-content mt-4 rounded-2xl bg-white p-6 md:p-8">
                    <sec.Body />
                  </div>
                </DirectionalReveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </div>
  );
}

/** Document layout with a sticky contents list (housing, legal, utility). */
function DocumentBody({ path, Intro, sections }: BodyProps) {
  return (
    <div>
      <IntroLead Intro={Intro} path={path} />
      <section aria-label="Full guide" className="border-t border-black/[0.06] bg-white py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <nav aria-label="Contents" className="lg:col-span-4">
              <div className="rounded-2xl bg-[#F3F1EB] p-6 lg:sticky lg:top-28">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4D4D4D]">Contents</p>
                <ol className="mt-4 space-y-1">
                  {sections.map((sec, i) => (
                    <li key={sec.id || i}>
                      <a
                        href={`#${sec.id}`}
                        className="group flex gap-3 rounded-lg px-2 py-1.5 text-sm text-[#0A0A0A]/80 transition-colors hover:bg-white hover:text-[#0A0A0A]"
                      >
                        <span className="font-mono-label w-7 shrink-0 text-xs leading-5 text-[#A8A8A8] group-hover:text-[#0A0A0A]">
                          {num(i)}
                        </span>
                        <span className="leading-5">{sec.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
            <div className="space-y-14 lg:col-span-8">
              {sections.map((sec, i) => (
                <DirectionalReveal key={sec.id || i} direction="up" distance={60}>
                  <section aria-labelledby={sec.id} className="border-b border-black/[0.06] pb-14 last:border-0">
                    <span className="font-mono-label text-xs text-[#A8A8A8]">{num(i)}</span>
                    <h2
                      id={sec.id}
                      className="mt-2 scroll-mt-28 text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] sm:text-[30px]"
                    >
                      {sec.title}
                    </h2>
                    <div className="prose-content mt-5">
                      <sec.Body />
                    </div>
                  </section>
                </DirectionalReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

/** Picks the hub body design for the page's section. */
function SectionBody(props: BodyProps & { page: SitePage }) {
  const { page, ...rest } = props;
  switch (layoutFor(page).body) {
    case "zigzag":
      return <ZigzagBody {...rest} />;
    case "cards":
      return <CardsBody {...rest} />;
    case "timeline":
      return <TimelineBody {...rest} />;
    case "document":
      return <DocumentBody {...rest} />;
    default:
      return <ChapterBody {...rest} />;
  }
}

export function FaqSection({ path, compact = false }: { path: string; compact?: boolean }) {
  const faqs = getPublishedFaqs(path);
  if (!faqs.length) return null;

  if (path === "/faq/") {
    const grouped = groupFaqs(path, faqs);
    const groupNames = grouped.map((g) => g.label!).filter(Boolean);
    const flatItems = grouped.flatMap((g) =>
      g.items.map((item) => ({
        question: item.question,
        answer: item.answer,
        group: g.label ?? undefined,
      })),
    );
    return (
      <section aria-labelledby="faq-heading" className="py-20 md:py-28">
        <Container narrow>
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Frequently asked California questions"
            intro="Filter by topic or browse every question answered across our California ESA and psychiatric service dog guides."
          />
          <ExclusiveFaqAccordion items={flatItems} groups={groupNames} />
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="faq-heading" className={compact ? "" : "border-t border-black/[0.06] py-20 md:py-28"}>
      <div className={compact ? "" : "mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12"}>
        {compact ? (
          <>
            <SectionHeading
              id="faq-heading"
              eyebrow="FAQ"
              title="Frequently asked questions"
            />
            <ExclusiveFaqAccordion items={faqs} />
          </>
        ) : (
          // Same layout as the home FAQ: heading + photo left, questions right.
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="flex flex-col lg:col-span-5">
              <DirectionalReveal direction="up">
                <Eyebrow>FAQ</Eyebrow>
                <h2
                  id="faq-heading"
                  className="mt-4 max-w-sm text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
                >
                  Frequently asked questions.
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4D4D4D] md:text-[17px]">
                  Verified answers aligned with California AB 468, FHA, FEHA, and ADA guidance.
                </p>
              </DirectionalReveal>

              <ScrollScrubBlock fromY={150} fromScale={0.85} className="mt-10 lg:mt-14">
                <ParallaxMedia className="photo-frame aspect-[4/3] max-w-[360px] rounded-xl bg-[#F3F1EB]">
                  <Image
                    src={faqPhotoFor(path).src}
                    alt={faqPhotoFor(path).alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 90vw"
                    className={`object-cover ${faqPhotoFor(path).position ?? "object-center"}`}
                  />
                </ParallaxMedia>
              </ScrollScrubBlock>
            </div>

            <div className="lg:col-span-7">
              <ExclusiveFaqAccordion items={faqs} />
              <Link
                href="/faq/"
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-black/25 underline-offset-4 hover:decoration-[#0A0A0A]"
              >
                Browse all California FAQs
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({ label, href }: { label: string; href: string }) {
  return <SteppedCtaBanner label={label} href={href} />;
}

function LinkList({ links, heading }: { links: InternalLink[]; heading: string }) {
  if (!links.length) return null;
  return (
    <div>
      <h2 className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#4D4D4D]">
        {heading}
      </h2>
      <ul className="divide-y divide-black/[0.07]">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              href={l.to}
              className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-[#0A0A0A] transition-opacity hover:opacity-70"
            >
              <span>{l.anchor}</span>
              <ArrowUpRight
                aria-hidden
                className="size-4 shrink-0 text-[#4D4D4D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RelatedPills({ links, heading }: { links: InternalLink[]; heading: string }) {
  if (!links.length) return null;
  return (
    <section aria-label={heading}>
      <h2 className="mb-5 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#4D4D4D]">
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
                className="group inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-[#F3F1EB] py-1.5 pl-1.5 pr-4 text-sm font-medium text-[#0A0A0A] transition-colors duration-300 hover:bg-[#F9B649]"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
                  <Icon aria-hidden className="size-4" />
                </span>
                <span>{l.anchor}</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Sidebar({
  page,
  blocks,
  ctaLabel,
}: {
  page: SitePage;
  blocks: ReturnType<typeof getLinkBlocks>;
  ctaLabel: string | null;
}) {
  const headings = getContent(page.path).headings ?? [];
  return (
    <aside className="flex flex-col gap-6 lg:h-full">
      {page.schema.eeat && (
        <Panel cream className="p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
              <Stethoscope aria-hidden className="size-5" />
            </span>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#4D4D4D]">
                Evaluating Physician
              </p>
              <Link
                href="/about/dr-robert-clendenin-md/"
                className="mt-0.5 inline-block text-base font-medium text-[#0A0A0A] underline-offset-4 hover:underline"
              >
                Dr. {business.physician.name}
              </Link>
              <p className="mt-1 text-xs text-[#4D4D4D]">California-licensed physician</p>
              <Link
                href="/about/verify-our-license/"
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] underline underline-offset-4"
              >
                <BadgeCheck aria-hidden className="size-3.5" /> Verify the license
              </Link>
            </div>
          </div>
        </Panel>
      )}

      {(blocks.related.length > 0 || blocks.relatedTopics.length > 0 || blocks.backToHub) && (
        <Panel className="space-y-6 p-6">
          <LinkList links={blocks.related} heading="Related guides" />
          <LinkList links={blocks.relatedTopics} heading="Related topics" />
          {blocks.backToHub && (
            <Link
              href={blocks.backToHub.to}
              className="flex items-center gap-2 rounded-xl bg-[#F3F1EB] px-4 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#F9B649]"
            >
              <ArrowLeft aria-hidden className="size-4" /> Back to {blocks.backToHub.anchor}
            </Link>
          )}
        </Panel>
      )}

      <div className="space-y-6 lg:sticky lg:top-24">
        {headings.length >= 2 && (
          <nav
            aria-label="On this page"
            className="hidden rounded-2xl border border-black/[0.08] bg-white p-6 lg:block"
          >
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#4D4D4D]">
              On this page
            </p>
            <ol className="space-y-1 text-sm">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="block rounded-xl px-3 py-2 leading-snug text-[#4D4D4D] transition-colors hover:bg-[#F3F1EB] hover:text-[#0A0A0A]"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {ctaLabel && blocks.cta && (
          <div className="rounded-2xl bg-[#0A0A0A] p-6 text-white">
            <Eyebrow light>Telehealth care</Eyebrow>
            <p className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em]">
              Ready for your evaluation?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Private telehealth visits with a California-licensed physician.
            </p>
            <ButtonLink href={ctaHref(blocks.cta.to)} arrow className="mt-5 w-full justify-between">
              {ctaLabel}
            </ButtonLink>
          </div>
        )}
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Page template                                                       */
/* ------------------------------------------------------------------ */

const ARTICLE_TYPES = ["Article", "Condition", "Howto", "City", "Comparison"];

/**
 * Renders every blueprint subpage in the Medora visual system:
 * - Articles/Conditions/Cities get the frosted glass photo hero + 12-col editorial layout
 * - Hubs/Pricing/Apply/About get the full-bleed Medora hub hero + numbered / staggered grids
 * - Optional `beforeBody` slot lets custom routes compose Medora showcase bands seamlessly
 */
export function StandardPage({
  path,
  children,
  beforeBody,
  omitHero = false,
}: {
  path: string;
  children?: ReactNode;
  beforeBody?: ReactNode;
  omitHero?: boolean;
}) {
  const page = getPage(path);
  const content = getContent(path);
  const blocks = getLinkBlocks(path);
  const howTo = getHowToSteps(path);
  const Body = content.Body;
  // "Apply" in the sheet reads as "Start evaluation", matching the home hero.
  const ctaLabel =
    page.primaryCta && page.primaryCta !== "Submit"
      ? page.primaryCta === "Apply"
        ? "Start evaluation"
        : page.primaryCta
      : null;
  const isArticle =
    ARTICLE_TYPES.includes(page.pageType) || (page.pageType === "About" && page.depth === 2);
  const cardLinks = [...blocks.cards, ...blocks.homeHubs];
  // Hubs and standalone pages get the chapter layout; articles keep the reading column.
  const cardPhotos = cardPhotosFor(path, cardLinks.length);
  const useChapters = !isArticle && (content.sections?.length ?? 0) >= 2;

  const main = (
    <>
      {children}

      {Body && !useChapters && (
        <DirectionalReveal direction="up">
          <article className="prose-content">
            <Body />
          </article>
        </DirectionalReveal>
      )}

      {howTo && (
        <section aria-labelledby="howto-heading" className="pt-4">
          <SectionHeading id="howto-heading" eyebrow="Step by step" title={howTo.name} />
          <div className="space-y-4">
            {howTo.steps.map((s, i) => (
              <ServiceScaleRow key={s.name}>
                <div className="grid gap-4 rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 sm:grid-cols-[80px_1fr] sm:items-start sm:p-7">
                  <span className="font-mono-label text-sm text-[#4D4D4D]">
                    {String(i + 1).padStart(3, "0")}/
                  </span>
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em] text-[#0A0A0A] sm:text-xl">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D4D4D] md:text-[15px]">
                      {s.text}
                    </p>
                  </div>
                </div>
              </ServiceScaleRow>
            ))}
          </div>
        </section>
      )}

      {blocks.contextual.length > 0 && (
        <aside className="rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4D4D4D]">
            See also
          </p>
          <ul className="mt-3 space-y-2">
            {blocks.contextual.map((l) => (
              <li key={l.to}>
                <Link
                  href={l.to}
                  className="group inline-flex items-center gap-2 text-base font-medium text-[#0A0A0A] sm:text-lg"
                >
                  <span>{l.anchor.charAt(0).toUpperCase() + l.anchor.slice(1)}</span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </>
  );

  return (
    <PageShell bleed={!omitHero}>
      <JsonLd data={getPageGraph(path)} />

      {!omitHero &&
        <SectionHero page={page} ctaLabel={ctaLabel} cta={blocks.cta} />}

      {beforeBody}

      {isArticle ? (
        <Container className="py-10 md:py-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              {main}
              {cardLinks.length > 0 && (
                <section aria-labelledby="explore-heading">
                  <SectionHeading
                    id="explore-heading"
                    eyebrow="Keep exploring"
                    title="Where to go next"
                  />
                  <StaggerGrid stagger={0.06} className="grid gap-5 sm:grid-cols-2">
                    {cardLinks.map((l, idx) => (
                      <StaggerItem key={l.to}>
                        <PageCard href={l.to} title={l.anchor} index={idx} />
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </section>
              )}
            </div>
            <div className="lg:col-span-4">
              <Sidebar page={page} blocks={blocks} ctaLabel={ctaLabel} />
            </div>
          </div>
        </Container>
      ) : null}

      {/* Articles: full-width FAQ with photo, same as hubs and home. */}
      {isArticle && <FaqSection path={path} />}

      {isArticle ? null : (
        <>
          {useChapters && (
            <SectionBody page={page} path={path} Intro={content.Intro} sections={content.sections ?? []} />
          )}

          {((Body && !useChapters) || children || howTo || blocks.contextual.length > 0) && (
            <Container narrow className="space-y-12 pt-10 md:pt-14">
              {main}
            </Container>
          )}

          {cardLinks.length > 0 && (
            <section aria-labelledby="cards-heading" className="pt-16 md:pt-24">
              <Container>
                <SectionHeading
                  id="cards-heading"
                  eyebrow={page.pageType === "Hub" ? `${page.navLabel} guides` : "Explore"}
                  title={
                    page.pageType === "Hub"
                      ? `Everything about ${page.navLabel.toLowerCase()}`
                      : "Where to go next"
                  }
                  intro={page.pageType === "Hub" ? page.seo.description : undefined}
                />
                <StaggerGrid stagger={0.06} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {cardLinks.map((l, idx) => (
                    <StaggerItem key={l.to}>
                      <PageCard href={l.to} title={l.anchor} index={idx} image={cardPhotos[idx]} />
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </Container>
            </section>
          )}

          <FaqSection path={path} />

          {(blocks.related.length > 0 || blocks.relatedTopics.length > 0 || blocks.backToHub) && (
            <Container className="space-y-10 pb-16 pt-8">
              <RelatedPills links={blocks.related} heading="Related guides" />
              <RelatedPills links={blocks.relatedTopics} heading="Related topics" />
              {blocks.backToHub && (
                <div className="flex justify-center">
                  <Link
                    href={blocks.backToHub.to}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#F3F1EB] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#F9B649]"
                  >
                    <ArrowLeft aria-hidden className="size-4" /> Back to {blocks.backToHub.anchor}
                  </Link>
                </div>
              )}
            </Container>
          )}
          {!cardLinks.length && !getPublishedFaqs(path).length && <div className="pb-10" />}
        </>
      )}

      {ctaLabel && blocks.cta && <CtaBand label={ctaLabel} href={ctaHref(blocks.cta.to)} />}
    </PageShell>
  );
}
