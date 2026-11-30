import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/lib/site";

const PATH = "/apply/";
export const metadata = buildMetadata(PATH);

/**
 * Intake and payment must run on a HIPAA-compliant processor (Technical SEO tab),
 * so this page hands off to `business.intakeUrl` instead of collecting PHI here.
 */
export default function Page() {
  return (
    <StandardPage path={PATH}>
      <section>
        <div className="rounded-[28px] border border-[#2B1B3D]/8 bg-white p-6 shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)] md:p-8">
          <h2 className="text-2xl font-black">Start your secure evaluation</h2>
          <ol className="mt-5 list-decimal space-y-2 pl-5 text-[#2B1B3D]/85">
            <li>Complete the confidential intake questionnaire.</li>
            <li>Meet with a California-licensed physician by telehealth.</li>
            <li>
              If you qualify, your letter is issued after the{" "}
              <Link
                href="/how-it-works/the-30-day-ab-468-timeline/"
                className="text-[#595AE4] underline"
              >
                30-day AB 468 timeline
              </Link>
              .
            </li>
          </ol>
          {business.intakeUrl ? (
            <a
              href={business.intakeUrl}
              className="btn-stitched mt-8 inline-flex items-center gap-2 rounded-full bg-[#595AE4] px-8 py-3.5 text-sm font-bold text-white hover:bg-[#4b4cd8]"
            >
              Submit <ArrowRight aria-hidden className="size-4" />
            </a>
          ) : (
            <p className="mt-8 rounded-2xl bg-[#F3E8FF] p-4 text-sm font-semibold">
              Online intake opens soon. In the meantime, please{" "}
              <Link href="/contact/" className="text-[#595AE4] underline">
                contact us
              </Link>
              .
            </p>
          )}
          <p className="mt-5 flex flex-wrap items-center gap-1.5 text-xs text-[#2B1B3D]/65">
            <Lock aria-hidden className="size-3.5" /> Your health information is handled under
            our{" "}
            <Link href="/hipaa-notice-of-privacy-practices/" className="underline">
              HIPAA Notice of Privacy Practices
            </Link>
            .
          </p>
        </div>
      </section>
    </StandardPage>
  );
}
