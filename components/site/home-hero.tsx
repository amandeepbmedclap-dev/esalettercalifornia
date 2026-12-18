"use client";

import Image from "next/image";
import { HeroScrollFrame } from "./reveal";
import { ButtonLink, Container, Eyebrow } from "./ui";
import { APPLY_HREF } from "@/lib/site";

export function HomeHero({ h1 }: { h1: string }) {
  const words = h1.split(" ");
  const accent = words.slice(-2).join(" ");
  const lead = words.slice(0, -2).join(" ");

  return (
    <section data-hero="photo" className="relative z-0 bg-white">
      <HeroScrollFrame curtainHeightClass="h-[88vh]" curtainClassName="z-30">
        <div className="relative min-h-[100svh] w-full overflow-hidden text-white">
          <div className="medora-hero-zoom absolute inset-0 origin-center will-change-transform">
            <Image
              src="/images/hero-rest.jpg"
              alt="A dog and a cat resting together on a sunlit couch"
              fill
              fetchPriority="high"
              loading="eager"
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />

          <Container className="relative z-20 flex min-h-[100svh] items-end pb-14 pt-28 md:pb-20 md:pt-32">
            <div className="medora-hero-rise grid w-full items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.68fr)]">
              <div>
                <Eyebrow light pill>
                  California-licensed physician
                </Eyebrow>
                <h1 className="mt-5 max-w-4xl text-[46px] font-normal leading-[1.1] tracking-[-0.04em] sm:text-[56px] lg:text-[72px]">
                  {lead}{" "}
                  <span className="font-serif italic font-normal">{accent}</span>
                </h1>
              </div>

              <div className="max-w-[430px] lg:pb-1">
                <p className="text-[16px] leading-[1.4] tracking-[-0.02em] text-[#E0E0E0] md:text-[18px]">
                  Get evaluated online by a California-licensed physician. Legitimate ESA and
                  psychiatric service dog letters, issued the way California law requires.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <ButtonLink href={APPLY_HREF} arrow>
                    Start evaluation
                  </ButtonLink>
                  <ButtonLink href="/how-it-works/" variant="light">
                    How it works
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </HeroScrollFrame>
    </section>
  );
}
