import type { Metadata } from "next";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/site/reveal";
import { PageShell } from "@/components/site/page-template";
import { ButtonLink, Container, Eyebrow } from "@/components/site/ui";
import { PageCard } from "@/components/site/page-card";
import { pages } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | ESA Letter California" },
  robots: { index: false, follow: true },
};

/** Custom 404 with Medora typography and links to every hub. */
export default function NotFound() {
  const hubs = pages.filter((p) => p.pageType === "Hub");
  return (
    <PageShell>
      <section data-hero="light" className="border-b border-black/[0.08] bg-[#F3F1EB]">
        <Container className="py-16 text-center md:py-24">
          <Eyebrow>Page not found</Eyebrow>
          <p className="mt-4 font-serif text-[88px] italic leading-none tracking-[-0.04em] text-[#0A0A0A] md:text-[132px]">
            404
          </p>
          <h1 className="mt-4 text-3xl font-normal tracking-[-0.03em] text-[#0A0A0A] md:text-5xl">
            We couldn&apos;t find that page
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#4D4D4D] md:text-lg">
            It may have moved during our site update. Try one of our California guides below.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/" arrow>
              Back to home
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <StaggerGrid stagger={0.05} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((h, i) => (
            <StaggerItem key={h.path}>
              <PageCard href={h.path} title={h.navLabel} cta="Explore" index={i} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </PageShell>
  );
}
