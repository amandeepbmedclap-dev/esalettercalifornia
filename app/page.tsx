import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  FileCheck2,
  House,
  Lock,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import { HomeHero } from "@/components/site/home-hero";
import { JsonLd } from "@/components/site/json-ld";
import { ExclusiveFaqAccordion } from "@/components/site/faq-accordion";
import { LogoMarquee, type MarqueeBadge } from "@/components/site/logo-marquee";
import { SteppedCtaBanner } from "@/components/site/cta-banner";
import { MotionProvider } from "@/components/site/motion-provider";
import {
  InteractiveServicesAccordion,
  ScenarioSlider,
  StickyExpandShowcase,
  type ScenarioSlide,
  type ServicePathway,
} from "@/components/site/medora-interactive";
import {
  PerspectiveTrio,
} from "@/components/site/medora-motion";
import {
  DirectionalReveal,
  ParallaxMedia,
  ScrollScrubBlock,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/site/reveal";
import { PageShell } from "@/components/site/page-template";
import { ButtonLink, Container, Eyebrow } from "@/components/site/ui";
import { PageCard } from "@/components/site/page-card";
import { getContent } from "@/content/pages";
import { getLinkBlocks, getPage, getPublishedFaqs } from "@/lib/data";
import { getPageGraph } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { business, APPLY_HREF } from "@/lib/site";

const PATH = "/";
export const metadata = buildMetadata(PATH);

const MARQUEE_ITEMS: MarqueeBadge[] = [
  { label: "CA AB 468 Compliant", code: "HSC 122318", mark: "doc" },
  { label: "Fair Housing Act", code: "FHA", mark: "home" },
  { label: "California FEHA", code: "CRD", mark: "scale" },
  { label: "ADA Service Dogs", code: "Title III", mark: "shield" },
  { label: "30-Day Relationship", code: "Verified", mark: "clock" },
  { label: "HIPAA Privacy", code: "Protected", mark: "lock" },
  { label: "DOT Air Travel Rules", code: "ACAA", mark: "plane" },
  { label: "Statewide Telehealth", code: "All CA", mark: "pin" },
];

const TRIO_PHOTOS = [
  {
    key: "trio-1",
    src: "/images/window-dog.jpg",
    alt: "A calm dog sitting beside a sunlit apartment window",
    tag: "ESA Housing Care",
    position: "object-center",
  },
  {
    key: "trio-2",
    src: "/images/puppy-lawn.jpg",
    alt: "A golden retriever puppy walking across a sunlit lawn",
    tag: "30-Day AB 468 Review",
    position: "object-center",
  },
  {
    key: "trio-3",
    src: "/images/trail-dog.jpg",
    alt: "A dog standing on a golden trail at sunset",
    tag: "PSD & Public Access",
    position: "object-[30%_center]",
  },
];

const SERVICE_PATHWAYS: ServicePathway[] = [
  {
    id: "esa",
    title: "Emotional Support Animal Letters",
    description:
      "Clinical documentation for a companion animal whose presence eases a mental or emotional disability. Protected in California rental housing, campus dorms, and HOAs under the FHA and FEHA without pet rent or pet deposits.",
    href: "/esa-letter/",
    ctaLabel: "Read the ESA letter guide",
    badge: "Housing Protected · FHA & FEHA",
    image: {
      src: "/images/photos/svc-esa.jpg",
      alt: "A woman smiling as she cuddles her cat",
      objectPosition: "object-center",
    },
  },
  {
    id: "psd",
    title: "Psychiatric Service Dog Letters",
    description:
      "Clinical evaluations for dogs individually trained to perform specific disability-related tasks such as panic interruption or grounding, supporting public access under the ADA and housing requests.",
    href: "/psychiatric-service-dog/",
    ctaLabel: "Explore psychiatric service dogs",
    badge: "Public Access · ADA Title III",
    image: {
      src: "/images/photos/svc-psd.jpg",
      alt: "A bulldog wearing a red service dog in training vest",
      objectPosition: "object-center",
    },
  },
  {
    id: "timeline",
    title: "30-Day AB 468 Clinical Relationship",
    description:
      "California Health & Safety Code 122318 requires at least a 30-day client-provider relationship before issuing an emotional support dog letter. Our structured telehealth follow-up satisfies this rule cleanly.",
    href: "/how-it-works/",
    ctaLabel: "See the 30-day timeline",
    badge: "Compliant · CA Health & Safety Code",
    image: {
      src: "/images/photos/svc-telehealth.jpg",
      alt: "A woman working on a laptop beside her sleeping dog",
      objectPosition: "object-center",
    },
  },
  {
    id: "compare",
    title: "ESA vs. Psychiatric Service Dog",
    description:
      "Unsure whether your situation calls for housing protection alone or trained public-access task work? Compare legal rights, training requirements, and documentation side by side.",
    href: "/esa-vs-psd/",
    ctaLabel: "Compare ESA and PSD",
    badge: "Plain-English Legal Comparison",
    image: {
      src: "/images/photos/svc-compare.jpg",
      alt: "A woman walking a Shiba Inu on a city sidewalk",
      objectPosition: "object-center",
    },
  },
];

const BENTO_STANDARDS = [
  {
    Icon: Stethoscope,
    title: "Physician-Led Telehealth",
    text: "Every evaluation is conducted by Dr. Robert Clendenin, MD, a California-licensed physician—never an automated quiz or call-center script.",
  },
  {
    Icon: BadgeCheck,
    title: "Verifiable License Details",
    text: "Issued letters carry the active California license number, effective date, jurisdiction, and license type so landlords can verify authenticity.",
  },
  {
    Icon: Lock,
    title: "Diagnosis Privacy Protected",
    text: "Your documentation confirms a disability-related need without naming your diagnosis or exposing medical records to landlords.",
  },
];

const CORE_BENEFITS = [
  "Written by a provider holding a valid, active California license",
  "Displays license number, effective date, jurisdiction, and license type",
  "Issued only after completing AB 468’s 30-day relationship for dogs",
  "Includes California’s mandatory Penal Code 365.7 notice",
];

const FEATURED_EDITORIAL_GUIDES = [
  {
    href: "/esa-letter/",
    category: "ESA Law & Eligibility",
    tag: "Core Guide",
    title: "Emotional support animal letters in California: AB 468 rules and requirements.",
    image: "/images/photos/guide-esa.jpg",
    alt: "A woman hugging her dog outdoors",
  },
  {
    href: "/housing/",
    category: "Fair Housing & FEHA",
    tag: "Tenant Rights",
    title: "California housing protections: no-pets leases, pet fees, and breed limits.",
    image: "/images/photos/guide-housing.jpg",
    alt: "A dachshund peeking out of a moving box",
  },
  {
    href: "/psychiatric-service-dog/",
    category: "ADA & Task Training",
    tag: "Service Dogs",
    title: "Psychiatric service dog evaluations, task training, and public access rights.",
    image: "/images/photos/guide-psd.jpg",
    alt: "A golden retriever wearing a service dog vest",
  },
];

const CARE_SCENARIOS: ScenarioSlide[] = [
  {
    id: "renters",
    personLabel: "California Apartment Renters",
    roleLabel: "Fair Housing & FEHA Protection",
    statuteLabel: "FHA & California FEHA",
    quote:
      "Under federal Fair Housing and California FEHA rules, an approved ESA is not a pet—landlords must consider a reasonable accommodation under no-pets policies without charging pet rent or pet deposits.",
    authorTitle: "Housing Accommodations",
    authorSubtitle: "No pet fees · No breed/weight bans",
    href: "/housing/",
    image: {
      src: "/images/photos/scen-renters.jpg",
      alt: "A small Yorkshire terrier asleep on a couch",
    },
  },
  {
    id: "campus",
    personLabel: "College & Campus Housing",
    roleLabel: "Dormitories & University Apartments",
    statuteLabel: "HUD & Campus Guidelines",
    quote:
      "University dorms and campus apartments must review ESA requests through disability services. Starting 30+ days before move-in ensures your AB 468 documentation is ready on time.",
    authorTitle: "Student Housing",
    authorSubtitle: "Plan 30+ days ahead of move-in",
    href: "/housing/",
    image: {
      src: "/images/photos/scen-campus.jpg",
      alt: "A student reading in a park beside her dog",
    },
  },
  {
    id: "hoa",
    personLabel: "Condo & HOA Communities",
    roleLabel: "Homeowner Associations",
    statuteLabel: "FEHA Covered Housing",
    quote:
      "HOAs and condo boards in California are covered housing providers. Reliable clinical documentation lets residents request an exception to association pet restrictions.",
    authorTitle: "HOA & Condo Rules",
    authorSubtitle: "Applies across California associations",
    href: "/housing/",
    image: {
      src: "/images/photos/scen-hoa.jpg",
      alt: "A dog napping on a porch bench in the sun",
    },
  },
  {
    id: "psd",
    personLabel: "Psychiatric Service Dog Teams",
    roleLabel: "Public Access & Air Travel",
    statuteLabel: "ADA Title III & DOT",
    quote:
      "Dogs individually trained to perform disability-related tasks—like interrupting panic attacks or grounding—hold public access rights across stores, restaurants, and airline cabins.",
    authorTitle: "Trained Service Dogs",
    authorSubtitle: "Task-trained under ADA & CA law",
    href: "/psychiatric-service-dog/",
    image: {
      src: "/images/photos/scen-travel.jpg",
      alt: "Two service dogs in vests in front of an airplane",
      objectPosition: "object-center",
    },
  },
];

function WhoWeAreSection() {
  return (
    <section aria-label="Who we are" className="relative z-10 bg-white pt-8 pb-16 md:pt-10 md:pb-24">
      <Container>
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-start-4 lg:col-span-9">
            <Eyebrow>Who we are</Eyebrow>
            <WordReveal
              text="A licensed clinical evaluation, written the way California law requires, for the animal who is already part of your care and daily wellbeing."
              className="text-[28px] font-medium leading-[1.2] tracking-[-0.035em] sm:text-[36px] lg:text-[44px]"
            />

            <PerspectiveTrio
              cards={TRIO_PHOTOS.map((photo) => ({
                key: photo.key,
                node: (
                  <div className="photo-frame group relative aspect-square w-full overflow-hidden rounded-xl bg-[#F3F1EB] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.22)]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 22vw, 85vw"
                      className={`object-cover ${photo.position}`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                ),
              }))}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function ServicesSection() {
  return (
    <section aria-labelledby="letters-heading" className="bg-white py-20 md:py-28">
      <Container>
        <InteractiveServicesAccordion
          items={SERVICE_PATHWAYS}
          headingId="letters-heading"
          heading="Two kinds of support, structured around California law."
        />
      </Container>
    </section>
  );
}

function ClinicalBentoSection() {
  return (
    <section aria-labelledby="standards-heading" className="relative z-10 bg-white pt-4 pb-20 md:pt-8 md:pb-28">
      <Container>
        <DirectionalReveal direction="up" distance={36} className="mx-auto max-w-2xl text-center">
          <Eyebrow>Clinical Standards</Eyebrow>
          <h2
            id="standards-heading"
            className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
          >
            Trusted evaluations built for landlord verification.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.4] text-[#4D4D4D]">
            Combining convenient California telehealth with full AB 468 compliance so your
            housing request rests on real clinical documentation.
          </p>
        </DirectionalReveal>

        <div className="mt-12 grid gap-6 overflow-clip lg:grid-cols-12 lg:items-stretch">
          <ScrollScrubBlock fromY={150} fromScale={0.85} className="flex flex-col lg:col-span-6">
            <ParallaxMedia
              className="photo-frame flex-1 min-h-[420px] rounded-xl bg-[#0A0A0A] sm:min-h-[540px] lg:min-h-[735px]"
              overlay={
                <>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-6 bottom-7 flex flex-col items-center text-center text-white">
                    <p className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[40px]">AB 468</p>
                    <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.16em] text-white/85">
                      California-Compliant Care
                    </p>
                  </div>
                </>
              }
            >
              <Image
                src="/images/photos/home-puppy.jpg"
                alt="A golden retriever puppy asleep on a soft bed"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </ParallaxMedia>
          </ScrollScrubBlock>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            {BENTO_STANDARDS.map(({ Icon, title, text }, idx) => (
              <ScrollScrubBlock
                key={title}
                fromY={28 + idx * 14}
                fromScale={0.96}
                className="flex-1"
              >
                <div className="flex h-full flex-col justify-between gap-5 rounded-2xl bg-[#F3F1EB] p-6 transition-colors duration-300 hover:bg-[#ECE9E0] sm:p-7">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#FEFEFE] text-[#0A0A0A] shadow-xs">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-[#0A0A0A] sm:text-[32px]">
                      {title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-[1.4] text-[#4D4D4D]">{text}</p>
                  </div>
                </div>
              </ScrollScrubBlock>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ResultsSection() {
  const rows = [
    {
      label: "Required relationship before an ESA dog letter",
      to: 30,
      from: 0,
      suffix: " Days",
    },
    {
      label: "Year California’s AB 468 law took effect",
      to: 2022,
      from: 2000,
      suffix: "",
    },
    {
      label: "Dedicated California city resource hubs",
      to: 10,
      from: 0,
      suffix: " Cities",
    },
  ];

  return (
    <section aria-labelledby="results-heading" className="bg-white py-20 md:py-28">
      <Container>
        <DirectionalReveal direction="up" className="mx-auto max-w-2xl text-center">
          <Eyebrow>Results &amp; Legal Facts</Eyebrow>
          <h2
            id="results-heading"
            className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
          >
            Clear standards delivering reliable documentation.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4D4D4D]">
            Instant letters and online registries fail landlord scrutiny. Here are the
            statutory numbers that govern legitimate California ESA letters.
          </p>
        </DirectionalReveal>

        <div className="mt-14 grid items-stretch gap-8 overflow-clip lg:grid-cols-12">
          {/* Left: Rule-01 stacked hairline rows */}
          <ScrollScrubBlock
            fromY={28}
            fromScale={0.96}
            className="flex flex-col lg:col-span-4 lg:min-h-[428px]"
          >
            <div className="flex h-full flex-col justify-between">
              <p className="text-[16px] font-normal text-[#0A0A0A]">Rule—01</p>
              <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
                {rows.map((row, idx) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-5">
                    <span className="text-lg font-normal leading-[1.2] tracking-[-0.02em] text-[#0A0A0A] sm:text-2xl">
                      {row.label}
                    </span>
                    <span className="shrink-0 rounded-full bg-[#F3F1EB] px-4 py-1.5 text-[16px] font-normal text-[#0A0A0A]">
                      <CountUp
                        to={row.to}
                        from={row.from}
                        delay={0.1 + idx * 0.08}
                        duration={1.8}
                        easing="expo"
                        suffix={row.suffix}
                      />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollScrubBlock>

          {/* Center: Rounded photo */}
          <ScrollScrubBlock
            fromY={42}
            fromScale={0.95}
            className="flex flex-col lg:col-span-4 lg:min-h-[428px]"
          >
            <ParallaxMedia className="photo-frame relative aspect-[4/5] flex-1 min-h-[360px] w-full rounded-xl bg-[#F3F1EB]">
              <Image
                src="/images/photos/home-beach.jpg"
                alt="A dog carrying a ball along the shore at sunset"
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover object-center"
              />
            </ParallaxMedia>
          </ScrollScrubBlock>

          {/* Right: 100% Physician-led stat */}
          <ScrollScrubBlock
            fromY={56}
            fromScale={0.95}
            className="flex flex-col lg:col-span-4 lg:min-h-[428px]"
          >
            <div className="flex h-full flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-7">
              <p className="text-[16px] font-normal text-[#0A0A0A]">Clinical Evaluation</p>
              <div className="mt-10">
                <p className="text-[44px] font-medium leading-[1.1] tracking-[-0.03em] text-[#0A0A0A] sm:text-[56px]">
                  <CountUp to={100} from={0} delay={0.18} duration={1.9} easing="expo" suffix="%" />
                </p>
                <p className="mt-3 text-[16px] leading-[1.4] text-[#4D4D4D]">
                  Every evaluation is conducted by a California-licensed physician. No automated
                  approvals, no certificate mills, and no call centers.
                </p>
              </div>
            </div>
          </ScrollScrubBlock>
        </div>
      </Container>
    </section>
  );
}

function CoreBenefitsSection() {
  return (
    <section aria-labelledby="ab468-heading" className="bg-white py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <DirectionalReveal direction="right" className="lg:col-span-6">
            <ParallaxMedia className="photo-frame relative aspect-[5/4] rounded-2xl bg-[#F3F1EB]">
              <Image
                src="/images/photos/home-ab468.jpg"
                alt="A cat sitting on a windowsill looking outside"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </ParallaxMedia>
          </DirectionalReveal>

          <DirectionalReveal direction="left" delay={0.08} className="lg:col-span-6">
            <Eyebrow>Core Benefits</Eyebrow>
            <h2
              id="ab468-heading"
              className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
            >
              What makes a California ESA letter legitimate.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4D4D4D]">
              Since January 1, 2022, AB 468 has set strict standards for emotional support dog
              documentation. Our clinical process covers every statutory requirement.
            </p>

            <StaggerGrid stagger={0.08} className="mt-7 divide-y divide-black/10 border-y border-black/10">
              {CORE_BENEFITS.map((item) => (
                <StaggerItem key={item} y={16}>
                  <div className="flex items-center gap-3.5 py-4 text-[18px] font-medium leading-[1.3] text-[#0A0A0A] md:text-[20px]">
                    <ArrowRight aria-hidden className="size-4 shrink-0 text-[#4D4D4D]" />
                    <span>{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </DirectionalReveal>
        </div>

        {/* Medora full-width warm cream trust banner */}
        <ScrollScrubBlock fromY={150} fromScale={0.85}>
          <div className="mt-10 flex flex-col gap-6 rounded-2xl bg-[#F3F1EB] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2.5" aria-hidden>
                {[ShieldCheck, FileCheck2, House, Stethoscope].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex size-10 items-center justify-center rounded-full border-2 border-[#F3F1EB] bg-white text-[#0A0A0A]"
                  >
                    <Icon className="size-4" />
                  </span>
                ))}
              </div>
              <div>
                <p className="text-xs font-medium text-[#4D4D4D]">Statewide Verification</p>
                <p className="text-sm font-medium text-[#0A0A0A]">
                  Searchable on California DCA License Lookup
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-medium tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl">
                <CountUp to={80} from={0} duration={1.4} suffix="+" />
              </span>
              <span className="text-sm text-[#4D4D4D]">
                Plain-English California Legal Guides
              </span>
            </div>

            <ButtonLink href="/how-it-works/" arrow className="self-start">
              Explore the process
            </ButtonLink>
          </div>
        </ScrollScrubBlock>
      </Container>
    </section>
  );
}

function GuidesAndHubsSection() {
  const blocks = getLinkBlocks(PATH);
  const seen = new Set<string>();
  const hubs = [...blocks.homeHubs, ...blocks.cards].filter((l) => {
    if (seen.has(l.to)) return false;
    seen.add(l.to);
    return true;
  });

  return (
    <>
      <section aria-labelledby="hubs-heading" className="bg-white py-20 md:py-28">
        <Container>
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <DirectionalReveal direction="up" className="lg:col-span-7">
              <Eyebrow>Know your rights</Eyebrow>
              <h2
                id="hubs-heading"
                className="mt-4 max-w-2xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
              >
                Guides for every part of life with your animal.
              </h2>
            </DirectionalReveal>
            <DirectionalReveal direction="up" delay={0.12} className="lg:col-span-5 lg:text-right">
              <p className="text-sm leading-relaxed text-[#4D4D4D] lg:ml-auto lg:max-w-sm">
                Plain-English breakdowns of federal fair housing law, California FEHA, ADA rules,
                and air travel regulations.
              </p>
            </DirectionalReveal>
          </div>

          {/* Medora 3-column featured photo editorial cards with lime accent bars + scroll cascade */}
          <div className="grid gap-6 overflow-clip md:grid-cols-3">
            {FEATURED_EDITORIAL_GUIDES.map((guide, idx) => (
              <ScrollScrubBlock
                key={guide.href}
                fromY={32 + idx * 18}
                fromScale={0.95}
              >
                <Link href={guide.href} className="group block h-full">
                  <ParallaxMedia className="photo-frame aspect-[16/10] w-full rounded-xl bg-[#F3F1EB]">
                    <Image
                      src={guide.image}
                      alt={guide.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover"
                    />
                  </ParallaxMedia>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#4D4D4D]">
                    <span>{guide.category}</span>
                    <span>{guide.tag}</span>
                  </div>
                  <div className="medora-accent-rule my-3" />
                  <h3 className="text-lg font-medium leading-snug tracking-[-0.02em] text-[#0A0A0A] transition-opacity group-hover:opacity-75 sm:text-xl">
                    {guide.title}
                  </h3>
                </Link>
              </ScrollScrubBlock>
            ))}
          </div>
        </Container>
      </section>

      <section aria-label="California legal directory" className="border-t border-black/[0.06] bg-[#F8F4F1]/60 py-16 md:py-20">
        <Container>
          <DirectionalReveal direction="up" className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Directory</Eyebrow>
              <h2 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                Explore every California resource hub
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#4D4D4D]">
              Direct entry points into our qualifying conditions, city rules, travel, and clinical review pages.
            </p>
          </DirectionalReveal>

          <StaggerGrid stagger={0.05} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hubs.map((l, idx) => (
              <StaggerItem key={l.to}>
                <PageCard href={l.to} title={l.anchor} cta="Explore" index={idx} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>
    </>
  );
}

function ScenariosSection() {
  return (
    <section aria-label="California ESA and PSD scenarios" className="border-t border-black/[0.06] bg-white py-20 md:py-28">
      <Container>
        <ScenarioSlider slides={CARE_SCENARIOS} />
      </Container>
    </section>
  );
}

function HomeArticleAndPhysician() {
  const article = getContent(PATH);
  const Article = article.Body;
  return (
    <>
      {Article ? (
        <section aria-labelledby="home-guide-heading" className="border-t border-black/[0.06] bg-white py-20 md:py-28">
          <Container className="max-w-3xl">
            <Eyebrow>California guide</Eyebrow>
            <h2
              id="home-guide-heading"
              className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
            >
              Why a legitimate letter matters
            </h2>
            <article className="prose-content mt-8">
              <Article />
            </article>
          </Container>
        </section>
      ) : null}
      <section aria-labelledby="physician-heading" className="bg-[#F3F1EB] py-20 md:py-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <DirectionalReveal direction="right" className="lg:col-span-6">
              <Eyebrow>Meet your physician</Eyebrow>
              <h2
                id="physician-heading"
                className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
              >
                Dr. {business.physician.name}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4D4D4D] md:text-[17px]">
                Every evaluation is conducted by a California-licensed physician, not a call
                center or certificate mill. A letter is issued only when the physician determines
                you have a genuine disability-related need.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/about/dr-robert-clendenin-md/" arrow>
                  About Dr. Clendenin
                </ButtonLink>
                <ButtonLink href="/about/verify-our-license/" variant="secondary">
                  <BadgeCheck aria-hidden className="size-4" /> Verify the license
                </ButtonLink>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-[#4D4D4D]">
                <Lock aria-hidden className="size-4 shrink-0 text-[#0A0A0A]" />
                <span>
                  Your letter confirms a disability-related need. It never needs to name your
                  diagnosis.
                </span>
              </p>
            </DirectionalReveal>

            <DirectionalReveal direction="scale" delay={0.1} className="lg:col-span-6">
              <ParallaxMedia className="photo-frame relative aspect-[5/4] rounded-2xl bg-white">
                <Image
                  src="/images/photos/home-physician.jpg"
                  alt="An older man holding his dog close at home"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </ParallaxMedia>
            </DirectionalReveal>
          </div>
        </Container>
      </section>
    </>
  );
}

function HomeFaqSection() {
  const faqs = getPublishedFaqs(PATH);
  if (!faqs.length) return null;

  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-black/[0.06] bg-white py-20 md:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5 lg:h-full">
            <DirectionalReveal direction="up">
              <Eyebrow>FAQ</Eyebrow>
              <h2
                id="faq-heading"
                className="mt-4 max-w-sm text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]"
              >
                Frequently asked questions.
              </h2>
            </DirectionalReveal>

            <ScrollScrubBlock fromY={150} fromScale={0.85} className="mt-10 lg:mt-14">
              <ParallaxMedia className="photo-frame aspect-[4/3] max-w-[320px] rounded-xl bg-[#F3F1EB]">
                <Image
                  src="/images/photos/home-park.jpg"
                  alt="A person walking a dog along the beach at golden hour"
                  fill
                  sizes="(min-width: 1024px) 28vw, 90vw"
                  className="object-cover"
                />
              </ParallaxMedia>
            </ScrollScrubBlock>
          </div>

          <div className="lg:col-span-7">
            <ExclusiveFaqAccordion items={faqs} />
            <DirectionalReveal direction="up" delay={0.1}>
              <Link
                href="/faq/"
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-black/25 underline-offset-4 hover:decoration-[#0A0A0A]"
              >
                Browse all California FAQs
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </DirectionalReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  const page = getPage(PATH);
  return (
    <PageShell bleed>
      {/* Only the homepage still uses Motion (scroll showcase, 3D trio, sliders). */}
      <MotionProvider>
      <JsonLd data={getPageGraph(PATH)} />
      <HomeHero h1={page.seo.h1} />
      <LogoMarquee items={MARQUEE_ITEMS} />
      <WhoWeAreSection />
      <ServicesSection />
      <StickyExpandShowcase
        imageSrc="/images/dogs-scroll-poster.jpg"
        videoSrc="/videos/dogs-scroll.mp4"
        imageAlt="Two dogs running toward the camera on a sunlit path"
        eyebrow="AB 468 Compliant Care"
        title="Clinical care built around California law, not shortcuts."
        subtitle="Connect with a California-licensed physician via telehealth for a thorough clinical evaluation and 30-day follow-up designed to hold up with landlords."
        ctaLabel="Meet Dr. Clendenin"
        ctaHref="/about/dr-robert-clendenin-md/"
      />
      <ClinicalBentoSection />
      <ResultsSection />
      <CoreBenefitsSection />
      <GuidesAndHubsSection />
      <ScenariosSection />
      <HomeArticleAndPhysician />
      <HomeFaqSection />
      <SteppedCtaBanner
        label="Start evaluation"
        href={APPLY_HREF}
        imageSrc="/images/photos/home-cta.jpg"
        imageAlt="A woman hugging her dog at sunset"
      />
      </MotionProvider>
    </PageShell>
  );
}
