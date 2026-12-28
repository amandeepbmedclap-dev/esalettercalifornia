import Link from "next/link";
import { ArrowUpRight, Check, Dog, House } from "lucide-react";
import {
  StaggerGrid,
  StaggerItem,
} from "@/components/site/reveal";
import { StandardPage } from "@/components/site/page-template";
import { Eyebrow } from "@/components/site/ui";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/esa-vs-psd/";
export const metadata = buildMetadata(PATH);

const COMPARE = [
  {
    Icon: House,
    eyebrow: "Housing Focus",
    title: "Emotional Support Animal (ESA)",
    href: "/esa-letter/",
    cta: "Read ESA letter guide",
    points: [
      "Eases symptoms through companionship—no task training required",
      "Protected in rental housing, campus dorms, and HOAs (California FEHA)",
      "Exempt from pet rent, pet fees, and breed/weight limits",
      "30-day clinical relationship required in California for dogs (AB 468)",
    ],
  },
  {
    Icon: Dog,
    eyebrow: "Public Access & Tasks",
    title: "Psychiatric Service Dog (PSD)",
    href: "/psychiatric-service-dog/",
    cta: "Read PSD guide",
    points: [
      "Dog individually trained to perform specific disability-related tasks",
      "Public access rights in stores, restaurants, and hotels under the ADA",
      "Protected in air travel cabins with completed DOT form",
      "Also protected in housing without pet deposits or pet rent",
    ],
  },
];

export default function Page() {
  return (
    <StandardPage
      path={PATH}
      beforeBody={
        <section aria-label="At a glance comparison" className="bg-white pt-10 md:pt-14">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
            <StaggerGrid stagger={0.1} className="grid gap-6 md:grid-cols-2">
              {COMPARE.map(({ Icon, eyebrow, title, href, cta, points }) => (
                <StaggerItem key={href}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-7 sm:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <Eyebrow>{eyebrow}</Eyebrow>
                        <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#0A0A0A]">
                          <Icon className="size-5" aria-hidden />
                        </span>
                      </div>
                      <h2 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-[#0A0A0A] sm:text-3xl">
                        {title}
                      </h2>
                      <ul className="mt-6 space-y-3">
                        {points.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-[#4D4D4D]">
                            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#F9B649] text-[#0A0A0A]">
                              <Check className="size-3" strokeWidth={3} aria-hidden />
                            </span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-black/10 pt-5">
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-black/25 underline-offset-4 hover:decoration-[#0A0A0A]"
                      >
                        <span>{cta}</span>
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      }
    />
  );
}
