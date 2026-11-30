import Image from "next/image";
import logo from "@/public/ESA-letter-California-logo.png";
import { SITE_NAME } from "@/lib/site";

/** Official ESA Letter California logo (public/ESA-letter-California-logo.png, 498x259). */
export function Logo({ className = "h-12 w-auto md:h-14", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt={SITE_NAME}
      className={className}
      priority={priority}
      sizes="120px"
    />
  );
}
