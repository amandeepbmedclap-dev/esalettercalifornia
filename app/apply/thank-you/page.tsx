import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  DirectionalReveal,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { Eyebrow } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/apply/thank-you/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  return (
    <StandardPage path={PATH}>
      <DirectionalReveal direction="up">
        <section>
          <div className="rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#F9B649] text-[#0A0A0A]">
                <CheckCircle2 className="size-5" aria-hidden />
              </span>
              <Eyebrow>Intake received</Eyebrow>
            </div>
            <h2 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
              What happens next
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4D4D4D] md:text-base">
              We&apos;ve received your intake. Watch your email for scheduling details for your
              telehealth evaluation with a California-licensed physician.
            </p>
            <div className="mt-6">
              <Link
                href="/how-it-works/telehealth-evaluation-what-to-expect/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-black/25 underline-offset-4 hover:decoration-[#0A0A0A]"
              >
                <span>Review what to expect during your visit</span>
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      </DirectionalReveal>
    </StandardPage>
  );
}
