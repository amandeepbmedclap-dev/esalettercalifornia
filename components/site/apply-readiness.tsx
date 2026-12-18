"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ClipboardCheck, Lock, Stethoscope, Video } from "lucide-react";
import { MEDORA_EASE } from "./medora-motion";
import { ButtonLink, Eyebrow } from "./ui";

const PATHWAY_OPTIONS = [
  {
    id: "esa",
    label: "ESA Letter (Housing)",
    timeline: "30+ days for dogs under CA AB 468",
    note: "Best if your companion animal eases a mental or emotional condition at home and you need housing protection under the FHA and California FEHA.",
    guideHref: "/esa-letter/",
    guideLabel: "Review ESA letter rules",
  },
  {
    id: "psd",
    label: "Psychiatric Service Dog",
    timeline: "Clinical evaluation (task-trained dogs)",
    note: "Best if your dog is individually trained—or in training—to perform specific disability-related tasks for public access under the ADA and California law.",
    guideHref: "/psychiatric-service-dog/",
    guideLabel: "Review service dog rules",
  },
  {
    id: "unsure",
    label: "Not sure yet",
    timeline: "Discussed during telehealth",
    note: "Your California-licensed physician evaluates your symptoms and how your animal helps before determining which documentation applies.",
    guideHref: "/esa-vs-psd/",
    guideLabel: "Compare ESA vs. PSD",
  },
];

const STEPS = [
  {
    Icon: ClipboardCheck,
    num: "01/",
    title: "Confidential intake",
    text: "Share your California residency, symptoms, and animal details securely.",
  },
  {
    Icon: Video,
    num: "02/",
    title: "Telehealth visit",
    text: "Meet directly with a California-licensed physician by video evaluation.",
  },
  {
    Icon: Stethoscope,
    num: "03/",
    title: "AB 468 letter",
    text: "If you qualify, documentation is issued after the required 30-day timeline for dogs.",
  },
];

export function ApplyReadinessCard({ intakeUrl }: { intakeUrl: string | null }) {
  const [selected, setSelected] = useState("esa");
  const reduce = useReducedMotion();
  const current = PATHWAY_OPTIONS.find((p) => p.id === selected) ?? PATHWAY_OPTIONS[0];

  return (
    <section aria-labelledby="apply-card-heading" className="mx-auto max-w-4xl">
      <div className="rounded-2xl border border-black/[0.08] bg-[#F3F1EB] p-6 sm:p-10 md:p-12">
        <Eyebrow>Get started</Eyebrow>
        <h2
          id="apply-card-heading"
          className="mt-4 text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl"
        >
          Request your clinical evaluation
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4D4D4D] md:text-base">
          Select what you are looking for below to preview the required timeline before continuing
          to our secure HIPAA-compliant intake.
        </p>

        <div className="my-7 h-px bg-black/10" />

        {/* Interactive pathway pre-selector (non-PHI helper) */}
        <div role="radiogroup" aria-label="Evaluation focus" className="grid gap-3 sm:grid-cols-3">
          {PATHWAY_OPTIONS.map((option) => {
            const active = option.id === selected;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(option.id)}
                className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 ${
                  active
                    ? "border-[#0A0A0A] bg-white shadow-xs"
                    : "border-black/8 bg-white/60 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#0A0A0A]">{option.label}</span>
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                      active ? "bg-[#F9B649] text-[#0A0A0A]" : "bg-[#F3F1EB]"
                    }`}
                  >
                    {active && <Check className="size-3" strokeWidth={3} aria-hidden />}
                  </span>
                </div>
                <span className="mt-2 font-mono-label text-[11px] text-[#4D4D4D]">
                  {option.timeline}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.28, ease: MEDORA_EASE }}
            className="mt-4 flex flex-col justify-between gap-4 rounded-xl bg-white p-5 sm:flex-row sm:items-center"
          >
            <p className="text-sm leading-relaxed text-[#4D4D4D]">{current.note}</p>
            <Link
              href={current.guideHref}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#0A0A0A] underline decoration-black/25 underline-offset-4 hover:decoration-[#0A0A0A]"
            >
              <span>{current.guideLabel}</span>
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </m.div>
        </AnimatePresence>

        {/* 3-step cards */}
        <ol className="mt-6 grid list-none gap-4 md:grid-cols-3">
          {STEPS.map(({ Icon, num, title, text }, i) => (
            <li key={title} className="rounded-xl bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#4D4D4D]">{num}</span>
                <span className="flex size-9 items-center justify-center rounded-full bg-[#F3F1EB] text-[#0A0A0A]">
                  <Icon aria-hidden className="size-4" />
                </span>
              </div>
              <p className="mt-4 text-base font-medium text-[#0A0A0A]">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4D4D4D]">
                {i === 2 ? (
                  <>
                    If you qualify, your letter is issued after the{" "}
                    <Link
                      href="/how-it-works/the-30-day-ab-468-timeline/"
                      className="font-medium text-[#0A0A0A] underline underline-offset-4"
                    >
                      30-day AB 468 timeline
                    </Link>
                    .
                  </>
                ) : (
                  text
                )}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          {intakeUrl ? (
            <ButtonLink href={intakeUrl} arrow>
              Continue to secure intake
            </ButtonLink>
          ) : (
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-black/10 bg-white p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-[#0A0A0A]">
                  Online HIPAA intake opening soon
                </p>
                <p className="mt-0.5 text-xs text-[#4D4D4D]">
                  No health details are collected on this page. Contact our team with general
                  scheduling questions.
                </p>
              </div>
              <Link
                href="/contact/"
                className="medora-pill-btn shrink-0 py-1.5 pl-4 pr-1.5 text-xs"
              >
                <span>Contact us</span>
                <span className="medora-arrow-circle size-7" aria-hidden>
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </div>
          )}
        </div>

        <p className="mt-5 flex flex-wrap items-center gap-1.5 text-xs text-[#4D4D4D]">
          <Lock aria-hidden className="size-3.5 text-[#0A0A0A]" />
          <span>
            Your health information is handled under our{" "}
            <Link
              href="/hipaa-notice-of-privacy-practices/"
              className="font-medium text-[#0A0A0A] underline underline-offset-4"
            >
              HIPAA Notice of Privacy Practices
            </Link>
            .
          </span>
        </p>
      </div>
    </section>
  );
}
