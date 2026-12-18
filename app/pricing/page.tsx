import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import {
  DirectionalReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";
import { business, APPLY_HREF } from "@/lib/site";

const PATH = "/pricing/";
export const metadata = buildMetadata(PATH);

/** Price cards appear once prices are confirmed in lib/site.ts (also fills the Offer schema). */
export default function Page() {
  const offers = Object.entries(business.prices).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  );
  return (
    <StandardPage path={PATH}>
      {offers.length > 0 && (
        <section aria-labelledby="prices-heading">
          <Eyebrow>Transparent Fees</Eyebrow>
          <h2
            id="prices-heading"
            className="mt-4 mb-6 text-2xl font-medium tracking-[-0.03em] text-[#0A0A0A] md:text-3xl"
          >
            Evaluation fees
          </h2>
          <StaggerGrid stagger={0.08} className="grid gap-5 sm:grid-cols-3">
            {offers.map(([name, price]) => (
              <StaggerItem key={name}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <p className="text-sm font-medium text-[#4D4D4D]">{name}</p>
                    <p className="mt-3 text-4xl font-medium tracking-[-0.04em] text-[#0A0A0A]">
                      ${price}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-black/10 pt-4">
                    <ButtonLink href={APPLY_HREF} arrow className="w-full justify-between">
                      Get started
                    </ButtonLink>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}

      <DirectionalReveal direction="up">
        <div className="grid gap-5 rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
              <ShieldCheck className="size-5" aria-hidden />
            </span>
            <h2 className="mt-4 text-xl font-medium tracking-[-0.02em] text-[#0A0A0A]">
              No charge for an unqualified determination
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4D4D4D]">
              If the physician determines after your evaluation that you do not have a
              disability-related need for an animal, no letter is issued and your evaluation fee is
              refunded in full.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-xl bg-white p-5">
            <div>
              <p className="text-sm font-medium text-[#0A0A0A]">What is always included</p>
              <ul className="mt-3 space-y-2 text-xs text-[#4D4D4D]">
                <li>• Telehealth evaluation with a California-licensed physician</li>
                <li>• 30-day AB 468 clinical follow-up for emotional support dogs</li>
                <li>• Verifiable license details if approved—no fake registries or paid upsells</li>
              </ul>
            </div>
            <div className="mt-5 flex flex-wrap gap-4 border-t border-black/8 pt-4 text-xs font-medium">
              <Link href="/refund-policy/" className="inline-flex items-center gap-1 underline underline-offset-4">
                Refund policy <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
              <Link href="/how-it-works/" className="inline-flex items-center gap-1 underline underline-offset-4">
                How it works <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </DirectionalReveal>
    </StandardPage>
  );
}
