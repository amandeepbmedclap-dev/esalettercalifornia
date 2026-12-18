import { getHeaderNav } from "@/lib/data";
import { HeaderBar } from "./header-bar";
import { APPLY_HREF } from "@/lib/site";

/**
 * Server wrapper: reads the nav from the sheet data on the server so the
 * page dataset never ships in the client bundle; HeaderBar handles scroll
 * and hero-tone state in the browser.
 */
export function SiteHeader() {
  const nav = getHeaderNav();
  const apply = nav.find((p) => p.path === "/apply/");
  return (
    <HeaderBar
      items={nav.filter((p) => p.path !== "/apply/").map((p) => ({ label: p.navLabel, href: p.path }))}
      apply={apply ? { label: apply.navLabel, href: APPLY_HREF } : null}
    />
  );
}
