import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ScallopDivider } from "@/components/scallop-divider";
import { PageShell } from "@/components/site/page-template";
import { ButtonLink, Container, PageCard } from "@/components/site/ui";
import { pages } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | ESA Letter California" },
  robots: { index: false, follow: true },
};

/** Custom 404 with links to every hub. */
export default function NotFound() {
  const hubs = pages.filter((p) => p.pageType === "Hub");
  return (
    <PageShell>
      <section className="bg-[#E5C6FF]">
        <Container className="pb-16 pt-10 text-center md:pb-20">
          <p className="text-[96px] font-black leading-none tracking-tighter text-[#595AE4] md:text-[140px]">404</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">We couldn&apos;t find that page</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg font-medium text-[#2B1B3D]/75">
            It may have moved during our site update. Try one of our main guides below.
          </p>
          <ButtonLink href="/" className="mt-8">
            Back to home <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </Container>
        <ScallopDivider color="#E5C6FF" bgColor="#F9F8F4" height={32} />
      </section>
      <Container className="py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((h) => (
            <PageCard key={h.path} href={h.path} title={h.navLabel} cta="Explore" />
          ))}
        </div>
      </Container>
    </PageShell>
  );
}
