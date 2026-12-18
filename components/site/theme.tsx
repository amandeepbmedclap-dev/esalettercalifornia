/**
 * Design system tokens and silo icon mappings aligned with the Medora aesthetic.
 */
import {
  BadgeCheck,
  BadgeDollarSign,
  Brain,
  CircleHelp,
  ClipboardCheck,
  Dog,
  FileCheck2,
  House,
  Mail,
  MapPin,
  Newspaper,
  Plane,
  Scale,
  Send,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { SitePage } from "@/lib/data";

export const colors = {
  ink: "#0A0A0A",
  muted: "#4D4D4D",
  subtle: "#A8A8A8",
  cream: "#F3F1EB",
  warm: "#F8F4F1",
  lime: "#F9B649",
  navy: "#212733",
  white: "#FFFFFF",
};

export type Theme = { bg: string; border: string; text: string; Icon: LucideIcon };

const SILO_THEMES: Record<string, Theme> = {
  "Silo 1 - ESA Letters": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: FileCheck2 },
  "Silo 2 - Psychiatric Service Dogs": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: Dog },
  "Silo 3 - Qualifying Conditions": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: Brain },
  "Silo 4 - Housing Rights": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: House },
  "Silo 5 - Travel": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: Plane },
  "Silo 6 - Locations": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: MapPin },
  "Silo 7 - How It Works & Pricing": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: ClipboardCheck },
  "Silo 8 - About & Trust": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: ShieldCheck },
  "Bridge page": { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: Scale },
  Utility: { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: CircleHelp },
  Legal: { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: Scale },
  Home: { bg: "#F3F1EB", border: "rgba(0,0,0,0.1)", text: "#0A0A0A", Icon: ShieldCheck },
};

/** Page-specific icon overrides inside a silo. */
const PAGE_ICONS: Partial<Record<string, LucideIcon>> = {
  "/pricing/": BadgeDollarSign,
  "/apply/": Send,
  "/contact/": Mail,
  "/faq/": CircleHelp,
  "/blog/": Newspaper,
  "/about/verify-our-license/": BadgeCheck,
};

export function themeFor(page: Pick<SitePage, "silo" | "path">): Theme {
  const base = SILO_THEMES[page.silo] ?? SILO_THEMES.Home;
  const Icon = PAGE_ICONS[page.path];
  return Icon ? { ...base, Icon } : base;
}
