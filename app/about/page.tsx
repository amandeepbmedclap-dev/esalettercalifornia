import Image from "next/image";
import { BadgeCheck, FileCheck2, Lock, ShieldCheck } from "lucide-react";
import CountUp from "@/components/CountUp";
import {
  DirectionalReveal,
  StaggerGrid,
  StaggerItem,
  WordReveal,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { ButtonLink, Container, Eyebrow } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/about/";
export const metadata = buildMetadata(PATH);

const VALUES = [
  {
    Icon: ShieldCheck,
    title: "Clinical Evaluation First",
    text: "Every letter follows a genuine telehealth evaluation by a California-licensed physician—never an automated form.",
  },
  {
    Icon: FileCheck2,
    title: "AB 468 By Design",
    text: "The 30-day relationship, license details, and required notices for emotional support dogs are built into our workflow.",
  },
  {
    Icon: Lock,
    title: "Diagnosis Privacy",
    text: "Your letter confirms a disability-related need without naming your diagnosis or exposing medical records.",
  },
  {
    Icon: BadgeCheck,
    title: "License Transparency",
    text: "Every patient and landlord can verify our evaluating physician directly on the California DCA lookup.",
  },
];

function AboutShowcase() {
  return (
    <>
      {/* Medora /about: PATIENT-FIRST CARE asymmetric photo pair + word reveal */}
      <section aria-label="Patient-first philosophy" className="bg-white py-20 md:py-28">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Patient-first care</Eyebrow>
              <div className="photo-frame relative mt-8 aspect-square max-w-xs overflow-hidden rounded-2xl bg-[#F3F1EB]">
                <Image
                  src="/images/photos/about-1.jpg"
                  alt="A woman hugging her dog at home"
                  fill
                  sizes="(min-width: 1024px) 24vw, 80vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <WordReveal
                text="ESA Letter California combines clinical integrity with straightforward telehealth access so Californians receive documentation landlords can verify and trust."
                className="text-2xl font-medium leading-[1.3] tracking-[-0.03em] sm:text-3xl"
              />
              <DirectionalReveal direction="scale" delay={0.1} className="mt-10">
                <div className="photo-frame relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F3F1EB]">
                  <Image
                    src="/images/photos/about-2.jpg"
                    alt="A ginger kitten lying on a soft blanket"
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </DirectionalReveal>
            </div>
          </div>

          {/* 4-card core values bento */}
          <StaggerGrid stagger={0.08} className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ Icon, title, text }) => (
              <StaggerItem key={title}>
                <div className="flex h-full flex-col justify-between rounded-2xl bg-[#F3F1EB] p-6 transition-colors hover:bg-[#ECE9E0]">
                  <span className="flex size-11 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="mt-8">
                    <h2 className="text-lg font-medium tracking-[-0.02em] text-[#0A0A0A]">
                      {title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D4D4D]">{text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </section>

      {/* Medora /about dark photo impact strip */}
      <section aria-label="California statutory standard" className="relative overflow-hidden bg-[#0A0A0A] py-20 text-white md:py-28">
        <Image
          src="/images/photos/about-3.jpg"
          alt="A small dog running across a sunlit lawn"
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/55" />
        <Container className="relative z-10">
          <DirectionalReveal direction="up">
            <div className="grid gap-8 border-t border-white/25 pt-8 md:grid-cols-2 md:items-end">
              <p className="max-w-md text-xl font-medium leading-snug tracking-[-0.02em] sm:text-2xl">
                Built around Health &amp; Safety Code 122318 from day one.
              </p>
              <div>
                <p className="text-5xl font-medium tracking-[-0.04em] text-[#F9B649] sm:text-6xl">
                  <CountUp to={30} from={0} delay={0.15} duration={1.8} easing="expo" suffix=" Days" />
                </p>
                <p className="mt-2 text-base font-medium text-white">
                  Required Clinical Relationship for ESA Dog Letters
                </p>
                <p className="mt-1 text-sm text-white/75">
                  Thorough telehealth evaluation and follow-up—never instant purchased certificates.
                </p>
                <div className="mt-6">
                  <ButtonLink href="/about/verify-our-license/" arrow>
                    Verify our license
                  </ButtonLink>
                </div>
              </div>
            </div>
          </DirectionalReveal>
        </Container>
      </section>
    </>
  );
}

export default function Page() {
  return <StandardPage path={PATH} beforeBody={<AboutShowcase />} />;
}
