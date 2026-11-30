import { ExternalLink } from "lucide-react";
import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/lib/site";

const PATH = "/about/verify-our-license/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  const { physician } = business;
  return (
    <StandardPage path={PATH}>
      <section>
        <div className="rounded-[28px] border border-[#2B1B3D]/8 bg-white p-6 shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)] md:p-8">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-bold text-[#2B1B3D]/60">Physician</dt>
              <dd className="text-lg font-extrabold">{physician.name}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-[#2B1B3D]/60">Licensing board</dt>
              <dd className="text-lg font-extrabold">Medical Board of California</dd>
            </div>
            {physician.licenseVerified && (
              <div>
                <dt className="text-sm font-bold text-[#2B1B3D]/60">License number</dt>
                <dd className="text-lg font-extrabold">{physician.licenseNumber}</dd>
              </div>
            )}
          </dl>
          <a
            href="https://search.dca.ca.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-bold text-[#595AE4] underline underline-offset-4"
          >
            Look up the license on the California DCA License Search
            <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>
      </section>
    </StandardPage>
  );
}
