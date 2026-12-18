import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { StandardPage } from "@/components/site/page-template";
import { findPage, getChildSlugs } from "@/lib/data";
import { buildMetadata } from "@/lib/metadata";

const HUB = "/locations/";
const toPath = (city: string) => `${HUB}${city}/`;
const exists = (city: string) => findPage(toPath(city))?.parent === HUB;

/**
 * Every valid slug is prerendered by generateStaticParams, so a navigation only
 * waits for a static page. Allowing it to block keeps notFound() returning a real
 * 404 for unknown slugs (dynamicParams is unavailable with Cache Components),
 * instead of streaming a soft 404 from inside a Suspense boundary.
 */
export const instant = false;

export async function generateStaticParams() {
  return getChildSlugs(HUB).map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[city]">): Promise<Metadata> {
  const { city } = await params;
  return exists(city) ? buildMetadata(toPath(city)) : {};
}

/** City pages revalidate daily (ISR equivalent of revalidate = 86400). */
async function CityPage({ path }: { path: string }) {
  "use cache";
  cacheLife("days");
  return <StandardPage path={path} />;
}

export default async function Page({ params }: PageProps<"/locations/[city]">) {
  const { city } = await params;
  if (!exists(city)) notFound();
  return <CityPage path={toPath(city)} />;
}
