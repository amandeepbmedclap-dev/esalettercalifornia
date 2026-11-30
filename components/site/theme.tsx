/**
 * Design system: one color + icon per silo (README legend: green=ESA,
 * lime=Qualifying Conditions, amber=PSD, blue=Housing, purple=Travel,
 * pink=Locations, teal=How it works), shared by heroes, cards, chips and footer.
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
  ink: "#2B1B3D",
  primary: "#595AE4",
  lavender: "#E5C6FF",
  cream: "#F9F8F4",
  sky: "#A7EFFD",
  mint: "#ACFAB5",
};

export type Theme = { bg: string; border: string; text: string; Icon: LucideIcon };

const SILO_THEMES: Record<string, Theme> = {
  "Silo 1 - ESA Letters": { bg: "#C9F7CF", border: "#22A55A", text: "#0F5130", Icon: FileCheck2 },
  "Silo 2 - Psychiatric Service Dogs": { bg: "#FCDCBF", border: "#E28743", text: "#7A3A0C", Icon: Dog },
  "Silo 3 - Qualifying Conditions": { bg: "#E8F5B5", border: "#84B516", text: "#3F5A06", Icon: Brain },
  "Silo 4 - Housing Rights": { bg: "#C2EEFE", border: "#2DA8E0", text: "#0B4A66", Icon: House },
  "Silo 5 - Travel": { bg: "#E4D5FB", border: "#8B5CF6", text: "#4C2A93", Icon: Plane },
  "Silo 6 - Locations": { bg: "#FBD5E8", border: "#E0498F", text: "#7D1847", Icon: MapPin },
  "Silo 7 - How It Works & Pricing": { bg: "#C7F2EC", border: "#14A897", text: "#0B5149", Icon: ClipboardCheck },
  "Silo 8 - About & Trust": { bg: "#F3E8FF", border: "#595AE4", text: "#2E2C8C", Icon: ShieldCheck },
  "Bridge page": { bg: "#FFE9A8", border: "#D9A40B", text: "#5E4500", Icon: Scale },
  Utility: { bg: "#F3E8FF", border: "#595AE4", text: "#2E2C8C", Icon: CircleHelp },
  Legal: { bg: "#ECEAF2", border: "#8A80A0", text: "#3B3350", Icon: Scale },
  Home: { bg: "#F3E8FF", border: "#595AE4", text: "#2E2C8C", Icon: ShieldCheck },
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
