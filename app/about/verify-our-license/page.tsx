import { BadgeCheck, ExternalLink } from "lucide-react";
import {
  DirectionalReveal,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { Eyebrow, RollingLabel } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/lib/site";

const PATH = "/about/verify-our-license/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  const { physician } = business;
  return (
    <StandardPage path={PATH}>
      <DirectionalReveal direction="up">
        <section aria-labelledby="license-card-heading">
          <div className="rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
                <BadgeCheck className="size-5" aria-hidden />
              </span>
              <Eyebrow>Official License Lookup</Eyebrow>
            </div>

            <h2
              id="license-card-heading"
              className="mt-4 text-2xl font-medium tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl"
            >
              Verify with the Medical Board of California
            </h2>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4">
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#4D4D4D]">
                  Physician
                </dt>
                <dd className="mt-1 text-lg font-medium text-[#0A0A0A]">{physician.name}</dd>
              </div>
              <div className="rounded-xl bg-white p-4">
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#4D4D4D]">
                  Licensing board
                </dt>
                <dd className="mt-1 text-lg font-medium text-[#0A0A0A]">
                  Medical Board of California
                </dd>
              </div>
              {physician.licenseVerified && (
                <div className="rounded-xl bg-white p-4 sm:col-span-2">
                  <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#4D4D4D]">
                    License number
                  </dt>
                  <dd className="mt-1 font-mono-label text-lg font-medium text-[#0A0A0A]">
                    {physician.licenseNumber}
                  </dd>
                </div>
              )}
            </dl>

            <a
              href="https://search.dca.ca.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="medora-pill-btn mt-6 py-2 pl-6 pr-2 text-sm"
            >
              <RollingLabel>Search California DCA License Lookup</RollingLabel>
              <span className="medora-arrow-circle size-8 shrink-0" aria-hidden>
                <ExternalLink className="medora-arrow-primary size-4" />
                <ExternalLink className="medora-arrow-secondary size-4" />
              </span>
            </a>
          </div>
        </section>
      </DirectionalReveal>
    </StandardPage>
  );
}
