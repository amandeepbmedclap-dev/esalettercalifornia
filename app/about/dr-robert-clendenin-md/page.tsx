import { BadgeCheck, Lock, Stethoscope } from "lucide-react";
import { LogoMarquee, type MarqueeBadge } from "@/components/site/logo-marquee";
import {
  DirectionalReveal,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";
import { business, APPLY_HREF } from "@/lib/site";

const PATH = "/about/dr-robert-clendenin-md/";
export const metadata = buildMetadata(PATH);

const PHYSICIAN_STANDARDS: MarqueeBadge[] = [
  { label: "Medical Board of CA", code: "Licensed", mark: "shield" },
  { label: "Telehealth Evaluations", code: "Statewide", mark: "clock" },
  { label: "AB 468 Compliant", code: "HSC 122318", mark: "doc" },
  { label: "Diagnosis Privacy", code: "HIPAA", mark: "lock" },
  { label: "Fair Housing Act", code: "FHA / FEHA", mark: "home" },
  { label: "ADA Service Dogs", code: "Clinical", mark: "scale" },
];

export default function Page() {
  return (
    <StandardPage
      path={PATH}
      beforeBody={<LogoMarquee items={PHYSICIAN_STANDARDS} label="Physician clinical standards" />}
    >
      <DirectionalReveal direction="up">
        <div className="rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
                <Stethoscope className="size-5" aria-hidden />
              </span>
              <div>
                <Eyebrow>Evaluating Physician</Eyebrow>
                <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[#0A0A0A]">
                  Dr. {business.physician.name}
                </h2>
                <p className="mt-1 text-sm text-[#4D4D4D]">
                  California-licensed physician · {business.address.addressLocality},{" "}
                  {business.address.addressRegion}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/about/verify-our-license/" arrow>
                Verify license
              </ButtonLink>
              <ButtonLink href={APPLY_HREF} variant="secondary">
                Start evaluation
              </ButtonLink>
            </div>
          </div>

          <div className="mt-6 grid gap-3 border-t border-black/10 pt-5 text-xs text-[#4D4D4D] sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <BadgeCheck className="size-4 shrink-0 text-[#0A0A0A]" aria-hidden />
              <span>Verify active status anytime on the California DCA License Search</span>
            </p>
            <p className="flex items-center gap-2">
              <Lock className="size-4 shrink-0 text-[#0A0A0A]" aria-hidden />
              <span>Letters confirm disability-related need without naming your diagnosis</span>
            </p>
          </div>
        </div>
      </DirectionalReveal>
    </StandardPage>
  );
}
