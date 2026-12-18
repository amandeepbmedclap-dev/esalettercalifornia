"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import {
  MEDORA_EASE,
  SteppedOverlapCurtain,
} from "./medora-motion";
import { ButtonLink, Container, Eyebrow } from "./ui";

export type MarqueeBadge = {
  label: string;
  code: string;
  mark: "shield" | "doc" | "home" | "scale" | "clock" | "lock" | "plane" | "pin";
};

function MarqueeGlyph({ mark }: { mark: MarqueeBadge["mark"] }) {
  switch (mark) {
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M12 3l7 3v5c0 4.8-3 8.9-7 10-4-1.1-7-5.2-7-10V6l7-3Z" />
          <path d="M9.5 12l1.8 1.8 3.5-3.6" />
        </svg>
      );
    case "doc":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5Z" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      );
    case "scale":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M12 4v16M7 20h10M5 8h14" />
          <path d="M5 8l-2.5 5.5a2.8 2.8 0 0 0 5 0L5 8ZM19 8l-2.5 5.5a2.8 2.8 0 0 0 5 0L19 8Z" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <rect x="5" y="10.5" width="14" height="10" rx="2" />
          <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
        </svg>
      );
    case "plane":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M3 16l18-7-7 12-3-5-8 0Z" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <path d="M12 21s6-5.5 6-10.5a6 6 0 1 0-12 0C6 15.5 12 21 12 21Z" />
          <circle cx="12" cy="10.5" r="2" />
        </svg>
      );
  }
}

/**
 * Infinite horizontal marquee on desktop/tablet, cleanly wrapping into a
 * 2-column grid on narrow mobile screens — matching Medora's logo strip.
 */
export function LogoMarquee({
  items,
  label = "California legal and clinical standards",
}: {
  items: MarqueeBadge[];
  label?: string;
}) {
  return (
    <section aria-label={label} className="border-b border-black/[0.06] bg-white py-7 md:py-9">
      {/* Desktop / Tablet continuous marquee */}
      <div className="medora-marquee-wrap medora-marquee-mask hidden overflow-hidden md:block">
        <div className="medora-marquee-track items-center gap-16 px-6">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1 || undefined}
              className="flex shrink-0 items-center gap-16 text-[#8E8E8E]"
            >
              {items.map((item) => (
                <li
                  key={`${dup}-${item.label}`}
                  className="flex items-center gap-2.5 whitespace-nowrap transition-colors duration-300 hover:text-[#0A0A0A]"
                >
                  <MarqueeGlyph mark={item.mark} />
                  <span className="text-[15px] font-medium tracking-[-0.02em]">{item.label}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Mobile 2-column clean grid */}
      <Container className="md:hidden">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-4 text-[#7A7A7A]">
          {items.slice(0, 6).map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-xs font-medium tracking-[-0.01em]">
              <MarqueeGlyph mark={item.mark} />
              <span className="truncate">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export type ServicePathway = {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: { src: string; alt: string; objectPosition?: string };
  badge: string;
};

/**
 * Interactive 2-column Services accordion + crossfading photo showcase
 * matching Medora's "• SERVICES" section.
 */
export function InteractiveServicesAccordion({
  items,
  heading,
  headingId,
}: {
  items: ServicePathway[];
  heading?: string;
  headingId?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-x-[100px] lg:gap-y-8">
      <div className="lg:col-start-1 lg:row-start-1">
        <Eyebrow>Services</Eyebrow>
      </div>
      {heading ? (
        <h2
          id={headingId}
          className="max-w-xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px] lg:col-start-2 lg:row-start-1"
        >
          {heading}
        </h2>
      ) : null}
      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <div className="divide-y divide-black/10 border-y border-black/10">
          {items.map((item, idx) => {
            const isOpen = idx === activeIndex;
            return (
              <m.div
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: MEDORA_EASE }}
                className="py-5 md:py-6"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-[#0A0A0A] transition-opacity duration-300 sm:text-[32px]">
                    {item.title}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      key={`${item.id}-body`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: MEDORA_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pr-6">
                        <p className="text-sm leading-relaxed text-[#4D4D4D] md:text-[15px]">
                          {item.description}
                        </p>
                        <Link
                          href={item.href}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-[#0A0A0A]"
                        >
                          {item.ctaLabel}
                          <ArrowUpRight className="size-3.5" aria-hidden />
                        </Link>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.div>
            );
          })}
        </div>
      </div>

      <div className="relative min-h-[418px] min-w-0 lg:col-start-2 lg:row-start-2">
        <div className="absolute inset-0 overflow-hidden rounded-xl bg-[#F3F1EB]">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <m.div
                key={item.id}
                initial={false}
                animate={
                  reduce
                    ? { opacity: isActive ? 1 : 0 }
                    : {
                        opacity: isActive ? 1 : 0,
                        y: isActive ? "0%" : idx < activeIndex ? "-8%" : "8%",
                        scale: isActive ? 1 : 1.03,
                      }
                }
                transition={{ duration: 0.45, ease: MEDORA_EASE }}
                aria-hidden={!isActive}
                className={`absolute inset-0 ${isActive ? "z-10" : "pointer-events-none z-0"}`}
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className={`object-cover ${item.image.objectPosition ?? "object-center"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-end gap-4">
                  <Link
                    href={item.href}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={item.ctaLabel}
                    className="group/btn relative flex size-10 items-center justify-center overflow-hidden rounded-full bg-[#F9B649] text-[#0A0A0A] transition-all duration-300 hover:scale-105 hover:bg-[#0A0A0A] hover:text-[#F9B649]"
                  >
                    <ArrowUpRight className="medora-arrow-primary size-4" aria-hidden />
                    <ArrowUpRight className="medora-arrow-secondary size-4" aria-hidden />
                  </Link>
                </div>
              </m.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Medora's signature scroll-sticky full-bleed showcase:
 * starts as a centered inset rounded photograph, expands to 100% viewport width,
 * applies progressive blur + dark overlay, and reveals centered white text + lime CTA.
 */
/**
 * Muted, looping background video (Medora "Difference Section"). Plays only
 * while on screen to keep scrolling smooth, and falls back to the poster.
 */
function ShowcaseVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "200px 0px" });

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView) {
      video.play().catch(() => {
        /* autoplay blocked: poster stays visible */
      });
    } else {
      video.pause();
    }
  }, [inView]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function StickyExpandShowcase({
  imageSrc,
  imageAlt,
  videoSrc,
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: {
  imageSrc: string;
  imageAlt: string;
  /** Optional looping background video; `imageSrc` becomes its poster. */
  videoSrc?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.0005,
  });

  const frameScale = useTransform(smoothProgress, [0, 0.42], [0.4, 1]);
  const radius = useTransform(smoothProgress, [0, 0.42], [12, 0]);
  const scrimOpacity = useTransform(smoothProgress, [0.22, 0.56], [0.14, 0.62]);
  const blurLayerOpacity = useTransform(smoothProgress, [0.26, 0.58], [0, 1]);
  const contentOpacity = useTransform(smoothProgress, [0.42, 0.68], [0, 1]);
  const contentY = useTransform(smoothProgress, [0.42, 0.68], [32, 0]);
  const exitCurtainProgress = useTransform(smoothProgress, [0.72, 1], [0, 1]);

  const titleWords = title.trim().split(/\s+/);
  const lead = titleWords.slice(0, -2).join(" ");
  const accent = titleWords.slice(-2).join(" ");

  if (reduce) {
    return (
      <section aria-label={eyebrow} className="relative min-h-[74vh] overflow-hidden bg-[#0A0A0A] py-24 text-white">
        <Image src={imageSrc} alt={imageAlt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[6px]" />
        <Container className="relative z-10 flex min-h-[54vh] flex-col items-center justify-center text-center">
          <Eyebrow light pill>
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-5 max-w-3xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] sm:text-5xl">
            {lead} <span className="font-serif italic font-normal">{accent}</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">{subtitle}</p>
          <div className="mt-8">
            <ButtonLink href={ctaHref} arrow>
              {ctaLabel}
            </ButtonLink>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label={eyebrow}
      className="relative h-[200vh] bg-white md:h-[2200px]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-white">
        <m.div
          style={{ scale: frameScale, borderRadius: radius }}
          className="relative h-full w-full overflow-hidden bg-[#0A0A0A] will-change-transform"
        >
          {videoSrc ? (
            <ShowcaseVideo src={videoSrc} poster={imageSrc} label={imageAlt} />
          ) : (
            <Image src={imageSrc} alt={imageAlt} fill sizes="100vw" className="object-cover" />
          )}
          <m.div
            style={{ opacity: blurLayerOpacity }}
            className="pointer-events-none absolute inset-0 will-change-opacity"
          >
            {videoSrc ? (
              <div className="absolute inset-0 backdrop-blur-[14px]" />
            ) : (
              <Image
                src={imageSrc}
                alt=""
                aria-hidden
                fill
                sizes="100vw"
                className="scale-105 object-cover blur-[14px]"
              />
            )}
          </m.div>
          <m.div
            style={{ opacity: scrimOpacity }}
            className="absolute inset-0 bg-black will-change-opacity"
          />

          <m.div
            style={{ opacity: contentOpacity, y: contentY }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-white will-change-transform"
          >
            <Eyebrow light>
              {eyebrow}
            </Eyebrow>
            <h2 className="mt-5 max-w-3xl text-[28px] font-medium leading-[1.2] tracking-[-0.03em] sm:text-[36px] md:text-[44px]">
              {lead} <span className="font-serif italic font-normal">{accent}</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.4] text-white/85 md:text-[16px]">
              {subtitle}
            </p>
            <div className="mt-8">
              <ButtonLink href={ctaHref} arrow>
                {ctaLabel}
              </ButtonLink>
            </div>
          </m.div>
        </m.div>

        <SteppedOverlapCurtain progress={exitCurtainProgress} heightClass="h-[78vh]" />
      </div>
    </section>
  );
}

export type ScenarioSlide = {
  id: string;
  personLabel: string;
  roleLabel: string;
  statuteLabel: string;
  quote: string;
  authorTitle: string;
  authorSubtitle: string;
  href: string;
  image: { src: string; alt: string; objectPosition?: string };
};

/**
 * Interactive 3-column Medora-inspired carousel:
 * left intro + CTA, center portrait card with dot pagination, right warm cream highlight card.
 */
export function ScenarioSlider({
  eyebrow = "Housing & care pathways",
  heading = "Real California situations handled properly.",
  ctaLabel = "Start evaluation",
  ctaHref = "/apply/",
  slides,
}: {
  eyebrow?: string;
  heading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  slides: ScenarioSlide[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sliderRef,
    offset: ["start 0.96", "center 0.5"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.7], [0.2, 1]);
  const cardsX = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const cardsScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.7], [0.25, 1]);

  useEffect(() => {
    if (reduce || paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, reduce, slides.length]);

  const active = slides[index] ?? slides[0];
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div
      ref={sliderRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid gap-8 overflow-clip lg:grid-cols-12 lg:items-stretch"
    >
      {/* Left column: Eyebrow, square thumbnail directly beneath, heading, lime CTA */}
      <m.div
        style={reduce ? undefined : { y: leftY, opacity: leftOpacity }}
        className="flex flex-col justify-between lg:col-span-4 lg:pr-6 will-change-transform"
      >
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <div className="relative mt-5 size-[140px] overflow-hidden rounded-xl bg-[#F3F1EB] sm:size-[168px]">
            <AnimatePresence mode="wait">
              <m.div
                key={`thumb-${active.id}`}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.36, ease: MEDORA_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={slides[(index + 1) % slides.length]?.image.src ?? active.image.src}
                  alt={slides[(index + 1) % slides.length]?.image.alt ?? active.image.alt}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-[#0A0A0A] sm:text-[42px]">
            {heading}
          </h2>
          <div className="mt-6">
            <ButtonLink href={ctaHref} arrow>
              {ctaLabel}
            </ButtonLink>
          </div>
        </div>
      </m.div>

      {/* Center + Right interactive cards */}
      <m.div
        style={reduce ? undefined : { x: cardsX, scale: cardsScale, opacity: cardsOpacity }}
        className="grid gap-4 sm:grid-cols-2 lg:col-span-8 will-change-transform"
      >
        {/* Center photo card with pagination dots */}
        <div className="relative min-h-[400px] overflow-hidden rounded-xl bg-[#0A0A0A] sm:min-h-[440px]">
          <AnimatePresence mode="wait">
            <m.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease: MEDORA_EASE }}
              className="absolute inset-0"
            >
              <Image
                src={active.image.src}
                alt={active.image.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className={`object-cover ${active.image.objectPosition ?? "object-center"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-32 text-white">
                <p className="text-base font-medium tracking-[-0.01em]">{active.personLabel}</p>
                <p className="mt-0.5 text-xs text-white/75">{active.roleLabel}</p>
              </div>
            </m.div>
          </AnimatePresence>

          {/* Compact frosted pagination pill + arrows */}
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous scenario"
              className="flex size-5 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            >
              <ArrowLeft className="size-3" aria-hidden />
            </button>
            <div role="tablist" aria-label="Scenario slides" className="flex items-center gap-1 px-0.5">
              {slides.map((s, idx) => {
                const selected = idx === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show ${s.personLabel}`}
                    onClick={() => setIndex(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      selected ? "w-4 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"
                    }`}
                  />
                );
              })}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next scenario"
              className="flex size-5 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            >
              <ArrowRight className="size-3" aria-hidden />
            </button>
          </div>
        </div>

        {/* Right warm cream card */}
        <div className="flex min-h-[400px] flex-col justify-between rounded-2xl bg-[#F3F1EB] p-7 sm:min-h-[440px] sm:p-8">
          <div>
            <div className="flex items-center gap-1 text-[#0A0A0A]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="size-3.5" aria-hidden>
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <m.blockquote
                key={`${active.id}-quote`}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.36, ease: MEDORA_EASE }}
                className="mt-5 text-xl font-normal leading-[1.3] tracking-[-0.02em] text-[#0A0A0A] sm:text-2xl"
              >
                &ldquo;{active.quote}&rdquo;
              </m.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/8 pt-5">
            <div className="flex items-center gap-3">
              <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0A0A0A] text-[#F9B649]">
                <Check className="size-4" strokeWidth={2.5} aria-hidden />
              </span>
              <div>
                <p className="text-sm font-medium text-[#0A0A0A]">{active.authorTitle}</p>
                <p className="text-xs text-[#4D4D4D]">{active.authorSubtitle}</p>
              </div>
            </div>

            <Link
              href={active.href}
              aria-label={`Read guide for ${active.personLabel}`}
              className="group/btn relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#0A0A0A] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-[#F9B649]"
            >
              <ArrowUpRight className="medora-arrow-primary size-4" aria-hidden />
              <ArrowUpRight className="medora-arrow-secondary size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </m.div>
    </div>
  );
}

export type FaqItem = {
  question: string;
  answer: string;
  group?: string;
};

/**
 * Medora single-open exclusive FAQ Accordion:
 * active item shows crisp dark ink + '-' circle; collapsed shows muted gray + '+' circle.
 */
export function ExclusiveFaqAccordion({
  items,
  groups,
}: {
  items: FaqItem[];
  groups?: string[];
}) {
  const [activeGroup, setActiveGroup] = useState<string>("All");
  const [openQuestion, setOpenQuestion] = useState<string | null>(items[0]?.question ?? null);
  const reduce = useReducedMotion();

  const visibleItems =
    groups && activeGroup !== "All"
      ? items.filter((item) => item.group === activeGroup)
      : items;

  return (
    <div>
      {groups && groups.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", ...groups].map((group) => {
            const active = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => {
                  setActiveGroup(group);
                  const first =
                    group === "All"
                      ? items[0]
                      : items.find((i) => i.group === group);
                  setOpenQuestion(first?.question ?? null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#0A0A0A] text-white"
                    : "bg-[#F3F1EB] text-[#4D4D4D] hover:bg-[#E7E4DC] hover:text-[#0A0A0A]"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-black/10 border-y border-black/10">
        {visibleItems.map((item, idx) => {
          const isOpen = openQuestion === item.question;
          return (
            <m.div
              key={item.question}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.36), ease: MEDORA_EASE }}
              className="py-5 md:py-7"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                className="group flex w-full cursor-pointer items-start justify-between gap-4 text-left"
              >
                <span
                  className={`text-xl font-medium leading-[1.3] tracking-[-0.02em] transition-colors duration-300 sm:text-2xl md:text-[32px] ${
                    isOpen ? "text-[#0A0A0A]" : "text-[#A8A8A8] group-hover:text-[#0A0A0A]"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "border-[#0A0A0A] bg-white text-[#0A0A0A]"
                      : "border-black/15 bg-white text-[#8E8E8E] group-hover:border-[#0A0A0A] group-hover:text-[#0A0A0A]"
                  }`}
                >
                  {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    key="answer"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.34, ease: MEDORA_EASE }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 max-w-2xl pr-10 text-sm leading-relaxed text-[#4D4D4D] md:text-[15px]">
                      {item.answer}
                    </p>
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Medora Pre-Footer Photo CTA featuring stepped architectural white corner cutouts
 * transitioning cleanly into the white Footer.
 */
export function SteppedCtaBanner({
  label,
  href,
  title = "Care designed around a real clinical evaluation",
  description = "Start a private telehealth evaluation with a California-licensed physician. If you qualify, your letter is issued in line with California's AB 468 requirements.",
  imageSrc = "/images/photos/cta-default.jpg",
  imageAlt = "A person sitting on the beach with their dog at sunset",
}: {
  label: string;
  href: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // useScroll lives here, not in a child: a child's layout effect runs before
  // this section's ref is attached, which Motion reports as an unhydrated ref.
  const { scrollYProgress: curtainProgress } = useScroll({
    target: ref,
    offset: ["start 0.15", "end 0.08"],
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-start justify-center overflow-hidden bg-[#0A0A0A] px-5 pt-[12vh] pb-[42vh] text-white sm:px-8 md:pt-[14vh]"
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/55" />

      <Container className="relative z-20 text-center">
        <m.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.72, ease: MEDORA_EASE }}
          className="mx-auto max-w-3xl"
        >
          <Eyebrow light pill>
            Start clinical care
          </Eyebrow>
          <h2 className="mt-5 text-3xl font-medium leading-[1.15] tracking-[-0.03em] sm:text-[42px]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            {description}
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={href} arrow>
              {label}
            </ButtonLink>
          </div>
        </m.div>
      </Container>

      <SteppedOverlapCurtain progress={curtainProgress} heightClass="h-[78vh]" />
    </section>
  );
}
