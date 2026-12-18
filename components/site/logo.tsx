import Image from "next/image";
import logo from "@/public/ESA-letter-California-logo.png";
import logoLight from "@/public/ESA-letter-California-logo-light.png";
import { SITE_NAME } from "@/lib/site";

/**
 * Medora-inspired 12-point starburst emblem with neon lime inner core.
 * Inherits outer ray color from parent (`currentColor`) so it stays crisp on
 * dark photo heroes, solid black mobile headers, and white light surfaces.
 */
export function StarburstMark({
  className = "size-7",
  outerColor = "currentColor",
  coreColor = "#F9B649",
}: {
  className?: string;
  outerColor?: string;
  coreColor?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <path
        d="M20 1.5L22.9 10.6L30.8 5.1L27.9 14.3L37.5 14.3L29.6 19.9L37.5 25.7L27.9 25.7L30.8 34.9L22.9 29.4L20 38.5L17.1 29.4L9.2 34.9L12.1 25.7L2.5 25.7L10.4 19.9L2.5 14.3L12.1 14.3L9.2 5.1L17.1 10.6L20 1.5Z"
        fill={outerColor}
      />
      <path
        d="M20 10.2L21.8 15.6L26.8 12.2L24.8 17.7L30.5 17.7L25.8 20L30.5 22.3L24.8 22.3L26.8 27.8L21.8 24.4L20 29.8L18.2 24.4L13.2 27.8L15.2 22.3L9.5 22.3L14.2 20L9.5 17.7L15.2 17.7L13.2 12.2L18.2 15.6L20 10.2Z"
        fill={coreColor}
      />
    </svg>
  );
}

/** Medora-style brand mark + clean editorial wordmark. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <StarburstMark className="size-7 shrink-0" />
      <span className="text-[16px] font-medium leading-none tracking-[-0.03em]">
        ESA Letter
        <span className="ml-1.5 font-serif text-[15px] font-normal italic opacity-80">CA</span>
      </span>
    </span>
  );
}

/** Official ESA Letter California paw print mark (#F9B649 warm amber gold). */
export function PawMark({
  className = "size-8",
  color = "#F9B649",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill={color} aria-hidden>
      <ellipse cx="15" cy="24" rx="6" ry="8.5" transform="rotate(-14 15 24)" />
      <ellipse cx="26" cy="14" rx="5.5" ry="8.5" transform="rotate(-4 26 14)" />
      <ellipse cx="38" cy="14" rx="5.5" ry="8.5" transform="rotate(4 38 14)" />
      <ellipse cx="49" cy="24" rx="6" ry="8.5" transform="rotate(14 49 24)" />
      <path d="M32 26c-7.5 0-15 8.5-15 16.5 0 5.5 4.2 9.5 9.2 9.5 2.4 0 4.1-1.2 5.8-1.2s3.4 1.2 5.8 1.2c5 0 9.2-4 9.2-9.5C47 34.5 39.5 26 32 26Z" />
    </svg>
  );
}

/**
 * Official ESA Letter California logo (498x259). `tone="light"` uses the white
 * version (white wordmark, white bar with dark CALIFORNIA) for dark headers.
 */
export function Logo({
  className = "h-10 w-auto md:h-11",
  priority = false,
  tone = "dark",
}: {
  className?: string;
  priority?: boolean;
  tone?: "dark" | "light";
}) {
  return (
    <Image
      src={tone === "light" ? logoLight : logo}
      alt={SITE_NAME}
      className={className}
      loading={priority ? "eager" : "lazy"}
      sizes="120px"
    />
  );
}
