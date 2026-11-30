import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ClipboardCheck,
  FileCheck2,
  House,
  Lock,
  Scale,
  Stethoscope,
  Video,
} from "lucide-react";
import { HeroDogWalker } from "@/components/hero-dog-walker";
import { DeckleCard } from "@/components/deckle-card";
import { ScallopDivider } from "@/components/scallop-divider";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand, FaqSection, PageShell } from "@/components/site/page-template";
import { ButtonLink, Container, Eyebrow, PageCard, SectionHeading } from "@/components/site/ui";
import { getLinkBlocks, getPage } from "@/lib/data";
import { getPageGraph } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { getContent } from "@/content/pages";
import { business } from "@/lib/site";

const PATH = "/";
export const metadata = buildMetadata(PATH);

const trust = [
  { Icon: Stethoscope, title: "California-licensed physician", text: "Every evaluation is completed by a licensed MD." },
  { Icon: Scale, title: "AB 468 compliant", text: "30-day relationship, clinical evaluation and required disclosures." },
  { Icon: Video, title: "Private telehealth", text: "Meet from home, anywhere in California." },
  { Icon: House, title: "Housing & travel guidance", text: "Plain-English guides to your FHA, FEHA and ADA rights." },
];

const letters = [
  {
    href: "/esa-letter/",
    title: "Emotional Support Animal Letter",
    bg: "#C9F7CF",
    border: "#22A55A",
    Icon: FileCheck2,
    text: "For an animal whose companionship helps with a mental or emotional disability. Protected mainly in housing under the FHA and California's FEHA.",
    points: ["No task training required", "Dogs, cats and other animals", "No pet rent or pet deposits"],
  },
  {
    href: "/psychiatric-service-dog/",
    title: "Psychiatric Service Dog Letter",
    bg: "#FCDCBF",
    border: "#E28743",
    Icon: ClipboardCheck,
    text: "For a dog individually trained to perform tasks for a psychiatric disability, with public access rights under the ADA and California law.",
    points: ["Trained to perform specific tasks", "Stores, restaurants and flights", "Supports housing requests"],
  },
];

const steps = [
  {
    Icon: ClipboardCheck,
    title: "Complete your intake",
    text: "Answer a confidential questionnaire about your symptoms, daily life and your animal.",
  },
  {
    Icon: Video,
    title: "Meet the physician",
    text: "A California-licensed physician evaluates you by telehealth and follows up during the required 30-day relationship.",
  },
  {
    Icon: CalendarCheck,
    title: "Receive your letter",
    text: "If the physician determines you qualify, your letter is issued with the license details California requires.",
  },
];

const ab468 = [
  "Written by a provider with a valid, active license",
  "Shows the license number, effective date, jurisdiction and type",
  "Issued after a client relationship of at least 30 days",
  "Based on a real clinical evaluation of your need",
  "Includes the required notice about misrepresenting a service dog",
];

function Hero({ h1 }: { h1: string }) {
  return (
    <section className="relative flex min-h-[760px] flex-col overflow-hidden bg-[#E5C6FF] md:min-h-[800px]">
      {/* Animated ribbon sits across the middle band (~38-71% of the hero height). */}
      <HeroDogWalker />
      <Container className="relative z-20 flex flex-1 flex-col justify-between pb-10 pt-4 md:pt-6">
        <div className="mx-auto max-w-6xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#595AE4] sm:text-xs">
            <BadgeCheck aria-hidden className="size-4" /> California-licensed physician · AB 468 compliant
          </p>
          <h1 className="mx-auto mt-5 max-w-5xl text-[34px] font-black uppercase leading-[0.95] tracking-tight text-[#2B1B3D] drop-shadow-sm sm:text-5xl lg:text-[58px]">
            {h1}
          </h1>
        </div>
        <div className="mt-[300px] max-w-md rounded-[28px] bg-[#E5C6FF]/80 backdrop-blur-[2px] sm:mt-0">
          <p className="text-base font-medium leading-relaxed text-[#2B1B3D]/80 md:text-lg">
            Get evaluated online by a California-licensed physician. Legitimate ESA and psychiatric
            service dog letters, issued the way California law requires.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/apply/">
              Start evaluation <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="/how-it-works/" variant="light">
              How it works
            </ButtonLink>
          </div>
        </div>
      </Container>
      <div className="relative z-20">
        <ScallopDivider color="#E5C6FF" bgColor="#F9F8F4" height={36} />
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section aria-label="Why choose us" className="pt-14 md:pt-16">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-[28px] bg-white p-5 shadow-[0_8px_24px_-14px_rgba(43,27,61,0.18)]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#595AE4]">
                <Icon aria-hidden className="size-6" />
              </span>
              <span>
                <span className="block font-black leading-snug">{title}</span>
                <span className="mt-1 block text-sm font-medium leading-relaxed text-[#2B1B3D]/70">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function LetterTypes() {
  return (
    <section aria-labelledby="letters-heading" className="py-16 md:py-24">
      <Container>
        <SectionHeading
          id="letters-heading"
          eyebrow="Choose your letter"
          title="Two kinds of support, two kinds of letters"
          intro="Emotional support animals and psychiatric service dogs are protected by different laws. Start with the one that matches your needs."
          center
        />
        <div className="grid gap-8 md:grid-cols-2">
          {letters.map(({ href, title, bg, border, Icon, text, points }) => (
            <Link key={href} href={href} className="block rounded-[24px]">
              <DeckleCard bgColor={bg} borderColor={border} className="h-full min-h-[360px] justify-start p-8 sm:p-10">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-white/80 text-[#2B1B3D]">
                  <Icon aria-hidden className="size-7" />
                </span>
                <span className="mt-6 text-2xl font-black leading-tight sm:text-3xl">{title}</span>
                <span className="mt-3 font-medium leading-relaxed text-[#2B1B3D]/80">{text}</span>
                <span className="mt-5 space-y-2">
                  {points.map((p) => (
                    <span key={p} className="flex items-center gap-2.5 text-sm font-bold">
                      <span className="flex size-5 items-center justify-center rounded-full bg-[#2B1B3D] text-white">
                        <Check aria-hidden className="size-3" strokeWidth={3} />
                      </span>
                      {p}
                    </span>
                  ))}
                </span>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 font-extrabold">
                  Learn more <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </DeckleCard>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-center font-semibold text-[#2B1B3D]/75">
          Not sure which one you need?{" "}
          <Link href="/esa-vs-psd/" className="font-extrabold text-[#595AE4] underline underline-offset-4">
            Compare an ESA vs a service dog
          </Link>
        </p>
      </Container>
    </section>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="steps-heading" className="relative bg-[#E5C6FF]">
      <ScallopDivider color="#F9F8F4" bgColor="#E5C6FF" height={32} />
      <Container className="py-16 md:py-20">
        <SectionHeading
          id="steps-heading"
          eyebrow="How it works"
          title="A legitimate letter in three steps"
          intro="California requires a real relationship with your provider, so the process takes at least 30 days for an emotional support dog letter. Here is what to expect."
          center
        />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ Icon, title, text }, i) => (
            <li key={title} className="relative rounded-[32px] bg-white p-7 shadow-[0_10px_30px_-16px_rgba(43,27,61,0.3)]">
              <span className="absolute right-6 top-5 text-6xl font-black text-[#E5C6FF]">{i + 1}</span>
              <span className="relative flex size-12 items-center justify-center rounded-2xl bg-[#595AE4] text-white">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="relative mt-5 text-xl font-black">{title}</h3>
              <p className="relative mt-2 font-medium leading-relaxed text-[#2B1B3D]/75">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/how-it-works/">
            See the full process <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
          <ButtonLink href="/pricing/" variant="light">
            View pricing
          </ButtonLink>
        </div>
      </Container>
      <ScallopDivider color="#E5C6FF" bgColor="#F9F8F4" height={32} />
    </section>
  );
}

function Ab468() {
  return (
    <section aria-labelledby="ab468-heading" className="py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] bg-[#ACFAB5] px-6 py-12 md:px-14 md:py-16">
          <div aria-hidden className="blob-card absolute -right-20 -top-24 size-72 bg-white/25" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Eyebrow className="text-[#0F5130]">California law</Eyebrow>
              <h2 id="ab468-heading" className="mt-3 text-3xl font-black uppercase leading-[0.95] tracking-tight text-[#102B19] md:text-5xl">
                What makes a California ESA letter legitimate
              </h2>
              <p className="mt-5 max-w-lg font-medium leading-relaxed text-[#102B19]/80">
                Since January 1, 2022, AB 468 has set clear rules for emotional support dog
                letters. Instant letters, online registries and certificates don&apos;t meet them.
              </p>
              <ButtonLink href="/esa-letter/" className="mt-7">
                Read the ESA letter guide <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
            <ul className="space-y-3">
              {ab468.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-white/70 px-5 py-4 font-bold text-[#102B19]">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#595AE4] text-white">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ExploreHubs() {
  const featured = ["/esa-letter/", "/psychiatric-service-dog/", "/apply/", "/esa-vs-psd/", "/about/dr-robert-clendenin-md/", "/pricing/"];
  const hubs = getLinkBlocks(PATH).homeHubs.filter((l) => !featured.includes(l.to));
  return (
    <section aria-labelledby="hubs-heading" className="pb-16 md:pb-24">
      <Container>
        <SectionHeading
          id="hubs-heading"
          eyebrow="Know your rights"
          title="Guides for every part of life with your animal"
          intro="Clear, California-specific answers on the conditions that qualify, your housing rights, travel rules and local support."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((l) => (
            <PageCard key={l.to} href={l.to} title={l.anchor} cta="Explore" />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Long-form home copy from content/pages/index.md. */
function HomeArticle() {
  const { Body } = getContent(PATH);
  if (!Body) return null;
  return (
    <section aria-label="Understanding ESA letters in California" className="pb-16 md:pb-24">
      <Container>
        <div className="mx-auto max-w-4xl rounded-[40px] bg-white px-6 py-12 shadow-[0_12px_36px_-18px_rgba(43,27,61,0.25)] md:px-14">
          <article className="prose-content">
            <Body />
          </article>
        </div>
      </Container>
    </section>
  );
}

function Physician() {
  return (
    <section aria-labelledby="physician-heading" className="pb-16 md:pb-24">
      <Container>
        <div className="grid items-center gap-10 rounded-[40px] bg-white p-8 shadow-[0_12px_36px_-18px_rgba(43,27,61,0.25)] md:p-12 lg:grid-cols-12">
          <div aria-hidden className="flex justify-center lg:col-span-4">
            <div className="relative flex size-56 items-center justify-center">
              <div className="blob-card absolute inset-0 border-[3px] border-[#595AE4] bg-[#F3E8FF]" />
              <Stethoscope className="relative size-24 text-[#595AE4]" strokeWidth={1.5} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <Eyebrow>Meet your physician</Eyebrow>
            <h2 id="physician-heading" className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
              Dr. {business.physician.name}
            </h2>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-[#2B1B3D]/75">
              Every evaluation is conducted by a California-licensed physician, not a call center
              or a certificate mill. A letter is issued only when the physician determines you have
              a genuine disability-related need.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/about/dr-robert-clendenin-md/">
                About Dr. Clendenin <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/about/verify-our-license/" variant="secondary">
                <BadgeCheck aria-hidden className="size-4" /> Verify the license
              </ButtonLink>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#2B1B3D]/60">
              <Lock aria-hidden className="size-4" /> Your letter confirms a disability-related need;
              it never needs to name your diagnosis.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  const page = getPage(PATH);
  return (
    <PageShell>
      <JsonLd data={getPageGraph(PATH)} />
      <Hero h1={page.seo.h1} />
      <TrustStrip />
      <LetterTypes />
      <HowItWorks />
      <Ab468 />
      <ExploreHubs />
      <HomeArticle />
      <Physician />
      <div className="bg-white/60">
        <FaqSection path={PATH} />
      </div>
      <div className="pt-16">
        <CtaBand label="Start evaluation" href="/apply/" />
      </div>
    </PageShell>
  );
}
