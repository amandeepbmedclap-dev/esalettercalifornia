import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import {
  DirectionalReveal,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { ButtonLink, Eyebrow } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";
import { business, APPLY_HREF } from "@/lib/site";

const PATH = "/contact/";
export const metadata = buildMetadata(PATH);

export default function Page() {
  const { address } = business;
  return (
    <StandardPage path={PATH}>
      <section aria-labelledby="contact-grid-heading">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Medora /contact left column: photo + hairline contact rows + summary */}
          <DirectionalReveal direction="right" className="lg:col-span-5">
            <div className="photo-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F3F1EB]">
              <Image
                src="/images/photos/contact.jpg"
                alt="A woman relaxing by a window with her dog"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-6 divide-y divide-black/10 border-y border-black/10 text-sm">
              <address className="flex items-start gap-3 py-4 not-italic text-[#0A0A0A]">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-[#4D4D4D]" />
                <span>
                  {address.streetAddress}, {address.addressLocality}, {address.addressRegion}{" "}
                  {address.postalCode}
                </span>
              </address>

              <p className="flex items-center gap-3 py-4 text-[#0A0A0A]">
                <Clock aria-hidden className="size-4 shrink-0 text-[#4D4D4D]" />
                <span>{business.hours}</span>
              </p>

              {business.telephone && (
                <p className="flex items-center gap-3 py-4 text-[#0A0A0A]">
                  <Phone aria-hidden className="size-4 shrink-0 text-[#4D4D4D]" />
                  <a href={`tel:${business.telephone}`} className="font-medium underline underline-offset-4">
                    {business.telephone}
                  </a>
                </p>
              )}

              {business.email && (
                <p className="flex items-center gap-3 py-4 text-[#0A0A0A]">
                  <Mail aria-hidden className="size-4 shrink-0 text-[#4D4D4D]" />
                  <a href={`mailto:${business.email}`} className="font-medium underline underline-offset-4">
                    {business.email}
                  </a>
                </p>
              )}
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#4D4D4D]">
              <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-[#0A0A0A]" />
              <span>
                Please don&apos;t send medical details by email. Share health information only
                through our secure HIPAA-compliant intake.
              </span>
            </p>
          </DirectionalReveal>

          {/* Medora /contact right column: warm cream guidance & routing card */}
          <DirectionalReveal direction="left" delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-7 sm:p-10">
              <Eyebrow>Patient Support</Eyebrow>
              <h2
                id="contact-grid-heading"
                className="mt-4 text-2xl font-medium leading-[1.2] tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl"
              >
                Questions about California ESA or service dog evaluations?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4D4D4D] md:text-base">
                For privacy under HIPAA, medical questions are discussed directly with Dr.{" "}
                {business.physician.name} during your evaluation rather than over general email. Use
                the paths below to get started or verify credentials.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  {
                    title: "Start a clinical evaluation",
                    desc: "Begin your confidential intake and telehealth evaluation.",
                    href: APPLY_HREF,
                    label: "Apply",
                  },
                  {
                    title: "Read California ESA FAQs",
                    desc: "Answers on AB 468, the 30-day timeline, housing rights, and refunds.",
                    href: "/faq/",
                    label: "View FAQ",
                  },
                  {
                    title: "Privacy & HIPAA practices",
                    desc: "Learn how your health information is protected and what appears on your letter.",
                    href: "/hipaa-notice-of-privacy-practices/",
                    label: "HIPAA Notice",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center justify-between gap-4 rounded-xl bg-white p-4 transition-colors duration-200 hover:bg-[#0A0A0A] hover:text-white"
                  >
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#4D4D4D] group-hover:text-white/75">
                        {item.desc}
                      </p>
                    </div>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F3F1EB] text-[#0A0A0A] transition-colors group-hover:bg-[#F9B649]">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-7">
                <ButtonLink href={APPLY_HREF} arrow>
                  Start evaluation
                </ButtonLink>
              </div>
            </div>
          </DirectionalReveal>
        </div>
      </section>
    </StandardPage>
  );
}
