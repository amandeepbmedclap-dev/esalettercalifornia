import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { StandardPage } from "@/components/site/page-template";
import { buildMetadata } from "@/lib/metadata";
import { business } from "@/lib/site";

const PATH = "/contact/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  const { address } = business;
  return (
    <StandardPage path={PATH}>
      <section>
        <div className="grid gap-6 rounded-[28px] border border-[#2B1B3D]/8 bg-white p-6 shadow-[0_8px_24px_-12px_rgba(43,27,61,0.12)] md:p-8 sm:grid-cols-2">
          <address className="flex gap-3 not-italic">
            <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-[#595AE4]" />
            <span>
              {address.streetAddress}
              <br />
              {address.addressLocality}, {address.addressRegion} {address.postalCode}
            </span>
          </address>
          <p className="flex gap-3">
            <Clock aria-hidden className="mt-1 size-5 shrink-0 text-[#595AE4]" />
            {business.hours}
          </p>
          {business.telephone && (
            <p className="flex gap-3">
              <Phone aria-hidden className="mt-1 size-5 shrink-0 text-[#595AE4]" />
              <a href={`tel:${business.telephone}`} className="font-semibold underline">
                {business.telephone}
              </a>
            </p>
          )}
          {business.email && (
            <p className="flex gap-3">
              <Mail aria-hidden className="mt-1 size-5 shrink-0 text-[#595AE4]" />
              <a href={`mailto:${business.email}`} className="font-semibold underline">
                {business.email}
              </a>
            </p>
          )}
          <p className="text-sm text-[#2B1B3D]/65 sm:col-span-2">
            Please don&apos;t send medical details by email. Share health information only
            through our secure intake.
          </p>
        </div>
      </section>
    </StandardPage>
  );
}
