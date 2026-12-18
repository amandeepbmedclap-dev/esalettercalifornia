import { Container } from "./ui";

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
        <ul className="grid grid-cols-2 gap-x-4 gap-y-4 text-[#6B6B6B]">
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
