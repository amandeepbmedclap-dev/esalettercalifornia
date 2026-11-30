import Link from "next/link";
import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/apply/thank-you/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  return (
    <StandardPage path={PATH}>
      <section>
        <div className="rounded-[28px] border border-[#2B1B3D]/8 bg-white p-6 shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)] md:p-8">
          <h2 className="text-2xl font-black">What happens next</h2>
          <p className="mt-3 text-[#2B1B3D]/85">
            We&apos;ve received your intake. Watch your email for scheduling details for your
            telehealth evaluation. In the meantime, you can review{" "}
            <Link
              href="/how-it-works/telehealth-evaluation-what-to-expect/"
              className="text-[#595AE4] underline"
            >
              what to expect
            </Link>
            .
          </p>
        </div>
      </section>
    </StandardPage>
  );
}
